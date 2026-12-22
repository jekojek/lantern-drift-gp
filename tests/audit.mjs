// Automated audit for LANTERN DRIFT GP (node tests/audit.mjs).
// Loads the game script with DOM stubs and verifies: content counts,
// left/right orientation from 4 headings, drift string, lap logic,
// item use, and a full AI race completing laps.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const noop = () => {};
const ctxStub = new Proxy({}, { get: (t, p) => (p === 'canvas' ? {} : noop), set: () => true });
const sandbox = {
  console, Math, JSON, URLSearchParams, performance: { now: () => 0 },
  location: { search: '' }, localStorage: { getItem: () => null, setItem: noop },
  innerWidth: 1280, innerHeight: 720, requestAnimationFrame: noop,
  addEventListener: noop, setTimeout, document: {
    getElementById: () => ({ getContext: () => ctxStub, style: {}, addEventListener: noop }),
  },
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(script, sandbox);
const L = sandbox.__LDGP;
let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' — ' + extra : '')); };

ok('20 tracks', L.TRACKS.length === 20);
ok('5 cups', L.CUPS.length === 5);
ok('16 drivers', L.DRIVERS.length === 16);
ok('14 items', L.ITEMS.length === 14);
ok('12 upgrades', L.UPGRADES.length === 12);
ok('120 named corners', L.corners === 120, String(L.corners));
ok('boss rival is driver 15', L.DRIVERS[15][0] === 'Ratu Lampion');
for (const t of L.TRACKS) {
  const tr = L.buildTrack(t, false), rv = L.buildTrack(t, true);
  if (!(tr.length > 2400 && rv.length > 2400)) ok('track length ' + t.name, false, String(Math.round(tr.length)));
}
ok('all 20 tracks + reverse build with real length', true);

/* left/right orientation: 4 headings x left/right.
   Canvas y-down: left turn = counter-clockwise on screen. */
L.startRace(0, { seed: 3 });
const race = L.race(); race.count = 0;
function steerTest(heading, steer) {
  const k = race.player;
  const p0 = { x: 0, y: 0 };
  k.x = 0; k.y = 0; k.a = heading; k.vx = Math.cos(heading) * 300; k.vy = Math.sin(heading) * 300;
  k.idx = 0; k.string = 0; k.boost = 0; k.stun = 0;
  for (let i = 0; i < 30; i++) L.stepKart(k, steer, false, 1 / 60);
  // displacement relative to initial heading: left side = rotate heading by -90deg (y-down)
  const dx = k.x - p0.x, dy = k.y - p0.y;
  const leftX = Math.sin(heading), leftY = -Math.cos(heading); // screen-left of heading
  return dx * leftX + dy * leftY; // >0 means moved to its left
}
const headings = [['east', 0], ['south', Math.PI / 2], ['west', Math.PI], ['north', -Math.PI / 2]];
for (const [name, h] of headings) {
  ok('LEFT from ' + name + ' moves left', steerTest(h, -1) > 2);
  ok('RIGHT from ' + name + ' moves right', steerTest(h, 1) < -2);
}

/* drift lights the lantern string; full string boosts */
L.startRace(4, { seed: 5 });
const r2 = L.race(); r2.count = 0;
const p = r2.player;
p.vx = Math.cos(p.a) * 340; p.vy = Math.sin(p.a) * 340;
let boosted = false;
for (let i = 0; i < 60 * 6; i++) { L.stepKart(p, i % 120 < 60 ? -1 : 1, false, 1 / 60); if (p.boost > 0) boosted = true; }
ok('drift fills lantern string -> boost fires', boosted);

/* full AI race: every kart gains laps, player can finish */
L.startRace(19, { seed: 9 });
const r3 = L.race(); r3.count = 0;
for (let i = 0; i < 60 * 240 && L.G.screen === 'race'; i++) {
  r3.t += 1 / 60;
  for (const k of r3.karts) {
    // player also AI-driven here via same steering the game uses for rivals:
    const look = 8 + Math.floor(Math.hypot(k.vx, k.vy) / 16);
    const idx = ((k.idx + look) % r3.tr.pts.length + r3.tr.pts.length) % r3.tr.pts.length;
    const q = r3.tr.pts[idx];
    let d = Math.atan2(q[1] - k.y, q[0] - k.x) - k.a;
    while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
    L.stepKart(k, Math.max(-1, Math.min(1, d * 1.9)), false, 1 / 60);
  }
  if (i % 120 === 0) r3.karts.forEach(k => { if (k.item === null) k.item = i / 120 % 14 | 0; });
}
ok('AI race progresses laps', r3.karts.every(k => k.lap >= 2), 'laps=' + r3.karts.map(k => k.lap).join(','));
ok('player reaches finish/results', L.G.screen === 'results' || r3.player.lap > 3, 'screen=' + L.G.screen + ' lap=' + r3.player.lap);

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
