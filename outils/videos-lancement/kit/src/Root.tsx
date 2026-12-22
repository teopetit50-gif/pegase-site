import React from "react";
import { Composition } from "remotion";
import { Demo } from "./videos/Demo";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
import { DUREE_6, Omega6 } from "./videos/Omega6";
import { Matiere } from "./videos/omega-6/Matiere";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} />
  <Composition id="Omega6" component={Omega6} durationInFrames={DUREE_6 * 2} fps={60} width={1920} height={1080} />
    <Composition id="Matiere" component={Matiere} width={1920} height={1080} fps={FPS} durationInFrames={240} /></>);
