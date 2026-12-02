// Firefly Acres' clock and day loop: pick a tool, act on a bed, carry pollen between neighbours,
// sell the basket, and close the day at the lantern before the Spring Festival arrives.
import { CROPS, RARE_SEEDS, SEED_ORDER, TOOL_INFO, VIEW } from './config.js';
import { bedAtPoint, bedRect, createSave, discoveryCount, plantedCount, wateredCount } from './save.js';
import { canGrowTonight, passNight, waterBed } from './soil.js';
import { advancePlant } from './plants.js';
import { applyPendingHybrids, crossPollinate, isFlowering } from './hybrids.js';
import { createPollinatorScene } from './pollinators.js';
import { DEFAULT_CAMERA, render, screenToWorld } from './render.js';
import { drawHud, hudHitTest } from './hud.js';
import { installInput } from './input.js';
import { applyShot, shotFromUrl, SHOT_CLOCK } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false });
ctx.imageSmoothingEnabled = false;

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.style.width = `${Math.floor(VIEW.width * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.height * scale)}px`;
}
fitCanvas();
window.addEventListener('resize', fitCanvas);

const save = createSave();
const shotInfo = shotFromUrl();
const scene = createPollinatorScene(shotInfo?.seed ?? 0xf1ac14);
const ui = {
  tool: 'water',
  selectedSeed: null,
  hoverBed: 3,
  camera: { ...DEFAULT_CAMERA },
  marketOpen: false,
  summaryOpen: false,
  summary: null,
  sparkle: null,
  pollenSource: null,
  pollenFocus: null,
  showMoisture: false,
  gardener: { x: 758, y: 626, action: 'idle' },
  facing: 1,
  waterTarget: null,
  heldCrop: null,
  floaters: [],
  toast: null,
  clock: 0,
};
if (shotInfo) applyShot(shotInfo, save, ui);

const startedAt = performance.now();
let last = startedAt;

function status(message) {
  document.getElementById('status').textContent = message;
}

function toast(message, tone = 'normal') {
  ui.toast = { text: message, tone, life: 4.2 };
  status(message);
}

function floater(message, x = 640, y = 112) {
  ui.floaters.push({ text: message, x, y, life: 2.2 });
}

function setTool(tool) {
  ui.tool = tool;
  ui.pollenSource = null;
  if (tool === 'plant') {
    if (!ui.selectedSeed || save.seeds[ui.selectedSeed] <= 0) {
      ui.selectedSeed = SEED_ORDER.find((id) => save.seeds[id] > 0) ?? null;
    }
    if (!ui.selectedSeed) {
      toast('The seed satchel is empty. Visit the stall.');
    } else {
      toast(`${CROPS[ui.selectedSeed].name} packet ready — choose a bare bed.`);
    }
  } else {
    if (tool !== 'pollen') ui.selectedSeed = null;
    toast(TOOL_INFO[tool].hint);
  }
}

function chooseSeed(crop) {
  if (save.seeds[crop] <= 0) {
    toast(`No ${CROPS[crop].name} seeds left. The stall may have more.`);
    return;
  }
  ui.selectedSeed = crop;
  ui.tool = 'plant';
  toast(`${CROPS[crop].name} selected — click a bare bed to sow.`);
}

function nearestBedCenter(id) {
  const r = bedRect(id);
  return { x: r.x + r.w / 2, y: r.y + r.h / 2, rect: r };
}

function moveGardenerFor(id, action) {
  const c = nearestBedCenter(id);
  const right = c.x >= 639;
  ui.facing = right ? 1 : -1;
  ui.gardener = { x: c.x - (right ? 62 : -62), y: c.y + c.rect.h * 0.33, action };
  ui.actionUntil = performance.now() + 1450;
}

function doWater(bed) {
  const result = waterBed(bed, save.day);
  moveGardenerFor(bed.id, 'water');
  ui.waterTarget = { x: bedRect(bed.id).x + bedRect(bed.id).w / 2 + 18, y: bedRect(bed.id).y + 70 };
  ui.hoverBed = bed.id;
  toast(`Bed ${bed.plot} soaked · ${result.after}% moisture · ${result.gained > 0 ? `+${result.gained}` : 'already full'}`);
}

function doPlant(bed) {
  if (bed.crop) {
    toast(`Bed ${bed.plot} already holds ${CROPS[bed.crop].name}. Harvest it first.`);
    return;
  }
  if (!ui.selectedSeed || save.seeds[ui.selectedSeed] <= 0) {
    toast('Choose a seed packet first.');
    return;
  }
  const crop = ui.selectedSeed;
  save.seeds[crop] -= 1;
  bed.crop = crop;
  bed.stage = 1;
  bed.next = CROPS[crop].stageDays[1];
  bed.pendingHybrid = null;
  moveGardenerFor(bed.id, 'plant');
  ui.hoverBed = bed.id;
  toast(`${CROPS[crop].name} sown in bed ${bed.plot}. Water it before the lantern.`);
  if (save.seeds[crop] <= 0) {
    ui.selectedSeed = SEED_ORDER.find((id) => save.seeds[id] > 0) ?? null;
  }
}

