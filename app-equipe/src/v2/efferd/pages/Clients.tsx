/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la liste des clients, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là
   que je voulais ». La page reprend la carte « At-risk deals » de la
   référence : une carte, son titre au (i), un tableau à en-tête sur fond de
   carte et à rangées séparées d'un filet, et sous 1024 px une pile par
   client. Tout ce que faisait la liste d'avant (src/v2/daliro/
   ListeClients.tsx) reste, avec la même logique, recopiée :

     barre           recherche (nom, contact, secteur…) · Suivi par · Trier
                     par (et ordre inverse) · « Nouveau client »
     en-tête         Vues (tous, un statut, au fond) · Affichage (colonnes,
                     regroupement, vue d'origine) dans le menu « ⋮ »
     tableau         case « Tout sélectionner », colonne Client figée, une
                     colonne par champ choisi (trier, figer, masquer depuis
                     son en-tête, « Ajouter une colonne »), regroupement
                     par statut ou par personne qui suit, pied compté
     sélection       copier les e-mails, ouvrir la fiche, vider
   Les vues, le tri et le filtre restent quand on ouvre une fiche puis
   qu'on revient. Le bouton « Replier le volet des pages » de la liste
   d'avant agissait sur l'ancienne coquille (html[data-dat-replie]
   .v2-app) ; celle d'aujourd'hui a son propre bouton de panneau.
   ══════════════════════════════════════════════════════════════════════ */

import { Fragment, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, Copy, EllipsisVertical, ExternalLink, Pin, PinOff, Plus, X } from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { useEtat } from '../../../donnees/depot.js';
import { dire, useInterface } from '../../../coquille/Communs.jsx';
import { aujourdHui, echeance, jourBref } from '../../../lib/dates.js';
import { ORDRE_STATUTS, STATUTS, normaliser } from '../../../lib/libelles.js';
import { ETAPES_PARCOURS, etapeDuClient, etapeParCle } from '../../../lib/parcours.js';
import { AU_FOND_MAX, auFond, ligneDeLaListe } from '../../../lib/choix-client.js';
import { Deroulant, type SectionMenu } from '../menus';
import {
  Avatar,
  Badge,
  Bouton,
  Carte,
  CarteContenu,
  CarteEntete,
  CarteTitre,
  Case,
  Indice,
  Progression,
  Recherche,
  TABLEAU,
  TABLEAU_LIGNE,
  useLg,
  TABLEAU_PILE,
  TABLEAU_RANGEE,
  TABLEAU_TETE,
  cx,
  type Couleur,
  type TeinteBadge,
} from '../ui';

/* Les lignes de la base arrivent de src/donnees, écrites en JavaScript : ces types nomment ce que la liste lit. */
type LigneClient = {
  id: string; nom: string; statut: string; prochaine_action?: string | null; prochaine_action_le?: string | null; suivi_par?: string | null;
  contact?: string | null; secteur?: string | null; territoire?: string | null; telephone?: string | null; email?: string | null; source?: string | null;
};
type LigneDuDossier = { client_id: string };
type Dossier = NonNullable<Parameters<typeof etapeDuClient>[1]>;
type Etape = NonNullable<ReturnType<typeof etapeParCle>>;
type Choix = ReturnType<typeof ligneDeLaListe>;
type Libelles = Record<string, string | undefined>;
type Interface = { nouveauClient: () => void };
type Ligne = { c: LigneClient; etape: Etape | null; choix: Choix };
type Colonne = { cle: string; libelle: string; min: number; calcule?: boolean; valeur: (x: Ligne, auj: string) => string | null; tri: (x: Ligne) => string | number };

/* les colonnes de la liste d'avant, mêmes clés (gardées sur ce Mac), mêmes valeurs ; `min` est leur largeur plancher */
const COLONNES: Colonne[] = [
  { cle: 'statut', libelle: 'Statut', min: 104, valeur: (x) => (STATUTS as Libelles)[x.c.statut] || x.c.statut, tri: (x) => ORDRE_STATUTS.indexOf(x.c.statut) },
  { cle: 'etape', libelle: 'Étape', min: 150, calcule: true, valeur: (x) => (x.etape ? `${x.etape.n}. ${x.etape.libelle}` : null), tri: (x) => (x.etape ? x.etape.n : 99) },
  { cle: 'action', libelle: 'Prochaine action', min: 180, valeur: (x) => x.c.prochaine_action || null, tri: (x) => x.c.prochaine_action || '~' },
  { cle: 'echeance', libelle: 'Échéance', min: 110, calcule: true, valeur: (x) => (x.c.prochaine_action_le ? echeance(x.c.prochaine_action_le) : null), tri: (x) => x.c.prochaine_action_le || '9999' },
  { cle: 'suivi', libelle: 'Suivi par', min: 130, valeur: (x) => x.c.suivi_par || null, tri: (x) => x.c.suivi_par || '~' },
  { cle: 'contact', libelle: 'Contact', min: 140, valeur: (x) => x.c.contact || null, tri: (x) => x.c.contact || '~' },
  { cle: 'secteur', libelle: 'Secteur', min: 130, valeur: (x) => x.c.secteur || null, tri: (x) => x.c.secteur || '~' },
  { cle: 'territoire', libelle: 'Territoire', min: 120, valeur: (x) => x.c.territoire || null, tri: (x) => x.c.territoire || '~' },
  { cle: 'tel', libelle: 'Téléphone', min: 130, valeur: (x) => x.c.telephone || null, tri: (x) => x.c.telephone || '~' },
  { cle: 'mail', libelle: 'E-mail', min: 180, valeur: (x) => x.c.email || null, tri: (x) => x.c.email || '~' },
  { cle: 'source', libelle: 'Source', min: 120, valeur: (x) => x.c.source || null, tri: (x) => x.c.source || '~' },
  { cle: 'voie', libelle: 'Voie', min: 130, calcule: true, valeur: (x) => x.choix.voie, tri: (x) => x.choix.voieCle || '~' },
  { cle: 'fond', libelle: 'Au fond', min: 110, valeur: (x) => (x.choix.fond ? 'Au fond' : 'Démo commune'), tri: (x) => (x.choix.fond ? 0 : 1) },
  { cle: 'calendrier', libelle: 'Calendrier', min: 170, calcule: true, valeur: (x) => (x.choix.echeance ? `${x.choix.echeance}${x.choix.alerte ? ' · alerte' : ''}` : null), tri: (x) => x.choix.echeanceTri },
  { cle: 'reco', libelle: 'Recommandé par', min: 140, valeur: (x) => x.choix.reco, tri: (x) => x.choix.reco || '~' },
];
const PAR_DEFAUT = ['statut', 'etape', 'action', 'echeance', 'suivi', 'voie', 'fond'];
const VIDES: Record<string, string> = {
  statut: '—', etape: 'Hors parcours', action: 'Aucune action', echeance: 'Sans échéance', suivi: 'Personne', contact: 'Aucun contact', secteur: 'Aucun secteur',
  territoire: 'Aucun territoire', tel: 'Aucun téléphone', mail: 'Aucun e-mail', source: 'Inconnue', voie: 'Voie à trancher', fond: 'Démo commune', calendrier: 'Aucune date', reco: 'Personne',
};

/* les teintes d'état de la référence (badge rouge, ambre, émeraude), et le badge neutre pour les statuts du début */
export const TEINTE_STATUT: Record<string, TeinteBadge> = { nouveau: 'neutre', contacte: 'contour', rdv: 'ambre', pilote: 'ambre', client: 'emeraude', perdu: 'rouge' };

/* ce que la page garde d'une visite à l'autre : les colonnes sur ce Mac (même clé que la liste d'avant), le reste le temps de la session */
const CLE_COLONNES = 'equipe.clients.colonnes';
const memoire = { q: '', suivi: null as string | null, tri: null as string | null, desc: false, groupe: null as null | 'statut' | 'suivi', epingle: null as string | null };
const lireCols = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_COLONNES) || 'null');
    return Array.isArray(v) ? v.filter((c) => COLONNES.some((x) => x.cle === c)) : PAR_DEFAUT;
  } catch {
    return PAR_DEFAUT;
  }
};
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/* l'échéance teinte la barre du parcours comme sur l'accueil : rouge en retard, ambre aujourd'hui, émeraude sinon */
const teinteEcheance = (le: string | null | undefined, auj: string): Couleur => (!le ? 'emeraude' : le < auj ? 'rouge' : le === auj ? 'ambre' : 'emeraude');

