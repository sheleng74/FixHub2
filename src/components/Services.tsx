import { Monitor, Smartphone, Wrench, LayoutDashboard, Cpu } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Services() {
  const services = [
    {
      id: "01",
      icon: Monitor,
      title: "TV Panel Repair Services",
      description: "Major brands: Samsung, Hisense, Skyworth, Sinotec, JVC, LG, TCL, Lunar, Sky.",
      details: "Faults fixed: vertical/horizontal lines, half screen, white screen, no display, flickering, color distortion, ghost/double images, COF bonding faults, T-Con board failures."
    },
    {
      id: "02",
      icon: LayoutDashboard,
      title: "LED Digital Display Systems",
      description: "Outdoor billboards, indoor screens, digital signage, video walls, stadium displays, retail & event screens.",
      details: "Services: module repair, pixel fault correction, receiving/sending cards, power supplies, calibration, display refurbishment."
    },
    {
      id: "03",
      icon: Cpu,
      title: "CNC Display Repair",
      description: "Industrial display solutions.",
      details: "Controller displays, industrial operator panels, manufacturing display screens, HMI display interfaces."
    },
    {
      id: "04",
      icon: Smartphone,
      title: "Android Display Repair",
      description: "Commercial and vehicle displays.",
      details: "Commercial touchscreens, car Android displays, interactive kiosks, smart display systems."
    },
    {
      id: "05",
      icon: Wrench,
      title: "Technical Consulting",
      description: "Professional evaluations.",
      details: "Fault diagnosis, system evaluations, preventive maintenance planning, refurbishment & upgrade lifecycle assessments."
    }
  ];

  return (
    <section id="services" className="py-24 scroll-mt-20 bg-gradient-to-b from-white from-80% to-[#2B3B56]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-heading text-brand-dark mb-6 tracking-wide">HOW CAN WE HELP YOU</h2>
            <div className="w-24 h-1.5 bg-brand-primary mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            // Make the first two cards span full width on small/medium screens to create a nice masonry or grid layout.
            // Or just keep standard grid. A 5-card grid often looks good with the last two centered or spanning.
            return (
              <ScrollReveal 
                key={service.id} 
                className={index > 2 ? 'lg:col-span-1' : ''}
                delay={index * 0.1}
              >
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 hover:-translate-y-2 hover:border-brand-primary/50 transition-all duration-300 group shadow-lg h-full">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center border border-gray-200 group-hover:border-brand-primary/50 transition-colors">
                      <Icon className="w-7 h-7 text-brand-primary" />
                    </div>
                    <span className="font-heading text-4xl text-brand-primary/20 group-hover:text-brand-primary transition-colors select-none">
                      {service.id}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl text-brand-dark mb-4">{service.title}</h3>
                  <p className="text-brand-primary text-sm font-semibold mb-3">{service.description}</p>
                  <p className="text-brand-dark/70 text-sm leading-relaxed">{service.details}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
