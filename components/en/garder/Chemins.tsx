/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Chemins.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — le schéma des deux chemins (12/12/2026)

   UNE SECTION EN PLUS DU MODÈLE. Teo : « on avait sur les fiches de
   compte rendu un schéma : à la main, à la main, à la main ; et avec
   Omega, où ça remplaçait tout. Tu peux afficher un schéma similaire. »
   Le schéma est celui de components/schema/Schema.tsx (composant client,
   onglets au clavier, dessin décrit pour les lecteurs d'écran). Il porte
   ici trois vues des mêmes trois tâches (VUES, textes.ts) : aujourd'hui,
   si vous gardez votre logiciel, si vous le remplacez.

   Posé juste après le bandeau : c'est l'image de toute la page, elle se
   lit avant le détail des deux chemins. La tête reprend le trio des
   autres sections (amorce, titre sur deux lignes, chapô à 36rem, comme
   la grille des six engagements) ; le schéma tient dans un cadre blanc
   fileté, au dessin de cette même grille (`.garder-schema`, garder.css).
   ══════════════════════════════════════════════════════════════════════ */
import Schema from "@/components/schema/Schema";
import { AMORCES, CHEMINS, VUES } from "@/components/en/garder/textes";
import { Amorce, Chapo, Conteneur, SECTION, Titre } from "@/components/garder/ui";

export default function Chemins() {
  return (
    <section id="chemins" data-monde="clair" className={SECTION} aria-labelledby="chemins-titre">
      <Conteneur>
        <header className="mb-10 flex flex-col gap-4 sm:mb-12 md:mb-16">
          <Amorce>{AMORCES.chemins}</Amorce>
          <Titre id="chemins-titre">
            {CHEMINS.titreL1}
            {" "}
            <br className="br-titre" />
            {CHEMINS.titreL2}
          </Titre>
          <Chapo className="max-w-xl">{CHEMINS.texte}</Chapo>
        </header>
        <div className="garder-schema">
          <Schema vues={VUES} nom={CHEMINS.nom} />
        </div>
      </Conteneur>
    </section>
  );
}
