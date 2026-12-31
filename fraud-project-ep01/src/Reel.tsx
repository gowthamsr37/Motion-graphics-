// Build a Fraud Detector · Ep 1 REEL (no code): "One of these payments is a thief".
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { alive, Backdrop, Badge, big, burst, C, cl, Clock, Ctx, dimAll, fmt, hash, Head, Headline, io, k, lerp, outQ, pill, pop, ring, Stage, Subtitles, toy, useClock } from "./series/Toy";
import { totalFrames } from "./timing";
import { SoundTrack } from "./SoundTrack";

const COLS = 31, ROWS = 25, DX = 32.4, DY = 34, GW = COLS * DX, GH = ROWS * DY, GX = 38, GY = 500;
const THIEF = 16 * COLS + 21;
const at = (i: number) => ({ x: GX + ((i % COLS) + 0.5) * DX, y: GY + (Math.floor(i / COLS) + 0.5) * DY });
const TH = at(THIEF);

const crowd = (c: Ctx, f: number, sh = -1) => {
  for (let i = 0; i < 775; i++) { const p = at(i), hop = Math.abs(Math.sin(f / 5.5 + (i % COLS) * 0.35 + Math.floor(i / COLS) * 0.22)) * 9; const d = Math.hypot(p.x - TH.x, p.y - TH.y); const shock = sh > 0 && f > sh + d / 45; toy(c, i === THIEF ? "coin_mask" : shock ? "coin_shock" : "coin", p.x, p.y - hop - (shock ? 20 * Math.sin(Math.PI * k(f, sh + d / 45, 10)) : 0), 47, { rot: Math.sin(f / 9 + i) * 0.08 }); }
};
// scene 1: spot the thief. A magnifier hunts over a living crowd, then lands on him.
const d1 = (A: Clock) => (c: Ctx, f: number) => {
  const R = A.s(1) - 5, sh = f > R ? Math.exp(-(f - R) / 5) * 20 : 0;
  c.save(); c.translate(Math.sin(f * 2.1) * sh, Math.cos(f * 2.7) * sh);
  crowd(c, f, R); dimAll(c, 0.72 * k(f, R, 8));
  if (f < R + 4) { // the lens
    const P: [number, number][] = [[300, 640], [800, 760], [250, 1010], [820, 1190], [420, 860], [TH.x, TH.y]]; const u = cl(f / R) * (P.length - 1), a = Math.min(P.length - 2, Math.floor(u)), t = io(u - a); const x = lerp(P[a][0], P[a + 1][0], t), y = lerp(P[a][1], P[a + 1][1], t), r = 175;
    c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = C.bg0; c.fill(); c.clip(); c.translate(x, y); c.scale(2.7, 2.7); c.translate(-x, -y); crowd(c, f); c.restore();
    c.save(); c.lineCap = "round"; c.strokeStyle = "#8A4B1C"; c.lineWidth = 40; c.beginPath(); c.moveTo(x + r * 0.76, y + r * 0.76); c.lineTo(x + r * 1.42, y + r * 1.42); c.stroke(); c.strokeStyle = C.gold; c.lineWidth = 24; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 9; c.beginPath(); c.arc(x, y, r - 26, 3.5, 4.4); c.stroke(); c.restore();
  } else { const p = pop(f, R + 2, 0.32, 9), flip = k(f, R + 2, 22), a = flip * Math.PI * 3, x = lerp(TH.x, 540, outQ(k(f, R, 14))), y = lerp(TH.y, 880, outQ(k(f, R, 14))); ring(c, f, R + 6, x, y, 620, C.red); burst(c, f, R + 8, x, y, [C.red, C.gold, "#fff"], 34, 560); toy(c, Math.cos(a) > 0 ? "coin_mask" : "bad", x, y, 90 + 560 * p, { sx: Math.max(0.08, Math.abs(Math.cos(a))), rot: flip >= 1 ? Math.sin(f / 4) * 0.06 : 0 }); }
  c.restore();
};
// scene 2: zoom out: 8,213 crowds of 775, one thief in each = 6.3 million payments
let TILE: HTMLCanvasElement | null = null;
const d2 = (A: Clock) => (c: Ctx, f: number) => {
  if (!TILE) { TILE = document.createElement("canvas"); TILE.width = 500; TILE.height = 425; const t = TILE.getContext("2d")!; t.scale(0.5, 0.5); t.translate(-GX, -GY); crowd(t, 0); }
  const z = io(k(f, A.base, 62)), w = Math.exp(lerp(Math.log(GW), Math.log(11.8), z)), H = w * (GH / GW), c0 = 41, r0 = 49; const ox = lerp(TH.x - (TH.x - GX), 540 - 41.5 * w, z), oy = lerp(GY, 905 - 49.5 * H, z); const X0 = z < 1 ? lerp(GX, 540 - w / 2, z) : ox + c0 * w, Y0 = lerp(GY, 905 - H / 2, z);
  for (let i = 0; i < 8213; i++) { const cc = i % 83, r = Math.floor(i / 83), x = X0 + (cc - c0) * w, y = Y0 + (r - r0) * H; if (x < -w || x > 1080 || y < -H || y > 1920) continue; const s = 0.82 + 0.18 * Math.sin(f / 9 + cc * 0.25 + r * 0.2); if (w > 34) c.drawImage(TILE, x, y, w * 0.97, H * 0.97); else { c.fillStyle = `rgb(${255 * s},${178 * s},${34 * s})`; c.beginPath(); c.roundRect(x, y, w * 0.86, H * 0.84, w * 0.2); c.fill(); } }
  const red = A.w("8,213") - 4;
  for (let i = 0; i < 8213; i++) { const cc = i % 83, r = Math.floor(i / 83), t = pop(f, red + Math.hypot(cc - 41, r - 49) * 0.42, 0.5, 5); if (t <= 0) continue; const x = X0 + (cc - c0 + 0.43) * w, y = Y0 + (r - r0 + 0.42) * H; if (x < 0 || x > 1080 || y < 0 || y > 1920) continue; c.fillStyle = C.red; c.beginPath(); c.arc(x, y, w * 0.24 * t, 0, 7); c.fill(); }
  const n = k(f, A.w("6.3") - 6, 24); big(c, fmt(6362620 * outQ(n)), 540, 790, 150, C.gold, pop(f, A.w("6.3") - 8)); big(c, "payments", 540, 890, 58, "#fff", pop(f, A.w("6.3") - 4)); big(c, `${fmt(8213 * outQ(k(f, red, 24)))} thieves`, 540, 1040, 112, C.red, pop(f, red));
  if (f > A.w("hiding")) pill(c, "PaySim: simulated mobile-money data", 540, 1230, 32, C.ink, "#fff", pop(f, A.w("hiding")));
};
// scene 3: the guard sleeps while thieves walk past
const d3 = (A: Clock) => (c: Ctx, f: number) => {
  const J = A.w("16"), O = A.s(2) - 4, out = io(k(f, O, 16)); c.save(); c.translate(-1150 * out, 0);
  alive(c, "guard_sleep", 540, 800, 640 * Math.min(1, pop(f, A.base)), f / 2, { shadow: true });
  for (let i = 0; i < 3; i++) { const t = ((f + i * 16) % 48) / 48; big(c, "z", 720 + t * 130 + Math.sin(t * 6) * 20, 610 - t * 170, 50 + 60 * t, C.violet, 1, 1 - t); }
  c.fillStyle = "rgba(0,0,0,.28)"; c.beginPath(); c.roundRect(-100, 1155, 1280, 26, 13); c.fill();
  for (let i = 0; i < 26; i++) { const x = ((i * 104 + f * 13) % 2704) - 700, st = Math.abs(Math.sin(f / 3.4 + i)); if (x < -120 || x > 1200) continue; const b = i % 4 === 1; toy(c, b ? "bad" : "coin", x, 1090 - st * 46, 150, { sx: 1 + (0.5 - st) * 0.12, sy: 1 - (0.5 - st) * 0.12, rot: 0.1, shadow: false }); }
  if (f > J - 8) { const p = pop(f, J - 8); dimAll(c, 0.55 * k(f, J - 8, 8)); c.save(); c.translate(540, 850); c.scale(p, p); c.fillStyle = "#1D0D3C"; c.strokeStyle = "#8F9CC9"; c.lineWidth = 18; c.beginPath(); c.roundRect(-330, -290, 660, 580, 40); c.fill(); c.stroke(); for (let i = 0; i < 16; i++) toy(c, "bad", -225 + (i % 4) * 150, -195 + Math.floor(i / 4) * 130 - Math.abs(Math.sin(f / 5 + i)) * 10, 145 * pop(f, J - 4 + i * 1.2)); c.beginPath(); c.rect(-330, -290, 660, 580); c.clip(); for (let i = 0; i < 6; i++) { const y = lerp(-620, 0, outQ(k(f, J + 12 + i, 8))); c.fillStyle = "#AEB9E6"; c.beginPath(); c.roundRect(-275 + i * 110 - 9, -290 + y, 18, 580, 9); c.fill(); } c.restore(); big(c, "16", 540, 1240, 220, C.gold, pop(f, J + 4), 1, -0.05); big(c, "out of 8,213", 540, 1385, 60, "#fff", pop(f, J + 14)); }
  c.restore();
  if (out > 0) { const x = lerp(1500, 540, outQ(k(f, O + 4, 18))); alive(c, f > A.w("clues.") - 6 ? "cat_wow" : "cat_look", x, 920, 820, f, { rot: 0.18 * (1 - k(f, O + 4, 24)), shadow: true }); ["where?", "when?", "?"].forEach((s, i) => pill(c, s, [190, 880, 800][i], [620, 560, 1230][i] + Math.sin(f / 8 + i * 2) * 14, 62, [C.gold, C.mint, C.red][i], C.ink, pop(f, A.w("right") - 4 + i * 5))); }
};
// scene 4: coins rain into five bins; thieves only fall into two
const TY: [string, number, number][] = [["payment", 0, 0.34], ["cash in", 0, 0.22], ["debit", 0, 0.03], ["transfer", 4097, 0.1], ["cash out", 4116, 0.35]];
const d4 = (A: Clock) => (c: Ctx, f: number) => {
  const T0 = [A.w("Payments?"), A.w("in?"), A.w("Debit?"), A.w("transfers,"), A.w("outs.")], Z = [A.w("Zero.", 0), A.w("Zero.", 1), A.w("Zero.", 2)], E = A.w("Every") - 4; const dimmed = k(f, E, 10);
  TY.forEach(([n, m, share], b) => {
    const x = 128 + b * 206, W = 178, top = 640, bot = 1210, thief = m > 0, dy = lerp(400, 0, Math.min(1.06, pop(f, A.base + b * 3))); c.save(); c.translate(0, dy); if (!thief) c.globalAlpha = 1 - 0.72 * dimmed; else if (dimmed) { c.shadowColor = C.red; c.shadowBlur = 40 * dimmed; }
    c.fillStyle = "rgba(167,139,255,.14)"; c.strokeStyle = thief && dimmed > 0.5 ? C.red : "rgba(200,185,255,.75)"; c.lineWidth = 7; c.beginPath(); c.roundRect(x - W / 2, top, W, bot - top, [14, 14, 40, 40]); c.fill(); c.stroke(); c.shadowColor = "transparent";
    c.save(); c.beginPath(); c.roundRect(x - W / 2 + 4, 470, W - 8, bot - 476, [0, 0, 36, 36]); c.clip();
    const N = Math.max(2, Math.round(share * 110)); for (let i = 0; i < N; i++) { const t0 = A.base + 6 + i * (45 / N) + b, tt = k(f, t0, 13); if (tt <= 0) continue; const col = i % 3, row = Math.floor(i / 3), ty = bot - 34 - row * 38, land = f - t0 - 13; toy(c, "coin", x - 50 + col * 50 + hash(i, b) * 8, lerp(380, ty, tt * tt) - (land > 0 && land < 9 ? Math.sin((land / 9) * Math.PI) * 24 : 0), 74, { rot: (hash(i, b + 4) - 0.5) * 0.7 }); }
    if (thief) for (let i = 0; i < 24; i++) { const t0 = T0[b] - 14 + i * 1.3, tt = k(f, t0, 13); if (tt <= 0) continue; const ty = bot - 44 - Math.floor(i / 2) * 47, land = f - t0 - 13; toy(c, "bad", x - 38 + (i % 2) * 76, lerp(380, ty, tt * tt) - (land > 0 && land < 9 ? Math.sin((land / 9) * Math.PI) * 30 : 0) - Math.abs(Math.sin(f / 5 + i)) * 4, 100, { rot: (hash(i, 9) - 0.5) * 0.5 }); }
    c.restore(); pill(c, n, x, 1262, 36, thief && dimmed > 0.5 ? C.red : "#D9CCFF", thief && dimmed > 0.5 ? "#fff" : C.ink, 1 + 0.2 * Math.sin(Math.PI * k(f, T0[b] - 3, 10)));
    c.restore(); if (b < 3) { big(c, "0", x, 860, 190, C.mint, pop(f, Z[b] - 4), 1 - 0.65 * dimmed); ring(c, f, Z[b] - 2, x, 860, 160, C.mint); } else { const q = T0[b] + 6; big(c, fmt(m * outQ(k(f, q, 16))), x, 580, 80, C.red, pop(f, q), 1, -0.04); }
  });
};
// scene 5: the trick: wallet -> thief's account -> cash
const d5 = (A: Clock) => (c: Ctx, f: number) => {
  const M = A.w("Move") - 3, T = A.w("turn") - 4, P = [[200, 860], [540, 1010], [880, 820]]; const hit = f > M + 24;
  c.save(); c.setLineDash([4, 30]); c.lineCap = "round"; c.lineWidth = 13; c.strokeStyle = "rgba(255,255,255,.3)"; c.lineDashOffset = -f * 3; c.beginPath(); c.moveTo(P[0][0], P[0][1] - 120); c.quadraticCurveTo(370, 520, P[1][0], P[1][1] - 190); c.quadraticCurveTo(720, 480, P[2][0], P[2][1] - 170); c.stroke(); c.restore();
  alive(c, hit ? "walletSad" : "wallet", 200, 860, 400 * Math.min(1.1, pop(f, A.base)), f, { rot: hit ? Math.sin(f) * 0.03 : 0, shadow: true }); alive(c, "phone", 540, 1010, 430 * Math.min(1.1, pop(f, A.base + 5)), f + 9, { shadow: true }); alive(c, "atm", 880, 820, 460 * Math.min(1.1, pop(f, A.base + 10)), f + 20, { sx: 1 + 0.1 * Math.sin(Math.PI * k(f, T + 14, 10)), shadow: true });
  pill(c, "victim", 200, 1060, 42, "#FF9B73", C.ink, pop(f, A.base + 6)); pill(c, "thief's account", 540, 1260, 42, C.red, "#fff", pop(f, A.base + 11)); pill(c, "cash", 880, 1080, 42, C.gold, C.ink, pop(f, A.base + 16));
  const fly = (t0: number, a: number[], b: number[], n: Toy1, cnt: number) => { for (let i = 0; i < cnt; i++) { const t = k(f, t0 + i * 2, 20); if (t <= 0 || t >= 1) continue; const e = io(t); toy(c, n, lerp(a[0], b[0], e), lerp(a[1], b[1], e) - Math.sin(Math.PI * e) * 330, 120, { rot: t * 6, sx: Math.cos(t * 12) }); } };
  fly(M, P[0], P[1], "coin", 11); fly(T, P[1], P[2], "coin", 11);
  if (f > T + 22) for (let i = 0; i < 16; i++) { const t = (f - T - 22 - i * 1.5) / 24; if (t <= 0 || t > 1.4) continue; c.save(); c.translate(880 + (hash(i) - 0.72) * 560 * t, 860 - Math.sin(Math.min(1, t) * 3) * 210 + t * t * 260); c.rotate(t * 5 + i); c.scale(1, Math.cos(t * 9 + i)); c.fillStyle = C.mint; c.strokeStyle = "#0D7F64"; c.lineWidth = 5; c.beginPath(); c.roundRect(-46, -25, 92, 50, 8); c.fill(); c.stroke(); c.fillStyle = "#0D7F64"; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.restore(); }
  const u = io(k(f, M, 24)), v = io(k(f, T, 24)), x = v > 0 ? lerp(540, 850, v) : lerp(240, 540, u), y = v > 0 ? lerp(800, 560, v) : lerp(620, 800, u); toy(c, "bad", x, y - 90 * Math.sin(Math.PI * (v || u)) - Math.abs(Math.sin(f / 4)) * 16, 250 * Math.min(1.1, pop(f, A.base + 3)), { rot: Math.sin(f / 5) * 0.1 });
};
type Toy1 = "coin" | "bad";
// scene 6: noon crowd of 1,400 -> 3 A.M. handful of 6
const d6 = (A: Clock) => (c: Ctx, f: number) => {
  const N = A.s(2) - 6, B = A.s(3) - 4, day = io(k(f, N, 22)), th = 20 * 46 + 27, cap = io(k(f, B, 14));
  c.save(); c.globalAlpha = 1 - cap; const sa = lerp(-0.1, 1.6, day); toy(c, "sun", 540 - Math.sin(sa) * 640, 545 + (1 - Math.cos(sa)) * 420, 230 * Math.min(1, pop(f, A.base)), { rot: Math.sin(f / 12) * 0.15, a: 1 - day }); toy(c, "moon", lerp(1180, 540, day), lerp(900, 545, day), 230, { a: day, rot: Math.sin(f / 20) * 0.06 });
  const keep = [th, 5 * 46 + 7, 9 * 46 + 36, 26 * 46 + 11, 28 * 46 + 32, 14 * 46 + 14];
  for (let i = 0; i < 1400; i++) { const ki = keep.indexOf(i), x = 540 + ((i % 46) - 22.5) * 22, y = 710 + Math.floor(i / 46) * 21.5, ap = pop(f, A.s(0) - 6 + hash(i, 3) * 26, 0.5, 4); if (ap <= 0) continue;
    if (ki < 0) { const t = k(f, N + hash(i, 5) * 20, 20), sl = f > N - 4 + hash(i, 5) * 16; toy(c, sl ? "coin_sleep" : "coin", x, y - (sl ? 0 : Math.abs(Math.sin(f / 6 + i)) * 8) + t * t * 240, 32 * ap, { a: 1 - t, rot: sl ? t * 1.2 : 0 }); }
    else { const t = io(k(f, N + 14 + ki * 2, 20)), j = [4, 0, 1, 2, 3, 5][ki], seen = f > A.w("thief.") - 14, z = ki === 0 && !day && seen ? 1 + 4 * pop(f, A.w("thief.") - 14) : 1; const tx = 220 + (j % 3) * 320, ty = 965 + Math.floor(j / 3) * 270; const s = lerp(32 * ap * z, 290, t), n = ki === 0 && seen ? "bad" : "coin"; if (ki === 0 && f > A.w("6!") - 3) ring(c, f, A.w("6!") - 3, tx, ty, 260, C.red); toy(c, n, lerp(x, tx, t), lerp(y, ty, t) - Math.abs(Math.sin(f / 6 + i)) * lerp(8, 18, t), s * (ki === 0 ? 1 + 0.12 * Math.sin(Math.PI * k(f, A.w("6!") - 3, 12)) : 1)); } }
  if (f < N) { const q = A.w("1,400") - 4; dimAll(c, 0); big(c, "1 in 1,400", 540, 860, 150, C.gold, pop(f, q)); } else big(c, "1 in 6", 540, 755, 190, C.red, pop(f, A.w("6!") - 14), 1 - k(f, A.w("6!") + 26, 8), -0.05);
  c.restore();
  if (f > B) { // same thieves, no crowd
    const SL = A.w("Everyone") - 4; [["noon", 339, 97, 300], ["3 A.M.", 326, 1, 780]].forEach((r, g) => { const [n, thv, h, x] = r as [string, number, number, number]; toy(c, g ? "moon" : "sun", x, 590, 170 * Math.min(1.1, pop(f, B + 4 + g * 4)), { rot: Math.sin(f / 12 + g) * 0.12 });
      for (let i = 0; i < 97; i++) { const gone = g ? k(f, SL + hash(i, 6) * 18, 16) : 0, p = pop(f, B + 6 + Math.floor(i / 8) * 1.1, 0.5, 4); if (g && i >= h && gone >= 1) continue; const xx = x + ((i % 8) - 3.5) * 50, yy = 1090 - Math.floor(i / 8) * 31; toy(c, gone > 0 ? "coin_sleep" : "coin", xx, yy + gone * gone * 130 - (gone ? 0 : Math.abs(Math.sin(f / 6 + i)) * 6), 74 * p, { a: 1 - gone, rot: gone }); }
      toy(c, "bad", x - 105, 1225 - Math.abs(Math.sin(f / 5 + g)) * 14, 190 * Math.min(1.1, pop(f, B + 12 + g * 4))); big(c, `${thv}`, x + 55, 1215, 105, C.red, pop(f, B + 14 + g * 4)); big(c, "thieves", x + 55, 1290, 42, "#fff", pop(f, B + 16 + g * 4)); void n; });
    const z = f - SL - 20; if (z > 0) alive(c, "coin_sleep", 780, 930, 330 * Math.min(1.1, pop(f, SL + 20)), f / 2, { shadow: true }); if (z > 0) for (let i = 0; i < 3; i++) { const t = ((z + i * 15) % 45) / 45; big(c, "z", 900 + t * 90, 800 - t * 150, 60 + 60 * t, C.violet, 1, 1 - t); }
    pill(c, "1 gold coin = 5,000 honest payments", 540, 1378, 28, "rgba(255,255,255,.14)", "#fff", pop(f, B + 18)); }
};
// scene 7: the lazy guard stamps OK on everyone
const d7 = (A: Clock) => (c: Ctx, f: number) => {
  const S0 = A.w("Call") - 4, P = A.w("99.87%") - 5, N = A.w("nobody.") - 4; alive(c, f > N ? "guard_alert" : "guard_awake", 540, 720, 560 * Math.min(1.1, pop(f, A.base)), f, { shadow: true, rot: f > N ? Math.sin(f) * 0.03 : 0 });
  for (let i = 0; i < 40; i++) { const x = 1240 + i * 172 - (f - A.base) * 15; if (x < -150 || x > 1250) continue; const b = i % 9 === 4, st = Math.abs(Math.sin(f / 3.5 + i)); toy(c, b ? "bad" : "coin", x, 1100 - st * 32, 170, { sx: 1 + (0.5 - st) * 0.1, rot: -0.08 }); const t = f - (A.base + (1240 + i * 172 - 540) / 15); if (f > S0 && t > 0) pill(c, "OK", x, 990 - st * 32, 48, C.mint, C.ink, pop(f, f - t, 0.5, 4)); }
  toy(c, "siren", 0, 0, 0); if (f > P) { big(c, `${(99.87 * outQ(k(f, P, 18))).toFixed(2)}%`, 540, 1255, 190, C.mint, pop(f, P), 1 - 0.75 * k(f, N, 6)); big(c, "accurate", 540, 1375, 56, "#fff", pop(f, P + 6), 1 - 0.75 * k(f, N, 6)); }
  if (f > N) { dimAll(c, 0.62 * k(f, N, 5)); const s = Math.exp(-(f - N) / 5) * 24; for (let i = 0; i < 7; i++) toy(c, "bad", 120 + i * 140, 1190 - Math.abs(Math.sin(f / 4 + i)) * 60, 210 * pop(f, N + i * 1.5), { rot: Math.sin(f / 4 + i) * 0.12 }); big(c, "0 caught", 540 + Math.sin(f * 2) * s, 860, 230, C.red, 1 + 1.8 * (1 - outQ(k(f, N, 7))), k(f, N, 4), -0.06); }
};
// scene 8: twelve vaults, one number
const d8 = (A: Clock) => (c: Ctx, f: number) => {
  const V = A.base + 6, N = A.s(1) - 4, X = A.w("16.") - 5, out = io(k(f, N, 14));
  for (let i = 0; i < 12; i++) { const p = Math.min(1.12, pop(f, V + i * 3.5)), x = 165 + (i % 4) * 250, y = 610 + Math.floor(i / 4) * 235; toy(c, "vault", x, y + out * 1500 * (0.7 + hash(i)), 250 * p, { rot: (1 - Math.min(1, p)) * 2 + out * (hash(i) - 0.5) * 4 }); if (i === 0) ring(c, f, V + 30, x, y, 170, C.gold); pill(c, `${i + 1}`, x + 70, y + 72 + out * 1700, 36, i ? "#D9CCFF" : C.gold, C.ink, p); }
  if (f < N + 14) alive(c, "cat_idle", 540, 1230 + out * 800, 330 * Math.min(1.1, pop(f, A.base - 3)), f, {});
  if (f > N) { for (let i = 0; i < 60; i++) { const a = i * 2.4 + f / 60, r = 190 + (i % 6) * 50 + Math.sin(f / 6 + i) * 10, p = pop(f, N + 4 + (i % 15)); toy(c, "bad", 540 + Math.cos(a) * r * p, 890 + Math.sin(a) * r * 0.86 * p, 125 * p, { rot: Math.sin(f / 5 + i) * 0.2 }); } const s = Math.exp(-Math.max(0, f - X) / 5) * 26; if (f > X) { ring(c, f, X + 3, 540, 910, 600, C.gold); burst(c, f, X + 3, 540, 910, [C.gold, "#fff", C.mint], 34, 600); big(c, "16", 540 + Math.sin(f * 2) * s, 920, 400, C.gold, 1 + 2 * (1 - outQ(k(f, X, 7))), k(f, X, 4)); } }
};
// scene 9: YouTube, the teaser, follow
const d9 = (A: Clock) => (c: Ctx, f: number) => {
  const Y = A.w("YouTube") - 5, N = A.s(1) - 4, H = A.w("98%") - 5, Z = A.w("not") - 3, F = A.s(2) - 4, o1 = io(k(f, N, 12)), o2 = io(k(f, F, 12));
  c.save(); c.translate(-1200 * o1, 0); toy(c, "laptop", 640, 700, 640 * Math.min(1.08, pop(f, A.base)), { rot: Math.sin(f / 16) * 0.03, shadow: true }); alive(c, "cat_idle", 250, 800, 480 * Math.min(1.08, pop(f, A.base + 5)), f, { shadow: true });
  for (let i = 0; i < 6; i++) { const t = ((f * 1.1 + i * 17) % 100) / 100; big(c, ["{ }", "df", "( )", "0.13%", "=="][i % 5], 640 + (hash(i) - 0.5) * 560, 640 - t * 260, 34 + hash(i, 2) * 26, [C.mint, C.gold, C.violet, C.red][i % 4], 1, (1 - t) * 0.8 * k(f, A.base + 12, 12)); }
  const p = pop(f, Y); if (p > 0.01) { c.save(); c.translate(540, 1165); c.scale(p, p); c.fillStyle = "#fff"; c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 30; c.beginPath(); c.roundRect(-460, -115, 920, 230, 50); c.fill(); c.shadowColor = "transparent"; const b = 1 + 0.05 * Math.sin(f / 5); c.save(); c.translate(-335, 0); c.scale(b, b); c.fillStyle = "#FF0033"; c.beginPath(); c.roundRect(-85, -60, 170, 120, 34); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(-22, -32); c.lineTo(36, 0); c.lineTo(-22, 32); c.fill(); c.restore(); c.fillStyle = C.ink; c.textAlign = "left"; c.font = `700 62px ${FONT_}`; c.fillText("Curious Data Scientist", -220, 0); c.fillStyle = "#6B5C8A"; c.font = `600 40px ${FONT_}`; c.fillText("full code on YouTube", -220, 56); c.restore(); ring(c, f, Y + 3, 540, 1165, 640, "#FF0033"); }
  c.restore();
  if (f > N) { c.save(); c.translate(0, -1600 * o2); [["bad", 290, "98%", C.red, "of thieves", H], ["coin", 790, "0", C.mint, "honest payments", Z]].forEach((r, g) => { const [n, x, s, col, l, t] = r as [Toy1, number, string, string, string, number]; alive(c, n, x, 700, 400 * Math.min(1.1, pop(f, N + 4 + g * 6)), f + g * 9, { shadow: true }); big(c, s, x, 980, 200, col, pop(f, t)); big(c, l, x, 1105, 50, "#fff", pop(f, t + 4)); ring(c, f, t + 2, x, 970, 260, col); }); pill(c, "the giveaway: ? ? ?", 540, 1270, 60, C.gold, C.ink, pop(f, N + 10) * (1 + 0.03 * Math.sin(f / 5))); c.restore(); }
  if (f > F) { const q = A.w("miss"), tap = k(f, q, 8); for (let i = 0; i < 40; i++) { const t = pop(f, F + 4 + (i % 10)); toy(c, i === 23 ? "bad" : "coin", 80 + (i % 10) * 102, 1130 + Math.floor(i / 10) * 72 - Math.abs(Math.sin(f / 5 + i * 0.7)) * 26, 128 * t); } alive(c, "cat_wow", 540, 700, 520 * Math.min(1.1, pop(f, F + 2)), f, { shadow: true }); pill(c, tap > 0.5 ? "Following" : "Follow", 540, 1010, 92, tap > 0.5 ? "#fff" : C.gold, C.ink, pop(f, F + 6) * (1 - 0.14 * Math.sin(Math.PI * tap))); if (tap > 0.5) burst(c, f, q + 4, 540, 1010, [C.gold, C.mint, C.red, "#fff"], 40, 640); }
};
const FONT_ = "Fredoka";

