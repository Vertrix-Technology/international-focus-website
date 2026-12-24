import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

const SITE_ORIGIN = "https://internationalfocus.mooo.com";

interface SiteLayoutProps {
  children: ReactNode;
  pageTitle: string;
  pageDescription: string;
}

function updateMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

export function SiteLayout({
  children,
  pageTitle,
  pageDescription,
}: SiteLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalUrl = new URL(pathname, SITE_ORIGIN).toString();

    let canonicalLink =
      document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }

    canonicalLink.href = canonicalUrl;

    updateMetaTag("property", "og:title", pageTitle);
    updateMetaTag("property", "og:description", pageDescription);
    updateMetaTag("property", "og:type", "website");
    updateMetaTag("property", "og:url", canonicalUrl);
    updateMetaTag("property", "og:site_name", "International Focus");

    updateMetaTag("name", "twitter:card", "summary");
    updateMetaTag("name", "twitter:title", pageTitle);
    updateMetaTag("name", "twitter:description", pageDescription);
  }, [pathname, pageTitle, pageDescription]);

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
