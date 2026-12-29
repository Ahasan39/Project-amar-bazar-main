# Hostinger Deployment Guide (`https://saudaghor.com/`)

SaudaGhor builds as a static prerendered + SPA-fallback site into `dist/client/` (including `.htaccess`, `index.html`, `_shell.html`, `404.html`, `assets/`, and prerendered route folders). The `dist/server/` folder is for Node/Worker SSR runtimes and is **not used** on Hostinger shared hosting.

## Option 1 — Recommended Hostinger Build Settings

In Hostinger's Git / Node build configuration:
- **Build command:** `npm run build` *(or `npm run build:hostinger`)*
- **Output directory:** `dist/client`

## Option 2 — If Hostinger Output Directory Must Stay `dist`

If your automated runner is locked to `Output directory: dist`, set:
- **Build command:** `npm run build:hostinger:flat`
- **Output directory:** `dist`

`npm run build:hostinger:flat` runs `vite build` with `BASE_PATH="/"`, guarantees `index.html`, `_shell.html`, `404.html`, and `.htaccess` (with an in-process SSR fallback if the CI container restricts preview sockets), promotes `dist/client/*` directly to `dist/` root, and deletes `dist/client/` and `dist/server/`.

## Option 3 — Post-Deploy Cleanup When `public_html/client/` Was Already Copied

If an automated runner already copied `dist/` into `public_html/` (creating `public_html/client/` and `public_html/server/`), run the idempotent promotion helper over SSH or in a post-deploy hook:

```sh
sh scripts/promote-public-html.sh /home/<your-hostinger-user>/domains/saudaghor.com/public_html
```

It promotes `index.html`, `_shell.html`, `404.html`, `.htaccess`, `assets/`, and all prerendered route folders from `public_html/client/` into `public_html/` root (without touching `.well-known/` or `cgi-bin/`) and removes `public_html/client/` and `public_html/server/`.

> **GitHub Pages note:** Standard `npm run build` with `BASE_PATH="/Project-amar-bazar-main/"` still outputs `dist/client/` unchanged for `.github/workflows/deploy.yml`.
