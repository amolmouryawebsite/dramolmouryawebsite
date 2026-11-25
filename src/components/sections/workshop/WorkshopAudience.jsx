import { useState } from "react";
import { Reveal } from "../../Reveal";
import { 
  Briefcase, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Building2, 
  Users2, 
  GraduationCap, 
  Award,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

// Icon mapping per audience profile
const audienceIcons = {
  "Freshers": <GraduationCap className="w-6 h-6 text-blue-600" />,
  "Working Professionals": <Briefcase className="w-6 h-6 text-indigo-600" />,
  "Women Entrepreneurs": <Award className="w-6 h-6 text-purple-600" />,
  "Real Estate Agents & Brokers": <TrendingUp className="w-6 h-6 text-emerald-600" />,
  "Small Real Estate Builder-Developers": <Building2 className="w-6 h-6 text-amber-600" />,
  "Real Estate Channel Partners": <Users2 className="w-6 h-6 text-teal-600" />,
  "Real Estate Referral Partners": <Sparkles className="w-6 h-6 text-rose-600" />,
  "Real Estate Marketing Agency Owners": <TrendingUp className="w-6 h-6 text-blue-600" />
};

const audienceTags = {
  "Freshers": "Career Launchpad",
  "Working Professionals": "High-Yield Side Income",
  "Women Entrepreneurs": "Leadership & Independence",
  "Real Estate Agents & Brokers": "Closing & Deal Velocity",
  "Small Real Estate Builder-Developers": "Inventory Liquidation",
  "Real Estate Channel Partners": "Mandate Partnerships",
  "Real Estate Referral Partners": "Predictable Pipeline",
  "Real Estate Marketing Agency Owners": "High-ROI Retainers"
};

export default function WorkshopAudience({ targetAudience }) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Profiles" },
    { id: "starters", label: "Freshers & Professionals" },
    { id: "brokers", label: "Agents & Brokers" },
    { id: "builders", label: "Builders & Developers" },
    { id: "partners", label: "Partners & Agencies" }
  ];

  const filteredAudience = targetAudience.filter((item) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "starters") {
      return item.title === "Freshers" || item.title === "Working Professionals" || item.title === "Women Entrepreneurs";
    }
    if (selectedCategory === "brokers") {
      return item.title === "Real Estate Agents & Brokers";
    }
    if (selectedCategory === "builders") {
      return item.title === "Small Real Estate Builder-Developers";
    }
    if (selectedCategory === "partners") {
      return item.title === "Real Estate Channel Partners" || item.title === "Real Estate Referral Partners" || item.title === "Real Estate Marketing Agency Owners";
    }
    return true;
  });

  return (
    <section className="py-24 lg:py-32 px-6 bg-linear-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden border-y border-slate-200/80">
      {/* Background Subtle Tech Grid & Ambient Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-18">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/80 border border-blue-200 text-blue-800 font-black text-xs uppercase tracking-widest mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              This Workshop Is For You If
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6 leading-[1.15]">
              Is This Workshop <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-600 to-emerald-600">
                Built Specifically For You?
              </span>
            </h2>

            <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
              Whether you are taking your very first step in real estate or scaling a multi-crore property portfolio, Dr. Amol’s blueprint is calibrated to your exact business stage.
            </p>
          </Reveal>

          {/* Quick Segment Filter Buttons */}
          <Reveal delay={100}>
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
                    selectedCategory === cat.id
                      ? "bg-slate-900 text-white shadow-md shadow-slate-900/20 scale-105"
                      : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Enhanced Audience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {filteredAudience.map((audience, index) => {
            const icon = audienceIcons[audience.title] || <Briefcase className="w-6 h-6 text-blue-600" />;
            const tag = audienceTags[audience.title] || "Growth Focus";

            return (
              <Reveal 
                key={audience.title} 
                delay={index * 0.05} 
                className="h-full"
              >
                <div className="group h-full p-7 lg:p-8 rounded-4xl bg-white hover:bg-slate-900 transition-all duration-500 flex flex-col justify-between border-2 border-slate-100 hover:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.2)] hover:-translate-y-2 relative overflow-hidden">
                  
                  {/* Subtle hover gradient wash */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all pointer-events-none" />

                  <div>
                    {/* Top Tag & Match Status */}
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-slate-100 group-hover:bg-slate-800 text-slate-700 group-hover:text-emerald-400 border border-slate-200/80 group-hover:border-slate-700 transition-colors">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        {tag}
                      </span>
                    </div>

                    {/* Icon Tile */}
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-white flex items-center justify-center mb-6 shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-110">
                      {icon}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black text-slate-900 mb-3 group-hover:text-white transition-colors duration-300 leading-snug">
                      {audience.title}
                    </h3>

                    {/* Body Text */}
                    <p className="text-slate-600 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300 font-medium">
                      {audience.text}
                    </p>
                  </div>

                  {/* Bottom Verification Badge */}
                  <div className="pt-6 mt-6 border-t border-slate-100 group-hover:border-slate-800 flex items-center justify-between transition-colors">
                    <span className="text-xs font-bold text-slate-400 group-hover:text-slate-400 uppercase tracking-wider">
                      Verified Track
                    </span>
                    <span className="inline-flex items-center text-xs font-extrabold text-blue-600 group-hover:text-emerald-400 transition-colors gap-1">
                      100% Match
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>

                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Direct CTA banner */}
        <Reveal delay={200}>
          <div className="mt-16 md:mt-20 p-8 sm:p-10 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 via-transparent to-emerald-600/20 pointer-events-none" />
            
            <div className="relative z-10 text-center md:text-left">
              <h4 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                Still wondering if this suits your background?
              </h4>
              <p className="text-slate-300 text-sm sm:text-base font-medium max-w-xl">
                Reach out to Dr. Amol’s admissions team. We will review your career goals and advise you on the exact track tailored for you.
              </p>
            </div>

            <Link
              to="/contact"
              className="group relative z-10 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-linear-to-r from-blue-500 via-indigo-600 to-blue-600 bg-size-[200%_auto] hover:bg-position-[right_center] text-white font-black text-sm tracking-wide uppercase shadow-[0_8px_30px_rgba(59,130,246,0.4)] hover:shadow-[0_14px_45px_rgba(59,130,246,0.65)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 shrink-0 overflow-hidden"
            >
              <span 
                aria-hidden="true" 
                className="absolute -inset-1 rounded-full bg-linear-to-r from-blue-400 to-indigo-500 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-300 -z-10 animate-pulse" 
              />
              <span 
                aria-hidden="true" 
                className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/35 to-transparent -translate-x-full animate-[shimmerSweep_3.5s_infinite_ease-in-out] pointer-events-none" 
              />
              <Sparkles className="w-4 h-4 text-blue-200 shrink-0 group-hover:rotate-45 transition-transform duration-500 relative z-10" />
              <span className="relative z-10">Consult Admissions Team</span>
              <ArrowRight className="w-4 h-4 text-white shrink-0 transition-transform duration-300 group-hover:translate-x-1 relative z-10" />
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
