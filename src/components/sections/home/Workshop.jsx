import { useState } from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { workshop, rgc } from "../../../data/site";
import { Reveal } from "../../Reveal";
import CourseEnquiryModal from "../programs/CourseEnquiryModal";

export default function Workshop() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="surface-ink py-12 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="w-full text-left sm:text-center lg:text-left">
              <p className="eyebrow text-gold-soft text-left sm:text-center lg:text-left">{workshop.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold leading-tight text-balance text-ink-foreground sm:text-4xl text-left sm:text-center lg:text-left">
                {workshop.title}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-ink-foreground/75 sm:text-base text-left sm:text-center lg:text-left sm:max-w-2xl sm:mx-auto lg:mx-0">
                {workshop.description}
              </p>
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-2 sm:gap-2.5">
              {rgc.topics.map((t, idx) => (
                <li
                  key={t}
                  className={`flex items-center gap-2 rounded-xl border border-ink-foreground/15 bg-white/[0.04] px-2.5 py-2 sm:px-3 text-[11px] sm:text-xs font-medium text-ink-foreground/90 transition-all duration-200 hover:border-gold/40 hover:bg-white/[0.08] ${
                    idx === rgc.topics.length - 1 ? 'col-span-2' : ''
                  }`}
                >
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-soft">
                    <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                  </span>
                  <span className="leading-snug">{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="group relative inline-flex min-h-[46px] sm:min-h-12 w-auto items-center justify-center gap-2 rounded-full px-6 sm:px-10 py-3 sm:py-4 text-xs sm:text-base font-bold tracking-wide text-slate-950 uppercase bg-linear-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-size-[200%_auto] hover:bg-position-[right_center] shadow-[0_4px_20px_rgba(212,175,55,0.45)] sm:shadow-soft sm:hover:shadow-lift hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 overflow-hidden cursor-pointer"
              >
                {/* Ambient Breathing Glow Aura Behind Button (Only in phone view) */}
                <span
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-full bg-linear-to-r from-amber-400 via-yellow-200 to-amber-500 blur-md opacity-65 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse sm:hidden"
                />

                {/* Continuous Shimmer Sweep Moving Animation (Only in phone view) */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmerSweep_3s_infinite_ease-in-out] pointer-events-none sm:hidden"
                />

                {/* Sparkles Icon */}
                <Sparkles className="w-4 h-4 text-slate-950/80 shrink-0 group-hover:rotate-12 transition-transform duration-300 relative z-10" />

                {/* Button Label */}
                <span className="relative z-10 font-bold">{workshop.cta.label}</span>

                {/* Arrow Icon with hover shift */}
                <ArrowRight className="w-4 h-4 text-slate-950 shrink-0 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
              </button>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {workshop.points.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 70}
                className="rounded-2xl border border-ink-foreground/12 bg-ink-foreground/5 p-4 sm:p-5 transition-colors hover:border-gold/40 last:sm:col-span-2"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gold/15 text-gold-soft sm:h-9 sm:w-9">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="mt-2.5 text-sm sm:text-base font-semibold text-ink-foreground">{p.title}</h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-ink-foreground/65">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <CourseEnquiryModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        courseName="RGC Champions Workshop"
      />
    </section>
  );
}
