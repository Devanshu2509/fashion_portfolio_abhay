import { useState, useEffect, useRef, useCallback } from 'react';

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+?/[]{}";


export default function ScrambleText({ 
  text, 
  hoverable = true, 
  scrambleOnMount = false, 
  speed = 35, 
  className = "",
  trigger = false
}) {
  const [displayText, setDisplayText] = useState(text);
  const [prevText, setPrevText] = useState(text);
  const isAnimating = useRef(false);
  const intervals = useRef([]);
  const timeouts = useRef([]);

  // Adjust state during render phase if prop changes (React recommended pattern)
  if (text !== prevText) {
    setPrevText(text);
    setDisplayText(text);
  }

  const startScramble = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    // Clear any active timers
    intervals.current.forEach(clearInterval);
    intervals.current = [];
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];

    const textArray = text.split("");
    let completedCount = 0;

    textArray.forEach((originalChar, index) => {
      if (originalChar === " ") {
        completedCount++;
        return;
      }

      // Add a random stagger/delay before this specific character starts scrambling
      const startDelay = index * 12; // stagger onset
      let iterations = 0;
      const maxIterations = Math.floor(Math.random() * 5) + 3;

      let interval;
      
      const timeout = setTimeout(() => {
        interval = setInterval(() => {
          setDisplayText((prev) => {
            const arr = prev.split("");
            arr[index] = CHARS[Math.floor(Math.random() * CHARS.length)];
            return arr.join("");
          });
          iterations++;

          if (iterations >= maxIterations) {
            clearInterval(interval);
            setDisplayText((prev) => {
              const arr = prev.split("");
              arr[index] = originalChar;
              return arr.join("");
            });
            completedCount++;
            if (completedCount >= textArray.length) {
              isAnimating.current = false;
            }
          }
        }, speed);
        intervals.current.push(interval);
      }, startDelay);

      timeouts.current.push(timeout);
    });
  }, [text, speed]);

  useEffect(() => {
    if (scrambleOnMount) {
      // Small timeout to let elements settle
      const initTimeout = setTimeout(startScramble, 100);
      return () => clearTimeout(initTimeout);
    }
    return () => {
      intervals.current.forEach(clearInterval);
      timeouts.current.forEach(clearTimeout);
    };
  }, [scrambleOnMount, startScramble]);

  // Trigger from external prop (e.g. on ScrollTrigger event)
  useEffect(() => {
    if (trigger) {
      startScramble();
    }
  }, [trigger, startScramble]);

  return (
    <span 
      onMouseEnter={hoverable ? startScramble : undefined}
      className={`${className} inline-block select-none`}
    >
      {displayText}
    </span>
  );
}
