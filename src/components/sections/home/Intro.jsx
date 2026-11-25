import { hero, rgc } from "../../../data/site";
import { Reveal } from "../../Reveal";
import editorial from "../../../assets/images/home-intro-photo.jpg";

export default function Intro() {
  return (
    <section id="rgc" className="bg-background py-12 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-2 md:items-center md:gap-8 lg:gap-16">
        <Reveal className="order-2 md:order-1 lg:order-1">
          <div className="relative mx-auto max-w-xs sm:max-w-sm md:max-w-none lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2 sm:-inset-3 rounded-[1.75rem] border border-accent/25"
            />
            <img
              src={editorial}
              alt="Portrait of Dr. Amol Mourya"
              width={1200}
              height={1600}
              loading="lazy"
              className="relative w-full aspect-3/4 max-h-[360px] sm:max-h-none rounded-[1.5rem] object-cover shadow-lift"
            />
          </div>
        </Reveal>

        <div className="order-1 md:order-2 lg:order-2">
          <Reveal>
            <p className="eyebrow text-accent">{rgc.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-4xl text-balance">
              {hero.headline} <span className="text-gold-gradient">with {hero.name}</span>
            </h2>
            <p className="mt-3.5 font-display text-lg leading-snug text-ink sm:text-xl">{rgc.lead}</p>
            {rgc.body.map((p) => (
              <p key={p.slice(0, 24)} className="mt-3 max-w-prose text-sm sm:text-base leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </Reveal>

          <div className="mt-6 space-y-3 sm:mt-8">
            {rgc.pillars.map((pillar, i) => (
              <Reveal
                key={pillar.title}
                delay={i * 90}
                className="rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5"
              >
                <h3 className="text-sm font-semibold sm:text-base text-ink">{pillar.title}</h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
