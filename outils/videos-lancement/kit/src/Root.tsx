import React from "react";
import { Composition } from "remotion";
import { DUREE_ETALON, Etalon } from "./videos/Etalon";
import { DUREE_PRESENTATION, Presentation } from "./videos/Presentation";
import { Demandes, DUREE_DEMANDES } from "./videos/Demandes";
import { Demo } from "./videos/Demo";
import { DEBUT, FIN } from "./videos/extrait/base";
import { Extrait } from "./videos/extrait/Extrait";
import { Film, IMAGES } from "./videos/film/Film";
import { IMAGES as IMAGES_TRAVAIL, Travail } from "./videos/travail/Travail";
import { Equipes, IMAGES as IMAGES_EQUIPES } from "./videos/equipes/Equipes";
import { IMAGES as IMAGES_PRETE, Prete } from "./videos/prete/Prete";
import { PreteV } from "./videos/prete-v/Prete";
import { IMAGES as IMAGES_SUITE, Suite } from "./videos/suite/Suite";
import { DemoCartes, DUREE_CARTES } from "./videos/DemoCartes";
import { DemoPose, DUREE_POSE } from "./videos/DemoPose";
import { DemoTransitions, DUREE_TRANSITIONS } from "./videos/DemoTransitions";
import { DUREE_3, Omega3, PageDemande, PageFacture } from "./videos/Omega3";
/** 60 i/s, comme les références. Dans le code, tout se règle en base 30 (useF, Plan). */
export const FPS = 60;
export const Root: React.FC = () => (<><Composition id="Demo" component={Demo} width={1920} height={1080} fps={FPS} durationInFrames={480 * (FPS / 30)} />
  <Composition id="Extrait" component={Extrait} width={1920} height={1080} fps={FPS} durationInFrames={(FIN - DEBUT) * 2} />
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES * (FPS / 30)} />
  <Composition id="Travail" component={Travail} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_TRAVAIL * (FPS / 30)} />
  <Composition id="Equipes" component={Equipes} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_EQUIPES * (FPS / 30)} />
  <Composition id="Prete" component={Prete} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_PRETE * (FPS / 30)} />
  <Composition id="PreteV" component={PreteV} width={1080} height={1920} fps={FPS} durationInFrames={IMAGES_PRETE * (FPS / 30)} />
  <Composition id="Suite" component={Suite} width={1920} height={1080} fps={FPS} durationInFrames={IMAGES_SUITE * (FPS / 30)} />
  <Composition id="Etalon" component={Etalon} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_ETALON * (FPS / 30)} />
  <Composition id="Presentation" component={Presentation} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_PRESENTATION * (FPS / 30)} />
  <Composition id="Demandes" component={Demandes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_DEMANDES * (FPS / 30)} />
  <Composition id="Pose" component={DemoPose} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_POSE * (FPS / 30)} />
  <Composition id="Transitions" component={DemoTransitions} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_TRANSITIONS * (FPS / 30)} />
  <Composition id="Cartes" component={DemoCartes} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_CARTES * (FPS / 30)} />
  <Composition id="Omega3" component={Omega3} width={1920} height={1080} fps={FPS} durationInFrames={DUREE_3 * (FPS / 30)} />
  <Composition id="Facture" component={PageFacture} width={900} height={1273} fps={FPS} durationInFrames={1} />
  <Composition id="Demande" component={PageDemande} width={940} height={880} fps={FPS} durationInFrames={60} /></>);
