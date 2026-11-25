import { Reveal } from '../../Reveal'
import { aboutMission } from '../../../data/about'
import { Sparkles, Quote } from 'lucide-react'

export default function MissionSection() {
  return (
    <section id="mission" className="relative py-16 sm:py-24 md:py-28 px-5 sm:px-8 md:px-12 bg-background scroll-mt-24 overflow-hidden">
      {/* Subtle Ambient Radial Gold Glow */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" 
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <Reveal className="w-full flex flex-col items-center">
          {/* Elegant Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold mb-5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-gold shrink-0 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#b8933b]">
              {aboutMission.eyebrow}
            </span>
          </div>

          {/* Section Headline */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-display text-foreground font-bold tracking-tight mb-4">
            {aboutMission.title}
          </h2>

          {/* Decorative Divider */}
          <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-gold to-transparent mb-6 sm:mb-8" />

          {/* Quote Container */}
          <div className="relative w-full max-w-2xl px-2 sm:px-6">
            {/* Ambient Watermark Quote Icon */}
            <Quote 
              aria-hidden="true" 
              className="w-9 h-9 sm:w-11 sm:h-11 text-gold/30 mx-auto mb-3 stroke-[1.5]" 
            />

            {/* Mission Statement Quote */}
            <blockquote className="text-base sm:text-xl md:text-2xl font-sans font-medium text-foreground/90 leading-relaxed mb-6">
              &ldquo;{aboutMission.intro}&rdquo;
            </blockquote>

            {/* Signature & Distinction Seal */}
            <div className="inline-flex flex-col items-center justify-center pt-3 border-t border-border/70 w-full max-w-xs mx-auto">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground">
                <span>Dr. Amol Mourya</span>
                <span className="w-1 h-1 rounded-full bg-gold" />
                <span className="text-gold font-bold text-[10px] sm:text-xs uppercase tracking-wider">
                  Ph.D. in Real Estate
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-muted-foreground mt-0.5 tracking-wide">
                Asia&apos;s Leading Real Estate Mentor · Author &amp; Entrepreneur
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
