import { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Check,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  X,
  FileText
} from 'lucide-react';
import { TOUR_PACKAGES, TourPackage } from '../data/packages';
import { BRAND, getWhatsAppLink } from '../data/brand';
import { handleImageError } from '../assets/images';

interface TourPackagesProps {
  onBookPackage: (pkg: TourPackage) => void;
}

// Professional shimmer skeleton component matching package card layout
export function PackageCardSkeleton() {
  return (
    <div className="bg-[#F8F7F3] rounded-2xl border border-[#E5E7EB] overflow-hidden flex flex-col justify-between">
      <div>
        {/* Image skeleton with shimmer */}
        <div className="h-56 skeleton-shimmer relative">
          <div className="absolute top-3 left-3 w-20 h-6 bg-white/70 backdrop-blur-sm rounded-md" />
          <div className="absolute bottom-3 left-3 w-28 h-6 bg-black/20 rounded-md" />
        </div>
        {/* Content skeleton with shimmer */}
        <div className="p-5 space-y-3.5">
          <div className="h-5 skeleton-shimmer rounded w-4/5" />
          <div className="h-3.5 skeleton-shimmer rounded w-3/5" />
          <div className="space-y-1.5 pt-1">
            <div className="h-3 skeleton-shimmer rounded w-full" />
            <div className="h-3 skeleton-shimmer rounded w-5/6" />
          </div>
          <div className="border-t border-[#E5E7EB] pt-3 space-y-2">
            <div className="h-3.5 skeleton-shimmer rounded w-3/4" />
            <div className="h-3.5 skeleton-shimmer rounded w-2/3" />
            <div className="h-3.5 skeleton-shimmer rounded w-4/5" />
          </div>
        </div>
      </div>
      {/* Footer skeleton */}
      <div className="p-5 pt-0 border-t border-gray-100 bg-white/50 space-y-3">
        <div className="my-3 space-y-1.5">
          <div className="h-3 skeleton-shimmer rounded w-24" />
          <div className="h-5 skeleton-shimmer rounded w-36" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-10 skeleton-shimmer rounded-lg" />
          <div className="h-10 skeleton-shimmer rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export default function TourPackages({ onBookPackage }: TourPackagesProps) {
  const [selectedPkgForModal, setSelectedPkgForModal] = useState<TourPackage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Smooth loading simulation for graceful visual feedback
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="packages" className="py-24 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A85D32] mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Curated Kashmir Journeys</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#202A2D] tracking-tight mb-4">
              Tour Packages
            </h2>
            <p className="text-base sm:text-lg text-[#727A80] leading-relaxed">
              Transparent, all-inclusive private tours designed with verified local stays, private cab with local chauffeur, and personalized Himalayan hospitality.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <span className="text-xs text-[#727A80] hidden sm:inline">
              Customizable itineraries available
            </span>
            <a
              href={getWhatsAppLink(
                BRAND.contacts.phones[0].cleanDigits,
                'Hello North Gear, I would like to inquire about a customized tour package.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#173D35] text-[#173D35] hover:bg-[#173D35] hover:text-white text-xs font-semibold transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Custom Package Advice</span>
            </a>
          </div>
        </div>

        {/* Packages Grid or Skeleton Loading */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            <>
              <PackageCardSkeleton />
              <PackageCardSkeleton />
              <PackageCardSkeleton />
              <PackageCardSkeleton />
            </>
          ) : (
            TOUR_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-[#F8F7F3] rounded-2xl border border-[#E5E7EB] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-56 overflow-hidden bg-gray-100">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => handleImageError(e)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Category Pill */}
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#173D35] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                        {pkg.category}
                      </span>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-3 left-3 text-white flex items-center gap-1.5 text-xs font-medium bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5 text-[#C8A96B]" />
                      <span>{pkg.duration}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-xl font-heading font-bold text-[#202A2D] mb-2 leading-tight group-hover:text-[#A85D32] transition-colors">
                      {pkg.name}
                    </h3>

                    {/* Destinations List */}
                    <div className="flex items-center gap-1.5 text-xs text-[#727A80] mb-3">
                      <MapPin className="w-3.5 h-3.5 text-[#A85D32] shrink-0" />
                      <span className="truncate">{pkg.destinations.join(' · ')}</span>
                    </div>

                    <p className="text-xs text-[#727A80] leading-relaxed mb-4 line-clamp-2">
                      {pkg.description}
                    </p>

                    {/* Key Inclusions Preview */}
                    <div className="border-t border-[#E5E7EB] pt-3 mb-4 space-y-1.5">
                      {pkg.inclusions.slice(0, 3).map((inc) => (
                        <div key={inc} className="flex items-start gap-2 text-[11px] text-[#202A2D]">
                          <Check className="w-3.5 h-3.5 text-[#173D35] shrink-0 mt-0.5" />
                          <span className="truncate">{inc}</span>
                        </div>
                      ))}
                      {pkg.inclusions.length > 3 && (
                        <button
                          onClick={() => setSelectedPkgForModal(pkg)}
                          className="text-[11px] text-[#A85D32] font-semibold hover:underline block pt-0.5 cursor-pointer"
                        >
                          +{pkg.inclusions.length - 3} more inclusions
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Qualitative Value & Action Footer (Zero prices displayed) */}
                <div className="p-5 pt-0 border-t border-gray-100 bg-white/50">
                  <div className="my-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#727A80] block">
                      Pricing & Availability
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-bold font-heading text-[#173D35]">
                        {pkg.pricingType}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#727A80] block truncate">
                      {pkg.priceNote}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedPkgForModal(pkg)}
                      className="w-full py-2.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-gray-50 text-[#202A2D] text-xs font-semibold transition-colors text-center cursor-pointer"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => onBookPackage(pkg)}
                      className="w-full py-2.5 rounded-lg bg-[#A85D32] hover:bg-[#8C4922] text-white text-xs font-semibold transition-all shadow-sm hover:shadow text-center cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Package Detail Modal */}
      {selectedPkgForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E5E7EB] p-6 sm:p-8 relative">
            <button
              onClick={() => setSelectedPkgForModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-[#202A2D] hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="bg-[#173D35] text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                {selectedPkgForModal.category} Package
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#202A2D] mt-2 mb-1">
                {selectedPkgForModal.name}
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#727A80]">
                <span className="font-semibold text-[#173D35]">{selectedPkgForModal.duration}</span>
                <span>·</span>
                <span>{selectedPkgForModal.destinations.join(' ➔ ')}</span>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#727A80] mb-2">
                Package Overview
              </h4>
              <p className="text-sm text-[#202A2D] leading-relaxed">
                {selectedPkgForModal.description}
              </p>
            </div>

            {/* Inclusions */}
            <div className="mb-6 bg-[#F8F7F3] p-5 rounded-xl border border-[#E5E7EB]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#173D35] mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#A85D32]" />
                <span>Everything Included In This Journey</span>
              </h4>
              <ul className="space-y-2">
                {selectedPkgForModal.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#202A2D]">
                    <Check className="w-4 h-4 text-[#173D35] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day Highlights */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#727A80] mb-3">
                Day-by-Day Highlights
              </h4>
              <div className="space-y-2">
                {selectedPkgForModal.itinerarySummary.map((sum) => (
                  <div key={sum} className="flex items-center gap-2 text-xs text-[#202A2D] bg-gray-50 px-3 py-2 rounded-lg">
                    <Calendar className="w-3.5 h-3.5 text-[#A85D32] shrink-0" />
                    <span>{sum}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote Action Bar (Zero prices displayed) */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E5E7EB]">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#727A80] block">
                  Bespoke Itinerary Pricing
                </span>
                <span className="text-lg font-bold font-heading text-[#173D35]">
                  Custom Quote on Request
                </span>
                <span className="text-xs text-[#727A80] block">
                  {selectedPkgForModal.priceNote}
                </span>
              </div>

              <button
                onClick={() => {
                  const pkg = selectedPkgForModal;
                  setSelectedPkgForModal(null);
                  onBookPackage(pkg);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white text-sm font-semibold transition-all shadow-md cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Request Custom Quote for This Package</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
