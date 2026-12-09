// The ML Interview Series cover template (user's chosen design, Nov 2026): deep navy-violet page; an outlined cyan
// "ML INTERVIEW SERIES" pill; "— QUESTION n —"; the question in 3 heavy lines (white / cyan / violet); a one-line answer
// teaser with a yellow highlight; a rounded panel holding a per-question explainer diagram; a divider; 3 benefit
// icons with yellow keywords. Each question passes its own `diagram` and `benefits`.
import React from "react";
import { AbsoluteFill } from "remotion";
import { theme } from "../theme";

export const IC = { cyan: "#22D3EE", violet: "#C084FC", yellow: "#FDE047", ink: "#FFFFFF", panel: "rgba(14,22,60,0.85)", line: "rgba(129,140,248,0.55)" };
const F = theme.fonts.display;
const B = theme.fonts.body;

export type BenefitIcon = "target" | "bars" | "shield" | "bolt" | "brain" | "check";
const BIcon: React.FC<{ n: BenefitIcon; c: string }> = ({ n, c }) => {
  const s = { fill: "none", stroke: c, strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const g: Record<BenefitIcon, React.ReactNode> = {
    target: <><circle cx={50} cy={54} r={34} {...s} /><circle cx={50} cy={54} r={20} {...s} /><circle cx={50} cy={54} r={6} fill={c} /><path d="M50 54 L84 20 M72 18 H86 V32" {...s} /></>,
    bars: <><rect x={14} y={58} width={16} height={30} rx={3} fill={c} /><rect x={40} y={44} width={16} height={44} rx={3} fill={c} /><rect x={66} y={28} width={16} height={60} rx={3} fill={c} /><path d="M14 40 L44 22 L60 30 L88 10 M76 10 H88 V22" {...s} /></>,
    shield: <><path d="M50 8 L84 20 V48 Q84 76 50 92 Q16 76 16 48 V20 Z" {...s} /><path d="M34 50 L46 62 L68 38" {...s} /></>,
    bolt: <path d="M56 6 L22 56 H48 L42 94 L80 40 H54 Z" {...s} />,
    brain: <><path d="M50 18 Q30 10 22 28 Q8 34 14 52 Q8 70 26 76 Q34 92 50 84 Q66 92 74 76 Q92 70 86 52 Q92 34 78 28 Q70 10 50 18 Z" {...s} /><path d="M50 18 V84" {...s} /></>,
    check: <><circle cx={50} cy={50} r={38} {...s} /><path d="M32 52 L45 65 L70 38" {...s} /></>,
  };
  return <svg width={110} height={110} viewBox="0 0 100 100" style={{ filter: `drop-shadow(0 0 10px ${c})` }}>{g[n]}</svg>;
};

export const InterviewCover: React.FC<{
  q?: number;
  series?: string;
  kicker?: string;
  lines: [string, React.ReactNode, React.ReactNode]; // white / cyan / violet
  sizes?: [number, number, number]; // font size per line (fit each line within ~960 px)
  sub: React.ReactNode; // one line; wrap the key words in <Hi>
  diagram: React.ReactNode; // inside a 900×~880 panel
  benefits: { a: string; b: string; i: BenefitIcon; c: string }[];
}> = ({ q, series = "ML INTERVIEW SERIES", kicker, lines, sizes = [112, 112, 112], sub, diagram, benefits }) => (
  <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 20%, #1B1E5E 0%, #0D1240 45%, #070A26 100%)", alignItems: "center", fontFamily: B, color: IC.ink }}>
    <div style={{ position: "absolute", left: -200, top: 300, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,211,238,0.14), transparent 65%)" }} />
    <div style={{ position: "absolute", right: -220, bottom: 200, width: 760, height: 760, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,132,252,0.16), transparent 65%)" }} />
    {/* series pill */}
    <div style={{ marginTop: 70, padding: "16px 64px", borderRadius: 999, border: `5px solid ${IC.cyan}`, boxShadow: `0 0 26px rgba(34,211,238,0.6), inset 0 0 14px rgba(34,211,238,0.3)`, fontFamily: F, fontWeight: 800, fontSize: 52, letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{series}</div>
    <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 30 }}>
      <div style={{ width: 90, height: 4, background: IC.violet, borderRadius: 2 }} />
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, letterSpacing: "0.04em", color: IC.cyan }}>{kicker ?? (q ? `QUESTION #${q}` : "INTERVIEW QUESTION")}</div>
      <div style={{ width: 90, height: 4, background: IC.violet, borderRadius: 2 }} />
    </div>
    {/* the question */}
    <div style={{ marginTop: 10, textAlign: "center", fontFamily: F, fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
      <div style={{ fontSize: sizes[0], color: IC.ink, textShadow: "0 6px 24px rgba(0,0,0,0.5)" }}>{lines[0]}</div>
      <div style={{ fontSize: sizes[1], color: IC.cyan, textShadow: "0 0 30px rgba(34,211,238,0.45)" }}>{lines[1]}</div>
      <div style={{ fontSize: sizes[2], color: IC.violet, textShadow: "0 0 30px rgba(192,132,252,0.45)" }}>{lines[2]}</div>
    </div>
    <div style={{ marginTop: 22, fontFamily: B, fontWeight: 700, fontSize: 38, whiteSpace: "nowrap" }}>{sub}</div>
    {/* explainer panel */}
    <div style={{ marginTop: 34, width: 920, height: 1080, boxSizing: "border-box", borderRadius: 40, border: `3px solid ${IC.line}`, background: "rgba(12,18,56,0.55)", boxShadow: "inset 0 0 40px rgba(99,102,241,0.15)", display: "flex", flexDirection: "column", alignItems: "center", padding: "26px 30px 0" }}>
      <div style={{ height: 800, width: "100%", position: "relative" }}>{diagram}</div>
      <div style={{ width: "92%", height: 3, background: IC.line, margin: "16px 0 18px" }} />
      <div style={{ display: "flex", width: "100%", justifyContent: "space-around" }}>
        {benefits.map((b, i) => (
          <div key={b.b} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, borderLeft: i ? `3px solid ${IC.line}` : undefined }}>
            <BIcon n={b.i} c={b.c} />
            <div style={{ textAlign: "center", fontWeight: 800, fontSize: 36, lineHeight: 1.12 }}>
              {b.a}
              <br />
              <span style={{ color: IC.yellow }}>{b.b}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

export const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: IC.yellow }}>{children}</span>;

// diagram building blocks
export const DBox: React.FC<{ c: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ c, style, children }) => (
  <div style={{ position: "absolute", boxSizing: "border-box", borderRadius: 30, border: `5px solid ${c}`, background: IC.panel, boxShadow: `0 0 28px ${c}88, inset 0 0 18px ${c}33`, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", ...style }}>{children}</div>
);
export const MiniTree: React.FC<{ c: string; s?: number }> = ({ c, s = 1 }) => (
  <svg width={190 * s} height={120 * s} viewBox="0 0 190 120">
    {[[95, 18, 50, 58], [95, 18, 140, 58], [50, 58, 22, 100], [50, 58, 72, 100], [140, 58, 118, 100], [140, 58, 168, 100]].map(([a, b, c2, d], i) => <line key={i} x1={a} y1={b} x2={c2} y2={d} stroke={c} strokeWidth={6} />)}
    {[[95, 18, 16], [50, 58, 14], [140, 58, 14], [22, 100, 13], [72, 100, 13], [118, 100, 13], [168, 100, 13]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} style={{ filter: `drop-shadow(0 0 6px ${c})` }} />)}
  </svg>
);
