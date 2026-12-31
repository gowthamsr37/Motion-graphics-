// What is on Mia's monitor in each teaching shot. Canvas 1920x945; keep the lower-left 150 px free (Mia's head).
import F from "./facts.json";
import { C, T, X, at, fmt, glow, k, mix, out } from "./kit";
const L = 170, W = 1920;
export const base = (c: X, w: number, h: number) => { const g = c.createRadialGradient(w * 0.55, h * 0.3, 60, w * 0.55, h * 0.4, w * 0.75); g.addColorStop(0, "#031A22"); g.addColorStop(1, "#00080C"); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export const head = (c: X, t: number, a: number, title: string, sub?: string) => { const e = out(k(t, a, 0.6)); T(c, title, L, 128 + (1 - e) * 18, 62, C.text, { w: 700, a: e, ls: -1 }); if (sub) T(c, sub, W - 120, 124, 34, C.dim, { w: 500, al: "right", a: out(k(t, a + 0.2, 0.6)) }); };
export const PANELS: Record<string, (c: X, t: number, a: number) => void> = {
  days: (c, t, a) => { head(c, t, a, "Rows loaded each day", "October"); const n = F.per_day, x0 = L + 30, bw = 1560 / 31, y0 = 838, S = 600 / 3644, hit = at("e3", "October"), g = out(k(t, hit - 0.05, 1.1));
    const nl = out(k(t, at("e2", "about") - 0.1, 0.6)); c.save(); c.globalAlpha = nl * 0.8 * (1 - 0.4 * g); c.strokeStyle = C.dim; c.lineWidth = 3; c.setLineDash([10, 12]); c.beginPath(); c.moveTo(x0, y0 - 1645 * S); c.lineTo(x0 + 1560 * nl, y0 - 1645 * S); c.stroke(); c.restore(); T(c, "normal day: about 1,600", x0, y0 - 1645 * S - 28, 38, "#A9C9CE", { a: nl });
    n.forEach((v, i) => { const e = out(k(t, a + 0.35 + i * 0.03, 0.7)), hot = i === 13, h = (hot ? mix(1650, v, g) : v) * S * e, x = x0 + i * bw; const r = () => { c.fillStyle = hot && g ? C.red : C.bar; c.globalAlpha = hot ? 1 : mix(1, 0.6, g); c.beginPath(); c.roundRect(x, y0 - h, bw - 12, h, [7, 7, 0, 0]); c.fill(); c.globalAlpha = 1; }; hot && g ? glow(c, C.red, 46 * g, r) : r(); if ([1, 7, 21, 28].includes(i + 1) || hot) T(c, `${i + 1}`, x + (bw - 12) / 2, y0 + 46, 34, hot && g ? "#fff" : C.dim, { al: "center", w: hot && g ? 800 : 500 }); });
    if (g) { const x = x0 + 14 * bw + 18, y = y0 - 3644 * S * 0.9 + 40; T(c, fmt(mix(1650, 3644, g)), x, y, 132, "#fff", { w: 800, a: k(t, hit, 0.3), ls: -4 }); T(c, "rows in one day", x + 6, y + 60, 44, "#FF8A80", { a: k(t, hit + 0.25, 0.4) }); } },
};
