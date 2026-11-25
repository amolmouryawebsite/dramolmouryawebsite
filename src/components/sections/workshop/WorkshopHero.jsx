import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "../../Reveal";
import CountdownTimer from "../../ui/CountdownTimer";

export default function WorkshopHero({ 
  workshopLocation, 
  formattedDate, 
  formattedTime, 
  workshopDate,
}) {
  return (
    <>
      <section className="relative pt-32 pb-24 px-6 overflow-hidden bg-linear-to-b from-slate-50 to-white">
        
        {/* Subtle Background Pattern/Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-250 h-125 opacity-30 pointer-events-none">
          <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-indigo-500 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          
          {/* Location Tag */}
          <Reveal>
            <div className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-sm mb-10 shadow-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span>{workshopLocation.toUpperCase()}</span>
            </div>
          </Reveal>
          
          {/* Main Headline */}
          <Reveal delay={0.1}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-slate-900 mb-8 leading-[1.1]">
              REAL ESTATE ONLINE <br className="hidden md:block"/> 
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">WORKSHOP</span>
            </h1>
          </Reveal>

          {/* Date & Time Highlight Box */}
          <Reveal delay={0.2}>
            <div className="inline-flex flex-col md:flex-row items-center gap-4 md:gap-8 bg-white border-2 border-slate-100 shadow-xl shadow-blue-900/5 rounded-2xl px-8 py-6 mb-10 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="flex flex-col items-center md:items-start">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Duration</span>
                <span className="text-xl font-bold text-slate-800">3.5-Hour Workshop</span>
              </div>
              <div className="hidden md:block w-px h-12 bg-slate-200"></div>
              <div className="flex flex-col items-center md:items-start">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Date</span>
                <span className="text-xl font-bold text-blue-600">{formattedDate}</span>
              </div>
              <div className="hidden md:block w-px h-12 bg-slate-200"></div>
              <div className="flex flex-col items-center md:items-start">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Time</span>
                <span className="text-xl font-bold text-slate-800">{formattedTime}</span>
              </div>
            </div>
          </Reveal>

          {/* Value Proposition */}
          <Reveal delay={0.3}>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Join Dr. Amol Mourya live for 3.5 hours and learn the <strong className="text-slate-900 font-bold">3-Step System</strong> to start attracting quality clients and move towards making <strong className="text-blue-600 font-bold">₹1 Lakh to ₹5 Lakh per month</strong> without any office or employee in Real Estate.
            </p>
          </Reveal>

          {/* Primary CTA */}
          <Reveal delay={0.4}>
            <div className="flex flex-col items-center justify-center">
              <Link 
                to="/contact"
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 text-base sm:text-lg font-black text-white uppercase tracking-wider transition-all duration-300 bg-linear-to-r from-blue-600 via-indigo-600 to-blue-600 bg-size-[200%_auto] hover:bg-position-[right_center] rounded-2xl shadow-[0_10px_35px_rgba(37,99,235,0.45)] hover:shadow-[0_16px_50px_rgba(37,99,235,0.7)] hover:-translate-y-1 active:scale-[0.98] overflow-hidden"
              >
                {/* Ambient Breathing Aura */}
                <span 
                  aria-hidden="true" 
                  className="absolute -inset-1 rounded-2xl bg-linear-to-r from-blue-500 via-indigo-400 to-blue-600 blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse" 
                />
                {/* Continuous Shimmer Light Beam */}
                <span 
                  aria-hidden="true" 
                  className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmerSweep_3.5s_infinite_ease-in-out] pointer-events-none" 
                />
                <Sparkles className="w-5 h-5 text-blue-200 shrink-0 group-hover:rotate-45 transition-transform duration-500 relative z-10" />
                <span className="relative z-10 tracking-wider font-black">Contact Us</span>
                <ArrowRight className="w-5 h-5 text-white shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 relative z-10" />
              </Link>
              <p className="mt-4 text-sm font-medium text-slate-500 flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Connect With Us Directly For Workshop Registration & Inquiries
              </p>
            </div>
          </Reveal>

        </div>
      </section>

      {workshopDate && <CountdownTimer targetDate={workshopDate} />}
    </>
  );
}
