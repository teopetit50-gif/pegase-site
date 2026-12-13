/* eslint-disable @typescript-eslint/no-explicit-any -- le journal lit l'état entier de l'app (src/donnees/depot.js) : des données sans types, comme dans la page d'avant. */
/* L'Activité, refaite sur les composants de la référence (efferd dashboard-12, shadcn « nova »), 13/12/2026.

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là que je voulais ». La page prend la composition
   du tableau de bord de la référence : une rangée de chiffres clés (un par type d'événement), les onglets « line » de la
   période, puis le fil des événements au gabarit du tableau « At-risk deals », à côté d'un panneau de cartes : les
   propriétés de la vue, les clients de la période (à cocher), les barres de l'activité par type et l'entonnoir du
   portefeuille (celui de l'accueil). Le détail d'un événement s'ouvre dans la Sheet de droite.
   Le fonctionnement est celui de src/v2/pages/ActiviteEquipe.tsx, recopié sans rien retirer : le suivi des fiches devenu
   événements (notes, appels, prochaines actions et leur état, changements de statut), la période, les types et les
   clients à garder, la recherche, le détail, « Ouvrir le suivi de la fiche », le menu de la page (tous les clients, les
   relances, retirer tous les filtres), le panneau qu'on masque, et les réglages gardés d'une visite à l'autre. */
import { useEffect, useMemo, useState, type MouseEvent as SourisReact, type ReactNode } from 'react';
import { ChevronDown, EllipsisVertical, ExternalLink, ListFilter, PanelRight, Search, Users } from 'lucide-react';
import Link from '../../lien';
import { useEtat } from '../../../donnees/depot.js';
import { heure, jourCourt } from '../../../lib/dates.js';
import { STATUTS, TYPES_SUIVI } from '../../../lib/libelles.js';
import { Deroulant } from '../menus';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Case, Indice, Recherche, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, classesBouton, cx, useLg, type TeinteBadge } from '../ui';
import { ChiffreCle, Feuille, I, LIEN, OngletsLigne, Page, Proprietes, Puce, Section, Tableau, Vide } from '../blocs';
import { Barres } from '../graphes';
import { CartePortefeuille } from './Accueil';
import { useMaintenant } from '../../daliro/PlanningEquipe';

const JOUR = 86_400_000;

type Cle = 'note' | 'appel' | 'action' | 'statut';
type TeinteLin = 'vert' | 'jaune' | 'rouge' | 'bleu' | 'gris';
type Evenement = {
  id: string;
  colonne: Cle;
  quand: string;
  titre: string;
  /** ce que dit la rangée du fil : le texte, ou « Contacté → Rendez-vous » pour un statut (le client a sa colonne) */
  resume: string;
  complet: string;
  etat: { libelle: string; teinte: TeinteLin } | null;
  par: string | null;
  client: string;
  clientNom: string;
  lien: string;
  texte: string;
  echeance?: string | null;
};

const TYPES: { cle: Cle; libelle: string; couleur: string }[] = [
  { cle: 'note', libelle: 'Notes', couleur: 'var(--chart-1)' },
  { cle: 'appel', libelle: 'Appels', couleur: 'var(--chart-2)' },
  { cle: 'action', libelle: 'Prochaines actions', couleur: 'var(--chart-3)' },
  { cle: 'statut', libelle: 'Statuts', couleur: 'var(--chart-4)' },
];
const TOUS_TYPES: Cle[] = TYPES.map((t) => t.cle);
const TYPE: Record<Cle, string> = { note: 'Note', appel: 'Appel', action: 'Prochaine action', statut: 'Changement de statut' };
/* les teintes des états (celles de l'ancien écran) dans les badges de la référence */
const BADGE: Record<TeinteLin, TeinteBadge> = { vert: 'emeraude', jaune: 'ambre', rouge: 'rouge', bleu: 'neutre', gris: 'contour' };

