import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { Film } from "./Film";
import { Thumb } from "./Thumb";
import { FPS, TOTAL } from "./series/Show";
export const RemotionRoot: React.FC = () => (<>
  <Composition id="Film" component={Film} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
  <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={FPS} width={1280} height={720} />
</>);
