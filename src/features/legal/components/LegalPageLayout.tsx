
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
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
  lastUpdated?: string;
  reviewNotice?: string;
}

const headingClass =
  "text-xl font-semibold tracking-tight text-charcoal sm:text-2xl";

export function LegalPageLayout({
  title,
  intro,
  sections,
  pageTitle,
  pageDescription,
  lastUpdated,
  reviewNotice,
}: LegalPageLayoutProps) {
  return (
    <SiteLayout pageTitle={pageTitle} pageDescription={pageDescription}>
      <main className="bg-white text-charcoal">
        <section className="relative overflow-hidden border-b border-border-subtle bg-surface">
          <Container className="py-16 sm:py-20 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-9">
                <p className="if-eyebrow mb-7 flex items-center gap-3">
                  <span className="h-px w-8 bg-brand-orange" />
                  INTERNATIONAL FOCUS
                  <span className="font-mono text-muted">/ LEGAL</span>
                </p>

                <h1 className="max-w-4xl text-4xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-7xl">
                  {title}
                </h1>

                <p className="mt-7 max-w-3xl text-base leading-8 text-body sm:text-lg">
                  {intro}
                </p>

                {lastUpdated && (
                  <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.13em] text-muted">
                    Last updated / {lastUpdated}
                  </p>
                )}
              </div>

              <div className="hidden justify-end lg:col-span-3 lg:flex">
                <div className="flex h-24 w-24 items-center justify-center border border-[#D8DAD4] text-brand-teal">
                  <FileText size={38} strokeWidth={1} aria-hidden="true" />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {reviewNotice && (
          <Container className="pt-8">
            <div className="border-l-2 border-brand-orange bg-surface px-5 py-4 sm:px-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                Publication details require confirmation
              </p>
              <p className="mt-2 max-w-4xl text-sm leading-7 text-body">
                {reviewNotice}
              </p>
            </div>
          </Container>
        )}

        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <nav
                aria-label="On this page"
                className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto"
              >
                <p className="mb-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Contents / {String(sections.length).padStart(2, "0")} sections
                </p>

                <ul className="space-y-1 border-l border-border-subtle">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex gap-3 border-l border-transparent py-2 pl-4 text-sm leading-5 text-muted transition-colors hover:border-brand-teal hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
                      >
                        <span className="font-mono text-[10px] text-[#A0A5A2]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0">
              <details className="mb-10 border border-border-subtle bg-surface lg:hidden">
                <summary className="cursor-pointer px-5 py-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal">
                  Browse this document
                  <span className="ml-2 font-mono text-xs font-normal text-muted">
                    ({sections.length} sections)
                  </span>
                </summary>

                <nav
                  aria-label="On this page"
                  className="border-t border-border-subtle px-5 py-4"
                >
                  <ol className="space-y-3">
                    {sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex gap-3 text-sm leading-6 text-body transition-colors hover:text-brand-teal"
                        >
                          <span className="font-mono text-[10px] text-muted">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>

              <article className="max-w-3xl">
                <div className="divide-y divide-border-subtle">
                  {sections.map((section, index) => (
                    <section
                      key={section.id}
                      id={section.id}
                      aria-labelledby={`${section.id}-heading`}
                      className="scroll-mt-28 py-9 first:pt-0 sm:py-11"
                    >
                      <div className="flex items-start gap-5">
                        <span className="mt-1 font-mono text-[11px] text-brand-orange">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h2
                            id={`${section.id}-heading`}
                            className={headingClass}
                          >
                            {section.title}
                          </h2>

                          <div className="mt-5 space-y-4 text-sm leading-7 text-body sm:text-base [&_a]:font-medium [&_a]:text-brand-teal [&_a]:underline [&_a]:decoration-brand-teal/40 [&_a]:underline-offset-4 [&_a:hover]:text-brand-orange [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
                            {section.content}
                          </div>
                        </div>
                      </div>
                    </section>
                  ))}
                </div>
              </article>

              <div className="mt-12 border-t border-border-subtle pt-7">
                <Link
                  to="/"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition-colors hover:text-brand-orange"
                >
                  <ArrowLeft
                    size={16}
                    className="transition-transform group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  Return to homepage
                </Link>
              </div>
            </div>
          </div>
        </Container>

        <section className="border-t border-border-subtle bg-surface">
          <Container className="py-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="if-eyebrow">NEED MORE INFORMATION?</p>
                <p className="mt-2 text-sm text-body">
                  Visit our contact page for general website enquiries.
                </p>
              </div>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-brand-teal transition-colors hover:text-brand-orange"
              >
                Contact International Focus
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Container>
        </section>
      </main>
    </SiteLayout>
  );
}

export const legalParagraphClass =
  "text-sm leading-7 text-body sm:text-base";