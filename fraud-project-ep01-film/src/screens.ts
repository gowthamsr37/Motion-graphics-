// live content for the monitors in the photos
import DATA from "./data.json";
import { C as K, T, fmt, k, out } from "./kit";
import { Quad, Screen } from "./Plate";
const C = { ...K, dim: "#5C8A92" };
const HL: Quad = [[48, 260], [543, 267], [540, 559], [50, 568]], HC: Quad = [[561, 266], [1108, 266], [1108, 559], [561, 559]], HR: Quad = [[1127, 267], [1618, 259], [1618, 568], [1127, 559]];
const row = (i: number) => DATA.thefts[((i % DATA.thefts.length) + DATA.thefts.length) % DATA.thefts.length] as [string, string, number, number];

// the thief's three monitors: real October 14 thefts from our file
export const thief = (t: number): Screen[] => { const n = t * 4.2; return [
  { q: HL, mode: "teal", w: 990, h: 600, draw: (c, w) => { T(c, "TRANSFERS OUT", 40, 66, 34, C.teal, { w: 700 }); c.fillStyle = C.dim; c.fillRect(40, 88, w - 80, 2); const s = Math.floor(n), fr = n - s; for (let i = -1; i < 8; i++) { const r = row(s - i), y = 150 + (i + out(Math.min(1, fr * 2.5)) - 1) * 66 + 66, a = i < 0 ? fr * 2 : 1 - i * 0.1; if (y < 120) continue; T(c, r[0], 40, y, 40, "#CFF3F4", { mono: true, a }); T(c, r[1], w - 40, y, 44, i < 1 ? C.red : C.amber, { mono: true, al: "right", w: 700, a }); } } },
  { q: HC, mode: "teal", w: 1094, h: 586, draw: (c, w, h) => { c.strokeStyle = C.red; c.lineWidth = 6; c.beginPath(); for (let i = 0; i <= 110; i++) { const u = i / 110, y = h - 60 - (h - 150) * Math.pow(u, 1.7) * (0.55 + 0.45 * k(t, 0, 4)) - 18 * Math.sin(i * 1.7 + t * 3); i ? c.lineTo(u * w, y) : c.moveTo(0, y); } c.stroke(); c.lineTo(w, h); c.lineTo(0, h); c.fillStyle = "rgba(255,68,56,.16)"; c.fill(); for (let i = 1; i < 6; i++) { c.fillStyle = "rgba(95,227,224,.13)"; c.fillRect(0, i * 98, w, 2); } } },
  { q: HR, mode: "teal", w: 984, h: 600, draw: (c, w) => { T(c, "ACCOUNT BALANCES", 40, 66, 34, C.teal, { w: 700 }); c.fillStyle = C.dim; c.fillRect(40, 88, w - 80, 2); for (let i = 0; i < 6; i++) { const r = row(i * 3 + 2), y = 158 + i * 76, d = out(k(t, 0.2 + i * 0.45, 1)), left = r[2] - r[3] * d, f = Math.min(1, r[2] / 11000) * (left / r[2]); c.fillStyle = "rgba(95,227,224,.14)"; c.fillRect(270, y - 32, 400, 38); c.fillStyle = d > 0.05 ? C.red : C.teal; c.fillRect(270, y - 32, 400 * f, 38); T(c, r[0], 40, y, 38, "#CFF3F4", { mono: true }); T(c, `$${fmt(left)}`, w - 40, y, 42, d > 0.05 ? C.red : "#fff", { mono: true, al: "right", w: 700 }); } } },
]; };
