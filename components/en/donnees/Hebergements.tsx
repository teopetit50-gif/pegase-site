/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/donnees/Hebergements.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { Database } from "lucide-react";
import { CarteComparaison, Comparison2 } from "@/components/ui/comparison-2";
import { HEBERGEMENT } from "@/components/en/donnees/textes";
import { Reduit } from "@/components/ui/Reduit";

/* 04 : les deux hébergements. Le dessin en tête de carte dit la seule chose
   qui change : de quel côté du mur se trouve la base. */

function Base() {
  return (
    <span className="dn-lieu-base">
      <Database size={17} strokeWidth={1.7} aria-hidden="true" />
      {HEBERGEMENT.dessin.base}
    </span>
  );
}

function Lieu({ cle }: { cle: "paris" | "local" }) {
  const d = HEBERGEMENT.dessin;
  return (
    <Reduit ecran={556} marges={74}>
    <div className={`dn-lieu dn-lieu--${cle}`} aria-hidden="true">
      <div>
        <span>{d.bureaux}</span>
        <span className="dn-lieu-equipe">{d.equipe}</span>
        {cle === "local" && <Base />}
      </div>
      <i />
      <div>
        <span>{cle === "paris" ? d.paris : d.dehors}</span>
        {cle === "paris" ? <Base /> : <span className="dn-lieu-rien">{d.rien}</span>}
      </div>
    </div>
    </Reduit>
  );
}

export default function Hebergements() {
  return (
    <Comparison2>
      {HEBERGEMENT.options.map((o) => (
        <CarteComparaison
          key={o.cle}
          dessin={<Lieu cle={o.cle} />}
          titre={o.titre}
          texte={o.texte}
          points={o.points}
          pied={{ titre: HEBERGEMENT.savoir, texte: o.savoir }}
        />
      ))}
    </Comparison2>
  );
}
