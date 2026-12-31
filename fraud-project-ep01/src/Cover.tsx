// SERIES COVER (locked for all 12 episodes): two-line question, a crowd of coins with the thief front and centre.
// Everything important sits inside the middle 1080×1440 grid crop.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Backdrop, big, C, FONT, pill, Stage, toy } from "./series/Toy";
export const Cover: React.FC<{ ep?: number; l1?: string; l2?: string; topic?: string }> = ({ ep = 1, l1 = "Can you spot", l2 = "the thief?", topic = "MEET THE DATA" }) => (
  <AbsoluteFill style={{ background: C.bg2 }}>
    <Backdrop />
    <Stage draw={(c) => {
      for (let i = 0; i < 77; i++) { const col = i % 7, r = Math.floor(i / 7); toy(c, (i * 7) % 5 === 0 ? "coin_shock" : "coin", 78 + col * 154 + (r % 2 ? 0 : 0), 820 + r * 118, 215, { rot: ((i * 37) % 11 - 5) * 0.03 }); }
      const g = c.createRadialGradient(540, 1100, 200, 540, 1100, 760); g.addColorStop(0, "rgba(18,6,31,.75)"); g.addColorStop(0.6, "rgba(18,6,31,.35)"); g.addColorStop(1, "rgba(18,6,31,.1)"); c.fillStyle = g; c.fillRect(0, 700, 1080, 1220);
      toy(c, "bad", 540, 1090, 780, { rot: -0.06, shadow: true }); big(c, "1 in 775", 540, 1510, 150, C.gold, 1, 1, -0.03); pill(c, "@curious_datascientist", 540, 1635, 42, C.ink, "#fff");
    }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 262, textAlign: "center", fontFamily: FONT, fontWeight: 700, color: "#fff" }}>
      <div style={{ display: "inline-flex", gap: 16, alignItems: "center", fontSize: 44, letterSpacing: "0.04em" }}><span>BUILD A FRAUD DETECTOR</span><span style={{ background: C.gold, color: C.ink, borderRadius: 99, padding: "2px 26px" }}>EP {ep}</span></div>
      <div style={{ fontSize: 158, lineHeight: 1.0, marginTop: 14, whiteSpace: "nowrap", textShadow: "0 12px 0 #0A0218, 0 20px 50px rgba(0,0,0,.6)" }}>{l1}<br /><span style={{ color: C.red }}>{l2}</span></div>
      <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: "0.16em", color: C.gold, marginTop: 10 }}>EPISODE {ep} · {topic}</div>
    </div>
  </AbsoluteFill>
);
