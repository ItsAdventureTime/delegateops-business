import * as T from "./three.module.js";
// Scale-model parts. One unit is one metre.
const day = { ground: "#e4e8ec", slab: "#d3dae1", white: "#f1f3f5", pale: "#cfd6de", mid: "#94a0b0", slate: "#3a4658", ink: "#0f172a", green: "#0b6b50", water: "#b4c2cf", glass: "#8ea1b5", skin: "#c9a78f", leaf: "#a9b8b3", screen: "#f1f3f5", go: "#19a87d" };
const night = { ground: "#131c2b", slab: "#1d293b", white: "#6a7d97", pale: "#4c5d77", mid: "#7587a0", slate: "#2f3e56", ink: "#080d16", green: "#22a67b", water: "#0b121d", glass: "#f3dfb4", skin: "#a98a75", leaf: "#2f4a4b", screen: "#dcebf2", go: "#5be0b0" };
export const dark = new URLSearchParams(location.search).get("theme") === "dark";
export const C = dark ? night : day;
// At night the windows and screens give off their own light.
export const glowing = [];
const lit = new Set(dark ? [night.glass, night.screen, night.go] : []);
const mats = new Map();
export const mat = c => { if (!mats.has(c)) { const glow = lit.has(c); const m = new T[glow ? "MeshBasicMaterial" : "MeshLambertMaterial"]({ color: c, side: T.DoubleSide }); if (glow) glowing.push([m, new T.Color(c)]); mats.set(c, m); } return mats.get(c); };
export function box(g, x, y, z, w, h, d, c) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c)); m.position.set(x + w / 2, y + h / 2, z + d / 2); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
export function cyl(g, x, y, z, r, h, c, axis = "y", r2 = r) { const m = new T.Mesh(new T.CylinderGeometry(r2, r, h, 28), mat(c)); if (axis === "x") m.rotation.z = Math.PI / 2; if (axis === "z") m.rotation.x = Math.PI / 2; m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
export function beam(g, a, b, t, c) { const A = new T.Vector3(...a), B = new T.Vector3(...b); const m = new T.Mesh(new T.BoxGeometry(t, t, A.distanceTo(B)), mat(c)); m.position.copy(A).add(B).multiplyScalar(.5); m.lookAt(B); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
export function group(g, x, y, z, turn = 0) { const n = new T.Group(); n.position.set(x, y, z); n.rotation.y = turn * Math.PI / 2; g.add(n); return n; }
export function container(g, x, y, z, c, len = 12, along = "x") {
  const n = group(g, x, y, z); const L = along === "x" ? [len, 2.44] : [2.44, len];
  box(n, 0, 0, 0, L[0], 2.6, L[1], c);
  const rib = (px, pz, w, d) => box(n, px, .25, pz, w, 2.1, d, c);
  for (let t = .35; t < len - .3; t += .55) { if (along === "x") { rib(t, -.07, .28, .07); rib(t, 2.44, .28, .07); } else { rib(-.07, t, .07, .28); rib(2.44, t, .07, .28); } }
  for (let t = .25; t < 2.2; t += .5) { if (along === "x") rib(len, t, .05, .22); else rib(t, len, .22, .05); }
  return n;
}
export function person(g, x, z, c = C.ink, y = 0) { const n = group(g, x, y, z); cyl(n, 0, .42, 0, .19, .84, C.slate, "y", .17); cyl(n, 0, 1.12, 0, .25, .62, c, "y", .2); const h = new T.Mesh(new T.SphereGeometry(.17, 16, 12), mat(C.skin)); h.position.set(0, 1.62, 0); h.castShadow = true; n.add(h); return n; }
export function tree(g, x, z, s = 1) { cyl(g, x, 1 * s, z, .14 * s, 2 * s, C.mid); const m = new T.Mesh(new T.IcosahedronGeometry(1.5 * s, 2), mat(C.leaf)); m.position.set(x, 3 * s, z); m.castShadow = m.receiveShadow = true; g.add(m); }
const wheel = (n, x, z) => { cyl(n, x, .5, z, .5, .34, C.ink, "z"); cyl(n, x, .5, z + .18, .22, .04, C.mid, "z"); cyl(n, x, .5, z - .18, .22, .04, C.mid, "z"); };
export function truck(g, x, z, turn, load) {
  const n = group(g, x, 0, z, turn);
  box(n, 0, .75, .5, 13, .28, 1.5, C.slate);
  for (const wx of [1.2, 2.4, 3.6, 10.3, 11.5, 15.4]) for (const wz of [.28, 2.2]) wheel(n, wx, wz);
  box(n, 12.6, .6, .35, 4, .5, 1.8, C.slate);
  box(n, 13.6, 1, 0, 2.6, 2.5, 2.5, C.white); box(n, 13.6, 3.5, .15, 1.9, .5, 2.2, C.white);
  box(n, 16.2, 2.1, .2, .04, 1.1, 2.1, C.ink); box(n, 14.7, 2.1, -.03, 1.2, 1, .05, C.ink); box(n, 14.7, 2.1, 2.48, 1.2, 1, .05, C.ink);
  box(n, 16.2, .7, .1, .18, .55, 2.3, C.slate);
  if (load) container(n, .1, 1.05, .03, load);
  return n;
}
export function crane(g, x, z, reach = 30) {
  const n = group(g, x, 0, z); const c = C.white, h = 24;
  for (const px of [0, 15]) for (const pz of [0, 13]) { box(n, px, .8, pz, 1, h, 1, c); box(n, px - .6, 0, pz - .2, 2.2, .8, 1.4, C.slate); }
  for (const pz of [0, 13]) { box(n, 0, 9, pz, 16, 1, 1, c); beam(n, [1, 10, pz + .5], [15, h, pz + .5], .55, c); }
  for (const px of [0, 15]) { box(n, px, h, 0, 1, 1.2, 14, c); box(n, px, 9, 0, 1, .9, 14, c); }
  for (const pz of [4.6, 8.2]) box(n, -reach, h + 1.2, pz, reach + 30, 1.5, .9, c);
  for (let t = -reach; t < 30; t += 4.8) box(n, t, h + 1.4, 4.6, .4, .8, 4.4, c);
  box(n, 7, h + 2.7, 5, .9, 9, .9, c); box(n, 7, h + 2.7, 7.8, .9, 9, .9, c); box(n, 7, h + 11, 5, .9, .9, 3.7, c);
  for (const pz of [5.4, 8.2]) { beam(n, [7.5, h + 11.5, pz], [-reach + 3, h + 2.7, pz], .28, C.slate); beam(n, [7.5, h + 11.5, pz], [-reach / 2, h + 2.7, pz], .28, C.slate); beam(n, [7.5, h + 11.5, pz], [28, h + 2.7, pz], .28, C.slate); }
  box(n, 20, h + 2.7, 4.4, 8, 3.4, 5, C.white); box(n, 19.96, h + 4, 5, .05, 1.2, 3.8, C.ink);
  box(n, -reach + 12, h - .6, 4.4, 4, 1.8, 5, C.slate); box(n, -reach + 16, h - 3, 5.4, 2.2, 2.4, 2.6, C.glass);
  const hang = group(n, -reach + 8, 0, 5.6);
  for (const a of [[4.3, .3], [7.7, .3], [4.3, 2.1], [7.7, 2.1]]) beam(hang, [a[0], 12.3, a[1]], [a[0], h, a[1]], .1, C.ink);
  box(hang, 0, 11.8, 0, 12, .5, 2.44, C.ink); container(hang, 0, 9.1, 0, C.white);
  return n;
}
export function office(g, x, z) {
  const n = group(g, x, 0, z), W = 20, D = 11, F = 3.6;
  box(n, -.6, 0, -.6, W + 1.2, .3, D + 1.2, C.pale);
  for (let f = 0; f < 2; f++) {
    const y = .3 + f * F; box(n, 0, y, 0, W, .3, D, C.white); box(n, 0, y, 0, .3, F, D, C.white); box(n, 0, y, 0, W, F, .3, C.white);
    for (let t = 1.4; t < W - 1; t += 3.1) { box(n, t, y + 1.1, .28, 2.2, 1.6, .06, C.glass); }
    for (let t = 1.4; t < D - 1; t += 3.1) box(n, .28, y + 1.1, t, .06, 1.6, 2.2, C.glass);
    for (const px of [W - .35, W / 2]) box(n, px, y, D - .35, .35, F, .35, C.white);
    for (let i = 0; i < 3; i++) { const dx = 2.2 + i * 5.8, dz = 4.6; const Y = y + .3;
      box(n, dx, Y + .7, dz, 3.1, .1, 1.5, C.mid); for (const a of [0, 2.95]) box(n, dx + a, Y, dz, .1, .7, 1.5, C.slate);
      box(n, dx + .8, Y + 1, dz + .25, 1.5, .95, .08, C.ink); box(n, dx + .88, Y + 1.07, dz + .33, 1.34, .8, .03, i === 1 && f === 1 ? C.go : C.screen); box(n, dx + 1.45, Y + .8, dz + .25, .2, .2, .1, C.ink);
      box(n, dx + 1, Y + .42, dz + 2, 1, .1, .95, C.slate); box(n, dx + 1, Y + .5, dz + 2.85, 1, .8, .1, C.slate); person(n, dx + 1.5, dz + 2.45, i % 2 ? C.green : C.ink, Y - .25);
    }
    box(n, 15.5, y + .3, .6, 3.8, 2.2, .7, C.pale); for (let k = 0; k < 4; k++) box(n, 15.6 + k * .9, y + .9, 1.3, .7, .35, .05, C.mid);
  }
  return n;
}

// A side profile in x and y, pushed along z. Points may carry a control point for a curve.
export function profile(g, x, y, z, w, pts, c) {
  const s = new T.Shape(); pts.forEach((p, i) => i ? (p.length > 2 ? s.quadraticCurveTo(p[2], p[3], p[0], p[1]) : s.lineTo(p[0], p[1])) : s.moveTo(p[0], p[1])); s.closePath();
  const geo = new T.ExtrudeGeometry(s, { depth: w - .12, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 2, curveSegments: 10 });
  const m = new T.Mesh(geo, mat(c)); m.position.set(x, y, z + .06); m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
export function car(g, x, z, c, turn = 0, y = 0) {
  const n = group(g, x, y, z, turn);
  profile(n, 0, 0, 0, 1.8, [[.05, .35], [0, .8], [.1, .98, 0, .95], [1.1, 1.05], [3.2, 1.05], [4.2, .9, 4, 1.03], [4.35, .62, 4.35, .85], [4.3, .32]], c);
  profile(n, 0, 0, .1, 1.6, [[.45, 1], [.9, 1.42, .6, 1.38], [2.3, 1.45], [3.2, 1.02]], c);
  for (const pz of [.02, 1.7]) { profile(n, 0, 0, pz, .14, [[.72, 1.04], [.98, 1.34], [1.62, 1.36], [1.62, 1.04]], C.ink); profile(n, 0, 0, pz, .14, [[1.74, 1.04], [1.74, 1.36], [2.22, 1.36], [2.86, 1.04]], C.ink); }
  beam(n, [2.42, 1.42, .9], [3.12, 1.07, .9], .02, C.ink); profile(n, .06, .05, .2, 1.4, [[2.36, 1.37], [3.02, 1.03], [3.08, 1.05], [2.42, 1.41]], C.ink);
  for (const wx of [.85, 3.45]) for (const wz of [.1, 1.7]) { cyl(n, wx, .34, wz, .34, .24, C.ink, "z"); cyl(n, wx, .34, wz + (wz > 1 ? .13 : -.13), .19, .03, C.mid, "z"); }
  box(n, 4.3, .62, .15, .05, .16, .35, C.screen); box(n, 4.3, .62, 1.3, .05, .16, .35, C.screen);
  return n;
}
export function van(g, x, z, c, turn = 0) {
  const n = group(g, x, 0, z, turn);
  profile(n, 0, 0, 0, 2.1, [[.05, .4], [0, 2.5], [.2, 2.65, 0, 2.65], [4.2, 2.65], [5.3, 1.45, 4.7, 2.5], [5.95, 1.15, 5.9, 1.3], [6, .4]], c);
  for (const pz of [-.03, 2]) profile(n, 0, 0, pz, .14, [[3.7, 1.5], [3.7, 2.3], [4.35, 2.3], [5, 1.5]], C.ink);
  profile(n, .05, .05, .2, 1.7, [[4.35, 2.45], [5.25, 1.45], [5.3, 1.48], [4.4, 2.48]], C.ink);
  for (const wx of [1.1, 4.8]) for (const wz of [.1, 2]) { cyl(n, wx, .42, wz, .42, .28, C.ink, "z"); cyl(n, wx, .42, wz + (wz > 1 ? .15 : -.15), .22, .03, C.mid, "z"); }
  return n;
}
export function crate(g, x, y, z, c, s = 1) { const n = group(g, x, y, z); box(n, 0, 0, 0, 1.2 * s, .14, 1.2 * s, C.slate); for (const a of [0, .6]) for (const b of [0, .6]) for (const h of [0, .5]) box(n, (a + .02) * s, .14 + h * s, (b + .02) * s, .56 * s, .47 * s, .56 * s, c); return n; }
export function forklift(g, x, z, load) {
  const n = group(g, x, 0, z);
  box(n, 0, .35, 0, 1.9, .75, 1.2, C.white); box(n, -.15, .4, .1, .5, .95, 1, C.slate); box(n, 0, 2.15, .05, 1.7, .08, 1.1, C.slate);
  for (const a of [[.05, .1], [.05, 1.1], [1.65, .1], [1.65, 1.1]]) box(n, a[0], 1.1, a[1] - .04, .08, 1.05, .08, C.slate);
  for (const b of [.25, .85]) box(n, 1.95, .1, b, .12, 2.6, .1, C.ink);
  for (const wx of [.3, 1.6]) for (const wz of [.05, 1.15]) cyl(n, wx, .3, wz, .3, .22, C.ink, "z");
  box(n, .55, 1.1, .35, .5, .1, .5, C.ink); person(n, .85, .6, C.ink, .55).scale.setScalar(.85);
  for (const b of [.3, .8]) box(n, 2.05, .25, b, 1.3, .06, .12, C.ink);
  if (load) crate(n, 2.15, .32, 0, load);
  return n;
}
export function rack(g, x, z, len, seed = 1) {
  const n = group(g, x, 0, z); const tones = [C.pale, C.mid, C.white, C.pale, C.slate];
  for (let t = 0; t <= len + .01; t += 2.8) for (const d of [0, 1.2]) box(n, t, 0, d, .12, 5.4, .12, C.slate);
  for (const h of [.1, 1.9, 3.7]) { box(n, 0, h, 0, len + .12, .12, 1.32, C.mid); for (let t = .2; t < len - 1; t += 1.4) { const q = Math.floor(t * 7.3 + h * 11 + seed * 5); if (q % 6) crate(n, t, h + .12, .05, tones[q % 5]); } }
  return n;
}
// Two walls and a floor, open to the viewer. Gaps in the left wall are doorways.
export function room(g, x, z, w, d, h, gaps = []) {
  const n = group(g, x, 0, z); box(n, -.5, 0, -.5, w + 1, .16, d + 1, C.pale); box(n, 0, .16, 0, w, .06, d, C.white);
  box(n, 0, .2, -.35, w, h, .35, C.white); let from = -.35;
  for (const [a, b] of [...gaps, [d, d]]) { if (a > from) box(n, -.35, .2, from, .35, h, a - from, C.white); if (b > a) { box(n, -.35, 3.6, a, .35, h - 3.4, b - a, C.white); box(n, -.4, 3.5, a, .45, .2, b - a, C.slate); } from = b; }
  for (let t = 1.6; t < w - 2; t += 3.4) box(n, t, h * .55, .01, 2.4, h * .28, .05, C.glass);
  return n;
}
export function desk(g, x, z, c = C.ink, on = false) {
  const n = group(g, x, 0, z); box(n, 0, .7, 0, 2.2, .09, 1, C.mid); for (const a of [.02, 2.08]) box(n, a, 0, .05, .1, .7, .9, C.slate);
  box(n, .6, .95, .2, 1, .62, .06, C.ink); box(n, .65, 1, .26, .9, .52, .02, on ? C.go : C.screen); box(n, 1.02, .78, .2, .14, .18, .08, C.ink);
  box(n, .75, .42, 1.3, .7, .08, .65, C.slate); box(n, .75, .5, 1.88, .7, .6, .08, C.slate); if (c) person(n, 1.1, 1.58, c, -.22); return n;
}
export function barrier(g, x, z, open, along = "z") {
  const n = group(g, x, 0, z, along === "z" ? 0 : 1); box(n, 0, 0, 0, .5, 1.15, .5, C.slate);
  const end = open ? [.25, 5.2, -2.6] : [.25, 1, -6]; beam(n, [.25, 1, .1], end, .2, C.white); return n;
}

// A flat sign with real lettering, lit like a screen. draw() gets the canvas and its size.
export function sign(g, x, y, z, w, h, draw) {
  const canvas = document.createElement("canvas"), scale = 260; canvas.width = w * scale; canvas.height = h * scale;
  draw(canvas.getContext("2d"), canvas.width, canvas.height);
  const map = new T.CanvasTexture(canvas); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 16;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map })); m.position.set(x + w / 2, y + h / 2, z); g.add(m);
  glowing.push([m.material, new T.Color("#fff")]); return m;
}
const ink = "#0f172a", paper = dark ? "#dcebf2" : "#f1f3f5", go = "#065f46";
const font = (size, weight = 700) => `${weight} ${size}px "Sofia Sans", "DejaVu Sans", sans-serif`;
// A tablet or wall screen with one record on it. The last row is the one that matters.
export function screen(g, x, y, z, w, h, { title, rows, action, tone = go }) {
  box(g, x - .12, y - .12, z - .24, w + .24, h + .24, .22, C.ink);
  return sign(g, x, y, z, w, h, (c, W, H) => {
    const u = W / 10, line = (t, px, py, size, weight, align = "left") => { c.font = font(size, weight); c.textAlign = align; c.fillText(t, px, py); };
    c.fillStyle = paper; c.fillRect(0, 0, W, H); c.textBaseline = "middle";
    c.fillStyle = ink; c.fillRect(0, 0, W, u * 1.7); c.fillStyle = paper; line(title, u * .7, u * .9, u * 1.05, 800);
    const top = u * 1.7, foot = action ? u * 2.6 : u * .4, step = (H - top - foot) / rows.length;
    rows.forEach(([label, value], i) => {
      const at = top + step * i, last = i === rows.length - 1; c.fillStyle = ink; if (i) c.fillRect(u * .7, at, W - u * 1.4, last ? u * .1 : u * .04);
      line(label, u * .7, at + step * .32, u * 1, last ? 800 : 600); c.fillStyle = last ? tone : ink; line(value, W - u * .7, at + step * .72, u * 1.25, 800, "right");
    });
    if (action) { c.fillStyle = go; c.beginPath(); c.roundRect(u * .7, H - u * 2.3, W - u * 1.4, u * 1.7, u * .3); c.fill(); c.fillStyle = "#eef4f2"; line(action, W / 2, H - u * 1.42, u * 1.05, 800, "center"); }
  });
}
// A whiteboard with the steps of one job.
export function board(g, x, y, z, w, h, steps) {
  box(g, x - .1, y - .1, z - .14, w + .2, h + .2, .12, C.slate); for (const a of [.3, w - .4]) box(g, x + a, 0, z - .14, .1, y, .1, C.slate);
  return sign(g, x, y, z, w, h, (c, W, H) => {
    c.fillStyle = paper; c.fillRect(0, 0, W, H); const gap = H * .07, tall = (H - gap * (steps.length + 1)) / steps.length; c.textBaseline = "middle"; c.textAlign = "center";
    steps.forEach((t, i) => { const at = gap + i * (tall + gap), on = i === 1; c.fillStyle = on ? go : ink; c.beginPath(); c.roundRect(W * .1, at, W * .8, tall, tall * .18); c.fill(); if (i) c.fillRect(W / 2 - W * .012, at - gap, W * .024, gap); c.fillStyle = "#eef4f2"; c.font = font(tall * .52, 800); c.fillText(t, W / 2, at + tall * .54); });
  });
}
