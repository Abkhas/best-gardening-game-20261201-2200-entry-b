// Firefly Acres hand-off: copy the static game and its four real browser captures into the output
// directory, then let the kit's vendored library describe the tree in dossier.json. Node only.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const REPO_ROOT = fileURLToPath(new URL('.', import.meta.url));
const GAME_DIR = join(REPO_ROOT, 'game');
const SCREENSHOTS_DIR = join(REPO_ROOT, 'screenshots');
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUTPUT_GAME_DIR = join(OUTPUT_DIR, 'game');
const OUTPUT_SCREENSHOTS_DIR = join(OUTPUT_DIR, 'screenshots');
const DOSSIER_FILE = join(OUTPUT_DIR, 'dossier.json');

const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

rmSync(OUTPUT_DIR, { recursive: true, force: true });
mkdirSync(OUTPUT_GAME_DIR, { recursive: true });
mkdirSync(OUTPUT_SCREENSHOTS_DIR, { recursive: true });
cpSync(GAME_DIR, OUTPUT_GAME_DIR, { recursive: true });
if (existsSync(SCREENSHOTS_DIR)) cpSync(SCREENSHOTS_DIR, OUTPUT_SCREENSHOTS_DIR, { recursive: true });

try {
  writeFileSync(DOSSIER_FILE, buildDossier(OUTPUT_DIR, DOSSIER_CAPS));
  console.log(`Firefly Acres packed into ${OUTPUT_DIR}`);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`dossier refused: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
