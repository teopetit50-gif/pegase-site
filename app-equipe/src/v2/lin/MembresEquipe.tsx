/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Membres (06/12/2026 ; Teo : « la page équipe où
   tout ce qui touche à l'équipe »).

   Le dessin est celui de components/espace2/lin/Equipe.tsx (branche
   principale de pegase-site) : la page Settings › Members de Linear, la
   page « Équipe » d'espace2. Feuille recopiée telle quelle :
   ./linear-reglages.css (préfixe lrg-). Mêmes balises, mêmes classes ;
   seul le contenu change.

   Ce que la page d'espace2 montre, et ce que c'est ici :
     titre, recherche, filtre « Tous ▾ »     → les mêmes ; le filtre :
                                              Tous, Associés, Renforts
     « Réglages » (cerclé) · « Inviter »     → « Planning » · « Ajouter un
                                              renfort » (la fiche de la page
                                              Renforts)
     groupe « Membres N »                    → l'équipe : les associés (ceux de
                                              la fiche de mission), puis les
                                              renforts qui ne sont pas arrêtés
     Nom (« vous ») · E-mail · Rôle ·        → Nom (« vous », ou ce qu'il porte)
     Sociétés                                  · Contact · Rôle · les 7
                                              prochains jours (rendez-vous,
                                              jours sur site, absence)
     menu « ··· »                            → voir son planning, noter une
                                              absence, modifier la fiche d'un
                                              renfort
     groupe « Ce que chaque rôle permet »    → retiré du tableau (07/12/2026, voir
                                              plus bas)
   Lot 5 (06/12/2026, point 51) : le rôle de chacun dans le schéma (relation,
   construction, arbitre) s'ajoute dans la colonne Rôle, « Revoir son rôle… »
   dans le menu « ··· » ; noté dans equipe_personnes_suivi (base/035), le
   schéma du 03/12 tant qu'aucune revue n'est notée.
   07/12/2026 (Teo : « mal agencé, c'est pas une section reprise d'espace2 ») :
   les groupes « Les rôles du mois » et « Qui fait quoi dans le parcours »
   n'étaient que des lignes posées dans les colonnes des membres (« On vend »
   sous Contact, « Proposé » sous Rôle). « Qui fait quoi » est retiré : les
   étapes de chacun s'écrivent déjà sous son nom, et chaque étape a sa page
   (Parcours). « Les rôles du mois » devient une section des réglages
   d'espace2 (lrg-section : titre 15/500, description, carte à lignes), sous
   le tableau. Les colonnes du tableau se partagent la largeur
   (./membres-equipe.css) au lieu de tout laisser au nom.
   Retirés : le tri par nom (l'ordre est celui de la fiche de mission),
   « Sociétés visibles… », « Retirer de l'organisation… » (les comptes se
   gèrent dans Supabase).
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from 'react';
import { CalendarDays, CalendarOff, Check, MoreHorizontal, Pencil, Search, UserCog, X } from 'lucide-react';
import Link, { naviguer } from '../lien';
import { Menu } from './Lin';
import './lin.css';
import './linear-reglages.css';
import './membres-equipe.css';
import { useEtat } from '../../donnees/depot.js';
import { aujourdHui, cleJour } from '../../lib/dates.js';
import { MOTIFS_ABSENCE, absentLe, clePersonne, joursSuivants, joursSurSite, personnesEquipe, quiDuRdv } from '../../lib/equipe.js';
import { ROLES, roleDe } from '../../lib/equipe.js'; // lot 5 : le rôle de chacun, revu en fin de mois (point 51)
import { A_INSTALLER, FenetreSuivi, suiviPose } from '../daliro/SuiviEquipe';
import { FenetreAbsence } from '../daliro/PlanningEquipe';
import { FenetreRenfort } from '../daliro/EquipeRenforts';

const initiales = (nom: string) =>
  nom
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m.charAt(0))
    .join('');
