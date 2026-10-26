import { TravelInquiry } from '../types';

export interface InquiryInput {
  fullName: string;
  phone: string;
  email: string;
  preferredDestination: string;
  travelDate: string;
  travelerCount: string;
  preferences: string[];
  message?: string;
  honeypot?: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryInput, string>>;
}

export function validateInquiryInput(input: InquiryInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryInput, string>> = {};

  if (input.honeypot && input.honeypot.trim().length > 0) {
    errors.honeypot = 'Automated submission rejected.';
    return { valid: false, errors };
  }

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  // Phone validation (at least 7 digits)
  const phoneClean = (input.phone || '').replace(/[^0-9]/g, '');
  if (phoneClean.length < 7 || phoneClean.length > 15) {
    errors.phone = 'Please provide a valid contact number (7-15 digits).';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || !emailRegex.test(input.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!input.preferredDestination || input.preferredDestination.trim().length === 0) {
    errors.preferredDestination = 'Please select a destination.';
  }

  if (!input.travelDate) {
    errors.travelDate = 'Please select your tentative travel date.';
  }

  if (!input.travelerCount) {
    errors.travelerCount = 'Please select the number of travelers.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function generateInquiryReference(destination: string): string {
  const cleanDest = destination.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'KAS');
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `NG-${cleanDest}-${dateStr}-${randomSuffix}`;
}

export function buildInquiryWhatsAppMessage(inquiry: TravelInquiry): string {
  return [
    `Hello North Gear by Leyaqat Bhat,`,
    ``,
    `I would like to inquire about planning a trip to Kashmir.`,
    ``,
    `• Reference: ${inquiry.id}`,
    `• Name: ${inquiry.fullName}`,
    `• Preferred Destination: ${inquiry.preferredDestination}`,
    `• Tentative Date: ${inquiry.travelDate}`,
    `• Travelers: ${inquiry.travelerCount}`,
    inquiry.preferences.length > 0 ? `• Preferences: ${inquiry.preferences.join(', ')}` : '',
    inquiry.message ? `• Note: ${inquiry.message}` : '',
    ``,
    `Please share details and help me curate this journey.`
  ].filter(Boolean).join('\n');
}
