import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  Briefcase, 
  TrendingUp,
  Check
} from "lucide-react";
import { Reveal } from "../../Reveal";

export default function SystemTrainingSection({ onEnquire }) {
  const pillars = [
    {
      number: "01",
      title: "Floor-Level Team Coaching",
      tagline: "We train & coach your 15-20 full-time employees directly on your office floor to eliminate founder dependency.",
      highlight: "Whole-Team Alignment",
      pillarBadge: "WORKFORCE COACHING"
    },
    {
      number: "02",
      title: "Builder Expansion Strategies",
      tagline: "Senior advisory partnering with developers to structure regional dominance, joint ventures & multi-site growth.",
      highlight: "Advisory Partnership",
      pillarBadge: "EXPANSION ADVISORY"
    },
    {
      number: "03",
      title: "Global Industry Wisdom",
      tagline: "Distilled from 20+ years of mastery and insights from 2,500+ builders across 10+ countries in our book & podcasts.",
      highlight: "50+ Global Builders",
      pillarBadge: "PROVEN WISDOM"
    },
    {
      number: "04",
      title: "Institutional Tools & SOPs",
      tagline: "Install time-tested organizational systems, management dashboards, hiring SOPs, and governance models.",
      highlight: "15 to 18 Month Horizon",
      pillarBadge: "GOVERNANCE SOPS"
    }
  ];

  return (
    <div id="corporate-training" className="w-full bg-[#030909] text-white selection:bg-[#D4AF37]/30 selection:text-white border-b border-white/[0.08]">
      {/* =========================================================================
          SYSTEM TRAINING HERO + TARGET AUDIENCE & ELIGIBILITY
          ========================================================================= */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 border-b border-white/[0.08] overflow-hidden">
        {/* Ambient Subtle Lighting - Deep Forest-Obsidian & Emerald-Gold */}
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute -top-40 left-1/3 w-[600px] h-[500px] bg-emerald-600/10 rounded-full blur-[140px] opacity-70" 
        />
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute bottom-0 right-10 w-[450px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-[140px] opacity-50" 
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-14 items-center">
            
            {/* LEFT COLUMN: Program Showcase Banner (Order 1 on mobile, Order 1 on desktop) */}
            <div className="lg:col-span-5 order-1 flex justify-center items-center w-full">
              <Reveal delay={100} className="w-full max-w-[340px] sm:max-w-md lg:max-w-none">
                <div className="relative group">
                  {/* Subtle Gold Ambient Glow */}
                  <div className="absolute -inset-1 sm:-inset-1.5 rounded-2xl sm:rounded-3xl bg-linear-to-b from-[#D4AF37]/30 via-[#D4AF37]/10 to-transparent opacity-60 group-hover:opacity-90 blur-lg sm:blur-xl transition-opacity duration-700 pointer-events-none" />
                  
                  {/* Card wrapper */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#08101E] shadow-[0_16px_40px_rgba(0,0,0,0.7)] aspect-square flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.01]">
                    <img 
                      src="/images/Website-Box-4-1024x1024.png"
                      alt="Real Estate Game Changer System Training"
                      className="w-full h-full object-cover sm:object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* RIGHT COLUMN: Target Audience & Criteria (Order 2 on mobile, Order 2 on desktop) */}
            <div className="lg:col-span-7 order-2 flex flex-col justify-center">
              <Reveal delay={0}>
                
                {/* 1. Program Eyebrow */}
                <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 mb-3 sm:mb-5 w-fit">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 shrink-0 animate-pulse" />
                  <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em]">
                    PROGRAM 04 · 15 TO 18 MONTH WHOLE-TEAM ORGANIZATIONAL SCALE
                  </span>
                </div>

                {/* 2. Main Heading */}
                <div className="mb-4 sm:mb-5">
                  <h2 className="text-[1.85rem] xs:text-[2.15rem] sm:text-3xl lg:text-[2.65rem] font-display font-medium text-white tracking-tight leading-[1.12] mb-2 sm:mb-2.5">
                    Enterprise Scale: Who Qualifies for Real Estate <span className="italic text-[#D4AF37] font-normal">System Training?</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    On-site workforce coaching and organizational systems installation for builders, developers, and marketing companies ready for institutional scale:
                  </p>
                </div>

                {/* 3. 3-Col / 2x2 Target Audience Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 sm:mb-7">
                  
                  {/* Audience 1: Builders */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Building2 className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Property Builders
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          High-turnover firms
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 2: Developers */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Land Developers
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Multi-site expansion
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 3: Marketing Company Owners */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px] sm:col-span-1">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Briefcase className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Marketing Company Owners
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Large agency founders
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                </div>

                {/* 4. Institutional Qualification Benchmarks */}
                <div className="mb-6 p-4 rounded-2xl bg-linear-to-r from-emerald-500/10 via-teal-500/5 to-emerald-500/10 border-2 border-emerald-500/30">
                  <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-emerald-500/20">
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      Institutional Scale Benchmarks
                    </span>
                    <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-500/30">
                      On-Site Corporate Scope
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <span className="text-[11px] sm:text-xs text-slate-200">
                        Annual Turnover: <strong className="text-white font-bold">₹75 Cr – ₹100 Cr</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <span className="text-[11px] sm:text-xs text-slate-200">
                        Full-Time Team: <strong className="text-white font-bold">15 to 20 Members</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-emerald-400" />
                      </div>
                      <span className="text-[11px] sm:text-xs text-slate-200">
                        Personal Profit: <strong className="text-white font-bold">₹2 Crore+/year</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5. Enquire Now CTA Button */}
                <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4">
                  <button
                    type="button"
                    onClick={() => onEnquire && onEnquire("Real Estate Game Changer System Training")}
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
                    Duration: Minimum 15 to 18 Months Implementation
                  </span>
                </div>

              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION: WHAT YOU GET & WHAT YOU WILL ACHIEVE
          Core pillars: Core Team Coaching, Expansion Strategies, Global Wisdom, Institutional SOPs
          ========================================================================= */}
      <section className="relative py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-[#08101E] overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl mb-8 sm:mb-12">
            <Reveal delay={0}>
              <span className="text-[10px] sm:text-xs font-bold text-emerald-400 uppercase tracking-[0.2em] block mb-1.5 sm:mb-2">
                THE 4-PILLAR ENTERPRISE TRANSFORMATION MODEL
              </span>
              <h2 className="text-[1.7rem] xs:text-[1.85rem] sm:text-3xl lg:text-4xl font-display font-medium text-white tracking-tight leading-tight">
                Whole-Team Systems Built Directly in Your Office
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-light mt-2 sm:mt-3 leading-relaxed">
                An on-site advisory and coaching partnership to train your core employees on the office floor, eliminate founder micromanagement, and install governance models for regional developer dominance.
              </p>
            </Reveal>
          </div>

          {/* 4 Core Pillars: Responsive cards with rich enterprise detail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-px bg-transparent sm:bg-white/[0.08] sm:border sm:border-white/[0.08] sm:rounded-2xl sm:overflow-hidden sm:shadow-xl">
            {pillars.map((item, idx) => (
              <Reveal 
                key={item.number} 
                delay={idx * 50}
                className="bg-[#0A1222] p-5 sm:p-6 lg:p-7 rounded-xl sm:rounded-none border border-white/[0.06] sm:border-none flex flex-col justify-between group hover:bg-[#0D182E] transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="text-xs sm:text-base font-display font-semibold text-[#D4AF37]">
                      {item.number}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-300/90 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {item.pillarBadge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-display font-semibold text-white tracking-tight leading-snug mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-slate-300 font-light leading-relaxed">
                    {item.tagline}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center gap-1.5 text-[11px] font-semibold text-[#D4AF37]/90 group-hover:text-[#D4AF37] transition-colors">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{item.highlight}</span>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
