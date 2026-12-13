// Aujourd'hui, l'accueil. Base : l'image de l'app sur omegaai.fr (docs/app-equipe/reference/DESIGN-DASHBOARD-ACCUEIL.md),
// validée par Teo le 04/12/2026. Le même jour, il l'a trouvée « pas assez visuelle, regarde les autres, Qonto etc. » :
// on garde le bandeau, les tuiles noires et l'orange du jour, et l'on dessine ce qui n'était que du texte, comme le font
// Qonto ou Stripe. Les éléments ajoutés :
// - la frise horaire de la journée ;
// - les tuiles de date ;
// - un avatar en couleur pour chaque client ;
// - des pastilles d'échéance en couleur ;
// - la barre retard / aujourd'hui / à venir ;
// - l'anneau des décisions ;
// - l'entonnoir du portefeuille ;
// - la courbe d'activité sur 14 jours.
// Styles : styles/accueil.css (préfixe eq-ac-). Tout vient de la base : rien n'est inventé.
import { useMemo, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Entete } from '../coquille/Entete.jsx';
import { Resume } from '../coquille/Resume.jsx';
import { actionnable, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat, estDansMonAgenda, parDebut } from '../donnees/depot.js';
import { useAgendaGoogle } from '../google/agenda.js';
import { aller } from '../lib/route.js';
import { BlocRelances } from './Relances.jsx';
import { BlocComptesRendus } from './CompteRendu.jsx';
import { BlocR2 } from './R2.jsx';
import { comptesRendusAFaire } from '../lib/compte-rendu.js';
import { ajouterJours, aujourdHui, capitale, cleJour, ecartJours, echeance, finRdv, heure, jourBref, jourCourt, jourLong, jourSemaine } from '../lib/dates.js';
import { relancesAffichees } from '../lib/relances.js';
import { ORDRE_STATUTS, STATUTS, TYPES_RDV, TYPES_SUIVI, initiales } from '../lib/libelles.js';

const LIMITE_ACTIONS = 6;
const LIMITE_A_VENIR = 4;
const pluriel = (n, mot, mots = mot + 's') => `${n} ${n > 1 ? mots : mot}`;

