/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Audits sur site, sur la frise des Chantiers de DALIRO
   (05/12/2026, Teo a validé l'audit sur site d'abord ; demande relayée par
   la session de l'étape R2 : « qui va où, et quand »).

   Le dessin est celui de components/espace2/daliro/Chantiers.tsx (branche
   principale de pegase-site) : Linear, Projects en affichage Timeline.
   Feuilles recopiées telles quelles : ./dal-timeline.css (préfixe dal-tl-),
   ../lin/lin.css ; briques : ./DalCadre, ./DalIcone, ./IconesProjet. Seul
   le contenu change : le chantier devient la mission d'audit d'un client.

     une ligne par mission (equipe_missions_audit), datées d'abord, par
       date ; à gauche le client (un clic : la mission, onglet Sur site) et
       les quatre ronds de Linear — santé = l'étape qui vient est-elle
       tenue, statut = la phase et les fiches poste faites, priorité =
       en retard ou sur place, responsable = l'auditeur A (tous en titre) ;
     à droite la barre du premier au dernier jour sur place, le client
       au-dessus, et après elle les fiches faites sur le total, la phase
       et l'étape qui vient avec sa date ;
     une mission sans date garde sa ligne, avec « Dates à fixer » au bord
       de la frise ; un client qui a des fiches poste sans mission aussi,
       avec « Préparer la mission » ;
     le filtre (phases, recherche) et l'échelle (Mois par défaut : une
       mission dure un ou deux jours) sont ceux de la page.
   Retirés faute de geste ici : le glisser des passages, le volet
   (ApercuFrise, VoletChantier), « Nouveau chantier » et le quota. Une
   mission se prépare dans l'onglet Sur site du client.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Link from '../lien';
import { DalCarte } from './DalCadre';
import { DalIcone } from './DalIcone';
import { IconePriorite, IconeSante, IconeStatut, NOM_PRIORITE } from './IconesProjet';
import '../lin/lin.css';
import './dal-timeline.css';
import { useEtat } from '../../donnees/depot.js';
import { aujourdHui } from '../../lib/dates.js';
import { PHASES, etatMission, finMission, lireMission } from '../../lib/missions-audit.js';
// lot 2 (06/12/2026) : une mission sans constructeur, un jour d'audit sans fiche rangée à 21 h
import { constructeurDe, joursSurPlace } from '../../lib/missions-audit.js';
import { joursSansFiche } from '../../lib/fiches-poste.js';
import { datesMission } from '../../ecrans/Mission.jsx';

/* l'échelle : px par jour (Année = relevé, 77,5 px le mois) */
type Zoom = 'mois' | 'trimestre' | 'annee';
const ZOOMS: { cle: Zoom; libelle: string; px: number; pas: number }[] = [
  { cle: 'mois', libelle: 'Mois', px: 24, pas: 7 },
  { cle: 'trimestre', libelle: 'Trimestre', px: 8, pas: 14 },
  { cle: 'annee', libelle: 'Année', px: 2.5, pas: 14 },
];
/* une mission dure un ou deux jours : Mois par défaut, comme la frise des lots d'un chantier (Chantiers, lotsDe) */
const ZOOM_DEFAUT: Zoom = 'mois';
const MOIS = ['JANV.', 'FÉVR.', 'MARS', 'AVR.', 'MAI', 'JUIN', 'JUIL.', 'AOÛT', 'SEPT.', 'OCT.', 'NOV.', 'DÉC.'];
const JOUR = 86_400_000;
const jourCourt = (j: number) => {
  const d = new Date(j * JOUR);
  return `${d.getUTCDate()} ${MOIS[d.getUTCMonth()].toLowerCase()}`;
};
const versJour = (iso: string) => Math.floor(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / JOUR);
const GAUCHE = 320;
const AUJ_DECALAGE = 1.5;
const LIGNE = 72;

/* couleur de l'icône de projet, par statut (couleurs relevées sur les icônes de projet de Linear) */
type StatutDal = 'preparation' | 'ouvert' | 'suspendu' | 'receptionne' | 'clos' | 'annule';
const COULEUR_STATUT: Record<StatutDal, string> = { preparation: 'var(--ef-amber)', ouvert: 'var(--ef-emerald)', suspendu: 'var(--ef-amber)', receptionne: 'var(--ef-foreground)', clos: 'var(--ef-muted-foreground)', annule: 'var(--ef-muted-foreground)' };
/* la phase d'une mission, dite dans les statuts d'un chantier */
type Phase = keyof typeof PHASES | 'sans';
const STATUT_PHASE: Record<Phase, StatutDal> = { a_dater: 'preparation', avant: 'preparation', sur_place: 'ouvert', apres: 'ouvert', finie: 'receptionne', sans: 'preparation' };
const PHASE_CLAIRE: Record<Phase, string> = { ...PHASES, sans: 'Fiches poste sans mission' };
const ORDRE_PHASES: Phase[] = ['sur_place', 'avant', 'apres', 'a_dater', 'finie', 'sans'];

