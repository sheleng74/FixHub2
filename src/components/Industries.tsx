import { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import { Marquee } from './ui/marquee';

export default function Industries() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const handleTouch = () => setIsTouch(true);
    window.addEventListener('touchstart', handleTouch, { passive: true, once: true });
    return () => window.removeEventListener('touchstart', handleTouch);
  }, []);

  const industries = [
    "Advertising Companies", "Billboard Operators", "Retail Businesses",
    "Shopping Centres", "Educational Institutions", "Government Departments",
    "Corporate Offices", "Manufacturing Facilities", "Churches",
    "Entertainment Venues", "Event Management", "Media Companies"
  ];

  return (
    <section id="industries" className="bg-white py-24 border-y border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark mb-12">INDUSTRIES WE SERVE</h2>
        </ScrollReveal>
        
        <div className="w-full mx-auto overflow-hidden">
          <Marquee className="py-4" pauseOnHover={!isTouch} pause={activeIndex !== null} fade={true} duration={30}>
            {industries.map((industry, i) => (
              <div 
                key={i}
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                onMouseLeave={() => !isTouch && setActiveIndex(null)}
                className={`mx-2 shrink-0 bg-white border font-semibold px-6 py-3 rounded-full transition-all duration-300 cursor-default focus:outline-none touch-manipulation ${activeIndex === i ? 'bg-brand-primary text-white border-brand-primary scale-105 shadow-md' : 'border-gray-200 text-brand-dark shadow-sm md:hover:bg-brand-primary md:hover:text-white md:hover:border-brand-primary md:hover:scale-105 md:hover:shadow-md'}`}
              >
                {industry}
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
