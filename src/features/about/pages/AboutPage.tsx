import { SiteLayout } from "../../../shared/layout/SiteLayout";
import { AboutSections } from "../components/AboutSections";

export function AboutPage() {
  return (
    <SiteLayout
      pageTitle="About Us | International Focus"
      pageDescription="Discover the vision, mission, founding purpose and values behind International Focus and its shared engineering identity."
    >
      <main className="bg-white text-charcoal">
        <AboutSections />
      </main>
    </SiteLayout>
  );
}
