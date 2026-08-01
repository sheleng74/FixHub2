import ScrollReveal from './ScrollReveal';

export default function AboutUs() {
  return (
    <section id="about" className="bg-white py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-3xl bg-gradient-to-br from-blue-500/10 via-white to-blue-500/10 border border-blue-500/20 shadow-lg py-16 px-4 sm:px-8 lg:px-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-heading text-brand-dark mb-4">ABOUT US</h2>
              <div className="w-24 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
            </div>

            <div className="max-w-3xl mx-auto text-center space-y-6 text-lg text-brand-dark/80">
              <p>
                FixHub Home Labs is a specialized electronic display repair and technical solutions company based in Tlokweng, Botswana.
              </p>
              <p>
                We diagnose, repair, restore, service and maintain display technologies used in consumer, commercial and industrial environments.
              </p>
              <p>
                Our expertise covers TV panels, LED billboards, digital signage systems, video walls, Android displays, CNC controller displays and other advanced visual systems.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
