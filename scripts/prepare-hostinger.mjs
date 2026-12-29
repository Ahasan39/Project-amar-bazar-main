import { execSync } from "node:child_process";
import { copyFileSync, cpSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.join(root, "dist");
const clientDir = path.join(distDir, "client");
const serverDir = path.join(distDir, "server");
const serverEntry = path.join(serverDir, "server.js");
const isPostbuild = process.argv.includes("--postbuild");
const shouldFlattenDist = process.argv.includes("--flatten-dist");

if (!isPostbuild) {
  // Always build with root BASE_PATH="/" for https://saudaghor.com/ on Hostinger
  execSync("npx vite build", {
    stdio: "inherit",
    env: { ...process.env, BASE_PATH: "/" },
  });
}

const rawBase = isPostbuild ? process.env.BASE_PATH || "/" : "/";
const normalizedBase = rawBase.startsWith("/") ? rawBase : `/${rawBase}`;
const basePath = normalizedBase.endsWith("/") ? normalizedBase : `${normalizedBase}/`;

const indexHtml = path.join(clientDir, "index.html");
const shellHtml = path.join(clientDir, "_shell.html");
const htaccess = path.join(clientDir, ".htaccess");
const fallback404 = path.join(clientDir, "404.html");

let cachedServer = null;

async function loadServerEntry() {
  if (cachedServer) return cachedServer;
  if (!existsSync(serverEntry)) {
    throw new Error(`In-process render failed: server bundle not found at ${serverEntry}.`);
  }
  process.env.TSS_PRERENDERING = "true";
  process.env.TSS_CLIENT_OUTPUT_DIR = clientDir;

  const mod = await import(pathToFileURL(serverEntry).href);
  const server = mod?.default;
  if (!server || typeof server.fetch !== "function") {
    throw new Error(
      "In-process render failed: dist/server/server.js did not export a default fetch handler.",
    );
  }
  cachedServer = server;
  return server;
}

/**
 * Render the SPA shell (_shell.html) directly via dist/server/server.js
 * when TanStack Start's preview-server prerender emits 0 pages on a restricted CI host.
 */
async function renderShellInProcess() {
  const server = await loadServerEntry();
  const targetUrl = new URL(basePath, "http://localhost").toString();

  const shellRes = await server.fetch(
    new Request(targetUrl, {
      headers: { "X-TSS_SHELL": "true" },
    }),
  );
  if (!shellRes.ok) {
    const body = await shellRes.text().catch(() => "");
    throw new Error(
      `In-process SPA shell render failed (${shellRes.status} ${shellRes.statusText}): ${body.slice(0, 300)}`,
    );
  }
  const shellMarkup = await shellRes.text();
  writeFileSync(shellHtml, shellMarkup, "utf8");
  console.log("[prepare-hostinger] Generated dist/client/_shell.html in-process.");
}

/**
 * Render the full SSR homepage into dist/client/index.html so first-time
 * visitors paint the header, hero banner, and categories immediately without
 * waiting for the client JS bundle to download and hydrate an empty SPA shell.
 */
async function renderRootIndexInProcess() {
  try {
    const server = await loadServerEntry();
    const targetUrl = new URL(basePath, "http://localhost").toString();
    const indexRes = await server.fetch(new Request(targetUrl));
    if (indexRes.ok) {
      const indexMarkup = await indexRes.text();
      writeFileSync(indexHtml, indexMarkup, "utf8");
      console.log(
        `[prepare-hostinger] Generated full SSR dist/client/index.html (${Math.round(indexMarkup.length / 1024)} KB).`,
      );
      return true;
    }
    console.warn(
      `[prepare-hostinger] Root SSR returned ${indexRes.status} ${indexRes.statusText}; falling back to _shell.html for index.html.`,
    );
  } catch (err) {
    console.warn(
      `[prepare-hostinger] Root SSR threw (${err instanceof Error ? err.message : String(err)}); falling back to _shell.html for index.html.`,
    );
  }
  return false;
}

/**
 * Promote dist/client/* (including dotfiles such as .htaccess) to dist/ root
 * and remove dist/client/ and dist/server/. Useful when an automated runner
 * publishes dist/ directly into Hostinger's public_html/.
 */
function flattenDistForHostinger() {
  const entries = readdirSync(clientDir);
  for (const entry of entries) {
    const src = path.join(clientDir, entry);
    const dest = path.join(distDir, entry);
    cpSync(src, dest, { recursive: true, force: true });
  }

  rmSync(clientDir, { recursive: true, force: true });
  rmSync(serverDir, { recursive: true, force: true });

  const requiredRootFiles = ["index.html", "_shell.html", "404.html", ".htaccess"];
  for (const file of requiredRootFiles) {
    if (!existsSync(path.join(distDir, file))) {
      throw new Error(`Flattened Hostinger build verification failed: dist/${file} is missing.`);
    }
  }
}

if (!existsSync(shellHtml) && !existsSync(indexHtml)) {
  console.warn(
    "[prepare-hostinger] Warning: TanStack Start prerender produced neither dist/client/_shell.html nor dist/client/index.html. Falling back to in-process SSR generation...",
  );
  await renderShellInProcess();
}

// On root BASE_PATH="/" builds, TanStack Start SPA mode emits _shell.html and
// omits dist/client/index.html. Render full SSR HTML for index.html so first
// paint is immediate; fall back to _shell.html only if SSR fails.
if (!existsSync(indexHtml)) {
  const renderedSsr = await renderRootIndexInProcess();
  if (!renderedSsr && existsSync(shellHtml)) {
    copyFileSync(shellHtml, indexHtml);
  }
}

// Ensure _shell.html exists if only index.html was emitted
if (!existsSync(shellHtml) && existsSync(indexHtml)) {
  copyFileSync(indexHtml, shellHtml);
}

if (existsSync(shellHtml)) {
  copyFileSync(shellHtml, fallback404);
}

if (!existsSync(indexHtml) || !existsSync(shellHtml)) {
  throw new Error(
    "Static build failed: neither dist/client/_shell.html nor dist/client/index.html could be generated.",
  );
}

if (!existsSync(htaccess)) {
  throw new Error(
    "Static build failed: dist/client/.htaccess was not copied from public/.htaccess.",
  );
}

if (shouldFlattenDist) {
  flattenDistForHostinger();
  console.log("\nFlattened Hostinger static build ready in dist/");
  console.log(
    "dist/ now contains index.html, _shell.html, 404.html, .htaccess, assets/, and prerendered routes (dist/server/ removed).",
  );
} else if (!isPostbuild) {
  console.log("\nHostinger static build ready in dist/client/");
  console.log(
    "Upload the CONTENTS of dist/client/ (including .htaccess) directly into public_html/ (do NOT upload dist/server/).",
  );
}
