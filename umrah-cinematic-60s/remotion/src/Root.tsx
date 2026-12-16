import React from "react";
import { Composition, Still } from "remotion";
import { cut15, cut30, cut60 } from "./config/storyboard";
import { FPS, HEIGHT, WIDTH } from "./config/theme";
import { CinematicCut } from "./scenes/CinematicCut";
import { Thumbnail } from "./scenes/Thumbnail";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="DM-Umrah-60s" component={CinematicCut} durationInFrames={cut60.durationSec * FPS} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ cut: cut60 }} />
    <Composition id="DM-Umrah-30s" component={CinematicCut} durationInFrames={cut30.durationSec * FPS} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ cut: cut30 }} />
    <Composition id="DM-Umrah-15s" component={CinematicCut} durationInFrames={cut15.durationSec * FPS} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ cut: cut15 }} />
    <Still id="DM-Thumbnail" component={Thumbnail} width={WIDTH} height={HEIGHT} />
  </>
);
