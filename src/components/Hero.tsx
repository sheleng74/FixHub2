import ScrollReveal from './ScrollReveal';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-24 pb-12 overflow-hidden bg-white">
      {/* Background image with pink to white gradient fade */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=2000&q=80" 
          alt="Electronics repair" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#D81E5B]/80 via-white/60 to-white"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-grow flex flex-col justify-center items-start text-left">
        {/* Text Content */}
        <div className="max-w-3xl mt-12 lg:mt-0">
          <ScrollReveal>
            <div className="text-brand-dark font-bold uppercase tracking-wider text-sm mb-4">
              Feel the clarity with
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading text-brand-dark leading-[1.05] mb-6">
              Elite Panel <br />
              Repair
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="text-lg sm:text-xl text-brand-dark/90 font-body mb-8 max-w-2xl leading-relaxed">
              Welcome to the world of high-precision repairs where expert diagnostics meets crystal clarity.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex justify-start mb-12">
              <a 
                href="https://wa.me/26775654988?text=Hi%20FixHub%20Home%20Labs%2C%20I%20would%20like%20to%20book%20a%20repair%20quote." 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-brand-dark hover:bg-brand-secondary text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-transform active:scale-95 shadow-lg"
              >
                BOOK NOW
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
      
      {/* The large banner text at the bottom */}
      <div className="w-full relative z-10 mt-16 pt-12 pb-4 border-t border-gray-100 bg-white/50 backdrop-blur-sm">
         <ScrollReveal delay={0.4}>
           <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-center text-brand-dark max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             The Right Fix Changes Everything
           </h2>
         </ScrollReveal>
      </div>
    </section>
  );
}
