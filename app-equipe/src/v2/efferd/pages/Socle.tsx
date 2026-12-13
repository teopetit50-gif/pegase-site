/* eslint-disable @typescript-eslint/no-explicit-any -- le registre est celui de src/lib/socle.js, sur l'état de l'app (src/donnees/depot.js) : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Pilotage › Le socle : le registre (#/socle) et la revue du
   lundi (#/socle?vue=revue), sur la DA de la référence (efferd.com/view/
   dashboard-12, deuxième passe du 13/12/2026). Méthode terrain, points 13,
   52 à 55 et 59.

   Le fonctionnement est celui de la page d'avant (../../pages/RegistreSocle
   .tsx), recopié tel quel : les six onglets et leurs adresses, la recherche,
   les trois filtres (sorte, avec les modèles, terrain), le tri des colonnes,
   le menu de chaque ligne, la demande ouverte par l'adresse (…&id=…) avec la
   précédente et la suivante, trancher, rouvrir, chaque champ de la fiche, les
   clients chez qui on l'a vue, les réponses qu'elle couvre ; la remontée du
   terrain qu'on range (créer sa ligne ou la rattacher) ; la nouvelle demande.
   Le calcul est dans src/lib/socle.js, l'écriture dans equipe_socle
   (base/033_socle.sql) : sans la table, le registre se lit et rien ne s'y
   écrit. Le dessin prend les pièces de la référence : la carte et son
   tableau (« At-risk deals »), les onglets « line », le menu des filtres et
   le menu « ⋮ » d'une ligne, la Sheet de détail, la Dialog de création.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useRef, useState, type MouseEvent as SourisReact, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Check, ChevronDown, EllipsisVertical, ExternalLink, Layers, ListFilter, Plus, RotateCcw, Users, X } from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { dire } from '../../../coquille/Communs.jsx';
import { cleJour } from '../../../lib/dates.js';
import { DIT_SOCLE } from '../../../lib/journal-audit.js';
import { SORTES_REPONSE } from '../../../lib/reponses.js';
import {
  CLE_SOCLE,
  DEUX_CLIENTS,
  DIT_DECISION,
  DIT_MODELES,
  DIT_SORTE,
  MODELES,
  SORTES,
  brouillonDepuisRemontee,
  champsBrique,
  compteRegistre,
  jjmm,
  registre as registreDe,
  reponsesRetenues,
  revueDuLundi,
  semaineDe,
  soclePose,
} from '../../../lib/socle.js';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, GroupeAvatars, Indice, Recherche, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx, useLg } from '../ui';
import { Alerte, Champ, ENTREE, Feuille, Fenetre, I, ListeNative, OngletsLigne, Page, Proprietes, Puce, Section, Tableau, Vide } from '../blocs';
import { Deroulant, type SectionMenu } from '../menus';

const CHEMIN = '/socle';
const NOUVELLE = 'nouvelle';
const sansAccents = (x: string) => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;

type Onglet = 'revue' | 'a_trancher' | 'entre' | 'attend' | 'reste' | 'tous';
const ONGLETS: { cle: Onglet; libelle: string }[] = [
  { cle: 'revue', libelle: 'Revue du lundi' },
  { cle: 'a_trancher', libelle: 'À trancher' },
  { cle: 'entre', libelle: 'Entrent au socle' },
  { cle: 'attend', libelle: 'Attendent un 2e client' },
  { cle: 'reste', libelle: 'Restent chez le client' },
  { cle: 'tous', libelle: 'Tous' },
];
type Filtres = { sorte: string | null; modeles: string | null; terrain: string | null };

/* une ligne du tableau : une remontée à ranger (revue du lundi) ou une demande du registre */
type Qui = { nom: string; quand?: string | null; iso?: string | null };
type Ligne = {
  id: string;
  href: string;
  ordre: number;
  nom: string;
  etat: string | null;
  declencheur: string;
  /** les clients chez qui on l'a vue */
  chez: string[];
  tranchee: Qui | null;
  dernier: { texte: string; iso: string } | null;
  clientId: string;
  demande: any | null;
};
type Tri = { cle: 'ordre' | 'nom' | 'creee' | 'modifiee' | 'dernier'; sens: 'asc' | 'desc' };
/* le tri de la liste d'avant (lin/ListeRegles.tsx, trierRegles) ; « Vue chez » se trie sur le nombre de clients */
const valeurTri = (r: Ligne, cle: Tri['cle']) => (cle === 'ordre' ? r.ordre : cle === 'nom' ? r.nom : cle === 'creee' ? r.chez.length : cle === 'modifiee' ? (r.tranchee?.iso ?? '') : (r.dernier?.iso ?? ''));
function trier(lignes: Ligne[], tri: Tri): Ligne[] {
  const s = tri.sens === 'asc' ? 1 : -1;
  return [...lignes].sort((a, b) => {
    const va = valeurTri(a, tri.cle);
    const vb = valeurTri(b, tri.cle);
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * s;
    return String(va).localeCompare(String(vb), 'fr') * s || a.ordre - b.ordre;
  });
}

/** L'adresse d'un onglet et d'une ligne ouverte : #/socle, #/socle?vue=revue, #/socle?onglet=entre&id=… */
function lien(onglet: Onglet, id: string | null = null) {
  const p = new URLSearchParams();
  if (onglet === 'revue') p.set('vue', 'revue');
  else if (onglet !== 'tous') p.set('onglet', onglet);
  if (id) p.set('id', id);
  const qs = p.toString();
  return qs ? `${CHEMIN}?${qs}` : CHEMIN;
}

const GRILLE = { gridTemplateColumns: '3rem minmax(0,2fr) minmax(0,0.9fr) minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,1fr) 2rem' };

