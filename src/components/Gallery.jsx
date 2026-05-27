import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleText from './ScrambleText';
import WebGLImage from './WebGLImage';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Project Data
const PROJECTS = [
  {
    num: "01",
    title: "NOIR COUTURE",
    category: "Haute Couture // Outerwear",
    year: "2026",
    img: "/project_one.png"
  },
  {
    num: "02",
    title: "STRUCTURE & GRID",
    category: "Typographic Layout // Book Study",
    year: "2026",
    img: "/project_two.png"
  },
  {
    num: "03",
    title: "SILK ARCHITECTURE",
    category: "Avant-Garde // Atelier Study",
    year: "2025",
    img: "/about_fashion.png"
  },
  {
    num: "04",
    title: "SWISS GEOMETRY",
    category: "Brutalist Poster // Editorial",
    year: "2025",
    img: "/about_graphic.png"
  }
];

/**
 * Gallery component handles the Horizontal Scroll Showcase.
 * Uses GSAP ScrollTrigger to translate vertical scroll to horizontal track movement.
 * Replaces standard project card images with dynamic WebGLImage shader displacement wave hover effects.
 */
export default function Gallery() {
  const containerRef = useRef(null);
  const horizontalSectionRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(() => {
    const track = trackRef.current;
    if (!track) return;

    // Calculate horizontal scroll distance
    const scrollAmount = track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: -scrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: horizontalSectionRef.current,
        start: 'top top',
        end: () => `+=${scrollAmount}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      }
    });

  }, { scope: containerRef });

  return (
    <div id="gallery" ref={containerRef} className="bg-tone-400 border-t border-tone-100/10">
      <div ref={horizontalSectionRef} className="relative min-h-screen overflow-hidden">
        {/* Editorial Grid lines */}
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

        {/* Floating section heading */}
        <div className="absolute top-12 left-6 md:left-12 z-20">
          <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-2">
            [ ARCHIVE / PROJECTS ]
          </span>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight text-tone-100 uppercase">
            SELECTED WORKS
          </h2>
        </div>

        {/* Scrollable Track */}
        <div className="h-screen flex items-center">
          <div ref={trackRef} className="horizontal-scroll-container flex flex-nowrap gap-12 px-6 md:px-24">
            
            {/* Intro Card */}
            <div className="w-[300px] flex-shrink-0 flex flex-col justify-center text-left self-center pr-8">
              <span className="font-display text-[10px] tracking-extrawide text-accent font-bold mb-4">
                [ FOCUS AREA ]
              </span>
              <h3 className="font-serif text-3xl italic text-tone-100 leading-snug mb-4">
                Structured forms and functional typography.
              </h3>
              <p className="font-sans text-xs text-tone-300 leading-relaxed">
                A selection of creative work bridging textiles and digital grid structures. Scroll vertically to travel horizontally.
              </p>
            </div>

            {/* Project Cards */}
            {PROJECTS.map((project) => (
              <div
                key={project.num}
                className="project-card group relative w-[320px] sm:w-[450px] aspect-[3/4] flex-shrink-0 bg-tone-200 border border-tone-100/10 shadow-lg flex flex-col justify-end overflow-hidden cursor-pointer"
              >
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-tone-100/80 via-tone-100/10 to-transparent z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-90"></div>
                
                {/* WebGL interactive hover-displacement image */}
                <WebGLImage
                  src={project.img}
                  alt={project.title}
                />

                {/* Number Watermark */}
                <div className="absolute top-6 left-6 font-display font-extrabold text-8xl text-white/5 tracking-tighter select-none z-0">
                  {project.num}
                </div>

                {/* Details Overlay */}
                <div className="relative z-20 p-6 md:p-8 flex flex-col justify-between h-full pointer-events-none">
                  <div className="flex justify-between items-start">
                    <span className="font-display text-xs md:text-sm font-bold text-accent">
                      {project.num} //
                    </span>
                    <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent border-none shadow-md">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <div>
                    <span className="font-display text-[9px] font-bold tracking-widest text-accent uppercase block mb-1">
                      {project.category}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-tight text-white uppercase mb-2">
                      <ScrambleText text={project.title} hoverable={false} className="pointer-events-none" />
                    </h3>
                    <div className="flex justify-between text-[10px] font-display text-white/50 tracking-widest uppercase">
                      <span>YEAR: {project.year}</span>
                      <span>[ EXPLORE ]</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* End Space/Transition Card */}
            <div className="w-[350px] flex-shrink-0 flex flex-col justify-center text-left self-center pl-12 border-l border-tone-100/10 pr-12">
              <span className="font-display text-[10px] tracking-extrawide text-accent font-bold mb-4">
                [ CONTINUITY ]
              </span>
              <h3 className="font-serif text-3xl italic text-tone-100 leading-snug mb-4">
                Searching for enduring form.
              </h3>
              <p className="font-sans text-xs text-tone-300 leading-relaxed mb-6">
                All projects are developed from structural sketches, fabrics drape tests, or typographic grids.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
