import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0B132B] to-[#D81E5B] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Logo & Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="https://i.imgur.com/lumM0zQ.png" alt="FixHub Home Labs" className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
              <div className="flex flex-col">
                <span className="font-heading text-2xl text-white leading-none tracking-tight">
                  FixHub
                </span>
                <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/80 mt-1">
                  Home Labs
                </span>
              </div>
            </div>
            <p className="text-white/70 text-sm max-w-sm mb-6 leading-relaxed">
              Panel Repair Centre & Digital Display Solutions. Specialist diagnostics and repair for TVs, LED billboards, CNC displays, Android panels, PlayStation & Xbox, and iPhones.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-white mb-6 tracking-wider">QUICK LINKS</h4>
            <ul className="space-y-3">
              {['Services', 'Devices', 'Industries', 'Process', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/70 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* QR Code Placeholder */}
          <div>
            <h4 className="font-heading text-white mb-6 tracking-wider">BOOK NOW</h4>
            <div className="bg-white p-4 rounded-xl inline-block relative">
               <div className="w-24 h-24 bg-gray-200 grid grid-cols-5 gap-1 p-1 rounded-lg">
                 {/* Decorative mock QR */}
                 {Array.from({length: 25}).map((_, i) => (
                   <div key={i} className={`bg-brand-dark rounded-sm ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`}></div>
                 ))}
                 <div className="absolute inset-0 m-auto w-6 h-6 bg-brand-primary rounded flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /></svg>
                 </div>
               </div>
            </div>
            <p className="text-white/60 text-xs mt-3">Scan to open WhatsApp</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white text-xs font-bold tracking-widest uppercase text-center md:text-left drop-shadow-md">
            Restoring Displays. Extending Lifespans. Powering Visual Technology.
          </p>
          <p className="text-white/60 text-xs">
            &copy; {new Date().getFullYear()} FixHub Home Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
