import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ArrowUp, Sparkles } from 'lucide-react';
import { BRAND, getWhatsAppLink } from '../data/brand';

interface FloatingContactProps {
  onOpenQuote: () => void;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({ onOpenQuote }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Floating Actions (bottom-right) */}
      <aside aria-label="Quick contact actions" className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 pointer-events-none">
        {/* Back to Top Button */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="pointer-events-auto p-3 rounded-full bg-white hover:bg-gray-100 text-[#202A2D] shadow-lg border border-[#E5E7EB] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#A85D32] cursor-pointer"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-5 h-5 text-[#A85D32]" />
          </button>
        )}

        {/* Floating WhatsApp Bubble */}
        <a
          href={getWhatsAppLink(
            BRAND.contacts.phones[0].cleanDigits,
            'Hello North Gear by Leyaqat Bhat, I would like to plan a Kashmir trip.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm shadow-xl hover:shadow-2xl transition-all duration-200 hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Chat on WhatsApp</span>
        </a>
      </aside>

      {/* Mobile Bottom Contact Bar (strictly for screens < md) */}
      <nav
        aria-label="Mobile quick actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] px-2.5 sm:px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-2xl w-full max-w-full box-border"
      >
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 max-w-md mx-auto items-center w-full">
          {/* Call button */}
          <a
            href={`tel:${BRAND.contacts.phones[0].raw}`}
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-[#202A2D] active:bg-gray-100 transition-colors min-h-[44px] min-w-0"
          >
            <Phone className="w-4 h-4 text-[#173D35] mb-0.5 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold truncate w-full text-center">Call</span>
          </a>

          {/* WhatsApp button */}
          <a
            href={getWhatsAppLink(
              BRAND.contacts.phones[0].cleanDigits,
              'Hi North Gear, I would like to plan a Kashmir holiday.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl text-emerald-700 active:bg-emerald-50 transition-colors min-h-[44px] min-w-0"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] mb-0.5 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-semibold truncate w-full text-center">WhatsApp</span>
          </a>

          {/* Get a Quote button */}
          <button
            onClick={onOpenQuote}
            className="flex flex-col items-center justify-center py-1.5 px-1.5 rounded-xl bg-[#A85D32] text-white active:bg-[#8C4922] transition-colors shadow-sm cursor-pointer min-h-[44px] min-w-0"
          >
            <Sparkles className="w-4 h-4 mb-0.5 shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-bold truncate w-full text-center">Get a Quote</span>
          </button>
        </div>
      </nav>

    </>
  );
};
