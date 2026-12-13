/* eslint-disable @typescript-eslint/no-explicit-any -- la fiche lit le renfort et ses missions dans l'état de l'app (src/donnees/depot.js) et src/lib : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Renforts › la fiche d'un renfort (#/equipe/renforts/<id>), sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Le cadre est celui de la fiche d'un groupe (./FicheGroupe.tsx) : le fil d'Ariane et les actions en tête, une
   colonne de cartes, les propriétés à droite (la pile « libellé · valeur » du tableau de la référence). Tout ce que
   faisait la fiche d'avant (src/v2/daliro/FicheRenfort.tsx, lot 5 du 06/12/2026, points 80, 81 et 83) reste :
     l'état (en mission, mission prévue, rien de prévu, collaboration arrêtée), le profil, la zone, le niveau ;
     un doute noté (et « Arrêter la collaboration », la règle du point 83), l'arrêt, les missions faites sans avis ;
     les tests (un clic : « Noter un test ») ; les missions à venir (vers les audits sur site) et faites (un clic :
     « Noter l'avis après la mission ») ; l'activité (tests, avis, arrêt et rôle notés) ;
     les propriétés (statut, profil, niveau, qui le forme, tarif), le contact, son planning ;
     Appeler · Modifier la fiche · Copier le lien. Sans la table du suivi, les gestes disent « à installer ».
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState, type ReactNode } from 'react';
import { CalendarDays, Circle, CircleAlert, CircleCheck, CircleDot, CircleX, Link as IconeLien, Pencil, Phone, UserX, type LucideIcon } from 'lucide-react';
import Link from '../../lien';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, TABLEAU, TABLEAU_RANGEE, cx, type TeinteBadge } from '../ui';
import { Alerte, FilAriane, I, Page, Vide } from '../blocs';
import { BoutonA, Propriete, Replier } from './Fiche';
import { FenetreRenfortEfferd, FenetreSuiviEfferd, type LigneRenfort } from './Renforts';
import { useEtat } from '../../../donnees/depot.js';
import { copier } from '../../../coquille/Communs.jsx';
import { aujourdHui, jourCourt } from '../../../lib/dates.js';
import { NIVEAUX, PROFILS, STATUTS_RENFORT, finMission } from '../../../lib/missions-audit.js';
import { AVIS_MISSION, DIT_ROLE, RESULTATS_TEST, TESTS_RENFORT, missionsDuRenfort, suiviRenfort } from '../../../lib/equipe.js';
import { A_INSTALLER, suiviPose } from '../../daliro/SuiviEquipe';

type Etat = 'fait' | 'cours' | 'afaire' | 'tri' | 'annule';
/* les icônes d'état restent grises, comme sur la fiche d'avant (pas de couleur d'état) */
const ICONE: Record<Etat, LucideIcon> = { fait: CircleCheck, cours: CircleDot, afaire: Circle, tri: CircleAlert, annule: CircleX };
const TEINTE_ETAT: Record<Etat, TeinteBadge> = { fait: 'neutre', cours: 'ambre', afaire: 'neutre', tri: 'rouge', annule: 'contour' };
const TEINTE_RENFORT: Record<string, TeinteBadge> = { piste: 'neutre', accueilli: 'neutre', actif: 'emeraude', arrete: 'contour' };
const jour = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
const euros = (n: number) => `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n)} € / jour`;
const telephone = (x: string | null) => (x && /^[+\d][\d\s.()-]{7,}$/.test(x.trim()) ? x.replace(/[^\d+]/g, '') : null);
const LIGNE = 'flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';

function IconeEtat({ etat }: { etat: Etat }) {
  const C = ICONE[etat];
  return <C {...I} className="size-4 shrink-0 text-muted-foreground" />;
}

