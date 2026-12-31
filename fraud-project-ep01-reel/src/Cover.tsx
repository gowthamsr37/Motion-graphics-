import React from "react";
import { AbsoluteFill } from "remotion";
import { Plate } from "./Plate";
export const Cover: React.FC = () => <AbsoluteFill style={{ background: "#000", color: "#fff" }}><Plate view={{ img: "mia", zoom: 1.13, cx: 0.42, cy: 0.472, px: 0, py: 0, dolly: 0, focus: 0.4, t: 0.4, exposure: 1.32, clean: 0.5, glow: [0.16, 0.34, 0.4, 900, 380] }} /><AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(0,0,0,.95) 26%, rgba(0,0,0,.6) 44%, rgba(0,0,0,0) 60%)" }} />
  <div style={{ position: "absolute", left: 0, right: 0, top: 1066, textAlign: "center", font: '800 116px/1.1 "Inter"', letterSpacing: -5 }}>THE DATA IS<div style={{ fontSize: 268, lineHeight: 1, letterSpacing: -14, color: "#FFD21F" }}>LYING</div><div style={{ fontSize: 50, letterSpacing: -1, marginTop: 14, fontWeight: 700 }}>Build a Fraud Detector, episode 1</div></div></AbsoluteFill>;
