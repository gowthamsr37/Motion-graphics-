// Suspense score + SFX kit for the "3 A.M. HEIST" reel, synthesized from scratch (deterministic, no samples).
// Reads src/timeline.json so the heartbeat, ticks and silences land on the story beats.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "audio");
mkdirSync(OUT, { recursive: true });
const TL = JSON.parse(readFileSync(join(ROOT, "src", "timeline.json"), "utf8"));
const SR = 48000, TAU = Math.PI * 2, DUR = TL.total, N = Math.ceil(DUR * SR);
const sc = (id) => TL.scenes.find((s) => s.id === id);
const S = (id) => sc(id).start;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
const cue = (id, tok) => { const w = sc(id).vo.captions.flatMap((c) => c.words).find((x) => norm(x.w) === norm(tok)); if (!w) throw new Error(`${id}:${tok}`); return sc(id).vo.at + w.s; };
let seed = 12345;
const noise = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };

function wav(name, L, R) {
  const n = L.length, b = Buffer.alloc(44 + n * 4);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32000), 44 + i * 4); b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32000), 46 + i * 4); }
  writeFileSync(join(OUT, name), b);
}
const norm1 = (L, R, peak) => { let m = 1e-9; for (let i = 0; i < L.length; i++) m = Math.max(m, Math.abs(L[i]), Math.abs(R[i])); const g = peak / m; for (let i = 0; i < L.length; i++) { L[i] *= g; R[i] *= g; } };
function sfx(name, dur, fn, peak = 0.9, width = 0) {
  const n = Math.ceil(dur * SR), L = new Float32Array(n), R = new Float32Array(n), st = {};
  for (let i = 0; i < n; i++) { const t = i / SR; const v = fn(t, st, i); L[i] = v * (1 - width * 0.5); R[i] = (st.r ?? v) * (1 + width * 0.5) * 0 + (st.r ?? v); }
  norm1(L, R, peak); wav(name, L, R);
}

// ---------- SFX ----------
sfx("boom.wav", 2.2, (t, s) => { s.p = (s.p || 0) + TAU * (28 + 50 * Math.exp(-t * 5)) / SR; s.lp = (s.lp || 0) + 0.04 * (noise() - (s.lp || 0)); return Math.sin(s.p) * Math.exp(-t * 2.2) + s.lp * 2.5 * Math.exp(-t * 6); }, 0.95);
sfx("slam.wav", 1.6, (t, s) => { s.p = (s.p || 0) + TAU * (45 + 90 * Math.exp(-t * 18)) / SR; const ring = (Math.sin(TAU * 310 * t) + 0.7 * Math.sin(TAU * 467 * t) + 0.4 * Math.sin(TAU * 1130 * t)) * Math.exp(-t * 7) * 0.35; return Math.sin(s.p) * Math.exp(-t * 4) + noise() * Math.exp(-t * 30) * 0.9 + ring; }, 0.98);
sfx("buzz.wav", 0.75, (t) => { const on = (t < 0.28 || (t > 0.4 && t < 0.68)) ? 1 : 0; const env = Math.min(1, (t % 0.4) / 0.01); return on * env * (Math.sign(Math.sin(TAU * 165 * t)) * 0.5 + Math.sin(TAU * 330 * t) * 0.3) * (0.7 + 0.3 * Math.sin(TAU * 28 * t)); }, 0.6);
sfx("glitch.wav", 0.3, (t, s) => { if (!s.h || (t * SR) % 600 < 1) s.h = noise(); const crush = Math.round(noise() * 4) / 4; return (s.h * 0.6 + crush * 0.4) * (Math.floor(t * 40) % 3 === 0 ? 0.2 : 1) * Math.exp(-t * 6); }, 0.55);
sfx("swoosh.wav", 0.7, (t, s) => { const k = t / 0.7; s.lp = (s.lp || 0) + (0.02 + 0.35 * Math.sin(Math.PI * k)) * (noise() - (s.lp || 0)); return s.lp * Math.sin(Math.PI * k) ** 1.5; }, 0.6);
sfx("key.wav", 0.09, (t) => (Math.sin(TAU * 1250 * t) * 0.6 + noise() * 0.4) * Math.exp(-t * 70), 0.5);
sfx("riser.wav", 1.6, (t, s) => { const k = t / 1.6; s.lp = (s.lp || 0) + (0.01 + 0.3 * k) * (noise() - (s.lp || 0)); s.p = (s.p || 0) + TAU * (110 + 500 * k * k) / SR; return (s.lp * 0.8 + Math.sin(s.p) * 0.25) * k ** 2 * (k > 0.97 ? 0 : 1); }, 0.7);
sfx("blip.wav", 0.25, (t) => Math.sin(TAU * 990 * t) * Math.exp(-t * 18) + Math.sin(TAU * 1980 * t) * 0.2 * Math.exp(-t * 30), 0.45);
sfx("swell.wav", 1.6, (t) => { const k = t / 1.6; const env = Math.sin(Math.PI * k); return [220, 277.2, 329.6, 440].reduce((a, f, i) => a + Math.sin(TAU * f * t + i) * 0.25, 0) * env * env; }, 0.5);
sfx("type.wav", 0.42, (t) => [0, 0.07, 0.15, 0.24, 0.31].reduce((a, d) => { const u = t - d; return u < 0 ? a : a + (noise() * 0.7 + Math.sin(TAU * 1800 * u) * 0.3) * Math.exp(-u * 160); }, 0), 0.5);
sfx("thud.wav", 0.6, (t, s) => { s.p = (s.p || 0) + TAU * (55 + 70 * Math.exp(-t * 25)) / SR; return Math.sin(s.p) * Math.exp(-t * 7) + noise() * Math.exp(-t * 60) * 0.4; }, 0.85);
sfx("tick.wav", 0.18, (t) => (Math.sin(TAU * 2600 * t) * 0.5 + noise() * 0.5) * Math.exp(-t * 90) + Math.sin(TAU * 600 * t) * 0.5 * Math.exp(-t * 40), 0.55);
sfx("alarm.wav", 1.0, (t) => { const f = Math.floor(t / 0.25) % 2 ? 660 : 880; return Math.sin(TAU * f * t) * 0.6 * Math.min(1, t / 0.02) * Math.exp(-Math.max(0, t - 0.6) * 8); }, 0.45);
sfx("click.wav", 0.12, (t) => (Math.sin(TAU * 1600 * t) * 0.5 + noise() * 0.5) * Math.exp(-t * 90), 0.6);

