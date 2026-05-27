import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleText from './ScrambleText';
import WebGLImage from './WebGLImage';

gsap.registerPlugin(ScrollTrigger);


export default function About() {
  const containerRef = useRef(null);
  const fashionWrapperRef = useRef(null);
  const graphicWrapperRef = useRef(null);

  useGSAP(() => {
    // Parallax on Fashion Image Wrapper
    gsap.fromTo(fashionWrapperRef.current,
      { y: -30 },
      {
        y: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.fashion-panel',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );

    // Parallax on Graphic Image Wrapper
    gsap.fromTo(graphicWrapperRef.current,
      { y: 30 },
      {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.graphic-panel',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );

    // Text scramble reveals on entering the viewport
    const headings = gsap.utils.toArray('.about-heading');
    headings.forEach((heading) => {
      ScrollTrigger.create({
        trigger: heading,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(heading, 
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
          );
        }
      });
    });

  }, { scope: containerRef });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full py-20 md:py-32 px-6 md:px-12 bg-tone-400 border-t border-tone-100/10 overflow-hidden"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

      {/* Intro Editorial Copy */}
      <div className="max-w-4xl mx-auto text-center mb-24 md:mb-32 z-10 relative">
        <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-6">
          [ DUALITY OF PRACTICE ]
        </span>
        <h3 className="font-serif italic text-2xl md:text-4xl lg:text-5xl text-tone-100 leading-normal">
          "I do not design ornaments. I build structures. One is worn on the body, the other is projected on the screen."
        </h3>
      </div>

      {/* Split Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10 max-w-7xl mx-auto">
        
        {/* Panel 1: Fashion Design (Left) */}
        <div className="fashion-panel flex flex-col justify-between items-start gap-8 lg:pr-12 border-b lg:border-b-0 lg:border-r border-tone-100/10 pb-16 lg:pb-0">
          <div className="w-full">
            <span className="font-display text-[10px] tracking-extrawide text-tone-300 block mb-2">01 / SILHOUETTE</span>
            <h2 className="about-heading font-display font-extrabold text-4xl md:text-5xl tracking-tight text-tone-100 uppercase mb-6">
              FASHION <br/> DESIGN
            </h2>
            <p className="font-serif text-lg text-tone-300 italic mb-6 leading-relaxed">
              Weaving texture, weight, and architecture into form.
            </p>
            <p className="font-sans text-sm md:text-base text-tone-300 leading-relaxed max-w-lg mb-8">
              My approach to fashion is grounded in raw materials and structural discipline. Light, shadow, and drape are treated as architectural elements to define the human canvas. I construct garments that demand attention, rejecting convenient trends in pursuit of durability and structural integrity.
            </p>
          </div>

          {/* Image Wrapper */}
          <div 
            ref={fashionWrapperRef}
            className="relative w-full aspect-[4/5] overflow-hidden border border-tone-100/10 bg-tone-200"
          >
            <WebGLImage
              src="/about_fashion.png"
              alt="Fashion Design Atelier draping fabric"
            />
            {/* Absolute indicator label */}
            <div className="absolute top-4 right-4 bg-tone-100 text-tone-400 font-display text-[9px] font-bold tracking-widest px-3 py-1.5 uppercase z-10">
              STUDIO ARCHIVE // COUTURE
            </div>
          </div>
        </div>

        {/* Panel 2: Graphic Design (Right) */}
        <div className="graphic-panel flex flex-col justify-between items-start gap-8 lg:pl-12 pb-16 lg:pb-0">
          <div className="w-full">
            <span className="font-display text-[10px] tracking-extrawide text-tone-300 block mb-2">02 / STRUCTURE</span>
            <h2 className="about-heading font-display font-extrabold text-4xl md:text-5xl tracking-tight text-accent uppercase mb-6">
              GRAPHIC <br/> DESIGN
            </h2>
            <p className="font-serif text-lg text-tone-300 italic mb-6 leading-relaxed">
              Constructing layouts with precision, grid, and contrast.
            </p>
            <p className="font-sans text-sm md:text-base text-tone-300 leading-relaxed max-w-lg mb-8">
              Graphic design is an architectural construction on a flat surface. I treat typefaces, blocks, grids, and geometric elements as physical weight. By stripping away excess decoration, I build high-contrast layouts that hold their ground, combining Swiss-style typography with brutalist layouts.
            </p>
          </div>

          {/* Image Wrapper */}
          <div 
            ref={graphicWrapperRef}
            className="relative w-full aspect-[4/5] overflow-hidden border border-tone-100/10 bg-tone-200"
          >
            <WebGLImage
              src="/about_graphic.png"
              alt="Graphic Design Brutalist Poster layout"
            />
            {/* Absolute indicator label */}
            <div className="absolute top-4 right-4 bg-accent text-white font-display text-[9px] font-bold tracking-widest px-3 py-1.5 uppercase z-10">
              GRID SYSTEM // LAYOUT
            </div>
          </div>
        </div>

      </div>

      {/* Minimal Collaboration Callout */}
      <div className="mt-24 md:mt-32 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center border-t border-tone-100/10 pt-12 gap-6">
        <div>
          <h4 className="font-display font-extrabold text-xl tracking-tight text-tone-100 uppercase">
            Allies in Creation
          </h4>
          <p className="font-sans text-xs text-tone-300 mt-2 tracking-wide">
            Selected collaborations in both fashion and digital space
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4 text-xs font-display font-bold uppercase tracking-wider text-tone-300">
          <span className="hover:text-accent cursor-default"><ScrambleText text="BLACKLINE STUDIO" /></span>
          <span className="hover:text-accent cursor-default"><ScrambleText text="OBBLIQUE COUTURE" /></span>
          <span className="hover:text-accent cursor-default"><ScrambleText text="VANTA BRANDING" /></span>
          <span className="hover:text-accent cursor-default"><ScrambleText text="FERROTYPE PRESS" /></span>
        </div>
      </div>
    </section>
  );
}
