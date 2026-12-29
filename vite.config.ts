import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import path from "node:path";

// GitHub Pages serves the site from https://<user>.github.io/<repo>/,
// so production builds for Pages need that sub-path as the base.
// The deploy workflow sets BASE_PATH; local dev and builds use "/".
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  base,
  server: {
    host: "::",
    port: 8080,
  },
  // Force IPv4 loopback for Vite preview (used internally by TanStack Start
  // prerendering). Inheriting server.host="::" breaks IPv6-disabled Linux CI
  // containers (such as Hostinger) and causes prerendering to emit 0 pages.
  preview: {
    host: "127.0.0.1",
  },
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "src"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
      // Render every page to static HTML at build time (needed for static hosting
      // on Hostinger and GitHub Pages). Pages are found by following links from "/".
      prerender: {
        enabled: true,
        // Cap concurrency so multi-core shared CI containers (e.g. Hostinger
        // reporting 64 host CPUs) don't overwhelm the internal preview server.
        concurrency: 4,
        crawlLinks: true,
        retryCount: 2,
        retryDelay: 500,
        // Some nav links point to categories with no data yet ("Category not
        // found"). Skip those instead of failing the build; 404.html covers them.
        failOnError: false,
      },
      // Also emit a client-only shell; postbuild/deploy copies it to index.html
      // (when missing on root builds) and 404.html for SPA fallback routing.
      spa: {
        enabled: true,
      },
    }),
    {
      name: "log-prerender-preview-errors",
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          if (process.env.TSS_PRERENDERING === "true") {
            res.on("finish", () => {
              if (res.statusCode >= 500) {
                console.error(
                  `[prerender] Preview server returned ${res.statusCode} for ${req.url}`,
                );
              }
            });
          }
          next();
        });
      },
    },
    viteReact(),
  ],
});
