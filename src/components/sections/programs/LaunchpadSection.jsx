import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  TrendingDown, 
  Target, 
  PhoneMissed, 
  ShieldAlert,
  Users,
  Briefcase,
  GraduationCap
} from "lucide-react";
import { Reveal } from "../../Reveal";

const LAUNCHPAD_REGISTRATION_URL = "https://onlineworkshop.dramolmourya.com/";

export default function LaunchpadSection() {
  const learningAreas = [
    {
      number: "01",
      title: "Research & Lead Generation",
      tagline: "Market selection & buyer acquisition"
    },
    {
      number: "02",
      title: "Lead Nurturing & Calling",
      tagline: "Outreach strategy & conversational rapport"
    },
    {
      number: "03",
      title: "Follow-Up & Site Visits",
      tagline: "Pipeline velocity & property presentations"
    },
    {
      number: "04",
      title: "Objection Handling & Negotiation",
      tagline: "Price defense & investor resistance management"
    },
    {
      number: "05",
      title: "Closing & Legal Documentation",
      tagline: "Transaction finalization & contract protocols"
    },
    {
      number: "06",
      title: "Customer Service & Satisfaction",
      tagline: "Post-sale care & compounding referral loops"
    }
  ];

  return (
    <div id="champions-launchpad" className="w-full bg-[#050B14] text-white selection:bg-[#D4AF37]/30 selection:text-white">
      {/* =========================================================================
          LAUNCHPAD HERO + AUDIENCE ECOSYSTEM
          Executive 2-column layout: Left Banner | Right Editorial Hero & Audience
          ========================================================================= */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 border-b border-white/[0.08] overflow-hidden">
        {/* Subtle Ambient Lighting */}
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute -top-40 right-1/4 w-[600px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[140px] opacity-60" 
        />
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute bottom-0 left-10 w-[450px] h-[400px] bg-blue-600/5 rounded-full blur-[140px] opacity-40" 
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-14 items-center">
            
            {/* LEFT COLUMN: PROGRAM SHOWCASE BANNER — On mobile shows first (order-1), on desktop left (lg:order-1) */}
            <div className="lg:col-span-5 order-1 flex justify-center items-center w-full">
              <Reveal delay={100} className="w-full max-w-[340px] sm:max-w-md lg:max-w-none">
                <div className="relative group">
                  {/* Subtle Gold Ambient Glow */}
                  <div className="absolute -inset-1 sm:-inset-1.5 rounded-2xl sm:rounded-3xl bg-linear-to-b from-[#D4AF37]/30 via-[#D4AF37]/10 to-transparent opacity-60 group-hover:opacity-90 blur-lg sm:blur-xl transition-opacity duration-700 pointer-events-none" />
                  
                  {/* Card wrapper: on mobile, image fills flush edge-to-edge with crisp border and subtle rounded corners */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#08101E] shadow-[0_16px_40px_rgba(0,0,0,0.7)] aspect-square flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.01]">
                    <img 
                      src="/images/Rgc-Champions-Launchpad-Banner-1024x1024.png"
                      alt="RGC Champions Launchpad Program"
                      className="w-full h-full object-cover sm:object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      loading="eager"
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            {/* RIGHT COLUMN: TARGET AUDIENCE — On mobile shows second (order-2), on desktop right (lg:order-2) */}
            <div className="lg:col-span-7 order-2 flex flex-col justify-center">
              <Reveal delay={0}>
                
                {/* 1. Program Eyebrow */}
                <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] mb-3 sm:mb-5 w-fit">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D4AF37] shrink-0 animate-pulse" />
                  <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em]">
                    PROGRAM 01 · FOUNDATIONAL SALES MASTERY
                  </span>
                </div>

                {/* 2. Main Heading */}
                <div className="mb-4 sm:mb-5">
                  <h2 className="text-[1.85rem] xs:text-[2.15rem] sm:text-3xl lg:text-[2.65rem] font-display font-medium text-white tracking-tight leading-[1.12] mb-2 sm:mb-2.5">
                    Who Will Benefit Most From <span className="italic text-[#D4AF37] font-normal">Champions Launchpad?</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    The Champions Launchpad is for you if you are a ...
                  </p>
                </div>

                {/* 3. 2x2 Uniform Audience Grid (Elevated with subtle glassmorphic borders and hover depth) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 sm:mb-8">
                  
                  {/* Audience 1: Real Estate Agents & Brokers */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Users className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Real Estate Agents & Brokers
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Sales & client mastery
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 2: Channel Partners */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Briefcase className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Channel Partners
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Developer & buyer networks
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 3: Freshers */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Freshers
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Career launch in real estate
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                  {/* Audience 4: Real Estate Enthusiasts */}
                  <div className="relative group p-3.5 sm:p-4 rounded-2xl bg-linear-to-br from-[#0F1C33]/90 via-[#0D182B]/80 to-[#0A1322]/90 border border-white/[0.08] hover:border-[#D4AF37]/50 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-0.5 min-h-[70px] sm:min-h-[76px]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 text-[#D4AF37] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-[#D4AF37]/25 transition-all duration-300 shadow-xs">
                        <Compass className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-semibold text-white tracking-tight group-hover:text-[#D4AF37] transition-colors truncate">
                          Real Estate Enthusiasts
                        </h2>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 font-light truncate mt-0.5">
                          Core sales fundamentals
                        </p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37]/60 group-hover:text-[#D4AF37] group-hover:scale-110 shrink-0 transition-all duration-300" />
                  </div>

                </div>

                {/* 4. Glossy, Animated Eye-Catching CTA Button */}
                <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4">
                  <a
                    href={LAUNCHPAD_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 sm:px-11 sm:py-4.5 rounded-2xl bg-linear-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-size-[200%_auto] hover:bg-position-[right_center] text-slate-950 font-black text-sm sm:text-base tracking-wider uppercase transition-all duration-500 shadow-[0_12px_40px_-5px_rgba(212,175,55,0.55),0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_20px_50px_-5px_rgba(212,175,55,0.75),0_0_35px_rgba(212,175,55,0.6)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#050B14]"
                  >
                    {/* Ambient Glow Pulse behind the button */}
                    <span 
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-2xl blur-lg opacity-50 group-hover:opacity-90 transition-opacity duration-500 bg-[#D4AF37] -z-10 animate-pulse" 
                    />

                    {/* Glossy Diagonal Shimmer Flare */}
                    <span 
                      aria-hidden="true"
                      className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" 
                    />

                    {/* Subtle Sparkle Icon */}
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950/80 shrink-0 animate-spin duration-700 relative z-10" />

                    {/* Button Text */}
                    <span className="relative z-10 tracking-wider font-black">Register Now</span>

                    {/* Arrow Icon with Hover slide */}
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10" />
                  </a>

                  {/* Trust Micro-Text aligned alongside button on desktop */}
                  <span className="text-[11px] sm:text-xs text-slate-400 font-normal tracking-wide text-center sm:text-left">
                    Instant access to the workshop portal
                  </span>
                </div>

              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION: YOUR LEARNING JOURNEY — WHAT WILL YOU LEARN?
          Mobile-optimized compact 2-column layout & Desktop 3-column grid
          ========================================================================= */}
      <section className="relative py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-[#08101E] border-b border-white/[0.08] overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl mb-6 sm:mb-12">
            <Reveal delay={0}>
              <span className="text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] block mb-1.5 sm:mb-2">
                THE 6-PILLAR FRAMEWORK
              </span>
              <h2 className="text-[1.7rem] xs:text-[1.85rem] sm:text-3xl lg:text-4xl font-display font-medium text-white tracking-tight leading-tight">
                What You Will Learn & Systematically Execute
              </h2>
            </Reveal>
          </div>

          {/* Six Learning Topics: Compact 2-column on Mobile, 3-column on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-px bg-transparent sm:bg-white/[0.08] sm:border sm:border-white/[0.08] sm:rounded-2xl sm:overflow-hidden sm:shadow-xl">
            {learningAreas.map((item, idx) => (
              <Reveal 
                key={item.number} 
                delay={idx * 40}
                className="bg-[#0A1222] p-3 sm:p-6 lg:p-7 rounded-xl sm:rounded-none border border-white/[0.06] sm:border-none flex flex-col justify-between group hover:bg-[#0D182E] transition-colors duration-300"
              >
                <div>
                  {/* Item Number */}
                  <div className="flex items-center justify-between mb-1.5 sm:mb-3">
                    <span className="text-xs sm:text-base font-display font-semibold text-[#D4AF37]">
                      {item.number}
                    </span>
                    <span className="w-3 sm:w-5 h-px bg-[#D4AF37]/30 group-hover:w-6 sm:group-hover:w-8 group-hover:bg-[#D4AF37] transition-all duration-300" />
                  </div>

                  {/* Topic Title */}
                  <h3 className="text-xs sm:text-base font-display font-semibold text-white tracking-tight leading-snug mb-1 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Supporting Description */}
                  <p className="text-[10px] sm:text-[13px] text-slate-300 font-light leading-snug sm:leading-relaxed">
                    {item.tagline}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION: PROBLEM AWARENESS & FINAL LAUNCHPAD CTA
          Mobile flow: Heading & Intro -> 5 Problem Rows -> "Recognize yourself in any of these?" Closing at the LAST!
          ========================================================================= */}
      <section className="relative py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 bg-[#050B14] border-b border-white/[0.08] overflow-hidden">
        {/* Subtle Ambient Atmosphere */}
        <div 
          aria-hidden="true" 
          className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 w-[450px] h-[350px] bg-[#D4AF37]/5 rounded-full blur-[130px]" 
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 xl:gap-16 items-start">
            
            {/* LEFT COLUMN: Eyebrow, Heading, Intro (On desktop also has closing CTA; on mobile closing moves to end) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <Reveal delay={0}>
                <div>
                  {/* Eyebrow */}
                  <span className="text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] block mb-1.5 sm:mb-2.5">
                    THE 5 BIGGEST SALES HURDLES
                  </span>

                  {/* Heading */}
                  <h2 className="text-[1.7rem] xs:text-[1.85rem] sm:text-3xl lg:text-4xl font-display font-medium text-white tracking-tight leading-[1.18] mb-2.5 sm:mb-4">
                    Do Any of These Daily <span className="italic text-[#D4AF37] font-normal">Struggles Sound Familiar?</span>
                  </h2>

                  {/* Introduction */}
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed mb-4 sm:mb-8">
                    Real estate success isn't about luck—it's about proven habits. The Champions Launchpad replaces these common industry pitfalls with step-by-step guidance and battle-tested deal conversion systems.
                  </p>
                </div>

                {/* Desktop-only placement of Closing Message & Launchpad CTA */}
                <div className="hidden lg:block pt-6 sm:pt-8 border-t border-white/[0.08]">
                  <h3 className="text-base sm:text-lg font-display font-semibold text-white tracking-tight mb-1.5">
                    Recognize yourself in any of these?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light mb-5 sm:mb-6">
                    Take the next step toward building your real estate sales skills.
                  </p>
                  <div>
                    <a
                      href={LAUNCHPAD_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 sm:px-11 sm:py-4.5 rounded-2xl bg-linear-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-size-[200%_auto] hover:bg-position-[right_center] text-slate-950 font-black text-sm sm:text-base tracking-wider uppercase transition-all duration-500 shadow-[0_12px_40px_-5px_rgba(212,175,55,0.55),0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_20px_50px_-5px_rgba(212,175,55,0.75),0_0_35px_rgba(212,175,55,0.6)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#050B14]"
                    >
                      {/* Ambient Glow Pulse */}
                      <span 
                        aria-hidden="true"
                        className="absolute -inset-1 rounded-2xl blur-lg opacity-50 group-hover:opacity-90 transition-opacity duration-500 bg-[#D4AF37] -z-10 animate-pulse" 
                      />

                      {/* Glossy Diagonal Shimmer Flare */}
                      <span 
                        aria-hidden="true"
                        className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" 
                      />

                      {/* Sparkle Icon */}
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950/80 shrink-0 animate-spin duration-700 relative z-10" />

                      {/* Button Text */}
                      <span className="relative z-10 tracking-wider font-black">Register Now</span>

                      {/* Arrow Icon with Hover slide */}
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* RIGHT COLUMN: Five Compact Problem Rows */}
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="border-t border-white/[0.08]">
                  {/* Problem 01: Unclear Career Direction */}
                  <div className="py-3 sm:py-4 border-b border-white/[0.08] flex items-start gap-3 group hover:border-[#D4AF37]/40 transition-colors">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] border border-white/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#D4AF37]/10 transition-colors">
                      <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight mb-0.5 group-hover:text-[#D4AF37] transition-colors">
                        Unclear Career Direction
                      </h4>
                      <p className="text-[11px] sm:text-[13px] text-slate-400 font-light leading-relaxed">
                        Unsure how to build a successful real estate career?
                      </p>
                    </div>
                  </div>

                  {/* Problem 02: Effort Without Results */}
                  <div className="py-3 sm:py-4 border-b border-white/[0.08] flex items-start gap-3 group hover:border-[#D4AF37]/40 transition-colors">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] border border-white/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#D4AF37]/10 transition-colors">
                      <TrendingDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight mb-0.5 group-hover:text-[#D4AF37] transition-colors">
                        Effort Without Results
                      </h4>
                      <p className="text-[11px] sm:text-[13px] text-slate-400 font-light leading-relaxed">
                        Working consistently but struggling to see progress?
                      </p>
                    </div>
                  </div>

                  {/* Problem 03: Poor-Quality Leads */}
                  <div className="py-3 sm:py-4 border-b border-white/[0.08] flex items-start gap-3 group hover:border-[#D4AF37]/40 transition-colors">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] border border-white/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#D4AF37]/10 transition-colors">
                      <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight mb-0.5 group-hover:text-[#D4AF37] transition-colors">
                        Poor-Quality Leads
                      </h4>
                      <p className="text-[11px] sm:text-[13px] text-slate-400 font-light leading-relaxed">
                        Spending on lead generation without getting the right prospects?
                      </p>
                    </div>
                  </div>

                  {/* Problem 04: Missed Follow-Ups & Site Visits */}
                  <div className="py-3 sm:py-4 border-b border-white/[0.08] flex items-start gap-3 group hover:border-[#D4AF37]/40 transition-colors">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] border border-white/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#D4AF37]/10 transition-colors">
                      <PhoneMissed className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight mb-0.5 group-hover:text-[#D4AF37] transition-colors">
                        Missed Follow-Ups & Site Visits
                      </h4>
                      <p className="text-[11px] sm:text-[13px] text-slate-400 font-light leading-relaxed">
                        Losing interested clients because follow-ups or site visits aren't effective?
                      </p>
                    </div>
                  </div>

                  {/* Problem 05: Lack of Self-Confidence */}
                  <div className="py-3 sm:py-4 border-b border-white/[0.08] flex items-start gap-3 group hover:border-[#D4AF37]/40 transition-colors">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/[0.04] border border-white/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#D4AF37]/10 transition-colors">
                      <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37]" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight mb-0.5 group-hover:text-[#D4AF37] transition-colors">
                        Lack of Self-Confidence
                      </h4>
                      <p className="text-[11px] sm:text-[13px] text-slate-400 font-light leading-relaxed">
                        Know the industry but struggle to trust your own abilities?
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mobile-only placement of Closing Message & Launchpad CTA: Shows at the VERY LAST after the 5 problems! */}
                <div className="block lg:hidden pt-8 mt-8 border-t border-white/[0.08] text-center">
                  <h3 className="text-base font-semibold text-white tracking-tight mb-1.5">
                    Recognize yourself in any of these?
                  </h3>
                  <p className="text-xs text-slate-300 font-light mb-5 max-w-sm mx-auto">
                    Take the next step toward building your real estate sales skills.
                  </p>
                  <div className="w-full flex justify-center">
                    <a
                      href={LAUNCHPAD_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto sm:min-w-[280px] sm:max-w-md px-8 py-4 sm:px-11 rounded-2xl bg-linear-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-size-[200%_auto] hover:bg-position-[right_center] text-slate-950 font-black text-sm tracking-wider uppercase transition-all duration-500 shadow-[0_12px_40px_-5px_rgba(212,175,55,0.55),0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_20px_50px_-5px_rgba(212,175,55,0.75),0_0_35px_rgba(212,175,55,0.6)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#050B14]"
                    >
                      {/* Ambient Glow Pulse */}
                      <span 
                        aria-hidden="true"
                        className="absolute -inset-1 rounded-2xl blur-lg opacity-50 group-hover:opacity-90 transition-opacity duration-500 bg-[#D4AF37] -z-10 animate-pulse" 
                      />

                      {/* Glossy Diagonal Shimmer Flare */}
                      <span 
                        aria-hidden="true"
                        className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" 
                      />

                      {/* Sparkle Icon */}
                      <Sparkles className="w-4 h-4 text-slate-950/80 shrink-0 animate-spin duration-700 relative z-10" />

                      {/* Button Text */}
                      <span className="relative z-10 tracking-wider font-black">Register Now</span>

                      {/* Arrow Icon */}
                      <ArrowRight className="w-4 h-4 text-slate-950 shrink-0 transition-transform duration-300 group-hover:translate-x-1 relative z-10" />
                    </a>
                  </div>
                </div>

              </Reveal>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
