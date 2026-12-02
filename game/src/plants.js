// Four readable growth stages for every crop, plus the hand-drawn pixel sprites that make tomato
// orbs, carrot fronds, sunflower faces, strawberry hearts and fat pumpkins distinct at bed size.
import { CROPS } from './config.js';

function p(ctx, color, x, y, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function mound(ctx, wide = 12) {
  p(ctx, '#4c3c2d', -wide, -1, wide * 2, 2);
  p(ctx, '#66523c', -wide + 2, -2, wide * 2 - 5, 2);
  p(ctx, '#887055', -wide + 5, -3, wide - 8, 1);
}

function leafPair(ctx, color, dark, y, spread = 5, lift = 1) {
  p(ctx, dark, -spread, y + lift, spread - 1, 1);
  p(ctx, dark, 2, y + lift, spread - 1, 1);
  p(ctx, color, -spread + 1, y, spread - 1, 1);
  p(ctx, color, 2, y, spread - 1, 1);
  p(ctx, color, -1, y - lift, 2, 1);
}

function sparkle(ctx, color, x, y, t, phase = 0) {
  const twinkle = (Math.sin(t * 2.2 + phase) + 1) * 0.5;
  ctx.globalAlpha = 0.35 + twinkle * 0.55;
  p(ctx, color, x - 3, y, 7, 1);
  p(ctx, color, x, y - 3, 1, 7);
  p(ctx, color, x - 1, y - 1, 3, 3);
  ctx.globalAlpha = 1;
}

function tomatoSprite(ctx, stage, t, pal) {
  mound(ctx, 11);
  const sway = Math.round(Math.sin(t * 1.3) * 0.5);
  if (stage === 1) {
    p(ctx, pal.stem, sway, -10, 1, 9);
    leafPair(ctx, pal.leaf, pal.leafDark, -9, 5, 1);
    p(ctx, pal.leafLight, -4, -10, 2, 1);
    p(ctx, pal.leafLight, 3, -10, 2, 1);
    return;
  }
  const top = stage === 2 ? -20 : stage === 3 ? -26 : -29;
  p(ctx, pal.leafDark, sway - 1, top, 2, -top);
  p(ctx, pal.stem, sway, top + 1, 1, -top - 1);
  for (let i = 0; i < 4; i += 1) {
    const y = -8 - i * (stage === 2 ? 4 : 5);
    const side = i % 2 === 0 ? -1 : 1;
    p(ctx, pal.leafDark, sway + side * 3, y, 5, 2);
    p(ctx, pal.leaf, sway + side * 4, y - 1, 5, 2);
    p(ctx, pal.leafLight, sway + side * 7, y - 1, 2, 1);
    p(ctx, pal.leaf, sway + side * 2, y - 3, 2, 2);
  }
  p(ctx, '#8b633f', 6, -23, 1, 23);
  p(ctx, '#b58b58', 6, -23, 1, 4);
  if (stage === 3) {
    p(ctx, pal.bloom, -5, -18, 2, 2);
    p(ctx, pal.bloom, 1, -22, 2, 2);
    p(ctx, pal.leaf, -4, -17, 1, 1);
    p(ctx, pal.leaf, 2, -21, 1, 1);
    p(ctx, pal.leafLight, -4, -14, 3, 3);
    p(ctx, pal.leaf, 2, -13, 4, 3);
    p(ctx, pal.leafLight, 3, -12, 1, 1);
    p(ctx, pal.leafDark, -3, -13, 1, 1);
  } else if (stage === 4) {
    p(ctx, pal.leafLight, -6, -20, 4, 4);
    p(ctx, pal.fruitDark, -7, -12, 6, 6);
    p(ctx, pal.fruit, -6, -13, 5, 5);
    p(ctx, pal.fruitLight, -5, -12, 2, 2);
    p(ctx, pal.leaf, -7, -14, 2, 1);
    p(ctx, pal.leaf, -5, -15, 2, 1);
    p(ctx, pal.fruitDark, 4, -20, 6, 6);
    p(ctx, pal.fruit, 5, -19, 5, 5);
    p(ctx, pal.fruitLight, 6, -18, 2, 2);
    p(ctx, pal.leaf, 4, -16, 2, 1);
    p(ctx, pal.leaf, 6, -17, 2, 1);
    p(ctx, pal.fruitDark, -3, -25, 5, 5);
    p(ctx, pal.fruit, -2, -24, 4, 4);
    p(ctx, pal.fruitLight, -1, -23, 1, 1);
    sparkle(ctx, pal.fruitLight, 2, -28, t, 1.4);
  }
}

function fern(ctx, x, top, lean, pal) {
  p(ctx, pal.leafDark, x, top, 1, -top);
  for (let y = top + 2; y < -5; y += 3) {
    const side = ((y / 3) | 0) % 2 === 0 ? -1 : 1;
    p(ctx, pal.leaf, x + side * 2, y, 3, 1);
    p(ctx, pal.leafLight, x + side * 3, y - 1, 1, 1);
    p(ctx, pal.leafDark, x + side * lean, y + 1, 2, 1);
  }
}

function carrotSprite(ctx, stage, t, pal) {
  mound(ctx, 10);
  const sway = Math.round(Math.sin(t * 1.1) * 0.6);
  if (stage === 1) {
    fern(ctx, sway - 2, -9, 1, pal);
    fern(ctx, sway + 3, -7, -1, pal);
    return;
  }
  const tops = stage === 2 ? [-15, -12, -16, -10] : stage === 3 ? [-22, -18, -24, -16, -20] : [-27, -23, -29, -20, -25, -18];
  const xs = [-6, -2, 2, 6, 8, -8];
  for (let i = 0; i < tops.length; i += 1) fern(ctx, xs[i] + sway, tops[i], i % 2 ? 1 : -1, pal);
  if (stage === 3) {
    p(ctx, pal.fruitDark, -4, -7, 7, 4);
    p(ctx, pal.fruit, -3, -7, 5, 3);
    p(ctx, pal.fruitLight, -2, -7, 2, 1);
  }
  if (stage === 4) {
    p(ctx, pal.fruitDark, -6, -8, 10, 6);
    p(ctx, pal.fruit, -5, -9, 8, 6);
    p(ctx, pal.fruitLight, -4, -8, 3, 2);
    p(ctx, pal.fruitDark, -3, -4, 4, 3);
    p(ctx, pal.fruit, -2, -4, 2, 2);
    p(ctx, '#ffcd79', -4, -7, 1, 1);
    sparkle(ctx, pal.fruitLight, 7, -13, t, 0.7);
  }
}

function sunflowerSprite(ctx, stage, t, pal) {
  mound(ctx, 10);
  const sway = Math.round(Math.sin(t * 1.25) * 0.7);
  if (stage === 1) {
    p(ctx, pal.stem, sway, -12, 2, 11);
    p(ctx, pal.leaf, sway - 6, -9, 6, 3);
    p(ctx, pal.leafLight, sway - 5, -10, 4, 1);
    p(ctx, pal.leaf, sway + 2, -7, 6, 3);
    p(ctx, pal.leafLight, sway + 4, -8, 3, 1);
    return;
  }
  const top = stage === 2 ? -23 : stage === 3 ? -34 : -41;
  p(ctx, pal.leafDark, sway - 1, top, 3, -top);
  p(ctx, pal.stem, sway + 1, top + 2, 1, -top - 2);
  p(ctx, pal.leaf, sway - 8, -13, 8, 3);
  p(ctx, pal.leafLight, sway - 7, -14, 6, 2);
  p(ctx, pal.leafDark, sway - 10, -11, 3, 1);
  p(ctx, pal.leaf, sway + 2, -20, 8, 3);
  p(ctx, pal.leafLight, sway + 4, -21, 5, 2);
  p(ctx, pal.leafDark, sway + 8, -18, 3, 1);
  if (stage >= 3) {
    p(ctx, pal.leaf, sway - 6, -27, 7, 2);
    p(ctx, pal.leafLight, sway - 5, -28, 5, 1);
  }
  if (stage === 3) {
    p(ctx, pal.leafDark, sway - 5, -36, 10, 5);
    p(ctx, pal.leaf, sway - 4, -37, 8, 4);
    p(ctx, pal.leafLight, sway - 2, -36, 3, 1);
    p(ctx, pal.fruitDark, sway - 2, -38, 5, 3);
    return;
  }
  const cx = sway;
  const cy = -38;
  p(ctx, pal.fruitDark, cx - 8, cy - 5, 4, 3);
  p(ctx, pal.fruitDark, cx + 5, cy - 5, 4, 3);
  p(ctx, pal.fruitDark, cx - 10, cy - 1, 3, 4);
  p(ctx, pal.fruitDark, cx + 8, cy - 1, 3, 4);
  p(ctx, pal.fruitDark, cx - 8, cy + 4, 4, 3);
  p(ctx, pal.fruitDark, cx + 5, cy + 4, 4, 3);
  const petalSpots = [[-6, -6], [0, -8], [6, -6], [-9, -1], [9, -1], [-8, 4], [8, 4], [-3, 7], [4, 7]];
  for (const [x, y] of petalSpots) {
    p(ctx, pal.fruit, cx + x, cy + y, 4, 4);
    p(ctx, pal.fruitLight, cx + x + 1, cy + y, 2, 1);
  }
  p(ctx, pal.leafDark, cx - 5, cy - 5, 11, 11);
  p(ctx, pal.bloom, cx - 4, cy - 4, 9, 9);
  p(ctx, '#a9672e', cx - 2, cy - 2, 5, 5);
  p(ctx, pal.fruitDark, cx - 1, cy - 1, 3, 3);
  p(ctx, '#e0a657', cx - 3, cy - 3, 1, 1);
  p(ctx, '#e0a657', cx + 2, cy + 1, 1, 1);
  sparkle(ctx, pal.fruitLight, cx + 8, cy - 9, t, 0.2);
}

function berryHeart(ctx, x, y, pal, shade = false) {
  const fruit = shade ? pal.fruitDark : pal.fruit;
  p(ctx, fruit, x - 3, y - 3, 6, 2);
  p(ctx, fruit, x - 4, y - 1, 8, 3);
  p(ctx, fruit, x - 3, y + 2, 6, 1);
  p(ctx, fruit, x - 2, y + 3, 4, 1);
  p(ctx, fruit, x - 1, y + 4, 2, 1);
  if (!shade) {
    p(ctx, pal.fruitLight, x - 2, y - 2, 2, 1);
    p(ctx, '#ffe0a0', x - 1, y + 1, 1, 1);
  }
}

function strawberrySprite(ctx, stage, t, pal) {
  mound(ctx, 10);
  const sway = Math.round(Math.sin(t * 1.45) * 0.5);
  const bush = (height, color) => {
    p(ctx, pal.leafDark, -8, height + 4, 16, 3);
    p(ctx, color, -9, height + 2, 7, 3);
    p(ctx, color, 2, height + 2, 7, 3);
    p(ctx, pal.leafLight, -7, height, 5, 2);
    p(ctx, pal.leafLight, 3, height + 1, 4, 2);
    p(ctx, pal.leaf, -3, height - 2, 6, 5);
    p(ctx, pal.leafLight, -2, height - 3, 3, 2);
  };
  if (stage === 1) {
    bush(-11, pal.leaf);
    return;
  }
  bush(stage === 2 ? -15 : -20, pal.leaf);
  p(ctx, pal.stem, sway - 1, -10, 1, 8);
  if (stage >= 3) {
    for (const [x, y] of [[-6, -18], [3, -16], [0, -21]]) {
      p(ctx, pal.leafDark, x - 2, y + 1, 4, 1);
      p(ctx, pal.bloom, x - 2, y - 1, 4, 3);
      p(ctx, '#f6d36a', x, y, 1, 1);
    }
    berryHeart(ctx, -6, -13, pal, true);
    berryHeart(ctx, 5, -10, pal, true);
  }
  if (stage === 4) {
    berryHeart(ctx, -7, -12, pal);
    berryHeart(ctx, 5, -15, pal);
    berryHeart(ctx, 0, -8, pal);
    p(ctx, pal.leafLight, -8, -16, 2, 1);
    p(ctx, pal.leafLight, 4, -19, 2, 1);
    sparkle(ctx, pal.fruitLight, 8, -20, t, 2.2);
  }
}

function pumpkinSprite(ctx, stage, t, pal) {
  mound(ctx, 13);
  const sway = Math.round(Math.sin(t * 1.0) * 0.7);
  if (stage === 1) {
    p(ctx, pal.stem, sway, -10, 1, 9);
    p(ctx, pal.leaf, sway - 6, -9, 6, 3);
    p(ctx, pal.leafLight, sway - 5, -10, 3, 1);
    p(ctx, pal.leaf, sway + 2, -11, 5, 4);
    return;
  }
  p(ctx, pal.leafDark, -13, -8, 11, 2);
  p(ctx, pal.leaf, -12, -9, 9, 2);
  p(ctx, pal.leafDark, 4, -5, 10, 2);
  p(ctx, pal.leaf, 6, -6, 7, 2);
  p(ctx, pal.stem, sway + 1, -14, 2, 11);
  if (stage === 2) {
    p(ctx, pal.leaf, sway - 8, -16, 10, 5);
    p(ctx, pal.leafLight, sway - 6, -17, 6, 3);
    p(ctx, pal.leafDark, sway + 2, -19, 9, 5);
    p(ctx, pal.leaf, sway + 3, -20, 7, 3);
    p(ctx, pal.leafLight, sway + 5, -20, 3, 1);
    p(ctx, pal.leafDark, sway + 11, -16, 2, 2);
    return;
  }
  p(ctx, pal.leaf, sway - 9, -17, 10, 5);
  p(ctx, pal.leafLight, sway - 7, -18, 5, 2);
  p(ctx, pal.leaf, sway + 2, -21, 10, 5);
  p(ctx, pal.leafLight, sway + 4, -22, 6, 2);
  p(ctx, pal.leafDark, sway + 10, -17, 4, 2);
  if (stage === 3) {
    p(ctx, pal.fruitDark, -1, -13, 9, 8);
    p(ctx, pal.fruit, 0, -14, 7, 7);
    p(ctx, pal.fruitLight, 1, -13, 2, 2);
    p(ctx, pal.bloom, sway + 1, -17, 4, 4);
    p(ctx, pal.bloom, sway - 2, -16, 3, 3);
    p(ctx, pal.fruitDark, sway, -17, 1, 1);
    return;
  }
  p(ctx, pal.fruitDark, -11, -18, 22, 14);
  p(ctx, pal.fruit, -10, -19, 20, 14);
  p(ctx, pal.fruitLight, -8, -18, 4, 10);
  p(ctx, pal.fruitLight, 2, -17, 3, 8);
  p(ctx, pal.fruitDark, -3, -15, 2, 9);
  p(ctx, pal.fruitDark, 6, -14, 2, 8);
  p(ctx, pal.stem, -1, -22, 4, 5);
  p(ctx, '#9a6a32', 1, -23, 2, 2);
  sparkle(ctx, pal.fruitLight, 12, -23, t, 1.1);
}

function melonSprite(ctx, stage, t, pal) {
  mound(ctx, 13);
  p(ctx, pal.leafDark, -12, -7, 11, 2);
  p(ctx, pal.leaf, -11, -9, 8, 2);
  p(ctx, pal.leafDark, 5, -6, 9, 2);
  p(ctx, pal.stem, 0, -13, 2, 10);
  if (stage === 1) {
    p(ctx, pal.leaf, -5, -11, 6, 4);
    p(ctx, pal.leafLight, -3, -12, 3, 2);
    return;
  }
  p(ctx, pal.leaf, -9, -16, 10, 5);
  p(ctx, pal.leafLight, -7, -17, 5, 2);
  p(ctx, pal.leaf, 3, -19, 9, 5);
  p(ctx, pal.leafLight, 5, -20, 4, 2);
  if (stage === 2) return;
  if (stage === 3) {
    p(ctx, pal.fruitDark, -2, -13, 10, 8);
    p(ctx, pal.fruit, -1, -14, 8, 7);
    p(ctx, pal.fruitLight, 1, -13, 2, 2);
    p(ctx, pal.bloom, 7, -15, 3, 3);
    return;
  }
  p(ctx, pal.fruitDark, -10, -20, 21, 15);
  p(ctx, pal.fruit, -9, -21, 19, 14);
  p(ctx, pal.fruitLight, -7, -20, 4, 7);
  p(ctx, pal.fruitLight, 0, -22, 2, 4);
  p(ctx, pal.fruitDark, -4, -17, 2, 8);
  p(ctx, '#d4f4dd', -6, -17, 2, 2);
  p(ctx, '#d4f4dd', -1, -14, 2, 2);
  p(ctx, '#d4f4dd', 4, -16, 2, 2);
  sparkle(ctx, pal.fruitLight, 11, -24, t, 1.8);
}

function pepperSprite(ctx, stage, t, pal) {
  mound(ctx, 10);
  const sway = Math.round(Math.sin(t * 1.4) * 0.5);
  if (stage === 1) {
    p(ctx, pal.stem, sway, -10, 1, 9);
    p(ctx, pal.leaf, sway - 5, -9, 5, 3);
    p(ctx, pal.leafLight, sway - 4, -10, 3, 1);
    return;
  }
  p(ctx, pal.leafDark, sway - 1, -23, 2, 22);
  p(ctx, pal.stem, sway, -22, 1, 21);
  p(ctx, pal.leaf, sway - 9, -16, 9, 4);
  p(ctx, pal.leafLight, sway - 7, -17, 6, 2);
  p(ctx, pal.leaf, sway + 2, -20, 9, 4);
  p(ctx, pal.leafLight, sway + 4, -21, 5, 2);
  p(ctx, pal.leafDark, sway + 8, -17, 3, 2);
  if (stage === 2) return;
  if (stage === 3) {
    p(ctx, pal.bloom, sway - 4, -23, 4, 3);
    p(ctx, '#f6d45e', sway - 2, -22, 1, 1);
    p(ctx, pal.leaf, sway - 6, -19, 3, 5);
    p(ctx, pal.leaf, sway + 4, -18, 3, 5);
    return;
  }
  for (const [x, y, len] of [[-7, -20, 7], [6, -18, 8], [-1, -16, 6]]) {
    p(ctx, pal.fruitDark, sway + x, y, 3, len);
    p(ctx, pal.fruit, sway + x + 1, y, 2, len);
    p(ctx, pal.fruitLight, sway + x + 1, y + 1, 1, 2);
    p(ctx, pal.leafDark, sway + x, y - 2, 3, 1);
  }
  sparkle(ctx, pal.fruitLight, sway + 9, -24, t, 0.4);
}

function genericBush(ctx, stage, t, pal) {
  mound(ctx, 10);
  const sway = Math.round(Math.sin(t * 1.2) * 0.5);
  if (stage === 1) {
    p(ctx, pal.stem, sway, -10, 1, 9);
    leafPair(ctx, pal.leaf, pal.leafDark, -9, 5, 1);
    return false;
  }
  p(ctx, pal.leafDark, sway - 1, -23, 2, 22);
  p(ctx, pal.stem, sway, -22, 1, 21);
  p(ctx, pal.leaf, sway - 9, -15, 9, 4);
  p(ctx, pal.leafLight, sway - 7, -16, 6, 2);
  p(ctx, pal.leaf, sway + 2, -19, 9, 4);
  p(ctx, pal.leafLight, sway + 4, -20, 5, 2);
  p(ctx, pal.leafDark, sway + 9, -16, 3, 2);
  p(ctx, pal.leaf, sway - 8, -21, 7, 3);
  p(ctx, pal.leafLight, sway - 6, -22, 4, 2);
  return true;
}

function hybridSprite(ctx, id, stage, t, pal) {
  if (!genericBush(ctx, stage, t, pal)) return;
  const sway = Math.round(Math.sin(t * 1.2) * 0.5);
  if (stage === 2) return;
  if (stage === 3) {
    p(ctx, pal.bloom, sway - 5, -25, 3, 3);
    p(ctx, pal.bloom, sway + 3, -22, 3, 3);
    p(ctx, pal.leaf, sway - 4, -20, 3, 4);
    p(ctx, pal.leaf, sway + 4, -18, 3, 4);
    return;
  }
  if (id === 'sunberry') {
    for (const [x, y] of [[-6, -22], [3, -24], [-1, -16]]) {
      p(ctx, pal.fruitDark, sway + x - 1, y, 7, 7);
      p(ctx, pal.fruit, sway + x, y - 1, 6, 6);
      p(ctx, pal.fruitLight, sway + x + 1, y, 2, 2);
      p(ctx, pal.fruitDark, sway + x + 1, y + 6, 3, 2);
      p(ctx, pal.bloom, sway + x + 1, y - 2, 3, 1);
    }
    sparkle(ctx, pal.fruitLight, sway + 9, -27, t, 1.9);
  } else if (id === 'moonberry') {
    for (const [x, y] of [[-6, -23], [2, -25], [0, -17], [-8, -17]]) {
      p(ctx, pal.fruitDark, sway + x, y, 5, 5);
      p(ctx, pal.fruit, sway + x + 1, y, 4, 4);
      p(ctx, pal.fruitLight, sway + x + 1, y + 1, 1, 2);
    }
    sparkle(ctx, pal.fruitLight, sway + 8, -28, t, 2.5);
  } else if (id === 'honeyplum') {
    p(ctx, pal.fruitDark, sway - 5, -24, 10, 10);
    p(ctx, pal.fruit, sway - 4, -25, 8, 9);
    p(ctx, pal.fruitLight, sway - 2, -24, 3, 2);
    p(ctx, pal.fruitDark, sway, -17, 3, 2);
    p(ctx, pal.leaf, sway - 1, -27, 4, 2);
  } else if (id === 'duskpear') {
    p(ctx, pal.fruitDark, sway - 3, -26, 6, 7);
    p(ctx, pal.fruit, sway - 2, -25, 4, 6);
    p(ctx, pal.fruitDark, sway - 5, -20, 10, 6);
    p(ctx, pal.fruit, sway - 4, -20, 8, 5);
    p(ctx, pal.fruitLight, sway - 2, -23, 2, 2);
    p(ctx, pal.leaf, sway - 1, -28, 4, 2);
  } else if (id === 'starpea') {
    p(ctx, pal.fruitDark, sway - 8, -22, 4, 8);
    p(ctx, pal.fruit, sway - 7, -22, 2, 6);
    p(ctx, pal.fruitDark, sway + 3, -20, 4, 7);
    p(ctx, pal.fruit, sway + 4, -20, 2, 6);
    for (const [x, y] of [[-7, -20], [-7, -16], [4, -18], [4, -14]]) {
      p(ctx, pal.fruitLight, sway + x, y, 1, 1);
    }
    sparkle(ctx, pal.fruitLight, sway + 9, -25, t, 0.9);
  } else if (id === 'emberglow') {
    for (const [x, y] of [[-7, -22], [3, -24], [-1, -17]]) {
      p(ctx, pal.fruitDark, sway + x, y, 4, 7);
      p(ctx, pal.fruit, sway + x + 1, y + 1, 2, 5);
      p(ctx, pal.fruitLight, sway + x + 2, y, 1, 4);
      p(ctx, pal.bloom, sway + x + 2, y + 4, 2, 2);
    }
  }
}

const DRAWERS = {
  tomato: tomatoSprite,
  carrot: carrotSprite,
  sunflower: sunflowerSprite,
  strawberry: strawberrySprite,
  pumpkin: pumpkinSprite,
  moonmelon: melonSprite,
  emberpepper: pepperSprite,
};
const HYBRID_IDS = new Set(['sunberry', 'moonberry', 'honeyplum', 'duskpear', 'starpea', 'emberglow']);
const BED_SCALE = {
  tomato: 2.05, carrot: 2.0, sunflower: 2.25, strawberry: 2.0, pumpkin: 2.2,
  moonmelon: 2.15, emberpepper: 2.1, sunberry: 2.1, moonberry: 2.1,
  honeyplum: 2.1, duskpear: 2.1, starpea: 2.1, emberglow: 2.2,
};
const BED_LAYOUT = {
  tomato: [-42, 40], carrot: [-47, 0, 47], sunflower: [0], strawberry: [-45, 0, 45],
  pumpkin: [0], moonmelon: [0], emberpepper: [-20, 28],
};

export function drawCropBody(ctx, cropId, stage, t) {
  const crop = CROPS[cropId];
  if (!crop) return;
  const pal = crop.palette;
  if (HYBRID_IDS.has(cropId)) hybridSprite(ctx, cropId, stage, t, pal);
  else if (DRAWERS[cropId]) DRAWERS[cropId](ctx, stage, t, pal);
}

export function advancePlant(bed, wet) {
  if (!bed.crop || bed.stage >= 4 || !wet) return false;
  bed.next -= 1;
  if (bed.next > 0) return false;
  bed.stage += 1;
  bed.next = bed.stage < 4 ? CROPS[bed.crop].stageDays[bed.stage] : 0;
  return true;
}

export function drawCropIcon(ctx, cropId, x, y, size, stage = 4, t = 0) {
  const crop = CROPS[cropId];
  if (!crop) return;
  const scale = (size * 0.82) / 46;
  ctx.save();
  ctx.translate(Math.round(x + size / 2), Math.round(y + size - 2));
  ctx.scale(scale, scale);
  drawCropBody(ctx, cropId, stage, t);
  ctx.restore();
}

export function drawBedCrops(ctx, bed, rect, t) {
  if (!bed.crop) {
    for (let n = 0; n < 4; n += 1) {
      p(ctx, '#271f1b', rect.x + 20, rect.y + 42 + n * 20, rect.w - 40, 2);
      p(ctx, '#4c3b2c', rect.x + 24, rect.y + 44 + n * 20, rect.w - 56, 1);
    }
    return;
  }
  const crop = CROPS[bed.crop];
  const offsets = BED_LAYOUT[bed.crop] ?? [0];
  const scale = BED_SCALE[bed.crop] ?? 2.1;
  for (let i = 0; i < offsets.length; i += 1) {
    const x = rect.x + rect.w / 2 + offsets[i];
    const y = rect.y + rect.h - 24 + (i % 2 === 0 ? 0 : 3);
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, scale);
    drawCropBody(ctx, bed.crop, bed.stage, t + i * 0.7);
    if (bed.stage === 4) {
      const pulse = 0.18 + (Math.sin(t * 2.4 + i) + 1) * 0.12;
      ctx.globalAlpha = pulse;
      p(ctx, '#ffe9a3', -18, -32, 36, 2);
      p(ctx, '#ffd35e', -10, -36, 20, 1);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(255, 234, 164, 0.7)';
  ctx.fillRect(rect.x + 8, rect.y + rect.h - 22, 2, 2);
}