/* une cellule figée à gauche, quand les colonnes défilent dessous : elle garde, opaque, le fond de ce qu'elle recouvre
   (une rangée : la carte, bg-secondary, à moitié transparente en sombre, sur le fond de la page --ef-surface ; l'en-tête :
   bg-card), et déborde de 12 px à droite pour couvrir l'espace entre les colonnes (gap-3). La première porte elle-même
   les 12 px de marge de la rangée (px-3 de la référence), pour rester collée au bord sans laisser passer de texte. */
export function Figee({ gauche, tete, premiere, children, role, tri }: { gauche: number; tete?: boolean; premiere?: boolean; children: ReactNode; role: string; tri?: 'ascending' | 'descending' }) {
  const rayon = tete && premiere ? 'var(--radius-lg) 0 0 var(--radius-lg)' : undefined;
  return (
    <div
      role={role}
      aria-sort={tri}
      className="sticky z-10 self-stretch"
      style={{ left: gauche, marginRight: -12, paddingRight: 12, paddingLeft: premiere ? 12 : 0, backgroundColor: tete ? undefined : 'var(--ef-surface)', borderRadius: rayon }}
    >
      {/* un pixel de plus à gauche de la première : la position collée se pose au demi-pixel et laissait passer un trait */}
      <span aria-hidden="true" className={cx('pointer-events-none absolute inset-0', tete ? 'bg-card' : 'bg-secondary dark:bg-secondary/50')} style={{ borderRadius: rayon, left: premiere ? -1 : 0 }} />
      <div className="relative flex h-full min-w-0 items-center gap-3">{children}</div>
    </div>
  );
}

