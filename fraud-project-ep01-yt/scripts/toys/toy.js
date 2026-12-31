import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const S = 640;
const r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
r.setSize(S, S); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 0.92; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
document.body.appendChild(r.domElement);
const pm = new T.PMREMGenerator(r); const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
const mat = (c, o = {}) => new T.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.2, ...o });
const M = (g, m, p = [0, 0, 0], s = [1, 1, 1], rot = [0, 0, 0]) => { const x = new T.Mesh(g, m); x.position.set(...p); x.scale.set(...(Array.isArray(s) ? s : [s, s, s])); x.rotation.set(...rot); x.castShadow = x.receiveShadow = true; return x; };
const G = (...c) => { const g = new T.Group(); c.forEach((x) => g.add(x)); return g; };
const sph = new T.SphereGeometry(1, 48, 32), box = (w, h, d, rad = 0.1) => new RoundedBoxGeometry(w, h, d, 6, rad);
const cyl = (a, b, h, n = 64) => new T.CylinderGeometry(a, b, h, n);
const cap = (a, h) => new T.CapsuleGeometry(a, h, 12, 24);
const tor = (a, b, arc = Math.PI * 2) => new T.TorusGeometry(a, b, 20, 64, arc);
const black = mat("#17101f", { roughness: 0.2 }), white = mat("#ffffff", { roughness: 0.25 });
const eye = (x, y, z, k = 1, look = [0, 0]) => G(M(sph, white, [x, y, z], [0.17 * k, 0.21 * k, 0.09 * k]), M(sph, black, [x + look[0] * 0.05 * k, y + look[1] * 0.05 * k, z + 0.055 * k], [0.105 * k, 0.135 * k, 0.06 * k]), M(sph, white, [x + 0.035 * k + look[0] * 0.05 * k, y + 0.05 * k, z + 0.11 * k], 0.032 * k));
const shut = (x, y, z, k = 1) => M(tor(0.12 * k, 0.03 * k, Math.PI), black, [x, y, z], 1, [0, 0, Math.PI]);
const smile = (x, y, z, k = 1) => M(tor(0.15 * k, 0.032 * k, Math.PI), black, [x, y, z], 1, [0, 0, Math.PI]);
const oh = (x, y, z, k = 1) => M(sph, black, [x, y, z], [0.09 * k, 0.12 * k, 0.05 * k]);
const lathe = (pts) => (pts[0][1] > pts[pts.length - 1][1] && (pts = [...pts].reverse()), new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), 72));
// a chunky coin: rim + inset face
function coin({ bad, mask, face = "smile" }) {
  const main = mat(bad ? "#ff2038" : "#ffb916", { metalness: 0.25, roughness: 0.28 }), rim = mat(bad ? "#b5001d" : "#f08a00", { metalness: 0.3, roughness: 0.3 });
  const g = G();
  const prof = lathe([[0, -0.2], [0.82, -0.2], [0.86, -0.28], [0.98, -0.27], [1.04, -0.18], [1.04, 0.18], [0.98, 0.27], [0.86, 0.28], [0.82, 0.2], [0, 0.2]]);
  g.add(M(prof, rim, [0, 0, 0], 1, [Math.PI / 2, 0, 0]));
  g.add(M(cyl(0.83, 0.83, 0.44), main, [0, 0, 0], 1, [Math.PI / 2, 0, 0]));
  const z = 0.25;
  if (bad || mask) {
    const mk = mat("#140b1a", { roughness: 0.5, clearcoat: 0.3 });
    g.add(M(sph, mk, [-0.27, 0.15, z - 0.03], [0.34, 0.25, 0.11]), M(sph, mk, [0.27, 0.15, z - 0.03], [0.34, 0.25, 0.11]), M(box(1.62, 0.17, 0.12, 0.05), mk, [0, 0.17, z - 0.05]));
    g.add(eye(-0.27, 0.14, z + 0.04, 0.85, [0.6, 0]), eye(0.27, 0.14, z + 0.04, 0.85, [0.6, 0]));
    g.add(M(box(0.3, 0.055, 0.06, 0.02), black, [-0.27, 0.36, z + 0.03], 1, [0, 0, -0.35]), M(box(0.3, 0.055, 0.06, 0.02), black, [0.27, 0.36, z + 0.03], 1, [0, 0, 0.35]));
    g.add(M(tor(0.2, 0.035, Math.PI * 0.8), black, [0.05, -0.2, z], 1, [0, 0, Math.PI * 1.15]));
  } else {
    if (face === "sleep") g.add(shut(-0.27, 0.12, z), shut(0.27, 0.12, z), oh(0, -0.25, z, 0.8));
    else if (face === "shock") g.add(eye(-0.27, 0.16, z, 1.15), eye(0.27, 0.16, z, 1.15), oh(0, -0.3, z, 1.4));
    else g.add(eye(-0.27, 0.12, z), eye(0.27, 0.12, z), smile(0, -0.16, z, 1.1));
    const ck = mat("#ff7a3d"); g.add(M(sph, ck, [-0.52, -0.1, z - 0.02], [0.1, 0.07, 0.03]), M(sph, ck, [0.52, -0.1, z - 0.02], [0.1, 0.07, 0.03]));
  }
  const ft = mat(bad ? "#2a1230" : "#8a3f00");
  g.add(M(sph, ft, [-0.32, -1.06, 0.1], [0.2, 0.13, 0.27]), M(sph, ft, [0.32, -1.06, 0.1], [0.2, 0.13, 0.27]));
  return g;
}
function guard(st) { const tk = st === "talk"; if (tk) st = "awake";
  const b = mat("#5c7cff"), d = mat("#2c3a9e"), w = mat("#e9edff"), scr = mat("#101432", { roughness: 0.12 }), gold = mat("#ffc02e", { metalness: 0.4 }), glow = (c) => new T.MeshBasicMaterial({ color: c });
  const g = G(M(box(1.35, 1.05, 0.95, 0.32), b, [0, -0.55, 0]), M(box(1.5, 1.02, 1.05, 0.36), w, [0, 0.45, 0]), M(box(1.22, 0.7, 0.2, 0.2), scr, [0, 0.42, 0.47]));
  const on = st === "alert" ? "#ff4a5c" : "#6effd6";
  if (st === "sleep") g.add(M(box(0.3, 0.055, 0.05, 0.02), glow(on), [-0.28, 0.42, 0.6]), M(box(0.3, 0.055, 0.05, 0.02), glow(on), [0.28, 0.42, 0.6]), M(sph, glow(on), [0, 0.24, 0.6], [0.06, 0.07, 0.03]));
  else g.add(M(sph, glow(on), [-0.28, 0.45, 0.57], [0.11, 0.16, 0.05]), M(sph, glow(on), [0.28, 0.45, 0.57], [0.11, 0.16, 0.05]), tk ? M(sph, glow(on), [0, 0.2, 0.58], [0.16, 0.09, 0.03]) : M(tor(0.13, 0.028, Math.PI), glow(on), [0, 0.24, 0.58], 1, [0, 0, Math.PI]));
  g.add(M(cyl(0.72, 0.78, 0.3), d, [0, 1.05, 0]), M(cyl(0.9, 0.72, 0.2), d, [0, 1.28, 0]), M(cyl(0.62, 0.62, 0.06), black, [0, 0.94, 0.42], [1, 1, 0.8]), M(sph, gold, [0, 1.1, 0.75], [0.14, 0.17, 0.05]));
  g.add(M(cap(0.17, 0.5), b, [-0.85, -0.55, 0.1], 1, [0, 0, -0.3]), M(cap(0.17, 0.5), b, [0.85, -0.55, 0.1], 1, [0, 0, 0.3]), M(sph, w, [-0.98, -0.95, 0.15], 0.2), M(sph, w, [0.98, -0.95, 0.15], 0.2));
  g.add(M(sph, d, [-0.36, -1.15, 0.15], [0.32, 0.2, 0.42]), M(sph, d, [0.36, -1.15, 0.15], [0.32, 0.2, 0.42]), M(sph, gold, [0.32, -0.42, 0.5], [0.15, 0.17, 0.05]));
  if (st === "sleep") g.rotation.z = 0.13; g.scale.setScalar(0.82); g.position.y = -0.05; return g;
}
function cat(st) {
  const f = mat("#8b6cff"), f2 = mat("#e9e0ff"), coat = mat("#d99a55", { roughness: 0.6, clearcoat: 0.2 }), dk = mat("#7a4a22", { roughness: 0.6 }), pink = mat("#ff8fb3"), gl = mat("#bff3ff", { transparent: true, opacity: 0.35, roughness: 0.05 }), gold = mat("#ffc02e", { metalness: 0.5 });
  const g = G(); const st0 = st; st = st === "talk" ? "wow" : st;
  g.add(M(lathe([[0, -1.15], [0.62, -1.15], [0.72, -1.0], [0.6, -0.4], [0.42, -0.1], [0, -0.05]]), coat), M(box(0.08, 0.8, 0.1, 0.03), dk, [0, -0.65, 0.62], 1, [-0.17, 0, 0]));
  [-0.45, -0.75].forEach((y) => g.add(M(sph, dk, [0.13, y, y < -0.6 ? 0.68 : 0.6], 0.045)));
  g.add(M(sph, f, [0, 0.42, 0], [0.86, 0.72, 0.7]), M(sph, f2, [0, 0.22, 0.5], [0.36, 0.24, 0.24]), M(sph, pink, [0, 0.34, 0.74], [0.08, 0.055, 0.05]));
  [-1, 1].forEach((s) => { g.add(M(new T.ConeGeometry(0.28, 0.5, 32), f, [s * 0.58, 0.98, 0], [1, 1, 0.6], [0, 0, -s * 0.35]), M(new T.ConeGeometry(0.16, 0.32, 32), pink, [s * 0.58, 0.96, 0.1], [1, 1, 0.5], [0, 0, -s * 0.35])); g.add(st === "blink" ? shut(s * 0.3, 0.5, 0.67, 1.1) : eye(s * 0.3, 0.5, 0.62, st === "wow" && st0 !== "talk" ? 1.35 : 1.1, st === "look" ? [0.7, 0.2] : [0, 0])); });
  if (st === "wow") g.add(oh(0, 0.13, 0.75, 0.9)); else g.add(smile(-0.085, 0.24, 0.74, 0.55), smile(0.085, 0.24, 0.74, 0.55));
  g.add(M(lathe([[0, 0.5], [0.42, 0.48], [0.56, 0.3], [0.58, 0.06], [0.85, 0], [0.85, -0.05], [0, -0.05]]), coat, [0, 0.98, 0], 1, [0.05, 0, 0.06]), M(cyl(0.59, 0.6, 0.12), dk, [0, 1.08, 0], 1, [0.05, 0, 0.06]));
  g.add(M(cap(0.13, 0.4), coat, [-0.62, -0.5, 0.15], 1, [0.2, 0, -0.5]), M(sph, f, [-0.8, -0.78, 0.22], 0.15));
  const up = st === "look" || st === "wow" || st === "say";
  g.add(M(cap(0.13, 0.4), coat, [0.66, -0.38, 0.25], 1, [0.3, 0, up ? 2.2 : 0.9]), M(sph, f, [0.92, -0.2, 0.36], 0.15));
  g.add(G(M(cap(0.05, 0.4), dk, [0, -0.45, 0]), M(tor(0.3, 0.055), gold), M(cyl(0.29, 0.29, 0.04), gl, [0, 0, 0], 1, [Math.PI / 2, 0, 0])));
  const mg = g.children[g.children.length - 1]; mg.position.set(1.08, 0.38, 0.45); mg.rotation.z = -0.25;
  g.add(M(sph, f, [-0.28, -1.17, 0.2], [0.24, 0.13, 0.32]), M(sph, f, [0.28, -1.17, 0.2], [0.24, 0.13, 0.32]));
  g.scale.setScalar(0.78); g.position.set(-0.12, -0.12, 0); return g;
}

