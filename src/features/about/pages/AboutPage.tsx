import { SiteLayout } from "../../../shared/layout/SiteLayout";
import { AboutSections } from "../components/AboutSections";

export function AboutPage() {
  return (
    <SiteLayout>
      <main className="bg-white text-charcoal">
        <AboutSections />
      </main>
    </SiteLayout>
  );
}
