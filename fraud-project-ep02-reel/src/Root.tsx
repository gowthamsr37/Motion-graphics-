import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { Film } from "./Film";
import TL from "./timeline.json";
export const RemotionRoot: React.FC = () => <><Composition id="Reel2" component={Film} durationInFrames={Math.round(TL.total * 30)} fps={30} width={1080} height={1920} /></>;
