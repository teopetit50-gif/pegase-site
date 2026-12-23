import React from "react";
import { AbsoluteFill } from "remotion";
import { Rond } from "../extrait/base";
import { Symbole } from "../regle/pieces";
import { GEIST } from "../../kit/theme";
import { borne, C, Cadre, camera, Dit, Dite, F, TITRE, Trait, useT, va } from "./feuille";
import { Alerte, Ecoute, FENETRE, LISTE, ligneY, Liste, Logiciel, menu, Onze, Place, Vocal } from "./pieces";

/** LE FILM « Racontez-nous votre journée. » Texte et sources : decoupages/5.md. */
export const IMAGES = F.fin;

/** Les repos de la caméra. */
const DIRE: Cadre = { x: 48, y: -918, s: 1.25 }, PLAINTE: Cadre = { x: -80, y: -884, s: 1 }, HEURE: Cadre = { x: 0, y: -286, s: 1 }, RECAP: Cadre = { x: 820, y: 260, s: 1 };
const LIGNE: Cadre = { x: 1430, y: ligneY(11) + 20 - 236, s: 2 }, ENTIERE: Cadre = { x: 2120, y: 260, s: 1 }, PRES: Cadre = { x: 2196, y: 534, s: 1.9 }, MATIN: Cadre = { x: 2100, y: 1072, s: 1.2 }, TOUT: Cadre = { x: -70, y: -898, s: 0.34 };
/** La dernière vue : le chemin à gauche, en petit ; le logiciel à droite, sur la moitié de l'image. */
const LISTE_FIN = { x: 600, y: 278 }, FENETRE_FIN: Place = { x: 1560, y: -171, s: 1.8 };
const VUES: [number, number, Cadre][] = [
  [F.croyez - 8, 20, PLAINTE], [F.heure - 8, 24, HEURE], [F.ecrit - 10, 26, RECAP], [F.onze, 0, LIGNE], [F.treize - 6, 24, RECAP], [F.construit + 54, 26, ENTIERE], [F.construit + 116, 20, PRES], [F.reste - 12, 26, MATIN], [F.raconte, 0, PLAINTE], [F.devenu - 8, 32, TOUT],
];

/** Des carrés blancs qui tombent sur l'image : le passage d'acme (10,6 s), en clair. */
const Carres: React.FC<{ de: number }> = ({ de }) => { const t = useT(); if (t < de) return null; return <>{Array.from({ length: 16 * 9 }, (_, k) => { const x = k % 16, y = Math.floor(k / 16), v = Math.sin(k * 78.233 + 12.9898) * 43758.5453, r = v - Math.floor(v); return t >= de + r * 13 && <i key={k} style={{ position: "absolute", left: x * 80, top: y * 80, width: 80.5, height: 80.5, background: "#fff" }} />; })}</>; };

const Fin: React.FC = () => {
  const t = useT(), A = F.nom; if (t < A + 13) return null; const nom = t < F.appel;
  return <AbsoluteFill style={{ background: "#fff" }}>
    <div style={{ position: "absolute", left: 640, top: 0, width: 640, height: 720, overflow: "hidden" }}><div style={{ position: "absolute", left: 76, top: -20, clipPath: `inset(-10px -10px ${(1 - va(t, A + 14, 26)) * 101}% -10px)` }}><Symbole taille={760} couleur="#f3a57d" trait={1.5} /></div></div>
    {nom ? <><div style={{ position: "absolute", left: 60, top: 236, padding: "12px 24px 12px 20px", background: "#fff", display: "flex", alignItems: "center", gap: 24, opacity: borne((t - A - 12.5) / 4) }}><Rond r={46} signe="#fff" fond={C.orange} /><span style={{ fontSize: 104, ...TITRE, fontWeight: 560 }}>Omega</span></div><Dit x={82} y={396} t={50} texte="Racontez-nous votre journée." de={A + 28} pas={4} /></>
      : <><Dit x={82} y={256} t={68} texte={"Réservez votre\nappel offert"} de={F.appel} pas={3} /><div style={{ position: "absolute", left: 82, top: 420, display: "flex", alignItems: "center", gap: 20, fontSize: 68, ...TITRE }}><span style={{ position: "relative" }}><Dit x={0} y={0} t={68} texte="sur" de={F.appel + 12} /><span style={{ opacity: 0 }}>sur</span></span><span style={{ padding: "8px 26px 14px", background: C.orange, color: "#fff", fontWeight: 560, clipPath: `inset(0 ${(1 - va(t, F.appel + 15, 11)) * 100}% 0 0)` }}>omegaai.fr</span></div></>}
  </AbsoluteFill>;
};

