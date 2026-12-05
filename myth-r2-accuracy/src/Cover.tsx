// Cover: myth buster — R² 0.95 is not 95% accuracy.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Diagram: React.FC = () => (
  <>
    <DBox c="#F87171" style={{ left: 0, top: 10, width: 860, height: 260, flexDirection: "column", gap: 10, borderWidth: 4 }}>
      <div style={{ padding: "6px 22px", borderRadius: 999, background: "#F87171", fontFamily: F, fontWeight: 800, fontSize: 30, color: "#0A0F2E" }}>MYTH ❌</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: IC.ink, textDecoration: "line-through", textDecorationColor: "#F87171" }}>R² 0.95 = 95% accurate</div>
    </DBox>
    <DBox c="#4ADE80" style={{ left: 0, top: 300, width: 860, height: 260, flexDirection: "column", gap: 10, borderWidth: 4 }}>
      <div style={{ padding: "6px 22px", borderRadius: 999, background: "#4ADE80", fontFamily: F, fontWeight: 800, fontSize: 30, color: "#0A0F2E" }}>FACT ✓</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 48, color: IC.ink }}>explains 95% of the variance</div>
    </DBox>
    <DBox c={IC.yellow} style={{ left: 0, top: 590, width: 860, height: 140, flexDirection: "row", gap: 20, borderWidth: 4 }}>
      <div style={{ fontSize: 56 }}>🏠</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 38, color: IC.ink }}>still off by Rs 22 lakh!</div>
    </DBox>
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    series="DATA SCIENCE MADE SIMPLE"
    kicker="MYTH BUSTER 💥"
    lines={["R² = 0.95", "IS NOT 95%", "ACCURATE"]}
    sizes={[130, 116, 124]}
    sub={<>The most common <Hi>R² myth</Hi>, busted.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "What R²", b: "Really Means", i: "check", c: IC.cyan },
      { a: "What to", b: "Report", i: "target", c: IC.violet },
      { a: "Never", b: "Fooled Again", i: "shield", c: IC.cyan },
    ]}
  />
);
