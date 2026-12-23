import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { A, AvecSous, DUREE, Polices } from "./base";
import { AvecLangue, Langue } from "./gestes/cadre";
import { GESTES } from "./gestes/tous";
import { Film, FIN } from "./Film";

type P = { S: number; l: Langue; g: string };
const Extrait: React.FC<P> = ({ S, l, g }) => { const G = GESTES[g]; return <AbsoluteFill><Polices><AvecSous S={S}><AvecLangue l={l}><G /></AvecLangue></AvecSous></Polices></AbsoluteFill>; };
/** Une planche : des gestes en lignes, des instants en colonnes. Une seule image à rendre pour tout voir. */
const Planche: React.FC<{ g: string[]; t: number[]; l: Langue; k: number }> = ({ g, t, l, k }) => <AbsoluteFill style={{ background: "#333" }}><Polices><AvecLangue l={l}>{g.map((n, i) => t.map((x, j) => { const G = GESTES[n]; return <div key={n + x} style={{ position: "absolute", left: j * 1600 * k, top: i * 900 * k, width: 1600, height: 900, transform: `scale(${k * 0.99})`, transformOrigin: "0 0", overflow: "hidden" }}><A t={x}><G /></A></div>; }))}</AvecLangue></Polices></AbsoluteFill>;
const Bienvenue: React.FC<{ S: number; l: Langue }> = ({ S, l }) => <AbsoluteFill><Polices><AvecSous S={S}><AvecLangue l={l}><Film /></AvecLangue></AvecSous></Polices></AbsoluteFill>;
const PlancheFilm: React.FC<{ t: number[]; l: Langue; k: number; n: number }> = ({ t, l, k, n }) => <AbsoluteFill style={{ background: "#333" }}><Polices><AvecLangue l={l}>{t.map((x, i) => <div key={x} style={{ position: "absolute", left: (i % n) * 1920 * k, top: Math.floor(i / n) * 1080 * k, width: 1920, height: 1080, transform: `scale(${k * 0.99})`, transformOrigin: "0 0", overflow: "hidden" }}><A t={x}><Film /></A></div>)}</AvecLangue></Polices></AbsoluteFill>;
export const Root: React.FC = () => <>
  <Composition id="Extrait" component={Extrait} width={1600} height={900} fps={30} durationInFrames={192} defaultProps={{ S: 1, l: "fr", g: "banque" } as P} calculateMetadata={({ props }) => ({ durationInFrames: Math.round(DUREE * 30) * props.S })} />
  <Composition id="Planche" component={Planche} width={2400} height={1350} fps={30} durationInFrames={1} defaultProps={{ g: ["banque"], t: [0, 2, 4.8], l: "fr" as Langue, k: 0.5 }} calculateMetadata={({ props }) => ({ width: Math.round(1600 * props.k * props.t.length), height: Math.round(900 * props.k * props.g.length) })} />
  <Composition id="Bienvenue" component={Bienvenue} width={1920} height={1080} fps={60} durationInFrames={FIN * 60} defaultProps={{ S: 1, l: "fr" as Langue }} calculateMetadata={({ props }) => ({ durationInFrames: Math.round(FIN * 60) * props.S })} />
  <Composition id="PlancheFilm" component={PlancheFilm} width={2400} height={1350} fps={30} durationInFrames={1} defaultProps={{ t: [0, 2], l: "fr" as Langue, k: 0.4, n: 3 }} calculateMetadata={({ props }) => ({ width: Math.round(1920 * props.k * props.n), height: Math.round(1080 * props.k * Math.ceil(props.t.length / props.n)) })} />
</>;
