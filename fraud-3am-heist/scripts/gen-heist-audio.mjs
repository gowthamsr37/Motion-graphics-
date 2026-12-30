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

// ---------- score ----------
const L = new Float32Array(N), R = new Float32Array(N);
const add = (i, l, r = l) => { if (i >= 0 && i < N) { L[i] += l; R[i] += r; } };
const s2 = S("s2"), s3 = S("s3"), s4 = S("s4"), s5 = S("s5"), s6 = S("s6"), s7 = S("s10"), s8 = S("s11"), m7 = S("s7");
const blk1 = cue("s3", "BLOCKED."), how = sc("s3").vo.at + sc("s3").vo.segments[1].s, blk2 = cue("s7", "BLOCKED.");
const smooth = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
// silence windows: the music drops out for the stamps
const gate = (t) => {
  let g = 1;
  for (const [a, b] of [[blk1 - 0.05, blk1 + 0.9], [blk2 - 0.05, blk2 + 0.8]]) if (t > a && t < b) g = Math.min(g, smooth(t, b - 0.4, b));
  return g;
};
// 1) the drone: A minor, low and breathing; in s8 it lifts to A major
let lp1 = 0, lp2 = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const intro = smooth(t, 0, 1.5), fade = 1 - smooth(t, DUR - 2.2, DUR - 0.2);
  const lift = smooth(t, s8, s8 + 2);
  const breath = 0.75 + 0.25 * Math.sin(TAU * t / 7);
  let v = Math.sin(TAU * 55 * t) * 0.5 + Math.sin(TAU * 55.4 * t) * 0.3 + Math.sin(TAU * 82.4 * t) * 0.22;
  const third = 130.8 * (1 - lift) + 138.6 * lift; // C → C# in the end
  v += Math.sin(TAU * third * t) * 0.09 * (smooth(t, s7, s7 + 1.5));
  v += Math.sin(TAU * 164.8 * t) * 0.06 * smooth(t, s7, s7 + 1.5);
  // dark air
  lp1 += 0.004 * (noise() - lp1); lp2 += 0.08 * (lp1 - lp2);
  v += lp2 * 1.4;
  const tension = 1 + 0.35 * smooth(t, m7, m7 + 3) * (1 - smooth(t, blk2, blk2 + 1)) - 0.25 * smooth(t, s4, s4 + 1) * (1 - smooth(t, m7 - 0.5, m7));
  const g = intro * fade * breath * tension * gate(t) * 0.42;
  add(i, v * g * (1 + 0.05 * Math.sin(t)), v * g * (1 - 0.05 * Math.sin(t)));
}
// 2) heartbeat: lub-dub, faster as the clues pile up
const beat = (t0, amp) => {
  for (const [d, a] of [[0, 1], [0.2, 0.65]]) {
    const st = Math.floor((t0 + d) * SR);
    let p = 0;
    for (let k = 0; k < 0.28 * SR; k++) { const u = k / SR; p += TAU * (48 + 40 * Math.exp(-u * 30)) / SR; add(st + k, Math.sin(p) * Math.exp(-u * 16) * amp * a); }
  }
};
const beatRun = (a, b, bpm0, bpm1, amp) => { let t = a; while (t < b) { const k = (t - a) / (b - a); if (gate(t) > 0.5) beat(t, amp); t += 60 / (bpm0 + (bpm1 - bpm0) * k); } };
beatRun(s2 + 0.4, blk1 - 0.1, 66, 96, 0.55);
beatRun(m7 + 0.2, blk2 - 0.1, 76, 118, 0.6);
// 3) clock ticks under the attack
for (let t = s2 + 0.2; t < blk1 - 0.1; t += 0.5) { const st = Math.floor(t * SR); for (let k = 0; k < 0.05 * SR; k++) { const u = k / SR; add(st + k, (Math.sin(TAU * 2400 * u) * 0.5 + noise() * 0.5) * Math.exp(-u * 120) * 0.12); } }
// 4) after "How did the bank know?": a slow piano-like motif (A minor) under the explanation
const pluck = (t0, f, amp, len = 2.5) => { const st = Math.floor(t0 * SR); for (let k = 0; k < len * SR; k++) { const u = k / SR; const v = (Math.sin(TAU * f * u) + 0.35 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 3) + 0.1 * Math.sin(TAU * 3 * f * u)) * Math.exp(-u * 1.6) * Math.min(1, u / 0.004); add(st + k, v * amp * 0.9, v * amp * 1.1); } };
const motif = [220, 261.6, 329.6, 261.6, 196, 246.9, 293.7, 246.9];
for (let t = how + 1.2, j = 0; t < s7 + 0.5; t += 0.8, j++) if (gate(t) > 0.5 && !(t > m7 && t < blk2 + 0.5)) pluck(t, motif[j % 8], 0.07);
// 5) the ending: lifted A major arpeggio
[220, 277.2, 329.6, 440, 554.4].forEach((f, i) => pluck(s8 + 0.4 + i * 0.22, f, 0.09, 3.5));
norm1(L, R, 0.7);
wav("score.wav", L, R);
console.log("score", DUR.toFixed(1), "s; blocked at", blk1.toFixed(2), blk2.toFixed(2));
