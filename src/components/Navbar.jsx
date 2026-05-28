import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ScrambleText from './ScrambleText';
import { useMagnetic } from '../hooks/useMagnetic';
import { ArrowUpRight, X } from 'lucide-react';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const logoRef = useMagnetic(0.5, 0.2);
  const toggleRef = useMagnetic(0.5, 0.3);

  const isActive = (path) => location.pathname === path;

  const handleNav = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center bg-transparent">
        <div
          ref={logoRef}
          onClick={() => handleNav('/')}
          className="font-display font-extrabold text-xl md:text-2xl tracking-widest cursor-pointer select-none text-tone-100 flex items-center space-x-1"
        >
          <span>ABHAY SHARMA</span>
          <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block animate-pulse"></span>
        </div>

        {/* Menu Toggle Button */}
        <div ref={toggleRef} className="z-50">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="font-display text-xs md:text-sm font-bold tracking-widest uppercase cursor-pointer hover:text-accent transition-colors duration-300 flex items-center space-x-2 border border-tone-100/10 px-4 py-2 bg-background/40 backdrop-blur-md rounded-full shadow-sm"
          >
            {isOpen ? (
              <>
                <X size={14} className="text-accent" />
                <ScrambleText text="CLOSE" hoverable={false} scrambleOnMount={true} />
              </>
            ) : (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block"></span>
                <ScrambleText text="MENU" hoverable={false} scrambleOnMount={true} />
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Fullscreen Slide-Down Menu Overlay */}
      <div
        className={`fixed inset-0 bg-tone-400 z-40 flex flex-col justify-between p-8 md:p-16 transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
          isOpen ? 'translate-y-0' : '-translate-y-full'
        } border-b border-tone-100/10`}
      >
        {/* Background Grid Pattern (Editorial Style) */}
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

        {/* Header Spacer */}
        <div className="h-16"></div>

        {/* Menu Navigation Items */}
        <div className="flex flex-col space-y-4 md:space-y-6 my-auto relative z-10">
          {[
            { label: 'HOME', path: '/' },
            { label: 'ABOUT & SKILLS', path: '/culture' },
            { label: 'SELECTED WORK', path: '/work' },
            { label: 'HIRE ME', path: '/contact' }
          ].map((item, idx) => (
            <div key={item.path} className="overflow-hidden group flex items-baseline">
              <span className={`font-display text-xs md:text-sm mr-4 font-bold ${
                isActive(item.path) ? 'text-accent' : 'text-tone-300'
              }`}>
                0{idx + 1}
              </span>
              <button
                onClick={() => handleNav(item.path)}
                className={`font-display text-3xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-left transition-colors duration-300 cursor-pointer flex items-center ${
                  isActive(item.path) ? 'text-accent' : 'text-tone-100 hover:text-accent'
                }`}
              >
                <ScrambleText text={item.label} hoverable={false} className="inline-block" />
                <ArrowUpRight className={`ml-3 transition-opacity duration-300 text-accent self-center ${
                  isActive(item.path) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`} size={32} />
              </button>
            </div>
          ))}
        </div>

        {/* Menu Footer */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-t border-tone-100/10 pt-8 relative z-10">
          <div className="mb-6 md:mb-0">
            <p className="font-display text-xs tracking-widest text-tone-300 mb-2">CONNECT WITH ME</p>
            <div className="flex space-x-6 text-sm font-bold font-display uppercase text-tone-100">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300">
                <ScrambleText text="Instagram" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300">
                <ScrambleText text="LinkedIn" />
              </a>
              <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300">
                <ScrambleText text="Behance" />
              </a>
            </div>
          </div>

          <div className="text-left md:text-right">
            <button
              onClick={() => handleNav('/contact')}
              className="font-display font-bold text-sm tracking-widest text-tone-100 hover:text-accent transition-colors duration-300 uppercase cursor-pointer"
            >
              <ScrambleText text="[ START AN EXCHANGE ]" />
            </button>
            <p className="font-display text-[10px] tracking-extrawide text-tone-300 mt-2">© 2026 ABHAY SHARMA. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </div>
    </>
  );
}