/* l'en-tête d'une colonne : son nom ouvre le menu de la colonne (trier, figer, masquer), comme l'en-tête des tableaux
   de shadcn (DataTableColumnHeader) */
export function EnteteColonne({ c, tri, desc, figee, trier, figer, masquer }: { c: { libelle: string }; tri: boolean; desc: boolean; figee: boolean; trier: (inverse: boolean) => void; figer: () => void; masquer: () => void }) {
  return (
    <Deroulant
      libelle={`Colonne ${c.libelle}`}
      variante="ghost"
      taille="xs"
      className="-ms-1 text-muted-foreground"
      titre={`${c.libelle} : trier, figer ou masquer la colonne`}
      declencheur={
        <>
          {c.libelle}
          {tri ? desc ? <ArrowDown className="lucide lucide-arrow-down" aria-hidden="true" data-icon="inline-end" /> : <ArrowUp className="lucide lucide-arrow-up" aria-hidden="true" data-icon="inline-end" /> : null}
          {figee ? <Pin className="lucide lucide-pin" aria-hidden="true" data-icon="inline-end" /> : null}
        </>
      }
      sections={[
        {
          id: 'tri',
          titre: 'Trier',
          elements: [
            { id: 'asc', texte: 'Dans l’ordre', icone: <ArrowUp className="lucide lucide-arrow-up" aria-hidden="true" />, faire: () => trier(false) },
            { id: 'desc', texte: 'Dans l’ordre inverse', icone: <ArrowDown className="lucide lucide-arrow-down" aria-hidden="true" />, faire: () => trier(true) },
          ],
        },
        {
          id: 'colonne',
          elements: [
            { id: 'figer', texte: figee ? 'Défiger la colonne' : 'Figer la colonne à gauche', icone: figee ? <PinOff className="lucide lucide-pin-off" aria-hidden="true" /> : <Pin className="lucide lucide-pin" aria-hidden="true" />, faire: figer },
            { id: 'masquer', texte: 'Masquer la colonne', icone: <X className="lucide lucide-x" aria-hidden="true" />, faire: masquer },
          ],
        },
      ]}
    />
  );
}

