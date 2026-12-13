// La mission d'audit sur site, dans l'onglet « Sur site » d'un client : qui part, quand, comment.
// Cinq vues dans le sommaire de l'onglet, au-dessus des fiches poste :
//   Ma journée (le mode terrain : mes entretiens du jour, dans l'ordre), La mission (dates, lieu, référent, auditeurs),
//   Avant (J-10 à J-1), Programme (les jours sur place heure par heure, auditeur par auditeur), Après (J+1 à J+10 et
//   « l'audit est fini quand… »). Tout vient du plan décidé avec l'équipe le 03/12/2026 (src/lib/missions-audit.js).
// Les cases se cochent ici, par l'équipe ; Claude peut écrire les dates, les auditeurs et le programme, jamais cocher.
import { useEffect, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, actionnable, copier, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { capitale, jourCourt } from '../lib/dates.js';
import { DIT_STATUT, enOrdre, nomPole, titrePoste } from '../lib/fiches-poste.js';
import {
  APRES, AVANT, DEROULE, LETTRES, NOTES_APRES, REGLES, constatsFini, creneauxDe, dateDuJour, dateEtape, direHeure, etatMission, fichesHorsProgramme, finMission,
  jourDeMission, joursConseilles, lettreDe, lireMission, programmePropose,
} from '../lib/missions-audit.js';
import { typo } from './Audit.jsx';
// lot 2 (06/12/2026) : le journal des boucles (vue « Boucles ») et le constructeur du binôme
import { JournalBoucles } from '../v2/daliro/JournalAudit.tsx';
import { constructeurDe, ROLE_CONSTRUCTEUR } from '../lib/missions-audit.js';

export const VUES_MISSION = ['journee', 'mission', 'avant', 'programme', 'boucles', 'apres'];
const EQUIPE = ['Teo', 'Timothée', 'Yacer'];
const chemin = (clientId, vue) => `clients/${clientId}?onglet=sur-site${vue ? `&poste=${vue}` : ''}`;
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const le = (valeur) => jourCourt(valeur).toLowerCase();
const fait = (coche) => (coche ? `Fait le ${le(coche.le)}${coche.par ? ` par ${coche.par}` : ''}` : '');
const lireLocal = (cle) => {
  try {
    return localStorage.getItem(cle);
  } catch {
    return null;
  }
};
const ecrireLocal = (cle, valeur) => {
  try {
    if (valeur == null) localStorage.removeItem(cle);
    else localStorage.setItem(cle, valeur);
  } catch {
    /* le Mac refuse le stockage : rien de grave, le choix ne sera pas gardé */
  }
};

/** La vue d'ouverture de l'onglet : « Ma journée » les jours sur place, sinon la mission. */
export const vueParDefaut = (mission) => (mission && jourDeMission(mission) ? 'journee' : 'mission');

/** Le groupe « La mission » du sommaire de l'onglet. */
export function SommaireMission({ client, mission, vue }) {
  const { fichesPoste } = useEtat();
  const m = mission ? lireMission(mission) : null;
  const e = m ? etatMission(m, fichesPoste.filter((f) => f.client_id === client.id && !f.supprime_le)) : null;
  const entrees = [
    ['journee', 'Ma journée', m?.programme.length ? null : '—'],
    ['mission', 'Dates et équipe', e ? e.libelle : 'À préparer'],
    ['avant', 'Avant · J-10 à J-1', e ? `${e.avant.faites}/${e.avant.total}` : null],
    ['programme', 'Programme', m?.programme.length ? `${m.jours} j` : null],
    ['boucles', 'Boucles', m && !constructeurDe(m) ? 'sans constructeur' : null],
    ['apres', 'Après · J+1 à J+10', e ? `${e.apres.faites + e.fini.faites}/${e.apres.total + e.fini.total}` : null],
  ];
  return (
    <div className="eq-site-pole eq-mis-sommaire">
      <p>La mission</p>
      {entrees.map(([cle, libelle, compte]) => (
        <span key={cle} className={vue === cle ? 'is-actif' : undefined} aria-current={vue === cle ? 'page' : undefined} {...actionnable(() => aller(chemin(client.id, cle)), 'link')}>
          <Icone nom={{ journee: 'clock-circle-outline', mission: 'users-group-rounded-outline', avant: 'calendar-outline', programme: 'clipboard-list-bold', boucles: 'refresh-outline', apres: 'flag-outline' }[cle]} taille={13} />
          {libelle}
          {compte && <em>{compte}</em>}
        </span>
      ))}
    </div>
  );
}

/** Le corps de l'onglet quand une vue de la mission est choisie. */
export function VueMission({ client, fiches, mission, vue }) {
  if (!mission) return <Preparer client={client} fiches={fiches} />;
  if (vue === 'journee') return <Journee client={client} fiches={fiches} mission={mission} />;
  if (vue === 'avant') return <Avant client={client} fiches={fiches} mission={mission} />;
  if (vue === 'programme') return <Programme client={client} fiches={fiches} mission={mission} />;
  if (vue === 'boucles') return <JournalBoucles client={client} />;
  if (vue === 'apres') return <Apres client={client} fiches={fiches} mission={mission} />;
  return <DatesEtEquipe client={client} fiches={fiches} mission={mission} />;
}

/** Une carte de la mission : un titre, ce qu'on y fait, puis son contenu. */
function Carte({ icone, titre, aide, compte, children }) {
  return (
    <section className="eq-audit-carte eq-site-etape eq-mis-carte">
      <header>
        <b aria-hidden="true">
          <Icone nom={icone} taille={13} />
        </b>
        <div>
          <h3>{typo(titre)}</h3>
          {aide && <p>{typo(aide)}</p>}
        </div>
        {compte && <em>{compte}</em>}
      </header>
      {children}
    </section>
  );
}

/** Pas encore de mission : ce qu'elle porte, et le bouton qui la crée. */
function Preparer({ client, fiches }) {
  const depot = useDepot();
  const conseilles = joursConseilles(fiches.length, 2);
  const creer = () => tenter(() => depot.creerMission({ client_id: client.id, jours: conseilles || 2 }), 'Mission créée');
  return (
    <>
      <header className="eq-site-entete">
        <div>
          <span>Audit sur site</span>
          <h2>Qui part, quand, comment</h2>
          <p>
            La mission tient les dates sur place, le référent côté client, les auditeurs, ce qu&apos;il faut faire avant (J-10 à J-1), le programme heure par
            heure et ce qui vient après (J+1 à J+10).
          </p>
        </div>
      </header>
      <Carte icone="users-group-rounded-outline" titre="Préparer la mission" aide={fiches.length ? `${pluriel(fiches.length, 'entretien prévu', 'entretiens prévus')} : à deux auditeurs, ${pluriel(conseilles, 'jour', 'jours')} sur place.` : 'Les fiches poste à voir se créent ensuite, ou avec Claude : « prépare les fiches poste ».'}>
        <div className="eq-mis-actions">
          <Bouton plein icone="add-circle-outline" onClick={creer}>
            Préparer la mission de {client.nom}
          </Bouton>
        </div>
      </Carte>
    </>
  );
}

/** En-tête commun : où en est la mission, et l'étape qui vient. */
function EnTete({ client, mission, fiches, titre, texte }) {
  const e = etatMission(mission, fiches);
  return (
    <header className="eq-site-entete">
      <div>
        <span>Audit sur site · {e.libelle}</span>
        <h2>{typo(titre)}</h2>
        <p>{typo(texte || (e.prochaine ? `Étape suivante : ${e.prochaine.titre}${e.prochaine.date ? `, ${le(e.prochaine.date)}` : ''}.`.replace(/\.\.$/, '.') : `Mission de ${client.nom}.`))}</p>
      </div>
    </header>
  );
}

/** Un champ de la mission qui s'enregistre en quittant la case (textes) ou aussitôt (date, nombre). */
function Champ({ libelle, valeur, enregistrer, type = 'text', ...reste }) {
  const [v, setV] = useState(valeur ?? '');
  useEffect(() => setV(valeur ?? ''), [valeur]);
  const partir = (x) => {
    const propre = type === 'number' ? (x === '' ? null : Number(x)) : x.trim() ? x : null;
    if ((propre ?? '') !== (valeur ?? '')) enregistrer(propre);
  };
  return (
    <label>
      <span className="eq-etiquette">{libelle}</span>
      <input
        className="eq-champ"
        type={type}
        value={v}
        onChange={(e) => {
          setV(e.target.value);
          if (type === 'date' || type === 'number') partir(e.target.value);
        }}
        onBlur={(e) => type !== 'date' && type !== 'number' && partir(e.target.value)}
        {...reste}
      />
    </label>
  );
}

function DatesEtEquipe({ client, fiches, mission }) {
  const depot = useDepot();
  const ui = useInterface();
  const { membre, renforts } = useEtat();
  const m = lireMission(mission);
  const e = etatMission(m, fiches);
  const ecrire = (champs) => tenter(() => depot.modifierMission(m.id, champs));
  const auditeurs = m.auditeurs;
  const noms = [...new Set([...(membre?.nom ? [membre.nom] : []), ...EQUIPE, ...renforts.filter((r) => r.statut !== 'arrete').map((r) => r.nom)])];
  const changerAuditeur = (i, nom) => {
    const suite = auditeurs.map((a, j) => (j === i ? { ...a, nom: nom || '' } : a)).filter((a) => a.nom.trim());
    ecrire({ auditeurs: suite.map((a, j) => ({ ...a, lettre: LETTRES[j], renfort_id: renforts.find((r) => r.nom === a.nom)?.id || null })) });
  };
  const ajouterAuditeur = (nom) => {
    if (!nom.trim() || auditeurs.length >= LETTRES.length) return;
    ecrire({ auditeurs: [...auditeurs, { lettre: LETTRES[auditeurs.length], nom: nom.trim(), renfort_id: renforts.find((r) => r.nom === nom.trim())?.id || null }] });
  };
  const [nouveau, setNouveau] = useState('');
  const supprimer = () =>
    ui.confirmer({
      titre: 'Mettre la mission à la corbeille ?',
      texte: `Les dates, les cases cochées et le programme de ${client.nom} quittent l'écran. Les fiches poste restent. La ligne est gardée en corbeille dans la base.`,
      faire: () => depot.supprimerMission(m.id),
      fait: 'Mission mise à la corbeille',
    });
  const idListe = `eq-mis-noms-${m.id}`;
  const conseil = e.jours.conseilles
    ? `${pluriel(fiches.length, 'entretien', 'entretiens')} à ${pluriel(Math.max(1, auditeurs.length), 'auditeur', 'auditeurs')}, 5 par jour chacun : ${pluriel(e.jours.conseilles, 'jour conseillé', 'jours conseillés')}.`
    : 'Les jours conseillés se calculent dès que les fiches poste sont créées.';

  return (
    <>
      <EnTete client={client} mission={m} fiches={fiches} titre={m.debut ? `Sur place ${m.jours > 1 ? `du ${le(m.debut)} au ${le(e.fin)}` : `le ${le(m.debut)}`}` : 'Dates à fixer'} />
      <Carte icone="calendar-outline" titre="Quand et où" aide={conseil}>
        <div className="eq-site-champs">
          <Champ libelle="Premier jour sur place" type="date" valeur={m.debut} enregistrer={(v) => ecrire({ debut: v })} />
          <Champ libelle="Jours sur place" type="number" min="1" max="10" valeur={m.jours} enregistrer={(v) => v && ecrire({ jours: Math.min(10, Math.max(1, Math.round(v))) })} />
          <Champ libelle="Lieu" valeur={m.lieu} placeholder="Siège, agence, adresse" enregistrer={(v) => ecrire({ lieu: v })} />
          <Champ libelle="Référent côté client" valeur={m.referent} placeholder="Prénom, fonction, téléphone" enregistrer={(v) => ecrire({ referent: v })} />
          {/* donné à la visio de lancement ; la synthèse le reprend quand elle n'a pas le sien */}
          <Champ libelle="Coût d'une heure chez le client (€)" type="number" min="1" max="999" step="1" valeur={m.cout_horaire} placeholder="Charges comprises" enregistrer={(v) => (v === null || (v > 0 && v < 1000)) && ecrire({ cout_horaire: v })} />
        </div>
      </Carte>
      <Carte
        icone="users-group-rounded-outline"
        titre="Qui part"
        aide={`Un auditeur tient 5 entretiens par jour au plus. La lettre sert au programme. ${constructeurDe(m) ? `${constructeurDe(m).nom} construit le soir et montre le matin.` : 'Aucun constructeur nommé : désignez celui du binôme qui construit le soir et montre le matin.'}`}
        compte={auditeurs.length ? pluriel(auditeurs.length, 'auditeur', 'auditeurs') : null}
      >
        <datalist id={idListe}>
          {noms.map((n) => (
            <option key={n} value={n} />
          ))}
        </datalist>
        <div className="eq-mis-auditeurs">
          {auditeurs.map((a, i) => (
            <div key={a.lettre} className="eq-mis-auditeur">
              <b>{a.lettre}</b>
              <Champ libelle={`Auditeur ${a.lettre}`} valeur={a.nom} list={idListe} enregistrer={(v) => changerAuditeur(i, v)} />
              {a.renfort_id && <small>Renfort</small>}
              {/* lot 2 : celui qui construit le soir et montre le matin ; un seul par mission */}
              <button
                type="button"
                className={`eq-filtre${a.role === ROLE_CONSTRUCTEUR ? ' is-active' : ''}`}
                aria-pressed={a.role === ROLE_CONSTRUCTEUR}
                title="Celui du binôme qui construit le soir et montre le matin"
                onClick={() => ecrire({ auditeurs: auditeurs.map((x, j) => ({ ...x, role: j === i && x.role !== ROLE_CONSTRUCTEUR ? ROLE_CONSTRUCTEUR : null })) })}
              >
                Constructeur
              </button>
            </div>
          ))}
          {auditeurs.length < LETTRES.length && (
            <div className="eq-mis-auditeur is-nouveau">
              <b>{LETTRES[auditeurs.length]}</b>
              <label>
                <span className="eq-etiquette">Ajouter un auditeur</span>
                <input
                  className="eq-champ"
                  list={idListe}
                  value={nouveau}
                  placeholder="Nom"
                  onChange={(ev) => setNouveau(ev.target.value)}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter') {
                      ajouterAuditeur(nouveau);
                      setNouveau('');
                    }
                  }}
                  onBlur={() => {
                    ajouterAuditeur(nouveau);
                    setNouveau('');
                  }}
                />
              </label>
            </div>
          )}
        </div>
      </Carte>
      <Carte icone="notebook-outline" titre="Notes" aide="Matériel, accès, ce qu'il faut savoir avant de partir.">
        <Champ libelle="Notes" valeur={m.notes} enregistrer={(v) => ecrire({ notes: v })} />
      </Carte>
      <div className="eq-mis-pied">
        <button type="button" className="eq-lien-discret" onClick={supprimer}>
          Mettre la mission à la corbeille
        </button>
      </div>
    </>
  );
}

