// How does your bank catch a fraud payment in 1 second? "3 A.M. HEIST" look (How It Actually Works · Ep 01).
import React from "react";
import { AbsoluteFill } from "remotion";
import { HeistStage } from "./Heist";
import { SoundTrack } from "./SoundTrack";

export const FraudHeist: React.FC = () => (
  <AbsoluteFill style={{ background: "#060505" }}>
    <HeistStage />
    <SoundTrack />
  </AbsoluteFill>
);
