import React from 'react';
import heroKashmirLandscape from './hero_kashmir_landscape_1792947070191.jpg';
import aboutKashmirPines from './about_kashmir_pines_1792947070578.jpg';
import destDalLake from './dest_dal_lake_1792947072214.jpg';
import destGulmargSnow from './dest_gulmarg_snow_1792947072557.jpg';
import destPahalgamValley from './dest_pahalgam_valley_1792947073074.jpg';
import destSonamargGlacier from './dest_sonamarg_glacier_1792947130534.jpg';
import destDoodhpathriMeadow from './dest_doodhpathri_meadow_1792947130327.jpg';
import destYusmargPines from './dest_yusmarg_pines_1792947199281.jpg';
import destMughalGardens from './dest_mughal_gardens_1792947130149.jpg';
import destAharbalWaterfall from './dest_aharbal_waterfall_1792947200002.jpg';
import destGurezValley from './dest_gurez_valley_1792947130369.jpg';

export const IMAGES = {
  heroKashmirLandscape,
  aboutKashmirPines,
  destDalLake,
  destGulmargSnow,
  destPahalgamValley,
  destSonamargGlacier,
  destDoodhpathriMeadow,
  destYusmargPines,
  destMughalGardens,
  destAharbalWaterfall,
  destGurezValley
} as const;

export const handleImageError = (
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  fallbackSrc: string = heroKashmirLandscape
) => {
  const target = e.currentTarget;
  if (target.dataset.fallbackApplied === 'true') return;
  target.dataset.fallbackApplied = 'true';
  target.src = fallbackSrc;
};
