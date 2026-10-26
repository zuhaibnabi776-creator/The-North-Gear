import React from 'react';
import { Mail, Phone, Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND, getWhatsAppLink } from '../data/brand';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#A85A2A] tracking-[0.2em] uppercase mb-2 block">
            DIRECT COMMUNICATION
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17212B] tracking-tight mb-4 text-balance">
            Get in Touch
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] text-balance">
            Connect directly with {BRAND.name}. Whether you have questions regarding road conditions, season timing, or custom trails, we are here.
          </p>
        </div>

        {/* Contact Cards Grid (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Primary Phone */}
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm hover:border-[#A85A2A]/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#A85A2A]/10 text-[#A85A2A] flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#A85A2A] uppercase tracking-wider block mb-1">
                Primary Helpline
              </span>
              <h3 className="font-heading font-bold text-lg text-[#17212B] mb-2">
                Phone Call
              </h3>
              <p className="text-xs text-[#6B7280] mb-4">
                Available daily for trip planning and valley advice.
              </p>
            </div>
            <div className="space-y-1.5 pt-4 border-t border-[#E5E7EB]">
              <a
                href={`tel:${BRAND.contacts.phones[0].raw}`}
                className="text-sm font-semibold text-[#17212B] hover:text-[#A85A2A] block transition-colors"
              >
                {BRAND.contacts.phones[0].display}
              </a>
              <span className="text-[11px] text-gray-500 block">Click to call immediately</span>
            </div>
          </div>

          {/* Card 2: Direct Support Phone */}
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm hover:border-[#A85A2A]/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#A85A2A]/10 text-[#A85A2A] flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#A85A2A] uppercase tracking-wider block mb-1">
                Direct Line
              </span>
              <h3 className="font-heading font-bold text-lg text-[#17212B] mb-2">
                Secondary Helpline
              </h3>
              <p className="text-xs text-[#6B7280] mb-4">
                Alternate line for ongoing travelers and quick bookings.
              </p>
            </div>
            <div className="space-y-1.5 pt-4 border-t border-[#E5E7EB]">
              <a
                href={`tel:${BRAND.contacts.phones[1].raw}`}
                className="text-sm font-semibold text-[#17212B] hover:text-[#A85A2A] block transition-colors"
              >
                {BRAND.contacts.phones[1].display}
              </a>
              <span className="text-[11px] text-gray-500 block">Click to call immediately</span>
            </div>
          </div>

          {/* Card 3: WhatsApp Chat */}
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm hover:border-[#A85A2A]/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                Instant Chat
              </span>
              <h3 className="font-heading font-bold text-lg text-[#17212B] mb-2">
                WhatsApp Messaging
              </h3>
              <p className="text-xs text-[#6B7280] mb-4">
                Send a message for itinerary sharing and instant quotes.
              </p>
            </div>
            <div className="space-y-2 pt-4 border-t border-[#E5E7EB]">
              <a
                href={getWhatsAppLink(BRAND.contacts.phones[0].cleanDigits, 'Hi North Gear, I would like to plan a Kashmir trip.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <span>Chat (+91 7780880409)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={getWhatsAppLink(BRAND.contacts.phones[1].cleanDigits, 'Hi North Gear, I would like to plan a Kashmir trip.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 block"
              >
                <span>Chat (+91 8899660516)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 4: Official Email */}
          <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm hover:border-[#A85A2A]/40 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#A85A2A]/10 text-[#A85A2A] flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-[#A85A2A] uppercase tracking-wider block mb-1">
                Written Inquiries
              </span>
              <h3 className="font-heading font-bold text-lg text-[#17212B] mb-2">
                Email Us
              </h3>
              <p className="text-xs text-[#6B7280] mb-4">
                Formal trip briefs, custom corporate packages, or notes.
              </p>
            </div>
            <div className="space-y-1.5 pt-4 border-t border-[#E5E7EB]">
              <a
                href={`mailto:${BRAND.contacts.email}`}
                className="text-xs sm:text-sm font-semibold text-[#17212B] hover:text-[#A85A2A] block transition-colors break-all"
              >
                {BRAND.contacts.email}
              </a>
              <span className="text-[11px] text-gray-500 block">Opens your email client</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
