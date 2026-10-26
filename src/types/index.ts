export interface Destination {
  id: string;
  name: string;
  shortDescription: string;
  detailedOverview: string;
  image: string;
  distanceFromSrinagar?: string;
  altitude?: string;
  idealDuration?: string;
  bestSeason?: string;
  category: 'valleys' | 'alpine' | 'lakes' | 'heritage';
  keyAttractions: string[];
}

export interface TravelExperience {
  id: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
  vibe: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'valleys' | 'alpine' | 'lakes' | 'heritage';
  image: string;
}

export type ReviewStatus = 'approved' | 'pending' | 'rejected';

export interface CustomerReview {
  id: string;
  name: string;
  rating: number; // 1 to 5
  destination: string;
  message: string;
  date: string;
  status: ReviewStatus;
}

export interface TravelInquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  preferredDestination: string;
  travelDate: string;
  travelerCount: string;
  preferences: string[];
  message?: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'confirmed';
}
