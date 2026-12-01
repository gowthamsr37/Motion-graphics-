// ML Interview Series cover (unnumbered): simple vs complex models, interpretability.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const ROWS = [
  { n: "Credit score", b: "+1.5", t: "helps a lot", c: IC.cyan },
  { n: "Late payments", b: "−1.0", t: "red flag", c: "#F87171" },
  { n: "EMI burden", b: "−0.7", t: "hurts", c: "#FB923C" },
];
const Diagram: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, display: "flex", justifyContent: "center", gap: 40, alignItems: "center" }}>
      {[{ t: "GLASS BOX", s: "logistic regression", c: IC.cyan, e: "🔍" }, { t: "BLACK BOX", s: "XGBoost", c: "#4ADE80", e: "⬛" }].map((b, i) => (
        <React.Fragment key={b.t}>
          {i ? <div style={{ fontFamily: F, fontWeight: 800, fontSize: 48, color: IC.yellow }}>vs</div> : null}
          <div style={{ width: 340, padding: "16px 0", borderRadius: 20, border: `4px solid ${b.c}`, textAlign: "center" }}>
            <div style={{ fontSize: 56 }}>{b.e}</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 38, color: IC.ink }}>{b.t}</div>
            <div style={{ fontWeight: 700, fontSize: 26, color: IC.ink, opacity: 0.8 }}>{b.s}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
    {ROWS.map((r, i) => (
      <DBox key={r.n} c={r.c} style={{ left: 0, top: 260 + i * 150, width: 860, height: 126, flexDirection: "row", justifyContent: "space-between", padding: "0 30px", borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 38, color: IC.ink }}>{r.n}</div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: r.c }}>{r.b}</div>
        <div style={{ fontWeight: 800, fontSize: 32, color: IC.ink }}>{r.t}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["SIMPLE OR", "COMPLEX", "MODEL?"]}
    sizes={[120, 130, 130]}
    sub={<>Loan rejected. Bank can't say why. <Hi>Interpretability</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Read", b: "Coefficients", i: "check", c: IC.cyan },
      { a: "Explain", b: "Decisions", i: "shield", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "target", c: IC.cyan },
    ]}
  />
);
