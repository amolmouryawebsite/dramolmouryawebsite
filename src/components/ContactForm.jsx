import { useState, useRef, useEffect } from "react";
import { 
  CheckCircle2, 
  Loader2, 
  User, 
  Phone, 
  Mail, 
  Briefcase, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Sparkles,
  Award,
  ChevronDown,
  Check
} from "lucide-react";
import { finalCta } from "../data/site";
import { submitContactInquiry } from "../services/leadService";

export default function ContactForm({ 
  theme = 'dark', 
  onClose,
  source = 'Contact Page',
  courseName = null,
  title = null,
  subtitle = null
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [activeField, setActiveField] = useState(null);
  const [selectedRole, setSelectedRole] = useState("");
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close custom dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsRoleOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Default role gracefully if not selected so visitors are never blocked
    const roleToSubmit = selectedRole || (courseName ? 'Program Inquirer' : 'Prospective Client');

    setIsSubmitting(true);
    setError(null);
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      role: roleToSubmit,
      source: source || 'Contact Page',
      courseName: courseName || null,
      message: formData.get('message') || null
    };

    const { error: submitError } = await submitContactInquiry(data);

    setIsSubmitting(false);
    if (submitError) {
      setError(submitError);
    } else {
      setSubmitted(true);
    }
  };

  const isDark = theme === 'dark';

  if (submitted) {
    return (
      <div className={`relative overflow-hidden rounded-3xl p-8 sm:p-10 text-center transition-all ${
        isDark 
          ? 'bg-linear-to-b from-[#1b2333] to-[#0f141e] border border-gold/30 shadow-[0_20px_60px_-15px_rgba(212,175,55,0.2)] text-white' 
          : 'bg-white border-2 border-gold/40 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12)] text-slate-900'
      }`}>
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-32 bg-gold/25 blur-3xl rounded-full pointer-events-none" />

        {/* Modal Close Button if provided */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>
        )}

        <div className="relative z-10 flex flex-col items-center">
          <div className="relative mb-6">
            <div className="h-20 w-20 rounded-full bg-linear-to-tr from-amber-500/20 to-yellow-300/30 flex items-center justify-center border border-gold/50 shadow-inner">
              <CheckCircle2 className="h-10 w-10 text-gold" />
            </div>
            <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center animate-pulse">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold/15 text-gold border border-gold/30 mb-3">
            Priority Request Confirmed
          </span>

          <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-3">
            Thank You! Your Spot is Noted.
          </h3>
          
          <p className={`max-w-md text-sm sm:text-base leading-relaxed mb-6 ${
            isDark ? 'text-white/75' : 'text-slate-600'
          }`}>
            Dr. Amol Mourya’s executive advisory team has received your details. We review your profile carefully and will personally connect with you within <strong className="text-gold font-semibold">24 hours</strong>.
          </p>

          <div className={`w-full max-w-sm rounded-2xl p-4 text-xs flex items-center justify-center gap-3 border ${
            isDark ? 'bg-white/5 border-white/10 text-white/70' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}>
            <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
            <span>Direct consultation details sent to your registered contact.</span>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded-xl bg-gold/20 hover:bg-gold/30 text-gold border border-gold/40 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Close Window
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative isolate overflow-hidden rounded-3xl p-4 sm:p-8 transition-all duration-300 ${
      isDark 
        ? 'bg-linear-to-b from-[#192233] via-[#131a27] to-[#0c1017] border border-gold/25 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(212,175,55,0.08)]' 
        : 'bg-white border-2 border-gold/35 shadow-[0_25px_60px_-15px_rgba(212,175,55,0.18),0_10px_30px_rgba(0,0,0,0.05)]'
    }`}>
      {/* Dynamic Ambient Accents */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 h-44 w-44 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-8 -mb-8 h-44 w-44 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      {/* Top Banner Tag & Close Button */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-4 border-b border-gold/20 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide bg-gold/15 text-gold border border-gold/30">
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 animate-pulse" />
            <span>Executive Consultation</span>
          </div>
          <div className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-emerald-400">
            <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
            <span>Replies within 24h</span>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-gold/20 border border-white/20 hover:border-gold/50 flex items-center justify-center text-white/80 hover:text-gold transition-all duration-200 shrink-0 cursor-pointer text-sm font-bold active:scale-95 shadow-md ml-auto"
          >
            ✕
          </button>
        )}
      </div>

      {/* Header Copy */}
      <div className="relative z-10 mb-5 sm:mb-6">
        {courseName && (
          <div className="mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-semibold">
              <span>Enquiring for:</span>
              <strong className={isDark ? "text-white" : "text-slate-900"}>{courseName}</strong>
            </span>
          </div>
        )}
        <h3 className={`font-display text-xl sm:text-3xl font-semibold tracking-tight ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}>
          {title || "Let's Elevate Your Real Estate Career"}
        </h3>
        <p className={`mt-2 text-sm sm:text-base leading-relaxed ${
          isDark ? 'text-white/70' : 'text-slate-600'
        }`}>
          {subtitle || "Connect directly with Dr. Amol Mourya’s mentorship team. Get tailored roadmap guidance, program inquiries, or strategic advice."}
        </p>
      </div>

      {/* The Form */}
      <form className="relative z-10 space-y-4" onSubmit={handleSubmit}>
        {/* Hidden input to guarantee form serialisation */}
        <input type="hidden" name="role" value={selectedRole} />

        {/* Name Field */}
        <div>
          <label 
            htmlFor="name" 
            className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
              isDark ? 'text-white/80' : 'text-slate-700'
            }`}
          >
            Full Name <span className="text-gold">*</span>
          </label>
          <div className="relative group">
            <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors duration-200 ${
              activeField === 'name' ? 'text-gold' : (isDark ? 'text-white/40' : 'text-slate-400')
            }`}>
              <User className="h-4 w-4" />
            </div>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="e.g. Rajesh Sharma"
              onFocus={() => setActiveField('name')}
              onBlur={() => setActiveField(null)}
              className={`w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none ${
                isDark 
                  ? 'bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-gold focus:bg-white/10 focus:ring-2 focus:ring-gold/30' 
                  : 'bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30'
              }`}
            />
          </div>
        </div>

        {/* Phone & Email Dual Grid on Desktop for higher scannability */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Phone Field */}
          <div>
            <label 
              htmlFor="phone" 
              className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                isDark ? 'text-white/80' : 'text-slate-700'
              }`}
            >
              Contact Number <span className="text-gold">*</span>
            </label>
            <div className="relative group">
              <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors duration-200 ${
                activeField === 'phone' ? 'text-gold' : (isDark ? 'text-white/40' : 'text-slate-400')
              }`}>
                <Phone className="h-4 w-4" />
              </div>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+91 98765 43210"
                onFocus={() => setActiveField('phone')}
                onBlur={() => setActiveField(null)}
                className={`w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none ${
                  isDark 
                    ? 'bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-gold focus:bg-white/10 focus:ring-2 focus:ring-gold/30' 
                    : 'bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30'
                }`}
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label 
              htmlFor="email" 
              className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
                isDark ? 'text-white/80' : 'text-slate-700'
              }`}
            >
              Email Address <span className="text-slate-400 font-normal lowercase">(optional)</span>
            </label>
            <div className="relative group">
              <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors duration-200 ${
                activeField === 'email' ? 'text-gold' : (isDark ? 'text-white/40' : 'text-slate-400')
              }`}>
                <Mail className="h-4 w-4" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="rajesh@company.com"
                onFocus={() => setActiveField('email')}
                onBlur={() => setActiveField(null)}
                className={`w-full pl-10 pr-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none ${
                  isDark 
                    ? 'bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-gold focus:bg-white/10 focus:ring-2 focus:ring-gold/30' 
                    : 'bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Custom Animated Role Selector */}
        <div ref={dropdownRef} className="relative">
          <label 
            id="role-label"
            className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
              isDark ? 'text-white/80' : 'text-slate-700'
            }`}
          >
            Your Current / Aspiring Role <span className="text-gold">*</span>
          </label>
          
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isRoleOpen}
            aria-labelledby="role-label"
            onClick={() => setIsRoleOpen((prev) => !prev)}
            className={`w-full pl-10 pr-10 py-3.5 rounded-xl text-sm font-medium text-left flex items-center justify-between transition-all duration-300 outline-none cursor-pointer group ${
              isRoleOpen 
                ? 'border-gold ring-2 ring-gold/30 shadow-[0_4px_20px_rgba(212,175,55,0.15)] ' + (isDark ? 'bg-white/10' : 'bg-white')
                : (isDark 
                    ? 'bg-white/5 border border-white/15 text-white hover:border-gold/50 hover:bg-white/10' 
                    : 'bg-slate-50 border border-slate-200 text-slate-900 hover:border-gold/50 hover:bg-white')
            } ${!selectedRole && (isDark ? 'text-white/40' : 'text-slate-400')}`}
          >
            {/* Left Icon with responsive glowing */}
            <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors duration-200 ${
              isRoleOpen || selectedRole ? 'text-gold' : (isDark ? 'text-white/40' : 'text-slate-400')
            }`}>
              <Briefcase className="h-4 w-4" />
            </div>

            <span className="truncate">
              {selectedRole ? (
                <span className={isDark ? 'text-white font-medium' : 'text-slate-900 font-medium'}>
                  {selectedRole}
                </span>
              ) : (
                "Select your industry profile..."
              )}
            </span>

            {/* Right Chevron with smooth 180deg flip */}
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-gold">
              <ChevronDown 
                className={`w-4 h-4 transition-transform duration-300 ease-out ${
                  isRoleOpen ? 'rotate-180 text-gold scale-110' : 'text-gold/70'
                }`} 
              />
            </div>
          </button>

          {/* Smooth Dropdown Menu */}
          <div 
            id="role-listbox"
            role="listbox"
            aria-labelledby="role-label"
            tabIndex={-1}
            className={`absolute z-50 left-0 right-0 mt-2 rounded-2xl border p-1.5 shadow-2xl transition-all duration-300 origin-top backdrop-blur-xl ${
              isDark 
                ? 'bg-[#151c28]/95 border-gold/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)]' 
                : 'bg-white/95 border-gold/40 shadow-[0_20px_40px_rgba(0,0,0,0.15)]'
            } ${
              isRoleOpen 
                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
                : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
            }`}
          >
            <div className="max-h-60 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {finalCta.roles.map((r, index) => {
                const isSelected = selectedRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedRole(r);
                      setIsRoleOpen(false);
                      setError(null);
                    }}
                    style={{
                      transitionDelay: isRoleOpen ? `${index * 25}ms` : '0ms'
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 text-left group cursor-pointer ${
                      isSelected
                        ? 'bg-linear-to-r from-gold/25 to-gold/10 text-gold border border-gold/40 shadow-sm font-semibold'
                        : isDark
                          ? 'text-white/80 hover:bg-white/10 hover:text-white hover:translate-x-1'
                          : 'text-slate-700 hover:bg-gold/10 hover:text-slate-950 hover:translate-x-1'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isSelected 
                          ? 'bg-gold ring-4 ring-gold/20 scale-125' 
                          : 'bg-transparent border border-current opacity-40 group-hover:bg-gold group-hover:border-gold group-hover:opacity-100'
                      }`} />
                      <span>{r}</span>
                    </div>

                    {isSelected && (
                      <span className="flex items-center text-gold">
                        <Check className="h-4 w-4 stroke-[2.5]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Optional Message Field */}
        <div>
          <label 
            htmlFor="message" 
            className={`block text-xs font-semibold uppercase tracking-wider mb-1.5 ${
              isDark ? 'text-white/80' : 'text-slate-700'
            }`}
          >
            Message / Specific Query <span className="opacity-50 text-[10px] font-normal lowercase">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows="2"
            placeholder="Any specific questions or goals? (optional)"
            className={`w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 outline-none resize-none ${
              isDark 
                ? 'bg-white/5 border border-white/15 text-white placeholder:text-white/30 focus:border-gold focus:bg-white/10 focus:ring-2 focus:ring-gold/30' 
                : 'bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/30'
            }`}
          />
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 animate-shake">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* High-Impact CTA Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative w-full flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-linear-to-r from-[#d4af37] via-[#f7e089] to-[#d4af37] bg-size-[200%_auto] hover:bg-position-[right_center] px-6 py-4 text-sm sm:text-base font-bold text-slate-950 shadow-[0_10px_30px_-5px_rgba(212,175,55,0.45)] transition-all duration-300 hover:shadow-[0_15px_35px_-5px_rgba(212,175,55,0.6)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
          >
            {/* Ambient Breathing Glow */}
            <span
              aria-hidden="true"
              className="absolute -inset-0.5 rounded-xl bg-linear-to-r from-amber-400 via-yellow-200 to-amber-500 blur-sm opacity-50 group-hover:opacity-90 transition-opacity duration-300 -z-10 animate-pulse"
            />
            {/* Continuous Shimmer Light Beam */}
            <span
              aria-hidden="true"
              className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmerSweep_3.5s_infinite_ease-in-out] pointer-events-none"
            />
            {isSubmitting ? (
              <span className="relative z-10 flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Securing Your Callback...</span>
              </span>
            ) : (
              <span className="relative z-10 flex items-center gap-2">
                <span>Request Priority Advisory Callback</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            )}
          </button>
        </div>

        {/* Trust Badges */}
        <div className={`pt-2 flex flex-wrap items-center justify-between gap-3 text-[11px] font-medium ${
          isDark ? 'text-white/60' : 'text-slate-500'
        }`}>
          <div className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>100% Confidential & Zero Spam</span>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4 text-gold shrink-0" />
            <span>Verified Real Estate Mentorship</span>
          </div>
        </div>
      </form>
    </div>
  );
}