// ---- the team ---- states: idle, talk, blink, wow
const face = (g, st, { x = 0.3, y = 0.5, z = 0.62, k = 1.1, my = 0.22, mz = 0.74 }) => {
  [-1, 1].forEach((s) => g.add(st === "blink" ? shut(s * x, y, z + 0.05, k) : eye(s * x, y, z, st === "wow" ? k * 1.25 : k)));
  if (st === "talk") g.add(M(sph, mat("#5b1230"), [0, my - 0.02, mz], [0.15, 0.13, 0.06]), M(sph, mat("#ff7f96"), [0, my - 0.08, mz + 0.04], [0.09, 0.05, 0.03])); else if (st === "wow") g.add(oh(0, my - 0.02, mz, 0.95));
};
const torso = (m) => M(lathe([[0, -1.15], [0.58, -1.15], [0.68, -1.0], [0.6, -0.4], [0.42, -0.08], [0, -0.05]]), m);
const arms = (g, sleeve, paw, up) => { g.add(M(cap(0.13, 0.4), sleeve, [-0.62, -0.5, 0.15], 1, [0.2, 0, -0.5]), M(sph, paw, [-0.8, -0.78, 0.22], 0.15), M(cap(0.13, 0.4), sleeve, [0.64, up ? -0.36 : -0.5, 0.22], 1, [0.2, 0, up ? 2.2 : 0.5]), M(sph, paw, up ? [0.88, -0.14, 0.32] : [0.8, -0.78, 0.22], 0.15)); };
const feet = (g, m) => g.add(M(sph, m, [-0.28, -1.17, 0.2], [0.24, 0.13, 0.32]), M(sph, m, [0.28, -1.17, 0.2], [0.24, 0.13, 0.32]));
const fin = (g) => { g.scale.setScalar(0.8); g.position.set(0, -0.08, 0); return g; };
function olivia(st) { // owl, fraud manager: navy blazer, glasses
  const f = mat("#2fb5a6"), l = mat("#d8fff4"), bl = mat("#27356f", { roughness: 0.6, clearcoat: 0.2 }), or = mat("#ffa02e"), gold = mat("#ffc02e", { metalness: 0.5 });
  const g = G(torso(bl), M(sph, white, [0, -0.38, 0.38], [0.26, 0.36, 0.2]), M(sph, gold, [0.38, -0.42, 0.5], 0.06), M(sph, f, [0, 0.42, 0], [0.88, 0.74, 0.7]));
  [-1, 1].forEach((s) => g.add(M(sph, l, [s * 0.32, 0.45, 0.42], [0.36, 0.38, 0.26]), M(new T.ConeGeometry(0.2, 0.5, 32), f, [s * 0.6, 1.02, 0], [1, 1, 0.6], [0, 0, -s * 0.55]), M(tor(0.31, 0.035), gold, [s * 0.32, 0.47, 0.72]), M(box(0.05, 0.5, 0.06, 0.02), mat("#1b2553"), [s * 0.2, -0.42, 0.52], 1, [-0.17, 0, s * 0.35])));
  g.add(M(cap(0.03, 0.05), gold, [0, 0.5, 0.76], 1, [0, 0, Math.PI / 2])); face(g, st, { x: 0.32, y: 0.47, z: 0.66, k: 1.25, my: 0.02, mz: 0.66 });
  g.add(M(new T.ConeGeometry(0.12, 0.26, 24), or, [0, 0.27, 0.74], [1, 1, 0.8], [Math.PI * 0.92, 0, 0])); arms(g, bl, f, st === "talk" || st === "say"); feet(g, or); return fin(g); }
