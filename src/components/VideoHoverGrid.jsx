import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  { id: 1, title: 'OBBLIQUE A/W 25', category: 'Couture / Art Direction', image: '/about_fashion.png' },
  { id: 2, title: 'VANTA SYSTEMS', category: 'Brand Identity / Layout', image: '/about_graphic.png' },
  { id: 3, title: 'FERROTYPE', category: 'Editorial / Typography', image: '/hero_fashion_model.png' },
  { id: 4, title: 'SILENT STRUCTURE', category: 'Garment Construction', image: '/about_fashion.png' },
  { id: 5, title: 'GRID MECHANICS', category: 'Digital / Web Design', image: '/about_graphic.png' },
];

export default function VideoHoverGrid() {
  const containerRef = useRef(null);
  const cursorMediaRef = useRef(null);
  const mediaInnerRef = useRef(null);
  
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    // QuickTo for high performance cursor tracking
    const xTo = gsap.quickTo(cursorMediaRef.current, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(cursorMediaRef.current, "y", { duration: 0.4, ease: "power3" });

    const handleMouseMove = (e) => {
      // Center the media on the cursor
      xTo(e.clientX - 150); // half of width (300px)
      yTo(e.clientY - 200); // half of height (400px)
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (activeProject !== null) {
      // Scale up and fade in
      gsap.to(cursorMediaRef.current, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out'
      });
      // Slight scale effect on inner image
      gsap.fromTo(mediaInnerRef.current, 
        { scale: 1.2 }, 
        { scale: 1, duration: 0.4, ease: 'power3.out' }
      );
    } else {
      // Scale down and fade out
      gsap.to(cursorMediaRef.current, {
        scale: 0.5,
        opacity: 0,
        duration: 0.3,
        ease: 'power3.in'
      });
    }
  }, [activeProject]);

  return (
    <div ref={containerRef} className="relative w-full py-20 px-6 md:px-12 bg-tone-400">
      
      {/* List of projects */}
      <ul className="flex flex-col relative z-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <li 
            key={project.id}
            className="group relative border-b border-tone-100/10 py-10 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer transition-colors duration-300 hover:bg-tone-100/5"
            onMouseEnter={() => setActiveProject(index)}
            onMouseLeave={() => setActiveProject(null)}
          >
            <div className="flex items-center gap-8 px-4">
              <span className="font-display text-sm md:text-base font-bold text-tone-300 transition-colors group-hover:text-accent">
                0{index + 1}
              </span>
              <h2 className="font-display font-extrabold text-4xl md:text-6xl lg:text-7xl text-tone-100 uppercase tracking-tighter transition-all duration-500 group-hover:-translate-y-2">
                {project.title}
              </h2>
            </div>
            
            <div className="flex items-center gap-12 mt-4 md:mt-0 px-4">
              <span className="font-serif italic text-lg text-tone-300">
                {project.category}
              </span>
              <div className="w-12 h-12 rounded-full border border-tone-100/20 flex items-center justify-center text-tone-100 transition-transform duration-500 group-hover:rotate-45 group-hover:bg-tone-100 group-hover:text-tone-400">
                <ArrowUpRight size={24} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Cursor Follower Media */}
      <div 
        ref={cursorMediaRef}
        className="fixed top-0 left-0 w-[300px] h-[400px] pointer-events-none z-50 overflow-hidden opacity-0 scale-50"
      >
        <div 
          ref={mediaInnerRef} 
          className="w-full h-full bg-tone-200"
        >
          {activeProject !== null && (
            <img 
              src={projects[activeProject].image} 
              alt={projects[activeProject].title}
              className="w-full h-full object-cover filter grayscale contrast-125"
            />
          )}
        </div>
      </div>
    </div>
  );
}
