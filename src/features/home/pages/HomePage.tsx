import { SiteLayout } from "../../../shared/layout/SiteLayout";
import {
  CompaniesSection,
  EcosystemSection,
  GroupIntroduction,
  HomeCallToAction,
  HomeHero,
  OriginStory,
  PeopleDevelopmentSection,
  PhilosophySection,
  StoreSection,
} from "../components/HomeSections";

export function HomePage() {
  return (
    <SiteLayout
      pageTitle="International Focus | Engineering Ideas Into Real-World Impact"
      pageDescription="International Focus connects people, knowledge and independent engineering expertise through practical learning, innovation and real-world application."
    >
      <main className="bg-white text-charcoal">
        <HomeHero />
        <GroupIntroduction />
        <OriginStory />
        <PeopleDevelopmentSection />
        <CompaniesSection />
        <PhilosophySection />
        <EcosystemSection />
        <StoreSection />
        <HomeCallToAction />
      </main>
    </SiteLayout>
  );
}