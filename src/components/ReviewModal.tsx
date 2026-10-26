import React, { useState } from 'react';
import { X, Star, AlertCircle, CheckCircle2 } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { validateReviewInput } from '../utils/reviewLogic';
import { StorageService } from '../services/storage';
import { CustomerReview } from '../types';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReviewSubmitted: (newReview: CustomerReview) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  onReviewSubmitted
}) => {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [destination, setDestination] = useState('Gulmarg');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Anti-bot spam field
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateReviewInput({
      name,
      rating,
      destination,
      message,
      honeypot
    });

    if (!validation.valid) {
      setError(validation.error || 'Please fill in all required fields.');
      return;
    }

    const savedReview = StorageService.saveReview({
      name: name.trim(),
      rating,
      destination,
      message: message.trim()
    });

    setIsSuccess(true);
    onReviewSubmitted(savedReview);

    setTimeout(() => {
      setIsSuccess(false);
      setName('');
      setMessage('');
      setRating(5);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        className="relative bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E5E7EB]"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1 rounded-lg"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <span className="text-xs font-bold text-[#A85A2A] tracking-wider uppercase block mb-1">
            TRAVELER FEEDBACK
          </span>
          <h3 id="review-modal-title" className="font-heading text-2xl font-bold text-[#17212B]">
            Share Your Experience
          </h3>
          <p className="text-xs text-[#6B7280] mt-1">
            Help other travelers by sharing your genuine experience exploring Kashmir with North Gear.
          </p>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center flex flex-col items-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-3" />
            <h4 className="font-heading font-bold text-lg text-[#17212B]">Review Received!</h4>
            <p className="text-sm text-[#6B7280] max-w-sm mt-1">
              Thank you! In accordance with our anti-spam and authenticity policy, reviews are queued for verification and will appear once approved.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot field (hidden from real users) */}
            <input
              type="text"
              name="company_website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            {error && (
              <div className="flex items-center gap-2 p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* 1. Name */}
            <div>
              <label htmlFor="review-name" className="block text-xs font-semibold text-[#17212B] mb-1">
                Your Full Name *
              </label>
              <input
                id="review-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aamir Malik"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#A85A2A]"
              />
            </div>

            {/* 2. Interactive Star Rating (1–5) */}
            <div>
              <label className="block text-xs font-semibold text-[#17212B] mb-1">
                Star Rating (1 to 5) *
              </label>
              <div className="flex items-center gap-1.5 py-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 text-gray-300 hover:text-amber-400 focus:outline-none transition-colors"
                    aria-label={`Rate ${star} out of 5 stars`}
                  >
                    <Star
                      className={`w-7 h-7 ${
                        (hoverRating || rating) >= star
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-medium text-[#6B7280] ml-2">
                  {rating} of 5 stars
                </span>
              </div>
            </div>

            {/* 3. Destination Visited */}
            <div>
              <label htmlFor="review-dest" className="block text-xs font-semibold text-[#17212B] mb-1">
                Destination Visited *
              </label>
              <select
                id="review-dest"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#17212B] bg-white focus:outline-none focus:ring-2 focus:ring-[#A85A2A]"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
                <option value="Complete Kashmir Circuit">Complete Kashmir Circuit</option>
              </select>
            </div>

            {/* 4. Review Message */}
            <div>
              <label htmlFor="review-msg" className="block text-xs font-semibold text-[#17212B] mb-1">
                Review Message *
              </label>
              <textarea
                id="review-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your experience with our local guides, travel coordination, and hospitality..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E7EB] text-sm text-[#17212B] focus:outline-none focus:ring-2 focus:ring-[#A85A2A]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-lg bg-[#A85A2A] hover:bg-[#8C471E] text-white font-semibold text-sm shadow-md transition-colors"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
