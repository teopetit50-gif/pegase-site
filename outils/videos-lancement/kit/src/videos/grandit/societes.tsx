import React from "react";
import { Img, staticFile } from "remotion";
import { BOITES, Fenetre } from "../../kit/omega";
import { Ombre } from "../../kit/ombre";
import { PlanI, Recul, useI } from "../film/pieces";
import { entre, glisse, voyage } from "../travail/base";
import { arrive, borne, F, Lignes, part, Phrase } from "./base";

/* ── Le groupe. Une seule table, une seule caméra, quatre arrêts : la fenêtre entière, le menu « Sociétés » de très près, la facture posée dessous, de nouveau le menu, puis la fenêtre entière.
      La fenêtre est celle de la page d'accueil. Sa colonne de gauche est photographiée deux fois plus fin (outils/ecrans.cjs, `societes`), une photo entière par état. ── */
const ENTIERE = { s: 0.9, x: 154, y: 42.3 }, MENU = { s: 3.75, x: 560, y: -1710 }, TITREE = { s: 0.8, x: 208, y: 128 };
const BAS = 1000, LG = 336, HT = BOITES["entete-0"].h, S = 1.5, DX = 664, DY = (720 - HT * S) / 2, FEUILLE = 54;
const src = (n: string) => staticFile(`ecrans/${n}.webp`);

/** La colonne de gauche dans un état, et la ligne qui arrive : la photo de l'état suivant, découpée sur cette seule ligne. */
const Colonne: React.FC<{ etat: number; ligne?: number; duree?: number }> = ({ etat, ligne = 1e9, duree = 10 }) => {
  const t = useI(), c = BOITES["colonne-1"], pose = t >= ligne + duree, n = pose ? etat + 1 : etat, r = BOITES[`colonne-l${etat + 1}`], img: React.CSSProperties = { position: "absolute", left: 0, top: c.y, width: c.l, height: c.h };
  return <><Img src={src(`colonne-${n}`)} style={{ ...img, clipPath: "inset(0 0 .7px .7px round 0 0 0 11px)" }} />
    {!pose && t > ligne && r && <Img src={src(`colonne-${etat + 1}`)} style={{ ...img, clipPath: `inset(${r.y - c.y}px 4px ${c.h - (r.y - c.y) - r.h}px 4px)`, opacity: borne((t - ligne) / (duree * 0.5)), transform: `translateY(${(1 - arrive(t, ligne, duree)) * 5}px)` }} />}</>;
};
/** La facture d'Alpes Distribution : l'aperçu « Votre nom sur chaque document » de l'accueil, quatre photos entières. */
const Facture: React.FC<{ etat: number }> = ({ etat }) => <div style={{ position: "absolute", left: 0, top: 0, width: LG, height: HT, transformOrigin: "0 0", transform: `translate(${DX}px,${DY + BAS}px) scale(${S})`, borderRadius: 4, background: "#fff", boxShadow: "0 0 0 .7px rgba(20,18,16,.1), 0 1px 3px rgba(40,34,28,.05)" }}>
  <Ombre l={LG} h={HT} dy={24} flou={50} retrait={20} c="48,38,28" o={0.26} />{[0, 1, 2, 3].map((k) => <Img key={k} src={src(`entete-${k}`)} style={{ position: "absolute", left: 0, top: 0, width: LG, height: HT, opacity: k === etat ? 1 : 0 }} />)}</div>;

export const Societes: React.FC = () => {
  const t = useI(), A = F.societes, Z = F.holding; if (t < A || t >= Z) return null;
  const G1 = A + 51, L1 = A + 84, G2 = A + 131, N = [A + 151, A + 176, A + 201], G3 = A + 253, L2 = A + 279, G4 = A + 324;
  const p1 = glisse(t, G1), p4 = glisse(t, G4), bas = glisse(t, G2) - glisse(t, G3), v = p4 > 0 ? voyage(p4, MENU, TITREE) : voyage(p1, ENTIERE, MENU), pres = p1 * (1 - p4), tard = t > G2 + 30, p = part(t, Z, "recule");
  const doc = N.filter((d) => t >= d + 2).length;
  return <PlanI de={A} a={Z}><div style={{ position: "absolute", inset: 0, opacity: p.o }}><Recul s={p.s * (1 + 0.3 * entre(t, A))}><div style={{ opacity: borne((t - A) / 3) }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateY(${-BAS * bas}px)` }}>
      <Fenetre nom={tard ? "societes-3" : "societes-1"} {...v} ombre={1 - pres}><Colonne etat={tard ? 2 : 1} ligne={tard ? L2 : L1} duree={tard ? 5 : 10} /><i style={{ position: "absolute", left: 0, top: 0, width: 1, height: 706, background: "rgba(20,18,16,.2)", transformOrigin: "0 0", transform: "scaleX(.27)", opacity: pres }} /></Fenetre>
      {bas > 0 && <Facture etat={doc} />}
    </div>
    <Lignes x={64} y={328} t={54} a={G2 - 5} lignes={[{ mots: "Ici, ça fait", de: G1 + 17 }, { mots: "une ligne de plus.", de: L1 - 3, tout: true }]} />
    <Lignes x={112} y={360} t={FEUILLE} a={G3 - 5} lignes={["Elle garde son nom,", "ses numéros,", "son en-tête."].map((mots, k) => ({ mots, de: N[k], pas: 2, gris: 3, tout: true, eteint: N[k + 1] ?? 1e9 }))} />
    <Lignes x={64} y={328} t={54} a={G4 - 6} lignes={[{ mots: "Puis", de: G3 + 17 }, { mots: "une troisième.", de: L2 - 3, tout: true }]} />
    {t > G4 + 16 && <Phrase mots="Vous voyez tout sur un écran." de={G4 + 18} pas={2.6} y={78} t={44} />}
  </div></Recul></div></PlanI>;
};
