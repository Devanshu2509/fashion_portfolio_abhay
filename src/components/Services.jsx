import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';
import ScrambleText from './ScrambleText';
import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    num: "01",
    title: "Fashion Prototyping",
    desc: "Constructing raw physical apparel structures and garment drape silhouettes from scratch.",
    img: "/services/service-1.jpg"
  },
  {
    num: "02",
    title: "Pattern Draping",
    desc: "Manipulating fabric volumes and structural weights directly on three-dimensional forms.",
    img: "/services/service-2.jpg"
  },
  {
    num: "03",
    title: "Editorial Layouts",
    desc: "Crafting systematic asymmetric page hierarchies, text tensions, and print catalogues.",
    img: "/services/service-3.jpg"
  },
  {
    num: "04",
    title: "Brand Identity",
    desc: "Synthesizing visual DNA, mark designs, and high-performance typographic grid systems.",
    img: "/services/service-4.jpg"
  },
  {
    num: "05",
    title: "3D Visualization",
    desc: "Simulating physical textile drape, material textures, and lighting in virtual environments.",
    img: "/services/service-5.jpg"
  },
  {
    num: "06",
    title: "Graphic Systems",
    desc: "Engineering rigid geometric layouts, posters, and brutalist digital-native interfaces.",
    img: "/services/service-6.jpg"
  }
];

export default function Services() {
  const containerRef = useRef(null);
  const followerRef = useRef(null);
  const followerImgRef = useRef(null);
  
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Track mouse move to update the position of the follower card
  const handleMouseMove = (e) => {
    if (!containerRef.current || !followerRef.current) return;

    gsap.to(followerRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto"
    });
  };

  // GSAP animation for hover states and transitions
  useGSAP(() => {
    if (hoveredIndex !== null) {
      // Reveal follower card
      gsap.to(followerRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power4.out"
      });

      // Animate image inside card (scale down from 1.3 to 1)
      gsap.fromTo(followerImgRef.current,
        { scale: 1.3 },
        { scale: 1, duration: 0.75, ease: "power3.out" }
      );
    } else {
      // Hide follower card
      gsap.to(followerRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        opacity: 0,
        scale: 0.9,
        duration: 0.35,
        ease: "power3.inOut"
      });
    }
  }, { dependencies: [hoveredIndex], scope: containerRef });

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHoveredIndex(null)}
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative w-full overflow-hidden bg-tone-400 py-24 md:py-36 px-6 md:px-12 border-t border-tone-100/10 cursor-default"
    >
      {/* Editorial grid lines for light surface */}
      <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="max-w-2xl">
            <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-6">
              [ CAPABILITIES & SERVICES ]
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-tone-100 uppercase tracking-tighter leading-none mb-6">
              I DON'T CHASE BEAUTY. <br/>
              <span className="text-accent">I BUILD FUNCTION.</span>
            </h2>
          </div>
          
          <div className="max-w-md md:pt-12">
            <p className="font-sans text-xs md:text-sm text-tone-300 leading-relaxed">
              Design is not only vision, it is work. I manipulate fabrics until the silhouette holds. I adjust typographic grids until rhythm appears. The software is a tool, but so is the hand that guides the cut and the patience spent waiting for a single layout to align.
            </p>
          </div>
        </div>

        {/* Services List Layout */}
        <div className="w-full flex flex-col border-b border-tone-100/10 mt-8">
          {SERVICES.map((service, index) => {
            return (
              <div
                key={service.num}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setHoveredIndex(index);
                }}
                className="group relative w-full border-t border-tone-100/10 py-8 md:py-12 px-2 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-colors duration-300 hover:bg-tone-100/5"
              >
                {/* Mobile Preview Image (visible only on mobile) */}
                <div className="w-full md:hidden aspect-[16/10] bg-tone-200 overflow-hidden border border-tone-100/10 mb-4 shadow-lg">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale"
                  />
                </div>

                <div className="flex items-baseline gap-6 md:gap-8">
                  <span className="font-display text-xs md:text-sm font-bold text-accent">
                    {service.num} //
                  </span>
                  
                  {/* Scramble Text on Desktop, regular text on mobile */}
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl uppercase text-tone-100 group-hover:text-accent transition-colors duration-300">
                    <span className="hidden md:inline-block">
                      <ScrambleText text={service.title} hoverable={true} scrambleOnMount={false} />
                    </span>
                    <span className="inline-block md:hidden">
                      {service.title}
                    </span>
                  </h3>
                </div>

                <div className="flex items-center gap-8 justify-between w-full md:w-auto">
                  <p className="font-serif italic text-sm text-tone-300 max-w-sm md:text-right leading-snug">
                    {service.desc}
                  </p>
                  
                  <span className="w-8 h-8 rounded-full border border-tone-100/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 bg-accent border-none shadow-md">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Trigger Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 border-t border-tone-100/10 pt-12">
          <p className="font-display text-[10px] tracking-extrawide text-tone-300 uppercase">
            AVAILABLE FOR FULL-TIME & SELECT FREELANCE WORK.
          </p>
          
          <Link
            to="/contact"
            className="font-display font-bold text-xs tracking-extrawide uppercase px-8 py-4 bg-tone-100 text-tone-400 hover:bg-accent hover:text-white transition-all duration-300 shadow-md flex items-center gap-2"
          >
            <ScrambleText text="[ INITIATE EXCHANGE ]" hoverable={false} scrambleOnMount={true} />
          </Link>
        </div>

      </div>

      {/* Floating Mouse-Follower Preview Card (Desktop Only) */}
      <div
        ref={followerRef}
        className="pointer-events-none fixed top-0 left-0 z-50 w-[240px] sm:w-[320px] aspect-[4/5] overflow-hidden bg-tone-200 border border-tone-100/10 shadow-2xl -translate-x-1/2 -translate-y-1/2 hidden md:block opacity-0"
        style={{
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          willChange: "transform, clip-path"
        }}
      >
        <div className="absolute inset-0 bg-tone-100/10 mix-blend-multiply z-10"></div>
        {hoveredIndex !== null && (
          <img
            ref={followerImgRef}
            src={SERVICES[hoveredIndex].img}
            alt="Preview"
            className="w-full h-full object-cover filter grayscale select-none"
            style={{ willChange: "transform" }}
          />
        )}
      </div>
    </section>
  );
}