function ben(st) { // beaver, data engineer: hard hat, overalls
  const f = mat("#a8683c"), l = mat("#f0cfa8"), ov = mat("#3f7bff", { roughness: 0.6 }), hat = mat("#ffc21f"), sh = mat("#ff7d4d", { roughness: 0.6 }), dk = mat("#5c3318");
  const g = G(M(sph, dk, [0.75, -0.85, -0.35], [0.5, 0.26, 0.12], [0, 0, 0.5]), torso(sh), M(box(0.86, 0.72, 0.3, 0.12), ov, [0, -0.78, 0.45], 1, [-0.12, 0, 0]), M(box(0.12, 0.5, 0.1, 0.04), ov, [-0.3, -0.32, 0.46], 1, [-0.3, 0, 0.1]), M(box(0.12, 0.5, 0.1, 0.04), ov, [0.3, -0.32, 0.46], 1, [-0.3, 0, -0.1]), M(sph, f, [0, 0.4, 0], [0.88, 0.72, 0.7]), M(sph, l, [0, 0.2, 0.48], [0.42, 0.27, 0.27]), M(sph, dk, [0, 0.38, 0.75], [0.12, 0.085, 0.06]));
  [-1, 1].forEach((s) => g.add(M(sph, f, [s * 0.78, 0.82, 0], [0.2, 0.22, 0.12]), M(sph, l, [s * 0.78, 0.82, 0.08], [0.11, 0.12, 0.07])));
  g.add(M(lathe([[0, 0.55], [0.4, 0.48], [0.66, 0.2], [0.7, 0], [0.92, -0.02], [0.92, -0.08], [0, -0.08]]), hat, [0, 0.86, 0], 1, [0.08, 0, 0]), M(cap(0.07, 0.75), hat, [0, 1.3, 0.05], 1, [Math.PI / 2, 0, 0]));
  face(g, st, { x: 0.31, y: 0.5, z: 0.62, my: 0.12, mz: 0.74 }); if (st !== "talk" && st !== "wow") g.add(smile(-0.085, 0.22, 0.74, 0.55), smile(0.085, 0.22, 0.74, 0.55));
  g.add(M(box(0.1, 0.15, 0.05, 0.02), white, [-0.055, 0.13, 0.78]), M(box(0.1, 0.15, 0.05, 0.02), white, [0.055, 0.13, 0.78])); arms(g, sh, f, st === "talk" || st === "say"); feet(g, dk); return fin(g); }
