import React, { useState, useEffect } from 'react';
import {
  Send,
  Phone,
  MessageCircle,
  CheckCircle2,
  Calendar,
  Users,
  MapPin,
  Sparkles,
  Package,
  X
} from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { BRAND, getWhatsAppLink } from '../data/brand';
import { validateInquiryInput, generateInquiryReference, buildInquiryWhatsAppMessage } from '../utils/inquiryLogic';
import { StorageService } from '../services/storage';
import { TravelInquiry } from '../types';

interface QuoteInquiryProps {
  initialDestination?: string;
  initialExperience?: string;
  initialPackage?: string;
  initialDate?: string;
  initialTravelers?: number;
  onClearPackage?: () => void;
}

export const QuoteInquiry: React.FC<QuoteInquiryProps> = ({
  initialDestination,
  initialExperience,
  initialPackage,
  initialDate,
  initialTravelers,
  onClearPackage
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDestination, setPreferredDestination] = useState(
    initialDestination || 'Gulmarg'
  );
  const [travelDate, setTravelDate] = useState(initialDate || '');
  const [travelerCount, setTravelerCount] = useState(
    initialTravelers ? `${initialTravelers} Travelers` : '2 Travelers (Couple)'
  );
  const [preferences, setPreferences] = useState<string[]>(
    initialExperience ? [initialExperience] : ['Scenic Nature & Meadows']
  );
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(initialPackage);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<TravelInquiry | null>(null);

  // Sync when parent changes props
  useEffect(() => {
    if (initialDestination) {
      setPreferredDestination(initialDestination);
    }
  }, [initialDestination]);

  useEffect(() => {
    if (initialDate) {
      setTravelDate(initialDate);
    }
  }, [initialDate]);

  useEffect(() => {
    if (initialTravelers) {
      setTravelerCount(`${initialTravelers} Travelers`);
    }
  }, [initialTravelers]);

  useEffect(() => {
    if (initialPackage) {
      setSelectedPackage(initialPackage);
      setMessage((prev) =>
        prev ? prev : `Booking request for: ${initialPackage}. Please share complete details.`
      );
    }
  }, [initialPackage]);

  useEffect(() => {
    if (initialExperience) {
      if (!preferences.includes(initialExperience)) {
        setPreferences((prev) => [...prev, initialExperience]);
      }
    }
  }, [initialExperience]);

  const preferenceOptions = [
    'Scenic Nature & Meadows',
    'Mountain Adventures & Snow',
    'Lakeside Shikara & Houseboat',
    'Family-Friendly Leisure',
    'Romantic & Honeymoon',
    'Cultural & Mughal Heritage',
    'Offbeat Hidden Valleys'
  ];

  const travelerOptions = [
    'Solo Explorer (1)',
    '2 Travelers (Couple)',
    'Small Family (3-4)',
    'Large Family / Group (5+)'
  ];

  const togglePreference = (pref: string) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const validation = validateInquiryInput({
      fullName,
      phone,
      email,
      preferredDestination,
      travelDate,
      travelerCount,
      preferences,
      message,
      honeypot
    });

    if (!validation.valid) {
      setErrors(validation.errors as Record<string, string>);
      return;
    }

    const finalDest = selectedPackage
      ? `${preferredDestination} (${selectedPackage})`
      : preferredDestination;

    const newInquiry: TravelInquiry = {
      id: generateInquiryReference(preferredDestination),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      preferredDestination: finalDest,
      travelDate,
      travelerCount,
      preferences,
      message: message.trim(),
      createdAt: new Date().toISOString(),
      status: 'new'
    };

    StorageService.saveInquiry(newInquiry);
    setSubmittedInquiry(newInquiry);
  };

  return (
    <section id="plan-trip" className="py-24 bg-white scroll-mt-12 border-b border-[#E5E7EB]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#A85D32] tracking-[0.2em] uppercase mb-2 block">
            CUSTOM ITINERARY & BOOKINGS
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202A2D] tracking-tight mb-4 text-balance">
            Let's Plan Your Kashmir Journey
          </h2>
          <p className="text-base sm:text-lg text-[#727A80] text-balance">
            Tell us a little about your travel plans, and Leyaqat Bhat and our local team will craft your personalized Kashmir itinerary with genuine local insight.
          </p>
        </div>

        {/* Selected Package Callout Banner */}
        {selectedPackage && (
          <div className="mb-8 p-3.5 sm:p-5 rounded-2xl bg-[#173D35] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md w-full max-w-full box-border">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#C8A96B] shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C8A96B] block">
                  Package Selected
                </span>
                <span className="text-sm sm:text-base font-bold break-words block">{selectedPackage}</span>
              </div>
            </div>
            {onClearPackage && (
              <button
                onClick={() => {
                  setSelectedPackage(undefined);
                  onClearPackage();
                }}
                className="text-xs text-white/80 hover:text-white flex items-center justify-center gap-1 bg-white/10 px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-auto cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Change Package</span>
              </button>
            )}
          </div>
        )}


        {/* Success Confirmation State */}
        {submittedInquiry ? (
          <div className="bg-[#F8F7F3] rounded-2xl p-8 sm:p-12 border border-[#E5E7EB] text-center max-w-2xl mx-auto shadow-sm animate-fadeIn">
            <CheckCircle2 className="w-16 h-16 text-[#173D35] mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-bold text-[#202A2D] mb-2">
              Inquiry Successfully Received
            </h3>
            <p className="text-sm text-[#727A80] mb-6">
              Thank you, <strong className="text-[#202A2D]">{submittedInquiry.fullName}</strong>. Leyaqat Bhat and the North Gear team have logged your travel inquiry.
            </p>

            <div className="bg-white p-4 rounded-xl border border-[#E5E7EB] text-left text-xs space-y-2 mb-6 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-[#727A80]">Inquiry ID:</span>
                <span className="font-mono font-bold text-[#173D35]">{submittedInquiry.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#727A80]">Trip / Destination:</span>
                <span className="font-semibold text-[#202A2D]">{submittedInquiry.preferredDestination}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#727A80]">Travel Date:</span>
                <span className="font-semibold text-[#202A2D]">{submittedInquiry.travelDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#727A80]">Travelers:</span>
                <span className="font-semibold text-[#202A2D]">{submittedInquiry.travelerCount}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={getWhatsAppLink(
                  BRAND.contacts.phones[0].cleanDigits,
                  buildInquiryWhatsAppMessage(submittedInquiry)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant Chat on WhatsApp</span>
              </a>

              <button
                onClick={() => setSubmittedInquiry(null)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#E5E7EB] hover:bg-white text-xs font-semibold text-[#202A2D] transition-colors cursor-pointer"
              >
                Plan Another Trip
              </button>
            </div>
          </div>
        ) : (
          /* Main Inquiry Form */
          <div className="bg-[#F8F7F3] rounded-3xl p-6 sm:p-10 border border-[#E5E7EB] shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="website_url_check"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#202A2D] focus:outline-none focus:ring-2 focus:ring-[#A85D32] ${
                      errors.fullName ? 'border-red-500' : 'border-[#E5E7EB]'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="inquiry-phone" className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                    Phone Number (WhatsApp Preferred) *
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#202A2D] focus:outline-none focus:ring-2 focus:ring-[#A85D32] ${
                      errors.phone ? 'border-red-500' : 'border-[#E5E7EB]'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Email Address */}
                <div>
                  <label htmlFor="inquiry-email" className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#202A2D] focus:outline-none focus:ring-2 focus:ring-[#A85D32] ${
                      errors.email ? 'border-red-500' : 'border-[#E5E7EB]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                {/* Preferred Destination */}
                <div>
                  <label htmlFor="inquiry-dest" className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                    Primary Destination *
                  </label>
                  <select
                    id="inquiry-dest"
                    value={preferredDestination}
                    onChange={(e) => setPreferredDestination(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E5E7EB] text-sm text-[#202A2D] focus:outline-none focus:ring-2 focus:ring-[#A85D32]"
                  >
                    <option value="Classic Kashmir 5-Day Circuit">Classic Kashmir (5-Day Circuit)</option>
                    {DESTINATIONS.map((dest) => (
                      <option key={dest.id} value={dest.name}>
                        {dest.name}
                      </option>
                    ))}
                    <option value="Custom Complete Kashmir Circuit">Full Valley Circuit (All Places)</option>
                  </select>
                </div>

                {/* Estimated Travel Date */}
                <div>
                  <label htmlFor="inquiry-date" className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                    Estimated Travel Date *
                  </label>
                  <input
                    id="inquiry-date"
                    type="date"
                    min={todayStr}
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-[#202A2D] focus:outline-none focus:ring-2 focus:ring-[#A85D32] ${
                      errors.travelDate ? 'border-red-500' : 'border-[#E5E7EB]'
                    }`}
                  />
                  {errors.travelDate && <p className="text-xs text-red-600 mt-1">{errors.travelDate}</p>}
                </div>
              </div>

              {/* Number of Travelers */}
              <div>
                <label className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                  Number of Travelers
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {travelerOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTravelerCount(opt)}
                      className={`py-3 px-3 rounded-xl text-xs font-medium text-center border transition-all ${
                        travelerCount === opt
                          ? 'border-[#173D35] bg-[#173D35] text-white shadow-sm'
                          : 'border-[#E5E7EB] bg-white text-[#202A2D] hover:border-gray-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Travel Preferences */}
              <div>
                <label className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                  Trip Interests & Preferences
                </label>
                <div className="flex flex-wrap gap-2">
                  {preferenceOptions.map((pref) => {
                    const isSelected = preferences.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => togglePreference(pref)}
                        className={`text-xs px-3.5 py-2 rounded-lg border font-medium transition-colors ${
                          isSelected
                            ? 'bg-[#A85D32] border-[#A85D32] text-white'
                            : 'bg-white border-[#E5E7EB] text-[#727A80] hover:text-[#202A2D]'
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label htmlFor="inquiry-message" className="block text-xs font-bold text-[#202A2D] uppercase tracking-wider mb-2">
                  Specific Requests, Hotel Preferences or Questions
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about special occasions (honeymoon, anniversary), dietary preferences, or specific places you wish to include..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#E5E7EB] text-sm text-[#202A2D] focus:outline-none focus:ring-2 focus:ring-[#A85D32]"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#A85D32] hover:bg-[#8C4922] text-white font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-5 h-5" />
                  <span>Request Custom Itinerary & Quote</span>
                </button>
                <p className="text-center text-xs text-[#727A80] mt-3">
                  Direct local coordination by Leyaqat Bhat · No spam guarantee
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
