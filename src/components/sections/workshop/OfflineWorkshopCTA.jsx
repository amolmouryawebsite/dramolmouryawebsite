import { Link } from "react-router-dom";
import { Reveal } from "../../Reveal";
import { CheckCircle2, Calendar, Clock, Sparkles, ArrowRight } from "lucide-react";

export default function OfflineWorkshopCTA({ formattedDate, formattedTime }) {
  return (
    <section className="py-24 px-6 bg-slate-50 text-slate-900 relative overflow-hidden text-center border-t border-slate-200">
      <div className="max-w-4xl mx-auto relative z-10">
        <Reveal>
          <div className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-sm mb-6 shadow-sm">
            <span>OFFLINE WORKSHOP</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Real Estate Offline Workshop <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-500">In Nagpur</span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 mb-8 font-medium">
            Prefer learning in-person? Join us for an exclusive offline experience.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12">
            <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl shadow-sm border border-slate-100">
              <Calendar className="w-6 h-6 text-emerald-600" />
              <div className="text-left">
                <p className="text-sm text-slate-500 font-bold uppercase">Date</p>
                <p className="font-bold text-slate-900">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl shadow-sm border border-slate-100">
              <Clock className="w-6 h-6 text-emerald-600" />
              <div className="text-left">
                <p className="text-sm text-slate-500 font-bold uppercase">Time</p>
                <p className="font-bold text-slate-900">{formattedTime}</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/contact"
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-lg font-black text-white uppercase tracking-wider transition-all duration-300 bg-linear-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-size-[200%_auto] hover:bg-position-[right_center] rounded-full shadow-[0_10px_35px_rgba(16,185,129,0.45)] hover:shadow-[0_16px_50px_rgba(16,185,129,0.7)] hover:-translate-y-1 active:scale-[0.98] w-full sm:w-auto overflow-hidden"
            >
              <span 
                aria-hidden="true" 
                className="absolute -inset-1 rounded-full bg-linear-to-r from-emerald-500 via-teal-400 to-emerald-600 blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse" 
              />
              <span 
                aria-hidden="true" 
                className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmerSweep_3.5s_infinite_ease-in-out] pointer-events-none" 
              />
              <Sparkles className="w-5 h-5 text-emerald-200 shrink-0 group-hover:rotate-45 transition-transform duration-500 relative z-10" />
              <span className="relative z-10 font-black tracking-wider">
                Contact Us For Offline Workshop
              </span>
              <ArrowRight className="w-5 h-5 text-white shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10" />
            </Link>
          </div>
          
          <p className="mt-8 text-slate-500 text-sm font-medium flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Connect With Our Team For Venue Details & Schedule
          </p>
        </Reveal>
      </div>
    </section>
  );
}
