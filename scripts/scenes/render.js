import * as T from "./three.module.js";
import { glowing } from "./kit.js";

// Averages many soft lights, so an open floor comes out in exactly its own color.
// Returns linear color plus coverage for every pixel, top row first.
export async function render(scene, { width, height, span, target = [0, 0, 0], elevation = 32, turn = 45, passes = 120, area = 90, sun = [-.35, 1, .62], map = 4096 }) {
  const r = new T.WebGLRenderer({ antialias: false, alpha: true }); r.setPixelRatio(1); r.setSize(width, height, false);
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0);
  const at = new T.Vector3(...target), cam = camera({ width, height, span, target, elevation, turn });
  const light = new T.DirectionalLight("#fff", 1); light.castShadow = true; light.shadow.mapSize.set(map, map); light.shadow.bias = -.0006; light.shadow.normalBias = area / 2200;
  Object.assign(light.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 1, far: 600 }); light.target.position.copy(at); scene.add(light, light.target);
  const S = new T.Vector3(...sun).normalize(), R = i => [(i * .7548776662) % 1, (i * .5698402909) % 1], lights = [];
  for (let i = 0; i < passes; i++) {
    const [u, v] = R(i + .5), d = new T.Vector3();
    if ((i * .618034) % 1 < .5) { d.copy(S).add(new T.Vector3((u - .5) * .22, 0, (v - .5) * .22)).normalize(); lights.push([d, Math.PI]); }
    else { const k = Math.sqrt(u) * .95, p = v * 2 * Math.PI; d.set(k * Math.cos(p), Math.sqrt(1 - k * k), k * Math.sin(p)).normalize(); lights.push([d, Math.PI * .8 / Math.max(d.y, .12)]); }
  }
  const flat = lights.reduce((sum, [d, power]) => sum + power / Math.PI * d.y, 0);
  for (const [m, base] of glowing) m.color.copy(base).multiplyScalar(flat / passes);
  const opt = { type: T.FloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter }, one = new T.WebGLRenderTarget(width, height, opt);
  const sum = new Float32Array(width * height * 4), buf = new Float32Array(width * height * 4);
  for (let i = 0; i < passes; i++) {
    const [d, power] = lights[i], [jx, jy] = R(i * 7 + 3); light.intensity = power; light.position.copy(at).addScaledVector(d, 260);
    cam.setViewOffset(width, height, jx - .5, jy - .5, width, height);
    r.setRenderTarget(one); r.clear(); r.render(scene, cam); r.readRenderTargetPixels(one, 0, 0, width, height, buf);
    for (let k = 0; k < sum.length; k++) sum[k] += buf[k];
    if (i % 10 === 0) await new Promise(f => setTimeout(f));
  }
  const out = new Float32Array(sum.length);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const s = ((height - 1 - y) * width + x) * 4, o = (y * width + x) * 4, a = sum[s + 3] / passes; out[o + 3] = a;
    for (let k = 0; k < 3; k++) out[o + k] = sum[s + k] / flat / Math.max(a, 1e-6);
  }
  scene.remove(light, light.target); one.dispose(); r.dispose(); r.forceContextLoss(); return out;
}

export function camera({ width, height, span, target = [0, 0, 0], elevation = 32, turn = 45 }) {
  const e = elevation * Math.PI / 180, a = turn * Math.PI / 180, at = new T.Vector3(...target), h = span * height / width / 2;
  const cam = new T.OrthographicCamera(-span / 2, span / 2, h, -h, 1, 700);
  cam.position.set(Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)).multiplyScalar(300).add(at); cam.lookAt(at); cam.updateMatrixWorld(); return cam;
}
// Where a point of the model lands in the picture, as fractions from the top left.
export function project(p, view) { const v = new T.Vector3(...p).project(camera(view)); return [(v.x + 1) / 2, (1 - v.y) / 2]; }

// Objects with their shadow on nothing else, for anything that moves or sits on the page.
export async function cutout(scene, objects, view) {
  const body = await render(scene, view), floor = new T.Mesh(new T.PlaneGeometry(600, 600), new T.MeshLambertMaterial({ color: "#fff" }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const ghost = new T.MeshLambertMaterial({ colorWrite: false, depthWrite: false, side: T.DoubleSide }), own = new Map();
  objects.traverse(o => { if (o.isMesh) { own.set(o, o.material); o.material = ghost; } });
  const shade = await render(scene, view); own.forEach((m, o) => { o.material = m; }); scene.remove(floor);
  for (let i = 0; i < body.length; i += 4) { const a = body[i + 3], s = Math.max(0, 1 - shade[i] - .035) * (1 - a), all = a + s; for (let k = 0; k < 3; k++) body[i + k] = all ? body[i + k] * a / all : 0; body[i + 3] = Math.min(1, all); }
  return body;
}

export function png(px, width, height, crop = [0, 0, width, height]) {
  const c = document.createElement("canvas"); [c.width, c.height] = crop.slice(2); const x = c.getContext("2d"), im = x.createImageData(c.width, c.height);
  const enc = v => { v = Math.min(1, Math.max(0, v)); return 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055); };
  for (let yy = 0; yy < c.height; yy++) for (let xx = 0; xx < c.width; xx++) { const s = ((yy + crop[1]) * width + xx + crop[0]) * 4, o = (yy * c.width + xx) * 4; for (let k = 0; k < 3; k++) im.data[o + k] = enc(px[s + k]); im.data[o + 3] = px[s + 3] * 255; }
  x.putImageData(im, 0, 0); return c.toDataURL("image/png");
}
export function bounds(px, width, height) { let a = width, b = height, c = 0, d = 0; for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (px[(y * width + x) * 4 + 3] > .02) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c - a + 1, d - b + 1]; }
