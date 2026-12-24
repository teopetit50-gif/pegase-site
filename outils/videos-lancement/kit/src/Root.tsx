import React from "react";
import { Composition } from "remotion";
import { DUREE_ETALON, Etalon } from "./videos/Etalon";
import { DUREE_PRESENTATION, Presentation } from "./videos/Presentation";
import { Demo } from "./videos/Demo";
import { DUREE_5, Omega5 } from "./videos/Omega5";
import { DUREE_REGLE5, Regle5 } from "./videos/Regle5";
import { Cadres5, DUREE_CADRES5 } from "./videos/Cadres5";
import { DUREE_PLANCHE5, Planche5 } from "./videos/Planche5";
import { DEBUT, FIN } from "./videos/extrait/base";
import { Extrait } from "./videos/extrait/Extrait";
import { Film, IMAGES } from "./videos/film/Film";
import { IMAGES as IMAGES_RECIT, Recit } from "./videos/recit/Recit";
import { IMAGES as IMAGES_JOURNEE, Journee } from "./videos/journee/Journee";
import { JourneeV } from "./videos/journee-v/Journee";
import { IMAGES as IMAGES_REGLE, RegleSurVous } from "./videos/reglesurvous/RegleSurVous";
import { IMAGES as IMAGES_TRAVAIL, Travail } from "./videos/travail/Travail";
import { IMAGES as IMAGES_SUITE, Suite } from "./videos/suite/Suite";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoPose, DUREE_POSE } from "./videos/DemoPose";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Omega5" component={Omega5} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_5 * (FPS / 30)} />
  <Composition id="Cadres5" component={Cadres5} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CADRES5 * (FPS / 30)} />
  <Composition id="Planche5" component={Planche5} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PLANCHE5 * (FPS / 30)} />
  <Composition id="Regle5" component={Regle5} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_REGLE5 * (FPS / 30)} />
  <Composition id="Extrait" component={Extrait} width={1920} height={1080} fps={FPS} durationInFrames={(FIN - DEBUT) * 2} />
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES * (FPS / 30)} />
  <Composition id="Travail" component={Travail} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_TRAVAIL * (FPS / 30)} />
  <Composition id="Recit" component={Recit} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_RECIT * (FPS / 30)} />
  <Composition id="Journee" component={Journee} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_JOURNEE * (FPS / 30)} />
  <Composition id="JourneeV" component={JourneeV} width={1080} height={1920} fps={FPS} durationInFrames={IMAGES_JOURNEE * (FPS / 30)} />
  <Composition id="RegleSurVous" component={RegleSurVous} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_REGLE * (FPS / 30)} />
  <Composition id="Suite" component={Suite} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_SUITE * (FPS / 30)} />
  <Composition id="Etalon" component={Etalon} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_ETALON * (FPS / 30)} />
  <Composition id="Presentation" component={Presentation} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PRESENTATION * (FPS / 30)} />
  <Composition id="Pose" component={DemoPose} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_POSE * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} /></>);
