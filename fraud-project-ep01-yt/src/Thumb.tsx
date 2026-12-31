// YouTube thumbnail (series template): 3 huge words, one big number, the thief and the sleeping guard.
import React from "react";
import { AbsoluteFill } from "remotion";
import { big, C, label, rays } from "./thumbkit";
import { Stage, toy } from "./series/Toy";
export const Thumb: React.FC = () => (
  <AbsoluteFill><Stage draw={(c) => {
    rays(c, 40, "#5B1FD0", "#3B0F9A", 400, 420);
    for (let i = 0; i < 9; i++) toy(c, "bad", 90 + i * 150, 690, 190, { rot: ((i * 5) % 7 - 3) * 0.05 });
    toy(c, "guard_sleep", 985, 330, 640); toy(c, "bad", 640, 420, 0);
    big(c, "BANK CAUGHT", 370, 120, 104, "#fff", 1, 1, -0.03); big(c, "ONLY", 180, 330, 120, "#fff", 1, 1, -0.03); big(c, "16", 540, 400, 350, C.gold, 1, 1, -0.05); label(c, "out of 8,213 frauds", 400, 632, 46, C.red, 1, "#fff"); big(c, "Zzz", 1180, 90, 90, "#B79DFF", 1, 1, 0.1);
    label(c, "EP 1", 1195, 660, 44, C.gold);
  }} /></AbsoluteFill>
);
