import ScrambleText from './ScrambleText';

const COLLABORATORS = [
  "BLACKLINE COUTURE", "VANTA AGENCY", "OBLIQUE PRESS", 
  "FERROTYPE STUDIOS", "GLASSHAUS CO.", "AXIS TYPE FOUNDRY",
  "HOLLOW SYNDICATE", "NORTH MOTION", "ORBIT EDITORIAL"
];


export default function Collaborators() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-tone-400 border-t border-tone-100/10 relative">
      <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col mb-12 md:mb-16">
          <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-2">
            [ ALLIES IN CREATION ]
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-tone-100 uppercase">
            SELECTED COLLABORATORS
          </h2>
        </div>

        {/* Brutalist Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-tone-100/10">
          {COLLABORATORS.map((name, index) => (
            <div 
              key={index}
              className="border-b border-r border-tone-100/10 p-8 flex items-center justify-between group hover:bg-tone-100/5 transition-colors duration-300"
            >
              <div className="flex items-center space-x-4">
                <span className="font-display text-[10px] text-accent font-bold">
                  0{index + 1}
                </span>
                <span className="font-display font-bold text-sm tracking-widest text-tone-100 uppercase">
                  <ScrambleText text={name} hoverable={true} />
                </span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-tone-300 group-hover:bg-accent transition-colors duration-300"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
