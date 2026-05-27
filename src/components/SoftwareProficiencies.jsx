import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SoftwareProficiencies() {
  const containerRef = useRef(null);
  const marquee1Ref = useRef(null);
  const marquee2Ref = useRef(null);

  const softwareList1 = [
    "ADOBE PHOTOSHOP", "CLO 3D", "ILLUSTRATOR", "MARVELOUS DESIGNER", 
    "ADOBE PHOTOSHOP", "CLO 3D", "ILLUSTRATOR", "MARVELOUS DESIGNER"
  ];
  
  const softwareList2 = [
    "AFTER EFFECTS", "BLENDER", "INDESIGN", "CINEMA 4D",
    "AFTER EFFECTS", "BLENDER", "INDESIGN", "CINEMA 4D"
  ];

  useGSAP(() => {
    // Continuous Marquee animations
    const m1 = gsap.to(marquee1Ref.current, {
      xPercent: -50,
      ease: "none",
      duration: 20,
      repeat: -1
    });

    const m2 = gsap.to(marquee2Ref.current, {
      xPercent: -50,
      ease: "none",
      duration: 25,
      repeat: -1
    });

    // ScrollTrigger to tie marquee direction/speed to scroll
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        // Skew effect based on scroll velocity
        const velocity = Math.min(Math.max(self.getVelocity() / 100, -15), 15);
        gsap.to([marquee1Ref.current, marquee2Ref.current], {
          skewX: velocity,
          overwrite: "auto",
          duration: 0.2
        });
        
        // Reverse direction if scrolling up
        if (self.direction === 1) {
          m1.timeScale(1);
          m2.timeScale(-1);
        } else {
          m1.timeScale(-1);
          m2.timeScale(1);
        }
      }
    });

    // Reset skew when scrolling stops
    ScrollTrigger.addEventListener("scrollEnd", () => {
      gsap.to([marquee1Ref.current, marquee2Ref.current], { skewX: 0, duration: 0.5, ease: "power2.out" });
    });

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      className="py-24 md:py-32 w-full overflow-hidden bg-tone-400 border-t border-tone-100/10 flex flex-col justify-center"
    >
      <div className="px-6 md:px-12 mb-12">
        <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide uppercase block">
          [ Digital Arsenal ]
        </span>
      </div>

      <div className="flex flex-col gap-4 md:gap-6 relative z-10 w-[200vw] rotate-[-2deg] origin-center -ml-[50vw]">
        
        {/* Marquee Row 1 */}
        <div className="flex whitespace-nowrap" ref={marquee1Ref}>
          {softwareList1.map((item, i) => (
            <div key={i} className="flex items-center px-4 md:px-8">
              <span className="font-display font-black text-5xl md:text-8xl text-tone-100 uppercase tracking-tighter hover:text-accent transition-colors duration-300">
                {item}
              </span>
              <span className="mx-4 md:mx-8 text-2xl text-tone-100/30">✦</span>
            </div>
          ))}
        </div>

        {/* Marquee Row 2 */}
        <div className="flex whitespace-nowrap" ref={marquee2Ref}>
          {softwareList2.map((item, i) => (
            <div key={i} className="flex items-center px-4 md:px-8">
              <span className="font-display font-black text-5xl md:text-8xl text-transparent bg-clip-text" style={{ WebkitTextStroke: '2px #f5f5f7' }}>
                {item}
              </span>
              <span className="mx-4 md:mx-8 text-2xl text-tone-100/30">✦</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
