import { 
  ArrowRight, 
  PlayCircle, 
  Sparkles, 
  Award, 
  Star, 
  TrendingUp, 
  Users 
} from 'lucide-react'

import { hero } from '../../../data/site'
import Container from '../../ui/Container'
import ButtonLink from '../../ui/ButtonLink'
import { Reveal } from '../../Reveal'

import portrait from '../../../assets/images/amol-portrait.png'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-ink pt-20 text-white sm:pt-24"
    >
      {/* Background glow effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[#d8b56a] opacity-[0.08] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[#d8b56a] opacity-[0.06] blur-3xl"
      />

      <Container>
        <div className="mx-auto grid w-full items-start gap-10 py-8 pb-14 sm:gap-12 sm:py-14 sm:pb-18 md:grid-cols-[1.1fr_0.9fr] md:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-16 lg:pb-24">

          {/* Left Column: Identity, Value Proposition, Action & Comprehensive Credibility */}
          <div className="flex flex-col">
            {/* Prestigious Eyebrow Badges */}
            <Reveal delay={0}>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d8b56a]/40 bg-[#d8b56a]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#f0d58c] sm:text-xs sm:tracking-[0.18em]">
                  <Sparkles className="h-3.5 w-3.5 text-[#d8b56a] animate-pulse shrink-0" />
                  <span>{hero.eyebrow}</span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white/90 sm:text-xs">
                  <Award className="h-3.5 w-3.5 text-[#d8b56a] shrink-0" />
                  <span>{hero.badge}</span>
                </div>
              </div>
            </Reveal>

            {/* Main Headline & Value Proposition */}
            <Reveal delay={100}>
              <h1 className="mt-4 text-[2.25rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-4xl lg:text-6xl xl:text-7xl font-display">
                {hero.name}
              </h1>
              <p className="mt-2 text-xl font-display font-medium text-gold-gradient sm:text-2xl md:text-xl lg:text-3xl leading-snug">
                {hero.headline}
              </p>
            </Reveal>

            {/* Mission Statement */}
            <Reveal delay={200}>
              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base md:text-sm lg:text-lg">
                {hero.mission}
              </p>
            </Reveal>

            {/* Primary & Secondary Call To Actions (Enlarged & High-Converting) */}
            <Reveal delay={250}>
              <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-5 md:flex-col md:items-stretch md:gap-3 lg:flex-row lg:items-center lg:gap-5">
                <ButtonLink
                  href={hero.primaryCta.href}
                  className="w-full sm:w-auto sm:min-w-[230px] md:w-full md:min-w-0 lg:w-auto lg:min-w-[230px] px-8 sm:px-10 md:px-5 md:py-3.5 lg:px-10 lg:py-4 text-base md:text-sm lg:text-base font-bold justify-center border border-transparent shadow-xl shadow-[#d8b56a]/25 hover:shadow-[0_12px_35px_rgba(216,181,106,0.45)] transition-all duration-300"
                >
                  {hero.primaryCta.label}
                  <ArrowRight className="h-5 w-5" />
                </ButtonLink>

                <ButtonLink
                  href={hero.secondaryCta.href}
                  variant="ghostLight"
                  className="w-full sm:w-auto sm:min-w-[230px] md:w-full md:min-w-0 lg:w-auto lg:min-w-[230px] px-8 sm:px-10 md:px-5 md:py-3.5 lg:px-10 lg:py-4 text-base md:text-sm lg:text-base font-bold justify-center border-white/25 hover:border-[#d8b56a]/60 hover:bg-white/[0.08] transition-all duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayCircle className="h-5 w-5 text-[#d8b56a]" />
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>
            </Reveal>

            {/* HIGH-TRUST SOCIAL PROOF CLUSTER (Utilizing Desktop Empty Space) */}
            <Reveal delay={300}>
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center gap-4 md:flex-col md:items-start md:gap-2.5 lg:flex-row lg:items-center lg:gap-4">
                {/* Overlapping Alumni Avatars */}
                <div className="flex items-center -space-x-2.5 shrink-0">
                  <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-linear-to-br from-amber-200 to-amber-600 text-[11px] font-bold text-slate-950 shadow-md">
                    KS
                  </div>
                  <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-linear-to-br from-yellow-300 to-amber-700 text-[11px] font-bold text-slate-950 shadow-md">
                    SS
                  </div>
                  <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-linear-to-br from-amber-400 to-amber-800 text-[11px] font-bold text-slate-950 shadow-md">
                    SB
                  </div>
                  <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-linear-to-br from-yellow-200 to-amber-600 text-[11px] font-bold text-slate-950 shadow-md">
                    KJ
                  </div>
                  <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-900 bg-slate-800 text-[10px] font-extrabold text-[#f0d58c] ring-1 ring-[#d8b56a]/40 shadow-md">
                    +15K
                  </div>
                </div>

                {/* Rating & Social Validation Text */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-amber-400">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-1 text-xs font-bold text-white">4.9 / 5</span>
                    <span className="text-[11px] text-white/50">(15,000+ Reviews)</span>
                  </div>
                  <p className="mt-0.5 text-xs text-white/70">
                    Trusted by Realtors, Channel Partners & Developers across India
                  </p>
                </div>
              </div>
            </Reveal>

            {/* EXECUTIVE CREDIBILITY BENTO STRIP (High-Impact Proof Grid) */}
            <Reveal delay={350}>
              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3 md:gap-2 lg:gap-3">
                {/* Metric 1 */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3 md:p-2 lg:p-3 backdrop-blur-md transition-all duration-300 hover:border-[#d8b56a]/40 hover:bg-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-[#d8b56a]/15 text-[#f0d58c] shrink-0">
                      <TrendingUp className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs sm:text-sm md:text-xs lg:text-base font-bold text-white tracking-tight">₹500Cr+</span>
                  </div>
                  <p className="mt-1 text-[11px] md:text-[10px] lg:text-[11px] font-medium text-white/85">Deals Scaled</p>
                  <p className="text-[10px] text-white/45 hidden sm:block md:hidden lg:block">Proven closing systems</p>
                </div>

                {/* Metric 2 */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3 md:p-2 lg:p-3 backdrop-blur-md transition-all duration-300 hover:border-[#d8b56a]/40 hover:bg-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-[#d8b56a]/15 text-[#f0d58c] shrink-0">
                      <Users className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs sm:text-sm md:text-xs lg:text-base font-bold text-white tracking-tight">3.5L+</span>
                  </div>
                  <p className="mt-1 text-[11px] md:text-[10px] lg:text-[11px] font-medium text-white/85">Trained & Mentored</p>
                  <p className="text-[10px] text-white/45 hidden sm:block md:hidden lg:block">100+ cities nationwide</p>
                </div>

                {/* Metric 3 */}
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 sm:p-3 md:p-2 lg:p-3 backdrop-blur-md transition-all duration-300 hover:border-[#d8b56a]/40 hover:bg-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-[#d8b56a]/15 text-[#f0d58c] shrink-0">
                      <Award className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs sm:text-sm md:text-xs lg:text-base font-bold text-white tracking-tight">20+ Yrs</span>
                  </div>
                  <p className="mt-1 text-[11px] md:text-[10px] lg:text-[11px] font-medium text-white/85">Ground Mastery</p>
                  <p className="text-[10px] text-white/45 hidden sm:block md:hidden lg:block">India's 1st RE PhD</p>
                </div>
              </div>
            </Reveal>

            {/* AUDIENCE QUALIFICATION PILLS (Desktop original position on the left) */}
            <Reveal delay={400} className="w-full hidden lg:block">
              <div className="mt-6 flex flex-wrap items-center justify-start gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#d8b56a]/90">
                  Who We Empower:
                </span>
                {['Brokers & Realtors', 'Builders & Developers', 'Channel Partners', 'RE Investors'].map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/75 transition-colors hover:border-[#d8b56a]/40 hover:text-white"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </Reveal>

          </div>

          {/* Right Column: Dr. Amol Mourya Portrait & Audience Qualification */}
          <div className="flex flex-col items-center md:items-start w-full">
            <div className="relative mx-auto w-full max-w-xs sm:max-w-sm md:max-w-none lg:max-w-md">
              {/* Ambient Gold Aura Behind Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[2.5rem] bg-linear-to-r from-[#d8b56a]/20 via-[#d8b56a]/10 to-transparent blur-2xl opacity-70 pointer-events-none"
              />

              {/* Gold Frame Border */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-3 top-6 rounded-[2rem] border border-[#d8b56a]/30 bg-[#d8b56a]/[0.03] backdrop-blur-xs"
              />

              {/* Floating Top Distinction Badge */}
              <div className="absolute top-2 right-1 sm:-right-2 md:right-1 lg:-right-2 z-20 rounded-full border border-[#d8b56a]/40 bg-slate-900/95 px-3 py-1 text-[11px] font-bold text-[#f0d58c] shadow-xl backdrop-blur-md flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[#d8b56a]" />
                <span>Asia's #1 Real Estate Coach</span>
              </div>

              {/* Portrait Image */}
              <img
                src={portrait}
                alt="Dr. Amol Mourya, real estate coach"
                width="1000"
                height="1400"
                fetchPriority="high"
                className="relative z-10 mx-auto w-full max-h-[380px] sm:max-h-[460px] md:max-h-[460px] lg:max-h-none object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
              />

              {/* Floating Bottom Milestone Badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 sm:left-4 sm:translate-x-0 md:left-1/2 md:-translate-x-1/2 lg:left-4 lg:translate-x-0 z-20 whitespace-nowrap rounded-2xl border border-white/15 bg-slate-900/95 px-3.5 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Vision: 1 Lakh Leaders · 1 Cr Jobs</span>
              </div>
            </div>

            {/* AUDIENCE QUALIFICATION PILLS (Positioned after photo section on the right side) */}
            <Reveal delay={400} className="w-full lg:hidden">
              <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center md:justify-start gap-1.5 sm:gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#d8b56a]/90">
                  Who We Empower:
                </span>
                {['Brokers & Realtors', 'Builders & Developers', 'Channel Partners', 'RE Investors'].map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] sm:text-[11px] text-white/75 transition-colors hover:border-[#d8b56a]/40 hover:text-white"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

        </div>
      </Container>
    </section>
  )
}