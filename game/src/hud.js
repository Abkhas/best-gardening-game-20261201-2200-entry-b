// Warm wooden HUD panels pinned to the edges: exact seed counts, harvest basket, the six-stamp
// discovery log, selected tool with moisture meter, and the Day 1-28 spring calendar.
import { BASKET_ORDER, CROPS, FESTIVAL_DAY, FONT, HYBRIDS, LAYOUT, PALETTE, RARE_SEEDS, SEASON_END, SEED_ORDER, TOOL_INFO } from './config.js';
import { basketTotal, discoveryCount, wateredCount } from './save.js';
import { drawCropIcon } from './plants.js';
import { moistureColor, moistureLabel } from './soil.js';

const WOOD = {
  edge: '#37261d',
  frame: '#6e4a31',
  face: '#8f613b',
  highlight: '#b57e4c',
  grain: '#5b3b28',
  paper: '#e8d4a2',
  paperShade: '#c2a875',
  ink: '#38291e',
  gold: '#f1c35a',
};

export function money(n) {
  return Number(n).toLocaleString('en-US');
}

function text(ctx, value, x, y, size, color, font = FONT.ui, align = 'left', weight = '') {
  ctx.fillStyle = color;
  ctx.font = `${weight ? `${weight} ` : ''}${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(value, Math.round(x), Math.round(y));
}

function r(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function woodPanel(ctx, box, title, sub = '') {
  const { x, y, w, h } = box;
  r(ctx, x + 5, y + 6, w, h, 'rgba(4, 8, 14, 0.55)');
  r(ctx, x, y, w, h, WOOD.edge);
  r(ctx, x + 2, y + 2, w - 4, h - 4, WOOD.frame);
  r(ctx, x + 5, y + 5, w - 10, h - 10, '#1e2b2c');
  r(ctx, x + 5, y + 5, w - 10, 2, '#344a45');
  r(ctx, x + 6, y + 7, w - 12, h - 15, '#263736');
  for (let i = 0; i < 16; i += 1) {
    r(ctx, x + 7, y + 12 + i * 33, w - 14, 1, 'rgba(95, 122, 103, 0.08)');
  }
  r(ctx, x + 4, y + 4, 6, 6, '#c18d53');
  r(ctx, x + w - 10, y + 4, 6, 6, '#c18d53');
  r(ctx, x + 4, y + h - 10, 6, 6, '#6f4a2e');
  r(ctx, x + w - 10, y + h - 10, 6, 6, '#6f4a2e');
  r(ctx, x + 12, y + 9, w - 24, 25, '#4a3124');
  r(ctx, x + 14, y + 11, w - 28, 20, '#805535');
  r(ctx, x + 16, y + 13, w - 32, 2, '#a97143');
  text(ctx, title, x + w / 2, y + 26, 12, '#f5dfaa', FONT.display, 'center', 'bold');
  if (sub) text(ctx, sub, x + w / 2, y + 42, 8, '#b8c69e', FONT.ui, 'center');
}

function paperCard(ctx, x, y, w, h, tint = '#d8c18d') {
  r(ctx, x + 1, y + 2, w, h, 'rgba(5, 8, 11, 0.35)');
  r(ctx, x, y, w, h, '#9c7d50');
  r(ctx, x + 1, y + 1, w - 2, h - 2, tint);
  r(ctx, x + 2, y + 2, w - 4, 1, '#f0ddb1');
  r(ctx, x + 2, y + h - 3, w - 4, 1, '#b79b6c');
}

function coinIcon(ctx, x, y, size = 18) {
  const s = size / 18;
  r(ctx, x + 4 * s, y + 1 * s, 10 * s, 16 * s, '#9d6427');
  r(ctx, x + 2 * s, y + 3 * s, 14 * s, 12 * s, '#f1c554');
  r(ctx, x + 4 * s, y + 4 * s, 10 * s, 10 * s, '#ffdf79');
  r(ctx, x + 7 * s, y + 5 * s, 4 * s, 7 * s, '#c78b31');
  r(ctx, x + 6 * s, y + 8 * s, 6 * s, 2 * s, '#c78b31');
}

function moonIcon(ctx, x, y, size = 14, color = '#dce8e0') {
  const s = size / 14;
  r(ctx, x + 5 * s, y, 6 * s, 2 * s, color);
  r(ctx, x + 3 * s, y + 2 * s, 5 * s, 2 * s, color);
  r(ctx, x + 2 * s, y + 4 * s, 4 * s, 6 * s, color);
  r(ctx, x + 3 * s, y + 10 * s, 5 * s, 2 * s, color);
  r(ctx, x + 5 * s, y + 12 * s, 5 * s, 2 * s, color);
  r(ctx, x + 6 * s, y + 3 * s, 5 * s, 7 * s, 'rgba(0,0,0,0)');
  r(ctx, x + 7 * s, y + 4 * s, 5 * s, 6 * s, '#1c2a2a');
}

function leafIcon(ctx, x, y, size = 18) {
  const s = size / 18;
  r(ctx, x + 7 * s, y + 1 * s, 2 * s, 15 * s, '#6b9c54');
  r(ctx, x + 3 * s, y + 4 * s, 7 * s, 4 * s, '#8fc269');
  r(ctx, x + 6 * s, y + 7 * s, 9 * s, 5 * s, '#6faa57');
  r(ctx, x + 1 * s, y + 10 * s, 7 * s, 4 * s, '#a4cf72');
  r(ctx, x + 5 * s, y + 2 * s, 3 * s, 2 * s, '#c9e18d');
}

function weatherIcon(ctx, x, y) {
  r(ctx, x + 8, y, 11, 8, '#f5c95b');
  r(ctx, x + 6, y + 2, 15, 4, '#f5c95b');
  r(ctx, x + 2, y + 10, 18, 6, '#d9d2b5');
  r(ctx, x + 5, y + 8, 11, 8, '#eee1bb');
  r(ctx, x + 7, y + 7, 6, 3, '#fff2c8');
}

function droplet(ctx, x, y, color = '#69c0bb') {
  r(ctx, x + 2, y, 3, 2, color);
  r(ctx, x + 1, y + 2, 5, 3, color);
  r(ctx, x, y + 5, 7, 4, color);
  r(ctx, x + 2, y + 2, 1, 1, '#c9f4e7');
}

function wateringCanIcon(ctx, x, y, size = 30, color = '#d6ac57') {
  const s = size / 30;
  r(ctx, x + 7 * s, y + 8 * s, 14 * s, 12 * s, '#71512d');
  r(ctx, x + 6 * s, y + 9 * s, 15 * s, 10 * s, color);
  r(ctx, x + 7 * s, y + 10 * s, 7 * s, 4 * s, '#f4d37b');
  r(ctx, x + 19 * s, y + 6 * s, 4 * s, 5 * s, color);
  r(ctx, x + 22 * s, y + 6 * s, 6 * s, 3 * s, color);
  r(ctx, x + 25 * s, y + 5 * s, 4 * s, 2 * s, '#f2cf77');
  r(ctx, x + 4 * s, y + 11 * s, 3 * s, 8 * s, '#8a6538');
  r(ctx, x + 9 * s, y + 5 * s, 2 * s, 4 * s, '#8a6538');
  r(ctx, x + 15 * s, y + 5 * s, 2 * s, 4 * s, '#8a6538');
  r(ctx, x + 9 * s, y + 4 * s, 8 * s, 2 * s, '#8a6538');
}

function basketIcon(ctx, x, y, size = 26) {
  const s = size / 26;
  r(ctx, x + 4 * s, y + 8 * s, 18 * s, 15 * s, '#7d512e');
  r(ctx, x + 3 * s, y + 9 * s, 20 * s, 12 * s, '#b47a3e');
  r(ctx, x + 5 * s, y + 12 * s, 16 * s, 1 * s, '#d5a35a');
  for (let i = 0; i < 4; i += 1) r(ctx, x + (7 + i * 4) * s, y + 10 * s, 1 * s, 10 * s, '#83552e');
  r(ctx, x + 7 * s, y + 4 * s, 2 * s, 5 * s, '#8f6138');
  r(ctx, x + 17 * s, y + 4 * s, 2 * s, 5 * s, '#8f6138');
  r(ctx, x + 8 * s, y + 2 * s, 10 * s, 2 * s, '#8f6138');
}

function brushIcon(ctx, x, y, size = 28) {
  const s = size / 28;
  r(ctx, x + 8 * s, y + 13 * s, 4 * s, 12 * s, '#9c6c3c');
  r(ctx, x + 7 * s, y + 6 * s, 8 * s, 9 * s, '#d7ac5c');
  r(ctx, x + 6 * s, y + 3 * s, 10 * s, 6 * s, '#f3d577');
  r(ctx, x + 8 * s, y + 4 * s, 2 * s, 2 * s, '#fff0b2');
  r(ctx, x + 4 * s, y + 15 * s, 3 * s, 3 * s, '#7d5a32');
}

function seedPacketIcon(ctx, cropId, x, y, selected = false, scale = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  r(ctx, 0, 0, 32, 42, '#493124');
  r(ctx, 1, 1, 30, 40, selected ? '#f7df9a' : '#d9c28c');
  r(ctx, 3, 3, 26, 12, '#a78b58');
  r(ctx, 4, 4, 24, 10, '#e9d6a6');
  r(ctx, 3, 32, 26, 7, '#b89b66');
  drawCropIcon(ctx, cropId, 5, 8, 23, 4, 2.4);
  r(ctx, 7, 28, 18, 1, '#8f754e');
  ctx.restore();
}

function panelBevel(ctx, x, y, w, h, fill = '#d7bf8b') {
  r(ctx, x, y, w, h, '#8d7048');
  r(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  r(ctx, x + 2, y + 2, w - 4, 1, '#f1dfb6');
  r(ctx, x + 2, y + h - 3, w - 4, 1, '#b09262');
}

function drawTopBar(ctx, save) {
  const b = LAYOUT.top;
  r(ctx, b.x + 4, b.y + 5, b.w, b.h, 'rgba(3, 7, 12, 0.55)');
  r(ctx, b.x, b.y, b.w, b.h, '#36251c');
  r(ctx, b.x + 2, b.y + 2, b.w - 4, b.h - 4, '#67462f');
  r(ctx, b.x + 4, b.y + 4, b.w - 8, b.h - 9, '#8d603a');
  r(ctx, b.x + 4, b.y + 4, b.w - 8, 2, '#bd8651');
  r(ctx, b.x + 4, b.y + b.h - 7, b.w - 8, 3, '#4c3123');
  for (let i = 0; i < 13; i += 1) r(ctx, b.x + 18 + i * 98, b.y + 8, 1, 36, 'rgba(80, 48, 31, 0.24)');

  moonIcon(ctx, 28, 22, 20, '#f6e5ac');
  text(ctx, 'DUSK', 55, 38, 18, '#f7e7b8', FONT.display, 'left', 'bold');
  r(ctx, 140, 16, 1, 30, '#5a3b28');
  text(ctx, 'SPRING', 158, 26, 9, '#d0b783');
  text(ctx, `DAY ${save.day}/${save.lastDay}`, 158, 45, 18, '#fff0c4', FONT.ui, 'left', 'bold');
  r(ctx, 326, 16, 1, 30, '#5a3b28');
  coinIcon(ctx, 346, 18, 20);
  text(ctx, 'COINS', 376, 25, 8, '#c5a978');
  text(ctx, money(save.coins), 376, 45, 20, '#ffe07c', FONT.ui, 'left', 'bold');
  r(ctx, 516, 16, 1, 30, '#5a3b28');
  leafIcon(ctx, 538, 18, 20);
  text(ctx, 'GARDEN', 566, 25, 8, '#c5a978');
  text(ctx, `LV ${save.level}`, 566, 45, 19, '#eef0c8', FONT.ui, 'left', 'bold');
  r(ctx, 668, 16, 1, 30, '#5a3b28');
  weatherIcon(ctx, 694, 19);
  text(ctx, 'WEATHER', 722, 25, 8, '#c5a978');
  text(ctx, save.weather.toUpperCase(), 722, 45, 18, '#f7e8b6', FONT.ui, 'left', 'bold');
  r(ctx, 854, 16, 1, 30, '#5a3b28');

  const fx = 878;
  r(ctx, fx, 14, 380, 34, '#4e3224');
  r(ctx, fx + 2, 16, 376, 30, '#76512f');
  r(ctx, fx + 3, 17, 374, 2, '#9d7043');
  const days = Math.max(0, save.festivalDay - save.day);
  text(ctx, 'SPRING FESTIVAL', fx + 14, 29, 8, '#d4bb86');
  text(ctx, `IN ${days} DAYS`, fx + 14, 43, 15, '#ffe27a', FONT.display, 'left', 'bold');
  const litCount = Math.min(5, Math.max(0, 5 - days));
  for (let i = 0; i < 5; i += 1) {
    const lit = i < litCount;
    r(ctx, fx + 232 + i * 17, 27, 9, 9, lit ? '#ffd35f' : '#4c3a29');
    r(ctx, fx + 234 + i * 17, 25, 5, 4, lit ? '#fff0a2' : '#5d4730');
    r(ctx, fx + 231 + i * 17, 36, 11, 3, '#3c2b20');
  }
  text(ctx, 'DAY 16', fx + 342, 40, 13, '#ffecad', FONT.ui, 'right', 'bold');
}

function drawSeedPanel(ctx, save, ui) {
  const box = LAYOUT.seeds;
  woodPanel(ctx, box, 'SEED SATCHEL', 'SPRING SOWING');
  for (let i = 0; i < SEED_ORDER.length; i += 1) {
    const cropId = SEED_ORDER[i];
    const crop = CROPS[cropId];
    const x = box.x + 10;
    const y = box.y + 54 + i * 72;
    const w = box.w - 20;
    const h = 66;
    paperCard(ctx, x, y, w, h, ui.selectedSeed === cropId ? '#f5dfa6' : '#d5bd88');
    seedPacketIcon(ctx, cropId, x + 7, y + 11, ui.selectedSeed === cropId);
    text(ctx, crop.name.toUpperCase(), x + 46, y + 26, 12, '#3f2d1f', FONT.ui, 'left', 'bold');
    text(ctx, `SEED · ${crop.sell}c SALE`, x + 46, y + 41, 7, '#775e3c');
    text(ctx, `×${save.seeds[cropId]}`, x + w - 10, y + 43, 19, save.seeds[cropId] > 0 ? '#3b2b1d' : '#9b3b30', FONT.ui, 'right', 'bold');
    r(ctx, x + 46, y + 49, 76, 1, '#ad8e5d');
    if (ui.selectedSeed === cropId) {
      ctx.strokeStyle = '#f8c94e';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    }
  }
  const bx = box.x + 10;
  const by = box.y + 432;
  r(ctx, bx + 2, by + 3, box.w - 20, 42, 'rgba(0,0,0,0.35)');
  r(ctx, bx, by, box.w - 20, 42, '#4a3023');
  r(ctx, bx + 2, by + 2, box.w - 24, 38, ui.marketOpen ? '#d4a449' : '#8f693c');
  r(ctx, bx + 3, by + 3, box.w - 26, 2, '#c59658');
  text(ctx, 'SEED STALL', bx + 13, by + 18, 12, '#ffe9a2', FONT.display, 'left', 'bold');
  text(ctx, 'MOONMELON · EMBER PEPPER', bx + 13, by + 31, 7, '#f2dba4');
  text(ctx, 'OPEN', bx + box.w - 33, by + 25, 8, '#fff0b0', FONT.ui, 'right', 'bold');
  text(ctx, 'Pick a packet, then a bed.', box.x + box.w / 2, box.y + 496, 7, '#9fb59a', FONT.ui, 'center');
  text(ctx, 'Water through the night.', box.x + box.w / 2, box.y + 508, 7, '#9fb59a', FONT.ui, 'center');
}

function drawHarvestPanel(ctx, save, ui) {
  const box = LAYOUT.harvest;
  woodPanel(ctx, box, 'HARVEST BASKET', 'READY FOR THE STALL');
  const items = BASKET_ORDER.filter((id) => save.basket[id] > 0);
  for (let i = 0; i < items.length; i += 1) {
    const cropId = items[i];
    const crop = CROPS[cropId];
    const x = box.x + 10;
    const y = box.y + 52 + i * 42;
    const w = box.w - 20;
    paperCard(ctx, x, y, w, 37, '#d5bd88');
    drawCropIcon(ctx, cropId, x + 5, y + 4, 28, 4, 2.2);
    text(ctx, crop.name.toUpperCase(), x + 38, y + 18, 10, '#3c2b1e', FONT.ui, 'left', 'bold');
    text(ctx, `${crop.sell}c each`, x + 38, y + 30, 7, '#80633f');
    text(ctx, `×${save.basket[cropId]}`, x + w - 9, y + 27, 17, '#3a291c', FONT.ui, 'right', 'bold');
  }
  const sold = items.reduce((sum, id) => sum + save.basket[id] * CROPS[id].sell, 0);
  const sy = box.y + 52 + Math.max(3, items.length) * 42 + 2;
  r(ctx, box.x + 10, sy, box.w - 20, 28, '#4b3022');
  r(ctx, box.x + 12, sy + 2, box.w - 24, 24, '#b78a4d');
  r(ctx, box.x + 13, sy + 3, box.w - 26, 2, '#d6ad68');
  text(ctx, 'SELL ALL', box.x + 19, sy + 18, 10, '#3b291c', FONT.ui, 'left', 'bold');
  text(ctx, `${money(sold)}c`, box.x + box.w - 19, sy + 18, 12, '#3b291c', FONT.ui, 'right', 'bold');

  const dx = box.x + 9;
  const dy = box.y + 254;
  const dw = box.w - 18;
  r(ctx, dx + 2, dy + 3, dw, 210, 'rgba(0,0,0,0.3)');
  r(ctx, dx, dy, dw, 210, '#3a2a1f');
  r(ctx, dx + 2, dy + 2, dw - 4, 206, '#d7bf8b');
  r(ctx, dx + 3, dy + 3, dw - 6, 2, '#f1dfb6');
  text(ctx, 'DISCOVERY LOG', dx + 10, dy + 20, 10, '#3b2b1d', FONT.ui, 'left', 'bold');
  const found = discoveryCount(save);
  text(ctx, `${found}/6`, dx + dw - 10, dy + 20, 13, found > 1 ? '#a55029' : '#7e642f', FONT.ui, 'right', 'bold');
  r(ctx, dx + 9, dy + 27, dw - 18, 1, '#ad8e5b');
  text(ctx, 'SUNBERRY ★ DISCOVERED', dx + 10, dy + 40, 7, '#7d4b28', FONT.ui, 'left', 'bold');
  for (let i = 0; i < HYBRIDS.length; i += 1) {
    const hybrid = HYBRIDS[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = dx + 8 + col * 86;
    const cy = dy + 48 + row * 51;
    const seen = Boolean(save.discoveries[hybrid.id]);
    panelBevel(ctx, cx, cy, 82, 45, seen ? '#f1dfa4' : '#c8b384');
    if (seen) {
      drawCropIcon(ctx, hybrid.id, cx + 5, cy + 10, 25, 4, 2.1);
      text(ctx, hybrid.name.toUpperCase(), cx + 31, cy + 20, 7, '#6a3c24', FONT.ui, 'left', 'bold');
      text(ctx, '★ NEW', cx + 31, cy + 31, 7, '#a64a27');
    } else {
      text(ctx, '?', cx + 20, cy + 30, 18, '#94805c', FONT.display, 'center', 'bold');
      text(ctx, 'UNDISCOVERED', cx + 40, cy + 25, 6, '#8a7652');
    }
  }
  text(ctx, 'Cross neighbours at dusk.', dx + dw / 2, dy + 202, 7, '#8b7547', FONT.ui, 'center');

  const ey = box.y + 480;
  r(ctx, box.x + 10, ey + 2, box.w - 20, 54, 'rgba(0,0,0,0.4)');
  r(ctx, box.x + 10, ey, box.w - 20, 54, '#4b3021');
  r(ctx, box.x + 12, ey + 2, box.w - 24, 49, '#c1903e');
  r(ctx, box.x + 13, ey + 3, box.w - 26, 2, '#f3ce70');
  r(ctx, box.x + 20, ey + 13, 14, 24, '#6a4326');
  r(ctx, box.x + 22, ey + 15, 10, 19, '#ffd56c');
  r(ctx, box.x + 24, ey + 17, 4, 8, '#fff2b3');
  r(ctx, box.x + 19, ey + 37, 16, 3, '#4d301f');
  text(ctx, 'END DAY', box.x + 43, ey + 24, 14, '#3b2617', FONT.display, 'left', 'bold');
  text(ctx, 'AT THE LANTERN', box.x + 43, ey + 38, 7, '#593a20');
  text(ctx, 'SPACE', box.x + box.w - 19, ey + 38, 7, '#593a20', FONT.ui, 'right', 'bold');
  text(ctx, `Spring ends in ${Math.max(0, SEASON_END - save.day)} days`, box.x + box.w / 2, box.y + 555, 7, '#a1b79a', FONT.ui, 'center');
  text(ctx, `${wateredCount(save)}/12 beds watered today`, box.x + box.w / 2, box.y + 567, 7, '#a1b79a', FONT.ui, 'center');
}

function drawToolPanel(ctx, save, ui) {
  const box = LAYOUT.tool;
  woodPanel(ctx, box, 'GARDEN TOOLS');
  const tools = ['water', 'plant', 'harvest', 'pollen'];
  for (let i = 0; i < tools.length; i += 1) {
    const tool = tools[i];
    const x = box.x + 9 + i * 47;
    const y = box.y + 43;
    const active = ui.tool === tool;
    r(ctx, x + 1, y + 2, 42, 32, 'rgba(0,0,0,0.3)');
    r(ctx, x, y, 42, 32, active ? '#8f6939' : '#32433e');
    r(ctx, x + 1, y + 1, 40, 30, active ? '#e3bd69' : '#435650');
    r(ctx, x + 2, y + 2, 38, 2, active ? '#ffedb0' : '#667a6d');
    if (tool === 'water') wateringCanIcon(ctx, x + 6, y + 5, 28);
    else if (tool === 'plant') seedPacketIcon(ctx, 'sunflower', x + 8, y + 4, active, 0.62);
    else if (tool === 'harvest') basketIcon(ctx, x + 7, y + 4, 27);
    else brushIcon(ctx, x + 7, y + 3, 27);
    text(ctx, TOOL_INFO[tool].key, x + 37, y + 13, 8, active ? '#4a301c' : '#a9bb9f', FONT.ui, 'right', 'bold');
  }
  const info = TOOL_INFO[ui.tool];
  text(ctx, info.label, box.x + 10, box.y + 88, 11, '#ffe59e', FONT.ui, 'left', 'bold');
  text(ctx, info.hint, box.x + 10, box.y + 100, 7, '#a7bca1');
  const bed = save.beds[ui.hoverBed ?? 3];
  r(ctx, box.x + 9, box.y + 104, box.w - 18, 19, '#2c3b36');
  r(ctx, box.x + 10, box.y + 105, box.w - 20, 17, '#43554d');
  if (bed) {
    r(ctx, box.x + 12, box.y + 112, 114 * (bed.moisture / 100), 8, moistureColor(bed.moisture));
    text(ctx, `BED ${bed.plot} · ${CROPS[bed.crop]?.short.toUpperCase() ?? 'FALLOW'}`, box.x + 12, box.y + 110, 6, '#d9e6c2');
    text(ctx, `${bed.moisture}% ${moistureLabel(bed.moisture)}`, box.x + box.w - 12, box.y + 119, 7, '#fff1bb', FONT.ui, 'right', 'bold');
  }
}

function drawMoonPhase(ctx, x, y, phase) {
  const light = '#d9e7c1';
  const dark = '#6f7c68';
  const pattern = [
    ['01110', '11011', '11011', '11011', '01110'],
    ['01110', '11010', '11010', '11010', '01110'],
    ['01110', '11000', '11000', '11000', '01110'],
    ['01110', '10000', '10000', '10000', '01110'],
    ['01110', '00000', '00000', '00000', '01110'],
    ['01110', '00011', '00011', '00011', '01110'],
    ['01110', '01011', '01011', '01011', '01110'],
    ['01110', '11011', '11011', '11011', '01110'],
  ][phase % 8];
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      r(ctx, x + col, y + row, 1, 1, pattern[row][col] === '1' ? light : dark);
    }
  }
}

function drawCalendar(ctx, save) {
  const box = LAYOUT.calendar;
  r(ctx, box.x + 5, box.y + 6, box.w, box.h, 'rgba(4,8,14,0.55)');
  r(ctx, box.x, box.y, box.w, box.h, '#38261d');
  r(ctx, box.x + 2, box.y + 2, box.w - 4, box.h - 4, '#765033');
  r(ctx, box.x + 4, box.y + 4, box.w - 8, box.h - 9, '#d6bd8a');
  r(ctx, box.x + 5, box.y + 5, box.w - 10, 2, '#f0deb3');
  r(ctx, box.x + 5, box.y + box.h - 7, box.w - 10, 3, '#a6895a');
  text(ctx, 'SPRING CALENDAR', box.x + 17, box.y + 21, 12, '#4b3523', FONT.display, 'left', 'bold');
  text(ctx, '28 DAYS · FIREFLY ACRES', box.x + 167, box.y + 19, 7, '#806b46');
  const startX = box.x + 14;
  const startY = box.y + 31;
  const cellW = 24;
  const gap = 2;
  for (let day = 1; day <= 28; day += 1) {
    const x = startX + (day - 1) * (cellW + gap);
    const y = startY;
    const current = day === save.day;
    const festival = day === save.festivalDay;
    const ending = day === save.lastDay;
    let bg = day < save.day ? '#c1aa7d' : '#e1c995';
    if (current) bg = '#ffd861';
    if (ending) bg = '#c96952';
    r(ctx, x + 1, y + 2, cellW, 52, 'rgba(70, 48, 30, 0.25)');
    r(ctx, x, y, cellW, 52, current ? '#8c602b' : festival ? '#a95c32' : '#8e744d');
    r(ctx, x + 1, y + 1, cellW - 2, 50, bg);
    if (current) {
      r(ctx, x + 2, y + 2, cellW - 4, 2, '#fff2a5');
      r(ctx, x + 2, y + 48, cellW - 4, 1, '#b77b24');
    }
    text(ctx, String(day), x + cellW / 2, y + 15, current ? 11 : 9, current ? '#422a16' : '#4c3927', FONT.ui, 'center', current ? 'bold' : '');
    drawMoonPhase(ctx, x + 9, y + 21, day % 8);
    if (festival) {
      r(ctx, x + 2, y + 31, 20, 1, '#ffd980');
      r(ctx, x + 4, y + 34, 2, 8, '#61351e');
      r(ctx, x + 3, y + 32, 5, 3, '#ffc95b');
      r(ctx, x + 4, y + 31, 2, 2, '#fff0a1');
      text(ctx, 'FEST', x + cellW / 2, y + 47, 5, '#fff0b6', FONT.ui, 'center', 'bold');
    } else if (ending) {
      r(ctx, x + 2, y + 35, 2, 8, '#5c2d24');
      r(ctx, x + 1, y + 33, 5, 3, '#ffe18a');
      text(ctx, 'END', x + cellW / 2, y + 47, 5, '#fff0c0', FONT.ui, 'center', 'bold');
    } else {
      text(ctx, `${(day % 7) + 1}`, x + cellW / 2, y + 47, 5, '#76603f', FONT.ui, 'center');
    }
  }
  const px = box.x + 842;
  const py = box.y + 18;
  r(ctx, px + 1, py + 2, 182, 89, 'rgba(66,44,27,0.3)');
  r(ctx, px, py, 182, 89, '#8d6b41');
  r(ctx, px + 2, py + 2, 178, 85, '#f1dda8');
  r(ctx, px + 3, py + 3, 176, 2, '#fff1c8');
  text(ctx, 'SPRING FESTIVAL', px + 13, py + 21, 10, '#6f4324', FONT.display, 'left', 'bold');
  const days = Math.max(0, save.festivalDay - save.day);
  text(ctx, `IN ${days} DAYS`, px + 13, py + 45, 14, '#a85029', FONT.ui, 'left', 'bold');
  text(ctx, 'DAY 16', px + 169, py + 45, 19, '#a85029', FONT.ui, 'right', 'bold');
  r(ctx, px + 13, py + 54, 156, 1, '#b99a65');
  text(ctx, 'SEASON ENDS DAY 28', px + 13, py + 72, 9, '#6b5335');
  moonIcon(ctx, px + 148, py + 60, 15, '#8f6b3b');
}

export const HUD = {
  market: { x: 20, y: 504, w: 182, h: 42 },
  endDay: { x: 1078, y: 552, w: 182, h: 54 },
  summaryMorning: { x: 520, y: 598, w: 240, h: 48 },
  marketClose: { x: 891, y: 182, w: 38, h: 30 },
  marketBuy: [
    { x: 373, y: 375, w: 224, h: 44 },
    { x: 683, y: 375, w: 224, h: 44 },
  ],
};

export function seedRowRect(index) {
  return { x: 20, y: 126 + index * 72, w: 182, h: 66 };
}

export function toolRect(name) {
  const index = ['water', 'plant', 'harvest', 'pollen'].indexOf(name);
  return { x: 19 + index * 47, y: 703, w: 42, h: 32 };
}

export function sellRect(save) {
  const count = BASKET_ORDER.filter((id) => save.basket[id] > 0).length;
  return { x: 1078, y: 72 + 52 + Math.max(3, count) * 42 + 2, w: 182, h: 28 };
}

function inside(x, y, b) {
  return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
}

export function hudHitTest(x, y, save, ui) {
  if (ui.summaryOpen) {
    if (inside(x, y, HUD.summaryMorning)) return { type: 'morning' };
    if (inside(x, y, { x: 690, y: 156, w: 40, h: 30 })) return { type: 'closeSummary' };
    return { type: 'none' };
  }
  if (ui.marketOpen) {
    if (inside(x, y, HUD.marketClose)) return { type: 'closeMarket' };
    for (let i = 0; i < RARE_SEEDS.length; i += 1) {
      if (inside(x, y, HUD.marketBuy[i])) return { type: 'buyRare', crop: RARE_SEEDS[i] };
    }
    return { type: 'none' };
  }
  if (inside(x, y, HUD.endDay)) return { type: 'endDay' };
  if (inside(x, y, sellRect(save))) return { type: 'sell' };
  if (inside(x, y, HUD.market)) return { type: 'market' };
  for (let i = 0; i < SEED_ORDER.length; i += 1) {
    if (inside(x, y, seedRowRect(i))) return { type: 'seed', crop: SEED_ORDER[i] };
  }
  for (const tool of ['water', 'plant', 'harvest', 'pollen']) {
    if (inside(x, y, toolRect(tool))) return { type: 'tool', tool };
  }
  return null;
}

function drawMarket(ctx, save) {
  ctx.fillStyle = 'rgba(5, 9, 16, 0.68)';
  ctx.fillRect(0, 0, 1280, 800);
  const x = 330;
  const y = 152;
  const w = 620;
  const h = 486;
  r(ctx, x + 7, y + 8, w, h, 'rgba(0,0,0,0.5)');
  r(ctx, x, y, w, h, '#422b1f');
  r(ctx, x + 3, y + 3, w - 6, h - 6, '#835836');
  r(ctx, x + 7, y + 7, w - 14, h - 14, '#e4ce99');
  r(ctx, x + 8, y + 8, w - 16, 3, '#f9e8bd');
  for (let i = 0; i < 12; i += 1) r(ctx, x + 12, y + 24 + i * 37, w - 24, 1, 'rgba(132, 97, 58, 0.12)');
  text(ctx, 'DUSK SEED STALL', x + 26, y + 47, 26, '#4d3321', FONT.display, 'left', 'bold');
  text(ctx, 'Two rare packets. Both can birth new neighbours.', x + 28, y + 67, 10, '#775a39');
  text(ctx, '×', x + 902, y + 53, 22, '#5e3e28', FONT.display, 'center', 'bold');
  r(ctx, x + 26, y + 81, w - 52, 1, '#b49560');
  for (let i = 0; i < RARE_SEEDS.length; i += 1) {
    const cropId = RARE_SEEDS[i];
    const crop = CROPS[cropId];
    const cx = x + 42 + i * 309;
    const cy = y + 98;
    r(ctx, cx + 2, cy + 3, 266, 250, 'rgba(70, 46, 29, 0.22)');
    r(ctx, cx, cy, 266, 250, '#a88656');
    r(ctx, cx + 2, cy + 2, 262, 246, i === 0 ? '#e9d9ac' : '#ecd0a5');
    r(ctx, cx + 3, cy + 3, 260, 2, '#fff1c8');
    drawCropIcon(ctx, cropId, cx + 87, cy + 17, 88, 4, 3.2);
    text(ctx, crop.name.toUpperCase(), cx + 133, cy + 128, 18, '#51351f', FONT.display, 'center', 'bold');
    text(ctx, i === 0 ? 'A cool moon-striped melon.' : 'A pepper that keeps a coal of dusk.', cx + 133, cy + 146, 8, '#7e5f39', FONT.ui, 'center');
    text(ctx, `${crop.seed} COINS`, cx + 133, cy + 171, 14, '#9c4825', FONT.ui, 'center', 'bold');
    text(ctx, `SALE ${crop.sell}c · ${save.seeds[cropId]} IN SATCHEL`, cx + 133, cy + 185, 8, '#715533', FONT.ui, 'center');
    r(ctx, cx + 30, cy + 198, 206, 38, '#5a3a24');
    r(ctx, cx + 32, cy + 200, 202, 34, save.coins >= crop.seed ? '#ba8b45' : '#907f61');
    r(ctx, cx + 33, cy + 201, 200, 2, '#e2bb6b');
    text(ctx, save.coins >= crop.seed ? `BUY · ${crop.seed}c` : 'NOT ENOUGH COINS', cx + 133, cy + 222, 10, '#3e2a1b', FONT.ui, 'center', 'bold');
  }
  r(ctx, x + 42, y + 373, w - 84, 1, '#b49560');
  text(ctx, 'POLLEN NOTE', x + 42, y + 397, 9, '#6f4a2e', FONT.ui, 'left', 'bold');
  text(ctx, 'Plant a rare seed beside a flowering crop. Pollen crosses at dusk; the neighbour changes by morning.', x + 42, y + 413, 9, '#6f4a2e');
  text(ctx, 'Click × or press Esc to return to the beds.', x + 42, y + 432, 8, '#8c7049');
  text(ctx, `SEED SATCHEL · ${money(save.coins)} COINS`, x + w - 42, y + 445, 9, '#8c7049', FONT.ui, 'right');
}

function drawSummary(ctx, save, ui) {
  const exact = ui.summary ?? {
    day: save.day,
    harvested: save.totalHarvests,
    coins: save.coins,
    hybrids: discoveryCount(save),
    planted: save.beds.filter((b) => b.crop).length,
    watered: wateredCount(save),
    festivalDay: save.festivalDay,
  };
  ctx.fillStyle = 'rgba(5, 9, 16, 0.62)';
  ctx.fillRect(0, 0, 1280, 800);
  const x = 292;
  const y = 136;
  const w = 696;
  const h = 516;
  r(ctx, x + 8, y + 9, w, h, 'rgba(0,0,0,0.6)');
  r(ctx, x, y, w, h, '#3b281e');
  r(ctx, x + 3, y + 3, w - 6, h - 6, '#8c5f39');
  r(ctx, x + 7, y + 7, w - 14, h - 14, '#e7d3a0');
  r(ctx, x + 8, y + 8, w - 16, 3, '#fff0c6');
  for (let i = 0; i < 14; i += 1) r(ctx, x + 14, y + 22 + i * 34, w - 28, 1, 'rgba(132, 97, 58, 0.1)');
  text(ctx, `DAY ${exact.day} COMPLETE`, x + w / 2, y + 62, 31, '#49301e', FONT.display, 'center', 'bold');
  text(ctx, 'DUSK SETTLES OVER FIREFLY ACRES', x + w / 2, y + 82, 9, '#7c5b38', FONT.ui, 'center');
  r(ctx, x + 48, y + 94, w - 96, 2, '#b2925d');
  const stats = [
    ['HARVESTED', String(exact.harvested), 'CROPS PICKED THIS SPRING'],
    ['COINS', money(exact.coins), 'IN THE TIN'],
    ['HYBRIDS DISCOVERED', `${exact.hybrids}/6`, 'CROSS-POLLINATED'],
    ['BEDS PLANTED', `${exact.planted}/12`, 'TWELVE RAISED BEDS'],
    ['WATERED', `${exact.watered}/12`, 'BEFORE THE LANTERN'],
  ];
  for (let i = 0; i < stats.length; i += 1) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const bx = x + 36 + col * 316;
    const by = y + 112 + row * 92;
    const bw = 292;
    const bh = 78;
    if (i === 4) {
      r(ctx, x + 36, by, 604, 78, 'rgba(129, 96, 50, 0.16)');
      r(ctx, x + 37, by + 1, 602, 1, 'rgba(255, 240, 195, 0.65)');
      text(ctx, stats[i][0], x + 320, by + 21, 8, '#7c5a35', FONT.ui, 'center');
      text(ctx, stats[i][1], x + 320, by + 51, 26, '#8e3f27', FONT.ui, 'center', 'bold');
      text(ctx, stats[i][2], x + 320, by + 67, 8, '#876b44', FONT.ui, 'center');
    } else {
      r(ctx, bx + 2, by + 3, bw, bh, 'rgba(111, 78, 43, 0.12)');
      r(ctx, bx, by, bw, bh, '#d8c18c');
      r(ctx, bx + 1, by + 1, bw - 2, 1, '#f6e5b9');
      text(ctx, stats[i][0], bx + 15, by + 19, 8, '#7c5a35');
      text(ctx, stats[i][1], bx + 15, by + 55, 31, i === 1 ? '#a56823' : '#52371f', FONT.ui, 'left', 'bold');
      text(ctx, stats[i][2], bx + bw - 14, by + 43, 7, '#8e7249', FONT.ui, 'right');
    }
  }
  const nx = x + 36;
  const ny = y + 394;
  r(ctx, nx, ny, w - 72, 58, '#5c3c26');
  r(ctx, nx + 2, ny + 2, w - 76, 54, '#f0ddaa');
  r(ctx, nx + 3, ny + 3, w - 78, 2, '#fff3ca');
  text(ctx, 'NEXT', nx + 18, ny + 20, 8, '#8b673c', FONT.ui, 'left', 'bold');
  text(ctx, `SPRING FESTIVAL · DAY ${exact.festivalDay}`, nx + 18, ny + 43, 19, '#9a4327', FONT.ui, 'left', 'bold');
  text(ctx, 'THE WHOLE ALLOTMENT WILL GATHER', nx + w - 90, ny + 40, 8, '#7c5b36', FONT.ui, 'right');
  const b = HUD.summaryMorning;
  r(ctx, b.x + 2, b.y + 3, b.w, b.h, 'rgba(83, 54, 31, 0.3)');
  r(ctx, b.x, b.y, b.w, b.h, '#6c472a');
  r(ctx, b.x + 2, b.y + 2, b.w - 4, b.h - 4, '#bb8a42');
  r(ctx, b.x + 3, b.y + 3, b.w - 6, 2, '#f2cd70');
  text(ctx, 'MORNING →', b.x + b.w / 2, b.y + 31, 18, '#3c291a', FONT.display, 'center', 'bold');
  text(ctx, '×', x + 710, y + 32, 21, '#5f402b', FONT.display, 'center', 'bold');
}

function drawFloaters(ctx, ui) {
  if (!ui.floaters) return;
  for (const f of ui.floaters) {
    const age = f.life ?? 1;
    ctx.globalAlpha = Math.max(0, Math.min(1, age));
    const w = Math.max(132, String(f.text).length * 14 + 48);
    r(ctx, f.x - w / 2 + 3, f.y + 3, w, 45, 'rgba(0,0,0,0.4)');
    r(ctx, f.x - w / 2, f.y, w, 45, '#5c3b23');
    r(ctx, f.x - w / 2 + 2, f.y + 2, w - 4, 41, '#f4d26e');
    r(ctx, f.x - w / 2 + 3, f.y + 3, w - 6, 2, '#fff0ac');
    coinIcon(ctx, f.x - w / 2 + 9, f.y + 11, 24);
    text(ctx, f.text, f.x + 7, f.y + 30, 21, '#4a2e18', FONT.ui, 'center', 'bold');
    ctx.globalAlpha = 1;
  }
}

function drawToast(ctx, ui) {
  if (!ui.toast) return;
  const message = ui.toast.text;
  const width = Math.min(548, Math.max(240, message.length * 7 + 40));
  const x = 639 - width / 2;
  const y = 83;
  ctx.globalAlpha = Math.min(1, ui.toast.life * 2);
  r(ctx, x + 3, y + 3, width, 28, 'rgba(4, 8, 11, 0.45)');
  r(ctx, x, y, width, 28, '#4d3322');
  r(ctx, x + 2, y + 2, width - 4, 24, '#e5cf9c');
  r(ctx, x + 3, y + 3, width - 6, 2, '#f8e8bd');
  text(ctx, message, 639, y + 19, 9, '#44301f', FONT.ui, 'center', 'bold');
  ctx.globalAlpha = 1;
}

export function drawHud(ctx, save, ui, t) {
  drawTopBar(ctx, save);
  drawSeedPanel(ctx, save, ui);
  drawHarvestPanel(ctx, save, ui);
  drawToolPanel(ctx, save, ui);
  drawCalendar(ctx, save);
  drawToast(ctx, ui);
  drawFloaters(ctx, ui);
  if (ui.marketOpen) drawMarket(ctx, save);
  if (ui.summaryOpen) drawSummary(ctx, save, ui);
}
