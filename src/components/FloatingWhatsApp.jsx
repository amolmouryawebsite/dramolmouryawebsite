import { contact } from "../data/site";

export default function FloatingWhatsApp() {
  // Primary contact phone: +91 8767538186
  const primaryPhone = contact.phones?.[0]?.replace(/[^0-9]/g, "") || "918767538186";
  const defaultMessage = encodeURIComponent(
    "Hello Dr. Amol Mourya team, I would like to know more about your real estate coaching programs and consultations."
  );
  const whatsappUrl = `https://wa.me/${primaryPhone}?text=${defaultMessage}`;

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 md:bottom-6 md:right-6 z-40 flex items-center group pointer-events-none select-none pb-[env(safe-area-inset-bottom,0px)] pr-[env(safe-area-inset-right,0px)]"
    >
      {/* Compact Floating Pill Button - Non-intrusive, aligned with Ask RGC AI */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dr. Amol Mourya team on WhatsApp"
        className="pointer-events-auto relative flex items-center justify-center gap-1.5 min-w-[116px] sm:min-w-[132px] h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-[#25D366]/95 backdrop-blur-sm text-white text-[11px] sm:text-xs font-semibold shadow-[0_4px_14px_rgba(37,211,102,0.35)] hover:bg-[#25D366] hover:shadow-[0_6px_20px_rgba(37,211,102,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-200"
      >
        {/* WhatsApp Official SVG Icon */}
        <svg
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current relative z-10 shrink-0 transition-transform duration-200 group-hover:rotate-12"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span>WhatsApp</span>

        {/* Online Status Dot */}
        <span 
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full bg-emerald-200 animate-pulse shrink-0"
        />
      </a>
    </aside>
  );
}
