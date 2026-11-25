import { useState } from "react";
import { rgcCourses } from "../../../data/programsDetailed";
import { 
  ArrowRight, 
  Users, 
  CheckCircle2, 
  UserCheck, 
  Sparkles, 
  XCircle,
  Briefcase,
  Building2,
  TrendingUp,
  Compass,
  Award,
  Check,
  Clock,
  AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "../../Reveal";
import CourseEnquiryModal from "./CourseEnquiryModal";

function ProgramCtaButton({ primaryCta, onEnquire, programTitle }) {
  if (!primaryCta) return null;

  const isRegister = primaryCta.label?.toLowerCase().includes("register");
  const isEnquire = primaryCta.action === "enquire" || !primaryCta.href;

  const containerClasses = isRegister
    ? "group relative w-full inline-flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-linear-to-r from-[#d4af37] via-[#f7e089] to-[#d4af37] bg-size-[200%_auto] hover:bg-position-[right_center] py-4.5 px-8 text-sm sm:text-base font-black tracking-wide text-slate-950 uppercase shadow-[0_12px_35px_-5px_rgba(212,175,55,0.55),0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_18px_45px_-5px_rgba(212,175,55,0.75),0_0_35px_rgba(212,175,55,0.55)] transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] cursor-pointer"
    : "group relative w-full inline-flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-linear-to-r from-[#172033] via-[#101726] to-[#172033] hover:from-[#1e293b] hover:to-[#0f172a] border-2 border-gold/60 hover:border-gold py-4.5 px-8 text-sm sm:text-base font-black tracking-wide text-gold hover:text-white uppercase shadow-[0_12px_35px_-5px_rgba(212,175,55,0.35),0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_18px_45px_-5px_rgba(212,175,55,0.55),0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.99] cursor-pointer";

  const buttonInner = (
    <>
      <span 
        className="absolute -inset-1 rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition-opacity duration-500 -z-10 animate-pulse bg-gold" 
      />
      <span className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/35 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
      <Sparkles className={`w-4 h-4 shrink-0 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-125 ${
        isRegister ? "text-slate-950/80 animate-spin duration-700" : "text-gold animate-pulse"
      }`} />
      <span className="relative z-10">{primaryCta.label}</span>
      <ArrowRight className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5 shrink-0" />
    </>
  );

  if (isEnquire) {
    return (
      <button
        type="button"
        onClick={() => onEnquire && onEnquire(programTitle)}
        className={containerClasses}
      >
        {buttonInner}
      </button>
    );
  }

  if (primaryCta.href?.startsWith("/")) {
    return (
      <Link 
        to={primaryCta.href}
        className={containerClasses}
      >
        {buttonInner}
      </Link>
    );
  }

  return (
    <a 
      href={primaryCta.href}
      target="_blank"
      rel="noopener noreferrer"
      className={containerClasses}
    >
      {buttonInner}
    </a>
  );
}

import LaunchpadSection from "./LaunchpadSection";
import MastermindSection from "./MastermindSection";
import CeoCoachingSection from "./CeoCoachingSection";
import SystemTrainingSection from "./SystemTrainingSection";
import SystemConsultationSection from "./SystemConsultationSection";

function CourseCard({ program, index, onEnquire }) {
  return (
    <section 
      id={program.id}
      className={`relative py-16 sm:py-20 lg:py-24 border-b border-slate-200/80 overflow-hidden scroll-mt-20 ${
        index % 2 === 1 ? 'bg-white' : 'bg-slate-50/70'
      }`}
    >
      {/* Ambient Lighting Gradients */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-12 lg:space-y-16">
        
        {/* Prerequisite / Gateway Banner */}
        {program.isGateway && (
          <div className="rounded-2xl p-4 sm:p-5 bg-linear-to-r from-amber-500/15 via-yellow-500/10 to-amber-500/15 border-2 border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-sm">
                <Sparkles className="w-5 h-5 text-slate-950 animate-spin duration-700" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-amber-950 uppercase tracking-wide flex items-center gap-2">
                  <span>MANDATORY STEP 01: PREREQUISITE GATEWAY</span>
                  <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-amber-600" />
                  <span className="hidden sm:inline-block text-[11px] font-bold text-amber-800 lowercase">3-hour live workshop (₹97 enrollment)</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-800 mt-0.5">
                  Anyone wishing to enroll in the <strong className="text-slate-950 font-bold">RGC Champions Launchpad</strong> or <strong className="text-slate-950 font-bold">RGC Mastermind</strong> must first attend this workshop to qualify.
                </p>
              </div>
            </div>
            <Link
              to="/workshop"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-950 text-gold hover:text-white font-bold text-xs uppercase tracking-wider shrink-0 shadow-sm transition-colors"
            >
              <span>Enroll For ₹97</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {program.prerequisite && (
          <div className="rounded-2xl p-4 sm:p-4.5 bg-blue-50/90 border border-blue-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-blue-900 block">
                  Mandatory Enrollment Requirement
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-800">
                  {program.prerequisite}
                </p>
              </div>
            </div>
            <Link
              to="/workshop"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-blue-300 text-blue-700 hover:text-blue-900 font-bold text-xs tracking-wide shrink-0 transition-colors shadow-xs"
            >
              <span>Attend Workshop First</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        )}

        {/* TOP HERO ROW: Program Identity (Left) & Audience Eligibility Showcase (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
          
          {/* LEFT HERO CARD */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-[1.75rem] sm:rounded-[2.5rem] p-4.5 sm:p-7 md:p-9 lg:p-10 border border-slate-200/80 shadow-[0_10px_35px_rgba(15,23,42,0.06)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <Reveal className="h-full flex flex-col justify-between">
              <div>
                {/* Category Badges */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-black text-[10px] sm:text-xs uppercase tracking-wider shadow-xs ${
                    program.isGateway
                      ? "bg-amber-500/20 text-amber-950 border border-amber-500/40"
                      : "bg-blue-50 text-blue-700 border border-blue-200/70"
                  }`}>
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-current" />
                    {program.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-slate-100 text-slate-700 font-bold text-[10px] sm:text-xs uppercase tracking-wider border border-slate-200/80">
                    <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500" />
                    {program.durationLabel || program.subtitle}
                  </span>
                </div>

                {/* Course Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-[1.12] tracking-tight mb-4 sm:mb-5">
                  {program.title}
                </h2>

                {/* Course Image Showcase */}
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl mb-5 sm:mb-6 relative group bg-linear-to-b from-slate-950 to-slate-900 border border-slate-800/90 flex items-center justify-center p-2 sm:p-3">
                  <img 
                    src={program.image} 
                    alt={program.title} 
                    className={`w-full h-auto ${
                      program.deliveryOptions 
                        ? 'max-h-[220px] sm:max-h-[300px] lg:max-h-[320px]' 
                        : 'max-h-[320px] sm:max-h-[440px] lg:max-h-[480px]'
                    } object-contain rounded-xl sm:rounded-2xl transition-transform duration-700 group-hover:scale-[1.02]`}
                  />
                </div>

                {/* Course Description */}
                <p className="text-slate-600 text-xs sm:text-base font-medium leading-relaxed mb-4 sm:mb-5">
                  {program.description}
                </p>

                {/* Who is for */}
                {program.whoIsFor && (
                  <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200/80 mb-4 sm:mb-5 flex items-start gap-2.5 sm:gap-3">
                    <Users className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                      {program.whoIsFor}
                    </p>
                  </div>
                )}

                {/* Delivery Options & Pricing Showcase */}
                {program.deliveryOptions && (
                  <div className="mb-5 sm:mb-6">
                    <div className="text-[10px] sm:text-[11px] font-black tracking-widest text-slate-400 uppercase mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Sparkles className="w-3 h-3 text-[#d4af37]" />
                        Delivery Mode & Format
                      </span>
                      <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 normal-case">
                        {program.deliveryOptions[0]?.tax?.includes("GST") ? "+ Applicable GST" : "Live Batch"}
                      </span>
                    </div>
                    <div className={`grid gap-2.5 sm:gap-3 ${
                      program.deliveryOptions.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                    }`}>
                      {program.deliveryOptions.map((opt) => {
                        const isOnline = opt.mode.toLowerCase().includes("online");
                        return (
                          <div 
                            key={opt.mode}
                            className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white border border-[#d4af37]/40 shadow-lg shadow-slate-950/25 relative overflow-hidden group/pricing hover:border-[#d4af37] transition-all duration-300"
                          >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#d4af37]/10 rounded-full blur-xl pointer-events-none group-hover/pricing:bg-[#d4af37]/20 transition-colors" />
                            <div className="text-[10px] font-black uppercase tracking-wider text-[#d4af37] mb-1 flex items-center justify-between">
                              <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
                                {opt.mode}
                              </span>
                              <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-sm bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30 tracking-widest">
                                {opt.highlight || (isOnline ? "LIVE BATCH" : "CLASSROOM")}
                              </span>
                            </div>
                            <div className="flex items-baseline gap-2.5 my-1">
                              {opt.originalPrice && (
                                <span className="text-sm sm:text-base font-bold text-slate-400 line-through decoration-rose-500/80">
                                  {opt.originalPrice}
                                </span>
                              )}
                              <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                                {opt.price}
                              </span>
                              {opt.badge && (
                                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-sm bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 tracking-wider">
                                  {opt.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] sm:text-[11px] font-medium text-slate-400 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                              <span>{opt.tax}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Action CTA */}
              <div className="pt-2">
                <ProgramCtaButton 
                  primaryCta={program.primaryCta} 
                  onEnquire={onEnquire} 
                  programTitle={program.title} 
                />
              </div>
            </Reveal>
          </div>

          {/* RIGHT CARD: Eligibility Verification */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-linear-to-br from-white via-white to-slate-50/90 rounded-[1.75rem] sm:rounded-[2.5rem] p-4.5 sm:p-7 md:p-9 lg:p-10 border-2 border-emerald-500/25 shadow-[0_10px_35px_rgba(15,23,42,0.06)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

            <Reveal delay={100} className="h-full flex flex-col justify-between space-y-4 sm:space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-3.5">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/30">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                        This Course Is For You If...
                      </h3>
                      <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-100/90 text-emerald-800 border border-emerald-200">
                        <Sparkles className="w-3 h-3 text-emerald-600" />
                        Eligibility Check
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                      Verify your professional profile and revenue goals below
                    </p>
                  </div>
                </div>
              </div>

              {/* Target Roles Grid */}
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="text-xs font-black tracking-widest text-slate-500 uppercase flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Eligible Candidate Profiles:</span>
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Direct Track Fit
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
                  {program.targetAudience?.map((role, rIndex) => {
                    let RoleIcon = Users;
                    const lower = role.toLowerCase();
                    if (lower.includes("agent") || lower.includes("broker") || lower.includes("operator")) RoleIcon = Briefcase;
                    else if (lower.includes("builder") || lower.includes("developer") || lower.includes("company") || lower.includes("corporate")) RoleIcon = Building2;
                    else if (lower.includes("partner") || lower.includes("associate")) RoleIcon = Compass;
                    else if (lower.includes("fresher") || lower.includes("starter") || lower.includes("enthusiast")) RoleIcon = Sparkles;
                    else if (lower.includes("ceo") || lower.includes("director") || lower.includes("founder") || lower.includes("promoter")) RoleIcon = Award;
                    else if (lower.includes("marketing") || lower.includes("sales") || lower.includes("agency")) RoleIcon = TrendingUp;

                    const isOddLast = program.targetAudience.length % 2 === 1 && rIndex === program.targetAudience.length - 1;

                    return (
                      <div
                        key={role}
                        className={`group/role flex items-center gap-3.5 p-3.5 rounded-2xl bg-linear-to-r from-slate-900 to-slate-800 text-white shadow-md shadow-slate-900/15 border border-slate-700/60 hover:from-emerald-950 hover:to-slate-900 hover:border-emerald-500/50 transition-all duration-300 ${
                          isOddLast ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <div className="w-10 h-10 rounded-xl bg-white/10 group-hover/role:bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-white/10 group-hover/role:border-emerald-400/30 transition-colors">
                          <RoleIcon className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div className="min-w-0 pr-1 flex-1">
                          <p className="text-[10px] font-bold text-emerald-400/90 group-hover/role:text-emerald-300 uppercase tracking-wider mb-0.5">
                            Eligible Profile
                          </p>
                          <p className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                            {role}
                          </p>
                        </div>
                        <div className="ml-auto text-emerald-400 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Checklist */}
              {program.audienceCriteria && program.audienceCriteria.length > 0 && (
                <div className="bg-linear-to-br from-emerald-50/80 to-teal-50/40 rounded-2xl p-4 sm:p-5 border border-emerald-200/70 space-y-2.5">
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    You Are Looking To Solve & Achieve:
                  </span>
                  <ul className="space-y-2">
                    {program.audienceCriteria.map((criterion) => (
                      <li key={criterion} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed">
                          {criterion}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Program Key Deliverables */}
              {program.deliverables && program.deliverables.length > 0 && (
                <div className="bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-800 text-white space-y-3 shadow-md shadow-slate-950/20">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-400" />
                      What You Walk Away With:
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Core Deliverables
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {program.deliverables.map((item) => (
                      <div 
                        key={item.title}
                        className="bg-slate-800/90 rounded-xl p-3 border border-slate-700/60 flex flex-col justify-between"
                      >
                        <div className="text-[11px] font-black text-amber-300 uppercase tracking-wide mb-1">
                          {item.title}
                        </div>
                        <p className="text-[11px] font-medium text-slate-300 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Filter note */}
              {program.notFor && (
                <div className="flex items-center gap-2.5 pt-1 text-xs text-slate-500 font-medium px-1">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>
                    <strong className="text-slate-700 font-bold">Please note:</strong> Strictly not intended for {program.notFor.toLowerCase()}.
                  </span>
                </div>
              )}
            </Reveal>
          </div>

        </div>

        {/* BOTTOM SECTION: Full-Width 4-Column Curriculum Modules Grid */}
        <div className="pt-4">
          <Reveal delay={150}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-blue-600 block mb-1.5">
                  Curriculum Architecture
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  What You Will Master in This Course
                </h3>
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-500">
                Step-by-step sequential implementation roadmap
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {program.modules.map((mod, i) => (
                <div 
                  key={mod.number || mod.title} 
                  className="group relative flex flex-col justify-between p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 hover:-translate-y-1.5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-12 h-12 rounded-2xl bg-blue-50 group-hover:bg-blue-600 group-hover:text-white text-blue-600 flex items-center justify-center font-black text-base shadow-xs transition-colors duration-300">
                        {mod.number}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400 group-hover:text-blue-600 uppercase tracking-widest transition-colors">
                        Stage 0{i + 1}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors leading-snug">
                      {mod.title}
                    </h4>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                      {mod.text}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                    <span>Actionable Protocol</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}

export default function DetailedProgramGrid() {
  const [enquiryProgram, setEnquiryProgram] = useState(null);

  return (
    <div className="bg-slate-50/60 relative z-10 selection:bg-blue-600/20">
      {/* RENDER ALL 5 PROGRAMS */}
      {rgcCourses.map((program, index) => {
        if (program.id === "champions-launchpad") {
          return (
            <LaunchpadSection 
              key={program.id}
            />
          );
        }

        if (program.id === "rgc-mastermind") {
          return (
            <MastermindSection 
              key={program.id}
              onEnquire={(title) => setEnquiryProgram(title)}
            />
          );
        }

        if (program.id === "ceo-coaching") {
          return (
            <CeoCoachingSection 
              key={program.id}
              onEnquire={(title) => setEnquiryProgram(title)}
            />
          );
        }

        if (program.id === "corporate-training") {
          return (
            <SystemTrainingSection 
              key={program.id}
              onEnquire={(title) => setEnquiryProgram(title)}
            />
          );
        }

        if (program.id === "system-consultation") {
          return (
            <SystemConsultationSection 
              key={program.id}
              onEnquire={(title) => setEnquiryProgram(title)}
            />
          );
        }

        return (
          <CourseCard 
            key={program.id}
            program={program}
            index={index}
            onEnquire={(title) => setEnquiryProgram(title)}
          />
        );
      })}

      {/* Enquiry Modal for Boardroom & Enterprise Programs */}
      <CourseEnquiryModal 
        isOpen={!!enquiryProgram}
        onClose={() => setEnquiryProgram(null)}
        courseName={enquiryProgram}
      />
    </div>
  );
}
