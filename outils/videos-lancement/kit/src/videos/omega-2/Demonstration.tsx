import React from "react";
import { BookOpenText, Boxes, Landmark, Truck } from "lucide-react";
import { lin, q, Titre, useT } from "./outils";
import { Bulle2, Coque, forme } from "./Carte";
import { PiluleMot, Rond } from "./P7Logiciel";
import { P10Stock } from "./P10Stock";
import { P11Fournisseur } from "./P11Fournisseur";
import { P12Tresorerie } from "./P12Tresorerie";
import { EventailDerriere, IconesRoles, P13Chacun } from "./P13Chacun";
import { P14Compta } from "./P14Compta";

const Ico: React.FC<{ I: typeof Boxes; c: string }> = ({ I, c }) => <span style={{ width: 50, height: 50, borderRadius: 14, background: c, display: "grid", placeItems: "center" }}><I size={30} color="#fff" strokeWidth={2.1} /></span>;
/** 19,4 → 29,8 s. Une carte, cinq sujets : elle se détache du panneau puis change de forme. */
export const Demonstration: React.FC = () => {
  const t = useT(); if (t < 19.36 || t > 29.8) return null;
  const f = forme(t), mince = q(t, 23.84, 24.0, lin) * (1 - q(t, 25.84, 26.0, lin)), vide = q(t, 29.5, 29.62, lin);
  return (<div style={{ position: "absolute", inset: 0 }}>
    {t > 25.9 && t < 27.96 ? <EventailDerriere /> : null}
    {t < 29.62 ? <Coque x={f.x} y={f.y} w={f.w} h={f.h} r={f.r} bord={Math.min(15, f.w * 0.018 + 1)} filet={(1 - mince) * (1 - vide)} style={{ opacity: q(t, 19.36, 19.42, lin) }} /> : null}
    {t < 22.1 ? <P10Stock /> : null}{t > 21.8 && t < 24.1 ? <P11Fournisseur /> : null}{t > 23.8 && t < 26.1 ? <P12Tresorerie /> : null}{t > 25.8 && t < 28.1 ? <P13Chacun /> : null}{t > 27.8 ? <P14Compta /> : null}
    <Rond x={601} y={786} de={20.5} a={21.82} r={46} /><Rond x={803} y={432} de={22.4} a={23.8} r={46} leger /><Rond x={805} y={653} de={24.5} a={25.76} r={56} leger /><Rond x={872} y={826} de={26.5} a={27.6} r={57} leger /><Rond x={1105} y={278} de={28.2} a={29.22} r={57} leger />
    <Titre de={19.86} a={21.68} morceaux={["Le ", { el: <PiluleMot icone={<Ico I={Boxes} c="#ec1846" />}>stock</PiluleMot> }, " est réservé."]} />
    <Titre de={21.98} a={23.74} morceaux={["Le ", { el: <PiluleMot icone={<Ico I={Truck} c="#17171a" />}>fournisseur</PiluleMot> }, " a sa commande."]} />
    <Titre de={24.02} a={25.74} morceaux={["La ", { el: <PiluleMot icone={<Ico I={Landmark} c="#ec1846" />}>trésorerie</PiluleMot> }, " suit."]} />
    <Titre de={25.96} a={27.7} morceaux={["Chacun voit ", { el: <PiluleMot icone={<IconesRoles />}>ce qui le concerne</PiluleMot> }, "."]} />
    <Titre de={27.92} a={29.46} morceaux={["La ", { el: <PiluleMot icone={<Ico I={BookOpenText} c="#ec1846" />}>comptabilité</PiluleMot> }, " s'écrit."]} />
    <Bulle2 x={1240} y={637} w={474} de={20.56} a={21.66} vol={{ t: "38 articles", x: 548, y: 784, de: 20.56 }} mots={[{ t: "38 articles", rouge: true }, { t: " sortis du bon dépôt." }]} />
    <Bulle2 x={1311} y={464} w={362} de={22.54} a={23.66} mots={[{ t: "Livraison attendue " }, { t: "jeudi", rouge: true }, { t: "." }]} />
    <Bulle2 x={1240} y={505} w={450} de={24.58} a={25.68} vol={{ t: "54 210 €", x: 420, y: 573, de: 24.58 }} mots={[{ t: "54 210 €", rouge: true }, { t: " en banque ce matin." }]} />
    <Bulle2 x={1240} y={894} w={368} de={26.56} a={27.74} mots={[{ t: "Chacun", rouge: true }, { t: " ouvre son écran." }]} />
    <Bulle2 x={1228} y={335} w={314} de={28.1} a={29.42} mots={[{ t: "Préparée", rouge: [28.4, 28.74] }, { t: ", " }, { t: "à valider", rouge: [28.82, 40] }, { t: "." }]} />
  </div>);
};
