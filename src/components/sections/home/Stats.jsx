import CountUp from '../../ui/CountUp'
import Container from '../../ui/Container'
import { stats } from '../../../data/site'
import { Reveal } from '../../Reveal'

export default function Stats() {
  return (
    <section
      aria-label="Dr. Amol Mourya achievements"
      className="relative border-y border-white/10 bg-ink py-10 text-white sm:py-16"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-6 lg:gap-0">
            {stats.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 100}
                className={`relative px-2 text-center sm:px-6 ${
                  index !== 0 && index !== 3
                    ? 'sm:border-l sm:border-white/10 lg:border-l lg:border-white/10'
                    : ''
                } ${index === 3 ? 'lg:border-l lg:border-white/10' : ''}`}
              >
                <div className="text-2xl font-black font-sans tracking-tight text-[#d8b56a] sm:text-3xl lg:text-4xl">
                  {stat.prefix || ''}
                  <CountUp
                    value={stat.value}
                    decimals={stat.decimals || 0}
                  />
                  {stat.suffix || ''}
                </div>

                <p className="mx-auto mt-1.5 max-w-[10rem] text-[11px] leading-relaxed text-white/65 sm:text-xs lg:text-sm">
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