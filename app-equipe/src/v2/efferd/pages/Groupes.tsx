/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la liste des groupes, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là
   que je voulais ». La page est la liste des clients refaite
   (./Clients.tsx) : la carte « At-risk deals » de la référence, son
   titre au (i), un tableau à en-tête sur fond de carte et à rangées
   séparées d'un filet, une pile par groupe sous 1024 px. Tout ce que
   faisait la liste d'avant (src/v2/daliro/ListeGroupes.tsx) reste, avec
   la même logique, recopiée :

     en-tête         Vues (tous les groupes) · Réglages de la vue
                     (colonnes, regroupement par territoire, vue
                     d'origine) dans le menu « ⋮ »
     barre           recherche (nom, territoire, société) · Trié par
                     (et ordre inverse)
     tableau         colonne Groupe figée, une colonne par champ choisi
                     (trier, figer, masquer depuis son en-tête, « Ajouter
                     une colonne »), colonnes calculées, regroupement
                     par territoire, pied compté
   Le bouton « Replier le volet des pages » de la liste d'avant agissait
   sur l'ancienne coquille ; celle d'aujourd'hui a son propre bouton.
   Un groupe se crée toujours en le demandant à Claude.
   ══════════════════════════════════════════════════════════════════════ */

import { Fragment, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ChevronDown, EllipsisVertical, Network, Plus, X } from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { useEtat } from '../../../donnees/depot.js';
import { aujourdHui, echeance, jourBref } from '../../../lib/dates.js';
import { STATUTS, normaliser } from '../../../lib/libelles.js';
import { avancement, compteSchema, fichesDuGroupe, lireSchema, prochaineAction, sansFonction } from '../../../lib/groupes.js';
import { Deroulant, type SectionMenu } from '../menus';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, Recherche, TABLEAU, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, TABLEAU_TETE, cx, useLg } from '../ui';
import { I, Page, Vide } from '../blocs';
import { EnteteColonne, Figee, TEINTE_STATUT } from './Clients';

/* Les lignes de la base (groupe, fiche client) arrivent de src/donnees, écrit en JavaScript : ces types nomment ce que
   la liste lit. Le schéma garde la forme que src/lib/groupes.js lui donne. */
type LigneGroupe = { id: string; nom: string; territoire?: string | null; siege?: string | null; dirigeant?: string | null; site?: string | null };
type LigneClient = { id: string; nom: string; contact?: string | null; prochaine_action?: string | null; prochaine_action_le?: string | null };
type Schema = ReturnType<typeof lireSchema>;
type Ligne = { g: LigneGroupe; schema: Schema; fiches: LigneClient[]; action: LigneClient | null };
type Colonne = { cle: string; libelle: string; min: number; calcule?: boolean; valeur: (x: Ligne) => string | null; tri: (x: Ligne) => string | number };
type Libelles = Record<string, string | undefined>;

/* les colonnes de la liste d'avant, mêmes clés (gardées sur ce Mac), mêmes valeurs ; `min` est leur largeur plancher */
const COLONNES: Colonne[] = [
  { cle: 'territoire', libelle: 'Territoire', min: 120, valeur: (x) => x.g.territoire || null, tri: (x) => x.g.territoire || '~' },
  { cle: 'schema', libelle: 'Schéma', min: 170, calcule: true, valeur: (x) => compteSchema(x.schema) || null, tri: (x) => -x.schema.cases.length },
  { cle: 'fiches', libelle: 'Fiches suivies', min: 190, calcule: true, valeur: (x) => (x.fiches.length ? String(x.fiches.length) : null), tri: (x) => -x.fiches.length },
  { cle: 'action', libelle: 'Prochaine action', min: 200, valeur: (x) => (x.action ? `${x.action.prochaine_action} (${sansFonction(x.action.contact) || x.action.nom})` : null), tri: (x) => x.action?.prochaine_action || '~' },
  { cle: 'echeance', libelle: 'Échéance', min: 110, calcule: true, valeur: (x) => (x.action?.prochaine_action_le ? echeance(x.action.prochaine_action_le) : null), tri: (x) => x.action?.prochaine_action_le || '9999' },
  { cle: 'siege', libelle: 'Siège', min: 120, valeur: (x) => x.g.siege || null, tri: (x) => x.g.siege || '~' },
  { cle: 'dirigeant', libelle: 'Dirigeant', min: 140, valeur: (x) => x.g.dirigeant || null, tri: (x) => x.g.dirigeant || '~' },
  { cle: 'site', libelle: 'Site', min: 150, valeur: (x) => x.g.site || null, tri: (x) => x.g.site || '~' },
];
const PAR_DEFAUT = ['territoire', 'schema', 'fiches', 'action', 'echeance'];
const VIDES: Record<string, string> = {
  territoire: 'Aucun territoire',
  schema: 'Schéma vide',
  fiches: 'Aucune fiche',
  action: 'Aucune action',
  echeance: 'Sans échéance',
  siege: 'Aucun siège',
  dirigeant: 'Inconnu',
  site: 'Aucun site',
};

