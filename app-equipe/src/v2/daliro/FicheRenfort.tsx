/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Renforts › la fiche d'un renfort (#/equipe/renforts/<id>), lot 5 du 06/12/2026
   (points 80, 81 et 83 : le profil, les tests, l'avis après chaque mission, l'arrêt sur un doute).

   Le dessin est celui de components/espace2/daliro/FicheIntervenant.tsx (origin/main de pegase-site) : la fiche d'un
   intervenant de Daliro, sur la page d'un ticket Linear (./dal-ticket.css, recopiée telle quelle) : fil « Équipes ›
   nom » et actions en tête, titre, pilules, description, blocs repliables de rangées, activité, propriétés à droite.
   Pourquoi elle : c'est la fiche d'une personne de terrain d'espace 2, ouverte depuis la liste des Équipes (Linear,
   Initiatives) que la page Renforts recopie déjà. Seul le contenu change :
     passages à venir / faits      → missions à venir / faites (equipe_missions_audit), l'avis noté sous chacune
     chantiers                     → les tests : le centimètre, la demi-journée
     réponses reçues (activité)    → tests, avis, arrêt et rôle notés (equipe_personnes_suivi, base/035)
     propriétés : état, sous-      → état, profil (auditeur ou constructeur), niveau, qui le forme, tarif ; contact
     traitant, vigilance ; contact
     Appeler · Absences            → Appeler · Modifier la fiche · Arrêter (seulement quand un doute est noté)
   « dal-ap-avis » vient de ./dal-initiative.css (dal-inbox.css sur origin/main). Retouche dans ./eq-ren.css : les
   icônes d'état restent grises (pas de couleur d'état).
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from 'react';
import Link from '../lien';
import { DalCarte } from './DalCadre';
import { DalIcone, type NomDalIcone } from './DalIcone';
import './dal-initiative.css';
import './dal-ticket.css';
import './eq-ren.css';
import { useEtat } from '../../donnees/depot.js';
import { copier } from '../../coquille/Communs.jsx';
import { aujourdHui, jourCourt } from '../../lib/dates.js';
import { NIVEAUX, PROFILS, STATUTS_RENFORT, finMission } from '../../lib/missions-audit.js';
import { AVIS_MISSION, DIT_ROLE, RESULTATS_TEST, TESTS_RENFORT, missionsDuRenfort, suiviRenfort } from '../../lib/equipe.js';
import { FenetreRenfort } from './EquipeRenforts';
import { A_INSTALLER, FenetreSuivi, suiviPose } from './SuiviEquipe';

type Etat = 'fait' | 'cours' | 'afaire' | 'tri' | 'annule';
const ICONE: Record<Etat, NomDalIcone> = { fait: 'IssueStatusDone', cours: 'IssueStatusStarted', afaire: 'IssueStatusTodo', tri: 'IssueStatusTriage', annule: 'StatusCanceled' };
const ICONE_PROFIL: Record<string, NomDalIcone> = { auditeur: 'Checklist', consultant: 'Briefcase', developpeur: 'Wrench' };
const jour = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
const euros = (n: number) => `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(n)} € / jour`;
const telephone = (x: string | null) => (x && /^[+\d][\d\s.()-]{7,}$/.test(x.trim()) ? x.replace(/[^\d+]/g, '') : null);

