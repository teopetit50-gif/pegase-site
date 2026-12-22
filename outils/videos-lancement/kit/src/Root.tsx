import React from "react";
import { Composition } from "remotion";
import { Demo } from "./videos/Demo";
import { DUREE_5, Omega5 } from "./videos/Omega5";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Omega5" component={Omega5} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_5 * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} /></>);
