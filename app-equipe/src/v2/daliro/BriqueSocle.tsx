/* ═════════════════════════════════════════════════════════════════════
   « La brique laissée au socle » au compte rendu d'audit et plan (lot 3 du 06/12/2026, point 55 : chaque mission laisse
   une brique ; une mission qui ne laisse rien au socle, c'est du conseil, 20 à 30 % de marge au lieu de 80 %).

   Posée dans la vue « Compte rendu et plan » de ./SyntheseEquipe.tsx, la page d'un devis de Daliro : la rubrique est un
   bloc repliable de cette page (dal-tk-bloc, ses rangées et ses pastilles d'état), et la réponse se donne dans la modale
   de la même page (celle du coût d'une heure : v2-modale). Aucune classe nouvelle.

   La réponse vit dans equipe_socle_missions (base/033_socle.sql), une ligne par synthèse : brique (laquelle, prise dans
   le registre) ou aucune, avec qui a répondu et quand. Sans la table, la rubrique se lit et ne s'écrit pas. Le chiffre
   « brique par mission » de la page des huit chiffres en découle (briqueParMission, src/lib/socle.js).
   ═════════════════════════════════════════════════════════════════════ */

import { useId, useState } from "react";
import { Dialog, Heading, Modal, ModalOverlay } from "react-aria-components";
import Link from "../lien";
import { DalIcone } from "./DalIcone";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { dire, tenter } from "../../coquille/Communs.jsx";
import { CLE_SOCLE_MISSIONS, DIT_DECISION, briqueDeSynthese, champsMission, jjmm, missionsPosees, registre } from "../../lib/socle.js";

const AUCUNE = "aucune";

export function BriqueLaisseeAuSocle({ s }: { s: any }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const [ouvert, setOuvert] = useState(true);
  const [carte, setCarte] = useState(false);
  const b: any = briqueDeSynthese(etat, s.id);
  const pose = missionsPosees(etat);
  const titre = b ? (b.reponse === "brique" ? `Brique : ${b.brique?.nom || "retirée du registre"}` : "Aucune brique : cette mission reste du conseil") : "Pas encore répondu";
  const sous = b ? [b.par ? `par ${b.par}` : null, b.le ? `le ${jjmm(b.le)}` : null, b.note].filter(Boolean).join(" · ") : "Une mission qui ne laisse rien au socle, c'est du conseil.";
  return (
    <section className="dal-tk-bloc" aria-label="La brique laissée au socle">
      <div className="dal-tk-bloc-tete">
        <button type="button" className="dal-tk-repli" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)}>
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" style={{ transform: ouvert ? undefined : "rotate(-90deg)" }}>
            <path d="M1 2.5h6L4 6z" fill="currentColor" />
          </svg>
          <span>La brique laissée au socle</span>
        </button>
        <span className="dal-tk-bloc-compte">Interne : ne part pas chez le client</span>
      </div>
      {ouvert ? (
        <ul className="dal-tk-rangees">
          <li>
            <div className="dal-tk-rangee">
              <span className="dal-tk-rangee-icone">
                <span className="dal-tk-statut" data-etat={b ? "fait" : "afaire"}>
                  <DalIcone nom={b ? "IssueStatusDone" : "IssueStatusTodo"} taille={14} />
                </span>
              </span>
              <span className="dal-tk-rangee-titre">
                {titre} {sous ? <span className="dal-tk-gris">· {sous}</span> : null}
              </span>
            </div>
          </li>
          <li>
            <div className="dal-tk-rangee">
              <span className="dal-tk-rangee-titre">
                {pose ? (
                  <button type="button" className="v2-lien-souligne eq-syn-lien" onClick={() => setCarte(true)}>
                    {b ? "Changer la réponse" : "Répondre"}
                  </button>
                ) : (
                  <span className="dal-tk-gris">La table du socle n&apos;est pas encore posée (base/033_socle.sql attend Teo) : la réponse se notera ensuite.</span>
                )}
                {b?.brique ? (
                  <>
                    <span className="dal-tk-gris"> · </span>
                    <Link href={`/socle?id=${b.brique.id}`} className="v2-lien-souligne">
                      Ouvrir au registre
                    </Link>
                  </>
                ) : null}
              </span>
            </div>
          </li>
        </ul>
      ) : null}
      {carte ? <Repondre s={s} b={b} etat={etat} depot={depot} fermer={() => setCarte(false)} /> : null}
    </section>
  );
}

/* la modale du coût d'une heure (./SyntheseEquipe.tsx, CoutHoraire) : une liste, une note, Enregistrer */
function Repondre({ s, b, etat, depot, fermer }: { s: any; b: any; etat: any; depot: any; fermer: () => void }) {
  const liste = useId();
  const champ = useId();
  const lignes: any[] = registre(etat);
  const [valeur, setValeur] = useState<string>(b ? (b.reponse === "brique" ? b.brique?.id || "" : AUCUNE) : "");
  const [note, setNote] = useState<string>(b?.note || "");
  const [envoi, setEnvoi] = useState(false);
  const enregistrer = async () => {
    if (!valeur || envoi) return;
    const r: any = champsMission({ synthese: s, reponse: valeur === AUCUNE ? "aucune" : "brique", brique_id: valeur === AUCUNE ? null : valeur, note, par: etat.membre?.nom || "" });
    if (r.refus) return void dire(r.refus, { erreur: true });
    setEnvoi(true);
    const ok = await tenter(() => (b ? depot.modifierDansLot(CLE_SOCLE_MISSIONS, b.id, r.champs) : depot.creerDansLot(CLE_SOCLE_MISSIONS, r.champs)), valeur === AUCUNE ? "Noté : aucune brique laissée au socle" : "Brique laissée au socle notée");
    setEnvoi(false);
    if (ok !== false) fermer();
  };
  return (
    <ModalOverlay isOpen onOpenChange={(o) => !o && !envoi && fermer()} isDismissable={!envoi} className="v2-jetons v2-voile">
      <Modal className="v2-modale">
        <Dialog className="v2-modale-dialogue">
          <div className="v2-modale-corps">
            <Heading slot="title">La brique laissée au socle</Heading>
            <p>Laquelle cette mission laisse-t-elle pour les clients suivants : un lecteur d&apos;export, un modèle de document, une procédure ? Ou aucune : la mission reste alors du conseil.</p>
            <label htmlFor={liste} className="v2-sr">
              La brique, prise dans le registre du socle
            </label>
            <select id={liste} className="v2-det-champ eq-syn-cout" value={valeur} onChange={(e) => setValeur(e.target.value)}>
              <option value="">Choisir…</option>
              {lignes.map((l) => (
                <option key={l.id} value={l.id}>
                  {`${l.nom}${l.decision ? ` · ${DIT_DECISION[l.decision].toLowerCase()}` : " · à trancher"}`}
                </option>
              ))}
              <option value={AUCUNE}>Aucune brique</option>
            </select>
            {!lignes.length ? <p>Le registre est vide : ajoutez d&apos;abord la demande au registre du socle, ou répondez « Aucune brique ».</p> : null}
            <label htmlFor={champ} className="v2-sr">
              Une note
            </label>
            <input id={champ} className="dal-env-champ eq-syn-cout" value={note} placeholder="Une note (facultatif)" onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === "Enter" && void enregistrer()} />
          </div>
          <div className="v2-modale-pied">
            <button type="button" className="v2-btn v2-btn--petit" onClick={fermer} disabled={envoi}>
              Annuler
            </button>
            <button type="button" className="v2-btn v2-btn--petit v2-btn--primaire" disabled={!valeur || envoi} onClick={() => void enregistrer()}>
              {envoi ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
