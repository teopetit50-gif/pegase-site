/* eslint-disable @typescript-eslint/no-explicit-any -- la page lit l'état de l'app (src/donnees/depot.js) : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Membres, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Le dessin reprend les pièces de la référence, comme la page Renforts
   (./Renforts.tsx) : la carte et son en-tête, la recherche, le groupe de
   bascules, le tableau « At-risk deals » (une pile sous 1024 px, une
   grille au-delà), l'avatar, les badges, le menu « ⋮ » d'une ligne, puis
   une seconde carte pour les rôles du mois. Tout ce que faisait la page
   d'avant (src/v2/lin/MembresEquipe.tsx) reste, avec la même logique :

     l'équipe : les associés (ceux de la fiche de mission), puis les
       renforts qui ne sont pas arrêtés ; la recherche (nom, rôle,
       contact) et le filtre Tous, Associés, Renforts ;
     Nom (« vous », ou ce qu'il porte) · Contact · Rôle (et le rôle du
       mois : relation, construction, arbitre) · les sept prochains jours
       (rendez-vous, jours sur site, absence) ;
     le menu d'une ligne : voir son planning, noter une absence, revoir
       son rôle (lot 5, point 51), modifier la fiche d'un renfort ;
     « Planning » et « Ajouter un renfort » en tête ;
     « Les rôles du mois » : deux équipes et un arbitre, revus au point de
       fin de mois.
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState, type CSSProperties } from 'react';
import { CalendarDays, CalendarOff, EllipsisVertical, Pencil, UserCog, UserPlus, Users, X } from 'lucide-react';
import { naviguer } from '../../lien';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, Recherche, TABLEAU, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx } from '../ui';
import { Deroulant } from '../menus';
import { Bascule, Bascules, I, Page, Tableau, Vide } from '../blocs';
import { FenetreRenfortEfferd, FenetreSuiviEfferd, type LigneRenfort } from './Renforts';
import { FenetreAbsenceEfferd } from './Planning';
import { useEtat } from '../../../donnees/depot.js';
import { aujourdHui, cleJour } from '../../../lib/dates.js';
import { MOTIFS_ABSENCE, ROLES, absentLe, clePersonne, joursSuivants, joursSurSite, personnesEquipe, quiDuRdv, roleDe } from '../../../lib/equipe.js';
import { A_INSTALLER, suiviPose } from '../../daliro/SuiviEquipe';

const sansAccents = (x: string) => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const court = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`; // « 2 jours »

type Filtre = '' | 'associe' | 'renfort';
const FILTRES: { cle: Filtre; libelle: string }[] = [
  { cle: '', libelle: 'Tous' },
  { cle: 'associe', libelle: 'Associés' },
  { cle: 'renfort', libelle: 'Renforts' },
];
type Personne = { cle: string; nom: string; genre: 'associe' | 'renfort'; role: string; detail: string; renfort: LigneRenfort | null };
type Fenetre = { sorte: 'absence'; qui: string } | { sorte: 'renfort'; renfort: LigneRenfort | null } | { sorte: 'role'; qui: string; renfort: LigneRenfort | null; valeur: string } | null;

/* la grille des rangées au-delà de 1024 px : nom, contact, rôle, sept prochains jours, menu */
const GRILLE: CSSProperties = { gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1.1fr) minmax(0,1.2fr) minmax(0,1.2fr) 2rem' };

