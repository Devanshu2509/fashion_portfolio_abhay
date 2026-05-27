import Hero from '../components/Hero';
import Services from '../components/Services';
import Spotlight from '../components/Spotlight';
import SoftwareProficiencies from '../components/SoftwareProficiencies';
import Contact from '../components/Contact';


export default function Home() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Enhanced Hero Entrance */}
      <Hero />

      {/* 2. Brutalist About Callout */}
      <section className="py-24 md:py-36 px-6 md:px-12 bg-tone-400 border-t border-tone-100/10 relative overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto flex flex-col items-start relative z-10">
          <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-6 uppercase">
            [ Practice Ethos ]
          </span>
          <div className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-tone-100 leading-tight tracking-tight mb-8">
            <p>I drape fabrics. I align typography.</p>
            <p className="text-accent mt-2">I build systems that bridge couture and flat surface architecture.</p>
          </div>
          <p className="font-sans text-sm md:text-base text-tone-300 max-w-2xl leading-relaxed mt-4">
            Abhay Sharma operates at the intersection of textiles and layout mechanics. Treating fabrics as sculptural volumes and letterforms as physical weights, he develops high-contrast visual systems designed for durability.
          </p>
        </div>
      </section>

      {/* 3. Services / Offerings (Conversion Focus) */}
      <Services />

      {/* 4. Software Proficiencies Marquee */}
      <SoftwareProficiencies />

      {/* 5. Spotlight Accordion Gallery (Teaser) */}
      <Spotlight />

      {/* 6. Footer Contact form */}
      <Contact />
    </div>
  );
}
