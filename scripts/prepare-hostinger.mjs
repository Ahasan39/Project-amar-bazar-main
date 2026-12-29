import { execSync } from "node:child_process";
import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const clientDir = path.join(root, "dist", "client");
const serverEntry = path.join(root, "dist", "server", "server.js");
const isPostbuild = process.argv.includes("--postbuild");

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

/**
 * In-process fallback when TanStack Start's preview-server prerender produces
 * 0 pages (for example, on loopback-restricted or heavily throttled CI hosts).
 * Invokes dist/server/server.js directly via Fetch API — no TCP port required.
 */
async function renderShellInProcess() {
  if (!existsSync(serverEntry)) {
    throw new Error(`In-process fallback failed: server bundle not found at ${serverEntry}.`);
  }

  process.env.TSS_PRERENDERING = "true";
  process.env.TSS_CLIENT_OUTPUT_DIR = clientDir;

  const mod = await import(pathToFileURL(serverEntry).href);
  const server = mod?.default;
  if (!server || typeof server.fetch !== "function") {
    throw new Error(
      "In-process fallback failed: dist/server/server.js did not export a default fetch handler.",
    );
  }

  const targetUrl = new URL(basePath, "http://localhost").toString();

  // 1. Render the SPA shell (_shell.html)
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

  // 2. Try rendering the full root HTML (index.html); fall back to shell if non-OK
  try {
    const indexRes = await server.fetch(new Request(targetUrl));
    if (indexRes.ok) {
      const indexMarkup = await indexRes.text();
      writeFileSync(indexHtml, indexMarkup, "utf8");
      console.log("[prepare-hostinger] Generated dist/client/index.html in-process.");
      return;
    }
    console.warn(
      `[prepare-hostinger] Root SSR returned ${indexRes.status} ${indexRes.statusText}; using _shell.html for index.html.`,
    );
  } catch (err) {
    console.warn(
      `[prepare-hostinger] Root SSR threw during fallback (${err instanceof Error ? err.message : String(err)}); using _shell.html for index.html.`,
    );
  }
  copyFileSync(shellHtml, indexHtml);
}

if (!existsSync(shellHtml) && !existsSync(indexHtml)) {
  console.warn(
    "[prepare-hostinger] Warning: TanStack Start prerender produced neither dist/client/_shell.html nor dist/client/index.html. Falling back to in-process SSR shell generation...",
  );
  await renderShellInProcess();
}

// On root BASE_PATH="/" builds, TanStack Start SPA mode emits _shell.html
// and may omit dist/client/index.html. Ensure root index.html always exists.
if (!existsSync(indexHtml) && existsSync(shellHtml)) {
  copyFileSync(shellHtml, indexHtml);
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

if (!isPostbuild) {
  console.log("\nHostinger static build ready in dist/client/");
  console.log(
    "Upload the CONTENTS of dist/client/ (including .htaccess) directly into public_html/ (do NOT upload dist/server/).",
  );
}
