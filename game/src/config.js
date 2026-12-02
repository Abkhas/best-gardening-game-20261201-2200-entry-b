// Firefly Acres rules and palette. Every crop, hybrid, price and screen rectangle lives here so
// the garden logic, the painting code and the HUD all agree on the same small set of numbers.

export const VIEW = { width: 1280, height: 800 };
export const SEED = 0xf1ac14;

export const FONT = {
  display: 'Georgia, "Times New Roman", serif',
  ui: '"Courier New", "Lucida Console", monospace',
};

export const PALETTE = {
  night: '#111526',
  indigo: '#1b2140',
  indigoDeep: '#12172d',
  grass: '#243d3c',
  grassDark: '#1a3032',
  grassLight: '#36554b',
  path: '#5d4a3b',
  pathLight: '#82684d',
  wood: '#6f4b32',
  woodDark: '#40291f',
  woodLight: '#a06d43',
  paper: '#e6d3a3',
  paperDark: '#bfa474',
  ink: '#30241d',
  cream: '#fff1c9',
  gold: '#f5c451',
  goldDeep: '#b7792e',
  teal: '#55b9ad',
  water: '#2b7d86',
  waterLight: '#83d4c8',
  wetSoil: '#332d27',
  drySoil: '#7b654d',
  coral: '#e56a55',
  honey: '#ffdc72',
  lavender: '#b9a6dd',
  muted: '#9c8c6e',
};

export const LAYOUT = {
  top: { x: 10, y: 8, w: 1260, h: 52 },
  seeds: { x: 10, y: 72, w: 202, h: 576 },
  harvest: { x: 1068, y: 72, w: 202, h: 576 },
  garden: { x: 222, y: 72, w: 834, h: 576 },
  tool: { x: 10, y: 660, w: 202, h: 130 },
  calendar: { x: 222, y: 660, w: 1048, h: 130 },
  beds: { x: 238, y: 158, w: 194, h: 144, gapX: 10, gapY: 12, cols: 4, rows: 3 },
  pond: { x: 240, y: 82, w: 154, h: 60 },
  lantern: { x: 1004, y: 84 },
};

export const SEED_ORDER = ['tomato', 'carrot', 'sunflower', 'strawberry', 'pumpkin'];
export const RARE_SEEDS = ['moonmelon', 'emberpepper'];
export const BASKET_ORDER = ['sunflower', 'carrot', 'tomato', 'sunberry', 'moonmelon', 'emberpepper'];

