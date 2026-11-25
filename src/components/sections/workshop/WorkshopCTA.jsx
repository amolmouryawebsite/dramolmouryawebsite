import { Link } from "react-router-dom";
import { Reveal } from "../../Reveal";
import { CheckCircle2, Sparkles, ArrowRight } from "lucide-react";

export default function WorkshopCTA() {
  return (
    <section className="py-24 px-6 bg-slate-900 text-white relative overflow-hidden text-center">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-200 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-150 h-150 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Real Estate Online Workshop <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400">In Nagpur</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 font-medium">
            Have questions or want to join upcoming batches? Connect with our team today!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/contact"
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-lg font-black text-white uppercase tracking-wider transition-all duration-300 bg-linear-to-r from-blue-600 via-indigo-600 to-blue-600 bg-size-[200%_auto] hover:bg-position-[right_center] rounded-full shadow-[0_10px_35px_rgba(37,99,235,0.45)] hover:shadow-[0_16px_50px_rgba(37,99,235,0.7)] hover:-translate-y-1 active:scale-[0.98] w-full sm:w-auto overflow-hidden"
            >
              <span 
                aria-hidden="true" 
                className="absolute -inset-1 rounded-full bg-linear-to-r from-blue-500 via-indigo-400 to-blue-600 blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse" 
              />
              <span 
                aria-hidden="true" 
                className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmerSweep_3.5s_infinite_ease-in-out] pointer-events-none" 
              />
              <Sparkles className="w-5 h-5 text-blue-200 shrink-0 group-hover:rotate-45 transition-transform duration-500 relative z-10" />
              <span className="relative z-10 font-black tracking-wider">
                Contact Us Now
              </span>
              <ArrowRight className="w-5 h-5 text-white shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10" />
            </Link>
          </div>
          
          <p className="mt-8 text-slate-400 text-sm font-medium flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Get In Touch For Immediate Assistance & Enquiries
          </p>
        </Reveal>
      </div>
    </section>
  );
}
