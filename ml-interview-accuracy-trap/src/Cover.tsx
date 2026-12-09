// ML Interview Series cover (unnumbered): the 99% accuracy trap.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Diagram: React.FC = () => (
  <>
    <DBox c="#4ADE80" style={{ left: 0, top: 10, width: 860, height: 360, justifyContent: "center", gap: 6, borderWidth: 4 }}>
      <div style={{ fontSize: 80 }}>😴🤖</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: IC.ink }}>always says “NOT FRAUD”</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 90, color: "#4ADE80" }}>99% accurate</div>
    </DBox>
    <DBox c="#FB7185" style={{ left: 0, top: 400, width: 860, height: 340, justifyContent: "center", gap: 10, borderWidth: 4 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 30px)", gap: 8 }}>{Array.from({ length: 30 }, (_, i) => <div key={i} style={{ width: 30, height: 30, borderRadius: 7, background: i === 14 ? "#FB7185" : "rgba(74,222,128,0.5)" }} />)}</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 64, color: "#FB7185" }}>caught 0 frauds</div>
    </DBox>
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["99% ACCURATE.", "IS YOUR MODEL", "GOOD?"]}
    sizes={[120, 106, 140]}
    sub={<>A model that does <Hi>nothing</Hi> can score 99% too.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "The 99%", b: "Trap", i: "check", c: IC.cyan },
      { a: "What to", b: "Check Instead", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
