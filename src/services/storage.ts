import { CustomerReview, TravelInquiry, ReviewStatus, VehicleInquiry } from '../types';

const STORAGE_KEYS = {
  REVIEWS: 'north_gear_reviews_v1',
  INQUIRIES: 'north_gear_inquiries_v1',
  VEHICLE_INQUIRIES: 'north_gear_vehicle_inquiries_v1'
};

export const StorageService = {
  getReviews(): CustomerReview[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REVIEWS);
      if (!data) return [];
      return JSON.parse(data) as CustomerReview[];
    } catch {
      return [];
    }
  },

  getApprovedReviews(): CustomerReview[] {
    return this.getReviews().filter((r) => r.status === 'approved');
  },

  saveReview(review: Omit<CustomerReview, 'id' | 'status' | 'date'>): CustomerReview {
    const reviews = this.getReviews();
    const newReview: CustomerReview = {
      ...review,
      id: 'rev_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      date: new Date().toISOString().slice(0, 10),
      status: 'pending' // Enforces moderation before becoming public
    };

    reviews.unshift(newReview);
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch (e) {
      console.warn('Failed to persist review in localStorage', e);
    }

    return newReview;
  },

  moderateReview(reviewId: string, newStatus: ReviewStatus): CustomerReview[] {
    const reviews = this.getReviews().map((rev) => {
      if (rev.id === reviewId) {
        return { ...rev, status: newStatus };
      }
      return rev;
    });

    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch (e) {
      console.warn('Failed to update review status', e);
    }

    return reviews;
  },

  getInquiries(): TravelInquiry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
      if (!data) return [];
      return JSON.parse(data) as TravelInquiry[];
    } catch {
      return [];
    }
  },

  saveInquiry(inquiry: TravelInquiry): void {
    const inquiries = this.getInquiries();
    inquiries.unshift(inquiry);
    try {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    } catch (e) {
      console.warn('Failed to persist inquiry', e);
    }
  },

  getVehicleInquiries(): VehicleInquiry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.VEHICLE_INQUIRIES);
      if (!data) return [];
      return JSON.parse(data) as VehicleInquiry[];
    } catch {
      return [];
    }
  },

  saveVehicleInquiry(inquiry: VehicleInquiry): void {
    const inquiries = this.getVehicleInquiries();
    inquiries.unshift(inquiry);
    try {
      localStorage.setItem(STORAGE_KEYS.VEHICLE_INQUIRIES, JSON.stringify(inquiries));
    } catch (e) {
      console.warn('Failed to persist vehicle inquiry', e);
    }
  }
};

