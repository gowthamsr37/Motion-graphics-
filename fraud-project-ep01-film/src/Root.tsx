import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { Film } from "./Film";
import { Thumb } from "./Thumb";
import TL from "./timeline.json";
export const RemotionRoot: React.FC = () => <><Composition id="Ep1" component={Film} durationInFrames={Math.round(TL.total * 30)} fps={30} width={1920} height={1080} /><Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} /></>;
