import ScrollReveal from './ScrollReveal';

export default function Brands() {
  const brands = [
    "SAMSUNG", "SKYWORTH", "HISENSE", "SINOTEC", 
    "JVC", "SKY TV", "LUNAR", "LG", "TCL", "SONY"
  ];

  return (
    <section className="bg-white py-12 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
          {brands.map((brand, i) => (
            <div 
              key={i} 
              className="font-heading text-xl sm:text-2xl text-brand-dark/30 hover:text-brand-primary transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(216,30,91,0.5)] cursor-default select-none"
            >
              {brand}
            </div>
          ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
