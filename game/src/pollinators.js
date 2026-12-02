// Bees and fireflies drift over the allotment carrying visible pollen. Each route is derived from
// the fixed seed and the bed positions, so the same evening paints the same quiet choreography.
import { bedRect } from './save.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function center(id) {
  const r = bedRect(id);
  return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
}

export function createPollinatorScene(seed = 0xf1ac14) {
  const rng = mulberry32(seed);
  const fireflies = [];
  for (const bedId of [3, 11, 6, 10]) {
    const c = center(bedId);
    for (let i = 0; i < 4; i += 1) {
      fireflies.push({
        bedId,
        x: c.x + (rng() - 0.5) * 138,
        y: c.y + (rng() - 0.5) * 92,
        phase: rng() * Math.PI * 2,
        speed: 0.25 + rng() * 0.35,
        radius: 5 + rng() * 12,
        size: rng() > 0.55 ? 3 : 2,
      });
    }
  }
  const bees = [
    { from: 3, to: 7, phase: 0.08, speed: 0.14, bow: 26 },
    { from: 11, to: 8, phase: 0.53, speed: 0.11, bow: -18 },
    { from: 0, to: 6, phase: 0.78, speed: 0.09, bow: 20 },
    { from: 10, to: 11, phase: 0.33, speed: 0.12, bow: 12 },
  ];
  const pollen = [];
  for (let i = 0; i < 18; i += 1) {
    const bee = bees[i % bees.length];
    const c = center(bee.to);
    pollen.push({
      x: c.x + (rng() - 0.5) * 70,
      y: c.y + (rng() - 0.5) * 46,
      phase: rng() * 6.28,
      drift: 4 + rng() * 9,
      size: rng() > 0.5 ? 2 : 1,
    });
  }
  return { fireflies, bees, pollen };
}

function beePoint(bee, progress) {
  const a = center(bee.from);
  const b = center(bee.to);
  const u = progress % 1;
  const arc = Math.sin(u * Math.PI) * bee.bow;
  return {
    x: a.x + (b.x - a.x) * u + arc,
    y: a.y + (b.y - a.y) * u + Math.sin(u * Math.PI * 2) * 4,
  };
}

function fireflyPoint(fly, t) {
  const orbit = t * fly.speed + fly.phase;
  return {
    x: fly.x + Math.cos(orbit) * fly.radius,
    y: fly.y + Math.sin(orbit * 0.8 + fly.phase) * fly.radius * 0.5,
    blink: 0.35 + ((Math.sin(t * 2.3 + fly.phase) + 1) * 0.5) * 0.65,
  };
}

function dot(ctx, x, y, size, color, alpha = 1) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), size, size);
  ctx.globalAlpha = 1;
}

function glow(ctx, x, y, radius, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(0.25, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function drawBee(ctx, bee, t, focused) {
  const progress = (bee.phase + t * bee.speed) % 1;
  const point = beePoint(bee, progress);
  const sway = Math.sin(t * 10 + bee.phase * 10);
  if (focused) {
    for (let i = 0; i <= 13; i += 1) {
      const u = Math.max(0, Math.min(1, progress - i * 0.025));
      const p = beePoint(bee, u);
      dot(ctx, p.x, p.y, i % 2 ? 2 : 1, i < 5 ? '#ffe081' : '#d7b96e', 0.45 - i * 0.025);
    }
    dot(ctx, point.x, point.y, 13, '#ffe08a', 0.13);
  } else {
    for (let i = 1; i <= 5; i += 1) {
      const p = beePoint(bee, progress - i * 0.017);
      dot(ctx, p.x, p.y, 1, '#e6c46f', 0.2 - i * 0.025);
    }
  }
  dot(ctx, point.x - 3, point.y + sway, 2, '#f4e3b4', 0.85);
  dot(ctx, point.x + 1, point.y - sway, 2, '#f4e3b4', 0.85);
  dot(ctx, point.x - 1, point.y, 6, '#e8bb45', 1);
  dot(ctx, point.x, point.y + 1, 4, '#3b2b1d', 1);
  dot(ctx, point.x + 1, point.y, 2, '#ffdf63', 1);
  dot(ctx, point.x + 4, point.y - 1, 2, '#2f241c', 1);
}

function drawFirefly(ctx, fly, t) {
  const p = fireflyPoint(fly, t);
  for (let i = 1; i <= 4; i += 1) {
    dot(ctx, p.x - i * 2.2, p.y + Math.sin(t * 2 + fly.phase - i) * 1.4, i < 3 ? 1 : 2, '#d9e88b', p.blink * (0.18 - i * 0.025));
  }
  glow(ctx, p.x, p.y, 11 + fly.size * 2, `rgba(226, 255, 154, ${0.09 * p.blink})`);
  dot(ctx, p.x, p.y, fly.size, '#efff9a', p.blink);
  dot(ctx, p.x - 1, p.y - 1, 1, '#ffffd2', p.blink);
}

export function drawPollinators(ctx, scene, t, options = {}) {
  const { focus = null, showPollen = true } = options;
  for (const fly of scene.fireflies) drawFirefly(ctx, fly, t);
  for (const bee of scene.bees) drawBee(ctx, bee, t, focus && bee.from === focus.source && bee.to === focus.target);
  if (!showPollen) return;
  for (const puff of scene.pollen) {
    const blink = (Math.sin(t * 1.8 + puff.phase) + 1) * 0.5;
    dot(ctx, puff.x + Math.sin(t + puff.phase) * puff.drift, puff.y + Math.cos(t * 0.8 + puff.phase) * 3, puff.size, '#ffe276', 0.18 + blink * 0.28);
  }
}
