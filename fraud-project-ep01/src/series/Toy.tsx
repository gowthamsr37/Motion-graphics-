// SERIES KIT for "Build a Fraud Detector" (all 12 episodes, reels and YouTube): the toy world.
// Payments are little gold coins with faces, frauds are red coins in burglar masks, a detective cat hosts and a
// sleepy robot guard is the bank's old system. Everything is drawn as sprites on ONE canvas so hundreds of coins can
// run, hop and pile up into the chart. Sprites: public/toys (built by scripts/toys/toy.js).
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { captionPages, sceneRange, sceneTiming, SceneId } from "../timing";

export const C = { bg0: "#2A1050", bg1: "#12062B", bg2: "#07020F", gold: "#FFC02E", red: "#FF3850", mint: "#59F0C2", violet: "#A78BFF", white: "#FFFFFF", dim: "#A79BC4", ink: "#12061F" };
export const FONT = "Fredoka";
const NAMES = ["atm", "bad", "bad_s", "cat_idle", "cat_look", "cat_wow", "coin", "coin_s", "coin_mask", "coin_mask_s", "coin_shock", "coin_shock_s", "coin_sleep", "coin_sleep_s", "guard_alert", "guard_awake", "guard_sleep", "laptop", "moon", "phone", "siren", "sun", "vault", "wallet", "walletSad"] as const;
export type Toy = (typeof NAMES)[number];
const IMG: Record<string, HTMLImageElement> = {};
const h = delayRender("toys");
const READY: Promise<void> = Promise.all(NAMES.map(async (n) => { const i = new Image(); i.src = staticFile(`toys/${n}.png`); await i.decode(); IMG[n] = i; })).then(() => undefined);
let loaded = false;
READY.then(() => { loaded = true; continueRender(h); }).catch(cancelRender);

// ---------- easing ----------
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const k = (f: number, at: number, d: number) => cl((f - at) / d);
export const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const outQ = (x: number) => 1 - Math.pow(1 - x, 4);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// springy pop 0 -> overshoot -> 1
export const pop = (f: number, at: number, w = 0.42, d = 6) => { const t = f - at; return t <= 0 ? 0 : 1 - Math.exp(-t / d) * Math.cos(t * w); };
export const hash = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7 + 13.7) * 43758.5453; return x - Math.floor(x); };

