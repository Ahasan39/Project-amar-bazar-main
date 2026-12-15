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
      // Render every page to static HTML at build time (needed for GitHub Pages,
      // which has no server). Pages are found by following links from "/".
      prerender: {
        enabled: true,
        crawlLinks: true,
        // Some nav links point to categories with no data yet ("Category not
        // found"). Skip those instead of failing the build; 404.html covers them.
        failOnError: false,
      },
      // Also emit a client-only shell; the deploy workflow copies it to 404.html
      // so URLs that were not prerendered still load the app.
      spa: {
        enabled: true,
      },
    }),
    viteReact(),
  ],
});
