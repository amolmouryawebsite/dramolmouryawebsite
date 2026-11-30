import { useState } from "react";
import { Sparkles, ArrowRight, ChevronDown } from "lucide-react";
import { workshop } from "../../../data/site";
import { Reveal } from "../../Reveal";
import CourseEnquiryModal from "../programs/CourseEnquiryModal";

export default function Workshop() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="surface-ink py-12 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="w-full text-left sm:text-center lg:text-left">
              <p className="eyebrow text-gold-soft text-left sm:text-center lg:text-left">
                {workshop.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold leading-tight text-balance text-ink-foreground sm:text-4xl text-left sm:text-center lg:text-left">
                {workshop.title}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-ink-foreground/75 sm:text-base text-left sm:text-center lg:text-left sm:max-w-2xl sm:mx-auto lg:mx-0">
                {workshop.description}
              </p>
            </div>

            <div className="mt-6 sm:mt-8 flex justify-start sm:justify-center lg:justify-start">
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

                <Sparkles className="w-4 h-4 text-slate-950/80 shrink-0 group-hover:rotate-12 transition-transform duration-300 relative z-10" />
                <span className="relative z-10 font-bold">{workshop.cta.label}</span>
                <ArrowRight className="w-4 h-4 text-slate-950 shrink-0 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
              </button>
            </div>
          </Reveal>

          {/* Interactive Box-Free Spotlight List */}
          <Reveal delay={100}>
            <div className="divide-y divide-ink-foreground/10 border-y border-ink-foreground/10">
              {workshop.points.map((p, i) => {
                const isActive = activeIndex === i;
                return (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => setActiveIndex(isActive ? -1 : i)}
                    aria-expanded={isActive}
                    className={`group flex w-full items-start gap-4 py-4 px-2 text-left transition-all duration-300 cursor-pointer sm:py-5 ${
                      isActive ? "bg-white/[0.02]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-sans text-xs font-bold transition-all duration-300 sm:h-8 sm:w-8 ${
                        isActive
                          ? "border-gold bg-gold text-ink shadow-[0_0_16px_rgba(212,175,55,0.4)]"
                          : "border-gold/35 bg-gold/10 text-gold-soft group-hover:border-gold/70"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className={`text-base font-semibold tracking-tight transition-colors duration-200 sm:text-lg ${
                            isActive
                              ? "text-gold-soft"
                              : "text-ink-foreground group-hover:text-gold-soft"
                          }`}
                        >
                          {p.title}
                        </h3>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-gold-soft/70 transition-transform duration-300 ${
                            isActive ? "rotate-180 text-gold" : ""
                          }`}
                        />
                      </div>

                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100 mt-1.5"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <p className="overflow-hidden text-xs leading-relaxed text-ink-foreground/70 sm:text-sm">
                          {p.text}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>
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
