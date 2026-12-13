// La salle de rendez-vous : en tête de la fiche d'audit, pour mener une R1 sans rien perdre. Depuis le 06/12/2026, elle
// se range en lignes déroulantes au dessin de la page Skills de Claude (GroupeAudit.jsx), et ses boutons Démarrer,
// Terminer et Reprendre passent en pastilles en tête de la fiche (BoutonSalle).
// Demande de Teo du 04/12/2026 : structurer le premier rendez-vous. Pas de transcription en direct : Fathom enregistre,
// et sa transcription se range après coup (onglet Transcription). Ici, ce que l'équipe note elle-même pendant l'échange :
//   - le chrono du rendez-vous (démarré, terminé) ;
//   - le contrat de départ, dit au client, et son accord pour l'enregistrement ;
//   - qui est là ;
//   - les douze points à savoir en sortant (ses priorités, la douleur chiffrée, les trois noms, le budget…), avec un signal
//     à 40 minutes ; terminé, ce qui reste vide se signale, et le budget, les trois noms ou la date manquants
//     créent la tâche « Appel court » (charte terrain du 06/12/2026, règle 4) ;
//   - à côté des douze points, sans compter parmi eux (méthode, points 101 et 103, depuis le 07/12/2026) : le tri du
//     problème (il grandit ou il est stable, quelqu'un le mesure ou non) et la preuve qu'il demande pour se décider ;
//   - les chiffres cités et ce que nous avons promis, datés à la minute, que le compte rendu reprend ;
//   - les réponses validées aux questions qui reviennent, pour ne pas improviser.
// Tout s'enregistre dans les réponses de la fiche (clés « salle.… », src/lib/salle.js), comme le reste de la fiche.
import { useEffect, useState } from 'react';
import { Bouton, BoutonIcone, copier, tenter } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { jourCourt } from '../lib/dates.js';
import { BookOpen, Clock, Flag, Hash, MessagesSquare, Play, RotateCcw, Scale, Target, Users } from 'lucide-react';
import { Note } from '../v2/espace2/ui';
import { ALERTE_MIN, AXES, CLE, CONTRAT, GROUPES_AXES, PREUVE, REPONSES_PRETES, chrono, etatSalle, lireTri, nouvelleEntree, preuveSalle, tacheAppelCourt, titreAppelCourt } from '../lib/salle.js';
import { preuveDemandee } from '../lib/compte-rendu.js';
import { Case, Zone, typo } from './Audit.jsx';
import { GroupeAudit, Pastille, Rubrique, apercu } from './GroupeAudit.jsx';

/** Le chrono qui avance chaque seconde tant que le rendez-vous tourne. */
function useMaintenant(actif) {
  const [maintenant, setMaintenant] = useState(() => Date.now());
  useEffect(() => {
    if (!actif) return undefined;
    // L'heure se remet à jour dès le démarrage, puis chaque seconde : toujours depuis une minuterie, jamais dans l'effet.
    const battre = () => setMaintenant(Date.now());
    const depart = setTimeout(battre, 0);
    const minuterie = setInterval(battre, 1000);
    return () => {
      clearTimeout(depart);
      clearInterval(minuterie);
    };
  }, [actif]);
  return maintenant;
}

/** Le chrono et les points faits, pour la barre de la fiche : visibles même quand on a fait défiler la fiche. */
export function ChronoSalle({ reponses }) {
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalle(reponses, maintenant);
  if (!e.demarre) return null;
  return <Pastille icone={<Clock />} titre={`${chrono(e.secondes)}${e.termine ? ' · terminé' : ''} · ${e.faits.length}/${AXES.length} points`} />;
}

