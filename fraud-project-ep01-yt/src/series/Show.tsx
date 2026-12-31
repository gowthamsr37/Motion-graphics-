// SERIES SHOW ENGINE (16:9 YouTube episodes): the team, lip-sync, sets, the live code panel, speaker captions, chapters.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import TL from "../timeline.json";
import { alive, big, C, cl, Ctx, FONT, hash, io, k, lerp, outQ, pop, toy, Toy } from "./Toy";

export const FPS = 30, W = 1920, H = 1080, FLOOR = 925;
export type Who = "narrator" | "olivia" | "ben" | "zoe" | "jack" | "rulebot" | "miller" | "tim";
export const CAST: Record<Who, { name: string; role: string; col: string }> = {
  narrator: { name: "", role: "", col: C.gold }, olivia: { name: "Olivia", role: "Fraud Manager", col: "#4FE0D0" }, ben: { name: "Ben", role: "Data Engineer", col: "#FFA36B" }, zoe: { name: "Zoe", role: "Data Analyst", col: "#5FF0B4" },
  jack: { name: "Jack", role: "Data Scientist", col: "#B79DFF" }, rulebot: { name: "Rulebot", role: "The old system", col: "#86A4FF" }, miller: { name: "Mr. Miller", role: "Customer", col: "#FF9B73" }, tim: { name: "Tim", role: "Intern", col: "#FFE05C" },
};
type Seg = { key: string; who: Who; a: number; b: number; caps: { from: number; to: number; words: { w: string; from: number }[] }[] };
const fr = (s: number) => Math.round(s * FPS);
export const SCENES = TL.scenes.map((s) => ({ id: s.id, title: s.title, from: fr(s.start), to: fr(s.start + s.duration) }));
export const TOTAL = fr(TL.total);
export const SEGS: Seg[] = TL.scenes.flatMap((s) => s.vo.segments.map((g) => ({
  key: g.key, who: g.who as Who, a: fr(s.vo.at + g.s), b: fr(s.vo.at + g.e),
  caps: s.vo.captions.filter((c) => c.s >= g.s - 0.02 && c.s < g.e).map((c) => ({ from: fr(s.vo.at + c.s), to: fr(s.vo.at + c.e), words: c.words.map((w) => ({ w: w.w, from: fr(s.vo.at + w.s) })) })),
})));
const seg = (key: string) => { const g = SEGS.find((x) => x.key === key); if (!g) throw new Error("no line " + key); return g; };
export const A = (key: string) => seg(key).a; // line starts
export const E = (key: string) => seg(key).b; // line ends
const nrm = (x: string) => x.toLowerCase().replace(/[^a-z0-9%$]/g, "");
export const Q = (key: string, tok: string, nth = 0) => { const h = seg(key).caps.flatMap((c) => c.words).filter((w) => nrm(w.w) === nrm(tok))[nth]; if (!h) throw new Error(`no "${tok}" in ${key}`); return h.from - 2; }; // spoken word
export const speaking = (f: number) => SEGS.find((g) => f >= g.a - 1 && f <= g.b + 2);
const open = (f: number) => { const i = f - (f % 3); return Number(TL.env[i] ?? 0) >= 3 && i % 9 !== 6; };

