import React from "react";
import { AbsoluteFill } from "remotion";
import { Clair, Depart } from "../extrait/base";
import { Appel, Promesse } from "../film/final";
import { RETARD } from "../film/pieces";
import { Horloge } from "../travail/base";
import { F, Seule } from "./base";
import { Compte, Personnes } from "./personnes";
import { Societes } from "./societes";

/** FILM 8, « L'entreprise grandit. » Le texte : textes/8-l-entreprise-grandit.md. La mise en scène suit `projet` (la ligne de plus) et `famille` (les présentations). */
export const IMAGES = F.fin;
export const Grandit: React.FC = () => <Clair.Provider value={true}><Depart.Provider value={-RETARD}><AbsoluteFill style={{ background: "#fff" }}>
  <Seule de={F.maison} a={F.maya} mots="Voici Maison Laurent." />
  <Seule de={F.maya} a={F.compte} mots="Lundi, Maya arrive." vif={["Maya"]} />
  <Compte />
  <Seule de={F.combien} a={F.rien} mots={"Combien de plus par mois\u00a0?"} />
  <Seule de={F.rien} a={F.personnes} mots="Rien." t={72} />
  <Personnes />
  <Seule de={F.alpes} a={F.deux} mots="Puis vous rachetez Alpes Distribution." vif={["Alpes", "Distribution."]} />
  <Seule de={F.deux} a={F.societes} mots="D’habitude, ça fait deux logiciels." sens="recule" />
  <Societes />
  <Seule de={F.holding} a={F.meme} mots="Voici Holding Laurent." vif={["Holding"]} />
  <Seule de={F.meme} a={F.logo} mots="C’est toujours le même logiciel." sens="recule" />
  <Horloge i={(t) => { const n = t - F.logo + 1396; return n < 1460 ? n : n < 1465 ? 1460 : n - 5; }}><Promesse lignes={[[["Changez", 1416.6], ["de", 1420.6], ["taille.", 1424]], [["Pas", 1431], ["de", 1434.4], ["logiciel.", 1437.4]]]} /></Horloge>
  <Horloge i={(t) => { const n = t - F.appel + 1490; return n < 1526 ? n : n < 1555 ? 1526 : n - 29; }}><Appel /></Horloge>
</AbsoluteFill></Depart.Provider></Clair.Provider>;
