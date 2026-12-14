/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/integrations/MurConnecteurs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { CSSProperties } from "react";
import type { ConnecteurAffiche } from "@/lib/en/connecteurs";

/* ══════════════════════════════════════════════════════════════════════
   <MurConnecteurs> — le visuel d'ouverture de /integrations (29/11/2026)

   La « bande à cellules » de l'accueil (docs/charte-accueil.md § 1.3) :
   un quadrillage à filets, un logo par case. 12 colonnes × 3 rangées à
   partir de 1280, 8 × 4 de 768 à 1279, 4 × 4 en dessous — les cases en
   trop sont masquées en CSS, le HTML en porte 36.

   Le mouvement reste celui de la charte, calme : au repos tout est à
   l'encre ; une case à la fois prend la couleur de sa marque quelques
   secondes, en décalé, en CSS seul (36 s par tour, une case par seconde).
   Les sigles (marques absentes de simple-icons) restent à l'encre.
   prefers-reduced-motion : rien ne s'allume.

   Décoratif : chaque nom est déjà dans le catalogue juste dessous, la
   liste est donc retirée de l'arbre d'accessibilité (`aria-hidden`) ;
   l'infobulle `title` reste pour la souris.
   ══════════════════════════════════════════════════════════════════════ */

type Case = Pick<ConnecteurAffiche, "nom" | "hex" | "path" | "sigle">;

/* ordre d'allumage : 7 est premier avec 36, le tour passe par toutes les
   cases sans que deux voisines s'allument coup sur coup */
const retard = (i: number) => ((i * 7) % 36) * 1;

export default function MurConnecteurs({ cases }: { cases: Case[] }) {
  return (
    <div className="it-mur-cadre">
      <ul className="it-mur" aria-hidden="true">
        {cases.map((c, i) => (
          <li
            key={c.nom}
            className="it-mur-case"
            title={c.nom}
            style={{ "--it-retard": `${retard(i)}s` } as CSSProperties}
          >
            {c.path ? (
              <span className="it-mur-logo">
                <svg viewBox="0 0 24 24" fill="currentColor" className="it-mur-encre">
                  <path d={c.path} />
                </svg>
                <svg viewBox="0 0 24 24" fill={`#${c.hex}`} className="it-mur-couleur">
                  <path d={c.path} />
                </svg>
              </span>
            ) : (
              <span className="it-mur-sigle">{c.sigle}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
