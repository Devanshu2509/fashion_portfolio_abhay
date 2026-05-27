import Gallery from '../components/Gallery';
import Contact from '../components/Contact';


export default function Work() {
  return (
    <div className="w-full min-h-screen bg-tone-400">
      
      {/* Spacer for navbar */}
      <div className="h-20 md:h-24"></div>

      {/* Page Header (Optional, since Gallery has its own intro) */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-12">
        <h1 className="font-display font-extrabold text-6xl md:text-8xl text-tone-100 uppercase tracking-tighter mb-4">
          SELECTED <br/><span className="text-accent">ARCHIVE</span>
        </h1>
        <p className="font-serif italic text-xl text-tone-300 max-w-2xl">
          An index of structural garments, brutalist layouts, and visual systems constructed between 2022 and 2026.
        </p>
      </div>

      {/* Horizontal Scroll Gallery */}
      <Gallery />

      {/* Footer Contact */}
      <Contact />
    </div>
  );
}
