export interface TourPackage {
  id: string;
  name: string;
  category: 'Popular' | 'Luxury' | 'Family' | 'Honeymoon';
  duration: string;
  days: number;
  nights: number;
  destinations: string[];
  pricingType: string;
  priceNote: string;
  image: string;
  description: string;
  inclusions: string[];
  itinerarySummary: string[];
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'delux-kashmir',
    name: 'Delux Kashmir Package',
    category: 'Popular',
    duration: '4 Nights & 5 Days',
    days: 5,
    nights: 4,
    destinations: ['Srinagar', 'Gulmarg', 'Pahalgam'],
    pricingType: 'Custom Quote on Request',
    priceNote: 'Personalized private cab, verified stays & custom itinerary',
    image: '/src/assets/images/dest_dal_lake_1792947072214.jpg',
    description:
      'Experience the signature highlights of Kashmir with luxurious houseboat accommodations, romantic Dal Lake Shikara ride, alpine gondola views, and Lidder river pine walks.',
    inclusions: [
      'Private dedicated sedan with local Kashmiri chauffeur',
      '2 Nights in Srinagar (1 Luxury Houseboat + 1 Boutique Hotel)',
      '1 Night in Gulmarg Alpine Resort',
      '1 Night in Pahalgam Riverfront Resort',
      'Daily authentic breakfast & multi-course dinner',
      'Complimentary 1-hour sunset Shikara ride on Dal Lake',
      'All toll taxes, parking, driver allowances & fuel'
    ],
    itinerarySummary: [
      'Day 1: Arrival & Sunset Dal Lake Shikara Ride',
      'Day 2: Mughal Gardens & Gulmarg Mountain Transfer',
      'Day 3: Gulmarg Gondola Experience & Journey to Pahalgam',
      'Day 4: Pahalgam Lidder River, Betaab Valley & Aru Exploration',
      'Day 5: Souvenir Market & Srinagar Airport Farewell'
    ]
  },
  {
    id: 'premium-alpine',
    name: 'Premium Alpine Journey',
    category: 'Luxury',
    duration: '5 Nights & 6 Days',
    days: 6,
    nights: 5,
    destinations: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonamarg'],
    pricingType: 'Custom Quote on Request',
    priceNote: 'Tailored for luxury resorts, private SUV & gourmet dining',
    image: '/src/assets/images/dest_gulmarg_snow_1792947072557.jpg',
    description:
      'Elevated comfort and exclusive services covering the golden quad of Kashmir: Srinagar, the Apharwat peaks of Gulmarg, Lidder pine valley, and the glaciers of Sonamarg.',
    inclusions: [
      'Chauffeured luxury SUV (Innova / Crysta)',
      'Premium 4-star mountain lodge stays throughout',
      'Traditional Kashmiri Wazwan feast tasting',
      'Thajiwas Glacier pony trail assistance in Sonamarg',
      'Gondola Phase 1 & 2 pre-booking coordination',
      'Daily gourmet breakfast and chef-crafted dinner',
      '24/7 dedicated local concierge support'
    ],
    itinerarySummary: [
      'Day 1: Srinagar Arrival & Private Houseboat Welcome',
      'Day 2: Sonamarg Glacier & Sindh River Excursion',
      'Day 3: Transfer to Gulmarg & Apharwat Snowline',
      'Day 4: Scenic Drive to Pahalgam & Lidder Meadow Walk',
      'Day 5: Betaab Valley, Chandanwari & Local Craft Tour',
      'Day 6: Srinagar Airport Drop with Kashmiri Saffron Gift'
    ]
  },
  {
    id: 'family-meadow',
    name: 'Family Meadow & Valley Tour',
    category: 'Family',
    duration: '4 Nights & 5 Days',
    days: 5,
    nights: 4,
    destinations: ['Srinagar', 'Doodhpathri', 'Gulmarg', 'Pahalgam'],
    pricingType: 'Custom Quote on Request',
    priceNote: 'Customized for family size, child amenities & spacious vehicle',
    image: '/src/assets/images/dest_doodhpathri_meadow_1792947130327.jpg',
    description:
      'Create lasting memories with family-friendly accommodations, relaxed travel pacing, gentle meadow strolls, safe streamside picnics, and activities designed for all age groups.',
    inclusions: [
      'Spacious family tempo traveler / Innova',
      'Family interconnecting rooms in child-friendly hotels',
      'Doodhpathri streamside picnic with traditional Kahwa tea',
      'Kids-friendly meadow activities & pony ride guidance',
      'Full breakfast and family dinner buffet daily',
      'Dal Lake Shikara boat ride for entire family',
      'Zero hidden charges with experienced family chauffeur'
    ],
    itinerarySummary: [
      'Day 1: Srinagar Welcome & Dal Lake Floating Market',
      'Day 2: Day Trip to Doodhpathri Green Valley',
      'Day 3: Gulmarg Meadow Cable Car & Snow Play',
      'Day 4: Pahalgam Valley & Baisaran Pine Woods',
      'Day 5: Srinagar Craft Emporium & Airport Transfer'
    ]
  },
  {
    id: 'honeymoon-romantic',
    name: 'Romantic Honeymoon Special',
    category: 'Honeymoon',
    duration: '5 Nights & 6 Days',
    days: 6,
    nights: 5,
    destinations: ['Srinagar', 'Gulmarg', 'Pahalgam'],
    pricingType: 'Custom Quote on Request',
    priceNote: 'Private couple celebrations, candlelight dinner & scenic stays',
    image: '/src/assets/images/dest_pahalgam_valley_1792947073074.jpg',
    description:
      'Intimate moments in paradise with luxury candlelit dinners, lakefront views, flower-decorated rooms, private scenic photo stopovers, and seamless mountain journeys.',
    inclusions: [
      'Private luxury sedan exclusively for couple',
      'Romantic floral bed decoration on arrival night',
      'Private candlelit dinner on Dal Lake houseboat',
      'Deluxe mountain-view rooms in Gulmarg & Pahalgam',
      'Complimentary honeymoon cake & Kashmiri dry fruit box',
      'Scenic photography stops at hidden mountain viewpoints',
      'Full breakfast & dinner plan throughout'
    ],
    itinerarySummary: [
      'Day 1: Srinagar Sunset Shikara & Houseboat Candlelight Dinner',
      'Day 2: Mughal Gardens & Journey to Romantic Pahalgam',
      'Day 3: Private Meadow Picnics in Betaab Valley & Aru',
      'Day 4: Pahalgam to Gulmarg Snow Paradise',
      'Day 5: Gondola Alpine Ride & Cosy Mountain Evening',
      'Day 6: Sweet Farewells at Srinagar Airport'
    ]
  }
];
