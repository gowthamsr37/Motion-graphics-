// ML Interview Series Q#2 cover on the series template (src/components/InterviewCover.tsx).
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const ROWS = [
  { l: "L", a: "Linearity", t: "Residual plot", c: IC.cyan },
  { l: "I", a: "Independence", t: "Durbin-Watson", c: "#FB923C" },
  { l: "N", a: "Normality of errors", t: "Q-Q plot", c: "#4ADE80" },
  { l: "E", a: "Equal variance", t: "Funnel check", c: IC.violet },
  { l: "+", a: "No multicollinearity", t: "VIF < 5", c: IC.yellow },
];

const Diagram: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "space-between", padding: "0 30px", fontWeight: 800, fontSize: 24, letterSpacing: "0.16em", color: "#A5B4FC" }}>
      <span>ASSUMPTION</span>
      <span>HOW TO CHECK</span>
    </div>
    {ROWS.map((r, i) => (
      <DBox key={r.l} c={r.c} style={{ left: 0, top: 46 + i * 150, width: 860, height: 128, flexDirection: "row", justifyContent: "space-between", padding: "0 24px", borderWidth: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 84, height: 84, borderRadius: 20, background: r.c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 54, color: "#0A0F2E" }}>{r.l}</div>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: IC.ink, whiteSpace: "nowrap" }}>{r.a}</div>
        </div>
        <div style={{ padding: "8px 18px", borderRadius: 14, border: `3px solid ${r.c}`, fontWeight: 800, fontSize: 28, color: IC.ink, whiteSpace: "nowrap" }}>{r.t}</div>
      </DBox>
    ))}
  </>
);

export const Cover: React.FC = () => (
  <InterviewCover
    q={2}
    lines={["WHAT ARE THE", "ASSUMPTIONS OF", "LINEAR REGRESSION?"]}
    sizes={[104, 96, 82]}
    sub={<>Remember <Hi>LINE</Hi> + one more, and how to check each.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Unbiased", b: "Predictions", i: "target", c: IC.cyan },
      { a: "Valid", b: "p-values", i: "check", c: IC.violet },
      { a: "Stable", b: "Coefficients", i: "shield", c: IC.cyan },
    ]}
  />
);
