/* La journée de l'accueil (07/12/2026, Teo : « Actions à faire », « Ta journée » et « Cette semaine » n'avaient pas le
   dessin des sections d'espace2). Ce sont désormais les cartes de la Vue d'ensemble d'espace2
   (components/espace2/Accueil.tsx), mêmes balises et mêmes feuilles : v2-carte, v2-va-titre, v2-va-liste, v2-va-table,
   oc-meta, la flèche au survol ; la courbe n'est pas reprise. Les données et les gestes restent ceux de l'écran de l'app
   (useJournee de src/ecrans/Aujourdhui.jsx) : marquer une action faite, ouvrir la fiche, ajouter ou ouvrir un
   rendez-vous, voir les actions de toute l'équipe. Posée par VueEnsembleEquipe.tsx dans la zone eq-dal-habille-accueil,
   que la remise à zéro des boutons de Daliro épargne.

   07/12/2026 (Teo : « la section Actions à faire, je veux que ce soit tout ce qu'il y a dans À valider, et du coup la
   page À valider disparaît » ; puis, au choix proposé, « les deux en une liste ») : « Actions à faire » est une seule
   file, rangée par échéance, qui réunit la file de l'ancienne page À valider (lignesDe de ../pages/ValidationsEquipe.tsx :
   comptes rendus à boucler, R2 à préparer, décisions et tâches d'équipe, relances prêtes) et la prochaine action de
   chaque fiche. Une fiche qui a déjà une relance prête n'y paraît qu'une fois, par sa relance. Les gestes sont ceux
   d'À valider : la case tranche une décision (depot.trancherTache) ou marque l'action d'une fiche faite ; la flèche
   ouvre la fiche, le compte rendu, la page Relances, ou la carte au milieu (CarteValidation) pour une R2 ou une
   décision. Le menu « Les miennes / Toute l'équipe » ne filtre que les actions des fiches : la file d'À valider est
   celle de l'équipe, comme sur l'ancienne page. */
import { useMemo, useState, type MouseEvent } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import Link from '../lien';
import { tenter, useInterface } from '../../coquille/Communs.jsx';
import { useDepot } from '../../donnees/depot.js';
import { useJournee } from '../../ecrans/Aujourdhui.jsx';
import { CarteValidation, cheminAFaire, finDuJour, gesteAFaire, groupeDe, lignesDe, type Ligne } from '../pages/ValidationsEquipe';
import { ajouterJours, capitale, cleJour, ecartJours, heure, jourBref, jourCourt, jourSemaine } from '../../lib/dates.js';

const LIMITE_ACTIONS = 8;
const LIMITE_A_VENIR = 4;
const pluriel = (n: number, mot: string, mots = `${mot}s`) => `${n} ${n > 1 ? mots : mot}`;

/** L'échéance d'une action, comme la pastille de l'écran de l'app : « 3 j de retard », « Aujourd'hui », « Demain », « Ven. 12 déc ». */
function quand(jour: string) {
  const n = ecartJours(jour);
  if (n < 0) return `${-n} j de retard`;
  if (n === 0) return "Aujourd'hui";
  return n === 1 ? 'Demain' : jourCourt(jour).replace(/\.$/, '');
}

/** Un élément de « Actions à faire » : une ligne de l'ancienne file d'À valider, ou la prochaine action d'une fiche. */
type Element = {
  id: string;
  titre: string;
  detail: string;
  /* ISO : l'échéance, pour ranger et pour l'étiquette de droite */
  echeance: string | null;
  retard: boolean;
  /* la flèche : une adresse de l'app, ou la carte au milieu */
  href: string | null;
  ligne: Ligne | null;
  /* la case, quand le geste se fait d'un clic */
  cocher: { libelle: string; faire: () => Promise<unknown>; reussite: string } | null;
};

