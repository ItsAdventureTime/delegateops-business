import * as K from "./kit.js";
const { C } = K;

const ground = g => K.box(g, -300, -1, -300, 600, 1, 600, C.ground);
const road = (g, x, z, w, d) => K.box(g, x, .01, z, w, .05, d, C.slab);
const dashes = (g, x, z, n, along) => { for (let i = 0; i < n; i++) along === "x" ? K.box(g, x + i * 6, .07, z, 3, .02, .3, C.white) : K.box(g, x, .07, z + i * 6, .3, .02, 3, C.white); };
const tones = [C.white, C.mid, C.pale, C.slate, C.white, C.mid, C.pale];

function port(g) {
  K.box(g, -60, -1, -160, 400, 1, 400, C.ground); K.box(g, -400, -4, -160, 340, 1, 400, C.water); K.box(g, -61, -3.5, -160, 1.4, 3.7, 400, C.slab);
  const ship = K.group(g, -84, -3, -40); K.box(ship, 0, 0, 0, 18, 7, 84, C.ink); K.box(ship, .4, 7, .4, 17.2, .5, 83, C.slate); let q = 0;
  for (let b = 0; b < 5; b++) for (let r = 0; r < 6; r++) { const n = 1 + (b * 5 + r * 3) % 3; for (let h = 0; h < n; h++) K.container(ship, 1 + r * 2.7, 7.5 + h * 2.62, 2 + b * 13, tones[q++ % 7], 12, "z"); }
  K.box(ship, 1, 7.5, 69, 16, 12, 8, C.white); K.box(ship, .9, 16.6, 76.6, 16.2, 1.6, .5, K.dark ? C.glass : C.ink); K.box(ship, 16.8, 16.6, 69.4, .3, 1.6, 7.6, K.dark ? C.glass : C.ink);
  K.crane(g, -52, -6, 32); K.crane(g, -52, -44, 32);
  for (const x of [-52, -37]) K.box(g, x + .2, 0, -160, .5, .06, 400, C.mid);
  for (let b = 0; b < 3; b++) for (let r = 0; r < 4; r++) for (let h = 0; h < 1 + (b * 2 + r * 3 + 1) % 4; h++) K.container(g, -26 + b * 13.2, h * 2.62, -34 + r * 2.75, tones[(b * 3 + r * 5 + h * 2) % 7]);
  for (let b = 0; b < 2; b++) for (let r = 0; r < 3; r++) for (let h = 0; h < 1 + (b + r * 2) % 3; h++) K.container(g, -26 + b * 13.2, h * 2.62, -16 + r * 2.75, tones[(b * 5 + r * 3 + h) % 7]);
  road(g, -30, 3, 44, 10); road(g, 4, 13, 10, 240); dashes(g, -28, 7.85, 5, "x"); dashes(g, 8.85, 16, 18, "z");
  K.truck(g, 13, 46, 3, C.white);
  K.box(g, -1.5, 0, 15, 4, 3.4, 4, C.white); K.box(g, -1.9, 3.4, 14.6, 4.8, .35, 4.8, C.slate); K.box(g, 2.5, 1.3, 15.6, .06, 1.3, 2.8, K.dark ? C.glass : C.ink); K.box(g, -.9, 1.3, 18.97, 2.8, 1.3, .06, K.dark ? C.glass : C.ink);
  K.beam(g, [3.2, 1.1, 20], [10.5, 6.4, 20], .24, C.white); K.box(g, 2.9, 0, 19.7, .6, 1.3, .6, C.slate); K.person(g, 1.5, 21, C.green);
  K.office(g, -20, 29); for (const p of [[-24, 30], [-24, 37], [2, 27], [2, 34], [2, 41]]) K.tree(g, ...p);
  K.person(g, -14, 1.4, C.ink); K.person(g, -12.6, 1, C.green);
}

