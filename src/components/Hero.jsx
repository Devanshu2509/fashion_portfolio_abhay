import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';
import ScrambleText from './ScrambleText';
import WebGLImage from './WebGLImage';


export default function Hero() {
  const containerRef = useRef(null);
  const imageContainerRef = useRef(null);
  const subtitleRef = useRef(null);
  const footerRef = useRef(null);

  // Split name for stagger animation
  const firstName = "ABHAY".split("");
  const lastName = "SHARMA".split("");

  useGSAP(() => {
    // 1. Image container scale/clip reveal
    gsap.fromTo(imageContainerRef.current, 
      { scale: 1.1, clipPath: 'inset(100% 0% 0% 0%)' },
      { scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power4.inOut' }
    );

    // 2. Massive letters stagger reveal (slide up)
    gsap.fromTo('.hero-char',
      { y: '110%', rotate: 8, opacity: 0 },
      { y: '0%', rotate: 0, opacity: 1, duration: 1.6, ease: 'power4.out', stagger: 0.04, delay: 0 }
    );

    // 3. Subtitle / description fade in
    gsap.fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out', delay: 0.4 }
    );

    // 4. Footer items reveal
    gsap.fromTo(footerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power2.out', delay: 0.6 }
    );

    // 5. Scroll trigger parallax on image container
    gsap.to(imageContainerRef.current, {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
    
    // 6. Scroll trigger parallax on typography (moves slower)
    gsap.to('.hero-typo', {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

  }, { scope: containerRef });

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between p-6 md:p-12 overflow-hidden bg-tone-400"
    >
      {/* Editorial grid lines background */}
      <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

      {/* Top spacing to offset Navbar */}
      <div className="h-20 md:h-24"></div>

      {/* Available for work animated badge */}
      <div className="absolute bottom-24 right-6 md:bottom-8 md:right-8 z-30 cursor-pointer">
        <Link to="/contact" className="relative flex items-center justify-center w-28 h-28 hover:scale-105 transition-transform duration-300">
          <div className="absolute inset-0 bg-accent rounded-full opacity-90 shadow-2xl"></div>
          <div className="absolute w-full h-full animate-spin-slow">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
              <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
              <text className="font-display text-[11px] font-extrabold tracking-[0.25em] uppercase drop-shadow-md">
                <textPath href="#circlePath" startOffset="0%">
                  • OPEN FOR FULL-TIME • & FREELANCE
                </textPath>
              </text>
            </svg>
          </div>
          <div className="w-3 h-3 rounded-full bg-white animate-pulse"></div>
        </Link>
      </div>

      {/* Main Hero Content - Immersive Layout */}
      <div className="relative flex-1 w-full flex flex-col justify-center items-center z-10">
        
        {/* Layer 1: Background WebGL Image (Centered, overlapping text) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[280px] md:max-w-[420px] lg:max-w-[500px] z-0 opacity-80 md:opacity-100">
          <div 
            ref={imageContainerRef}
            className="relative w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden border border-tone-100/10 shadow-2xl bg-tone-200"
          >
            <div className="absolute inset-0 bg-tone-400/20 mix-blend-multiply z-10 pointer-events-none"></div>
            <WebGLImage 
              src="/hero_fashion_model.png"
              alt="Haute Couture Editorial"
            />
          </div>
        </div>

        {/* Layer 2: Massive Typography (mix-blend mode for intersection) */}
        <div className="hero-typo relative z-10 w-full text-center pointer-events-none mix-blend-difference">
          <h1 className="font-display font-extrabold text-[16vw] md:text-[14vw] leading-[0.8] tracking-tighter text-tone-100 flex flex-col items-center uppercase">
            
            {/* First Name */}
            <span className="overflow-hidden block py-2 md:py-4 whitespace-nowrap ml-[-5vw]">
              <span className="inline-block whitespace-nowrap">
                {firstName.map((char, i) => (
                  <span key={i} className="hero-char inline-block origin-bottom-left">
                    {char}
                  </span>
                ))}
              </span>
            </span>

            {/* Last Name */}
            <span className="overflow-hidden block py-2 md:py-4 text-accent whitespace-nowrap mr-[-5vw]">
              <span className="inline-block whitespace-nowrap">
                {lastName.map((char, i) => (
                  <span key={i} className="hero-char inline-block origin-bottom-left">
                    {char}
                  </span>
                ))}
              </span>
            </span>
          </h1>
        </div>

        {/* Floating Subtitle / Narrative */}
        <div 
          ref={subtitleRef} 
          className="absolute bottom-12 right-0 md:right-12 max-w-xs md:max-w-sm text-right z-20 pointer-events-auto mix-blend-difference hidden md:block"
        >
          <h2 className="font-display text-[10px] md:text-xs font-bold tracking-widest text-accent uppercase mb-3">
            [ FASHION & GRAPHIC DESIGN ]
          </h2>
          <p className="font-serif text-base md:text-lg text-tone-100 italic leading-relaxed">
            Multidisciplinary designer constructing high-end structural apparel and brutalist digital layouts.
          </p>
        </div>

      </div>

      {/* Hero Footer details */}
      <div 
        ref={footerRef}
        className="w-full flex justify-between items-end border-t border-tone-100/10 pt-6 z-10 font-display text-[10px] md:text-xs tracking-extrawide text-tone-300"
      >
        <div>
          <p className="font-bold text-tone-100">BASED IN</p>
          <p className="mt-1">NEW DELHI / MILAN</p>
        </div>
        
        {/* Mobile subtitle fallback */}
        <div className="md:hidden max-w-[150px] text-right">
          <p className="font-serif text-sm text-tone-100 italic leading-tight">
            Geometry through couture & type.
          </p>
        </div>

        <div className="hidden md:block text-right">
          <p className="font-bold text-tone-100 hover:text-accent cursor-pointer transition-colors duration-300">
            <ScrambleText text="[ SCROLL TO EXPLORE ]" hoverable={true} />
          </p>
        </div>
      </div>
    </section>
  );
}