const initialesDe = (nom: string) =>
  nom
    .replace(/[^\p{L}\s-]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter((m) => m.length > 1)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? '')
    .join('');

type Ligne = {
  cle: string;
  clientId: string;
  nom: string;
  lieu: string;
  dates: string;
  phase: Phase;
  debut: string | null;
  fin: string | null;
  auditeurs: { lettre: string; nom: string }[];
  fiches: { faites: number; total: number };
  prochaine: { titre: string; date: string | null } | null;
  sante: 'off' | 'risk' | 'on';
  santeTexte: string;
  prio: 0 | 1 | 2 | 3 | 4;
  prioTexte: string;
  signaux?: string[]; // lot 2
};

function lignesDe(etat: any, auj: string): Ligne[] {
  const clients = new Map<string, any>(etat.clients.map((c: any) => [c.id, c]));
  const fichesDe = (id: string) => (etat.fichesPoste || []).filter((f: any) => f.client_id === id && !f.supprime_le);
  const missions = (etat.missions || []).filter((m: any) => !m.supprime_le && clients.has(m.client_id));
  /* la mission en cours d'un client : la plus récente (missionDuClient) */
  const parClient = new Map<string, any>();
  for (const m of [...missions].sort((a: any, b: any) => String(a.cree_le).localeCompare(String(b.cree_le)))) parClient.set(m.client_id, m);
  const lignes: Ligne[] = [...parClient.values()].map((brute: any) => {
    const m = lireMission(brute);
    const c = clients.get(m.client_id);
    const e = etatMission(brute, fichesDe(m.client_id));
    const fin = m.debut ? finMission(m) : null;
    const retard = !!e.prochaine?.date && e.prochaine.date < auj && e.phase !== 'finie';
    const sante: Ligne['sante'] = e.phase === 'finie' ? 'on' : retard ? 'off' : e.phase === 'a_dater' || !m.auditeurs.length ? 'risk' : 'on';
    /* lot 2 : les fiches se rangent le soir même (21 h) ; le binôme a son constructeur */
    const sansFiche = joursSansFiche(joursSurPlace(brute), fichesDe(m.client_id)) as string[];
    const signaux = [...sansFiche.map((j) => `Aucune fiche rangée le ${jourCourt(versJour(j))} à 21 h`), ...(e.phase !== 'finie' && !constructeurDe(brute) ? ['Aucun constructeur nommé'] : [])];
    return {
      signaux,
      cle: m.id,
      clientId: m.client_id,
      nom: c?.nom || 'Client',
      lieu: m.lieu || '',
      dates: datesMission(brute),
      phase: e.phase as Phase,
      debut: m.debut,
      fin,
      auditeurs: m.auditeurs.map((a: any) => ({ lettre: a.lettre, nom: a.nom })),
      fiches: e.fiches,
      prochaine: e.prochaine ? { titre: e.prochaine.titre, date: e.prochaine.date } : null,
      sante: sansFiche.length && !retard ? 'off' : signaux.length && sante === 'on' ? 'risk' : sante,
      santeTexte: [
        retard
          ? `En retard : ${e.prochaine!.titre}, prévu le ${jourCourt(versJour(e.prochaine!.date!))}`
          : e.phase === 'finie'
            ? 'Audit fini'
            : e.phase === 'a_dater'
              ? 'Dates à fixer'
              : !m.auditeurs.length
                ? 'Auditeurs à désigner'
                : signaux.length ? '' : 'Dans les temps',
        ...signaux,
      ].filter(Boolean).join(' · '),
      prio: retard || sansFiche.length ? 1 : e.phase === 'sur_place' ? 2 : 0,
      prioTexte: retard ? 'Une étape est en retard' : sansFiche.length ? 'Une journée d’audit sans fiche rangée à 21 h' : e.phase === 'sur_place' ? "L'équipe est sur place" : 'Rien de pressé',
    };
  });
  /* les clients qui ont des fiches poste sans mission : une ligne, « Préparer la mission » */
  const avecFiches = new Set((etat.fichesPoste || []).filter((f: any) => !f.supprime_le).map((f: any) => f.client_id));
  for (const id of avecFiches) {
    if (parClient.has(id as string) || !clients.has(id as string)) continue;
    const fs = fichesDe(id as string);
    lignes.push({
      cle: `sans-${id}`,
      clientId: id as string,
      nom: clients.get(id as string).nom,
      lieu: '',
      dates: 'Pas de mission',
      phase: 'sans',
      debut: null,
      fin: null,
      auditeurs: [],
      fiches: { faites: fs.filter((f: any) => f.statut === 'faite').length, total: fs.length },
      prochaine: null,
      sante: 'risk',
      santeTexte: 'Fiches poste sans mission : dates et équipe à fixer',
      prio: 0,
      prioTexte: 'Rien de pressé',
    });
  }
  /* datées d'abord, par date ; puis les dates à fixer ; puis les clients sans mission */
  const rang = (l: Ligne) => (l.debut ? 0 : l.phase === 'sans' ? 2 : 1);
  return lignes.sort((a, b) => rang(a) - rang(b) || (a.debut ?? '').localeCompare(b.debut ?? '') || a.nom.localeCompare(b.nom, 'fr'));
}

