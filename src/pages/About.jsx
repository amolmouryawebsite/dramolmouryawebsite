import AboutHero from "../components/sections/about/AboutHero";
import MissionSection from "../components/sections/about/MissionSection";
import FounderIntro from "../components/sections/about/FounderIntro";
import CredentialsSection from "../components/sections/about/CredentialsSection";
import VenturesSection from "../components/sections/about/VenturesSection";
import FounderStory from "../components/sections/about/FounderStory";
import PhilosophySection from "../components/sections/about/PhilosophySection";
import ImpactSection from "../components/sections/about/ImpactSection";
import JourneySection from "../components/sections/about/JourneySection";
import AboutCTA from "../components/sections/about/AboutCTA";
import SEO from "../components/SEO";
import { aboutSchemas } from "../data/seoSchemas";

export default function About() {
  return (
    <main className="w-full overflow-x-hidden">
      <SEO
        title="About Dr. Amol Mourya | PhD in Real Estate, Mission & Journey"
        description="Learn about Dr. Amol Mourya's 20-year journey, his doctoral research in real estate, and his mission to empower 1 Lakh real estate entrepreneurs across India."
        canonical="/about"
        schema={aboutSchemas}
      />
      <AboutHero />
      <MissionSection />
      <FounderIntro />
      <CredentialsSection />
      <VenturesSection />
      <FounderStory />
      <PhilosophySection />
      <ImpactSection />
      <JourneySection />
      <AboutCTA />
    </main>
  );
}