// ML Interview Series cover (unnumbered): correlation.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Sc: React.FC<{ k: "pos" | "neg" | "zero"; c: string }> = ({ k, c }) => (
  <svg width={200} height={170} viewBox="0 0 270 240">
    {Array.from({ length: 12 }, (_, i) => { const x = 20 + i * 20; const n = ((i * 53) % 29) - 14; const y = k === "pos" ? 210 - i * 15 + n * 0.8 : k === "neg" ? 40 + i * 15 + n * 0.8 : 120 + n * 5; return <circle key={i} cx={x} cy={y} r={10} fill={c} />; })}
  </svg>
);
const Diagram: React.FC = () => (
  <>
    {[{ k: "pos" as const, v: "+1", c: "#4ADE80" }, { k: "neg" as const, v: "−1", c: "#F87171" }, { k: "zero" as const, v: "0", c: IC.ink }].map((p, i) => (
      <DBox key={p.v} c={p.c} style={{ left: i * 293, top: 10, width: 274, height: 300, flexDirection: "column", gap: 6, borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 60, color: p.c }}>{p.v}</div>
        <Sc k={p.k} c={p.c} />
      </DBox>
    ))}
    <DBox c={IC.yellow} style={{ left: 0, top: 340, width: 860, height: 190, flexDirection: "column", gap: 6, borderWidth: 4 }}>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: IC.ink }}>r = 40 / 50 = <span style={{ color: "#4ADE80" }}>0.8</span></div>
      <div style={{ fontWeight: 700, fontSize: 28, color: IC.ink, opacity: 0.8 }}>step-by-step calculation</div>
    </DBox>
    <DBox c="#F87171" style={{ left: 0, top: 560, width: 860, height: 160, flexDirection: "row", justifyContent: "center", gap: 20, borderWidth: 4 }}>
      <div style={{ fontSize: 64 }}>🍦</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: IC.ink }}>≠ causes</div>
      <div style={{ fontSize: 64 }}>🏊</div>
    </DBox>
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["WHAT IS", "CORRELA-", "TION?"]}
    sizes={[120, 130, 130]}
    sub={<>Does ice cream cause drowning? <Hi>No.</Hi></>}
    diagram={<Diagram />}
    benefits={[
      { a: "Calculate", b: "By Hand", i: "check", c: IC.cyan },
      { a: "Use It in", b: "ML Models", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
