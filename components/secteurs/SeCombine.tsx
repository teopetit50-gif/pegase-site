import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PAGE_OFFRE, secteur } from "@/lib/secteurs";
import "./se-combine.css";
import { agentPaquet, nomPaquet } from "@/lib/content";
import { signePaquet } from "@/components/logos";

/* ══════════════════════════════════════════════════════════════════════
   « Se combine avec » — le dernier bloc de chaque page métier (25/09/2026)

   Teo : « on peut aussi bien prendre le SaaS BTP et vouloir prendre CASHD
   aussi, mais c'est pas très compréhensible ». Le menu range désormais les
   deux familles dans un même panneau (lib/menu.ts) ; ce bloc dit la même
   chose au moment où le visiteur choisit : le logiciel de son métier ne
   remplace pas les offres pour toute entreprise, il s'y ajoute.

   Posé HORS de l'enveloppe scopée de chaque page (`.p-btp`, `.p-avocats`…),
   juste avant le pied : il porte la peau d'omegaai.fr, pas celle du SaaS
   rapatrié, et se lit pareil sur les six pages. Ses règles vivent dans
   se-combine.css, préfixées `.scb`.

   Les offres citées et leur raison viennent de `combine` dans
   lib/secteurs.ts : c'est là qu'on les change, pas ici.
   ══════════════════════════════════════════════════════════════════════ */

/* 23/12/2026, Teo : ces quatre pages disent « Omega », plus le nom du logiciel métier. */
const AU_NOM_D_OMEGA = new Set(["avocats", "architectes", "dentaire", "groupes"]);

export default function SeCombine({ slug }: { slug: string }) {
  const s = secteur(slug);
  if (!s) return null;

  return (
    <section data-monde="clair" className="scb" aria-labelledby="scb-titre">
      <div className="scb-wrap">
        <div className="scb-tete">
          <p className="scb-etiquette">Se combine avec</p>
          <h2 id="scb-titre" className="scb-titre">
            {AU_NOM_D_OMEGA.has(slug)
              ? "Les offres pour toute entreprise s'y ajoutent."
              : `${s.saas} s'ajoute aux offres pour toute entreprise.`}
          </h2>
          <p className="scb-chapo">Un seul audit cadre l&apos;ensemble.</p>
        </div>

        <div className="scb-cartes">
          {s.combine.map(({ offre, raison }) => (
            <Link key={PAGE_OFFRE[offre]} href={PAGE_OFFRE[offre]} className="scb-carte">
              <span
                aria-hidden
                className="scb-signe"
                style={
                  {
                    "--scb-signe": `url(${signePaquet(offre)})`,
                  } as CSSProperties
                }
              />
              <h3 className="scb-nom">{nomPaquet(offre)}</h3>
              <p className="scb-raison">{raison}</p>
              <span className="scb-lien">
                Voir {agentPaquet(offre)}
                <ArrowRight aria-hidden size={15} strokeWidth={1.75} />
              </span>
            </Link>
          ))}
        </div>

        <Link href="/offres" className="scb-tout">
          Toutes les offres
          <ArrowRight aria-hidden size={15} strokeWidth={1.75} />
        </Link>
      </div>
    </section>
  );
}
