import React, { useEffect } from 'react';
import { X, MapPin, Compass, Clock, Calendar, ArrowRight } from 'lucide-react';
import { Destination } from '../types';
import { handleImageError } from '../assets/images';

interface DestinationModalProps {
  destination: Destination | null;
  onClose: () => void;
  onSelectForTrip: (destinationName: string) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  onClose,
  onSelectForTrip
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (destination) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#17212B]/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-dest-title"
        className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 border border-[#E5E7EB]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#17212B] shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#A85A2A]"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gray-100">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
            onError={(e) => handleImageError(e)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-200/90 mb-1 block">
              Kashmir Destination
            </span>
            <h3 id="modal-dest-title" className="font-heading text-3xl sm:text-4xl font-extrabold">
              {destination.name}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Metadata Grid (Clean typography, no pill boxes) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#F8F6F2] border border-[#E5E7EB]/80 text-xs text-[#17212B]">
            {destination.distanceFromSrinagar && (
              <div>
                <span className="text-[#6B7280] block mb-0.5">Distance</span>
                <span className="font-semibold text-sm">{destination.distanceFromSrinagar}</span>
              </div>
            )}
            {destination.altitude && (
              <div>
                <span className="text-[#6B7280] block mb-0.5">Altitude</span>
                <span className="font-semibold text-sm">{destination.altitude}</span>
              </div>
            )}
            {destination.idealDuration && (
              <div>
                <span className="text-[#6B7280] block mb-0.5">Ideal Stay</span>
                <span className="font-semibold text-sm">{destination.idealDuration}</span>
              </div>
            )}
            {destination.bestSeason && (
              <div className="col-span-2 sm:col-span-1">
                <span className="text-[#6B7280] block mb-0.5">Best Season</span>
                <span className="font-semibold text-sm">{destination.bestSeason}</span>
              </div>
            )}
          </div>

          {/* Detailed Overview */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#A85A2A] mb-2">
              About this Valley
            </h4>
            <p className="text-base text-[#6B7280] leading-relaxed">
              {destination.detailedOverview}
            </p>
          </div>

          {/* Key Attractions */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#17212B] mb-3">
              Highlights & Experiences
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {destination.keyAttractions.map((attr, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-[#17212B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A85A2A]" aria-hidden="true" />
                  <span>{attr}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[#6B7280]">
              Personalized trips curated by Leyaqat Bhat & local guides
            </span>
            <button
              onClick={() => {
                onSelectForTrip(destination.name);
                onClose();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#A85A2A] hover:bg-[#8C471E] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <span>Plan a Trip to {destination.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
