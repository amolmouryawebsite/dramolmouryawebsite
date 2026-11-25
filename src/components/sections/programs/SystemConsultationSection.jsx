import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Building2, 
  Briefcase, 
  Users, 
  Check
} from "lucide-react";
import { Reveal } from "../../Reveal";

export default function SystemConsultationSection({ onEnquire }) {
  const pillars = [
    {
      number: "01",
      title: "Diagnostic Gap Research",
      tagline: "In-depth organizational research to pinpoint operational gaps, departmental friction, and stalled corporate momentum.",
      highlight: "Organizational Audit",
      pillarBadge: "DIAGNOSTIC AUDIT"
    },
    {
      number: "02",
      title: "Conflict Resolution & Alignment",
      tagline: "Resolve senior staff friction, lack of motivation, and inter-departmental silos across middle & top management.",
      highlight: "Management Harmony",
      pillarBadge: "CONFLICT RESOLUTION"
    },
    {
      number: "03",
      title: "Tier-1 Governance Systems",
      tagline: "Custom-designed training and corporate governance frameworks equivalent to insights from the top 5 global research firms.",
      highlight: "Tier-1 Global Caliber",
      pillarBadge: "GLOBAL GOVERNANCE"
    },
    {
      number: "04",
      title: "Path to Public Listing (IPO 2047)",
      tagline: "Strategic roadmap, corporate restructuring, and financial hygiene aligned with our mission to take 50+ real estate firms to IPO by 2047.",
      highlight: "IPO Structuring",
      pillarBadge: "IPO 2047 ROADMAP"
    }
  ];

  return (
    <div id="system-consultation" className="w-full bg-[#020408] text-white selection:bg-[#D4AF37]/30 selection:text-white border-b border-white/[0.08]">
      {/* =========================================================================
          SYSTEM TRAINING + CONSULTATION HERO & AUDIENCE
          ========================================================================= */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 border-b border-white/[0.08] overflow-hidden">
        {/* Ambient Subtle Lighting - Imperial Ultra-Black & Royal Platinum Gold */}
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute -top-40 right-1/4 w-[600px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] opacity-70" 
        />
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute bottom-0 left-10 w-[450px] h-[400px] bg-[#D4AF37]/15 rounded-full blur-[140px] opacity-50" 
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
                      src="/images/System-Consultation-1024x1024.png"
                      alt="RGC System Training + Consultation"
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
                <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-200 mb-3 sm:mb-5 w-fit">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-300 shrink-0 animate-pulse" />
                  <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em]">
                    PROGRAM 05 · TIER-1 STRATEGIC CONSULTATION & IPO ADVISORY
                  </span>
                </div>

                {/* 2. Main Heading */}
                <div className="mb-4 sm:mb-5">
                  <h2 className="text-[1.85rem] xs:text-[2.15rem] sm:text-3xl lg:text-[2.65rem] font-display font-medium text-white tracking-tight leading-[1.12] mb-2 sm:mb-2.5">
                    Tier-1 Strategic Advisory: Built for <span className="italic text-[#D4AF37] font-normal">Large-Scale Developers & Enterprises</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    Direct strategic collaboration with Dr. Amol Mourya for established real estate organizations positioning for institutional capital, multi-city expansion, and public listing:
                  </p>
                </div>

                {/* 3. Target Audience Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 sm:mb-7">
                  
                  {/* Audience 1 */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Building2 className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Boards of Directors
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Top corporate governance
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 2 */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Briefcase className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Department Heads
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Cross-functional leaders
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 3 */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Users className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Middle Management
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Operational bridge
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                </div>

                {/* 4. Conglomerate Boardroom Mandate Protocol */}
                <div className="mb-6 p-4 rounded-2xl bg-linear-to-r from-purple-500/15 via-[#D4AF37]/10 to-purple-500/15 border-2 border-purple-400/30">
                  <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-purple-400/20">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37] flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                      Boardroom Mandate Protocol
                    </span>
                    <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-purple-400/20 text-purple-200 border border-purple-400/30">
                      Tier-1 Enterprise Scope
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#D4AF37]" />
                      </div>
                      <span className="text-[11px] sm:text-xs text-slate-200">
                        Annual Turnover: <strong className="text-white font-bold">₹1,500 Cr – ₹2,000 Crore</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#D4AF37]" />
                      </div>
                      <span className="text-[11px] sm:text-xs text-slate-200">
                        Workforce Scale: <strong className="text-white font-bold">100–200 Full-Time Staff</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5. Enquire Now CTA Button */}
                <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4">
                  <button
                    type="button"
                    onClick={() => onEnquire && onEnquire("RGC System Training + Consultation")}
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
                    Exclusive Strategic Partnership with Dr. Amol Mourya
                  </span>
                </div>

              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION: WHAT YOU GET & WHAT YOU WILL ACHIEVE
          Diagnostic research, conflict resolution, tailored coaching & IPO structuring
          ========================================================================= */}
      <section className="relative py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-[#08101E] overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl mb-8 sm:mb-12">
            <Reveal delay={0}>
              <span className="text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] block mb-1.5 sm:mb-2">
                CONGLOMERATE TRANSFORMATION ARCHITECTURE
              </span>
              <h2 className="text-[1.7rem] xs:text-[1.85rem] sm:text-3xl lg:text-4xl font-display font-medium text-white tracking-tight leading-tight">
                Tier-1 Strategic Intervention & Public Listing (IPO)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-light mt-2 sm:mt-3 leading-relaxed">
                Handholding through system training and consultation equivalent to tier-1 global research firms to break corporate plateaus, resolve departmental friction, and align with our national mission to take 50+ real estate firms to IPO by 2047.
              </p>
            </Reveal>
          </div>

          {/* 4 Core Pillars */}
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
                    <span className="text-[9px] font-bold uppercase tracking-wider text-purple-300/90 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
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
