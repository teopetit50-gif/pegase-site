/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la liste des groupes sur l'annuaire de DALIRO
   (05/12/2026, Teo : « tu ne dois jamais inventer une page »).

   La page est components/espace2/daliro/Annuaire.tsx (branche principale
   de pegase-site), copie 1:1 de la liste People d'Attio, déjà reprise
   pour les clients (./ListeClients.tsx) : même feuille (./dal-attio.css),
   mêmes icônes (./DatIcone.tsx), mêmes briques (Menu, Avatar, le volet
   qui se replie, la pastille de vigilance). Seules les données changent :
   l'entreprise devient le groupe.

     tête       replier le volet des pages, « Groupes »
     barre 1    Vues · Réglages de la vue (colonnes, regroupement par
                territoire)
     barre 2    Trié par · Filtrer (texte)
     grille     colonne figée (avatar, nom du groupe), colonnes au choix,
                figer et trier depuis l'en-tête, colonnes calculées
                teintées, pied compté
   Retirés faute d'objet : « + Nouveau » (un groupe se crée en le
   demandant à Claude, qui le range avec son schéma) et la sélection
   (rien à copier ni à envoyer pour un groupe).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useState } from 'react';
import Link from '../lien';
import { DatIcone, type NomDatIcone } from './DatIcone';
import { Avatar, COULEUR_STATUT, Menu, useReplie } from './ListeClients';
import './dal-attio.css';
import { useEtat } from '../../donnees/depot.js';
import { aujourdHui, echeance, jourBref } from '../../lib/dates.js';
import { STATUTS, normaliser } from '../../lib/libelles.js';
import { avancement, compteSchema, fichesDuGroupe, lireSchema, prochaineAction, sansFonction } from '../../lib/groupes.js';

/* Les lignes de la base (groupe, fiche client) arrivent de src/donnees, écrit en JavaScript : rien n'y décrit leurs
   champs. Ces types nomment ceux que cette liste lit, pas plus. Le schéma garde la forme que src/lib/groupes.js lui donne. */
type LigneGroupe = { id: string; nom: string; territoire?: string | null; siege?: string | null; dirigeant?: string | null; site?: string | null };
type LigneClient = { id: string; nom: string; contact?: string | null; prochaine_action?: string | null; prochaine_action_le?: string | null };
type Schema = ReturnType<typeof lireSchema>;
type Ligne = { g: LigneGroupe; schema: Schema; fiches: LigneClient[]; action: LigneClient | null };
type Colonne = { cle: string; libelle: string; icone: NomDatIcone; largeur: number; calcule?: boolean; valeur: (x: Ligne) => string | null; tri: (x: Ligne) => string | number };
const COLONNES: Colonne[] = [
  { cle: 'territoire', libelle: 'Territoire', icone: 'Location', largeur: 180, valeur: (x) => x.g.territoire || null, tri: (x) => x.g.territoire || '~' },
  { cle: 'schema', libelle: 'Schéma', icone: 'Columns', largeur: 260, calcule: true, valeur: (x) => compteSchema(x.schema) || null, tri: (x) => -x.schema.cases.length },
  { cle: 'fiches', libelle: 'Fiches suivies', icone: 'Handshake', largeur: 260, calcule: true, valeur: (x) => (x.fiches.length ? String(x.fiches.length) : null), tri: (x) => -x.fiches.length },
  { cle: 'action', libelle: 'Prochaine action', icone: 'CheckSquare', largeur: 310, valeur: (x) => (x.action ? `${x.action.prochaine_action} (${sansFonction(x.action.contact) || x.action.nom})` : null), tri: (x) => x.action?.prochaine_action || '~' },
  { cle: 'echeance', libelle: 'Échéance', icone: 'CalendarArrowRight', largeur: 180, calcule: true, valeur: (x) => (x.action?.prochaine_action_le ? echeance(x.action.prochaine_action_le) : null), tri: (x) => x.action?.prochaine_action_le || '9999' },
  { cle: 'siege', libelle: 'Siège', icone: 'Company', largeur: 180, valeur: (x) => x.g.siege || null, tri: (x) => x.g.siege || '~' },
  { cle: 'dirigeant', libelle: 'Dirigeant', icone: 'UserPlaceholderLight', largeur: 200, valeur: (x) => x.g.dirigeant || null, tri: (x) => x.g.dirigeant || '~' },
  { cle: 'site', libelle: 'Site', icone: 'DataText', largeur: 220, valeur: (x) => x.g.site || null, tri: (x) => x.g.site || '~' },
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

/* ce que la page garde d'une visite à l'autre, comme la liste des clients */
const CLE_COLONNES = 'equipe.groupes.colonnes';
const memoire = { q: '', tri: null as string | null, desc: false, groupe: false, epingle: null as string | null };
const lireCols = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_COLONNES) || 'null');
    return Array.isArray(v) ? v.filter((c) => COLONNES.some((x) => x.cle === c)) : PAR_DEFAUT;
  } catch {
    return PAR_DEFAUT;
  }
};
const parNom = (a: { nom: string }, b: { nom: string }) => a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' });

