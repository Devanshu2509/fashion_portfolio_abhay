import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onReady, onComplete }) {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Prevent scrolling on body while preloader is active
    document.body.style.overflow = 'hidden';

    // Simulate loading progress
    let currentProgress = 0;
    
    // Fast counter animation using GSAP dummy object
    const dummy = { value: 0 };
    const tl = gsap.timeline();

    tl.to(dummy, {
      value: 100,
      duration: 2,
      ease: 'power3.inOut',
      onUpdate: () => {
        setProgress(Math.floor(dummy.value));
      },
    })
    .to(counterRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: 'power2.in',
      onComplete: () => {
        // Tell the App to mount the main components now
        if (onReady) onReady();
      }
    })
    .to(containerRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: 'power4.inOut',
      onComplete: () => {
        document.body.style.overflow = '';
        if (onComplete) onComplete();
      }
    });

    return () => {
      document.body.style.overflow = '';
      tl.kill();
    };
  }, [onReady, onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-background flex flex-col justify-center items-center overflow-hidden"
    >
      <div className="absolute inset-0 editorial-grid opacity-20 pointer-events-none"></div>
      
      <div 
        ref={counterRef} 
        className="flex flex-col items-center justify-center relative z-10"
      >
        <div className="overflow-hidden mb-4">
          <span className="block font-display text-[10px] md:text-xs font-bold text-accent tracking-widest uppercase text-center mb-2">
            [ INITIALIZING ARCHIVE ]
          </span>
        </div>
        
        <h1 className="font-display font-black text-7xl md:text-9xl text-tone-100 tracking-tighter mix-blend-difference">
          {progress}%
        </h1>
        
        <div className="mt-8 overflow-hidden">
          <p className="font-serif italic text-tone-300 text-sm md:text-base text-center">
            Abhay Sharma // Fashion & Graphic Design
          </p>
        </div>
      </div>
    </div>
  );
}