export function SocleEfferd({ vue, onglet: ongletRoute, id }: { vue?: string | null; onglet?: string | null; id?: string | null }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const lg = useLg();
  const membre: string = etat.membre?.nom || '';
  const pose = soclePose(etat);
  const [recherche, setRecherche] = useState('');
  const [filtres, setFiltres] = useState<Filtres>({ sorte: null, modeles: null, terrain: null });
  const [tri, setTri] = useState<Tri>({ cle: 'ordre', sens: 'asc' });

  const lignes: any[] = useMemo(() => registreDe(etat), [etat]);
  const revue: any = useMemo(() => revueDuLundi(etat), [etat]);
  const compte = compteRegistre(lignes);
  const noms = useMemo(() => new Map<string, string>((etat.clients || []).map((c: any) => [c.id, c.nom])), [etat.clients]);
  const onglet: Onglet = vue === 'revue' ? 'revue' : (ONGLETS.find((o) => o.cle === ongletRoute)?.cle ?? 'tous');
  const aller = (href: string) => naviguer(href);
  const lienId = (x: string | null) => lien(onglet, x);

  /* ——— écrire dans le registre : la vérification de src/lib/socle.js, puis la table du lot ——— */
  const ecrire = async (idLigne: string | null, brut: any, message: string): Promise<any> => {
    if (!pose) {
      dire("Le registre n'est pas encore posé : la table equipe_socle attend la migration 033.", { erreur: true });
      return null;
    }
    const actuelle = idLigne ? (etat.socle || []).find((x: any) => x.id === idLigne) : null;
    const r: any = champsBrique(brut, { actuelle, par: membre, aujourdhui: cleJour(new Date()) });
    if (r.refus) {
      dire(r.refus, { erreur: true });
      return null;
    }
    try {
      const ligne = idLigne ? await depot.modifierDansLot(CLE_SOCLE, idLigne, r.champs) : await depot.creerDansLot(CLE_SOCLE, r.champs);
      dire(message);
      return ligne;
    } catch (e: any) {
      dire(`Le registre n'a pas pu être enregistré : ${e?.message || "la base n'a pas répondu"}`, { erreur: true });
      return null;
    }
  };

  /* ——— les lignes de l'onglet ——— */
  const q = sansAccents(recherche.trim());
  const garder = (l: any) =>
    (!filtres.sorte || l.sorte === filtres.sorte) &&
    (!filtres.modeles || (filtres.modeles === 'aucun' ? !l.modeles : l.modeles === filtres.modeles)) &&
    (!filtres.terrain || (filtres.terrain === 'refusee' ? l.refusee_terrain : l.sans_yacer === true)) &&
    (!q || sansAccents(`${l.nom} ${l.detail || ''} ${l.clients.map((c: any) => c.nom).join(' ')} ${l.installe_par || ''}`).includes(q));
  const dansOnglet = (l: any) => (onglet === 'tous' ? true : onglet === 'a_trancher' ? !l.decision : onglet === 'revue' ? Boolean(l.revue) : l.decision === onglet);
  const visibles = lignes.filter((l) => dansOnglet(l) && garder(l));
  const remontees: any[] =
    onglet === 'revue' && !filtres.modeles && !filtres.terrain
      ? revue.aRanger.filter((r: any) => (!filtres.sorte || r.sorte === filtres.sorte) && (!q || sansAccents(`${r.demande} ${r.detail || ''} ${noms.get(r.client_id) || ''}`).includes(q)))
      : [];

  const lignesRemontees: Ligne[] = remontees.map((r, i) => ({
    id: `r-${r.id}`,
    href: lienId(`r-${r.id}`),
    ordre: i + 1,
    nom: r.demande,
    etat: 'À ranger',
    declencheur: r.sorte ? DIT_SOCLE[r.sorte] : 'Sorte à trancher',
    chez: [noms.get(r.client_id) || 'Client retiré'],
    tranchee: r.par ? { nom: r.par, quand: jjmm(r.le), iso: r.le } : null,
    dernier: { texte: `${jjmm(r.le)} · semaine du ${jjmm(semaineDe(r.le))}`, iso: r.le },
    clientId: r.client_id,
    demande: null,
  }));
  const lignesDemandes: Ligne[] = visibles.map((l, i) => ({
    id: l.id,
    href: lienId(l.id),
    ordre: onglet === 'revue' ? remontees.length + i + 1 : l.ordre,
    nom: l.nom,
    etat:
      l.revue === 'deux'
        ? `Vue chez ${pluriel(l.nbClients, 'client', 'clients')}`
        : l.revue === 'semaine'
          ? 'Bricolage de la semaine'
          : !l.decision
            ? 'À trancher'
            : l.refusee_terrain
              ? 'Refusée par le terrain'
              : null,
    declencheur: `${DIT_SORTE[l.sorte]}${l.reglage_client ? ' · réglage client' : ''}`,
    chez: l.clients.map((c: any) => c.nom),
    tranchee: l.decision ? (l.tranchee_par ? { nom: l.tranchee_par, quand: l.tranchee_le ? jjmm(l.tranchee_le) : null, iso: l.tranchee_le } : null) : null,
    dernier: l.derniere ? { texte: `${jjmm(l.derniere)} · semaine du ${jjmm(semaineDe(l.derniere))}`, iso: l.derniere } : null,
    clientId: l.clients.find((c: any) => c.client_id)?.client_id || '',
    demande: l,
  }));
  const triees = trier([...lignesRemontees, ...lignesDemandes], tri);
  const nFiltres = (filtres.sorte ? 1 : 0) + (filtres.modeles ? 1 : 0) + (filtres.terrain ? 1 : 0);
  const nOnglet = (o: Onglet) => (o === 'revue' ? revue.total : o === 'a_trancher' ? compte.aTrancher : o === 'tous' ? null : lignes.filter((l) => l.decision === o).length);

  /* ——— la ligne ouverte ——— */
  const choisie = id && !id.startsWith('r-') && id !== NOUVELLE ? (lignes.find((l) => l.id === id) ?? null) : null;
  const remonteeChoisie = id?.startsWith('r-') ? (revue.aRanger.find((r: any) => `r-${r.id}` === id) ?? null) : null;
  const rang = id ? triees.findIndex((r) => r.id === id) : -1;
  const nav = {
    position: rang >= 0 ? `${rang + 1} sur ${triees.length}` : null,
    precedente: rang > 0 ? () => aller(lienId(triees[rang - 1].id)) : rang >= 0 ? null : undefined,
    suivante: rang >= 0 && rang < triees.length - 1 ? () => aller(lienId(triees[rang + 1].id)) : rang >= 0 ? null : undefined,
  };
  const fermer = () => aller(lienId(null));

  /* le clavier de la liste d'avant (lin/ListeRegles.tsx) : ↑/↓ d'une ligne à l'autre (la feuille suit quand elle est
     ouverte), Entrée ouvre la ligne (son lien) ; à la fermeture de la feuille, le focus revient sur la ligne */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const c = e.target as HTMLElement | null;
      if (c && (c.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(c.tagName))) return;
      if (document.querySelector('[role=menu], [role=dialog], [aria-modal=true]')) return;
      if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !triees.length) return;
      e.preventDefault();
      const courant = (document.activeElement as HTMLElement | null)?.closest?.('[data-ligne]')?.getAttribute('data-ligne') ?? id;
      let i = triees.findIndex((x) => x.id === courant);
      i = i < 0 ? (e.key === 'ArrowDown' ? 0 : triees.length - 1) : e.key === 'ArrowDown' ? Math.min(triees.length - 1, i + 1) : Math.max(0, i - 1);
      const suivante = triees[i];
      document.querySelector<HTMLElement>(`[data-ligne="${CSS.escape(suivante.id)}"]`)?.focus();
      if (id && suivante.id !== id) naviguer(suivante.href);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [triees, id]);
  const derniere = useRef<string | null>(null);
  useEffect(() => {
    if (id) {
      derniere.current = id;
      return;
    }
    const avant = derniere.current;
    derniere.current = null;
    if (avant) window.setTimeout(() => document.querySelector<HTMLElement>(`[data-ligne="${CSS.escape(avant)}"]`)?.focus(), 0);
  }, [id]);

  const note = !pose
    ? { titre: "Le registre n'est pas encore posé.", texte: "Le registre se lit mais rien ne s'y écrit tant que la table equipe_socle n'est pas posée (base/033_socle.sql attend Teo)." }
    : onglet === 'revue'
      ? {
          titre: `Revue du lundi ${jjmm(revue.lundi)}`,
          texte: `Les dix minutes du socle au point du lundi : la semaine du ${jjmm(revue.du)} au ${jjmm(revue.au)}. Le socle se tranche à trois, Teo, Timothée et Yacer, à la majorité ; chaque décision porte le nom de qui l'a notée.`,
        }
      : null;

  const vide =
    recherche || nFiltres
      ? { titre: 'Aucune demande ne correspond', texte: 'Essayez un autre mot ou retirez le filtre.' }
      : onglet === 'revue'
        ? { titre: 'Rien à trancher lundi', texte: 'Aucune remontée à ranger, aucune demande vue chez deux clients, aucun bricolage de la semaine.' }
        : onglet === 'a_trancher'
          ? { titre: 'Rien à trancher', texte: 'Chaque demande du registre porte sa décision.' }
          : lignes.length
            ? { titre: 'Aucune demande ici', texte: "Aucune demande du registre n'a reçu cette décision." }
            : { titre: 'Le registre est vide', texte: 'Les remontées du terrain arrivent par la mise en commun du lendemain de l’audit, puis se rangent ici à la revue du lundi.' };

  /* ——— les filtres : le menu de la référence, une section par famille, un choix à la fois ——— */
  const basculer = (cle: keyof Filtres, valeur: string) => setFiltres((f) => ({ ...f, [cle]: f[cle] === valeur ? null : valeur }));
  const avecCompte = (texte: string, n: number) => (
    <span className="flex w-full items-center gap-3">
      <span className="min-w-0 flex-1 truncate">{texte}</span>
      <span className="text-muted-foreground text-xs tabular-nums">{n}</span>
    </span>
  );
  const sectionsFiltres: SectionMenu[] = [
    {
      id: 'sorte',
      titre: 'Sorte',
      choix: 'unique',
      coches: filtres.sorte ? [filtres.sorte] : [],
      elements: SORTES.map(([cle, libelle]) => ({ id: cle, mots: libelle, texte: avecCompte(libelle, lignes.filter((l) => l.sorte === cle).length), faire: () => basculer('sorte', cle) })),
    },
    {
      id: 'modeles',
      titre: 'Avec les modèles',
      choix: 'unique',
      coches: filtres.modeles ? [filtres.modeles] : [],
      elements: [...MODELES, ['aucun', 'Pas encore dit']].map(([cle, libelle]) => ({
        id: cle,
        mots: libelle,
        texte: avecCompte(libelle, lignes.filter((l) => (cle === 'aucun' ? !l.modeles : l.modeles === cle)).length),
        faire: () => basculer('modeles', cle),
      })),
    },
    {
      id: 'terrain',
      titre: 'Terrain',
      choix: 'unique',
      coches: filtres.terrain ? [filtres.terrain] : [],
      elements: (
        [
          ['refusee', 'Refusées par le terrain', compte.refusees],
          ['sans_yacer', 'Posées sans Yacer', lignes.filter((l) => l.sans_yacer === true).length],
        ] as [string, string, number][]
      ).map(([cle, libelle, n]) => ({ id: cle, mots: libelle, texte: avecCompte(libelle, n), faire: () => basculer('terrain', cle) })),
    },
  ];
  const puces: { cle: keyof Filtres; libelle: string }[] = [
    ...(filtres.sorte ? [{ cle: 'sorte' as const, libelle: DIT_SORTE[filtres.sorte] }] : []),
    ...(filtres.modeles ? [{ cle: 'modeles' as const, libelle: filtres.modeles === 'aucun' ? 'Modèles : pas encore dit' : DIT_MODELES[filtres.modeles] }] : []),
    ...(filtres.terrain ? [{ cle: 'terrain' as const, libelle: filtres.terrain === 'refusee' ? 'Refusées par le terrain' : 'Posées sans Yacer' }] : []),
  ];

  /* ——— le menu « ⋮ » d'une ligne : les options de la liste d'avant ——— */
  const sectionsLigne = (x: Ligne): SectionMenu[] => [
    {
      id: 'ligne',
      elements: [
        { id: 'ouvrir', texte: 'Ouvrir la demande', icone: <ListFilter {...I} />, href: x.href },
        ...(x.demande
          ? [{ id: 'seule', texte: `Seulement « ${DIT_SORTE[x.demande.sorte]} »`, icone: <ListFilter {...I} />, faire: () => setFiltres((f) => ({ ...f, sorte: f.sorte === x.demande.sorte ? null : x.demande.sorte })) }]
          : []),
        { id: 'revue', texte: 'Revue du lundi', icone: <Layers {...I} />, href: lien('revue') },
        ...(x.clientId ? [{ id: 'client', texte: 'Ouvrir la fiche du client', icone: <Users {...I} />, href: `/clients/${x.clientId}` }] : []),
      ],
    },
  ];

  const entete = (cle: Tri['cle'], libelle: string) => (
    <button
      type="button"
      className={cx('-ms-1 inline-flex items-center gap-1 rounded-md px-1 hover:text-foreground', tri.cle === cle && 'text-foreground')}
      aria-pressed={tri.cle === cle}
      title={`Trier par ${libelle.toLowerCase()}`}
      onClick={() => setTri((t) => ({ cle, sens: t.cle === cle && t.sens === 'asc' ? 'desc' : 'asc' }))}
    >
      {libelle}
      {tri.cle === cle ? tri.sens === 'asc' ? <ArrowUp {...I} className="size-3" /> : <ArrowDown {...I} className="size-3" /> : null}
    </button>
  );

  const ligne = (x: Ligne) => {
    const courant = id === x.id;
    const surClic = (e: SourisReact) => {
      if ((e.target as HTMLElement).closest('a,button,input,select,[role=menu]')) return;
      aller(x.href);
    };
    const nom = (
      <Link href={x.href} data-ligne={x.id} className="min-w-0 truncate font-medium hover:underline" aria-current={courant ? 'true' : undefined}>
        {x.nom}
      </Link>
    );
    const etatLigne = x.etat ? <Badge couleur="neutre">{x.etat}</Badge> : null;
    const chez = x.chez.length ? (
      <span className="flex min-w-0 items-center gap-2">
        <GroupeAvatars noms={x.chez} />
        <span className="min-w-0 truncate text-muted-foreground text-xs" title={x.chez.join(', ')}>
          {x.chez.length > 1 ? pluriel(x.chez.length, 'client', 'clients') : x.chez[0]}
        </span>
      </span>
    ) : (
      <span className="text-muted-foreground">—</span>
    );
    const tranchee = x.tranchee ? (
      <span className="flex min-w-0 items-center gap-2">
        <Avatar nom={x.tranchee.nom} />
        <span className="flex min-w-0 flex-col">
          <span className="truncate">{x.tranchee.nom}</span>
          {x.tranchee.quand ? <span className="text-muted-foreground text-xs tabular-nums">{x.tranchee.quand}</span> : null}
        </span>
      </span>
    ) : (
      <span className="text-muted-foreground">—</span>
    );
    const menu = <Deroulant libelle={`Actions : ${x.nom}`} titre={`Actions : ${x.nom}`} variante="ghost" taille="icon-sm" className="text-muted-foreground" placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={sectionsLigne(x)} />;
    return (
      <div key={x.id} role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer', courant ? 'bg-muted/50' : 'hover:bg-muted/50')} onClick={surClic}>
        {lg ? (
          <div className={TABLEAU_LIGNE} style={GRILLE}>
            <span role="cell" className="text-muted-foreground tabular-nums">
              {x.ordre}
            </span>
            <div role="rowheader" className="flex min-w-0 flex-col items-start gap-1">
              {nom}
              {etatLigne}
            </div>
            <span role="cell" className="min-w-0 truncate text-muted-foreground">
              {x.declencheur}
            </span>
            <div role="cell" className="min-w-0">
              {chez}
            </div>
            <div role="cell" className="min-w-0">
              {tranchee}
            </div>
            <span role="cell" className="min-w-0 truncate text-muted-foreground text-xs tabular-nums">
              {x.dernier?.texte ?? '—'}
            </span>
            <span role="cell" className="flex justify-end">
              {menu}
            </span>
          </div>
        ) : (
          <div className={TABLEAU_PILE}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col items-start gap-1">
                {nom}
                {etatLigne}
              </div>
              {menu}
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Sorte</span>
              <span className="min-w-0 truncate text-right">{x.declencheur}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Vue chez</span>
              {chez}
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Tranchée par</span>
              {tranchee}
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Vue le</span>
              <span className="text-xs tabular-nums">{x.dernier?.texte ?? '—'}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Page titre="Registre du socle">
      <Carte className="min-w-0 shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Registre du socle
              <Indice
                libelle="À propos : Registre du socle"
                texte="Les demandes revenues du terrain : bricolage ou brique, chez quels clients, et ce qu'on en a tranché. Rien n'entre au socle avant d'avoir été vu chez deux clients ; il se tranche à trois, à la majorité, au point du lundi. Chaque décision porte le nom de qui l'a tranchée et sa date."
              />
            </CarteTitre>
            <span className="text-muted-foreground text-xs">
              {pluriel(compte.total, 'demande', 'demandes')} · {compte.aTrancher} à trancher · {compte.entre} au socle
            </span>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <Bouton variante="outline" taille="sm" href={lien('revue')}>
              <Layers {...I} data-icon="inline-start" />
              Revue du lundi
              {revue.total ? <span className="text-muted-foreground tabular-nums">{revue.total}</span> : null}
            </Bouton>
            <Bouton taille="sm" disabled={!pose} title={pose ? undefined : "La table equipe_socle n'est pas encore posée"} onClick={() => aller(lienId(NOUVELLE))}>
              <Plus {...I} data-icon="inline-start" />
              Nouvelle demande
            </Bouton>
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="px-2">
            <OngletsLigne libelle="Les demandes du registre" actif={onglet} onglets={ONGLETS.map((o) => ({ cle: o.cle, libelle: o.libelle, compte: nOnglet(o.cle), href: lien(o.cle) }))} />
          </div>
          <div className="flex flex-wrap items-center gap-2 px-2 py-3">
            <Recherche valeur={recherche} changer={setRecherche} libelle="Chercher une demande ou un client" indication="Chercher une demande ou un client" className="max-w-xs" />
            <Deroulant
              libelle="Filtrer les demandes"
              raccourci="F"
              taille="default"
              declencheur={
                <>
                  <ListFilter {...I} data-icon="inline-start" />
                  Filtrer
                  {nFiltres ? <span className="text-muted-foreground tabular-nums">{nFiltres}</span> : null}
                  <ChevronDown {...I} data-icon="inline-end" />
                </>
              }
              sections={sectionsFiltres}
            />
            {puces.map((p) => (
              <Puce key={p.cle} libelle={p.libelle} retirer={() => setFiltres((f) => ({ ...f, [p.cle]: null }))} />
            ))}
            {nFiltres || recherche ? (
              <Bouton
                variante="ghost"
                taille="default"
                className="text-muted-foreground"
                onClick={() => {
                  setFiltres({ sorte: null, modeles: null, terrain: null });
                  setRecherche('');
                }}
              >
                Effacer
                <X {...I} data-icon="inline-end" />
              </Bouton>
            ) : null}
          </div>
          {note ? (
            <div className="px-2 pb-3">
              <Alerte titre={note.titre}>{note.texte}</Alerte>
            </div>
          ) : null}
          {etat.phase !== 'pret' ? (
            <p className="px-2 py-6 text-muted-foreground text-sm">Chargement du registre…</p>
          ) : triees.length ? (
            <Tableau
              libelle={onglet === 'revue' ? 'Revue du lundi' : 'Registre du socle'}
              grille={GRILLE}
              colonnes={[entete('ordre', 'N°'), entete('nom', 'Demande'), 'Sorte', entete('creee', 'Vue chez'), entete('modifiee', 'Tranchée par'), entete('dernier', 'Vue le'), '']}
            >
              {triees.map(ligne)}
            </Tableau>
          ) : (
            <Vide icone={<Layers {...I} />} titre={vide.titre} className="mx-2 mb-2">
              {vide.texte}
            </Vide>
          )}
        </CarteContenu>
      </Carte>

      {id === NOUVELLE ? (
        <FenetreNouvelle
          fermer={fermer}
          clients={etat.clients || []}
          ajouter={async (brut) => {
            const l = await ecrire(null, brut, 'Demande ajoutée au registre');
            if (l) aller(lienId(l.id));
          }}
        />
      ) : remonteeChoisie ? (
        <FeuilleRemontee
          key={remonteeChoisie.id}
          r={remonteeChoisie}
          nomClient={noms.get(remonteeChoisie.client_id) || 'Client retiré'}
          lignes={lignes}
          nav={nav}
          fermer={fermer}
          pose={pose}
          creer={async () => {
            const l = await ecrire(null, brouillonDepuisRemontee(remonteeChoisie), 'Remontée rangée au registre');
            if (l) aller(lien('tous', l.id));
          }}
          rattacher={async (cible: any) => {
            const l = await ecrire(cible.id, { remontees: [...cible.remontees, remonteeChoisie.id] }, `Rattachée à « ${cible.nom} »`);
            if (l) aller(lien('tous', cible.id));
          }}
        />
      ) : id && etat.phase === 'pret' ? (
        <FeuilleDemande key={id} l={choisie} nav={nav} fermer={fermer} pose={pose} membre={membre} etat={etat} ecrire={ecrire} />
      ) : null}
    </Page>
  );
}
export default SocleEfferd;

type Nav = { position: string | null; precedente: (() => void) | null | undefined; suivante: (() => void) | null | undefined };

/* ═════════ la demande ouverte : la Sheet de la référence ═════════ */
function FeuilleDemande({ l, nav, fermer, pose, membre, etat, ecrire }: { l: any; nav: Nav; fermer: () => void; pose: boolean; membre: string; etat: any; ecrire: (id: string | null, brut: any, message: string) => Promise<any> }) {
  const [client, setClient] = useState('');
  const [reponse, setReponse] = useState('');
  const clients: any[] = useMemo(() => (etat.clients || []).filter((c: any) => !c.supprime_le), [etat.clients]);
  /* les réponses retenues des clients chez qui on l'a vue, puis celles des autres clients */
  const retenues: any[] = useMemo(() => {
    if (!l) return [];
    const ici = new Set(l.clients.map((c: any) => c.client_id).filter(Boolean));
    const tous = clients.flatMap((c: any) => reponsesRetenues(etat, c.id).map((x: any) => ({ ...x, nom: c.nom, ici: ici.has(c.id) })));
    return [...tous.filter((x) => x.ici), ...tous.filter((x) => !x.ici)];
  }, [l, clients, etat]);
  if (!l) {
    return (
      <Feuille libelle="Demande introuvable" titre="Demande introuvable" description="Socle · Demande" fermer={fermer}>
        <Section titre="Demande">
          <p className="text-muted-foreground">Cette demande n&apos;est pas au registre.</p>
        </Section>
      </Feuille>
    );
  }
  const changer = (brut: any, message: string) => void ecrire(l.id, brut, message);
  const trancher = (decision: string | null) => changer({ decision, tranchee_par: membre }, decision ? `${DIT_DECISION[decision]} : tranché par ${membre || 'vous'}` : 'Décision rouverte');
  const aTrancher = !l.decision || (l.decision === 'attend' && l.nbClients >= DEUX_CLIENTS);
  const couvertes = l.reponses.map((cle: string) => retenues.find((x) => x.cle === cle) || { cle, titre: "Réponse d'un ancien jeu", nom: '', numero: cle.split(':').pop() });
  return (
    <Feuille
      libelle={`Demande ${l.nom}`}
      marque={<Badge couleur="neutre">{l.decision ? DIT_DECISION[l.decision] : 'À trancher'}</Badge>}
      titre={l.nom}
      description={`Socle · ${DIT_SORTE[l.sorte]} · vue chez ${pluriel(l.nbClients, 'client', 'clients')}`}
      position={nav.position}
      precedente={nav.precedente}
      suivante={nav.suivante}
      fermer={fermer}
      pied={
        aTrancher ? (
          <>
            <Bouton taille="sm" disabled={!pose || l.nbClients < DEUX_CLIENTS} title={l.nbClients < DEUX_CLIENTS ? "Rien n'entre au socle avant deux clients" : undefined} onClick={() => trancher('entre')}>
              <Check {...I} data-icon="inline-start" />
              Entre au socle
            </Bouton>
            {l.decision !== 'attend' ? (
              <Bouton variante="outline" taille="sm" disabled={!pose} onClick={() => trancher('attend')}>
                Attend un 2e client
              </Bouton>
            ) : null}
            <Bouton variante="outline" taille="sm" disabled={!pose} onClick={() => trancher('reste')}>
              Reste chez le client
            </Bouton>
          </>
        ) : (
          <Bouton variante="outline" taille="sm" disabled={!pose} onClick={() => trancher(null)}>
            <RotateCcw {...I} data-icon="inline-start" />
            Rouvrir la décision
          </Bouton>
        )
      }
    >
      <Section titre="La demande">
        <p>{l.detail || l.vues.find((v: any) => v.demande)?.demande || "La demande, telle que le terrain l'a notée."}</p>
        <Proprietes
          lignes={[
            ['N°', <span key="o" className="tabular-nums">{String(l.ordre).padStart(3, '0')}</span>],
            ['Vue chez', pluriel(l.nbClients, 'client', 'clients')],
            ...(l.premiere ? ([["Vue d'abord", `la semaine du ${jjmm(semaineDe(l.premiere))}`]] as [string, string][]) : []),
            ...(l.derniere ? ([['Vue la dernière fois', `le ${jjmm(l.derniere)}`]] as [string, string][]) : []),
          ]}
        />
      </Section>
      <Section titre="La fiche">
        <Proprietes
          lignes={[
            ['Sorte', <Liste key="s" libelle="Sorte" valeur={l.sorte} options={SORTES} desactive={!pose} changer={(v) => changer({ sorte: v }, `Notée comme ${DIT_SORTE[v].toLowerCase()}`)} />],
            [
              'Décision',
              <span key="d" className="flex flex-wrap items-center gap-2">
                <Badge couleur="neutre">{l.decision ? DIT_DECISION[l.decision] : 'À trancher'}</Badge>
                {l.decision ? <span className="text-muted-foreground text-xs">{`${l.tranchee_par}, le ${jjmm(l.tranchee_le)}`}</span> : null}
              </span>,
            ],
            [
              'Avec les modèles',
              <Liste
                key="m"
                libelle="Avec les modèles"
                valeur={l.modeles || ''}
                options={[['', 'Pas encore dit'], ...MODELES]}
                desactive={!pose}
                changer={(v) => changer({ modeles: v || null }, v ? `Avec les modèles : ${DIT_MODELES[v].toLowerCase()}` : '« Avec les modèles » effacé')}
              />,
            ],
            [
              'Posée sans Yacer',
              <Liste
                key="y"
                libelle="Posée sans Yacer"
                valeur={l.sans_yacer === true ? 'oui' : l.sans_yacer === false ? 'non' : ''}
                options={[
                  ['', 'Pas encore posée'],
                  ['oui', 'Oui'],
                  ['non', 'Non, il a fallu Yacer'],
                ]}
                desactive={!pose}
                changer={(v) => changer({ sans_yacer: v === 'oui' ? true : v === 'non' ? false : null }, 'Pose notée')}
              />,
            ],
            [
              'Refusée par le terrain',
              <Liste
                key="r"
                libelle="Refusée par le terrain"
                valeur={l.refusee_terrain ? 'oui' : 'non'}
                options={[
                  ['non', 'Non'],
                  ['oui', 'Oui'],
                ]}
                desactive={!pose}
                changer={(v) => changer({ refusee_terrain: v === 'oui' }, v === 'oui' ? 'Refus du terrain noté' : 'Refus du terrain retiré')}
              />,
            ],
            ["Qui l'installe", <ChampTexte key="i" valeur={l.installe_par || ''} aide="Un nom" libelle="Qui l'installe" desactive={!pose} noter={(v) => changer({ installe_par: v }, v ? `Installée par ${v}` : 'Installateur effacé')} />],
            [
              'Réglage client',
              <Liste
                key="c"
                libelle="Réglage client"
                valeur={l.reglage_client ? 'oui' : 'non'}
                options={[
                  ['non', 'Non : pour tous'],
                  ['oui', 'Oui : propre à un client'],
                ]}
                desactive={!pose}
                changer={(v) => changer({ reglage_client: v === 'oui' }, 'Réglage noté')}
              />,
            ],
          ]}
        />
      </Section>
      <Section titre="Ce qu'on en sait">
        <ChampTexte valeur={l.detail || ''} aide="Ce que la brique ferait pour les suivants" libelle="Ce qu'on en sait" desactive={!pose} noter={(v) => changer({ detail: v }, 'Noté')} />
      </Section>
      {l.refusee_terrain ? (
        <Section titre="Pourquoi le terrain l'a refusée">
          <ChampTexte valeur={l.refus_note || ''} aide="Ce que le terrain reproche, avec ses mots" libelle="Pourquoi le terrain l'a refusée" desactive={!pose} noter={(v) => changer({ refus_note: v }, 'Refus noté')} />
          <p className="text-muted-foreground">Quand le terrain refuse une brique, elle est en général mauvaise : ceux qui l&apos;ont construite vont l&apos;installer eux-mêmes.</p>
        </Section>
      ) : null}
      <Section titre="Trancher">
        <p className="text-muted-foreground">
          Rien n&apos;entre au socle avant d&apos;avoir été vu chez deux clients ; au deuxième, la demande passe au point du lundi. Elle s&apos;y tranche à trois, à la majorité, et la décision porte le nom de qui l&apos;a notée et sa date.
          {l.nbClients < DEUX_CLIENTS ? ` Vue chez ${pluriel(l.nbClients, 'client', 'clients')} pour l'instant.` : ''}
        </p>
      </Section>
      <Section titre={`Vue chez · ${l.vues.length}`}>
        {l.vues.length ? (
          <ul className="flex flex-col">
            {l.vues.map((v: any) => (
              <li key={v.cle} className="flex items-center justify-between gap-3 border-b py-2 last:border-b-0">
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{v.nom}</span>
                  <span className="text-muted-foreground text-xs">
                    {[v.le ? `Semaine du ${jjmm(semaineDe(v.le))}` : null, v.par ? `notée par ${v.par}` : v.remontee ? null : 'notée à la main', v.demande && v.demande !== l.nom ? `« ${v.demande} »` : null].filter(Boolean).join(' · ')}
                  </span>
                </span>
                {v.remontee ? (
                  v.client_id ? (
                    <Bouton variante="ghost" taille="xs" href={`/clients/${v.client_id}?onglet=sur-site&poste=mise-en-commun`}>
                      Ouvrir la mise en commun
                    </Bouton>
                  ) : null
                ) : (
                  <Bouton variante="ghost" taille="xs" disabled={!pose} onClick={() => changer({ vus_chez: l.vus_chez.filter((_: any, k: number) => k !== v.note) }, `${v.nom} retiré`)}>
                    Retirer
                  </Bouton>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">Vue chez aucun client pour l&apos;instant.</p>
        )}
        <div className="flex items-center gap-2">
          <ListeNative className="min-w-0 flex-1" value={client} disabled={!pose} aria-label="Vue aussi chez" onChange={(ev) => setClient(ev.target.value)}>
            <option value="">Vue aussi chez…</option>
            {clients.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </ListeNative>
          <Bouton
            variante="outline"
            taille="sm"
            disabled={!pose || !client}
            onClick={() => {
              changer({ vus_chez: [...l.vus_chez, { client_id: client, le: cleJour(new Date()) }] }, 'Client ajouté');
              setClient('');
            }}
          >
            <Plus {...I} data-icon="inline-start" />
            Ajouter
          </Bouton>
        </div>
      </Section>
      <Section titre={`Réponses qu'elle couvre · ${couvertes.length}`}>
        <p className="text-muted-foreground">Une réponse retenue pour un client et rattachée ici compte dans la part du socle de ce client.</p>
        {couvertes.length ? (
          <ul className="flex flex-col">
            {couvertes.map((x: any) => (
              <li key={x.cle} className="flex items-center justify-between gap-3 border-b py-2 last:border-b-0">
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{`${x.numero} · ${x.titre}`}</span>
                  <span className="text-muted-foreground text-xs">{[x.nom, x.sorte ? SORTES_REPONSE[x.sorte as keyof typeof SORTES_REPONSE] : null].filter(Boolean).join(' · ')}</span>
                </span>
                <Bouton variante="ghost" taille="xs" disabled={!pose} onClick={() => changer({ reponses: l.reponses.filter((c: string) => c !== x.cle) }, 'Réponse détachée')}>
                  Retirer
                </Bouton>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="flex items-center gap-2">
          <ListeNative className="min-w-0 flex-1" value={reponse} disabled={!pose || !retenues.length} aria-label="Rattacher une réponse retenue" onChange={(ev) => setReponse(ev.target.value)}>
            <option value="">{retenues.length ? 'Rattacher une réponse retenue…' : 'Aucune réponse retenue chez les clients'}</option>
            {retenues
              .filter((x) => !l.reponses.includes(x.cle))
              .map((x) => (
                <option key={x.cle} value={x.cle}>
                  {`${x.nom} · ${x.numero} · ${x.titre}`}
                </option>
              ))}
          </ListeNative>
          <Bouton
            variante="outline"
            taille="sm"
            disabled={!pose || !reponse}
            onClick={() => {
              changer({ reponses: [...l.reponses, reponse] }, 'Réponse rattachée');
              setReponse('');
            }}
          >
            <Plus {...I} data-icon="inline-start" />
            Rattacher
          </Bouton>
        </div>
      </Section>
    </Feuille>
  );
}

/* ═════════ la remontée du terrain ouverte (revue du lundi) ═════════ */
function FeuilleRemontee({ r, nomClient, lignes, nav, fermer, pose, creer, rattacher }: { r: any; nomClient: string; lignes: any[]; nav: Nav; fermer: () => void; pose: boolean; creer: () => void; rattacher: (ligne: any) => void }) {
  const [cible, setCible] = useState('');
  const ligne = lignes.find((l) => l.id === cible) || null;
  return (
    <Feuille
      libelle={`Remontée ${r.demande}`}
      marque={<Badge couleur="neutre">À ranger</Badge>}
      titre={r.demande}
      description={`Socle · Remontée du terrain · ${nomClient}`}
      position={nav.position}
      precedente={nav.precedente}
      suivante={nav.suivante}
      fermer={fermer}
      pied={
        <>
          <Bouton taille="sm" disabled={!pose} onClick={creer}>
            <Plus {...I} data-icon="inline-start" />
            Créer la ligne du registre
          </Bouton>
          <Bouton variante="outline" taille="sm" href={`/clients/${r.client_id}?onglet=sur-site&poste=mise-en-commun`}>
            <ExternalLink {...I} data-icon="inline-start" />
            Mise en commun
          </Bouton>
        </>
      }
    >
      <Section titre="La remontée">
        <p>{r.detail || "Notée à la mise en commun du lendemain de l'audit."}</p>
        <Proprietes
          lignes={[
            ['Client', nomClient],
            ['Le', `${jjmm(r.le)} · semaine du ${jjmm(semaineDe(r.le))}`],
            ['Notée par', r.par || '—'],
            ['Sorte', <Badge key="s" couleur="neutre">{r.sorte ? DIT_SOCLE[r.sorte] : 'À trancher'}</Badge>],
          ]}
        />
      </Section>
      <Section titre="Ranger">
        <p className="text-muted-foreground">Une demande déjà au registre ? Rattachez-y la remontée : le client compte, et au deuxième la demande passe à la revue. Sinon, créez sa ligne. Le registre ne modifie jamais la remontée.</p>
        <div className="flex items-center gap-2">
          <ListeNative className="min-w-0 flex-1" value={cible} disabled={!pose || !lignes.length} aria-label="Rattacher à une demande du registre" onChange={(ev) => setCible(ev.target.value)}>
            <option value="">{lignes.length ? 'Rattacher à une demande du registre…' : 'Le registre est vide'}</option>
            {lignes.map((l) => (
              <option key={l.id} value={l.id}>
                {`${l.nom} · ${pluriel(l.nbClients, 'client', 'clients')}`}
              </option>
            ))}
          </ListeNative>
          <Bouton variante="outline" taille="sm" disabled={!pose || !ligne} onClick={() => ligne && rattacher(ligne)}>
            Rattacher
          </Bouton>
        </div>
      </Section>
    </Feuille>
  );
}

/* ═════════ la nouvelle demande : la Dialog de la référence, une phrase suffit ═════════ */
function FenetreNouvelle({ fermer, clients, ajouter }: { fermer: () => void; clients: any[]; ajouter: (brut: any) => void }) {
  const [nom, setNom] = useState('');
  const [sorte, setSorte] = useState('bricolage');
  const [client, setClient] = useState('');
  const pret = nom.trim().length >= 2;
  const faire = (e?: { preventDefault: () => void }) => {
    e?.preventDefault();
    if (pret) ajouter({ nom: nom.trim(), sorte, vus_chez: client ? [{ client_id: client, le: cleJour(new Date()) }] : [] });
  };
  return (
    <Fenetre
      ouverte
      fermer={fermer}
      titre="Nouvelle demande"
      description="Une phrase suffit : ce que le terrain a dû faire ou demander, chez quel client."
      pied={
        <>
          <Bouton variante="outline" onClick={fermer}>
            Annuler
          </Bouton>
          <Bouton type="submit" form="efd-form-socle" disabled={!pret}>
            <Check {...I} data-icon="inline-start" />
            Ajouter au registre
          </Bouton>
        </>
      }
    >
      <form id="efd-form-socle" className="grid gap-4 sm:grid-cols-2" onSubmit={faire}>
        <Champ libelle="La demande" pour="socle-nom" className="sm:col-span-2">
          <input id="socle-nom" className={ENTREE} value={nom} onChange={(ev) => setNom(ev.target.value)} placeholder="Exemple : lire l'export X3 sans ressaisie" autoFocus />
        </Champ>
        <Champ libelle="Sorte" pour="socle-sorte">
          <ListeNative id="socle-sorte" value={sorte} onChange={(ev) => setSorte(ev.target.value)}>
            {SORTES.map(([cle, libelle]) => (
              <option key={cle} value={cle}>
                {libelle}
              </option>
            ))}
          </ListeNative>
        </Champ>
        <Champ libelle="Vue chez" pour="socle-client">
          <ListeNative id="socle-client" value={client} onChange={(ev) => setClient(ev.target.value)}>
            <option value="">Aucun client pour l&apos;instant</option>
            {clients
              .filter((c) => !c.supprime_le)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
          </ListeNative>
        </Champ>
      </form>
    </Fenetre>
  );
}

/* ——— les champs de la fiche : une liste, un texte noté à la sortie du champ ——— */
function Liste({ libelle, valeur, options, changer, desactive }: { libelle: string; valeur: string; options: string[][]; changer: (v: string) => void; desactive?: boolean }) {
  return (
    <ListeNative aria-label={libelle} value={valeur} disabled={desactive} onChange={(ev) => changer(ev.target.value)}>
      {options.map(([cle, texte]) => (
        <option key={cle} value={cle}>
          {texte}
        </option>
      ))}
    </ListeNative>
  );
}
function ChampTexte({ valeur, aide, libelle, noter, desactive }: { valeur: string; aide: string; libelle: string; noter: (v: string) => void; desactive?: boolean }): ReactNode {
  const [texte, setTexte] = useState(valeur);
  const [vu, setVu] = useState(valeur);
  if (valeur !== vu) {
    setVu(valeur);
    setTexte(valeur);
  }
  const fin = () => texte.trim() !== valeur.trim() && noter(texte.trim());
  return (
    <input
      className={ENTREE}
      value={texte}
      placeholder={aide}
      aria-label={libelle}
      disabled={desactive}
      onChange={(ev) => setTexte(ev.target.value)}
      onBlur={fin}
      onKeyDown={(ev) => ev.key === 'Enter' && (ev.currentTarget as HTMLInputElement).blur()}
    />
  );
}