function doHarvest(bed) {
  if (!bed.crop) {
    toast('That bed is bare. Plant a seed or cross a neighbour.');
    return;
  }
  if (bed.stage < 4) {
    const crop = CROPS[bed.crop];
    toast(`${crop.name} is at ${bed.stage}/4 — ${bed.next} more watered night${bed.next === 1 ? '' : 's'}.`);
    return;
  }
  const cropId = bed.crop;
  const crop = CROPS[cropId];
  save.basket[cropId] = (save.basket[cropId] ?? 0) + 1;
  save.totalHarvests += 1;
  bed.crop = null;
  bed.stage = 0;
  bed.next = 0;
  bed.pendingHybrid = null;
  ui.heldCrop = cropId;
  ui.heldUntil = performance.now() + 1200;
  moveGardenerFor(bed.id, 'harvest');
  ui.hoverBed = bed.id;
  floater(`${crop.name}! +${crop.sell}c`, 640, 106);
  toast(`${crop.name} in the basket. Sell it for ${crop.sell} coins.`);
}

function doPollinate(id) {
  const bed = save.beds[id];
  if (!ui.pollenSource) {
    if (!isFlowering(bed)) {
      toast(`${bed.crop ? CROPS[bed.crop].name : 'A bare bed'} is not flowering. Pick a budding crop.`);
      return;
    }
    ui.pollenSource = id;
    ui.hoverBed = id;
    toast(`Pollen gathered from ${CROPS[bed.crop].name}. Click a touching bed.`);
    return;
  }
  if (ui.pollenSource === id) {
    ui.pollenSource = null;
    toast('Pollen brush cleared.');
    return;
  }
  const result = crossPollinate(save, ui.pollenSource, id);
  if (!result.ok) {
    toast(result.reason);
    if (isFlowering(bed)) ui.pollenSource = id;
    return;
  }
  ui.pollenSource = null;
  ui.hoverBed = id;
  ui.sparkle = { bedId: id, label: `${result.hybrid.name}?` };
  ui.sparkleUntil = performance.now() + 5200;
  ui.gardener = { x: nearestBedCenter(id).x - 66, y: nearestBedCenter(id).y + 28, action: 'pollen' };
  ui.actionUntil = performance.now() + 1500;
  toast(`${result.hybrid.name}${result.isNew ? ' discovered!' : ' is already known.'} Sleep on it — the sprout appears at morning.`);
}

function interactBed(id) {
  const bed = save.beds[id];
  ui.hoverBed = id;
  if (ui.tool === 'water') doWater(bed);
  else if (ui.tool === 'plant') doPlant(bed);
  else if (ui.tool === 'harvest') doHarvest(bed);
  else if (ui.tool === 'pollen') doPollinate(id);
}

function sellAll() {
  let total = 0;
  for (const cropId of Object.keys(save.basket)) {
    total += save.basket[cropId] * CROPS[cropId].sell;
    save.basket[cropId] = 0;
  }
  if (total <= 0) {
    toast('The basket is empty. Harvest a glowing crop first.');
    return;
  }
  save.coins += total;
  floater(`+${total.toLocaleString('en-US')} coins`, 640, 106);
  toast(`Basket sold for ${total.toLocaleString('en-US')} coins.`);
}

function buyRare(crop) {
  const item = CROPS[crop];
  if (save.coins < item.seed) {
    toast(`Need ${item.seed - save.coins} more coins for ${item.name}.`);
    return;
  }
  save.coins -= item.seed;
  save.seeds[crop] += 1;
  toast(`${item.name} seed bought for ${item.seed} coins. Plant it beside a flowering neighbour.`);
}

function endDay() {
  if (ui.summaryOpen) return;
  const snapshot = {
    day: save.day,
    harvested: save.totalHarvests,
    coins: save.coins,
    hybrids: discoveryCount(save),
    planted: plantedCount(save),
    watered: wateredCount(save),
    festivalDay: save.festivalDay,
  };
  const sprouted = applyPendingHybrids(save);
  for (const bed of save.beds) {
    const wet = canGrowTonight(bed);
    if (wet) advancePlant(bed, true);
  }
  for (const bed of save.beds) passNight(bed, save.weather);
  save.day += 1;
  save.weather = (save.day + 1) % 5 === 0 ? 'Mist' : 'Clear';
  ui.summary = snapshot;
  ui.summaryOpen = true;
  ui.sparkle = null;
  ui.pollenSource = null;
  ui.pollenFocus = null;
  ui.waterTarget = null;
  ui.gardener = { x: 770, y: 624, action: 'idle' };
  ui.tool = 'water';
  ui.selectedSeed = null;
  if (sprouted.length > 0) {
    toast(`${sprouted.map((s) => s.hybrid.name).join(', ')} sprouted overnight.`);
  } else {
    toast(`Day ${snapshot.day} closed at the lantern. Morning is ready.`);
  }
}

