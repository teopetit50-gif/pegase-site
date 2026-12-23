import React from "react";
import { Composition } from "remotion";
import { DUREE_ETALON, Etalon } from "./videos/Etalon";
import { DUREE_PRESENTATION, Presentation } from "./videos/Presentation";
import { Demo } from "./videos/Demo";
import { DEBUT, FIN } from "./videos/extrait/base";
import { Extrait } from "./videos/extrait/Extrait";
import { DUREE_7, Omega7, PLANCHE_7 } from "./videos/Omega7";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoPose, DUREE_POSE } from "./videos/DemoPose";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Extrait" component={Extrait} width={1920} height={1080} fps={FPS} durationInFrames={(FIN - DEBUT) * 2} />
  {/* les instants viennent de outils/flou.py : une image par instant */}
  <Composition id="ExtraitFlou" component={Extrait} defaultProps={{ instants: [0] as number[] }} calculateMetadata={({ props }) => ({ durationInFrames: (props.instants as number[]).length })} width={1920} height={1080} fps={FPS} durationInFrames={1} />
  <Composition id="Omega7" component={Omega7} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(DUREE_7 * FPS)} />
  {/* une image par plan, aux secondes de l'exemple */}
  <Composition id="Omega7Planche" component={Omega7} defaultProps={{ planche: PLANCHE_7 }} width={1920} height={1080} fps={FPS} durationInFrames={PLANCHE_7.length} />
  <Composition id="Etalon" component={Etalon} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_ETALON * (FPS / 30)} />
  <Composition id="Presentation" component={Presentation} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PRESENTATION * (FPS / 30)} />
  <Composition id="Pose" component={DemoPose} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_POSE * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} /></>);
