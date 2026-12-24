import React from "react";
import { AbsoluteFill } from "remotion";
import { Decor } from "../../kit/Decor";
import { GEIST } from "../../kit/theme";
import { Curseur, Rond } from "../extrait/base";
import { Symbole } from "../regle/pieces";
import { borne, C, Cadre, TITRE, useT, va } from "../recit/feuille";
import { Balayage, camera, F, Fil, file, front, mosaique, pose } from "../journee/passages";
import { BORDG, Briques, Claque, Construit, Coureur, descend, Devient, Ecoute, ENTREE, Entendus, Fenetre, Liste, Main, Matin, P0, Phrase, Plainte, Recopie, Revient, SORTIE, Vocal } from "./pieces";
import { BAS, cadreLigne, CARTE, COURTE, DIRE, ENTIERE, FENETRE, FERMEE, FIN, GRAND, HEURE, LA, LIGNE, LISTE, ligneY, OREILLE, PHRASE, PLAQUE, PLAQUE9, Plein, pose2, RECAP, SOUS, TABLEURS, TOUT, VOCAL, X } from "./place";

/** LE FILM 5 EN HAUTEUR, « Racontez-nous votre journée. », d'après la version 10 : mêmes phrases, mêmes instants, mêmes passages. Les places : `place.tsx`. Texte et sources : decoupages/5.md. */
export const IMAGES = F.fin;

const EFFACE = F.croyez - 9, PASSE = F.raconte - 9, DUREE = 17;
/** Les repos de la caméra : une hauteur d'écran d'un plan à l'autre, on descend. */
const VUES: [number, number, Cadre][] = [
  [F.heure - 5, 19, HEURE], [F.ecrit, 0, RECAP], [F.faux - 5, 19, LIGNE], [F.existe - 7, 21, RECAP], [F.fenetre - 2, 22, ENTIERE], [PASSE - 1, 0, DIRE], [F.devenu - 6, 26, TOUT],
];
/** Les deux rideaux de carrés, sur toute la largeur. `BORD` : l'ancien texte s'arrête avant les premiers carrés, le nouveau commence après les derniers. Aucun carré ne passe sur une lettre. */
const BANDE = 170, COTE = 36, BORD = BANDE * 1.35;
/** La mosaïque de la fin : tout le chemin, entre ces deux hauteurs. */
const MY = 112, MH = 1066, NX = 9, NY = 13;

const Fin: React.FC = () => {
  const t = useT(), A = F.nom, P = F.appel; if (t < A) return null;
  const c = t < A + 16 ? mosaique(t, A, 13, NX, NY, LA, MH) : null, g = 1 - pose(t, P + 9, 1.4), r = 58, h = 112, w = 420, cx = X + r, cy = 694, bx = X + 133, by = 812, d = 1 - file(t, P + 1, 13), l = 2 * r + (w - 2 * r) * g;
  return <><div style={{ position: "absolute", left: 0, top: MY, width: LA, height: MH, clipPath: c ? `path("${c.la || "M0 0"}")` : undefined }}><Plein style={{ top: -MY }}>
    <div style={{ position: "absolute", left: 130, top: 176, clipPath: `inset(-10px -10px ${(1 - va(t, A + 6, 64)) * 101}% -10px)` }}><Symbole taille={420} couleur="#f3a57d" trait={1.9} /></div>
    <Phrase x={cx + r + 26} y={cy - 74} t={130} texte="Omega" de={A - 20} a={P - 7} />
    <Phrase x={X} y={800} t={47} texte="Racontez-nous votre journée." de={A + 12} a={P - 6} pas={2.6} />
    <Phrase x={X} y={626} t={80} texte={"Réservez votre\nappel offert"} de={P + 9} />
    <Phrase x={X} y={by + 10} t={80} texte="sur" de={P + 17} />
    <div style={{ position: "absolute", left: bx, top: by, width: w, height: h, transform: `translate(${(cx - bx - r) * d}px,${(cy - by - h / 2) * d}px) scale(${1 - 0.035 * (va(t, P + 62, 2.5) - va(t, P + 64.5, 4))})` }}>
      <div style={{ position: "absolute", left: 0, top: (h / 2 - r) * (1 - g), width: l, height: 2 * r + (h - 2 * r) * g, borderRadius: r * (1 - g), background: C.orange, overflow: "hidden" }}><Rond r={r} signe="#fff" fond="transparent" style={{ position: "absolute", left: 0, top: 0, opacity: 1 - borne((t - P - 7) / 4) }} />
        {t >= P + 12 && <div style={{ position: "absolute", left: 30, top: 10, fontSize: 80, ...TITRE, clipPath: "inset(-.06em -.2em -.1em)" }}><span style={{ display: "inline-block", color: "#fff", transform: `translateY(${pose(t, P + 12) * 1.3}em)` }}>omegaai.fr</span></div>}</div>
    </div>
    {t >= P && <Curseur x={(t < P + 36 ? -2000 : 0) + bx + w - 26 + 200 * (1 - va(t, P + 36, 20))} y={by + h - 14 + 440 * (1 - va(t, P + 36, 20))} k={0.9 * (1 - 0.14 * (va(t, P + 62, 2.5) - va(t, P + 64.5, 3)))} />}
  </Plein></div>{c && c.neufs && <svg width={LA} height={MH} style={{ position: "absolute", left: 0, top: MY }}><path d={c.neufs} fill={C.orange} /></svg>}</>;
};

