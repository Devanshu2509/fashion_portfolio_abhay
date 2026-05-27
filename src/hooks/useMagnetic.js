import { useRef, useEffect } from 'react';
import gsap from 'gsap';

/**
 * A custom hook to apply a premium magnetic effect to elements.
 * Uses GSAP quickTo for high-performance cursor tracking.
 * 
 * @param {number} speed - The speed/duration of the transition (lower is faster).
 * @param {number} strength - The strength of the magnetic pull (0 to 1).
 * @returns {React.RefObject} - The React ref to attach to the element.
 */
export function useMagnetic(speed = 0.8, strength = 0.35) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // quickTo is highly optimized for fast-updating values like cursor tracking
    const xTo = gsap.quickTo(element, "x", { duration: speed, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: speed, ease: "power3.out" });

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = element.getBoundingClientRect();
      
      // Find coordinates of the center of the element
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      // Distance from mouse to center
      const deltaX = clientX - centerX;
      const deltaY = clientY - centerY;
      
      // Pull element toward the cursor by a fraction of the distance
      xTo(deltaX * strength);
      yTo(deltaY * strength);
    };

    const handleMouseLeave = () => {
      // Reset position when mouse leaves
      xTo(0);
      yTo(0);
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [speed, strength]);

  return ref;
}
