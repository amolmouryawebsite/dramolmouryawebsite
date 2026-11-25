import { Link } from "react-router-dom";
import { prefetchRoute } from "../../utils/prefetch";

export default function ButtonLink({
  children,
  variant = "gold",
  className = "",
  href,
  onMouseEnter,
  onTouchStart,
  ...props
}) {
  const base =
    "group relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition-all duration-300 active:scale-[0.98] overflow-hidden";

  const variants = {
    gold: "bg-linear-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] bg-size-[200%_auto] hover:bg-position-[right_center] text-slate-950 shadow-[0_6px_25px_rgba(212,175,55,0.35)] hover:shadow-[0_12px_40px_rgba(212,175,55,0.6)] hover:-translate-y-0.5",
    ink: "bg-primary text-primary-foreground shadow-soft hover:shadow-lift hover:brightness-110",
    outline: "border border-border bg-card text-foreground hover:border-gold hover:bg-secondary",
    ghostLight: "border border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground/10",
  };

  const classes = [base, variants[variant], className].filter(Boolean).join(" ");

  const handleMouseEnter = (e) => {
    prefetchRoute(href);
    onMouseEnter?.(e);
  };

  const handleTouchStart = (e) => {
    prefetchRoute(href);
    onTouchStart?.(e);
  };

  const inner = (
    <>
      {variant === "gold" && (
        <>
          {/* Ambient Breathing Glow Aura */}
          <span
            aria-hidden="true"
            className="absolute -inset-0.5 rounded-full bg-linear-to-r from-amber-400 via-yellow-200 to-amber-500 blur-sm opacity-50 group-hover:opacity-90 transition-opacity duration-300 -z-10 animate-pulse"
          />
          {/* Continuous Shimmer Light Flare */}
          <span
            aria-hidden="true"
            className="absolute inset-0 w-[200%] h-full bg-linear-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[shimmerSweep_3.5s_infinite_ease-in-out] pointer-events-none"
          />
        </>
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href?.startsWith("/")) {
    return (
      <Link 
        to={href} 
        className={classes} 
        onMouseEnter={handleMouseEnter}
        onTouchStart={handleTouchStart}
        {...props}
      >
        {inner}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {inner}
    </a>
  );
}