function warehouse(g) {
  ground(g);
  const n = K.room(g, 0, -28, 36, 32, 8, [[17, 23]]); // the doorway faces the delivery bay
  for (const [i, z] of [1, 6, 11].entries()) K.rack(n, 1.2, z, 28, i + 1);
  for (let t = 1; t < 34; t += 3) K.box(n, t, .23, 17.2, 1.6, .01, .16, C.mid), K.box(n, t, .23, 22.9, 1.6, .01, .16, C.mid);
  // inspection bench
  K.box(n, 5, .9, 25, 4.4, .12, 1.4, C.mid); for (const a of [5.1, 9.2]) K.box(n, a, .2, 25.1, .1, .7, 1.2, C.slate); K.box(n, 5.5, 1.02, 25.3, .6, .5, .6, C.pale); K.box(n, 6.6, 1.02, 25.3, .6, .4, .6, C.white);
  K.box(n, 7.8, 1.02, 25.2, .9, .6, .06, C.ink); K.box(n, 7.85, 1.06, 25.27, .8, .5, .02, C.go); K.person(n, 7, 27.2, C.green, .2); K.person(n, 4.2, 25.8, C.ink, .2);
  // the hold area is fenced off
  K.box(n, 14, .23, 24.4, 7.4, .02, 6, C.pale); for (const [a, b] of [[14, 24.4], [17.7, 24.4], [21.4, 24.4], [14, 30.4], [21.4, 30.4]]) K.box(n, a - .05, .2, b - .05, .12, 1.1, .12, C.slate);
  for (const h of [.6, 1.15]) { K.box(n, 14, h, 24.37, 7.4, .07, .07, C.slate); K.box(n, 14, h, 24.4, .07, .07, 6, C.slate); K.box(n, 21.37, h, 24.4, .07, .07, 6, C.slate); }
  K.crate(n, 15, .24, 25.4, C.slate); K.crate(n, 16.5, .24, 25.4, C.mid); K.crate(n, 15, 1.4, 25.4, C.slate); K.crate(n, 18.8, .24, 26, C.mid); K.person(n, 18.2, 28.6, C.ink, .2);
  K.desk(n, 25.5, 26.5, C.ink, true); K.desk(n, 29.5, 26.5, C.green);
  K.van(g, -8, -9.6, C.white); K.crate(g, -1.4, 0, -12, C.mid); K.person(g, -3, -6, C.ink);
  road(g, 38, -100, 9, 116); road(g, -16, 16, 63, 9); road(g, -16, 25, 9, 200); dashes(g, -6, 20.4, 7, "x"); dashes(g, -11.6, 30, 12, "z"); dashes(g, 42.4, -84, 16, "z");
  K.van(g, 39.4, -1, C.white, 3); K.van(g, -9.4, 38, C.white, 3);
  // the clinic
  const k = K.group(g, 0, 0, 33); K.box(k, -.4, 0, -.4, 13.8, .2, 9.8, C.pale); K.box(k, 0, .2, 0, 13, 4.2, 9, C.white); K.box(k, -.2, 4.4, -.2, 13.4, .35, 9.4, C.slate);
  for (let t = 1; t < 12; t += 2.4) K.box(k, t, 1.5, 9, 1.6, 1.7, .05, C.glass); for (const t of [1, 5.6]) K.box(k, 13, 1.5, t, .05, 1.7, 2.4, C.glass); K.box(k, 13, .2, 3.8, .06, 2.9, 1.4, C.ink);
  K.box(k, 5.6, 4.75, 4.6, 2.4, .3, .8, C.green); K.box(k, 6.4, 4.75, 3.8, .8, .3, 2.4, C.green);
  for (const p of [[-3, 34], [-3, 40], [16, 35], [16, 41], [40, -14], [35, 10], [29, 10]]) K.tree(g, ...p); K.person(g, 15, 38.5, C.ink);
}

const lift = (n, x, z, up) => { for (const a of [-.35, 2.55]) { K.box(n, x + 1.9, 0, z + a, .35, 3.4, .35, C.slate); K.box(n, x + .9, up, z + (a < 0 ? .1 : 1.7), 2.4, .12, .12, C.ink); } K.box(n, x + 1.95, 3.3, z - .35, .25, .2, 3.2, C.slate); };
function shop(g) {
  ground(g);
  const n = K.room(g, 0, -18, 27, 18, 5.6, [[10.4, 14.6]]);
  for (const [i, c] of [C.white, C.slate, C.pale].entries()) { const x = 3 + i * 8, up = [1.7, 0, 1.2][i]; lift(n, x - .2, 3.4, up + .2); K.car(n, x, 3.6, c, 0, up + .2); }
  K.person(n, 5.4, 4.7, C.ink, .2); K.person(n, 14, 7, C.green, .2); K.person(n, 22.6, 7, C.ink, .2);
  for (const x of [1, 9, 17]) { K.box(n, x, .2, .4, 2, 1.1, .7, C.slate); for (let i = 0; i < 4; i++) K.box(n, x + .1, .35 + i * .24, 1.08, 1.8, .03, .05, C.pale); }
  for (let i = 0; i < 3; i++) for (let h = 0; h < 3 - i % 2; h++) K.cyl(n, 24.6, .36 + h * .27, 1.2 + i * .95, .42, .25, C.ink);
  for (let t = 1; t < 26; t += 2) { K.box(n, t, .23, 10.3, 1, .01, .12, C.mid); K.box(n, t, .23, 14.7, 1, .01, .12, C.mid); }
  // front counter and cashier
  K.box(n, 1.5, .2, 15.8, 4, 1.1, .8, C.pale); K.box(n, 1.4, 1.3, 15.7, 4.2, .08, 1, C.slate); K.box(n, 2.2, 1.38, 15.9, .8, .55, .06, C.ink); K.box(n, 2.25, 1.42, 15.97, .7, .45, .02, C.go); K.person(n, 3.6, 15.1, C.green, .2); K.person(n, 4.4, 17.4, C.ink, .2);
  K.desk(n, 19, 15.2, C.ink, true); K.box(n, 23.4, .2, 15.4, 2.6, 1.5, .8, C.pale);
  road(g, -14, -8, 14, 5.2); road(g, 27.5, -8, 30, 5.2); road(g, -10, 9, 62, 6.5); road(g, -10, 15.5, 6.5, 160); dashes(g, -3, 12.1, 9, "x"); dashes(g, -6.9, 19, 14, "z");
  // the gate checks the pass on the way out
  K.box(g, 31, 0, -12, 2.4, 2.7, 2.6, C.white); K.box(g, 30.7, 2.7, -12.3, 3, .25, 3.2, C.slate); K.box(g, 31.5, 1.1, -9.42, 1.4, 1, .05, K.dark ? C.glass : C.ink); K.barrier(g, 34.2, -8.6, true); K.person(g, 32.6, -8.8, C.green);
  const lot = K.group(g, -1, 0, 19); road(lot, 0, 0, 17, 13); for (let i = 0; i < 6; i++) K.box(lot, .6 + i * 2.9, .07, 1, .12, .02, 4.8, C.white), K.box(lot, .6 + i * 2.9, .07, 7.4, .12, .02, 4.8, C.white);
  for (const [i, c] of [[0, C.white], [1, C.mid], [3, C.slate], [4, C.white]]) K.car(lot, 3 + i * 2.9 - .2, 1.2, c, 3); for (const [i, c] of [[1, C.pale], [2, C.ink]]) K.car(lot, 3 + i * 2.9 - .2, 7.6, c, 3);
  for (const p of [[-3, 5], [4, 5.5], [20, 5.5], [25, 5.5], [19, 21], [19, 26], [19, 31]]) K.tree(g, p[0], p[1], .8);
  K.car(g, 34, 9.8, C.white);
}

