import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { mastery } from "../../../data/site";
import { Reveal } from "../../Reveal";
import SectionHeading from "../../ui/SectionHeading";

const masteryLinks = [
  { href: "/programs#champions-launchpad", cta: "Explore Launchpad", external: false },
  { href: "https://onlineworkshop.dramolmourya.com/", cta: "Join Workshop", external: true },
  { href: "/programs#champions-launchpad", cta: "Master Deal Structuring", external: false },
  { href: "/programs#rgc-mastermind", cta: "Explore Mastermind", external: false },
];

export default function Mastery() {
  return (
    <section className="bg-secondary py-12 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={mastery.eyebrow} title={mastery.title} align="center" />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:mt-10">
          {mastery.items.map((item, i) => {
            const link = masteryLinks[i] || { href: "/programs", cta: "Explore Programs", external: false };
            const inner = (
              <>
                <span className="font-display text-xl sm:text-2xl text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg sm:text-xl text-ink font-semibold group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
                <div className="mt-auto pt-4 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
                  <span>{link.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </>
            );

            const cardClasses =
              "group flex h-full flex-col rounded-2xl border border-border bg-card p-4 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift cursor-pointer";

            return (
              <Reveal key={item.title} delay={i * 70} className="h-full">
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={cardClasses}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link to={link.href} className={cardClasses}>
                    {inner}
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
