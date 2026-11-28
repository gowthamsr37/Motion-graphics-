// ML Interview Questions series cover (navy, house style): red "ML INTERVIEW QUESTION #1" banner, the question,
// trees with a "2 random things" badge, MOST GET IT WRONG, handle (inside the 3:4 grid crop).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Backdrop, Grade, Grain, Vignette } from "./components/Backdrop";
import { TreeIcon } from "./scenes/Scenes";
import { alpha, glowText, HANDLE, theme } from "./theme";

const C = theme.colors;

export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop a={C.red} b={C.green} />
    <div style={{ position: "absolute", left: 60, right: 60, top: 270, height: 120, borderRadius: 26, background: C.red, boxShadow: `0 0 40px ${alpha(C.red, 0.6)}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 60, color: "#FFFFFF", whiteSpace: "nowrap" }}>ML INTERVIEW Q #1</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, lineHeight: 1.0, letterSpacing: "-0.03em" }}>
      <div style={{ fontSize: 110, color: C.text }}>WHAT IS</div>
      <div style={{ fontSize: 150, color: C.yellow, textShadow: glowText(C.yellow, 0.7) }}>RANDOM</div>
      <div style={{ fontSize: 100, color: C.text }}>IN RANDOM</div>
      <div style={{ fontSize: 120, background: `linear-gradient(90deg, ${C.green}, ${C.cyan})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>FOREST?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", gap: 10 }}>
      {[0, 1, 2, 3, 4].map((i) => <TreeIcon key={i} s={1.5} />)}
    </div>
    <div style={{ position: "absolute", left: 540, top: 1260, transform: "translate(-50%, -50%) rotate(-4deg)", padding: "12px 34px", borderRadius: 18, background: C.yellow, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 52, color: C.ink, whiteSpace: "nowrap" }}>2 RANDOM THINGS</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1360, textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 40, color: C.red, textShadow: glowText(C.red, 0.4) }}>most candidates miss #2</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1460, textAlign: "center", fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 38, color: C.text }}>
      <span style={{ color: C.cyan }}>@</span>
      {HANDLE.slice(1)}
    </div>
    <Grade />
    <Grain />
    <Vignette />
  </AbsoluteFill>
);