function Statut({ etat }: { etat: Etat }) {
  return (
    <span className="dal-tk-statut" data-etat={etat}>
      <DalIcone nom={ICONE[etat]} taille={14} />
    </span>
  );
}
function Pilule({ icone, etat, children, vide, href }: { icone?: NomDalIcone; etat?: Etat; children: React.ReactNode; vide?: boolean; href?: string }) {
  const c = (
    <>
      {etat ? <Statut etat={etat} /> : icone ? <DalIcone nom={icone} taille={16} /> : null}
      <span>{children}</span>
    </>
  );
  return href ? (
    <Link className="dal-tk-pilule" href={href}>
      {c}
    </Link>
  ) : (
    <span className="dal-tk-pilule" data-vide={vide || undefined}>
      {c}
    </span>
  );
}
function Bloc({ titre, compte, children }: { titre: string; compte: string; children: React.ReactNode }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <section className="dal-tk-bloc" aria-label={titre}>
      <div className="dal-tk-bloc-tete">
        <button type="button" className="dal-tk-repli" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)}>
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" style={{ transform: ouvert ? undefined : 'rotate(-90deg)' }}>
            <path d="M1 2.5h6L4 6z" fill="currentColor" />
          </svg>
          <span>{titre}</span>
        </button>
        <span className="dal-tk-bloc-compte">{compte}</span>
      </div>
      {ouvert ? <ul className="dal-tk-rangees">{children}</ul> : null}
    </section>
  );
}

type Fenetre = { sorte: 'fiche' } | { sorte: 'test'; cle: string } | { sorte: 'avis'; mission: { id: string; libelle: string } } | { sorte: 'arret' } | null;

