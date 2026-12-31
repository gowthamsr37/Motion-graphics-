import { continueRender, delayRender, staticFile, cancelRender } from "remotion";
const F = [...["500", "600", "700", "800"].map((w) => ["Inter", `inter-latin-${w}-normal.woff2`, w]), ...["500", "700"].map((w) => ["JetBrains Mono", `jetbrains-mono-latin-${w}-normal.woff2`, w]), ["Permanent Marker", "permanent-marker-latin-400-normal.woff2", "400"]];
const h = delayRender("fonts");
export const FONTS = Promise.all(F.map(async ([n, f, weight]) => { const x = new FontFace(n, `url(${staticFile("fonts/" + f)})`, { weight }); await x.load(); document.fonts.add(x); })).then(() => continueRender(h)).catch(cancelRender);
