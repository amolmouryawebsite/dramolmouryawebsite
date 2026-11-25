import { Star } from "lucide-react";
import { successStories } from "../../../data/site";
import { Reveal } from "../../Reveal";
import SectionHeading from "../../ui/SectionHeading";

export default function SuccessStories() {
  return (
    <section className="bg-background py-12 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={successStories.eyebrow}
          title={successStories.title}
          intro={successStories.intro}
          className="sm:text-center sm:mx-auto lg:text-left lg:mx-0"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:mt-10">
          {successStories.items.map((item, i) => (
            <Reveal
              key={item.name}
              delay={i * 60}
              className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-soft transition-shadow hover:shadow-lift last:sm:col-span-2 last:lg:col-span-1"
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
      </div>
    </section>
  );
}
