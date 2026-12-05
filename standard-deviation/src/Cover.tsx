// Cover: standard deviation (statistics house style series cover reused from the interview template).
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const StripC: React.FC<{ v: number[]; c: string; band: number }> = ({ v, c, band }) => {
  const X = (r: number) => 30 + (r / 100) * 700;
  return (
    <svg width={760} height={110} viewBox="0 0 760 110">
      <rect x={X(50 - band)} y={20} width={X(50 + band) - X(50 - band)} height={60} rx={12} fill={c} opacity={0.25} />
      <line x1={X(0)} y1={50} x2={X(100)} y2={50} stroke="rgba(255,255,255,0.4)" strokeWidth={4} />
      <line x1={X(50)} y1={10} x2={X(50)} y2={90} stroke={IC.yellow} strokeWidth={4} strokeDasharray="8 6" />
      {v.map((r, i) => <circle key={i} cx={X(r)} cy={50} r={13} fill={c} stroke="#fff" strokeWidth={2} />)}
    </svg>
  );
};
const Diagram: React.FC = () => (
  <>
    {[{ n: "BATTER A", v: [48, 52, 49, 51, 50], c: IC.cyan, sd: "50 ± 1.4", b: 3 }, { n: "BATTER B", v: [0, 100, 5, 95, 50], c: "#FB923C", sd: "50 ± 42.5", b: 42.5 }].map((r, i) => (
      <DBox key={r.n} c={r.c} style={{ left: 0, top: 10 + i * 260, width: 860, height: 240, flexDirection: "column", gap: 6, borderWidth: 4 }}>
        <div style={{ display: "flex", gap: 30, alignItems: "baseline" }}><div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: r.c }}>🏏 {r.n}</div><div style={{ fontFamily: F, fontWeight: 800, fontSize: 48, color: IC.ink }}>{r.sd}</div></div>
        <StripC v={r.v} c={r.c} band={r.b} />
      </DBox>
    ))}
    <DBox c="#4ADE80" style={{ left: 0, top: 540, width: 860, height: 180, flexDirection: "column", gap: 6, borderWidth: 4 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: IC.ink }}>same average, different story</div>
      <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink, opacity: 0.85 }}>calculation · 68–95 rule · real-life examples</div>
    </DBox>
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    series="DATA SCIENCE MADE SIMPLE"
    kicker="STATISTICS EXPLAINED"
    lines={["STANDARD", "DEVIATION", "EXPLAINED"]}
    sizes={[124, 120, 116]}
    sub={<>Both average 50. <Hi>Who do you pick?</Hi></>}
    diagram={<Diagram />}
    benefits={[
      { a: "Calculate", b: "By Hand", i: "check", c: IC.cyan },
      { a: "Real-life", b: "Examples", i: "target", c: IC.violet },
      { a: "Never", b: "Confused Again", i: "shield", c: IC.cyan },
    ]}
  />
);
