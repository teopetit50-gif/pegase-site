import React from "react";
import { AbsoluteFill } from "remotion";
import { Curseur, Rond } from "../extrait/base";
import { Symbole } from "../regle/pieces";
import { GEIST } from "../../kit/theme";
import { BOITES } from "../../kit/omega";
import { borne, C, Cadre, Dite, TITRE, Trait, useT, va } from "../recit/feuille";
import { FENETRE, LISTE, ligneY, menu, Place } from "../recit/pieces";
import { Balayage, camera, Claque, F, file, front, mosaique, Phrase, pose } from "./passages";
import { Briques, Construit, Coureur, Devient, Ecoute, Entendus, Fenetre, Liste, Main, Matin, Recopie, Revient, Vocal } from "./pieces";

/** LE FILM « Racontez-nous votre journée. », version 9. Texte et sources : decoupages/5.md. */
export const IMAGES = F.fin;

const EFFACE = F.croyez - 9, PASSE = F.raconte - 9, DUREE = 17;
/** Les repos de la caméra. */
const DIRE: Cadre = { x: 0, y: -844, s: 1 }, HEURE: Cadre = { x: 0, y: -262, s: 1 }, RECAP: Cadre = { x: 820, y: 260, s: 1 }, LIGNE: Cadre = { x: 1430, y: ligneY(9) + 20 - 236, s: 2 };
const ENTIERE: Cadre = { x: 2120, y: 260, s: 1 }, PRES: Cadre = { x: 2196, y: 534, s: 1.9 }, TOUT: Cadre = { x: -70, y: -898, s: 0.34 };
/** La dernière vue : le chemin à gauche, en petit ; le logiciel à droite, sur la moitié de l'image. */
const LISTE_FIN = { x: 600, y: 278 }, FIN: Place = { x: 1560, y: -171, s: 1.8 };
const VUES: [number, number, Cadre][] = [
  [F.heure - 5, 19, HEURE], [F.ecrit, 0, RECAP], [F.faux - 5, 19, LIGNE], [F.existe - 7, 21, RECAP], [F.fenetre - 2, 22, ENTIERE], [F.menu, 20, PRES], [PASSE - 1, 0, DIRE], [F.devenu - 6, 26, TOUT],
];
const LG = BOITES["recit-ligne"];

const Fin: React.FC = () => {
  const t = useT(), A = F.nom, P = F.appel; if (t < A) return null; const m = t < A + 16 ? mosaique(t, A, 13, 16, 9, 1280, 720) : null, g = 1 - pose(t, P + 9, 1.4), w = 327, h = 88, r = 46, dx = 126 - 201, dy = 294 - 460, d = 1 - file(t, P + 1, 13), l = 2 * r + (w - 2 * r) * g;
  return <><AbsoluteFill style={{ width: 1280, height: 720, background: "#fff", clipPath: m ? `path("${m.la || "M0 0"}")` : undefined }}>
    <div style={{ position: "absolute", left: 640, top: 0, width: 640, height: 720, overflow: "hidden" }}><div style={{ position: "absolute", left: 76, top: -20, clipPath: `inset(-10px -10px ${(1 - va(t, A + 6, 64)) * 101}% -10px)` }}><Symbole taille={760} couleur="#f3a57d" trait={1.5} /></div></div>
    <Phrase x={196} y={236} t={104} texte="Omega" de={A - 20} a={P - 7} />
    <Phrase x={82} y={396} t={50} texte="Racontez-nous votre journée." de={A + 12} a={P - 6} pas={2.6} />
    <Phrase x={82} y={264} t={62} texte={"Réservez votre\nappel offert"} de={P + 9} />
    <Phrase x={82} y={425} t={62} texte="sur" de={P + 17} />
    <div style={{ position: "absolute", left: 201, top: 416, width: w, height: h, transform: `translate(${dx * d}px,${dy * d}px) scale(${1 - 0.035 * (va(t, P + 62, 2.5) - va(t, P + 64.5, 4))})` }}>
      <div style={{ position: "absolute", left: -r * (1 - g), top: (h - 2 * r) / 2 * (1 - g), width: l, height: 2 * r + (h - 2 * r) * g, borderRadius: r * (1 - g), background: C.orange, overflow: "hidden" }}><Rond r={r} signe="#fff" fond="transparent" style={{ position: "absolute", left: 0, top: 0, opacity: 1 - borne((t - P - 7) / 4) }} /></div>
      {t >= P + 12 && <div style={{ position: "absolute", left: 26, top: 9, fontSize: 62, ...TITRE, clipPath: "inset(-.06em -.2em -.1em)" }}><span style={{ display: "inline-block", color: "#fff", transform: `translateY(${pose(t, P + 12) * 1.3}em)` }}>omegaai.fr</span></div>}
    </div>
    {t >= P && <Curseur x={(t < P + 36 ? -900 : 0) + 510 + 330 * (1 - va(t, P + 36, 20))} y={480 + 260 * (1 - va(t, P + 36, 20))} k={0.95 * (1 - 0.14 * (va(t, P + 62, 2.5) - va(t, P + 64.5, 3)))} />}
  </AbsoluteFill>{m && m.neufs && <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0 }}><path d={m.neufs} fill={C.orange} /></svg>}</>;
};

