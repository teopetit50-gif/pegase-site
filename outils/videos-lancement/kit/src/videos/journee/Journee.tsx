import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Curseur, Rond } from "../extrait/base";
import { Symbole } from "../regle/pieces";
import { GEIST } from "../../kit/theme";
import { borne, C, Cadre, Dite, TITRE, useT, va } from "../recit/feuille";
import { LISTE, ligneY, menu, Place } from "../recit/pieces";
import { Balayage, camera, centre, Claque, F, Fil, file, front, mosaique, Phrase, pose, sous } from "./passages";
import { Briques, cadreMenu, CARTE, Construit, Coureur, Devient, Ecoute, Entendus, FENETRE, Fenetre, Liste, Main, Matin, Recopie, Revient, Vocal } from "./pieces";

/** LE FILM « Racontez-nous votre journée. », version 10 : la version 9, vue de moins près (REGLES § 0, « Pas trop près »). Texte et sources : decoupages/5.md. */
export const IMAGES = F.fin;

const EFFACE = F.croyez - 9, PASSE = F.raconte - 9, DUREE = 17;
/** Les repos de la caméra. Une fenêtre : 65 % de la hauteur. Une carte : la moitié de la largeur. Phrase et objet : un seul bloc, au centre. */
const DIRE = centre(640, -520, 0.72), HEURE = centre(640, 118, 0.57), RECAP = centre(1547, 620, 0.73), LIGNE = centre(1750, 660, 1.05);
const ENTIERE = centre(FENETRE.x + 540 * FENETRE.s, FENETRE.y + 353 * FENETRE.s, 0.72), TOUT = centre(1397, 69, 0.33);
/** La dernière vue : le chemin à gauche, en petit ; le logiciel à droite, sur le tiers de l'image. */
const LISTE_FIN = { x: 600, y: 278 }, FIN: Place = { x: 1390, y: -280, s: 1.264 };
const VUES: [number, number, Cadre][] = [
  [F.heure - 5, 19, HEURE], [F.ecrit, 0, RECAP], [F.faux - 5, 19, LIGNE], [F.existe - 7, 21, RECAP], [F.fenetre - 2, 22, ENTIERE], [PASSE - 1, 0, DIRE], [F.devenu - 6, 26, TOUT],
];
/** Les deux rideaux de carrés : juste la place du bloc, jamais toute l'image. */
/** `BORD` : l'ancien texte s'arrête avant les premiers carrés, le nouveau commence après les derniers. Aucun carré ne passe sur une lettre. */
const RX = 205, RL = 870, BANDE = 190, COTE = 29, BORD = BANDE * 1.35;

const Fin: React.FC = () => {
  const t = useT(), A = F.nom, P = F.appel; if (t < A) return null; const X = 160, Y = 40, m = t < A + 16 ? mosaique(t, A, 13, 15, 10, 960, 640) : null, g = 1 - pose(t, P + 9, 1.4), w = 327, h = 88, r = 46, dx = 126 - 201, dy = 294 - 460, d = 1 - file(t, P + 1, 13), l = 2 * r + (w - 2 * r) * g, S = 0.7;
  return <><div style={{ position: "absolute", left: X, top: Y, width: 960, height: 640, clipPath: m ? `path("${m.la || "M0 0"}")` : undefined }}><div style={{ position: "absolute", left: 640 - X - 691 * S, top: 360 - Y - 368 * S, width: 1280, height: 720, transformOrigin: "0 0", transform: `scale(${S})` }}>
    <div style={{ position: "absolute", left: 770, top: 98, clipPath: `inset(-10px -10px ${(1 - va(t, A + 6, 64)) * 101}% -10px)` }}><Symbole taille={540} couleur="#f3a57d" trait={1.9} /></div>
    <Phrase x={196} y={236} t={104} texte="Omega" de={A - 20} a={P - 7} />
    <Phrase x={82} y={394} t={46} texte="Racontez-nous votre journée." de={A + 12} a={P - 6} pas={2.6} />
    <Phrase x={82} y={264} t={62} texte={"Réservez votre\nappel offert"} de={P + 9} />
    <Phrase x={82} y={425} t={62} texte="sur" de={P + 17} />
    <div style={{ position: "absolute", left: 201, top: 416, width: w, height: h, transform: `translate(${dx * d}px,${dy * d}px) scale(${1 - 0.035 * (va(t, P + 62, 2.5) - va(t, P + 64.5, 4))})` }}>
      <div style={{ position: "absolute", left: -r * (1 - g), top: (h - 2 * r) / 2 * (1 - g), width: l, height: 2 * r + (h - 2 * r) * g, borderRadius: r * (1 - g), background: C.orange, overflow: "hidden" }}><Rond r={r} signe="#fff" fond="transparent" style={{ position: "absolute", left: 0, top: 0, opacity: 1 - borne((t - P - 7) / 4) }} /></div>
      {t >= P + 12 && <div style={{ position: "absolute", left: 26, top: 9, fontSize: 62, ...TITRE, clipPath: "inset(-.06em -.2em -.1em)" }}><span style={{ display: "inline-block", color: "#fff", transform: `translateY(${pose(t, P + 12) * 1.3}em)` }}>omegaai.fr</span></div>}
    </div>
    {t >= P && <Curseur x={(t < P + 36 ? -2000 : 0) + 510 + 330 * (1 - va(t, P + 36, 20))} y={480 + 260 * (1 - va(t, P + 36, 20))} k={0.9 * (1 - 0.14 * (va(t, P + 62, 2.5) - va(t, P + 64.5, 3)))} />}
  </div></div>{m && m.neufs && <svg width={960} height={640} style={{ position: "absolute", left: X, top: Y }}><path d={m.neufs} fill={C.orange} /></svg>}</>;
};

