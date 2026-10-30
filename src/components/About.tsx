import React from 'react';
import { ArrowRight, Mountain, ShieldCheck, HeartHandshake } from 'lucide-react';
import { IMAGES, handleImageError } from '../assets/images';

interface AboutProps {
  onPlanTrip: () => void;
}

export const About: React.FC<AboutProps> = ({ onPlanTrip }) => {
  return (
    <section id="about" className="py-24 bg-[#F8F7F3] border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Landscape Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] group border border-[#E5E7EB] bg-[#E5E7EB]">
              <img
                src={IMAGES.aboutKashmirPines}
                alt="Peaceful alpine meadow in Kashmir with pine forests and towering peaks"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                onError={(e) => handleImageError(e)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Natural Valley Insight Badge */}
              <div className="absolute bottom-3 sm:bottom-5 left-3 sm:left-5 right-3 sm:right-5 bg-white/95 backdrop-blur-md rounded-xl p-3 sm:p-4 shadow-lg border border-white/40 flex items-center gap-2.5 sm:gap-3.5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#A85D32]/10 text-[#A85D32] flex items-center justify-center shrink-0">
                  <Mountain className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-semibold text-[#202A2D] uppercase tracking-wider truncate">
                    Native Kashmiri Heritage
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#727A80] line-clamp-2">
                    Founded by Leyaqat Bhat — born, rooted, and guiding in the heart of the valley.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="text-xs font-bold text-[#A85D32] tracking-[0.2em] uppercase mb-3">
              ABOUT NORTH GEAR
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202A2D] tracking-tight leading-[1.15] mb-6 text-balance">
              Your Journey. Our Home. Your Kashmir.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#727A80] leading-relaxed mb-8">
              <p>
                Born in the heart of the valley, North Gear brings you closer to the real Kashmir. From snow-clad peaks to quiet meadow trails, we curate genuine mountain adventures and effortless travel experiences guided by true local insight.
              </p>
              <p>
                Whether you're visiting Kashmir for the first time or returning to discover something new, we help you experience the valley's beauty, culture, and hospitality in a more meaningful way.
              </p>
            </div>

            {/* Three subtle pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-8 pt-4 border-t border-[#E5E7EB]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Mountain className="w-4 h-4 text-[#A85D32]" />
                  <h4 className="text-sm font-bold text-[#202A2D]">Valley Born</h4>
                </div>
                <p className="text-xs text-[#727A80]">True local insight and authentic connections across every district.</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-4 h-4 text-[#173D35]" />
                  <h4 className="text-sm font-bold text-[#202A2D]">Curated Trails</h4>
                </div>
                <p className="text-xs text-[#727A80]">Safe, comfortable mountain exploration tailored to your pace.</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <HeartHandshake className="w-4 h-4 text-[#C8A96B]" />
                  <h4 className="text-sm font-bold text-[#202A2D]">Care & Respect</h4>
                </div>
                <p className="text-xs text-[#727A80]">Genuine Kashmiri warmth and thoughtful, effortless travel planning.</p>
              </div>
            </div>

            {/* Button */}
            <button
              onClick={onPlanTrip}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
            >
              <span>Plan Your Kashmir Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
