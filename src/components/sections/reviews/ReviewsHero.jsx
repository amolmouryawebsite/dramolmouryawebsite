import { Reveal } from "../../Reveal";
import { reviewsPageData } from "../../../data/reviews";
import { Sparkles, ShieldCheck, Star, Users, CheckCircle2, ArrowDown } from "lucide-react";

export default function ReviewsHero() {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 px-5 sm:px-6 lg:px-12 bg-ink text-white overflow-hidden">
      {/* Ambient Lighting Gradients */}
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] h-[500px] bg-linear-to-b from-gold/15 via-blue-500/10 to-transparent blur-[140px] opacity-70"
      />
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[130px] opacity-60"
      />
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[130px] opacity-50"
      />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <Reveal delay={0}>
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold-soft mb-6 backdrop-blur-md shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d8b56a]">
              {reviewsPageData.hero.eyebrow}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
            <span className="text-[10px] font-bold text-white/70 uppercase tracking-widest flex items-center gap-1">
              <Star className="w-3 h-3 text-gold fill-gold" />
              Verified Case Studies
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          {/* Display Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6 sm:mb-8 leading-[1.08] tracking-tight">
            Quiet, <span className="text-gold-gradient drop-shadow-sm">measurable,</span> repeatable.
          </h1>
        </Reveal>

        <Reveal delay={200}>
          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-white/85 font-light max-w-3xl mx-auto leading-relaxed mb-8 sm:mb-10">
            {reviewsPageData.hero.description}
          </p>

          {/* Social Proof & Audience Segment Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-white/90 backdrop-blur-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
              Field Agents & Brokers
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-white/90 backdrop-blur-xs font-semibold">
              <Users className="w-3.5 h-3.5 text-gold" />
              Marketing Agency Founders
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-white/90 backdrop-blur-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              Corporate Builders & CEOs
            </span>
          </div>
        </Reveal>

        {/* Action Anchor to Case Studies */}
        <Reveal delay={300}>
          <div className="pt-2 border-t border-white/10">
            <a
              href="#featured-stories"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-gold/30 hover:border-gold text-xs font-bold text-white hover:text-gold uppercase tracking-wider transition-all duration-300 shadow-sm hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore Verified Client Stories</span>
              <ArrowDown className="w-3.5 h-3.5 text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

