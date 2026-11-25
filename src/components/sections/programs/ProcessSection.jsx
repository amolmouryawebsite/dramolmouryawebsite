import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "../../Reveal";
import { programsPageData } from "../../../data/programs";

export default function ProcessSection() {
  const { process } = programsPageData;

  return (
    <section className="relative py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-12 bg-[#050B14] text-white border-t border-white/[0.08] overflow-hidden">
      {/* Ambient Glow */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[140px]" 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main CTA Section */}
        <div id="enroll-section" className="scroll-mt-24 mb-14 sm:mb-20">
          <Reveal className="text-center flex flex-col items-center max-w-3xl mx-auto">
            <span className="text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-2 sm:mb-3">
              TAKE THE NEXT LEAP
            </span>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight leading-[1.15]">
              {programsPageData.cta.title}
            </h2>
            <div className="mt-4 sm:mt-5 h-1 w-16 sm:w-20 bg-linear-to-r from-transparent via-[#D4AF37] to-transparent rounded-full mb-6 sm:mb-8" />
            
            <Link
              to="/contact"
              className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 sm:px-11 sm:py-4.5 rounded-2xl bg-linear-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-size-[200%_auto] hover:bg-position-[right_center] text-slate-950 font-black text-sm sm:text-base tracking-wider uppercase transition-all duration-500 shadow-[0_12px_40px_-5px_rgba(212,175,55,0.55),0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_20px_50px_-5px_rgba(212,175,55,0.8),0_0_35px_rgba(212,175,55,0.6)] hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] overflow-hidden"
            >
              <span 
                aria-hidden="true"
                className="absolute -inset-1 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-r from-amber-400 via-yellow-200 to-amber-500 -z-10 animate-pulse" 
              />
              <span 
                aria-hidden="true"
                className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full animate-[shimmerSweep_3.5s_infinite_ease-in-out] pointer-events-none" 
              />
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950/80 shrink-0 group-hover:rotate-45 transition-transform duration-500 relative z-10" />
              <span className="relative z-10 font-black tracking-wider">Contact Us</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10" />
            </Link>
          </Reveal>
        </div>

        {/* Process Sub-heading */}
        <Reveal className="mb-8 sm:mb-12 text-left">
          <span className="text-[10px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] block mb-1.5 sm:mb-2">
            {process.eyebrow}
          </span>
          <h3 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-display font-medium text-white tracking-tight leading-tight">
            {process.title}
          </h3>
        </Reveal>

        {/* 4 Process Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {process.steps.map((step, index) => (
            <Reveal 
              key={index} 
              delay={index * 80} 
              className="p-5 sm:p-6 rounded-2xl bg-[#08101E] border border-white/[0.08] hover:border-[#D4AF37]/40 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-sans text-[#D4AF37]/50 mb-3 sm:mb-4 font-black tracking-tight transition-colors duration-300 group-hover:text-[#D4AF37]">
                  0{index + 1}
                </div>
                <h4 className="text-sm sm:text-base font-display font-semibold text-white mb-2 leading-snug group-hover:text-[#D4AF37] transition-colors">
                  {step.title}
                </h4>
                <p className="text-slate-400 font-light leading-relaxed text-xs sm:text-sm">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
