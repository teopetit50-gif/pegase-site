// Agenda : vue jour et vue semaine. L'image de référence n'a pas d'agenda : la grille est composée
// avec ses filets, ses tailles de texte et ses couleurs (DESIGN.md § 9).
// Quand Google est relié, les événements de l'agenda Google s'y ajoutent, lus en direct (src/google/agenda.js).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Entete } from '../coquille/Entete.jsx';
import { Bouton, BoutonIcone, actionnable, tenter, useInterface } from '../coquille/Communs.jsx';
import { useEtat, estDansMonAgenda, parDebut } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { ajouterJours, aujourdHui, capitale, cleJour, debutSemaine, finRdv, heure, jourBref, jourLong, jourSemaine, minuit, versDate } from '../lib/dates.js';
import { assurer, relire, useAgendaGoogle } from '../google/agenda.js';
import { relier, useGoogle } from '../google/lien.js';
import { CarteRdv, Tache } from './Aujourdhui.jsx';

const HAUTEUR = 48; // pixels par heure
const PREMIERE_HEURE_VISIBLE = 7;
const memoire = { equipe: false };
const deux = (n) => String(n).padStart(2, '0');

/** Range les rendez-vous d'un jour en colonnes quand ils se chevauchent. */
function placer(rdvs, jour) {
  const debutJour = minuit(jour).getTime();
  const finJour = debutJour + 86400000;
  const blocs = rdvs
    .map((rdv) => {
      const debut = Math.max(new Date(rdv.debut).getTime(), debutJour);
      const fin = Math.min(Math.max(finRdv(rdv).getTime(), debut + 30 * 60000), finJour);
      return { rdv, debut, fin };
    })
    .sort((a, b) => a.debut - b.debut || b.fin - a.fin);
  let groupe = [];
  let finGroupe = 0;
  const cloturer = () => {
    const colonnes = Math.max(0, ...groupe.map((b) => b.colonne)) + 1;
    groupe.forEach((b) => (b.colonnes = colonnes));
    groupe = [];
  };
  for (const bloc of blocs) {
    if (groupe.length && bloc.debut >= finGroupe) cloturer();
    const prises = new Set(groupe.filter((b) => b.fin > bloc.debut).map((b) => b.colonne));
    let colonne = 0;
    while (prises.has(colonne)) colonne += 1;
    bloc.colonne = colonne;
    groupe.push(bloc);
    finGroupe = Math.max(finGroupe, bloc.fin);
  }
  cloturer();
  return blocs.map((b) => ({
    rdv: b.rdv,
    style: {
      top: ((b.debut - debutJour) / 3600000) * HAUTEUR + 1,
      height: Math.max(((b.fin - b.debut) / 3600000) * HAUTEUR - 2, 20),
      left: `calc(${(b.colonne / b.colonnes) * 100}% + 2px)`,
      width: `calc(${100 / b.colonnes}% - 4px)`,
    },
  }));
}

