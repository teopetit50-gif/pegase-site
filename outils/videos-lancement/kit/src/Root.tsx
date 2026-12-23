import React from "react";
import { Composition } from "remotion";
import { DUREE_ETALON, Etalon } from "./videos/Etalon";
import { DUREE_PRESENTATION, Presentation } from "./videos/Presentation";
import { Demo } from "./videos/Demo";
import { DEBUT, FIN } from "./videos/extrait/base";
import { Extrait } from "./videos/extrait/Extrait";
import { Film, IMAGES } from "./videos/film/Film";
import { IMAGES as IMAGES_TRAVAIL, Travail } from "./videos/travail/Travail";
import { IMAGES as IMAGES_SUITE, Suite } from "./videos/suite/Suite";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoPose, DUREE_POSE } from "./videos/DemoPose";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
import { DUREE4, Omega4 } from "./videos/Omega4";
import { DUREE_FILM4, Film4 } from "./videos/Film4";
import { Comprend, IMAGES as IMAGES_COMPREND } from "./videos/comprend/Comprend";
import { Silence, IMAGES as IMAGES_SILENCE } from "./videos/silence/Silence";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Extrait" component={Extrait} width={1920} height={1080} fps={FPS} durationInFrames={(FIN - DEBUT) * 2} />
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES * (FPS / 30)} />
  <Composition id="Travail" component={Travail} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_TRAVAIL * (FPS / 30)} />
  <Composition id="Suite" component={Suite} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_SUITE * (FPS / 30)} />
  <Composition id="Etalon" component={Etalon} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_ETALON * (FPS / 30)} />
  <Composition id="Presentation" component={Presentation} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PRESENTATION * (FPS / 30)} />
  <Composition id="Pose" component={DemoPose} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_POSE * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Omega4" component={Omega4} width={1920} height={1080} fps={FPS} durationInFrames={DUREE4 * (FPS / 30)} />
  <Composition id="Film4" component={Film4} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_FILM4 * (FPS / 30)} />
  <Composition id="Comprend" component={Comprend} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_COMPREND * (FPS / 30)} />
  <Composition id="Silence" component={Silence} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_SILENCE * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} /></>);