type Periode = 'jour' | '7j' | '30j' | 'tout';
const PERIODES: { cle: Periode; libelle: string; court: string; duree: number }[] = [
  { cle: 'jour', libelle: 'Dernières 24 heures', court: '24 heures', duree: JOUR },
  { cle: '7j', libelle: '7 derniers jours', court: '7 jours', duree: 7 * JOUR },
  { cle: '30j', libelle: '30 derniers jours', court: '30 jours', duree: 30 * JOUR },
  { cle: 'tout', libelle: 'Depuis le début', court: 'Depuis le début', duree: Infinity },
];

const sansAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const dateHeure = (iso: string) => `${jourCourt(iso)}, ${heure(iso)}`;
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/* ce que la page garde d'une visite à l'autre */
type Memoire = { periode: Periode; types: Cle[]; clients: string[] | null; q: string; panneau: boolean };
const memoire: Memoire = { periode: '30j', types: TOUS_TYPES, clients: null, q: '', panneau: true };
const retenir = (m: Memoire) => Object.assign(memoire, m);

/* le suivi des fiches → les événements */
function evenements(etat: any, maintenant: number): Evenement[] {
  const parId = new Map(etat.clients.map((c: any) => [c.id, c]));
  return etat.suivi.map((s: any) => {
    const c: any = parId.get(s.client_id);
    const clientNom = c?.nom || 'Fiche supprimée';
    const colonne: Cle = s.type === 'appel' || s.type === 'action' || s.type === 'statut' ? s.type : 'note';
    const nom = (TYPES_SUIVI as any)[colonne]?.nom || 'Note';
    let etatCarte: Evenement['etat'] = null;
    let titre = s.contenu || nom;
    let resume = titre;
    let complet = s.contenu ? `${nom} : ${s.contenu}` : nom;
    if (colonne === 'action') {
      const retard = !s.fait_le && s.echeance && new Date(s.echeance).getTime() < maintenant - JOUR;
      etatCarte = s.fait_le ? { libelle: `Faite le ${jourCourt(s.fait_le)}`, teinte: 'vert' } : retard ? { libelle: 'En retard', teinte: 'rouge' } : { libelle: 'À faire', teinte: 'jaune' };
    } else if (colonne === 'statut') {
      const avant = (STATUTS as any)[s.ancien_statut] || '—';
      const apres = (STATUTS as any)[s.nouveau_statut] || s.nouveau_statut || '—';
      etatCarte = { libelle: apres, teinte: s.nouveau_statut === 'perdu' ? 'rouge' : 'vert' };
      titre = clientNom;
      complet = `${clientNom} : ${avant} → ${apres}${s.contenu ? `. ${s.contenu}` : ''}`;
      resume = `${avant} → ${apres}${s.contenu ? `. ${s.contenu}` : ''}`;
    } else {
      etatCarte = { libelle: nom, teinte: colonne === 'appel' ? 'bleu' : 'gris' };
    }
    return {
      id: s.id,
      colonne,
      quand: s.date_le,
      titre,
      resume,
      complet,
      etat: etatCarte,
      par: s.auteur || null,
      client: s.client_id,
      clientNom,
      lien: `/clients/${s.client_id}?onglet=suivi`,
      texte: [clientNom, s.contenu, s.auteur, nom].filter(Boolean).join(' '),
      echeance: colonne === 'action' ? s.echeance || null : null,
    };
  });
}

/* le fil : événement, client, qui, quand, état, menu */
const GRILLE = { gridTemplateColumns: 'minmax(0,2fr) minmax(8rem,1fr) minmax(7rem,.8fr) 6.5rem 10rem 2rem' };

