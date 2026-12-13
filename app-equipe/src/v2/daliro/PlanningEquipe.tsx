/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Équipe › Planning (06/12/2026 ; Teo : « je veux la page
   équipe où tout ce qui touche à l'équipe, genre gestion des plannings »).

   Le dessin est celui de components/espace2/daliro/Planning.tsx (branche
   principale de pegase-site) : le « Schedule » de Float, que Teo avait
   demandé « exactement le même » le 30/10. Feuille recopiée telle quelle :
   ../lin/float-planning.css (préfixe fpl-). Mêmes balises, mêmes classes ;
   seul le contenu change.

   Ce que Float montre, et ce que c'est ici :
     personne (avatar, nom, rôle, étiquette)
         → un associé (Teo, Timothée, Yacer) ou un renfort qui n'est pas
           arrêté (src/lib/equipe.js) ; étiquette : sa zone, ou « Associé »
     jours en colonnes, n° de semaine, mois, week-end hachuré
         → les mêmes
     bloc plein à la couleur du projet, trois lignes, pastille
         → un rendez-vous (heures, titre, client ; pastille : rendez-vous,
           call, à rappeler, fait) à la couleur de son client ; un audit sur
           site (« Audit sur site », client, lieu ; pastille : sur place) sur
           tous ses jours
     bloc « Tentative » (contour seul)
         → un rendez-vous pas encore passé dont le client n'est pas noté
     jour en surcharge (fond rose pâle)
         → deux engagements le même jour, ou un engagement un jour d'absence
     « Time off » (bande hachurée)
         → une absence (base/022_absences.sql) : congés, maladie, formation,
           indisponible, autre
   Gestes : un clic sur un rendez-vous ouvre sa fenêtre (ui.ouvrirRdv) ; sur
   un audit, la mission du client ; sur une case vide, « Noter une absence »
   pour cette personne et ce jour ; sur une absence, sa fenêtre (modifier,
   retirer avec confirmation). « Noter une absence » est aussi dans la barre.
   Adresse : ?lundi=AAAA-MM-JJ&densite=semaines|mois&type=associes|renforts.
   Retirés : le glisser des blocs (un rendez-vous se déplace dans sa fenêtre,
   qui le reporte aussi dans Google Agenda), le losange des « Freelancer ».
   ══════════════════════════════════════════════════════════════════════ */

import { Fragment, useEffect, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { CalendarOff, ChevronDown, ChevronLeft, ChevronRight, UserPlus } from 'lucide-react';
import Link, { naviguer } from '../lien';
import { Menu } from '../lin/Lin';
import '../lin/lin.css';
import '../lin/float-planning.css';
import './eq-equipe.css';
import { useDepot, useEtat } from '../../donnees/depot.js';
import { Bouton as BoutonJs, Champ as ChampJs, Dialogue as DialogueJs, ouRien, tenter, useInterface } from '../../coquille/Communs.jsx';
import { aujourdHui, cleJour } from '../../lib/dates.js';
import { MOTIFS_ABSENCE, clePersonne, joursSurSite, personnesEquipe, quiDuRdv } from '../../lib/equipe.js';

/* Le bouton, le champ et la fenêtre de l'app sont écrits en JavaScript (src/coquille/Communs.jsx) : TypeScript y lit
   chaque prop comme obligatoire. Ces types disent lesquelles le sont vraiment. */
const Bouton = BoutonJs as (props: { icone?: string; plein?: boolean; danger?: boolean; children?: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) => ReturnType<typeof BoutonJs>;
const Champ = ChampJs as (props: { libelle: string; large?: boolean; aide?: ReactNode; children?: ReactNode }) => ReturnType<typeof ChampJs>;
const Dialogue = DialogueJs as (props: { titre: string; fermer: () => void; pied?: ReactNode; etroit?: boolean; children?: ReactNode }) => ReturnType<typeof DialogueJs>;

/* Les lignes de la base (absence, renfort, client, rendez-vous), le dépôt et ce que la coquille prête aux écrans arrivent
   de src/donnees et de src/coquille, écrits en JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que le
   planning lit, pas plus. */
type LigneAbsence = { id: string; qui: string; du: string; au: string; motif: string; note?: string | null };
type LigneRenfort = { id: string; zone?: string | null };
type LigneClient = { id: string; nom: string; cree_le?: string | null };
export type RdvPlanning = { id: string; debut: string; annule_le?: string | null }; // le rendez-vous d'un bloc, tel qu'il est rendu à qui l'ouvre
type ChampsAbsence = { qui: string; renfort_id: string | null; du: string; au: string; motif: string; note: unknown };
type Depot = { creerAbsence: (champs: ChampsAbsence) => Promise<unknown>; modifierAbsence: (id: string, champs: ChampsAbsence) => Promise<unknown>; supprimerAbsence: (id: string) => Promise<unknown> };
type Interface = { ouvrirRdv: (rdv: RdvPlanning) => void; confirmer: (demande: { titre: string; texte: string; libelle: string; faire: () => unknown; fait: string }) => void };
/* ce que l'adresse porte pour le planning (#/equipe/planning?lundi=…&densite=…&type=…, ou les mêmes sous #/agenda) */
type RoutePlanning = { lundi?: string | null; densite?: string | null; type?: string | null };

/* L'heure qu'il est, tenue en état et remise à jour chaque minute : le rendu ne lit pas l'horloge lui-même.
   L'Agenda (../teo/AgendaEquipe.tsx) s'en sert aussi. */
export function useMaintenant() {
  const [maintenant, setMaintenant] = useState(() => Date.now());
  useEffect(() => {
    const minuterie = setInterval(() => setMaintenant(Date.now()), 60_000);
    return () => clearInterval(minuterie);
  }, []);
  return maintenant;
}

const JOUR = 86_400_000;
const JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const MOIS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
/* les couleurs de projet des captures de Float, dans l'ordre où elles y paraissent */
const COULEURS = ['var(--ef-chart-2)', 'var(--ef-chart-1)', 'var(--ef-chart-3)', 'var(--ef-chart-4)', 'var(--ef-chart-2)', 'var(--ef-chart-1)', 'var(--ef-chart-3)', 'var(--ef-chart-4)'];
const CLAIRES = new Set(['var(--ef-chart-1)']);
/* l'audit sur site garde une couleur à lui, celle de Float pour un projet interne */
const COULEUR_AUDIT = 'var(--ef-emerald)';
const COULEUR_SANS_CLIENT = 'var(--ef-chart-3)';

export type Densite = 'semaines' | 'mois';
export type TypePlanning = 'associes' | 'renforts' | null;
const LARGEUR: Record<Densite, number> = { semaines: 96, mois: 40 };
const NB_JOURS: Record<Densite, number> = { semaines: 28, mois: 63 };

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
const initiales = (nom: string) =>
  nom
    .replace(/[^\p{L}\s-]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter((m) => m.length > 1 || /\p{Lu}/u.test(m))
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? '')
    .join('');

/* « 9h », « 10h30 » : l'heure comme Float l'écrit en tête d'un bloc */
const hm = (d: Date) => `${d.getHours()}h${d.getMinutes() ? String(d.getMinutes()).padStart(2, '0') : ''}`;

const TYPE_RDV: Record<string, string> = { rdv: 'rendez-vous', call: 'call', recontact: 'à rappeler' };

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
  a: number;
  b: number;
  voie: number;
  ouvrir: () => void;
};
type Absence = { id: string; a: number; b: number; voie: number; ligne: LigneAbsence };
type Personne = { cle: string; nom: string; genre: 'associe' | 'renfort'; role: string; etiquette: string | null; renfort: LigneRenfort | null; blocs: Bloc[]; absences: Absence[]; voies: number; surcharge: Set<number> };

/* ——— la fenêtre d'une absence : noter, modifier, retirer ——— */
const VIDE = { qui: '', du: '', au: '', motif: 'conges', note: '' };
export function FenetreAbsence({ absence, brouillon, fermer }: { absence: LigneAbsence | null; brouillon?: Partial<typeof VIDE>; fermer: () => void }) {
  /* src/main.jsx et la coquille posent toujours ces deux contextes au-dessus des écrans (FournisseurDepot, FournisseurInterface) */
  const depot: Depot = useDepot()!;
  const etat = useEtat();
  const ui: Interface = useInterface()!;
  const personnes = useMemo(() => personnesEquipe(etat.renforts || []), [etat.renforts]);
  const [f, setF] = useState(() => (absence ? { qui: absence.qui, du: absence.du, au: absence.au, motif: absence.motif, note: absence.note || '' } : { ...VIDE, du: aujourdHui(), au: aujourdHui(), qui: etat.membre?.nom || 'Teo', ...brouillon }));
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const champ = (cle: keyof typeof VIDE) => ({ value: String(f[cle] ?? ''), onChange: (e: { target: { value: string } }) => setF({ ...f, [cle]: e.target.value }) });
  async function enregistrer(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!f.qui.trim()) return setErreur('Dites qui est absent.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.du) || !/^\d{4}-\d{2}-\d{2}$/.test(f.au)) return setErreur('Les deux dates sont obligatoires.');
    if (f.au < f.du) return setErreur('Le dernier jour vient avant le premier.');
    setErreur(null);
    setEnvoi(true);
    const renfort = personnes.find((p) => p.cle === clePersonne(f.qui))?.renfort;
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
  return (
    <Dialogue
      titre={absence ? `Absence de ${absence.qui}` : 'Noter une absence'}
      fermer={fermer}
      pied={
        <>
          {absence ? (
            <Bouton danger onClick={retirer} style={{ marginRight: 'auto' }}>
              Retirer
            </Bouton>
          ) : null}
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-absence" disabled={envoi}>
            {absence ? 'Enregistrer' : 'Noter'}
          </Bouton>
        </>
      }
    >
      <form id="eq-form-absence" className="eq-formulaire" onSubmit={enregistrer}>
        <Champ libelle="Qui" large>
          <select className="eq-champ" data-premier {...champ('qui')}>
            {personnes.map((p) => (
              <option key={p.cle} value={p.nom}>
                {p.nom}
              </option>
            ))}
            {f.qui && !personnes.some((p) => p.cle === clePersonne(f.qui)) ? <option value={f.qui}>{f.qui}</option> : null}
          </select>
        </Champ>
        <Champ libelle="Premier jour">
          <input className="eq-champ" type="date" {...champ('du')} onChange={(e) => setF({ ...f, du: e.target.value, au: !f.au || f.au < e.target.value ? e.target.value : f.au })} />
        </Champ>
        <Champ libelle="Dernier jour">
          <input className="eq-champ" type="date" min={f.du || undefined} {...champ('au')} />
        </Champ>
        <Champ libelle="Motif" large>
          <select className="eq-champ" {...champ('motif')}>
            {Object.entries(MOTIFS_ABSENCE).map(([cle, libelle]) => (
              <option key={cle} value={cle}>
                {libelle}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Note" large>
          <textarea className="eq-champ" {...champ('note')} placeholder="Facultatif : qui le remplace, joignable ou non…" />
        </Champ>
        {erreur && (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        )}
      </form>
    </Dialogue>
  );
}

/* Le même planning sert aussi d'Agenda (07/12/2026, Teo : « je veux que ce soit comme celui que t'avais, le planning de
   toute la semaine avec les jours ») : chemin = l'adresse de la page, ouvrirRdv = le détail de l'Agenda (avant, pendant,
   après) au lieu de la fenêtre, marque = l'étape du rendez-vous et où il en est, en troisième ligne du bloc. */
export default function PlanningEquipe({ route, chemin = '/equipe/planning', ouvrirRdv, marque }: { route: RoutePlanning; chemin?: string; ouvrirRdv?: (r: RdvPlanning) => void; marque?: (r: RdvPlanning) => string | null }) {
  const etat = useEtat();
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans (FournisseurInterface)
  const auj = aujourdHui();
  const maintenant = useMaintenant();
  const lundi = /^\d{4}-\d{2}-\d{2}$/.test(route.lundi || '') ? lundiDe(route.lundi!) : lundiDe(auj);
  const densite: Densite = route.densite === 'mois' ? 'mois' : 'semaines';
  const type: TypePlanning = route.type === 'associes' || route.type === 'renforts' ? route.type : null;
  const [fenetre, setFenetre] = useState<{ absence: LigneAbsence | null; brouillon?: Partial<typeof VIDE> } | null>(null);

  const aller = (suite: { lundi?: string | null; densite?: Densite; type?: TypePlanning }) => {
    const l = 'lundi' in suite ? suite.lundi : route.lundi ? lundi : null;
    const d = suite.densite ?? densite;
    const t = 'type' in suite ? suite.type : type;
    const q = new URLSearchParams();
    if (l) q.set('lundi', l);
    if (d !== 'semaines') q.set('densite', d);
    if (t) q.set('type', t);
    const s = q.toString();
    naviguer(`${chemin}${s ? `?${s}` : ''}`);
  };

  const l0 = num(lundi);
  const n = NB_JOURS[densite];
  const W = LARGEUR[densite];
  const nAuj = num(auj);
  const jours = Array.from({ length: n }, (_, i) => l0 + i);

  const clients = useMemo(() => new Map<string, LigneClient>(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  /* une couleur par client, qui ne bouge pas quand on change de semaine */
  const couleurDe = useMemo(() => {
    const m = new Map<string, string>();
    [...etat.clients].sort((a: LigneClient, b: LigneClient) => String(a.cree_le).localeCompare(String(b.cree_le))).forEach((c: LigneClient, i: number) => m.set(c.id, COULEURS[i % COULEURS.length]));
    return m;
  }, [etat.clients]);

  const personnes = useMemo(() => {
    const m = new Map<string, Personne>();
    for (const p of personnesEquipe(etat.renforts || []))
      m.set(p.cle, { cle: p.cle, nom: p.nom, genre: p.genre as Personne['genre'], role: p.genre === 'associe' ? p.detail || 'Associé' : p.role, etiquette: p.genre === 'associe' ? 'Associé' : p.renfort?.zone || 'Renfort', renfort: p.renfort, blocs: [], absences: [], voies: 1, surcharge: new Set() });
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
      const passe = new Date(r.debut).getTime() < maintenant;
      const debut = new Date(r.debut);
      const fin = r.fin ? new Date(r.fin) : r.duree_min ? new Date(debut.getTime() + r.duree_min * 60000) : null;
      pers.blocs.push({
        id: `r-${r.id}`,
        genre: 'rdv',
        ligne1: r.titre || 'Rendez-vous',
        ligne2: client?.nom || r.invite_nom || 'Sans client',
        ligne3: marque?.(r) || r.lieu || null,
        heures: `${hm(debut)}${fin ? `–${hm(fin)}` : ''}`,
        pastille: r.fait ? 'fait' : TYPE_RDV[r.type] || 'rendez-vous',
        couleur: client ? couleurDe.get(client.id) || COULEURS[0] : COULEUR_SANS_CLIENT,
        provisoire: !r.fait && !passe && !client,
        fait: !!r.fait,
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
      pers.blocs.sort((x, y) => x.a - y.a || y.b - y.a - (x.b - x.a) || (x.heures || '').localeCompare(y.heures || ''));
      /* une absence est le « Time off » de Float, comme dans le planning de Daliro : une bande hachurée sur toute la ligne,
         sous les blocs. Son texte est un bloc d'espace2 tel quel (le contour « provisoire », en rouge) qui prend sa voie :
         un audit le même jour passe au-dessus sans le couvrir ni couper son nom (retour de Teo du 06/12, « mal fait ») */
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
  }, [etat.renforts, etat.rdv, etat.missions, etat.absences, clients, couleurDe, l0, n, nAuj, type, ui, ouvrirRdv, marque, maintenant]);

  const fin = new Date((l0 + n - 1) * JOUR);
  const debut = new Date(l0 * JOUR);
  const titre = `${debut.getUTCDate()} ${MOIS[debut.getUTCMonth()].toLowerCase()} – ${fin.getUTCDate()} ${MOIS[fin.getUTCMonth()].toLowerCase()} ${fin.getUTCFullYear()}`;
  const dateCourte = (d: number) => {
    const x = new Date(d * JOUR);
    return `${JOURS[(d + 3) % 7].toLowerCase()} ${x.getUTCDate()} ${MOIS[x.getUTCMonth()].toLowerCase()}`;
  };
  const HAUT = 80;
  const PAS = 86;
  const TYPES = [
    { cle: null, libelle: "Toute l'équipe" },
    { cle: 'associes' as const, libelle: 'Associés' },
    { cle: 'renforts' as const, libelle: 'Renforts' },
  ];

  return (
    <>
      <div className="lin eq-planning">
        <h1 className="v2-sr">Planning de l&apos;équipe</h1>
        <div className="fpl" style={{ '--fpl-jour': `${W}px` } as React.CSSProperties} data-densite={densite}>
          <div className="fpl-barre">
            <span className="fpl-titre">{titre}</span>
            <div className="fpl-barre-droite">
              <button type="button" className="fpl-bouton" onClick={() => setFenetre({ absence: null })}>
                <CalendarOff aria-hidden="true" />
                Noter une absence
              </button>
              <button type="button" className="fpl-icone" aria-label="Semaine précédente" title="Semaine précédente" onClick={() => aller({ lundi: decaler(lundi, -1) })}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" className="fpl-icone" aria-label="Semaine suivante" title="Semaine suivante" onClick={() => aller({ lundi: decaler(lundi, 1) })}>
                <ChevronRight aria-hidden="true" />
              </button>
              <button type="button" className="fpl-bouton" onClick={() => aller({ lundi: null })}>
                Aujourd&apos;hui
              </button>
              <Menu
                largeur={160}
                bouton={(ouvert, basculer) => (
                  <button type="button" className="fpl-bouton" aria-haspopup="menu" aria-expanded={ouvert} onClick={basculer}>
                    {densite === 'semaines' ? 'Semaines' : 'Mois'}
                    <ChevronDown aria-hidden="true" />
                  </button>
                )}
              >
                {(fermer) => (
                  <div role="menu" aria-label="Échelle du planning">
                    {(['semaines', 'mois'] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        role="menuitemradio"
                        aria-checked={d === densite}
                        className="lin-menu-option"
                        onClick={() => {
                          fermer();
                          aller({ densite: d });
                        }}
                      >
                        {d === 'semaines' ? 'Semaines (4 semaines)' : 'Mois (9 semaines)'}
                      </button>
                    ))}
                  </div>
                )}
              </Menu>
            </div>
          </div>

          <div className="fpl-zone" role="region" aria-label={`Planning de l'équipe, ${titre}`} tabIndex={0}>
            <div className="fpl-toile" style={{ width: `calc(var(--fpl-gauche) + ${n * W}px)` }}>
              {/* les têtes : le coin (ajouter, qui), puis semaine et mois, puis les jours */}
              <div className="fpl-tetes">
                <div className="fpl-coin">
                  <Link href="/equipe" className="fpl-icone" aria-label="Ajouter un renfort, dans la page Renforts" title="Ajouter un renfort (page Renforts)">
                    <UserPlus aria-hidden="true" />
                  </Link>
                  <Menu
                    largeur={200}
                    bouton={(ouvert, basculer) => (
                      <button type="button" className="fpl-bouton fpl-bouton--coin" aria-haspopup="menu" aria-expanded={ouvert} onClick={basculer}>
                        {TYPES.find((t) => t.cle === type)?.libelle}
                        <ChevronDown aria-hidden="true" />
                      </button>
                    )}
                  >
                    {(fermer) => (
                      <div role="menu" aria-label="Personnes montrées">
                        {TYPES.map((t) => (
                          <button
                            key={t.libelle}
                            type="button"
                            role="menuitemradio"
                            aria-checked={t.cle === type}
                            className="lin-menu-option"
                            onClick={() => {
                              fermer();
                              aller({ type: t.cle });
                            }}
                          >
                            {t.libelle}
                          </button>
                        ))}
                      </div>
                    )}
                  </Menu>
                </div>
                <div className="fpl-jours" aria-hidden="true">
                  {jours.map((d, i) => {
                    const date = new Date(d * JOUR);
                    const lundiIci = (d + 3) % 7 === 0;
                    const premierDuMois = date.getUTCDate() === 1 || i === 0;
                    return (
                      <div key={d} className="fpl-jour" data-auj={d === nAuj ? '' : undefined} data-we={i % 7 >= 5 ? '' : undefined}>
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
              {personnes.map((pers) => (
                <div key={pers.cle} className="fpl-ligne" style={{ height: Math.max(112, 14 + pers.voies * PAS) }}>
                  <div className="fpl-personne">
                    <span className="fpl-avatar" data-genre={pers.genre === 'associe' ? 'equipe' : 'tiers'} aria-hidden="true">
                      {initiales(pers.nom) || '?'}
                    </span>
                    <span className="fpl-personne-texte">
                      {pers.renfort ? (
                        <Link href="/equipe" className="fpl-nom">
                          {pers.nom}
                        </Link>
                      ) : (
                        <Link href="/equipe/membres" className="fpl-nom">
                          {pers.nom}
                        </Link>
                      )}
                      <span className="fpl-role" title={pers.role}>
                        {pers.role}
                      </span>
                      {pers.etiquette ? <span className="fpl-etiquette">{pers.etiquette}</span> : null}
                    </span>
                  </div>
                  <div className="fpl-piste" style={{ width: n * W }}>
                    {jours.map((d, i) => (
                      <span
                        key={d}
                        className="fpl-case"
                        style={{ left: i * W, width: W, cursor: 'cell' }}
                        data-we={i % 7 >= 5 ? '' : undefined}
                        data-surcharge={pers.surcharge.has(d) ? '' : undefined}
                        title={`${pers.nom}, ${dateCourte(d)} : cliquez pour noter une absence`}
                        onClick={() => setFenetre({ absence: null, brouillon: { qui: pers.nom, du: iso(d), au: iso(d) } })}
                      />
                    ))}
                    {nAuj >= l0 && nAuj < l0 + n ? <span className="fpl-aujourdhui" style={{ left: (nAuj - l0) * W }} aria-hidden="true" /> : null}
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
                            style={{ left: a * W + 3, width: (b - a + 1) * W - 6, top: 6 + ab.voie * PAS, height: HAUT, '--fpl-c': 'var(--ef-red)' } as React.CSSProperties}
                            data-provisoire=""
                            data-coupe={ab.a < l0 ? 'avant' : ab.b > l0 + n - 1 ? 'apres' : undefined}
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
                      return (
                        <button
                          key={bl.id}
                          type="button"
                          className="fpl-bloc"
                          style={{ left: a * W + 3, width: Math.max(1, b - a + 1) * W - 6, top: 6 + bl.voie * PAS, height: HAUT, '--fpl-c': bl.couleur } as React.CSSProperties}
                          data-provisoire={bl.provisoire ? '' : undefined}
                          data-fait={bl.fait ? '' : undefined}
                          data-clair={CLAIRES.has(bl.couleur) ? '' : undefined}
                          data-coupe={bl.a < l0 ? 'avant' : bl.b > l0 + n - 1 ? 'apres' : undefined}
                          title={`${bl.ligne1} · ${bl.ligne2}${bl.ligne3 ? ` · ${bl.ligne3}` : ''} · ${pers.nom}${bl.heures ? ` · ${bl.heures}` : ''} · ${bl.pastille}`}
                          onClick={bl.ouvrir}
                        >
                          <span className="fpl-bloc-ligne fpl-bloc-ligne--1">
                            {bl.heures ? <span className="fpl-heures">{bl.heures}</span> : null}
                            {bl.ligne1}
                          </span>
                          <span className="fpl-bloc-ligne">{bl.ligne2}</span>
                          {bl.ligne3 ? <span className="fpl-bloc-ligne">{bl.ligne3}</span> : null}
                          <span className="fpl-pastille">{bl.pastille}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {fenetre ? <FenetreAbsence absence={fenetre.absence} brouillon={fenetre.brouillon} fermer={() => setFenetre(null)} /> : null}
    </>
  );
}
