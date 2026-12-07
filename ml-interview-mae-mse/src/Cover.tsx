// ML Interview Series cover (unnumbered): MAE vs MSE.
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const Diagram: React.FC = () => (
  <>
    {[{ k: "MAE", c: IC.cyan, e: "⚖️", a: "every error counts the SAME", b: "robust to outliers · easy to explain", v: "Model B: MAE = 4" }, { k: "MSE", c: "#FB923C", e: "🔨", a: "BIG errors punished hard", b: "when one big miss is dangerous", v: "Model B: MSE = 64" }].map((r, i) => (
      <DBox key={r.k} c={r.c} style={{ left: 0, top: 10 + i * 370, width: 860, height: 340, flexDirection: "column", gap: 12, borderWidth: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}><div style={{ fontSize: 70 }}>{r.e}</div><div style={{ fontFamily: F, fontWeight: 800, fontSize: 72, color: r.c }}>{r.k}</div></div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: IC.ink }}>{r.a}</div>
        <div style={{ fontWeight: 700, fontSize: 30, color: IC.ink, opacity: 0.85 }}>{r.b}</div>
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["MAE OR MSE?", "WHICH ONE", "WOULD YOU USE?"]}
    sizes={[130, 120, 100]}
    sub={<>It depends on how much you <Hi>hate big mistakes</Hi>.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Same MAE,", b: "Different MSE", i: "check", c: IC.cyan },
      { a: "When to", b: "Use Which", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
