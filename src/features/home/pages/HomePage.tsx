import { SiteLayout } from "../../../shared/layout/SiteLayout";
import { Container } from "../../../shared/layout/Container";
import { Section } from "../../../shared/layout/Section";

export function HomePage() {
  return (
    <SiteLayout>
      <main className="bg-white text-charcoal">
        <Section className="flex min-h-[65vh] items-center py-24 sm:min-h-[70vh] lg:py-32">
          <Container>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand-teal">
              Independent expertise. Shared vision.
            </p>

            <h1 className="max-w-5xl text-5xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Engineering ideas into real-world impact.
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              International Focus brings together independent technology and
              engineering companies united by a shared vision for innovation,
              practical solutions and meaningful impact.
            </p>
          </Container>
        </Section>
      </main>
    </SiteLayout>
  );
}
