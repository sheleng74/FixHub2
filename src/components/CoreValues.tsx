import { Award, ShieldCheck, Lightbulb, Activity, Users } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function CoreValues() {
  const values = [
    {
      icon: Award,
      title: "EXCELLENCE",
      description: "We strive for the highest standards in workmanship and service delivery."
    },
    {
      icon: ShieldCheck,
      title: "INTEGRITY",
      description: "We maintain transparency, professionalism, and honesty in all engagements."
    },
    {
      icon: Lightbulb,
      title: "INNOVATION",
      description: "We continuously improve our technical capabilities to support evolving technologies."
    },
    {
      icon: Activity,
      title: "RELIABILITY",
      description: "We provide dependable solutions that minimize downtime and disruptions."
    },
    {
      icon: Users,
      title: "CUSTOMER FOCUS",
      description: "Our clients' success remains at the center of everything we do."
    }
  ];

  return (
    <section className="bg-white py-20 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark mb-4">OUR CORE VALUES</h2>
            <div className="w-24 h-1.5 bg-brand-primary mx-auto rounded-full"></div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="flex flex-col items-center text-center group">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-gray-100 group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                    <Icon className="w-10 h-10 text-brand-primary" />
                  </div>
                  <h3 className="text-lg font-heading text-brand-dark mb-3 tracking-wide">{value.title}</h3>
                  <p className="text-brand-dark/70 text-sm font-body leading-relaxed max-w-xs">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