/* la pastille de vigilance de l'annuaire (Force), ici un statut et son compte */
function Force({ statut, n }: { statut: string; n: number }) {
  return (
    <span className="dat-force">
      <svg width={16} height={16} viewBox="0 0 16 16" aria-hidden="true">
        <rect x={4} y={4} width={8} height={8} rx={3} fill={COULEUR_STATUT[statut] ?? 'var(--ef-muted-foreground)'} />
      </svg>
      <span className="dat-td-texte">{`${n} ${(STATUTS as Record<string, string | undefined>)[statut] || statut}`}</span>
    </span>
  );
}

export function ListeGroupes() {
  const etat = useEtat();
  const [replie, replier] = useReplie();
  const [cles, setCles] = useState<string[]>(lireCols);
  const [q, setQ] = useState(memoire.q);
  const [tri, setTri] = useState<string | null>(memoire.tri);
  const [desc, setDesc] = useState(memoire.desc);
  const [groupe, setGroupe] = useState(memoire.groupe);
  const [epingle, setEpingle] = useState<string | null>(memoire.epingle);
  useEffect(() => {
    Object.assign(memoire, { q, tri, desc, groupe, epingle });
  }, [q, tri, desc, groupe, epingle]);
  const ecrireCols = (v: string[]) => {
    setCles(v);
    localStorage.setItem(CLE_COLONNES, JSON.stringify(v));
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
  const colsGrille = `250px ${colonnes.map((c) => `${c.largeur}px`).join(' ')} 250px`;
  const nbGroupes = groupe ? new Set(visibles.map((x) => rangement(x).cle)).size : 0;
  const filtre = Boolean(q);

  return (
    <div className="dat">
      <header className="dat-entete">
        <button type="button" className="dat-icone-bouton" aria-label={replie ? 'Déplier le volet des pages' : 'Replier le volet des pages'} title={replie ? 'Déplier le volet des pages' : 'Replier le volet des pages'} aria-pressed={replie} onClick={replier}>
          <DatIcone nom={replie ? 'PanelArrowRight' : 'PanelArrowLeft'} />
        </button>
        <span className="dat-objet" aria-hidden="true">
          <svg width={10} height={10} viewBox="0 0 16 16" fill="currentColor">
            <circle cx="8" cy="5" r="3" />
            <path d="M2.5 14c0-3 2.5-5 5.5-5s5.5 2 5.5 5z" />
          </svg>
        </span>
        <nav className="dat-fil" aria-label="Fil d'Ariane">
          <span>Groupes</span>
        </nav>
      </header>
      <h1 className="v2-sr">Groupes</h1>
      <div className="dat-barre">
        <Menu
          libelle="Vues"
          declencheur={
            <>
              <DatIcone nom="TableViewColor" />
              Tous les groupes
              <DatIcone nom="ChevronDown" className="dat-chevron" />
            </>
          }
        >
          {(fermer) => (
            <>
              <div className="dat-menu-titre">Vues</div>
              <Link href="/groupes" role="menuitemradio" aria-checked className="dat-menu-option" onClick={fermer}>
                {`Tous les groupes (${etat.groupes.length})`}
              </Link>
            </>
          )}
        </Menu>
        <Menu
          libelle="Réglages de la vue"
          declencheur={
            <>
              <DatIcone nom="Controls" />
              Réglages de la vue
              <DatIcone nom="ChevronDown" className="dat-chevron" />
            </>
          }
        >
          {() => (
            <>
              <div className="dat-menu-titre">Colonnes affichées</div>
              {COLONNES.map((c) => (
                <button key={c.cle} type="button" role="menuitemcheckbox" aria-checked={cles.includes(c.cle)} className="dat-menu-option" onClick={() => ecrireCols(cles.includes(c.cle) ? cles.filter((x) => x !== c.cle) : [...cles, c.cle])}>
                  <DatIcone nom={c.icone} />
                  {c.libelle}
                </button>
              ))}
              <div className="dat-menu-sep" />
              <div className="dat-menu-titre">Regrouper</div>
              <button type="button" role="menuitemradio" aria-checked={!groupe} className="dat-menu-option" onClick={() => setGroupe(false)}>
                Sans regroupement
              </button>
              <button type="button" role="menuitemradio" aria-checked={groupe} className="dat-menu-option" onClick={() => setGroupe(true)}>
                Par territoire
              </button>
              {cles.join() !== PAR_DEFAUT.join() || groupe || epingle ? (
                <>
                  <div className="dat-menu-sep" />
                  <button
                    type="button"
                    className="dat-menu-option"
                    onClick={() => {
                      ecrireCols(PAR_DEFAUT);
                      setGroupe(false);
                      setEpingle(null);
                    }}
                  >
                    Revenir à la vue d&apos;origine
                  </button>
                </>
              ) : null}
            </>
          )}
        </Menu>
      </div>
      <div className="dat-barre">
        <Menu
          libelle="Trier par"
          className="dat-bouton dat-bouton--tri"
          declencheur={
            <>
              <DatIcone nom="SortDescending" style={{ opacity: 0.63 }} />
              <span className="dat-bouton-faible">Trié par</span> {colTri ? colTri.libelle : 'Nom'}
            </>
          }
        >
          {(fermer) => (
            <>
              {[{ cle: null as string | null, libelle: 'Nom' }, ...COLONNES.map((c) => ({ cle: c.cle as string | null, libelle: c.libelle }))].map((o) => (
                <button
                  key={o.cle ?? 'nom'}
                  type="button"
                  role="menuitemradio"
                  aria-checked={(colTri?.cle ?? null) === o.cle}
                  className="dat-menu-option"
                  onClick={() => {
                    fermer();
                    setTri(o.cle);
                    setDesc(false);
                  }}
                >
                  {o.libelle}
                </button>
              ))}
              <div className="dat-menu-sep" />
              <button type="button" role="menuitemcheckbox" aria-checked={desc} className="dat-menu-option" onClick={() => setDesc((d) => !d)}>
                Ordre inverse
              </button>
            </>
          )}
        </Menu>
        <span className="dat-sep-v" aria-hidden="true" />
        <Menu
          libelle="Filtrer"
          className={`dat-bouton dat-bouton--filtre${filtre ? ' dat-actif' : ''}`}
          declencheur={
            <>
              <DatIcone nom="Filter" />
              {filtre ? 'Filtré' : 'Filtrer'}
            </>
          }
        >
          {() => <input className="dat-menu-champ" type="search" placeholder="Nom, territoire, société" aria-label="Rechercher un groupe par nom, territoire ou société" value={q} onChange={(e) => setQ(e.target.value)} autoFocus spellCheck={false} />}
        </Menu>
      </div>
      {!etat.groupes.length ? (
        <p className="dat-vide">Aucun groupe pour l&apos;instant. Demandez à Claude de créer un groupe et son schéma : il apparaîtra ici.</p>
      ) : (
        <div className="dat-grille-boite">
          <div className="dat-grille" role="grid" aria-label="Groupes" aria-rowcount={visibles.length + 1} style={{ gridTemplateColumns: colsGrille, gridTemplateRows: `40px repeat(${(visibles.length || 1) + nbGroupes}, 36px) 1fr 37px` }}>
            <div className="dat-rangee" role="row">
              <div className="dat-th dat-fige" role="columnheader">
                <span className="dat-th-texte">Groupe</span>
              </div>
              {colonnes.map((c) => (
                <div key={c.cle} className={`dat-th${c.cle === epingle ? ' dat-fige dat-fige-2' : ''}`} role="columnheader" aria-sort={colTri?.cle === c.cle ? (desc ? 'descending' : 'ascending') : undefined}>
                  <DatIcone nom={c.icone} />
                  <span className="dat-th-texte">{c.libelle}</span>
                  <button type="button" className="dat-th-bouton" data-actif={c.cle === epingle ? '' : undefined} aria-pressed={c.cle === epingle} aria-label={c.cle === epingle ? `Défiger la colonne ${c.libelle}` : `Figer la colonne ${c.libelle}`} title={c.cle === epingle ? 'Défiger la colonne' : 'Figer la colonne à gauche'} onClick={() => setEpingle(c.cle === epingle ? null : c.cle)}>
                    <DatIcone nom="Pin" />
                  </button>
                  <button
                    type="button"
                    className="dat-th-bouton"
                    data-actif={colTri?.cle === c.cle ? '' : undefined}
                    aria-label={`Trier sur ${c.libelle}`}
                    title={colTri?.cle === c.cle ? (desc ? "Trier dans l'ordre" : "Trier dans l'ordre inverse") : 'Trier sur cette colonne'}
                    onClick={() => {
                      const inverse = colTri?.cle === c.cle && !desc;
                      setTri(c.cle);
                      setDesc(inverse);
                    }}
                  >
                    <DatIcone nom="Bolt" />
                  </button>
                </div>
              ))}
              <div className="dat-th dat-th-ajout" role="columnheader">
                <Menu
                  libelle="Ajouter une colonne"
                  className="dat-ajout"
                  declencheur={
                    <>
                      <DatIcone nom="Plus" />
                      Ajouter une colonne
                    </>
                  }
                >
                  {(fermer) =>
                    cachees.length ? (
                      cachees.map((c) => (
                        <button
                          key={c.cle}
                          type="button"
                          role="menuitem"
                          className="dat-menu-option"
                          onClick={() => {
                            fermer();
                            ecrireCols([...cles, c.cle]);
                          }}
                        >
                          <DatIcone nom={c.icone} />
                          {c.libelle}
                        </button>
                      ))
                    ) : (
                      <div className="dat-menu-titre">Toutes les colonnes sont affichées.</div>
                    )
                  }
                </Menu>
              </div>
            </div>
            {visibles.map((x, i) => {
              const nouveauGroupe = groupe && (i === 0 || rangement(visibles[i - 1]).cle !== rangement(x).cle);
              return [
                nouveauGroupe ? (
                  <div key={`g-${rangement(x).cle}`} className="dat-rangee" role="row">
                    <div className="dat-td dat-groupe" role="rowheader" style={{ gridColumn: '1 / -1' }}>
                      <span className="dat-groupe-texte">
                        {rangement(x).libelle}
                        <span className="dat-compteur">{visibles.filter((y) => rangement(y).cle === rangement(x).cle).length}</span>
                      </span>
                    </div>
                  </div>
                ) : null,
                <div key={x.g.id} className="dat-rangee" role="row">
                  <div className="dat-td dat-fige" role="gridcell">
                    <Link href={`/groupes/${x.g.id}`} className="dat-personne">
                      <Avatar />
                      <span>{x.g.nom}</span>
                    </Link>
                  </div>
                  {colonnes.map((c) => {
                    const v = c.valeur(x);
                    const retard = c.cle === 'echeance' && x.action?.prochaine_action_le && x.action.prochaine_action_le < auj;
                    const site = c.cle === 'site' && v && /^https?:\/\//i.test(v) ? v : null;
                    return (
                      <div key={c.cle} className={`dat-td${c.cle === epingle ? ' dat-fige dat-fige-2' : ''}`} role="gridcell" data-calcule={c.calcule ? '' : undefined} data-vide={v ? undefined : ''}>
                        {c.cle === 'fiches' && x.fiches.length ? (
                          (avancement(x.fiches) as [string, number][]).map(([statut, n]) => <Force key={statut} statut={statut} n={n} />)
                        ) : site ? (
                          <a className="dat-lien dat-td-texte" href={site} target="_blank" rel="noreferrer noopener">
                            {site.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')}
                          </a>
                        ) : (
                          <span className="dat-td-texte" style={retard ? { color: 'var(--ef-red)' } : undefined} title={c.cle === 'echeance' && x.action?.prochaine_action_le ? jourBref(x.action.prochaine_action_le) : v || undefined}>
                            {v ?? VIDES[c.cle]}
                          </span>
                        )}
                      </div>
                    );
                  })}
                  <div className="dat-td dat-td-reste" role="gridcell" />
                </div>,
              ];
            })}
            {!visibles.length ? (
              <div className="dat-rangee" role="row">
                <div className="dat-td" role="gridcell" data-vide="" style={{ gridColumn: '1 / -1' }}>
                  Aucun groupe ne correspond.
                </div>
              </div>
            ) : null}
            <div className="dat-rangee dat-reste" aria-hidden="true">
              <div className="dat-fige" />
              {colonnes.map((c) => (
                <div key={c.cle} className={c.cle === epingle ? 'dat-fige dat-fige-2' : undefined} />
              ))}
              <div />
            </div>
            <div className="dat-pied" role="row">
              <div role="gridcell" className="dat-fige">
                <strong>{visibles.length}</strong>&nbsp;<span className="dat-pied-vide">{visibles.length > 1 ? 'groupes' : 'groupe'}</span>
                {visibles.length !== etat.groupes.length ? <span className="dat-pied-vide">&nbsp;sur {etat.groupes.length}</span> : null}
              </div>
              {colonnes.map((c) => (
                <div key={c.cle} role="gridcell" className={c.cle === epingle ? 'dat-fige dat-fige-2' : undefined} />
              ))}
              <div role="gridcell" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