// ---------- drawing ----------
export type Ctx = CanvasRenderingContext2D;
type O = { rot?: number; sx?: number; sy?: number; a?: number; shadow?: boolean };
export const toy = (c: Ctx, n: Toy, x: number, y: number, size: number, o: O = {}) => {
  if ((o.a ?? 1) <= 0 || size <= 0.5) return;
  const small = size < 110 && IMG[`${n}_s`] ? `${n}_s` : n;
  c.save(); c.globalAlpha *= o.a ?? 1;
  if (o.shadow) { c.save(); c.fillStyle = "rgba(0,0,0,0.4)"; c.beginPath(); c.ellipse(x, y + size * 0.44, size * 0.3 * Math.abs(o.sx ?? 1), size * 0.05, 0, 0, 7); c.fill(); c.restore(); }
  c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(o.sx ?? 1, o.sy ?? 1); c.drawImage(IMG[small], -size / 2, -size / 2, size, size); c.restore();
};
// idle life: breathing squash, anchored at the feet
export const alive = (c: Ctx, n: Toy, x: number, y: number, size: number, f: number, o: O = {}) => { const b = Math.sin(f / 7) * 0.025; toy(c, n, x, y - b * size * 0.4, size, { ...o, sx: (o.sx ?? 1) * (1 - b), sy: (o.sy ?? 1) * (1 + b) }); };
export const burst = (c: Ctx, f: number, at: number, x: number, y: number, col: string[], n = 26, R = 420) => {
  const t = f - at; if (t < 0 || t > 40) return;
  for (let i = 0; i < n; i++) { const a = hash(i, at) * 6.28, v = 0.35 + hash(i, at + 1) * 0.65, d = R * v * outQ(t / 40); c.save(); c.globalAlpha = 1 - t / 40; c.fillStyle = col[i % col.length]; c.translate(x + Math.cos(a) * d, y + Math.sin(a) * d + t * t * 0.22); c.rotate(t * 0.2 + i); c.beginPath(); c.roundRect(-9, -9, 18, i % 2 ? 18 : 10, 5); c.fill(); c.restore(); }
};
export const ring = (c: Ctx, f: number, at: number, x: number, y: number, R: number, col: string) => { const t = k(f, at, 18); if (t <= 0 || t >= 1) return; c.save(); c.strokeStyle = col; c.globalAlpha = 1 - t; c.lineWidth = 22 * (1 - t); c.beginPath(); c.arc(x, y, R * outQ(t), 0, 7); c.stroke(); c.restore(); };
export const pill = (c: Ctx, s: string, x: number, y: number, fs: number, bg: string, fg = C.ink, sc = 1, a = 1) => {
  if (sc <= 0.01 || a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(sc, sc); c.font = `600 ${fs}px ${FONT}`; const w = c.measureText(s).width + fs * 1.1, H = fs * 1.55; c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 18; c.shadowOffsetY = 8; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -H / 2, w, H, H / 2); c.fill(); c.shadowColor = "transparent"; c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 0, fs * 0.06); c.restore();
};
export const big = (c: Ctx, s: string, x: number, y: number, fs: number, col: string, sc = 1, a = 1, rot = 0) => {
  if (sc <= 0.01 || a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(sc, sc); c.font = `700 ${fs}px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = fs * 0.2; c.strokeStyle = C.ink; c.shadowColor = "rgba(0,0,0,.5)"; c.shadowBlur = 24; c.shadowOffsetY = 10; c.strokeText(s, 0, 0); c.shadowColor = "transparent"; c.fillStyle = col; c.fillText(s, 0, 0); c.restore();
};
export const dimAll = (c: Ctx, a: number) => { if (a > 0) { c.fillStyle = `rgba(9,2,20,${a})`; c.fillRect(-200, -200, 2400, 2400); } };
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export type Clock = { base: number; end: number; s: (i: number) => number; e: (i: number) => number; w: (t: string, n?: number) => number };
export const useClock = (id: SceneId): Clock => {
  const { fps } = useVideoConfig(); const r = sceneRange(fps, id), t = sceneTiming(fps, id);
  return { base: r.from, end: r.from + r.duration, s: (i) => r.from + t.sent(i).from, e: (i) => r.from + t.sent(i).to, w: (x, n = 0) => r.from + t.cue(x, n) };
};
export const Stage: React.FC<{ draw: (c: Ctx, f: number) => void }> = ({ draw }) => {
  const f = useCurrentFrame(); const { width, height } = useVideoConfig(); const ref = useRef<HTMLCanvasElement>(null);
  const [ok, setOk] = useState(loaded); const [wait] = useState(() => (loaded ? null : delayRender("toy stage")));
  useEffect(() => { if (!ok) READY.then(() => setOk(true)); }, [ok]);
  useLayoutEffect(() => { if (!ok) return; const c = ref.current!.getContext("2d")!; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, width, height); c.imageSmoothingQuality = "high"; draw(c, f); if (wait !== null) continueRender(wait); });
  return <canvas ref={ref} width={width} height={height} style={{ position: "absolute", inset: 0 }} />;
};

// ---------- series chrome ----------
export const Backdrop: React.FC<{ night?: number }> = ({ night = 0 }) => {
  const f = useCurrentFrame(); const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(75% 55% at ${50 + Math.sin(f / 90) * 8}% 42%, ${C.bg0}, ${C.bg1} 55%, ${C.bg2} 100%)` }}>
      <AbsoluteFill style={{ opacity: night, background: "radial-gradient(75% 55% at 50% 42%, #14205E, #080D2E 60%, #03041A)" }} />
      <svg width={width} height={height} style={{ position: "absolute" }}>{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={hash(i) * width} cy={(hash(i, 2) * height - f * (0.2 + hash(i, 3) * 0.5) + height * 4) % height} r={1.5 + hash(i, 4) * 3.5} fill={i % 3 ? C.violet : C.gold} opacity={0.12 + 0.16 * Math.sin(f / 14 + i)} />)}</svg>
    </AbsoluteFill>
  );
};
export type Head = { at: number; tag: string; t: [string, string?][]; col?: string };
// a new 2–5 word headline every beat; words bounce in one by one
export const Headline: React.FC<{ heads: Head[]; y: number; size?: number }> = ({ heads, y, size = 88 }) => {
  const f = useCurrentFrame(); let i = -1; heads.forEach((x, j) => { if (f >= x.at) i = j; }); if (i < 0) return null; const H = heads[i]; const first = i === 0 && H.at <= 0;
  let n = 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: FONT }}>
      <div style={{ display: "inline-block", transform: `scale(${first ? 1 : pop(f, H.at)})`, background: `${H.col ?? C.violet}2E`, border: `3px solid ${H.col ?? C.violet}`, color: H.col ?? C.violet, borderRadius: 99, padding: "4px 26px", fontWeight: 600, fontSize: size * 0.34, letterSpacing: "0.1em" }}>{H.tag}</div>
      <div style={{ fontWeight: 700, fontSize: size, lineHeight: 1.08, color: C.white, marginTop: 10, whiteSpace: "nowrap", textShadow: "0 8px 0 rgba(10,2,24,.55), 0 14px 34px rgba(0,0,0,.5)" }}>
        {H.t.map(([s, col], a) => s.split(" ").map((w, b) => { const p = first ? 1 : pop(f, H.at + 2 + n++ * 2.5); return <span key={`${a}-${b}`} style={{ display: "inline-block", color: col, transform: `translateY(${(1 - p) * 46}px) scale(${0.6 + 0.4 * p})`, opacity: cl(p * 2), marginRight: "0.24em" }}>{w}</span>; }))}
      </div>
    </div>
  );
};
export const Subtitles: React.FC<{ y: number; size?: number }> = ({ y, size = 48 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const P = captionPages(fps); const i = P.findIndex((p) => f >= p.from - 2 && f < p.to); if (i < 0) return null; const p = P[i];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(9,2,20,.78)", borderRadius: 22, padding: "12px 28px", fontFamily: FONT, fontWeight: 600, fontSize: size, color: C.white, display: "flex", gap: size * 0.25 }}>
        {p.words.map((w, j) => { const nx = p.words[j + 1]; const on = f >= w.from - 1 && !(nx && f >= nx.from - 1); return <span key={j} style={{ color: on ? C.gold : C.white, opacity: f >= w.from - 1 ? 1 : 0.55 }}>{w.w}</span>; })}
      </div>
    </div>
  );
};
export const Badge: React.FC<{ ep: number; y: number; size?: number }> = ({ ep, y, size = 30 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", gap: 16, fontFamily: FONT, fontWeight: 600, fontSize: size, color: C.dim }}>
    <span>BUILD A FRAUD DETECTOR</span><span style={{ color: C.ink, background: C.gold, borderRadius: 99, padding: "0 18px" }}>EP {ep}/12</span>
  </div>
);
