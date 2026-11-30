import { useCallback, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { successStories } from "../../../data/site";
import { Reveal } from "../../Reveal";
import SectionHeading from "../../ui/SectionHeading";

export default function SuccessStories() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef(null);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = (i + successStories.items.length) % successStories.items.length;
    setIndex(clamped);
    const child = track.children[clamped];
    child?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, []);

  return (
    <section className="bg-background py-12 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={successStories.eyebrow}
            title={successStories.title}
            intro={successStories.intro}
            className="sm:text-center sm:mx-auto lg:text-left lg:mx-0"
          />
          <Link
            to="/reviews"
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent hover:underline shrink-0"
          >
            <span>All Reviews</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Horizontal Swipe Carousel (< 640px) + Tablet/Desktop Grid (>= 640px) */}
        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (window.innerWidth >= 640) return;
            const childWidth = el.firstElementChild?.clientWidth || 1;
            const nextIdx = Math.round(el.scrollLeft / (childWidth + 16));
            if (nextIdx !== index && nextIdx >= 0 && nextIdx < successStories.items.length) {
              setIndex(nextIdx);
            }
          }}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 sm:mt-10 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
        >
          {successStories.items.map((item, i) => (
            <Reveal
              key={item.name}
              delay={i * 60}
              className="flex w-[86%] shrink-0 snap-center flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift sm:h-full sm:w-auto sm:p-6 last:sm:col-span-2 last:lg:col-span-1"
            >
              <div>
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
              <p className="mt-4 font-semibold text-ink text-sm sm:text-base">— {item.name}</p>
            </Reveal>
          ))}
        </div>

        {/* Mobile Carousel Controls (< 640px) */}
        <div className="mt-5 flex items-center justify-center gap-4 sm:hidden">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous review"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:border-accent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {successStories.items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-accent" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next review"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:border-accent"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex justify-center lg:hidden">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent"
          >
            <span>See All Student Reviews</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
