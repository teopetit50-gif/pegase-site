/* eslint-disable @typescript-eslint/no-explicit-any -- la page lit les missions d'audit de l'état de l'app (src/donnees/depot.js) et src/lib : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Audits sur site, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   La frise reprend les pièces du planning de l'équipe refait
   (./Planning.tsx) : la carte et son en-tête (recherche, phase,
   « Aujourd'hui », échelle), le tableau à rangées séparées d'un filet,
   la colonne de gauche collée au bord, l'évènement du calendrier pour la
   barre d'une mission. Tout ce que faisait la page d'avant
   (src/v2/daliro/AuditsSurSite.tsx) reste, avec la même logique,
   recopiée :

     une ligne par mission (equipe_missions_audit), datées d'abord, par
       date ; à gauche le client (un clic : la mission, onglet Sur site),
       la santé (l'étape qui vient est-elle tenue, les fiches rangées le
       soir même, le constructeur nommé), la phase et les fiches poste
       faites, la priorité, l'équipe ;
     à droite la barre du premier au dernier jour sur place, remplie des
       fiches faites, le client au-dessus, et après elle les fiches faites
       sur le total, la phase et l'étape qui vient avec sa date ;
     une mission sans date garde sa ligne, avec « Dates à fixer » au bord
       de la frise ; un client qui a des fiches poste sans mission aussi,
       avec « Préparer la mission » ; une mission passée avant la partie
       visible montre « ← date », qui y ramène ;
     le filtre (phases, recherche), l'échelle (Mois par défaut) et
       « Aujourd'hui », qui recentre la frise.
   Une mission se prépare dans l'onglet Sur site du client.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, MapPin, Route, X } from 'lucide-react';
import Link from '../../lien';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, GroupeAvatars, Indice, Recherche, useLg, type TeinteBadge } from '../ui';
import { Deroulant } from '../menus';
import { I, Page, Vide } from '../blocs';
import { TEINTE_PRIORITE } from './Fiche';
import { NOM_PRIORITE } from '../../daliro/IconesProjet';
import { useEtat } from '../../../donnees/depot.js';
import { aujourdHui } from '../../../lib/dates.js';
import { PHASES, constructeurDe, etatMission, finMission, joursSurPlace, lireMission } from '../../../lib/missions-audit.js';
import { joursSansFiche } from '../../../lib/fiches-poste.js';
import { datesMission } from '../../../ecrans/Mission.jsx';

/* l'échelle : px par jour (Année = relevé de la page d'avant, 77,5 px le mois) */
type Zoom = 'mois' | 'trimestre' | 'annee';
const ZOOMS: { cle: Zoom; libelle: string; px: number; pas: number }[] = [
  { cle: 'mois', libelle: 'Mois', px: 24, pas: 7 },
  { cle: 'trimestre', libelle: 'Trimestre', px: 8, pas: 14 },
  { cle: 'annee', libelle: 'Année', px: 2.5, pas: 14 },
];
/* une mission dure un ou deux jours : Mois par défaut */
const ZOOM_DEFAUT: Zoom = 'mois';
const MOIS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
const JOUR = 86_400_000;
const jourCourt = (j: number) => {
  const d = new Date(j * JOUR);
  return `${d.getUTCDate()} ${MOIS[d.getUTCMonth()].toLowerCase()}`;
};
const versJour = (iso: string) => Math.floor(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / JOUR);
const AUJ_DECALAGE = 1.5;
/* la hauteur d'une rangée et de la tête de la frise */
const RANGEE = 76;
const TETE = 40;

/* la phase d'une mission */
type Phase = keyof typeof PHASES | 'sans';
const PHASE_CLAIRE: Record<Phase, string> = { ...PHASES, sans: 'Fiches poste sans mission' };
const ORDRE_PHASES: Phase[] = ['sur_place', 'avant', 'apres', 'a_dater', 'finie', 'sans'];
/* la santé d'une mission, en badge : son texte entier est au survol */
const TEINTE_SANTE: Record<Ligne['sante'], TeinteBadge> = { on: 'emeraude', risk: 'ambre', off: 'rouge' };
const SANTE_COURTE: Record<Ligne['sante'], string> = { on: 'Dans les temps', risk: 'À surveiller', off: 'En retard' };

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
  signaux?: string[];
};

