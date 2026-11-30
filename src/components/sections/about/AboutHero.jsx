import { Reveal } from '../../Reveal'
import { Link } from 'react-router-dom'
import { 
  Sparkles, 
  Award, 
  GraduationCap, 
  Building2, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight 
} from 'lucide-react'
import heroImg from '../../../assets/images/amol-hero.jpg'

export default function AboutHero() {
  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] flex flex-col justify-center pt-32 sm:pt-36 pb-16 lg:pb-20 overflow-hidden bg-ink text-white">
      {/* Background Image with Cinematic Gradient Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-ink/75 z-10" />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/65 z-10" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/60 z-10" />
        <img
          src={heroImg}
          alt="Dr. Amol Mourya on Stage"
          className="w-full h-full object-cover object-top opacity-60"
          loading="eager"
        />
      </div>

      {/* Ambient Lighting Accents */}
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[500px] w-[500px] rounded-full bg-gold/15 opacity-60 blur-[140px] z-10" 
      />
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-600/10 opacity-50 blur-[130px] z-10" 
      />

      {/* Main Container */}
      <div className="relative z-20 w-full px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Identity, Display Typography & Action Pathways (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col justify-center sm:items-center sm:text-center lg:items-start lg:text-left">
            <Reveal delay={0} className="w-full sm:flex sm:justify-center lg:justify-start">
              {/* Prestigious Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold-soft mb-6 backdrop-blur-md shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8b56a]">
                  Asia's Top Real Estate Coach
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                <span className="hidden sm:inline text-[10px] font-bold text-white/70 uppercase tracking-widest">
                  Record Holder & Ph.D.
                </span>
              </div>
            </Reveal>

            <Reveal delay={100} className="w-full">
              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display text-white mb-6 leading-[1.08] tracking-tight sm:text-center lg:text-left">
                Building Empires. <br />
                <span className="text-gold-gradient drop-shadow-sm">Scaling Impact.</span>
              </h1>
            </Reveal>

            <Reveal delay={200} className="w-full">
              {/* Subtitle */}
              <p className="text-base sm:text-lg md:text-xl text-white/85 max-w-2xl font-light leading-relaxed mb-7 sm:text-center sm:mx-auto lg:text-left lg:mx-0">
                With over two decades of ground-level experience, I empower real estate professionals to transcend ordinary limits and build system-driven businesses.
              </p>

              {/* Trust Micro-Chips */}
              <div className="flex flex-wrap items-center justify-start sm:justify-center lg:justify-start gap-2 sm:gap-2.5 mb-8">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-white/90 backdrop-blur-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                  20+ Years Ground Mastery
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-white/90 backdrop-blur-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                  India's 1st Real Estate Ph.D.
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-white/90 backdrop-blur-xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                  3,50,000+ Professionals Mentored
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start sm:justify-center lg:justify-start gap-3.5 sm:gap-4">
                <a
                  href="#mission"
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-linear-to-r from-[#d4af37] via-[#f7e089] to-[#d4af37] text-slate-950 font-black text-sm uppercase tracking-wider shadow-[0_12px_35px_-5px_rgba(212,175,55,0.45)] hover:shadow-[0_16px_45px_-5px_rgba(212,175,55,0.65)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  <span>Explore Dr. Amol's Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <Link
                  to="/programs"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-gold/50 text-white font-bold text-sm uppercase tracking-wider backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>View Coaching Programs</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Executive Accolades Showcase Glass Card (5 cols on lg) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 w-full sm:max-w-xl sm:mx-auto lg:max-w-none lg:mx-0">
            <Reveal delay={250}>
              <div className="relative">
                {/* Ambient Glow Aura behind Card */}
                <div 
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-[2.5rem] bg-linear-to-r from-gold/30 via-gold/10 to-transparent blur-xl opacity-60 pointer-events-none" 
                />

                <div className="relative rounded-[1.75rem] sm:rounded-[2rem] bg-linear-to-br from-slate-900/95 via-slate-900/85 to-slate-950/95 border border-gold/35 p-4.5 sm:p-7 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden">
                  {/* Decorative Corner Light */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/15 rounded-full blur-2xl pointer-events-none" />

                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-4 sm:pb-5 border-b border-white/10 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-linear-to-br from-gold/30 to-gold/10 border border-gold/50 flex items-center justify-center text-gold shadow-md shadow-gold/20">
                        <Award className="w-5 h-5 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-white tracking-wide">
                          Executive Accolades
                        </h3>
                        <p className="text-[10px] sm:text-[11px] font-semibold text-gold uppercase tracking-widest">
                          Verified Industry Distinctions
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-gold/15 text-gold border border-gold/40">
                      <Sparkles className="w-3 h-3 text-gold" />
                      Official
                    </span>
                  </div>

                  {/* 4 Signature Accolades Matrix */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 py-3.5 sm:py-5 relative z-10">
                    {/* Item 1 */}
                    <div className="p-3 sm:p-3.5 rounded-2xl bg-linear-to-r sm:bg-none from-white/[0.06] via-white/[0.03] to-transparent sm:bg-white/[0.04] border border-white/10 hover:border-gold/40 hover:bg-white/[0.07] transition-all duration-300 flex sm:block items-center gap-3 sm:gap-0">
                      <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold shrink-0 sm:hidden">
                        <Award className="w-4 h-4 text-gold" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1.5">
                          <Award className="w-4 h-4 text-gold shrink-0 hidden sm:inline" />
                          <span className="text-[10px] font-black uppercase tracking-wider text-gold">
                            Official Record
                          </span>
                        </div>
                        <p className="text-[13px] sm:text-xs font-bold text-white leading-snug">
                          Asia & India Book of Records
                        </p>
                        <p className="text-[11px] text-white/60 leading-tight mt-0.5 sm:mt-1">
                          Interviewed 100+ Real Estate CEOs
                        </p>
                      </div>
                    </div>

                    {/* Item 2 */}
                    <div className="p-3 sm:p-3.5 rounded-2xl bg-linear-to-r sm:bg-none from-white/[0.06] via-white/[0.03] to-transparent sm:bg-white/[0.04] border border-white/10 hover:border-gold/40 hover:bg-white/[0.07] transition-all duration-300 flex sm:block items-center gap-3 sm:gap-0">
                      <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold shrink-0 sm:hidden">
                        <GraduationCap className="w-4 h-4 text-gold" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1.5">
                          <GraduationCap className="w-4 h-4 text-gold shrink-0 hidden sm:inline" />
                          <span className="text-[10px] font-black uppercase tracking-wider text-gold">
                            Doctorate
                          </span>
                        </div>
                        <p className="text-[13px] sm:text-xs font-bold text-white leading-snug">
                          India’s 1st Real Estate Ph.D.
                        </p>
                        <p className="text-[11px] text-white/60 leading-tight mt-0.5 sm:mt-1">
                          Consumer Buying Behavior Expert
                        </p>
                      </div>
                    </div>

                    {/* Item 3 */}
                    <div className="p-3 sm:p-3.5 rounded-2xl bg-linear-to-r sm:bg-none from-white/[0.06] via-white/[0.03] to-transparent sm:bg-white/[0.04] border border-white/10 hover:border-gold/40 hover:bg-white/[0.07] transition-all duration-300 flex sm:block items-center gap-3 sm:gap-0">
                      <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold shrink-0 sm:hidden">
                        <Building2 className="w-4 h-4 text-gold" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1.5">
                          <Building2 className="w-4 h-4 text-gold shrink-0 hidden sm:inline" />
                          <span className="text-[10px] font-black uppercase tracking-wider text-gold">
                            Group Founder
                          </span>
                        </div>
                        <p className="text-[13px] sm:text-xs font-bold text-white leading-snug">
                          6 Real Estate Brands
                        </p>
                        <p className="text-[11px] text-white/60 leading-tight mt-0.5 sm:mt-1">
                          Development, Infra, Media & Training
                        </p>
                      </div>
                    </div>

                    {/* Item 4 */}
                    <div className="p-3 sm:p-3.5 rounded-2xl bg-linear-to-r sm:bg-none from-white/[0.06] via-white/[0.03] to-transparent sm:bg-white/[0.04] border border-white/10 hover:border-gold/40 hover:bg-white/[0.07] transition-all duration-300 flex sm:block items-center gap-3 sm:gap-0">
                      <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center text-gold shrink-0 sm:hidden">
                        <TrendingUp className="w-4 h-4 text-gold" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5 sm:mb-1.5">
                          <TrendingUp className="w-4 h-4 text-gold shrink-0 hidden sm:inline" />
                          <span className="text-[10px] font-black uppercase tracking-wider text-gold">
                            Board Advisory
                          </span>
                        </div>
                        <p className="text-[13px] sm:text-xs font-bold text-white leading-snug">
                          Advisory to The 1% Club
                        </p>
                        <p className="text-[11px] text-white/60 leading-tight mt-0.5 sm:mt-1">
                          Funded by Nikhil Kamath (Zerodha)
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Seal */}
                  <div className="pt-3.5 sm:pt-4 border-t border-white/10 flex items-center justify-between text-xs relative z-10 gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                      <span className="font-semibold text-white/85 text-[11px] sm:text-xs">Vision: 1L Leaders · 1Cr Jobs</span>
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-black tracking-wider uppercase text-gold px-2 py-0.5 rounded-md bg-gold/10 border border-gold/25 whitespace-nowrap shrink-0">
                      Asia's #1 Channel
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>

        {/* BOTTOM METRIC RIBBON: Seamless Anchor & Visual Bridge */}
        <div className="mt-10 sm:mt-14 lg:mt-18 pt-8 border-t border-white/10 relative z-20">
          <Reveal delay={300}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:gap-8">
              <div className="flex flex-col items-center text-center md:items-start md:text-left px-2 md:px-0">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-gold-gradient font-sans tracking-tight">
                  20+
                </span>
                <span className="text-[11px] sm:text-sm font-semibold text-white/70 uppercase tracking-wider mt-1 max-w-[140px] md:max-w-none leading-snug">
                  Years Ground Experience
                </span>
              </div>
              <div className="flex flex-col items-center text-center md:items-start md:text-left border-l border-white/10 px-2 md:px-0 md:pl-8">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-gold-gradient font-sans tracking-tight">
                  3.5L+
                </span>
                <span className="text-[11px] sm:text-sm font-semibold text-white/70 uppercase tracking-wider mt-1 max-w-[140px] md:max-w-none leading-snug">
                  Professionals Trained
                </span>
              </div>
              <div className="flex flex-col items-center text-center md:items-start md:text-left px-2 md:px-0 md:border-l md:border-white/10 md:pl-8">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-gold-gradient font-sans tracking-tight">
                  100+
                </span>
                <span className="text-[11px] sm:text-sm font-semibold text-white/70 uppercase tracking-wider mt-1 max-w-[140px] md:max-w-none leading-snug">
                  CEOs Interviewed
                </span>
              </div>
              <div className="flex flex-col items-center text-center md:items-start md:text-left border-l border-white/10 px-2 md:px-0 md:pl-8">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-gold-gradient font-sans tracking-tight">
                  6+
                </span>
                <span className="text-[11px] sm:text-sm font-semibold text-white/70 uppercase tracking-wider mt-1 max-w-[140px] md:max-w-none leading-snug">
                  Realty Ventures Built
                </span>
              </div>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  )
}

