"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/site/GrilleSite.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import Partage from "@/components/Partage";
import { FORMULES_SITE, pluriel } from "@/lib/en/formules-site";
import "@/components/tarifs/site/GrilleSite.css";

/* ══════════════════════════════════════════════════════════════════════
   07/12/2026 — PLUS AUCUN PRIX PUBLIC (Teo). Les trois formules gardent
   leur cadre, leurs pages et leurs allers-retours ; le montant, les
   chiffres qui roulent et le sélecteur du Chèque TIC (qui recalculait un
   reste à charge en euros) partent. Chaque carte dit « Une fois, au prix
   fixé à l'audit » (relecture du 07/12 : « Sur devis » reste au
   hors-catalogue) : le prix de la formule est écrit dans la proposition.

   <GrilleSite> — les trois formules du site catalogue (27/09/2026)

   ORIGINE. 21st.dev, @arihantcodes_1f7b8c4d/blueprint-tiers (registre
   /r/arihantcodes_1f7b8c4d/blueprint-tiers, lu le 27/09) : un cadre à
   filets où chaque colonne se lit en trois bandes — le nom et
   l'accroche, le prix et le bouton, la liste ligne à ligne — des repères
   de coupe aux angles, des coins de visée autour du bouton de la formule
   mise en avant, une bande hachurée qui ferme le cadre, et des chiffres
   qui ROULENT (PriceFigure) quand le montant change.

   CE QUI EST JETÉ. Le bleu #2941ff (le site est quasi monochrome : la
   formule mise en avant se dit à l'encre, par le bouton plein) ; le fond
   gris de section ; les `dark:` (en Tailwind v4 ils suivent l'OS, pas
   notre classe) ; `@container` ; le `cn()` ; useReveal et ses keyframes
   (PageMotion anime déjà les `[data-reveal]` : deux mécaniques d'arrivée
   sur le même bloc se marcheraient dessus) ; l'interrupteur mensuel /
   annuel posé PAR carte — ici un seul sélecteur, le taux du Chèque TIC,
   qui vaut pour les trois ; la police mono, que le site ne charge pas.

   REPRIS DE <PrixSite> (14/09, remplacé par cette grille) : le groupe
   radio du taux d'aide, au même clavier que les puces de /modeles
   (flèches, Début, Fin), et le total lu par une zone aria-live unique —
   les chiffres visibles sont aria-hidden.

   ÉCARTS ASSUMÉS. Par défaut, AUCUNE aide n'est déduite : le site parle à
   toute la France et le Chèque TIC ne concerne que la Guadeloupe — le
   gros chiffre est d'abord le prix. Les chiffres roulent par RANG
   (unités sur unités) : de 1 990 à 398, le « 1 » des milliers s'en va au
   lieu de faire glisser toute la rangée d'un cran. Groupement des
   milliers écrit à la main (lib/formules-site), pour un texte identique
   au serveur et au navigateur.

   Les montants ne sont écrits nulle part ici : ils viennent de
   lib/formules-site.ts.
   ══════════════════════════════════════════════════════════════════════ */

function Coche() {
  return (
    <span aria-hidden className="gs-coche">
      <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
        <path d="M2.5 6.2 5 8.6l4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function GrilleSite({ compris }: { compris: string[] }) {
  return (
    <>
      <div data-reveal className="gs-aide">
        <p className="gs-aide-note">
           The Chèque TIC is a Guadeloupe Region grant, reserved for companies registered there. Eligibility is checked during the call. </p>
      </div>

      {/* le cadre est l'objet partagé qui arrive de /commencer (« cadre-modeles ») */}
      <Partage nom="cadre-modeles" share="voyage-modeles" as="div" className="gs-cadre">
        <span aria-hidden className="gs-repere gs-repere--hg" />
        <span aria-hidden className="gs-repere gs-repere--hd" />

        <div className="gs-grille">
          {FORMULES_SITE.map((f, i) => (
            <article
              key={f.id}
              aria-labelledby={`gs-nom-${f.id}`}
              className={f.recommandee ? "gs-carte gs-carte--vedette" : "gs-carte"}
            >
              {i > 0 ? <span aria-hidden className="gs-repere gs-repere--col" /> : null}

              <div className="gs-tete">
                <div className="gs-nom-ligne">
                  <h3 id={`gs-nom-${f.id}`} className="gs-nom">
                    {f.nom}
                  </h3>
                  {f.recommandee ? <span className="gs-badge">Recommended</span> : null}
                </div>
                <p className="gs-accroche">{f.accroche}</p>
              </div>

              <div className="gs-prix">
                <div className="gs-montant">
                  <span className="gs-chiffre">One-time</span>
                  <span className="gs-unite">at the price set during the call</span>
                </div>
                <p className="gs-sous">No subscription.</p>
                <div className="gs-action">
                  {f.recommandee ? (
                    <>
                      <span aria-hidden className="gs-coin gs-coin--hg" />
                      <span aria-hidden className="gs-coin gs-coin--hd" />
                      <span aria-hidden className="gs-coin gs-coin--bg" />
                      <span aria-hidden className="gs-coin gs-coin--bd" />
                    </>
                  ) : null}
                  <Link
                    href={`/en/reserver-un-audit?site=${f.id}`}
                    className={f.recommandee ? "o-btn o-btn--primary gs-btn" : "o-btn o-btn--ghost gs-btn"}
                  >
                     Choose {f.nom}
                  </Link>
                </div>
              </div>

              <ul className="gs-liste">
                <li>
                  <Coche />
                  {pluriel(f.pages, "page", "pages")}
                </li>
                <li>
                  <Coche />
                  {pluriel(f.allersRetours, "revision round", "revision rounds")}
                </li>
                <li>
                  <Coche />
                  {f.miseEnPage}
                </li>
              </ul>
            </article>
          ))}
        </div>

        <div className="gs-commun">
          <p className="gs-commun-titre">In all three plans</p>
          <ul className="gs-commun-liste">
            {compris.map((t) => (
              <li key={t}>
                <Coche />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div aria-hidden className="gs-hachures" />
      </Partage>
    </>
  );
}
