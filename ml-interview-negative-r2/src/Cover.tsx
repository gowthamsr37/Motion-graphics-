// ML Interview Series cover (unnumbered): can R² be negative?
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Diagram: React.FC = () => (
  <>
    <DBox c={IC.yellow} style={{ left: 0, top: 10, width: 860, height: 220, flexDirection: "column", gap: 8, borderWidth: 4 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: IC.ink }}>R² = 1 − SS<sub style={{ fontSize: 30 }}>res</sub> / SS<sub style={{ fontSize: 30 }}>tot</sub></div>
      <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink, opacity: 0.8 }}>your squared errors ÷ the average's</div>
    </DBox>
    {[{ k: "GOOD MODEL", v: "0.85", d: "explains 85% of the variance", c: "#4ADE80" }, { k: "TERRIBLE MODEL", v: "−2.6", d: "worse than predicting the average", c: "#F87171" }].map((r, i) => (
      <DBox key={r.k} c={r.c} style={{ left: 0, top: 260 + i * 240, width: 860, height: 214, flexDirection: "row", justifyContent: "space-between", padding: "0 34px", borderWidth: 4 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: r.c }}>{r.k}</div>
          <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink }}>{r.d}</div>
        </div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 96, color: r.c }}>{r.v}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["CAN R²", "BE", "NEGATIVE?"]}
    sizes={[140, 110, 130]}
    sub={<>"No, it's 0 to 1" gets you <Hi>rejected</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "The", b: "Formula", i: "check", c: IC.cyan },
      { a: "Manual", b: "Calculation", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
