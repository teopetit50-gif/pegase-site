/* ═════════════════════════════════════════════════════════════════════
   Omega Équipe › le planning de l'équipe, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Il sert deux pages : Équipe › Planning, et la vue d'office de l'Agenda
   (./Agenda.tsx). Le dessin reprend les pièces de la référence :
     la carte et son en-tête          → la barre (période, « Noter une
                                         absence », semaines, échelle)
     le tableau « At-risk deals »     → une rangée par personne séparée
                                         d'un filet, l'en-tête des jours
     l'évènement du calendrier        → un rendez-vous, un audit sur site
                                         (bordure, fond de carte, texte xs)
     la légende des graphiques        → la couleur du client (carré gris
                                         de la palette chart de la
                                         référence, qui est en gris)
     boutons, menus, avatar, badge    → ceux de la référence
   Tout ce que faisait le planning d'avant (../../daliro/PlanningEquipe.tsx)
   reste, avec la même logique, recopiée : personnes (associés, renforts),
   rendez-vous, audits sur site sur tous leurs jours, absences, jours en
   surcharge, « provisoire » (client pas encore noté), semaine ISO, mois,
   week-end, aujourd'hui ; un clic sur une case vide note une absence pour
   cette personne et ce jour, sur une absence la rouvre ; l'adresse garde
   ?lundi=…&densite=semaines|mois&type=associes|renforts. La fenêtre de
   l'absence (FenetreAbsenceEfferd, plus bas) est la Dialog de la référence, avec la logique de la fenêtre d'avant
   (../../daliro/PlanningEquipe.tsx, FenetreAbsence) recopiée ; les pages Membres et Agenda s'en servent aussi.

   14/12/2026, Teo : « je veux que ce soit plus visuel, là je ne sais pas où j'en suis dans la journée ; je veux que
   le planning soit le même design que celui qu'on avait avant ». La grille et les blocs reprennent donc le dessin
   d'avant, le « Schedule » de Float (mêmes classes fpl-, feuille ./planning-float.css) : blocs pleins à la couleur
   du client, contour seul quand le client n'est pas noté, pastille, week-end hachuré, jour en bleu. La barre du
   haut et l'échelle « Jours » restent celles de la refonte. En plus : les blocs d'un jour se rangent par heure
   (ils étaient triés comme du texte, 8 h après 20 h 30), un bloc terminé s'efface, le bloc en cours est entouré,
   et un trait « Maintenant » marque l'heure dans la colonne d'aujourd'hui.
   ═════════════════════════════════════════════════════════════════════ */

import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { CalendarOff, ChevronDown, ChevronLeft, ChevronRight, UserPlus } from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { ouRien, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { aujourdHui, cleJour } from '../../../lib/dates.js';
import { MOTIFS_ABSENCE, clePersonne, joursSurSite, personnesEquipe, quiDuRdv } from '../../../lib/equipe.js';
import { useMaintenant, type RdvPlanning } from '../../daliro/PlanningEquipe';
import { Deroulant } from '../menus';
import { Bouton, Carte, CarteContenu, CarteEntete, cx } from '../ui';
import { Champ, ENTREE, Fenetre, ListeNative, ZONE } from '../blocs';
import './planning-float.css';

/* Les lignes de la base arrivent de src/donnees, écrit en JavaScript : ces types nomment les champs que le planning lit. */
type LigneAbsence = { id: string; qui: string; du: string; au: string; motif: string; note?: string | null };
type LigneRenfort = { id: string; zone?: string | null };
type LigneClient = { id: string; nom: string; cree_le?: string | null };
type Interface = { ouvrirRdv: (rdv: RdvPlanning) => void };
export type RoutePlanning = { lundi?: string | null; densite?: string | null; type?: string | null };
type Brouillon = { qui?: string; du?: string; au?: string };

const JOUR = 86_400_000;
const JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const MOIS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
/* les couleurs de projet des captures de Float, dans l'ordre où elles y paraissent (le planning d'avant) */
const COULEURS = ['#2a0362', '#f9448f', '#304869', '#4dd3fe', '#155ff1', '#7b5cfa', '#1f9d74', '#f28c28'];
const CLAIRES = new Set(['#4dd3fe']);
/* l'audit sur site garde une couleur à lui, celle de Float pour un projet interne */
const COULEUR_AUDIT = '#1f9d74';
const COULEUR_SANS_CLIENT = '#304869';
const COULEUR_ABSENCE = '#e5484d';

/* 13/12/2026 (Teo : « c'est trop dézoomé ; au pire juste la vue des 5 ou 6 prochains jours ») : par défaut, six jours à
   partir d'aujourd'hui, en colonnes qui prennent toute la largeur ; « Semaines » et « Mois » restent dans le menu. */
type Densite = 'jours' | 'semaines' | 'mois';
type TypePlanning = 'associes' | 'renforts' | null;
const LARGEUR: Record<Densite, number> = { jours: 150, semaines: 96, mois: 40 };
const NB_JOURS: Record<Densite, number> = { jours: 6, semaines: 28, mois: 63 };
/* la colonne des personnes, la hauteur d'un bloc et le pas d'une voie (comme le planning d'avant) */
const GAUCHE = 232;
/* sous 680 px de planning visible, la colonne passe à 176 px sans rôle ni étiquette (le planning d'avant, float-planning.css) */
const GAUCHE_ETROITE = 176;
/** la largeur visible du planning (0 tant qu'il n'est pas posé) */
function useLargeur(el: HTMLElement | null) {
  const [largeur, setLargeur] = useState(0);
  useEffect(() => {
    if (!el) return;
    const o = new ResizeObserver(([e]) => setLargeur(Math.floor(e.contentRect.width)));
    o.observe(el);
    return () => o.disconnect();
  }, [el]);
  return largeur;
}
const HAUT = 80;
const PAS = 86;
/* la place du trait « Maintenant » dans la colonne d'aujourd'hui : les blocs qui viennent descendent d'autant */
const DECAL = 24;
/* un rendez-vous sans heure de fin compte une demi-heure */
const DUREE_DEFAUT = 30 * 60_000;

const num = (iso: string) => {
  const [a, m, j] = iso.slice(0, 10).split('-').map(Number);
  return Math.floor(Date.UTC(a, (m || 1) - 1, j || 1) / JOUR);
};
const iso = (n: number) => new Date(n * JOUR).toISOString().slice(0, 10);
const lundiDe = (jour: string) => {
  const n = num(jour);
  return iso(n - ((n + 3) % 7));
};
const decaler = (lundi: string, semaines: number) => iso(num(lundi) + semaines * 7);
/* le numéro de semaine ISO */
const semaineIso = (n: number) => {
  const d = new Date(n * JOUR);
  const jeudi = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 3 - ((d.getUTCDay() + 6) % 7)));
  const debut = new Date(Date.UTC(jeudi.getUTCFullYear(), 0, 4));
  return 1 + Math.round(((jeudi.getTime() - debut.getTime()) / JOUR - 3 + ((debut.getUTCDay() + 6) % 7)) / 7);
};
/* « 9h », « 10h30 » */
const hm = (d: Date) => `${d.getHours()}h${d.getMinutes() ? String(d.getMinutes()).padStart(2, '0') : ''}`;
/* un rappel porte le nom que l'app lui donne partout (« Rappel ») : la plupart sont des choses à faire, pas des gens à rappeler */
const TYPE_RDV: Record<string, string> = { rdv: 'rendez-vous', call: 'call', recontact: 'rappel' };
/* un nom ramené à ses lettres, sans accents ni ponctuation, pour le retrouver dans un titre */
const norme = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const initiales = (nom: string) =>
  nom
    .replace(/[^\p{L}\s-]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter((m) => m.length > 1 || /\p{Lu}/u.test(m))
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? '')
    .join('');

