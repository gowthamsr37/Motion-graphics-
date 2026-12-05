// ML Interview Series cover (unnumbered): why is logistic regression called regression?
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const sig = (z: number) => 1 / (1 + Math.exp(-z));
const Diagram: React.FC = () => (
  <>
    <DBox c="#4ADE80" style={{ left: 0, top: 10, width: 860, height: 380, flexDirection: "column", gap: 6, borderWidth: 4 }}>
      <svg width={760} height={300} viewBox="0 0 760 300">
        <line x1={30} y1={260} x2={740} y2={260} stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
        <line x1={30} y1={150} x2={740} y2={150} stroke={IC.yellow} strokeWidth={4} strokeDasharray="12 8" />
        <path d={Array.from({ length: 101 }, (_, i) => `${i ? "L" : "M"}${30 + i * 7.1} ${260 - sig(i / 10 - 5) * 220}`).join(" ")} stroke="#4ADE80" strokeWidth={9} fill="none" />
        <text x={740} y={138} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={28} fill={IC.yellow}>threshold 0.5</text>
      </svg>
      <div style={{ fontWeight: 800, fontSize: 28, color: IC.ink }}>the sigmoid: score → probability</div>
    </DBox>
    {[{ k: "REGRESSION", d: "predicts a probability (0–1)", c: IC.cyan }, { k: "CLASSIFICATION", d: "only after the threshold", c: IC.yellow }].map((b, i) => (
      <DBox key={b.k} c={b.c} style={{ left: 0, top: 420 + i * 160, width: 860, height: 140, flexDirection: "row", justifyContent: "space-between", padding: "0 34px", borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: b.c }}>{b.k}</div>
        <div style={{ fontWeight: 800, fontSize: 30, color: IC.ink }}>{b.d}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["WHY IS IT", "LOGISTIC", "REGRESSION?"]}
    sizes={[110, 130, 110]}
    sub={<>It does classification… so why <Hi>"regression"</Hi>?</>}
    diagram={<Diagram />}
    benefits={[
      { a: "The", b: "Sigmoid", i: "check", c: IC.cyan },
      { a: "The", b: "Threshold", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
