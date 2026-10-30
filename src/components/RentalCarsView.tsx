import React, { useState, useMemo } from 'react';
import { ArrowLeft, Phone, MessageCircle, Search, ShieldCheck, MapPin, Plane, Compass, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import { BRAND, getWhatsAppLink } from '../data/brand';
import { RENTAL_VEHICLES, VEHICLE_CATEGORIES, RENTAL_SERVICES } from '../data/rentalVehicles';
import { RentalVehicle, VehicleCategory } from '../types';
import { VehicleCard } from './VehicleCard';
import { VehicleDetailModal } from './VehicleDetailModal';
import { VehicleInquiryDrawer } from './VehicleInquiryDrawer';
import { IMAGES, handleImageError } from '../assets/images';

interface RentalCarsViewProps {
  onBackToHome: () => void;
}

export const RentalCarsView: React.FC<RentalCarsViewProps> = ({ onBackToHome }) => {
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicleForModal, setSelectedVehicleForModal] = useState<RentalVehicle | null>(null);
  const [selectedVehicleForInquiry, setSelectedVehicleForInquiry] = useState<RentalVehicle | null>(null);

  const primaryPhone = BRAND.contacts.phones[0];
  const secondaryPhone = BRAND.contacts.phones[1];

  // Filtered vehicles based on category and search query
  const filteredVehicles = useMemo(() => {
    return RENTAL_VEHICLES.filter((vehicle) => {
      const matchesCategory =
        selectedCategory === 'all' || vehicle.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        vehicle.name.toLowerCase().includes(q) ||
        vehicle.tagline.toLowerCase().includes(q) ||
        vehicle.idealFor.toLowerCase().includes(q) ||
        vehicle.fuelType.toLowerCase().includes(q) ||
        vehicle.transmission.toLowerCase().includes(q) ||
        vehicle.categoryLabel.toLowerCase().includes(q) ||
        vehicle.recommendedRoutes.some((r) => r.toLowerCase().includes(q)) ||
        `${vehicle.seats} seater`.includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryMeta = VEHICLE_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F8F7F3] text-[#202A2D]">
      {/* -------------------------------------------------------------
      {/* -------------------------------------------------------------
          1. Sticky Rental Top Bar
      ------------------------------------------------------------- */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] py-2.5 sm:py-3 shadow-xs">
        <div className="w-full max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 box-border">
          {/* Back to Home Button + Brand */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#E5E7EB] hover:border-[#173D35] bg-white text-xs font-semibold text-[#173D35] hover:bg-neutral-50 transition-colors shadow-xs cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-[#A85D32] shrink-0" />
              <span className="hidden sm:inline">Back to Kashmir Tours</span>
              <span className="sm:hidden">Tours</span>
            </button>

            <div className="h-5 w-px bg-neutral-200 hidden sm:block shrink-0" />

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white shadow-xs border border-[#E5E7EB] p-0.5 shrink-0">
                <img
                  src={BRAND.logoUrl}
                  alt="North Gear Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="min-w-0 hidden xs:block">
                <span className="font-heading font-extrabold text-xs sm:text-base text-[#173D35] block leading-none truncate">
                  North Gear Rentals
                </span>
                <span className="text-[9px] sm:text-[10px] font-semibold text-[#A85D32] uppercase tracking-wider truncate block">
                  by Leyaqat Bhat
                </span>
              </div>
            </div>
          </div>

          {/* Direct Call & WhatsApp Contact in Topbar */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={`tel:${primaryPhone.raw}`}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-[#173D35] hover:bg-[#12312a] text-white text-xs font-semibold shadow-xs transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
              <span className="hidden md:inline">Call Dispatch:</span>
              <span className="hidden sm:inline">{primaryPhone.display}</span>
              <span className="sm:hidden">Call</span>
            </a>

            <a
              href={getWhatsAppLink(primaryPhone.cleanDigits, 'Hello North Gear, I want to inquire about renting a car in Kashmir.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold shadow-xs transition-colors shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>


      {/* -------------------------------------------------------------
          2. Hero Section: Cinematic Kashmir Mountain Highway
      ------------------------------------------------------------- */}
      <section className="relative bg-[#173D35] text-white overflow-hidden py-16 sm:py-20 lg:py-24">
        {/* Mountain Highway Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.heroKashmirLandscape}
            alt="Scenic high-altitude Kashmir highway leading through snow-capped mountains"
            className="w-full h-full object-cover object-center opacity-40 scale-105"
            onError={(e) => handleImageError(e)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#173D35] via-[#173D35]/85 to-[#173D35]/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#C8A96B] text-xs font-semibold uppercase tracking-widest mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NORTH GEAR TRAVEL RENTALS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-white mb-5 leading-tight">
            Rental Cars in Kashmir
          </h1>

          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed mb-8">
            Explore Kashmir with total freedom. Verified, clean vehicles driven by seasoned local mountain chauffeurs, or self-drive options across Srinagar, Gulmarg, Pahalgam, Sonamarg, and remote high passes.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${primaryPhone.raw}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call for Availability</span>
            </a>

            <a
              href="#fleet-browser"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur-md border border-white/30 transition-all"
            >
              <span>Browse 23 Fleet Cars</span>
            </a>
          </div>

          {/* Quick Badges */}
          <div className="mt-10 pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C8A96B]" />
              <span>All Commercial Permits Included</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8A96B]" />
              <span>Winter Snow-Chain Equipped</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#C8A96B]" />
              <span>No Hidden Surcharges</span>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. Travel Services Cards (Local Sightseeing, Airport, Outstation)
      ------------------------------------------------------------- */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-[#A85D32] uppercase tracking-wider">
              Comprehensive Travel Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#173D35] mt-1">
              Choose Your Rental Service
            </h2>
            <p className="text-sm text-[#727A80] mt-2">
              Tailored transportation services designed around Kashmir’s terrain, airport schedules, and mountain valley passes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RENTAL_SERVICES.map((srv) => {
              const IconComponent =
                srv.icon === 'MapPin' ? MapPin : srv.icon === 'Plane' ? Plane : Compass;
              return (
                <div
                  key={srv.id}
                  className="bg-[#F8F7F3] rounded-2xl p-6 border border-[#E5E7EB] hover:border-[#173D35]/30 transition-all hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#173D35] text-white flex items-center justify-center shadow-xs">
                        <IconComponent className="w-6 h-6 text-[#C8A96B]" />
                      </div>
                      <span className="text-[11px] font-semibold text-[#A85D32] bg-[#A85D32]/10 px-2.5 py-1 rounded-full">
                        {srv.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-heading font-bold text-[#173D35] mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#727A80] leading-relaxed mb-4">
                      {srv.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      {srv.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-[#202A2D]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#173D35] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const sampleVehicle = RENTAL_VEHICLES[0];
                      setSelectedVehicleForInquiry(sampleVehicle);
                    }}
                    className="w-full py-2.5 rounded-xl border border-[#173D35] text-[#173D35] hover:bg-[#173D35] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Inquire {srv.title}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          4. Fleet Browser & Category Tabs
      ------------------------------------------------------------- */}
      <section id="fleet-browser" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold text-[#A85D32] uppercase tracking-wider">
              North Gear Verified Fleet
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#173D35] mt-1">
              Select Your Travel Vehicle
            </h2>
            <p className="text-xs sm:text-sm text-[#727A80] mt-1">
              All 23 cars undergo strict safety inspections, mountain brake checks, and interior sterilization.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#727A80] absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search car, 7-seater, automatic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-[#E5E7EB] bg-white focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D] shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-[#727A80] hover:text-[#202A2D]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs (Desktop & Mobile Chips) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              selectedCategory === 'all'
                ? 'bg-[#173D35] text-white shadow-sm'
                : 'bg-white border border-[#E5E7EB] text-[#727A80] hover:border-neutral-300'
            }`}
          >
            <span>All Categories</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                selectedCategory === 'all' ? 'bg-white/20 text-white' : 'bg-neutral-100 text-[#727A80]'
              }`}
            >
              23
            </span>
          </button>

          {VEHICLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-[#173D35] text-white shadow-sm'
                  : 'bg-white border border-[#E5E7EB] text-[#727A80] hover:border-neutral-300'
              }`}
            >
              <span>{cat.name}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  selectedCategory === cat.id ? 'bg-white/20 text-white' : 'bg-neutral-100 text-[#727A80]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Category Subtitle / Tagline */}
        {activeCategoryMeta && (
          <div className="bg-white rounded-xl p-3.5 mb-8 border border-[#E5E7EB] flex items-center justify-between text-xs">
            <span className="font-semibold text-[#173D35]">
              {activeCategoryMeta.name}: <span className="font-normal text-[#727A80]">{activeCategoryMeta.tagline}</span>
            </span>
            <span className="text-[11px] text-[#A85D32] font-semibold">
              Showing {filteredVehicles.length} of {activeCategoryMeta.count} vehicles
            </span>
          </div>
        )}

        {/* -------------------------------------------------------------
            5. Vehicle Cards Grid with Desktop 3D Perspective Tilt
        ------------------------------------------------------------- */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onBookNow={(v) => setSelectedVehicleForInquiry(v)}
                onViewDetails={(v) => setSelectedVehicleForModal(v)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#E5E7EB] max-w-md mx-auto my-8">
            <Filter className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#173D35]">No vehicles found</h3>
            <p className="text-xs text-[#727A80] mt-1 mb-4">
              We couldn't find any vehicles matching "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#173D35] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* -------------------------------------------------------------
          6. Bottom Consultation CTA Section (Dark Charcoal #20262D)
      ------------------------------------------------------------- */}
      <section className="bg-[#20262D] text-white py-16 sm:py-20 border-t border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#C8A96B] text-xs font-semibold uppercase tracking-wider mb-4">
            <span>Direct Travel Desk Consultation</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold tracking-tight text-white mb-4">
            Need help choosing the right vehicle?
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto leading-relaxed mb-8">
            Call us and we will suggest a car based on your route, luggage, and group size.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${primaryPhone.raw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white font-semibold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now ({primaryPhone.display})</span>
            </a>

            <a
              href={getWhatsAppLink(primaryPhone.cleanDigits, 'Hello Leyaqat Bhat, I need advice on choosing the right car for our Kashmir trip.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm backdrop-blur-md border border-white/20 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <div className="mt-8 text-xs text-neutral-400">
            <span>Secondary hotline: </span>
            <a href={`tel:${secondaryPhone.raw}`} className="text-[#C8A96B] font-semibold hover:underline">
              {secondaryPhone.display}
            </a>
            <span className="mx-2">•</span>
            <span>Email: </span>
            <a href={`mailto:${BRAND.contacts.email}`} className="text-white hover:underline">
              {BRAND.contacts.email}
            </a>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          7. Modals and Drawers
      ------------------------------------------------------------- */}
      <VehicleDetailModal
        vehicle={selectedVehicleForModal}
        onClose={() => setSelectedVehicleForModal(null)}
        onBookNow={(v) => {
          setSelectedVehicleForModal(null);
          setSelectedVehicleForInquiry(v);
        }}
      />

      <VehicleInquiryDrawer
        isOpen={!!selectedVehicleForInquiry}
        vehicle={selectedVehicleForInquiry}
        onClose={() => setSelectedVehicleForInquiry(null)}
      />
    </div>
  );
};
