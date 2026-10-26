import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { BRAND, getWhatsAppLink } from '../data/brand';

interface NavbarProps {
  onOpenQuote: (destination?: string) => void;
}

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Itinerary', href: '#itinerary' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Tour Packages', href: '#packages' },
    { name: 'About Us', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E5E7EB] py-2.5'
          : 'bg-white border-b border-[#E5E7EB] py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Exact Circular Logo + Brand Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-3 group whitespace-nowrap shrink-0"
            aria-label="North Gear by Leyaqat Bhat"
          >
            {/* The Authentic Circular North Gear Logo */}
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden bg-white shadow-sm border border-[#E5E7EB] shrink-0 p-0.5">
              <img
                src={BRAND.logoUrl}
                alt="North Gear Logo by Leyaqat Bhat"
                className="w-full h-full object-contain rounded-full transform group-hover:scale-105 transition-transform duration-300"
                loading="eager"
              />
            </div>

            {/* Brand Typography */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-lg sm:text-xl text-[#173D35] tracking-tight leading-none">
                  North Gear
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#A85D32] tracking-wider uppercase leading-tight mt-0.5">
                by Leyaqat Bhat
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-[#202A2D]"
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#A85D32] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#A85D32] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Zone 3: CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenQuote()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm whitespace-nowrap shrink-0 bg-[#A85D32] hover:bg-[#8C4922] text-white hover:shadow-md cursor-pointer"
            >
              <span>Plan Your Trip</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Mobile hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#202A2D] hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A85D32]"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E7EB] shadow-xl px-5 py-6 animate-fadeIn">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#202A2D] hover:text-[#A85D32] font-medium py-2.5 text-base border-b border-gray-100"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#A85D32] hover:bg-[#8C4922] text-white py-3 rounded-xl font-semibold text-sm transition-colors shadow-sm"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`tel:${BRAND.contacts.phones[0].raw}`}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-[#E5E7EB] text-xs font-semibold text-[#202A2D] bg-[#F8F7F3]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#173D35]" />
                  <span>Call Us</span>
                </a>
                <a
                  href={getWhatsAppLink(
                    BRAND.contacts.phones[0].cleanDigits,
                    'Hello North Gear, I would like to plan my trip to Kashmir.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
