// SQL puzzle reel: house backdrop (green / amber glows for the puzzle format), one stage component, house captions,
// grade, grain, vignette and the house mix.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop, Grain, Vignette } from "./components/Backdrop";
import { Captions } from "./components/Captions";
import { ease } from "./components/Motion";
import { Puzzle, PUZZLE_GLOW } from "./Puzzle";
import { SoundTrack } from "./SoundTrack";
import { theme } from "./theme";
import { totalFrames } from "./timing";

const C = theme.colors;

export const PySparkPuzzle1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = totalFrames(fps);
  const fadeOut = ease(frame, [total - 10, total - 1], [0, 1], theme.ease.in);
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: theme.fonts.body }}>
      <Backdrop a={PUZZLE_GLOW.a} b={PUZZLE_GLOW.b} />
      <Puzzle />
      <Captions accent={() => C.yellow} />
      <Grain />
      <Vignette />
      <AbsoluteFill style={{ background: C.bgDeep, opacity: fadeOut, pointerEvents: "none" }} />
      <SoundTrack />
    </AbsoluteFill>
  );
};