/** Ce que la salle sait faire : l'état, démarrer, terminer (avec la tâche d'appel court), noter dans les listes. */
function useSalle(client, reponses, noter) {
  const etat = useEtat();
  const depot = useDepot();
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalle(reponses, maintenant);
  const moi = etat.membre?.nom || null;
  const demarrer = () => {
    noter(CLE.fin, null);
    noter(CLE.debut, new Date().toISOString());
  };
  // Terminer : ce qui reste vide se signale ; le budget, les trois noms ou la date manquants partent à l'appel court.
  const terminer = async () => {
    const fin = new Date();
    noter(CLE.fin, fin.toISOString());
    const tache = tacheAppelCourt({ client, reponses, taches: etat.taches || [], qui: moi, fin });
    if (tache) await tenter(() => depot.ajouterTache(tache), `Tâche « ${tache.titre} » créée pour le ${jourCourt(tache.echeance).toLowerCase()}`);
  };
  const appel = (etat.taches || []).find((t) => t.titre === titreAppelCourt(client) && !t.fait_le && !t.supprime_le);
  const ajouter = (cle, texte) => {
    const t = texte.trim();
    if (!t) return false;
    const avant = Array.isArray(reponses[cle]) ? reponses[cle] : [];
    noter(cle, [...avant, nouvelleEntree(reponses, t, moi)]);
    return true;
  };
  const retirer = (cle, id) => {
    const suite = (Array.isArray(reponses[cle]) ? reponses[cle] : []).filter((x) => x.id !== id);
    noter(cle, suite.length ? suite : null);
  };
  return { e, demarrer, terminer, reprendre: () => noter(CLE.fin, null), appel, ajouter, retirer };
}

/** Démarrer, Terminer, Reprendre : dans la barre de la fiche, à côté du chrono. */
export function BoutonSalle({ client, reponses, noter }) {
  const s = useSalle(client, reponses, noter);
  if (!s.e.demarre) return <Pastille icone={<Play />} titre="Démarrer le rendez-vous" onClick={s.demarrer} />;
  if (!s.e.termine) return <Pastille icone={<Flag />} titre="Terminer" onClick={s.terminer} />;
  return <Pastille icone={<RotateCcw />} titre="Reprendre" onClick={s.reprendre} />;
}

const ICONES_GROUPES = { patron: <Target />, noms: <Users />, decision: <Scale /> };
const rempli = (v) => typeof v === 'string' && v.trim() !== '';

/**
 * La salle du rendez-vous en gros points repliables (GroupeAudit) : l'ouverture, les douze points en trois paquets,
 * les chiffres et les promesses, les réponses prêtes. `ouvert` et `basculer` viennent de la fiche, qui n'en ouvre qu'un.
 */