export const Recit: React.FC = () => {
  const t = useT(), v = camera(t, DIRE, VUES), seul = t >= F.onze && t < F.treize + 18, voile = seul ? 1 - va(t, F.treize, 14) : 0, fin = t >= F.nom + 13;
  const Y = LISTE.y, y9 = ligneY(9) + 20, retour = t >= F.raconte, m = menu(FENETRE), mf = menu(FENETRE_FIN);
  return <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "scale(1.5)", transformOrigin: "0 0", fontFamily: GEIST, color: C.encre, textRendering: "geometricPrecision" }}>
    {!fin && <><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s}) rotate(0.002deg)` }}>
      <Trait s={v.s} d="M80,-656 H52 a12,12 0 0 0 -12,12 V120 a12,12 0 0 0 12,12 H80" de={F.heure - 6} duree={24} />
      {retour ? <><Trait s={v.s} d={`M40,120 V${LISTE_FIN.y + 22} a12,12 0 0 0 12,12 H600`} de={0} duree={1} /><Trait s={v.s} d={`M1200,${mf.y} H${mf.x}`} de={0} duree={1} /></>
        : <><Trait s={v.s} d={`M1200,132 H1338 a12,12 0 0 1 12,12 V${Y + 22} a12,12 0 0 0 12,12 H1450`} de={F.ecrit - 8} duree={24} />
          <Trait s={v.s} d={`M2050,${y9} H2142 a12,12 0 0 1 12,12 V${m.y - 12} a12,12 0 0 0 12,12 H${m.x}`} de={F.construit + 52} duree={26} /></>}
      <Vocal x={80} y={-780} />
      <Dite x={80} y={-700} t={45} texte="« Le stock, on le voit toujours trop tard. »" de={F.stock - 12} pas={[8, 14, 22, 26, 29, 34, 44, 50]} dure={62} />
      <Dite x={200} y={-586} t={45} texte="« Et chaque matin, je recopie les ventes. »" de={F.ventes} pas={[1, 5, 12, 22, 25, 34, 37]} dure={50} />
      <Dit x={80} y={-384} t={76} texte="Vous croyez vous plaindre." de={F.croyez + 6} a={F.ecrivez - 4} pas={4} />
      <Dit x={80} y={-384} t={76} texte="Vous écrivez votre logiciel." de={F.ecrivez} a={F.heure - 8} pas={5} />
      <Dit x={80} y={-384} t={72} texte="Vous avez raconté votre journée." de={F.raconte} pas={5} />
      <Dit x={80} y={-52} t={76} texte="Omega vous écoute une heure." de={F.heure + 6} a={F.ecrit - 10} pas={4} />
      {t >= F.heure - 8 && <Ecoute x={80} y={80} />}
      <Liste de={F.ecrit + 1} {...(retour ? LISTE_FIN : { x: LISTE.x, y: LISTE.y })} />
      <Dit x={880} y={508} t={57} texte={"Tout vous\nrevient par écrit,\nsujet par sujet."} de={F.ecrit + 8} a={F.onze} pas={[0, 4, 9, 14, 18, 30, 34, 37]} />
      <Dit x={880} y={540} t={57} texte={"Les treize autres\nn’ont pas bougé."} de={F.treize + 8} a={F.regle - 4} pas={3} />
      <Dit x={880} y={540} t={57} texte={"Ce qui existe,\non le règle."} de={F.regle} a={F.construit - 4} pas={3.4} />
      <Dit x={880} y={540} t={57} texte={"Ce qui n’existe pas,\non le construit."} de={F.construit} a={F.construit + 56} pas={3.4} />
      {t >= F.construit + 52 && <Logiciel p={retour ? FENETRE_FIN : FENETRE} />}
      {voile > 0 && <><i style={{ position: "absolute", left: 800, top: 200, width: 2600, height: 900, background: "#fff", opacity: voile }} /><Onze o={voile} />
        <Dite x={1750} ox="-50%" y={ligneY(11) - 146} t={52} texte="« Le 11 est faux. »" de={F.onze} a={F.vingt} coins={5} />
        <Dite x={1750} ox="-50%" y={ligneY(11) - 104} t={27} texte="« On commande à vingt cartons, pas à dix. »" de={F.vingt} a={F.treize - 2} pas={[1, 4, 14, 17, 26, 38, 43, 46]} dure={58} coins={4} /></>}
      {t >= F.reste - 2 && t < F.raconte && <><Trait s={1} d={`M2050,${ligneY(11) + 20} H2178 a12,12 0 0 1 12,12 V1434 a12,12 0 0 0 12,12 H2263`} de={F.reste - 2} duree={46} />
        <Dit x={2263} y={1240} t={68} texte="6 h. Il en reste dix-neuf." de={F.reste + 3} a={F.savez - 4} pas={[0, 0, 33, 36, 40, 44]} /><Dit x={2263} y={1240} t={68} texte="Vous le savez avant d’ouvrir." de={F.savez} pas={4} /><Alerte x={2263} y={1378} de={F.reste + 44} /></>}
      <Dit x={1560} y={-782} t={208} texte={"C’est devenu\nvotre logiciel."} de={F.devenu + 20} pas={5} />
    </div><Carres de={F.nom} /></>}
    <Fin />
  </div></AbsoluteFill>;
};