/* la cellule d'une colonne, au dessin des cellules de la référence (texte xs, valeur en medium, badge d'état, barre) */
function Cellule({ c, x, auj }: { c: Colonne; x: Ligne; auj: string }) {
  const v = c.valeur(x, auj);
  if (c.cle === 'statut') return <Badge couleur={TEINTE_STATUT[x.c.statut] ?? 'neutre'}>{v ?? VIDES.statut}</Badge>;
  if (c.cle === 'etape') {
    if (!x.etape) return <span className="truncate text-muted-foreground text-xs">{VIDES.etape}</span>;
    return (
      <div className="flex w-full min-w-24 max-w-40 flex-col gap-1.5" title={`${x.etape.n} sur ${ETAPES_PARCOURS.length}`}>
        <div className="flex items-baseline justify-between gap-1 text-xs tabular-nums">
          <span className="truncate">{`${x.etape.n}. ${x.etape.libelle}`}</span>
          <span className="text-muted-foreground">{`sur ${ETAPES_PARCOURS.length}`}</span>
        </div>
        <Progression valeur={(x.etape.n / ETAPES_PARCOURS.length) * 100} couleur={teinteEcheance(x.c.prochaine_action_le, auj)} libelle={`Étape ${x.etape.n} du parcours sur ${ETAPES_PARCOURS.length}`} />
      </div>
    );
  }
  if (c.cle === 'suivi')
    return v ? (
      <div className="flex min-w-0 items-center gap-2">
        <Avatar nom={v} />
        <span className="truncate text-xs">{v}</span>
      </div>
    ) : (
      <span className="truncate text-muted-foreground text-xs">{VIDES.suivi}</span>
    );
  if (c.cle === 'mail' && v)
    return (
      <a className="truncate text-xs underline-offset-4 hover:underline" href={`mailto:${v}`}>
        {v}
      </a>
    );
  if (c.cle === 'tel' && v)
    return (
      <a className="truncate text-xs tabular-nums underline-offset-4 hover:underline" href={`tel:${String(v).replace(/[^\d+]/g, '')}`}>
        {v}
      </a>
    );
  if (c.cle === 'echeance') {
    const le = x.c.prochaine_action_le;
    if (!le) return <span className="truncate text-muted-foreground text-xs">{VIDES.echeance}</span>;
    return (
      <span className={cx('truncate font-medium tabular-nums', le < auj && 'text-red-500')} title={jourBref(le)}>
        {v}
      </span>
    );
  }
  return (
    <span className={cx('truncate text-xs', !v && 'text-muted-foreground')} title={v || undefined}>
      {v ?? VIDES[c.cle]}
    </span>
  );
}

