import { TravelExperience } from '../types';
import { IMAGES } from '../assets/images';

export const EXPERIENCES: TravelExperience[] = [
  {
    id: 'mountain-adventures',
    title: 'Mountain Adventures',
    description: 'Discover breathtaking mountain scenery and exciting outdoor experiences across high-altitude Himalayan passes, glaciers, and snowy peaks.',
    image: IMAGES.destGulmargSnow,
    highlights: ['Apharwat mountain expeditions in Gulmarg', 'Thajiwas glacier trekking in Sonamarg', 'Remote high-altitude valley exploration in Gurez'],
    vibe: 'Invigorating & Bold'
  },
  {
    id: 'shikara-experiences',
    title: 'Lakeside Shikara Experiences',
    description: 'Glide quietly across Dal and Nigeen Lakes in hand-carved cedarwood Shikaras, witnessing floating lotus gardens, mountain reflections, and heritage houseboats.',
    image: IMAGES.destDalLake,
    highlights: ['Sunset and dawn Shikara cruises', 'Floating flower and vegetable markets', 'Romantic stays in heritage houseboats'],
    vibe: 'Peaceful & Timeless'
  },
  {
    id: 'scenic-meadows',
    title: 'Scenic Meadows',
    description: 'Breathe in the alpine air of Kashmir’s renowned grasslands — from the milk streams of Doodhpathri to the quiet pine glades of Yusmarg.',
    image: IMAGES.destDoodhpathriMeadow,
    highlights: ['Rolling emerald slopes of Doodhpathri', 'Quiet pine forest trails of Yusmarg', 'Mountain stream walks and wild trout spotting'],
    vibe: 'Serene & Pure'
  },
  {
    id: 'snow-experiences',
    title: 'Snow Experiences',
    description: 'Embrace a true winter wonderland with deep powder snow, high-altitude cable car ascents, snow sledging, and cozy fireside evenings.',
    image: IMAGES.destSonamargGlacier,
    highlights: ['World-class skiing slopes in Gulmarg', 'Apharwat Peak Gondola Phase 2 snowline', 'Thajiwas glacier sledging & winter treks'],
    vibe: 'Crisp & Exhilarating'
  },
  {
    id: 'cultural-experiences',
    title: 'Cultural Experiences',
    description: 'Discover centuries of Kashmiri heritage, architectural traditions, woodcarving workshops, fragrant spice markets, and warm valley hospitality.',
    image: IMAGES.destMughalGardens,
    highlights: ['Royal terraced Mughal Gardens of Emperor Jahangir', 'Historic downtown Srinagar artisan wood & Pashmina trails', 'Traditional Kashmiri Wazwan feast & Saffron Kahwa'],
    vibe: 'Authentic & Enriching'
  },
  {
    id: 'family-holidays',
    title: 'Family Holidays',
    description: 'Carefree, memorable holidays with family-friendly accommodation, gentle activity pacing, safe mountain picnics, and dedicated local chauffeurs.',
    image: IMAGES.destPahalgamValley,
    highlights: ['Spacious chauffeured transport across the valley', 'Gentle pony trails and river picnics in Pahalgam', 'Safe, handpicked family-tested boutique resorts'],
    vibe: 'Comfortable & Caring'
  }
];
