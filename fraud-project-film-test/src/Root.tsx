import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { Film } from "./Film";
import TL from "./timeline.json";
export const RemotionRoot: React.FC = () => <Composition id="Test" component={Film} durationInFrames={Math.round(TL.total * 30)} fps={30} width={1920} height={1080} />;
