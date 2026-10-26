import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInquiryInput, generateInquiryReference, buildInquiryWhatsAppMessage } from './inquiryLogic';

test('validateInquiryInput enforces email, phone, and required fields', () => {
  const invalid = validateInquiryInput({
    fullName: '',
    phone: '123',
    email: 'bad-email',
    preferredDestination: '',
    travelDate: '',
    travelerCount: '',
    preferences: []
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.preferredDestination);
  assert.ok(invalid.errors.travelDate);
  assert.ok(invalid.errors.travelerCount);

  const valid = validateInquiryInput({
    fullName: 'Sara Sharma',
    phone: '+91 9876543210',
    email: 'sara@example.com',
    preferredDestination: 'Gulmarg',
    travelDate: '2026-12-20',
    travelerCount: 'Couple (2)',
    preferences: ['Snow & Alpine', 'Luxury Stays']
  });

  assert.equal(valid.valid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('generateInquiryReference generates unique structured codes', () => {
  const ref1 = generateInquiryReference('Gulmarg');
  const ref2 = generateInquiryReference('Sonamarg');

  assert.match(ref1, /^NG-GUL-\d{6}-\d{4}$/);
  assert.match(ref2, /^NG-SON-\d{6}-\d{4}$/);
});

test('buildInquiryWhatsAppMessage formats message with all details', () => {
  const message = buildInquiryWhatsAppMessage({
    id: 'NG-GUL-261025-1234',
    fullName: 'Sara Sharma',
    phone: '+919876543210',
    email: 'sara@example.com',
    preferredDestination: 'Gulmarg',
    travelDate: '2026-12-20',
    travelerCount: 'Couple (2)',
    preferences: ['Snow & Alpine'],
    message: 'Looking for heated cottage and gondola pass support',
    createdAt: new Date().toISOString(),
    status: 'new'
  });

  assert.ok(message.includes('North Gear by Leyaqat Bhat'));
  assert.ok(message.includes('NG-GUL-261025-1234'));
  assert.ok(message.includes('Sara Sharma'));
  assert.ok(message.includes('Gulmarg'));
});
