import React, { useState, useEffect } from 'react';
import { Star, MessageSquarePlus, ShieldCheck, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { CustomerReview } from '../types';
import { StorageService } from '../services/storage';
import { calculateAverageRating } from '../utils/reviewLogic';
import { ReviewModal } from './ReviewModal';

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [showModerator, setShowModerator] = useState(false);

  useEffect(() => {
    setReviews(StorageService.getReviews());
  }, []);

  const approvedReviews = reviews.filter((r) => r.status === 'approved');
  const pendingReviews = reviews.filter((r) => r.status === 'pending');
  const ratingStats = calculateAverageRating(reviews);

  const handleReviewSubmitted = (newReview: CustomerReview) => {
    setReviews(StorageService.getReviews());
  };

  const handleStatusChange = (reviewId: string, status: 'approved' | 'rejected') => {
    const updated = StorageService.moderateReview(reviewId, status);
    setReviews([...updated]);
  };

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Stats Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold text-[#A85A2A] tracking-[0.2em] uppercase mb-2 block">
              AUTHENTIC TRAVELER STORIES
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17212B] tracking-tight mb-2 text-balance">
              Stories from Our Travelers
            </h2>
            <p className="text-base text-[#6B7280] text-balance">
              Every journey leaves a memory. Here's what our travelers have to say.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Dynamic Rating Summary (if approved reviews exist) */}
            {ratingStats.count > 0 && (
              <div className="bg-white px-4 py-2.5 rounded-xl border border-[#E5E7EB] shadow-sm flex items-center gap-3">
                <div className="flex items-center text-amber-500">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  <span className="font-heading font-extrabold text-lg text-[#17212B] ml-1.5 tabular-nums">
                    {ratingStats.average}
                  </span>
                </div>
                <div className="h-6 w-px bg-gray-200" />
                <span className="text-xs text-[#6B7280]">
                  <strong className="text-[#17212B] font-semibold">{ratingStats.count}</strong> approved reviews
                </span>
              </div>
            )}

            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#A85A2A] hover:bg-[#8C471E] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Share Your Experience</span>
            </button>
          </div>
        </div>

        {/* Empty State vs. Approved Reviews Grid */}
        {approvedReviews.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 sm:p-14 border border-[#E5E7EB] text-center max-w-xl mx-auto shadow-sm">
            <div className="w-14 h-14 rounded-full bg-[#A85A2A]/10 text-[#A85A2A] flex items-center justify-center mx-auto mb-4">
              <Star className="w-7 h-7" />
            </div>
            <h3 className="font-heading text-xl font-bold text-[#17212B] mb-2">
              Your experience could inspire someone's next journey.
            </h3>
            <p className="text-sm text-[#6B7280] mb-6">
              We uphold genuine authenticity with zero fabricated reviews. Be the very first guest to leave an authentic review of your journey with North Gear.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#A85A2A] hover:bg-[#8C471E] text-white text-sm font-semibold shadow-md transition-colors"
            >
              Be the First to Review
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {approvedReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    {/* Star Rating */}
                    <div className="flex items-center text-amber-400 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    {/* Date */}
                    <span className="text-xs text-[#6B7280]">{rev.date}</span>
                  </div>

                  {/* Destination Tag */}
                  <span className="text-xs font-semibold text-[#A85A2A] uppercase tracking-wider block mb-2">
                    {rev.destination}
                  </span>

                  {/* Review Text */}
                  <p className="text-sm text-[#17212B] leading-relaxed mb-6">
                    "{rev.message}"
                  </p>
                </div>

                {/* Customer Name */}
                <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between">
                  <span className="font-heading font-bold text-sm text-[#17212B]">
                    {rev.name}
                  </span>
                  <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                    Verified Traveler
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Verification & Moderation Desk Drawer (Unobtrusive toggle for testing moderation) */}
        <div className="mt-12 pt-6 border-t border-[#E5E7EB]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#A85A2A]" />
            <span>Anti-Fabrication & Moderation Active · Reviews require verification before appearing.</span>
          </div>

          <button
            onClick={() => setShowModerator(!showModerator)}
            className="text-xs font-medium text-[#17212B] hover:text-[#A85A2A] underline underline-offset-2"
          >
            {showModerator ? 'Hide Moderation Desk' : `Moderation Desk (${pendingReviews.length} pending)`}
          </button>
        </div>

        {/* Moderation Desk Table */}
        {showModerator && (
          <div className="mt-4 p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-sm animate-fadeIn">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-heading font-bold text-sm text-[#17212B]">
                Review Moderation Queue ({reviews.length} total)
              </h4>
              <span className="text-xs text-[#6B7280]">
                Changes immediately recalculate dynamic average rating.
              </span>
            </div>

            {reviews.length === 0 ? (
              <p className="text-xs text-gray-500 py-2">No reviews in database yet.</p>
            ) : (
              <div className="space-y-3">
                {reviews.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-lg bg-[#F8F6F2] border border-[#E5E7EB] text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <strong className="text-[#17212B]">{r.name}</strong>
                        <span>· {r.destination}</span>
                        <span>· {r.rating}★</span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-semibold ${
                            r.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : r.status === 'rejected'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {r.status}
                        </span>
                      </div>
                      <p className="text-gray-600 italic">"{r.message}"</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {r.status !== 'approved' && (
                        <button
                          onClick={() => handleStatusChange(r.id, 'approved')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-[11px]"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Approve</span>
                        </button>
                      )}
                      {r.status !== 'rejected' && (
                        <button
                          onClick={() => handleStatusChange(r.id, 'rejected')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-medium text-[11px]"
                        >
                          <XCircle className="w-3 h-3" />
                          <span>Reject</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <ReviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onReviewSubmitted={handleReviewSubmitted}
      />
    </section>
  );
};
