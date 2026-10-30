import { GalleryItem } from '../types';
import { IMAGES } from '../assets/images';

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-dal-lake',
    title: 'Morning Reflections on Dal Lake',
    location: 'Srinagar, Kashmir',
    category: 'lakes',
    image: IMAGES.destDalLake
  },
  {
    id: 'gal-gulmarg-snow',
    title: 'Deep Winter Snows of Apharwat',
    location: 'Gulmarg, Kashmir',
    category: 'alpine',
    image: IMAGES.destGulmargSnow
  },
  {
    id: 'gal-pahalgam-river',
    title: 'Turquoise Waters of the Lidder River',
    location: 'Pahalgam, Kashmir',
    category: 'valleys',
    image: IMAGES.destPahalgamValley
  },
  {
    id: 'gal-sonamarg-glacier',
    title: 'Himalayan Ridge & Thajiwas Glacier',
    location: 'Sonamarg, Kashmir',
    category: 'alpine',
    image: IMAGES.destSonamargGlacier
  },
  {
    id: 'gal-doodhpathri-brook',
    title: 'Verdant Meadow & Shaliganga Stream',
    location: 'Doodhpathri, Kashmir',
    category: 'valleys',
    image: IMAGES.destDoodhpathriMeadow
  },
  {
    id: 'gal-gurez-valley',
    title: 'Habba Khatoon Peak over Kishanganga River',
    location: 'Gurez Valley, Kashmir',
    category: 'alpine',
    image: IMAGES.destGurezValley
  },
  {
    id: 'gal-mughal-gardens',
    title: 'Historic Water Terraces and Autumn Chinars',
    location: 'Nishat Bagh, Srinagar',
    category: 'heritage',
    image: IMAGES.destMughalGardens
  },
  {
    id: 'gal-aharbal-falls',
    title: 'The Cascading Niagara of Kashmir',
    location: 'Aharbal Waterfall, Kashmir',
    category: 'valleys',
    image: IMAGES.destAharbalWaterfall
  },
  {
    id: 'gal-yusmarg-meadow',
    title: 'Pristine Pine Wilderness and Wildflower Slopes',
    location: 'Yusmarg, Kashmir',
    category: 'valleys',
    image: IMAGES.destYusmargPines
  },
  {
    id: 'gal-valley-panorama',
    title: 'Golden Morning Light Across the Valley',
    location: 'Kashmir Valley Panorama',
    category: 'valleys',
    image: IMAGES.heroKashmirLandscape
  }
];
