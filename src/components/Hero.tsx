import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import HeroSearch from './HeroSearch';

interface HeroProps {
  onExploreClick: () => void;
  onPlanTripClick: (destination?: string) => void;
  onSearchSubmit: (params: { destination: string; date: string; travelers: number }) => void;
}

export default function Hero({
  onExploreClick,
  onPlanTripClick,
  onSearchSubmit
}: HeroProps) {
  return (
    <section id="home" className="relative min-h-[90vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#173D35]">
      {/* Background Photography with High Contrast Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_kashmir_landscape_1792947070191.jpg"
          alt="Breathtaking Kashmir mountain landscape and serene alpine valley"
          className="w-full h-full object-cover object-center scale-100 animate-fadeIn"
          loading="eager"
        />
        {/* Deep contrast scrim ensuring WCAG AA readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#173D35]/85 via-black/55 to-[#173D35]/95" />
      </div>

      {/* Hero Core Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-12 flex flex-col items-center text-center my-auto">
        {/* Eyebrow Label */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#C8A96B] text-xs font-semibold uppercase tracking-widest mb-6">
          <Compass className="w-3.5 h-3.5" />
          <span>EXPLORE THE PARADISE OF KASHMIR</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-[1.08] max-w-4xl mb-6 text-balance drop-shadow-sm">
          Discover the Real Beauty of Kashmir.
        </h1>

        {/* Description */}
        <p className="text-base sm:text-xl text-white/90 max-w-2xl font-normal leading-relaxed mb-10 text-balance">
          Explore breathtaking landscapes, authentic local experiences, and unforgettable journeys through Kashmir.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-12">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white font-semibold text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Explore Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onPlanTripClick()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-base backdrop-blur-md border border-white/30 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Plan Your Trip</span>
          </button>
        </div>

        {/* Floating Travel Search Bar */}
        <div className="w-full max-w-5xl mt-2 mb-6">
          <HeroSearch onSearch={onSearchSubmit} />
        </div>

        {/* Trust Statement */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80 font-medium">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C8A96B]" />
            Local Kashmiri Expertise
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
