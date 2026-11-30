import Hero from '../components/sections/home/Hero'
import PrimaryVisual from '../components/sections/home/PrimaryVisual'
import Stats from '../components/sections/home/Stats'
import Intro from '../components/sections/home/Intro'
import Workshop from '../components/sections/home/Workshop'
import Programs from '../components/sections/home/Programs'
import Testimonials from '../components/sections/home/Testimonials'
import SuccessStories from '../components/sections/home/SuccessStories'
import Mastery from '../components/sections/home/Mastery'
import Media from '../components/sections/home/Media'
import Books from '../components/sections/home/Books'
import FinalCta from '../components/sections/home/FinalCta'
import SEO from '../components/SEO'
import { homeSchemas } from '../data/seoSchemas'

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <SEO
        title="Dr. Amol Mourya | Real Estate Growth Coach & Business Mentor"
        description="Scale your real estate business with Dr. Amol Mourya, India's 1st PhD in Real Estate with 20+ years of experience and 3.5 Lakh+ professionals trained."
        canonical="/"
        schema={homeSchemas}
      />
      <Hero />
      <PrimaryVisual />
      <Stats />
      <Intro />
      <Workshop />
      <Programs />
      <Books />
      <Testimonials />
      <SuccessStories />
      <Mastery />
      <Media />
      <FinalCta />
    </main>
  )
}