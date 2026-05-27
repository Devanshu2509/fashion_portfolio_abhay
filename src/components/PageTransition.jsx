import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';


export default function PageTransition({ children }) {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const overlayRef = useRef(null);
  const prevPathRef = useRef(location.pathname);

  // Sync route children updates
  useEffect(() => {
    if (location.pathname !== prevPathRef.current) {
      prevPathRef.current = location.pathname;

      // Block interaction during transition
      if (overlayRef.current) {
        overlayRef.current.style.pointerEvents = 'auto';
      }

      // 1. Slide block up (scale Y: 0 to 1 from bottom)
      gsap.fromTo(overlayRef.current,
        { scaleY: 0, transformOrigin: "bottom" },
        {
          scaleY: 1,
          duration: 0.6,
          ease: "power2.inOut",
          onComplete: () => {
            // 2. Swop components inside overlay cover
            setDisplayChildren(children);
            
            // Scroll back to top
            window.scrollTo(0, 0);

            // 3. Slide block down (scale Y: 1 to 0 from top)
            gsap.fromTo(overlayRef.current,
              { scaleY: 1, transformOrigin: "top" },
              {
                scaleY: 0,
                duration: 0.6,
                delay: 0.15,
                ease: "power2.inOut",
                onComplete: () => {
                  if (overlayRef.current) {
                    overlayRef.current.style.pointerEvents = 'none';
                  }
                }
              }
            );
          }
        }
      );
    } else {
      // Keep children synced on minor non-path prop updates
      setDisplayChildren(children);
    }
  }, [location.pathname, children]);

  // Initial load entry transition
  useEffect(() => {
    if (overlayRef.current) {
      overlayRef.current.style.pointerEvents = 'auto';
    }
    gsap.fromTo(overlayRef.current,
      { scaleY: 1, transformOrigin: "top" },
      {
        scaleY: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power2.inOut",
        onComplete: () => {
          if (overlayRef.current) {
            overlayRef.current.style.pointerEvents = 'none';
          }
        }
      }
    );
  }, []);

  return (
    <>
      <div 
        ref={overlayRef}
        className="fixed inset-0 bg-accent z-50 w-full h-full scale-y-0"
        style={{ willChange: 'transform' }}
      />
      {displayChildren}
    </>
  );
}
