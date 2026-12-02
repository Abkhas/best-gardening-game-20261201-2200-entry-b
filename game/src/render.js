// The dusk painter: indigo grass, wet and cracked soil, a teal pond, glowing lantern light, twelve
// raised beds drawn as the hero, plus every crop, pollinator, water arc and gardener sprite.
import { CROPS, FONT, LAYOUT, PALETTE, VIEW } from './config.js';
import { bedRect } from './save.js';
import { drawBedCrops, drawCropBody } from './plants.js';
import { drawPollinators } from './pollinators.js';
import { moistureColor, moistureLabel } from './soil.js';

export const DEFAULT_CAMERA = { zoom: 1, cx: LAYOUT.garden.x + LAYOUT.garden.w / 2, cy: LAYOUT.garden.y + LAYOUT.garden.h / 2 };

export function screenToWorld(sx, sy, camera = DEFAULT_CAMERA) {
  const g = LAYOUT.garden;
  return {
    x: camera.cx + (sx - (g.x + g.w / 2)) / camera.zoom,
    y: camera.cy + (sy - (g.y + g.h / 2)) / camera.zoom,
  };
}

export function worldToScreen(wx, wy, camera = DEFAULT_CAMERA) {
  const g = LAYOUT.garden;
  return {
    x: g.x + g.w / 2 + (wx - camera.cx) * camera.zoom,
    y: g.y + g.h / 2 + (wy - camera.cy) * camera.zoom,
  };
}

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawGardenGround(ctx, t) {
  const g = LAYOUT.garden;
  const grad = ctx.createLinearGradient(0, g.y, 0, g.y + g.h);
  grad.addColorStop(0, '#1c3338');
  grad.addColorStop(0.46, '#243d3c');
  grad.addColorStop(1, '#172c31');
  ctx.fillStyle = grad;
  ctx.fillRect(g.x, g.y, g.w, g.h);

  for (let i = 0; i < 140; i += 1) {
    const x = g.x + 8 + hash(i * 3.1) * (g.w - 16);
    const y = g.y + 8 + hash(i * 7.7 + 4) * (g.h - 16);
    const c = i % 5 === 0 ? '#3f5b4b' : i % 3 === 0 ? '#2b4943' : '#203a3a';
    rect(ctx, x, y, i % 7 === 0 ? 2 : 1, 1, c);
  }
  for (let x = g.x + 18; x < g.x + g.w - 8; x += 56) {
    rect(ctx, x, g.y + 10, 1, g.h - 20, 'rgba(89, 132, 109, 0.08)');
  }
  rect(ctx, g.x + 3, g.y + 3, g.w - 6, 1, '#45604e');
  rect(ctx, g.x + 3, g.y + g.h - 4, g.w - 6, 1, '#13282c');
}

function drawPond(ctx, t) {
  const p = LAYOUT.pond;
  rect(ctx, p.x - 4, p.y - 3, p.w + 8, p.h + 7, '#13262b');
  const grad = ctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y + p.h);
  grad.addColorStop(0, '#185861');
  grad.addColorStop(0.45, '#226f78');
  grad.addColorStop(1, '#164953');
  ctx.fillStyle = grad;
  ctx.fillRect(p.x, p.y, p.w, p.h);
  rect(ctx, p.x + 2, p.y + 2, p.w - 4, 2, '#63b9ad');
  rect(ctx, p.x + 3, p.y + 4, p.w - 12, 1, '#317f81');
  for (let i = 0; i < 8; i += 1) {
    const y = p.y + 10 + i * 6;
    const x = p.x + 12 + hash(i + 2.2) * (p.w - 42);
    rect(ctx, x, y, 8 + hash(i * 4.4) * 18, 1, i % 2 ? '#4c9a96' : '#2d7d83');
  }
  rect(ctx, p.x + 96, p.y + 10, 4, 2, '#d7edc4');
  rect(ctx, p.x + 98, p.y + 12, 3, 1, '#d7edc4');
  const padXs = [18, 43, 116];
  for (let i = 0; i < padXs.length; i += 1) {
    const x = p.x + padXs[i];
    const y = p.y + 25 + i * 9;
    rect(ctx, x, y, 14, 6, '#245b46');
    rect(ctx, x + 2, y - 1, 10, 6, '#397c57');
    rect(ctx, x + 6, y, 2, 3, '#1c4b3d');
  }
  rect(ctx, p.x + 47, p.y + 24, 3, 3, '#edb6c5');
  rect(ctx, p.x + 48, p.y + 22, 1, 2, '#f5d8d4');
  for (let i = 0; i < 6; i += 1) {
    const x = p.x + 4 + i * 5;
    const h = 9 + (i % 3) * 4;
    rect(ctx, x, p.y - h + 3, 1, h, '#395c3a');
    rect(ctx, x + (i % 2 ? 1 : -1), p.y - h + 2, 2, 2, '#52753e');
  }
  ctx.globalAlpha = 0.2 + (Math.sin(t * 1.8) + 1) * 0.07;
  rect(ctx, p.x + 56, p.y + 34, 52, 1, '#9ae0d0');
  rect(ctx, p.x + 68, p.y + 38, 30, 1, '#9ae0d0');
  ctx.globalAlpha = 1;
}