export function JourneeAccueil() {
  const ui: any = useInterface();
  const depot: any = useDepot();
  const [equipe, setEquipe] = useState(false);
  const [toutes, setToutes] = useState(false);
  const [carte, setCarte] = useState<Ligne | null>(null);
  const { etat, jour, maintenant, parId, rdvDuJour, prochain, prochainsJours, actions, relances, jours, rdvSemaine }: any = useJournee(equipe);

  const file = useMemo((): Element[] => {
    const aValider: Element[] = lignesDe(etat, jour)
      .filter((l) => l.statut === 'en_attente')
      .map((l) => ({
        id: l.id,
        titre: l.resume,
        /* l'échéance est déjà à droite : la sous-ligne dit le geste qui reste (ou qui tranche, ou où en est la porte) */
        detail:
          l.genre === 'cr'
            ? capitale(gesteAFaire(l.source))
            : l.genre === 'r2'
              ? `${l.source.porte.faits}/${l.source.porte.total} prêts`
              : l.genre === 'decision'
                ? [l.source.genre === 'tache' ? "Tâche d'équipe" : "Décision d'équipe", l.source.qui].filter(Boolean).join(' · ')
                : l.meta,
        echeance: l.echeance,
        retard: l.retard || groupeDe(l) === 'retard',
        href: l.genre === 'cr' ? `/${cheminAFaire(l.source)}` : l.genre === 'relance' ? `/relances?tache=${l.source.id}` : null,
        ligne: l.genre === 'r2' || l.genre === 'decision' ? l : null,
        cocher: l.decidable
          ? {
              libelle: `${l.source.genre === 'tache' ? 'Marquer comme faite' : 'Marquer comme tranchée'} : ${l.resume}`,
              faire: () => depot.trancherTache(l.source.id),
              reussite: l.source.genre === 'tache' ? 'Tâche faite' : 'Décision tranchée',
            }
          : null,
      }));
    /* une fiche qui a une relance prête paraît par sa relance, pas une seconde fois par son action */
    const avecRelance = new Set((relances?.aFaire ?? []).map((x: any) => x.client_id));
    const desFiches: Element[] = actions
      .filter((c: any) => !avecRelance.has(c.id))
      .map((c: any) => ({
        id: `action-${c.id}`,
        titre: c.prochaine_action,
        detail: c.nom,
        echeance: finDuJour(c.prochaine_action_le),
        retard: c.prochaine_action_le < jour,
        href: `/clients/${c.id}`,
        ligne: null,
        cocher: { libelle: `Marquer comme faite : ${c.prochaine_action}`, faire: () => depot.terminerProchaineAction(c.id), reussite: "Action faite, ajoutée à l'historique" },
      }));
    return [...aValider, ...desFiches].sort(
      (a, b) => Number(b.retard) - Number(a.retard) || (a.echeance ?? '9999').localeCompare(b.echeance ?? '9999') || a.titre.localeCompare(b.titre, 'fr'),
    );
  }, [etat, jour, actions, relances, depot]);
  const compte = { retard: 0, aujourdhui: 0, semaine: 0, plus_tard: 0, sans: 0 };
  for (const x of file) compte[x.retard ? 'retard' : groupeDe(x)] += 1;
  const parJour = (cle: string) => file.filter((x) => !x.retard && x.echeance && cleJour(new Date(x.echeance)) === cle).length;
  const prevues = jours.reduce((n: number, j: any) => n + parJour(j.cle), 0);

  const visibles = toutes ? file : file.slice(0, LIMITE_ACTIONS);
  const detailRdv = (r: any) => [parId.get(r.client_id)?.nom, r.lieu].filter(Boolean).join(' · ') || (r.google ? 'Google Agenda' : '');
  const ouvrir = (r: any) => (e: MouseEvent) => {
    e.preventDefault();
    ui.ouvrirRdv(r);
  };
  const avenir = prochainsJours.slice(0, LIMITE_A_VENIR);

  return (
    <div className="v2-va-grille">
      <div className="v2-va-col">
        <section className="v2-carte v2-carte-corps" aria-labelledby="eq-ja-actions">
          <div className="v2-va-titre">
            <div>
              <h2 className="v2-h2" id="eq-ja-actions">Actions à faire</h2>
              <p className="v2-va-sous">
                {file.length
                  ? [
                      compte.retard ? `${compte.retard} en retard` : null,
                      compte.aujourdhui ? `${compte.aujourdhui} aujourd'hui` : null,
                      compte.semaine ? `${compte.semaine} cette semaine` : null,
                      compte.plus_tard ? `${compte.plus_tard} plus tard` : null,
                      compte.sans ? `${compte.sans} sans échéance` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')
                  : 'Rien en attente'}
              </p>
            </div>
            <span className="v2-champ v2-va-periode">
              <select value={equipe ? 'equipe' : 'moi'} onChange={(e) => setEquipe(e.target.value === 'equipe')} aria-label="Les actions de qui">
                <option value="moi">Les miennes</option>
                <option value="equipe">Toute l&apos;équipe</option>
              </select>
            </span>
          </div>
          {file.length === 0 ? (
            <p className="v2-gris" style={{ margin: 0 }}>
              Rien n&apos;attend l&apos;équipe pour l&apos;instant.
            </p>
          ) : (
            <ul className="v2-va-liste">
              {visibles.map((x) => (
                <li key={x.id}>
                  {x.cocher ? (
                    <input type="checkbox" aria-label={x.cocher.libelle} title={x.cocher.libelle.split(' : ')[0]} onChange={() => tenter(x.cocher!.faire, x.cocher!.reussite)} />
                  ) : null}
                  <span className="v2-va-texte">
                    <span>{x.titre}</span>
                    {x.detail ? <small className="v2-gris">{x.detail}</small> : null}
                  </span>
                  {x.echeance ? (
                    <span className="oc-meta" data-retard={x.retard ? '' : undefined}>
                      {quand(cleJour(new Date(x.echeance)))}
                      {x.retard ? <span className="v2-sr"> (en retard)</span> : null}
                    </span>
                  ) : null}
                  {x.href ? (
                    <Link href={x.href} aria-label={`Ouvrir : ${x.titre}`}>
                      <ChevronRight width={16} height={16} />
                    </Link>
                  ) : (
                    <a
                      href="#/"
                      onClick={(e) => {
                        e.preventDefault();
                        setCarte(x.ligne);
                      }}
                      aria-label={`Ouvrir : ${x.titre}`}
                    >
                      <ChevronRight width={16} height={16} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
          {file.length > LIMITE_ACTIONS ? (
            <p className="eq-ja-plus">
              <button type="button" className="v2-va-lien" onClick={() => setToutes((t) => !t)}>
                {toutes ? 'Réduire' : file.length - LIMITE_ACTIONS === 1 ? 'Voir la dernière' : `Voir les ${file.length - LIMITE_ACTIONS} autres`}
              </button>
            </p>
          ) : null}
          <CarteValidation carte={carte} fermer={() => setCarte(null)} />
        </section>

        <section className="v2-carte v2-carte-corps" aria-labelledby="eq-ja-semaine">
          <div className="v2-va-titre">
            <div>
              <h2 className="v2-h2" id="eq-ja-semaine">Cette semaine</h2>
              <p className="v2-va-sous">
                {pluriel(rdvSemaine.length, 'rendez-vous', 'rendez-vous')} · {pluriel(prevues, 'action prévue', 'actions prévues')}
              </p>
            </div>
            <Link href="/agenda" className="v2-va-lien">
              Ouvrir l&apos;agenda <ArrowRight width={14} height={14} />
            </Link>
          </div>
          <div className="v2-tableau-cadre">
            <table className="v2-va-table">
              <thead>
                <tr>
                  <th>Jour</th>
                  <th style={{ textAlign: 'right' }}>Rendez-vous</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jours.map((j: any, i: number) => {
                  const d = ajouterJours(maintenant, i);
                  const n = parJour(j.cle);
                  return (
                    <tr key={j.cle}>
                      <td>
                        <Link href="/agenda">{i === 0 ? "Aujourd'hui" : `${capitale(jourSemaine(d))} ${jourBref(d)}`}</Link>
                      </td>
                      <td className="v2-gris" style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                        {j.n}
                      </td>
                      <td className="v2-gris" style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                        {n}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div className="v2-va-col">
        <section className="v2-carte v2-carte-corps" aria-labelledby="eq-ja-journee">
          <div className="v2-va-titre">
            <div>
              <h2 className="v2-h2" id="eq-ja-journee">Ta journée</h2>
              <p className="v2-va-sous">
                {rdvDuJour.length
                  ? `${pluriel(rdvDuJour.length, 'rendez-vous', 'rendez-vous')}${prochain ? ` · prochain à ${heure(prochain.debut)}` : ' · tous passés'}`
                  : "Aucun rendez-vous aujourd'hui"}
              </p>
            </div>
            <button type="button" className="v2-va-lien" onClick={() => ui.nouveauRdv({ jour: cleJour(maintenant) })}>
              Ajouter
            </button>
          </div>
          {rdvDuJour.length === 0 ? (
            <p className="v2-gris" style={{ margin: 0 }}>
              Journée libre : rien dans l&apos;agenda.
            </p>
          ) : (
            <ul className="v2-va-liste">
              {rdvDuJour.map((r: any) => (
                <li key={r.id}>
                  <span className="v2-va-heure v2-gris">{heure(r.debut)}</span>
                  <span className="v2-va-texte">
                    <span>{r.titre}</span>
                    {detailRdv(r) ? <small className="v2-gris">{detailRdv(r)}</small> : null}
                  </span>
                  <a href="#/agenda" onClick={ouvrir(r)} aria-label={`Ouvrir le rendez-vous : ${r.titre}`}>
                    <ChevronRight width={16} height={16} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="v2-carte v2-carte-corps" aria-labelledby="eq-ja-avenir">
          <div className="v2-va-titre">
            <h2 className="v2-h2" id="eq-ja-avenir">Les prochains jours</h2>
            <Link href="/agenda" className="v2-va-lien">
              Voir tout
            </Link>
          </div>
          {avenir.length === 0 ? (
            <p className="v2-gris" style={{ margin: 0 }}>
              Rien de prévu les prochains jours.
            </p>
          ) : (
            <ul className="v2-va-liste">
              {avenir.map((r: any) => (
                <li key={r.id}>
                  <span className="v2-va-texte">
                    <span>{r.titre}</span>
                    {detailRdv(r) ? <small className="v2-gris">{detailRdv(r)}</small> : null}
                  </span>
                  <span className="oc-meta">
                    {capitale(jourSemaine(r.debut))} {jourBref(r.debut)}, {heure(r.debut)}
                  </span>
                  <a href="#/agenda" onClick={ouvrir(r)} aria-label={`Ouvrir le rendez-vous : ${r.titre}`}>
                    <ChevronRight width={16} height={16} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
