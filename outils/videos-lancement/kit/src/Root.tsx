import React from "react";
import { Composition } from "remotion";
import { Demo } from "./videos/Demo";
import { DUREE, Omega1 } from "./videos/Omega1";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Omega1" component={Omega1} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(DUREE * FPS)} /></>);
