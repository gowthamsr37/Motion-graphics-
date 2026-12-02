// ML Interview Series cover (unnumbered): regression metrics.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const ROWS = [
  { k: "MAE", v: "5 marks", d: "easy to explain", c: IC.cyan },
  { k: "RMSE", v: "6.1 marks", d: "punishes big misses", c: "#FB923C" },
  { k: "R²", v: "0.85", d: "% of variation explained", c: "#4ADE80" },
  { k: "ADJ R²", v: "0.83 ↓", d: "catches useless features", c: IC.violet },
];
const Diagram: React.FC = () => (
  <>
    {ROWS.map((r, i) => (
      <DBox key={r.k} c={r.c} style={{ left: 0, top: 10 + i * 190, width: 860, height: 166, flexDirection: "row", justifyContent: "flex-start", gap: 26, padding: "0 26px", borderWidth: 4 }}>
        <div style={{ width: 200, padding: "10px 0", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 38, color: "#0A0F2E", textAlign: "center" }}>{r.k}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: IC.ink }}>{r.v}</div>
          <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink, opacity: 0.8 }}>{r.d}</div>
        </div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["REGRESSION", "METRICS", "EXPLAINED"]}
    sizes={[118, 128, 110]}
    sub={<>"R², higher is better" gets you <Hi>rejected</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Pick the", b: "Right Metric", i: "check", c: IC.cyan },
      { a: "Spot", b: "Big Errors", i: "shield", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "target", c: IC.cyan },
    ]}
  />
);
