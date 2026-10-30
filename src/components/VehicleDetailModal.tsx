import React, { useEffect } from 'react';
import { X, Users, Briefcase, Snowflake, Gauge, Shield, MapPin, CheckCircle, Phone, MessageCircle } from 'lucide-react';
import { RentalVehicle } from '../types';
import { BRAND, getWhatsAppLink } from '../data/brand';
import { handleImageError } from '../assets/images';

interface VehicleDetailModalProps {
  vehicle: RentalVehicle | null;
  onClose: () => void;
  onBookNow: (vehicle: RentalVehicle) => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  onClose,
  onBookNow
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (vehicle) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const primaryPhone = BRAND.contacts.phones[0];
  const whatsAppText = `Hello North Gear, I am interested in inquiring about the rental of ${vehicle.name} for our Kashmir trip. Please share availability and a custom quote.`;
  const whatsappUrl = getWhatsAppLink(primaryPhone.cleanDigits, whatsAppText);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 md:p-8 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-[#E5E7EB] overflow-hidden my-auto animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#202A2D] shadow-md flex items-center justify-center transition-all hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#A85D32]"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] w-full bg-neutral-900 overflow-hidden">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="w-full h-full object-cover object-center"
            onError={(e) => handleImageError(e)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#A85D32] text-white mb-2 shadow-sm">
              {vehicle.categoryLabel}
            </span>
            <h2 id="vehicle-modal-title" className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight">
              {vehicle.name}
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1">
              {vehicle.tagline}
            </p>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-7 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Key Specifications Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A85D32] mb-3">
              Vehicle Specifications
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#F8F7F3] rounded-xl p-3 border border-[#E5E7EB] text-center">
                <Users className="w-5 h-5 text-[#173D35] mx-auto mb-1" />
                <span className="text-[11px] text-[#727A80] block">Capacity</span>
                <span className="text-xs font-bold text-[#202A2D]">{vehicle.seats} Seater</span>
              </div>

              <div className="bg-[#F8F7F3] rounded-xl p-3 border border-[#E5E7EB] text-center">
                <Briefcase className="w-5 h-5 text-[#173D35] mx-auto mb-1" />
                <span className="text-[11px] text-[#727A80] block">Luggage</span>
                <span className="text-xs font-bold text-[#202A2D] truncate block">{vehicle.luggage}</span>
              </div>

              <div className="bg-[#F8F7F3] rounded-xl p-3 border border-[#E5E7EB] text-center">
                <Gauge className="w-5 h-5 text-[#173D35] mx-auto mb-1" />
                <span className="text-[11px] text-[#727A80] block">Transmission</span>
                <span className="text-xs font-bold text-[#202A2D]">{vehicle.transmission}</span>
              </div>

              <div className="bg-[#F8F7F3] rounded-xl p-3 border border-[#E5E7EB] text-center">
                <Snowflake className="w-5 h-5 text-[#173D35] mx-auto mb-1" />
                <span className="text-[11px] text-[#727A80] block">AC / Climate</span>
                <span className="text-xs font-bold text-[#202A2D]">{vehicle.ac ? 'Equipped' : 'Standard'}</span>
              </div>
            </div>

            {vehicle.groundClearance && (
              <div className="mt-3 flex items-center justify-between px-3 py-2 bg-[#173D35]/5 rounded-xl border border-[#173D35]/15 text-xs">
                <span className="text-[#173D35] font-semibold flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#C8A96B]" />
                  Ground Clearance & Terrain
                </span>
                <span className="font-mono font-bold text-[#173D35]">
                  {vehicle.groundClearance} • {vehicle.terrainRating}
                </span>
              </div>
            )}
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A85D32] mb-3">
              Key Cabin Features & Amenities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {vehicle.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#202A2D]">
                  <CheckCircle className="w-4 h-4 text-[#173D35] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Kashmir Circuits */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#A85D32] mb-3">
              Recommended Kashmir Routes for this Vehicle
            </h4>
            <div className="space-y-2">
              {vehicle.recommendedRoutes.map((route, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F8F7F3] border border-[#E5E7EB] text-xs text-[#202A2D]">
                  <MapPin className="w-4 h-4 text-[#A85D32] shrink-0" />
                  <span className="font-medium">{route}</span>
                </div>
              ))}
            </div>
          </div>

          {/* North Gear Rental Assurance */}
          <div className="bg-[#173D35] text-white rounded-2xl p-4 sm:p-5">
            <h5 className="font-bold text-sm mb-2 text-[#C8A96B] flex items-center gap-2">
              <Shield className="w-4 h-4" />
              North Gear Rental Guarantee
            </h5>
            <ul className="text-xs text-white/90 space-y-1.5">
              <li>• Verified commercial permits & all-Kashmir valley green tax coverage</li>
              <li>• Option of vetted local Kashmiri chauffeur who knows all mountain passes</li>
              <li>• 24x7 roadside support across Srinagar, Gulmarg, and Pahalgam corridors</li>
              <li>• Fully sanitized, pristine interiors before every dispatch</li>
            </ul>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-6 bg-[#F8F7F3] border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <span className="text-[11px] text-[#727A80] block">Booking Policy</span>
            <span className="text-xs font-semibold text-[#173D35]">
              Tailored Route Quote • No Hidden Charges
            </span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:${primaryPhone.raw}`}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#173D35] text-[#173D35] hover:bg-[#173D35]/5 text-xs font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onBookNow(vehicle);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <span>Inquire Online</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