/** Une action à faire : la case la marque faite, le reste ouvre la fiche. Gardée telle quelle pour l'Agenda et la fiche. */
export function Tache({ client }) {
  const depot = useDepot();
  return (
    <div className="eq-tache">
      <button
        type="button"
        className="eq-case"
        aria-label={`Marquer comme faite : ${client.prochaine_action}`}
        title="Marquer comme faite"
        onClick={() => tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique")}
      >
        <Icone nom="check-outline" taille={12} />
      </button>
      <div {...actionnable(() => aller(`clients/${client.id}`), 'link')}>
        <p>{client.prochaine_action}</p>
        <small>
          {client.nom}
          {client.prochaine_action_le && ` · ${echeance(client.prochaine_action_le)}`}
        </small>
      </div>
    </div>
  );
}

/** Une carte de rendez-vous, au gabarit des cartes « À venir » de l'image. Gardée telle quelle pour l'Agenda et la fiche. */
export function CarteRdv({ rdv, client, quand, detail }) {
  const ui = useInterface();
  return (
    <li className="eq-carte-lien" {...actionnable(() => ui.ouvrirRdv(rdv))}>
      <span className="sb-icon-tile">
        <Icone nom={TYPES_RDV[rdv.type]?.icone || 'calendar-mark-outline'} taille={16} />
      </span>
      <div>
        <strong>{rdv.titre}</strong>
        <p>{detail || [client?.nom, rdv.lieu].filter(Boolean).join(' · ') || (rdv.google ? 'Google Agenda' : TYPES_RDV[rdv.type]?.nom)}</p>
      </div>
      <span className="sb-when">{quand}</span>
    </li>
  );
}

// ——— Petites pièces visuelles ———

/** La pastille d'un client : celle d'efferd (fond muted, initiales en muted-foreground), la même pour tous (12/12/2026).
 *  Le tableau garde sa forme pour que teinte() ne change pas. */
const TEINTES = [['var(--ef-muted)', 'var(--ef-muted-foreground)']];
function teinte(nom = '') {
  let h = 0;
  for (const lettre of nom) h = (h * 31 + lettre.codePointAt(0)) >>> 0;
  return TEINTES[h % TEINTES.length];
}
function Avatar({ nom, petit = false }) {
  const [fond, encre] = teinte(nom);
  return (
    <span className={`eq-ac-avatar${petit ? ' is-petit' : ''}`} style={{ background: fond, color: encre }} aria-hidden="true">
      {initiales(nom) || '·'}
    </span>
  );
}

/** La pastille d'échéance : rouge en retard, orange aujourd'hui, grise ensuite. */
function Pastille({ jour }) {
  const n = ecartJours(jour);
  if (n < 0) return <span className="eq-ac-pastille is-retard">{-n} j de retard</span>;
  if (n === 0) return <span className="eq-ac-pastille is-jour">Aujourd&apos;hui</span>;
  return <span className="eq-ac-pastille">{n === 1 ? 'Demain' : jourCourt(jour).replace(/\.$/, '')}</span>;
}

/** L'en-tête de carte : tuile noire, titre, une ligne de précision et, à droite, ce qu'on veut. */
function TeteCarte({ icone, titre, ligne, children }) {
  return (
    <header className="eq-ac-tete">
      <span className="eq-tuile-noire">
        <Icone nom={icone} taille={18} />
      </span>
      <div>
        <strong>{titre}</strong>
        {ligne && <p>{ligne}</p>}
      </div>
      {children && <div className="eq-ac-tete-droite">{children}</div>}
    </header>
  );
}

// ——— Les blocs de la page ———

/** « Ta journée » : les rendez-vous du jour posés sur une frise horaire, l'heure qu'il est en orange. */
function Journee({ rdv, parId, maintenant }) {
  const ui = useInterface();
  const heureDe = (d) => d.getHours() + d.getMinutes() / 60;
  const debuts = rdv.map((r) => heureDe(new Date(r.debut)));
  const fins = rdv.map((r) => heureDe(finRdv(r)));
  const de = Math.min(8, Math.floor(Math.min(...debuts, 24)));
  const a = Math.max(19, Math.ceil(Math.max(...fins, 0)));
  const duree = a - de;
  const pos = (h) => `${((h - de) / duree) * 100}%`;

  // Un bloc se dessine sur au moins 2 h 20 pour que son titre se lise, même pour un rendez-vous d'une demi-heure.
  // Ceux qui se chevauchent alors à l'écran passent sur une seconde ligne : aucun ne cache l'autre.
  const lignes = [];
  const places = rdv.map((r, i) => {
    const fin = Math.min(a, Math.max(fins[i], debuts[i] + 2.33));
    let l = lignes.findIndex((occupe) => occupe <= debuts[i]);
    if (l < 0) l = lignes.push(0) - 1;
    lignes[l] = fin;
    return { r, l, debut: Math.min(debuts[i], a - 2.33), fin };
  });
  const prochain = rdv.find((r) => new Date(r.debut) >= maintenant);
  const ici = heureDe(maintenant);

  return (
    <section className="sb-card eq-ac-journee" aria-label="Ta journée">
      <TeteCarte
        icone="clock-circle-outline"
        titre="Ta journée"
        ligne={
          rdv.length
            ? `${pluriel(rdv.length, 'rendez-vous', 'rendez-vous')}${prochain ? ` · prochain à ${heure(prochain.debut)}` : ' · tous passés'}`
            : "Aucun rendez-vous aujourd'hui"
        }
      >
        <button type="button" className="eq-ac-bouton" onClick={() => ui.nouveauRdv({ jour: cleJour(maintenant) })}>
          <Icone nom="add-circle-outline" taille={15} />
          Ajouter
        </button>
      </TeteCarte>
      <div className="eq-ac-frise" style={{ '--eq-ac-lignes': Math.max(1, lignes.length) }}>
        <ol className="eq-ac-heures" aria-hidden="true">
          {Array.from({ length: duree + 1 }, (_, i) => (
            <li key={i} style={{ left: pos(de + i) }}>
              {de + i} h
            </li>
          ))}
        </ol>
        <div className="eq-ac-piste">
          {places.map(({ r, l, debut, fin }) => {
            const client = parId.get(r.client_id);
            const passe = finRdv(r) < maintenant;
            return (
              <button
                key={r.id}
                type="button"
                className={`eq-ac-bloc is-${r.type || 'rdv'}${passe ? ' is-passe' : ''}`}
                style={{ left: pos(debut), width: `calc(${pos(fin)} - ${pos(debut)} - 4px)`, top: `calc(${l} * 52px)` }}
                title={`${heure(r.debut)} · ${r.titre}${client ? ` · ${client.nom}` : ''}`}
                onClick={() => ui.ouvrirRdv(r)}
              >
                <strong>{r.titre}</strong>
                <span>
                  {heure(r.debut)}
                  {client ? ` · ${client.nom}` : r.lieu ? ` · ${r.lieu}` : ''}
                </span>
              </button>
            );
          })}
          {!rdv.length && <p className="eq-ac-frise-vide">Journée libre : rien dans l&apos;agenda.</p>}
          {ici >= de && ici <= a && (
            <span className="eq-ac-maintenant" style={{ left: pos(ici) }}>
              <i>{heure(maintenant)}</i>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

/** Une carte « Les prochains jours » : la tuile de date (jour et numéro) à la place de l'icône. */
function CarteAVenir({ rdv, client }) {
  const ui = useInterface();
  const d = new Date(rdv.debut);
  return (
    <li className="eq-carte-lien eq-ac-avenir" {...actionnable(() => ui.ouvrirRdv(rdv))}>
      <span className="eq-ac-date" aria-hidden="true">
        <small>{jourSemaine(d)}</small>
        <b>{d.getDate()}</b>
      </span>
      <div>
        <strong>{rdv.titre}</strong>
        <p>{[client?.nom, rdv.lieu].filter(Boolean).join(' · ') || (rdv.google ? 'Google Agenda' : TYPES_RDV[rdv.type]?.nom)}</p>
      </div>
      <span className="sb-when">{heure(rdv.debut)}</span>
    </li>
  );
}

/** Une ligne d'action : case, avatar du client, l'action, la pastille d'échéance. */
function LigneAction({ client }) {
  const depot = useDepot();
  return (
    <li className="eq-ac-ligne">
      <button
        type="button"
        className="eq-case"
        aria-label={`Marquer comme faite : ${client.prochaine_action}`}
        title="Marquer comme faite"
        onClick={() => tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique")}
      >
        <Icone nom="check-outline" taille={12} />
      </button>
      <div className="eq-ac-ligne-corps" {...actionnable(() => aller(`clients/${client.id}`), 'link')}>
        <Avatar nom={client.nom} />
        <div>
          <p>{client.prochaine_action}</p>
          <small>{client.nom}</small>
        </div>
        <Pastille jour={client.prochaine_action_le} />
      </div>
    </li>
  );
}

/** La barre en trois couleurs au-dessus des actions : en retard, aujourd'hui, à venir. */
function Repartition({ retard, jour, bientot }) {
  const total = retard + jour + bientot;
  if (!total) return null;
  const part = (n) => `${(n / total) * 100}%`;
  return (
    <div className="eq-ac-repartition">
      <div className="eq-ac-barre3" aria-hidden="true">
        {retard > 0 && <i className="is-retard" style={{ width: part(retard) }} />}
        {jour > 0 && <i className="is-jour" style={{ width: part(jour) }} />}
        {bientot > 0 && <i style={{ width: part(bientot) }} />}
      </div>
      <p>
        <span className="is-retard">{retard} en retard</span>
        <span className="is-jour">{jour} aujourd&apos;hui</span>
        <span>{bientot} cette semaine</span>
      </p>
    </div>
  );
}

/**
 * Une décision ou une tâche d'équipe, sans client (table equipe_taches) : la case la tranche (ou la rouvre),
 * un clic sur le texte montre le détail et la source. Une ligne courte, le reste derrière le clic.
 */
export function TacheEquipe({ tache, rang }) {
  const depot = useDepot();
  const [ouvert, setOuvert] = useState(false);
  const tranchee = Boolean(tache.fait_le);
  const verbe = tache.genre === 'tache' ? 'faite' : 'tranchée';
  const cocher = () =>
    tenter(
      () => (tranchee ? depot.rouvrirTache(tache.id) : depot.trancherTache(tache.id)),
      tranchee ? 'Remise à trancher' : tache.genre === 'tache' ? 'Tâche faite' : 'Décision tranchée',
    );
  const ligne = tranchee
    ? `${capitale(verbe)} le ${jourBref(tache.fait_le)}${tache.fait_par ? ` par ${tache.fait_par}` : ''}`
    : tache.qui || null;
  return (
    <li className={`eq-ac-decision${tranchee ? ' is-tranchee' : ''}`}>
      <button
        type="button"
        className={`eq-case${tranchee ? ' is-cochee' : ''}`}
        aria-label={tranchee ? `Remettre à trancher : ${tache.titre}` : `Marquer comme ${verbe} : ${tache.titre}`}
        title={tranchee ? 'Remettre à trancher' : `Marquer comme ${verbe}`}
        onClick={cocher}
      >
        <Icone nom="check-outline" taille={12} />
      </button>
      <div className="eq-ac-ligne-corps" {...actionnable(() => setOuvert((o) => !o))} aria-expanded={ouvert}>
        <span className="eq-ac-rang" aria-hidden="true">
          {rang}
        </span>
        <div>
          <p>{tache.titre}</p>
          {ligne && <small>{ligne}</small>}
          {ouvert && (
            <div className="eq-trancher-detail">
              {tache.decision && (
                <p>
                  <strong>Décidé :</strong> {tache.decision}
                </p>
              )}
              {tache.details && <p>{tache.details}</p>}
              {tache.lien && (
                <a href={tache.lien} target="_blank" rel="noreferrer noopener" onClick={(e) => e.stopPropagation()}>
                  {tache.sujet || 'Ouvrir la source'}
                </a>
              )}
            </div>
          )}
        </div>
        {!tranchee && tache.echeance && <Pastille jour={tache.echeance} />}
      </div>
    </li>
  );
}

/** L'anneau : la part des décisions tranchées. */
function Anneau({ fait, total }) {
  const r = 17;
  const tour = 2 * Math.PI * r;
  return (
    <span className="eq-ac-anneau" title={`${fait} sur ${total}`}>
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r={r} className="eq-ac-anneau-fond" />
        <circle cx="22" cy="22" r={r} className="eq-ac-anneau-plein" strokeDasharray={`${total ? (fait / total) * tour : 0} ${tour}`} />
      </svg>
      <b>
        {fait}/{total}
      </b>
    </span>
  );
}

/** « À trancher en équipe » : sa propre carte, avec l'anneau des décisions prises. */
function Decisions({ ouvertes, tranchees }) {
  const [voir, setVoir] = useState(false);
  const total = ouvertes.length + tranchees.length;
  if (!total) return null;
  return (
    <section className="sb-card eq-ac-carte" aria-label="À trancher en équipe">
      <TeteCarte
        icone="users-group-rounded-bold"
        titre="À trancher en équipe"
        ligne={ouvertes.length ? `${pluriel(ouvertes.length, 'décision')} à prendre ensemble` : 'Tout est tranché'}
      >
        <Anneau fait={tranchees.length} total={total} />
      </TeteCarte>
      <ol className="eq-ac-liste">
        {ouvertes.map((t, i) => (
          <TacheEquipe key={t.id} tache={t} rang={i + 1} />
        ))}
        {voir && tranchees.map((t) => <TacheEquipe key={t.id} tache={t} rang="✓" />)}
      </ol>
      {tranchees.length > 0 && (
        <p className="eq-acc-plus">
          <span className="eq-lien" {...actionnable(() => setVoir((v) => !v))}>
            {voir ? 'Masquer les décisions prises' : tranchees.length === 1 ? 'Voir la décision prise' : `Voir les ${tranchees.length} décisions prises`}
          </span>
        </p>
      )}
    </section>
  );
}

/** La carte « Cette semaine » : un grand chiffre et une colonne par jour, aujourd'hui en orange. */
function Semaine({ jours, total, actions }) {
  const plusHaut = Math.max(1, ...jours.map((j) => j.n));
  const auj = jours[0];
  return (
    <section className="eq-semaine" aria-label="Cette semaine">
      <header>
        <span className="eq-tuile-noire">
          <Icone nom="calendar-date-bold" taille={20} />
        </span>
        <div>
          <strong>Cette semaine</strong>
          <p>
            {pluriel(total, 'rendez-vous', 'rendez-vous')} · {pluriel(actions, 'action prévue', 'actions prévues')}
          </p>
        </div>
      </header>
      <div className="eq-semaine-chiffre">
        <span>Aujourd&apos;hui</span>
        <strong>{pluriel(auj.n, 'rendez-vous', 'rendez-vous')}</strong>
      </div>
      <ol className="eq-colonnes" {...actionnable(() => aller('agenda'), 'link')} aria-label="Rendez-vous par jour, ouvrir l'agenda">
        {jours.map((j, i) => (
          <li key={j.cle} className={i === 0 ? 'is-actif' : ''}>
            <b>{j.n}</b>
            <span className="eq-barre">
              <i style={{ height: `${Math.max(6, (j.n / plusHaut) * 100)}%` }} />
            </span>
            <em>{j.nom}</em>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Le portefeuille en entonnoir : une barre par statut, des nouveaux aux clients, aux couleurs du dégradé de marque. */
const TONS_ENTONNOIR = { nouveau: 'var(--ef-chart-4)', contacte: 'var(--ef-chart-3)', rdv: 'var(--ef-chart-2)', pilote: 'var(--ef-chart-1)', client: 'var(--ef-emerald)' };
export function Entonnoir({ parStatut, suivis, perdus }) {
  const etapes = ORDRE_STATUTS.filter((s) => s !== 'perdu');
  const plusHaut = Math.max(1, ...etapes.map((s) => parStatut[s]));
  return (
    <section className="sb-card eq-ac-carte" aria-label="Portefeuille">
      <TeteCarte icone="presentation-graph-bold" titre="Portefeuille" ligne={`${pluriel(suivis, 'fiche suivie', 'fiches suivies')}${perdus ? ` · ${perdus} perdues` : ''}`} />
      <ol className="eq-ac-entonnoir">
        {etapes.map((s) => (
          <li key={s} {...actionnable(() => aller(`clients?statut=${s}`), 'link')}>
            <span>{STATUTS[s]}</span>
            <span className="eq-ac-entonnoir-piste">
              <i style={{ width: `${Math.max(4, (parStatut[s] / plusHaut) * 100)}%`, background: TONS_ENTONNOIR[s] }} />
            </span>
            <b>{parStatut[s]}</b>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** La courbe des 14 derniers jours : combien de notes, d'appels et de statuts ont été rangés chaque jour. */
function Courbe({ serie }) {
  const L = 280;
  const H = 64;
  const plusHaut = Math.max(1, ...serie);
  const pas = L / (serie.length - 1);
  const points = serie.map((n, i) => [i * pas, H - 4 - (n / plusHaut) * (H - 12)]);
  const ligne = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const [dx, dy] = points[points.length - 1];
  return (
    <svg className="eq-ac-courbe" viewBox={`0 0 ${L} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="eq-ac-courbe-fond" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--ef-chart-1)" stopOpacity=".28" />
          <stop offset="1" stopColor="var(--ef-chart-1)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${ligne} L${L} ${H} L0 ${H} Z`} fill="url(#eq-ac-courbe-fond)" />
      <path d={ligne} fill="none" stroke="var(--ef-chart-1)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <circle cx={dx} cy={dy} r="3.5" fill="var(--ef-chart-1)" stroke="var(--ef-card)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Activite({ recents, serie, parId, jour }) {
  const total = serie.reduce((s, n) => s + n, 0);
  return (
    <section className="sb-card eq-ac-carte" aria-label="Activité">
      <TeteCarte icone="history-outline" titre="Activité" ligne="Les 14 derniers jours" />
      <div className="eq-ac-courbe-chiffre">
        <strong>{total}</strong>
        <span>{total > 1 ? 'échanges notés' : 'échange noté'}</span>
      </div>
      <Courbe serie={serie} />
      {recents.length ? (
        <ol className="eq-ac-frise-activite">
          {recents.map((s) => {
            const nom = parId.get(s.client_id)?.nom || 'Fiche supprimée';
            return (
              <li key={s.id} {...actionnable(() => aller(`clients/${s.client_id}?onglet=suivi`), 'link')}>
                <Avatar nom={nom} petit />
                <div>
                  <p>
                    <strong>{nom}</strong> {TYPES_SUIVI[s.type]?.nom.toLowerCase()}
                    {s.contenu ? ` : ${s.contenu}` : ''}
                  </p>
                  <small>{cleJour(new Date(s.date_le)) === jour ? `Aujourd'hui, ${heure(s.date_le)}` : `${jourBref(s.date_le)}, ${heure(s.date_le)}`}</small>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="eq-vide-ligne">Les notes, appels et changements de statut ajoutés sur une fiche apparaîtront ici.</p>
      )}
    </section>
  );
}

// `vue` (05/12, coquille d'espace2) : la page se répartit sur trois pages de l'accueil — « Vue d'ensemble » (la journée,
// les actions), « À valider » (comptes rendus, R2, décisions, relances prêtes) et « Activité » (portefeuille, activité).
// Sans `vue`, tout s'affiche comme avant.
/**
 * Les chiffres du jour, partagés par cet écran et par la Vue d'ensemble de Daliro (src/v2/daliro/VueEnsembleEquipe.tsx,
 * 05/12/2026) : les rendez-vous (avec Google), les actions, les décisions, les comptes rendus, les relances, le suivi récent
 * et le résumé en phrases. `equipe` : les actions de toute l'équipe, sinon les miennes.
 */
export function useJournee(equipe = false) {
  const etat = useEtat();
  const jour = aujourdHui();
  const maintenant = new Date();
  const fin = cleJour(ajouterJours(maintenant, 6));
  const parId = useMemo(() => new Map(etat.clients.map((c) => [c.id, c])), [etat.clients]);

  const google = useAgendaGoogle(etat.rdv);
  const miens = [...etat.rdv.filter((r) => !r.annule_le && estDansMonAgenda(r, etat.membre)), ...google.seuls.filter((e) => !e.journee)].sort(parDebut);
  const rdvDuJour = miens.filter((r) => cleJour(new Date(r.debut)) === jour);
  const rdvSemaine = miens.filter((r) => {
    const cle = cleJour(new Date(r.debut));
    return cle >= jour && cle <= fin;
  });
  const prochain = rdvDuJour.find((r) => new Date(r.debut) >= maintenant);
  const prochainsJours = miens.filter((r) => cleJour(new Date(r.debut)) > jour).slice(0, LIMITE_A_VENIR);

  // Une fiche perdue ne paraît plus dans les actions, même si une action y est restée ouverte (07/12/2026, Teo).
  const fiches = etat.clients.filter((c) => c.statut !== 'perdu' && c.prochaine_action && c.prochaine_action_le && (equipe || c.suivi_par === etat.membre?.nom));
  const duJour = fiches.filter((c) => c.prochaine_action_le === jour);
  const retard = fiches.filter((c) => c.prochaine_action_le < jour).sort((a, b) => a.prochaine_action_le.localeCompare(b.prochaine_action_le));
  const bientot = fiches.filter((c) => c.prochaine_action_le > jour && c.prochaine_action_le <= fin).sort((a, b) => a.prochaine_action_le.localeCompare(b.prochaine_action_le));
  const actions = [...retard, ...duJour, ...bientot];

  // Les décisions d'équipe, sans client : les ouvertes par échéance, les prises de la plus récente à la plus ancienne.
  const taches = etat.taches || [];
  const aTrancher = taches.filter((t) => !t.fait_le).sort((a, b) => (a.echeance || '9999').localeCompare(b.echeance || '9999'));
  const tranchees = taches.filter((t) => t.fait_le).sort((a, b) => new Date(b.fait_le) - new Date(a.fait_le));

  const relances = relancesAffichees(etat.relances, jour);
  const crAFaire = comptesRendusAFaire(etat, maintenant);
  const crEnRetard = crAFaire.filter((x) => x.retard).length;
  const recents = [...etat.suivi].sort((a, b) => new Date(b.date_le) - new Date(a.date_le)).slice(0, 6);
  const serie = Array.from({ length: 14 }, (_, i) => {
    const cle = cleJour(ajouterJours(maintenant, i - 13));
    return etat.suivi.filter((s) => cleJour(new Date(s.date_le)) === cle).length;
  });

  const parStatut = Object.fromEntries(ORDRE_STATUTS.map((s) => [s, 0]));
  for (const c of etat.clients) if (c.statut in parStatut) parStatut[c.statut] += 1;
  const suivis = etat.clients.filter((c) => c.statut !== 'perdu').length;

  const jours = Array.from({ length: 7 }, (_, i) => {
    const d = ajouterJours(maintenant, i);
    const cle = cleJour(d);
    return { cle, nom: i === 0 ? 'Auj.' : capitale(jourSemaine(d)), n: miens.filter((r) => cleJour(new Date(r.debut)) === cle).length };
  });

  // Le résumé : des phrases courtes, chacune tirée d'un chiffre de l'écran.
  const resume = [
    rdvDuJour.length
      ? `${pluriel(rdvDuJour.length, 'rendez-vous', 'rendez-vous')} aujourd'hui${prochain ? `, le prochain à ${heure(prochain.debut)} : ${prochain.titre}` : ', tous passés'}.`
      : "Aucun rendez-vous aujourd'hui.",
    actions.length ? `${pluriel(actions.length, 'action')} à faire${retard.length ? `, dont ${retard.length} en retard` : ''}.` : 'Aucune action à faire cette semaine.',
    aTrancher.length
      ? `${pluriel(aTrancher.length, 'décision')} à trancher en équipe${aTrancher[0].echeance ? `, échéance ${echeance(aTrancher[0].echeance).toLowerCase()}` : ''}.`
      : null,
    crAFaire.length ? `${pluriel(crAFaire.length, 'compte rendu', 'comptes rendus')} à boucler${crEnRetard ? `, dont ${crEnRetard} en retard` : ''}.` : null,
    relances.aFaire.length ? `${pluriel(relances.aFaire.length, 'relance prête', 'relances prêtes')} à envoyer.` : null,
  ]
    .filter(Boolean)
    .join(' ');
  return { etat, jour, maintenant, fin, parId, google, miens, rdvDuJour, rdvSemaine, prochain, prochainsJours, fiches, duJour, retard, bientot, actions, taches, aTrancher, tranchees, relances, crAFaire, crEnRetard, recents, serie, parStatut, suivis, jours, resume };
}

export function Aujourdhui({ vue = 'tout', dansPage = false }) {
  const voir = (v) => vue === 'tout' || vue === v;
  const [equipe, setEquipe] = useState(false);
  const [toutes, setToutes] = useState(false);
  const { etat, jour, maintenant, fin, parId, google, miens, rdvDuJour, rdvSemaine, prochain, prochainsJours, fiches, duJour, retard, bientot, actions, taches, aTrancher, tranchees, relances, crAFaire, crEnRetard, recents, serie, parStatut, suivis, jours, resume } = useJournee(equipe);

  const titres = { valider: ['check-circle-bold', 'À valider', 'Ce qui attend un oui de l’équipe'], activite: ['history-outline', 'Activité', 'Le portefeuille et le suivi des 14 derniers jours'] };
  const [icone, titre, ligne] = titres[vue] || ['home-smile-bold', "Aujourd'hui", capitale(jourLong(maintenant))];
  // dansPage (05/12) : posé dans la Vue d'ensemble de Daliro, qui porte déjà le titre, le résumé et le défilement.
  const cote = !dansPage && (voir('ensemble') || vue === 'tout');

  return (
    <>
      {!dansPage && <Entete icone={icone} titre={titre} ligne={ligne} />}
      <div className={`sb-record-body${dansPage ? ' eq-ac-dans-page' : ' eq-defile'} eq-acc eq-ac${cote ? '' : ' eq-ac-seul'}`}>
        <div className="sb-record-main">
          {voir('ensemble') && !dansPage && <Resume titre="Résumé du jour" texte={resume} />}

          {voir('ensemble') && <Journee rdv={rdvDuJour} parId={parId} maintenant={maintenant} />}

          {voir('valider') && <BlocComptesRendus />}

          {voir('valider') && <BlocR2 />}

          {(voir('ensemble') || voir('valider')) && (
          <div className={vue === 'tout' ? 'eq-ac-duo' : undefined}>
            {voir('ensemble') && (
            <section className="sb-card eq-ac-carte" id="actions" aria-label="Actions à faire">
              <TeteCarte
                icone="clipboard-list-bold"
                titre="Actions à faire"
                ligne={actions.length ? `${pluriel(actions.length, 'action')} d'ici ${jourSemaine(ajouterJours(maintenant, 6))} prochain` : 'Rien cette semaine'}
              >
                <span className="eq-groupe" role="group" aria-label="Fiches concernées">
                  <button type="button" className={`eq-filtre${equipe ? '' : ' is-active'}`} aria-pressed={!equipe} onClick={() => setEquipe(false)}>
                    Moi
                  </button>
                  <button type="button" className={`eq-filtre${equipe ? ' is-active' : ''}`} aria-pressed={equipe} onClick={() => setEquipe(true)}>
                    Équipe
                  </button>
                </span>
              </TeteCarte>
              <Repartition retard={retard.length} jour={duJour.length} bientot={bientot.length} />
              <ul className="eq-ac-liste">
                {(toutes ? actions : actions.slice(0, LIMITE_ACTIONS)).map((c) => (
                  <LigneAction key={c.id} client={c} />
                ))}
              </ul>
              {!actions.length && <p className="eq-vide-ligne">Rien à faire cette semaine.</p>}
              {actions.length > LIMITE_ACTIONS && (
                <p className="eq-acc-plus">
                  <span className="eq-lien" {...actionnable(() => setToutes((t) => !t))}>
                    {toutes ? 'Réduire' : actions.length - LIMITE_ACTIONS === 1 ? 'Voir la dernière' : `Voir les ${actions.length - LIMITE_ACTIONS} autres`}
                  </span>
                </p>
              )}
            </section>
            )}

            {voir('valider') && <Decisions ouvertes={aTrancher} tranchees={tranchees} />}
          </div>
          )}

          {voir('ensemble') && prochainsJours.length > 0 && (
            <section className="sb-block" aria-label="Les prochains jours">
              <h3>
                <Icone nom="calendar-outline" taille={15} />
                Les prochains jours
              </h3>
              <ul className="sb-upcoming">
                {prochainsJours.map((r) => (
                  <CarteAVenir key={r.id} rdv={r} client={parId.get(r.client_id)} />
                ))}
              </ul>
            </section>
          )}

          {dansPage && voir('ensemble') && <Semaine jours={jours} total={rdvSemaine.length} actions={duJour.length + bientot.length} />}
          {voir('valider') && <BlocRelances />}

          {vue === 'activite' && <Entonnoir parStatut={parStatut} suivis={suivis} perdus={parStatut.perdu} />}
          {vue === 'activite' && <Activite recents={recents} serie={serie} parId={parId} jour={jour} />}
        </div>

        {cote && (
        <div className="sb-record-side">
          <Semaine jours={jours} total={rdvSemaine.length} actions={duJour.length + bientot.length} />
          {vue === 'tout' && <Entonnoir parStatut={parStatut} suivis={suivis} perdus={parStatut.perdu} />}
          {vue === 'tout' && <Activite recents={recents} serie={serie} parId={parId} jour={jour} />}
        </div>
        )}
      </div>
    </>
  );
}