function drawFenceAndTrees(ctx, t) {
  const g = LAYOUT.garden;
  const y = 88;
  rect(ctx, g.x + 4, y + 38, g.w - 8, 11, '#1b252c');
  for (let i = 0; i < 12; i += 1) {
    const x = g.x + 390 + i * 55;
    const h = 27 + (i % 4) * 7;
    rect(ctx, x - 10, y - h + 37, 20, h, i % 2 ? '#152f2d' : '#173833');
    for (let n = 0; n < 4; n += 1) {
      rect(ctx, x - 13 + n * 7, y - h + 40 + (n % 2) * 4, 8, 7, '#1e4137');
    }
  }
  rect(ctx, g.x + 382, y, g.w - 390, 1, '#5b4632');
  for (let i = 0; i < 22; i += 1) {
    const x = g.x + 390 + i * 28;
    rect(ctx, x, y + 2, 3, 36, '#6c4d34');
    rect(ctx, x + 1, y + 2, 1, 34, '#9f7448');
    rect(ctx, x - 1, y + 4, 5, 2, '#4d3526');
    rect(ctx, x - 1, y + 28, 5, 2, '#4d3526');
  }
  rect(ctx, g.x + 382, y + 15, g.w - 390, 2, '#5a3d2b');
  rect(ctx, g.x + 382, y + 19, g.w - 390, 1, '#8f6945');
  for (let i = 0; i < 7; i += 1) {
    const x = g.x + 405 + i * 91;
    ctx.globalAlpha = 0.55 + (Math.sin(t * 1.2 + i) + 1) * 0.2;
    rect(ctx, x, y + 11, 3, 3, '#ffd064');
    ctx.globalAlpha = 1;
  }
}

function drawLanternPost(ctx, t) {
  const l = LAYOUT.lantern;
  rect(ctx, l.x - 3, l.y + 49, 18, 2, '#865c36');
  rect(ctx, l.x + 2, l.y + 8, 8, 45, '#4d3528');
  rect(ctx, l.x + 4, l.y + 10, 2, 38, '#8e6848');
  rect(ctx, l.x - 2, l.y + 42, 16, 3, '#9a6c40');
  rect(ctx, l.x + 1, l.y + 3, 11, 12, '#3a2b24');
  rect(ctx, l.x + 2, l.y + 5, 9, 9, '#ffcf67');
  rect(ctx, l.x + 3, l.y + 6, 3, 5, '#fff0ac');
  rect(ctx, l.x, l.y + 1, 13, 2, '#c08a4b');
  rect(ctx, l.x + 4, l.y - 1, 5, 3, '#5e3b2a');
  ctx.globalAlpha = 0.24 + (Math.sin(t * 2.1) + 1) * 0.05;
  rect(ctx, l.x - 4, l.y + 2, 22, 16, '#ffbe54');
  ctx.globalAlpha = 1;
}

