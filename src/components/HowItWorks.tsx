import { MessageSquare, Search, Wrench, Truck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: MessageSquare,
      title: "Book",
      desc: "Send a WhatsApp message or fill out our online quote form."
    },
    {
      num: "02",
      icon: Search,
      title: "Diagnose",
      desc: "Free initial diagnosis in-shop or via our home-service option."
    },
    {
      num: "03",
      icon: Wrench,
      title: "Repair",
      desc: "Transparent quote approved, followed by component-level technical repair."
    },
    {
      num: "04",
      icon: Truck,
      title: "Deliver",
      desc: "Collect at our Tlokweng lab or enjoy fast pickup & delivery."
    }
  ];

  return (
    <section id="process" className="bg-white py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-3xl bg-gradient-to-br from-[#D81E5B]/10 via-white to-[#D81E5B]/10 border border-[#D81E5B]/20 shadow-lg py-16 px-4 sm:px-8 lg:px-16">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark mb-4">HOW IT WORKS</h2>
              <div className="w-24 h-1.5 bg-brand-primary mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {/* Connecting line for desktop */}
              <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-[#D81E5B]/20"></div>
              
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <ScrollReveal key={index} delay={index * 0.1}>
                    <div className="relative flex flex-col items-center text-center">
                      <div className="w-24 h-24 rounded-full bg-white border-4 border-[#D81E5B]/10 flex items-center justify-center mb-6 relative z-10 shadow-lg group hover:border-brand-primary transition-colors">
                        <Icon className="w-10 h-10 text-brand-dark group-hover:text-brand-primary transition-colors" />
                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand-primary text-white font-bold flex items-center justify-center text-sm">
                          {step.num}
                        </div>
                      </div>
                      <h3 className="font-heading text-xl text-brand-dark mb-3">{step.title}</h3>
                      <p className="text-brand-dark/70 text-sm max-w-xs">{step.desc}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