export const Reel: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const T = totalFrames(fps);
  const A = [useClock("s1"), useClock("s2"), useClock("s3"), useClock("s4"), useClock("s5"), useClock("s6"), useClock("s7"), useClock("s8"), useClock("s9")]; const D = [d1, d2, d3, d4, d5, d6, d7, d8, d9]; const i = A.findIndex((a) => f < a.end), n = i < 0 ? 8 : i;
  const G = C.gold, R = C.red, M = C.mint, [s1, s2, s3, s4, s5, s6, s7, s8, s9] = A;
  const heads: Head[] = [
    { at: 0, tag: "775 PAYMENTS", t: [["One is a"], ["thief", R]], col: G }, { at: s1.w("Can") - 3, tag: "LOOK CLOSELY", t: [["Can you"], ["spot him?", G]], col: G }, { at: s1.s(1) - 4, tag: "GOTCHA", t: [["There he"], ["is!", R]], col: R },
    { at: s2.base, tag: "NOW ZOOM OUT", t: [["A month of"], ["payments", G]], col: G }, { at: s2.w("8,213") - 4, tag: "HIDING INSIDE", t: [["Thieves"], ["everywhere", R]], col: R },
    { at: s3.base, tag: "THE OLD SYSTEM", t: [["The bank's"], ["guard", C.violet]] }, { at: s3.w("16") - 8, tag: "HIS SCORE", t: [["He caught"], ["16", G]], col: G }, { at: s3.s(2) - 4, tag: "OUR TURN", t: [["Let's find"], ["clues", M]], col: M },
    { at: s4.base, tag: "CLUE 1", t: [["Where do they"], ["hide?", G]], col: G }, { at: s4.w("Every") - 4, tag: "CLUE 1", t: [["Only"], ["two", R], ["places"]], col: R },
    { at: s5.base, tag: "THE TRICK", t: [["Simple, but"], ["sneaky", R]], col: R }, { at: s5.w("Move") - 3, tag: "STEP 1", t: [["Move it"], ["out", R]], col: R }, { at: s5.w("turn") - 4, tag: "STEP 2", t: [["Turn it into"], ["cash", M]], col: M },
    { at: s6.base, tag: "CLUE 2", t: [["When do they"], ["strike?", G]], col: G }, { at: s6.s(1) - 4, tag: "NOON", t: [["Lost in the"], ["crowd", G]], col: G }, { at: s6.s(2) - 4, tag: "3 A.M.", t: [["Nowhere to"], ["hide", R]], col: R }, { at: s6.s(3) - 4, tag: "BUT WAIT", t: [["Same"], ["thieves", R]], col: R }, { at: s6.w("Everyone") - 4, tag: "THE REAL REASON", t: [["Smaller"], ["crowd", G]], col: C.violet },
    { at: s7.base, tag: "WATCH OUT", t: [["The accuracy"], ["trap", R]], col: R }, { at: s7.w("Call") - 4, tag: "THE LAZY MODEL", t: [["Everyone is"], ["honest!", M]], col: M }, { at: s7.w("nobody.") - 5, tag: "THE TRAP", t: [["Accurate, and"], ["useless", R]], col: R },
    { at: s8.base, tag: "THE MISSION", t: [["12"], ["episodes", G]], col: G }, { at: s8.s(1) - 4, tag: "THE MISSION", t: [["One number to"], ["beat", R]], col: R },
    { at: s9.base, tag: "BUILD IT WITH ME", t: [["Want the"], ["code?", M]], col: M }, { at: s9.s(1) - 4, tag: "NEXT EPISODE", t: [["The"], ["giveaway", G]], col: G }, { at: s9.s(2) - 4, tag: "@curious_datascientist", t: [["Join the"], ["hunt", G]], col: G }];
  const night = n === 5 ? io(k(f, s6.s(2) - 6, 20)) * (1 - k(f, s6.end - 8, 8)) : 0;
  return (
    <AbsoluteFill style={{ background: C.bg2 }}>
      <Backdrop night={night} />
      <AbsoluteFill style={{ transform: "translateY(60px)" }}><Stage draw={D[n](A[n])} /></AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.bg2} 0, ${C.bg2}cc 390px, transparent 540px, transparent 1440px, ${C.bg2}bb 1560px, ${C.bg2} 1800px)`, opacity: n === 1 ? 1 : 0 }} />
      <Badge ep={1} y={215} /><Headline heads={heads} y={284} size={92} /><Subtitles y={1500} size={52} />
      <SoundTrack />
      <AbsoluteFill style={{ background: "#000", opacity: k(f, T - 6, 6) }} />
    </AbsoluteFill>
  );
};
