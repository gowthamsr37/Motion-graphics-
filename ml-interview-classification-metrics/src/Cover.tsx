// ML Interview Series cover (unnumbered): which classification metric? Confusion matrix → the 4 metrics.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const CELL = [
  { n: "TP", d: "fraud caught", c: "#4ADE80" },
  { n: "FN", d: "fraud missed", c: "#F87171" },
  { n: "FP", d: "false alarm", c: "#FB923C" },
  { n: "TN", d: "normal passed", c: IC.cyan },
];
const METS = [
  { m: "Precision", w: "spam filter", c: "#FB923C" },
  { m: "Recall", w: "cancer, fraud", c: "#4ADE80" },
  { m: "F1 score", w: "need both", c: IC.violet },
  { m: "Accuracy", w: "balanced only", c: IC.yellow },
];

const Diagram: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 34, color: IC.ink }}>Confusion Matrix</div>
    {CELL.map((c, i) => (
      <DBox key={c.n} c={c.c} style={{ left: 150 + (i % 2) * 290, top: 56 + Math.floor(i / 2) * 150, width: 270, height: 132, justifyContent: "center", borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: c.c, lineHeight: 1 }}>{c.n}</div>
        <div style={{ fontWeight: 700, fontSize: 24, color: IC.ink }}>{c.d}</div>
      </DBox>
    ))}
    <svg style={{ position: "absolute", left: 0, top: 360 }} width={860} height={50} viewBox="0 0 860 50">
      <path d="M430 4 V40 M414 26 L430 42 L446 26" fill="none" stroke="#A5B4FC" strokeWidth={5} strokeLinecap="round" />
    </svg>
    {METS.map((m, i) => (
      <DBox key={m.m} c={m.c} style={{ left: (i % 2) * 440, top: 420 + Math.floor(i / 2) * 170, width: 420, height: 150, justifyContent: "center", borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: IC.ink }}>{m.m}</div>
        <div style={{ fontWeight: 700, fontSize: 28, color: m.c }}>{m.w}</div>
      </DBox>
    ))}
  </>
);

export const Cover: React.FC = () => (
  <InterviewCover
    lines={["WHICH", "CLASSIFICATION", "METRIC?"]}
    sizes={[112, 90, 112]}
    sub={<>99% accurate can still be <Hi>completely useless</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Avoid the", b: "Accuracy Trap", i: "shield", c: IC.cyan },
      { a: "Pick the", b: "Right Metric", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "check", c: IC.cyan },
    ]}
  />
);
