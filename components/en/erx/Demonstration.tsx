/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/erx/Demonstration.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Schema from "@/components/schema/Schema";
import { SCHEMA } from "@/components/en/erx/textes";

/* 2 bis. Le schéma — ce bloc n'existe pas chez le modèle. Il prend le
   dessin de ses énoncés : la même trame, et une tête qui EST un énoncé
   (`.grp-enonce`, donc le même titre, téléphone compris). Dessous, hors
   de `.grp-enonce` pour que les règles de ses paragraphes ne touchent pas
   ceux du schéma, le schéma « avec un ERP / avec un ERX »
   (components/schema), centré, à 880 px au plus. Ses règles :
   app/erx/erx.css, « le schéma ». */
export default function Demonstration() {
  return (
    <section className="grp-trame erx-schema">
      <div className="grp-enonce erx-schema-tete">
        <div className="grp-enonce-texte">
          <h2>{SCHEMA.titre}</h2>
        </div>
      </div>
      <div className="erx-schema-cadre">
        <Schema nom={SCHEMA.nom} vues={SCHEMA.vues} />
      </div>
    </section>
  );
}