export function Agenda({ route }) {
  const etat = useEtat();
  const ui = useInterface();
  const [equipe, setEquipe] = useState(memoire.equipe);
  const [maintenant, setMaintenant] = useState(() => new Date());
  const corps = useRef(null);
  const entetes = useRef(null);

  const jour = versDate(route.jour || aujourdHui());
  const jours = route.vue === 'jour' ? [jour] : Array.from({ length: 7 }, (_, i) => ajouterJours(debutSemaine(jour), i));
  const cles = jours.map(cleJour);
  const cleAujourdhui = cleJour(maintenant);
  const parId = useMemo(() => new Map(etat.clients.map((c) => [c.id, c])), [etat.clients]);
  const lien = useGoogle();
  const google = useAgendaGoogle(etat.rdv);
  const visibles = useMemo(
    () => [...etat.rdv.filter((r) => equipe || estDansMonAgenda(r, etat.membre)), ...google.seuls.filter((e) => !e.journee)].sort(parDebut),
    [etat.rdv, etat.membre, equipe, google.seuls],
  );
  const duJour = (cle) => visibles.filter((r) => cleJour(new Date(r.debut)) === cle);
  // Les journées entières de Google (fin non comprise) : une pastille sous chaque jour couvert.
  const entieres = google.seuls.filter((e) => e.journee);
  const entieresDu = (cle) => entieres.filter((e) => cleJour(new Date(e.debut)) <= cle && cle < cleJour(new Date(e.fin)));
  const aDesEntieres = cles.some((cle) => entieresDu(cle).length);
  const googleActif = lien.relie && lien.agenda;

  useEffect(() => {
    memoire.equipe = equipe; // le choix tient quand on quitte l'agenda puis qu'on y revient
  }, [equipe]);
  useEffect(() => {
    const minuterie = setInterval(() => setMaintenant(new Date()), 60000);
    return () => clearInterval(minuterie);
  }, []);
  const premier = cles[0];
  const dernier = cles[cles.length - 1];
  useEffect(() => {
    if (googleActif) assurer(versDate(premier), versDate(dernier));
  }, [googleActif, premier, dernier]);
  // À l'ouverture, la grille montre la journée de travail ; la largeur de l'ascenseur aligne les en-têtes.
  useLayoutEffect(() => {
    corps.current.scrollTop = PREMIERE_HEURE_VISIBLE * HAUTEUR - 14; // la marge laisse lire l'heure du haut
    entetes.current.style.setProperty('--eq-barre-defilement', `${corps.current.offsetWidth - corps.current.clientWidth}px`);
  }, [route.vue, route.jour, aDesEntieres]);

  const versJour = (date, vue = route.vue) => aller(`agenda?vue=${vue}&jour=${cleJour(date)}`);
  const pas = route.vue === 'jour' ? 1 : 7;
  const colonnes = { gridTemplateColumns: `52px repeat(${jours.length}, minmax(0, 1fr))` };
  const titre = route.vue === 'jour' ? capitale(jourLong(jour)) : `Semaine du ${jourBref(jours[0])} au ${jourBref(jours[6])}`;

  function creerIci(e, cle) {
    if (e.target !== e.currentTarget) return;
    const y = e.clientY - e.currentTarget.getBoundingClientRect().top;
    const minutes = Math.max(0, Math.min(Math.floor((y / HAUTEUR) * 2) * 30, 23 * 60 + 30));
    ui.nouveauRdv({ jour: cle, heure: `${deux(Math.floor(minutes / 60))}:${deux(minutes % 60)}` });
  }

  return (
    <>
      <Entete
        icone="calendar-date-bold"
        titre="Agenda"
        ligne={titre}
        onglets={[
          ['jour', 'Jour'],
          ['semaine', 'Semaine'],
        ]}
        courant={route.vue}
        surOnglet={(vue) => versJour(jour, vue)}
        libelleOnglets="Vue de l'agenda"
      />
      <div className="eq-outils">
        <BoutonIcone icone="alt-arrow-left-outline" libelle={route.vue === 'jour' ? 'Jour précédent' : 'Semaine précédente'} onClick={() => versJour(ajouterJours(jour, -pas))} />
        <BoutonIcone icone="alt-arrow-right-outline" libelle={route.vue === 'jour' ? 'Jour suivant' : 'Semaine suivante'} onClick={() => versJour(ajouterJours(jour, pas))} />
        <Bouton onClick={() => aller(`agenda?vue=${route.vue}`)}>Aujourd&apos;hui</Bouton>
        <span className="eq-groupe" role="group" aria-label="Agenda affiché">
          <button type="button" className={`eq-filtre${equipe ? '' : ' is-active'}`} aria-pressed={!equipe} onClick={() => setEquipe(false)}>
            Mon agenda
          </button>
          <button type="button" className={`eq-filtre${equipe ? ' is-active' : ''}`} aria-pressed={equipe} onClick={() => setEquipe(true)}>
            Toute l&apos;équipe
          </button>
        </span>
        {googleActif && (
          <span className={`eq-google-etat${google.erreur ? ' is-erreur' : ''}`} {...actionnable(() => tenter(relire, 'Agenda Google relu'))} title={google.erreur ? `${google.erreur} Cliquer pour réessayer.` : `Agenda Google de ${lien.compte || 'votre compte'}. Cliquer pour relire.`}>
            <i aria-hidden="true" />
            {google.erreur ? 'Google injoignable' : 'Google Agenda'}
          </span>
        )}
        {lien.configure && !lien.relie && (
          <Bouton icone="link-outline" onClick={() => tenter(() => relier(etat.compte?.email))}>
            Relier Google Agenda
          </Bouton>
        )}
        <Bouton plein icone="add-circle-outline" className="eq-pousse" onClick={() => ui.nouveauRdv({ jour: cleJour(jour) })}>
          Nouveau rendez-vous
        </Bouton>
      </div>

      <div className="eq-agenda">
        <div className="eq-agenda-grille">
          <div className="eq-agenda-entetes" style={colonnes} ref={entetes}>
            <span />
            {jours.map((j, i) => (
              <span key={cles[i]} className={cles[i] === cleAujourdhui ? 'is-jour' : undefined} {...actionnable(() => versJour(j, 'jour'), 'link')} title="Ouvrir ce jour">
                {capitale(jourSemaine(j))} <b>{j.getDate()}</b>
              </span>
            ))}
            {aDesEntieres && (
              <>
                <span className="eq-agenda-entiere is-axe" />
                {cles.map((cle) => (
                  <span key={`e${cle}`} className="eq-agenda-entiere">
                    {entieresDu(cle).map((e) => (
                      <em key={e.id} {...actionnable(() => ui.ouvrirRdv(e))} title={e.titre}>
                        {e.titre}
                      </em>
                    ))}
                  </span>
                ))}
              </>
            )}
          </div>
          <div className="eq-agenda-corps" ref={corps}>
            <div className="eq-agenda-heures" style={{ ...colonnes, height: 24 * HAUTEUR, '--eq-heure': `${HAUTEUR}px` }}>
              <div className="eq-axe">
                {Array.from({ length: 23 }, (_, h) => (
                  <span key={h} style={{ top: (h + 1) * HAUTEUR }}>
                    {h + 1} h
                  </span>
                ))}
              </div>
              {jours.map((j, i) => (
                <div key={cles[i]} className={`eq-agenda-jour${cles[i] === cleAujourdhui ? ' is-jour' : ''}`} onClick={(e) => creerIci(e, cles[i])}>
                  {cles[i] === cleAujourdhui && <div className="eq-maintenant" style={{ top: (maintenant.getHours() + maintenant.getMinutes() / 60) * HAUTEUR }} />}
                  {placer(duJour(cles[i]), j).map(({ rdv, style }) => (
                    <div
                      key={rdv.id}
                      className={`eq-evenement is-${rdv.type}${rdv.fait ? ' is-fait' : ''}${rdv.annule_le ? ' is-annule' : ''}`}
                      style={style}
                      {...actionnable((e) => {
                        e.stopPropagation();
                        ui.ouvrirRdv(rdv);
                      })}
                      title={`${rdv.titre}, ${heure(rdv.debut)}`}
                    >
                      <strong>{rdv.titre}</strong>
                      <small>
                        {heure(rdv.debut)}
                        {parId.get(rdv.client_id) && ` · ${parId.get(rdv.client_id).nom}`}
                        {rdv.google && rdv.lieu && ` · ${rdv.lieu}`}
                      </small>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {route.vue === 'jour' && <CoteJour cle={cles[0]} rdv={duJour(cles[0])} parId={parId} />}
      </div>
    </>
  );
}

/** En vue jour : le détail de la journée à droite de la grille. */
function CoteJour({ cle, rdv, parId }) {
  const etat = useEtat();
  const actions = etat.clients.filter((c) => c.prochaine_action && c.prochaine_action_le === cle);
  return (
    <aside className="eq-agenda-cote" aria-label="Détail de la journée">
      <section className="sb-block">
        <h3>Rendez-vous</h3>
        {rdv.length ? (
          <ul className="sb-upcoming eq-une-colonne">
            {rdv.map((r) => (
              <CarteRdv key={r.id} rdv={r} client={parId.get(r.client_id)} quand={heure(r.debut)} />
            ))}
          </ul>
        ) : (
          <p className="eq-vide-ligne">Aucun rendez-vous ce jour-là.</p>
        )}
      </section>
      <section className="sb-block">
        <h3>Actions prévues</h3>
        {actions.length ? (
          <div className="eq-taches">
            {actions.map((c) => (
              <Tache key={c.id} client={c} />
            ))}
          </div>
        ) : (
          <p className="eq-vide-ligne">Aucune action datée de ce jour.</p>
        )}
      </section>
    </aside>
  );
}
