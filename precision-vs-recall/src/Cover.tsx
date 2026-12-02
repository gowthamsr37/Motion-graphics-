// Cover: precision vs recall (interview-series template).
import React from "react";
import { DBox, Hi, IC, InterviewCover } from "./components/InterviewCover";
import { theme } from "./theme";

const F = theme.fonts.display;
const COL = [
  { k: "PRECISION", f: "TP / (TP + FP)", w: "false alarms costly", ex: ["📧 spam filter", "▶️ recommendations", "🔍 search results", "📈 stock signals", "⚖️ court verdicts"], c: IC.cyan },
  { k: "RECALL", f: "TP / (TP + FN)", w: "misses costly", ex: ["🩺 cancer screening", "💳 fraud detection", "🛂 airport security", "🚗 faulty brakes", "🦠 COVID testing"], c: "#FB923C" },
];
const Diagram: React.FC = () => (
  <>
    {COL.map((m, i) => (
      <DBox key={m.k} c={m.c} style={{ left: i * 440, top: 10, width: 420, height: 720, flexDirection: "column", justifyContent: "flex-start", gap: 14, paddingTop: 26, borderWidth: 4 }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: m.c }}>{m.k}</div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 32, color: IC.ink }}>{m.f}</div>
        <div style={{ padding: "6px 16px", borderRadius: 999, background: m.c, fontWeight: 800, fontSize: 26, color: "#0A0F2E" }}>{m.w}</div>
        {m.ex.map((e) => <div key={e} style={{ fontWeight: 800, fontSize: 32, color: IC.ink, marginTop: 10 }}>{e}</div>)}
      </DBox>
    ))}
  </>
);
export const Cover: React.FC = () => (
  <InterviewCover
    lines={["PRECISION", "OR", "RECALL?"]}
    sizes={[124, 110, 130]}
    sub={<>The <Hi>most loved</Hi> interview question, solved.</>}
    diagram={<Diagram />}
    benefits={[
      { a: "Side-by-side", b: "Calculation", i: "check", c: IC.cyan },
      { a: "5 Examples", b: "Each", i: "target", c: IC.violet },
      { a: "Ace the", b: "Interview", i: "shield", c: IC.cyan },
    ]}
  />
);