export default function AuditsSurSite() {
  const etat: any = useEtat();
  const pret = etat.phase === 'pret';
  const [q, setQ] = useState('');
  const aujourdhui = useMemo(() => aujourdHui(), []);
  const auj = versJour(aujourdhui);
  const [filtre, setFiltre] = useState<Phase | null>(null);
  const [zoomCle, setZoomCle] = useState<Zoom>(ZOOM_DEFAUT);
  const zoom = ZOOMS.find((z) => z.cle === zoomCle)!;

  const toutes = useMemo(() => lignesDe(etat, aujourdhui), [etat, aujourdhui]);
  const comptes = useMemo(() => {
    const c = Object.fromEntries(ORDRE_PHASES.map((p) => [p, 0])) as Record<Phase, number>;
    for (const l of toutes) c[l.phase]++;
    return c;
  }, [toutes]);
  const nbMissions = toutes.filter((l) => l.phase !== 'sans').length;
  const recherche = q.trim().toLocaleLowerCase('fr');
  const visibles = toutes.filter(
    (l) => (!filtre || l.phase === filtre) && (!recherche || `${l.nom} ${l.lieu} ${l.auditeurs.map((a) => a.nom).join(' ')}`.toLocaleLowerCase('fr').includes(recherche)),
  );
  const nbLignes = visibles.length;
  const lienMission = (l: Ligne) => `/clients/${l.clientId}?onglet=sur-site&poste=mission`;

  /* ——— la frise : un an et demi autour d'aujourd'hui ——— */
  const debutFrise = auj - 300;
  const finFrise = auj + 420;
  const largeur = (finFrise - debutFrise) * zoom.px;
  const xJour = (j: number) => GAUCHE + (j - debutFrise) * zoom.px;
  const mois = useMemo(() => {
    const r: { j: number; libelle: string }[] = [];
    const d = new Date(debutFrise * JOUR);
    let a = d.getUTCFullYear();
    let m = d.getUTCMonth() + 1;
    for (;;) {
      if (m > 11) {
        m = 0;
        a++;
      }
      const j = Math.floor(Date.UTC(a, m, 1) / JOUR);
      if (j > finFrise) break;
      r.push({ j, libelle: m === 0 ? `${MOIS[m]} ${a}` : MOIS[m] });
      m++;
    }
    return r;
  }, [debutFrise, finFrise]);
  const reperes = useMemo(() => {
    const r: number[] = [];
    /* les lundis, un sur deux (Linear, zoom Année : 5, 19 oct., 2, 16 nov.) ; le 1er janvier 1970 est un jeudi */
    let j = debutFrise - ((debutFrise + 3) % 7);
    if (zoom.pas === 14 && Math.floor((j + 3) / 7) % 2 !== 0) j += 7;
    for (; j <= finFrise; j += zoom.pas) if (Math.abs(j - auj) * zoom.px > 24) r.push(j);
    return r;
  }, [debutFrise, finFrise, zoom.pas, zoom.px, auj]);

  const zone = useRef<HTMLDivElement>(null);
  const allerAujourdhui = () => {
    const z = zone.current;
    if (z) z.scrollLeft = xJour(auj) + zoom.px / 2 - (z.clientWidth / 2 + AUJ_DECALAGE);
  };
  const aDesLignes = nbLignes > 0;
  useLayoutEffect(allerAujourdhui, [zoom.cle, aDesLignes]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const r = requestAnimationFrame(allerAujourdhui);
    return () => cancelAnimationFrame(r);
  }, [zoom.cle, nbLignes]); // eslint-disable-line react-hooks/exhaustive-deps

  /* le défilement de la frise : une mission finie avant la partie visible montre « ← date » au bord gauche */
  const [vu, setVu] = useState(0);
  const suivreDefilement = () => {
    const z = zone.current;
    if (z && Math.abs(z.scrollLeft - vu) >= 1) setVu(z.scrollLeft);
  };

  const [menu, setMenu] = useState<null | 'filtre' | 'affichage' | 'zoom'>(null);
  useEffect(() => {
    if (!menu) return;
    const dehors = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.dal-tl-pop')) setMenu(null);
    };
    const echap = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(null);
    document.addEventListener('mousedown', dehors);
    document.addEventListener('keydown', echap);
    return () => {
      document.removeEventListener('mousedown', dehors);
      document.removeEventListener('keydown', echap);
    };
  }, [menu]);

  const ligne = (l: Ligne, i: number) => {
    const y = 32 + i * LIGNE;
    const d0 = l.debut ? versJour(l.debut) : null;
    const d1 = l.fin ? versJour(l.fin) : d0;
    const xa = d0 !== null ? xJour(d0) : 0;
    const xb = d1 !== null ? xJour(d1 + 1) : 0;
    const statut = STATUT_PHASE[l.phase];
    const pct = l.fiches.total ? Math.round((l.fiches.faites / l.fiches.total) * 100) : 0;
    const equipe = l.auditeurs.length ? l.auditeurs.map((a) => `${a.lettre} ${a.nom || 'à désigner'}`).join(', ') : 'Auditeurs à désigner';
    const premier = l.auditeurs.find((a) => a.nom);
    const dates = l.dates;
    const suite = l.prochaine ? `${l.prochaine.titre}${l.prochaine.date ? `, ${jourCourt(versJour(l.prochaine.date))}` : ''}` : null;
    return (
      <div key={l.cle} className="dal-tl-ligne" style={{ top: y }}>
        <div className="dal-tl-cellule">
          <div className="dal-tl-cellule-bloc">
            <Link href={lienMission(l)} className="dal-tl-nom" title={`${l.nom} — ${dates}${l.lieu ? ` · ${l.lieu}` : ''} : ouvrir la mission`}>
              <span className="dal-tl-icone" style={{ color: COULEUR_STATUT[statut] }}>
                <DalIcone nom="Project" />
              </span>
              <span className="dal-tl-nom-texte">{l.nom}</span>
            </Link>
            <span className="dal-tl-rond" role="img" aria-label={`Santé : ${l.santeTexte}`} title={l.santeTexte}>
              <IconeSante etat={l.sante} />
            </span>
            <span className="dal-tl-rond" role="img" aria-label={`${PHASE_CLAIRE[l.phase]}, fiches poste ${l.fiches.faites} sur ${l.fiches.total}`} title={`${PHASE_CLAIRE[l.phase]} · fiches poste ${l.fiches.faites}/${l.fiches.total}`}>
              <IconeStatut statut={statut} pct={pct} />
            </span>
            <span className="dal-tl-rond" role="img" aria-label={`Priorité : ${NOM_PRIORITE[l.prio]}`} title={`${NOM_PRIORITE[l.prio]} — ${l.prioTexte}`}>
              <IconePriorite n={l.prio} />
            </span>
            <span className="dal-tl-rond" role="img" aria-label={equipe} title={equipe}>
              {premier ? <span className="dal-tl-avatar">{initialesDe(premier.nom) || premier.lettre}</span> : <DalIcone nom="UnassignedCircle" />}
            </span>
          </div>
        </div>
        {d0 === null ? (
          /* pas de barre sans date : le repère du bord de la frise dit ce qu'il reste à faire, et mène à la mission */
          <Link href={lienMission(l)} className="dal-tl-avant" style={{ left: vu + GAUCHE + 18 }} title={`${l.nom} : ${l.phase === 'sans' ? 'préparer la mission (dates et équipe)' : 'fixer les dates de la mission'}`}>
            <span aria-hidden="true">→</span>
            <span className="dal-tl-avant-date">{l.phase === 'sans' ? 'Préparer la mission' : 'Dates à fixer'}</span>
          </Link>
        ) : null}
        {d0 !== null && xb < vu + GAUCHE ? (
          <button
            type="button"
            className="dal-tl-avant"
            style={{ left: vu + GAUCHE + 18 }}
            title={`${l.nom} : fini avant cette partie de la frise — y aller`}
            onClick={() => zone.current?.scrollTo({ left: Math.max(0, xa - GAUCHE - 40), behavior: 'smooth' })}
          >
            <span aria-hidden="true">←</span>
            <span className="dal-tl-avant-date">{jourCourt((d1 ?? d0) as number)}</span>
          </button>
        ) : null}
        {d0 !== null ? (
          <>
            <span className="dal-tl-libelle-voie" style={{ left: xa, width: Math.max(8, xb - xa), visibility: xb < vu + GAUCHE ? 'hidden' : undefined }}>
              <span className="dal-tl-libelle" style={{ left: GAUCHE + 13 }}>
                {l.nom}
              </span>
            </span>
            <Link
              href={lienMission(l)}
              className="dal-tl-barre"
              style={{ left: xa, width: Math.max(8, xb - xa) }}
              title={`${l.nom}, ${dates.charAt(0).toLowerCase()}${dates.slice(1)} · ${equipe} — ouvrir la mission`}
              aria-label={`${l.nom} : ouvrir la mission`}
            >
              <span className="dal-tl-rempli" style={{ width: `${pct}%` }} />
            </Link>
            {/* barre passée hors de la frise : le repère « ← date » du bord la remplace, comme pour son nom (le texte
                de fin se posait sous le repère et les deux se mêlaient, relevé du 12/12) */}
            <span className="dal-tl-fin" style={{ left: Math.max(xa, xb) + 8, visibility: xb < vu + GAUCHE ? 'hidden' : undefined }}>
              {`${l.fiches.faites}/${l.fiches.total} fiches · ${PHASE_CLAIRE[l.phase]}${suite ? ` · ${suite}` : ''}${l.signaux?.length ? ` · ${l.signaux.join(' · ')}` : ''}`}
            </span>
          </>
        ) : null}
      </div>
    );
  };

  return (
    <DalCarte className="dal-tl-page">
      <h1 className="v2-sr">Audits sur site</h1>
      <header className="dal-tete">
        <div className="dal-ligne1">
          <h2 className="dal-tl-titre">Audits sur site</h2>
          <span className="dal-pousse" />
          {nbMissions ? (
            <span className="dal-tl-quota" title="Missions d'audit sur site, datées ou non">
              {nbMissions} mission{nbMissions > 1 ? 's' : ''}
            </span>
          ) : null}
        </div>
        <div className="dal-ligne2">
          <button type="button" className="dal-onglet" aria-current="page" onClick={() => setFiltre(null)}>
            {filtre ? PHASE_CLAIRE[filtre] : 'Toutes les missions'}
          </button>
          <Link href="/etapes/audit-sur-site" className="dal-rond" aria-label="L'étape Audit sur site" title="L'étape Audit sur site">
            <DalIcone nom="CustomView" />
          </Link>
          <span className="dal-pousse" />
          <div className="dal-tl-outils">
            <div className="dal-tl-pop">
              <button type="button" className="dal-rond dal-rond--plein" aria-label="Filtrer" title="Filtrer" aria-expanded={menu === 'filtre'} onClick={() => setMenu(menu === 'filtre' ? null : 'filtre')}>
                <DalIcone nom="Filtre" />
                {filtre || recherche ? <span className="dal-tl-point" /> : null}
              </button>
              {menu === 'filtre' ? (
                <div className="dal-menu dal-tl-menu" role="menu" aria-label="Filtrer">
                  <input className="dal-tl-champ" autoFocus placeholder="Filtrer : client, lieu, auditeur…" aria-label="Rechercher une mission" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && setMenu(null)} />
                  <div className="dal-menu-sep" role="separator" />
                  <button type="button" role="menuitemradio" aria-checked={!filtre} className="dal-menu-option" onClick={() => (setFiltre(null), setMenu(null))}>
                    <DalIcone nom="Project" />
                    <span className="dal-pousse">Toutes les missions</span>
                    <span className="dal-tl-compte">{toutes.length}</span>
                  </button>
                  {ORDRE_PHASES.map((p) => (
                    <button key={p} type="button" role="menuitemradio" aria-checked={filtre === p} className="dal-menu-option" onClick={() => (setFiltre(filtre === p ? null : p), setMenu(null))}>
                      <IconeStatut statut={STATUT_PHASE[p]} pct={p === 'finie' ? 100 : p === 'sur_place' || p === 'apres' ? 50 : 0} />
                      <span className="dal-pousse">{PHASE_CLAIRE[p]}</span>
                      <span className="dal-tl-compte">{comptes[p]}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="dal-tl-pop">
              <button type="button" className="dal-rond dal-rond--plein" aria-label="Options d'affichage" title="Options d'affichage" aria-expanded={menu === 'affichage'} onClick={() => setMenu(menu === 'affichage' ? null : 'affichage')}>
                <DalIcone nom="Affichage" />
              </button>
              {menu === 'affichage' ? (
                <div className="dal-menu dal-tl-menu" role="menu" aria-label="Options d'affichage">
                  <p className="dal-tl-menu-titre">Échelle de la frise</p>
                  {ZOOMS.map((z) => (
                    <button key={z.cle} type="button" role="menuitemradio" aria-checked={zoom.cle === z.cle} className="dal-menu-option" onClick={() => (setMenu(null), setZoomCle(z.cle))}>
                      <DalIcone nom="Calendar" />
                      <span className="dal-pousse">{z.libelle}</span>
                      {zoom.cle === z.cle ? <DalIcone nom="IssueStatusDone" /> : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="dal-tl-cadre">
        <div className="dal-tl-principal">
          <div className="dal-tl-zone" ref={zone} onScroll={suivreDefilement}>
            {!pret ? (
              <p className="dal-tl-vide">Lecture des missions…</p>
            ) : visibles.length === 0 ? (
              <p className="dal-tl-vide">
                {toutes.length === 0
                  ? "Aucun audit sur site. Une mission se prépare dans l'onglet Sur site d'un client signé : ses dates et son équipe la posent ici."
                  : recherche
                    ? 'Aucune mission ne correspond au filtre.'
                    : 'Rien dans cette phase.'}
              </p>
            ) : (
              <div className="dal-tl-toile" style={{ width: GAUCHE + largeur, height: 32 + nbLignes * LIGNE }}>
                {mois.map((m) => (
                  <span key={m.j} className="dal-tl-mois-trait" style={{ left: xJour(m.j) - 1 }} />
                ))}
                <span className="dal-tl-auj-trait" style={{ left: xJour(auj) + zoom.px / 2 }} />
                <div className="dal-tl-regle" style={{ width: GAUCHE + largeur }}>
                  {mois.map((m) => (
                    <span key={m.j} className="dal-tl-mois" style={{ left: xJour(m.j) }}>
                      {m.libelle}
                    </span>
                  ))}
                  {reperes.map((j) => (
                    <span key={j} className="dal-tl-jour" style={{ left: xJour(j) + zoom.px / 2 }}>
                      {new Date(j * JOUR).getUTCDate()}
                    </span>
                  ))}
                  <span className="dal-tl-auj" style={{ left: xJour(auj) + zoom.px / 2 }}>
                    {new Date(auj * JOUR).getUTCDate()} {MOIS[new Date(auj * JOUR).getUTCMonth()].replace('.', '')}
                  </span>
                </div>
                {visibles.map(ligne)}
              </div>
            )}
          </div>
          {pret && nbLignes ? (
            <div className="dal-tl-commandes">
              <button type="button" className="dal-tl-commande" onClick={allerAujourdhui}>
                Aujourd&apos;hui
              </button>
              <div className="dal-tl-pop">
                <button type="button" className="dal-tl-commande" aria-expanded={menu === 'zoom'} onClick={() => setMenu(menu === 'zoom' ? null : 'zoom')}>
                  {zoom.libelle}
                  <DalIcone nom="Chevron" taille={12} style={{ transform: 'rotate(90deg)' }} />
                </button>
                {menu === 'zoom' ? (
                  <div className="dal-menu dal-tl-menu" role="menu" aria-label="Échelle" style={{ right: 0, left: 'auto', minWidth: 140 }}>
                    {ZOOMS.map((z) => (
                      <button key={z.cle} type="button" role="menuitemradio" aria-checked={zoom.cle === z.cle} className="dal-menu-option" onClick={() => (setMenu(null), setZoomCle(z.cle))}>
                        <span className="dal-pousse">{z.libelle}</span>
                        {zoom.cle === z.cle ? <DalIcone nom="IssueStatusDone" /> : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </DalCarte>
  );
}
