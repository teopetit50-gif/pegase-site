import React from "react";
import { Composition, registerRoot } from "remotion";
import { DUREE, EtalonPassages } from "./videos/EtalonPassages";
/* Entrée séparée : elle ne touche pas à Root.tsx, que les autres vidéos modifient. */
registerRoot(() => <Composition id="EtalonPassages" component={EtalonPassages} durationInFrames={DUREE * 2} fps={60} width={1920} height={1080} />);
