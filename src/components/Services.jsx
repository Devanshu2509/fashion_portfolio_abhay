import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    // Parallax effect on the banner image
    gsap.to(imageRef.current, {
      yPercent: 30,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden bg-tone-400 border-t border-tone-100/10">
      
      {/* Background Parallax Image */}
      <div className="absolute inset-0 z-0 h-[130%] -top-[15%] overflow-hidden bg-tone-200">
        <div className="absolute inset-0 bg-tone-400/80 z-10"></div>
        <img 
          ref={imageRef}
          src="/about_fashion.png" 
          alt="Services Background" 
          className="w-full h-full object-cover filter grayscale"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-36">
        
        {/* Banner Header */}
        <div className="mb-12 md:mb-16">
          <h2 className="font-serif italic text-4xl md:text-5xl lg:text-6xl text-tone-100 max-w-3xl leading-tight">
            We do not chase beauty. We build function.
          </h2>
        </div>

        {/* Banner Tags / Offerings */}
        <div className="flex flex-wrap gap-4 md:gap-6 mb-16 md:mb-24">
          {["Fashion Prototyping", "Pattern Draping", "Editorial Layouts", "Brand Identity", "3D Visualization", "Graphic Systems"].map((tag, idx) => (
            <div key={idx} className="border border-tone-100/20 px-6 py-2 rounded-full backdrop-blur-sm bg-tone-400/30">
              <p className="font-display text-[10px] md:text-xs font-bold tracking-widest text-tone-100 uppercase">
                {tag}
              </p>
            </div>
          ))}
        </div>

        {/* Banner Copy */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div className="md:w-1/2">
            <p className="font-sans text-sm md:text-base text-tone-300 leading-relaxed max-w-lg">
              Design is not only vision, it is work. We manipulate fabrics until the silhouette holds. We adjust typographic grids until rhythm appears. The software is a tool, but so is the hand that guides the cut and the time spent waiting for a single layout to align. Available for full-time integration and select freelance collaborations.
            </p>
          </div>
          <div className="md:w-1/3 text-left md:text-right">
            <Link to="/contact" className="font-display font-bold text-xs tracking-extrawide text-accent hover:text-tone-100 uppercase transition-colors duration-300">
              [ INITIATE EXCHANGE ]
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
