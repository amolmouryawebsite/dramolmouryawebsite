import ProgramsHero from "../components/sections/programs/ProgramsHero";
import DetailedProgramGrid from "../components/sections/programs/DetailedProgramGrid";
import ProcessSection from "../components/sections/programs/ProcessSection";
import SEO from "../components/SEO";
import { programsSchemas } from "../data/seoSchemas";

export default function Programs() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#050B14]">
      <SEO
        title="Real Estate Coaching Programs & Systems | Dr. Amol Mourya"
        description="Explore proven real estate growth programs by Dr. Amol Mourya: RGC Champions Launchpad, Mastermind, CEO Coaching, and Corporate System Training."
        canonical="/programs"
        schema={programsSchemas}
      />
      <ProgramsHero />
      <DetailedProgramGrid />
      <ProcessSection />
    </main>
  );
}