const sansAccents = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const court = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`; // « 2 jours »

type Filtre = '' | 'associe' | 'renfort';
const FILTRES: { cle: Filtre; libelle: string }[] = [
  { cle: '', libelle: 'Tous' },
  { cle: 'associe', libelle: 'Associés' },
  { cle: 'renfort', libelle: 'Renforts' },
];

export default function MembresEquipe() {
  const etat: any = useEtat();
  const [filtre, setFiltre] = useState('');
  const [genre, setGenre] = useState<Filtre>('');
  const [fenetre, setFenetre] = useState<{ sorte: 'absence'; qui: string } | { sorte: 'renfort'; renfort: any | null } | { sorte: 'role'; qui: string; renfort: any | null; valeur: string } | null>(null);
  const rolesPoses = suiviPose(etat); // lot 5
  const auj = aujourdHui();
  const semaine = useMemo(() => joursSuivants(auj, 7), [auj]);

  const personnes = useMemo(() => personnesEquipe(etat.renforts || []), [etat.renforts]);
  /* les sept prochains jours de chacun : rendez-vous, jours sur site, absence */
  const charge = useMemo(() => {
    const m = new Map<string, { rdv: number; site: number; absence: any | null }>();
    const de = (cle: string) => {
      if (!m.has(cle)) m.set(cle, { rdv: 0, site: 0, absence: null });
      return m.get(cle)!;
    };
    const fin = semaine[semaine.length - 1];
    for (const r of etat.rdv || []) {
      if (r.supprime_le || r.annule_le || !r.debut) continue;
      const jour = cleJour(new Date(r.debut));
      const qui = quiDuRdv(r);
      if (qui && jour >= auj && jour <= fin) de(clePersonne(qui)).rdv += 1;
    }
    for (const j of joursSurSite(etat.missions || [])) for (const jour of semaine) if (j.du <= jour && (j.au || j.du) >= jour) de(j.cle).site += 1;
    for (const ab of etat.absences || []) {
      if (ab.supprime_le || ab.au < auj || ab.du > fin) continue;
      const c = de(clePersonne(ab.qui));
      if (!c.absence || ab.du < c.absence.du) c.absence = ab;
    }
    return m;
  }, [etat.rdv, etat.missions, etat.absences, semaine, auj]);

  const moi = clePersonne(etat.membre?.nom || '');
  const q = sansAccents(filtre.trim());
  const vus = personnes.filter((p) => (!genre || p.genre === genre) && (!q || [p.nom, p.role, p.detail, p.renfort?.contact].some((x) => x && sansAccents(x).includes(q))));
  const libelleFiltre = FILTRES.find((o) => o.cle === genre)?.libelle ?? 'Tous';

  /* lot 5 : le rôle de chacun dans le schéma (relation, construction, arbitre), et quand il a été revu */
  const roleTitre = (nom: string, defaut: string) => {
    const r = roleDe(etat, nom);
    if (!r) return defaut;
    return `${defaut} · ${r.libelle} : ${r.propose ? 'proposé le 03/12, à revoir au point de fin de mois' : `revu le ${court(r.le || auj)}${r.par ? ` par ${r.par}` : ''}${r.aRevoir ? ', à revoir ce mois-ci' : ''}`}`;
  };

  const resumeSemaine = (cle: string) => {
    const c = charge.get(cle);
    if (!c) return { texte: 'Libre', titre: 'Rien de prévu sur les sept prochains jours' };
    const morceaux: string[] = [];
    if (c.absence) morceaux.push(absentLe(etat.absences, cle, auj) ? `Absent jusqu'au ${court(c.absence.au)}` : `Absent dès le ${court(c.absence.du)}`);
    if (c.site) morceaux.push(pluriel(c.site, 'jour') + ' sur site');
    if (c.rdv) morceaux.push(`${c.rdv} rendez-vous`);
    const motif = c.absence ? (MOTIFS_ABSENCE as Record<string, string>)[c.absence.motif] : null;
    return { texte: morceaux.join(' · ') || 'Libre', titre: `Sept prochains jours : ${morceaux.join(', ') || 'rien de prévu'}${motif ? ` (absence : ${motif.toLowerCase()})` : ''}` };
  };

  return (
    <>
      <div className="lin lrg">
        <div className="lrg-mtete">
          <h1 className="lrg-h1">Membres</h1>
          <div className="lrg-outils">
            <div className="lrg-outils-gauche">
              <form className="lrg-recherche" role="search" onSubmit={(e) => e.preventDefault()}>
                <Search aria-hidden="true" />
                <input className="lrg-champ" type="search" placeholder="Chercher par nom, rôle ou contact" aria-label="Chercher un membre" value={filtre} onChange={(e) => setFiltre(e.target.value)} />
                {filtre ? (
                  <button type="button" className="lrg-effacer" aria-label="Effacer la recherche" onClick={() => setFiltre('')}>
                    <X aria-hidden="true" />
                  </button>
                ) : null}
              </form>
              <Menu
                bouton={(ouvert, basculer) => (
                  <button type="button" className="lrg-select lrg-filtre" aria-haspopup="menu" aria-expanded={ouvert} aria-label={`Filtrer : ${libelleFiltre}`} onClick={basculer}>
                    {libelleFiltre}
                    <svg className="lrg-chevron" viewBox="0 0 9 5" aria-hidden="true">
                      <path fill="currentColor" d="M1.915.557a.667.667 0 0 0-.943.943l2.862 2.862a.942.942 0 0 0 1.333 0L8.028 1.5a.667.667 0 0 0-.943-.943L4.5 3.14 1.915.557Z" />
                    </svg>
                  </button>
                )}
              >
                {(fermer) => (
                  <div className="lrg-menu-corps" role="menu" aria-label="Filtrer les membres">
                    <ul>
                      {FILTRES.map((o) => (
                        <li key={o.cle || 'tous'}>
                          <button
                            type="button"
                            role="menuitemradio"
                            aria-checked={genre === o.cle}
                            className="lrg-menu-item"
                            onClick={() => {
                              setGenre(o.cle);
                              fermer();
                            }}
                          >
                            {o.libelle}
                            {genre === o.cle ? <Check className="lrg-coche" aria-hidden="true" /> : null}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Menu>
            </div>
            <div className="lrg-outils-droite">
              <Link href="/equipe/planning" className="lrg-btn lrg-btn--cercle">
                <CalendarDays aria-hidden="true" /> Planning
              </Link>
              <button type="button" className="lrg-btn lrg-btn--plein" onClick={() => setFenetre({ sorte: 'renfort', renfort: null })}>
                Ajouter un renfort
              </button>
            </div>
          </div>
        </div>

        <div className="lrg-tableau eq-membres" role="table" aria-label="Les membres de l'équipe">
          <div className="lrg-entete" role="row">
            <span />
            <span className="lrg-entete-nom" role="columnheader">
              <span className="lrg-entete-btn">Nom</span>
            </span>
            <span role="columnheader">
              <span className="lrg-entete-btn">Contact</span>
            </span>
            <span role="columnheader">
              <span className="lrg-entete-btn">Rôle</span>
            </span>
            <span role="columnheader">
              <span className="lrg-entete-btn">7 prochains jours</span>
            </span>
            <span />
            <span />
          </div>

          <div className="lrg-groupe" role="row">
            <span className="lrg-groupe-nom" role="cell">
              Membres
            </span>
            <span className="lrg-groupe-n" role="cell">
              {vus.length}
            </span>
          </div>

          {!vus.length ? (
            <div className="lrg-mligne" role="row">
              <div className="lrg-vide" role="cell">
                <strong>Aucun membre trouvé</strong>
                {genre === 'renfort' && !q ? 'Aucun renfort pour l’instant : « Ajouter un renfort » ouvre sa fiche.' : 'Aucun membre ne correspond à ce filtre.'}
              </div>
            </div>
          ) : (
            vus.map((p) => {
              const estMoi = p.cle === moi;
              const contact = estMoi ? etat.compte?.email || null : p.renfort?.contact || null;
              const sem = resumeSemaine(p.cle);
              return (
                <div key={p.cle} className="lrg-mligne" role="row">
                  <div className="lrg-cel-nom" role="cell">
                    <span className="lrg-avatar" aria-hidden="true">
                      {initiales(p.nom)}
                    </span>
                    <span className="lrg-nom">
                      <span className="lrg-nom-titre">{p.nom}</span>
                      {estMoi || p.detail ? (
                        <span className="lrg-nom-sous" title={p.detail || undefined}>
                          {estMoi ? (
                            <>
                              <span className="lrg-point" aria-hidden="true" style={{ display: 'inline-block', marginRight: 4, verticalAlign: '-1px' }} />
                              vous
                            </>
                          ) : null}
                          {estMoi && p.detail ? ' · ' : ''}
                          {p.detail}
                        </span>
                      ) : null}
                    </span>
                  </div>
                  <div className="lrg-cel-email" role="cell" title={contact ?? undefined}>
                    {contact ?? '—'}
                  </div>
                  <div className="lrg-cel-role" role="cell" title={roleTitre(p.nom, p.role)}>
                    {p.genre === 'associe' ? <span className="lrg-badge">Associé</span> : p.role}
                    {roleDe(etat, p.nom) ? ` · ${roleDe(etat, p.nom)!.libelle}` : ''}
                  </div>
                  <div className="lrg-cel-soc" role="cell" title={sem.titre}>
                    {sem.texte}
                  </div>
                  <div className="lrg-cel-menu" role="cell">
                    <Menu
                      bouton={(ouvert, basculer) => (
                        <button type="button" className="lin-rond" aria-haspopup="menu" aria-expanded={ouvert} aria-label={`Gestes pour ${p.nom}`} onClick={basculer}>
                          <MoreHorizontal width={16} height={16} aria-hidden="true" />
                        </button>
                      )}
                    >
                      {(fermer) => (
                        <div className="lrg-menu-corps lrg-menu--droite" role="menu" aria-label={`Gestes pour ${p.nom}`}>
                          <ul>
                            <li>
                              <button
                                type="button"
                                role="menuitem"
                                className="lrg-menu-item"
                                onClick={() => {
                                  fermer();
                                  naviguer(`/equipe/planning${p.genre === 'renfort' ? '?type=renforts' : ''}`);
                                }}
                              >
                                <CalendarDays aria-hidden="true" /> Voir le planning
                              </button>
                            </li>
                            <li>
                              <button
                                type="button"
                                role="menuitem"
                                className="lrg-menu-item"
                                onClick={() => {
                                  fermer();
                                  setFenetre({ sorte: 'absence', qui: p.nom });
                                }}
                              >
                                <CalendarOff aria-hidden="true" /> Noter une absence…
                              </button>
                            </li>
                            <li>
                              <button
                                type="button"
                                role="menuitem"
                                className="lrg-menu-item"
                                aria-disabled={!rolesPoses || undefined}
                                title={rolesPoses ? 'Le rôle de ce mois-ci : relation, construction ou arbitre' : A_INSTALLER}
                                onClick={() => {
                                  if (!rolesPoses) return;
                                  fermer();
                                  setFenetre({ sorte: 'role', qui: p.nom, renfort: p.renfort, valeur: roleDe(etat, p.nom)?.valeur || '' });
                                }}
                              >
                                <UserCog aria-hidden="true" /> Revoir son rôle…
                              </button>
                            </li>
                            {p.renfort ? (
                              <li>
                                <button
                                  type="button"
                                  role="menuitem"
                                  className="lrg-menu-item"
                                  onClick={() => {
                                    fermer();
                                    setFenetre({ sorte: 'renfort', renfort: p.renfort });
                                  }}
                                >
                                  <Pencil aria-hidden="true" /> Modifier sa fiche…
                                </button>
                              </li>
                            ) : null}
                          </ul>
                        </div>
                      )}
                    </Menu>
                  </div>
                </div>
              );
            })
          )}

        </div>

        {/* lot 5 (point 51) : deux équipes et un arbitre, revus au point de fin de mois. Une section des réglages
            d'espace2 (Settings › Preferences de Linear) : titre, description, carte à lignes. */}
        <section className="lrg-section eq-membres-roles" aria-labelledby="eq-membres-roles">
          <div className="lrg-section-tete">
            <h3 id="eq-membres-roles" className="lrg-h3">
              Les rôles du mois
            </h3>
            <p className="lrg-section-desc">Deux équipes et un arbitre, revus au point de fin de mois. « Revoir son rôle… » dans le menu d&apos;un membre.</p>
          </div>
          <ul className="lrg-carte">
            {ROLES.map((r) => {
              const qui = personnes.map((p) => ({ p, role: roleDe(etat, p.nom) })).filter((x) => x.role?.valeur === r.cle);
              const revus = qui.filter((x) => !x.role!.propose);
              const dernier = revus.map((x) => x.role!.le || '').sort().pop();
              const tousRevus = qui.length > 0 && revus.length === qui.length;
              return (
                <li key={r.cle} className="lrg-ligne">
                  <div className="lrg-ligne-texte">
                    <span className="lrg-libelle">{r.libelle}</span>
                    <span className="lrg-aide">{r.aide}</span>
                  </div>
                  <div className="lrg-ligne-droite eq-membres-roles-droite">
                    {qui.length ? (
                      qui.map((x) => (
                        <span key={x.p.cle} className="eq-membres-qui">
                          <span className="lrg-avatar" aria-hidden="true">
                            {initiales(x.p.nom)}
                          </span>
                          {x.p.nom}
                        </span>
                      ))
                    ) : (
                      <span className="lrg-aide">Personne ce mois-ci</span>
                    )}
                    {qui.length ? (
                      <span className="lrg-badge" title={tousRevus ? `Revu le ${court(dernier || auj)}` : 'Proposé le 3 décembre, à revoir au point de fin de mois'}>
                        {tousRevus ? `Revu le ${court(dernier || auj)}` : 'Proposé le 3 déc.'}
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      {fenetre?.sorte === 'absence' ? <FenetreAbsence absence={null} brouillon={{ qui: fenetre.qui }} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'renfort' ? <FenetreRenfort renfort={fenetre.renfort} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'role' ? <FenetreSuivi sorte="role" qui={fenetre.qui} renfort={fenetre.renfort} valeur={fenetre.valeur} fermer={() => setFenetre(null)} /> : null}
    </>
  );
}
