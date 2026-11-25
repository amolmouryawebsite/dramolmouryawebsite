import ReviewsHero from "../components/sections/reviews/ReviewsHero";
import FeaturedResults from "../components/sections/reviews/FeaturedResults";
import ResultsHighlights from "../components/sections/reviews/ResultsHighlights";
import ReviewsGrid from "../components/sections/reviews/ReviewsGrid";
import ReviewsCTA from "../components/sections/reviews/ReviewsCTA";
import SEO from "../components/SEO";
import { reviewsSchemas } from "../data/seoSchemas";

export default function Reviews() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-background">
      <SEO
        title="Student Reviews & Verified Results | Dr. Amol Mourya"
        description="Read authentic reviews, deal-closure case studies, and video testimonials from real estate brokers, developers, and agency owners trained by Dr. Amol Mourya."
        canonical="/reviews"
        schema={reviewsSchemas}
      />
      <ReviewsHero />
      <FeaturedResults />
      <ResultsHighlights />
      <ReviewsGrid />
      <ReviewsCTA />
    </main>
  );
}