export function Salle({ client, audit = null, reponses, noter, ouvert, basculer, children }) {
  const s = useSalle(client, reponses, noter);
  const etat = useEtat();
  const { e } = s;
  // À côté des douze points : le tri du problème (point 101) et la preuve qu'il demande (point 103).
  const tri = lireTri(reponses);
  const preuve = preuveSalle(reponses);
  // Ce que le compte rendu de ce rendez-vous en a écrit, une fois rangé (carte « Qui décide »). Rien s'il n'y est pas.
  const cr = audit ? (etat.comptesRendus || []).find((x) => !x.supprime_le && (x.audit_id === audit.id || (audit.rdv_id && x.rdv_id === audit.rdv_id))) : null;
  const preuveEcrite = cr ? preuveDemandee(cr.contenu) : null;
  const signaler = e.alerte || e.termine;
  const dits = [reponses[CLE.contrat], reponses[CLE.enregistrement]].filter(Boolean).length;
  const n = (cle) => AXES.findIndex((a) => a.cle === cle) + 1;

  return (
    <>
      {e.alerte && (
        <div className="lcy-note">
          <Note teinte="ambre" role="status">
            {ALERTE_MIN} minutes passées : il manque {e.manquants.map((a) => a.court.toLowerCase()).join(', ')}. Posez ces questions avant de conclure.
          </Note>
        </div>
      )}

      <div className="eq-audit-colonnes">
      <Rubrique titre="Pendant le rendez-vous" compte={3 + GROUPES_AXES.length}>
      <GroupeAudit
        cle="ouverture"
        titre="Ouverture"
        icone={<MessagesSquare />}
        apercu={apercu(rempli(reponses[CLE.participants]) ? reponses[CLE.participants].split('\n') : ['Le contrat de départ, l’accord pour l’enregistrement, qui est là'])}
        compte={`${dits}/2`}
        ouvert={ouvert === 'ouverture'}
        basculer={basculer}
      >
        {CONTRAT.map((phrase) => (
          <blockquote key={phrase} className="eq-audit-dit">
            {typo(phrase)}
          </blockquote>
        ))}
        <div className="eq-audit-points">
          <Case coche={Boolean(reponses[CLE.contrat])} surChange={(v) => noter(CLE.contrat, v)}>
            Contrat de départ dit
          </Case>
          <Case coche={Boolean(reponses[CLE.enregistrement])} surChange={(v) => noter(CLE.enregistrement, v)}>
            Le client accepte l’enregistrement <small>· s’il refuse, Fathom ne tourne pas : « Noter à la main », en haut, ouvre les champs de la fiche</small>
          </Case>
        </div>
        <div className="eq-audit-sous-titre">
          <h4>Qui est là</h4>
        </div>
        <Zone valeur={reponses[CLE.participants] || ''} surChange={(v) => noter(CLE.participants, v)} placeholder="Une personne par ligne : prénom, nom, rôle" aria-label="Participants" />
      </GroupeAudit>

      {GROUPES_AXES.map((g) => {
        const axes = AXES.filter((a) => g.axes.includes(a.cle));
        const faits = axes.filter((a) => e.faits.includes(a)).length;
        const manque = signaler ? axes.length - faits : 0;
        return (
          <GroupeAudit
            key={g.cle}
            cle={g.cle}
            titre={g.titre}
            icone={ICONES_GROUPES[g.cle]}
            apercu={apercu([
              ...(faits ? axes.filter((a) => e.faits.includes(a)).map((a) => `${a.court} : ${reponses[CLE.axe(a.cle)]}`) : axes.map((a) => a.titre)),
              ...(g.cle === 'patron' ? tri.filter((t) => t.fait).map((t) => `${t.court} : ${t.choisi?.texte.toLowerCase() || t.note}`) : []),
              ...(g.cle === 'decision' && preuve ? [`Preuve : ${preuve}`] : []),
            ])}
            compte={`${faits}/${axes.length}`} badge={manque ? `${manque} vide${manque > 1 ? 's' : ''}${g.cle === 'noms' && s.appel?.echeance ? ` · appel court le ${jourCourt(s.appel.echeance).toLowerCase()}` : ''}` : null} ouvert={ouvert === g.cle} basculer={basculer}>
            <div className="eq-audit-points">
              {axes.map((a) => {
                const fait = e.faits.includes(a);
                return (
                  <div key={a.cle} className={`eq-audit-question${fait ? ' is-fait' : ''}`}>
                    <span>{fait ? '✓' : n(a.cle)}</span>
                    <div>
                      <label htmlFor={`salle-${a.cle}`}>
                        {a.titre}
                        {a.regle && <small> · charte, règle {a.regle}</small>}
                      </label>
                      <p>{typo(a.question)}</p>
                      <Zone id={`salle-${a.cle}`} valeur={reponses[CLE.axe(a.cle)] || ''} surChange={(v) => noter(CLE.axe(a.cle), v)} placeholder="Ce qu’il en dit, avec ses mots et ses chiffres" />
                    </div>
                  </div>
                );
              })}
              {g.cle === 'patron' &&
                tri.map((t) => (
                  <div key={t.cle} className={`eq-audit-question${t.fait ? ' is-fait' : ''}`}>
                    <span>{t.fait ? '✓' : '·'}</span>
                    <div>
                      <label htmlFor={`salle-tri-${t.cle}`}>
                        {t.titre}
                        <small> · tri du problème</small>
                      </label>
                      <p>{typo(t.question)}</p>
                      <div className="eq-r2-avis eq-salle-tri" role="group" aria-label={t.titre}>
                        {t.choix.map((c) => {
                          const actif = t.choisi?.cle === c.cle;
                          return (
                            <button key={c.cle} type="button" className={`eq-r2-choix${actif ? ' is-actif is-non' : ''}`} aria-pressed={actif} onClick={() => noter(CLE.tri(t.cle), actif ? null : c.cle)}>
                              {c.texte}
                            </button>
                          );
                        })}
                        {t.suiteChoisie && <small>{typo(t.suiteChoisie)}</small>}
                      </div>
                      <Zone id={`salle-tri-${t.cle}`} valeur={reponses[CLE.triNote(t.cle)] || ''} surChange={(v) => noter(CLE.triNote(t.cle), v)} placeholder="Ses mots : depuis quand, qui le suit, avec quel chiffre" />
                    </div>
                  </div>
                ))}
              {g.cle === 'decision' && (
                <div className={`eq-audit-question${preuve ? ' is-fait' : ''}`}>
                  <span>{preuve ? '✓' : '·'}</span>
                  <div>
                    <label htmlFor="salle-preuve">
                      {PREUVE.titre}
                      <small> · pour écrire la proposition</small>
                    </label>
                    <p>{typo(PREUVE.question)}</p>
                    <Zone id="salle-preuve" valeur={reponses[CLE.preuve] || ''} surChange={(v) => noter(CLE.preuve, v)} placeholder="Avec ses mots : parler à un client, voir ses données, un test…" />
                    <p className="eq-aide">{typo(PREUVE.aide)}</p>
                    {preuveEcrite && (
                      <p className="eq-aide">
                        {typo(`D’après le compte rendu (« Qui décide ») : ${preuveEcrite.valeur}`)}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </GroupeAudit>
        );
      })}

      <GroupeAudit
        cle="chiffres"
        titre="Chiffres et promesses"
        icone={<Hash />}
        apercu={apercu(e.chiffres.length + e.promesses.length ? [...e.chiffres, ...e.promesses].map((x) => x.texte) : ['Un volume, un coût, un délai ; ce que nous avons promis'])}
        compte={e.chiffres.length + e.promesses.length || null} ouvert={ouvert === 'chiffres'} basculer={basculer}>
        <div className="eq-salle-listes">
          <ListeDatee
            titre="Chiffres cités"
            aide="Un volume, un coût, un délai, un effectif : tel qu’il le dit."
            bouton="Noter le chiffre"
            entrees={e.chiffres}
            ajouter={(t) => s.ajouter(CLE.chiffres, t)}
            retirer={(id) => s.retirer(CLE.chiffres, id)}
          />
          <ListeDatee
            titre="Ce que nous avons promis"
            aide="Un envoi, un délai, une démo : chaque promesse se confirme ou se corrige par écrit dans le mail de suivi."
            bouton="Noter la promesse"
            entrees={e.promesses}
            ajouter={(t) => s.ajouter(CLE.promesses, t)}
            retirer={(id) => s.retirer(CLE.promesses, id)}
          />
        </div>
      </GroupeAudit>

      <GroupeAudit cle="pretes" titre="Réponses prêtes" icone={<BookOpen />} apercu={apercu(REPONSES_PRETES.map((r) => r.titre))} compte={REPONSES_PRETES.length} ouvert={ouvert === 'pretes'} basculer={basculer}>
        <ReponsesPretes />
      </GroupeAudit>
      </Rubrique>
      {children}
      </div>
    </>
  );
}

/** Les réponses validées aux questions qui reviennent : la même liste en R1 et en R2. */
export function ReponsesPretes() {
  return REPONSES_PRETES.map((r) => (
    <div key={r.titre} className="eq-salle-prete">
      <div className="eq-salle-prete-tete">
        <strong>{typo(r.titre)}</strong>
        <BoutonIcone icone="copy-outline" libelle={`Copier la réponse : ${r.titre}`} onClick={() => copier(r.dire)} />
      </div>
      <blockquote className="eq-audit-dit">{typo(r.dire)}</blockquote>
      <p className="eq-aide">À éviter : {typo(r.eviter)}</p>
    </div>
  ));
}

/** Une liste de chiffres ou de promesses : un champ, Entrée pour noter, chaque ligne avec sa minute et qui l'a notée. */
function ListeDatee({ titre, aide, bouton, entrees, ajouter, retirer }) {
  const [texte, setTexte] = useState('');
  const valider = () => {
    if (ajouter(texte)) setTexte('');
  };
  return (
    <div className="eq-salle-liste">
      <div className="eq-audit-sous-titre">
        <h4>{titre}</h4>
        {entrees.length > 0 && <em>{entrees.length}</em>}
      </div>
      <p className="eq-aide">{aide}</p>
      <div className="eq-salle-saisie">
        <input
          className="eq-champ"
          value={texte}
          maxLength={600}
          placeholder="Écrivez, puis Entrée"
          aria-label={titre}
          onChange={(ev) => setTexte(ev.target.value)}
          onKeyDown={(ev) => {
            if (ev.key === 'Enter' && !ev.nativeEvent.isComposing) {
              ev.preventDefault();
              valider();
            }
          }}
        />
        <Bouton icone="add-circle-outline" onClick={valider} disabled={!texte.trim()}>
          {bouton}
        </Bouton>
      </div>
      {entrees.length > 0 && (
        <ul className="eq-salle-entrees">
          {entrees.map((x) => (
            <li key={x.id}>
              <b>{x.minute != null ? `${x.minute} min` : '·'}</b>
              <span>
                {typo(x.texte)}
                {x.par && <small> · {x.par}</small>}
              </span>
              <BoutonIcone icone="close-circle-outline" libelle={`Retirer : ${x.texte}`} onClick={() => retirer(x.id)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
