import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Building, 
  TrendingUp, 
  Briefcase, 
  Users 
} from "lucide-react";
import { Reveal } from "../../Reveal";

export default function MastermindSection({ onEnquire }) {
  const learningAreas = [
    {
      number: "01",
      title: "Double Your Agency Profits",
      tagline: "Corporate deal structuring, profit-first economics & compounding cash flow.",
      stage: "Stage 01 · Revenue"
    },
    {
      number: "02",
      title: "Build Self-Running Teams",
      tagline: "Proven hiring frameworks, manager SOPs & delegation blueprints to eliminate founder micromanagement.",
      stage: "Stage 02 · Systems"
    },
    {
      number: "03",
      title: "Developer Project Mandates",
      tagline: "How to pitch, win, and close exclusive multi-crore project mandates directly from builders.",
      stage: "Stage 03 · Mandates"
    },
    {
      number: "04",
      title: "12-Month Live Advisory",
      tagline: "Monthly strategic war-rooms, milestone tracking & live handholding with Dr. Amol Mourya.",
      stage: "Stage 04 · Scale"
    }
  ];

  return (
    <div id="rgc-mastermind" className="w-full bg-[#060E1D] text-white selection:bg-[#D4AF37]/30 selection:text-white border-b border-white/[0.08]">
      {/* =========================================================================
          MASTERMIND HERO + ELIGIBILITY SHOWCASE
          ========================================================================= */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 border-b border-white/[0.08] overflow-hidden">
        {/* Ambient Subtle Lighting - Midnight Sapphire & Burnished Gold */}
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute -top-40 left-1/4 w-[600px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] opacity-70" 
        />
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute bottom-0 right-10 w-[450px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-[140px] opacity-50" 
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-14 items-center">
            
            {/* LEFT COLUMN: Mastermind Showcase Banner (Order 1 on mobile, Order 1 on desktop) */}
            <div className="lg:col-span-5 order-1 flex justify-center items-center w-full">
              <Reveal delay={100} className="w-full max-w-[340px] sm:max-w-md lg:max-w-none">
                <div className="relative group">
                  {/* Subtle Gold Ambient Glow */}
                  <div className="absolute -inset-1 sm:-inset-1.5 rounded-2xl sm:rounded-3xl bg-linear-to-b from-[#D4AF37]/30 via-[#D4AF37]/10 to-transparent opacity-60 group-hover:opacity-90 blur-lg sm:blur-xl transition-opacity duration-700 pointer-events-none" />
                  
                  {/* Card wrapper */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#08101E] shadow-[0_16px_40px_rgba(0,0,0,0.7)] aspect-square flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.01]">
                    <img 
                      src="/images/photo_3_2026-05-22_14-29-22-1024x1024.jpg"
                      alt="The RGC Mastermind Program"
                      className="w-full h-full object-cover sm:object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* RIGHT COLUMN: Target Audience & Context (Order 2 on mobile, Order 2 on desktop) */}
            <div className="lg:col-span-7 order-2 flex flex-col justify-center">
              <Reveal delay={0}>
                
                {/* 1. Program Eyebrow */}
                <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] mb-3 sm:mb-5 w-fit">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4AF37] shrink-0 animate-pulse" />
                  <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em]">
                    PROGRAM 02 · 1-YEAR ADVANCED AGENCY ACCELERATOR
                  </span>
                </div>

                {/* 2. Main Heading */}
                <div className="mb-4 sm:mb-5">
                  <h2 className="text-[1.85rem] xs:text-[2.15rem] sm:text-3xl lg:text-[2.65rem] font-display font-medium text-white tracking-tight leading-[1.12] mb-2 sm:mb-2.5">
                    Exclusively for Real Estate <span className="italic text-[#D4AF37] font-normal">Agency Owners, Partners & Leaders</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Designed for ambitious real estate founders looking to double operational margins and transition to self-sustaining sales teams:
                  </p>
                </div>

                {/* 3. 2x2 Uniform Audience Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 sm:mb-8">
                  
                  {/* Audience 1 */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Building className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Agency Owners & Partners
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          High-retainer scaling
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 2 */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Sales Team Leaders
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          High conversion standards
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 3 */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Briefcase className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Experienced Operators
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Consistent monthly closures
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 4 */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Users className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Expansion-Ready Firms
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Autonomous team scaling
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                </div>

                {/* 4. Enquire Now CTA Button */}
                <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4">
                  <button
                    type="button"
                    onClick={() => onEnquire && onEnquire("The RGC Mastermind")}
                    className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 sm:px-11 sm:py-4.5 rounded-2xl bg-linear-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-size-[200%_auto] hover:bg-position-[right_center] text-slate-950 font-black text-sm sm:text-base tracking-wider uppercase transition-all duration-500 shadow-[0_12px_40px_-5px_rgba(212,175,55,0.55),0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_20px_50px_-5px_rgba(212,175,55,0.75),0_0_35px_rgba(212,175,55,0.6)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#050B14] cursor-pointer"
                  >
                    <span 
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-2xl blur-lg opacity-50 group-hover:opacity-90 transition-opacity duration-500 bg-[#D4AF37] -z-10 animate-pulse" 
                    />
                    <span 
                      aria-hidden="true"
                      className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" 
                    />
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950/80 shrink-0 animate-spin duration-700 relative z-10" />
                    <span className="relative z-10 tracking-wider font-black">Enquire Now</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10" />
                  </button>

                  <span className="text-[11px] sm:text-xs text-slate-400 font-normal tracking-wide text-center sm:text-left">
                    Direct enquiry for Mastermind cohort
                  </span>
                </div>

              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION: YOUR LEARNING JOURNEY — WHAT WILL YOU LEARN?
          Focused, clean 4-pillar layout in simple short words
          ========================================================================= */}
      <section className="relative py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-[#08101E] overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl mb-6 sm:mb-12">
            <Reveal delay={0}>
              <span className="text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] block mb-1.5 sm:mb-2">
                THE 1-YEAR EXECUTIVE ROADMAP
              </span>
              <h2 className="text-[1.7rem] xs:text-[1.85rem] sm:text-3xl lg:text-4xl font-display font-medium text-white tracking-tight leading-tight">
                The 4-Stage Agency Scale Architecture
              </h2>
            </Reveal>
          </div>

          {/* 4 Pillars: 1-col mobile, 2-col tablet, 4-col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-px bg-transparent sm:bg-white/[0.08] sm:border sm:border-white/[0.08] sm:rounded-2xl sm:overflow-hidden sm:shadow-xl">
            {learningAreas.map((item, idx) => (
              <Reveal 
                key={item.number} 
                delay={idx * 50}
                className="bg-[#0A1222] p-4 sm:p-6 lg:p-7 rounded-xl sm:rounded-none border border-white/[0.06] sm:border-none flex flex-col justify-between group hover:bg-[#0D182E] transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="text-xs sm:text-base font-display font-semibold text-[#D4AF37]">
                      {item.number}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-sky-400/80 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                      {item.stage}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-display font-semibold text-white tracking-tight leading-snug mb-1.5 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-slate-300 font-light leading-snug sm:leading-relaxed">
                    {item.tagline}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