function zoe(st) { // fox, data analyst: mint sweater, pencil
  const f = mat("#ff7a2e"), l = mat("#fff1e2"), sw = mat("#38c99a", { roughness: 0.7, clearcoat: 0.1 }), dk = mat("#4a2413"), y = mat("#ffd23d");
  const g = G(M(cap(0.26, 0.6), f, [0.85, -0.55, -0.3], 1, [0, 0, -0.6]), M(sph, l, [1.12, -0.18, -0.3], 0.27), torso(sw), M(tor(0.36, 0.09), sw, [0, -0.14, 0.05], 1, [Math.PI / 2, 0, 0]), M(sph, f, [0, 0.42, 0], [0.88, 0.7, 0.68]), M(sph, l, [0, 0.17, 0.46], [0.34, 0.22, 0.32]), M(sph, dk, [0, 0.29, 0.8], [0.09, 0.065, 0.06]));
  [-1, 1].forEach((s) => g.add(M(sph, l, [s * 0.52, 0.2, 0.38], [0.3, 0.26, 0.22]), M(new T.ConeGeometry(0.3, 0.66, 32), f, [s * 0.55, 1.05, 0], [1, 1, 0.5], [0, 0, -s * 0.25]), M(new T.ConeGeometry(0.17, 0.4, 32), dk, [s * 0.55, 1.03, 0.1], [1, 1, 0.4], [0, 0, -s * 0.25])));
  g.add(M(cap(0.05, 0.55), y, [0.82, 0.72, 0.25], 1, [0.9, 0, 0.25])); face(g, st, { x: 0.32, y: 0.5, z: 0.58, my: 0.07, mz: 0.76 }); if (st !== "talk" && st !== "wow") g.add(smile(-0.08, 0.17, 0.77, 0.5), smile(0.08, 0.17, 0.77, 0.5));
  arms(g, sw, f, st === "talk" || st === "say"); feet(g, dk); return fin(g); }