function closeSummary() {
  ui.summaryOpen = false;
  ui.summary = null;
  toast(`Spring day ${save.day}. Water the dry beds first.`);
}

function handleHud(hit) {
  if (!hit) return false;
  if (hit.type === 'seed') chooseSeed(hit.crop);
  else if (hit.type === 'tool') setTool(hit.tool);
  else if (hit.type === 'market') {
    ui.marketOpen = true;
    toast('The dusk seed stall opens. Rare packets can be bought with coins.');
  } else if (hit.type === 'closeMarket') ui.marketOpen = false;
  else if (hit.type === 'buyRare') buyRare(hit.crop);
  else if (hit.type === 'sell') sellAll();
  else if (hit.type === 'endDay') endDay();
  else if (hit.type === 'morning' || hit.type === 'closeSummary') closeSummary();
  else return false;
  return true;
}

function click(x, y) {
  const hit = hudHitTest(x, y, save, ui);
  if (handleHud(hit)) return;
  if (ui.summaryOpen || ui.marketOpen) return;
  const world = screenToWorld(x, y, ui.camera);
  const lanternX = 1004;
  const lanternY = 135;
  if (ui.camera.zoom === 1 && Math.abs(world.x - lanternX) < 70 && Math.abs(world.y - lanternY) < 84) {
    endDay();
    return;
  }
  const id = bedAtPoint(world.x, world.y);
  if (id >= 0) interactBed(id);
}

function hover(x, y) {
  const world = screenToWorld(x, y, ui.camera);
  const id = bedAtPoint(world.x, world.y);
  if (id >= 0) ui.hoverBed = id;
}

function cursorAt(x, y) {
  if (ui.summaryOpen || ui.marketOpen) return Boolean(hudHitTest(x, y, save, ui));
  if (hudHitTest(x, y, save, ui)) return true;
  const world = screenToWorld(x, y, ui.camera);
  return bedAtPoint(world.x, world.y) >= 0 || (Math.abs(world.x - 1004) < 70 && Math.abs(world.y - 135) < 84);
}

function key(raw) {
  const keyName = raw.toLowerCase();
  if (keyName === 'escape') {
    if (ui.summaryOpen) closeSummary();
    else if (ui.marketOpen) ui.marketOpen = false;
    return true;
  }
  if (ui.summaryOpen || ui.marketOpen) {
    if (keyName === ' ' || keyName === 'enter') {
      if (ui.summaryOpen) closeSummary();
      return true;
    }
    return false;
  }
  if (keyName === '1') setTool('water');
  else if (keyName === '2') setTool('plant');
  else if (keyName === '3') setTool('harvest');
  else if (keyName === '4') setTool('pollen');
  else if (keyName === ' ') endDay();
  else if (keyName === 'm') {
    ui.marketOpen = true;
    toast('The dusk seed stall opens.');
  } else if (keyName === 's') sellAll();
  else return false;
  return true;
}

installInput(canvas, { click, hover, cursorAt, key });

function updateDynamics(t, dt) {
  if (shotInfo) return;
  if (ui.actionUntil && performance.now() > ui.actionUntil) {
    ui.waterTarget = null;
    ui.gardener = { ...ui.gardener, action: 'idle' };
    ui.actionUntil = 0;
  }
  if (ui.heldUntil && performance.now() > ui.heldUntil) {
    ui.heldCrop = null;
    ui.heldUntil = 0;
  }
  if (ui.sparkleUntil && performance.now() > ui.sparkleUntil && !save.beds[ui.sparkle?.bedId]?.pendingHybrid) {
    ui.sparkle = null;
    ui.sparkleUntil = 0;
  }
  for (const item of ui.floaters) item.life -= dt;
  ui.floaters = ui.floaters.filter((item) => item.life > 0);
  if (ui.toast) {
    ui.toast.life -= dt;
    if (ui.toast.life <= 0) ui.toast = null;
  }
  ui.clock = t;
}

function frame(now) {
  const t = shotInfo ? SHOT_CLOCK : (now - startedAt) / 1000;
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  updateDynamics(t, dt);
  render(ctx, save, ui, scene, t);
  drawHud(ctx, save, ui, t);
  requestAnimationFrame(frame);
}

window.__firefly = {
  save,
  ui,
  scene,
  actions: { click, setTool, chooseSeed, doWater, doPlant, doHarvest, doPollinate, sellAll, buyRare, endDay, closeSummary },
  snapshot() {
    return {
      day: save.day,
      coins: save.coins,
      seeds: { ...save.seeds },
      basket: { ...save.basket },
      beds: save.beds.map((b) => ({ id: b.id, crop: b.crop, stage: b.stage, moisture: b.moisture, pending: b.pendingHybrid })),
      discoveries: { ...save.discoveries },
      tool: ui.tool,
      selectedSeed: ui.selectedSeed,
      summaryOpen: ui.summaryOpen,
      summary: ui.summary,
      toast: ui.toast?.text ?? null,
    };
  },
};

requestAnimationFrame(frame);