function site(g) {
  ground(g); K.box(g, 3, 0, -20, 36, .1, 27, C.slab);
  const b = K.group(g, 9, 0, -17), W = 24, D = 18, F = 3.5;
  for (let f = 0; f < 5; f++) { const y = f * F, w = f === 4 ? 14 : W;
    K.box(b, -.4, y + .1, -.4, w + .8, .35, D + .8, f % 2 ? C.pale : C.white);
    if (f < 4) for (let x = 0; x <= W; x += 6) for (let z = 0; z <= D; z += 6) if (f < 3 || x < 15) K.box(b, x - .25 + (x ? 0 : .25), y + .4, z - .25 + (z ? 0 : .25), .5, F - .3, .5, C.pale);
    if (f === 4) for (let x = 0; x <= 12; x += 6) for (let z = 0; z <= D; z += 6) for (const a of [-.15, .15]) K.box(b, x + a, y + .4, z + a, .07, 1.7, .07, C.slate);
    if (f < 2) { for (let x = .6; x < W - 2; x += 6) { K.box(b, x, y + .45, D - .1, 5, F - .4, .2, C.white); K.box(b, x + 1, y + 1.2, D + .1, 3, 1.5, .05, C.glass); } for (let z = .6; z < D - 2; z += 6) { K.box(b, W - .1, y + .45, z, .2, F - .4, 5, C.white); K.box(b, W + .1, y + 1.2, z + 1, .05, 1.5, 3, C.glass); } }
    if (f === 2) { K.box(b, .6, y + .45, D - .1, 5, F - .4, .2, C.white); K.box(b, 1.6, y + 1.2, D + .1, 3, 1.5, .05, C.glass); }
  }
  // scaffold on the unfinished floors
  for (let x = 6; x <= 24.1; x += 3) for (const z of [D + .9, D + 2.1]) K.box(b, x, 0, z, .09, 14.4, .09, C.slate);
  for (const y of [3.5, 7, 10.5, 14]) { K.box(b, 6, y, D + .9, 18.1, .1, 1.3, C.mid); K.box(b, 6, y + 1, D + 2.1, 18.1, .07, .07, C.slate); }
  K.person(b, 9, 9, C.green, 14.4); K.person(b, 3, 5, C.ink, 14.4); K.person(b, 19, 8, C.ink, 10.9); K.person(b, 21, 13, C.green, 10.9); K.person(b, 14, D + 1.5, C.ink, 7.1);
  for (const [x, z] of [[17, 3], [19, 3]]) K.box(b, x, 10.95, z, 1.6, .9, 1.2, C.mid);
  // tower crane
  const t = K.group(g, 2, 0, -7), H = 25; K.box(t, -1.6, 0, -1.6, 4.6, .9, 4.6, C.mid);
  for (const a of [0, 1.3]) for (const z of [0, 1.3]) K.box(t, a, .9, z, .18, H, .18, C.white);
  for (let y = 1; y < H; y += 1.5) { const s = Math.round(y / 1.5) % 2; for (const z of [.09, 1.39]) K.beam(t, [s ? .09 : 1.39, y, z], [s ? 1.39 : .09, y + 1.5, z], .1, C.white); for (const x of [.09, 1.39]) K.beam(t, [x, y, s ? .09 : 1.39], [x, y + 1.5, s ? 1.39 : .09], .1, C.white); }
  K.box(t, -.3, H + .9, -.3, 2.1, 1, 2.1, C.slate); K.box(t, 1.9, H + .1, 1.5, 1.6, 2, 1.5, C.white); K.box(t, 3.5, H + .8, 1.6, .05, 1.1, 1.3, K.dark ? C.glass : C.ink);
  for (const z of [.1, 1.3]) { K.box(t, -11, H + 2, z, 54, .2, .2, C.white); } K.box(t, 1, H + 3.4, .7, 42, .2, .2, C.white);
  for (let x = 1; x < 42; x += 2) { K.beam(t, [x, H + 2.1, .2], [x + 1, H + 3.5, .8], .09, C.white); K.beam(t, [x + 1, H + 3.5, .8], [x + 2, H + 2.1, .2], .09, C.white); K.beam(t, [x, H + 2.1, 1.4], [x + 1, H + 3.5, .8], .09, C.white); K.beam(t, [x + 1, H + 3.5, .8], [x + 2, H + 2.1, 1.4], .09, C.white); }
  K.beam(t, [.7, H + 1, .8], [.7, H + 7, .8], .5, C.white); K.beam(t, [.7, H + 7, .8], [26, H + 3.5, .8], .1, C.slate); K.beam(t, [.7, H + 7, .8], [-10, H + 2.2, .8], .1, C.slate); K.box(t, -11, H + .6, -.1, 3, 1.5, 1.7, C.slate);
  // site office, deliveries and the client
  const o = K.group(g, -4, 0, 22); for (const [x, y] of [[0, 0], [0, 2.9]]) { K.box(o, x, y, 0, 12, 2.8, 4, y ? C.pale : C.white); for (let w = 1; w < 11; w += 3.4) K.box(o, w, y + 1, 4, 2, 1.1, .05, C.glass); K.box(o, 12, y + .3, 1.3, .05, 2.1, 1.1, C.ink); }
  for (let i = 0; i < 9; i++) K.box(o, 12.2 + i * .42, 2.7 - i * .32, 2.8, .42, .08, 1, C.slate); K.box(o, 12, 2.8, 2.7, .6, .08, 1.2, C.slate);
  K.person(g, 10, 30, C.ink); K.person(g, 11.4, 30.6, C.green); K.person(g, 12.2, 29.4, C.slate); K.box(g, 10.5, 0, 31.6, .1, .9, .1, C.slate);
  road(g, -14, 12, 90, 7); road(g, -14, 19, 7, 160); dashes(g, -5, 15.3, 14, "x"); dashes(g, -10.7, 23, 16, "z");
  for (let i = 0; i < 4; i++) for (let h = 0; h < 2 + i % 2; h++) K.crate(g, 38 + i * 1.6, h * 1.16 + .1, -6, [C.mid, C.white, C.slate][(i + h) % 3]);
  for (let i = 0; i < 7; i++) K.cyl(g, 40, .3 + (i % 2) * .4, 1 + i * .35, .16, 7, C.slate, "x");
  const m = K.group(g, 24, 0, 12.9); K.box(m, 0, .8, .5, 8, .3, 1.4, C.slate); K.box(m, 6.6, .9, .1, 2, 2.2, 2.2, C.white); K.box(m, 8.6, 1.9, .3, .05, .9, 1.8, C.ink); for (const x of [1, 2.3, 7.4]) for (const z of [.25, 2.15]) K.cyl(m, x, .5, z, .5, .32, C.ink, "z");
  const drum = K.cyl(m, 3.4, 2.4, 1.2, 1.35, 4.4, C.pale, "x", .8); drum.rotation.z = Math.PI / 2 + .14; K.box(m, 3, 2.3, -.1, .2, .2, 2.6, C.slate);
  for (const p of [[-17, 24], [-17, 31], [13, 23], [-4, 31], [1, 32], [6, 32]]) K.tree(g, ...p);
}

