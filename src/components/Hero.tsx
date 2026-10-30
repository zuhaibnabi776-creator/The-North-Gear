import { ArrowRight, Compass, ShieldCheck, Car } from 'lucide-react';
import HeroSearch from './HeroSearch';
import { IMAGES, handleImageError } from '../assets/images';

interface HeroProps {
  onExploreClick: () => void;
  onPlanTripClick: (destination?: string) => void;
  onSearchSubmit: (params: { destination: string; date: string; travelers: number }) => void;
  onExploreRentals?: () => void;
}

export default function Hero({
  onExploreClick,
  onPlanTripClick,
  onSearchSubmit,
  onExploreRentals
}: HeroProps) {
  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#173D35]">
      {/* Background Photography with High Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroKashmirLandscape}
          alt="Breathtaking Kashmir mountain landscape and serene alpine valley"
          className="w-full h-full object-cover object-center scale-100 animate-fadeIn"
          loading="eager"
          onError={(e) => handleImageError(e)}
        />
        {/* Deep contrast scrim ensuring WCAG AA readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#173D35]/85 via-black/55 to-[#173D35]/95" />
      </div>

      {/* Hero Core Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 flex flex-col items-center text-center my-auto min-w-0 box-border">
        {/* Eyebrow Label */}
        <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#C8A96B] text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-4 sm:mb-6 max-w-full text-center">
          <Compass className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">EXPLORE THE PARADISE OF KASHMIR</span>
        </div>

        {/* Main Headline with Responsive Fluid Typography */}
        <h1 className="text-[1.85rem] leading-[1.15] xs:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-extrabold text-white tracking-tight max-w-4xl mb-4 sm:mb-6 break-words w-full drop-shadow-sm px-1">
          Discover the Real Beauty of Kashmir.
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-lg lg:text-xl text-white/90 max-w-2xl font-normal leading-relaxed mb-6 sm:mb-8 w-full break-words px-1">
          Explore breathtaking landscapes, authentic local experiences, and unforgettable journeys through Kashmir.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-full mb-6">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.98] cursor-pointer text-center"
          >
            <span>Explore Destinations</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            onClick={() => onPlanTripClick()}
            className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-white/30 transition-all duration-200 active:scale-[0.98] cursor-pointer text-center"
          >
            <span>Plan Your Trip</span>
          </button>
        </div>

        {/* Dedicated Home Hero Banner Strip for Rental Cars - Fully Responsive & Non-Overflowing */}
        {onExploreRentals && (
          <div className="w-full max-w-3xl mb-6">
            <button
              onClick={onExploreRentals}
              className="w-full group p-3 sm:p-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-left transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer box-border"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0 w-full">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#A85D32] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5 sm:mt-0">
                  <Car className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#C8A96B] uppercase tracking-wider">
                      Car Rentals in Kashmir
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#A85D32] text-white shadow-xs">
                      23 Vehicles
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/95 font-medium leading-snug break-words">
                    Hatchbacks, Compact & Large SUVs with Verified Local Chauffeurs or Self-Drive
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end sm:justify-center gap-1.5 text-xs font-semibold text-[#C8A96B] group-hover:text-white shrink-0 pt-2 sm:pt-0 border-t border-white/10 sm:border-t-0 w-full sm:w-auto">
                <span>Explore Fleet</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </button>
          </div>
        )}

        {/* Floating Travel Search Bar */}
        <div className="w-full max-w-5xl mt-1 mb-6">
          <HeroSearch onSearch={onSearchSubmit} />
        </div>

        {/* Trust Statement */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80 font-medium px-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#C8A96B] shrink-0" />
            <span>Local Kashmiri Expertise</span>
          </span>
          <span className="hidden sm:inline text-white/30">•</span>
          <span>Authentic Mountain Experiences</span>
          <span className="hidden sm:inline text-white/30">•</span>
          <span>Personalized Custom Travel</span>
        </div>
      </div>
    </section>

  );
}