/* une carte de la colonne : son titre, un compte, le bouton qui la replie */
function Bloc({ titre, compte, children }: { titre: string; compte: string; children: ReactNode }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          {titre}
          <span className="text-muted-foreground text-xs tabular-nums">{compte}</span>
        </CarteTitre>
        <Replier ouvert={ouvert} basculer={() => setOuvert((o) => !o)} nom={titre.toLowerCase()} />
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="px-2">
          <ul className={TABLEAU} aria-label={titre}>
            {children}
          </ul>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

type Fenetre = { sorte: 'fiche' } | { sorte: 'test'; cle: string } | { sorte: 'avis'; mission: { id: string; libelle: string } } | { sorte: 'arret' } | null;

export function FicheRenfortEfferd({ id }: { id: string }) {
  const etat: any = useEtat();
  const [fenetre, setFenetre] = useState<Fenetre>(null);
  const auj = aujourdHui();
  const pose = suiviPose(etat);
  const renfort: LigneRenfort | null = (etat.renforts || []).find((r: LigneRenfort) => r.id === id && !r.supprime_le) || null;
  const clients = useMemo(() => new Map<string, any>((etat.clients || []).map((c: any) => [c.id, c])), [etat.clients]);
  const missions = useMemo(() => missionsDuRenfort(etat.missions || [], renfort).filter((m: any) => clients.has(m.client_id)), [etat.missions, renfort, clients]);
  const suivi = useMemo(() => suiviRenfort(etat, renfort), [etat, renfort]);
  const lien = `/equipe/renforts/${id}`;

  if (!renfort)
    return (
      <Page titre="Renfort introuvable">
        <FilAriane elements={[{ texte: 'Renforts', href: '/equipe' }, { texte: 'Introuvable' }]} />
        <Vide
          icone={<UserX {...I} />}
          titre="Renfort introuvable"
          action={
            <Bouton href="/equipe" variante="outline" taille="sm">
              Revenir aux renforts
            </Bouton>
          }
        >
          Ce renfort n&apos;existe pas, ou sa fiche est à la corbeille.
        </Vide>
      </Page>
    );

  const fin = (m: any) => finMission(m) ?? m.debut;
  const aVenir = missions.filter((m: any) => !m.debut || fin(m) >= auj);
  const faites = missions.filter((m: any) => m.debut && fin(m) < auj);
  const enCours = aVenir.filter((m: any) => m.debut && m.debut <= auj);
  const arrete = renfort.statut === 'arrete' || Boolean(suivi.arret);
  const etatR: Etat = arrete ? 'annule' : enCours.length ? 'cours' : aVenir.length ? 'afaire' : 'fait';
  const libelleEtat = arrete ? 'Collaboration arrêtée' : enCours.length ? 'En mission aujourd’hui' : aVenir.length ? 'Mission prévue' : 'Rien de prévu';
  const profil = (PROFILS as Record<string, string>)[renfort.profil] || renfort.profil;
  const nomClient = (m: any) => clients.get(m.client_id)?.nom || 'Client';
  const libelleMission = (m: any) => `${nomClient(m)}${m.debut ? `, ${jour(m.debut)}` : ''}`;
  const doute = suivi.doute;
  const douteOuvert = doute && !arrete;
  const avisNotes = faites.filter((m: any) => suivi.avis.has(m.id)).length;
  const testsPasses = suivi.tests.filter((t: any) => t.dernier).length;
  const tel = telephone(renfort.contact || null);
  const geste = (faire: () => void) => (pose ? faire : undefined);
  const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

  const rangeeMission = (m: any, faite: boolean) => {
    const avis = suivi.avis.get(m.id);
    const role = m.auditeurs.find((a: any) => a.renfort_id === renfort.id || a.nom === renfort.nom)?.role;
    const etatM: Etat = faite ? (avis?.valeur === 'doute' ? 'tri' : 'fait') : m.debut && m.debut <= auj ? 'cours' : 'afaire';
    const corps = (
      <>
        <IconeEtat etat={etatM} />
        <span className="min-w-0 flex-1 truncate">
          <span className="font-medium">{`Audit sur site · ${nomClient(m)}`}</span>
          <span className="text-muted-foreground">
            {' '}
            {m.lieu ? `· ${m.lieu} ` : ''}· {m.jours} jour{m.jours > 1 ? 's' : ''}
            {role === 'constructeur' ? ' · constructeur du binôme' : ''}
            {faite ? ` · ${avis ? `avis : ${(AVIS_MISSION as Record<string, string>)[avis.valeur].toLowerCase()}` : 'avis à noter'}` : ''}
          </span>
        </span>
        <span className="shrink-0 text-muted-foreground text-xs">{m.debut ? (m.jours > 1 ? `${jour(m.debut)} → ${jour(fin(m))}` : jour(m.debut)) : 'à dater'}</span>
      </>
    );
    return (
      <li key={m.id} className={TABLEAU_RANGEE}>
        {faite ? (
          <button
            type="button"
            className={cx(LIGNE, 'cursor-pointer hover:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-50')}
            disabled={!pose}
            title={pose ? (avis ? 'Noter un nouvel avis sur cette mission' : "Noter l'avis après cette mission") : A_INSTALLER}
            onClick={geste(() => setFenetre({ sorte: 'avis', mission: { id: m.id, libelle: libelleMission(m) } }))}
          >
            {corps}
          </button>
        ) : (
          <Link className={cx(LIGNE, 'hover:bg-muted/50')} href="/audits" title="Voir la mission dans les audits sur site">
            {corps}
          </Link>
        )}
      </li>
    );
  };

  const evenement = (l: any): { icone: LucideIcon; qui: string; texte: string } => {
    const qui = l.par || 'L’équipe';
    if (l.sorte === 'test') {
      const t = TESTS_RENFORT.find((x) => x.cle === l.cle);
      return { icone: l.valeur === 'reussi' ? CircleCheck : CircleAlert, qui, texte: `a noté « ${t?.libelle ?? 'test'} » : ${((RESULTATS_TEST as Record<string, string>)[l.valeur] || '').toLowerCase()}` };
    }
    if (l.sorte === 'avis') {
      const m = missions.find((x: any) => x.id === l.mission_id);
      return { icone: l.valeur === 'doute' ? CircleAlert : CircleCheck, qui, texte: `a noté ${l.valeur === 'doute' ? 'un doute' : 'sa confiance'} après la mission${m ? ` chez ${nomClient(m)}` : ''}` };
    }
    if (l.sorte === 'arret') return { icone: CircleX, qui, texte: 'a arrêté la collaboration' };
    return { icone: Circle, qui, texte: `a revu son rôle : ${(DIT_ROLE as Record<string, string>)[l.valeur] || l.valeur}` };
  };

  return (
    <Page titre={renfort.nom}>
      <header className="flex shrink-0 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <FilAriane elements={[{ texte: 'Renforts', href: '/equipe' }, { texte: renfort.nom }]} />
          <span className="hidden min-w-0 truncate text-muted-foreground text-xs sm:inline">{[profil, renfort.zone].filter(Boolean).join(' · ')}</span>
          <span className="flex-1" />
          {tel ? (
            <BoutonA href={`tel:${tel}`} taille="xs" titre={`Appeler ${renfort.nom}`}>
              <Phone {...I} data-icon="inline-start" />
              Appeler
            </BoutonA>
          ) : null}
          {douteOuvert ? (
            <Bouton variante="outline" taille="xs" disabled={!pose} title={pose ? 'Un doute est noté : la méthode arrête la collaboration (point 83)' : A_INSTALLER} onClick={geste(() => setFenetre({ sorte: 'arret' }))}>
              <CircleX {...I} data-icon="inline-start" />
              Arrêter la collaboration
            </Bouton>
          ) : null}
          <Bouton variante="outline" taille="xs" onClick={() => setFenetre({ sorte: 'fiche' })}>
            <Pencil {...I} data-icon="inline-start" />
            Modifier la fiche
          </Bouton>
          <Bouton variante="ghost" taille="icon-sm" className="text-muted-foreground" aria-label="Copier le lien" title="Copier le lien" onClick={() => copier(`${window.location.href.split('#')[0]}#${lien}`)}>
            <IconeLien {...I} />
          </Bouton>
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <Carte>
            <CarteEntete>
              <CarteTitre>Maintenant</CarteTitre>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge couleur={TEINTE_ETAT[etatR]}>{libelleEtat}</Badge>
                <Badge couleur="contour">{pluriel(missions.length, 'mission')}</Badge>
              </div>
            </CarteEntete>
            <CarteContenu className="flex flex-col gap-3 text-sm">
              <p>
                {profil}
                {renfort.zone ? `, ${renfort.zone}` : ''}. {pluriel(missions.length, 'mission')} d&apos;audit : {faites.length} faite{faites.length > 1 ? 's' : ''}, {aVenir.length} à venir
                {enCours.length ? `, dont ${enCours.length} en cours aujourd'hui` : ''}. {(NIVEAUX as Record<string, string>)[renfort.niveau] || ''}
                {renfort.niveau ? '.' : ''}
              </p>
              {douteOuvert ? (
                <Alerte rouge titre={`Un doute est noté le ${doute.le ? jourCourt(doute.le).toLowerCase() : '—'}${doute.par ? ` par ${doute.par}` : ''}.`}>
                  « {String(doute.note || '').replace(/[.!?…\s]+$/, '')} ». La méthode arrête la collaboration dès qu&apos;un doute est noté (point 83) : « Arrêter la collaboration », en haut.
                </Alerte>
              ) : arrete ? (
                <p className="text-muted-foreground">
                  Collaboration arrêtée{suivi.arret?.le ? ` le ${jourCourt(suivi.arret.le).toLowerCase()}` : ''}
                  {suivi.arret?.par ? ` par ${suivi.arret.par}` : ''}.
                </p>
              ) : faites.length && avisNotes < faites.length ? (
                <p className="text-muted-foreground">
                  {faites.length - avisNotes} mission{faites.length - avisNotes > 1 ? 's' : ''} faite{faites.length - avisNotes > 1 ? 's' : ''} sans avis : un clic sur la mission pour le noter.
                </p>
              ) : null}
              {!pose ? <p className="text-muted-foreground">Tests, avis et arrêt : {A_INSTALLER.toLowerCase()}.</p> : null}
            </CarteContenu>
          </Carte>

          <Bloc titre="Les tests" compte={`${testsPasses}/${suivi.tests.length}`}>
            {suivi.tests.map((t: any) => {
              const d = t.dernier;
              const etatT: Etat = !d ? 'afaire' : d.valeur === 'reussi' ? 'fait' : 'tri';
              const pourLui = t.profil === renfort.profil;
              return (
                <li key={t.cle} className={TABLEAU_RANGEE}>
                  <button type="button" className={cx(LIGNE, 'cursor-pointer hover:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-50')} disabled={!pose} title={pose ? t.aide : A_INSTALLER} onClick={geste(() => setFenetre({ sorte: 'test', cle: t.cle }))}>
                    <IconeEtat etat={etatT} />
                    <span className="min-w-0 flex-1 truncate">
                      <span className="font-medium">{t.libelle}</span>
                      <span className="text-muted-foreground">
                        {' '}
                        · {d ? `${((RESULTATS_TEST as Record<string, string>)[d.valeur] || '').toLowerCase()}${d.note ? ` : ${d.note}` : ''}` : 'pas encore passé'}
                        {pourLui ? ` · le test du profil ${String(profil).toLowerCase()}` : ''}
                      </span>
                    </span>
                    <span className="shrink-0 text-muted-foreground text-xs">{d?.le ? jour(d.le) : ''}</span>
                  </button>
                </li>
              );
            })}
          </Bloc>
          <Bloc titre="Missions à venir" compte={String(aVenir.length)}>
            {aVenir.length ? aVenir.map((m: any) => rangeeMission(m, false)) : <li className="px-3 py-2.5 text-muted-foreground text-sm">Aucune mission prévue.</li>}
          </Bloc>
          <Bloc titre="Missions faites" compte={faites.length ? `${avisNotes}/${faites.length}` : '0'}>
            {faites.length ? [...faites].reverse().map((m: any) => rangeeMission(m, true)) : <li className="px-3 py-2.5 text-muted-foreground text-sm">Aucune mission faite pour l&apos;instant.</li>}
          </Bloc>

          <Carte>
            <CarteEntete>
              <CarteTitre>Activité</CarteTitre>
            </CarteEntete>
            <CarteContenu className="px-2">
              <ul className={TABLEAU} aria-label="Activité">
                {suivi.evenements.length ? (
                  suivi.evenements.slice(0, 12).map((l: any) => {
                    const e = evenement(l);
                    const C = e.icone;
                    return (
                      <li key={l.id} className={cx(TABLEAU_RANGEE, 'flex items-start gap-3 px-3 py-2.5 text-sm')}>
                        <C {...I} className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span className="min-w-0 flex-1">
                          <span className="font-medium">{e.qui}</span>{' '}
                          <span className="text-muted-foreground">
                            {e.texte}
                            {l.note ? ` : « ${l.note} »` : ''}
                          </span>
                          {l.le ? <span className="text-muted-foreground text-xs">{` · ${jourCourt(l.le)}`}</span> : null}
                        </span>
                      </li>
                    );
                  })
                ) : (
                  <li className="px-3 py-2.5 text-muted-foreground text-sm">Aucun test ni avis noté pour l&apos;instant.</li>
                )}
              </ul>
            </CarteContenu>
          </Carte>
        </div>

        <aside aria-label="Propriétés du renfort" className="flex min-w-0 flex-col gap-4">
          <Carte>
            <CarteEntete>
              <CarteTitre>Propriétés</CarteTitre>
            </CarteEntete>
            <CarteContenu className="px-2">
              <dl className={TABLEAU}>
                <Propriete libelle="Statut">
                  <Badge couleur={TEINTE_RENFORT[renfort.statut] ?? 'neutre'}>{(STATUTS_RENFORT as Record<string, string>)[renfort.statut] || 'Piste'}</Badge>
                </Propriete>
                <Propriete libelle="Profil">
                  <span className="truncate">{profil}</span>
                </Propriete>
                <Propriete libelle="Niveau" vide={!renfort.niveau}>
                  <span className="truncate">{(NIVEAUX as Record<string, string>)[renfort.niveau] || 'Niveau inconnu'}</span>
                </Propriete>
                <Propriete libelle="Formé par" vide={!renfort.forme_par}>
                  {renfort.forme_par ? <Avatar nom={renfort.forme_par} className="size-5" /> : null}
                  <span className="truncate">{renfort.forme_par || 'Personne pour le former'}</span>
                </Propriete>
                <Propriete libelle="Tarif" vide={!renfort.tarif_jour}>
                  <span className="truncate tabular-nums">{renfort.tarif_jour ? euros(Number(renfort.tarif_jour)) : 'Tarif inconnu'}</span>
                </Propriete>
              </dl>
            </CarteContenu>
          </Carte>
          <Carte>
            <CarteEntete>
              <CarteTitre>Contact</CarteTitre>
            </CarteEntete>
            <CarteContenu className="px-2">
              <dl className={TABLEAU}>
                <Propriete libelle="Contact" vide={!renfort.contact}>
                  <span className="truncate">{renfort.contact || 'Contact inconnu'}</span>
                </Propriete>
                <Propriete libelle="Planning">
                  <Link href="/equipe/planning?type=renforts" className="flex items-center gap-1.5 underline-offset-4 hover:underline">
                    <CalendarDays {...I} className="size-4 text-muted-foreground" />
                    Son planning
                  </Link>
                </Propriete>
              </dl>
            </CarteContenu>
          </Carte>
        </aside>
      </div>

      {fenetre?.sorte === 'fiche' ? <FenetreRenfortEfferd renfort={renfort} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'test' ? <FenetreSuiviEfferd sorte="test" qui={renfort.nom} renfort={renfort} cle={fenetre.cle} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'avis' ? <FenetreSuiviEfferd sorte="avis" qui={renfort.nom} renfort={renfort} mission={fenetre.mission} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'arret' ? <FenetreSuiviEfferd sorte="arret" qui={renfort.nom} renfort={renfort} fermer={() => setFenetre(null)} /> : null}
    </Page>
  );
}

export default FicheRenfortEfferd;
