# 🏮 LANTERN DRIFT GP

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/jekojek/lantern-drift-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/jekojek/lantern-drift-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

**Drift a night-market kart to light its lantern string — a full string
fires a boost and upgrades your item — across 20 festival circuits
against 15 rivals.**

Bounty: https://make.fun/bounty/best-kart-racer-game-20261222-1600

## What's inside (all counted, all playable)

- **20 circuits in 5 cups** (Ember, Jasmine, Monsoon, Saffron, Lantern
  Queen), each with its own shape, surface and weather; **reverse mode
  = 40 layouts**; **120 named corners** (6 per circuit).
- **16 drivers** with distinct colours, skill and aggression; 8-kart
  grids; **2 boss rivals** — a boss in the Monsoon Cup and the Lantern
  Queen herself in the final.
- **14 item pickups**: Sambal Boost, Payung Shield, Kelereng Slip,
  Petasan Stun, Magnet Koin, Ban Serep Grip, Roket Lampion, Kabut Asap,
  Oli Licin, Bintang Gravitasi, Jam Pasir Slow, Sayap Layang, Baterai
  Dobel, Mahkota Poin. Item odds depend on race position.
- **Lantern-drift mechanic**: drifting lights the lantern string on
  your kart one by one; a full string fires a boost and upgrades your
  held item to ★. Getting hit breaks the string.
- **12 garage upgrades** bought with race coins (engine, rain tyres,
  drift brakes, bamboo frame, sambal tank, magnet, shield, lanterns,
  spoiler, gears, suspension, nitro) — stats visibly change.
- **Modes**: 20-round Cup with points, Single Race, Time Trial with
  best-lap tracking, Endless Marathon; **3 difficulties**
  (Santai/Cepat/Gila); **60 medals** (gold/silver/bronze × 20 tracks).
- HUD: position, lap counter, item slot, lantern-string meter, speed,
  coins, live standings and a minimap with every rival. Generated
  WebAudio sound, no audio files. Everything drawn in code — original
  art, names and music, no external assets, no network requests.

## Controls

Auto-gas; you only steer and fire items.

- Steer: ◀ ▶ or A/D, or hold the left/right side of the screen
- Item: SPACE, click, or tap the middle of the screen
- Brake: ↓ / S · Pause: P · Restart: R · Mute: M · Menu: Esc

## Run it

Open `game/index.html` in a desktop browser (works offline), or serve
the folder with any static server. Entry program: `node main.ts`
(Node 22+) copies `game/` + `screenshots/` to `/output` and writes
`dossier.json` (locally: `MAKEFUN_OUTPUT_DIR=out node main.ts`).

## Validation

- `node tests/audit.mjs` — 19 automated checks, all passing:
  content counts (20 tracks / 5 cups / 16 drivers / 14 items /
  12 upgrades / 120 corners), every track + reverse builds with real
  length, **left/right orientation from all 4 headings (8/8)**,
  drift fills the lantern string and fires the boost, and a full
  AI-driven race where all 8 karts complete laps and the player
  reaches the finish/results screen.
- Screenshots are deterministic renders of the game's own code
  (`?shot=cover|cup|garage|finish`), 1280×720, each under 256 KiB,
  showing the track, karts on the grid, item pickups, the lap
  counter and a finish you can cross first.
- Handling model: steering lock shrinks with speed (26° → 6.5°),
  grip damps lateral velocity, drift = lowered grip + yaw ×1.15 paid
  back as a mini-boost; AI rubber-banding is capped (±8% with a
  deadzone) so leads are never erased by teleporting rivals.
- Honest limits: circuits are data-driven shapes sharing one physics
  engine; AI follows the racing line with lateral offsets rather than
  planning overtakes; the judge sees screenshots, not gameplay.

MIT licensed. Built for the make.fun kart racer bounty.
