import { execSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const clientDir = path.join(root, "dist", "client");
const isPostbuild = process.argv.includes("--postbuild");

if (!isPostbuild) {
  // Always build with root BASE_PATH="/" for https://saudaghor.com/ on Hostinger
  execSync("npx vite build", {
    stdio: "inherit",
    env: { ...process.env, BASE_PATH: "/" },
  });
}

const indexHtml = path.join(clientDir, "index.html");
const shellHtml = path.join(clientDir, "_shell.html");
const htaccess = path.join(clientDir, ".htaccess");
const fallback404 = path.join(clientDir, "404.html");

if (!existsSync(shellHtml) && !existsSync(indexHtml)) {
  throw new Error(
    "Static build failed: neither dist/client/_shell.html nor dist/client/index.html was generated.",
  );
}

// On root BASE_PATH="/" builds, TanStack Start SPA mode emits _shell.html
// and may omit dist/client/index.html. Ensure root index.html always exists.
if (!existsSync(indexHtml) && existsSync(shellHtml)) {
  copyFileSync(shellHtml, indexHtml);
}

if (existsSync(shellHtml)) {
  copyFileSync(shellHtml, fallback404);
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
