// ML Interview Series cover (unnumbered): standardization vs normalization.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const ROWS = [
  { k: "STANDARDIZE", f: "(x − mean) / std", d: "default · mean 0, std 1", c: IC.cyan },
  { k: "MIN-MAX", f: "(x − min) / (max − min)", d: "fixed 0 – 1 · pixels, NN", c: IC.yellow },
  { k: "ROBUST", f: "(x − median) / IQR", d: "when there are outliers", c: "#4ADE80" },
  { k: "TREES", f: "no scaling needed", d: "random forest · XGBoost", c: "#F87171" },
];
const Diagram: React.FC = () => (
  <>
    {ROWS.map((r, i) => (
      <DBox key={r.k} c={r.c} style={{ left: 0, top: 10 + i * 190, width: 860, height: 166, flexDirection: "row", justifyContent: "flex-start", gap: 24, padding: "0 26px", borderWidth: 4 }}>
        <div style={{ width: 250, padding: "10px 0", borderRadius: 14, background: r.c, fontFamily: F, fontWeight: 800, fontSize: 32, color: "#0A0F2E", textAlign: "center" }}>{r.k}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 34, color: IC.ink, whiteSpace: "nowrap" }}>{r.f}</div>
          <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink, opacity: 0.8, whiteSpace: "nowrap" }}>{r.d}</div>
        </div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["STANDARDIZATION", "VS", "NORMALIZATION"]}
    sizes={[100, 110, 104]}
    sub={<>Which one, <Hi>when</Hi>? The answer that gets you selected.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Fair", b: "Features", i: "shield", c: IC.cyan },
      { a: "Better", b: "Accuracy", i: "check", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "target", c: IC.cyan },
    ]}
  />
);