export default function FicheRenfort({ id }: { id: string }) {
  const etat: any = useEtat();
  const [fenetre, setFenetre] = useState<Fenetre>(null);
  const auj = aujourdHui();
  const pose = suiviPose(etat);
  const renfort = (etat.renforts || []).find((r: any) => r.id === id && !r.supprime_le) || null;
  const clients = useMemo(() => new Map<string, any>((etat.clients || []).map((c: any) => [c.id, c])), [etat.clients]);
  const missions = useMemo(() => missionsDuRenfort(etat.missions || [], renfort).filter((m: any) => clients.has(m.client_id)), [etat.missions, renfort, clients]);
  const suivi = useMemo(() => suiviRenfort(etat, renfort), [etat, renfort]);
  const lien = `/equipe/renforts/${id}`;

  if (!renfort)
    return (
      <DalCarte>
        <div className="dal-tk eq-ren">
          <header className="dal-tk-tete">
            <nav className="dal-tk-fil" aria-label="Fil d'Ariane">
              <Link href="/equipe" className="dal-tk-fil-lien">
                Renforts
              </Link>
            </nav>
          </header>
          <div className="dal-tk-defile">
            <p className="dal-ap-avis">Ce renfort n&apos;existe pas, ou sa fiche est à la corbeille.</p>
          </div>
        </div>
      </DalCarte>
    );

  const fin = (m: any) => finMission(m) ?? m.debut;
  const aVenir = missions.filter((m: any) => !m.debut || fin(m) >= auj);
  const faites = missions.filter((m: any) => m.debut && fin(m) < auj);
  const enCours = aVenir.filter((m: any) => m.debut && m.debut <= auj);
  const arrete = renfort.statut === 'arrete' || Boolean(suivi.arret);
  const etatR: Etat = arrete ? 'annule' : enCours.length ? 'cours' : aVenir.length ? 'afaire' : 'fait';
  const libelleEtat = arrete ? 'Collaboration arrêtée' : enCours.length ? 'En mission aujourd’hui' : aVenir.length ? 'Mission prévue' : 'Rien de prévu';
  const profil = (PROFILS as any)[renfort.profil] || renfort.profil;
  const nomClient = (m: any) => clients.get(m.client_id)?.nom || 'Client';
  const libelleMission = (m: any) => `${nomClient(m)}${m.debut ? `, ${jour(m.debut)}` : ''}`;
  const doute = suivi.doute;
  const douteOuvert = doute && !arrete;
  const avisNotes = faites.filter((m: any) => suivi.avis.has(m.id)).length;
  const testsPasses = suivi.tests.filter((t: any) => t.dernier).length;
  const tel = telephone(renfort.contact || null);
  const geste = (faire: () => void) => (pose ? faire : undefined);

  const rangeeMission = (m: any, faite: boolean) => {
    const avis = suivi.avis.get(m.id);
    const role = m.auditeurs.find((a: any) => a.renfort_id === renfort.id || a.nom === renfort.nom)?.role;
    const etatM: Etat = faite ? (avis?.valeur === 'doute' ? 'tri' : 'fait') : m.debut && m.debut <= auj ? 'cours' : 'afaire';
    const corps = (
      <>
        <span className="dal-tk-rangee-icone">
          <Statut etat={etatM} />
        </span>
        <span className="dal-tk-rangee-titre">
          {`Audit sur site · ${nomClient(m)}`}{' '}
          <span className="dal-tk-gris">
            {m.lieu ? `· ${m.lieu} ` : ''}· {m.jours} jour{m.jours > 1 ? 's' : ''}
            {role === 'constructeur' ? ' · constructeur du binôme' : ''}
            {faite ? ` · ${avis ? `avis : ${(AVIS_MISSION as any)[avis.valeur].toLowerCase()}` : 'avis à noter'}` : ''}
          </span>
        </span>
        <span className="dal-tk-rangee-droite">{m.debut ? (m.jours > 1 ? `${jour(m.debut)} → ${jour(fin(m))}` : jour(m.debut)) : 'à dater'}</span>
      </>
    );
    return (
      <li key={m.id}>
        {faite ? (
          <button
            type="button"
            className="dal-tk-rangee"
            disabled={!pose}
            title={pose ? (avis ? 'Noter un nouvel avis sur cette mission' : "Noter l'avis après cette mission") : A_INSTALLER}
            onClick={geste(() => setFenetre({ sorte: 'avis', mission: { id: m.id, libelle: libelleMission(m) } }))}
          >
            {corps}
          </button>
        ) : (
          <Link className="dal-tk-rangee" href="/audits">
            {corps}
          </Link>
        )}
      </li>
    );
  };

  const evenement = (l: any) => {
    const qui = l.par || 'L’équipe';
    if (l.sorte === 'test') {
      const t = TESTS_RENFORT.find((x) => x.cle === l.cle);
      return { icone: (l.valeur === 'reussi' ? 'IssueStatusDone' : 'Alert') as NomDalIcone, qui, texte: `a noté « ${t?.libelle ?? 'test'} » : ${((RESULTATS_TEST as any)[l.valeur] || '').toLowerCase()}` };
    }
    if (l.sorte === 'avis') {
      const m = missions.find((x: any) => x.id === l.mission_id);
      return { icone: (l.valeur === 'doute' ? 'Alert' : 'IssueStatusDone') as NomDalIcone, qui, texte: `a noté ${l.valeur === 'doute' ? 'un doute' : 'sa confiance'} après la mission${m ? ` chez ${nomClient(m)}` : ''}` };
    }
    if (l.sorte === 'arret') return { icone: 'StatusCanceled' as NomDalIcone, qui, texte: 'a arrêté la collaboration' };
    return { icone: 'Team' as NomDalIcone, qui, texte: `a revu son rôle : ${(DIT_ROLE as any)[l.valeur] || l.valeur}` };
  };

  return (
    <DalCarte>
      <div className="dal-tk eq-ren">
        <header className="dal-tk-tete">
          <nav className="dal-tk-fil" aria-label="Fil d'Ariane">
            <Link href="/equipe" className="dal-tk-fil-lien">
              Renforts
            </Link>
            <span className="dal-tk-fil-sep" aria-hidden="true">
              ›
            </span>
            <Link href={lien} className="dal-tk-fil-ticket" aria-current="page">
              <h2>{renfort.nom}</h2>
            </Link>
          </nav>
          <span className="dal-pousse" />
          <div className="dal-tk-actions">
            {tel ? (
              <a className="dal-tk-action" href={`tel:${tel}`}>
                <DalIcone nom="Phone" taille={14} />
                <span>Appeler</span>
              </a>
            ) : null}
            {douteOuvert ? (
              <button type="button" className="dal-tk-action" disabled={!pose} title={pose ? 'Un doute est noté : la méthode arrête la collaboration (point 83)' : A_INSTALLER} onClick={geste(() => setFenetre({ sorte: 'arret' }))}>
                <DalIcone nom="StatusCanceled" taille={14} />
                <span>Arrêter la collaboration</span>
              </button>
            ) : null}
            <button type="button" className="dal-tk-action" onClick={() => setFenetre({ sorte: 'fiche' })}>
              <DalIcone nom="Write" taille={14} />
              <span>Modifier la fiche</span>
            </button>
          </div>
        </header>
        <div className="dal-tk-defile">
          <div className="dal-tk-outils">
            <button type="button" className="dal-rond dal-rond--plein" aria-label="Copier le lien" title="Copier le lien" onClick={() => copier(`${window.location.href.split('#')[0]}#${lien}`)}>
              <DalIcone nom="LienUrl" />
            </button>
          </div>
          <div className="dal-tk-corps">
            <div className="dal-tk-principal">
              <h1 className="dal-tk-titre">{renfort.nom}</h1>
              <div className="dal-tk-replis">
                <Pilule etat={etatR}>{libelleEtat}</Pilule>
                <Pilule icone="Project">{`${missions.length} mission${missions.length > 1 ? 's' : ''}`}</Pilule>
              </div>
              <div className="dal-tk-description">
                <p>
                  {profil}
                  {renfort.zone ? `, ${renfort.zone}` : ''}. {missions.length} mission{missions.length > 1 ? 's' : ''} d&apos;audit : {faites.length} faite{faites.length > 1 ? 's' : ''}, {aVenir.length} à venir
                  {enCours.length ? `, dont ${enCours.length} en cours aujourd'hui` : ''}. {(NIVEAUX as any)[renfort.niveau] || ''}
                  {renfort.niveau ? '.' : ''}
                </p>
                {douteOuvert ? (
                  <p className="dal-tk-attention">
                    Un doute est noté le {doute.le ? jourCourt(doute.le).toLowerCase() : '—'}
                    {doute.par ? ` par ${doute.par}` : ''} : « {String(doute.note || '').replace(/[.!?…\s]+$/, '')} ». La méthode arrête la collaboration dès qu&apos;un doute est noté (point 83) : « Arrêter la collaboration », en haut.
                  </p>
                ) : arrete ? (
                  <p>
                    Collaboration arrêtée{suivi.arret?.le ? ` le ${jourCourt(suivi.arret.le).toLowerCase()}` : ''}
                    {suivi.arret?.par ? ` par ${suivi.arret.par}` : ''}.
                  </p>
                ) : faites.length && avisNotes < faites.length ? (
                  <p>
                    {faites.length - avisNotes} mission{faites.length - avisNotes > 1 ? 's' : ''} faite{faites.length - avisNotes > 1 ? 's' : ''} sans avis : un clic sur la mission pour le noter.
                  </p>
                ) : null}
                {!pose ? <p className="dal-tk-attention">Tests, avis et arrêt : {A_INSTALLER.toLowerCase()}.</p> : null}
              </div>
              <Bloc titre="Les tests" compte={`${testsPasses}/${suivi.tests.length}`}>
                {suivi.tests.map((t: any) => {
                  const d = t.dernier;
                  const etatT: Etat = !d ? 'afaire' : d.valeur === 'reussi' ? 'fait' : 'tri';
                  const pourLui = t.profil === renfort.profil;
                  return (
                    <li key={t.cle}>
                      <button type="button" className="dal-tk-rangee" disabled={!pose} title={pose ? t.aide : A_INSTALLER} onClick={geste(() => setFenetre({ sorte: 'test', cle: t.cle }))}>
                        <span className="dal-tk-rangee-icone">
                          <Statut etat={etatT} />
                        </span>
                        <span className="dal-tk-rangee-titre">
                          {t.libelle}{' '}
                          <span className="dal-tk-gris">
                            · {d ? `${((RESULTATS_TEST as any)[d.valeur] || '').toLowerCase()}${d.note ? ` : ${d.note}` : ''}` : 'pas encore passé'}
                            {pourLui ? ` · le test du profil ${String(profil).toLowerCase()}` : ''}
                          </span>
                        </span>
                        <span className="dal-tk-rangee-droite">{d?.le ? jour(d.le) : ''}</span>
                      </button>
                    </li>
                  );
                })}
              </Bloc>
              <Bloc titre="Missions à venir" compte={String(aVenir.length)}>
                {aVenir.length ? aVenir.map((m: any) => rangeeMission(m, false)) : <li className="dal-ap-avis">Aucune mission prévue.</li>}
              </Bloc>
              <Bloc titre="Missions faites" compte={faites.length ? `${avisNotes}/${faites.length}` : '0'}>
                {faites.length ? [...faites].reverse().map((m: any) => rangeeMission(m, true)) : <li className="dal-ap-avis">Aucune mission faite pour l&apos;instant.</li>}
              </Bloc>
              <hr className="dal-tk-filet" />
              <div className="dal-tk-activite-tete">
                <h3>Activité</h3>
              </div>
              <ul className="dal-tk-evenements">
                {suivi.evenements.length ? (
                  suivi.evenements.slice(0, 12).map((l: any) => {
                    const e = evenement(l);
                    return (
                      <li key={l.id} className="dal-tk-evenement">
                        <DalIcone nom={e.icone} taille={14} />
                        <span className="dal-tk-qui">{e.qui}</span>
                        <span>
                          {e.texte}
                          {l.note ? ` : « ${l.note} »` : ''}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{l.le ? jourCourt(l.le) : ''}</span>
                      </li>
                    );
                  })
                ) : (
                  <li className="dal-tk-evenement">
                    <DalIcone nom="Updated" taille={14} />
                    <span>Aucun test ni avis noté pour l&apos;instant.</span>
                  </li>
                )}
              </ul>
            </div>
            <aside className="dal-tk-proprietes" aria-label="Propriétés du renfort">
              <h3 className="dal-tk-prop-titre">Propriétés</h3>
              <div className="dal-tk-prop-liste">
                <Pilule etat={etatR}>{(STATUTS_RENFORT as any)[renfort.statut] || 'Piste'}</Pilule>
                <Pilule icone={ICONE_PROFIL[renfort.profil] || 'Users'}>{profil}</Pilule>
                <Pilule icone="Team" vide={!renfort.niveau}>{(NIVEAUX as any)[renfort.niveau] || 'Niveau inconnu'}</Pilule>
                <Pilule icone="Users" vide={!renfort.forme_par}>{renfort.forme_par ? `Formé par ${renfort.forme_par}` : 'Personne pour le former'}</Pilule>
                <Pilule icone="Briefcase" vide={!renfort.tarif_jour}>{renfort.tarif_jour ? euros(Number(renfort.tarif_jour)) : 'Tarif inconnu'}</Pilule>
              </div>
              <h3 className="dal-tk-prop-titre">Contact</h3>
              <div className="dal-tk-prop-liste">
                <Pilule icone="Phone" vide={!renfort.contact}>{renfort.contact || 'Contact inconnu'}</Pilule>
                <Pilule icone="Calendar" href="/equipe/planning?type=renforts">
                  Son planning
                </Pilule>
              </div>
            </aside>
          </div>
        </div>
      </div>
      {fenetre?.sorte === 'fiche' ? <FenetreRenfort renfort={renfort} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'test' ? <FenetreSuivi sorte="test" qui={renfort.nom} renfort={renfort} cle={fenetre.cle} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'avis' ? <FenetreSuivi sorte="avis" qui={renfort.nom} renfort={renfort} mission={fenetre.mission} fermer={() => setFenetre(null)} /> : null}
      {fenetre?.sorte === 'arret' ? <FenetreSuivi sorte="arret" qui={renfort.nom} renfort={renfort} fermer={() => setFenetre(null)} /> : null}
    </DalCarte>
  );
}
