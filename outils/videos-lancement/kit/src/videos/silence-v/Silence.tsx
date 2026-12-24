import { Decor } from "../../kit/Decor";
import React from "react";
import { AbsoluteFill } from "remotion";
import { borne, Clair, Depart, O } from "../extrait/base";
import { TITRE } from "../extrait/Extrait";
import { PlanI, RETARD, useI } from "../film/pieces";
import { Cadre, Guide } from "./cadre";
import { Cartes, Descend, Lemaire, Panneau, Verifie } from "./cartes";
import { Dessus } from "./fiche";
import { Fin, Rentre } from "./fin";
import { LARGE, Mots, Roule, Titre } from "./pieces";
import { COIN, ECRIT, F, HA, LA, lie, MOIS, MX, RECUL, SAUTE, va } from "./temps";

/** LE FILM 4, « Il en manque un », version 8 : un seul objet, qui change de forme du début à la fin. Texte et plans : decoupages/4-v6-decoupage.md. */
export const IMAGES = F.fin;
/** Les phrases, en hauteur : une ligne, ou deux quand elle est longue. L'étiquette du mois finit la seconde ligne, puis se place sous la question. */
const C = 44, Y1 = 174, Y2 = 231, HAUT = 56, TP = 34, large = (m: string) => LARGE[m] * TP, W3 = large("Novembre") + HAUT * 0.76, X1 = MX - (LARGE["chaque mois."] * C + 16 + W3) / 2;
const Phrases: React.FC = () => {
  const t = useI(), x = lie(X1 + LARGE["chaque mois."] * C + 16, MX - W3 / 2, va(t, F.manque - 4, 12)), CD = 43, TOUT = "Vous dites oui. Il écrit. Vous validez.", x0 = MX - (lie(lie(LARGE["Vous dites oui."], LARGE["Vous dites oui. Il écrit."], va(t, ECRIT - 9, 10)), LARGE[TOUT], va(t, F.valide - 3, 10)) * CD) / 2, sortie = borne((t - F.plie + 2) / 4), RD = "Rien depuis", rx = MX - (LARGE[RD] * C + 14 + 4.215 * 36 + HAUT * 0.76) / 2;
  return <><Titre de={-3} a={F.manque - 6} y={Y1} mots="Vos clients commandent" /><Titre de={0.4} a={F.manque - 6} x={X1 + (LARGE["chaque mois."] * C) / 2} y={Y2} mots="chaque mois." /><Titre de={F.manque} a={F.vu - 6} y={Y1} mots="Il en manque un." /><Titre de={F.vu} a={F.liste - 6} y={Y1} mots="Vous l’avez vu ?" />
    {t < F.liste && <Roule x={x} y={Y2} h={HAUT} t={TP} L={MOIS} l={large} o={borne((t - 4) / 4) * (1 - borne((t - F.liste + 6) / 4))} />}
    <Titre de={F.liste} a={F.pas - 6} y={Y1} mots="Votre logiciel montre" /><Titre de={F.liste + 5} a={F.pas - 6} y={Y2} mots="les commandes reçues." /><Titre de={F.pas} a={F.personne - 6} mots="Pas celle qui manque." />
    <Titre de={F.personne + 5} a={F.omega - 5} y={530} t={58} mots="Personne n’a vu partir" />
    {t >= F.omega + 7 && t < F.rythme + 4 && <div style={{ position: "absolute", left: 228, top: 590 - 58, height: 116, display: "flex", alignItems: "center", ...TITRE }}><Mots de={F.omega + 9} a={F.rythme - 4} t={96} mots="Omega, si." pas={5} /></div>}
    <Titre de={F.rythme + 5} a={F.rien - 6} y={Y1} mots="Il connaît le rythme" /><Titre de={F.rythme + 11} a={F.rien - 6} y={Y2} mots="de chaque client." />
    <Titre de={F.rien + 6} a={F.fiche - 10} x={rx + (LARGE[RD] * C) / 2} y={372} mots={RD} />{t > F.rien + 8 && t < F.fiche && <Roule x={rx + LARGE[RD] * C + 14} y={372} h={HAUT} t={36} fond={O} c="#fff" L={[["un mois.", 0], ["deux mois.", SAUTE[1] + 6], ["trois mois.", SAUTE[2] + 6]]} l={(m) => ({ "un mois.": 3.427, "deux mois.": 4.479, "trois mois.": 4.215 })[m]! * 36} o={borne((t - F.rien - 10) / 3) * (1 - borne((t - F.fiche + 10) / 4))} />}
    <Titre de={F.fiche + 4} a={F.oui - 6} mots="Il vous le dit." />
    {t > F.oui && t < F.plie + 4 && <div style={{ position: "absolute", left: 0, top: 224 - CD * 0.55, height: CD * 1.1, display: "flex", gap: CD * 0.188, opacity: 1 - sortie, transform: `translate(${x0}px,${-15 * sortie * sortie}px)` }}><Mots de={F.oui + 5} t={CD} mots="Vous dites oui." /><Mots de={ECRIT - 6} t={CD} mots="Il écrit." /><Mots de={F.valide} t={CD} mots="Vous validez." /></div>}
    <Titre de={F.plie + 2} a={F.logo - 22} mots="Cette fois, vous le savez." /></>; };
export const SilenceV: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill><Decor /><PlanI de={0} a={F.fin} fond="#fff">
  <div style={{ position: "absolute", left: COIN.x, top: COIN.y }}><div style={{ position: "absolute", left: 0, top: 0, width: LA, height: HA, zoom: RECUL }}><Panneau /><Descend /><Cartes /><Lemaire /><Verifie /><Cadre /><Rentre /><Dessus /><Guide /><Fin /><Phrases /></div></div>
</PlanI></AbsoluteFill></Depart.Provider></Clair.Provider>;
