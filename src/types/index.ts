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

export type VehicleCategory = 'hatchbacks' | 'compact-suv' | 'midsize-suv' | 'large-suv';

export interface RentalVehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  categoryLabel: string;
  seats: number;
  luggage: string;
  fuelType: string;
  transmission: string;
  ac: boolean;
  terrainRating: string;
  image: string;
  tagline: string;
  idealFor: string;
  features: string[];
  recommendedRoutes: string[];
  groundClearance?: string;
}

export interface VehicleInquiry {
  id: string;
  vehicleId: string;
  vehicleName: string;
  fullName: string;
  phone: string;
  email?: string;
  serviceType: 'sightseeing' | 'airport' | 'outstation';
  pickupDate: string;
  dropDate?: string;
  pickupLocation: string;
  destinations: string;
  driverOption: 'with-chauffeur' | 'self-drive';
  specialRequests?: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'confirmed';
}
