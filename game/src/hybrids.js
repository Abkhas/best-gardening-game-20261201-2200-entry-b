// Cross-pollination rules and the discovery log. Neighbouring beds decide which hybrid a pollen
// brush can create; a successful crossing marks the target as a sleeping hybrid until morning.
import { CROPS, HYBRIDS } from './config.js';

const PAIR_INDEX = new Map(HYBRIDS.map((hybrid) => [[...hybrid.pair].sort().join('+'), hybrid]));

export function hybridById(id) {
  return HYBRIDS.find((hybrid) => hybrid.id === id) ?? null;
}

export function hybridForCrops(first, second) {
  if (!first || !second || first === second) return null;
  return PAIR_INDEX.get([first, second].sort().join('+')) ?? null;
}

export function neighboursOf(save, id) {
  const bed = save.beds[id];
  if (!bed) return [];
  return [
    [bed.row - 1, bed.col],
    [bed.row + 1, bed.col],
    [bed.row, bed.col - 1],
    [bed.row, bed.col + 1],
  ]
    .filter(([row, col]) => row >= 0 && row < 3 && col >= 0 && col < 4)
    .map(([row, col]) => row * 4 + col);
}

export function isFlowering(bed) {
  return Boolean(bed.crop) && bed.stage >= 3 && CROPS[bed.crop].kind !== 'rare';
}

export function potentialHybrids(save, id) {
  const source = save.beds[id];
  if (!isFlowering(source)) return [];
  const found = [];
  for (const otherId of neighboursOf(save, id)) {
    const other = save.beds[otherId];
    if (!other.crop) continue;
    const hybrid = hybridForCrops(source.crop, other.crop);
    if (hybrid) found.push({ id: otherId, hybrid });
  }
  return found;
}

export function crossPollinate(save, sourceId, targetId) {
  const source = save.beds[sourceId];
  const target = save.beds[targetId];
  if (!source || !target) return { ok: false, reason: 'That bed is outside the allotment.' };
  if (!neighboursOf(save, sourceId).includes(targetId)) return { ok: false, reason: 'Pollen only drifts to a touching bed.' };
  if (!isFlowering(source)) return { ok: false, reason: `${CROPS[source.crop]?.name ?? 'The source'} is not flowering yet.` };
  if (!target.crop) return { ok: false, reason: 'The neighbouring bed is bare. Plant it first.' };
  const hybrid = hybridForCrops(source.crop, target.crop);
  if (!hybrid) return { ok: false, reason: 'Those neighbours share no pollen. Try another pair.' };
  target.pendingHybrid = hybrid.id;
  target.pollinatedOn = save.day;
  const isNew = !save.discoveries[hybrid.id];
  save.discoveries[hybrid.id] = true;
  return { ok: true, hybrid, targetId, sourceId, isNew };
}

export function applyPendingHybrids(save) {
  const sprouted = [];
  for (const bed of save.beds) {
    if (!bed.pendingHybrid) continue;
    const hybrid = hybridById(bed.pendingHybrid);
    if (!hybrid) continue;
    bed.crop = hybrid.id;
    bed.stage = 2;
    bed.next = CROPS[hybrid.id].stageDays[2];
    bed.pendingHybrid = null;
    sprouted.push({ bedId: bed.id, hybrid });
  }
  return sprouted;
}

export function discoveredHybrids(save) {
  return HYBRIDS.filter((hybrid) => Boolean(save.discoveries[hybrid.id]));
}
