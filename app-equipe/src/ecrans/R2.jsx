// La R2 à l'écran (module validé par Teo le 05/12/2026). La logique vit dans src/lib/r2.js ; ici, trois morceaux :
//   PorteR2      dans l'étape R2 : « Prêts pour la R2 », huit points (l'export réel reçu, lot 6) ; après la R2, « Ce qu'il veut vraiment »
//   SalleR2      en tête d'une fiche d'audit R2, à la place de la salle du R1, en gros points repliables (06/12/2026) :
//                sa situation, ses chiffres sur un an puis « Qu'en pensez-vous ? » (lot 6, point 22), les scènes et son avis,
//                le test de l'envie (six signes, charte terrain du 06/12/2026), le prix, la décision, les chiffres et les
//                promesses (ChronoSalleR2 : le chrono de la barre) ; depuis le 07/12/2026 (méthode, points 103 et 105),
//                le résultat que chacun vient voir, en face de « Qui est là », et la preuve qu'il demande avant de signer
//   BlocR2       sur Aujourd'hui : les R2 des deux prochains jours qui ne sont pas prêtes
// Ce que la salle note s'enregistre dans les réponses de la fiche d'audit R2, comme la salle du R1.
import { useEffect, useMemo, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, BoutonIcone, actionnable, copier, tenter } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { capitale, heure, jourCourt, jourLong } from '../lib/dates.js';
import { CLE, REPONSES_PRETES, chrono, nouvelleEntree, preuveSalle } from '../lib/salle.js';
import { estFicheR1 } from '../lib/audit.js';
import { preuveDemandee } from '../lib/compte-rendu.js';
import {
  AVIS,
  CLE_R2,
  CONTRAT_R2,
  DECISION,
  ENVIE,
  MINUTES_SCENE,
  PREUVE_R2,
  PRIX_R2,
  QUESTION_GAIN,
  QUESTION_SCENE,
  QUESTION_SITUATION,
  REPONSES_PRETES_R2,
  SCENES_MAX,
  attendusR2,
  avecAvis,
  ceQuIlVeut,
  dateValide,
  etatSalleR2,
  gainAnnuel,
  libelleAvis,
  porteR2,
  prixDitAvant,
  quiSeraLa,
  r2AVenir,
  sceneDe,
  scenesDeLaSalle,
  tempsScene,
} from '../lib/r2.js';
import { Case, Zone, typo } from './Audit.jsx';
import { GroupeAudit, Pastille, Rubrique, apercu } from './GroupeAudit.jsx';
import { ReponsesPretes } from './Salle.jsx';
import { BookOpen, Clock, Euro, Flag, Hash, MessagesSquare, Play, Presentation, RotateCcw, Sparkles, TrendingUp, UserRound } from 'lucide-react';
import { Note } from '../v2/espace2/ui';

/** L'heure qui avance chaque seconde tant que le rendez-vous tourne. */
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

/** Le dernier jeu de réponses du client : ses problèmes, les réponses retenues, la démo. */
export const jeuDuClient = (jeux, clientId) =>
  (jeux || []).filter((x) => x.client_id === clientId && !x.supprime_le).sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le))[0] || null;

const quand = (rdv, jours) =>
  `${capitale(jourLong(rdv.debut))} à ${heure(rdv.debut)}${jours === 0 ? ' · aujourd’hui' : jours === 1 ? ' · demain' : jours > 1 ? ` · dans ${jours} jours` : ''}`;

// ——— la porte « Prêts pour la R2 » ———

const ICONE_ETAT = { ok: 'check-circle-bold', a_faire: 'clock-circle-outline', alerte: 'info-circle-outline', retard: 'clock-circle-outline' };

