// ML Interview Series cover (cheat sheet): which SQL join would you use?
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { VennSvg } from "./scenes/Scenes";
import { theme } from "./theme";

const F = theme.fonts.display;
const M = [
  { k: "INNER", d: "matches only", c: "#4ADE80" },
  { k: "LEFT", d: "all left + matches", c: IC.cyan },
  { k: "RIGHT", d: "all right + matches", c: "#FB923C" },
  { k: "FULL", d: "everything", c: IC.violet },
];
const Diagram: React.FC = () => (
  <>
    {M.map((m, i) => (
      <DBox key={m.k} c={m.c} style={{ left: (i % 2) * 440, top: 10 + Math.floor(i / 2) * 260, width: 420, height: 240, justifyContent: "center", gap: 0, borderWidth: 4 }}>
        <VennSvg i={i} w={230} h={130} p={1} />
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 46, color: m.c }}>{m.k}</div>
        <div style={{ fontWeight: 800, fontSize: 28, color: IC.ink }}>{m.d}</div>
      </DBox>
    ))}
    <DBox c={IC.yellow} style={{ left: 0, top: 530, width: 860, height: 210, flexDirection: "row", justifyContent: "center", gap: 30, borderWidth: 4 }}>
      <VennSvg i={4} w={230} h={140} p={1} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 52, color: IC.yellow }}>CROSS</div>
        <div style={{ fontWeight: 800, fontSize: 30, color: IC.ink }}>every combination</div>
      </div>
    </DBox>
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    kicker="THE CHEAT SHEET"
    lines={["WHICH", "SQL JOIN", "WOULD YOU USE?"]}
    sizes={[130, 140, 100]}
    sub={<>Asked in every data interview. <Hi>Never mix them up.</Hi></>}
    diagram={<Diagram />}
    benefits={[
      { a: "5 Joins", b: "1 Screen", i: "check", c: IC.cyan },
      { a: "When to", b: "Use Each", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
