import About from '../components/About';
import ScrambleText from '../components/ScrambleText';

const SKILLS = [
  { id: 1, name: "CLO 3D", category: "Fashion Construction / Pattern Draping", level: "98%" },
  { id: 2, name: "ADOBE ILLUSTRATOR", category: "Vector Mechanics & Layout Customization", level: "96%" },
  { id: 3, name: "BLENDER 3D", category: "Fabric Physics & Render Simulations", level: "90%" },
  { id: 4, name: "ADOBE INDESIGN", category: "Editorial Grid Systems & Print Layouts", level: "92%" },
  { id: 5, name: "AFTER EFFECTS", category: "Motion Graphics & Kinetic Typography", level: "90%" },
  { id: 6, name: "MARVELOUS DESIGNER", category: "Physical Draping & Wind Dynamics", level: "88%" },
  { id: 7, name: "ADOBE PHOTOSHOP", category: "Texture Masking & Image Manipulation", level: "95%" }
];

const MANIFESTO = [
  {
    num: "01",
    title: "STRUCTURE OVER ORNAMENT",
    desc: "A design should hold its own weight. We strip away decorative elements, surface finishes, and temporary trends. What remains must be structurally sound and pure."
  },
  {
    num: "02",
    title: "DUALITY OF THE GRID",
    desc: "Garments are three-dimensional architectures folded around the body. Layouts are two-dimensional spatial systems projected on a plane. The mathematical laws of coordinate grids govern both."
  },
  {
    num: "03",
    title: "MATERIAL INTEGRITY",
    desc: "Whether cotton canvas or digital pixels, every medium has raw physics. We respect the weight of paper, the fold of fabric, and the latency of WebGL. Subtraction is our primary tool."
  }
];


export default function Culture() {
  return (
    <div className="w-full min-h-screen bg-tone-400">
      {/* Spacer to push below Navbar */}
      <div className="h-20"></div>

      {/* 1. Main Ethos/Manifesto Hero Header */}
      <section className="py-20 md:py-32 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-6">
            [ STUDIO MANIFESTO ]
          </span>
          <h1 className="font-display font-extrabold text-[8vw] lg:text-[6vw] leading-[0.8] tracking-tighter text-tone-100 uppercase mb-8">
            COLD FORM <br />
            <span className="text-accent">& PRECISION.</span>
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-tone-300 max-w-2xl leading-relaxed">
            "We do not chase beauty. We build function. Fabric and grids are the construction materials of the creative mind."
          </p>
        </div>
      </section>

      {/* 2. Dual Identity Split Panels (from About component) */}
      <About />

      {/* 3. Software Proficiency / Technical Stack */}
      <section className="py-20 md:py-32 px-6 md:px-12 border-t border-tone-100/10 relative overflow-hidden bg-tone-400">
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col mb-16">
            <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-2">
              [ TECHNICAL ARCHITECTURE ]
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-tone-100 uppercase">
              SOFTWARE PROFICIENCY
            </h2>
            <p className="font-sans text-xs md:text-sm text-tone-300 mt-2 max-w-sm">
              Tools used to translate sketches and concepts into physical and digital forms.
            </p>
          </div>

          {/* Brutalist Proficiency List */}
          <div className="flex flex-col border-t border-tone-100/10">
            {SKILLS.map((skill) => (
              <div 
                key={skill.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 md:py-8 border-b border-tone-100/10 items-center hover:bg-tone-100/5 px-2 transition-colors duration-300 group"
              >
                {/* Index & Name */}
                <div className="md:col-span-4 flex items-center space-x-4">
                  <span className="font-display text-xs text-accent font-bold">0{skill.id}</span>
                  <span className="font-display font-bold text-base tracking-widest text-tone-100 uppercase">
                    <ScrambleText text={skill.name} hoverable={true} />
                  </span>
                </div>

                {/* Category */}
                <div className="md:col-span-5 text-left">
                  <span className="font-sans text-xs md:text-sm text-tone-300 font-medium">
                    {skill.category}
                  </span>
                </div>

                {/* Level / Bar */}
                <div className="md:col-span-3 flex items-center justify-between space-x-4">
                  <div className="h-1 bg-tone-100/10 w-full relative overflow-hidden">
                    <div 
                      className="absolute inset-y-0 left-0 bg-accent transition-transform duration-1000 origin-left scale-x-0 group-hover:scale-x-100"
                      style={{ 
                        width: skill.level,
                        transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.5, 1)' 
                      }}
                    />
                  </div>
                  <span className="font-display text-xs md:text-sm text-tone-100 font-extrabold tracking-widest">
                    {skill.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brutalist Design Manifesto Cards */}
      <section className="py-20 md:py-32 px-6 md:px-12 border-t border-tone-100/10 bg-tone-400 relative overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col mb-16">
            <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-2">
              [ ETHICAL MANIFESTO ]
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-tone-100 uppercase">
              STUDIO PRINCIPLES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {MANIFESTO.map((principle) => (
              <div 
                key={principle.num} 
                className="border border-tone-100/10 p-8 flex flex-col justify-between aspect-square bg-tone-400/50 hover:border-accent transition-colors duration-500"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="font-display text-sm text-accent font-bold">
                    // {principle.num}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-xl tracking-tight text-tone-100 uppercase mb-4">
                    <ScrambleText text={principle.title} hoverable={true} />
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-tone-300 leading-relaxed">
                    {principle.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