function tim(st) { // chick, the intern: propeller cap, lanyard
  const f = mat("#ffd93d"), or = mat("#ff8a2e"), rd = mat("#ff4f6d"), bl = mat("#4f8bff");
  const g = G(M(sph, f, [0, -0.6, 0], [0.72, 0.62, 0.6]), M(sph, f, [0, 0.32, 0], [0.76, 0.7, 0.64]), M(tor(0.4, 0.03), bl, [0, -0.22, 0.12], 1, [1.15, 0, 0]), M(box(0.3, 0.38, 0.05, 0.05), white, [0, -0.62, 0.62], 1, [-0.1, 0, 0]), M(box(0.2, 0.07, 0.03, 0.02), bl, [0, -0.54, 0.66]), M(new T.SphereGeometry(0.62, 40, 20, 0, 7, 0, 1.5), rd, [0, 0.62, 0]), M(box(0.75, 0.06, 0.5, 0.03), rd, [0, 0.66, 0.6]), M(cyl(0.03, 0.03, 0.2), bl, [0, 1.3, 0]), M(box(0.8, 0.05, 0.14, 0.02), bl, [0, 1.42, 0], 1, [0, 0.3, 0.05]));
  [-1, 1].forEach((s) => g.add(M(sph, f, [s * 0.74, -0.5, 0.05], [0.16, 0.36, 0.26], [0, 0, s * (st === "talk" || st === "say" || st === "wow" ? 1.1 : 0.35)])));
  face(g, st === "talk" ? "none" : st === "wow" ? "wow" : st, { x: 0.27, y: 0.4, z: 0.57, k: 1.05, my: -0.05, mz: 0.6 });
  g.add(M(new T.ConeGeometry(0.15, 0.3, 24), or, [0, 0.2, 0.72], [1.1, 1, 0.7], [Math.PI / 2, 0, 0])); if (st === "talk") g.add(M(new T.ConeGeometry(0.12, 0.2, 24), or, [0, 0.05, 0.66], [1.1, 1, 0.6], [Math.PI * 0.62, 0, 0])); feet(g, or); return fin(g); }
