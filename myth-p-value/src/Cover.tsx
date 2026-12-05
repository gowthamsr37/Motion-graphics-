// Cover: myth buster — 5 p-value myths.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const MY = ["p = 0.03 → 3% chance null is true", "p = 0.03 → 97% chance it's real", "smaller p = bigger effect", "p > 0.05 proves no effect", "0.05 is a magic line"];
const Diagram: React.FC = () => (
  <>
    {MY.map((m, i) => (
      <DBox key={m} c="#F87171" style={{ left: 0, top: 10 + i * 146, width: 860, height: 126, flexDirection: "row", justifyContent: "flex-start", gap: 20, padding: "0 26px", borderWidth: 4 }}>
        <div style={{ padding: "6px 14px", borderRadius: 12, background: "#F87171", fontFamily: F, fontWeight: 800, fontSize: 26, color: "#0A0F2E" }}>MYTH {i + 1}</div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 34, color: IC.ink, textDecoration: "line-through", textDecorationColor: "#F87171", whiteSpace: "nowrap" }}>{m}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    series="DATA SCIENCE MADE SIMPLE"
    kicker="MYTH BUSTER 💥"
    lines={["5 P-VALUE", "MYTHS", "BUSTED"]}
    sizes={[124, 140, 140]}
    sub={<>p = 0.03 is <Hi>not</Hi> a 3% chance you're wrong.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "What p", b: "Really Means", i: "check", c: IC.cyan },
      { a: "How to", b: "Report It", i: "target", c: IC.violet },
      { a: "Never", b: "Misread Again", i: "shield", c: IC.cyan },
    ]}
  />
);
