import { Play } from "lucide-react";
import { media } from "../../../data/site";
import { Reveal } from "../../Reveal";
import cover from "../../../assets/images/amol-hero.jpg";

export default function PrimaryVisual() {
  return (
    <section className="bg-background py-10 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <a
            href={media.channelUrl}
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
              className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center sm:items-end gap-3.5 sm:gap-4 p-4 sm:p-8">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[image:var(--gradient-gold)] text-ink transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16 shadow-lg">
                <Play className="h-5 w-5 sm:h-6 sm:w-6 fill-current translate-x-0.5" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow text-gold-soft text-[10px] sm:text-xs">Watch Free Training</p>
                <p className="mt-0.5 font-display text-sm font-semibold leading-snug text-ink-foreground sm:text-2xl">
                  Real Estate Game Changers with Dr. Amol Mourya
                </p>
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
