import React, { useRef, useState } from 'react';
import { Users, Briefcase, Snowflake, Gauge, Shield, ArrowRight, Info, CheckCircle2 } from 'lucide-react';
import { RentalVehicle } from '../types';
import { handleImageError } from '../assets/images';

interface VehicleCardProps {
  vehicle: RentalVehicle;
  onBookNow: (vehicle: RentalVehicle) => void;
  onViewDetails: (vehicle: RentalVehicle) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onBookNow,
  onViewDetails
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [isHovered, setIsHovered] = useState(false);

  // Smooth 3D tilt calculation on desktop mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Avoid running on mobile touch or small viewports
    if (window.innerWidth < 1024) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6; // Max 6 deg
    const rotateY = ((x - centerX) / centerX) * 6;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      transition: 'transform 0.08s ease-out'
    });
  };

  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)'
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`group flex flex-col bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
        isHovered
          ? 'border-[#173D35]/40 shadow-xl'
          : 'border-[#E5E7EB] shadow-sm hover:shadow-md'
      }`}
    >
      {/* Vehicle Media Header */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />

        {/* Gradient Scrim for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#173D35]/90 text-white backdrop-blur-sm border border-white/10 shadow-sm">
            {vehicle.categoryLabel}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#202A2D] backdrop-blur-sm shadow-sm flex items-center gap-1">
            <Gauge className="w-3.5 h-3.5 text-[#A85D32]" />
            <span>{vehicle.transmission}</span>
          </span>
        </div>

        {/* Bottom Terrain Suitability Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/95 pointer-events-none">
          <div className="flex items-center gap-1.5 font-medium bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15">
            <Shield className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span className="truncate max-w-[200px]">{vehicle.terrainRating}</span>
          </div>
          {vehicle.groundClearance && (
            <span className="bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg border border-white/15 text-[11px] font-mono">
              {vehicle.groundClearance}
            </span>
          )}
        </div>
      </div>

      {/* Vehicle Info Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Vehicle Name and Tagline */}
          <div className="mb-3">
            <h3 className="text-xl font-heading font-bold text-[#173D35] group-hover:text-[#A85D32] transition-colors leading-snug">
              {vehicle.name}
            </h3>
            <p className="text-xs text-[#727A80] mt-1 line-clamp-1">
              {vehicle.tagline}
            </p>
          </div>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-2 gap-2.5 py-3 mb-4 border-y border-[#E5E7EB]/80 text-xs text-[#202A2D]">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#A85D32] shrink-0" />
              <span className="font-semibold">{vehicle.seats} Seater</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#A85D32] shrink-0" />
              <span className="truncate">{vehicle.luggage}</span>
            </div>
            <div className="flex items-center gap-2">
              <Snowflake className="w-4 h-4 text-[#A85D32] shrink-0" />
              <span>{vehicle.ac ? 'Climate Control / AC' : 'Standard Air'}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#A85D32] shrink-0" />
              <span className="truncate">{vehicle.fuelType}</span>
            </div>
          </div>

          {/* Ideal For Highlight */}
          <div className="bg-[#F8F7F3] rounded-xl p-3 mb-4 border border-[#E5E7EB]/60">
            <span className="text-[11px] font-semibold text-[#A85D32] uppercase tracking-wider block mb-0.5">
              Ideal For
            </span>
            <p className="text-xs text-[#202A2D] leading-relaxed line-clamp-2">
              {vehicle.idealFor}
            </p>
          </div>
        </div>

        {/* Pricing Strategy & Actions (Strict Rule: Never display prices) */}
        <div>
          <div className="flex items-center justify-between mb-3 text-xs">
            <span className="text-[#727A80] font-medium">Rental Tariff</span>
            <span className="font-semibold text-[#173D35] bg-[#173D35]/10 px-2 py-0.5 rounded text-[11px]">
              Custom Quote on Request
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => onViewDetails(vehicle)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#E5E7EB] hover:border-[#173D35] text-xs font-semibold text-[#173D35] hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-[#727A80]" />
              <span>Details</span>
            </button>

            <button
              onClick={() => onBookNow(vehicle)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white text-xs font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
            >
              <span>Book Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
