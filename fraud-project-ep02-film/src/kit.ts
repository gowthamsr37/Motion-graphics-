import TL from "./timeline.json";
export const C = { red: "#FF4B3E", amber: "#FFB454", teal: "#5FE3E0", mint: "#8CF5C0", text: "#EAF6F7", dim: "#7FA7AE", bar: "#2F6B75", ink: "#06202A" };
export const k = (t: number, a: number, d: number) => Math.min(1, Math.max(0, (t - a) / d)), io = (x: number) => x * x * (3 - 2 * x), out = (x: number) => 1 - Math.pow(1 - x, 4), mix = (a: number, b: number, x: number) => a + (b - a) * x;
export const seg = (key: string) => TL.segs.find((g) => g.key === key)!, A = (key: string) => seg(key).s;
/** time a word is spoken in a line (matches the start of the word, ignoring punctuation) */
export const at = (key: string, word: string) => { const w = seg(key).words.find((q) => q.w.toLowerCase().replace(/^[^a-z0-9$]+/, "").startsWith(word.toLowerCase())); if (!w) throw new Error(`${key}: no "${word}"`); return w.s; };
export const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
export type X = CanvasRenderingContext2D;
export const T = (c: X, s: string, x: number, y: number, size: number, col = C.text, o: { w?: number; mono?: boolean; hand?: boolean; al?: CanvasTextAlign; a?: number; ls?: number } = {}) => { c.save(); c.globalAlpha *= o.a ?? 1; c.fillStyle = col; c.textAlign = o.al ?? "left"; c.textBaseline = "alphabetic"; c.font = `${o.w ?? 600} ${size}px "${o.hand ? "Permanent Marker" : o.mono ? "JetBrains Mono" : "Inter"}"`; if (o.ls) (c as any).letterSpacing = `${o.ls}px`; c.fillText(s, x, y); c.restore(); };
export const glow = (c: X, col: string, blur: number, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = blur * 2; f(); c.restore(); };
