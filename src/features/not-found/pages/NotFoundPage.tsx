
import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { Link } from "react-router";

import { Container } from "../../../shared/layout/Container";

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found | International Focus";

    let robotsMeta = document.head.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    );

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.name = "robots";
      document.head.appendChild(robotsMeta);
    }

    robotsMeta.content = "noindex, nofollow";

    document.head.querySelector('link[rel="canonical"]')?.remove();

    return () => {
      robotsMeta?.remove();
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-white text-charcoal">
      <div className="relative flex flex-1 items-center overflow-hidden bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-[#DADCD6] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-1/2 hidden h-[25rem] w-[25rem] -translate-y-1/2 rounded-full border border-[#DADCD6] lg:block"
        />

        <Container className="relative py-20 sm:py-28 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="if-eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-brand-orange" />
                PAGE NOT FOUND
                <span className="font-mono text-muted">/ 404</span>
              </p>

              <h1 className="mt-8 text-[6.5rem] font-medium leading-none tracking-[-0.09em] text-brand-teal sm:text-[9rem] lg:text-[12rem]">
                404<span className="text-brand-orange">.</span>
              </h1>

              <h2 className="mt-7 max-w-2xl text-3xl font-medium leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                We couldn't find that page.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-body">
                The page may have moved, the address may be incorrect,
                or the link you followed may no longer be available.
                You can return to the homepage or explore our companies.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/"
                  className="group inline-flex min-h-14 items-center justify-between gap-8 bg-brand-teal px-6 py-4 text-sm font-semibold !text-white transition-colors hover:bg-charcoal hover:!text-white focus-visible:bg-charcoal focus-visible:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                >
                  <span className="flex items-center gap-3 !text-white">
                    <ArrowLeft size={17} aria-hidden="true" />
                    Back to homepage
                  </span>
                  <ArrowRight
                    size={17}
                    className="!text-white transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/companies"
                  className="inline-flex min-h-14 items-center justify-center gap-3 border border-[#CDD2CE] px-6 py-4 text-sm font-semibold text-charcoal transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                >
                  Explore our companies
                  <Compass size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
              <div className="relative flex h-64 w-64 items-center justify-center border border-[#D5D9D3]">
                <div className="absolute inset-5 border border-dashed border-[#C9CFCA]" />
                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-brand-teal/30 text-brand-teal">
                  <Compass size={64} strokeWidth={0.8} aria-hidden="true" />
                </div>
                <span className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 bg-surface px-3 font-mono text-[10px] tracking-widest text-muted">
                  COORDINATES
                </span>
                <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 bg-surface px-3 font-mono text-[10px] tracking-widest text-muted">
                  NOT FOUND
                </span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <footer className="border-t border-border-subtle bg-white">
        <Container className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">International Focus</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
            Engineering Ideas Into Real-World Impact
          </p>
        </Container>
      </footer>
    </main>
  );
}