// Cover: a crime-movie poster. Dark phone with the ₹2,50,000 3:07 AM transfer, a BLOCKED stamp, "HOW DID THE BANK KNOW?".
// Everything important sits inside the centre 3:4 grid crop (y 240–1680).
import React from "react";
import { AbsoluteFill } from "remotion";
import { F, Grain, K, Room } from "./Heist";

export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: K.bg }}>
    <Room glow={K.red} heat={0.8} />
    <div style={{ position: "absolute", top: 290, left: 0, right: 0, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 34, letterSpacing: "0.22em", color: K.red }}>HOW IT ACTUALLY WORKS · EP 01</div>
    {/* the phone */}
    <div style={{ position: "absolute", left: 540, top: 820, transform: "translate(-50%,-50%) rotate(-6deg)", width: 400, height: 780, borderRadius: 56, background: "#111", border: "3px solid #2A2A2A", padding: 14, boxShadow: `0 0 160px ${K.red}77` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 44, background: "linear-gradient(180deg,#1A0508,#050203)", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 110 }}>
        <div style={{ fontFamily: F.title, fontWeight: 500, fontSize: 130, color: "#F4E8E8", lineHeight: 1 }}>3:07</div>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, color: K.dim, marginTop: 8 }}>AM</div>
        <div style={{ fontFamily: F.title, fontWeight: 700, fontSize: 76, color: K.red, marginTop: 70, whiteSpace: "nowrap" }}>₹2,50,000</div>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: K.dim, marginTop: 6 }}>IMPS · A/C ••••4821</div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 540, top: 860, transform: "translate(-50%,-50%) rotate(-14deg)", fontFamily: F.title, fontWeight: 700, fontSize: 170, color: K.red, border: `12px solid ${K.red}`, padding: "4px 40px 14px", letterSpacing: "0.06em", background: "rgba(10,0,0,0.6)", boxShadow: `0 0 80px ${K.red}aa` }}>BLOCKED</div>
    <div style={{ position: "absolute", top: 1290, left: 0, right: 0, textAlign: "center", fontFamily: F.title, fontWeight: 700, fontSize: 132, lineHeight: 1, color: K.white, textTransform: "uppercase", textShadow: "0 8px 40px #000" }}>
      How did the<br />bank <span style={{ color: K.red }}>know?</span>
    </div>
    <div style={{ position: "absolute", top: 1590, left: 0, right: 0, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: K.dim }}>@curious_datascientist</div>
    <Grain amt={0.14} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 118, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 118, background: "#000" }} />
  </AbsoluteFill>
);
