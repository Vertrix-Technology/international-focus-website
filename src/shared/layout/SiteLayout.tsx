import type { ReactNode } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

interface SiteLayoutProps {
  children: ReactNode;
  pageTitle: string;
  pageDescription: string;
}

export function SiteLayout({
  children,
  pageTitle,
  pageDescription,
}: SiteLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
}