type Bloc = {
  id: string;
  genre: 'rdv' | 'audit';
  ligne1: string;
  ligne2: string;
  ligne3: string | null;
  heures: string | null;
  pastille: string;
  couleur: string;
  provisoire: boolean;
  fait: boolean;
  /** le début et la fin en millisecondes (rien pour un audit sur site, qui prend ses jours entiers) */
  debut: number | null;
  fin: number | null;
  /** où il en est par rapport à maintenant : terminé, en cours, ou rien (à venir) */
  etat: 'passe' | 'encours' | null;
  a: number;
  b: number;
  voie: number;
  ouvrir: () => void;
};
type Absence = { id: string; a: number; b: number; voie: number; ligne: LigneAbsence };
type Personne = { cle: string; nom: string; genre: 'associe' | 'renfort'; role: string; etiquette: string | null; renfort: LigneRenfort | null; blocs: Bloc[]; absences: Absence[]; voies: number; surcharge: Set<number>; /** la voie devant laquelle passe le trait « Maintenant », aujourd'hui */ trait: number | null };

/* Le même planning sert d'Agenda : chemin = l'adresse de la page, ouvrirRdv = le détail de l'Agenda au lieu de la
   fenêtre, marque = l'étape du rendez-vous et où il en est, en troisième ligne du bloc. */
