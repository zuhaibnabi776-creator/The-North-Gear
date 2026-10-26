import { CustomerReview } from '../types';

export interface RatingStats {
  average: number;
  count: number;
}

/**
 * Calculates average rating and count strictly from approved customer reviews.
 * Returns 0 if no approved reviews exist (anti-fabrication rule).
 */
export function calculateAverageRating(reviews: CustomerReview[]): RatingStats {
  const approved = reviews.filter((r) => r.status === 'approved');
  if (approved.length === 0) {
    return { average: 0, count: 0 };
  }

  const sum = approved.reduce((acc, curr) => acc + curr.rating, 0);
  const average = Math.round((sum / approved.length) * 10) / 10;
  return { average, count: approved.length };
}

export interface ReviewValidationResult {
  valid: boolean;
  error?: string;
}

export interface ReviewInput {
  name: string;
  rating: number;
  destination: string;
  message: string;
  honeypot?: string;
}

/**
 * Validates review submission inputs with spam protection.
 */
export function validateReviewInput(input: ReviewInput): ReviewValidationResult {
  // Honeypot check for bots
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { valid: false, error: 'Spam detected.' };
  }

  if (!input.name || input.name.trim().length < 2) {
    return { valid: false, error: 'Please provide your full name (minimum 2 characters).' };
  }

  if (!input.rating || input.rating < 1 || input.rating > 5) {
    return { valid: false, error: 'Please select a star rating between 1 and 5.' };
  }

  if (!input.destination || input.destination.trim().length === 0) {
    return { valid: false, error: 'Please choose the destination you visited.' };
  }

  if (!input.message || input.message.trim().length < 10) {
    return { valid: false, error: 'Please write a review message of at least 10 characters.' };
  }

  if (input.message.trim().length > 1500) {
    return { valid: false, error: 'Review message cannot exceed 1500 characters.' };
  }

  return { valid: true };
}
