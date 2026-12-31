// Cover: "BUILD A FRAUD DETECTOR · EP 01 / 12": case-file poster with the 8,213 vs 16 hook and a code cell.
import React from "react";
import { AbsoluteFill } from "remotion";
import { F, Grain, K, Room } from "./Heist";

export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: K.bg }}>
    <Room glow={K.red} heat={0.35} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: K.red, color: "#000", fontFamily: F.mono, fontWeight: 700, fontSize: 40, letterSpacing: "0.14em", padding: "12px 30px" }}>BUILD WITH ME · EP 01 / 12</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 350, textAlign: "center", fontFamily: F.title, fontWeight: 700, fontSize: 150, lineHeight: 0.98, color: K.white, textTransform: "uppercase", textShadow: "0 8px 40px #000" }}>
      Build a<br /><span style={{ color: K.red }}>fraud</span><br />detector
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 860, display: "flex", gap: 6 }}>
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ flex: 1, height: 18, background: i === 0 ? K.red : "#2A2622" }} />)}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 34, color: K.dim, letterSpacing: "0.1em" }}>EPISODE 1 · MEET THE DATA</div>
    <div style={{ position: "absolute", left: 100, right: 100, top: 1010, background: "#0B0D12", border: "2px solid #262A33", borderRadius: 18, overflow: "hidden" }}>
      <div style={{ height: 40, background: "#151821", display: "flex", alignItems: "center", gap: 10, padding: "0 18px" }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}</div>
      <div style={{ padding: "20px 28px", fontFamily: F.mono, fontWeight: 500, fontSize: 36, color: K.white, lineHeight: 1.6 }}>
        <div><span style={{ color: "#5C8DFF" }}>In:</span> df.isFraud.<span style={{ color: K.cool }}>sum</span>()</div>
        <div><span style={{ color: K.red }}>Out:</span> <b style={{ color: K.red }}>8,213 frauds</b></div>
        <div><span style={{ color: K.red }}>Out:</span> <b style={{ color: K.amber }}>old system caught 16</b></div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1340, textAlign: "center", fontFamily: F.title, fontWeight: 700, fontSize: 64, color: K.white, textTransform: "uppercase" }}>Can we beat <span style={{ color: K.amber }}>16</span>?</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1460, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 36, color: K.white }}>@curious_datascientist</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 118, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 118, background: "#000" }} />
    <Grain amt={0.08} />
  </AbsoluteFill>
);
