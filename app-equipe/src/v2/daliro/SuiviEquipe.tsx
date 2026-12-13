/* ══════════════════════════════════════════════════════════════════════
   Lot 5 (06/12/2026) : les fenêtres qui notent le suivi de l'équipe dans equipe_personnes_suivi (base/035) — le rôle
   revu au point de fin de mois (point 51, page Membres), le test d'un renfort (points 80 et 81), l'avis après une
   mission et l'arrêt sur un doute (point 83, fiche du renfort). Ce sont les fenêtres de l'app (Dialogue de la
   coquille), comme « Ajouter un renfort » ou « Noter une absence ». Sans la table, personne ne les ouvre : les gestes
   disent « à installer ».
   ══════════════════════════════════════════════════════════════════════ */

import { useState } from 'react';
import { useDepot, useEtat } from '../../donnees/depot.js';
import { Bouton as BoutonJs, Champ as ChampJs, Dialogue as DialogueJs, tenter } from '../../coquille/Communs.jsx';
import { aujourdHui } from '../../lib/dates.js';
import { AVIS_MISSION, CLE_SUIVI_PERSONNES, RESULTATS_TEST, ROLES, TESTS_RENFORT, champsSuiviPersonne } from '../../lib/equipe.js';

/* les briques de la coquille sont en JavaScript : leurs props facultatives se lisent obligatoires pour TypeScript */
const Bouton: any = BoutonJs;
const Champ: any = ChampJs;
const Dialogue: any = DialogueJs;

/** La table du lot 5 a-t-elle répondu à l'ouverture ? Sans elle, rien ne s'écrit. */
export const suiviPose = (etat: any) => Boolean(etat?.tablesPosees?.[CLE_SUIVI_PERSONNES]);
export const A_INSTALLER = 'À installer : base/035_chiffres_equipe.sql';

type Sorte = 'role' | 'test' | 'avis' | 'arret';
const TITRES: Record<Sorte, string> = { role: 'Revoir le rôle', test: 'Noter un test', avis: "Noter l'avis après la mission", arret: 'Arrêter la collaboration' };

/**
 * Une fenêtre de suivi. `qui` : la personne (son nom dans l'app) ; `renfort` : sa fiche quand c'en est un ;
 * `mission` : { id, libelle } pour un avis ; `valeur` / `cle` : la valeur proposée d'avance.
 */
export function FenetreSuivi({
  sorte,
  qui,
  renfort = null,
  mission = null,
  valeur = '',
  cle = '',
  fermer,
}: {
  sorte: Sorte;
  qui: string;
  renfort?: any | null;
  mission?: { id: string; libelle: string } | null;
  valeur?: string;
  cle?: string;
  fermer: () => void;
}) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const [f, setF] = useState(() => ({ valeur, cle: cle || (sorte === 'test' ? (TESTS_RENFORT.find((t) => t.profil === renfort?.profil) || TESTS_RENFORT[0]).cle : ''), le: aujourdHui(), note: '' }));
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const champ = (k: keyof typeof f) => ({ value: f[k], onChange: (e: any) => setF({ ...f, [k]: e.target.value }) });
  const titre = `${TITRES[sorte]} · ${qui}`;
  async function enregistrer(e: any) {
    e.preventDefault();
    let champs;
    try {
      champs = champsSuiviPersonne({ sorte, qui, renfort_id: renfort?.id || null, mission_id: mission?.id || null, ...f, par: etat.membre?.nom || null });
    } catch (err: any) {
      return setErreur(err.message);
    }
    setErreur(null);
    setEnvoi(true);
    const ok = await tenter(async () => {
      await depot.creerDansLot(CLE_SUIVI_PERSONNES, champs);
      // L'arrêt se voit aussi sur la fiche du renfort : son statut passe à « Arrêté ».
      if (sorte === 'arret' && renfort && renfort.statut !== 'arrete') await depot.modifierRenfort(renfort.id, { statut: 'arrete' });
    }, sorte === 'arret' ? 'Collaboration arrêtée' : sorte === 'role' ? 'Rôle revu' : sorte === 'test' ? 'Test noté' : 'Avis noté');
    setEnvoi(false);
    if (ok) fermer();
  }
  return (
    <Dialogue
      titre={titre}
      fermer={fermer}
      etroit
      pied={
        <>
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-suivi" disabled={envoi}>
            {sorte === 'arret' ? 'Arrêter' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="eq-form-suivi" className="eq-formulaire" onSubmit={enregistrer}>
        {sorte === 'role' ? (
          <Champ libelle="Son rôle ce mois-ci" large aide={ROLES.find((r) => r.cle === f.valeur)?.aide}>
            <select className="eq-champ" data-premier {...champ('valeur')}>
              <option value="">Choisir…</option>
              {ROLES.map((r) => (
                <option key={r.cle} value={r.cle}>
                  {r.libelle}
                </option>
              ))}
            </select>
          </Champ>
        ) : null}
        {sorte === 'test' ? (
          <>
            <Champ libelle="Le test" large aide={TESTS_RENFORT.find((t) => t.cle === f.cle)?.aide}>
              <select className="eq-champ" {...champ('cle')}>
                {TESTS_RENFORT.map((t) => (
                  <option key={t.cle} value={t.cle}>
                    {t.libelle}
                  </option>
                ))}
              </select>
            </Champ>
            <Champ libelle="Résultat" large>
              <select className="eq-champ" data-premier {...champ('valeur')}>
                <option value="">Choisir…</option>
                {Object.entries(RESULTATS_TEST).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </Champ>
          </>
        ) : null}
        {sorte === 'avis' ? (
          <Champ libelle={mission ? `Après la mission : ${mission.libelle}` : 'Avis'} large aide="Un doute après la mission 1 ou 2 arrête la collaboration (point 83) : « s'il y a doute, la conviction est suffisante ».">
            <select className="eq-champ" data-premier {...champ('valeur')}>
              <option value="">Choisir…</option>
              {Object.entries(AVIS_MISSION).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </Champ>
        ) : null}
        {sorte === 'arret' ? (
          <p className="eq-large" style={{ margin: 0 }}>
            La collaboration s&apos;arrête : sa fiche passe à « Arrêté » et il ne figure plus dans l&apos;équipe. Payer à la journée rend ce choix simple.
          </p>
        ) : null}
        <Champ libelle="Le">
          <input className="eq-champ" type="date" {...champ('le')} />
        </Champ>
        <Champ libelle={sorte === 'avis' && f.valeur === 'doute' ? 'Ce qui a fait naître le doute' : 'Note'} large>
          <textarea className="eq-champ" {...champ('note')} />
        </Champ>
        {erreur ? (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        ) : null}
      </form>
    </Dialogue>
  );
}