export function PlanningEfferd({
  route,
  chemin = '/equipe/planning',
  ouvrirRdv,
  marque,
  titrePage = false,
}: {
  route: RoutePlanning;
  chemin?: string;
  ouvrirRdv?: (r: RdvPlanning) => void;
  marque?: (r: RdvPlanning) => string | null;
  /** la page Équipe › Planning porte son titre (h1) ; dans l'Agenda, la page a déjà le sien */
  titrePage?: boolean;
}) {
  const etat = useEtat();
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans (FournisseurInterface)
  const auj = aujourdHui();
  const maintenant = useMaintenant();
  const densite: Densite = route.densite === 'mois' ? 'mois' : route.densite === 'semaines' ? 'semaines' : 'jours';
  const dateDonnee = /^\d{4}-\d{2}-\d{2}$/.test(route.lundi || '') ? route.lundi! : null;
  /* en jours, la fenêtre part du jour donné (aujourd'hui par défaut) ; en semaines et en mois, du lundi */
  const lundi = densite === 'jours' ? dateDonnee || auj : lundiDe(dateDonnee || auj);
  const type: TypePlanning = route.type === 'associes' || route.type === 'renforts' ? route.type : null;
  const [fenetre, setFenetre] = useState<{ absence: LigneAbsence | null; brouillon?: Brouillon } | null>(null);

  const aller = (suite: { lundi?: string | null; densite?: Densite; type?: TypePlanning }) => {
    const l = 'lundi' in suite ? suite.lundi : route.lundi ? lundi : null;
    const d = suite.densite ?? densite;
    const t = 'type' in suite ? suite.type : type;
    const q = new URLSearchParams();
    if (l) q.set('lundi', l);
    if (d !== 'jours') q.set('densite', d);
    if (t) q.set('type', t);
    const s = q.toString();
    naviguer(`${chemin}${s ? `?${s}` : ''}`);
  };

  const l0 = num(lundi);
  const [region, setRegion] = useState<HTMLDivElement | null>(null);
  const largeur = useLargeur(region);
  const etroit = largeur > 0 && largeur < 680;
  const gauche = etroit ? GAUCHE_ETROITE : GAUCHE;
  /* en jours : six colonnes d'au moins 150 px qui se partagent toute la largeur ; moins de jours quand la place manque
     (cinq sur un écran de portable, un ou deux sur un téléphone), jamais de défilement de côté */
  const n = densite === 'jours' ? (largeur ? Math.max(largeur >= 400 ? 2 : 1, Math.min(NB_JOURS.jours, Math.floor((largeur - gauche) / LARGEUR.jours))) : NB_JOURS.jours) : NB_JOURS[densite];
  const W = densite === 'jours' ? Math.max(n === 1 ? LARGEUR.jours : 120, Math.floor((largeur - gauche) / n)) : LARGEUR[densite];
  const nAuj = num(auj);
  const jours = Array.from({ length: n }, (_, i) => l0 + i);

  const clients = useMemo(() => new Map<string, LigneClient>(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  /* une couleur par client, qui ne bouge pas quand on change de semaine */
  const couleurDe = useMemo(() => {
    const m = new Map<string, string>();
    [...etat.clients].sort((a: LigneClient, b: LigneClient) => String(a.cree_le).localeCompare(String(b.cree_le))).forEach((c: LigneClient, i: number) => m.set(c.id, COULEURS[i % COULEURS.length]));
    return m;
  }, [etat.clients]);

  /* 14/12/2026, Teo, devant les blocs en contour gris des rappels sans client : « j'aime pas ce design-là » ; puis,
     devant tous les blocs colorés par client : « trop de couleur ». Donc : tous les blocs sont pleins, la couleur du
     client va aux vrais rendez-vous (rendez-vous, appel ou visio), et un rappel sans fiche garde la teinte unie des
     blocs sans client. Un vrai rendez-vous sans fiche prend la couleur du client que son titre cite (« Visio Synergie
     BTP ») : le nom entier doit s'y lire et faire au moins cinq lettres. Rien n'est écrit en base. */
  const nomsClients = useMemo(
    () =>
      etat.clients
        .map((c: LigneClient) => ({ id: c.id, cle: norme(c.nom || '') }))
        .filter((c: { cle: string }) => c.cle.length >= 5)
        .sort((a: { cle: string }, b: { cle: string }) => b.cle.length - a.cle.length),
    [etat.clients],
  );

  const personnes = useMemo(() => {
    const m = new Map<string, Personne>();
    for (const p of personnesEquipe(etat.renforts || []))
      m.set(p.cle, { cle: p.cle, nom: p.nom, genre: p.genre as Personne['genre'], role: p.genre === 'associe' ? p.detail || 'Associé' : p.role, etiquette: p.genre === 'associe' ? 'Associé' : p.renfort?.zone || 'Renfort', renfort: p.renfort, blocs: [], absences: [], voies: 1, surcharge: new Set(), trait: null });
    const dans = (a: number, b: number) => !(b < l0 || a > l0 + n - 1);

    /* les rendez-vous de chacun, ni annulés ni à la corbeille */
    for (const r of etat.rdv || []) {
      if (r.supprime_le || r.annule_le || !r.debut) continue;
      const qui = quiDuRdv(r);
      const pers = qui ? m.get(clePersonne(qui)) : null;
      if (!pers) continue;
      const jour = num(cleJour(new Date(r.debut)));
      if (!dans(jour, jour)) continue;
      const client = r.client_id ? clients.get(r.client_id) : null;
      const titreNorme = client ? '' : ` ${norme(r.titre || '')} `;
      const cite = client || r.type === 'recontact' ? null : nomsClients.find((c: { cle: string }) => titreNorme.includes(` ${c.cle} `));
      const debut = new Date(r.debut);
      const fin = r.fin ? new Date(r.fin) : r.duree_min ? new Date(debut.getTime() + r.duree_min * 60000) : null;
      const finMs = fin ? fin.getTime() : debut.getTime() + DUREE_DEFAUT;
      const etatBloc: Bloc['etat'] = finMs <= maintenant ? 'passe' : debut.getTime() <= maintenant ? 'encours' : null;
      pers.blocs.push({
        id: `r-${r.id}`,
        genre: 'rdv',
        ligne1: r.titre || 'Rendez-vous',
        ligne2: client?.nom || r.invite_nom || (r.type === 'recontact' ? '' : 'Sans client'),
        ligne3: marque?.(r) || r.lieu || null,
        heures: `${hm(debut)}${fin ? `–${hm(fin)}` : ''}`,
        pastille: r.fait ? 'fait' : etatBloc === 'encours' ? 'en cours' : TYPE_RDV[r.type] || 'rendez-vous',
        couleur: client ? couleurDe.get(client.id) || COULEURS[0] : (cite && couleurDe.get(cite.id)) || COULEUR_SANS_CLIENT,
        provisoire: false,
        fait: !!r.fait,
        debut: debut.getTime(),
        fin: finMs,
        etat: r.fait ? null : etatBloc,
        a: jour,
        b: jour,
        voie: 0,
        ouvrir: () => (ouvrirRdv ? ouvrirRdv(r) : ui.ouvrirRdv(r)),
      });
    }
    /* les jours d'audit sur site de chaque auditeur */
    for (const j of joursSurSite(etat.missions || [])) {
      const pers = m.get(j.cle);
      if (!pers) continue;
      const a = num(j.du);
      const b = num(j.au || j.du);
      if (!dans(a, b)) continue;
      const client = clients.get(j.mission.client_id);
      const fini = b < nAuj;
      pers.blocs.push({
        id: `m-${j.mission.id}-${j.cle}`,
        genre: 'audit',
        ligne1: 'Audit sur site',
        ligne2: client?.nom || 'Client',
        ligne3: j.mission.lieu || null,
        heures: null,
        pastille: fini ? 'fait' : 'sur place',
        couleur: COULEUR_AUDIT,
        provisoire: false,
        fait: fini,
        debut: null,
        fin: null,
        etat: null,
        a,
        b,
        voie: 0,
        ouvrir: () => naviguer(`/clients/${j.mission.client_id}?onglet=sur-site&poste=mission`),
      });
    }
    /* les absences */
    for (const ab of etat.absences || []) {
      if (ab.supprime_le) continue;
      const pers = m.get(clePersonne(ab.qui));
      if (!pers) continue;
      const a = num(ab.du);
      const b = num(ab.au);
      if (dans(a, b)) pers.absences.push({ id: ab.id, a, b, voie: 0, ligne: ab });
    }
    for (const pers of m.values()) {
      /* par jour, les plus longs d'abord, puis par heure de début : l'heure se compare en nombre (en texte, « 10h » passait
         avant « 8h », et 8 h se retrouvait sous 20 h 30) */
      pers.blocs.sort((x, y) => x.a - y.a || y.b - y.a - (x.b - x.a) || (x.debut ?? 0) - (y.debut ?? 0) || (x.fin ?? 0) - (y.fin ?? 0));
      /* une absence prend sa voie comme un bloc : un audit le même jour passe au-dessus sans la couvrir */
      const ranges: { a: number; voie: number; b: number }[] = [...pers.absences, ...pers.blocs].sort((x, y) => x.a - y.a || Number(pers.blocs.includes(x as Bloc)) - Number(pers.blocs.includes(y as Bloc)));
      const fins: number[] = [];
      for (const bl of ranges) {
        let v = fins.findIndex((f) => bl.a > f);
        if (v < 0) {
          v = fins.length;
          fins.push(0);
        }
        fins[v] = bl.b;
        bl.voie = v;
      }
      pers.voies = Math.max(1, fins.length);
      /* le trait « Maintenant » : devant le premier rendez-vous d'aujourd'hui qui n'est pas terminé ; après le dernier s'ils le sont tous */
      const duJour = pers.blocs.filter((bl) => bl.a === nAuj && bl.b === nAuj && bl.debut !== null).sort((x, y) => x.voie - y.voie);
      if (duJour.length && nAuj >= l0 && nAuj <= l0 + n - 1) {
        const suivant = duJour.find((bl) => (bl.fin ?? 0) > maintenant);
        pers.trait = suivant ? suivant.voie : duJour[duJour.length - 1].voie + 1;
      }
      const compte = new Map<number, number>();
      for (const bl of pers.blocs) for (let d = Math.max(bl.a, l0); d <= Math.min(bl.b, l0 + n - 1); d++) compte.set(d, (compte.get(d) ?? 0) + 1);
      /* deux audits ou un audit et un rendez-vous le même jour : surcharge ; plusieurs rendez-vous un même jour, non */
      for (const [d] of compte) {
        const ici = pers.blocs.filter((bl) => bl.a <= d && bl.b >= d);
        if (ici.some((bl) => bl.genre === 'audit') && ici.length > 1) pers.surcharge.add(d);
      }
      /* un engagement pendant une absence : le jour est en surcharge */
      for (const ab of pers.absences) for (let d = Math.max(ab.a, l0); d <= Math.min(ab.b, l0 + n - 1); d++) if (compte.has(d)) pers.surcharge.add(d);
    }
    return [...m.values()].filter((x) => !type || (type === 'associes' ? x.genre === 'associe' : x.genre === 'renfort'));
  }, [etat.renforts, etat.rdv, etat.missions, etat.absences, clients, couleurDe, nomsClients, l0, n, nAuj, type, ui, ouvrirRdv, marque, maintenant]);

  const fin = new Date((l0 + n - 1) * JOUR);
  const debut = new Date(l0 * JOUR);
  const titre =
    n === 1
      ? `${fin.getUTCDate()} ${MOIS[fin.getUTCMonth()].toLowerCase()} ${fin.getUTCFullYear()}`
      : `${debut.getUTCDate()} ${MOIS[debut.getUTCMonth()].toLowerCase()} – ${fin.getUTCDate()} ${MOIS[fin.getUTCMonth()].toLowerCase()} ${fin.getUTCFullYear()}`;
  const dateCourte = (d: number) => {
    const x = new Date(d * JOUR);
    return `${JOURS[(d + 3) % 7].toLowerCase()} ${x.getUTCDate()} ${MOIS[x.getUTCMonth()].toLowerCase()}`;
  };
  const TYPES = [
    { cle: null, id: 'tous', libelle: "Toute l'équipe" },
    { cle: 'associes' as const, id: 'associes', libelle: 'Associés' },
    { cle: 'renforts' as const, id: 'renforts', libelle: 'Renforts' },
  ];
  const coupe = (a: number, b: number) => (a < l0 ? 'avant' : b > l0 + n - 1 ? 'apres' : undefined);
  const aujVisible = nAuj >= l0 && nAuj < l0 + n;
  /* à l'ouverture, si le trait « Maintenant » est sous le bas de la zone visible, la zone du planning (elle seule, pas la
     page) descend jusqu'à lui, une seule fois */
  const refTrait = useRef<HTMLSpanElement | null>(null);
  const dejaMontre = useRef(false);
  const pret = largeur > 0 && personnes.some((p) => p.trait !== null);
  useEffect(() => {
    const el = refTrait.current;
    if (!pret || !el || !region || dejaMontre.current) return;
    dejaMontre.current = true;
    const r = el.getBoundingClientRect();
    const z = region.getBoundingClientRect();
    const haut = Math.max(z.top, 0) + 48; // sous les têtes des jours
    const bas = Math.min(z.bottom, window.innerHeight);
    if (r.bottom > bas - 96 || r.top < haut) region.scrollTop += r.top - (haut + bas) / 2;
  }, [pret, region]);
  let traitPose = false;

  return (
    <>
      {titrePage ? <h1 className="sr-only">Planning de l&apos;équipe</h1> : null}
      {/* page Planning seule : la carte descend jusqu'en bas de la fenêtre (13/12/2026, Teo : « l'agenda ne va pas jusqu'en bas ») */}
      <Carte className={cx('min-w-0', titrePage ? 'min-h-0 flex-1' : 'shrink-0')}>
        <CarteEntete className="flex-wrap gap-2">
          <p className="font-medium text-sm tabular-nums">{titre}</p>
          <div data-slot="card-action" className="flex flex-wrap items-center gap-2">
            <Bouton variante="outline" taille="sm" onClick={() => setFenetre({ absence: null })}>
              <CalendarOff aria-hidden="true" data-icon="inline-start" />
              Noter une absence
            </Bouton>
            <Bouton variante="outline" taille="icon-sm" aria-label={densite === 'jours' ? 'Jours précédents' : 'Semaine précédente'} title={densite === 'jours' ? 'Jours précédents' : 'Semaine précédente'} onClick={() => aller({ lundi: densite === 'jours' ? iso(l0 - n) : decaler(lundi, -1) })}>
              <ChevronLeft aria-hidden="true" />
            </Bouton>
            <Bouton variante="outline" taille="icon-sm" aria-label={densite === 'jours' ? 'Jours suivants' : 'Semaine suivante'} title={densite === 'jours' ? 'Jours suivants' : 'Semaine suivante'} onClick={() => aller({ lundi: densite === 'jours' ? iso(l0 + n) : decaler(lundi, 1) })}>
              <ChevronRight aria-hidden="true" />
            </Bouton>
            <Bouton variante="outline" taille="sm" onClick={() => aller({ lundi: null })}>
              Aujourd&apos;hui
            </Bouton>
            <Deroulant
              libelle="Échelle du planning"
              placement="bottom end"
              declencheur={
                <>
                  {densite === 'jours' ? 'Jours' : densite === 'semaines' ? 'Semaines' : 'Mois'}
                  <ChevronDown aria-hidden="true" data-icon="inline-end" />
                </>
              }
              sections={[
                {
                  id: 'echelle',
                  choix: 'unique',
                  coches: [densite],
                  elements: [
                    { id: 'jours', texte: 'Jours (5 ou 6)', faire: () => aller({ densite: 'jours' }) },
                    { id: 'semaines', texte: 'Semaines (4 semaines)', faire: () => aller({ densite: 'semaines' }) },
                    { id: 'mois', texte: 'Mois (9 semaines)', faire: () => aller({ densite: 'mois' }) },
                  ],
                },
              ]}
            />
          </div>
        </CarteEntete>
        <CarteContenu className={cx(titrePage && 'flex min-h-0 flex-1 flex-col')}>
          {/* la grille et les blocs : le dessin d'avant (le « Schedule » de Float, ./planning-float.css). Comme avant, la zone
              défile dans les deux sens : les jours restent en haut, les personnes à gauche. */}
          <div
            ref={setRegion}
            className={cx('fpl cn-rounded', titrePage && 'flex flex-col')}
            data-page={titrePage ? '' : undefined}
            style={{ '--fpl-jour': `${W}px`, '--fpl-gauche': `${gauche}px` } as CSSProperties}
            data-densite={densite}
            data-etroit={etroit ? '' : undefined}
            role="region"
            aria-label={`Planning de l'équipe, ${titre}`}
            tabIndex={0}
          >
            <div className={cx(titrePage && 'flex flex-1 flex-col')} style={{ width: gauche + n * W }}>
              {/* les têtes : le coin (ajouter, qui), puis la semaine, le mois et le jour */}
              <div className="fpl-tetes">
                <div className="fpl-coin">
                  <Bouton href="/equipe" variante="ghost" taille="icon-sm" aria-label="Ajouter un renfort, dans la page Renforts" title="Ajouter un renfort (page Renforts)">
                    <UserPlus aria-hidden="true" />
                  </Bouton>
                  <Deroulant
                    libelle="Personnes montrées"
                    variante="ghost"
                    declencheur={
                      <>
                        {TYPES.find((t) => t.cle === type)?.libelle}
                        <ChevronDown aria-hidden="true" data-icon="inline-end" />
                      </>
                    }
                    sections={[{ id: 'qui', choix: 'unique', coches: [TYPES.find((t) => t.cle === type)?.id ?? 'tous'], elements: TYPES.map((t) => ({ id: t.id, texte: t.libelle, faire: () => aller({ type: t.cle }) })) }]}
                  />
                </div>
                <div className="fpl-jours" aria-hidden="true">
                  {jours.map((d, i) => {
                    const date = new Date(d * JOUR);
                    const lundiIci = (d + 3) % 7 === 0;
                    const premierDuMois = date.getUTCDate() === 1 || i === 0;
                    return (
                      <div key={d} className="fpl-jour" data-auj={d === nAuj ? '' : undefined} data-we={(d + 3) % 7 >= 5 ? '' : undefined}>
                        <span className="fpl-jour-haut">
                          {lundiIci ? <span className="fpl-semaine">{semaineIso(d)}</span> : null}
                          {premierDuMois ? <span className="fpl-mois">{MOIS[date.getUTCMonth()]}</span> : null}
                        </span>
                        <span className="fpl-jour-nom">{densite === 'mois' ? date.getUTCDate() : `${JOURS[(d + 3) % 7]} ${date.getUTCDate()}`}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {personnes.length ? null : <p className="fpl-vide">Aucun renfort pour l&apos;instant : ajoutez-les dans la page Renforts.</p>}
              {personnes.map((pers) => {
                const trait = aujVisible ? pers.trait : null;
                /* le trait de la première ligne qui en a un sert de repère pour descendre jusqu'à lui à l'ouverture */
                const repere = trait !== null && !traitPose;
                if (repere) traitPose = true;
                return (
                  <div key={pers.cle} className="fpl-ligne" style={{ height: Math.max(112, 14 + pers.voies * PAS + (trait !== null ? DECAL : 0)) }}>
                    <div className="fpl-personne">
                      <span className="fpl-avatar" aria-hidden="true">
                        {initiales(pers.nom) || '?'}
                      </span>
                      <span className="fpl-personne-texte">
                        <Link href={pers.renfort ? '/equipe' : '/equipe/membres'} className="fpl-nom">
                          {pers.nom}
                        </Link>
                        {etroit ? null : (
                          <span className="fpl-role" title={pers.role}>
                            {pers.role}
                          </span>
                        )}
                        {pers.etiquette && !etroit ? <span className="fpl-etiquette">{pers.etiquette}</span> : null}
                      </span>
                    </div>
                    <div className="fpl-piste" style={{ width: n * W }}>
                      {jours.map((d, i) => (
                        <span
                          key={d}
                          className="fpl-case"
                          style={{ left: i * W, width: W, cursor: 'cell' }}
                          data-we={(d + 3) % 7 >= 5 ? '' : undefined}
                          data-surcharge={pers.surcharge.has(d) ? '' : undefined}
                          title={`${pers.nom}, ${dateCourte(d)} : cliquez pour noter une absence`}
                          onClick={() => setFenetre({ absence: null, brouillon: { qui: pers.nom, du: iso(d), au: iso(d) } })}
                        />
                      ))}
                      {aujVisible ? <span className="fpl-aujourdhui" style={{ left: (nAuj - l0) * W }} aria-hidden="true" /> : null}
                      {pers.absences.map((ab) => {
                        const a = Math.max(ab.a, l0) - l0;
                        const b = Math.min(ab.b, l0 + n - 1) - l0;
                        const motif = (MOTIFS_ABSENCE as Record<string, string>)[ab.ligne.motif] || null;
                        const titreAb = `${pers.nom} absent du ${dateCourte(ab.a)} au ${dateCourte(ab.b)}${motif ? ` (${motif.toLowerCase()})` : ''}${ab.ligne.note ? ` · ${ab.ligne.note}` : ''} — cliquez pour la modifier`;
                        return (
                          <Fragment key={ab.id}>
                            <button type="button" className="fpl-absence" style={{ left: a * W, width: (b - a + 1) * W }} title={titreAb} aria-hidden="true" tabIndex={-1} onClick={() => setFenetre({ absence: ab.ligne })} />
                            <button
                              type="button"
                              className="fpl-bloc"
                              style={{ left: a * W + 3, width: (b - a + 1) * W - 6, top: 6 + ab.voie * PAS, height: HAUT, '--fpl-c': COULEUR_ABSENCE } as CSSProperties}
                              data-provisoire=""
                              data-coupe={coupe(ab.a, ab.b)}
                              title={titreAb}
                              aria-label={titreAb}
                              onClick={() => setFenetre({ absence: ab.ligne })}
                            >
                              <span className="fpl-bloc-ligne fpl-bloc-ligne--1">Absence</span>
                              {motif ? <span className="fpl-bloc-ligne">{motif}</span> : null}
                              {ab.ligne.note ? <span className="fpl-bloc-ligne">{ab.ligne.note}</span> : null}
                            </button>
                          </Fragment>
                        );
                      })}
                      {pers.blocs.map((bl) => {
                        const a = Math.max(bl.a, l0) - l0;
                        const b = Math.min(bl.b, l0 + n - 1) - l0;
                        /* dans la colonne d'aujourd'hui, les rendez-vous qui viennent passent sous le trait « Maintenant » */
                        const sousLeTrait = trait !== null && bl.a === nAuj && bl.b === nAuj && bl.debut !== null && bl.voie >= trait;
                        return (
                          <button
                            key={bl.id}
                            type="button"
                            className="fpl-bloc"
                            style={{ left: a * W + 3, width: Math.max(1, b - a + 1) * W - 6, top: 6 + bl.voie * PAS + (sousLeTrait ? DECAL : 0), height: HAUT, '--fpl-c': bl.couleur } as CSSProperties}
                            data-provisoire={bl.provisoire ? '' : undefined}
                            data-fait={bl.fait ? '' : undefined}
                            data-passe={bl.etat === 'passe' ? '' : undefined}
                            data-encours={bl.etat === 'encours' ? '' : undefined}
                            data-clair={CLAIRES.has(bl.couleur) ? '' : undefined}
                            data-coupe={coupe(bl.a, bl.b)}
                            title={`${[bl.ligne1, bl.ligne2, bl.ligne3].filter(Boolean).join(' · ')} · ${pers.nom}${bl.heures ? ` · ${bl.heures}` : ''} · ${bl.pastille}`}
                            onClick={bl.ouvrir}
                          >
                            <span className="fpl-bloc-ligne fpl-bloc-ligne--1">
                              {bl.heures ? <span className="fpl-heures">{bl.heures}</span> : null}
                              {bl.ligne1}
                            </span>
                            {bl.ligne2 ? <span className="fpl-bloc-ligne">{bl.ligne2}</span> : null}
                            {bl.ligne3 ? <span className="fpl-bloc-ligne">{bl.ligne3}</span> : null}
                            <span className="fpl-pastille">{bl.pastille}</span>
                          </button>
                        );
                      })}
                      {trait !== null ? (
                        <span ref={repere ? refTrait : undefined} className="fpl-maintenant" style={{ left: (nAuj - l0) * W, width: W, top: 6 + trait * PAS }} title={`Maintenant : ${hm(new Date(maintenant))}`}>
                          {densite === 'mois' ? null : <span className="fpl-maintenant-texte">{densite === 'jours' ? `Maintenant · ${hm(new Date(maintenant))}` : hm(new Date(maintenant))}</span>}
                        </span>
                      ) : null}
                    </div>
                  </div>
                );
              })}
              {/* le bas de la page : les colonnes des jours continuent jusqu'au bord de la carte */}
              {titrePage ? (
                <div className="fpl-ligne fpl-ligne--bas" aria-hidden="true">
                  <div className="fpl-personne" />
                  <div className="fpl-piste" style={{ width: n * W }}>
                    {jours.map((d, i) => (
                      <span key={d} className="fpl-case" style={{ left: i * W, width: W }} data-we={(d + 3) % 7 >= 5 ? '' : undefined} />
                    ))}
                    {aujVisible ? <span className="fpl-aujourdhui" style={{ left: (nAuj - l0) * W }} /> : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </CarteContenu>
      </Carte>
      {fenetre ? (
        <FenetreAbsenceEfferd absence={fenetre.absence} brouillon={fenetre.brouillon} fermer={() => setFenetre(null)} />
      ) : null}
    </>
  );
}

/* ═════════ la fenêtre d'une absence : la noter, la modifier, la retirer ═════════ */
type ChampsAbsence = { qui: string; renfort_id: string | null; du: string; au: string; motif: string; note: unknown };
type DepotAbsences = { creerAbsence: (champs: ChampsAbsence) => Promise<unknown>; modifierAbsence: (id: string, champs: ChampsAbsence) => Promise<unknown>; supprimerAbsence: (id: string) => Promise<unknown> };
type Confirmer = { confirmer: (demande: { titre: string; texte: string; libelle: string; faire: () => unknown; fait: string }) => void };
const VIDE_ABSENCE = { qui: '', du: '', au: '', motif: 'conges', note: '' };

export function FenetreAbsenceEfferd({ absence, brouillon, fermer }: { absence: LigneAbsence | null; brouillon?: Partial<typeof VIDE_ABSENCE>; fermer: () => void }) {
  /* src/main.jsx et la coquille posent toujours ces deux contextes au-dessus des écrans (FournisseurDepot, FournisseurInterface) */
  const depot: DepotAbsences = useDepot()!;
  const etat = useEtat();
  const ui: Confirmer = useInterface()!;
  const personnes = useMemo(() => personnesEquipe(etat.renforts || []), [etat.renforts]);
  const [f, setF] = useState(() => (absence ? { qui: absence.qui, du: absence.du, au: absence.au, motif: absence.motif, note: absence.note || '' } : { ...VIDE_ABSENCE, du: aujourdHui(), au: aujourdHui(), qui: etat.membre?.nom || 'Teo', ...brouillon }));
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const champ = (cle: keyof typeof VIDE_ABSENCE) => ({ id: `absence-${cle}`, value: String(f[cle] ?? ''), onChange: (e: { target: { value: string } }) => setF({ ...f, [cle]: e.target.value }) });
  async function enregistrer(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!f.qui.trim()) return setErreur('Dites qui est absent.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.du) || !/^\d{4}-\d{2}-\d{2}$/.test(f.au)) return setErreur('Les deux dates sont obligatoires.');
    if (f.au < f.du) return setErreur('Le dernier jour vient avant le premier.');
    setErreur(null);
    setEnvoi(true);
    const renfort = personnes.find((p: { cle: string }) => p.cle === clePersonne(f.qui))?.renfort;
    const champs = { qui: f.qui.trim(), renfort_id: renfort?.id ?? null, du: f.du, au: f.au, motif: f.motif, note: ouRien(f.note) };
    const reussi = await tenter(() => (absence ? depot.modifierAbsence(absence.id, champs) : depot.creerAbsence(champs)), absence ? 'Absence modifiée' : 'Absence notée sur le planning');
    setEnvoi(false);
    if (reussi) fermer();
  }
  const retirer = () => {
    fermer();
    /* le bouton « Retirer » n'existe que pour une absence déjà notée */
    ui.confirmer({
      titre: 'Retirer cette absence ?',
      texte: `${absence!.qui} ne sera plus noté absent du ${absence!.du.split('-').reverse().join('/')} au ${absence!.au.split('-').reverse().join('/')}. La ligne reste gardée dans la base.`,
      libelle: 'Retirer',
      faire: () => depot.supprimerAbsence(absence!.id),
      fait: 'Absence retirée du planning',
    });
  };
  const erreurDates = erreur === 'Les deux dates sont obligatoires.' || erreur === 'Le dernier jour vient avant le premier.';
  return (
    <Fenetre
      ouverte
      fermer={fermer}
      fermable={!envoi}
      titre={absence ? `Absence de ${absence.qui}` : 'Noter une absence'}
      description="Une absence se voit sur le planning de l'équipe ; un rendez-vous ou un audit le même jour met la journée en surcharge."
      pied={
        <>
          {absence ? (
            <Bouton variante="destructive" className="mr-auto" disabled={envoi} onClick={retirer}>
              Retirer
            </Bouton>
          ) : null}
          <Bouton variante="outline" disabled={envoi} onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton type="submit" form="efd-form-absence" disabled={envoi}>
            {envoi ? 'Enregistrement…' : absence ? 'Enregistrer' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="efd-form-absence" className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => void enregistrer(e)}>
        <Champ libelle="Qui" pour="absence-qui" className="sm:col-span-2" erreur={erreur === 'Dites qui est absent.' ? erreur : undefined}>
          <ListeNative {...champ('qui')}>
            {personnes.map((p: { cle: string; nom: string }) => (
              <option key={p.cle} value={p.nom}>
                {p.nom}
              </option>
            ))}
            {f.qui && !personnes.some((p: { cle: string }) => p.cle === clePersonne(f.qui)) ? <option value={f.qui}>{f.qui}</option> : null}
          </ListeNative>
        </Champ>
        <Champ libelle="Premier jour" pour="absence-du">
          <input className={ENTREE} type="date" {...champ('du')} onChange={(e) => setF({ ...f, du: e.target.value, au: !f.au || f.au < e.target.value ? e.target.value : f.au })} />
        </Champ>
        <Champ libelle="Dernier jour" pour="absence-au" erreur={erreurDates ? erreur : undefined}>
          <input className={ENTREE} type="date" min={f.du || undefined} aria-invalid={erreurDates || undefined} {...champ('au')} />
        </Champ>
        <Champ libelle="Motif" pour="absence-motif" className="sm:col-span-2">
          <ListeNative {...champ('motif')}>
            {Object.entries(MOTIFS_ABSENCE as Record<string, string>).map(([cle, libelle]) => (
              <option key={cle} value={cle}>
                {libelle}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Note" pour="absence-note" className="sm:col-span-2">
          <textarea className={ZONE} rows={3} placeholder="Facultatif : qui le remplace, joignable ou non…" {...champ('note')} />
        </Champ>
      </form>
    </Fenetre>
  );
}

/** La page Équipe › Planning : le planning seul, dans le cadre des pages refaites. */
export function PlanningEquipeEfferd({ route }: { route: RoutePlanning }) {
  return (
    <div className="efd flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto p-4">
      <PlanningEfferd route={route} titrePage />
    </div>
  );
}
