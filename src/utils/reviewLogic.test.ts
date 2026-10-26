import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateAverageRating, validateReviewInput } from './reviewLogic';
import { CustomerReview } from '../types';

test('calculateAverageRating returns 0 when no reviews exist', () => {
  const result = calculateAverageRating([]);
  assert.equal(result.average, 0);
  assert.equal(result.count, 0);
});

test('calculateAverageRating returns 0 when only pending/rejected reviews exist', () => {
  const reviews: CustomerReview[] = [
    {
      id: '1',
      name: 'Aamir',
      rating: 5,
      destination: 'Gulmarg',
      message: 'Great trip with North Gear.',
      date: '2026-03-10',
      status: 'pending'
    },
    {
      id: '2',
      name: 'Farooq',
      rating: 1,
      destination: 'Srinagar',
      message: 'Spam comment here.',
      date: '2026-03-11',
      status: 'rejected'
    }
  ];
  const result = calculateAverageRating(reviews);
  assert.equal(result.average, 0);
  assert.equal(result.count, 0);
});

test('calculateAverageRating accurately computes arithmetic mean of approved reviews only', () => {
  const reviews: CustomerReview[] = [
    {
      id: '1',
      name: 'Pooja',
      rating: 5,
      destination: 'Pahalgam',
      message: 'The Lidder valley views were enchanting!',
      date: '2026-04-12',
      status: 'approved'
    },
    {
      id: '2',
      name: 'Rohan',
      rating: 4,
      destination: 'Gulmarg',
      message: 'Snow skiing was memorable.',
      date: '2026-04-15',
      status: 'approved'
    },
    {
      id: '3',
      name: 'Pending User',
      rating: 1,
      destination: 'Srinagar',
      message: 'Not approved yet.',
      date: '2026-04-16',
      status: 'pending'
    }
  ];
  const result = calculateAverageRating(reviews);
  assert.equal(result.count, 2);
  assert.equal(result.average, 4.5);
});

test('validateReviewInput catches missing fields and honeypot spam', () => {
  // Honeypot spam test
  const spam = validateReviewInput({
    name: 'Bot',
    rating: 5,
    destination: 'Gulmarg',
    message: 'Valid length text here',
    honeypot: 'http://spam.ru'
  });
  assert.equal(spam.valid, false);
  assert.equal(spam.error, 'Spam detected.');

  // Short message test
  const shortMsg = validateReviewInput({
    name: 'Zaid',
    rating: 5,
    destination: 'Srinagar',
    message: 'Too short'
  });
  assert.equal(shortMsg.valid, false);

  // Valid submission test
  const valid = validateReviewInput({
    name: 'Zaid Khan',
    rating: 5,
    destination: 'Gurez Valley',
    message: 'Authentic local guidance across Gurez valley. Truly unforgettable.'
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.error, undefined);
});