export const Journee: React.FC = () => {
  const t = useT(), v = camera(t, DIRE, VUES), retour = t >= PASSE - 1, m = menu(FENETRE), mf = menu(FIN), y9 = ligneY(9) + 20;
  const ouvre = file(t, F.faux - 5, 17) - file(t, F.existe - 7, 19), f1 = front(t, EFFACE, DUREE, 1280, 260), f2 = front(t, PASSE, DUREE, 1280, 260), fini = t >= F.nom + 16;
  const monde = <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s}) rotate(0.002deg)` }}>
    <Trait s={v.s} d="M80,-748 H52 a12,12 0 0 0 -12,12 V120 a12,12 0 0 0 12,12 H80" de={retour ? 0 : F.heure - 7} duree={retour ? 1 : 18} />
    {retour ? <><Trait s={v.s} d={`M40,120 V${LISTE_FIN.y + 22} a12,12 0 0 0 12,12 H600`} de={0} duree={1} /><Trait s={v.s} d={`M1200,${mf.y} H${mf.x}`} de={F.devenu + 6} duree={14} /></>
      : <><Trait s={v.s} d={`M2050,${y9} H2142 a12,12 0 0 1 12,12 V${m.y - 12} a12,12 0 0 0 12,12 H${m.x}`} de={F.fenetre - 2} duree={13} /></>}
    <Vocal x={80} y={-780} />
    <Dite x={80} y={-700} t={42} texte={"«\u00a0Chaque matin, avant la réunion, je recopie les ventes.\u00a0»"} de={-12} pas={[8, 15, 25, 32, 36, 47, 52, 64, 69]} dure={86} />
    {t < F.croyez + 9 && <div style={{ position: "absolute", left: 0, top: -540, width: 1280, height: 420, clipPath: t >= EFFACE ? `inset(0 ${Math.max(0, 1280 - f1)}px 0 0)` : undefined }}><Recopie x={80} y={26} /></div>}
    {!retour && <><Phrase x={80} y={-366} t={64} texte="Vous croyez vous plaindre." de={F.croyez} a={F.ecrivez - 3} reste={1} /><Phrase x={80} y={-366} t={64} texte="Vous écrivez votre logiciel." de={F.ecrivez} a={F.heure - 9} garde={1} pas={2} /></>}
    {retour && <Phrase x={80} y={-366} t={64} texte="Vous avez raconté votre journée." de={F.raconte + 1} pas={2.4} />}
    <Phrase x={80} y={-38} t={64} texte="Omega vous écoute une heure." de={F.heure + 8.5} a={retour ? 0 : F.ecrit - 7} />
    {t >= F.heure - 6 && (t < F.ecrit || retour) && <><Entendus y={208} fini={retour} /><Ecoute x={80} y={80} finie={retour} /><Coureur /></>}
    <Briques reste={retour} />{!retour && <><Devient x={80 + RECAP.x - HEURE.x} y={80 + RECAP.y - HEURE.y} /></>}
    <Liste de={F.ecrit} {...(retour ? LISTE_FIN : { x: LISTE.x, y: LISTE.y })} nette={retour} ouvre={ouvre} />
    <Phrase x={880} y={540} t={57} texte={"Tout vous\nrevient par écrit."} de={F.ecrit + 8} a={F.faux - 9} />
    <Claque x={1750} y={ligneY(9) - 104} t={33} texte={"«\u00a0Le 9 est faux.\u00a0»"} de={F.faux + 3} a={F.huit} />
    <Claque x={1750} y={ligneY(9) - 100} t={31} texte={"«\u00a0La réunion est à 8\u00a0h.\u00a0»"} de={F.huit} a={F.existe - 2} />
    <Phrase x={880} y={540} t={57} texte={"Ce qui existe,\non le règle."} de={F.existe + 5} a={F.pas - 3} reste={2} />
    <Phrase x={880} y={540} t={57} texte={"Ce qui n’existe pas,\non le construit."} de={F.pas} a={F.fenetre - 4} garde={2} />
    {!retour && <Construit />}
    {retour && <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${900 * pose(t, F.devenu + 1, 0.95)}px)` }}><Fenetre p={FIN} q={1} cadre={t >= F.devenu + 58 ? 1 : 0} /></div>}
    {retour && <Revient P={[[40, -654], [40, 300], [600, 300], [600, mf.y], [mf.x, mf.y]]} de={F.devenu + 26} duree={33} />}
    <Phrase x={1560} y={-734} t={180} texte={"C’est devenu\nvotre logiciel."} de={F.devenu + 14} pas={3} />
  </div>;
  const d = { x: (FENETRE.x + (LG.x - 2) * FENETRE.s - PRES.x) * PRES.s, y: (FENETRE.y + (LG.y - 1) * FENETRE.s - PRES.y) * PRES.s, l: (LG.l + 4) * FENETRE.s * PRES.s, h: (LG.h + 2) * FENETRE.s * PRES.s };
  const matin = t >= F.sept && t < F.raconte + 9 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "rotate(0.002deg)", clipPath: t >= PASSE ? `inset(0 ${Math.max(0, 1280 - f2)}px 0 0)` : undefined }}>
    <Matin d={d} /><Phrase x={80} y={168} t={60} texte={"7\u00a0h\u00a030. Vos ventes sont là."} de={F.sept + 5} a={F.rien - 3} /><Phrase x={80} y={168} t={60} texte="Vous n’avez rien recopié." de={F.rien} /></div>;
  return <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "scale(1.5)", transformOrigin: "0 0", fontFamily: GEIST, color: C.encre, textRendering: "geometricPrecision" }}>
    {!fini && monde}<Main d={d} />{matin}
    <Balayage de={EFFACE} duree={DUREE} y={280} h={440} /><Balayage de={PASSE} duree={DUREE} />
    <Fin />
  </div></AbsoluteFill>;
};
