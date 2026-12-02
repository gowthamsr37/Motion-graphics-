// ML Interview Series cover (unnumbered): bagging vs boosting.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Tri: React.FC<{ c: string }> = ({ c }) => (
  <svg width={70} height={78} viewBox="0 0 110 120"><path d="M55 6 L100 86 H10 Z" fill={c} opacity={0.45} stroke={c} strokeWidth={6} /><rect x={47} y={86} width={16} height={28} rx={4} fill={c} /></svg>
);
const Arr: React.FC<{ c: string }> = ({ c }) => <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: c }}>→</div>;
const ROWS = [
  { k: "BAGGING", c: IC.cyan, d: "parallel · vote · ↓ variance", ex: "random forest", chain: false },
  { k: "BOOSTING", c: "#FB923C", d: "sequence · fix mistakes · ↓ bias", ex: "XGBoost", chain: true },
];
const Diagram: React.FC = () => (
  <>
    {ROWS.map((r, i) => (
      <DBox key={r.k} c={r.c} style={{ left: 0, top: 10 + i * 360, width: 860, height: 330, flexDirection: "column", gap: 14, borderWidth: 4 }}>
        <div style={{ padding: "8px 30px", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 40, color: "#0A0F2E" }}>{r.k}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {[0, 1, 2].map((j) => <React.Fragment key={j}>{j && r.chain ? <Arr c={r.c} /> : null}<Tri c={r.c} /></React.Fragment>)}
        </div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: IC.ink }}>{r.d}</div>
        <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink, opacity: 0.8 }}>e.g. {r.ex}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["BAGGING", "VS", "BOOSTING"]}
    sizes={[130, 110, 130]}
    sub={<>"Both use many trees" gets you <Hi>rejected</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Less", b: "Variance", i: "shield", c: IC.cyan },
      { a: "Less", b: "Bias", i: "check", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "target", c: IC.cyan },
    ]}
  />
);
