// ML Interview Series cover (unnumbered): how to calculate accuracy, precision, recall and F1 from one matrix.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const CELL = [
  { n: "TP", v: "30", c: "#4ADE80" },
  { n: "FN", v: "10", c: "#F87171" },
  { n: "FP", v: "20", c: "#FB923C" },
  { n: "TN", v: "140", c: IC.cyan },
];
const RES = [
  { m: "Accuracy", v: "85%", c: IC.cyan },
  { m: "Precision", v: "60%", c: "#FB923C" },
  { m: "Recall", v: "75%", c: "#4ADE80" },
  { m: "F1 score", v: "0.67", c: IC.violet },
];
const Diagram: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 32, color: IC.ink }}>Spam filter · 200 emails</div>
    {CELL.map((c, i) => (
      <DBox key={c.n} c={c.c} style={{ left: 150 + (i % 2) * 290, top: 54 + Math.floor(i / 2) * 150, width: 270, height: 132, justifyContent: "center", borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: c.c, lineHeight: 1 }}>{c.v}</div>
        <div style={{ fontWeight: 800, fontSize: 26, color: IC.ink }}>{c.n}</div>
      </DBox>
    ))}
    <svg style={{ position: "absolute", left: 0, top: 358 }} width={860} height={50} viewBox="0 0 860 50">
      <path d="M430 4 V40 M414 26 L430 42 L446 26" fill="none" stroke="#A5B4FC" strokeWidth={5} strokeLinecap="round" />
    </svg>
    {RES.map((m, i) => (
      <DBox key={m.m} c={m.c} style={{ left: (i % 2) * 440, top: 420 + Math.floor(i / 2) * 170, width: 420, height: 150, justifyContent: "center", borderWidth: 4 }}>
        <div style={{ fontWeight: 800, fontSize: 32, color: IC.ink }}>{m.m}</div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: m.c, lineHeight: 1 }}>{m.v}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["HOW TO CALCULATE", "PRECISION, RECALL,", "ACCURACY & F1"]}
    sizes={[82, 80, 90]}
    sub={<>Real numbers on one <Hi>confusion matrix</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Solve It in", b: "60 Seconds", i: "bolt", c: IC.cyan },
      { a: "Never Mix Up", b: "the Formulas", i: "brain", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "check", c: IC.cyan },
    ]}
  />
);
