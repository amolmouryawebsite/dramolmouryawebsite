import { Reveal } from '../../Reveal'
import { aboutMeet } from '../../../data/about'
import editorialImg from '../../../assets/images/about-story-photo.jpg'

export default function FounderStory() {
  const storyParagraphs = aboutMeet.paragraphs.slice(2)

  return (
    <section className="py-12 md:py-28 px-5 sm:px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <Reveal className="w-full max-w-4xl mb-8 md:mb-12">
          <div className="aspect-video md:aspect-21/9 w-full rounded-2xl md:rounded-4xl overflow-hidden shadow-lift bg-muted">
            <img 
              src={editorialImg} 
              alt="Dr. Amol Mourya interacting with audience" 
              className="w-full h-full object-cover object-[50%_80%]"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="w-full max-w-3xl space-y-4 sm:space-y-6 md:space-y-8 text-sm sm:text-base md:text-xl text-foreground/80 font-light leading-relaxed">
          {storyParagraphs.map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