const view = (span, target) => ({ span, target, sun: [.5, 1, .34] });
// Each job starts at its first stop. Stops are distances along x. Looks are where the camera rests for a step.
// Pins are what the tag points at, usually the top of the job. A pin with a fourth value has its tag underneath.
export const scenes = {
  logistics: { build: port, view: { span: 122, target: [10, 6, -5] }, flip: true, area: 105, job: { build: g => K.truck(g, -29, 9, 0, C.green), stops: [0, 7, 17, 26] }, pins: [[-23, 3.7, 10.2], [-10, 5.4, 33.8], [-6, 3.7, 10.2], [3, 3.7, 10.2]], looks: [[-21, 2, 9, 1.9], [-10, 5, 34, 2.3], [-3, 2, 12, 2.1], [-5, 2, 5, 1.6]] },
  "medical-supplies": { build: warehouse, view: view(84, [7, 3, 3]), area: 75, job: { build: g => K.forklift(g, 1, -8.4, C.green), stops: [0, 5, 14, 31] }, pins: [0, 5, 14, 31].map(s => [3.75 + s, 1.5, -7.8]), looks: [[0, 1, -8, 2.1], [7, 1, -4, 2.3], [18, 1, -2, 2.1], [33, 1, -5, 1.8]] },
  "auto-repair": { build: shop, view: view(66, [6, 2, 3]), area: 60, job: { build: g => K.car(g, 3.5, -6.3, C.green), stops: [0, 4.5, 8.5, 26] }, pins: [0, 4.5, 8.5, 26].map(s => [5.2 + s, 1.45, -5.4]), looks: [[4, 1, -4, 2], [8, 1, -4, 2.1], [14, 1, -8, 2.1], [27, 1, -6, 1.8]] },
  construction: { build: site, view: view(98, [10, 9, 2]), area: 80, air: true, job: { build: g => { const x = 11, n = K.group(g, x, 0, -6.2); K.box(n, -.7, 26.6, -.8, 1.4, .4, 1.6, C.slate); for (const z of [-.5, .5]) K.beam(n, [0, 26.6, z], [0, 21.4, z * .3], .07, C.ink); K.box(n, -.25, 20.9, -.3, .5, .6, .6, C.slate); for (const a of [[-2.2, -.8], [2.2, -.8], [-2.2, .8], [2.2, .8]]) K.beam(n, [0, 21, 0], [a[0], 18.5, a[1]], .06, C.ink); for (let i = 0; i < 3; i++) K.box(n, -3, 17.4 + i * .38, -1 + i * .02, 6, .32, 2, C.green); }, stops: [0, 9, 17, 29] }, pins: [[2, 5.7, 24], [20, 17.4, -5, 1], [28, 17.4, -5, 1], [20, 9, 3]], looks: [[3, 3, 20, 2], [18, 14, -6, 1.9], [28, 14, -6, 2], [18, 8, 4, 1.15]] },
};

