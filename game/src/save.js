// The shared Day-14 save. These are the exact numbers every screenshot, panel and summary reads:
// Spring day 14, 1,248 coins, level 5, 47 harvests and the fixed twelve-bed allotment.
import { LAYOUT } from './config.js';

const SEED_BAG = { tomato: 6, carrot: 9, sunflower: 4, strawberry: 3, pumpkin: 2, moonmelon: 0, emberpepper: 0 };
const HARVEST_BASKET = { sunflower: 12, carrot: 8, tomato: 5, sunberry: 0, moonmelon: 0, emberpepper: 0 };

const PLANTED = [
  [0, 0, 'tomato', 3, 2, 84, true],
  [0, 1, 'tomato', 3, 2, 76, true],
  [0, 2, 'carrot', 2, 3, 14, false],
  [0, 3, 'sunflower', 4, 0, 92, true],
  [1, 0, 'carrot', 2, 3, 81, true],
  [1, 1, 'pumpkin', 2, 5, 18, false],
  [1, 2, 'tomato', 3, 2, 88, true],
  [1, 3, 'strawberry', 1, 5, 91, true],
  [2, 0, 'strawberry', 1, 5, 73, true],
  [2, 1, 'carrot', 2, 3, 86, true],
  [2, 2, 'pumpkin', 2, 5, 79, true],
  [2, 3, 'sunflower', 4, 0, 87, true],
];

export function bedRect(id) {
  const b = LAYOUT.beds;
  const row = Math.floor(id / b.cols);
  const col = id % b.cols;
  return { x: b.x + col * (b.w + b.gapX), y: b.y + row * (b.h + b.gapY), w: b.w, h: b.h };
}

export function bedAtPoint(x, y) {
  for (let id = 0; id < 12; id += 1) {
    const r = bedRect(id);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return id;
  }
  return -1;
}

export function createSave() {
  return {
    season: 'Spring',
    day: 14,
    lastDay: 28,
    festivalDay: 16,
    weather: 'Clear',
    coins: 1248,
    level: 5,
    totalHarvests: 47,
    seeds: { ...SEED_BAG },
    basket: { ...HARVEST_BASKET },
    discoveries: { sunberry: true },
    beds: PLANTED.map(([row, col, crop, stage, next, moisture, watered]) => ({
      id: row * 4 + col,
      row,
      col,
      plot: row * 4 + col + 1,
      crop,
      stage,
      next,
      moisture,
      wateredToday: watered,
      pendingHybrid: null,
      lastWatered: watered ? 14 : null,
    })),
    selectedSeed: null,
    seenIntro: false,
  };
}

export function plantedCount(save) {
  return save.beds.reduce((n, bed) => n + (bed.crop ? 1 : 0), 0);
}

export function wateredCount(save) {
  return save.beds.reduce((n, bed) => n + (bed.wateredToday ? 1 : 0), 0);
}

export function discoveryCount(save) {
  return Object.keys(save.discoveries).filter((id) => save.discoveries[id]).length;
}

export function basketTotal(save) {
  return Object.values(save.basket).reduce((n, count) => n + count, 0);
}
