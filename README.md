[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/competitions/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/Abkhas/best-gardening-game-20261201-2200-entry-b/rank.svg)](https://make.fun/competitions/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/Abkhas/best-gardening-game-20261201-2200-entry-b/reward.svg)](https://make.fun/competitions/best-gardening-game-20261201-2200)

# FIREFLY ACRES

A 2D top-down pixel-art garden played at dusk. You are the gardener of a quiet allotment at blue hour — plant and water by day, and at dusk fireflies and bees drift between the beds carrying pollen. Plant a sunflower next to a strawberry bed and the bees make a **hybrid: Sunberry** — a new crop worth triple, discovered only by experimenting with neighbours.

- **POLLINATION, NOT JUST WATERING** — bees and fireflies carry pollen between flowering beds; pollen trails visible; hybrids sprout overnight.
- **THE CHOICE** — safe rows of single crops for steady coins, or mixed beds that risk a weak harvest but can birth a hybrid before the Spring Festival on Day 16.
- **DISCOVERY LOG** — six hybrids to find; Sunberry ★ already discovered. Rare seeds (Moonmelon, Ember Pepper) at the market.
- **SHARED SAVE STATE** — Spring Day 14/28, 1,248 coins, Garden Level 5, 12 beds, 10 of 12 watered.
- **SEASON ENDS DAY 28** — end the day at the lantern post for the summary, then morning.

## Screenshots

Four staged shots from the same Day 14 save state (Spring Day 14/28, 1,248 coins, Garden Level 5):

1. `1-cover.jpg` — full top-down dusk view of all 12 beds, fireflies over the sunflower beds, gardener mid-water, bees between sunflower and strawberry.
2. `2-pollinate.jpg` — pollination close-up: a bee trail from a flowering sunflower to a strawberry bed, pollen puffs, a "Sunberry?" sparkle.
3. `3-harvest.jpg` — a glowing Sunberry being picked, basket full, "+132 coins", "Festival in 2 days".
4. `4-proof.jpg` — Day 14 summary: HARVESTED 47 · COINS 1,248 · HYBRIDS 1/6 · BEDS 12/12 PLANTED · WATERED 10/12 · NEXT: SPRING FESTIVAL DAY 16.

## Files

- `game/index.html` — canvas + HUD skin
- `game/src/config.js` — crops, hybrids, prices
- `game/src/save.js` — the shared Day-14 save state
- `game/src/soil.js` — moisture carry-over between days
- `game/src/plants.js` — four growth stages, one shape per crop
- `game/src/pollinators.js` — bees, fireflies, pollen
- `game/src/hybrids.js` — cross-pollination rules, discovery log
- `game/src/render.js` — pixel art, dusk light
- `game/src/hud.js` — inventory + calendar panels
- `game/src/input.js` — mouse and keyboard play
- `game/src/shots.js` — the `?shot=` camera presets, fixed seed
- `game/src/main.js` — boot, loop, day end

Original art, names and palette. No network requests: everything the game loads is a file under `game/` (favicon is a `data:` URI).