export const small = {
  waiting: { view: view(19, [0, .9, 0]), build: g => { K.desk(g, -1.6, -2.4, C.slate); K.box(g, -1.5, .79, -2.3, .5, .9, .5, C.white); for (let i = 0; i < 9; i++) K.box(g, -1.52 + (i % 3) * .03, .8 + i * .1, -2.32 + (i % 2) * .04, .54, .03, .54, i % 2 ? C.mid : C.pale); K.box(g, .1, .79, -2.3, .45, .45, .5, C.pale); [[-.6, .9, C.green], [-.6, 2.2, C.ink], [-.6, 3.5, C.slate], [-.6, 4.8, C.ink]].forEach(([x, z, c]) => { K.person(g, x, z, c); K.box(g, x + .22, 1, z - .32, .32, .42, .03, C.white); }); K.box(g, 1.6, 0, -2.3, 1, 1.5, .7, C.pale); for (let i = 0; i < 3; i++) K.box(g, 1.68, .15 + i * .45, -1.6, .84, .03, .04, C.mid); } },
  approval: { view: view(19, [.3, 1.4, 0]), build: g => { K.car(g, -4.6, -1.6, C.green); K.screen(g, 1.7, .25, -2, 3.3, 4.7, { title: "Extra work", rows: [["Agreed price", "₱7,400"], ["Extra repair", "₱6,100"], ["New total", "₱13,500"]], action: "Approve" }); K.person(g, 1.1, 1.2, C.slate); K.person(g, 2.6, 1.7, C.ink); } },
  gatepass: { view: view(19, [.5, 1, 0]), build: g => { K.box(g, -4, 0, -3.4, 2.4, 2.7, 2.3, C.white); K.box(g, -4.3, 2.7, -3.7, 3, .25, 2.9, C.slate); K.box(g, -3.5, 1.1, -1.1, 1.4, 1, .05, K.dark ? C.glass : C.ink); K.box(g, -1.6, 1.1, -2.9, .05, 1, 1.3, K.dark ? C.glass : C.ink); K.box(g, -.6, 0, -1.5, .5, 1.15, .5, C.slate); K.beam(g, [-.35, 1, -1.3], [-.35, 4.6, .9], .18, C.white); K.car(g, .6, 0, C.green); K.person(g, -2, -.2, C.ink); } },
  servers: { view: view(19, [0, 1.3, 0]), build: g => { for (let i = 0; i < 4; i++) { const n = K.group(g, -3.6 + i * 1.5, 0, -1.8); K.box(n, 0, 0, 0, 1.36, 3.5, 1.5, i % 2 ? C.slate : C.ink); for (let k = 0; k < 7; k++) { K.box(n, .12, .3 + k * .44, 1.5, 1.12, .32, .04, i % 2 ? C.mid : C.slate); K.box(n, 1.04, .41 + k * .44, 1.54, .1, .1, .02, C.go); } } K.person(g, .4, 1.5, C.green); K.desk(g, 2, .6, null, true); K.cyl(g, 3.9, .45, -1.4, .7, .9, C.pale); K.cyl(g, 3.9, 1.4, -1.4, .7, .9, C.white); K.cyl(g, 3.9, 2.35, -1.4, .7, .9, C.pale); } },
  moving: { view: view(22, [0, 1.2, 0]), build: g => { K.van(g, -5.6, -2.2, C.white); K.crate(g, 1.4, 0, -1.9, C.green); K.crate(g, 1.4, 1.16, -1.9, C.mid); K.crate(g, 2.9, 0, -1.9, C.pale); K.crate(g, -1.4, 0, 1.5, C.mid); K.person(g, .6, 1.5, C.ink); K.person(g, 2.8, .6, C.green); K.box(g, 4.9, 0, -2, .9, 2.2, 1.1, C.ink); for (let k = 0; k < 4; k++) K.box(g, 5, .3 + k * .44, -.9, .7, .3, .04, C.slate), K.box(g, 5.55, .41 + k * .44, -.86, .08, .08, .02, C.go); } },
  meeting: { view: view(28, [0, 1.5, 0]), build: g => { const n = K.room(g, -6, -5, 12.5, 11, 4.2); K.box(n, 3.4, .95, 3.6, 6.2, .14, 3, C.pale); for (const a of [3.8, 9]) K.box(n, a, .2, 4.6, .2, .75, 1, C.slate); for (const [x, z, c] of [[4.4, 2.7, C.ink], [6.4, 2.7, C.green], [8.4, 2.7, C.slate], [4.4, 7.5, C.slate], [6.4, 7.5, C.ink], [8.4, 7.5, C.ink], [10.5, 5.1, C.slate]]) { K.box(n, x - .4, .6, z - .35, .8, .1, .7, C.slate); K.person(n, x, z, c, .05); } for (const [x, z] of [[4, 3.9], [6, 3.9], [8.1, 5.6], [4.2, 5.7]]) K.box(n, x, 1.1, z, .7, .02, .5, C.white); K.box(n, 6, 1.1, 5.4, .9, .04, .6, C.ink); K.box(n, 6, 1.12, 5.95, .9, .55, .04, C.ink); K.box(n, -.0, 1.4, 2.6, .08, 2, 4.4, C.screen); const k = K.dark ? "#33475f" : C.mid; for (let i = 0; i < 4; i++) { K.box(n, .1, 2.9, 2.9 + i * 1, .03, .3, .7, i === 2 ? (K.dark ? "#1b8a64" : C.green) : k); if (i < 3) K.box(n, .1, 3.03, 3.6 + i, .03, .05, .3, k); } K.box(n, .1, 2.2, 2.9, .03, .08, 3.2, k); K.box(n, .1, 1.85, 2.9, .03, .08, 2.4, k); K.person(n, 1.5, 7.6, C.green, .05); } },
  gear: { view: view(19, [0, 1.2, 0]), build: g => { const bell = (x, y, z, r, c) => { for (const d of [0, .62]) K.cyl(g, x, y, z + d, r, .26, c, "z"); K.cyl(g, x, y, z + .31, .07, .5, C.mid, "z"); }; for (const [y, d] of [[.55, 0], [1.35, -.35]]) { K.box(g, -4, y - .12, -2 + d, 5.4, .12, 1, C.slate); for (let i = 0; i < 6; i++) bell(-3.5 + i * .88, y + .36, -1.85 + d, .2 + i * .028, i === 3 && y < 1 ? C.green : C.ink); } for (const x of [-4.1, 1.35]) K.box(g, x, 0, -2.4, .14, 1.6, 1.4, C.slate); K.cyl(g, -1.2, .85, 2, .05, 5.2, C.mid, "x"); for (const x of [-3.3, -3, .6, .9]) K.cyl(g, x, .85, 2, .85, .22, x === -3.3 || x === .9 ? C.green : C.ink, "x"); K.box(g, -2.4, .4, 2.9, 2.6, .14, .7, C.slate); K.box(g, -2, 0, 3, .14, .4, .5, C.mid); K.box(g, -.2, 0, 3, .14, .4, .5, C.mid); K.screen(g, 2.8, .2, -1.2, 2.7, 4.2, { title: "Cart", rows: [["Dumbbells × 2", "₱3,600"], ["Barbell × 1", "₱4,200"], ["Total", "₱7,800"]], action: "Update cart" }); } },
  // One close-up for each project, different from the view the page opens with.
  "project-logistics": { view: view(36, [0, 4, -1]), build: g => {
    K.box(g, -13, .01, -2.6, 27, .05, 6, C.slab); for (let i = 0; i < 4; i++) K.box(g, -12 + i * 7, .07, 2.6, 3, .02, .2, C.white);
    K.truck(g, -7.5, -1, 0); K.container(g, -7.4, 4.3, -.97, C.green);
    for (const z of [-4.8, 5.6]) { for (const x of [-5.4, 4.2]) { K.box(g, x, .7, z, .7, 10.4, .7, C.white); K.cyl(g, x + .35, .5, z + .35, .5, .5, C.ink, "z"); } K.box(g, -5.9, .9, z, 10.9, .6, .7, C.white); K.box(g, -5.4, 10.6, z, 10.3, .8, .7, C.white); }
    for (const x of [-3, 1.4]) K.box(g, x, 11.4, -5, .7, .8, 11.5, C.white); K.box(g, -3.4, 12.2, -1, 5.9, 1, 2.6, C.slate); K.box(g, 2.5, 10.3, -.6, 1.6, 1.7, 1.7, K.dark ? C.glass : C.pale);
    K.box(g, -7.3, 7, -.9, 11.8, .35, 2.3, C.ink); for (const x of [-2.9, .6]) for (const z of [-.6, 1.2]) K.beam(g, [x, 7.2, z], [x, 12.2, z], .09, C.ink);
    for (const [x, y, c] of [[-13, 0, C.mid], [-13, 2.62, C.white], [.5, 0, C.pale], [.5, 2.62, C.slate]]) K.container(g, x, y, -10.5, c);
    K.person(g, 6.6, 5.4, C.green); K.person(g, 8, 5, C.ink); } },
  "project-medical-supplies": { view: view(25, [.4, 1.6, -.6]), build: g => {
    K.rack(g, -7.4, -5.6, 14, 2); K.forklift(g, -4.6, -.6, C.green);
    K.box(g, 2.4, .9, -1.2, 4.2, .12, 1.4, C.mid); for (const a of [2.5, 6.4]) K.box(g, a, 0, -1.1, .1, .9, 1.2, C.slate); K.box(g, 2.7, 1.02, -.9, .6, .5, .6, C.pale); K.box(g, 3.6, 1.02, -.8, .6, .4, .6, C.green); K.box(g, 5, 1.02, -1, 1, .7, .06, C.ink); K.box(g, 5.05, 1.07, -.93, .9, .58, .02, C.go);
    K.person(g, 4.3, 1, C.slate); K.crate(g, -6.4, 0, 3.4, C.mid); K.crate(g, -6.4, 1.16, 3.4, C.white); K.crate(g, -4.9, 0, 3.4, C.pale); K.person(g, -.6, 2.4, C.ink); } },
  "project-auto-repair": { view: view(20, [.3, 1.5, 0]), build: g => {
    lift(g, -3.6, -1.6, 2.1); K.car(g, -3.4, -1.4, C.green, 0, 2.1); K.person(g, -1.9, -.3, C.slate);
    K.box(g, 2.6, 0, -3, 2.4, 1.5, .8, C.slate); for (let i = 0; i < 4; i++) K.box(g, 2.7, .25 + i * .3, -2.18, 2.2, .04, .05, C.pale); K.box(g, 3, 1.5, -2.9, .7, .35, .5, C.pale);
    for (let i = 0; i < 2; i++) for (let h = 0; h < 4 - i * 2; h++) K.cyl(g, 5, .14 + h * .27, .2 + i * 1, .42, .25, C.ink); K.cyl(g, -4.9, .42, 1.9, .42, .25, C.ink, "z"); K.cyl(g, -4.9, .42, 2.04, .22, .04, C.mid, "z");
    K.person(g, 1.6, 1.9, C.ink); K.person(g, 2.7, 1.5, C.green); K.box(g, 2.2, 1, 1.6, .34, .44, .04, C.white); } },
  "project-construction": { view: view(36, [1, 6, 0]), build: g => {
    const W = 12, D = 9, F = 3.4; for (let f = 0; f < 4; f++) { const y = f * F; K.box(g, -.4, y, -8, W + .8, .35, D + .8, f % 2 ? C.pale : C.white); if (f < 3) for (const x of [0, 5.7, 11.5]) for (const z of [-7.6, -3.4, .9]) K.box(g, x, y + .35, z, .5, F - .35, .5, C.pale); }
    for (const x of [.6, 6.4]) { K.box(g, x, .35, 1.1, 5, F - .35, .2, C.white); K.box(g, x + 1, 1.2, 1.31, 3, 1.4, .05, C.glass); } for (const z of [-7, -2.8]) { K.box(g, W - .1, .35, z, .2, F - .35, 3.6, C.white); K.box(g, W + .1, 1.2, z + .8, .05, 1.4, 2, C.glass); }
    for (const x of [0, 5.9, 11.8]) for (const z of [-7.5, 1]) K.box(g, x, 10.5, z, .07, 1.5, .07, C.slate);
    K.person(g, 2.4, -4, C.ink, 10.55); K.person(g, 9.6, -1.6, C.slate, 10.55);
    const c = K.group(g, -12, 0, 4); K.box(c, 0, .9, 0, 9.5, .7, 2.5, C.slate); K.box(c, 7.2, 1.6, .2, 2.3, 1.9, 2.1, C.white); K.box(c, 9.5, 2.2, .4, .05, 1, 1.7, C.ink); for (const x of [1.2, 2.6, 8]) for (const z of [.2, 2.3]) K.cyl(c, x, .55, z, .55, .4, C.ink, "z"); K.box(c, 1, 1.6, .2, 2.6, 1.8, 2.1, C.white);
    K.beam(c, [2.2, 3, 1.2], [13, 19.4, -3], .8, C.white); K.beam(c, [8, 11.8, -1], [17.6, 22.4, -7.2], .5, C.white);
    for (const a of [-.25, .25]) K.beam(g, [5.6 + a, 22.3, -3.2], [5.6 + a * .6, 17.2, -3.2], .07, C.ink); K.box(g, 5.3, 16.6, -3.5, .6, .7, .6, C.slate); for (const a of [[-2.2, -.8], [2.2, -.8], [-2.2, .8], [2.2, .8]]) K.beam(g, [5.6, 16.6, -3.2], [5.6 + a[0], 14.2, -3.2 + a[1]], .07, C.ink);
    for (let i = 0; i < 3; i++) K.box(g, 2.6, 13.1 + i * .38, -4.2, 6, .32, 2, C.green);
    K.crate(g, 14.6, 0, -4, C.mid); K.crate(g, 14.6, 1.16, -4, C.white); K.crate(g, 14.6, 0, -2.2, C.pale); K.person(g, 1, 6, C.green); K.person(g, 2.3, 6.4, C.ink); } },
  // The finished jobs beside the contact form, closer than in their scenes.
  truck: { view: view(21, [0, 1.8, 0]), build: g => { g.scale.x = -1; K.truck(g, -8, -1.2, 0, C.green); } },
  forklift: { view: view(7, [0, 1, 0]), build: g => K.forklift(g, -1.6, -.7, C.green) },
  car: { view: view(7.5, [0, .8, 0]), build: g => K.car(g, -2.2, -.9, C.green) },
  // The three parts of a project.
  mapping: { view: view(15, [0, 1.4, 0]), build: g => { K.board(g, -3.4, .8, -1.6, 3.6, 3.2, ["Request", "Approval", "Payment"]); K.person(g, .7, -1, C.green); K.person(g, -2.4, 1.6, C.ink); K.person(g, -.9, 2, C.slate); K.person(g, .6, 2.1, C.ink); K.box(g, 2.4, .7, -.6, 2, .09, 1.1, C.mid); for (const a of [2.42, 4.28]) K.box(g, a, 0, -.55, .1, .7, 1, C.slate); for (let i = 0; i < 4; i++) K.box(g, 2.6 + i * .42, .8 + i * .005, -.3 + (i % 2) * .15, .36, .02, .5, C.white); } },
  trying: { view: view(15, [.2, 1.4, 0]), build: g => { K.desk(g, -3.6, -.6, C.ink, true); K.person(g, -4.2, 1.6, C.green); K.screen(g, .4, .25, -1.4, 3.1, 3.4, { title: "Test request", rows: [["Receipt", "Missing"], ["Result", "Rejected"]], tone: "#0f172a" }); K.person(g, .2, 1.3, C.slate); K.person(g, 1.7, 1.8, C.ink); } },
  handover: { view: view(15, [0, 1.4, 0]), build: g => { for (let i = 0; i < 2; i++) { const n = K.group(g, -4 + i * 1.5, 0, -1.8); K.box(n, 0, 0, 0, 1.36, 3.5, 1.5, i ? C.slate : C.ink); for (let k = 0; k < 7; k++) { K.box(n, .12, .3 + k * .44, 1.5, 1.12, .32, .04, i ? C.mid : C.slate); K.box(n, 1.04, .41 + k * .44, 1.54, .1, .1, .02, C.go); } } K.person(g, -.2, 1.2, C.green); K.person(g, 1.7, 1.2, C.ink); K.box(g, .25, .95, .9, 1, .62, .62, C.white); K.box(g, .25, 1.2, 1.53, 1, .12, .02, C.green); K.desk(g, 2.5, -1.6, C.slate, true); } },
  closed: { view: view(44, [2, 1.5, 1]), build: g => { K.box(g, -12, .01, -2.2, 21, .05, 7, C.slab); for (let i = 0; i < 4; i++) K.box(g, -11 + i * 5.4, .07, 1.2, 2.6, .02, .2, C.white); K.truck(g, -12, -.6, 0, C.green); K.box(g, 6.2, 0, -5, 2.6, 2.8, 2.5, C.white); K.box(g, 5.9, 2.8, -5.3, 3.2, .25, 3.1, C.slate); K.box(g, 6.7, 1.1, -2.48, 1.5, 1, .05, K.dark ? C.glass : C.ink); K.barrier(g, 7, -2.1, false); K.beam(g, [7.25, 1, -2], [7.25, 1, 5], .22, C.white); K.box(g, 7, 0, 4.8, .5, 1.1, .5, C.slate); K.person(g, 9.4, -1, C.ink); for (let i = 0; i < 3; i++) K.box(g, 9, 0, -1.6 + i * 2.1, .5, .8, 1.5, C.mid); } },
};
