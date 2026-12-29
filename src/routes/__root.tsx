import { useEffect } from "react";
import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth";
import { CartProvider } from "@/lib/cart";
import faviconImg from "@/assets/favicon.png";
import ogImage from "@/assets/saudaghor-og.png";

import appCss from "../styles.css?url";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";

// Critical above-the-fold CSS — inlined to avoid render-blocking on first paint.
// Covers body, header layout, hero aspect ratio, base typography, and off-screen
// content-visibility hints so the initial viewport paints immediately.
const criticalCss = `
html,body{margin:0;padding:0;background:#fff;color:#0f172a}
body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.below-fold-defer{content-visibility:auto;contain-intrinsic-size:auto 480px}
`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SaudaGhor — Authentic Grocery Delivered" },
      {
        name: "description",
        content:
          "SaudaGhor — your trusted online grocery store for pure, authentic, and organic food products delivered across Bangladesh.",
      },
      { name: "author", content: "SaudaGhor" },
      { property: "og:site_name", content: "SaudaGhor" },
      { property: "og:title", content: "SaudaGhor — Authentic Grocery Delivered" },
      {
        property: "og:description",
        content: "Your trusted online grocery store for pure and organic food products.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      { rel: "icon", type: "image/png", href: faviconImg },
      { rel: "apple-touch-icon", href: faviconImg },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "preload",
        as: "style",
        href: GOOGLE_FONTS_URL,
      },
      { rel: "stylesheet", href: appCss },
    ],
    styles: [{ children: criticalCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Ensure non-blocking Google Fonts stylesheet activates even if it finished
    // loading from cache before React hydrated.
    const fontLink = document.getElementById("sg-google-fonts") as HTMLLinkElement | null;
    if (fontLink && fontLink.media !== "all") {
      fontLink.media = "all";
    }
  }, []);

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <link
          id="sg-google-fonts"
          rel="stylesheet"
          href={GOOGLE_FONTS_URL}
          media="print"
          onLoad={(e) => {
            e.currentTarget.media = "all";
          }}
        />
        <noscript>
          <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <AuthProvider>
      <CartProvider>
        <Outlet />
      </CartProvider>
    </AuthProvider>
  );
}