/** Une liste d'étapes datées, à cocher. */
function Etapes({ mission, liste, extra }) {
  const depot = useDepot();
  const m = lireMission(mission);
  const basculer = (cle, coche) => tenter(() => depot.cocherEtapeMission(m.id, cle, coche));
  return (
    <ol className="eq-mis-etapes">
      {liste.map((x) => {
        const coche = m.etapes[x.cle];
        const date = dateEtape(m, x);
        const jusqua = x.jusqua && m.debut ? dateEtape(m, { decalage: x.jusqua }) : null;
        const marque = x.decalage < 0 ? `J${x.decalage}` : `J+${x.decalage}${x.jusqua ? ` à J+${x.jusqua}` : ''}`;
        return (
          <li key={x.cle} className={coche ? 'is-fait' : undefined}>
            <label className="eq-mis-case">
              <input type="checkbox" checked={Boolean(coche)} onChange={(ev) => basculer(x.cle, ev.target.checked)} />
              <span aria-hidden="true" />
            </label>
            <div>
              <p className="eq-mis-quand">
                <b>{marque}</b>
                {date && <span>{capitale(le(date))}{jusqua ? ` au ${le(jusqua)}` : ''}</span>}
              </p>
              <strong>{typo(x.titre)}</strong>
              <p>{typo(x.quoi)}</p>
              {extra?.(x)}
              {coche && <small>{fait(coche)}</small>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Avant({ client, fiches, mission }) {
  const e = etatMission(mission, fiches);
  const extra = (x) =>
    x.cle === 'j-3' ? (
      <p className="eq-mis-lien" {...actionnable(() => aller(chemin(client.id, enOrdre(fiches)[0]?.id)), 'link')}>
        {fiches.length ? `${pluriel(fiches.length, 'fiche poste prête', 'fiches poste prêtes')} →` : 'Aucune fiche poste pour l’instant →'}
      </p>
    ) : null;
  return (
    <>
      <EnTete client={client} mission={mission} fiches={fiches} titre="Avant l’audit" texte="On n’arrive jamais sur place sans un planning confirmé par le référent du client." />
      <Carte icone="calendar-outline" titre="De J-10 à J-1" aide={lireMission(mission).debut ? 'Comptées en jours ouvrés avant le premier jour sur place.' : 'Fixez le premier jour sur place dans « Dates et équipe » : les dates s’affichent ici.'} compte={`${e.avant.faites}/${e.avant.total}`}>
        <Etapes mission={mission} liste={AVANT} extra={extra} />
      </Carte>
    </>
  );
}

function Apres({ client, fiches, mission }) {
  const depot = useDepot();
  const m = lireMission(mission);
  const e = etatMission(m, fiches);
  const constats = constatsFini(m, fiches);
  const basculer = (cle, coche) => tenter(() => depot.cocherEtapeMission(m.id, `fini:${cle}`, coche));
  // Chaque étape d'après mène à son écran de la synthèse (src/ecrans/SyntheseAudit.jsx).
  const ECRAN = { 'j+1': ['mise-en-commun', 'Problèmes et chiffrage'], 'j+2': ['circuits', 'Circuits et chiffrage'], 'j+3': ['reponses-audit', 'Réponses'], 'j+5': ['plan', 'Plan de mise en place'], 'j+7': ['document', 'Compte rendu et plan'] };
  const extra = (x) =>
    ECRAN[x.cle] ? (
      <p className="eq-mis-lien" {...actionnable(() => aller(chemin(client.id, ECRAN[x.cle][0])), 'link')}>
        {ECRAN[x.cle][1]} →
      </p>
    ) : null;
  return (
    <>
      <EnTete client={client} mission={m} fiches={fiches} titre="Après l’audit" texte="Dix jours après, le client a validé par écrit le plan de mise en place, et le travail commence." />
      <Carte icone="flag-outline" titre="De J+1 à J+10" aide="Comptées en jours ouvrés après le dernier jour sur place." compte={`${e.apres.faites}/${e.apres.total}`}>
        <Etapes mission={m} liste={APRES} extra={extra} />
      </Carte>
      <Carte icone="clipboard-check-outline" titre="L’audit est fini quand…" aide="Les trois premières se lisent dans les fiches poste ; les autres se cochent." compte={`${e.fini.faites}/${e.fini.total}`}>
        <ul className="eq-mis-etapes is-constats">
          {constats.map((x) => (
            <li key={x.cle} className={x.fait ? 'is-fait' : undefined}>
              <label className={`eq-mis-case${x.auto ? ' is-auto' : ''}`}>
                <input type="checkbox" checked={x.fait} disabled={x.auto} onChange={(ev) => basculer(x.cle, ev.target.checked)} />
                <span aria-hidden="true" />
              </label>
              <div>
                <strong>{typo(x.titre)}</strong>
                {x.detail && <p>{typo(x.detail)}</p>}
                {x.coche && <small>{fait(x.coche)}</small>}
              </div>
            </li>
          ))}
        </ul>
      </Carte>
    </>
  );
}

/** Le programme des jours sur place : une table par jour, une colonne par auditeur, comme dans le plan. */
function Programme({ client, fiches, mission }) {
  const depot = useDepot();
  const ui = useInterface();
  const m = lireMission(mission);
  const ecrire = (programme, message) => tenter(() => depot.modifierMission(m.id, { programme }), message);
  const proposer = () => ecrire(programmePropose(m, fiches), 'Programme proposé');
  const refaire = () =>
    ui.confirmer({
      titre: 'Refaire le programme ?',
      texte: 'Le programme actuel est remplacé par un programme proposé d’après les fiches poste et les auditeurs.',
      libelle: 'Refaire',
      faire: () => depot.modifierMission(m.id, { programme: programmePropose(m, fiches) }),
      fait: 'Programme refait',
    });
  const hors = fichesHorsProgramme(m, fiches);
  const parId = new Map(fiches.map((f) => [f.id, f]));
  /** Met une fiche (ou personne) dans le créneau de cet auditeur à cette heure. */
  const placer = (jour, debut, fin, qui, ficheId) => {
    const sans = m.programme.filter((c) => !(c.jour === jour && c.debut === debut && c.qui === qui) && !(ficheId && c.fiches.includes(ficheId) && c.qui !== 'tous'));
    const f = parId.get(ficheId);
    ecrire(f ? [...sans, { jour, debut, fin, qui, quoi: `${nomPole(f)} · ${titrePoste(f)}`, fiches: [f.id] }] : sans);
  };
  const texte = () =>
    Array.from({ length: m.jours }, (_, i) => i + 1)
      .map((j) => [`Jour ${j}${dateDuJour(m, j) ? ` · ${jourCourt(dateDuJour(m, j))}` : ''}`, ...m.programme.filter((c) => c.jour === j).map((c) => `${direHeure(c.debut)} – ${direHeure(c.fin)} · ${c.qui === 'tous' ? 'Ensemble' : `${c.qui} ${m.auditeurs.find((a) => a.lettre === c.qui)?.nom || ''}`.trim()} · ${c.quoi}`)].join('\n'))
      .join('\n\n');

  if (!m.auditeurs.length) {
    return (
      <>
        <EnTete client={client} mission={m} fiches={fiches} titre="Programme sur place" />
        <div className="eq-vide eq-vide-action">
          <p>Notez d&apos;abord qui part : le programme se fait auditeur par auditeur.</p>
          <Bouton icone="users-group-rounded-outline" onClick={() => aller(chemin(client.id, 'mission'))}>
            Dates et équipe
          </Bouton>
        </div>
      </>
    );
  }
  if (!m.programme.length) {
    return (
      <>
        <EnTete client={client} mission={m} fiches={fiches} titre="Programme sur place" />
        <Carte icone="clipboard-list-bold" titre="Proposer le programme" aide={`D’après le plan : ouverture à 8 h, entretiens d’une heure (45 min et 15 min de notes) à 9 h, 10 h, 11 h, 13 h 30 et 14 h 30, point avec le référent à 16 h 30, restitution à chaud le dernier jour. ${pluriel(fiches.length, 'fiche poste', 'fiches poste')}, ${pluriel(m.auditeurs.length, 'auditeur', 'auditeurs')}, ${pluriel(m.jours, 'jour', 'jours')}.`}>
          <div className="eq-mis-actions">
            <Bouton plein icone="clipboard-list-bold" onClick={proposer} disabled={!fiches.length}>
              Proposer le programme
            </Bouton>
          </div>
        </Carte>
      </>
    );
  }

  return (
    <>
      <header className="eq-site-entete eq-mis-entete">
        <div>
          <span>Audit sur site · Programme</span>
          <h2>{pluriel(m.jours, 'jour', 'jours')} sur place, {pluriel(m.auditeurs.length, 'auditeur', 'auditeurs')}</h2>
          <p>Chaque entretien dure 45 minutes, puis 15 minutes pour finir ses notes. Changez une fiche dans la liste d&apos;un créneau ; tout s&apos;enregistre seul.</p>
        </div>
        <div className="eq-site-entete-actions">
          <Bouton icone="copy-outline" onClick={() => copier(texte())}>
            Copier
          </Bouton>
          <Bouton icone="refresh-outline" onClick={refaire}>
            Refaire
          </Bouton>
        </div>
      </header>
      {Array.from({ length: m.jours }, (_, i) => i + 1).map((jour) => {
        const duJour = m.programme.filter((c) => c.jour === jour);
        const heures = [...new Map(duJour.map((c) => [`${c.debut}-${c.fin}`, c])).values()].sort((a, b) => a.debut.localeCompare(b.debut));
        return (
          <section key={jour} className="eq-audit-carte eq-mis-jour">
            <h3>
              Jour {jour}
              {dateDuJour(m, jour) && <span>{jourCourt(dateDuJour(m, jour))}</span>}
            </h3>
            <div className="eq-mis-defile">
            <table className="eq-mis-table">
              <thead>
                <tr>
                  <th scope="col">Quand</th>
                  {m.auditeurs.map((a) => (
                    <th key={a.lettre} scope="col">
                      {a.lettre} · {a.nom}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {heures.map(({ debut, fin }) => {
                  const ensemble = duJour.find((c) => c.debut === debut && c.fin === fin && c.qui === 'tous');
                  return (
                    <tr key={`${debut}-${fin}`} className={ensemble ? 'is-ensemble' : undefined}>
                      <th scope="row">
                        {direHeure(debut)} – {direHeure(fin)}
                      </th>
                      {ensemble ? (
                        <td colSpan={m.auditeurs.length}>{typo(ensemble.quoi)}</td>
                      ) : (
                        m.auditeurs.map((a) => {
                          const c = duJour.find((x) => x.debut === debut && x.qui === a.lettre);
                          const f = c?.fiches[0] ? parId.get(c.fiches[0]) : null;
                          return (
                            <td key={a.lettre}>
                              <select className="eq-champ eq-mis-choix" value={f?.id || ''} onChange={(ev) => placer(jour, debut, fin, a.lettre, ev.target.value)} aria-label={`${a.lettre}, jour ${jour}, ${direHeure(debut)}`}>
                                <option value="">{c && !f ? c.quoi || 'Libre' : 'Libre'}</option>
                                {enOrdre(fiches).map((x) => (
                                  <option key={x.id} value={x.id}>
                                    {nomPole(x)} · {titrePoste(x)}
                                  </option>
                                ))}
                              </select>
                              {f && (
                                <span className={`eq-mis-statut is-${f.statut}`} {...actionnable(() => aller(chemin(client.id, f.id)), 'link')}>
                                  {DIT_STATUT[f.statut]} →
                                </span>
                              )}
                            </td>
                          );
                        })
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </section>
        );
      })}
      {hors.length > 0 && (
        <Carte icone="info-circle-outline" titre="Hors programme" aide="Ces fiches ne sont dans aucun créneau : ajoutez un jour, un auditeur, ou placez-les à la main." compte={String(hors.length)}>
          <ul className="eq-mis-hors">
            {hors.map((f) => (
              <li key={f.id} {...actionnable(() => aller(chemin(client.id, f.id)), 'link')}>
                {nomPole(f)} · {titrePoste(f)}
              </li>
            ))}
          </ul>
        </Carte>
      )}
    </>
  );
}

/** Le mode terrain : mes entretiens du jour, dans l'ordre, avec la fiche à ouvrir. */
function Journee({ client, fiches, mission }) {
  const { membre } = useEtat();
  const m = lireMission(mission);
  const cle = `omega-auditeur:${m.id}`;
  const [choix, setChoix] = useState(() => lireLocal(cle));
  const lettre = (choix && m.auditeurs.some((a) => a.lettre === choix) ? choix : null) || lettreDe(m, membre?.nom) || m.auditeurs[0]?.lettre || null;
  const aujourdhui = jourDeMission(m);
  const [jour, setJour] = useState(aujourdhui || 1);
  const [, battre] = useState(0);
  useEffect(() => {
    const t = setInterval(() => battre((n) => n + 1), 60000);
    return () => clearInterval(t);
  }, []);
  const choisir = (l) => {
    ecrireLocal(cle, l);
    setChoix(l);
  };
  const parId = new Map(fiches.map((f) => [f.id, f]));
  const creneaux = creneauxDe(m, lettre, jour);
  const maintenant = new Date();
  const minutesMaintenant = maintenant.getHours() * 60 + maintenant.getMinutes();
  const enMinutes = (h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
  const estAujourdhui = aujourdhui === jour;
  const enCours = estAujourdhui ? creneaux.find((c) => enMinutes(c.debut) <= minutesMaintenant && minutesMaintenant < enMinutes(c.fin)) : null;
  const ensuite = estAujourdhui ? creneaux.find((c) => enMinutes(c.debut) > minutesMaintenant) : null;
  const moi = m.auditeurs.find((a) => a.lettre === lettre);
  const entretiens = creneaux.filter((c) => c.fiches.length);
  const faits = entretiens.filter((c) => c.fiches.every((id) => parId.get(id)?.statut === 'faite')).length;

  return (
    <>
      <header className="eq-site-entete eq-mis-entete">
        <div>
          <span>Audit sur site · Ma journée</span>
          <h2>
            {moi ? `${moi.lettre} · ${moi.nom}` : 'Ma journée'}
            {dateDuJour(m, jour) ? `, ${le(dateDuJour(m, jour))}` : `, jour ${jour}`}
          </h2>
          <p>{entretiens.length ? `${pluriel(entretiens.length, 'entretien', 'entretiens')}, ${faits} fait${faits > 1 ? 's' : ''}. Les fiches sont rangées dans l’app le soir même, avant 21 h.` : 'Aucun entretien ce jour-là pour cet auditeur.'}</p>
        </div>
        <div className="eq-site-entete-actions">
          {m.auditeurs.length > 1 && (
            <span className="eq-groupe" role="group" aria-label="Je suis">
              {m.auditeurs.map((a) => (
                <button key={a.lettre} type="button" className={`eq-filtre${a.lettre === lettre ? ' is-active' : ''}`} aria-pressed={a.lettre === lettre} onClick={() => choisir(a.lettre)}>
                  {a.lettre} · {a.nom}
                </button>
              ))}
            </span>
          )}
          {m.jours > 1 && (
            <span className="eq-groupe" role="group" aria-label="Jour">
              {Array.from({ length: m.jours }, (_, i) => i + 1).map((j) => (
                <button key={j} type="button" className={`eq-filtre${j === jour ? ' is-active' : ''}`} aria-pressed={j === jour} onClick={() => setJour(j)}>
                  Jour {j}
                </button>
              ))}
            </span>
          )}
        </div>
      </header>

      {!m.programme.length ? (
        <div className="eq-vide eq-vide-action">
          <p>Le programme n&apos;est pas encore fait : Ma journée le suit.</p>
          <Bouton icone="clipboard-list-bold" onClick={() => aller(chemin(client.id, 'programme'))}>
            Programme
          </Bouton>
        </div>
      ) : (
        <ol className="eq-mis-journee">
          {creneaux.map((c, i) => {
            const liees = c.fiches.map((id) => parId.get(id)).filter(Boolean);
            const etat = c === enCours ? ' is-maintenant' : c === ensuite ? ' is-ensuite' : '';
            return (
              <li key={`${c.debut}-${c.qui}-${i}`} className={`${liees.length ? 'is-entretien' : 'is-commun'}${etat}`}>
                <p className="eq-mis-heure">
                  {direHeure(c.debut)}
                  <span>{direHeure(c.fin)}</span>
                </p>
                <div>
                  {c === enCours && <em>Maintenant</em>}
                  {c === ensuite && <em>Ensuite</em>}
                  {liees.length ? (
                    liees.map((f) => (
                      <div key={f.id} className="eq-mis-rdv" {...actionnable(() => aller(chemin(client.id, f.id)), 'link')}>
                        <strong>
                          {nomPole(f)} · {titrePoste(f)}
                        </strong>
                        <p>
                          {[f.personne, f.effectif ? pluriel(f.effectif, 'personne à ce poste', 'personnes à ce poste') : null].filter(Boolean).join(' · ') || 'Personne à confirmer avec le référent'}
                        </p>
                        <span className={`eq-mis-statut is-${f.statut}`}>{DIT_STATUT[f.statut]} · ouvrir la fiche →</span>
                      </div>
                    ))
                  ) : (
                    <strong>{typo(c.quoi)}</strong>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <Carte icone="info-circle-outline" titre="Sur place" aide="Les règles décidées avec l’équipe, à relire avant l’ouverture.">
        <ul className="eq-mis-regles">
          {REGLES.map((r) => (
            <li key={r}>{typo(r)}</li>
          ))}
        </ul>
      </Carte>
    </>
  );
}

/** Le déroulé de l'entretien de 45 minutes, avec un minuteur gardé sur ce Mac (il survit au changement de fiche). */
export function DerouleEntretien({ fiche }) {
  const cle = `omega-entretien:${fiche.id}`;
  const [depart, setDepart] = useState(() => Number(lireLocal(cle)) || null);
  const [maintenant, setMaintenant] = useState(Date.now());
  useEffect(() => {
    if (!depart) return undefined;
    const t = setInterval(() => setMaintenant(Date.now()), 1000);
    return () => clearInterval(t);
  }, [depart]);
  const demarrer = () => {
    const d = Date.now();
    ecrireLocal(cle, String(d));
    setDepart(d);
    setMaintenant(d);
  };
  const arreter = () => {
    ecrireLocal(cle, null);
    setDepart(null);
  };
  const ecoule = depart ? Math.max(0, Math.floor((maintenant - depart) / 1000)) : 0;
  const total = DEROULE.reduce((s, x) => s + x.minutes, 0);
  let cumul = 0;
  const phases = DEROULE.map((x) => {
    const p = { ...x, de: cumul * 60, a: (cumul + x.minutes) * 60 };
    cumul += x.minutes;
    return p;
  });
  const courante = depart ? phases.find((p) => ecoule >= p.de && ecoule < p.a) : null;
  const notes = depart && ecoule >= total * 60 && ecoule < (total + NOTES_APRES) * 60;
  const deux = (n) => String(n).padStart(2, '0');
  const horloge = `${deux(Math.floor(ecoule / 60))}:${deux(ecoule % 60)}`;
  const reste = courante ? Math.ceil((courante.a - ecoule) / 60) : notes ? Math.ceil(((total + NOTES_APRES) * 60 - ecoule) / 60) : 0;

  return (
    <details className="eq-audit-carte eq-mis-deroule" open={Boolean(depart)}>
      <summary>
        <Icone nom="clock-circle-outline" taille={14} />
        <strong>Déroulé de l’entretien · {total} min</strong>
        {depart && (
          <span className="eq-mis-horloge">
            {horloge}
            {courante ? ` · ${courante.titre}, encore ${reste} min` : notes ? ` · Notes, encore ${reste} min` : ' · Fini'}
          </span>
        )}
      </summary>
      <ol>
        {phases.map((p) => (
          <li key={p.titre} className={courante === p ? 'is-courante' : depart && ecoule >= p.a ? 'is-passee' : undefined}>
            <b>{p.minutes} min</b>
            <div>
              <strong>{typo(p.titre)}</strong>
              <p>{typo(p.quoi)}</p>
            </div>
          </li>
        ))}
        <li className={notes ? 'is-courante' : undefined}>
          <b>{NOTES_APRES} min</b>
          <div>
            <strong>Finir ses notes</strong>
            <p>Seul, juste après : compléter la fiche avant l’entretien suivant.</p>
          </div>
        </li>
      </ol>
      <div className="eq-mis-actions">
        {depart ? (
          <Bouton icone="close-circle-outline" onClick={arreter}>
            Arrêter le minuteur
          </Bouton>
        ) : (
          <Bouton plein icone="play-circle-bold" onClick={demarrer}>
            Démarrer l’entretien
          </Bouton>
        )}
      </div>
    </details>
  );
}

/** Une date en clair pour les autres écrans (frise des audits). */
export const datesMission = (mission) => {
  const m = lireMission(mission);
  if (!m.debut) return 'Dates à fixer';
  return m.jours > 1 ? `Du ${le(m.debut)} au ${le(finMission(m))}` : capitale(le(m.debut));
};