function drawBed(ctx, bed, t, ui) {
  const r = bedRect(bed.id);
  rect(ctx, r.x + 3, r.y + 6, r.w, r.h, 'rgba(4, 10, 14, 0.55)');
  rect(ctx, r.x, r.y, r.w, r.h, '#3a251c');
  rect(ctx, r.x + 2, r.y + 2, r.w - 4, r.h - 4, PALETTE.wood);
  rect(ctx, r.x + 3, r.y + 3, r.w - 6, r.h - 9, '#8b613d');
  rect(ctx, r.x + 5, r.y + 5, r.w - 10, 2, '#b17d4d');
  for (let i = 0; i < 5; i += 1) {
    rect(ctx, r.x + 6 + i * 38, r.y + 2, 1, 5, '#4b3023');
    rect(ctx, r.x + 6 + i * 38, r.y + r.h - 7, 1, 5, '#4b3023');
  }
  const soil = { x: r.x + 8, y: r.y + 10, w: r.w - 16, h: r.h - 18 };
  const wet = bed.moisture >= 55;
  rect(ctx, soil.x, soil.y, soil.w, soil.h, wet ? PALETTE.wetSoil : PALETTE.drySoil);
  for (let i = 0; i < 82; i += 1) {
    const x = soil.x + 2 + hash(bed.id * 91 + i * 3.7) * (soil.w - 5);
    const y = soil.y + 2 + hash(bed.id * 53 + i * 8.1) * (soil.h - 5);
    const color = wet
      ? i % 9 === 0 ? '#517072' : i % 4 === 0 ? '#26241f' : '#3d352c'
      : i % 8 === 0 ? '#9b815f' : i % 3 === 0 ? '#5e4b38' : '#8a7052';
    rect(ctx, x, y, i % 5 === 0 ? 3 : 2, 1, color);
  }
  if (wet) {
    rect(ctx, soil.x + 4, soil.y + 4, soil.w - 8, 1, '#466063');
    for (let i = 0; i < 5; i += 1) {
      const x = soil.x + 12 + hash(bed.id + i * 8) * (soil.w - 28);
      const y = soil.y + 12 + hash(bed.id * 4 + i) * (soil.h - 30);
      rect(ctx, x, y, 7, 1, '#5b7778');
      rect(ctx, x + 2, y + 1, 3, 1, '#769291');
    }
  } else {
    for (let i = 0; i < 5; i += 1) {
      const x = soil.x + 10 + i * 32;
      const y = soil.y + 28 + (i % 3) * 26;
      rect(ctx, x, y, 19, 1, '#3f3327');
      rect(ctx, x + 5, y + 1, 1, 9, '#3f3327');
      rect(ctx, x + 12, y - 5, 1, 6, '#493b2c');
    }
  }
  ctx.save();
  drawBedCrops(ctx, bed, r, t);
  ctx.restore();

  const labelW = Math.min(132, r.w - 20);
  rect(ctx, r.x + 7, r.y + 7, labelW, 15, 'rgba(31, 22, 18, 0.74)');
  ctx.fillStyle = '#dec798';
  ctx.font = `9px ${FONT.ui}`;
  ctx.textBaseline = 'middle';
  const label = bed.crop ? `${CROPS[bed.crop].name.toUpperCase()} ${bed.stage}/4` : 'FALLOW';
  ctx.fillText(label, r.x + 11, r.y + 14.5);
  if (bed.crop) {
    for (let s = 1; s <= 4; s += 1) {
      rect(ctx, r.x + labelW - 30 + (s - 1) * 6, r.y + 12, 4, 4, s <= bed.stage ? (bed.stage === 4 ? PALETTE.gold : '#afca6a') : '#594b3c');
    }
  }
  if (bed.stage === 4 && bed.crop) {
    const pulse = 0.65 + (Math.sin(t * 2.8) + 1) * 0.16;
    ctx.globalAlpha = pulse;
    rect(ctx, r.x + r.w - 53, r.y + 7, 46, 15, '#7c5a20');
    rect(ctx, r.x + r.w - 51, r.y + 9, 42, 11, '#f4c650');
    ctx.fillStyle = '#3a2819';
    ctx.font = `bold 9px ${FONT.ui}`;
    ctx.fillText('READY', r.x + r.w - 43, r.y + 15);
    ctx.globalAlpha = 1;
  }
  const moist = ui.showMoisture || ui.hoverBed === bed.id;
  if (moist) {
    const x = r.x + 12;
    const y = r.y + r.h - 16;
    rect(ctx, x, y, 92, 11, 'rgba(20, 24, 23, 0.82)');
    rect(ctx, x + 2, y + 2, 88, 7, '#342e27');
    rect(ctx, x + 2, y + 2, 88 * (bed.moisture / 100), 7, moistureColor(bed.moisture));
    ctx.fillStyle = '#f3e7c7';
    ctx.font = `bold 7px ${FONT.ui}`;
    ctx.fillText(`${bed.moisture}%`, x + 64, y + 6);
  }
  if (ui.hoverBed === bed.id) {
    ctx.strokeStyle = '#f9d578';
    ctx.lineWidth = 2;
    ctx.strokeRect(r.x + 1, r.y + 1, r.w - 2, r.h - 2);
    if (ui.tool === 'pollen' && bed.stage >= 3) {
      ctx.strokeStyle = 'rgba(255, 225, 127, 0.7)';
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6);
      ctx.setLineDash([]);
    }
  }
  if (ui.pollenSource === bed.id) {
    ctx.strokeStyle = '#ffe482';
    ctx.lineWidth = 3;
    ctx.strokeRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4);
  }
  if (bed.pendingHybrid) {
    const cx = r.x + r.w / 2;
    const cy = r.y + 29 + Math.sin(t * 2.3) * 3;
    ctx.globalAlpha = 0.75;
    rect(ctx, cx - 5, cy, 10, 1, '#ffe990');
    rect(ctx, cx, cy - 5, 1, 10, '#ffe990');
    rect(ctx, cx - 1, cy - 1, 3, 3, '#fff5c4');
    ctx.globalAlpha = 1;
  }
}

