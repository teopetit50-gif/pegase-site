import React from "react";
import { Composition } from "remotion";
import { DUREE_ETALON, Etalon } from "./videos/Etalon";
import { DUREE_PRESENTATION, Presentation } from "./videos/Presentation";
import { Demo } from "./videos/Demo";
import { DEBUT, FIN } from "./videos/extrait/base";
import { Extrait } from "./videos/extrait/Extrait";
import { Film, IMAGES } from "./videos/film/Film";
import { IMAGES as IMAGES_TRAVAIL, Travail } from "./videos/travail/Travail";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoPose, DUREE_POSE } from "./videos/DemoPose";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
import { DUREE_FILM1, Film1 } from "./videos/Film1";
import { DUREE, Omega1 } from "./videos/Omega1";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Extrait" component={Extrait} width={1920} height={1080} fps={FPS} durationInFrames={(FIN - DEBUT) * 2} />
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES * (FPS / 30)} />
  <Composition id="Travail" component={Travail} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_TRAVAIL * (FPS / 30)} />
  <Composition id="Etalon" component={Etalon} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_ETALON * (FPS / 30)} />
  <Composition id="Presentation" component={Presentation} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PRESENTATION * (FPS / 30)} />
  <Composition id="Film1" component={Film1} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_FILM1 * (FPS / 30)} />
  <Composition id="Pose" component={DemoPose} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_POSE * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} />
  <Composition id="Omega1" component={Omega1} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(DUREE * FPS)} /></>);
