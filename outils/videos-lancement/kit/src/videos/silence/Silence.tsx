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
import { ECRIT, F, lie, MOIS, RECUL, SAUTE, va } from "./temps";

/** LE FILM 4, « Il en manque un », version 7 : un seul objet, qui change de forme du début à la fin. Texte et plans : decoupages/4-v6-decoupage.md. */
export const IMAGES = F.fin;
const C = 42, L1 = "Vos clients commandent chaque mois.", L2 = "Il en manque un.", L3 = "Vous l’avez vu ?";
/** La phrase et son mois : l'étiquette suit la longueur de la phrase. */
const HAUT = 54, large = (m: string) => LARGE[m] * 33, W3 = large("Novembre") + HAUT * 0.76, place = (m: string) => 640 - (LARGE[m] * C + 16 + W3) / 2, milieu = (m: string) => place(m) + (LARGE[m] * C) / 2;
const Phrases: React.FC = () => {
  const t = useI(), bord = (m: string) => place(m) + LARGE[m] * C + 16, x = lie(lie(bord(L1), bord(L2), va(t, F.manque - 4, 12)), bord(L3), va(t, F.vu - 4, 10)), TOUT = "Vous dites oui. Il écrit. Vous validez.", x0 = 640 - (lie(lie(LARGE["Vous dites oui."], LARGE["Vous dites oui. Il écrit."], va(t, ECRIT - 9, 10)), LARGE[TOUT], va(t, F.valide - 3, 10)) * C) / 2, sortie = borne((t - F.plie + 2) / 4), RD = "Rien depuis", rx = 640 - (LARGE[RD] * C + 14 + 4.215 * 36 + HAUT * 0.76) / 2;
  return <><Titre de={-3} a={F.manque - 6} x={milieu(L1)} mots={L1} /><Titre de={F.manque} a={F.vu - 6} x={milieu(L2)} mots={L2} /><Titre de={F.vu} a={F.liste - 6} x={milieu(L3)} mots={L3} />
    {t < F.liste && <Roule x={x} y={68} h={HAUT} t={33} L={MOIS} l={large} o={borne((t - 4) / 4) * (1 - borne((t - F.liste + 6) / 4))} />}
    <Titre de={F.liste} a={F.pas - 6} mots="Votre logiciel montre les commandes reçues." /><Titre de={F.pas} a={F.personne - 6} mots="Pas celle qui manque." />
    <Titre de={F.personne + 5} a={F.omega - 5} x={455} y={360} t={60} mots="Personne n’a vu partir" />
    {t >= F.omega + 7 && t < F.rythme + 4 && <div style={{ position: "absolute", left: 507, top: 360 - 58, height: 116, display: "flex", alignItems: "center", ...TITRE }}><Mots de={F.omega + 9} a={F.rythme - 4} t={104} mots="Omega, si." pas={5} /></div>}
    <Titre de={F.rythme + 5} a={F.rien - 6} mots="Il connaît le rythme de chaque client." />
    <Titre de={F.rien + 1} a={F.fiche - 6} x={rx + (LARGE[RD] * C) / 2} mots={RD} />{t > F.rien + 3 && t < F.fiche && <Roule x={rx + LARGE[RD] * C + 14} y={68} h={HAUT} t={36} fond={O} c="#fff" L={[["un mois.", 0], ["deux mois.", SAUTE[1] + 6], ["trois mois.", SAUTE[2] + 6]]} l={(m) => ({ "un mois.": 3.427, "deux mois.": 4.479, "trois mois.": 4.215 })[m]! * 36} o={borne((t - F.rien - 5) / 3) * (1 - borne((t - F.fiche + 6) / 4))} />}
    <Titre de={F.fiche + 4} a={F.oui - 6} mots="Il vous le dit." />
    {t > F.oui && t < F.plie + 4 && <div style={{ position: "absolute", left: 0, top: 68 - C * 0.55, height: C * 1.1, display: "flex", gap: C * 0.188, opacity: 1 - sortie, transform: `translate(${x0}px,${-15 * sortie * sortie}px)` }}><Mots de={F.oui + 5} t={C} mots="Vous dites oui." /><Mots de={ECRIT - 6} t={C} mots="Il écrit." /><Mots de={F.valide} t={C} mots="Vous validez." /></div>}
    <Titre de={F.plie + 2} a={F.logo - 22} mots="Cette fois, vous le savez." /></>; };
export const Silence: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}><PlanI de={0} a={F.fin} fond="#fff">
  <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, zoom: RECUL, transform: `translate(${(640 * (1 - RECUL)) / RECUL}px,${(360 * (1 - RECUL)) / RECUL}px)` }}><Panneau /><Descend /><Cartes /><Lemaire /><Verifie /><Cadre /><Rentre /><Dessus /><Guide /><Fin /><Phrases /></div>
</PlanI></AbsoluteFill></Depart.Provider></Clair.Provider>;