/* ce que la page garde d'une visite à l'autre : les colonnes sur ce Mac (même clé que la liste d'avant), le reste le temps de la session */
const CLE_COLONNES = 'equipe.groupes.colonnes';
type Memoire = { q: string; tri: string | null; desc: boolean; groupe: boolean; epingle: string | null };
const memoire: Memoire = { q: '', tri: null, desc: false, groupe: false, epingle: null };
const retenir = (m: Memoire) => Object.assign(memoire, m);
const lireCols = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_COLONNES) || 'null');
    return Array.isArray(v) ? v.filter((c) => COLONNES.some((x) => x.cle === c)) : PAR_DEFAUT;
  } catch {
    return PAR_DEFAUT;
  }
};
const parNom = (a: { nom: string }, b: { nom: string }) => a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' });
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/* la cellule d'une colonne : les fiches en badges de statut (la pastille de vigilance de l'annuaire), l'échéance en
   rouge quand elle est passée, le site en lien */
function Cellule({ c, x, auj }: { c: Colonne; x: Ligne; auj: string }) {
  const v = c.valeur(x);
  if (c.cle === 'fiches' && x.fiches.length)
    return (
      <div className="flex min-w-0 flex-wrap items-center gap-1">
        {(avancement(x.fiches) as [string, number][]).map(([statut, n]) => (
          <Badge key={statut} couleur={TEINTE_STATUT[statut] ?? 'neutre'}>
            {`${n} ${(STATUTS as Libelles)[statut] || statut}`}
          </Badge>
        ))}
      </div>
    );
  if (c.cle === 'site' && v && /^https?:\/\//i.test(v))
    return (
      <a className="truncate text-xs underline-offset-4 hover:underline" href={v} target="_blank" rel="noreferrer noopener">
        {v.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')}
      </a>
    );
  if (c.cle === 'echeance') {
    const le = x.action?.prochaine_action_le;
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

export function GroupesEfferd() {
  const etat = useEtat();
  const large = useLg();
  const [cles, setCles] = useState<string[]>(lireCols);
  const [q, setQ] = useState(memoire.q);
  const [tri, setTri] = useState<string | null>(memoire.tri);
  const [desc, setDesc] = useState(memoire.desc);
  const [groupe, setGroupe] = useState(memoire.groupe);
  const [epingle, setEpingle] = useState<string | null>(memoire.epingle);
  useEffect(() => {
    retenir({ q, tri, desc, groupe, epingle });
  }, [q, tri, desc, groupe, epingle]);
  const ecrireCols = (v: string[]) => {
    setCles(v);
    localStorage.setItem(CLE_COLONNES, JSON.stringify(v));
    if (epingle && !v.includes(epingle)) setEpingle(null);
  };
  const auj = aujourdHui();
  const colonnes = cles.map((c) => COLONNES.find((x) => x.cle === c)!).filter(Boolean);
  const cachees = COLONNES.filter((c) => !cles.includes(c.cle));
  const colTri = COLONNES.find((c) => c.cle === tri) ?? null;

  /* le schéma, les fiches et la prochaine action de chaque groupe (src/lib/groupes.js) */
  const lignes: Ligne[] = useMemo(() => {
    const parClient = new Map(etat.clients.map((c: LigneClient) => [c.id, c]));
    return [...etat.groupes].sort(parNom).map((g: LigneGroupe) => {
      const schema = lireSchema(g, etat.societes);
      const fiches = fichesDuGroupe(g, schema, parClient);
      return { g, schema, fiches, action: prochaineAction(fiches) };
    });
  }, [etat.groupes, etat.societes, etat.clients]);
  const rangement = (x: Ligne) => (groupe ? { cle: x.g.territoire || '', libelle: x.g.territoire || 'Sans territoire', rang: x.g.territoire ? 0 : 1 } : { cle: '', libelle: '', rang: 0 });
  const visibles = useMemo(() => {
    const mots = normaliser(q.trim()).split(/\s+/).filter(Boolean);
    const comparer = (a: Ligne, b: Ligne) => {
      if (colTri) {
        const va = colTri.tri(a);
        const vb = colTri.tri(b);
        if (va < vb) return desc ? 1 : -1;
        if (va > vb) return desc ? -1 : 1;
      } else {
        const r = parNom(a.g, b.g);
        if (r) return desc ? -r : r;
      }
      return parNom(a.g, b.g);
    };
    return lignes
      .filter((x) => {
        if (!mots.length) return true;
        const foin = normaliser([x.g.nom, x.g.territoire, x.g.siege, x.g.dirigeant, ...x.schema.cases.map((c: { nom: string }) => c.nom)].filter(Boolean).join(' '));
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
  }, [lignes, q, colTri, desc, groupe]);

  /* la grille : le groupe, puis les colonnes ; la colonne figée passe juste après le groupe (comme la liste des clients) */
  const figee = colonnes.find((c) => c.cle === epingle) ?? null;
  const ordre = figee ? [figee, ...colonnes.filter((c) => c !== figee)] : colonnes;
  const LARGEUR_GROUPE = 252; /* 12 de marge + 240 */
  const piste = figee ? `${LARGEUR_GROUPE}px` : `minmax(${LARGEUR_GROUPE}px,1.2fr)`;
  const modele: CSSProperties = { gridTemplateColumns: [piste, ...ordre.map((c) => `minmax(${c.min}px,1fr)`), '24px'].join(' '), paddingLeft: 0 };
  const gaucheFigee = LARGEUR_GROUPE + 12;
  const largeurMin = LARGEUR_GROUPE + ordre.reduce((t, c) => t + c.min, 0) + 24 + 12 * (ordre.length + 1) + 12;
  const trierSur = (cle: string | null, inverse: boolean) => {
    setTri(cle);
    setDesc(inverse);
  };

  const sectionsAffichage: SectionMenu[] = [
    { id: 'colonnes', titre: 'Colonnes affichées', choix: 'multiple', coches: cles, elements: COLONNES.map((c) => ({ id: c.cle, texte: c.libelle, faire: () => ecrireCols(cles.includes(c.cle) ? cles.filter((x) => x !== c.cle) : [...cles, c.cle]) })) },
    {
      id: 'regrouper',
      titre: 'Regrouper',
      choix: 'unique',
      coches: [groupe ? 'territoire' : 'aucun'],
      elements: [
        { id: 'aucun', texte: 'Sans regroupement', faire: () => setGroupe(false) },
        { id: 'territoire', texte: 'Par territoire', faire: () => setGroupe(true) },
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
                  setGroupe(false);
                  setEpingle(null);
                },
              },
            ]
          : [],
    },
  ];

  return (
    <Page titre="Groupes">
      <Carte className="min-w-0 shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Groupes
              <Indice libelle="À propos des groupes" texte="Les groupes de sociétés suivis, avec leur schéma (pôles, sociétés, enseignes, directions) et les fiches clients de leurs cases. Un groupe se crée en le demandant à Claude." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs tabular-nums">
              {pluriel(visibles.length, 'groupe')}
              {visibles.length !== etat.groupes.length ? ` sur ${etat.groupes.length}` : ''}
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
                  Tous les groupes
                  <ChevronDown {...I} data-icon="inline-end" />
                </>
              }
              sections={[{ id: 'vues', titre: 'Vues', choix: 'unique', coches: ['tous'], elements: [{ id: 'tous', texte: `Tous les groupes (${etat.groupes.length})`, faire: () => naviguer('/groupes') }] }]}
            />
            <Deroulant
              libelle="Réglages de la vue"
              variante="ghost"
              taille="icon-sm"
              className="text-muted-foreground"
              titre="Réglages de la vue"
              placement="bottom end"
              declencheur={<EllipsisVertical {...I} />}
              sections={sectionsAffichage}
            />
          </div>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
            <Recherche valeur={q} changer={setQ} libelle="Rechercher un groupe par nom, territoire ou société" indication="Nom, territoire, société" className="max-w-xs" />
            <Deroulant
              libelle="Trier par"
              taille="default"
              declencheur={
                <>
                  <span className="text-muted-foreground">Trié par</span> {colTri ? colTri.libelle : 'Nom'}
                  <ChevronDown {...I} data-icon="inline-end" />
                </>
              }
              sections={[
                { id: 'tri', titre: 'Trier par', choix: 'unique', coches: [colTri?.cle ?? '__nom'], elements: [{ id: '__nom', texte: 'Nom', faire: () => trierSur(null, false) }, ...COLONNES.map((c) => ({ id: c.cle, texte: c.libelle, faire: () => trierSur(c.cle, false) }))] },
                { id: 'ordre', choix: 'multiple', coches: desc ? ['inverse'] : [], elements: [{ id: 'inverse', texte: 'Ordre inverse', faire: () => setDesc((d) => !d) }] },
              ]}
            />
            {q ? (
              <Bouton variante="ghost" taille="default" className="text-muted-foreground" onClick={() => setQ('')}>
                Effacer le filtre
                <X {...I} data-icon="inline-end" />
              </Bouton>
            ) : null}
          </div>

          {!etat.groupes.length ? (
            <Vide icone={<Network {...I} />} titre="Aucun groupe pour l'instant">
              Demandez à Claude de créer un groupe et son schéma : il apparaîtra ici.
            </Vide>
          ) : (
            <div className={cx(TABLEAU, 'overflow-x-auto')} role="table" aria-label="Groupes" aria-rowcount={visibles.length + 1}>
              {/* la largeur plancher ne vaut que pour les rangées (≥ 1024 px) : sous ce palier, les piles suivent l'écran */}
              <div style={large ? { minWidth: largeurMin } : undefined}>
                <div className={TABLEAU_TETE} style={modele} role="row">
                  <Figee role="columnheader" gauche={0} tete premiere tri={!colTri ? (desc ? 'descending' : 'ascending') : undefined}>
                    <span>Groupe</span>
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
                      declencheur={<Plus {...I} />}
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
                    <Fragment key={x.g.id}>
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
                      <div className={TABLEAU_RANGEE} role="row">
                        <div className={TABLEAU_PILE}>
                          <Link href={`/groupes/${x.g.id}`} className="flex min-w-0 items-center gap-3">
                            <Avatar nom={x.g.nom} />
                            <span className="flex min-w-0 flex-col gap-0.5">
                              <span className="truncate font-medium">{x.g.nom}</span>
                              {x.g.territoire ? <span className="truncate text-muted-foreground text-xs">{x.g.territoire}</span> : null}
                            </span>
                          </Link>
                          {colonnes
                            .filter((c) => c.cle !== 'territoire')
                            .map((c) => (
                              <div key={c.cle} className="flex items-center justify-between gap-3">
                                <span className="shrink-0 text-muted-foreground text-xs">{c.libelle}</span>
                                <Cellule c={c} x={x} auj={auj} />
                              </div>
                            ))}
                        </div>
                        <div className={TABLEAU_LIGNE} style={modele}>
                          <Figee role="rowheader" gauche={0} premiere>
                            <Link href={`/groupes/${x.g.id}`} className="flex min-w-0 items-center gap-3">
                              <Avatar nom={x.g.nom} />
                              <span className="flex min-w-0 flex-col gap-0.5">
                                <span className="truncate font-medium">{x.g.nom}</span>
                                <span className="truncate text-muted-foreground text-xs">{x.g.siege || x.g.dirigeant || 'Ouvrir le groupe'}</span>
                              </span>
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
                {!visibles.length ? <p className="px-3 py-8 text-center text-muted-foreground text-sm">Aucun groupe ne correspond.</p> : null}
                <p className="px-3 pt-3 text-muted-foreground text-sm tabular-nums" role="status">
                  <span className="font-medium text-foreground">{visibles.length}</span> {visibles.length > 1 ? 'groupes' : 'groupe'}
                  {visibles.length !== etat.groupes.length ? ` sur ${etat.groupes.length}` : ''}
                </p>
              </div>
            </div>
          )}
        </CarteContenu>
      </Carte>
    </Page>
  );
}
