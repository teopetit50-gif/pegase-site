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
import { Cadres6, DUREE_CADRES_6 } from "./videos/Cadres6";
import { Compta6, DUREE_COMPTA_6 } from "./videos/Compta6";
import { DUREE_6, Omega6 } from "./videos/Omega6";
import { Cloture, IMAGES_CLOTURE } from "./videos/cloture/Cloture";
import { FauxRib, IMAGES_FAUXRIB } from "./videos/fauxrib/FauxRib";
import { FauxRib3, IMAGES_FAUXRIB3 } from "./videos/fauxrib3/Film";
import { FauxRib3V, IMAGES_FAUXRIB3V } from "./videos/fauxrib3-v/Film";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Extrait" component={Extrait} width={1920} height={1080} fps={FPS} durationInFrames={(FIN - DEBUT) * 2} />
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES * (FPS / 30)} />
  <Composition id="Travail" component={Travail} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_TRAVAIL * (FPS / 30)} />
  <Composition id="Cloture" component={Cloture} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_CLOTURE * (FPS / 30)} />
  <Composition id="FauxRib" component={FauxRib} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_FAUXRIB * (FPS / 30)} />
  <Composition id="FauxRib3" component={FauxRib3} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_FAUXRIB3 * (FPS / 30)} />
  <Composition id="FauxRib3V" component={FauxRib3V} width={1080} height={1920} fps={FPS} durationInFrames={IMAGES_FAUXRIB3V * (FPS / 30)} />
  <Composition id="Suite" component={Suite} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_SUITE * (FPS / 30)} />
  <Composition id="Etalon" component={Etalon} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_ETALON * (FPS / 30)} />
  <Composition id="Presentation" component={Presentation} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PRESENTATION * (FPS / 30)} />
  <Composition id="Pose" component={DemoPose} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_POSE * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} />
  <Composition id="Cadres6" component={Cadres6} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CADRES_6 * (FPS / 30)} />
  <Composition id="Compta6" component={Compta6} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_COMPTA_6 * (FPS / 30)} />
  <Composition id="Omega6" component={Omega6} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_6 * (FPS / 30)} /></>);
