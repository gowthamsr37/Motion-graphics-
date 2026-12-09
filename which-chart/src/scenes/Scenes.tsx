// Data Science Made Simple: which chart should you use? Cheat sheet at frame 0, one chart per scene, the one-question rule.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bookmark } from "../components/Guide";
import { Cta } from "../components/Cta";
import { Panel, Pill, Pop, Txt } from "../components/D2";
import { ease } from "../components/Motion";
import { alpha, glowText, theme } from "../theme";
import { SceneId, useScene } from "../timing";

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
const Chip: React.FC<{ t: string; c: string; size?: number }> = ({ t, c, size = 38 }) => (
  <div style={{ padding: "12px 24px", borderRadius: 16, background: alpha(c, 0.2), border: `4px solid ${c}`, fontFamily: F, fontWeight: 800, fontSize: size, color: C.text, whiteSpace: "nowrap" }}>{t}</div>
);


const Side: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Pop x={0} y={0} at={at} anchor="left" style={{ position: "relative", transform: "none" }}>{children}</Pop>
);

// ---------- the six charts, each drawn in a 200×120 box and revealed by p (0..1) ----------
type CP = { p: number; c: string; labels?: boolean };
const AX: React.FC<{ c?: string }> = ({ c = alpha(C.text, 0.4) }) => <><line x1={14} y1={108} x2={194} y2={108} stroke={c} strokeWidth={2} /><line x1={14} y1={108} x2={14} y2={8} stroke={c} strokeWidth={2} /></>;
const lab = (x: number, y: number, t: string, c = C.dim) => <text x={x} y={y} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={9} fill={c}>{t}</text>;
const BarC: React.FC<CP> = ({ p, c, labels }) => { const v = [62, 88, 45]; const n = ["BLR", "MUM", "DEL"]; return <><AX />{v.map((h, i) => <g key={i}><rect x={34 + i * 54} y={108 - h * p} width={36} height={h * p} rx={4} fill={i === 1 ? c : alpha(c, 0.55)} />{labels && lab(52 + i * 54, 118, n[i])}</g>)}</>; };
const LineC: React.FC<CP> = ({ p, c, labels }) => { const v = [90, 80, 84, 66, 58, 40, 30, 18]; const pts = v.map((y, i) => [22 + i * 24, y]); const k = Math.max(1, Math.ceil(pts.length * p)); return <><AX /><path d={pts.slice(0, k).map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ")} stroke={c} strokeWidth={4} fill="none" strokeLinejoin="round" />{pts.slice(0, k).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} fill={c} />)}{labels && ["J", "F", "M", "A", "M", "J", "J", "A"].map((m, i) => <g key={i}>{lab(22 + i * 24, 118, m)}</g>)}</>; };
const SC_PTS = Array.from({ length: 16 }, (_, i) => [24 + i * 10.5, 98 - i * 5 + Math.sin(i * 2.7) * 12]);
const ScatC: React.FC<CP> = ({ p, c, labels }) => <><AX />{SC_PTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={c} opacity={p * 16 > i ? 1 : 0} />)}<line x1={22} y1={100} x2={22 + 170 * Math.max(0, p - 0.6) / 0.4} y2={100 - 80 * Math.max(0, p - 0.6) / 0.4} stroke={C.yellow} strokeWidth={2.5} strokeDasharray="5 4" />{labels && <>{lab(110, 118, "study hours →")}<text x={8} y={60} transform="rotate(-90 8 60)" textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={9} fill={C.dim}>marks →</text></>}</>;
const HistC: React.FC<CP> = ({ p, c, labels }) => { const v = [10, 24, 46, 74, 92, 70, 44, 22, 9]; return <><AX />{v.map((h, i) => <rect key={i} x={20 + i * 19} y={108 - h * p} width={19} height={h * p} fill={c} stroke={C.bg} strokeWidth={0.8} />)}{labels && <>{lab(30, 118, "0")}{lab(105, 118, "marks")}{lab(185, 118, "100")}</>}</>; };
const BoxC: React.FC<CP> = ({ p, c, labels }) => { const box = (y: number, a: number, q1: number, m: number, q3: number, b: number, out: number[], col: string, n: string) => <g opacity={Math.min(1, p * 2)}><line x1={a} y1={y} x2={b} y2={y} stroke={col} strokeWidth={2.5} /><line x1={a} y1={y - 9} x2={a} y2={y + 9} stroke={col} strokeWidth={2.5} /><line x1={b} y1={y - 9} x2={b} y2={y + 9} stroke={col} strokeWidth={2.5} /><rect x={q1} y={y - 16} width={q3 - q1} height={32} rx={4} fill={alpha(col, 0.3)} stroke={col} strokeWidth={2.5} /><line x1={m} y1={y - 16} x2={m} y2={y + 16} stroke="#fff" strokeWidth={3} />{out.map((o, i) => <circle key={i} cx={o} cy={y} r={5} fill={C.red} opacity={p > 0.6 ? 1 : 0} />)}{labels && lab(14, y + 3, n)}</g>; return <>{box(36, 34, 60, 78, 98, 126, [176], c, "A")}{box(84, 44, 74, 96, 116, 146, [], C.violet, "B")}</>; };
const PieC: React.FC<CP> = ({ p, c, labels }) => { const parts = [[0.45, c, "rent"], [0.3, C.green, "food"], [0.25, C.violet, "savings"]] as const; let a0 = -Math.PI / 2; const R = 50, cx = 104, cy = 60; return <>{parts.map(([f, col, n], i) => { const a1 = a0 + f * 2 * Math.PI * p; const lg = a1 - a0 > Math.PI ? 1 : 0; const d = `M${cx} ${cy} L${cx + R * Math.cos(a0)} ${cy + R * Math.sin(a0)} A${R} ${R} 0 ${lg} 1 ${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} Z`; const mid = (a0 + a1) / 2; const el = <g key={i}><path d={d} fill={col} stroke={C.bg} strokeWidth={1.5} />{labels && p > 0.9 && <text x={cx + 32 * Math.cos(mid)} y={cy + 32 * Math.sin(mid) + 3} textAnchor="middle" fontFamily={theme.fonts.body} fontWeight={800} fontSize={8} fill={C.ink}>{n}</text>}</g>; a0 = a1; return el; })}</>; };

const CH = [
  { k: "BAR", use: "compare categories", c: C.cyan, Ch: BarC, w: "compare" },
  { k: "LINE", use: "trend over time", c: C.green, Ch: LineC, w: "trend" },
  { k: "SCATTER", use: "relationship", c: C.yellow, Ch: ScatC, w: "relationship" },
  { k: "HISTOGRAM", use: "distribution", c: C.orange, Ch: HistC, w: "distribution" },
  { k: "BOX PLOT", use: "spread + outliers", c: C.violet, Ch: BoxC, w: "outliers" },
  { k: "PIE", use: "parts of a whole", c: C.red, Ch: PieC, w: "parts" },
];
export const Mini: React.FC<{ i: number; w: number; h: number; p: number; labels?: boolean }> = ({ i, w, h, p, labels }) => { const { Ch, c } = CH[i]; return <svg width={w} height={h} viewBox="0 0 200 124"><Ch p={p} c={c} labels={labels} /></svg>; };

// SCENE 1 — HOOK: the full cheat sheet builds card by card within 3 s
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s1");
  const T2 = s.sent(1).from;
  return (
    <AbsoluteFill>
      <Pop x={540} y={190} at={-30}>
        <Pill color={C.cyan} size={30} solid>📊 DATA SCIENCE MADE SIMPLE</Pill>
      </Pop>
      <Pop x={540} y={300} at={-30}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 70, color: C.text, whiteSpace: "nowrap" }}>Which <span style={{ color: C.yellow, textShadow: glowText(C.yellow, 0.5) }}>chart</span> should you use?</div>
      </Pop>
      <div style={{ position: "absolute", left: 50, right: 50, top: 400, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {CH.map((m, i) => {
          const at = -30 + i * 18;
          const p = ease(frame, [at, at + 10], [0, 1]);
          const cp = ease(frame, [at + 4, at + 26], [0, 1]);
          return (
            <div key={m.k} style={{ opacity: p, transform: `scale(${0.85 + 0.15 * p})`, height: 250, borderRadius: 26, background: alpha(m.c, 0.14), border: `4px solid ${m.c}`, boxShadow: `0 0 22px ${alpha(m.c, 0.3)}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
              <Mini i={i} w={230} h={130} p={cp} />
              <span style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: m.c }}>{m.k}</span>
              <Txt size={28} font="body">{m.use}</Txt>
            </div>
          );
        })}
      </div>
      <Pop x={540} y={1250} at={T2 - 4} out={s.cueS(2, "Save") - 6}>
        <Pill color={C.red} size={34} solid>MOST PEOPLE PICK THE WRONG ONE 😬</Pill>
      </Pop>
      <Pop x={540} y={1250} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={36}>
          <Bookmark size={36} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// one chart per scene: name · use it to · big labelled chart · example · tip
const ChartScene: React.FC<{ id: SceneId; i: number; ex: React.ReactNode; tip: React.ReactNode; bad?: boolean }> = ({ id, i, ex, tip }) => {
  const frame = useCurrentFrame();
  const s = useScene(id);
  const m = CH[i];
  const p = ease(frame, [s.sent(1).from - 6, s.sent(1).from + 40], [0, 1]);
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag={`${i + 1} / 6 · ${m.k}`} c={m.c} t={<>use it to: <span style={{ color: m.c }}>{m.use}</span></>} />
      </Pop>
      <Pop x={540} y={690} at={4}>
        <Panel w={1000} h={600} color={m.c}><Mini i={i} w={900} h={540} p={p} labels /></Panel>
      </Pop>
      <Pop x={540} y={1060} at={s.sent(1).from - 4}>
        <Txt size={40}>{ex}</Txt>
      </Pop>
      <Pop x={540} y={1160} at={s.sent(2).from - 4}>
        <Pill color={m.c} size={32} solid>{tip}</Pill>
      </Pop>
    </AbsoluteFill>
  );
};
export const S2: React.FC = () => <ChartScene id="s2" i={0} ex={<>🏙️ sales: Bangalore · <span style={{ color: C.cyan }}>Mumbai wins</span> · Delhi</>} tip="💡 START THE AXIS AT ZERO" />;
export const S3: React.FC = () => <ChartScene id="s3" i={1} ex={<>📱 app users, <span style={{ color: C.green }}>month after month</span></>} tip="💡 TIME GOES ON THE X AXIS" />;
export const S4: React.FC = () => <ChartScene id="s4" i={2} ex={<>📚 study hours vs marks: <span style={{ color: C.yellow }}>more hours, higher marks</span></>} tip="💡 FIRST CHART FOR CORRELATION" />;
export const S5: React.FC = () => <ChartScene id="s5" i={3} ex={<>🎓 marks of a whole class: <span style={{ color: C.orange }}>where most sit</span></>} tip="💡 BARS TOUCH: CONTINUOUS NUMBERS" />;
export const S6: React.FC = () => <ChartScene id="s6" i={4} ex={<>💼 salaries, team A vs B · <span style={{ color: C.red }}>● = outlier</span></>} tip="💡 BOX = THE MIDDLE HALF" />;
export const S7: React.FC = () => <ChartScene id="s7" i={5} ex={<>💰 your salary: rent · food · savings</>} tip="⚠️ FEW SLICES ONLY · 10 SLICES → BAR CHART" />;

// SCENE 8 — THE RULE: ask "what do I want to show?"
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useScene("s8");
  return (
    <AbsoluteFill>
      <Pop x={540} y={230} at={0}>
        <Head tag="THE ONE-QUESTION RULE" c={C.yellow} t={<>what do I want to <span style={{ color: C.yellow }}>show?</span> 🤔</>} />
      </Pop>
      <div style={{ position: "absolute", left: 60, right: 60, top: 380, display: "flex", flexDirection: "column", gap: 16 }}>
        {CH.map((m, i) => {
          let at = s.sent(1).from + i * 30;
          try { at = s.cueS(1, m.w); } catch { /* keep */ }
          const p = ease(frame, [at - 4, at + 6], [0, 1]);
          return (
            <div key={m.k} style={{ display: "flex", alignItems: "center", gap: 24, padding: "8px 26px", borderRadius: 22, background: alpha(m.c, 0.08 + 0.1 * p), border: `3px solid ${alpha(m.c, 0.25 + 0.75 * p)}`, opacity: 0.3 + 0.7 * p, transform: `scale(${0.97 + 0.03 * p})` }}>
              <div style={{ width: 400 }}><Txt size={40} font="body" style={{ textAlign: "left" }}>{m.use}</Txt></div>
              <Txt size={44} color={C.dim}>→</Txt>
              <Mini i={i} w={150} h={92} p={p} />
              <Txt size={44} color={m.c}>{m.k}</Txt>
            </div>
          );
        })}
      </div>
      <Pop x={540} y={1270} at={s.cueS(2, "Save") - 4}>
        <Pill color={C.green} size={34}>
          <Bookmark size={34} color={C.green} />
          SAVE THIS CHEAT SHEET
        </Pill>
      </Pop>
    </AbsoluteFill>
  );
};

// SCENE 9 — END CARD
export const S9: React.FC = () => {
  const s = useScene("s9");
  return (
    <AbsoluteFill>
      <Cta FOL={s.sent(0).from} FOLW={s.cueS(0, "follow")} DATAW={s.cueS(0, "more")} SIMPLE={s.cueS(0, "simple!")}
        chips={[{ l: "compare → bar", c: C.cyan }, { l: "trend → line", c: C.green }, { l: "outliers → box", c: C.violet }]} />
    </AbsoluteFill>
  );
};
