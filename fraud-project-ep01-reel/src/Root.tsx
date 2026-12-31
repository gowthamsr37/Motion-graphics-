import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { Cover } from "./Cover";
import { Film } from "./Film";
import TL from "./timeline.json";
export const RemotionRoot: React.FC = () => <><Composition id="Reel1" component={Film} durationInFrames={Math.round(TL.total * 30)} fps={30} width={1080} height={1920} /><Composition id="Cover" component={Cover} durationInFrames={1} fps={30} width={1080} height={1920} /></>;
