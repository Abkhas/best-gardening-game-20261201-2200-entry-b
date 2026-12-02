// Deterministic ?shot=1..4 scenes. They use the same createSave() state and fixed seed as play;
// only the camera, gardener pose and presentation flourishes change between the four renders.
import { bedRect } from './save.js';

export const SHOT_SEED = 0xf1ac14;
export const SHOT_CLOCK = 5.2;

export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('shot');
  if (!raw) return null;
  const name = ['1', '2', '3', '4'].includes(raw) ? raw : null;
  const seed = Number(params.get('seed') ?? SHOT_SEED) || SHOT_SEED;
  return name ? { name, seed } : null;
}

export function applyShot(shot, save, ui) {
  ui.shot = shot.name;
  ui.selectedSeed = null;
  ui.summaryOpen = false;
  ui.marketOpen = false;
  ui.sparkle = null;
  ui.pollenSource = null;
  ui.heldCrop = null;
  ui.floaters = [];
  ui.showMoisture = false;
  ui.camera = { zoom: 1, cx: 639, cy: 360 };
  ui.gardener = { x: 770, y: 624, action: 'idle' };
  ui.facing = 1;
  ui.waterTarget = null;
  ui.hoverBed = 3;

  if (shot.name === '1') {
    const sun = bedRect(3);
    ui.tool = 'water';
    ui.hoverBed = 3;
    ui.gardener = { x: 806, y: 320, action: 'water' };
    ui.facing = 1;
    ui.waterTarget = { x: sun.x + sun.w / 2 + 8, y: sun.y + sun.h - 56 };
    ui.showMoisture = false;
  }

  if (shot.name === '2') {
    const target = bedRect(7);
    ui.tool = 'pollen';
    ui.camera = { zoom: 1.38, cx: 928, cy: 304 };
    ui.gardener = { x: 792, y: 430, action: 'pollen' };
    ui.facing = 1;
    ui.hoverBed = 7;
    ui.showMoisture = true;
    ui.pollenFocus = { source: 3, target: 7 };
    ui.sparkle = { bedId: 7, label: 'Sunberry?' };
    ui.waterTarget = null;
  }

  if (shot.name === '3') {
    ui.tool = 'harvest';
    ui.camera = { zoom: 1.34, cx: 929, cy: 386 };
    ui.gardener = { x: 862, y: 445, action: 'harvest' };
    ui.facing = 1;
    ui.heldCrop = 'sunberry';
    ui.hoverBed = 7;
    ui.showMoisture = false;
    ui.floaters = [{ text: '+132 coins', x: 795, y: 286, life: 1 }];
  }

  if (shot.name === '4') {
    ui.tool = 'water';
    ui.hoverBed = 3;
    ui.summaryOpen = true;
    ui.summary = {
      day: 14,
      harvested: 47,
      coins: 1248,
      hybrids: 1,
      planted: 12,
      watered: 10,
      festivalDay: 16,
    };
  }
  return ui;
}
