import { Reveal } from "../../Reveal";
import { programsPageData } from "../../../data/programs";
import { rgcCourses } from "../../../data/programsDetailed";
import { 
  Sparkles, 
  ArrowDown, 
  ArrowRight
} from "lucide-react";

export default function ProgramsHero() {
  const tierBadges = [
    { label: "FOUNDATIONAL", color: "bg-amber-400/15 text-amber-300 border-amber-400/30" },
    { label: "1-YR ACCELERATOR", color: "bg-sky-400/15 text-sky-300 border-sky-400/30" },
    { label: "1-ON-1 CEO", color: "bg-yellow-400/15 text-yellow-200 border-yellow-400/30" },
    { label: "ORG SYSTEM", color: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30" },
    { label: "IPO BOARDROOM", color: "bg-purple-400/15 text-purple-200 border-purple-400/30" }
  ];

  return (
    <section className="relative pt-24 pb-12 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 px-4 sm:px-6 lg:px-8 xl:px-12 bg-[#050B14] text-white overflow-hidden">
      {/* Cinematic Ambient Lighting Gradients */}
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-linear-to-b from-[#d4af37]/15 via-blue-500/10 to-transparent blur-[140px] opacity-75"
      />
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 w-[450px] h-[450px] bg-gold/10 rounded-full blur-[130px] opacity-60"
      />
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[130px] opacity-50"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
          <Reveal delay={0}>
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gold/10 border border-gold/30 text-gold-soft mb-5 sm:mb-6 backdrop-blur-md shadow-xs max-w-full">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold shrink-0 animate-pulse" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#d8b56a]">
                {programsPageData.hero.eyebrow}
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            {/* Main Headline */}
            <h1 className="text-[2.25rem] xs:text-[2.6rem] sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-4 sm:mb-6 leading-[1.2] sm:leading-[1.12] tracking-tight">
              Real Estate Game Changer <span className="text-gold-gradient drop-shadow-sm block sm:inline pt-0.5 pb-1.5 sm:pb-2">Programs</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            {/* Value Proposition */}
            <p className="text-sm sm:text-lg md:text-xl text-white/85 font-light max-w-3xl mx-auto leading-relaxed px-1 sm:px-0">
              {programsPageData.hero.description}
            </p>
          </Reveal>
        </div>

        {/* Quick Navigation Track Selector - Visible on Desktop/Tablet, Hidden on Mobile */}
        <div className="hidden md:block mt-8 sm:mt-10">
          <Reveal delay={300}>
            <div className="pt-4 border-t border-white/10 text-left">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-5 flex items-center justify-center gap-1.5 text-center">
                <ArrowDown className="w-3 h-3 text-gold animate-bounce" />
                <span>Navigate Directly To Your Growth Tier</span>
                <ArrowDown className="w-3 h-3 text-gold animate-bounce" />
              </p>
              
              {/* Balanced Grid for Tablet and Desktop */}
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 max-w-6xl mx-auto">
                {rgcCourses.map((course, idx) => {
                  const badge = tierBadges[idx] || {
                    label: course.heroTierLabel || "PROGRAM",
                    color: "bg-gold/15 text-gold border-gold/30"
                  };

                  return (
                    <a
                      key={course.id}
                      href={`#${course.id}`}
                      className="group relative flex flex-col justify-between p-4 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-gold shadow-md transition-all duration-300 active:scale-[0.98] cursor-pointer hover:-translate-y-1 h-full min-h-[140px]"
                    >
                      <div className="flex flex-col">
                        {/* Top row: Badge and Arrow */}
                        <div className="flex items-center justify-between mb-2.5">
                          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded tracking-wider border ${badge.color}`}>
                            {badge.label}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-gold/60 group-hover:text-gold group-hover:translate-x-1 transition-all shrink-0" />
                        </div>

                        {/* Program Name */}
                        <div className="text-sm font-bold text-white group-hover:text-gold leading-snug transition-colors line-clamp-2">
                          {course.title}
                        </div>
                      </div>

                      {/* Target Audience */}
                      <div className="mt-3 pt-2.5 border-t border-white/5">
                        <span className="text-slate-400 font-semibold block text-[10px] uppercase tracking-wider mb-0.5">
                          For:
                        </span>
                        <p className="text-[11px] text-slate-300 leading-snug font-normal">
                          {course.targetAudienceHeadline || course.whoIsFor}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