const team = { olivia, ben, zoe, tim };
const glowM = (c) => new T.MeshBasicMaterial({ color: c });
const props = {
  phone: () => { const g = G(M(box(1.15, 2.15, 0.24, 0.18), mat("#2b2140")), M(box(1.0, 1.95, 0.06, 0.1), mat("#37e0b0", { roughness: 0.15 }), [0, 0, 0.11]), M(box(0.7, 0.32, 0.05, 0.08), white, [0, 0.45, 0.14]), M(box(0.7, 0.22, 0.05, 0.08), mat("#0d7f64"), [0, -0.6, 0.14])); g.add(eye(-0.2, 0.05, 0.14, 0.7), eye(0.2, 0.05, 0.14, 0.7), smile(0, -0.16, 0.16, 0.7)); return g; },
  wallet: () => { const b = mat("#ff7d4d", { roughness: 0.55, clearcoat: 0.3 }), d = mat("#c94a22", { roughness: 0.55 }); const g = G(M(box(2.0, 1.45, 0.6, 0.25), b, [0, -0.1, 0]), M(box(1.9, 0.3, 0.5, 0.12), d, [0, 0.62, -0.05]), M(box(0.65, 0.5, 0.2, 0.15), d, [0.8, -0.05, 0.3]), M(sph, mat("#ffc02e", { metalness: 0.5 }), [0.66, -0.05, 0.42], 0.1)); g.add(eye(-0.45, 0.05, 0.31, 1), eye(0.08, 0.05, 0.31, 1), smile(-0.18, -0.25, 0.32, 0.9)); return g; },
  walletSad: () => { const g = props.wallet(); g.remove(g.children[g.children.length - 1]); g.scale.set(1, 0.8, 0.8); g.add(M(tor(0.14, 0.03, Math.PI), black, [-0.18, -0.4, 0.32]), M(sph, mat("#7fd8ff"), [-0.6, -0.22, 0.38], [0.06, 0.1, 0.04])); return g; },
  atm: () => { const b = mat("#7a5cff"), d = mat("#3d2a9e"); return G(M(box(1.6, 2.3, 0.95, 0.18), b), M(box(1.7, 0.4, 1.05, 0.12), d, [0, 1.0, 0]), M(box(1.2, 0.65, 0.12, 0.08), mat("#59f0c2", { roughness: 0.15 }), [0, 0.38, 0.45]), M(box(1.2, 0.12, 0.2, 0.04), black, [0, -0.25, 0.45]), M(box(1.0, 0.45, 0.2, 0.08), d, [0, -0.7, 0.42]), eye(-0.25, 0.42, 0.5, 0.7), eye(0.25, 0.42, 0.5, 0.7), smile(0, 0.25, 0.53, 0.7)); },
  vault: () => { const s = mat("#8f9cc9", { metalness: 0.65, roughness: 0.3 }), d = mat("#4a5588", { metalness: 0.6 }), gd = mat("#ffc02e", { metalness: 0.6 }); const g = G(M(box(2.4, 2.4, 0.5, 0.2), d), M(cyl(1.0, 1.0, 0.45), s, [0, 0, 0.15], 1, [Math.PI / 2, 0, 0]), M(tor(0.42, 0.075), gd, [0, 0, 0.52])); for (let i = 0; i < 3; i++) g.add(M(cap(0.06, 0.95), gd, [0, 0, 0.52], 1, [0, 0, (i * Math.PI) / 3])); for (let i = 0; i < 8; i++) g.add(M(sph, gd, [Math.cos((i * Math.PI) / 4) * 0.82, Math.sin((i * Math.PI) / 4) * 0.82, 0.4], 0.075)); return g; },
  sun: () => { const y = mat("#ffd23d", { emissive: "#ff9d00", emissiveIntensity: 0.35 }); const g = G(M(sph, y, [0, 0, 0], [0.8, 0.8, 0.5])); for (let i = 0; i < 10; i++) g.add(M(cap(0.09, 0.16), mat("#ffa51f"), [Math.cos((i * Math.PI) / 5) * 1.06, Math.sin((i * Math.PI) / 5) * 1.06, 0], 1, [0, 0, (i * Math.PI) / 5 - Math.PI / 2])); g.add(eye(-0.27, 0.12, 0.45, 1), eye(0.27, 0.12, 0.45, 1), smile(0, -0.15, 0.5, 1.1)); return g; },
  moon: () => { const y = mat("#dcd6ff", { emissive: "#7a6cff", emissiveIntensity: 0.25 }); return G(M(sph, y, [0, 0, 0], [0.95, 0.95, 0.6]), M(sph, mat("#b9afef"), [-0.5, 0.45, 0.4], [0.17, 0.17, 0.06]), M(sph, mat("#b9afef"), [0.55, -0.5, 0.35], [0.2, 0.2, 0.06]), shut(-0.27, 0.08, 0.56, 1.1), shut(0.27, 0.08, 0.56, 1.1), smile(0, -0.2, 0.57, 0.8)); },
  walletSleep: () => { const b = mat("#ff7d4d", { roughness: 0.55, clearcoat: 0.3 }), d = mat("#c94a22", { roughness: 0.55 }); return G(M(box(2.0, 1.45, 0.6, 0.25), b, [0, -0.1, 0]), M(box(1.9, 0.3, 0.5, 0.12), d, [0, 0.62, -0.05]), M(box(0.65, 0.5, 0.2, 0.15), d, [0.8, -0.05, 0.3]), shut(-0.45, 0.02, 0.34, 1), shut(0.08, 0.02, 0.34, 1), oh(-0.18, -0.32, 0.32, 0.8)); },
  walletTalk: () => { const g = props.walletSad(); g.remove(g.children[g.children.length - 2]); g.add(oh(-0.18, -0.36, 0.34, 1.2)); return g; },
  house: () => G(M(box(1.7, 1.2, 1.1, 0.08), mat("#fff1dc"), [0, -0.4, 0]), M(new T.ConeGeometry(1.45, 0.95, 4), mat("#ff5f6d"), [0, 0.68, 0], [1, 1, 0.75], [0, Math.PI / 4, 0]), M(box(0.4, 0.7, 0.1, 0.05), mat("#7a4a22"), [0.35, -0.65, 0.55]), M(box(0.45, 0.42, 0.1, 0.05), mat("#7fd8ff", { emissive: "#ffcf5c", emissiveIntensity: 0.5 }), [-0.38, -0.3, 0.55]), M(box(0.22, 0.5, 0.22, 0.03), mat("#c94a22"), [-0.5, 0.85, 0])),
  crate: () => { const b = mat("#7a5cff"), d = mat("#4a34b8"); return G(M(box(2, 1.35, 1.2, 0.14), b, [0, -0.2, 0]), M(box(2.1, 0.28, 1.3, 0.1), d, [0, 0.52, 0]), M(box(1.1, 0.6, 0.08, 0.08), white, [0, -0.2, 0.62]), ...[-0.3, 0, 0.3].map((x, i) => M(box(0.18, 0.18 + i * 0.12, 0.05, 0.03), mat(["#ff3850", "#ffc02e", "#59f0c2"][i]), [x, -0.36 + i * 0.06, 0.67]))); },
  siren: () => G(M(cyl(0.85, 0.95, 0.35), mat("#2b2140"), [0, -0.7, 0]), M(cap(0.6, 0.5), mat("#ff2038", { emissive: "#ff0020", emissiveIntensity: 0.5, roughness: 0.1 }), [0, 0, 0])),
  laptop: () => G(M(box(2.2, 0.14, 1.3, 0.06), mat("#c9cfee", { metalness: 0.5 }), [0, -0.75, 0.3]), M(box(2.2, 1.5, 0.12, 0.08), mat("#c9cfee", { metalness: 0.5 }), [0, 0.05, -0.38], 1, [-0.12, 0, 0]), M(box(2.02, 1.32, 0.05, 0.05), mat("#130f26", { roughness: 0.15 }), [0, 0.05, -0.31], 1, [-0.12, 0, 0]), ...[["#ff5f8f", -0.5, 0.42, 0.7], ["#59f0c2", -0.25, 0.18, 1.2], ["#ffc02e", -0.4, -0.06, 0.9], ["#8b6cff", -0.15, -0.3, 1.4]].map(([c, x, y, w]) => M(box(w, 0.1, 0.03, 0.03), glowM(c), [x, y, -0.25 - y * 0.12]))),
};
window.shot = (kind, arg, ry = -0.28, rx = 0.1) => {
  const sc = new T.Scene(); sc.environment = env; sc.environmentIntensity = 0.55;
  const k = new T.DirectionalLight("#fff4e0", 2.6); k.position.set(2.5, 4, 5); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.bias = -0.0005; k.shadow.normalBias = 0.03; const c = k.shadow.camera; c.left = c.bottom = -2; c.right = c.top = 2;
  const rim = new T.DirectionalLight("#9a7bff", 3); rim.position.set(-4, 2, -3); const rim2 = new T.DirectionalLight("#ff8fc0", 1.6); rim2.position.set(4, -1, -3); sc.add(k, rim, rim2);
  const o = kind === "coin" ? coin(arg) : kind === "guard" ? guard(arg) : kind === "cat" ? cat(arg) : team[kind] ? team[kind](arg) : props[arg]();
  const g = G(o); g.rotation.set(rx, ry, 0); sc.add(g);
  const cam = new T.PerspectiveCamera(26, 1, 0.1, 50); cam.position.set(0, 0, 6.6); cam.lookAt(0, 0, 0); r.render(sc, cam); return r.domElement.toDataURL("image/png");
};
