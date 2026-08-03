import { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import { Marquee } from './ui/marquee';

export default function DiagnosticGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const handleTouch = () => setIsTouch(true);
    window.addEventListener('touchstart', handleTouch, { passive: true, once: true });
    return () => window.removeEventListener('touchstart', handleTouch);
  }, []);

  const faults = [
    {
      name: "LINES",
      description: "Cause: COF bonding failure or TAB fault — Repaired with precision bonding.",
      visualClass: "bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,#1C2541_2px,#1C2541_4px)]"
    },
    {
      name: "WHITE SCREEN",
      description: "Cause: T-Con logic board or fuse breakdown — Board-level repair performed.",
      visualClass: "bg-white"
    },
    {
      name: "NO DATA",
      description: "Cause: Main board or video signal IC fault.",
      visualClass: "bg-black flex items-center justify-center",
      innerContent: <div className="border border-white/20 text-white/50 px-4 py-2 text-xs">No Data</div>
    },
    {
      name: "GHOST PICTURE",
      description: "Cause: Panel voltage imbalance or gate driver circuit error.",
      visualClass: "bg-gradient-to-r from-blue-900 to-indigo-900 filter blur-[2px]"
    },
    {
      name: "HALF SCREEN",
      description: "Cause: Driver IC cut-off or side COF failure.",
      visualClass: "bg-gradient-to-r from-black from-50% to-blue-500 to-50%"
    },
    {
      name: "DISCOLORATION",
      description: "Cause: Backlight degradation or RGB panel shift.",
      visualClass: "bg-[#7A1CAC] mix-blend-multiply" // purple tint
    },
    {
      name: "CRACKED",
      description: "Full panel assembly replacement required.",
      visualClass: "bg-blue-900",
      innerContent: (
        <svg className="w-full h-full absolute inset-0 opacity-50 text-white" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M40 0 L50 30 L45 50 L60 70 L55 100 M50 30 L70 20 M45 50 L20 40 M60 70 L80 80" stroke="currentColor" strokeWidth="1" fill="none" />
        </svg>
      )
    }
  ];

  return (
    <section className="bg-white py-24 border-y border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark max-w-2xl mx-auto uppercase">
              WE SPECIALIZE IN DIAGNOSTIC REPAIR
            </h2>
          </div>
        </ScrollReveal>
      </div>

      {/* Horizontal Scroll Area */}
      <ScrollReveal delay={0.2}>
        <Marquee className="pb-8 pt-4" pauseOnHover={!isTouch} pause={activeIndex !== null} fade={true} duration={40}>
          {faults.map((fault, index) => (
            <div 
              key={index} 
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              onMouseLeave={() => !isTouch && setActiveIndex(null)}
              className="w-64 mx-3 shrink-0 group relative cursor-crosshair focus:outline-none touch-manipulation"
            >
              {/* Badge */}
              <div className="bg-white text-brand-dark text-xs font-bold uppercase tracking-wider py-2 px-4 text-center border-b-2 border-brand-primary">
                {fault.name}
              </div>
              
              {/* Screen Mockup */}
              <div className="h-40 border-8 border-gray-800 rounded-b-lg relative overflow-hidden bg-blue-950">
                <div className={`absolute inset-0 ${fault.visualClass}`}>
                  {fault.innerContent}
                </div>
                
                {/* Stand */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-2 bg-gray-700 rounded-t"></div>

                {/* Hover Reveal Overlay */}
                <div className={`absolute inset-0 bg-brand-primary/95 text-white p-4 flex flex-col justify-center transition-opacity duration-300 ${activeIndex === index ? 'opacity-100' : 'opacity-0 md:group-hover:opacity-100'}`}>
                  <p className="text-sm font-semibold leading-snug">{fault.description}</p>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </ScrollReveal>
    </section>
  );
}
