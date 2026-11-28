// ML Interview Questions cover. Variant via input prop `v`: "A" (the user's template, yellow banner), "B" (same, red
// banner), "C" (bold dark: speech bubble question + WRONG stamp). Default = A.
import React from "react";
import { AbsoluteFill, getInputProps } from "remotion";
import { Backdrop, Grade, Grain, Vignette } from "./components/Backdrop";
import { MLCover2 } from "./components/MLCover2";
import { TreeIcon } from "./scenes/Scenes";
import { alpha, glowText, HANDLE, theme } from "./theme";

const C = theme.colors;

const Template: React.FC<{ red?: boolean }> = ({ red }) => (
  <MLCover2
    day={1}
    banner="ML INTERVIEW QUESTIONS"
    badge="Q"
    bannerBg={red ? "#EF4444" : undefined}
    bannerInk={red ? "#FFFFFF" : undefined}
    lines={["WHAT IS", "RANDOM IN", "RANDOM FOREST?"]}
    sub={["2 Answers · Most", "Candidates Miss #2"]}
    left={{ head: "Rows", good: true, hc: "#2563EB", rows: [["1", "3", "3"], ["5", "6", "6"], ["7", "8", "8"]] }}
    right={{ head: "Features", good: true, rows: [["salary ✓"], ["age"], ["city ✓"]] }}
    bar={[{ t: ["Bootstrap"], i: "layers" }, { t: ["Feature", "Subset"], i: "grid" }, { t: ["OOB", "Score"], i: "target" }, { t: ["Majority", "Vote"], i: "bars" }]}
  />
);

const Bold: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop a={C.red} b={C.green} />
    <div style={{ position: "absolute", left: 540, top: 300, transform: "translate(-50%, -50%)", padding: "14px 34px", borderRadius: 999, background: C.red, boxShadow: `0 0 40px ${alpha(C.red, 0.6)}`, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 40, color: "#FFFFFF", whiteSpace: "nowrap" }}>ML INTERVIEW QUESTION #1</div>
    {/* the question in a speech bubble */}
    <div style={{ position: "absolute", left: 70, right: 70, top: 380, height: 420, borderRadius: 48, background: "#F8FAFC", boxShadow: "0 20px 60px rgba(0,0,0,0.5)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, lineHeight: 1.0, color: "#0A1A3A", letterSpacing: "-0.03em" }}>
      <div style={{ fontSize: 96 }}>What is</div>
      <div style={{ fontSize: 150, color: "#DC2626" }}>RANDOM</div>
      <div style={{ fontSize: 84 }}>in Random Forest?</div>
    </div>
    <svg style={{ position: "absolute", left: 220, top: 795 }} width={120} height={90} viewBox="0 0 120 90"><path d="M0 0 H110 L20 90 Z" fill="#F8FAFC" /></svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 930, display: "flex", justifyContent: "center", gap: 6 }}>
      {[0, 1, 2, 3, 4].map((i) => <TreeIcon key={i} s={i === 2 ? 2.4 : 1.8} />)}
    </div>
    <div style={{ position: "absolute", left: 300, top: 1000, transform: "translate(-50%, -50%) rotate(-8deg)", padding: "8px 26px", border: `7px solid ${C.red}`, borderRadius: 16, background: "rgba(10,14,40,0.9)", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 46, color: C.red, whiteSpace: "nowrap" }}>"the trees" ✗</div>
    <div style={{ position: "absolute", left: 540, top: 1290, transform: "translate(-50%, -50%)", padding: "14px 40px", borderRadius: 22, background: C.yellow, boxShadow: `0 0 40px ${alpha(C.yellow, 0.5)}`, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 62, color: C.ink, whiteSpace: "nowrap" }}>2 RANDOM THINGS</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1380, textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 44, color: C.text }}>most candidates <span style={{ color: C.red, textShadow: glowText(C.red, 0.5) }}>miss #2</span></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1490, textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 40, color: C.text }}>
      <span style={{ color: C.cyan }}>@</span>
      {HANDLE.slice(1)}
    </div>
    <Grade />
    <Grain />
    <Vignette />
  </AbsoluteFill>
);

export const Cover: React.FC = () => {
  const v = (getInputProps() as { v?: string }).v ?? "A";
  return v === "C" ? <Bold /> : <Template red={v === "B"} />;
};
