import type { ReactNode } from "react";
import { Link } from "react-router";
import { Container } from "../../../shared/layout/Container";
import { SiteLayout } from "../../../shared/layout/SiteLayout";

export interface LegalSectionData {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  intro: string;
  sections: LegalSectionData[];
  pageTitle: string;
  pageDescription: string;
}

const headingClass =
  "text-xl font-semibold tracking-tight text-charcoal sm:text-2xl";

export function LegalPageLayout({
  title,
  intro,
  sections,
  pageTitle,
  pageDescription,
}: LegalPageLayoutProps) {
  return (
    <SiteLayout pageTitle={pageTitle} pageDescription={pageDescription}>
      <main className="bg-white text-charcoal">
        <section className="border-b border-border-subtle bg-[#f7f9f8]">
          <Container className="py-16 sm:py-20 lg:py-24">
            <div className="max-w-4xl">
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                <span className="h-px w-8 bg-brand-orange" />
                Legal information
              </p>

              <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-6xl">
                {title}
              </h1>

              <p className="mt-6 max-w-3xl text-base leading-8 text-[#687477] sm:text-lg">
                {intro}
              </p>
            </div>
          </Container>
        </section>

        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <nav
                aria-label="On this page"
                className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto"
              >
                <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">
                  On this page
                </h2>

                <ul className="space-y-3 border-l border-border-subtle">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block border-l border-transparent py-1 pl-4 text-sm leading-6 text-neutral-500 transition hover:border-brand-teal hover:text-brand-teal"
                      >
                        {index + 1}. {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0">
              <details className="mb-10 rounded-sm border border-border-subtle bg-surface lg:hidden">
                <summary className="cursor-pointer px-5 py-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal">
                  On this page
                </summary>

                <nav
                  aria-label="On this page"
                  className="border-t border-border-subtle px-5 py-4"
                >
                  <ul className="space-y-3">
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-sm leading-6 text-neutral-600 hover:text-brand-teal"
                        >
                          {index + 1}. {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </details>

              <article className="max-w-3xl">
                <div className="divide-y divide-border-subtle">
                  {sections.map((section, index) => (
                    <section
                      key={section.id}
                      id={section.id}
                      aria-labelledby={`${section.id}-heading`}
                      className="scroll-mt-28 py-8 first:pt-0 sm:py-10"
                    >
                      <h2
                        id={`${section.id}-heading`}
                        className={headingClass}
                      >
                        {index + 1}. {section.title}
                      </h2>

                      <div className="mt-5 space-y-4 [&_a]:font-medium [&_a]:text-brand-teal [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#006d76] [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
                        {section.content}
                      </div>
                    </section>
                  ))}
                </div>
              </article>

              <div className="mt-12 border-t border-border-subtle pt-6">
                <Link
                  to="/"
                  className="text-sm font-semibold text-brand-teal transition hover:text-[#006d76]"
                >
                  Return to home
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </SiteLayout>
  );
}

export const legalParagraphClass =
  "text-sm leading-7 text-neutral-600 sm:text-base";