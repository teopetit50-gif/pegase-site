/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Activité, sur l'Activité d'espace2 (05/12/2026, Teo :
   « tu ne dois jamais inventer une page »).

   La page est components/espace2/Activite.tsx (branche principale de
   pegase-site, 30/11) : l'onglet « Activity » d'un projet Linear (Pulse).
   Ses feuilles (../lin/lin.css, ../lin/linear-pulse.css, préfixe lpu-) et
   ses briques (../lin/Lin.tsx, ../lin/icones.tsx) sont recopiées telles
   quelles. Seules les données changent : les événements sont le suivi des
   fiches (notes, appels, prochaines actions, changements de statut).

     tête 44            « Activité », le menu d'actions, le rond Filtrer
     pastilles          la période (24 heures · 7 jours · 30 jours · Depuis le début)
     composeur          les types (Notes · Appels · Prochaines actions ·
                        Statuts, chacun compté), la recherche, le nombre
     carte de mise à jour  une prochaine action : son état (à faire, en
                        retard, faite), qui, quand, le texte, le client,
                        l'échéance ; « Ouvrir » mène au suivi de la fiche
     carte de commentaire  une note ou un appel, au nom du client
     ligne d'événement  un changement de statut
     panneau de droite  Détail, Propriétés (période, source, compte),
                        Clients (les « Modules » de l'original : un clic en
                        retire un), Activité (légende et histogramme)
   Retiré faute de données : les montants et les modules d'espace2. Le
   portefeuille par statut (l'entonnoir de l'écran d'avant) n'a pas de
   place dans Pulse : il garde l'écran de l'app, posé au pied du panneau.
   Les filtres restent d'une visite à l'autre (l'original les gardait dans
   l'adresse).
   ══════════════════════════════════════════════════════════════════════ */

import '../lin/lin.css';
import '../lin/linear-pulse.css';
import { useMemo, useRef, useState, useEffect } from 'react';
import Link from '../lien';
import { Check, ExternalLink, ListFilter, PanelRight, Search, X } from 'lucide-react';
import { CarteDroite, Menu, MenuActions, MenuOptions, type Option } from '../lin/Lin';
import { IconeCalendrier, IconeDocument, IconeGroupe, IconeSante, type Sante } from '../lin/icones';
import { useEtat } from '../../donnees/depot.js';
import { heure, jourCourt } from '../../lib/dates.js';
import { ORDRE_STATUTS, STATUTS, TYPES_SUIVI } from '../../lib/libelles.js';
import { Entonnoir } from '../../ecrans/Aujourdhui.jsx';

const JOUR = 86_400_000;

type Cle = 'note' | 'appel' | 'action' | 'statut';
type TeinteLin = 'vert' | 'jaune' | 'rouge' | 'bleu' | 'gris';
type Carte = {
  id: string;
  colonne: Cle;
  quand: string;
  titre: string;
  complet: string;
  etat: { libelle: string; teinte: TeinteLin } | null;
  par: string | null;
  client: string;
  clientNom: string;
  lien: string;
  texte: string;
  echeance?: string | null;
};

const TYPES: { cle: Cle; libelle: string; teinte: TeinteLin }[] = [
  { cle: 'note', libelle: 'Notes', teinte: 'gris' },
  { cle: 'appel', libelle: 'Appels', teinte: 'bleu' },
  { cle: 'action', libelle: 'Prochaines actions', teinte: 'jaune' },
  { cle: 'statut', libelle: 'Statuts', teinte: 'vert' },
];
const TOUS_TYPES: Cle[] = TYPES.map((t) => t.cle);
const TYPE: Record<Cle, string> = { note: 'Note', appel: 'Appel', action: 'Prochaine action', statut: 'Changement de statut' };
const GRAPH: Record<Cle, string> = { note: 'var(--lin-graph-gris)', appel: 'var(--lin-graph-bleu)', action: 'var(--lin-graph-jaune)', statut: 'var(--ef-emerald)' };

type Periode = 'jour' | '7j' | '30j' | 'tout';
const PERIODES: { cle: Periode; libelle: string; court: string; duree: number }[] = [
  { cle: 'jour', libelle: 'Dernières 24 heures', court: '24 heures', duree: JOUR },
  { cle: '7j', libelle: '7 derniers jours', court: '7 jours', duree: 7 * JOUR },
  { cle: '30j', libelle: '30 derniers jours', court: '30 jours', duree: 30 * JOUR },
  { cle: 'tout', libelle: 'Depuis le début', court: 'Depuis le début', duree: Infinity },
];

const sansAccents = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const santeDe = (t: TeinteLin): Sante => (t === 'vert' ? 'bien' : t === 'jaune' ? 'risque' : t === 'rouge' ? 'hors' : 'neutre');
const initiales = (nom: string) =>
  nom
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0])
    .join('');
