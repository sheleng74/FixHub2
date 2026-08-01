import { Tv, Gamepad2, Smartphone } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function EliteSpotlight() {
  const devices = [
    {
      title: "TV REPAIR & PANEL REPLACEMENT",
      desc: "Crystal-sharp TV restorations with industry-grade calibration.",
      icon: Tv,
      img: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "PLAYSTATION & XBOX EXPERT SERVICE",
      desc: "Controller and console repairs trusted by competitive gamers.",
      icon: Gamepad2,
      img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "IPHONE DIAGNOSTICS & REPAIRS",
      desc: "Original-spec iPhone repairs with precision and care.",
      icon: Smartphone,
      img: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="devices" className="relative py-24 overflow-hidden scroll-mt-20 bg-gradient-to-b from-[#2B3B56] from-30% to-[#1C2541] to-70%">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading text-white">
              PREMIUM <span className="text-brand-primary">·</span> FAST <span className="text-brand-primary">·</span> CERTIFIED
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {devices.map((device, index) => {
            const Icon = device.icon;
            return (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="group relative h-96 rounded-3xl overflow-hidden bg-[#0B132B] flex flex-col justify-end p-6 transition-all duration-500 hover:shadow-[0_0_30px_rgba(216,30,91,0.5)]">
                  {/* Background Image */}
                  <img 
                    src={device.img} 
                    alt={device.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-100 md:opacity-50 md:group-hover:opacity-100 transition-all duration-500 md:group-hover:scale-105"
                  />
                  {/* Overlay gradient so text is readable */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/60 to-transparent md:group-hover:via-[#0B132B]/20 transition-colors duration-500"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-12 h-12 mb-4 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-xl text-white mb-2">{device.title}</h3>
                    <p className="text-white/70 text-sm font-medium opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 md:delay-100">{device.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="mt-16 text-center">
            <a 
              href="https://wa.me/26775654988?text=Hi%20FixHub%20Home%20Labs%2C%20I%20need%20an%20elite%20repair%20quote." 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-brand-primary hover:bg-brand-primary/90 text-white px-10 py-4 rounded-full font-bold text-lg transition-transform active:scale-95 shadow-lg"
            >
              Get Your Device Fixed
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
