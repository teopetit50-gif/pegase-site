import React from "react";
import { AbsoluteFill } from "remotion";
import { AvecCharte, useF } from "../kit/theme";
import { Grain } from "../kit/Scene";
import { Mur, Soir } from "./omega-3/Bureau";
import { Courrier, Facture } from "./omega-3/Pieces";
import { Matin } from "./omega-3/Matin";
import { Attente } from "./omega-3/Attente";
import { Envol } from "./omega-3/Envol";
import { DUREE_3, im, T } from "./omega-3/temps";
import { Interface, Travail } from "./omega-3/Travail";

export { DUREE_3 };
const Film: React.FC = () => {
  const f = useF(), entre = (a: number, b: number) => f >= im(a) && f < im(b);
  return (<>
    {entre(0, T.pluie[4]) ? <Soir /> : null}
    {entre(T.pluie[0] - 0.2, T.couvre) ? <Mur /> : null}
    {entre(T.couvre, T.board + 0.3) ? <Travail /> : null}
    {entre(T.board, T.sortie) ? <Interface nu={f < im(T.board + 0.3)} /> : null}
    {entre(T.envol, T.couvre) ? <Envol /> : null}
    {entre(T.sortie, T.fin + 1) ? <Matin /> : null}
    <Grain force={0.03} />
    <Attente />
  </>);
};
export const Omega3: React.FC = () => <AbsoluteFill style={{ background: "#f7f6f3", overflow: "hidden" }}><AvecCharte charte="ref1"><Film /></AvecCharte></AbsoluteFill>;
/** La facture seule, sur 900 × 1273 : la texture de la feuille qui s'envole (decor/feuilles.py). */
export const PageFacture: React.FC = () => <AvecCharte charte="ref1"><Facture ombre={false} /></AvecCharte>;
/** La demande du client avant la réponse, sur 940 × 880 : ce qui est imprimé sur la feuille qui se déroule. */
export const PageDemande: React.FC = () => <AbsoluteFill style={{ background: "#fff" }}><AvecCharte charte="ref1"><Courrier de={-99} ecrit={0} joint={9999} fini={9999} /></AvecCharte></AbsoluteFill>;
