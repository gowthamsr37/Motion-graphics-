import React from "react";
import { AbsoluteFill } from "remotion";
import { Plate } from "./Plate";
export const Thumb: React.FC = () => <AbsoluteFill style={{ background: "#000", color: "#fff", font: '800 100px "Inter"' }}><Plate view={{ img: "mia", zoom: 1.42, cx: 0.505, cy: 0.4, px: 0, py: 0, dolly: 0, focus: 0.4, t: 0.4, exposure: 1.3, clean: 0.5, glow: [0.16, 0.34, 0.4, 900, 380] }} />
  <AbsoluteFill style={{ background: "linear-gradient(270deg, rgba(1,8,12,.94) 26%, rgba(1,8,12,.72) 44%, rgba(1,8,12,0) 62%)" }} />
  <div style={{ position: "absolute", right: 90, top: 92, textAlign: "right", letterSpacing: -9, lineHeight: 1.1 }}>{["$2.2M?", "$1.4M?", "$840K?"].map((s) => <div key={s} style={{ fontSize: 214 }}>{s}</div>)}<div style={{ fontSize: 118, letterSpacing: -5, color: "#FF5A4C", marginTop: 44 }}>The data is lying</div></div></AbsoluteFill>;
