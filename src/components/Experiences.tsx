import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { EXPERIENCES } from '../data/experiences';
import { handleImageError } from '../assets/images';

interface ExperiencesProps {
  onPlanExperience: (experienceTitle: string) => void;
}

export const Experiences: React.FC<ExperiencesProps> = ({ onPlanExperience }) => {
  return (
    <section id="experiences" className="py-20 lg:py-28 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#A85A2A] tracking-[0.2em] uppercase mb-2 block">
            CURATED TRAVEL STYLES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17212B] tracking-tight mb-4 text-balance">
            Find Your Perfect Kashmir Experience
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] text-balance">
            Whether you seek peaceful solitude among pine meadows, high-altitude alpine thrills, or cherished family memories, we craft every detail around you.
          </p>
        </div>

        {/* 6 Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] hover:border-[#A85A2A]/40 transition-all duration-300 hover:shadow-xl flex flex-col"
            >
              {/* Image with subtle zoom */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                  onError={(e) => handleImageError(e)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 text-xs font-medium text-white/90">
                  {exp.vibe}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#17212B] mb-2.5">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  {/* Highlights list */}
                  <div className="space-y-2 mb-6">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#17212B]/90">
                        <Check className="w-3.5 h-3.5 text-[#A85A2A] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan This Experience Button */}
                <div className="pt-4 border-t border-[#E5E7EB]">
                  <button
                    onClick={() => onPlanExperience(exp.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F8F6F2] hover:bg-[#A85A2A] text-[#17212B] hover:text-white text-xs font-semibold transition-all duration-200 border border-[#E5E7EB] hover:border-[#A85A2A]"
                  >
                    <span>Plan This Experience</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
