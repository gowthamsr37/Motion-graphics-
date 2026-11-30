// Reel cover. Edit COVER. Key content stays inside the 1080×1350 grid crop (y 285–1635).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Disp, Label, Seam, Serif } from "./components/Ed";
import { config } from "./config";
import { theme } from "./theme";

const C = theme.colors;


export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A0D1A" }}>
    <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 40%, rgba(30,120,255,0.35), rgba(10,13,26,0) 70%)" }} />
    {([["rohit-cut.png", 0, 640, 820], ["kohli-kiss-cut.png", 300, 560, 920], ["bumrah-arms-cut.png", 580, 620, 840], ["gill-cut.png", 760, 660, 800]] as [string, number, number, number][]).map(([src, x, y, h]) => (
      <Img key={src} src={staticFile(`photos/${src}`)} style={{ position: "absolute", left: x, top: y, height: h, filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.5))", WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)", maskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)" }} />
    ))}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,13,26,0.9) 0%, rgba(10,13,26,0.2) 35%, rgba(10,13,26,0) 60%, rgba(10,13,26,0.95) 92%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}>
      <Label size={26} color="#D9B23A" spacing="0.3em">ODI World Cup · 2027</Label>
      <div style={{ marginTop: 10 }}>
        <Disp size={160} color="#fff">India's</Disp><br />
        <Disp size={160} color="#FF8A1F">World Cup XI</Disp>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1420, textAlign: "center" }}>
      <span style={{ display: "inline-block", transform: "rotate(-5deg)", border: "7px solid #FF3B3B", padding: "8px 26px 0", background: "rgba(10,13,26,0.85)" }}>
        <Disp size={74} color="#FF3B3B">1 superstar misses out</Disp>
      </span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1600, textAlign: "center" }}>
      <Disp size={50} color="#fff">{config.series}</Disp>
    </div>
  </AbsoluteFill>
);
