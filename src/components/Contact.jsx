import { useState } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';
import ScrambleText from './ScrambleText';
import { ArrowUpRight } from 'lucide-react';

/**
 * Contact / Footer section inspired by negative-films layout.
 * Features a minimalist creative form, gigantic brand lettering, 
 * magnetic social links, and a magnetic submission trigger button.
 */
export default function Contact() {
  const submitBtnRef = useMagnetic(0.5, 0.25);
  const emailRef = useMagnetic(0.5, 0.3);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('PLEASE FILL ALL FIELDS.');
      return;
    }
    setStatus('EXCHANGE INITIATED.');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <footer id="contact" className="bg-tone-400 border-t border-tone-100/10 py-20 md:py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Editorial grid */}
      <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-16 lg:gap-24 relative z-10">
        
        {/* Left Side: Contact Form and Copy */}
        <div className="flex flex-col justify-between items-start">
          <div className="w-full">
            <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-6">
              [ LET'S WORK TOGETHER ]
            </span>
            
            {/* Giant Stacked Title */}
            <div className="font-display font-extrabold text-[10vw] sm:text-[7vw] lg:text-[4.5vw] xl:text-[4.8vw] leading-[0.8] tracking-tighter text-tone-100 uppercase mb-8 whitespace-nowrap">
              <h3>ABHAY</h3>
              <h3 className="text-accent">SHARMA</h3>
            </div>

            <p className="font-serif italic text-lg md:text-xl text-tone-300 max-w-md leading-relaxed mb-8">
              Available for full-time positions and freelance creative projects. Reach out to discuss how we can build something exceptional.
            </p>
          </div>

          {/* Social and Info links */}
          <div className="w-full grid grid-cols-2 gap-8 border-t border-tone-100/10 pt-8 mt-4">
            <div>
              <p className="font-display text-[9px] tracking-extrawide text-tone-300 mb-3">GET IN TOUCH</p>
              <a
                ref={emailRef}
                href="mailto:hello@abhaysharma.com"
                className="font-display font-bold text-xs sm:text-sm text-tone-100 hover:text-accent transition-colors duration-300 block uppercase"
              >
                <ScrambleText text="hello@abhaysharma.com" />
              </a>
            </div>

            <div>
              <p className="font-display text-[9px] tracking-extrawide text-tone-300 mb-3">CHANNELS</p>
              <div className="flex flex-col space-y-1 font-display font-bold text-xs uppercase text-tone-100">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300 flex items-center w-max gap-1">
                  <ScrambleText text="Instagram" /> <ArrowUpRight size={10} className="text-accent" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300 flex items-center w-max gap-1">
                  <ScrambleText text="LinkedIn" /> <ArrowUpRight size={10} className="text-accent" />
                </a>
                <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-300 flex items-center w-max gap-1">
                  <ScrambleText text="Behance" /> <ArrowUpRight size={10} className="text-accent" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Creative Contact Form */}
        <div className="flex flex-col justify-end w-full">
          <form onSubmit={handleSubmit} className="flex flex-col space-y-8 w-full">
            {/* Name Input */}
            <div className="flex flex-col border-b border-tone-100/20 pb-2 focus-within:border-accent transition-colors duration-300">
              <label htmlFor="name" className="font-display text-[9px] font-bold tracking-extrawide text-tone-300 uppercase mb-1">
                Name / Studio
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="YOUR NAME"
                className="bg-transparent border-none outline-none font-display font-bold text-sm tracking-widest text-tone-100 placeholder-tone-300/40 uppercase"
                required
              />
            </div>

            {/* Email Input */}
            <div className="flex flex-col border-b border-tone-100/20 pb-2 focus-within:border-accent transition-colors duration-300">
              <label htmlFor="email" className="font-display text-[9px] font-bold tracking-extrawide text-tone-300 uppercase mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="EMAIL@ADDRESS.COM"
                className="bg-transparent border-none outline-none font-display font-bold text-sm tracking-widest text-tone-100 placeholder-tone-300/40 uppercase"
                required
              />
            </div>

            {/* Message Input */}
            <div className="flex flex-col border-b border-tone-100/20 pb-2 focus-within:border-accent transition-colors duration-300">
              <label htmlFor="message" className="font-display text-[9px] font-bold tracking-extrawide text-tone-300 uppercase mb-1">
                Project Details / Job Description
              </label>
              <textarea
                id="message"
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                placeholder="TELL ME ABOUT YOUR OPPORTUNITY..."
                className="bg-transparent border-none outline-none font-display font-bold text-sm tracking-widest text-tone-100 placeholder-tone-300/40 uppercase resize-none h-[80px]"
                required
              ></textarea>
            </div>

            {/* Action Row */}
            <div className="flex items-center justify-between pt-4">
              <div className="h-6">
                {status && (
                  <p className="font-display font-bold text-[10px] tracking-extrawide text-accent animate-pulse">
                    {status}
                  </p>
                )}
              </div>

              {/* Submit Button (Magnetic + Scramble) */}
              <div ref={submitBtnRef}>
                <button
                  type="submit"
                  className="font-display font-bold text-xs tracking-extrawide uppercase px-8 py-4 bg-tone-100 text-tone-400 hover:bg-accent hover:text-white transition-all duration-300 cursor-pointer shadow-md rounded-none flex items-center space-x-2"
                >
                  <ScrambleText text="[ SUBMIT INQUIRY ]" hoverable={false} scrambleOnMount={true} />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Footer Bottom Row */}
      <div className="max-w-7xl mx-auto border-t border-tone-100/10 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] md:text-[10px] font-display tracking-extrawide text-tone-300">
        <div>
          <p>© 2026 ABHAY SHARMA. ALL RIGHTS RESERVED.</p>
        </div>
        <div className="flex space-x-2">
          <span>DEVELOPED BY</span>
          <a href="https://github.com/Devanshu2509" className="font-bold text-tone-100 hover:text-accent transition-colors">
            DEVANSHU SHARMA
          </a>
        </div>
      </div>
    </footer>
  );
}