export { drawGardenGround, drawPond, drawFenceAndTrees, drawLanternPost, drawBed };

function drawWaterArc(ctx, from, to, t) {
  const midX = (from.x + to.x) / 2;
  const midY = Math.min(from.y, to.y) - 38;
  ctx.strokeStyle = 'rgba(145, 220, 221, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.quadraticCurveTo(midX, midY, to.x, to.y);
  ctx.stroke();
  for (let i = 0; i < 17; i += 1) {
    const u = ((i / 17) + t * 0.35) % 1;
    const x = (1 - u) * (1 - u) * from.x + 2 * (1 - u) * u * midX + u * u * to.x;
    const y = (1 - u) * (1 - u) * from.y + 2 * (1 - u) * u * midY + u * u * to.y;
    rect(ctx, x, y, i % 4 === 0 ? 3 : 2, i % 3 === 0 ? 3 : 2, i % 2 ? '#b9f3ee' : '#65c8cb');
  }
  for (let i = 0; i < 8; i += 1) {
    const angle = i * 0.8 + t;
    const x = to.x + Math.cos(angle) * (8 + i * 2);
    const y = to.y + Math.sin(angle) * 4;
    ctx.globalAlpha = 0.3 + (Math.sin(t * 3 + i) + 1) * 0.2;
    rect(ctx, x, y, 2, 2, '#bfeee4');
    ctx.globalAlpha = 1;
  }
}

function drawHeldCrop(ctx, cropId, x, y, t) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, 0, x, y, 42);
  glow.addColorStop(0, 'rgba(255, 236, 139, 0.44)');
  glow.addColorStop(1, 'rgba(255, 219, 89, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 44, y - 44, 88, 88);
  ctx.translate(x, y + 16);
  ctx.scale(2.45, 2.45);
  drawCropBody(ctx, cropId, 4, t);
  ctx.restore();
  const spin = t * 1.6;
  for (let i = 0; i < 5; i += 1) {
    const angle = spin + (i / 5) * Math.PI * 2;
    rect(ctx, x + Math.cos(angle) * 22, y + Math.sin(angle) * 14 - 8, 2, 2, '#fff1ad');
  }
}