export function ActiviteEfferd() {
  const etat: any = useEtat();
  const lg = useLg();
  const maintenant = useMaintenant(); // l'heure tenue en état, remise à jour chaque minute (le rendu ne lit pas l'horloge)
  const [periode, setPeriode] = useState<Periode>(memoire.periode);
  const [types, setTypes] = useState<Cle[]>(memoire.types);
  const [clientsFiltre, setClientsFiltre] = useState<string[] | null>(memoire.clients);
  const [recherche, setRecherche] = useState(memoire.q);
  const [panneau, setPanneau] = useState(memoire.panneau);
  const [choisie, setChoisie] = useState<string | null>(null);
  useEffect(() => {
    retenir({ periode, types, clients: clientsFiltre, q: recherche, panneau });
  }, [periode, types, clientsFiltre, recherche, panneau]);
  const toutes = useMemo(() => evenements(etat, maintenant), [etat, maintenant]);
  const infoPeriode = PERIODES.find((p) => p.cle === periode)!;
  const duree = infoPeriode.duree;
  const dansPeriode = useMemo(() => toutes.filter((c) => duree === Infinity || maintenant - new Date(c.quand).getTime() <= duree), [toutes, maintenant, duree]);
  /* les clients de la période, avec leur nom */
  const lesClients = useMemo(() => {
    const vus = new Map<string, string>();
    for (const c of dansPeriode) if (!vus.has(c.client)) vus.set(c.client, c.clientNom);
    return [...vus.entries()].sort((a, b) => a[1].localeCompare(b[1], 'fr'));
  }, [dansPeriode]);
  const q = sansAccents(recherche.trim());
  const visibles = useMemo(
    () => dansPeriode.filter((c) => types.includes(c.colonne) && (!clientsFiltre || clientsFiltre.includes(c.client)) && (!q || sansAccents(c.texte).includes(q))).sort((a, b) => b.quand.localeCompare(a.quand)),
    [dansPeriode, types, clientsFiltre, q],
  );
  const choix = visibles.find((c) => c.id === choisie) ?? null;
  const rang = choix ? visibles.indexOf(choix) : -1;
  const compte = (f: (c: Evenement) => boolean) => dansPeriode.filter(f).length;
  const surPeriode = periode === 'tout' ? 'depuis le début' : `sur ${infoPeriode.court}`;

  /* les barres : la période en six tranches (sept jours pour « 7 jours »), une barre par type dans chaque tranche */
  const groupes = useMemo(() => {
    const debut = duree === Infinity ? (visibles.length ? Math.min(...visibles.map((c) => new Date(c.quand).getTime())) : null) : maintenant - duree;
    if (debut === null) return [];
    const n = periode === '7j' ? 7 : 6;
    const pas = Math.max(1, (maintenant - debut) / n);
    const nom = (t: number) => (pas < JOUR ? `${new Date(t).getHours()} h` : new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }));
    const g = Array.from({ length: n }, (_, i) => ({ nom: nom(debut + i * pas), valeurs: { note: 0, appel: 0, action: 0, statut: 0 } as Record<Cle, number> }));
    for (const c of visibles) {
      const k = Math.min(n - 1, Math.max(0, Math.floor((new Date(c.quand).getTime() - debut) / pas)));
      g[k].valeurs[c.colonne] += 1;
    }
    return g;
  }, [visibles, maintenant, duree, periode]);

  const quandCourt = (iso: string) => {
    const t = new Date(iso).getTime();
    if (Number.isNaN(t)) return '—';
    const ecart = maintenant - t;
    if (ecart < 0 || ecart >= JOUR) return jourCourt(iso);
    const minutes = Math.round(ecart / 60000);
    return minutes < 60 ? `il y a ${Math.max(1, minutes)} min` : `il y a ${Math.round(minutes / 60)} h`;
  };
  const toutRetirer = () => {
    setTypes(TOUS_TYPES);
    setClientsFiltre(null);
    setRecherche('');
    setPeriode('30j');
  };
  const basculerType = (cle: Cle) => setTypes(types.includes(cle) ? types.filter((x) => x !== cle) : [...types, cle]);
  const basculerClient = (id: string) => {
    const base = clientsFiltre ?? lesClients.map(([x]) => x);
    setClientsFiltre(base.includes(id) ? base.filter((x) => x !== id) : [...base, id]);
  };
  const basculerChoix = (id: string) => setChoisie(id === choisie ? null : id);
  const clientsGardes = clientsFiltre ? lesClients.filter(([id]) => clientsFiltre.includes(id)).length : lesClients.length;

  const menuEvenement = (c: Evenement) => [
    {
      id: 'actions',
      elements: [
        { id: 'detail', texte: c.id === choisie ? 'Fermer le détail' : 'Voir le détail', icone: <PanelRight {...I} />, faire: () => basculerChoix(c.id) },
        { id: 'ouvrir', texte: 'Ouvrir le suivi de la fiche', icone: <ExternalLink {...I} />, href: c.lien },
      ],
    },
  ];

  /* une rangée du fil (la carte de l'ancien écran, ou la ligne d'un changement de statut) */
  const rangee = (c: Evenement) => {
    const courant = c.id === choisie;
    const teinte = c.etat?.teinte ?? 'gris';
    const enRetard = teinte === 'rouge' && c.colonne === 'action';
    const surClic = (e: SourisReact) => {
      if ((e.target as HTMLElement).closest('a,button,input,[role=menu]')) return;
      basculerChoix(c.id);
    };
    const titre = (
      <button type="button" className={cx('min-w-0 truncate text-left hover:underline', LIEN)} aria-expanded={courant} aria-label={`${TYPE[c.colonne]} : ${c.colonne === 'statut' ? c.complet : c.titre}`} onClick={() => basculerChoix(c.id)}>
        {c.resume}
      </button>
    );
    const sous = (
      <span className="min-w-0 truncate text-muted-foreground text-xs">
        {TYPE[c.colonne]}
        {c.echeance ? (
          <>
            {' · échéance '}
            <span className={enRetard ? 'text-red-500' : undefined}>{jourCourt(c.echeance)}</span>
          </>
        ) : null}
      </span>
    );
    const client = (
      <Link href={c.lien} className={cx('min-w-0 truncate', LIEN)} title="Ouvrir le suivi de la fiche">
        {c.clientNom}
      </Link>
    );
    const quand = (
      <time className="text-muted-foreground text-xs tabular-nums" dateTime={c.quand} title={dateHeure(c.quand)}>
        {quandCourt(c.quand)}
      </time>
    );
    const badge = c.etat ? <Badge couleur={BADGE[teinte]}>{c.etat.libelle}</Badge> : null;
    const menu = <Deroulant libelle={`Actions de l'événement : ${c.titre}`} titre="Actions de l'événement" variante="ghost" taille="icon-sm" className="text-muted-foreground" placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={menuEvenement(c)} />;
    return (
      <div key={c.id} role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer', courant ? 'bg-muted/50' : 'hover:bg-muted/50')} onClick={surClic}>
        {lg ? (
          <div className={TABLEAU_LIGNE} style={GRILLE}>
            <div role="rowheader" className="flex min-w-0 flex-col gap-0.5">
              {titre}
              {sous}
            </div>
            <span role="cell" className="flex min-w-0 items-center gap-2">
              <Avatar nom={c.clientNom} />
              {client}
            </span>
            <span role="cell" className="flex min-w-0 items-center gap-2">
              <Avatar nom={c.par ?? 'Omega'} />
              <span className="min-w-0 truncate">{c.par ?? 'Omega'}</span>
            </span>
            <span role="cell">{quand}</span>
            <span role="cell">{badge}</span>
            <span role="cell" className="flex justify-end">
              {menu}
            </span>
          </div>
        ) : (
          <div className={TABLEAU_PILE}>
            <div className="flex items-center justify-between gap-3">
              {badge}
              <span className="flex shrink-0 items-center gap-1">
                {quand}
                {menu}
              </span>
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              {titre}
              {sous}
            </div>
            <div className="flex min-w-0 items-center gap-2 text-muted-foreground text-xs">
              {client}
              <span aria-hidden="true">·</span>
              <span className="min-w-0 truncate">{c.par ?? 'Omega'}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  const panneauCartes: ReactNode = (
    <aside aria-label="Panneau" className="flex min-w-0 flex-col gap-4">
      <Carte className="shrink-0">
        <CarteEntete>
          <CarteTitre>
            Propriétés
            <Indice libelle="À propos des propriétés" texte="La période regardée, d'où viennent les événements et combien la vue en garde." />
          </CarteTitre>
        </CarteEntete>
        <CarteContenu className="text-sm">
          <Proprietes
            lignes={[
              [
                <span key="p" className="text-muted-foreground">
                  Période
                </span>,
                <Deroulant
                  key="v"
                  libelle="Changer la période"
                  variante="outline"
                  taille="xs"
                  declencheur={
                    <>
                      {infoPeriode.libelle}
                      <ChevronDown {...I} data-icon="inline-end" />
                    </>
                  }
                  sections={[{ id: 'periode', choix: 'unique', coches: [periode], elements: PERIODES.map((p) => ({ id: p.cle, texte: p.libelle, faire: () => setPeriode(p.cle) })) }]}
                />,
              ],
              [
                <span key="s" className="text-muted-foreground">
                  Source
                </span>,
                'Suivi des fiches',
              ],
              [
                <span key="e" className="text-muted-foreground">
                  Événements
                </span>,
                <span key="n" className="tabular-nums">{`${visibles.length} sur ${dansPeriode.length}`}</span>,
              ],
            ]}
          />
        </CarteContenu>
      </Carte>
      <Carte className="shrink-0">
        <CarteEntete>
          <CarteTitre>
            Clients
            <Indice libelle="À propos des clients" texte="Les fiches qui ont un événement sur la période. Décochez-en une pour retirer ses événements du fil." />
          </CarteTitre>
          <span className="text-muted-foreground text-xs tabular-nums">{`${clientsGardes} sur ${lesClients.length}`}</span>
        </CarteEntete>
        <CarteContenu>
          {lesClients.length ? (
            <ul className="flex flex-col" aria-label="Clients de la période">
              {lesClients.map(([id, nom]) => {
                const actif = !clientsFiltre || clientsFiltre.includes(id);
                const n = compte((x) => x.client === id);
                return (
                  <li key={id} className="flex min-w-0 items-center gap-3 border-b py-2 text-sm last:border-b-0">
                    <Case coche={actif} basculer={() => basculerClient(id)} libelle={actif ? `Masquer ${nom}` : `Afficher ${nom}`} />
                    <span className={cx('min-w-0 flex-1 truncate', !actif && 'text-muted-foreground')}>{nom}</span>
                    <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{pluriel(n, 'événement')}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">Aucun client sur la période.</p>
          )}
        </CarteContenu>
      </Carte>
    </aside>
  );

  return (
    <Page titre="Activité">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TYPES.map((t) => {
          const n = compte((x) => x.colonne === t.cle);
          const retard = t.cle === 'action' ? compte((x) => x.colonne === 'action' && x.etat?.teinte === 'rouge') : 0;
          const aFaire = t.cle === 'action' ? compte((x) => x.colonne === 'action' && x.etat?.teinte === 'jaune') : 0;
          return (
            <ChiffreCle
              key={t.cle}
              titre={t.libelle}
              indice={`Les ${t.libelle.toLowerCase()} rangées dans le suivi des fiches, ${surPeriode}.`}
              valeur={n}
              sous={t.cle === 'action' ? (retard ? <span className="text-red-500">{retard} en retard</span> : `${aFaire} à faire`) : surPeriode}
            />
          );
        })}
      </div>

      <div className="flex min-w-0 items-center justify-between gap-2">
        <OngletsLigne libelle="Période" actif={periode} onglets={PERIODES.map((p) => ({ cle: p.cle, libelle: p.court, faire: () => setPeriode(p.cle) }))} />
        <Bouton variante="ghost" taille="icon-sm" className="text-muted-foreground" aria-pressed={panneau} aria-label={panneau ? 'Masquer le panneau' : 'Afficher le panneau'} title={panneau ? 'Masquer le panneau' : 'Afficher le panneau'} onClick={() => setPanneau((v) => !v)}>
          <PanelRight {...I} />
        </Bouton>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Carte className="min-w-0 xl:col-span-2">
          <CarteEntete>
            <CarteTitre>
              Activité
              <Indice libelle="À propos de l'activité" texte="Les événements du fil, par type, tranche par tranche sur la période." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs tabular-nums">{pluriel(visibles.length, 'événement')}</span>
          </CarteEntete>
          <CarteContenu>
            <Barres
              series={TYPES.map((t) => ({ cle: t.cle, nom: `${t.libelle} · ${visibles.filter((x) => x.colonne === t.cle).length}`, couleur: t.couleur }))}
              groupes={groupes}
              libelle={`${pluriel(visibles.length, 'événement')} sur la période`}
            />
          </CarteContenu>
        </Carte>
        <CartePortefeuille clients={etat.clients} />
      </div>

      <div className={cx('grid grid-cols-1 items-start gap-4', panneau && 'xl:grid-cols-3')}>
        <Carte className={cx('min-w-0 shrink-0', panneau && 'xl:col-span-2')}>
          <CarteEntete className="flex-wrap gap-2">
            <CarteTitre>
              Événements
              <Indice libelle="À propos des événements" texte="Le suivi des fiches : les notes, les appels, les prochaines actions et les changements de statut, du plus récent au plus ancien." />
            </CarteTitre>
            <div className="flex flex-wrap items-center gap-2">
              {types.length !== TOUS_TYPES.length ? <Puce libelle={`${types.length} type${types.length > 1 ? 's' : ''} sur ${TOUS_TYPES.length}`} retirer={() => setTypes(TOUS_TYPES)} /> : null}
              {clientsFiltre ? <Puce libelle={`${clientsGardes} client${clientsGardes > 1 ? 's' : ''} sur ${lesClients.length}`} retirer={() => setClientsFiltre(null)} /> : null}
              {recherche ? <Puce libelle={`« ${recherche} »`} retirer={() => setRecherche('')} /> : null}
              <form className="w-56" role="search" onSubmit={(e) => e.preventDefault()}>
                <Recherche valeur={recherche} changer={setRecherche} libelle="Filtrer les événements" indication="Filtrer par client, texte, personne…" />
              </form>
              <Deroulant
                libelle="Filtrer"
                declencheur={
                  <>
                    <ListFilter {...I} data-icon="inline-start" />
                    Filtrer
                  </>
                }
                placement="bottom end"
                sections={[
                  { id: 'type', titre: 'Type', choix: 'multiple', coches: types, elements: TYPES.map((t) => ({ id: t.cle, texte: `${t.libelle} · ${compte((x) => x.colonne === t.cle)}`, mots: t.libelle, faire: () => basculerType(t.cle) })) },
                  ...(lesClients.length
                    ? [
                        {
                          id: 'client',
                          titre: 'Client',
                          choix: 'multiple' as const,
                          coches: lesClients.filter(([id]) => !clientsFiltre || clientsFiltre.includes(id)).map(([id]) => id),
                          elements: lesClients.map(([id, nom]) => ({ id, texte: `${nom} · ${compte((x) => x.client === id)}`, mots: nom, faire: () => basculerClient(id) })),
                        },
                      ]
                    : []),
                ]}
              />
              <Deroulant
                libelle="Actions de la page"
                titre="Actions de la page"
                variante="ghost"
                taille="icon-sm"
                className="text-muted-foreground"
                placement="bottom end"
                declencheur={<EllipsisVertical {...I} />}
                sections={[
                  {
                    id: 'page',
                    elements: [
                      { id: 'clients', texte: 'Voir tous les clients', icone: <Users {...I} />, href: '/clients' },
                      { id: 'relances', texte: 'Voir les relances', icone: <ExternalLink {...I} />, href: '/relances' },
                      { id: 'tout', texte: 'Retirer tous les filtres', icone: <ListFilter {...I} />, faire: toutRetirer },
                    ],
                  },
                ]}
              />
            </div>
          </CarteEntete>
          <CarteContenu>
            {visibles.length ? (
              <div className="flex flex-col gap-4">
                <Tableau libelle="Événements" grille={GRILLE} colonnes={['Événement', 'Client', 'Par', 'Quand', 'État', <span key="a" className="sr-only">Actions</span>]}>
                  {visibles.map(rangee)}
                </Tableau>
                <p className="text-muted-foreground text-sm tabular-nums" aria-live="polite">
                  {pluriel(visibles.length, 'événement')} · {infoPeriode.libelle.toLowerCase()} · suivi des fiches
                </p>
              </div>
            ) : (
              <Vide
                icone={<Search {...I} />}
                titre="Aucun événement"
                action={
                  types.length !== TOUS_TYPES.length || clientsFiltre || recherche ? (
                    <Bouton variante="outline" taille="sm" onClick={toutRetirer}>
                      Retirer tous les filtres
                    </Bouton>
                  ) : undefined
                }
              >
                Rien ne correspond à ces filtres sur la période.
              </Vide>
            )}
          </CarteContenu>
        </Carte>
        {panneau ? panneauCartes : null}
      </div>

      {choix ? (
        <Feuille
          libelle={`Détail : ${TYPE[choix.colonne]}`}
          marque={
            <span className="flex flex-wrap items-center gap-1">
              {choix.etat ? <Badge couleur={BADGE[choix.etat.teinte]}>{choix.etat.libelle}</Badge> : null}
              <Badge couleur="contour">{TYPE[choix.colonne]}</Badge>
            </span>
          }
          titre={choix.titre}
          description={`${TYPE[choix.colonne]} · ${choix.clientNom}`}
          position={`${rang + 1} sur ${visibles.length}`}
          precedente={rang > 0 ? () => setChoisie(visibles[rang - 1].id) : null}
          suivante={rang < visibles.length - 1 ? () => setChoisie(visibles[rang + 1].id) : null}
          fermer={() => setChoisie(null)}
          pied={
            <Link href={choix.lien} data-slot="button" className={classesBouton('default', 'sm')}>
              <ExternalLink {...I} data-icon="inline-start" />
              Ouvrir le suivi de la fiche
            </Link>
          }
        >
          <Section titre="Détail">
            <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{choix.complet}</p>
          </Section>
          <Section titre="Propriétés">
            <Proprietes
              lignes={[
                [<span key="t" className="text-muted-foreground">Type</span>, TYPE[choix.colonne]],
                [<span key="d" className="text-muted-foreground">Date</span>, dateHeure(choix.quand)],
                [
                  <span key="c" className="text-muted-foreground">
                    Client
                  </span>,
                  <Link key="l" href={choix.lien} className={LIEN}>
                    {choix.clientNom}
                  </Link>,
                ],
                ...(choix.par ? [[<span key="p" className="text-muted-foreground">Par</span>, choix.par] as [ReactNode, ReactNode]] : []),
                ...(choix.echeance ? [[<span key="ec" className="text-muted-foreground">Échéance</span>, <span key="v" className={choix.etat?.teinte === 'rouge' ? 'text-red-500' : undefined}>{jourCourt(choix.echeance)}</span>] as [ReactNode, ReactNode]] : []),
                ...(choix.etat ? [[<span key="e" className="text-muted-foreground">État</span>, <Badge key="b" couleur={BADGE[choix.etat.teinte]}>{choix.etat.libelle}</Badge>] as [ReactNode, ReactNode]] : []),
              ]}
            />
          </Section>
        </Feuille>
      ) : null}
    </Page>
  );
}
