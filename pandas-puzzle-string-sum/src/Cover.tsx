// Cover: the puzzle itself, frozen with the table, the query and all four options on screen (before the countdown),
// plus a "CAN YOU SOLVE IT?" strap and the handle. Everything important sits inside the centre 3:4 grid crop (y 240–1680).
import React from "react";
import { AbsoluteFill, Freeze } from "remotion";
import { Backdrop, Grain, Vignette } from "./components/Backdrop";
import { Puzzle, PUZZLE_GLOW } from "./Puzzle";
import { theme } from "./theme";
import { sceneRange, sceneTiming } from "./timing";

const C = theme.colors;
const FPS = 30;
const s2 = sceneRange(FPS, "s2").from;
const FREEZE = s2 + sceneTiming(FPS, "s2").sent(1).from - 12; // options in, banner subline still up, no countdown yet

export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, fontFamily: theme.fonts.body }}>
    <Backdrop a={PUZZLE_GLOW.a} b={PUZZLE_GLOW.b} />
    <Freeze frame={FREEZE}>
      <Puzzle />
    </Freeze>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1420, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 64, color: C.text, letterSpacing: "-0.02em" }}>
        CAN YOU <span style={{ color: C.yellow }}>SOLVE IT?</span>
      </div>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 34, color: C.dim }}>@curious_datascientist</div>
    </div>
    <Grain />
    <Vignette />
  </AbsoluteFill>
);
