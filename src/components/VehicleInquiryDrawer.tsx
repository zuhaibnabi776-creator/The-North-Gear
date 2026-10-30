import React, { useState, useEffect } from 'react';
import { X, Send, Phone, MessageCircle, CheckCircle2, Calendar, MapPin, User, Car, AlertCircle, ShieldCheck } from 'lucide-react';
import { RentalVehicle, VehicleInquiry } from '../types';
import { StorageService } from '../services/storage';
import { BRAND, getWhatsAppLink } from '../data/brand';
import { handleImageError } from '../assets/images';

interface VehicleInquiryDrawerProps {
  isOpen: boolean;
  vehicle: RentalVehicle | null;
  onClose: () => void;
}

export const VehicleInquiryDrawer: React.FC<VehicleInquiryDrawerProps> = ({
  isOpen,
  vehicle,
  onClose
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    serviceType: 'outstation' as 'sightseeing' | 'airport' | 'outstation',
    pickupDate: '',
    dropDate: '',
    pickupLocation: 'Srinagar Airport (SXR)',
    destinations: '',
    driverOption: 'with-chauffeur' as 'with-chauffeur' | 'self-drive',
    specialRequests: ''
  });

  const [submittedInquiry, setSubmittedInquiry] = useState<VehicleInquiry | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Set default route from vehicle recommendations when opened
  useEffect(() => {
    if (vehicle) {
      setFormData((prev) => ({
        ...prev,
        destinations: prev.destinations || vehicle.recommendedRoutes.slice(0, 2).join(', ')
      }));
    }
  }, [vehicle]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !vehicle) return null;

  const validatePhone = (phone: string): boolean => {
    const cleaned = phone.replace(/[^0-9]/g, '');
    return cleaned.length >= 10 && cleaned.length <= 13;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!validatePhone(formData.phone)) {
      setErrorMessage('Please provide a valid 10-digit mobile number for WhatsApp verification.');
      return;
    }

    if (!formData.pickupDate) {
      setErrorMessage('Please specify your trip pickup date.');
      return;
    }

    setIsSubmitting(true);

    const refCode = 'NG-CAR-' + Math.floor(1000 + Math.random() * 9000);
    const newInquiry: VehicleInquiry = {
      id: refCode,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || undefined,
      serviceType: formData.serviceType,
      pickupDate: formData.pickupDate,
      dropDate: formData.dropDate || undefined,
      pickupLocation: formData.pickupLocation,
      destinations: formData.destinations || 'Kashmir Valley Circuit',
      driverOption: formData.driverOption,
      specialRequests: formData.specialRequests.trim() || undefined,
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    // 1. Save to local storage
    StorageService.saveVehicleInquiry(newInquiry);

    // 2. Format WhatsApp direct chat payload
    const driverLabel = formData.driverOption === 'with-chauffeur' ? 'With Local Chauffeur' : 'Self-Drive Inquiry';
    const serviceLabel =
      formData.serviceType === 'airport'
        ? 'Airport Transfer'
        : formData.serviceType === 'sightseeing'
        ? 'Local Sightseeing'
        : 'Outstation Multi-Day Tour';

    const text = `*New Kashmir Car Rental Inquiry* 🚗
*Ref:* ${refCode}
*Car:* ${vehicle.name} (${vehicle.categoryLabel})
*Name:* ${formData.fullName.trim()}
*Phone:* ${formData.phone.trim()}
*Service:* ${serviceLabel}
*Pickup Date:* ${formData.pickupDate}
${formData.dropDate ? `*Drop Date:* ${formData.dropDate}` : ''}
*Pickup Location:* ${formData.pickupLocation}
*Route / Destinations:* ${formData.destinations}
*Driver Mode:* ${driverLabel}
${formData.specialRequests ? `*Notes:* ${formData.specialRequests.trim()}` : ''}

Please confirm availability and share the best customized quote.`;

    const primaryPhone = BRAND.contacts.phones[0];
    const waUrl = getWhatsAppLink(primaryPhone.cleanDigits, text);

    // Dual Submission: open WhatsApp window
    window.open(waUrl, '_blank');

    setSubmittedInquiry(newInquiry);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideLeft"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#173D35]/10 text-[#173D35] flex items-center justify-center font-bold">
              <Car className="w-5 h-5 text-[#173D35]" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-[#A85D32] tracking-wider uppercase block">
                Rental Inquiry
              </span>
              <h2 className="text-lg font-heading font-bold text-[#173D35] truncate max-w-[260px]">
                {vehicle.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-[#202A2D] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1">
          {submittedInquiry ? (
            /* Confirmation State */
            <div className="py-8 text-center space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-semibold text-[#A85D32] uppercase tracking-wider">
                  Inquiry Dispatched
                </span>
                <h3 className="text-2xl font-heading font-extrabold text-[#173D35] mt-1">
                  Thank You, {submittedInquiry.fullName}!
                </h3>
                <p className="text-sm text-[#727A80] mt-2 max-w-sm mx-auto">
                  Your car booking request for <strong>{submittedInquiry.vehicleName}</strong> has been logged and sent to Leyaqat Bhat via WhatsApp.
                </p>
              </div>

              <div className="bg-[#F8F7F3] rounded-2xl p-4 border border-[#E5E7EB] text-left text-xs space-y-2 max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span className="text-[#727A80]">Reference ID:</span>
                  <span className="font-mono font-bold text-[#173D35]">{submittedInquiry.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#727A80]">Pickup Date:</span>
                  <span className="font-semibold text-[#202A2D]">{submittedInquiry.pickupDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#727A80]">Pickup Hub:</span>
                  <span className="font-semibold text-[#202A2D]">{submittedInquiry.pickupLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#727A80]">Status:</span>
                  <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                    Direct Concierge Followup
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-3 max-w-sm mx-auto">
                <a
                  href={`tel:${BRAND.contacts.phones[0].raw}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#173D35] hover:bg-[#12312a] text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Desk Now: {BRAND.contacts.phones[0].display}</span>
                </a>

                <button
                  onClick={handleReset}
                  className="w-full inline-flex items-center justify-center py-2.5 text-xs text-[#727A80] hover:text-[#202A2D] transition-colors"
                >
                  Done & Close Drawer
                </button>
              </div>
            </div>
          ) : (
            /* Inquiry Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Selected Car Highlight */}
              <div className="flex items-center gap-3 p-3 bg-[#F8F7F3] rounded-xl border border-[#E5E7EB]">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-16 h-12 object-cover rounded-lg border border-[#E5E7EB]"
                  onError={(e) => handleImageError(e)}
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#173D35] truncate">{vehicle.name}</h4>
                  <div className="text-[11px] text-[#727A80] flex items-center gap-2 mt-0.5">
                    <span>{vehicle.seats} Seater</span>
                    <span>•</span>
                    <span>{vehicle.fuelType}</span>
                    <span>•</span>
                    <span className="text-[#A85D32] font-semibold">{vehicle.categoryLabel}</span>
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Service Type Selection */}
              <div>
                <label className="block text-xs font-semibold text-[#202A2D] mb-1.5">
                  Service Requirement *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'outstation', label: 'Outstation' },
                    { id: 'sightseeing', label: 'Local City' },
                    { id: 'airport', label: 'Airport SXR' }
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          serviceType: s.id as any
                        }))
                      }
                      className={`py-2 px-2 text-xs font-medium rounded-xl border text-center transition-all ${
                        formData.serviceType === s.id
                          ? 'border-[#A85D32] bg-[#A85D32]/10 text-[#A85D32] font-semibold shadow-xs'
                          : 'border-[#E5E7EB] text-[#727A80] hover:border-neutral-300'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Driver Option */}
              <div>
                <label className="block text-xs font-semibold text-[#202A2D] mb-1.5">
                  Driving Mode *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, driverOption: 'with-chauffeur' }))}
                    className={`py-2 px-3 text-xs font-medium rounded-xl border text-left flex items-center gap-2 transition-all ${
                      formData.driverOption === 'with-chauffeur'
                        ? 'border-[#173D35] bg-[#173D35]/10 text-[#173D35] font-semibold'
                        : 'border-[#E5E7EB] text-[#727A80]'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-[#173D35]" />
                    <span>With Local Chauffeur</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, driverOption: 'self-drive' }))}
                    className={`py-2 px-3 text-xs font-medium rounded-xl border text-left flex items-center gap-2 transition-all ${
                      formData.driverOption === 'self-drive'
                        ? 'border-[#173D35] bg-[#173D35]/10 text-[#173D35] font-semibold'
                        : 'border-[#E5E7EB] text-[#727A80]'
                    }`}
                  >
                    <Car className="w-4 h-4 text-[#A85D32]" />
                    <span>Self-Drive Inquiry</span>
                  </button>
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#202A2D] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#727A80] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#202A2D] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#727A80] absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D]"
                    />
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#202A2D] mb-1">
                    Pickup Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#727A80] absolute left-3 top-2.5 pointer-events-none" />
                    <input
                      type="date"
                      required
                      value={formData.pickupDate}
                      onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#202A2D] mb-1">
                    Drop / Return Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#727A80] absolute left-3 top-2.5 pointer-events-none" />
                    <input
                      type="date"
                      value={formData.dropDate}
                      onChange={(e) => setFormData({ ...formData, dropDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D]"
                    />
                  </div>
                </div>
              </div>

              {/* Pickup Location & Routes */}
              <div>
                <label className="block text-xs font-medium text-[#202A2D] mb-1">
                  Pickup Location *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#727A80] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Srinagar Airport SXR or Hotel in Dalgate"
                    value={formData.pickupLocation}
                    onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202A2D] mb-1">
                  Planned Destinations & Itinerary
                </label>
                <input
                  type="text"
                  placeholder="e.g. Srinagar -> Gulmarg -> Pahalgam -> Sonamarg"
                  value={formData.destinations}
                  onChange={(e) => setFormData({ ...formData, destinations: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D]"
                />
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-medium text-[#202A2D] mb-1">
                  Special Notes or Luggage Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Need roof luggage carrier, early morning airport pickup, senior citizens traveling..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#A85D32] text-[#202A2D] resize-none"
                />
              </div>

              {/* Submission Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white text-xs sm:text-sm font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry & Open WhatsApp Chat</span>
                </button>
                <p className="text-[11px] text-center text-[#727A80] mt-2">
                  Instant response from Leyaqat Bhat’s local travel operations team.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Bottom Contact Strip */}
        <div className="p-4 bg-[#F8F7F3] border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#727A80]">
          <span>Direct Dispatch Hotline:</span>
          <a
            href={`tel:${BRAND.contacts.phones[0].raw}`}
            className="font-bold text-[#173D35] hover:text-[#A85D32] transition-colors"
          >
            {BRAND.contacts.phones[0].display}
          </a>
        </div>
      </div>
    </div>
  );
};