// ---------- actors ----------
export type Act = { flip?: boolean; emo?: "wow" | "sleep" | "alert" | "look"; at?: number; tag?: boolean; from?: "down" | "left" | "right"; a?: number; rot?: number; out?: number };
export const actor = (c: Ctx, who: Exclude<Who, "narrator">, x: number, size: number, f: number, o: Act = {}, floor = FLOOR) => {
  const at = o.at ?? -99, p = f < at ? 0 : Math.min(1.08, pop(f, at, 0.34, 7)), q = o.out ? io(k(f, o.out, 14)) : 0; if (p <= 0 || q >= 1) return;
  const g = speaking(f), me = g?.who === who, mo = me && open(f), off = who.length * 13, bl = !me && !o.emo && (f + off) % 104 < 5; let n: Toy;
  if (who === "rulebot") n = o.emo === "sleep" && !me ? "guard_sleep" : mo ? "guard_talk" : o.emo === "alert" ? "guard_alert" : "guard_awake";
  else if (who === "miller") n = o.emo === "sleep" ? "walletSleep" : mo ? "walletTalk" : "walletSad";
  else { const b = who === "jack" ? "cat" : who; n = (me ? (mo ? `${b}_talk` : `${b}_say`) : bl ? `${b}_blink` : o.emo === "wow" ? `${b}_wow` : o.emo === "look" && b === "cat" ? "cat_look" : `${b}_idle`) as Toy; }
  const dx = (o.from === "left" ? -1 : o.from === "right" ? 1 : 0) * (1 - Math.min(1, p)) * 700, hop = me ? Math.abs(Math.sin((f - g!.a) / 4.5)) * size * 0.022 : 0, y = floor - size * 0.43 - hop + (o.from ? 0 : (1 - p) * size * 0.9) + q * 900;
  const lean = me ? Math.sin((f - g!.a) / 11) * 0.035 : Math.sin((f + off) / 26) * 0.012;
  c.save(); if (!o.from && p < 0.9) { c.beginPath(); c.rect(-200, -200, 2400, floor + 260); c.clip(); }
  c.fillStyle = "rgba(0,0,0,.35)"; c.beginPath(); c.ellipse(x + dx, floor + 2 + q * 900, size * 0.3, size * 0.045, 0, 0, 7); c.fill();
  alive(c, n, x + dx, y, size, f + off, { sx: o.flip ? -1 : 1, rot: lean + (o.rot ?? 0), a: o.a }); c.restore();
  if (me && o.tag !== false && size > 150) { const K = CAST[who]; label(c, K.name, x + dx, floor + 26, 27, K.col, pop(f, g!.a, 0.5, 4)); }
};
// ---------- drawing helpers ----------
export const label = (c: Ctx, s: string, x: number, y: number, fs: number, bg: string, sc = 1, fg = C.ink, a = 1) => { if (sc <= 0.01 || a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(sc, sc); c.font = `600 ${fs}px ${FONT}`; const w = c.measureText(s).width + fs * 1.1; c.fillStyle = bg; c.beginPath(); c.roundRect(-w / 2, -fs * 0.78, w, fs * 1.56, fs); c.fill(); c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(s, 0, fs * 0.06); c.restore(); };
export const txt = (c: Ctx, s: string, x: number, y: number, fs: number, col = "#fff", o: { al?: CanvasTextAlign; a?: number; w?: number; mono?: boolean } = {}) => { if ((o.a ?? 1) <= 0) return; c.save(); c.globalAlpha *= o.a ?? 1; c.font = `${o.w ?? 600} ${fs}px ${o.mono ? "JetBrains Mono" : FONT}`; c.fillStyle = col; c.textAlign = o.al ?? "center"; c.textBaseline = "middle"; c.fillText(s, x, y); c.restore(); };
export const card = (c: Ctx, x: number, y: number, w: number, h: number, o: { bg?: string; bd?: string; sc?: number; r?: number; rot?: number; glow?: string } = {}, body?: () => void) => { const s = o.sc ?? 1; if (s <= 0.01) return; c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(o.rot ?? 0); c.scale(s, s); c.translate(-w / 2, -h / 2); c.shadowColor = o.glow ?? "rgba(0,0,0,.45)"; c.shadowBlur = o.glow ? 46 : 30; c.shadowOffsetY = o.glow ? 0 : 12; c.fillStyle = o.bg ?? "#1C0E3A"; c.beginPath(); c.roundRect(0, 0, w, h, o.r ?? 30); c.fill(); c.shadowColor = "transparent"; if (o.bd) { c.strokeStyle = o.bd; c.lineWidth = 6; c.stroke(); } body?.(); c.restore(); };
export const arrow = (c: Ctx, x0: number, y0: number, x1: number, y1: number, col: string, t = 1, lw = 12) => { if (t <= 0) return; const a = Math.atan2(y1 - y0, x1 - x0), x = lerp(x0, x1, t), y = lerp(y0, y1, t); c.save(); c.strokeStyle = c.fillStyle = col; c.lineWidth = lw; c.lineCap = "round"; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x - Math.cos(a) * lw * 1.6, y - Math.sin(a) * lw * 1.6); c.stroke(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.lineTo(-lw * 2.4, -lw * 1.5); c.lineTo(-lw * 2.4, lw * 1.5); c.fill(); c.restore(); };
export const tick = (c: Ctx, x: number, y: number, s: number, ok: boolean, t: number) => { if (t <= 0.01) return; c.save(); c.translate(x, y); c.scale(t, t); c.fillStyle = ok ? C.mint : C.red; c.beginPath(); c.arc(0, 0, s, 0, 7); c.fill(); c.strokeStyle = C.ink; c.lineWidth = s * 0.26; c.lineCap = c.lineJoin = "round"; c.beginPath(); if (ok) { c.moveTo(-s * 0.42, 0); c.lineTo(-s * 0.1, s * 0.34); c.lineTo(s * 0.45, -s * 0.32); } else { c.moveTo(-s * 0.35, -s * 0.35); c.lineTo(s * 0.35, s * 0.35); c.moveTo(s * 0.35, -s * 0.35); c.lineTo(-s * 0.35, s * 0.35); } c.stroke(); c.restore(); };
export const walk = (c: Ctx, n: Toy, x: number, floor: number, size: number, f: number, o: { rot?: number; a?: number; sp?: number } = {}) => { const st = Math.abs(Math.sin(f / (o.sp ?? 3.4))); toy(c, n, x, floor - size * 0.42 - st * size * 0.2, size, { sx: 1 + (0.5 - st) * 0.12, sy: 1 - (0.5 - st) * 0.12, rot: (o.rot ?? 0) + Math.sin(f / 5) * 0.06, a: o.a }); };
export const zzz = (c: Ctx, x: number, y: number, f: number, s = 1, a = 1) => { for (let i = 0; i < 3; i++) { const t = ((f + i * 16) % 48) / 48; big(c, "z", x + t * 90 * s + Math.sin(t * 6) * 14, y - t * 130 * s, (34 + 40 * t) * s, C.violet, 1, (1 - t) * a); } };
export const shake = (f: number, at: number, amp = 18) => (f > at ? Math.sin(f * 2.3) * Math.exp(-(f - at) / 5) * amp : 0);

// ---------- sets ----------
const cache: Record<string, HTMLCanvasElement> = {};
const paint = (n: string, d: (c: Ctx) => void) => { if (!cache[n]) { const e = document.createElement("canvas"); e.width = W; e.height = H; d(e.getContext("2d")!); cache[n] = e; } return cache[n]; };
const grad = (c: Ctx, y0: number, y1: number, s: string[]) => { const g = c.createLinearGradient(0, y0, 0, y1); s.forEach((x, i) => g.addColorStop(i / (s.length - 1), x)); return g; };
const city = (c: Ctx, x0: number, x1: number, base: number, hgt: number, col: string, lit: string) => { let x = x0, i = 0; while (x < x1) { const w = 60 + hash(i, x0) * 90, h = hgt * (0.35 + hash(i, x0 + 1) * 0.65); c.fillStyle = col; c.fillRect(x, base - h, w, h); for (let yy = base - h + 16; yy < base - 14; yy += 26) for (let xx = x + 12; xx < x + w - 14; xx += 22) if (hash(xx, yy) > 0.55) { c.fillStyle = lit; c.fillRect(xx, yy, 9, 12); } x += w + 6; i++; } };
const floorOf = (c: Ctx, a: string, b: string, y = 800) => { c.fillStyle = grad(c, y, H, [a, b]); c.fillRect(0, y, W, H - y); c.fillStyle = "rgba(255,255,255,.07)"; c.fillRect(0, y, W, 5); };
export const setNight = (c: Ctx, f: number) => { c.drawImage(paint("night", (g) => { g.fillStyle = grad(g, 0, 820, ["#070B2C", "#1A2468", "#4B3A93"]); g.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + hash(i) * 0.6})`; g.beginPath(); g.arc(hash(i, 1) * W, hash(i, 2) * 560, 1 + hash(i, 3) * 2.4, 0, 7); g.fill(); } city(g, 0, W, 800, 300, "#141A4D", "#FFCF5C55"); floorOf(g, "#1B2A5C", "#0A1030"); }), 0, 0); toy(c, "moon", 1650 + Math.sin(f / 60) * 6, 240, 200, { rot: Math.sin(f / 30) * 0.05 }); };
export const setOffice = (c: Ctx, f: number) => { c.drawImage(paint("office", (g) => { g.fillStyle = grad(g, 0, 800, ["#2B1658", "#43237F"]); g.fillRect(0, 0, W, H); for (const x of [70, 1520]) { g.save(); g.beginPath(); g.roundRect(x, 210, 330, 430, 24); g.clip(); g.fillStyle = grad(g, 210, 640, ["#1D2A78", "#FF8F6B"]); g.fillRect(x, 210, 330, 430); city(g, x, x + 330, 640, 270, "#1A1547", "#FFD98A"); g.restore(); g.strokeStyle = "#6E49C4"; g.lineWidth = 14; g.beginPath(); g.roundRect(x, 210, 330, 430, 24); g.stroke(); g.beginPath(); g.moveTo(x + 165, 210); g.lineTo(x + 165, 640); g.stroke(); } floorOf(g, "#22104A", "#0E0522"); }), 0, 0); void f; };
export const setServer = (c: Ctx, f: number) => { c.drawImage(paint("server", (g) => { g.fillStyle = grad(g, 0, 820, ["#06262F", "#0C4650"]); g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { g.fillStyle = "#08202B"; g.beginPath(); g.roundRect(i * 216 + 10, 170, 196, 640, 14); g.fill(); g.fillStyle = "#0E3340"; for (let j = 0; j < 10; j++) g.fillRect(i * 216 + 26, 192 + j * 61, 164, 44); } floorOf(g, "#0A2A33", "#04121A"); }), 0, 0); for (let i = 0; i < 9; i++) for (let j = 0; j < 10; j++) for (let z = 0; z < 3; z++) if (hash(i * 9 + j, z + Math.floor(f / (6 + z * 4))) > 0.45) { c.fillStyle = ["#59F0C2", "#FFC02E", "#4F8BFF"][z]; c.globalAlpha = 0.5; c.fillRect(i * 216 + 40 + z * 20, 208 + j * 61, 10, 10); } c.globalAlpha = 1; };
export const setBoard = (c: Ctx, f: number) => { c.drawImage(paint("board", (g) => { g.fillStyle = grad(g, 0, 820, ["#0E3B33", "#176353"]); g.fillRect(0, 0, W, H); g.strokeStyle = "rgba(255,255,255,.05)"; g.lineWidth = 2; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(i * 70, 0); g.lineTo(i * 70, 800); g.moveTo(0, i * 70); g.lineTo(W, i * 70); g.stroke(); } floorOf(g, "#0C332C", "#051612"); }), 0, 0); void f; };
export const setTrial = (c: Ctx, f: number) => { c.drawImage(paint("trial", (g) => { g.fillStyle = grad(g, 0, H, ["#2A0616", "#4A0B24", "#14020A"]); g.fillRect(0, 0, W, H); floorOf(g, "#2C0716", "#0C0207"); }), 0, 0); const s = Math.sin(f / 40) * 40; c.save(); const g = c.createLinearGradient(0, 0, 0, 940); g.addColorStop(0, "rgba(255,236,190,.5)"); g.addColorStop(1, "rgba(255,236,190,.03)"); c.fillStyle = g; c.beginPath(); c.moveTo(400 + s, -20); c.lineTo(480 + s, -20); c.lineTo(760, 930); c.lineTo(110, 930); c.fill(); c.restore(); };
export const setDream = (c: Ctx, f: number, a = "#3A1272", b = "#0D0420") => { const g = c.createRadialGradient(960, 520, 60, 960, 520, 1200); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { c.globalAlpha = 0.16 + 0.14 * Math.sin(f / 13 + i); c.fillStyle = i % 3 ? "#fff" : C.gold; c.beginPath(); c.arc(hash(i) * W, (hash(i, 2) * H - f * (0.3 + hash(i, 3)) + H * 60) % H, 2 + hash(i, 4) * 4, 0, 7); c.fill(); } c.globalAlpha = 1; };
export const rays = (c: Ctx, f: number, col: string, bg: string, x = 960, y = 560) => { c.fillStyle = bg; c.fillRect(0, 0, W, H); c.save(); c.translate(x, y); c.rotate(f / 220); c.fillStyle = col; for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(1700, -165); c.lineTo(1700, 165); c.fill(); } c.restore(); };
export const wall = (c: Ctx, x: number, y: number, w: number, h: number, sc = 1) => card(c, x, y, w, h, { bg: "#0D0620", bd: "#8D6BE8", r: 26, sc });

// ---------- live code ----------
const KW = /(#.*$)|("[^"]*")|\b(import|as|from|for|in|and|or|not|True|False)\b|\b(\d[\d_.]*)\b|(\.\w+)(?=\()|([\w.]+)|(\s+)|(.)/g;
const paintCode = (s: string) => [...s.matchAll(KW)].map((m, i) => <span key={i} style={{ color: m[1] ? "#8B7FB0" : m[2] ? "#FFD66B" : m[3] ? "#FF7FA8" : m[4] ? "#FF9F5C" : m[5] ? "#6FE8FF" : "#F1ECFF" }}>{m[0]}</span>);
export type Cell = { at: number; code: string[]; run: number; out?: React.ReactNode[]; hot?: (f: number) => number[]; cps?: number };
export const Code: React.FC<{ cells: Cell[]; x: number; y: number; w: number; from: number; to: number; size?: number; title?: string }> = ({ cells, x, y, w, from, to, size = 28, title = "ep01_meet_the_data.ipynb" }) => {
  const f = useCurrentFrame(); if (f < from || f >= to) return null; const p = Math.min(1.03, pop(f, from, 0.32, 6)), q = io(k(f, to - 9, 9));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translateX(${-q * 1200}px) scale(${p})`, transformOrigin: "0 0", background: "#120A26", border: "3px solid #4B3591", borderRadius: 24, boxShadow: "0 24px 60px rgba(0,0,0,.55)", overflow: "hidden", fontFamily: "JetBrains Mono", fontSize: size, lineHeight: 1.5 }}>
      <div style={{ height: 46, background: "#21143F", display: "flex", alignItems: "center", gap: 11, padding: "0 20px" }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 15, height: 15, borderRadius: 9, background: c }} />)}<span style={{ color: "#A897D8", fontSize: 20, marginLeft: 12 }}>{title}</span></div>
      <div style={{ padding: "14px 24px 20px" }}>
        {cells.filter((c) => f >= c.at).map((c, i) => {
          const N = c.code.join("\n").length, dur = Math.max(8, c.run - c.at - 4), n = Math.round(N * cl((f - c.at) / dur)); let left = n; const done = f >= c.run, flash = done ? Math.exp(-(f - c.run) / 6) : 0; const hot = c.hot?.(f) ?? [];
          return (
            <div key={i} style={{ marginTop: i ? 12 : 0 }}>
              <div style={{ borderLeft: `6px solid ${done ? C.mint : "#7A5CFF"}`, background: `rgba(122,92,255,${0.1 + flash * 0.35})`, borderRadius: 8, padding: "6px 16px" }}>
                {c.code.map((l, j) => { const t = l.slice(0, Math.max(0, left)); const cur = !done && left >= 0 && left <= l.length; left -= l.length + 1; return <div key={j} style={{ whiteSpace: "pre", fontWeight: 500, minHeight: "1.5em" }}>{paintCode(t)}{cur && <span style={{ background: C.gold, width: 13, height: "1.05em", display: "inline-block", verticalAlign: "-0.18em", opacity: f % 16 < 9 ? 1 : 0.2 }} />}</div>; })}
              </div>
              {done && c.out && <div style={{ padding: "8px 18px 0", color: "#D8CCFF" }}>{c.out.map((l, j) => { const u = pop(f, c.run + 3 + j * 1.6, 0.5, 4), on = hot.includes(j); return <div key={j} style={{ whiteSpace: "pre", opacity: hot.length && !on ? 0.45 : cl(u * 2), transform: `translateX(${(1 - u) * -24}px)`, background: on ? "rgba(255,192,46,.2)" : undefined, borderRadius: 8, margin: "0 -10px", padding: "0 10px", fontWeight: on ? 700 : 500, color: on ? "#FFE3A0" : undefined }}>{l}</div>; })}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- captions + chapter bar ----------
export const Captions: React.FC = () => {
  const f = useCurrentFrame(); let P: Seg["caps"][0] | null = null, who: Who = "narrator"; for (const g of SEGS) for (const p of g.caps) if (f >= p.from - 1 && f < p.to) { P = p; who = g.who; } if (!P) return null; const K = CAST[who], col = K.col;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 982, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(8,3,18,.86)", borderRadius: 18, padding: "7px 26px", fontFamily: FONT, fontWeight: 600, fontSize: 40, display: "flex", gap: 11, alignItems: "center", whiteSpace: "nowrap" }}>
        {K.name && <span style={{ color: C.ink, background: col, borderRadius: 99, padding: "0 18px", fontSize: 28, marginRight: 8 }}>{K.name}</span>}
        {P.words.map((w, j) => { const nx = P!.words[j + 1], on = f >= w.from - 1 && !(nx && f >= nx.from - 1); return <span key={j} style={{ color: on ? col : "#fff", opacity: f >= w.from - 1 ? 1 : 0.55 }}>{w.w}</span>; })}
      </div>
    </div>
  );
};
export const Chapters: React.FC<{ ep: number; hide?: boolean }> = ({ ep, hide }) => {
  const f = useCurrentFrame(); if (hide) return null;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", right: 44, top: 34, fontFamily: FONT, fontWeight: 600, fontSize: 26, color: "rgba(255,255,255,.75)", display: "flex", gap: 12, alignItems: "center" }}>Build a Fraud Detector<span style={{ color: C.ink, background: C.gold, borderRadius: 99, padding: "0 16px" }}>EP {ep}</span></div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 9, display: "flex", gap: 5 }}>{SCENES.map((s) => <div key={s.id} style={{ flex: s.to - s.from, background: "rgba(255,255,255,.16)" }}><div style={{ height: "100%", width: `${cl((f - s.from) / (s.to - s.from)) * 100}%`, background: C.gold }} /></div>)}</div>
    </AbsoluteFill>
  );
};
void outQ;
