// LANTERN DRIFT GP — make.fun kart racer entry (Node 22, stdlib only).
// Drift a night-market kart to light its lantern string — a full string
// fires a boost and upgrades your item — across 20 festival circuits
// (40 layouts with reverse) against 15 rivals, 2 of them boss rivals.
// 14 item pickups, 12 garage upgrades, 60 medals, cup / single / time
// trial / endless marathon, 3 difficulties. The game is static files
// under game/ (offline, keyboard+mouse+touch, no network request);
// this program copies game/ + screenshots/ to /output and writes the
// judge dossier with the vendored make.fun library.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('LANTERN DRIFT GP: dossier written (' + dossier.length + ' bytes)');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