const dateHeure = (iso: string) => `${jourCourt(iso)}, ${heure(iso)}`;

/* ce que la page garde d'une visite à l'autre */
const memoire = { periode: '30j' as Periode, types: TOUS_TYPES as Cle[], clients: null as string[] | null, q: '', panneau: true };

/* le suivi des fiches → les événements de Pulse */
function cartes(etat: any, maintenant: number): Carte[] {
  const parId = new Map(etat.clients.map((c: any) => [c.id, c]));
  return etat.suivi.map((s: any) => {
    const c: any = parId.get(s.client_id);
    const clientNom = c?.nom || 'Fiche supprimée';
    const colonne: Cle = s.type === 'appel' || s.type === 'action' || s.type === 'statut' ? s.type : 'note';
    const nom = (TYPES_SUIVI as any)[colonne]?.nom || 'Note';
    let etatCarte: Carte['etat'] = null;
    let titre = s.contenu || nom;
    let complet = s.contenu ? `${nom} : ${s.contenu}` : nom;
    if (colonne === 'action') {
      const retard = !s.fait_le && s.echeance && new Date(s.echeance).getTime() < maintenant - JOUR;
      etatCarte = s.fait_le ? { libelle: `Faite le ${jourCourt(s.fait_le)}`, teinte: 'vert' } : retard ? { libelle: 'En retard', teinte: 'rouge' } : { libelle: 'À faire', teinte: 'jaune' };
    } else if (colonne === 'statut') {
      const avant = (STATUTS as any)[s.ancien_statut] || '—';
      const apres = (STATUTS as any)[s.nouveau_statut] || s.nouveau_statut;
      etatCarte = { libelle: apres, teinte: s.nouveau_statut === 'perdu' ? 'rouge' : 'vert' };
      titre = clientNom;
      complet = `${clientNom} : ${avant} → ${apres}${s.contenu ? `. ${s.contenu}` : ''}`;
    } else {
      etatCarte = { libelle: nom, teinte: colonne === 'appel' ? 'bleu' : 'gris' };
    }
    return {
      id: s.id,
      colonne,
      quand: s.date_le,
      titre,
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

export function ActiviteEquipe() {
  const etat: any = useEtat();
  const maintenant = useMemo(() => Date.now(), [etat.suivi]);
  const [periode, setPeriode] = useState<Periode>(memoire.periode);
  const [types, setTypesEtat] = useState<Cle[]>(memoire.types);
  const [clientsFiltre, setClientsFiltre] = useState<string[] | null>(memoire.clients);
  const [recherche, setRecherche] = useState(memoire.q);
  const [panneau, setPanneau] = useState(memoire.panneau);
  const [choisie, setChoisie] = useState<string | null>(null);
  const champ = useRef<HTMLInputElement>(null);
  useEffect(() => {
    Object.assign(memoire, { periode, types, clients: clientsFiltre, q: recherche, panneau });
  }, [periode, types, clientsFiltre, recherche, panneau]);
  const setTypes = (t: Cle[]) => setTypesEtat(t);
  const toutes = useMemo(() => cartes(etat, maintenant), [etat, maintenant]);
  const duree = PERIODES.find((p) => p.cle === periode)?.duree ?? Infinity;
  const dansPeriode = useMemo(() => toutes.filter((c) => duree === Infinity || maintenant - new Date(c.quand).getTime() <= duree), [toutes, maintenant, duree]);
  /* les « Modules » de l'original : ici les clients de la période, avec leur nom */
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
  const carte = visibles.find((c) => c.id === choisie) ?? null;
  const compte = (f: (c: Carte) => boolean) => dansPeriode.filter(f).length;
  /* l'histogramme : 40 tranches sur la période (ou sur l'étendue des événements), empilées par type */
  const barres = useMemo(() => {
    if (!visibles.length) return { b: [] as Record<Cle, number>[], debut: 0 };
    const debut = duree === Infinity ? Math.min(...visibles.map((c) => new Date(c.quand).getTime())) : maintenant - duree;
    const pas = Math.max(1, (maintenant - debut) / 40);
    const b = Array.from({ length: 40 }, () => ({ note: 0, appel: 0, action: 0, statut: 0 }));
    for (const c of visibles) {
      const k = Math.min(39, Math.max(0, Math.floor((new Date(c.quand).getTime() - debut) / pas)));
      b[k][c.colonne] += 1;
    }
    return { b, debut };
  }, [visibles, maintenant, duree]);
  const max = Math.max(1, ...barres.b.map((x) => x.note + x.appel + x.action + x.statut));
  const dateAxe = (t: number) => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  const quandCourt = (iso: string) => {
    const t = new Date(iso).getTime();
    if (Number.isNaN(t)) return '—';
    const ecart = maintenant - t;
    if (ecart < 0 || ecart >= JOUR) return jourCourt(iso);
    const minutes = Math.round(ecart / 60000);
    return minutes < 60 ? `il y a ${Math.max(1, minutes)} min` : `il y a ${Math.round(minutes / 60)} h`;
  };
  /* ——— les menus ——— */
  const optionsActions: Option[] = [
    { cle: 'clients', libelle: 'Voir tous les clients', icone: <IconeGroupe />, href: '/clients' },
    { cle: 'relances', libelle: 'Voir les relances', icone: <IconeSante etat="risque" />, href: '/relances' },
    {
      cle: 'tout-afficher',
      libelle: 'Retirer tous les filtres',
      icone: <ListFilter width={16} height={16} aria-hidden="true" />,
      action: () => {
        setTypes(TOUS_TYPES);
        setClientsFiltre(null);
        setRecherche('');
        setPeriode('30j');
      },
    },
  ];
  const optionsPeriode: Option[] = PERIODES.map((p) => ({ cle: p.cle, libelle: p.libelle, icone: <IconeCalendrier />, coche: p.cle === periode, action: () => setPeriode(p.cle) }));
  const filtresActifs = (types.length !== TOUS_TYPES.length ? 1 : 0) + (clientsFiltre !== null ? 1 : 0);
  const basculerType = (cle: Cle) => setTypes(types.includes(cle) ? types.filter((x) => x !== cle) : [...types, cle]);
  const basculerClient = (id: string) => {
    const base = clientsFiltre ?? lesClients.map(([x]) => x);
    setClientsFiltre(base.includes(id) ? base.filter((x) => x !== id) : [...base, id]);
  };
  /* ——— le fil : cartes (actions, notes, appels) et lignes (statuts), groupées quand elles se suivent ——— */
  const blocs: ({ genre: 'carte'; carte: Carte } | { genre: 'lignes'; lignes: Carte[] })[] = [];
  for (const c of visibles) {
    if (c.colonne === 'statut') {
      const dernier = blocs[blocs.length - 1];
      if (dernier && dernier.genre === 'lignes') dernier.lignes.push(c);
      else blocs.push({ genre: 'lignes', lignes: [c] });
    } else blocs.push({ genre: 'carte', carte: c });
  }
  const basculerChoix = (id: string) => setChoisie(id === choisie ? null : id);
  const toucheChoix = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      basculerChoix(id);
    }
  };
  const stop = { onClick: (e: React.MouseEvent) => e.stopPropagation(), onKeyDown: (e: React.KeyboardEvent) => e.stopPropagation() };
  const menuCarte = (c: Carte): Option[] => [
    { cle: 'detail', libelle: c.id === choisie ? 'Fermer le détail' : 'Voir le détail', icone: <PanelRight width={16} height={16} aria-hidden="true" />, action: () => basculerChoix(c.id) },
    { cle: 'ouvrir', libelle: 'Ouvrir le suivi de la fiche', icone: <ExternalLink width={16} height={16} aria-hidden="true" />, href: c.lien },
  ];
  /* une prochaine action : la carte de mise à jour de Linear */
  const carteMaj = (c: Carte, premier: boolean) => {
    const t: TeinteLin = c.etat?.teinte ?? 'jaune';
    const enRetard = t === 'rouge';
    return (
      <div className={premier ? 'lpu-bloc lpu-bloc--premier' : 'lpu-bloc'} key={c.id}>
        <article className="lpu-carte lpu-carte--maj" data-actif={c.id === choisie ? '' : undefined} tabIndex={0} aria-label={`${TYPE[c.colonne]} : ${c.titre}`} onClick={() => basculerChoix(c.id)} onKeyDown={(e) => toucheChoix(e, c.id)}>
          <div className="lpu-carte-tete">
            <div className="lpu-carte-gauche">
              <span className="lpu-sante" data-teinte={t}>
                <IconeSante etat={santeDe(t)} />
                {c.etat?.libelle ?? 'À faire'}
              </span>
              <span className="lpu-auteur">
                <span className="lpu-auteur-nom">
                  <span className="lpu-avatar" aria-hidden="true">
                    {initiales(c.par ?? 'Omega')}
                  </span>
                  {c.par ?? 'Omega'}
                </span>
                <time className="lpu-date" dateTime={c.quand} title={dateHeure(c.quand)}>
                  {quandCourt(c.quand)}
                </time>
              </span>
            </div>
            <div className="lpu-carte-menu" {...stop}>
              <MenuActions rond aGauche titre="Actions de l'événement" options={menuCarte(c)} />
            </div>
          </div>
          <p className="lpu-carte-texte">{c.titre}</p>
          <div className="lpu-citation">
            <div className="lpu-citation-cadre">
              <span className="lpu-citation-barre" aria-hidden="true" />
              <dl className="lpu-props">
                <dt>Client</dt>
                <dd>
                  <IconeGroupe />
                  <span>{c.clientNom}</span>
                </dd>
                {c.echeance ? (
                  <>
                    <dt>Échéance</dt>
                    <dd>
                      <IconeCalendrier passe={enRetard} />
                      <span data-teinte={enRetard ? 'rouge' : undefined}>{jourCourt(c.echeance)}</span>
                    </dd>
                  </>
                ) : null}
                <dt>État</dt>
                <dd>
                  <span data-teinte={t}>{c.etat?.libelle ?? 'À faire'}</span>
                </dd>
              </dl>
            </div>
          </div>
          <div className="lpu-carte-pied" {...stop}>
            <button type="button" className="lpu-bouton-bulle" aria-pressed={c.id === choisie} onClick={() => basculerChoix(c.id)}>
              <Bulle />
              <span className="v2-sr">{c.id === choisie ? 'Fermer le détail' : 'Voir le détail'}</span>
            </button>
            <Link href={c.lien} className="lin-rond" aria-label="Ouvrir le suivi de la fiche" title="Ouvrir le suivi de la fiche">
              <ExternalLink width={14} height={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    );
  };
  /* une note ou un appel : la carte de commentaire de Linear */
  const carteCommentaire = (c: Carte, premier: boolean) => (
    <div className={premier ? 'lpu-bloc lpu-bloc--premier' : 'lpu-bloc'} key={c.id}>
      <article className="lpu-carte lpu-carte--commentaire" data-actif={c.id === choisie ? '' : undefined} tabIndex={0} aria-label={`${TYPE[c.colonne]} : ${c.titre}`} onClick={() => basculerChoix(c.id)} onKeyDown={(e) => toucheChoix(e, c.id)}>
        <div className="lpu-commentaire-corps">
          <div className="lpu-commentaire-tete">
            <span className="lpu-commentaire-nom">
              <span className="lpu-avatar lpu-avatar--module" aria-hidden="true">
                {c.clientNom[0]}
              </span>
              {c.clientNom}
              {c.par ? ` · ${c.par}` : ''}
            </span>
            <time className="lpu-date" dateTime={c.quand} title={dateHeure(c.quand)}>
              {quandCourt(c.quand)}
            </time>
          </div>
          <p className="lpu-carte-texte">{c.titre}</p>
          <div className="lpu-commentaire-actions" {...stop}>
            <Link href={c.lien} className="lin-rond" aria-label="Ouvrir le suivi de la fiche" title="Ouvrir le suivi de la fiche">
              <ExternalLink width={14} height={14} aria-hidden="true" />
            </Link>
            <MenuActions rond aGauche titre="Actions de l'événement" options={menuCarte(c)} />
          </div>
        </div>
        <div className="lpu-commentaire-pied" {...stop}>
          <button type="button" className="lpu-bouton-bulle" aria-pressed={c.id === choisie} onClick={() => basculerChoix(c.id)} title={c.id === choisie ? 'Fermer le détail' : 'Voir le détail'}>
            <Bulle />
            {c.etat ? <span data-teinte={c.etat.teinte}>{c.etat.libelle}</span> : <span className="v2-sr">Voir le détail</span>}
          </button>
        </div>
      </article>
    </div>
  );
  /* les changements de statut : les lignes d'événement de Linear */
  const lignesStatuts = (lignes: Carte[], premier: boolean) => (
    <div className={premier ? 'lpu-bloc lpu-bloc--premier' : 'lpu-bloc'} key={lignes[0].id}>
      <div className="lpu-evenements">
        {lignes.map((c) => (
          <div key={c.id} className="lpu-evenement" role="button" tabIndex={0} data-actif={c.id === choisie ? '' : undefined} aria-label={`${TYPE[c.colonne]} : ${c.complet}`} onClick={() => basculerChoix(c.id)} onKeyDown={(e) => toucheChoix(e, c.id)}>
            <span className="lpu-evenement-icone" data-teinte={c.etat?.teinte ?? 'gris'}>
              <IconeSante etat={santeDe(c.etat?.teinte ?? 'gris')} />
            </span>
            <span className="lpu-evenement-texte">
              <b>{c.etat?.libelle ?? 'Statut'}</b> : « {c.titre} »
              {c.par ? (
                <>
                  {' '}
                  · par <b>{c.par}</b>
                </>
              ) : null}{' '}
              ·{' '}
              <time dateTime={c.quand} title={dateHeure(c.quand)}>
                {quandCourt(c.quand)}
              </time>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
  const valeur = (icone: React.ReactNode, texte: string, teinte?: TeinteLin) => (
    <span className="lpu-valeur" data-teinte={teinte}>
      {icone}
      <span>{texte}</span>
    </span>
  );
  /* le portefeuille par statut de l'écran d'avant (l'entonnoir), posé au pied du panneau */
  const parStatut = useMemo(() => {
    const p: Record<string, number> = Object.fromEntries(ORDRE_STATUTS.map((s: string) => [s, 0]));
    for (const c of etat.clients) if (c.statut in p) p[c.statut] += 1;
    return p;
  }, [etat.clients]);
  const suivis = etat.clients.filter((c: any) => c.statut !== 'perdu').length;
  return (
    <div className="lin lpu v2-arrivee">
      <h1 className="v2-sr">Activité</h1>
      <header className="lin-tete">
        <span className="lin-tete-titre">Activité</span>
        <MenuActions rond aGauche titre="Actions de la page" options={optionsActions} />
        <div className="lin-tete-ronds">
          <Menu
            largeur={300}
            bouton={(ouvert, basculer) => (
              <button type="button" className="lin-rond" aria-label="Filtrer" title="Filtrer" aria-expanded={ouvert} data-actif={filtresActifs || q ? '' : undefined} onClick={basculer}>
                <ListFilter width={14} height={14} aria-hidden="true" />
              </button>
            )}
          >
            {(fermer) => (
              <div>
                <input className="lin-menu-champ" autoFocus placeholder="Filtrer par client, texte, personne…" aria-label="Filtrer les événements" value={recherche} onChange={(e) => setRecherche(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && fermer()} />
                <div role="group" aria-label="Type">
                  <p className="lpu-menu-titre">Type</p>
                  {TYPES.map((t) => (
                    <button key={t.cle} type="button" className="lin-menu-option" aria-pressed={types.includes(t.cle)} onClick={() => basculerType(t.cle)}>
                      <IconeSante etat={santeDe(t.teinte)} />
                      <span>{t.libelle}</span>
                      <span className="lin-meta">{compte((x) => x.colonne === t.cle)}</span>
                      {types.includes(t.cle) ? <Check width={14} height={14} aria-hidden="true" /> : null}
                    </button>
                  ))}
                </div>
                {lesClients.length ? (
                  <div role="group" aria-label="Client">
                    <p className="lpu-menu-titre">Client</p>
                    {lesClients.map(([id, nom]) => (
                      <button key={id} type="button" className="lin-menu-option" aria-pressed={!clientsFiltre || clientsFiltre.includes(id)} onClick={() => basculerClient(id)}>
                        <IconeGroupe />
                        <span>{nom}</span>
                        <span className="lin-meta">{compte((x) => x.client === id)}</span>
                        {!clientsFiltre || clientsFiltre.includes(id) ? <Check width={14} height={14} aria-hidden="true" /> : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            )}
          </Menu>
        </div>
      </header>
      <div className="lin-outils lpu-rangee">
        <div className="lin-onglets" role="tablist" aria-label="Période">
          {PERIODES.map((p) => (
            <button key={p.cle} type="button" className="lin-onglet" role="tab" aria-selected={periode === p.cle} data-actif={periode === p.cle ? '' : undefined} onClick={() => setPeriode(p.cle)}>
              {p.court}
            </button>
          ))}
        </div>
        <div className="lin-outils-droite">
          <button type="button" className="lin-rond" aria-pressed={panneau} aria-label={panneau ? 'Masquer le panneau' : 'Afficher le panneau'} title={panneau ? 'Masquer le panneau' : 'Afficher le panneau'} onClick={() => setPanneau((v) => !v)}>
            <PanelRight width={14} height={14} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="lpu-corps">
        <div className="lpu-fil">
          <div className="lpu-colonne">
            <div className="lpu-bloc lpu-bloc--composeur">
              <form className="lpu-composeur" role="search" onSubmit={(e) => e.preventDefault()}>
                <div className="lpu-composeur-haut">
                  <div className="lpu-segment" role="group" aria-label="Type d'événement">
                    {TYPES.map((t) => (
                      <button key={t.cle} type="button" aria-pressed={types.includes(t.cle)} onClick={() => basculerType(t.cle)}>
                        {t.libelle}
                        <span className="lpu-segment-compte">{compte((x) => x.colonne === t.cle)}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <label className="v2-sr" htmlFor="lpu-recherche">
                  Filtrer les événements
                </label>
                <input ref={champ} id="lpu-recherche" className="lpu-composeur-champ" type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Filtrer par client, texte, personne…" autoComplete="off" />
                <div className="lpu-composeur-pied">
                  <span className="lpu-composeur-source">
                    <IconeGroupe />
                    Suivi des fiches
                  </span>
                  <div className="lpu-composeur-droite">
                    {recherche ? (
                      <button type="button" className="lin-rond" onClick={() => setRecherche('')} aria-label="Effacer le filtre" title="Effacer le filtre">
                        <X width={14} height={14} aria-hidden="true" />
                      </button>
                    ) : null}
                    <span className="lpu-bouton-pilule" aria-live="polite">
                      {`${visibles.length} événement${visibles.length > 1 ? 's' : ''}`}
                    </span>
                  </div>
                </div>
              </form>
            </div>
            {blocs.length ? (
              blocs.map((b, i) => (b.genre === 'lignes' ? lignesStatuts(b.lignes, i === 0) : b.carte.colonne === 'action' ? carteMaj(b.carte, i === 0) : carteCommentaire(b.carte, i === 0)))
            ) : (
              <div className="lpu-bloc lpu-bloc--premier">
                <div className="lpu-vide">
                  <Search width={18} height={18} strokeWidth={1.5} aria-hidden="true" />
                  <p>Aucun événement</p>
                  <span>Rien ne correspond à ces filtres sur la période.</span>
                </div>
              </div>
            )}
          </div>
        </div>
        {panneau ? (
          <aside className="lpu-aside" aria-label="Panneau">
            <div className="lpu-aside-interieur">
              {carte ? (
                <CarteDroite
                  titre="Détail"
                  action={
                    <button type="button" className="lin-rond lpu-carte-rond" aria-label="Fermer le détail" title="Fermer le détail" onClick={() => setChoisie(null)}>
                      <X width={14} height={14} aria-hidden="true" />
                    </button>
                  }
                >
                  <p className="lpu-detail-texte">{carte.complet}</p>
                  <dl className="lpu-proprietes">
                    <div>
                      <dt>Type</dt>
                      <dd>{valeur(<IconeSante etat={santeDe(carte.etat?.teinte ?? 'gris')} />, TYPE[carte.colonne])}</dd>
                    </div>
                    <div>
                      <dt>Date</dt>
                      <dd>{valeur(<IconeCalendrier />, dateHeure(carte.quand))}</dd>
                    </div>
                    <div>
                      <dt>Client</dt>
                      <dd>{valeur(<IconeGroupe />, carte.clientNom)}</dd>
                    </div>
                    {carte.par ? (
                      <div>
                        <dt>Par</dt>
                        <dd>{valeur(<IconeGroupe />, carte.par)}</dd>
                      </div>
                    ) : null}
                    {carte.etat ? (
                      <div>
                        <dt>État</dt>
                        <dd>{valeur(<IconeSante etat={santeDe(carte.etat.teinte)} />, carte.etat.libelle, carte.etat.teinte)}</dd>
                      </div>
                    ) : null}
                  </dl>
                  <div className="lpu-detail-actions">
                    <Link href={carte.lien} className="lin-btn lin-btn--plein lin-btn--texte">
                      <ExternalLink width={14} height={14} aria-hidden="true" />
                      Ouvrir
                    </Link>
                  </div>
                </CarteDroite>
              ) : null}
              <CarteDroite titre="Propriétés">
                <dl className="lpu-proprietes">
                  <div>
                    <dt>Période</dt>
                    <dd>
                      <MenuOptions
                        libelle="Changer la période"
                        titre="Période…"
                        options={optionsPeriode}
                        declencheur={
                          <>
                            <IconeCalendrier />
                            <span>{PERIODES.find((p) => p.cle === periode)?.libelle}</span>
                          </>
                        }
                      />
                    </dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>{valeur(<IconeGroupe />, 'Suivi des fiches')}</dd>
                  </div>
                  <div>
                    <dt>Événements</dt>
                    <dd>{valeur(<IconeDocument />, `${visibles.length} sur ${dansPeriode.length}`)}</dd>
                  </div>
                </dl>
              </CarteDroite>
              <CarteDroite titre="Clients">
                {lesClients.length ? (
                  <ul className="lpu-jalons">
                    {lesClients.map(([id, nom]) => {
                      const actif = !clientsFiltre || clientsFiltre.includes(id);
                      const n = compte((x) => x.client === id);
                      return (
                        <li key={id}>
                          <button type="button" className="lpu-jalon" aria-pressed={actif} onClick={() => basculerClient(id)} title={actif ? `Masquer ${nom}` : `Afficher ${nom}`}>
                            <IconeGroupe />
                            <span className="lpu-jalon-nom">{nom}</span>
                            <span className="lpu-jalon-compte">
                              {n} événement{n > 1 ? 's' : ''}
                            </span>
                            <span className="lpu-jalon-coche" aria-hidden="true">
                              <Check />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="lin-activite-vide">Aucun client sur la période.</p>
                )}
              </CarteDroite>
              <CarteDroite titre="Activité">
                <dl className="lpu-legende">
                  {TYPES.map((t, i) => (
                    <span key={`c-${t.cle}`} className="lpu-legende-carre" style={{ gridRow: 1, gridColumn: i * 2 + 1, background: GRAPH[t.cle] }} aria-hidden="true" />
                  ))}
                  {TYPES.map((t, i) => (
                    <dt key={`t-${t.cle}`} style={{ gridRow: 1, gridColumn: i * 2 + 2 }}>
                      {t.libelle}
                    </dt>
                  ))}
                  {TYPES.map((t, i) => (
                    <dd key={`d-${t.cle}`} style={{ gridRow: 2, gridColumn: i * 2 + 2 }}>
                      {visibles.filter((x) => x.colonne === t.cle).length}
                    </dd>
                  ))}
                </dl>
                <div className="lpu-histo" role="img" aria-label={`${visibles.length} événements sur la période`}>
                  {barres.b.length
                    ? barres.b.map((n, i) =>
                        n.note + n.appel + n.action + n.statut ? (
                          <span key={i}>{TOUS_TYPES.map((cle) => (n[cle] ? <i key={cle} style={{ height: `${Math.max(4, (n[cle] / max) * 196)}px`, background: GRAPH[cle] }} /> : null))}</span>
                        ) : (
                          <span key={i} data-vide="" />
                        ),
                      )
                    : Array.from({ length: 40 }, (_, i) => <span key={i} data-vide="" />)}
                </div>
                <div className="lpu-axe" aria-hidden="true">
                  <span>{barres.b.length ? dateAxe(barres.debut) : '—'}</span>
                  <span>{barres.b.length ? dateAxe((barres.debut + maintenant) / 2) : ''}</span>
                  <span>{dateAxe(maintenant)}</span>
                </div>
              </CarteDroite>
              <div className="eq-lpu-habille eq-ac">
                <Entonnoir parStatut={parStatut} suivis={suivis} perdus={parStatut.perdu} />
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}

/* les icônes relevées sur Linear (viewBox 16) : la bulle de « 0 comments » (Activite.tsx) */
const Bulle = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path
      d="M8 2.2c3.5 0 6 2.2 6 5.1s-2.5 5.1-6 5.1c-.6 0-1.2-.1-1.8-.2l-2.6 1.3c-.4.2-.8-.1-.7-.5l.4-2C2.5 10.1 2 8.8 2 7.3 2 4.4 4.5 2.2 8 2.2Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);
