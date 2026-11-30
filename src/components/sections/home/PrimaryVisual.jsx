import { ArrowRight, Sparkles } from "lucide-react";
import { hero } from "../../../data/site";
import { Reveal } from "../../Reveal";
import cover from "../../../assets/images/amol-hero.jpg";

export default function PrimaryVisual() {
  return (
    <section className="bg-background py-10 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <a
            href={hero.secondaryCta.href}
            target="_blank"
            rel="noreferrer"
            className="group relative block overflow-hidden rounded-2xl shadow-lift sm:rounded-4xl"
          >
            <img
              src={cover}
              alt="Dr. Amol Mourya training real estate entrepreneurs on stage"
              width={1600}
              height={1067}
              loading="lazy"
              className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:aspect-video"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/40 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-8">
              <div className="min-w-0">
                <p className="eyebrow flex items-center gap-1.5 text-gold-soft text-[10px] sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5 text-gold shrink-0" />
                  Live 3-Hour Online Workshop
                </p>
                <p className="mt-1 font-display text-sm font-semibold leading-snug text-ink-foreground sm:text-2xl">
                  Master Real Estate Deal Closing with Asia&apos;s No.1 Coach
                </p>
              </div>

              {/* Eye-catching, easy-to-find CTA Pill */}
              <span className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[image:var(--gradient-gold)] px-5 py-2.5 text-xs font-bold tracking-wide text-ink shadow-[0_6px_24px_rgba(212,175,55,0.45)] transition-all duration-300 group-hover:scale-105 group-hover:brightness-105 sm:self-end sm:px-6 sm:py-3.5 sm:text-sm">
                <span>Join Workshop</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
