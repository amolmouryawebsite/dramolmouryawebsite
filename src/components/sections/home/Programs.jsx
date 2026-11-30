import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { programs } from "../../../data/site";
import { Reveal } from "../../Reveal";
import SectionHeading from "../../ui/SectionHeading";

export default function Programs() {
  return (
    <section id="programs" className="bg-background py-12 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={programs.eyebrow} title={programs.title} />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:mt-10">
          {programs.items.map((item, i) => {
            const cardInner = (
              <>
                <span className="font-sans font-extrabold text-xs sm:text-sm text-accent tracking-widest">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg sm:text-xl font-display font-semibold leading-snug text-ink group-hover:text-accent transition-colors">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-ink">This is for you if you are </span>
                  {item.who}
                </p>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-auto pt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                  <span>{item.ctaLabel || "Explore Program"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </>
            );

            const cardClasses =
              "group flex h-full flex-col rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift cursor-pointer";

            return (
              <Reveal
                key={item.name}
                delay={i * 70}
                className="h-full last:sm:col-span-2 last:lg:col-span-1"
              >
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={cardClasses}
                  >
                    {cardInner}
                  </a>
                ) : (
                  <Link to={item.href} className={cardClasses}>
                    {cardInner}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