function drawGardener(ctx, ui, t) {
  const g = ui.gardener ?? { x: 758, y: 626, action: 'idle' };
  const dir = ui.facing ?? 1;
  const scale = 2.25;
  ctx.save();
  ctx.translate(Math.round(g.x), Math.round(g.y));
  ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#071014';
  ctx.beginPath();
  ctx.ellipse(0, 2, 30, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.scale(dir * scale, scale);
  rect(ctx, -9, -7, 6, 7, '#3c2d24');
  rect(ctx, 3, -7, 6, 7, '#3c2d24');
  rect(ctx, -8, -5, 9, 3, '#5b4230');
  rect(ctx, -10, -27, 20, 20, '#2e5861');
  rect(ctx, -8, -26, 16, 16, '#427a7d');
  rect(ctx, -7, -25, 4, 12, '#5b9991');
  rect(ctx, -11, -24, 4, 13, '#24484f');
  rect(ctx, 7, -24, 4, 10, '#24484f');
  rect(ctx, -7, -31, 14, 6, '#d3a36c');
  rect(ctx, -5, -30, 10, 3, '#e5bc82');
  rect(ctx, -15, -36, 30, 4, '#b88948');
  rect(ctx, -13, -35, 26, 2, '#e1b660');
  rect(ctx, -8, -43, 16, 8, '#c99a4d');
  rect(ctx, -6, -42, 12, 3, '#ecc36e');
  rect(ctx, -8, -39, 16, 2, '#6f452d');
  rect(ctx, -6, -38, 12, 2, '#f0cf81');
  rect(ctx, 4, -30, 2, 2, '#3b261c');
  const armSwing = Math.sin(t * 1.8) * 1;
  rect(ctx, 8, -23 + armSwing, 9, 4, '#3b6b6f');
  rect(ctx, 15, -22 + armSwing, 4, 4, '#d3a36c');
  rect(ctx, 17, -19 + armSwing, 10, 8, '#a67837');
  rect(ctx, 19, -21 + armSwing, 8, 3, '#d8a84f');
  rect(ctx, 25, -17 + armSwing, 5, 2, '#f1c962');
  rect(ctx, 28, -20 + armSwing, 2, 5, '#6e4b2d');
  rect(ctx, 18, -13 + armSwing, 7, 2, '#65452b');
  if (g.action === 'harvest') {
    rect(ctx, 12, -28, 8, 4, '#3b6b6f');
    rect(ctx, 17, -31, 5, 5, '#d3a36c');
  }
  if (g.action === 'plant') {
    rect(ctx, -16, -22, 7, 4, '#3b6b6f');
    rect(ctx, -18, -24, 5, 5, '#d3a36c');
    rect(ctx, -20, -22, 3, 3, '#e5d39f');
  }
  if (g.action === 'pollen') {
    rect(ctx, 10, -28, 9, 4, '#3b6b6f');
    rect(ctx, 16, -33, 3, 9, '#9c6f3c');
    rect(ctx, 15, -36, 5, 4, '#f6d36c');
  }
  ctx.restore();

  if (g.action === 'water' && ui.waterTarget) {
    const from = { x: g.x + dir * 61, y: g.y - 40 };
    drawWaterArc(ctx, from, ui.waterTarget, t);
  }
  if (ui.heldCrop) {
    drawHeldCrop(ctx, ui.heldCrop, g.x + dir * 24, g.y - 54, t);
  }
}

function drawPollinationHint(ctx, save, ui, t) {
  if (!ui.sparkle) return;
  const r = bedRect(ui.sparkle.bedId);
  const cx = r.x + r.w / 2;
  const cy = r.y + 30 + Math.sin(t * 2.3) * 2;
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 3; i += 1) {
    const radius = 14 + i * 7 + ((t * 9 + i * 6) % 8);
    ctx.strokeStyle = 'rgba(255, 226, 120, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0.15, 2.3);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  rect(ctx, cx - 5, cy - 5, 10, 10, 'rgba(255, 219, 92, 0.18)');
  rect(ctx, cx - 5, cy, 10, 1, '#ffe68a');
  rect(ctx, cx, cy - 5, 1, 10, '#ffe68a');
  rect(ctx, cx - 1, cy - 1, 3, 3, '#fff5c5');
  const label = ui.sparkle.label ?? 'Sunberry?';
  const w = Math.max(82, label.length * 7 + 18);
  rect(ctx, cx - w / 2, cy - 26, w, 17, 'rgba(47, 36, 22, 0.9)');
  rect(ctx, cx - w / 2 + 2, cy - 24, w - 4, 13, 'rgba(255, 226, 126, 0.15)');
  ctx.fillStyle = '#ffeca6';
  ctx.font = `bold 10px ${FONT.ui}`;
  ctx.textAlign = 'center';
  ctx.fillText(label, cx, cy - 15);
  ctx.textAlign = 'start';
}

function drawDuskWash(ctx, ui, t) {
  const g = LAYOUT.garden;
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x, g.y, g.w, g.h);
  ctx.clip();
  const warm = ctx.createRadialGradient(1014, 128, 8, 1014, 128, 260);
  warm.addColorStop(0, 'rgba(255, 189, 84, 0.16)');
  warm.addColorStop(0.35, 'rgba(255, 166, 67, 0.06)');
  warm.addColorStop(1, 'rgba(255, 146, 44, 0)');
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = warm;
  ctx.fillRect(g.x, g.y, g.w, g.h);
  ctx.globalCompositeOperation = 'source-over';
  const shade = ctx.createRadialGradient(g.x + g.w / 2, g.y + g.h / 2, 170, g.x + g.w / 2, g.y + g.h / 2, 520);
  shade.addColorStop(0, 'rgba(9, 15, 28, 0)');
  shade.addColorStop(1, 'rgba(7, 11, 22, 0.48)');
  ctx.fillStyle = shade;
  ctx.fillRect(g.x, g.y, g.w, g.h);
  for (let i = 0; i < 9; i += 1) {
    const x = g.x + 34 + hash(i * 9.1) * (g.w - 68);
    const y = g.y + 18 + hash(i * 3.8) * (g.h - 36);
    ctx.globalAlpha = 0.15 + (Math.sin(t * 1.2 + i) + 1) * 0.12;
    rect(ctx, x, y, 1, 1, '#a6d6c8');
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

export function render(ctx, save, ui, scene, t) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  const bg = ctx.createLinearGradient(0, 0, VIEW.width, VIEW.height);
  bg.addColorStop(0, '#0e1324');
  bg.addColorStop(0.5, '#151b32');
  bg.addColorStop(1, '#0b111f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const camera = ui.camera ?? DEFAULT_CAMERA;
  const g = LAYOUT.garden;
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x, g.y, g.w, g.h);
  ctx.clip();
  ctx.translate(g.x + g.w / 2, g.y + g.h / 2);
  ctx.scale(camera.zoom, camera.zoom);
  ctx.translate(-camera.cx, -camera.cy);
  drawGardenGround(ctx, t);
  drawPond(ctx, t);
  drawFenceAndTrees(ctx, t);
  drawLanternPost(ctx, t);
  for (const bed of save.beds) drawBed(ctx, bed, t, ui);
  drawPollinators(ctx, scene, t, { focus: ui.pollenFocus ?? null });
  drawGardener(ctx, ui, t);
  drawPollinationHint(ctx, save, ui, t);
  ctx.restore();
  drawDuskWash(ctx, ui, t);
  ctx.strokeStyle = '#4b3628';
  ctx.lineWidth = 2;
  ctx.strokeRect(g.x, g.y, g.w, g.h);
  ctx.strokeStyle = 'rgba(156, 111, 65, 0.32)';
  ctx.strokeRect(g.x + 3, g.y + 3, g.w - 6, g.h - 6);
}
