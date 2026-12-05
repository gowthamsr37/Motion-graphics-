// Standard deviation: practical explainer. Hook: two batters both average 50 (A: 48 52 49 51 50, B: 0 100 5 95 50).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
import { PollHint } from "../components/Quiz";
import { Panel, Pill, Pop, Txt } from "../components/D2";
import { ease } from "../components/Motion";
import { alpha, glowText, theme } from "../theme";
import { useScene } from "../timing";

const C = theme.colors;
const F = theme.fonts.display;

const Stamp: React.FC<{ at: number; text: string; x?: number; y: number; c?: string; size?: number }> = ({ at, text, x = 540, y, c = C.red, size = 90 }) => {
  const frame = useCurrentFrame();
  const p = ease(frame, [at - 3, at + 4], [0, 1]);
  if (frame < at - 3) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(-8deg) scale(${2 - p})`, opacity: p, padding: "12px 40px", border: `8px solid ${c}`, borderRadius: 20, fontFamily: F, fontWeight: 800, fontSize: size, color: c, background: "rgba(10,14,40,0.9)", textShadow: glowText(c, 0.5), whiteSpace: "nowrap", zIndex: 5 }}>{text}</div>;
};
const Head: React.FC<{ tag: string; c: string; t: React.ReactNode }> = ({ tag, c, t }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ padding: "8px 22px", borderRadius: 999, background: c, fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 24, letterSpacing: "0.16em", color: C.ink }}>{tag}</div>
    <Txt size={54} style={{ textAlign: "center" }}>{t}</Txt>
  </div>
);
const Formula: React.FC<{ lhs: string; top: string; bot: string; c: string }> = ({ lhs, top, bot, c }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: F, fontWeight: 800, color: C.text }}>
    <div style={{ fontSize: 64, color: c, textShadow: glowText(c, 0.4) }}>{lhs} =</div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ fontSize: 50, padding: "0 16px 10px" }}>{top}</div>
      <div style={{ alignSelf: "stretch", height: 6, borderRadius: 3, background: C.text }} />
      <div style={{ fontSize: 50, padding: "10px 16px 0" }}>{bot}</div>
    </div>
  </div>
);
const Chip: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 38 }) => (
  <div style={{ padding: "12px 24px", borderRadius: 16, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);


const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);
// x̄ / ȳ drawn with a real bar (the combining macron renders badly in the display font)
const Bar: React.FC<{ ch: string }> = ({ ch }) => (
  <span style={{ position: "relative", display: "inline-block", padding: "0 0.04em" }}>
    <span style={{ position: "absolute", left: "0.06em", right: "0.06em", top: "0.08em", height: "0.08em", borderRadius: "0.04em", background: "currentColor" }} />
    {ch}
  </span>
);
const XB: React.FC = () => <Bar ch="x" />;
const YB: React.FC = () => <Bar ch="y" />;
const A = [48, 52, 49, 51, 50];
const B = [0, 100, 5, 95, 50];
const AC = C.cyan, BC = C.orange;
const fm = (v: number) => (v < 0 ? `−${Math.abs(v)}` : `${v}`);
// a 0–100 run strip with the scores as dots, the average line and an optional ± band
const Strip: React.FC<{ v: number[]; c: string; at: number; band?: number; bandAt?: number; w?: number; label?: string }> = ({ v, c, at, band, bandAt = 1e9, w = 860, label }) => {
  const frame = useCurrentFrame();
  const X = (r: number) => 30 + (r / 100) * (w - 60);
  const bp = ease(frame, [bandAt - 2, bandAt + 14], [0, 1]);
  return (
    <svg width={w} height={150} viewBox={`0 0 ${w} 150`}>
      {band !== undefined ? <rect x={X(50 - band * bp)} y={30} width={X(50 + band * bp) - X(50 - band * bp)} height={70} rx={14} fill={alpha(c, 0.22)} stroke={c} strokeWidth={2} opacity={bp} /> : null}
      <line x1={X(0)} y1={65} x2={X(100)} y2={65} stroke={alpha(C.text, 0.4)} strokeWidth={4} />
      <line x1={X(50)} y1={20} x2={X(50)} y2={110} stroke={C.yellow} strokeWidth={4} strokeDasharray="8 6" />
      {[0, 50, 100].map((t) => <text key={t} x={X(t)} y={140} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={t === 50 ? C.yellow : C.dim}>{t}</text>)}
      {v.map((r, i) => { const p = ease(frame, [at + i * 6, at + i * 6 + 6], [0, 1]); return <circle key={i} cx={X(r)} cy={65} r={15 * p} fill={c} stroke="#fff" strokeWidth={2} />; })}
      {label ? <text x={w - 30} y={22} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={28} fill={c} opacity={bp}>{label}</text> : null}
    </svg>
  );
};
// a small calculation table: rows reveal per column on their cues, with a footer total
const CalcTable: React.FC<{ v: number[]; c: string; colAt: number[]; totAt: number; total: string }> = ({ v, c, colAt, totAt, total }) => {
  const frame = useCurrentFrame();
  const cols = [
    { h: "score", f: (x: number) => `${x}`, col: c },
    { h: "− 50", f: (x: number) => fm(x - 50), col: C.text },
    { h: "squared", f: (x: number) => `${(x - 50) ** 2}`, col: C.green },
  ];
  const W = [240, 240, 300];
  return (
    <div style={{ padding: "18px 20px", borderRadius: 26, background: "rgba(14,24,64,0.92)", border: `3px solid ${alpha(c, 0.6)}`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ display: "flex" }}>{cols.map((k, j) => <div key={k.h} style={{ width: W[j], textAlign: "center", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 26, color: C.dim, opacity: ease(frame, [colAt[j] - 6, colAt[j]], [0, 1]) }}>{k.h}</div>)}</div>
      {v.map((x, r) => (
        <div key={r} style={{ display: "flex", height: 72, alignItems: "center" }}>
          {cols.map((k, j) => { const p = ease(frame, [colAt[j] + r * 6 - 2, colAt[j] + r * 6 + 6], [0, 1]); return <div key={j} style={{ width: W[j], textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 46, color: k.col, opacity: p, transform: `scale(${0.7 + 0.3 * p})` }}>{k.f(x)}</div>; })}
        </div>
      ))}
      <div style={{ width: 760, height: 3, background: alpha(C.text, 0.15), margin: "6px 0" }} />
      <div style={{ display: "flex", alignItems: "center", height: 64, opacity: ease(frame, [totAt - 2, totAt + 8], [0, 1]) }}>
        <div style={{ width: W[0] + W[1], textAlign: "right", paddingRight: 20, boxSizing: "border-box", fontFamily: theme.fonts.body, fontWeight: 800, fontSize: 28, color: C.dim }}>TOTAL</div>
        <div style={{ width: W[2], textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 52, color: C.green }}>{total}</div>
      </div>
    </div>
  );
};
const Bell: React.FC<{ s1At: number; s2At: number; out?: number; outAt?: number; w?: number }> = ({ s1At, s2At, outAt = 1e9, w = 900 }) => {
  const frame = useCurrentFrame();
  const X = (z: number) => w / 2 + z * 120;
  const Yb = (z: number) => 330 - 270 * Math.exp(-z * z / 2);
  const area = (a: number, b: number) => `M${X(a)} 330 ` + Array.from({ length: 41 }, (_, i) => { const z = a + ((b - a) * i) / 40; return `L${X(z)} ${Yb(z)}`; }).join(" ") + ` L${X(b)} 330 Z`;
  const curve = Array.from({ length: 81 }, (_, i) => { const z = -3.6 + (7.2 * i) / 80; return `${i ? "L" : "M"}${X(z)} ${Yb(z)}`; }).join(" ");
  return (
    <svg width={w} height={400} viewBox={`0 0 ${w} 400`}>
      <path d={area(-2, 2)} fill={alpha(C.violet, 0.3)} opacity={ease(frame, [s2At - 2, s2At + 10], [0, 1])} />
      <path d={area(-1, 1)} fill={alpha(C.green, 0.45)} opacity={ease(frame, [s1At - 2, s1At + 10], [0, 1])} />
      <path d={curve} stroke={C.text} strokeWidth={5} fill="none" />
      <line x1={20} y1={330} x2={w - 20} y2={330} stroke={alpha(C.text, 0.5)} strokeWidth={3} />
      {[-3, -2, -1, 0, 1, 2, 3].map((z) => <text key={z} x={X(z)} y={370} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={24} fill={C.dim}>{z === 0 ? "avg" : `${z > 0 ? "+" : "−"}${Math.abs(z)}σ`}</text>)}
      <g opacity={ease(frame, [s1At, s1At + 10], [0, 1])}><text x={X(0)} y={200} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={C.text}>68%</text></g>
      <g opacity={ease(frame, [s2At, s2At + 10], [0, 1])}><text x={X(1.55)} y={300} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.violet}>95%</text><text x={X(-1.55)} y={300} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill={C.violet}>95%</text></g>
      <g opacity={ease(frame, [outAt - 2, outAt + 8], [0, 1])}><circle cx={X(3.3)} cy={318} r={16} fill={C.red} /><text x={X(3.3)} y={290} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={28} fill={C.red}>outlier!</text></g>
    </svg>
  );
};

// SCENE 1 — HOOK: two batters, both average 50 → their scores → same average, different players → STANDARD DEVIATION
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const SA = s.cueS(1, "A"), SB = s.cueS(1, "B");
  const T = s.sent(2).from;
  const card = (n: string, c: string, v: number[], at: number) => (
    <Panel w={1000} h={300} color={c} style={{ gap: 6 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}><span style={{ fontSize: 50 }}>🏏</span><Txt size={44} color={c}>{n}</Txt><div style={{ padding: "6px 18px", borderRadius: 999, background: alpha(C.yellow, 0.2), border: `2px solid ${C.yellow}` }}><Txt size={30} color={C.yellow}>avg 50</Txt></div></div>
      <div style={{ display: "flex", gap: 14, opacity: ease(frame, [at - 2, at + 6], [0, 1]) }}>{v.map((x, i) => <div key={i} style={{ minWidth: 80, padding: "4px 10px", borderRadius: 12, background: alpha(c, 0.2), textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 36, color: C.text, opacity: ease(frame, [at + i * 5, at + i * 5 + 5], [0, 1]) }}>{x}</div>)}</div>
      <Strip v={v} c={c} at={at} w={900} />
    </Panel>
  );
  return (
    <AbsoluteFill>
      <Pop x={540} y={210} at={-30}>
        <Pill color={C.red} size={32} solid>🏆 WORLD CUP FINAL: WHO DO YOU PICK?</Pill>
      </Pop>
      <Pop x={540} y={480} at={-30}>{card("Batter A", AC, A, SA)}</Pop>
      <Pop x={540} y={820} at={-30}>{card("Batter B", BC, B, SB)}</Pop>
      <Pop x={540} y={1060} at={T - 4}>
        <Txt size={46}>same average · <span style={{ color: C.red }}>totally different players</span></Txt>
      </Pop>
      <Pop x={540} y={1180} at={s.cueS(2, "standard") - 4}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 84, color: C.green, textShadow: glowText(C.green, 0.6), whiteSpace: "nowrap" }}>STANDARD DEVIATION</div>
      </Pop>
      <Pop x={540} y={1300} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={32}>
          <Bookmark size={32} color={C.green} />
          SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 2 — WHAT IT IS: spread around the average → small band (consistent) vs big band (all over the place)
export const S2: React.FC = () => {
  const s = useScene("s2");
  const Sm = s.cueS(1, "Small"), Bg = s.cueS(1, "Big");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="WHAT IS IT?" c={C.cyan} t={<>how <span style={{ color: C.cyan }}>spread out</span> are the values?</>} />
      </Pop>
      <Pop x={540} y={540} at={4}>
        <Panel w={1000} h={260} color={AC} style={{ gap: 4 }}>
          <Txt size={34} color={AC}>Batter A</Txt>
          <Strip v={A} c={AC} at={6} band={3} bandAt={Sm} w={900} label="small SD = consistent ✓" />
        </Panel>
      </Pop>
      <Pop x={540} y={860} at={10}>
        <Panel w={1000} h={260} color={BC} style={{ gap: 4 }}>
          <Txt size={34} color={BC}>Batter B</Txt>
          <Strip v={B} c={BC} at={12} band={45} bandAt={Bg} w={900} label="big SD = all over the place" />
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 3 — THE FORMULA: σ = √( Σ(x − x̄)² / n ) with the 4 steps lighting up
export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s3");
  const ST = [
    { t: "distance from the average", w: "distance", f: "x − x̄", c: C.cyan },
    { t: "square it", w: "Square", f: "( )²", c: C.orange },
    { t: "average of the squares", w: "those", f: "÷ n", c: C.green },
    { t: "square root", w: "root.", f: "√", c: C.violet },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE FORMULA" c={C.yellow} t={<>4 simple <span style={{ color: C.yellow }}>steps</span></>} />
      </Pop>
      <Pop x={540} y={470} at={4}>
        <Panel w={1000} h={240} color={C.yellow} style={{ flexDirection: "row", gap: 24 }}>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 80, color: C.yellow }}>σ =</span>
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 70, color: C.text }}>√</span>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", borderTop: `6px solid ${C.text}`, paddingTop: 6 }}>
            <span style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: C.text }}>Σ(x − <XB />)²</span>
            <div style={{ width: 300, height: 6, borderRadius: 3, background: C.text, margin: "6px 0" }} />
            <span style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: C.text }}>n</span>
          </div>
        </Panel>
      </Pop>
      {ST.map((x, i) => {
        const at = s.cueS(0, x.w);
        const p = ease(frame, [at - 4, at + 6], [0, 1]);
        return (
          <div key={x.t} style={{ position: "absolute", left: 40, top: 640 + i * 140, width: 1000, height: 120, boxSizing: "border-box", borderRadius: 22, background: alpha(x.c, 0.12 + 0.12 * p), border: `3px solid ${alpha(x.c, 0.3 + 0.7 * p)}`, display: "flex", alignItems: "center", gap: 24, padding: "0 28px", opacity: 0.25 + 0.75 * p, transform: `scale(${0.96 + 0.04 * p})` }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, background: x.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 36, color: C.ink }}>{i + 1}</div>
            <Txt size={40}>{x.t}</Txt>
            <div style={{ marginLeft: "auto", fontFamily: F, fontWeight: 800, fontSize: 44, color: x.c }}>{x.f === "x − x̄" ? <>x − <XB /></> : x.f}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// SCENE 4 — BATTER A, step by step in a table → total 10 → variance 10/5 = 2 → σ = √2 = 1.4
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s4");
  const V = s.cueS(3, "2."), R = s.cueS(3, "1.4.");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="CALCULATE · BATTER A" c={AC} t={<>average = <span style={{ color: C.yellow }}>50</span></>} />
      </Pop>
      <Pop x={540} y={640} at={2}>
        <CalcTable v={A} c={AC} colAt={[s.cueS(0, "Scores:"), s.sent(1).from + 10, s.sent(2).from + 10]} totAt={s.cueS(2, "10.") - 4} total="10" />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1030, display: "flex", justifyContent: "center", gap: 24 }}>
        <div style={{ opacity: ease(frame, [V - 6, V + 4], [0, 1]) }}><Panel w={470} h={170} color={C.violet} style={{ gap: 4 }}><Txt size={28} font="body" color={C.dim}>variance</Txt><Txt size={52}>10 ÷ 5 = <span style={{ color: C.violet }}>2</span></Txt></Panel></div>
        <div style={{ opacity: ease(frame, [R - 6, R + 4], [0, 1]) }}><Panel w={470} h={170} color={AC} style={{ gap: 4 }}><Txt size={28} font="body" color={C.dim}>standard deviation</Txt><Txt size={52}>√2 = <span style={{ color: AC }}>1.4</span></Txt></Panel></div>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 5 — BATTER B, same table → total 9,050 → variance 1,810 → σ = 42.5
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s5");
  const T = s.cueS(1, "9,050."), V = s.cueS(1, "1,810."), R = s.cueS(1, "42.5.");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="CALCULATE · BATTER B" c={BC} t={<>same steps, same average <span style={{ color: C.yellow }}>50</span></>} />
      </Pop>
      <Pop x={540} y={640} at={2}>
        <CalcTable v={B} c={BC} colAt={[-100, s.cueS(0, "Distances:"), s.sent(1).from]} totAt={T - 4} total="9,050" />
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1030, display: "flex", justifyContent: "center", gap: 24 }}>
        <div style={{ opacity: ease(frame, [V - 6, V + 4], [0, 1]) }}><Panel w={470} h={170} color={C.violet} style={{ gap: 4 }}><Txt size={28} font="body" color={C.dim}>variance</Txt><Txt size={48}>9,050 ÷ 5 = <span style={{ color: C.violet }}>1,810</span></Txt></Panel></div>
        <div style={{ opacity: ease(frame, [R - 6, R + 4], [0, 1]) }}><Panel w={470} h={170} color={BC} style={{ gap: 4 }}><Txt size={28} font="body" color={C.dim}>standard deviation</Txt><Txt size={52}>√1,810 = <span style={{ color: BC }}>42.5</span></Txt></Panel></div>
      </div>
    </AbsoluteFill>
  );
};

// SCENE 6 — THE VERDICT: 50 ± 1.4 vs 50 ± 42.5 → pick the consistent one 🏆
export const S6: React.FC = () => {
  const s = useScene("s6");
  const P = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE VERDICT" c={C.green} t={<>the average <span style={{ color: C.red }}>hid</span> the real story</>} />
      </Pop>
      <Pop x={540} y={540} at={s.cueS(0, "A") - 4}>
        <Panel w={1000} h={280} color={AC} style={{ gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Txt size={40} color={AC}>Batter A</Txt><Txt size={56}>50 <span style={{ color: AC }}>± 1.4</span></Txt>{null}</div>
          <Strip v={A} c={AC} at={-100} band={1.4} bandAt={s.cueS(0, "A")} w={900} />
        </Panel>
      </Pop>
      <Pop x={540} y={870} at={s.cueS(0, "B") - 4}>
        <Panel w={1000} h={280} color={BC} style={{ gap: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Txt size={40} color={BC}>Batter B</Txt><Txt size={56}>50 <span style={{ color: BC }}>± 42.5</span></Txt></div>
          <Strip v={B} c={BC} at={-100} band={42.5} bandAt={s.cueS(0, "B")} w={900} />
        </Panel>
      </Pop>
      <Pop x={540} y={1110} at={P - 4}>
        <Pill color={C.green} size={40} solid>🏆 PICK BATTER A: CONSISTENT</Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 7 — EVERYDAY: stocks · food delivery · bottling plant (good vs bad standard deviation)
export const S7: React.FC = () => {
  const s = useScene("s7");
  const E = [
    { i: "📈", t: "two funds, both 10% avg", g: "± 2%", b: "± 25%", gl: "safer", bl: "riskier", c: C.green },
    { i: "🛵", t: "food delivery, 30 min avg", g: "± 2 min", b: "± 15 min", gl: "reliable", bl: "unpredictable", c: C.cyan },
    { i: "🍶", t: "bottle fill, 500 ml", g: "± 1 ml", b: "± 30 ml", gl: "quality", bl: "angry customers", c: C.yellow },
  ];
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="IN REAL LIFE" c={C.yellow} t={<>standard deviation is <span style={{ color: C.yellow }}>everywhere</span></>} />
      </Pop>
      {E.map((e, i) => (
        <Pop key={e.t} x={540} y={470 + i * 240} at={s.sent(i + 1).from - 4}>
          <div style={{ width: 1000, height: 210, boxSizing: "border-box", borderRadius: 26, background: "rgba(14,24,64,0.9)", border: `3px solid ${alpha(e.c, 0.6)}`, display: "flex", alignItems: "center", gap: 20, padding: "0 26px" }}>
            <span style={{ fontSize: 70 }}>{e.i}</span>
            <div style={{ flex: 1 }}>
              <Txt size={34}>{e.t}</Txt>
              <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
                <div style={{ padding: "8px 16px", borderRadius: 14, background: alpha(C.green, 0.2), border: `2px solid ${C.green}` }}><Txt size={30} color={C.green}>{e.g} ✓ {e.gl}</Txt></div>
                <div style={{ padding: "8px 16px", borderRadius: 14, background: alpha(C.red, 0.2), border: `2px solid ${C.red}` }}><Txt size={30} color={C.red}>{e.b} ✗ {e.bl}</Txt></div>
              </div>
            </div>
          </div>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// SCENE 8 — THE 68–95 RULE: bell curve with ±1σ (68%) and ±2σ (95%); delivery 30 ± 2 → 68% between 28 and 32
export const S8: React.FC = () => {
  const s = useScene("s8");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="THE 68–95 RULE" c={C.violet} t={<>for <span style={{ color: C.violet }}>bell-shaped</span> data</>} />
      </Pop>
      <Pop x={540} y={620} at={4}>
        <Panel w={1000} h={480} color={C.violet}>
          <Bell s1At={s.cueS(1, "68%")} s2At={s.cueS(1, "95%")} />
        </Panel>
      </Pop>
      <Pop x={540} y={1010} at={s.sent(2).from - 4}>
        <Panel w={1000} h={200} color={C.cyan} style={{ gap: 8 }}>
          <Txt size={34}>🛵 delivery: 30 ± 2 minutes</Txt>
          <Txt size={44}><span style={{ color: C.green }}>68%</span> arrive between <span style={{ color: C.cyan }}>28 and 32</span> min</Txt>
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — IN ML: standardization z = (x − avg) / σ · outliers beyond 3σ
export const S9: React.FC = () => {
  const s = useScene("s9");
  return (
    <AbsoluteFill>
      <Pop x={540} y={240} at={0}>
        <Head tag="IN MACHINE LEARNING" c={C.green} t={<>two everyday <span style={{ color: C.green }}>uses</span></>} />
      </Pop>
      <Pop x={540} y={470} at={s.cueS(0, "standardization:") - 4}>
        <Panel w={1000} h={200} color={C.green} style={{ gap: 6 }}>
          <Txt size={30} font="body" color={C.dim}>① standardization</Txt>
          <Txt size={56}>z = (x − average) ÷ <span style={{ color: C.green }}>σ</span></Txt>
        </Panel>
      </Pop>
      <Pop x={540} y={870} at={s.sent(1).from - 4}>
        <Panel w={1000} h={500} color={C.red} style={{ gap: 4 }}>
          <Txt size={30} font="body" color={C.dim}>② outliers: beyond 3σ = suspicious</Txt>
          <Bell s1At={-100} s2At={-100} outAt={s.cueS(1, "three")} />
        </Panel>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 10 — SUMMARY (save): average = the centre · standard deviation = how much you can trust it
export const S10: React.FC = () => {
  const s = useScene("s10");
  return (
    <AbsoluteFill>
      <Pop x={540} y={250} at={0}>
        <Txt size={56} color={C.yellow} glow>REMEMBER THIS</Txt>
      </Pop>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={s.cueS(0, "average") - 4}><Panel w={480} h={400} color={C.yellow} style={{ gap: 14 }}><div style={{ fontSize: 90 }}>🎯</div><Txt size={44} color={C.yellow}>AVERAGE</Txt><Txt size={34} font="body">tells you the centre</Txt></Panel></Side>
        <Side at={s.cueS(0, "Standard") - 4}><Panel w={480} h={400} color={C.green} style={{ gap: 14 }}><div style={{ fontSize: 90 }}>📏</div><Txt size={40} color={C.green}>STANDARD DEV.</Txt><Txt size={34} font="body" style={{ textAlign: "center", whiteSpace: "normal", width: 420 }}>how much you can trust it</Txt></Panel></Side>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, display: "flex", justifyContent: "center", gap: 26 }}>
        <Side at={s.cueS(1, "Small") - 4}><Chip t="small = consistent ✓" c={C.green} size={40} /></Side>
        <Side at={s.cueS(1, "Big") - 4}><Chip t="big = unpredictable ✗" c={C.red} size={40} /></Side>
      </div>
      <Pop x={540} y={1050} at={s.cueS(1, "Save") - 4}>
        <Pill color={C.green} size={34}>
          <Bookmark size={34} color={C.green} />
          SAVE THIS
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 11 — END CARD
export const S11: React.FC = () => {
  const s = useScene("s11");
  const FOL = s.sent(0).from;
  return (
    <AbsoluteFill>
      <Cta FOL={FOL} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "simple!")}
        chips={[{ l: "A: 50 ± 1.4", c: AC }, { l: "B: 50 ± 42.5", c: BC }]} />
    </AbsoluteFill>
  );
};
