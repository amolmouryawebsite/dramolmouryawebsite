import { useState } from "react";
import { Award, CheckCircle2, ExternalLink, ShoppingCart } from "lucide-react";
import { publishedBook } from "../../../data/site";
import { Reveal } from "../../Reveal";
import ButtonLink from "../../ui/ButtonLink";
import SectionHeading from "../../ui/SectionHeading";

const HIGHLIGHT_TERMS = [
  "50+ top real estate CEOs",
  "2,000+ years",
  "copyrighted and patented RGC System",
  "5X",
  "Real Estate category bestsellers",
  "English & Hindi editions",
  "RGC Champions Launchpad",
  "2,00,000+ professionals",
];

function HighlightedText({ text }) {
  const regex = new RegExp(`(${HIGHLIGHT_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        HIGHLIGHT_TERMS.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
          <strong key={i} className="font-semibold text-accent">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}

export default function Books() {
  const [edition, setEdition] = useState("english");

  const coverSrc =
    edition === "english"
      ? "/images/book-rgc-english.jpg"
      : "/images/book-rgc-hindi.jpg";

  return (
    <section id="books" className="bg-background py-12 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Books • By Dr. Amol Mourya"
          title="Read the National Bestseller"
          align="center"
        />

        <Reveal className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-lift sm:rounded-[2rem]">
          <div className="grid items-center gap-0 md:grid-cols-12">
            {/* Left: Real Book Cover Photo & Award Showcase */}
            <div className="relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F44] via-[#122D61] to-[#081630] p-8 sm:p-10 md:col-span-5 md:h-full">
              {/* Award Top Pill */}
              <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F3D98B]">
                <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
                Best Seller Book Award
              </div>

              {/* Real Book Cover Image */}
              <div className="relative overflow-hidden rounded-xl bg-white p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/20">
                <img
                  src={coverSrc}
                  alt={`${publishedBook.title} (${edition === "english" ? "English" : "Hindi"} Edition) by ${publishedBook.author}`}
                  width={320}
                  height={320}
                  loading="lazy"
                  className="h-[260px] w-[260px] object-contain sm:h-[290px] sm:w-[290px]"
                />
              </div>

              {/* Edition Switcher */}
              <div className="mt-4 inline-flex rounded-full border border-white/15 bg-white/10 p-1">
                <button
                  type="button"
                  onClick={() => setEdition("english")}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                    edition === "english"
                      ? "bg-[#D4AF37] text-[#0B1F44]"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  English Edition
                </button>
                <button
                  type="button"
                  onClick={() => setEdition("hindi")}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                    edition === "hindi"
                      ? "bg-[#D4AF37] text-[#0B1F44]"
                      : "text-slate-200 hover:text-white"
                  }`}
                >
                  Hindi Edition
                </button>
              </div>

              {/* Record Badges */}
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {publishedBook.awards.slice(1).map((award) => (
                  <span
                    key={award}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-slate-200"
                  >
                    🏆 {award}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Book Details & Direct Purchase Links */}
            <div className="p-6 sm:p-10 md:col-span-7 lg:p-12">
              <p className="eyebrow text-accent">{publishedBook.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold leading-tight text-ink sm:text-4xl">
                {publishedBook.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-ink/80 sm:text-base">
                {publishedBook.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                <HighlightedText text={publishedBook.description} />
              </p>

              {/* Key Milestones & Records */}
              <div className="mt-5 space-y-3">
                {publishedBook.milestones.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-border/80 bg-secondary/60 p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        <HighlightedText text={item.text} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Available Editions */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Available in:
                </span>
                {publishedBook.editions.map((ed) => (
                  <span
                    key={ed}
                    className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {ed}
                  </span>
                ))}
              </div>

              {/* Direct Purchase CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href={publishedBook.amazonUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full justify-center sm:w-auto"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Buy Now on Amazon
                </ButtonLink>

                <a
                  href={publishedBook.flipkartUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent sm:w-auto"
                >
                  <ExternalLink className="h-4 w-4" />
                  Buy on Flipkart
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