/** Le chemin de la dernière vue, donné à l'écran : de la plainte à la carte d'écoute, puis à la ligne 9, le tout entre les deux colonnes ; ensuite le long du bord droit, jusqu'à la ligne du menu. */
const GOUTTE = pose2(342, 0).x, DROITE = pose2(696, 0).x, PY = PLAQUE.y + PLAQUE.h / 2, NY9 = FIN.ligne.y + ((LISTE.pas + FERMEE.plus) / 2) * FIN.ligne.s, NXF = FIN.ligne.x + FERMEE.l * FIN.ligne.s, MENU = cadreLigne(FIN.fenetre), MYF = MENU.y + MENU.h / 2, MXF = MENU.x + MENU.l;

export const JourneeV: React.FC = () => {
  const t = useT(), v = camera(t, DIRE, VUES), retour = t >= PASSE - 1, y9 = ligneY(9) + LISTE.pas / 2, VY = VOCAL.y + VOCAL.h / 2, OY = OREILLE.y + 54;
  const ferme = file(t, F.faux - 5, 17) - file(t, F.existe - 7, 19), f1 = front(t, EFFACE, DUREE, LA, BANDE), f2 = front(t, PASSE, DUREE, LA, BANDE), fini = t >= F.nom + 16;
  const milieu = LISTE.x + FERMEE.l / 2, haut9 = ligneY(9) - 104;
  /* tant que la caméra n'a pas bougé, aucune rotation : elle décalait les tableurs d'un demi-pixel quand un mot de la plaque s'allumait */
  const monde = <Plein style={{ transformOrigin: "0 0", transform: t < F.heure - 5 ? undefined : `translate(${v.x}px,${v.y}px) scale(${v.s}) rotate(0.002deg)` }}>
    {retour ? <><Fil s={v.s} d={`M${PLAQUE.x + PLAQUE.l},${PY} H${FIN.oreille.x}`} de={F.devenu} duree={12} /><Fil s={v.s} d={`M${GOUTTE},${PY} V${NY9 - 14} a14,14 0 0 0 14,14 H${FIN.ligne.x}`} de={F.devenu + 8} duree={10} /><Fil s={v.s} d={`M${NXF},${NY9} H${DROITE - 14} a14,14 0 0 1 14,14 V${MYF - 14} a14,14 0 0 1 -14,14 H${MXF}`} de={F.devenu + 14} duree={12} /></>
      : <><Fil s={v.s} d={`M${VOCAL.x},${VY} H${BORDG + 12} a12,12 0 0 0 -12,12 V${OY - 12} a12,12 0 0 0 12,12 H${OREILLE.x}`} de={F.heure - 7} duree={18} fuit={F.heure + 5} /><Fil s={v.s} d={`M${SORTIE},${y9} H${ENTREE - 14} a14,14 0 0 1 14,14 V${FENETRE.y}`} de={F.fenetre - 2} duree={13} fuit={F.fenetre + 12} /></>}
    {t < F.ecrit || retour ? <><Vocal /><Plainte eteint={retour ? 0 : borne((t - F.ecrivez - 3) / 4)} /></> : null}
    {t < F.croyez + 9 && <Plein style={{ clipPath: t >= EFFACE ? `inset(0 ${Math.max(0, LA - f1 + BORD)}px 0 0)` : undefined }}><Recopie /></Plein>}
    {!retour && t < F.ecrit && <Plein style={{ transform: `translateY(${descend(t)}px)`, clipPath: t < EFFACE + DUREE ? `inset(0 0 0 ${Math.max(0, f1 + BORD)}px)` : undefined }}><Phrase x={X} y={SOUS} t={GRAND} texte={"Vous croyez\nvous plaindre."} de={F.croyez + 5} a={F.ecrivez - 5} reste={1} /><Phrase x={X} y={SOUS} t={GRAND} texte={"Vous écrivez\nvotre logiciel."} de={F.ecrivez} a={F.heure - 9} garde={1} pas={2} /></Plein>}
    {retour && <Phrase x={X} y={BAS} t={GRAND} texte={"Vous avez raconté\nvotre journée."} de={F.raconte + 6} a={F.devenu + 7} pas={2.4} />}
    {(t < F.ecrit || retour) && <Briques reste={retour} />}
    {!retour && t < F.ecrit + 14 && <Phrase x={X} y={HEURE.y + 172} t={GRAND} texte={"Omega vous écoute\nune heure."} de={F.heure + 8.5} a={F.ecrit - 7} />}
    {t >= F.heure - 6 && t < F.ecrit && <><Entendus /><Ecoute /><Coureur /></>}
    {!retour && <Devient />}
    {!retour && <Liste de={F.ecrit} x={LISTE.x} y={LISTE.y} ferme={ferme} />}
    <Phrase x={LISTE.x} y={160} t={PHRASE} texte={"Tout vous\nrevient par écrit."} de={F.ecrit + 9} a={F.faux - 9} />
    <Claque x={milieu} y={haut9} t={PLAQUE9} texte={"«\u00a0Le 9 est faux.\u00a0»"} de={F.faux + 3} a={F.huit} elan={0.5} />
    <Claque x={milieu} y={haut9} t={PLAQUE9} texte={"«\u00a0La réunion est à 8\u00a0h.\u00a0»"} de={F.huit} a={F.existe - 2} elan={0.16} />
    <Phrase x={LISTE.x} y={160} t={PHRASE} texte={"Ce qui existe,\non le règle."} de={F.existe + 5} a={F.pas - 7} reste={2} />
    <Phrase x={LISTE.x} y={160} t={PHRASE} texte={"Ce qui n’existe pas,\non le construit."} de={F.pas} a={F.fenetre - 4} garde={2} />
    {!retour && <Construit />}
    {retour && t >= F.devenu - 7 && <><div style={{ position: "absolute", left: FIN.oreille.x, top: FIN.oreille.y, transformOrigin: "0 0", transform: `scale(${FIN.oreille.s}) translate(${-OREILLE.x}px,${-OREILLE.y}px)` }}><Ecoute finie /></div>
      <div style={{ position: "absolute", left: FIN.ligne.x, top: FIN.ligne.y, transformOrigin: "0 0", transform: `scale(${FIN.ligne.s})` }}><Liste de={F.ecrit} x={0} y={-P0} nette ferme={1} /></div>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${1900 * pose(t, F.devenu + 1, 0.95)}px)` }}><Fenetre p={FIN.fenetre} menu={1} ligne={1} h={COURTE} cadre={t >= F.devenu + 60 ? 1 : 0} /></div>
      <Revient P={[[PLAQUE.x + PLAQUE.l, PY], [GOUTTE, PY], [GOUTTE, NY9], [FIN.ligne.x - 22, NY9]]} de={F.devenu + 26} duree={23} /><Revient P={[[NXF + 22, NY9], [DROITE, NY9], [DROITE, MYF], [MXF + 26, MYF]]} de={F.devenu + 49} duree={11} />
      <Phrase x={FIN.phrase.x} y={FIN.phrase.y} t={FIN.phrase.s} texte="C’est devenu votre logiciel." de={F.devenu + 14} pas={2.6} /></>}
  </Plein>;
  /* pas de cache : ce qui part s'efface lui-même, le fond du film reste entier. Au tableau du matin, la fenêtre pâlit ; à la fin, les carrés découpent le chemin. */
  const pale = !retour && t >= F.sept - 1 ? 1 - borne((t - F.sept + 1) / 3) : 1, carres = t >= F.nom && !fini ? mosaique(t, F.nom, 13, NX, NY, LA, MH).reste : null;
  const matin = t >= F.sept - 1 && t < F.raconte + 9 && <Plein style={{ transform: "rotate(0.002deg)", clipPath: t >= PASSE ? `inset(0 ${Math.max(0, LA - f2 + BORD)}px 0 0)` : undefined }}>
    <Matin /><Phrase x={X} y={CARTE.y - 88} t={PHRASE} texte={"7\u00a0h\u00a030. Vos ventes sont là."} de={F.sept + 2} a={F.rien - 3} /><Phrase x={X} y={CARTE.y - 88} t={PHRASE} texte="Vous n’avez rien recopié." de={F.rien} /></Plein>;
  return <AbsoluteFill style={{ overflow: "hidden" }}><Decor /><Plein style={{ transform: "scale(1.5)", transformOrigin: "0 0", fontFamily: GEIST, color: C.encre, textRendering: "geometricPrecision" }}>
    {!fini && pale > 0 && <Plein style={{ opacity: pale, clipPath: carres !== null ? undefined : retour && t < PASSE + DUREE ? `inset(0 0 0 ${Math.max(0, f2 + BORD)}px)` : undefined }}>{carres === null ? monde : <div style={{ position: "absolute", left: 0, top: MY, width: LA, height: MH, clipPath: `path("M-2000 -2000H3000V0H-2000Z M-2000 ${MH}H3000V3000H-2000Z ${carres}")` }}><Plein style={{ top: -MY }}>{monde}</Plein></div>}</Plein>}<Main />{matin}
    <Balayage de={EFFACE} duree={DUREE} x={0} y={TABLEURS.y - 20} l={LA} h={COTE * 15} cote={COTE} bande={BANDE} /><Balayage de={PASSE} duree={DUREE} x={0} y={VOCAL.y - 18} l={LA} h={COTE * 22} cote={COTE} bande={BANDE} />
    <Fin />
  </Plein></AbsoluteFill>;
};
