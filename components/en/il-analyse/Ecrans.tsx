/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/il-analyse/Ecrans.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — les petits écrans dessinés en HTML (21/12/2026)

   Ce sont les écrans de la démonstration de Yacer (R1 Sodimat du 3/12),
   redessinés aux couleurs de la charte : la carte d'analyse, la bulle de
   proposition et la liste des règles (« exécuter seul » / « préparer à
   valider »). Les autres sections : Sections.tsx. Aucune donnée de
   client : des exemples.
   Styles : app/il-analyse/il-analyse.css (préfixe `ia-`).
   ══════════════════════════════════════════════════════════════════════ */

import { BoutonPasMaintenant, BoutonPreparer, SelecteurMode } from "@/components/en/il-analyse/Interactifs";
import { DECIDE, PROPOSITION } from "@/components/en/il-analyse/textes";
import { Reduit } from "@/components/ui/Reduit";

function Signe() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M10 2.5 11.9 8.1 17.5 10 11.9 11.9 10 17.5 8.1 11.9 2.5 10 8.1 8.1Z" fill="currentColor" />
    </svg>
  );
}

/* La grande carte du héros, dans un cadre translucide (AetherFlow), sur le
   bleu très clair de la charte (Teo, 23/12 : l'arc « fait trop magique »,
   puis « plus sobre »). Un dégradé, jamais une photo. */
export function CarteProposition() {
  return (
    <div className="ia-halo ch-teinte">
      <Reduit ecran={580} marges={32}>
      <div className="ia-cadre">
        <div className="ia-carte">
          <div className="ia-carte-tete">
            <span className="ia-signe"><Signe /></span>
            <span>{PROPOSITION.etiquette}</span>
          </div>
          <p className="ia-carte-constat">{PROPOSITION.constat}</p>
          <p className="ia-carte-question">{PROPOSITION.question}</p>
          <p className="ia-carte-note">{PROPOSITION.note}</p>
          <div className="ia-carte-boutons">
            <BoutonPreparer libelle={PROPOSITION.oui} />
            <BoutonPasMaintenant libelle={PROPOSITION.non} />
          </div>
        </div>
      </div>
      </Reduit>
    </div>
  );
}

/* La petite bulle de proposition, dans les cartes de « Il propose ». */
export function Bulle({ texte }: { texte: string }) {
  return (
    <Reduit ecran={520} marges={106}>
    <div className="ia-bulle">
      <span className="ia-signe"><Signe /></span>
      <p>{texte}</p>
      <div className="ia-bulle-boutons">
        <BoutonPreparer libelle="Yes" petit />
        <BoutonPasMaintenant libelle="Not now" petit />
      </div>
    </div>
    </Reduit>
  );
}

/* La liste des solutions acceptées. */
export function Automatisations() {
  return (
    <Reduit ecran={860} marges={74}>
    <div className="ia-liste">
      <p className="ia-liste-titre">{DECIDE.liste}</p>
      <ul>
        {DECIDE.lignes.map((l) => (
          <li key={l.tache}>
            <span className="ia-liste-tache">{l.tache}</span>
            <SelecteurMode
              label={l.tache}
              defaut={l.mode}
              options={[
                { value: "seul", label: DECIDE.seul },
                { value: "valider", label: DECIDE.valider },
              ]}
            />
          </li>
        ))}
      </ul>
    </div>
    </Reduit>
  );
}
