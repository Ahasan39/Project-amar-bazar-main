import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MobileBottomNav } from "./MobileBottomNav";
import { FloatingCart } from "./FloatingCart";

interface PageLayoutProps {
  children: ReactNode;
  hideFloatingCart?: boolean;
}

export function PageLayout({ children, hideFloatingCart }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      {!hideFloatingCart && <FloatingCart />}
      <MobileBottomNav />
    </div>
  );
}
