// Data Science Made Simple cover: which chart should you use? (interview-cover template, DSMS series label)
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";
import { Mini } from "./scenes/Scenes";

const F = theme.fonts.display;
const M = [
  { k: "BAR", d: "compare", c: IC.cyan, e: "📊" },
  { k: "LINE", d: "trend over time", c: "#4ADE80", e: "📈" },
  { k: "SCATTER", d: "relationship", c: IC.yellow, e: "⚬⚬" },
  { k: "HISTOGRAM", d: "distribution", c: "#FB923C", e: "▁▃▇▃▁" },
  { k: "BOX PLOT", d: "outliers", c: IC.violet, e: "⊢▭⊣" },
  { k: "PIE", d: "parts of a whole", c: "#FB7185", e: "◔" },
];
const Diagram: React.FC = () => (
  <>
    {M.map((m, i) => (
      <DBox key={m.k} c={m.c} style={{ left: (i % 2) * 440, top: 10 + Math.floor(i / 2) * 250, width: 420, height: 226, flexDirection: "column", gap: 0, borderWidth: 4 }}>
        <Mini i={i} w={200} h={110} p={1} />
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 46, color: m.c }}>{m.k}</div>
        <div style={{ fontWeight: 800, fontSize: 30, color: IC.ink }}>{m.d}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    series="DATA SCIENCE MADE SIMPLE"
    kicker="THE CHEAT SHEET"
    lines={["WHICH CHART", "SHOULD YOU", "USE?"]}
    sizes={[118, 118, 140]}
    sub={<>6 charts, <Hi>one question</Hi>: what do I want to show?</>}
    diagram={<Diagram />}
    benefits={[
      { a: "6 Charts", b: "1 Screen", i: "check", c: IC.cyan },
      { a: "When to", b: "Use Each", i: "target", c: IC.violet },
      { a: "Never Pick", b: "Wrong Again", i: "shield", c: IC.cyan },
    ]}
  />
);
