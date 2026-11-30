import CountUp from '../../ui/CountUp'
import Container from '../../ui/Container'
import { stats } from '../../../data/site'
import { Reveal } from '../../Reveal'

export default function Stats() {
  return (
    <section
      aria-label="Dr. Amol Mourya achievements"
      className="relative overflow-hidden border-y border-white/10 bg-ink py-6 text-white sm:py-16"
    >
      {/* Mobile Animated Marquee Strip (< 640px) */}
      <div className="relative sm:hidden">
        {/* Soft left/right fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-ink to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-ink to-transparent"
        />

        <div className="flex w-max items-center animate-[marquee_22s_linear_infinite] hover:[animation-play-state:paused] active:[animation-play-state:paused]">
          {[...stats, ...stats].map((stat, index) => (
            <div
              key={`${stat.label}-${index}`}
              className="flex min-w-[140px] shrink-0 flex-col items-center justify-center border-l border-white/10 px-5 py-1 text-center"
            >
              <div className="text-2xl font-black font-sans tracking-tight text-[#d8b56a]">
                {stat.prefix || ''}
                {stat.value}
                {stat.suffix || ''}
              </div>
              <p className="mt-1 max-w-[8.5rem] text-[11px] leading-snug text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Tablet & Desktop Grid (>= 640px) */}
      <Container className="hidden sm:block">
        <Reveal>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
            {stats.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 100}
                className={`relative px-6 text-center ${
                  index !== 0 && index !== 3
                    ? 'sm:border-l sm:border-white/10 lg:border-l lg:border-white/10'
                    : ''
                } ${index === 3 ? 'lg:border-l lg:border-white/10' : ''}`}
              >
                <div className="text-3xl font-black font-sans tracking-tight text-[#d8b56a] lg:text-4xl">
                  {stat.prefix || ''}
                  <CountUp
                    value={stat.value}
                    decimals={stat.decimals || 0}
                  />
                  {stat.suffix || ''}
                </div>

                <p className="mx-auto mt-1.5 max-w-[10rem] text-xs leading-relaxed text-white/65 lg:text-sm">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