// stageDays[n] is how many watered nights stage n needs before it grows to n + 1. Stage 4 is
// harvest-ready and has no next stage. sell is the single-item sale price; seed is shop cost.
export const CROPS = {
  tomato: {
    name: 'Tomato', short: 'Tomato', kind: 'vine', seed: 12, sell: 24, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#4d8c4c', leafLight: '#7dbb63', leafDark: '#28603b', stem: '#3d6f43', fruit: '#e34b3e', fruitLight: '#ff8a63', fruitDark: '#9c2e35', bloom: '#f2d35e' },
  },
  carrot: {
    name: 'Carrot', short: 'Carrot', kind: 'root', seed: 8, sell: 15, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#4f8d4b', leafLight: '#7eb45b', leafDark: '#2b5d3c', stem: '#557c43', fruit: '#e77b2f', fruitLight: '#ffb45c', fruitDark: '#a84d20', bloom: '#f7e28a' },
  },
  sunflower: {
    name: 'Sunflower', short: 'Sunflower', kind: 'flower', seed: 15, sell: 20, stageDays: [0, 2, 3, 2],
    palette: { leaf: '#4f964f', leafLight: '#83bd67', leafDark: '#2d613c', stem: '#4d7e3f', fruit: '#f5c84e', fruitLight: '#ffe98b', fruitDark: '#8b5228', bloom: '#7c4a27' },
  },
  strawberry: {
    name: 'Strawberry', short: 'Strawberry', kind: 'berry', seed: 18, sell: 30, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#4b8d48', leafLight: '#80b861', leafDark: '#265a37', stem: '#4a7441', fruit: '#df4652', fruitLight: '#ff7c70', fruitDark: '#9e2738', bloom: '#fff1d2' },
  },
  pumpkin: {
    name: 'Pumpkin', short: 'Pumpkin', kind: 'vine', seed: 26, sell: 48, stageDays: [0, 3, 4, 4],
    palette: { leaf: '#4a8947', leafLight: '#7eb45a', leafDark: '#285638', stem: '#6f4a29', fruit: '#e8882b', fruitLight: '#ffb34a', fruitDark: '#a9501d', bloom: '#f6d66b' },
  },
  moonmelon: {
    name: 'Moonmelon', short: 'Moonmelon', kind: 'rare', seed: 120, sell: 96, stageDays: [0, 3, 4, 4],
    palette: { leaf: '#316d60', leafLight: '#66b69b', leafDark: '#1d473d', stem: '#416f5e', fruit: '#285d67', fruitLight: '#80d4c0', fruitDark: '#143a48', bloom: '#d8f6df' },
  },
  emberpepper: {
    name: 'Ember Pepper', short: 'Ember', kind: 'rare', seed: 90, sell: 72, stageDays: [0, 3, 3, 3],
    palette: { leaf: '#496f3e', leafLight: '#82a95d', leafDark: '#2b4729', stem: '#55723c', fruit: '#da3c2f', fruitLight: '#ff9856', fruitDark: '#8e211e', bloom: '#ffe27e' },
  },
  sunberry: {
    name: 'Sunberry', short: 'Sunberry', kind: 'hybrid', seed: 0, sell: 132, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#4d8d47', leafLight: '#86ba5b', leafDark: '#285438', stem: '#5f7c3f', fruit: '#f2b63f', fruitLight: '#fff09a', fruitDark: '#b04a35', bloom: '#ffe173' },
  },
  moonberry: {
    name: 'Moonberry', short: 'Moonberry', kind: 'hybrid', seed: 0, sell: 118, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#3b7b63', leafLight: '#75c0a0', leafDark: '#21483e', stem: '#4b7a59', fruit: '#5d79c9', fruitLight: '#b9d9ff', fruitDark: '#2d3e78', bloom: '#d9f6ff' },
  },
  honeyplum: {
    name: 'Honeyplum', short: 'Honeyplum', kind: 'hybrid', seed: 0, sell: 124, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#508b45', leafLight: '#87ba59', leafDark: '#2a5634', stem: '#677e3e', fruit: '#e5a63b', fruitLight: '#ffe38b', fruitDark: '#9a5622', bloom: '#fff0ac' },
  },
  duskpear: {
    name: 'Duskpear', short: 'Duskpear', kind: 'hybrid', seed: 0, sell: 112, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#4e7c56', leafLight: '#85ad73', leafDark: '#2b4d3a', stem: '#5c6f48', fruit: '#8567aa', fruitLight: '#d0b9ee', fruitDark: '#4c3472', bloom: '#e8d8ff' },
  },
  starpea: {
    name: 'Starpea', short: 'Starpea', kind: 'hybrid', seed: 0, sell: 108, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#5a9148', leafLight: '#91c568', leafDark: '#305c35', stem: '#5e7d41', fruit: '#81b44c', fruitLight: '#dcf48b', fruitDark: '#47732f', bloom: '#f7f1b4' },
  },
  emberglow: {
    name: 'Emberglow', short: 'Emberglow', kind: 'hybrid', seed: 0, sell: 146, stageDays: [0, 2, 3, 3],
    palette: { leaf: '#557d40', leafLight: '#96b55e', leafDark: '#30462a', stem: '#6b6b38', fruit: '#e2502e', fruitLight: '#ffd46a', fruitDark: '#8b261b', bloom: '#ffe68d' },
  },
};

// Each hybrid is an unordered pair of neighbouring crops. A flowering source and a living target
// turn the target bed into the hybrid; the discovery log records the first successful crossing.
export const HYBRIDS = [
  { id: 'sunberry', name: 'Sunberry', pair: ['sunflower', 'strawberry'], price: 132 },
  { id: 'moonberry', name: 'Moonberry', pair: ['strawberry', 'moonmelon'], price: 118 },
  { id: 'honeyplum', name: 'Honeyplum', pair: ['sunflower', 'pumpkin'], price: 124 },
  { id: 'duskpear', name: 'Duskpear', pair: ['carrot', 'pumpkin'], price: 112 },
  { id: 'starpea', name: 'Starpea', pair: ['tomato', 'carrot'], price: 108 },
  { id: 'emberglow', name: 'Emberglow', pair: ['emberpepper', 'pumpkin'], price: 146 },
];

export const FESTIVAL_DAY = 16;
export const SEASON_END = 28;
export const NIGHT_GROWTH_MIN = 24;
export const MOISTURE_MAX = 100;

export const TOOL_INFO = {
  water: { key: '1', label: 'WATERING CAN', hint: 'Click a bed to soak it' },
  plant: { key: '2', label: 'SEED PACKET', hint: 'Pick a seed, then a bed' },
  harvest: { key: '3', label: 'HARVEST BASKET', hint: 'Click a glowing ripe crop' },
  pollen: { key: '4', label: 'POLLEN BRUSH', hint: 'Click a flower, then a neighbour' },
};
