// ML Interview Series cover (unnumbered): sampling techniques.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Mini: React.FC<{ picks: number[]; c: string }> = ({ picks, c }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 16px)", gap: 6 }}>
    {Array.from({ length: 100 }, (_, i) => <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: picks.includes(i) ? c : "rgba(255,255,255,0.18)", boxShadow: picks.includes(i) ? `0 0 8px ${c}` : undefined }} />)}
  </div>
);
const CL = Array.from({ length: 100 }, (_, i) => i).filter((i) => [2, 3, 6, 7].includes(i % 10));
const M = [
  { k: "RANDOM", p: [3, 17, 22, 38, 41, 56, 64, 79, 85, 92], c: IC.cyan },
  { k: "STRATIFIED", p: [2, 15, 23, 36, 48, 57, 61, 73, 86, 94], c: "#4ADE80" },
  { k: "CLUSTER", p: CL, c: IC.yellow },
  { k: "SYSTEMATIC", p: [4, 14, 24, 34, 44, 54, 64, 74, 84, 94], c: IC.violet },
];
const Diagram: React.FC = () => (
  <>
    {M.map((m, i) => (
      <DBox key={m.k} c={m.c} style={{ left: (i % 2) * 440, top: 10 + Math.floor(i / 2) * 360, width: 420, height: 340, flexDirection: "column", gap: 12, borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: m.c }}>{m.k}</div>
        <Mini picks={m.p} c={m.c} />
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["WHICH", "SAMPLING", "METHOD?"]}
    sizes={[120, 128, 130]}
    sub={<>The <Hi>most loved</Hi> interview question, solved.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "4 Methods", b: "Visualized", i: "check", c: IC.cyan },
      { a: "When to", b: "Use Each", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
