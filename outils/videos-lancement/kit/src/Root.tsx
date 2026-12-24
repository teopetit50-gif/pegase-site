import React from "react";
import { Composition } from "remotion";
import { Cadres2, DUREE_CADRES2 } from "./videos/Cadres2";
import { DUREE_FILM2, Film2 } from "./videos/Film2";
import { DUREE_VARIANTE2, Variante2 } from "./videos/Variante2";
import { DUREE_ETALON, Etalon } from "./videos/Etalon";
import { DUREE_PRESENTATION, Presentation } from "./videos/Presentation";
import { Demo } from "./videos/Demo";
import { DEBUT, FIN } from "./videos/extrait/base";
import { Extrait } from "./videos/extrait/Extrait";
import { Film, IMAGES } from "./videos/film/Film";
import { Endroit, IMAGES as IMAGES_ENDROIT } from "./videos/endroit/Endroit";
import { Garder, IMAGES as IMAGES_GARDER } from "./videos/garder/Garder";
import { GarderV } from "./videos/garder-v/GarderV";
import { IMAGES as IMAGES_TRAVAIL, Travail } from "./videos/travail/Travail";
import { IMAGES as IMAGES_SUITE, Suite } from "./videos/suite/Suite";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoPose, DUREE_POSE } from "./videos/DemoPose";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
import { DUREE2, Omega2 } from "./videos/Omega2";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Extrait" component={Extrait} width={1920} height={1080} fps={FPS} durationInFrames={(FIN - DEBUT) * 2} />
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES * (FPS / 30)} />
  <Composition id="Travail" component={Travail} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_TRAVAIL * (FPS / 30)} />
  <Composition id="Garder" component={Garder} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_GARDER * (FPS / 30)} />
  <Composition id="GarderV" component={GarderV} width={1080} height={1920} fps={FPS} durationInFrames={IMAGES_GARDER * (FPS / 30)} />
  <Composition id="Endroit" component={Endroit} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_ENDROIT * (FPS / 30)} />
  <Composition id="Suite" component={Suite} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_SUITE * (FPS / 30)} />
  <Composition id="Etalon" component={Etalon} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_ETALON * (FPS / 30)} />
  <Composition id="Cadres2" component={Cadres2} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CADRES2 * (FPS / 30)} />
  <Composition id="Film2" component={Film2} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_FILM2 * (FPS / 30)} />
  <Composition id="Variante2" component={Variante2} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_VARIANTE2 * (FPS / 30)} />
  <Composition id="Presentation" component={Presentation} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PRESENTATION * (FPS / 30)} />
  <Composition id="Pose" component={DemoPose} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_POSE * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} />
  <Composition id="Omega2" component={Omega2} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(DUREE2 * FPS)} /></>);
