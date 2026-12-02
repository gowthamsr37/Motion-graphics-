// Cover: which regression metric should you use? (interview-series template, cheat-sheet grid)
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const M = [
  { k: "MAE", d: "easy, robust", c: IC.cyan },
  { k: "MSE", d: "training loss", c: "#FB923C" },
  { k: "RMSE", d: "big errors costly", c: "#FB7185" },
  { k: "MAPE", d: "error in %", c: IC.yellow },
  { k: "R²", d: "how much explained", c: "#4ADE80" },
  { k: "ADJ R²", d: "compare models", c: IC.violet },
];
const Diagram: React.FC = () => (
  <>
    {M.map((m, i) => (
      <DBox key={m.k} c={m.c} style={{ left: (i % 2) * 440, top: 10 + Math.floor(i / 2) * 250, width: 420, height: 226, flexDirection: "column", gap: 10, borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: m.c }}>{m.k}</div>
        <div style={{ fontWeight: 800, fontSize: 30, color: IC.ink }}>{m.d}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["WHICH", "REGRESSION", "METRIC?"]}
    sizes={[120, 118, 130]}
    sub={<>The <Hi>most loved</Hi> interview question: the cheat sheet.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "6 Metrics", b: "1 Screen", i: "check", c: IC.cyan },
      { a: "When to", b: "Use Each", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
