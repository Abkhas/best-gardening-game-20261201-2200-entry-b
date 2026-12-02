// Moisture carries across the night. Watering fills a bed at once; a dry bed gets pale and cracked,
// stalls the crop, and loses its wet shine while a soaked bed keeps the soil dark into morning.
import { MOISTURE_MAX, NIGHT_GROWTH_MIN } from './config.js';

export function moistureLabel(value) {
  if (value >= 80) return 'SOAKED';
  if (value >= 55) return 'MOIST';
  if (value >= 30) return 'DAMP';
  if (value > 0) return 'DRYING';
  return 'PARCHED';
}

export function moistureColor(value) {
  if (value >= 80) return '#5bb4b0';
  if (value >= 55) return '#7cb56c';
  if (value >= 30) return '#d6a84f';
  return '#c9664d';
}

export function waterBed(bed, day) {
  const before = bed.moisture;
  bed.moisture = MOISTURE_MAX;
  bed.wateredToday = true;
  bed.lastWatered = day;
  return { before, after: bed.moisture, gained: bed.moisture - before };
}

export function canGrowTonight(bed) {
  return Boolean(bed.crop) && bed.moisture >= NIGHT_GROWTH_MIN;
}

// One Clear-weather night: about an eighth of the moisture leaves, then the day's watering flag clears.
// The flag is separate from moisture so the evening summary can still say 10/12 BEDS WATERED.
export function passNight(bed, weather = 'Clear') {
  const drain = weather === 'Clear' ? 12 : 19;
  const before = bed.moisture;
  bed.moisture = Math.max(0, bed.moisture - drain);
  bed.wateredToday = false;
  return { before, after: bed.moisture, stall: Boolean(bed.crop) && before < NIGHT_GROWTH_MIN };
}

export function wetnessCracks(bed) {
  if (bed.moisture >= 55) return 0;
  if (bed.moisture >= 30) return 2;
  return 4;
}

export function rainChanceFor(weather) {
  return weather === 'Clear' ? 0 : 0.3;
}