export function ClientsEfferd({ route }: { route: { statut?: string | null } }) {
  const etat = useEtat();
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans
  const [cles, setCles] = useState<string[]>(lireCols);
  const [q, setQ] = useState(memoire.q);
  const [suivi, setSuivi] = useState<string | null>(memoire.suivi);
  const [tri, setTri] = useState<string | null>(memoire.tri);
  const [desc, setDesc] = useState(memoire.desc);
  const [groupe, setGroupe] = useState<null | 'statut' | 'suivi'>(memoire.groupe);
  const [epingle, setEpingle] = useState<string | null>(memoire.epingle);
  const [selection, setSelection] = useState<Set<string>>(new Set());
  useEffect(() => {
    Object.assign(memoire, { q, suivi, tri, desc, groupe, epingle });
  }, [q, suivi, tri, desc, groupe, epingle]);
  const ecrireCols = (v: string[]) => {
    setCles(v);
    localStorage.setItem(CLE_COLONNES, JSON.stringify(v));
    if (epingle && !v.includes(epingle)) setEpingle(null);
  };
  const auj = aujourdHui();
  const large = useLg();
  const statut = route.statut || 'tous';
  const colonnes = cles.map((c) => COLONNES.find((x) => x.cle === c)!).filter(Boolean);
  const cachees = COLONNES.filter((c) => !cles.includes(c.cle));
  const colTri = COLONNES.find((c) => c.cle === tri) ?? null;

  /* l'étape de chaque client, d'après ses documents (src/lib/parcours.js), comme la liste d'avant */
  const lignes: Ligne[] = useMemo(
    () =>
      etat.clients.map((c: LigneClient) => {
        const dossier = {
          rdv: etat.rdv.filter((r: LigneDuDossier) => r.client_id === c.id),
          audits: etat.audits.filter((x: LigneDuDossier) => x.client_id === c.id),
          comptesRendus: etat.comptesRendus.filter((x: LigneDuDossier) => x.client_id === c.id),
          reponses: etat.reponses.filter((x: LigneDuDossier) => x.client_id === c.id),
          propositions: etat.propositions.filter((x: LigneDuDossier) => x.client_id === c.id),
          fichesPoste: etat.fichesPoste.filter((x: LigneDuDossier) => x.client_id === c.id),
        };
        const ici = etapeDuClient(c, dossier as Dossier);
        return { c, etape: ici ? etapeParCle(ici.cle) : null, choix: ligneDeLaListe(etat, c, dossier) };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [etat.clients, etat.rdv, etat.audits, etat.comptesRendus, etat.reponses, etat.propositions, etat.fichesPoste, etat.syntheses, etat.profilsClients],
  );
  const fond = useMemo(() => auFond(etat), [etat.clients, etat.profilsClients]); // eslint-disable-line react-hooks/exhaustive-deps
  const comptes = useMemo(() => {
    const parStatut: Record<string, number> = {};
    const parPersonne: Record<string, number> = {};
    for (const c of etat.clients) {
      parStatut[c.statut] = (parStatut[c.statut] || 0) + 1;
      if (c.suivi_par) parPersonne[c.suivi_par] = (parPersonne[c.suivi_par] || 0) + 1;
    }
    return { parStatut, parPersonne };
  }, [etat.clients]);
  const rangement = (x: Ligne) =>
    groupe === 'statut'
      ? { cle: x.c.statut, libelle: (STATUTS as Libelles)[x.c.statut] || x.c.statut, rang: ORDRE_STATUTS.indexOf(x.c.statut) }
      : groupe === 'suivi'
        ? { cle: x.c.suivi_par || '', libelle: x.c.suivi_par || 'Personne', rang: x.c.suivi_par ? 0 : 1 }
        : { cle: '', libelle: '', rang: 0 };
  const visibles = useMemo(() => {
    const mots = normaliser(q.trim()).split(/\s+/).filter(Boolean);
    const comparer = (a: Ligne, b: Ligne) => {
      if (colTri) {
        const va = colTri.tri(a);
        const vb = colTri.tri(b);
        if (va < vb) return desc ? 1 : -1;
        if (va > vb) return desc ? -1 : 1;
      } else {
        const r = a.c.nom.localeCompare(b.c.nom, 'fr', { sensitivity: 'base' });
        if (r) return desc ? -r : r;
      }
      return a.c.nom.localeCompare(b.c.nom, 'fr', { sensitivity: 'base' });
    };
    return lignes
      .filter((x) => statut === 'tous' || x.c.statut === statut || (statut === 'au-fond' && x.choix.fond))
      .filter((x) => !suivi || x.c.suivi_par === suivi)
      .filter((x) => {
        if (!mots.length) return true;
        const foin = normaliser([x.c.nom, x.c.contact, x.c.secteur, x.c.territoire, x.c.email, x.c.telephone, x.c.source].filter(Boolean).join(' '));
        return mots.every((m: string) => foin.includes(m));
      })
      .sort((a, b) => {
        if (groupe) {
          const ra = rangement(a);
          const rb = rangement(b);
          if (ra.rang !== rb.rang) return ra.rang - rb.rang;
          if (ra.cle !== rb.cle) return ra.cle.localeCompare(rb.cle, 'fr');
        }
        return comparer(a, b);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lignes, statut, suivi, q, colTri, desc, groupe]);
  const choisis = visibles.filter((x) => selection.has(x.c.id));
  const courriels = choisis.map((x) => x.c.email).filter(Boolean);
  const tousCoches = visibles.length > 0 && visibles.every((x) => selection.has(x.c.id));
  const basculerSel = (id: string) =>
    setSelection((p) => {
      const s = new Set(p);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  const vues = ORDRE_STATUTS.filter((s: string) => comptes.parStatut[s]);
  const nomVue = statut === 'tous' ? 'Tous les clients' : statut === 'au-fond' ? 'Au fond' : (STATUTS as Libelles)[statut] || statut;

  /* la grille : le client (sa case comprise), puis les colonnes ; la colonne figée passe juste après le client. La rangée
     n'a pas de marge à gauche : la cellule du client la porte (12 px), pour rester opaque quand elle est collée au bord. */
  const figee = colonnes.find((c) => c.cle === epingle) ?? null;
  const ordre = figee ? [figee, ...colonnes.filter((c) => c !== figee)] : colonnes;
  const LARGEUR_CLIENT = 252; /* 12 de marge + 240 */
  const pisteClient = figee ? `${LARGEUR_CLIENT}px` : `minmax(${LARGEUR_CLIENT}px,1.4fr)`;
  const modele: CSSProperties = { gridTemplateColumns: [pisteClient, ...ordre.map((c) => `minmax(${c.min}px,1fr)`), '24px'].join(' '), paddingLeft: 0 };
  const gaucheFigee = LARGEUR_CLIENT + 12;
  const largeurMin = LARGEUR_CLIENT + ordre.reduce((t, c) => t + c.min, 0) + 24 + 12 * (ordre.length + 1) + 12;

  const trierSur = (cle: string | null, inverse: boolean) => {
    setTri(cle);
    setDesc(inverse);
  };
  const filtre = Boolean(q || suivi);

  const sectionsAffichage: SectionMenu[] = [
    { id: 'colonnes', titre: 'Colonnes affichées', choix: 'multiple', coches: cles, elements: COLONNES.map((c) => ({ id: c.cle, texte: c.libelle, faire: () => ecrireCols(cles.includes(c.cle) ? cles.filter((x) => x !== c.cle) : [...cles, c.cle]) })) },
    {
      id: 'regrouper',
      titre: 'Regrouper',
      choix: 'unique',
      coches: [groupe ?? 'aucun'],
      elements: [
        { id: 'aucun', texte: 'Sans regroupement', faire: () => setGroupe(null) },
        { id: 'statut', texte: 'Par statut', faire: () => setGroupe('statut') },
        { id: 'suivi', texte: 'Par personne qui suit', faire: () => setGroupe('suivi') },
      ],
    },
    {
      id: 'origine',
      elements:
        cles.join() !== PAR_DEFAUT.join() || groupe || epingle
          ? [
              {
                id: 'origine',
                texte: 'Revenir à la vue d’origine',
                faire: () => {
                  ecrireCols(PAR_DEFAUT);
                  setGroupe(null);
                  setEpingle(null);
                },
              },
            ]
          : [],
    },
  ];

  return (
    <div className="efd flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="sr-only">Clients</h1>
      <Carte className="min-w-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Clients
              <Indice libelle="À propos de la liste des clients" texte="Toutes les fiches de l'équipe, avec leur étape du parcours en 15 étapes, d'après leurs documents rangés." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs">
              {pluriel(visibles.length, 'client')}
              {visibles.length !== etat.clients.length ? ` sur ${etat.clients.length}` : ''}
              <span title="Trois clients au plus sont travaillés au fond ; les autres voient la démo commune, chargée de leur export.">{` · ${fond.n} sur ${AU_FOND_MAX} au fond`}</span>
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
                  {nomVue}
                  <ChevronDown className="lucide lucide-chevron-down" aria-hidden="true" data-icon="inline-end" />
                </>
              }
              sections={[
                {
                  id: 'vues',
                  titre: 'Vues',
                  choix: 'unique',
                  coches: [statut],
                  elements: [
                    ...['tous', ...vues].map((v) => ({
                      id: v,
                      texte: v === 'tous' ? `Tous les clients (${etat.clients.length})` : `${(STATUTS as Libelles)[v]} (${comptes.parStatut[v]})`,
                      faire: () => naviguer(v === 'tous' ? '/clients' : `/clients?statut=${v}`),
                    })),
                    /* trois clients au plus sont travaillés au fond, les autres voient la démo commune */
                    { id: 'au-fond', texte: `Au fond (${fond.n} sur ${AU_FOND_MAX})`, faire: () => naviguer('/clients?statut=au-fond') },
                  ],
                },
              ]}
            />
            <Deroulant
              libelle="Réglages de la vue"
              variante="ghost"
              taille="icon-sm"
              className="text-muted-foreground"
              titre="Réglages de la vue"
              placement="bottom end"
              declencheur={<EllipsisVertical className="lucide lucide-ellipsis-vertical" aria-hidden="true" />}
              sections={sectionsAffichage}
            />
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
            <Recherche valeur={q} changer={setQ} libelle="Rechercher un client par nom, contact ou secteur" indication="Nom, contact, secteur…" className="max-w-xs" />
            <Deroulant
              libelle="Suivi par"
              declencheur={
                <>
                  {suivi ? `Suivi par ${suivi}` : "Toute l'équipe"}
                  <ChevronDown className="lucide lucide-chevron-down" aria-hidden="true" data-icon="inline-end" />
                </>
              }
              taille="default"
              sections={[
                {
                  id: 'suivi',
                  titre: 'Suivi par',
                  choix: 'unique',
                  coches: [suivi ?? '__tous'],
                  elements: [null, ...Object.keys(comptes.parPersonne).sort()].map((p) => ({ id: p ?? '__tous', texte: p ? `${p} (${comptes.parPersonne[p]})` : "Toute l'équipe", faire: () => setSuivi(p) })),
                },
              ]}
            />
            <Deroulant
              libelle="Trier par"
              taille="default"
              declencheur={
                <>
                  <span className="text-muted-foreground">Trié par</span> {colTri ? colTri.libelle : 'Nom'}
                  <ChevronDown className="lucide lucide-chevron-down" aria-hidden="true" data-icon="inline-end" />
                </>
              }
              sections={[
                { id: 'tri', titre: 'Trier par', choix: 'unique', coches: [colTri?.cle ?? '__nom'], elements: [{ id: '__nom', texte: 'Nom', faire: () => trierSur(null, false) }, ...COLONNES.map((c) => ({ id: c.cle, texte: c.libelle, faire: () => trierSur(c.cle, false) }))] },
                { id: 'ordre', choix: 'multiple', coches: desc ? ['inverse'] : [], elements: [{ id: 'inverse', texte: 'Ordre inverse', faire: () => setDesc((d) => !d) }] },
              ]}
            />
            {filtre ? (
              <Bouton
                variante="ghost"
                taille="default"
                className="text-muted-foreground"
                onClick={() => {
                  setQ('');
                  setSuivi(null);
                }}
              >
                Effacer le filtre
                <X className="lucide lucide-x" aria-hidden="true" data-icon="inline-end" />
              </Bouton>
            ) : null}
            <Bouton variante="default" taille="default" className="ms-auto" onClick={() => ui.nouveauClient()}>
              <Plus className="lucide lucide-plus" aria-hidden="true" data-icon="inline-start" />
              Nouveau client
            </Bouton>
          </div>

          {!etat.clients.length ? (
            <p className="px-3 py-8 text-center text-muted-foreground text-sm">Aucun client pour l&apos;instant : « Nouveau client » en crée un.</p>
          ) : (
            <div className={cx(TABLEAU, 'overflow-x-auto')} role="table" aria-label="Clients" aria-rowcount={visibles.length + 1}>
              {/* la largeur plancher ne vaut que pour les rangées (≥ 1024 px) : sous ce palier, les piles suivent l'écran */}
              <div style={large ? { minWidth: largeurMin } : undefined}>
                <div className={TABLEAU_TETE} style={modele} role="row">
                  <Figee role="columnheader" gauche={0} tete premiere tri={!colTri ? (desc ? 'descending' : 'ascending') : undefined}>
                    <Case coche={tousCoches} basculer={() => setSelection(tousCoches ? new Set() : new Set(visibles.map((x) => x.c.id)))} libelle="Tout sélectionner" />
                    <span>Client</span>
                    <Bouton variante="ghost" taille="icon-xs" className="text-muted-foreground" aria-label="Nouveau client" title="Nouveau client" onClick={() => ui.nouveauClient()}>
                      <Plus className="lucide lucide-plus" aria-hidden="true" />
                    </Bouton>
                  </Figee>
                  {ordre.map((c) =>
                    c === figee ? (
                      <Figee key={c.cle} role="columnheader" gauche={gaucheFigee} tete tri={colTri?.cle === c.cle ? (desc ? 'descending' : 'ascending') : undefined}>
                        <EnteteColonne c={c} tri={colTri?.cle === c.cle} desc={desc} figee trier={(inv) => trierSur(c.cle, inv)} figer={() => setEpingle(null)} masquer={() => ecrireCols(cles.filter((x) => x !== c.cle))} />
                      </Figee>
                    ) : (
                      <div key={c.cle} role="columnheader" className="min-w-0" aria-sort={colTri?.cle === c.cle ? (desc ? 'descending' : 'ascending') : undefined}>
                        <EnteteColonne c={c} tri={colTri?.cle === c.cle} desc={desc} figee={false} trier={(inv) => trierSur(c.cle, inv)} figer={() => setEpingle(c.cle)} masquer={() => ecrireCols(cles.filter((x) => x !== c.cle))} />
                      </div>
                    ),
                  )}
                  <div role="columnheader" className="flex justify-end">
                    <Deroulant
                      libelle="Ajouter une colonne"
                      variante="ghost"
                      taille="icon-xs"
                      className="text-muted-foreground"
                      titre="Ajouter une colonne"
                      placement="bottom end"
                      declencheur={<Plus className="lucide lucide-plus" aria-hidden="true" />}
                      sections={[
                        cachees.length
                          ? { id: 'ajout', titre: 'Ajouter une colonne', elements: cachees.map((c) => ({ id: c.cle, texte: c.libelle, faire: () => ecrireCols([...cles, c.cle]) })) }
                          : { id: 'ajout', titre: 'Toutes les colonnes sont affichées.', elements: [{ id: '__rien', texte: 'Rien à ajouter', desactive: true }] },
                      ]}
                    />
                  </div>
                </div>

                {visibles.map((x, i) => {
                  const r = rangement(x);
                  const nouveauGroupe = groupe && (i === 0 || rangement(visibles[i - 1]).cle !== r.cle);
                  return (
                    <Fragment key={x.c.id}>
                      {nouveauGroupe ? (
                        <div role="row" className="mt-2 flex items-center gap-2 rounded-lg bg-card px-3 py-2 text-muted-foreground text-xs">
                          <div className="sticky flex items-center gap-2 bg-card" style={{ left: 12 }}>
                            <span role="rowheader" className="font-medium text-foreground">
                              {r.libelle}
                            </span>
                            <Badge couleur="neutre">{visibles.filter((y) => rangement(y).cle === r.cle).length}</Badge>
                          </div>
                        </div>
                      ) : null}
                      <div className={TABLEAU_RANGEE} role="row" aria-selected={selection.has(x.c.id)}>
                        <div className={TABLEAU_PILE}>
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                              <Case coche={selection.has(x.c.id)} basculer={() => basculerSel(x.c.id)} libelle={`Sélectionner ${x.c.nom}`} />
                              <Link href={`/clients/${x.c.id}`} className="flex min-w-0 flex-col gap-0.5">
                                <span className="truncate font-medium">{x.c.nom}</span>
                                {x.c.contact ? <span className="truncate text-muted-foreground text-xs">{x.c.contact}</span> : null}
                              </Link>
                            </div>
                            <Badge couleur={TEINTE_STATUT[x.c.statut] ?? 'neutre'}>{(STATUTS as Libelles)[x.c.statut] || x.c.statut}</Badge>
                          </div>
                          {colonnes
                            .filter((c) => c.cle !== 'statut')
                            .map((c) => (
                              <div key={c.cle} className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground text-xs">{c.libelle}</span>
                                <Cellule c={c} x={x} auj={auj} />
                              </div>
                            ))}
                        </div>
                        <div className={TABLEAU_LIGNE} style={modele}>
                          <Figee role="rowheader" gauche={0} premiere>
                            <Case coche={selection.has(x.c.id)} basculer={() => basculerSel(x.c.id)} libelle={`Sélectionner ${x.c.nom}`} />
                            <Link href={`/clients/${x.c.id}`} className="flex min-w-0 flex-col gap-0.5">
                              <span className="truncate font-medium">{x.c.nom}</span>
                              <span className="truncate text-muted-foreground text-xs">{x.c.contact || x.c.secteur || 'Ouvrir la fiche'}</span>
                            </Link>
                          </Figee>
                          {ordre.map((c) =>
                            c === figee ? (
                              <Figee key={c.cle} role="cell" gauche={gaucheFigee}>
                                <Cellule c={c} x={x} auj={auj} />
                              </Figee>
                            ) : (
                              <div key={c.cle} role="cell" className="flex min-w-0 items-center">
                                <Cellule c={c} x={x} auj={auj} />
                              </div>
                            ),
                          )}
                          <div role="cell" />
                        </div>
                      </div>
                    </Fragment>
                  );
                })}
                {!visibles.length ? <p className="px-3 py-8 text-center text-muted-foreground text-sm">Aucun client ne correspond.</p> : null}
              </div>
            </div>
          )}
        </CarteContenu>
      </Carte>

      {choisis.length ? (
        <div className="fixed inset-x-0 z-50 flex justify-center" style={{ bottom: 16 }}>
          <div role="toolbar" aria-label="Actions sur la sélection" className="efd flex items-center gap-2 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
            <span className="px-2 text-sm tabular-nums">{pluriel(choisis.length, 'sélectionné')}</span>
            <Bouton
              variante="ghost"
              taille="sm"
              disabled={!courriels.length}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(courriels.join(', '));
                  dire(`${pluriel(courriels.length, 'e-mail')} copié${courriels.length > 1 ? 's' : ''}.`);
                } catch {
                  dire("Le presse-papier n'a pas répondu.", { erreur: true });
                }
              }}
            >
              <Copy className="lucide lucide-copy" aria-hidden="true" data-icon="inline-start" />
              Copier les e-mails
            </Bouton>
            <Bouton variante="ghost" taille="sm" onClick={() => naviguer(`/clients/${choisis[0].c.id}`)}>
              <ExternalLink className="lucide lucide-external-link" aria-hidden="true" data-icon="inline-start" />
              Ouvrir la fiche
            </Bouton>
            <Bouton variante="ghost" taille="icon-sm" aria-label="Vider la sélection" title="Vider la sélection" onClick={() => setSelection(new Set())}>
              <X className="lucide lucide-x" aria-hidden="true" />
            </Bouton>
          </div>
        </div>
      ) : null}
    </div>
  );
}
