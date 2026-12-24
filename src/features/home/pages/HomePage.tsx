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
    <SiteLayout
      pageTitle="International Focus | Engineering Ideas Into Real-World Impact"
      pageDescription="International Focus brings together independent technology and engineering expertise around a shared vision for practical innovation and meaningful impact."
    >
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
