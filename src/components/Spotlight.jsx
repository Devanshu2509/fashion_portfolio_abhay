import { useState } from 'react';
import ScrambleText from './ScrambleText';

// Spotlight Accordion Images
const SPOTLIGHT_ITEMS = [
  { id: 1, title: "COUTURE SILHOUETTE STUDY", img: "/hero_fashion_model.png" },
  { id: 2, title: "MODULAR SWISS SYSTEM", img: "/about_graphic.png" },
  { id: 3, title: "DRAPING & TEXTURE TEST", img: "/about_fashion.png" },
  { id: 4, title: "TYPOGRAPHIC PAGE DESIGN", img: "/project_two.png" },
  { id: 5, title: "ATELIER BRUTALIST JACKET", img: "/project_one.png" }
];


export default function Spotlight() {
  const [hoveredSpotlight, setHoveredSpotlight] = useState(0);

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 border-t border-tone-100/10 bg-tone-400 relative">
      <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center mb-16 relative z-10">
        <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-2">
          [ INTERACTIVE ARCHIVE ]
        </span>
        <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-tone-100 uppercase mb-4">
          SPOTLIGHT FRAMES
        </h2>
        <p className="font-sans text-xs md:text-sm text-tone-300 max-w-md leading-relaxed">
          Hover over frames to expand details and inspect textures, form and typographic grid intersections.
        </p>
      </div>

      {/* Accordion Container (Desktop and Tablet Layout) */}
      <div className="hidden sm:flex justify-center items-center h-[450px] max-w-5xl mx-auto overflow-hidden relative z-10 bg-transparent gap-2 px-4">
        {SPOTLIGHT_ITEMS.map((item, index) => {
          const isExpanded = hoveredSpotlight === index;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredSpotlight(index)}
              className="relative h-full overflow-hidden border border-tone-100/10 bg-tone-200 cursor-pointer shadow-md transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{
                width: isExpanded ? '380px' : '90px'
              }}
            >
              {/* Vignette Overlay */}
              <div className={`absolute inset-0 bg-tone-100/70 z-10 pointer-events-none transition-opacity duration-700 ${isExpanded ? 'opacity-30' : 'opacity-85'}`}></div>

              {/* Spotlight Image */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000"
                style={{
                  transform: isExpanded ? 'scale(1.03)' : 'scale(1.15)'
                }}
              />

              {/* Vertical Text indicator when collapsed */}
              <div
                className={`absolute inset-y-0 left-0 w-[90px] flex items-center justify-center z-20 pointer-events-none transition-opacity duration-300 ${isExpanded ? 'opacity-0' : 'opacity-100'}`}
              >
                <p className="font-display font-bold text-xs tracking-extrawide text-white uppercase whitespace-nowrap -rotate-90 select-none">
                  FRAME. 0{item.id}
                </p>
              </div>

              {/* Horizontal details when expanded */}
              <div
                className={`absolute inset-x-0 bottom-0 p-6 z-20 flex flex-col justify-end text-left bg-gradient-to-t from-tone-100/90 to-transparent transition-opacity duration-500 delay-200 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}
              >
                <span className="font-display text-[9px] font-bold text-accent tracking-widest uppercase block mb-1">
                  FRAME 0{item.id} // RAW STILL
                </span>
                <h4 className="font-display font-extrabold text-lg text-white uppercase">
                  <ScrambleText text={item.title} hoverable={false} scrambleOnMount={isExpanded} />
                </h4>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Accordion Layout */}
      <div className="flex sm:hidden flex-col gap-4 relative z-10 w-full">
        {SPOTLIGHT_ITEMS.map((item, index) => {
          const isExpanded = hoveredSpotlight === index;
          return (
            <div
              key={item.id}
              onClick={() => setHoveredSpotlight(index)}
              className="relative w-full overflow-hidden border border-tone-100/10 bg-tone-200 transition-all duration-500 ease-out"
              style={{
                height: isExpanded ? '280px' : '65px'
              }}
            >
              {/* Vignette */}
              <div className={`absolute inset-0 bg-tone-100/70 z-10 pointer-events-none transition-opacity duration-500 ${isExpanded ? 'opacity-40' : 'opacity-85'}`}></div>
              
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Details header (always visible) */}
              <div className="absolute inset-0 flex items-center justify-between px-6 z-20 pointer-events-none">
                <p className="font-display font-bold text-xs tracking-widest text-white uppercase">
                  NO. 0{item.id} {isExpanded ? '' : `// ${item.title.substring(0, 15)}...`}
                </p>
                <p className="font-display text-[10px] text-accent font-bold">
                  {isExpanded ? '[ OPEN ]' : '[ TAP ]'}
                </p>
              </div>

              {/* Additional details (expanded only) */}
              <div className={`absolute bottom-4 left-6 z-20 pointer-events-none transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
                <h4 className="font-display font-extrabold text-md text-white uppercase">
                  {item.title}
                </h4>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