// ---------- score: "investigation" pulse, A minor, 96 BPM; lifts to A major for the CTA ----------
const L = new Float32Array(N), R = new Float32Array(N);
const add = (i, l, r = l) => { if (i >= 0 && i < N) { L[i] += l; R[i] += r; } };
const smooth = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const END = S("s10") + sc("s10").vo.at + sc("s10").vo.segments[1].s;
const BEAT = 60 / 96;
let lp1 = 0, lp2 = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const g = smooth(t, 0, 1.2) * (1 - smooth(t, DUR - 2.2, DUR - 0.2));
  const lift = smooth(t, END, END + 2);
  let v = Math.sin(TAU * 55 * t) * 0.45 + Math.sin(TAU * 82.4 * t) * 0.2 + Math.sin(TAU * (130.8 * (1 - lift) + 138.6 * lift) * t) * 0.07;
  lp1 += 0.004 * (noise() - lp1); lp2 += 0.08 * (lp1 - lp2); v += lp2 * 1.1;
  add(i, v * g * 0.3, v * g * 0.3);
}
// soft kick + hat pulse (keeps it moving under a calm voice)
for (let t = 0.8, k = 0; t < DUR - 1.5; t += BEAT / 2, k++) {
  const st = Math.floor(t * SR);
  if (k % 2 === 0) { let p = 0; for (let j = 0; j < 0.25 * SR; j++) { const u = j / SR; p += TAU * (50 + 60 * Math.exp(-u * 35)) / SR; add(st + j, Math.sin(p) * Math.exp(-u * 14) * 0.32); } }
  else for (let j = 0; j < 0.04 * SR; j++) { const u = j / SR; add(st + j, noise() * Math.exp(-u * 110) * 0.05, noise() * Math.exp(-u * 110) * 0.05); }
}
// plucked arpeggio motif (minor, then major at the end)
const pluck = (t0, f, amp, len = 2) => { const st = Math.floor(t0 * SR); for (let k = 0; k < len * SR; k++) { const u = k / SR; const v = (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 3)) * Math.exp(-u * 2) * Math.min(1, u / 0.004); add(st + k, v * amp * 0.9, v * amp * 1.1); } };
const minor = [220, 261.6, 329.6, 392, 329.6, 261.6, 196, 246.9], major = [220, 277.2, 329.6, 440, 554.4, 440, 329.6, 277.2];
for (let t = 1.2, j = 0; t < DUR - 1.5; t += BEAT, j++) pluck(t, (t > END ? major : minor)[j % 8], 0.06);
norm1(L, R, 0.7);
wav("score.wav", L, R);
console.log("score", DUR.toFixed(1), "s");
