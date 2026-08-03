import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Devices', href: '#devices' },
    { name: 'Industries', href: '#industries' },
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/50 backdrop-blur-md border-b border-gray-200/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <a href="#" className="flex items-center gap-3 hover:opacity-90 transition-opacity outline-none rounded-lg p-1 -ml-1">
            <img src="https://i.imgur.com/huSKO9T.png" alt="FixHub Home Labs" className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl text-brand-dark leading-none tracking-tight">
                FixHub
              </span>
              <span className="font-body text-[0.6rem] sm:text-xs font-medium uppercase tracking-[0.2em] text-brand-dark mt-1">
                Home Labs
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-brand-dark/80 hover:text-brand-primary transition-colors text-sm font-semibold tracking-wide"
              >
                {link.name}
              </a>
            ))}
            
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              <a
                href="#contact"
                className="bg-brand-primary hover:bg-brand-primary/90 text-white px-6 py-2.5 rounded font-bold text-sm transition-transform active:scale-95"
              >
                Book a Repair
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-dark hover:text-brand-primary focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-20 bg-white z-40 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-start pt-12 space-y-8 px-6 h-full border-t border-gray-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-heading text-brand-dark hover:text-brand-primary transition-colors w-full text-center pb-4 border-b border-gray-200/30"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full bg-brand-primary text-center text-white py-4 rounded font-bold text-lg mt-8"
          >
            Book a Repair
          </a>
        </div>
      </div>
    </nav>
  );
}
