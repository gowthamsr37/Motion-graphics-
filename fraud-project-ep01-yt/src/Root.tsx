import React from "react";
import { Composition } from "remotion";
import { Cover } from "./Cover";
import "./fonts";
import { FraudEp01 } from "./Main";
import { totalFrames } from "./timing";

const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <>
    {/* Instagram Reel, 1080×1920 (9:16), 30 fps */}
    <Composition id="FraudEp01" component={FraudEp01} durationInFrames={totalFrames(FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Cover" component={Cover} durationInFrames={totalFrames(FPS)} fps={FPS} width={1080} height={1920} />
  </>
);
