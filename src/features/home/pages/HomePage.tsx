import { SiteLayout } from "../../../shared/layout/SiteLayout";
import {
  CompaniesSection,
  EcosystemSection,
  GroupIntroduction,
  HomeCallToAction,
  HomeHero,
  OriginStory,
  PhilosophySection,
} from "../components/HomeSections";

export function HomePage() {
  return (
    <SiteLayout>
      <main className="bg-white text-charcoal">
        <HomeHero />
        <GroupIntroduction />
        <OriginStory />
        <CompaniesSection />
        <PhilosophySection />
        <EcosystemSection />
        <HomeCallToAction />
      </main>
    </SiteLayout>
  );
}