export function MembresEfferd() {
  const etat: any = useEtat();
  const [filtre, setFiltre] = useState('');
  const [genre, setGenre] = useState<Filtre>('');
  const [fenetre, setFenetre] = useState<Fenetre>(null);
  const rolesPoses = suiviPose(etat); // lot 5
  const auj = aujourdHui();
  const semaine = useMemo(() => joursSuivants(auj, 7) as string[], [auj]);

  const personnes = useMemo(() => personnesEquipe(etat.renforts || []) as Personne[], [etat.renforts]);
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
  const comptes = { '': personnes.length, associe: personnes.filter((p) => p.genre === 'associe').length, renfort: personnes.filter((p) => p.genre === 'renfort').length };

  /* lot 5 : le rôle de chacun dans le schéma (relation, construction, arbitre), et quand il a été revu */
  const roleTitre = (nom: string, defaut: string) => {
    const r = roleDe(etat, nom);
    if (!r) return defaut;
    return `${defaut} · ${r.libelle} : ${r.propose ? 'proposé le 03/12, à revoir au point de fin de mois' : `revu le ${court(r.le || auj)}${r.par ? ` par ${r.par}` : ''}${r.aRevoir ? ', à revoir ce mois-ci' : ''}`}`;
  };

  const resumeSemaine = (cle: string) => {
    const c = charge.get(cle);
    if (!c) return { texte: 'Libre', titre: 'Rien de prévu sur les sept prochains jours', absent: false };
    const morceaux: string[] = [];
    if (c.absence) morceaux.push(absentLe(etat.absences, cle, auj) ? `Absent jusqu'au ${court(c.absence.au)}` : `Absent dès le ${court(c.absence.du)}`);
    if (c.site) morceaux.push(pluriel(c.site, 'jour') + ' sur site');
    if (c.rdv) morceaux.push(`${c.rdv} rendez-vous`);
    const motif = c.absence ? (MOTIFS_ABSENCE as Record<string, string>)[c.absence.motif] : null;
    return { texte: morceaux.join(' · ') || 'Libre', titre: `Sept prochains jours : ${morceaux.join(', ') || 'rien de prévu'}${motif ? ` (absence : ${motif.toLowerCase()})` : ''}`, absent: Boolean(c.absence) };
  };

  return (
    <Page titre="Membres">
      <Carte className="min-w-0 shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Membres
              <Indice libelle="À propos des membres" texte="L'équipe : les associés de la fiche de mission, puis les renforts qui ne sont pas arrêtés. Le menu d'une ligne note une absence ou revoit le rôle du mois." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs tabular-nums">
              {pluriel(vus.length, 'membre')}
              {vus.length !== personnes.length ? ` sur ${personnes.length}` : ''}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <Bouton href="/equipe/planning" variante="outline" taille="sm">
              <CalendarDays {...I} data-icon="inline-start" />
              Planning
            </Bouton>
            <Bouton variante="outline" taille="sm" onClick={() => setFenetre({ sorte: 'renfort', renfort: null })}>
              <UserPlus {...I} data-icon="inline-start" />
              Ajouter un renfort
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
            <Recherche valeur={filtre} changer={setFiltre} libelle="Chercher un membre" indication="Nom, rôle ou contact" className="max-w-xs" />
            <Bascules libelle="Membres montrés">
              {FILTRES.map((o) => (
                <Bascule key={o.cle || 'tous'} actif={genre === o.cle} libelle={o.libelle} onClick={() => setGenre(o.cle)}>
                  {o.libelle}
                  <span className="text-muted-foreground text-xs tabular-nums">{comptes[o.cle]}</span>
                </Bascule>
              ))}
            </Bascules>
            {filtre ? (
              <Bouton variante="ghost" taille="default" className="text-muted-foreground" onClick={() => setFiltre('')}>
                Effacer le filtre
                <X {...I} data-icon="inline-end" />
              </Bouton>
            ) : null}
          </div>

          {!vus.length ? (
            <Vide icone={<Users {...I} />} titre="Aucun membre trouvé">
              {genre === 'renfort' && !q ? 'Aucun renfort pour l’instant : « Ajouter un renfort » ouvre sa fiche.' : 'Aucun membre ne correspond à ce filtre.'}
            </Vide>
          ) : (
            <Tableau libelle="Les membres de l'équipe" grille={GRILLE} colonnes={['Nom', 'Contact', 'Rôle', '7 prochains jours', '']}>
              {vus.map((p) => {
                const estMoi = p.cle === moi;
                const contact = estMoi ? etat.compte?.email || null : p.renfort?.contact || null;
                const sem = resumeSemaine(p.cle);
                const roleMois = roleDe(etat, p.nom);
                const nom = (
                  <span className="flex min-w-0 items-center gap-3">
                    <Avatar nom={p.nom} />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate font-medium">{p.nom}</span>
                      {estMoi || p.detail ? (
                        <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs" title={p.detail || undefined}>
                          {estMoi ? (
                            <>
                              <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                              vous
                              {p.detail ? ' · ' : ''}
                            </>
                          ) : null}
                          <span className="truncate">{p.detail}</span>
                        </span>
                      ) : null}
                    </span>
                  </span>
                );
                const role = (
                  <span className="flex min-w-0 items-center gap-1.5 text-xs" title={roleTitre(p.nom, p.role)}>
                    {p.genre === 'associe' ? <Badge couleur="neutre">Associé</Badge> : <span className="truncate">{p.role}</span>}
                    {roleMois ? <span className="truncate text-muted-foreground">{`· ${roleMois.libelle}`}</span> : null}
                  </span>
                );
                const semaineTexte = (
                  <span className={cx('truncate text-xs', sem.absent ? 'text-red-500' : sem.texte === 'Libre' && 'text-muted-foreground')} title={sem.titre}>
                    {sem.texte}
                  </span>
                );
                const menu = (
                  <Deroulant
                    libelle={`Gestes pour ${p.nom}`}
                    titre={`Gestes pour ${p.nom}`}
                    variante="ghost"
                    taille="icon-sm"
                    className="text-muted-foreground"
                    placement="bottom end"
                    declencheur={<EllipsisVertical {...I} />}
                    sections={[
                      {
                        id: 'gestes',
                        elements: [
                          { id: 'planning', texte: 'Voir le planning', icone: <CalendarDays {...I} />, faire: () => naviguer(`/equipe/planning${p.genre === 'renfort' ? '?type=renforts' : ''}`) },
                          { id: 'absence', texte: 'Noter une absence…', icone: <CalendarOff {...I} />, faire: () => setFenetre({ sorte: 'absence', qui: p.nom }) },
                          {
                            id: 'role',
                            texte: rolesPoses ? 'Revoir son rôle…' : `Revoir son rôle… (${A_INSTALLER.toLowerCase()})`,
                            icone: <UserCog {...I} />,
                            desactive: !rolesPoses,
                            faire: () => setFenetre({ sorte: 'role', qui: p.nom, renfort: p.renfort, valeur: roleMois?.valeur || '' }),
                          },
                          ...(p.renfort ? [{ id: 'fiche', texte: 'Modifier sa fiche…', icone: <Pencil {...I} />, faire: () => setFenetre({ sorte: 'renfort', renfort: p.renfort }) }] : []),
                        ],
                      },
                    ]}
                  />
                );
                return (
                  <div key={p.cle} role="row" className={TABLEAU_RANGEE}>
                    <div className={TABLEAU_PILE}>
                      <div className="flex items-center justify-between gap-3">
                        {nom}
                        {menu}
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Rôle</span>
                        {role}
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Contact</span>
                        <span className="truncate text-xs">{contact ?? '—'}</span>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">7 prochains jours</span>
                        {semaineTexte}
                      </div>
                    </div>
                    <div className={TABLEAU_LIGNE} style={GRILLE}>
                      <span role="cell" className="min-w-0">
                        {nom}
                      </span>
                      <span role="cell" className={cx('truncate text-xs', !contact && 'text-muted-foreground')} title={contact ?? undefined}>
                        {contact ?? '—'}
                      </span>
                      <span role="cell" className="min-w-0">
                        {role}
                      </span>
                      <span role="cell" className="min-w-0">
                        {semaineTexte}
                      </span>
                      <span role="cell" className="flex justify-end">
                        {menu}
                      </span>
                    </div>
                  </div>
                );
              })}
            </Tableau>
          )}
        </CarteContenu>
      </Carte>

      {/* lot 5 (point 51) : deux équipes et un arbitre, revus au point de fin de mois */}
      <Carte className="min-w-0 shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre id="membres-roles">Les rôles du mois</CarteTitre>
            <span className="text-muted-foreground text-xs">Deux équipes et un arbitre, revus au point de fin de mois. « Revoir son rôle… » dans le menu d&apos;un membre.</span>
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <ul className={TABLEAU} aria-labelledby="membres-roles">
            {ROLES.map((r) => {
              const qui = personnes.map((p) => ({ p, role: roleDe(etat, p.nom) })).filter((x) => x.role?.valeur === r.cle);
              const revus = qui.filter((x) => !x.role!.propose);
              const dernier = revus.map((x) => x.role!.le || '').sort().pop();
              const tousRevus = qui.length > 0 && revus.length === qui.length;
              return (
                <li key={r.cle} className={cx(TABLEAU_RANGEE, 'flex flex-wrap items-center justify-between gap-3 px-3 py-3')}>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-medium text-sm">{r.libelle}</span>
                    <span className="text-muted-foreground text-xs">{r.aide}</span>
                  </span>
                  <span className="flex flex-wrap items-center gap-3">
                    {qui.length ? (
                      qui.map((x) => (
                        <span key={x.p.cle} className="flex items-center gap-2 text-sm">
                          <Avatar nom={x.p.nom} className="size-5" />
                          {x.p.nom}
                        </span>
                      ))
                    ) : (
                      <span className="text-muted-foreground text-xs">Personne ce mois-ci</span>
                    )}
                    {qui.length ? (
                      <Badge couleur="contour" titre={tousRevus ? `Revu le ${court(dernier || auj)}` : 'Proposé le 3 décembre, à revoir au point de fin de mois'}>
                        {tousRevus ? `Revu le ${court(dernier || auj)}` : 'Proposé le 3 déc.'}
                      </Badge>
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ul>
        </CarteContenu>
      </Carte>

      {fenetre?.sorte === 'absence' ? <FenetreAbsenceEfferd absence={null} brouillon={{ qui: fenetre.qui }} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'renfort' ? <FenetreRenfortEfferd renfort={fenetre.renfort} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'role' ? <FenetreSuiviEfferd sorte="role" qui={fenetre.qui} renfort={fenetre.renfort} valeur={fenetre.valeur} fermer={() => setFenetre(null)} /> : null}
    </Page>
  );
}

export default MembresEfferd;