export const Journee: React.FC = () => {
  const t = useT(), v = camera(t, DIRE, VUES), retour = t >= PASSE - 1, m = menu(FENETRE), mf = menu(FIN), y9 = ligneY(9) + 20, y9f = LISTE_FIN.y + LISTE.tete + 8 * LISTE.pas + 20, z = HEURE.s / RECAP.s;
  const ouvre = file(t, F.faux - 5, 17) - file(t, F.existe - 7, 19), f1 = front(t, EFFACE, DUREE, RL, BANDE) + RX, f2 = front(t, PASSE, DUREE, RL, BANDE) + RX, fini = t >= F.nom + 16;
  const monde = <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transformOrigin: "0 0", transform: `translate(${v.x}px,${v.y}px) scale(${v.s}) rotate(0.002deg)` }}>
    <Fil s={v.s} d="M80,-748 H52 a12,12 0 0 0 -12,12 V120 a12,12 0 0 0 12,12 H80" de={retour ? F.devenu : F.heure - 7} duree={retour ? 12 : 18} fuit={retour ? undefined : F.heure + 5} />
    {retour ? <><Fil s={v.s} d={`M40,120 V${LISTE_FIN.y + 10} a12,12 0 0 0 12,12 H600`} de={F.devenu + 8} duree={10} /><Fil s={v.s} d={`M1200,${y9f} H1283 a12,12 0 0 0 12,-12 V${mf.y + 12} a12,12 0 0 1 12,-12 H${mf.x}`} de={F.devenu + 14} duree={12} /></>
      : <Fil s={v.s} d={`M2050,${y9} H2208 a12,12 0 0 1 12,12 V${m.y - 12} a12,12 0 0 0 12,12 H${m.x}`} de={F.fenetre - 2} duree={13} fuit={F.fenetre + 12} />}
    <Vocal x={80} y={-780} />
    <div style={{ opacity: retour ? 1 : 1 - 0.62 * borne((t - F.ecrivez - 3) / 4) }}><Dite x={80} y={-700} t={42} texte={"«\u00a0Chaque matin, avant la réunion, je recopie les ventes.\u00a0»"} de={-12} pas={[8, 15, 25, 32, 36, 47, 52, 64, 69]} dure={86} /></div>
    {/* les mots qui comptent quittent la plainte : elle pâlit derrière eux */}
    {t < F.croyez + 9 && <div style={{ position: "absolute", left: 0, top: -540, width: 1280, height: 420, clipPath: t >= EFFACE ? `inset(0 ${Math.max(0, 1280 - sous(DIRE, f1 - BORD))}px 0 0)` : undefined }}><Recopie x={80} y={26} /></div>}
    {!retour && <><div style={{ position: "absolute", left: 0, top: -540, width: 1280, height: 420, clipPath: t < EFFACE + DUREE ? `inset(0 0 0 ${Math.max(0, sous(DIRE, f1 + BORD))}px)` : undefined }}><Phrase x={80} y={160} t={44} texte="Vous croyez vous plaindre." de={F.croyez + 5} a={F.ecrivez - 3} reste={1} /></div><Phrase x={80} y={-380} t={44} texte="Vous écrivez votre logiciel." de={F.ecrivez} a={F.heure - 9} garde={1} pas={2} /></>}
    {retour && <Phrase x={80} y={-380} t={44} texte="Vous avez raconté votre journée." de={F.raconte + 6} pas={2.4} />}
    <Phrase x={80} y={-10} t={54} texte="Omega vous écoute une heure." de={F.heure + 8.5} a={retour ? 0 : F.ecrit - 7} />
    {t >= F.heure - 6 && (t < F.ecrit || retour) && <><Entendus y={208} fini={retour} /><Ecoute x={80} y={80} finie={retour} /><Coureur /></>}
    <Briques reste={retour} />{!retour && <Devient x={sous(RECAP, (80 - HEURE.x) * HEURE.s)} y={RECAP.y + ((80 - HEURE.y) * HEURE.s) / RECAP.s} z={z} />}
    <Liste de={F.ecrit} {...(retour ? LISTE_FIN : { x: LISTE.x, y: LISTE.y })} nette={retour} ouvre={ouvre} />
    <Phrase x={1044} y={572} t={43} texte={"Tout vous\nrevient par écrit."} de={F.ecrit + 9} a={F.faux - 9} />
    <Claque x={1750} y={ligneY(9) - 95} t={30} texte={"«\u00a0Le 9 est faux.\u00a0»"} de={F.faux + 3} a={F.huit} />
    <Claque x={1750} y={ligneY(9) - 95} t={30} texte={"«\u00a0La réunion est à 8\u00a0h.\u00a0»"} de={F.huit} a={F.existe - 2} />
    <Phrase x={1044} y={572} t={43} texte={"Ce qui existe,\non le règle."} de={F.existe + 5} a={F.pas - 3} reste={2} />
    <Phrase x={1044} y={572} t={43} texte={"Ce qui n’existe pas,\non le construit."} de={F.pas} a={F.fenetre - 4} garde={2} />
    {!retour && <Construit />}
    {retour && <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${900 * pose(t, F.devenu + 1, 0.95)}px)` }}><Fenetre p={FIN} q={1} cadre={t >= F.devenu + 60 ? 1 : 0} /></div>}
    {retour && <><Revient P={[[40, -654], [40, 300], [566, 300], [566, y9f]]} de={F.devenu + 26} duree={23} /><Revient P={[[1228, y9f], [1295, y9f], [1295, mf.y], [FIN.x - 26, mf.y]]} de={F.devenu + 49} duree={11} /></>}
    <Phrase x={1390} y={-455} t={94} texte="C’est devenu votre logiciel." de={F.devenu + 14} pas={2.6} />
  </div>;
  const d = cadreMenu(ENTIERE);
  /* pas de cache : ce qui part s'efface lui-même, le fond du film reste entier. Au tableau du matin, la fenêtre pâlit ; à la fin, les carrés découpent le chemin. */
  const pale = !retour && t >= F.sept - 1 ? 1 - borne((t - F.sept + 1) / 3) : 1, carres = t >= F.nom && !fini ? mosaique(t, F.nom, 13, 15, 10, 960, 640).reste : null;
  const matin = t >= F.sept - 1 && t < F.raconte + 9 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "rotate(0.002deg)", clipPath: t >= PASSE ? `inset(0 ${Math.max(0, 1280 - f2 + BORD)}px 0 0)` : undefined }}>
    <Matin d={d} /><Phrase x={CARTE.x} y={246} t={31} texte={"7\u00a0h\u00a030. Vos ventes sont là."} de={F.sept + 2} a={F.rien - 3} /><Phrase x={CARTE.x} y={246} t={31} texte="Vous n’avez rien recopié." de={F.rien} /></div>;
  return <AbsoluteFill style={{ overflow: "hidden" }}><Decor /><div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: "scale(1.5)", transformOrigin: "0 0", fontFamily: GEIST, color: C.encre, textRendering: "geometricPrecision" }}>
    {!fini && pale > 0 && <div style={{ position: "absolute", inset: 0, opacity: pale, clipPath: carres !== null ? undefined : retour && t < PASSE + DUREE ? `inset(0 0 0 ${Math.max(0, f2 + BORD)}px)` : undefined }}>{carres === null ? monde : <div style={{ position: "absolute", left: 160, top: 40, width: 960, height: 640, clipPath: `path("M-2000 -2000H3000V0H-2000Z M-2000 640H3000V3000H-2000Z M-2000 0H0V640H-2000Z M960 0H3000V640H960Z ${carres}")` }}><div style={{ position: "absolute", left: -160, top: -40, width: 1280, height: 720 }}>{monde}</div></div>}</div>}<Main d={d} />{matin}
    <Balayage de={EFFACE} duree={DUREE} x={RX} y={352} l={RL} h={232} cote={COTE} bande={BANDE} /><Balayage de={PASSE} duree={DUREE} x={RX} y={160} l={RL} h={348} cote={COTE} bande={BANDE} />
    <Fin />
  </div></AbsoluteFill>;
};
