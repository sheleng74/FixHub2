import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function FAQ() {
  const faqs = [
    {
      q: "How long does a typical TV panel repair take?",
      a: "Most repairs completed within 24–48 hours depending on diagnostic complexity."
    },
    {
      q: "Do you offer home service or pickup and delivery?",
      a: "Yes! We service Tlokweng, Gaborone, and surrounding areas with home pickup and onsite diagnostics."
    },
    {
      q: "Is diagnosis free?",
      a: "Initial assessment is free when you proceed with your service quote."
    },
    {
      q: "Do you repair PlayStation/Xbox controllers as well as consoles?",
      a: "Yes, we repair HDMI ports, power supply units, board faults, and controller drift."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section 
      className="py-16 scroll-mt-20"
      style={{ background: 'linear-gradient(to bottom, #ffffff, #2B3B56, #1C2541, #0B132B)' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark mb-4">FREQUENTLY ASKED QUESTIONS</h2>
            <div className="w-24 h-1.5 bg-brand-primary mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div 
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden transition-all duration-300 hover:bg-white/20"
                >
                  <button
                    className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="font-heading text-white pr-8">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-brand-primary shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40 pb-4 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-white/80">{faq.a}</p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