export function PorteR2({ client, dossier }) {
  const depot = useDepot();
  const etat = useEtat();
  const p = porteR2(client, dossier);
  if (!p.rdv && p.passee) return <ApresR2 porte={p} />;
  const audit = p.audit;
  const rep = audit?.reponses || {};
  const moi = etat.membre?.nom || null;
  // La porte écrit dans la fiche de la R2, relue à l'instant pour ne rien écraser.
  const noterFiche = (cle, valeur, reussite) => {
    const frais = etat.audits.find((a) => a.id === audit.id) || audit;
    const suite = { ...(frais.reponses || {}) };
    if (valeur == null) delete suite[cle];
    else suite[cle] = valeur;
    return tenter(() => depot.noterAudit(audit.id, suite), reussite);
  };
  const decideur = rep[CLE_R2.decideur] || null;
  const repetition = rep[CLE_R2.repetition] || null;

  return (
    <section className={`eq-r2-porte${p.retard ? ' is-retard' : p.pret ? ' is-pret' : ''}`} aria-label="Prêts pour la R2">
      <header className="eq-r2-tete">
        <h3>
          <Icone nom="clipboard-check-outline" taille={14} />
          Prêts pour la R2
        </h3>
        <span className="eq-r2-quand">{p.rdv ? quand(p.rdv, p.jours) : 'Date à fixer'}</span>
        <em className="eq-r2-compte">
          {p.faits}/{p.total}
        </em>
      </header>
      <ul className="eq-r2-lignes">
        {p.lignes.map((l) => (
          <li key={l.cle} className={`is-${l.etat}`}>
            <Icone nom={ICONE_ETAT[l.etat]} taille={14} />
            <div>
              <strong>{l.titre}</strong>
              <small>{typo(l.detail)}</small>
            </div>
            <span className="eq-r2-geste">
              {l.cle === 'decideur' && audit && (
                <>
                  <button type="button" className={`eq-r2-choix${decideur === 'oui' ? ' is-actif is-oui' : ''}`} aria-pressed={decideur === 'oui'} onClick={() => noterFiche(CLE_R2.decideur, decideur === 'oui' ? null : 'oui', 'Noté : le décideur sera là')}>
                    Il sera là
                  </button>
                  <button type="button" className={`eq-r2-choix${decideur === 'non' ? ' is-actif is-non' : ''}`} aria-pressed={decideur === 'non'} onClick={() => noterFiche(CLE_R2.decideur, decideur === 'non' ? null : 'non', 'Noté : le décideur ne vient pas')}>
                    Il ne vient pas
                  </button>
                </>
              )}
              {l.cle === 'repetition' && audit && (
                <button type="button" className={`eq-r2-choix${repetition ? ' is-actif is-oui' : ''}`} aria-pressed={Boolean(repetition)} onClick={() => noterFiche(CLE_R2.repetition, repetition ? null : { par: moi, le: new Date().toISOString() }, repetition ? 'Répétition décochée' : 'Répétition notée')}>
                  {repetition ? 'Faite' : 'Répétition faite'}
                </button>
              )}
              {l.vers && l.etat !== 'ok' && (
                <button type="button" className="eq-lien" onClick={() => aller(`clients/${client.id}?${l.vers}&etape=r2`)}>
                  Ouvrir
                </button>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="eq-aide">
        {p.pret ? 'Tout est prêt.' : 'Ce qui reste n’empêche pas de tenir la R2 : la liste le dit, c’est tout.'} La démo se construit deux jours avant, la répétition se fait la veille.
      </p>
    </section>
  );
}

/**
 * Le bouton de la barre de l'étape R2, à côté de « Parcours » : « Prêts pour la R2 · 5/7 » (rouge si un point est en retard,
 * vert quand tout est prêt), puis « Ce qu'il veut vraiment » une fois la R2 passée. Il déplie la carte sous la barre.
 */
export function BoutonPorteR2({ client, dossier, deplie, basculer }) {
  const p = porteR2(client, dossier);
  const apres = !p.rdv && p.passee;
  const ton = apres ? '' : p.retard ? ' is-retard' : p.pret ? ' is-pret' : '';
  return (
    <button type="button" className={`eq-bouton eq-fil-plier eq-r2-bouton${ton}`} aria-expanded={deplie} aria-controls="fil-porte-r2" onClick={basculer}>
      {apres ? 'Ce qu’il veut vraiment' : 'Prêts pour la R2'}
      {!apres && (
        <em>
          {p.faits}/{p.total}
        </em>
      )}
      <Icone nom="alt-arrow-down-outline" taille={14} />
    </button>
  );
}

/** Après la R2 : ce qu'il a dit de chaque scène et la suite, ce que la proposition reprend. */
function ApresR2({ porte }) {
  const audit = porte.audit;
  const rep = audit?.reponses || {};
  const veut = ceQuIlVeut(rep, porte.jeu);
  const vus = veut.oui.length + veut.ajuster.length + veut.non.length;
  const date = rep[CLE_R2.decision('date')];
  const qui = rep[CLE_R2.decision('qui')];
  const groupes = [
    ['oui', 'C’est ça', veut.oui],
    ['ajuster', 'À ajuster', veut.ajuster],
    ['non', 'Pas prioritaire', veut.non],
    ['sans', 'Sans avis noté', veut.sansAvis],
  ].filter(([, , lignes]) => lignes.length);
  return (
    <section className="eq-r2-porte is-apres" aria-label="Ce qu'il veut vraiment">
      <header className="eq-r2-tete">
        <h3>
          <Icone nom="target-outline" taille={14} />
          Ce qu’il veut vraiment
        </h3>
        <span className="eq-r2-quand">R2 du {jourCourt(porte.passee.debut).toLowerCase()}</span>
      </header>
      {!vus ? (
        <p className="eq-aide">Aucun avis noté dans la salle de la R2. Le compte rendu de la R2 les reprend de la transcription.</p>
      ) : (
        <div className="eq-r2-veut">
          {groupes.map(([cle, titre, lignes]) => (
            <div key={cle} className={`eq-r2-groupe is-${cle}`}>
              <h4>
                {titre}
                <em>{lignes.length}</em>
              </h4>
              <ul>
                {lignes.map((x) => (
                  <li key={x.numero}>
                    <b>{x.numero}</b>
                    <span>
                      {typo(x.probleme || '')}
                      {x.montre && <small> · montré : {typo(x.montre)}</small>}
                      {x.note && <small className="eq-r2-note">« {typo(x.note)} »</small>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {(dateValide(date) || qui) && (
        <p className="eq-r2-suite">
          {dateValide(date) && (
            <>
              Sa réponse attendue le <strong>{jourLong(`${date}T12:00:00`).toLowerCase()}</strong>.{' '}
            </>
          )}
          {qui && <>Qui d’autre dit oui : {typo(qui)}</>}
        </p>
      )}
      <p className="eq-aide">La proposition ne reprend que « C’est ça » et « À ajuster ».</p>
    </section>
  );
}

// ——— la salle de la R2 ———

/** Le chrono et les points de sortie, pour la barre de la fiche d'audit R2. */
export function ChronoSalleR2({ reponses }) {
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalleR2(reponses, maintenant);
  if (!e.demarre) return null;
  return <Pastille icone={<Clock />} titre={`${chrono(e.secondes)}${e.termine ? ' · terminé' : ''} · ${e.faits.length}/${e.points.length} points`} />;
}

/** Ce que la salle de la R2 sait faire : l'état, les scènes, démarrer (les scènes prévues se figent), noter dans les listes. */
function useSalleR2(client, reponses, noter) {
  const etat = useEtat();
  const moi = etat.membre?.nom || null;
  const jeu = useMemo(() => jeuDuClient(etat.reponses, client.id), [etat.reponses, client.id]);
  const tourne = Boolean(reponses[CLE.debut]) && !reponses[CLE.fin];
  const maintenant = useMaintenant(tourne);
  const e = etatSalleR2(reponses, maintenant);
  const lesScenes = scenesDeLaSalle(reponses, jeu);
  const demarrer = () => {
    noter(CLE.fin, null);
    // Les scènes prévues se figent : on garde la trace de ce qu'on avait prévu de lui montrer.
    if (!lesScenes.figees && lesScenes.scenes.length) noter(CLE_R2.scenes, lesScenes.scenes.map((s) => s.numero));
    noter(CLE.debut, new Date().toISOString());
  };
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
  return { e, moi, jeu, maintenant, ...lesScenes, demarrer, terminer: () => noter(CLE.fin, new Date().toISOString()), reprendre: () => noter(CLE.fin, null), ajouter, retirer };
}

/** Démarrer la R2, Terminer, Reprendre : dans la barre de la fiche, à côté du chrono. */
export function BoutonSalleR2({ client, reponses, noter }) {
  const s = useSalleR2(client, reponses, noter);
  if (!s.e.demarre) return <Pastille icone={<Play />} titre="Démarrer la R2" onClick={s.demarrer} />;
  if (!s.e.termine) return <Pastille icone={<Flag />} titre="Terminer" onClick={s.terminer} />;
  return <Pastille icone={<RotateCcw />} titre="Reprendre" onClick={s.reprendre} />;
}

/**
 * Ce que le client a déjà dit de la preuve qu'il lui faut (méthode, point 103) : dans la salle du R1, dans le compte
 * rendu du R1 (« Qui décide », ligne « Ce qu'il lui faut voir pour se décider »), puis dans celui de la R2 (« La
 * décision », ligne « La preuve qu'il demande avant de signer »). Une source absente ne donne rien : [{ source, texte }].
 */
function preuvesDites(etat, client, audit) {
  const duClient = (liste) => (liste || []).filter((x) => !x.supprime_le && x.client_id === client.id);
  const recent = (a, b) => String(b.quand || b.cree_le || '').localeCompare(String(a.quand || a.cree_le || ''));
  const sortie = [];
  const r1 = duClient(etat.audits).filter(estFicheR1).sort(recent).map((a) => preuveSalle(a.reponses || {})).find(Boolean);
  if (r1) sortie.push({ source: 'Noté dans la salle du R1', texte: r1 });
  const ecrites = duClient(etat.comptesRendus).sort(recent).map((cr) => ({ cr, p: preuveDemandee(cr.contenu) })).filter((x) => x.p && !x.p.nonAborde);
  const crR1 = ecrites.find((x) => x.p.source === 'r1');
  if (crR1 && crR1.p.valeur !== r1) sortie.push({ source: 'D’après le compte rendu du R1', texte: crR1.p.valeur });
  const crR2 = ecrites.find((x) => x.p.source === 'r2' && (!audit || !x.cr.audit_id || x.cr.audit_id === audit.id));
  if (crR2) sortie.push({ source: 'D’après le compte rendu de la R2', texte: crR2.p.valeur });
  return sortie;
}

/**
 * La salle de la R2 en gros points repliables (GroupeAudit, la liste groupée de Linear reprise d'espace 2) :
 * l'ouverture, sa situation, les scènes, le test de l'envie, le prix, la décision, les chiffres et les promesses,
 * les réponses prêtes. `ouvert` et `basculer` viennent de la fiche, qui n'en ouvre qu'un à la fois.
 */
export function SalleR2({ client, audit = null, reponses, noter, ouvert, basculer, children }) {
  const s = useSalleR2(client, reponses, noter);
  const etat = useEtat();
  const { e, moi, jeu, scenes, enPlus, maintenant } = s;
  // Point 105 : en face de chaque personne, le résultat qu'elle vient voir. La fiche l'annonce (« Qui sera là »),
  // la salle le complète. Une fiche sans cette ligne ne montre que les personnes notées dans « Qui est là ».
  const prevus = useMemo(() => quiSeraLa(audit?.contenu || ''), [audit?.contenu]);
  const attendus = attendusR2(reponses, audit?.contenu || '');
  // Point 103 : ce qu'il a déjà dit de la preuve qu'il lui faut, au R1 puis dans les comptes rendus.
  const dejaDit = useMemo(() => preuvesDites(etat, client, audit), [etat.audits, etat.comptesRendus, client.id, audit?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const preuve = typeof reponses[CLE_R2.decision(PREUVE_R2.cle)] === 'string' ? reponses[CLE_R2.decision(PREUVE_R2.cle)] : '';
  const fait = Object.fromEntries(e.points.map((x) => [x.cle, x.fait]));
  // Le prix : aucun ne se dit en rendez-vous (méthode, point 27). On note sa réaction s'il en parle ; l'ancienne case
  // « Prix par utilisateur dit » n'est plus proposée, et une R2 d'avant où elle était cochée le dit en clair.
  const reactionPrix = typeof reponses[CLE_R2.prixReaction] === 'string' ? reponses[CLE_R2.prixReaction].trim() : '';
  const prixDit = prixDitAvant(reponses);
  const situation = reponses[CLE_R2.situation] || null;
  const basculerSituation = () =>
    noter(CLE_R2.situation, situation ? null : { minute: e.demarre ? Math.floor(e.secondes / 60) : null, par: moi, le: new Date().toISOString() });
  const signaler = (cle) => (e.alerte || e.termine) && !fait[cle];
  // lot 6 : ses chiffres « par an », pour les problèmes qu'on lui montre
  const gain = gainAnnuel([...scenes, ...enPlus]);
  const basculerGain = () =>
    noter(CLE_R2.gain, reponses[CLE_R2.gain] ? null : { minute: e.demarre ? Math.floor(e.secondes / 60) : null, par: moi, le: new Date().toISOString() });
  const avisDonnes = scenes.filter((sc) => sceneDe(reponses, sc.numero).avis).length;
  const decisions = DECISION.filter((d) => {
    const v = reponses[CLE_R2.decision(d.cle)];
    return d.date ? dateValide(v) : typeof v === 'string' && v.trim() !== '';
  }).length;
  const groupe = (cle) => ({ cle, ouvert: ouvert === cle, basculer });
  const notees = DECISION.map((d) => {
    const v = reponses[CLE_R2.decision(d.cle)];
    if (typeof v !== 'string' || !v.trim()) return '';
    return `${d.court} : ${d.date && dateValide(v) ? jourCourt(v).toLowerCase() : v}`;
  });
  const apercuDecision = apercu(notees.some(Boolean) || preuve.trim() ? [...notees, preuve.trim() ? `${PREUVE_R2.court} : ${preuve.trim()}` : ''] : DECISION.map((d) => d.titre));

  return (
    <>
      {e.alerte && (
        <div className="lcy-note">
          <Note teinte="ambre" role="status">
            Quarante minutes passées : il manque {e.manquants.map((x) => x.court.toLowerCase()).join(', ')}. Gardez cinq minutes pour la décision.
          </Note>
        </div>
      )}
      {e.sansSuite && (
        <div className="lcy-note">
          <Note teinte="ambre" role="status">
            Terminé sans date de réponse : fixez-la avec lui, par appel ou par mail, puis notez-la dans « La décision ».
          </Note>
        </div>
      )}

      <div className="eq-audit-colonnes">
      <Rubrique titre="Pendant la R2" compte={9}>
      <GroupeAudit {...groupe('ouverture')} titre="Ouverture" icone={<MessagesSquare />} apercu={apercu((typeof reponses[CLE.participants] === 'string' && reponses[CLE.participants].trim() ? reponses[CLE.participants].split('\n') : ['Ce qu’on dit en ouvrant, l’accord pour l’enregistrement, qui est là']))} compte={reponses[CLE.enregistrement] ? '1/1' : '0/1'}>
        {CONTRAT_R2.map((phrase) => (
          <blockquote key={phrase} className="eq-audit-dit">
            {typo(phrase)}
          </blockquote>
        ))}
        <div className="eq-audit-points">
          <Case coche={Boolean(reponses[CLE.enregistrement])} surChange={(v) => noter(CLE.enregistrement, v)}>
            Le client accepte l’enregistrement <small>· s’il refuse, Fathom ne tourne pas : on note tout ici</small>
          </Case>
        </div>
        <div className="eq-audit-sous-titre">
          <h4>Qui est là</h4>
        </div>
        <Zone valeur={reponses[CLE.participants] || ''} surChange={(v) => noter(CLE.participants, v)} placeholder="Une personne par ligne : prénom, nom, rôle" aria-label="Participants" />
        <div className="eq-audit-sous-titre">
          <h4>Ce que chacun vient voir</h4>
        </div>
        <p className="eq-aide">{typo('La scène 1 est celle de celui qui décide : son résultat d’abord. Après elle, il peut rester ou nous laisser avec son équipe.')}</p>
        {attendus.length > 0 ? (
          <ul className="eq-r2-attendus">
            {attendus.map((x) => (
              <li key={x.cle}>
                <div>
                  <strong>{x.nom}</strong>
                  {x.role && <small>{x.role}</small>}
                </div>
                <div>
                  {x.prevu && (
                    <p>
                      {typo(x.prevu)} <small>· d’après la fiche</small>
                    </p>
                  )}
                  <Zone
                    valeur={reponses[CLE_R2.attendu(x.cle)] || ''}
                    surChange={(v) => noter(CLE_R2.attendu(x.cle), v)}
                    placeholder={x.prevu ? 'S’il le dit autrement en salle' : 'Le résultat qu’il vient voir'}
                    aria-label={`Le résultat que ${x.nom} vient voir`}
                  />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="eq-aide">Notez qui est là, une personne par ligne : chacune apparaît ici, avec le résultat qu’elle vient voir.</p>
        )}
        {prevus.remarques.map((r) => (
          <p key={r} className="eq-aide">
            {typo(`D’après la fiche (« Qui sera là ») : ${r}`)}
          </p>
        ))}
      </GroupeAudit>

      <GroupeAudit {...groupe('situation')} titre="Sa situation" icone={<UserRound />} apercu={apercu([...scenes, ...enPlus].map((x) => `${x.numero} ${x.probleme || ''}`))} compte={fait.situation ? 'confirmée' : '2 min'} badge={signaler('situation') ? 'à confirmer' : null}>
        <blockquote className="eq-audit-dit">{typo(QUESTION_SITUATION)}</blockquote>
        {scenes.length + enPlus.length > 0 ? (
          <ol className="eq-r2-situation">
            {[...scenes, ...enPlus].map((x) => (
              <li key={x.numero}>
                <b>{x.numero}</b>
                <span>{typo(x.probleme || '')}</span>
                {x.cout && <em>{typo(x.cout)}</em>}
              </li>
            ))}
          </ol>
        ) : (
          <p className="eq-aide">Ses problèmes viennent de l’onglet Réponses : rien n’y est encore coché.</p>
        )}
        <div className="eq-r2-actions">
          <button type="button" className={`eq-r2-choix${situation ? ' is-actif is-oui' : ''}`} aria-pressed={Boolean(situation)} onClick={basculerSituation}>
            {situation ? `✓ Confirmée${situation.minute != null ? ` à ${situation.minute} min` : ''}` : 'Il confirme : c’est toujours ça'}
          </button>
        </div>
        <ListeDatee titre="Ce qu’il corrige" aide="S’il corrige, les scènes se règlent sur sa correction." bouton="Noter" entrees={e.corrections} ajouter={(t) => s.ajouter(CLE_R2.corrections, t)} retirer={(id) => s.retirer(CLE_R2.corrections, id)} />
      </GroupeAudit>

      {/* lot 6 (point 22) : ses chiffres mis sur un an, puis « Qu'en pensez-vous ? ». La démo ne vient qu'après. */}
      <GroupeAudit {...groupe('gain')} titre="Ses chiffres sur un an" icone={<TrendingUp />} apercu={typeof reponses[CLE_R2.gainReaction] === 'string' && reponses[CLE_R2.gainReaction].trim() ? `Sa réaction : ${reponses[CLE_R2.gainReaction].trim()}` : gain.phrase || 'Ses chiffres « par an » du compte rendu, avant les scènes'} compte={fait.gain ? 'dit' : '2 min'} badge={signaler('gain') ? 'pas dit' : null}>
        <blockquote className="eq-audit-dit">{typo(gain.phrase ? `${gain.phrase} ${QUESTION_GAIN}` : `Ce que ça vous coûte sur un an, d’après vos chiffres. ${QUESTION_GAIN}`)}</blockquote>
        <p className="eq-aide">Puis se taire : les scènes de la démo ne viennent qu’après sa réponse.</p>
        {gain.lignes.length > 0 ? (
          <ol className="eq-r2-situation">
            {gain.lignes.map((x) => (
              <li key={x.numero}>
                <b>{x.numero}</b>
                <span>{typo(x.probleme || '')}</span>
                <em>{typo(x.par_an || 'par an : à chiffrer')}</em>
              </li>
            ))}
          </ol>
        ) : (
          <p className="eq-aide">Ses chiffres viennent de la colonne « Par an » du compte rendu du R1, pour les problèmes cochés dans l’onglet Réponses.</p>
        )}
        {gain.sans.length > 0 && gain.lignes.length > 0 && (
          <p className="eq-aide">Pas de chiffre par an pour {gain.sans.join(', ')} : demandez-le-lui (temps × fréquence), sans l’inventer.</p>
        )}
        <div className="eq-r2-actions">
          <button type="button" className={`eq-r2-choix${reponses[CLE_R2.gain] ? ' is-actif is-oui' : ''}`} aria-pressed={Boolean(reponses[CLE_R2.gain])} onClick={basculerGain}>
            {reponses[CLE_R2.gain] ? `✓ Dit${reponses[CLE_R2.gain].minute != null ? ` à ${reponses[CLE_R2.gain].minute} min` : ''}` : `Dit, puis « ${QUESTION_GAIN} »`}
          </button>
        </div>
        <Zone valeur={reponses[CLE_R2.gainReaction] || ''} surChange={(v) => noter(CLE_R2.gainReaction, v)} placeholder="Sa réaction, avec ses mots" aria-label="Sa réaction à ses chiffres sur un an" />
      </GroupeAudit>

      <GroupeAudit {...groupe('scenes')} titre="Les scènes" icone={<Presentation />} apercu={apercu(scenes.map((x) => `${x.numero} ${libelleAvis(sceneDe(reponses, x.numero).avis) || 'sans avis'}`)) || `${SCENES_MAX} au plus, ${MINUTES_SCENE} minutes chacune`} compte={scenes.length ? `${avisDonnes}/${scenes.length} avis` : null} badge={signaler('scenes') ? 'avis manquant' : null}>
        {jeu?.demo_url && /^https:\/\//.test(jeu.demo_url) && (
          <a className="eq-lien eq-r2-demo" href={jeu.demo_url} target="_blank" rel="noreferrer noopener">
            <Icone nom="arrow-right-up-outline" taille={12} />
            Ouvrir sa démo
          </a>
        )}
        <p className="eq-aide">{MINUTES_SCENE} minutes par scène.</p>
        {scenes.map((x, i) => (
          <Scene key={x.numero} n={i + 1} scene={x} reponses={reponses} noter={noter} moi={moi} maintenant={maintenant} />
        ))}
        {!scenes.length && <p className="eq-aide">Aucune scène : cochez dans l’onglet Réponses les problèmes qu’on lui montre, trois au plus.</p>}
        {enPlus.length > 0 && (
          <p className="eq-aide">
            Cochés, pas montrés : {enPlus.map((x) => x.numero).join(', ')}. Ils vont dans la proposition.
          </p>
        )}
      </GroupeAudit>

      <GroupeAudit {...groupe('envie')} titre="Le test de l’envie" icone={<Sparkles />} apercu={e.envie.length ? apercu(e.envie.map((x) => x.libelle)) : 'Six signes à cocher pendant la démonstration'} compte={`${e.envie.length}/${ENVIE.length}`} badge={e.sansEnvie ? 'aucun signe' : null}>
        <p className="eq-aide">À cocher pendant la démonstration, au moment où ça se passe.</p>
        <div className="eq-audit-points">
          {ENVIE.map((x) => {
            const cle = CLE_R2.envie(x.cle);
            const vu = reponses[cle] || null;
            return (
              <Case
                key={x.cle}
                coche={Boolean(vu)}
                surChange={(v) => noter(cle, v ? { minute: e.demarre ? Math.floor(e.secondes / 60) : null, par: moi, le: new Date().toISOString() } : null)}
              >
                {typo(x.libelle)}
                {vu?.minute != null && <small> · {vu.minute} min</small>}
              </Case>
            );
          })}
        </div>
      </GroupeAudit>

      <GroupeAudit {...groupe('prix')} titre="Le prix" icone={<Euro />} apercu={reactionPrix ? `Sa réaction : ${reactionPrix}` : PRIX_R2.regle} compte={prixDit ? 'dit' : reactionPrix ? 'noté' : null}>
        <p className="eq-aide">{typo(`${PRIX_R2.regle} S’il le demande :`)}</p>
        <blockquote className="eq-audit-dit">{typo(PRIX_R2.dire)}</blockquote>
        {prixDit && <p className="eq-aide">Dans cette R2, le prix par utilisateur avait été noté comme dit : l’information reste au dossier.</p>}
        <Zone valeur={reponses[CLE_R2.prixReaction] || ''} surChange={(v) => noter(CLE_R2.prixReaction, v)} placeholder="S’il parle du prix : sa réaction, avec ses mots" aria-label="Sa réaction s’il parle du prix" />
      </GroupeAudit>

      <GroupeAudit {...groupe('decision')} titre="La décision" icone={<Flag />} apercu={apercuDecision} compte={`${decisions}/${DECISION.length}`} badge={signaler('qui') || signaler('date') ? 'à obtenir' : null}>
        <div className="eq-audit-points">
          {DECISION.map((d, i) => {
            const cle = CLE_R2.decision(d.cle);
            const v = reponses[cle] || '';
            const rempli = d.date ? dateValide(v) : typeof v === 'string' && v.trim() !== '';
            return (
              <div key={d.cle} className={`eq-audit-question${rempli ? ' is-fait' : ''}`}>
                <span>{rempli ? '✓' : i + 1}</span>
                <div>
                  <label htmlFor={`r2-${d.cle}`}>{d.titre}</label>
                  <p>{typo(d.question)}</p>
                  {d.date ? (
                    <input id={`r2-${d.cle}`} type="date" className="eq-champ eq-r2-date" value={dateValide(v) ? v : ''} onChange={(ev) => noter(cle, ev.target.value || null)} />
                  ) : (
                    <Zone id={`r2-${d.cle}`} valeur={v} surChange={(x) => noter(cle, x)} placeholder="Ce qu’il en dit, avec ses mots" />
                  )}
                </div>
              </div>
            );
          })}
          <div className={`eq-audit-question${preuve.trim() ? ' is-fait' : ''}`}>
            <span>{preuve.trim() ? '✓' : '·'}</span>
            <div>
              <label htmlFor="r2-preuve">{PREUVE_R2.titre}</label>
              <p>{typo(PREUVE_R2.question)}</p>
              <Zone id="r2-preuve" valeur={preuve} surChange={(x) => noter(CLE_R2.decision(PREUVE_R2.cle), x)} placeholder="Rien de plus, parler à un client, un test : avec ses mots" />
              <p className="eq-aide">{typo(PREUVE_R2.aide)}</p>
              {dejaDit.map((d) => (
                <p key={d.source} className="eq-aide">
                  {typo(`${d.source} : ${d.texte}`)}
                </p>
              ))}
            </div>
          </div>
        </div>
      </GroupeAudit>

      <GroupeAudit {...groupe('chiffres')} titre="Chiffres et promesses" icone={<Hash />} apercu={apercu(e.chiffres.length + e.promesses.length ? [...e.chiffres, ...e.promesses].map((x) => x.texte) : ['Un volume, un coût, un délai ; ce que nous avons promis'])} compte={e.chiffres.length + e.promesses.length || null}>
        <div className="eq-salle-listes">
          <ListeDatee titre="Chiffres cités" aide="Un volume, un coût, un délai : tel qu’il le dit." bouton="Noter le chiffre" entrees={e.chiffres} ajouter={(t) => s.ajouter(CLE.chiffres, t)} retirer={(id) => s.retirer(CLE.chiffres, id)} />
          <ListeDatee titre="Ce que nous avons promis" aide="Chaque promesse se confirme ou se corrige par écrit dans le mail de suivi." bouton="Noter la promesse" entrees={e.promesses} ajouter={(t) => s.ajouter(CLE.promesses, t)} retirer={(id) => s.retirer(CLE.promesses, id)} />
        </div>
      </GroupeAudit>

      <GroupeAudit {...groupe('pretes')} titre="Réponses prêtes" icone={<BookOpen />} apercu={apercu([...REPONSES_PRETES, ...REPONSES_PRETES_R2].map((r) => r.titre))} compte={REPONSES_PRETES.length + REPONSES_PRETES_R2.length}>
        <ReponsesPretes />
        {/* lot 6 : les phrases des points 29, 31, 32 et 36, propres à la R2 */}
        {REPONSES_PRETES_R2.map((r) => (
          <div key={r.titre} className="eq-salle-prete">
            <div className="eq-salle-prete-tete">
              <strong>{typo(r.titre)}</strong>
              <BoutonIcone icone="copy-outline" libelle={`Copier la réponse : ${r.titre}`} onClick={() => copier(r.dire)} />
            </div>
            <blockquote className="eq-audit-dit">{typo(r.dire)}</blockquote>
            <p className="eq-aide">À éviter : {typo(r.eviter)}</p>
          </div>
        ))}
      </GroupeAudit>
      </Rubrique>
      {children}
      </div>
    </>
  );
}

/** Une scène : son problème, ce qu'on montre, la question à poser, son chrono et son avis en un clic. */
function Scene({ n, scene, reponses, noter, moi, maintenant }) {
  const cle = CLE_R2.scene(scene.numero);
  const s = sceneDe(reponses, scene.numero);
  const secondes = tempsScene(s, maintenant);
  const longue = secondes != null && !s.avis && secondes > MINUTES_SCENE * 60;
  const poser = (avis) => noter(cle, avecAvis(reponses, scene.numero, avis, moi));
  const commencer = () => noter(cle, { ...s, debut: new Date().toISOString() });
  const noterNote = (texte) => {
    const suite = { ...s, note: texte };
    if (!texte) delete suite.note;
    noter(cle, Object.keys(suite).length ? suite : null);
  };
  return (
    <article className={`eq-r2-scene${s.avis ? ` is-${s.avis}` : ''}`} aria-label={`Scène ${n} : ${scene.numero}`}>
      <header>
        <span className="eq-r2-num">Scène {n}</span>
        <strong>
          {scene.numero}
          {scene.probleme ? ` · ${typo(scene.probleme)}` : ''}
        </strong>
        {scene.cout && <em>{typo(scene.cout)}</em>}
        <span className={`eq-r2-temps${longue ? ' is-long' : ''}`}>
          {secondes != null ? (
            chrono(secondes)
          ) : (
            <button type="button" className="eq-lien" onClick={commencer}>
              Commencer
            </button>
          )}
        </span>
      </header>
      {scene.reponse ? (
        <p className="eq-r2-montre">
          <b>On montre</b>
          <span>
            {typo(scene.reponse.titre || '')}
            {scene.reponse.montre && <small>{typo(scene.reponse.montre)}</small>}
          </span>
        </p>
      ) : (
        <p className="eq-aide">Réponse pas encore retenue dans l’onglet Réponses.</p>
      )}
      {scene.reponse && !scene.construit && <p className="eq-r2-attention">Pas encore cochée « construite » dans sa démo.</p>}
      <blockquote className="eq-audit-dit">{typo(QUESTION_SCENE)}</blockquote>
      <div className="eq-r2-avis" role="group" aria-label={`Son avis sur ${scene.numero}`}>
        {AVIS.map((a) => (
          <button key={a.cle} type="button" className={`eq-r2-choix${s.avis === a.cle ? ` is-actif is-${a.cle}` : ''}`} aria-pressed={s.avis === a.cle} onClick={() => poser(a.cle)}>
            {a.libelle}
          </button>
        ))}
        {s.minute != null && (
          <small>
            {s.minute} min{s.par ? ` · ${s.par}` : ''}
          </small>
        )}
      </div>
      <Zone valeur={s.note || ''} surChange={noterNote} placeholder="Ce qu’il en dit, avec ses mots" aria-label={`Ce qu’il dit de ${scene.numero}`} />
    </article>
  );
}

/** Une liste datée (corrections, chiffres, promesses) : un champ, Entrée pour noter, chaque ligne avec sa minute. */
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

// ——— sur Aujourd'hui ———

/** Les R2 des deux prochains jours qui ne sont pas prêtes. Rien quand tout est prêt. */
export function BlocR2() {
  const etat = useEtat();
  const liste = r2AVenir(etat);
  if (!liste.length) return null;
  return (
    <section id="r2-a-preparer" className={`eq-carte is-pleine eq-r2-jour${liste.some((x) => x.porte.retard) ? ' is-retard' : ''}`} aria-label="R2 à préparer">
      <header className="eq-carte-tete">
        <h3>
          <Icone nom="videocamera-record-bold" taille={14} />
          R2 à préparer
          <em>{liste.length}</em>
        </h3>
        <span className="eq-carte-note">La démo construite deux jours avant, la répétition la veille</span>
      </header>
      <div className="eq-carte-corps">
        <ul className="eq-r2-jour-liste">
          {liste.map((x) => (
            <li key={x.rdv.id} className={x.porte.retard ? 'is-retard' : ''}>
              <div {...actionnable(() => aller(`clients/${x.client.id}?onglet=reponses&etape=r2&porte=1`), 'link')}>
                <strong>{x.client.nom}</strong>
                <small>{quand(x.rdv, x.jours)}</small>
              </div>
              <span className="eq-r2-manque">Reste : {x.manque.map((l) => l.titre.toLowerCase()).join(' · ')}</span>
              <span className="eq-r2-compte">
                {x.porte.faits}/{x.porte.total}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