/* les lignes de la frise : la logique de la page d'avant, recopiée */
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
    /* les fiches se rangent le soir même (21 h) ; le binôme a son constructeur */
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
                : signaux.length
                  ? ''
                  : 'Dans les temps',
        ...signaux,
      ]
        .filter(Boolean)
        .join(' · '),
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

export function AuditsEfferd() {
  const etat: any = useEtat();
  const pret = etat.phase === 'pret';
  const large = useLg();
  const [q, setQ] = useState('');
  const aujourdhui = useMemo(() => aujourdHui(), []);
  const auj = versJour(aujourdhui);
  const [filtre, setFiltre] = useState<Phase | null>(null);
  const [zoomCle, setZoomCle] = useState<Zoom>(ZOOM_DEFAUT);
  const zoom = ZOOMS.find((z) => z.cle === zoomCle)!;
  /* la colonne des missions : plus étroite sous 1024 px, comme celle des personnes du planning */
  const GAUCHE = large ? 300 : 184;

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
  /* x d'un jour dans la frise (à droite de la colonne des missions) */
  const xJour = (j: number) => (j - debutFrise) * zoom.px;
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
    /* les lundis, un sur deux aux échelles Trimestre et Année ; le 1er janvier 1970 est un jeudi */
    let j = debutFrise - ((debutFrise + 3) % 7);
    if (zoom.pas === 14 && Math.floor((j + 3) / 7) % 2 !== 0) j += 7;
    for (; j <= finFrise; j += zoom.pas) if (Math.abs(j - auj) * zoom.px > 40) r.push(j);
    return r;
  }, [debutFrise, finFrise, zoom.pas, zoom.px, auj]);

  const zone = useRef<HTMLDivElement>(null);
  /* « Aujourd'hui » : le jour au milieu de la partie visible de la frise */
  const allerAujourdhui = () => {
    const z = zone.current;
    if (z) z.scrollLeft = GAUCHE + xJour(auj) + zoom.px / 2 - (GAUCHE + (z.clientWidth - GAUCHE) / 2 + AUJ_DECALAGE);
  };
  const aDesLignes = nbLignes > 0;
  useLayoutEffect(allerAujourdhui, [zoom.cle, aDesLignes, GAUCHE]); // eslint-disable-line react-hooks/exhaustive-deps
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

  const rangee = (l: Ligne) => {
    const d0 = l.debut ? versJour(l.debut) : null;
    const d1 = l.fin ? versJour(l.fin) : d0;
    const xa = d0 !== null ? xJour(d0) : 0;
    const xb = d1 !== null ? xJour(d1 + 1) : 0;
    const pct = l.fiches.total ? Math.round((l.fiches.faites / l.fiches.total) * 100) : 0;
    const equipe = l.auditeurs.length ? l.auditeurs.map((a) => `${a.lettre} ${a.nom || 'à désigner'}`).join(', ') : 'Auditeurs à désigner';
    const noms = l.auditeurs.map((a) => a.nom).filter(Boolean);
    const suite = l.prochaine ? `${l.prochaine.titre}${l.prochaine.date ? `, ${jourCourt(versJour(l.prochaine.date))}` : ''}` : null;
    const passee = d0 !== null && xb < vu;
    const bord: CSSProperties = { left: vu + 12, top: (RANGEE - 24) / 2 };
    return (
      <div key={l.cle} role="row" className="flex border-b last:border-b-0" style={{ height: RANGEE }}>
        <div role="rowheader" className="sticky left-0 z-20 flex shrink-0 flex-col justify-center gap-1.5 border-r bg-card px-3" style={{ width: GAUCHE }}>
          <Link href={lienMission(l)} className="truncate font-medium text-sm hover:underline" title={`${l.nom} — ${l.dates}${l.lieu ? ` · ${l.lieu}` : ''} : ouvrir la mission`}>
            {l.nom}
          </Link>
          <div className="flex min-w-0 items-center gap-1.5">
            <Badge couleur={TEINTE_SANTE[l.sante]} titre={`Santé : ${l.santeTexte}`}>
              {l.phase === 'finie' ? 'Audit fini' : SANTE_COURTE[l.sante]}
            </Badge>
            {large && l.prio ? (
              <Badge couleur={TEINTE_PRIORITE[l.prio]} titre={`${NOM_PRIORITE[l.prio]} — ${l.prioTexte}`}>
                {NOM_PRIORITE[l.prio]}
              </Badge>
            ) : null}
            {large ? (
              <span className="min-w-0 truncate text-muted-foreground text-xs tabular-nums" title={`${PHASE_CLAIRE[l.phase]} · fiches poste ${l.fiches.faites}/${l.fiches.total}`}>
                {`${l.fiches.faites}/${l.fiches.total} fiches`}
              </span>
            ) : null}
            <span className="ms-auto flex shrink-0 items-center" title={equipe} aria-label={equipe}>
              {noms.length ? <GroupeAvatars noms={noms} max={2} /> : <span className="text-muted-foreground text-xs">À désigner</span>}
            </span>
          </div>
        </div>
        <div role="cell" className="relative shrink-0" style={{ width: largeur }}>
          {d0 === null ? (
            /* pas de barre sans date : le repère du bord de la frise dit ce qu'il reste à faire, et mène à la mission */
            <Bouton href={lienMission(l)} variante="outline" taille="xs" className="absolute" style={bord} title={`${l.nom} : ${l.phase === 'sans' ? 'préparer la mission (dates et équipe)' : 'fixer les dates de la mission'}`}>
              <ArrowRight {...I} data-icon="inline-start" />
              {l.phase === 'sans' ? 'Préparer la mission' : 'Dates à fixer'}
            </Bouton>
          ) : null}
          {passee ? (
            <Bouton
              variante="outline"
              taille="xs"
              className="absolute"
              style={bord}
              title={`${l.nom} : fini avant cette partie de la frise — y aller`}
              onClick={() => zone.current?.scrollTo({ left: Math.max(0, xa - 40), behavior: 'smooth' })}
            >
              <ArrowLeft {...I} data-icon="inline-start" />
              {jourCourt((d1 ?? d0) as number)}
            </Bouton>
          ) : null}
          {d0 !== null ? (
            <div style={{ visibility: passee ? 'hidden' : undefined }}>
              <span className="absolute truncate font-medium text-xs" style={{ left: xa, top: 12, maxWidth: Math.max(120, xb - xa) }}>
                {l.nom}
              </span>
              <Link
                href={lienMission(l)}
                className="absolute overflow-hidden rounded-md border bg-card shadow-xs outline-none hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                style={{ left: xa, width: Math.max(8, xb - xa), top: 32, height: 20 }}
                title={`${l.nom}, ${l.dates.charAt(0).toLowerCase()}${l.dates.slice(1)} · ${equipe} — ouvrir la mission`}
                aria-label={`${l.nom} : ouvrir la mission`}
              >
                <span className="absolute inset-y-0 left-0 bg-emerald-500/10" style={{ width: `${pct}%` }} aria-hidden="true" />
              </Link>
              <span className="absolute whitespace-nowrap text-muted-foreground text-xs" style={{ left: Math.max(xa, xb) + 8, top: 34 }}>
                {`${l.fiches.faites}/${l.fiches.total} fiches · ${PHASE_CLAIRE[l.phase]}${suite ? ` · ${suite}` : ''}${l.signaux?.length ? ` · ${l.signaux.join(' · ')}` : ''}`}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    );
  };

  return (
    <Page titre="Audits sur site">
      <Carte className="min-w-0 shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Audits sur site
              <Indice libelle="À propos : Audits sur site" texte="Qui va où, et quand : une ligne par mission d'audit sur site, du premier au dernier jour sur place. Une mission se prépare dans l'onglet Sur site du client." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs tabular-nums" title="Missions d'audit sur site, datées ou non">
              {nbMissions ? `${nbMissions} mission${nbMissions > 1 ? 's' : ''}` : 'Aucune mission'}
              {visibles.length !== toutes.length ? ` · ${visibles.length} montrée${visibles.length > 1 ? 's' : ''}` : ''}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-2">
            <Deroulant
              libelle="Vues"
              variante="ghost"
              taille="xs"
              className="text-muted-foreground"
              placement="bottom end"
              declencheur={
                <>
                  {filtre ? PHASE_CLAIRE[filtre] : 'Toutes les missions'}
                  <ChevronDown {...I} data-icon="inline-end" />
                </>
              }
              sections={[
                {
                  id: 'phases',
                  titre: 'Phase',
                  choix: 'unique',
                  coches: [filtre ?? 'toutes'],
                  elements: [
                    { id: 'toutes', texte: `Toutes les missions (${toutes.length})`, faire: () => setFiltre(null) },
                    ...ORDRE_PHASES.map((p) => ({ id: p, texte: `${PHASE_CLAIRE[p]} (${comptes[p]})`, faire: () => setFiltre(filtre === p ? null : p) })),
                  ],
                },
              ]}
            />
            <Bouton href="/etapes/audit-sur-site" variante="ghost" taille="icon-sm" className="text-muted-foreground" aria-label="L'étape Audit sur site" title="L'étape Audit sur site">
              <Route {...I} />
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
            <Recherche valeur={q} changer={setQ} libelle="Rechercher une mission" indication="Client, lieu, auditeur" className="max-w-xs" />
            {pret && nbLignes ? (
              <Bouton variante="outline" taille="default" onClick={allerAujourdhui}>
                Aujourd&apos;hui
              </Bouton>
            ) : null}
            <Deroulant
              libelle="Échelle de la frise"
              taille="default"
              declencheur={
                <>
                  <span className="text-muted-foreground">Échelle</span> {zoom.libelle}
                  <ChevronDown {...I} data-icon="inline-end" />
                </>
              }
              sections={[{ id: 'echelle', titre: 'Échelle de la frise', choix: 'unique', coches: [zoom.cle], elements: ZOOMS.map((z) => ({ id: z.cle, texte: z.libelle, faire: () => setZoomCle(z.cle) })) }]}
            />
            {q || filtre ? (
              <Bouton variante="ghost" taille="default" className="text-muted-foreground" onClick={() => (setQ(''), setFiltre(null))}>
                Effacer le filtre
                <X {...I} data-icon="inline-end" />
              </Bouton>
            ) : null}
          </div>
          {!pret ? (
            <p className="px-3 py-8 text-center text-muted-foreground text-sm">Lecture des missions…</p>
          ) : visibles.length === 0 ? (
            <Vide icone={<MapPin {...I} />} titre={toutes.length === 0 ? 'Aucun audit sur site' : recherche ? 'Aucune mission ne correspond' : 'Rien dans cette phase'}>
              {toutes.length === 0
                ? "Aucun audit sur site. Une mission se prépare dans l'onglet Sur site d'un client signé : ses dates et son équipe la posent ici."
                : recherche
                  ? 'Aucune mission ne correspond au filtre.'
                  : 'Rien dans cette phase.'}
            </Vide>
          ) : (
            <div ref={zone} onScroll={suivreDefilement} className="cn-rounded overflow-x-auto bg-card" role="region" aria-label="Frise des audits sur site" tabIndex={0}>
              <div role="table" aria-label="Missions d'audit sur site" className="relative" style={{ width: GAUCHE + largeur }}>
                {/* les traits des mois et d'aujourd'hui, sur toute la hauteur */}
                {mois.map((m) => (
                  <span key={m.j} aria-hidden="true" className="pointer-events-none absolute inset-y-0 border-l" style={{ left: GAUCHE + xJour(m.j) }} />
                ))}
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-10 w-px bg-foreground/20" style={{ left: GAUCHE + xJour(auj) + zoom.px / 2 }} />
                {/* la tête : les mois, les repères, aujourd'hui */}
                <div role="row" className="flex border-b text-muted-foreground text-xs" style={{ height: TETE }}>
                  <div role="columnheader" className="sticky left-0 z-20 flex shrink-0 items-center border-r bg-card px-3" style={{ width: GAUCHE }}>
                    Mission
                  </div>
                  <div role="columnheader" className="relative shrink-0" style={{ width: largeur }}>
                    <span className="sr-only">Calendrier</span>
                    {mois.map((m) => (
                      <span key={m.j} aria-hidden="true" className="absolute whitespace-nowrap font-medium text-foreground" style={{ left: xJour(m.j) + 6, top: 4 }}>
                        {m.libelle}
                      </span>
                    ))}
                    {reperes.map((j) => (
                      <span key={j} aria-hidden="true" className="absolute -translate-x-1/2 tabular-nums" style={{ left: xJour(j) + zoom.px / 2, bottom: 4 }}>
                        {new Date(j * JOUR).getUTCDate()}
                      </span>
                    ))}
                    <span className="absolute z-10 -translate-x-1/2 whitespace-nowrap rounded-sm bg-foreground px-1.5 font-medium text-background tabular-nums" style={{ left: xJour(auj) + zoom.px / 2, bottom: 3 }}>
                      {jourCourt(auj)}
                    </span>
                  </div>
                </div>
                {visibles.map(rangee)}
              </div>
            </div>
          )}
        </CarteContenu>
      </Carte>
    </Page>
  );
}

export default AuditsEfferd;
