// ML Interview Series cover (unnumbered): data leakage.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const L = [
  { i: "🔮", t: "the answer in a feature" },
  { i: "📏", t: "scaling before the split" },
  { i: "⏳", t: "time travel" },
  { i: "👯", t: "duplicates in train & test" },
  { i: "🔁", t: "tuning on the test set" },
];
const Diagram: React.FC = () => (
  <>
    <DBox c="#F87171" style={{ left: 0, top: 10, width: 860, height: 150, flexDirection: "row", justifyContent: "center", gap: 30, borderWidth: 4 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: "#4ADE80" }}>test 98%</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: IC.ink }}>→</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: "#F87171" }}>production 💥</div>
    </DBox>
    {L.map((l, i) => (
      <DBox key={l.t} c={IC.yellow} style={{ left: 0, top: 180 + i * 108, width: 860, height: 92, flexDirection: "row", justifyContent: "flex-start", gap: 18, padding: "0 26px", borderWidth: 3 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: IC.yellow }}>LEAK {i + 1}</div>
        <div style={{ fontSize: 38 }}>{l.i}</div>
        <div style={{ fontWeight: 800, fontSize: 32, color: IC.ink }}>{l.t}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["98% IN TEST,", "FAILED IN", "PRODUCTION"]}
    sizes={[104, 116, 110]}
    sub={<>It's not overfitting. It's <Hi>data leakage</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "5 Sneaky", b: "Leaks", i: "target", c: IC.cyan },
      { a: "How to", b: "Prevent It", i: "shield", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "check", c: IC.cyan },
    ]}
  />
);
