import { Phone, Mail, Instagram, MessageCircle, ArrowUp, Compass, MapPin, Sparkles, ShieldCheck, ChevronRight, Map } from 'lucide-react';
import { BRAND, getWhatsAppLink } from '../data/brand';

interface FooterProps {
  onOpenQuote: (destination?: string) => void;
  onSelectDestinationGuide?: (destinationName: string) => void;
  onSelectExperienceCategory?: (categoryTitle: string) => void;
  onNavigateRentals?: () => void;
}

export default function Footer({
  onOpenQuote,
  onSelectDestinationGuide,
  onSelectExperienceCategory,
  onNavigateRentals
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const destinationGuides = [
    { name: 'Srinagar & Dal Lake', query: 'Srinagar', tag: 'Houseboats & Shikaras', href: '#destinations' },
    { name: 'Gulmarg Meadows & Gondola', query: 'Gulmarg', tag: 'Apharwat Alpine Snow', href: '#destinations' },
    { name: 'Pahalgam & Betaab Valley', query: 'Pahalgam', tag: 'Lidder Pine Forests', href: '#destinations' },
    { name: 'Sonamarg & Thajiwas Glacier', query: 'Sonamarg', tag: 'Golden Glacier Valley', href: '#destinations' },
    { name: 'Doodhpathri Valley of Milk', query: 'Doodhpathri', tag: 'Pristine Green Pastures', href: '#destinations' },
    { name: 'Yusmarg Meadow & Pine Trails', query: 'Yusmarg', tag: 'Quiet Forest Treks', href: '#destinations' },
    { name: 'Gurez Valley Frontier', query: 'Gurez', tag: 'Habba Khatoon Peak', href: '#destinations' },
    { name: 'Mughal Heritage Gardens', query: 'Mughal Gardens', tag: 'Nishat & Shalimar', href: '#destinations' },
    { name: 'Aharbal Waterfall & Gorge', query: 'Aharbal Waterfall', tag: 'Niagara of Kashmir', href: '#destinations' },
    { name: 'Kupwara & Lolab Valley', query: 'Kupwara', tag: 'Fruit Orchards & Springs', href: '#destinations' },
    { name: 'Doodh Ganga Alpine Stream', query: 'Doodh Ganga', tag: 'Crystal Rapids', href: '#destinations' }
  ];

  const experienceCategories = [
    {
      name: 'Mountain Adventures & High Passes',
      query: 'Mountain Adventures',
      description: 'Guided alpine treks, Great Lakes passes, and high-altitude trails.',
      href: '#experiences'
    },
    {
      name: 'Lakeside Shikara & Houseboat Stays',
      query: 'Lakeside Shikara Experiences',
      description: 'Carved cedar houseboats, floating vegetable markets, and sunset oars.',
      href: '#experiences'
    },
    {
      name: 'Scenic Pine Meadows & Stream Picnics',
      query: 'Scenic Meadows',
      description: 'Lush pastures of Doodhpathri, Yusmarg, and Baisaran Valley.',
      href: '#experiences'
    },
    {
      name: 'Winter Snow & Apharwat Gondola',
      query: 'Snow Experiences',
      description: 'Powder snow skiing, sledging, and Phase 2 Apharwat cable car rides.',
      href: '#experiences'
    },
    {
      name: 'Cultural Heritage & Authentic Wazwan',
      query: 'Cultural Experiences',
      description: 'Pashmina loom visits, old Srinagar heritage walks, and multi-course Wazwan.',
      href: '#experiences'
    },
    {
      name: 'Family Holidays & Group Circuits',
      query: 'Family Holidays',
      description: 'Relaxed travel pacing, safe meadow walks, and comfortable private transport.',
      href: '#experiences'
    }
  ];

  const curatedCircuits = [
    { name: '5-Day Classic Kashmir Circuit', days: '5 Days', href: '#itinerary' },
    { name: 'Delux Kashmir 4N/5D Tour', days: '5 Days', href: '#packages' },
    { name: 'Premium Alpine 5N/6D Journey', days: '6 Days', href: '#packages' },
    { name: 'Family Meadow & Valley Retreat', days: '5 Days', href: '#packages' },
    { name: 'Romantic Honeymoon Paradise', days: '6 Days', href: '#packages' }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Trip Timeline', href: '#itinerary' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Tour Packages', href: '#packages' },
    { name: 'Car Rentals (23 Fleet Vehicles)', href: '#rentals', isRentals: true },
    { name: 'About North Gear', href: '#about' },
    { name: 'Traveler Reviews', href: '#reviews' },
    { name: 'Plan Your Trip', href: '#plan-trip' }
  ];


  return (
    <footer className="bg-[#173D35] text-white pt-16 sm:pt-20 pb-32 md:pb-16 border-t border-emerald-950/40 relative w-full max-w-full box-border">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 box-border">
        {/* Brand Bar / Top Statement */}
        <div className="pb-10 sm:pb-12 border-b border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            {/* Authentic Circular North Gear Logo */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-white shadow-md border-2 border-[#C8A96B] shrink-0 p-0.5">
              <img
                src={BRAND.logoUrl}
                alt="North Gear by Leyaqat Bhat Logo"
                className="w-full h-full object-contain rounded-full"
                loading="lazy"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
                <span className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                  North Gear
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-[#C8A96B] uppercase tracking-wider">
                  by Leyaqat Bhat
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[#C8A96B] font-medium tracking-wide mt-0.5 break-words">
                {BRAND.legacyTagline} · {BRAND.tagline}
              </p>
            </div>
          </div>


          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.contacts.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-[#A85D32] text-white text-xs font-semibold transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
              <span>{BRAND.contacts.instagram.handle}</span>
            </a>
            <a
              href={getWhatsAppLink(
                BRAND.contacts.phones[0].cleanDigits,
                'Hello North Gear, I would like to plan a trip to Kashmir.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold transition-colors shadow-sm"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white text-xs font-semibold transition-colors cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Get Custom Quote</span>
            </button>
          </div>
        </div>

        {/* Detailed Site Navigation Grid for SEO & Discoverability */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-8 lg:gap-8 py-14 border-b border-white/10">
          {/* Brand Bio & Values (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A96B] flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#C8A96B]" />
              <span>Local Mountain Heritage</span>
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {BRAND.description}
            </p>
            <div className="pt-2 space-y-2.5 text-xs text-white/70">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C8A96B] shrink-0 mt-0.5" />
                <span>Verified Local Mountain Lodges & Dedicated Private Chauffeur Fleet</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C8A96B] shrink-0 mt-0.5" />
                <span>Transparent Bespoke Quotes tailored for couples, families, and solo explorers</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C8A96B] shrink-0 mt-0.5" />
                <span>24/7 Valley Concierge backed by native founder Leyaqat Bhat</span>
              </div>
            </div>
          </div>

          {/* Destination Guides (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A96B] mb-4 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>Kashmir Destination Guides</span>
            </h4>
            <nav aria-label="Destination Guides Navigation">
              <ul className="space-y-2 text-xs text-white/80">
                {destinationGuides.map((guide) => (
                  <li key={guide.name}>
                    <a
                      href={guide.href}
                      onClick={(e) => {
                        if (onSelectDestinationGuide) {
                          e.preventDefault();
                          onSelectDestinationGuide(guide.query);
                        }
                      }}
                      className="group flex items-center justify-between py-0.5 hover:text-white transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1.5">
                        <ChevronRight className="w-3 h-3 text-[#C8A96B] shrink-0" />
                        <span>{guide.name}</span>
                      </span>
                      <span className="text-[10px] text-white/50 hidden xl:inline">
                        {guide.tag}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Travel Experiences & Curated Circuits (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A96B] mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A96B]" />
                <span>Experience Categories</span>
              </h4>
              <nav aria-label="Travel Experience Categories">
                <ul className="space-y-2 text-xs text-white/80">
                  {experienceCategories.map((exp) => (
                    <li key={exp.name}>
                      <a
                        href={exp.href}
                        onClick={(e) => {
                          if (onSelectExperienceCategory) {
                            e.preventDefault();
                            onSelectExperienceCategory(exp.query);
                          }
                        }}
                        className="group flex items-center gap-1.5 py-0.5 hover:text-white transition-colors"
                      >
                        <ChevronRight className="w-3 h-3 text-[#C8A96B] shrink-0" />
                        <span className="group-hover:translate-x-1 transition-transform">{exp.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A96B] mb-2 flex items-center gap-1.5">
                <Map className="w-3.5 h-3.5 text-[#C8A96B]" />
                <span>Curated Valley Circuits</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-white/80">
                {curatedCircuits.map((c) => (
                  <li key={c.name}>
                    <a
                      href={c.href}
                      className="group flex items-center justify-between py-0.5 hover:text-white transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{c.name}</span>
                      <span className="text-[10px] text-[#C8A96B] font-medium">{c.days}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Links & Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A96B] mb-3">
                Quick Navigation
              </h4>
              <nav aria-label="Quick Navigation">
                <div className="grid grid-cols-2 gap-2 text-xs text-white/80">
                  {quickLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        if (link.isRentals && onNavigateRentals) {
                          e.preventDefault();
                          onNavigateRentals();
                        }
                      }}
                      className={`hover:text-white transition-colors ${
                        link.isRentals ? 'text-[#C8A96B] font-semibold flex items-center gap-1 col-span-2' : ''
                      }`}
                    >
                      {link.isRentals && <span>🚗</span>}
                      <span>{link.name}</span>
                    </a>
                  ))}
                </div>
              </nav>

            </div>

            <div className="pt-3 border-t border-white/10 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A96B]">
                Direct Contacts & Support
              </h4>
              <div className="space-y-2.5 text-xs text-white/85">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-[#A85D32] shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    {BRAND.contacts.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={`tel:${phone.raw}`}
                        className="hover:text-white transition-colors font-medium"
                      >
                        {phone.display} <span className="text-[10px] text-white/60">({phone.label})</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-[#A85D32] shrink-0" />
                  <a
                    href={`mailto:${BRAND.contacts.email}`}
                    className="hover:text-white transition-colors truncate"
                  >
                    {BRAND.contacts.email}
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Instagram className="w-3.5 h-3.5 text-[#A85D32] shrink-0" />
                  <a
                    href={BRAND.contacts.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {BRAND.contacts.instagram.handle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © 2026 North Gear by Leyaqat Bhat. Born in the Heart of the Valley. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-white/40 hidden md:inline">
              Srinagar · Gulmarg · Pahalgam · Sonamarg · Gurez · Doodhpathri
            </span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
