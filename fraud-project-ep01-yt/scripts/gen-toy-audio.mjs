// Series score + SFX kit, synthesized from scratch (deterministic, no samples): a sneaky-but-bouncy pizzicato
// detective groove at 116 BPM in D minor that opens into F major for the mission and the ending.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "public", "audio"); mkdirSync(OUT, { recursive: true });
const TL = JSON.parse(readFileSync(join(ROOT, "src", "timeline.json"), "utf8")), SR = 48000, TAU = Math.PI * 2;
let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const buf = (d) => [new Float32Array(Math.ceil(d * SR)), new Float32Array(Math.ceil(d * SR))];
const save = (name, [L, R], peak = 0.8) => { let m = 1e-9; for (let i = 0; i < L.length; i++) m = Math.max(m, Math.abs(L[i]), Math.abs(R[i])); const n = L.length, b = Buffer.alloc(44 + n * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 4, 40); for (let i = 0; i < n; i++) { b.writeInt16LE((L[i] / m) * peak * 32000, 44 + i * 4); b.writeInt16LE((R[i] / m) * peak * 32000, 46 + i * 4); } writeFileSync(join(OUT, name), b); };
const put = ([L, R], t, d, g, fn, pan = 0) => { const a = Math.floor(t * SR), n = Math.floor(d * SR), l = g * Math.min(1, 1 - pan), r = g * Math.min(1, 1 + pan); for (let i = 0; i < n; i++) { const j = a + i; if (j < 0 || j >= L.length) continue; const v = fn(i / SR) * Math.min(1, (n - i) / 200); L[j] += v * l; R[j] += v * r; } };
const marimba = (f) => (t) => (Math.sin(TAU * f * t) * Math.exp(-t * 7) + 0.35 * Math.sin(TAU * f * 3.93 * t) * Math.exp(-t * 22)) * Math.min(1, t * 500);
const pizz = (f) => (t) => { let v = 0; for (let k = 1; k < 7; k++) v += (Math.sin(TAU * f * k * t) / k) * Math.exp(-t * (6 + k * 5)); return v * Math.min(1, t * 700); };
const bass = (f) => (t) => (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 2 * t) * Math.exp(-t * 9)) * Math.exp(-t * 4.5) * Math.min(1, t * 200);
const bell = (f) => (t) => (Math.sin(TAU * f * t) * Math.exp(-t * 5) + 0.4 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t * 9)) * Math.min(1, t * 900);
const glide = (f0, f1, d, k = 1) => { let p = 0; return (t) => { p += (TAU * f0 * (f1 / f0) ** Math.min(1, t / d)) / SR; return Math.sin(p) * Math.sin(Math.PI * Math.min(1, t / d)) ** k; }; };
const noise = (lo, hi, d, k = 1) => { let y = 0, z = 0; return (t) => { const u = Math.min(1, t / d), c = lo * (hi / lo) ** u, a = 1 - Math.exp((-TAU * c) / SR); y += a * (rnd() - y); z += a * 0.25 * (y - z); return (y - z) * Math.sin(Math.PI * u) ** k; }; };
const hit = (dec) => { let y = 0; return (t) => { const n = rnd(); const v = n - y; y = n; return v * Math.exp(-t * dec); }; };
// ---- score: one groove, a different mood per scene ----
const D = TL.total, B = 60 / 112, S = buf(D), scn = (t) => TL.scenes.findIndex((s) => t < s.start + s.duration);
// night: sparse + sneaky, office: warm, roll: big + bright, lab: ticking, sneak: detective walk, trial: low + tense, fun: bouncy
const MOOD = ["night", "office", "roll", "lab", "lab", "lab", "sneak", "sneak", "sneak", "trial", "fun", "roll"];
const CH = { minor: [[50, [62, 65, 69]], [46, [62, 65, 70]], [43, [62, 67, 70]], [45, [61, 64, 69]]], major: [[41, [65, 69, 72]], [48, [64, 67, 72]], [50, [65, 69, 74]], [46, [65, 70, 74]]], low: [[38, [62, 65, 69]], [38, [62, 65, 68]], [34, [62, 65, 70]], [33, [61, 64, 69]]] };
const mel = [0, null, 2, 1, null, 2, 0, null, 1, null, 2, null, 1, 0, null, 2], mel2 = [2, 1, 0, null, 1, 2, null, 1, 2, null, 0, 1, null, 2, 1, null];
const pad = (f, d) => (t) => (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * f * 1.004 * t) + 0.2 * Math.sin(TAU * f * 2 * t)) * Math.min(1, t / 0.5, (d - t) / 0.5);
for (let k = 0, t = 0; t < D - 1; t += B / 2, k++) {
  const m = MOOD[Math.max(0, scn(t))], e = k % 8, bar = Math.floor(k / 8), P = CH[m === "trial" ? "low" : m === "night" || m === "sneak" ? "minor" : "major"], [r, ch] = P[bar % 4], u = t + (e % 2 ? B * 0.08 : 0), q = (bar % 8 < 4 ? mel : mel2)[(k + bar) % 16], full = m !== "night";
  if (e === 0) ch.forEach((n, i) => put(S, t, B * 4, m === "trial" || m === "night" ? 0.055 : 0.03, pad(hz(n - 12), B * 4), (i - 1) * 0.5));
  if (e === 0 || (full && (e === 3 || e === 6))) put(S, u, 0.6, 0.45, bass(hz(e === 6 ? r + 7 : r)));
  if (e % 2 && (full || e === 5)) ch.forEach((n, i) => put(S, u, 0.35, m === "roll" ? 0.12 : 0.085, pizz(hz(n)), (i - 1) * 0.35));
  if (q !== null && m !== "trial") put(S, u, 0.6, m === "lab" ? 0.09 : 0.13, m === "roll" ? bell(hz(ch[q] + 12)) : marimba(hz(ch[q] + (m === "lab" && e % 4 === 2 ? 24 : 12))), e % 2 ? 0.3 : -0.3);
  if (full && (e === 0 || e === 4)) put(S, t, 0.25, m === "trial" ? 0.55 : 0.36, glide(120, 45, 0.18, 0.4));
  if (full && m !== "trial" && (e === 2 || e === 6)) put(S, t, 0.09, 0.1, hit(45));
  if (m === "lab" || m === "roll" || m === "fun") { put(S, u, 0.04, 0.04, hit(130), 0.2); if (e % 2) put(S, u + B / 4, 0.03, 0.022, hit(150), -0.2); }
  if (m === "trial" && e % 4 === 2) put(S, t, 0.05, 0.12, marimba(1900));
}
for (let i = 0; i < S[0].length; i++) { const g = Math.min(1, i / SR / 0.8, (D - i / SR) / 2.5); S[0][i] *= g; S[1][i] *= g; }
save("score.wav", S, 0.7);
// ---- sfx ----
const fx = (name, d, f, p) => { const b = buf(d); f(b); save(name, b, p); };
fx("whoosh.wav", 0.4, (b) => put(b, 0, 0.38, 1, noise(400, 5000, 0.38, 1.6))); fx("zoom.wav", 1.9, (b) => { put(b, 0, 1.8, 1, noise(6000, 200, 1.8)); put(b, 0, 1.8, 0.25, glide(700, 70, 1.8)); });
fx("pop.wav", 0.12, (b) => put(b, 0, 0.09, 1, glide(320, 900, 0.09, 0.5))); fx("boing.wav", 0.5, (b) => put(b, 0, 0.45, 1, (() => { let p = 0; return (t) => { p += (TAU * (240 + 260 * t + 70 * Math.sin(t * 60) * Math.exp(-t * 6))) / SR; return Math.sin(p) * Math.exp(-t * 7); }; })()));
fx("slide.wav", 0.8, (b) => put(b, 0, 0.75, 1, glide(1100, 260, 0.75, 0.6))); fx("rise.wav", 1.1, (b) => { for (let i = 0; i < 9; i++) put(b, i * 0.11, 0.25, 0.3 + i * 0.07, marimba(hz(62 + i))); });
fx("tada.wav", 1.0, (b) => [65, 69, 72, 77].forEach((m, i) => put(b, i * 0.045, 0.9, 0.5, bell(hz(m + 12)), (i - 1.5) * 0.25))); fx("ding.wav", 0.8, (b) => put(b, 0, 0.75, 1, bell(1318)));
fx("thump.wav", 0.4, (b) => { put(b, 0, 0.35, 1, glide(170, 42, 0.3, 0.3)); put(b, 0, 0.05, 0.4, hit(70)); }); fx("clang.wav", 0.9, (b) => [311, 523, 857, 1290].forEach((f, i) => put(b, i * 0.012, 0.85, 0.5, (t) => Math.sin(TAU * f * t) * Math.exp(-t * (5 + i * 2)))));
fx("step.wav", 0.1, (b) => put(b, 0, 0.08, 1, glide(260, 120, 0.08, 0.5))); fx("stamp.wav", 0.18, (b) => { put(b, 0, 0.12, 1, glide(300, 90, 0.1, 0.3)); put(b, 0, 0.05, 0.6, hit(80)); });
fx("count.wav", 0.8, (b) => { for (let i = 0; i < 16; i++) put(b, i * 0.045, 0.05, 0.6, marimba(900 + i * 45)); }); fx("shimmer.wav", 1.1, (b) => { for (let i = 0; i < 22; i++) put(b, i * 0.036, 0.35, 0.4, bell(hz([77, 81, 84, 89, 93][i % 5] + 12 * (i > 11))), (rnd() + 0) * 0.6); });
fx("rain.wav", 1.7, (b) => { for (let i = 0; i < 46; i++) put(b, i * 0.033, 0.12, 0.25 + 0.2 * Math.abs(rnd()), bell(1500 + 1300 * Math.abs(rnd())), rnd() * 0.7); }); fx("coins.wav", 0.9, (b) => { for (let i = 0; i < 13; i++) put(b, i * 0.055, 0.22, 0.5, bell(i % 2 ? 2637 : 1976), rnd() * 0.5); });
fx("snore.wav", 1.0, (b) => { put(b, 0, 0.45, 1, noise(140, 420, 0.45)); put(b, 0.5, 0.45, 0.35, glide(520, 380, 0.42)); }); fx("wahwah.wav", 1.5, (b) => [62, 61, 60, 59].forEach((m, i) => put(b, i * 0.24, i === 3 ? 0.7 : 0.24, 0.6, (t) => { let v = 0; const f = hz(m) * (1 + (i === 3 ? 0.02 * Math.sin(t * 34) : 0)); for (let k = 1; k < 6; k++) v += Math.sin(TAU * f * k * t) / k; return v * Math.min(1, t * 40) * Math.exp(-t * 2); })));
fx("type.wav", 0.7, (b) => { for (let i = 0; i < 9; i++) { const t = i * 0.07 + rnd() * 0.012; put(b, t, 0.03, 0.5 + 0.3 * Math.abs(rnd()), hit(140)); put(b, t, 0.03, 0.3, glide(900, 500, 0.02, 0.5)); } });
fx("tock.wav", 0.12, (b) => put(b, 0, 0.1, 1, marimba(760))); fx("ring.wav", 0.9, (b) => { for (let i = 0; i < 14; i++) put(b, i * 0.05, 0.08, 0.5, bell(i % 2 ? 1480 : 1175)); });
