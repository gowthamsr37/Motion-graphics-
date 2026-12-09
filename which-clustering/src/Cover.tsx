// ML Interview Series cover (cheat sheet): which clustering algorithm would you use?
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { Plot } from "./scenes/Scenes";
import { theme } from "./theme";

const F = theme.fonts.display;
const M = [
  { k: "K-MEANS", d: "round, known K", c: IC.cyan },
  { k: "DBSCAN", d: "any shape + noise", c: "#FB923C" },
  { k: "HIERARCHICAL", d: "family tree", c: "#4ADE80" },
  { k: "GMM", d: "soft, overlapping", c: IC.violet },
];
const Diagram: React.FC = () => (
  <>
    {M.map((m, i) => (
      <DBox key={m.k} c={m.c} style={{ left: (i % 2) * 440, top: 10 + Math.floor(i / 2) * 375, width: 420, height: 350, justifyContent: "center", gap: 4, borderWidth: 4 }}>
        <Plot i={i} w={340} h={190} p={1} />
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: i === 2 ? 42 : 52, color: m.c }}>{m.k}</div>
        <div style={{ fontWeight: 800, fontSize: 30, color: IC.ink }}>{m.d}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    kicker="THE CHEAT SHEET"
    lines={["WHICH", "CLUSTERING", "ALGORITHM?"]}
    sizes={[130, 124, 118]}
    sub={<>Most people just say K-means. <Hi>Here's the real answer.</Hi></>}
    diagram={<Diagram />}
    benefits={[
      { a: "4 Algorithms", b: "1 Screen", i: "check", c: IC.cyan },
      { a: "When to", b: "Use Each", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
