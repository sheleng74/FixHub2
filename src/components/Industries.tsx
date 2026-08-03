import ScrollReveal from './ScrollReveal';
import { Marquee } from './ui/marquee';

export default function Industries() {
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
          <Marquee className="py-4" pauseOnHover={true} fade={true} duration={30}>
            {industries.map((industry, i) => (
              <div 
                key={i}
                tabIndex={0}
                onClick={(e) => e.currentTarget.focus()}
                className="mx-2 shrink-0 bg-white border border-gray-200 text-brand-dark font-semibold px-6 py-3 rounded-full shadow-sm hover:bg-brand-primary hover:text-white hover:border-brand-primary hover:scale-105 hover:shadow-md focus:bg-brand-primary focus:text-white focus:border-brand-primary focus:scale-105 focus:shadow-md transition-all duration-300 cursor-default focus:outline-none touch-manipulation"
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
