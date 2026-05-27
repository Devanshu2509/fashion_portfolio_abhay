import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <div className="w-full min-h-screen bg-tone-400">
      <div className="h-20"></div>

      <section className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-30 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 border-b border-tone-100/10 pb-16">
          
          <div className="md:col-span-7">
            <span className="font-display text-xs md:text-sm font-bold text-accent tracking-extrawide block mb-6">
              [ HIRE ME / INQUIRIES ]
            </span>
            <h1 className="font-display font-extrabold text-[12vw] md:text-[8vw] lg:text-[5vw] xl:text-[4.5vw] leading-[0.85] tracking-tighter text-tone-100 uppercase break-words">
              LET'S WORK <br/>
              TOGETHER
            </h1>
          </div>
          
          {/* 3. CHANGED: Assigned 5 columns to the right-side content */}
          <div className="md:col-span-5 flex flex-col justify-end text-left space-y-6">
            <p className="font-serif italic text-lg md:text-xl text-tone-300 leading-relaxed">
              Actively seeking full-time opportunities and available for select freelance collaborations in Fashion and Graphic Design.
            </p>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 pt-4 text-xs font-display tracking-widest text-tone-300 uppercase">
              <div>
                <p className="font-bold text-tone-100 mb-2">OFFICE / IN-PERSON</p>
                <p>Okhla Industrial Area</p>
                <p>New Delhi, India</p>
                <p className="mt-2 text-accent">BY APPOINTMENT ONLY</p>
              </div>

              <div>
                <p className="font-bold text-tone-100 mb-2">ZONE / HOURS</p>
                <p>IST (UTC +5:30)</p>
                <p>MON - FRI: 10:00 - 18:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
}