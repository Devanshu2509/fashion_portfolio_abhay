import { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects';
import ScrambleText from '../components/ScrambleText';
import Contact from '../components/Contact';
import { ArrowLeft, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CLIP_PATHS = [
  "polygon(0% 0%, 33.5% 0%, 33.5% 33.5%, 0% 33.5%)",
  "polygon(33% 0%, 66.5% 0%, 66.5% 33.5%, 33% 33.5%)",
  "polygon(66% 0%, 100% 0%, 100% 33.5%, 66% 33.5%)",
  "polygon(0% 33%, 33.5% 33%, 33.5% 66.5%, 0% 66.5%)",
  "polygon(33% 33%, 66.5% 33%, 66.5% 66.5%, 33% 66.5%)",
  "polygon(66% 33%, 100% 33%, 100% 66.5%, 66% 66.5%)",
  "polygon(0% 66%, 33.5% 66%, 33.5% 100%, 0% 100%)",
  "polygon(33% 66%, 66.5% 66%, 66.5% 100%, 33% 100%)",
  "polygon(66% 66%, 100% 66%, 100% 100%, 66% 100%)",
];

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const projectIndex = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS[projectIndex];

  // Auto-scroll to top when project ID changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useGSAP(() => {
    if (!project) return;

    // Parallax effect on the banner image
    gsap.fromTo(
      ".banner-parallax-img",
      { yPercent: -15 },
      {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: ".banner-trigger",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // Grid Snapshots random flicker reveal
    const rows = gsap.utils.toArray(".snap-row");
    rows.forEach((row) => {
      const activeImages = row.querySelectorAll(".snap-img-active");
      if (activeImages.length === 0) return;

      activeImages.forEach((img) => {
        const masks = img.querySelectorAll(".mask-element");

        // Set initial state: slice with clip-path, hide opacity
        masks.forEach((mask, index) => {
          gsap.set(mask, {
            clipPath: CLIP_PATHS[index],
            opacity: 0,
          });
        });

        // Shuffle for random flicker order
        const shuffledMasks = gsap.utils.shuffle([...masks]);

        gsap.to(shuffledMasks, {
          opacity: 1,
          duration: 0.05,
          ease: "power2.inOut",
          stagger: {
            amount: 0.5,
            from: "random",
            repeat: 2,
            yoyo: true,
          },
          scrollTrigger: {
            trigger: row,
            start: "top 75%",
            once: true,
          },
        });
      });
    });
  }, { dependencies: [id], scope: containerRef });

  if (!project) {
    return (
      <div className="w-full h-screen bg-tone-400 flex flex-col items-center justify-center text-tone-100">
        <h2 className="font-display font-extrabold text-3xl mb-4">PROJECT NOT FOUND</h2>
        <button
          onClick={() => navigate('/work')}
          className="font-display text-xs tracking-widest uppercase border border-tone-100/20 px-6 py-3 hover:bg-accent hover:text-white transition-all duration-300"
        >
          [ BACK TO ARCHIVE ]
        </button>
      </div>
    );
  }

  // Calculate Next Project
  const nextProjectIndex = (projectIndex + 1) % PROJECTS.length;
  const nextProject = PROJECTS[nextProjectIndex];

  return (
    <div ref={containerRef} className="w-full bg-tone-400 overflow-x-hidden text-tone-100">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[90vh] sm:min-h-screen bg-tone-400 flex flex-col justify-end pt-24 pb-16 px-6 md:px-12 border-b border-tone-100/10">
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>
        
        {/* Floating Back Button */}
        <button
          onClick={() => navigate('/work')}
          className="absolute top-28 left-6 md:left-12 flex items-center gap-2 font-display text-[10px] md:text-xs font-bold tracking-extrawide text-accent hover:text-tone-100 transition-colors duration-300 z-10 cursor-pointer"
        >
          <ArrowLeft size={12} />
          <ScrambleText text="BACK TO ARCHIVE" hoverable={false} />
        </button>

        <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center">
          {/* Large display title */}
          <div className="w-full mb-8 pt-12">
            <span className="font-display text-accent text-xs md:text-sm font-bold tracking-extrawide block mb-4">
              [ NO. {project.num} // {project.category.toUpperCase()} ]
            </span>
            <h1 className="font-display font-extrabold text-[12vw] sm:text-[10vw] md:text-[8vw] uppercase leading-none tracking-tighter text-tone-100 select-none">
              {project.title}
            </h1>
          </div>

          {/* Description Block */}
          <div className="max-w-2xl mt-4 flex flex-col items-center gap-8">
            <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-tone-300 leading-relaxed">
              {project.description}
            </p>
            <div className="animate-bounce mt-4 text-accent">
              <span className="font-display text-[10px] tracking-extrawide block">
                [ SCROLL INSIDE ]
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARALLAX BANNER SECTION */}
      <section className="banner-trigger relative w-full h-[55vh] md:h-[70vh] bg-tone-400 overflow-hidden flex items-end">
        {/* Parallax Image container */}
        <div className="absolute inset-0 w-full h-[120%] -top-[10%]">
          <img
            src={project.bannerImg}
            alt={project.title}
            className="banner-parallax-img w-full h-full object-cover opacity-40 select-none"
          />
        </div>

        {/* Banner Details Overlay */}
        <div className="relative z-10 w-full bg-gradient-to-t from-tone-400 via-tone-400/55 to-transparent py-12 px-6 md:px-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
            
            {/* Header info & tags */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col">
                <span className="font-display text-[9px] tracking-widest text-accent uppercase block mb-1">CREATIVE DIRECTION BY</span>
                <h2 className="font-display font-extrabold text-2xl md:text-3xl text-tone-100 uppercase leading-none">
                  {project.visionBy}
                </h2>
              </div>

              {/* Keyword Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-display text-[9px] font-bold tracking-wider text-tone-100 border border-tone-100/20 px-3 py-1 bg-tone-100/5 backdrop-blur-sm"
                  >
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>

            {/* Banner Copy Paragraph */}
            <div className="max-w-md">
              <p className="font-sans text-xs md:text-sm text-tone-300 leading-relaxed">
                {project.bannerCopy}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FLICKERING SNAPSHOTS GRID SECTION */}
      <section className="w-full bg-tone-400 py-24 md:py-36 px-6 md:px-12 border-t border-tone-100/10">
        <div className="max-w-6xl mx-auto flex flex-col gap-8 md:gap-12">
          
          {/* Row 1: [empty, empty, img-1] */}
          <div className="snap-row w-full flex flex-col md:flex-row gap-8 md:gap-12">
            <div className="hidden md:block flex-1"></div>
            <div className="hidden md:block flex-1"></div>
            <div className="snap-img-active relative flex-1 w-full aspect-[4/5] bg-tone-100 overflow-hidden border border-tone-100/10 shadow-lg">
              {CLIP_PATHS.map((_, i) => (
                <div
                  key={i}
                  className="mask-element absolute inset-0 opacity-0"
                  style={{
                    backgroundImage: `url(${project.snapshots[0]})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '50% 50%',
                    backgroundSize: 'cover',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Row 2: [img-2, empty, empty] */}
          <div className="snap-row w-full flex flex-col md:flex-row gap-8 md:gap-12">
            <div className="snap-img-active relative flex-1 w-full aspect-[4/5] bg-tone-100 overflow-hidden border border-tone-100/10 shadow-lg">
              {CLIP_PATHS.map((_, i) => (
                <div
                  key={i}
                  className="mask-element absolute inset-0 opacity-0"
                  style={{
                    backgroundImage: `url(${project.snapshots[1]})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '50% 50%',
                    backgroundSize: 'cover',
                  }}
                />
              ))}
            </div>
            <div className="hidden md:block flex-1"></div>
            <div className="hidden md:block flex-1"></div>
          </div>

          {/* Row 3: [empty, img-3, img-4] */}
          <div className="snap-row w-full flex flex-col md:flex-row gap-8 md:gap-12">
            <div className="hidden md:block flex-1"></div>
            <div className="snap-img-active relative flex-1 w-full aspect-[4/5] bg-tone-100 overflow-hidden border border-tone-100/10 shadow-lg">
              {CLIP_PATHS.map((_, i) => (
                <div
                  key={i}
                  className="mask-element absolute inset-0 opacity-0"
                  style={{
                    backgroundImage: `url(${project.snapshots[2]})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '50% 50%',
                    backgroundSize: 'cover',
                  }}
                />
              ))}
            </div>
            <div className="snap-img-active relative flex-1 w-full aspect-[4/5] bg-tone-100 overflow-hidden border border-tone-100/10 shadow-lg">
              {CLIP_PATHS.map((_, i) => (
                <div
                  key={i}
                  className="mask-element absolute inset-0 opacity-0"
                  style={{
                    backgroundImage: `url(${project.snapshots[3]})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '50% 50%',
                    backgroundSize: 'cover',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Row 4: [img-5, empty, empty] */}
          <div className="snap-row w-full flex flex-col md:flex-row gap-8 md:gap-12">
            <div className="snap-img-active relative flex-1 w-full aspect-[4/5] bg-tone-100 overflow-hidden border border-tone-100/10 shadow-lg">
              {CLIP_PATHS.map((_, i) => (
                <div
                  key={i}
                  className="mask-element absolute inset-0 opacity-0"
                  style={{
                    backgroundImage: `url(${project.snapshots[4]})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '50% 50%',
                    backgroundSize: 'cover',
                  }}
                />
              ))}
            </div>
            <div className="hidden md:block flex-1"></div>
            <div className="hidden md:block flex-1"></div>
          </div>

          {/* Row 5: [empty, empty, img-6] */}
          <div className="snap-row w-full flex flex-col md:flex-row gap-8 md:gap-12">
            <div className="hidden md:block flex-1"></div>
            <div className="hidden md:block flex-1"></div>
            <div className="snap-img-active relative flex-1 w-full aspect-[4/5] bg-tone-100 overflow-hidden border border-tone-100/10 shadow-lg">
              {CLIP_PATHS.map((_, i) => (
                <div
                  key={i}
                  className="mask-element absolute inset-0 opacity-0"
                  style={{
                    backgroundImage: `url(${project.snapshots[5]})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '50% 50%',
                    backgroundSize: 'cover',
                  }}
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. NEXT PROJECT TRIGGER NAVIGATION */}
      <section className="w-full bg-tone-400 border-t border-tone-100/10 py-24 md:py-32 px-6 md:px-12 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>
        <div className="text-center relative z-10 flex flex-col items-center max-w-4xl">
          <span className="font-display text-[10px] md:text-xs font-bold tracking-extrawide text-accent block mb-6 uppercase">
            [ UP NEXT ]
          </span>
          <button
            onClick={() => navigate(`/project/${nextProject.id}`)}
            className="group cursor-pointer flex flex-col items-center gap-4"
          >
            <h2 className="font-display font-extrabold text-[8vw] md:text-[6vw] uppercase leading-none tracking-tighter text-tone-100 group-hover:text-accent transition-colors duration-500">
              {nextProject.title}
            </h2>
            <div className="flex items-center gap-2 mt-4 font-display text-xs tracking-extrawide text-tone-300 group-hover:text-tone-100 transition-colors duration-300">
              <ScrambleText text="EXPLORE NEXT WORK" hoverable={false} />
              <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </button>
        </div>
      </section>

      {/* 5. FOOTER */}
      <Contact />
    </div>
  );
}
