/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la liste des clients sur l'annuaire de DALIRO
   (05/12/2026, Teo : « pour la page client je veux que tu reprennes les
   pages de Daliro » ; « tu ne dois jamais inventer une page »).

   La page est components/espace2/daliro/Annuaire.tsx (branche principale
   de pegase-site, 30/11), copie 1:1 de la liste People d'Attio. Sa feuille
   (./dal-attio.css, préfixe dat-) et ses icônes (./DatIcone.tsx) sont
   recopiées telles quelles ; son menu, son avatar et sa pastille de
   vigilance aussi (useMenu, Menu, Avatar, Force). Seules les données
   changent : l'entreprise devient le client.

     tête            replier le volet des pages, « Clients »
     barre 1         Vues (tous, puis un statut) · Réglages de la vue
                     (colonnes, regroupement) · « + Nouveau client »
     barre 2         Trié par · Filtrer (texte, suivi par)
     grille          colonne figée (case, avatar, nom), colonnes au choix
                     (« Ajouter une colonne »), figer et trier depuis
                     l'en-tête, colonnes calculées teintées, pied compté
     sélection       copier les e-mails, vider (rien ne part d'ici)
   Les vues, le tri et le filtre restent quand on ouvre une fiche puis
   qu'on revient (comme l'écran d'avant, src/ecrans/Clients.jsx).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from '../lien';
import { DatIcone, type NomDatIcone } from './DatIcone';
import './dal-attio.css';
import { useEtat } from '../../donnees/depot.js';
import { dire, useInterface } from '../../coquille/Communs.jsx';
import { aller } from '../../lib/route.js';
import { aujourdHui, echeance, jourBref } from '../../lib/dates.js';
import { ORDRE_STATUTS, STATUTS, normaliser } from '../../lib/libelles.js';
import { ETAPES_PARCOURS, etapeDuClient, etapeParCle } from '../../lib/parcours.js';
import { AU_FOND_MAX, auFond, ligneDeLaListe } from '../../lib/choix-client.js'; // lot 1

/* la pastille de statut, aux couleurs des niveaux de vigilance de l'annuaire (Attio) */
const COULEUR_STATUT: Record<string, string> = { nouveau: 'var(--ef-muted-foreground)', contacte: 'var(--ef-foreground)', rdv: 'var(--ef-amber)', pilote: 'var(--ef-amber)', client: 'var(--ef-emerald)', perdu: 'var(--ef-red)' };

/* Les lignes de la base (fiche client, lignes de son dossier) et ce que la coquille prête aux écrans arrivent de
   src/donnees et de src/coquille, écrits en JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que cette
   liste lit, pas plus. Le dossier, l'étape et le choix du client gardent la forme que src/lib leur donne. */
type LigneClient = {
  id: string; nom: string; statut: string; prochaine_action?: string | null; prochaine_action_le?: string | null; suivi_par?: string | null;
  contact?: string | null; secteur?: string | null; territoire?: string | null; telephone?: string | null; email?: string | null; source?: string | null;
};
type LigneDuDossier = { client_id: string }; // un rendez-vous, une fiche d'audit, un compte rendu… : la liste n'y lit que le client
type Dossier = NonNullable<Parameters<typeof etapeDuClient>[1]>;
type Etape = NonNullable<ReturnType<typeof etapeParCle>>;
type Choix = ReturnType<typeof ligneDeLaListe>;
type Libelles = Record<string, string | undefined>; // un statut inconnu de la liste s'affiche tel qu'il est en base
type Interface = { nouveauClient: () => void };
type Ligne = { c: LigneClient; etape: Etape | null; choix: Choix };
type Colonne = { cle: string; libelle: string; icone: NomDatIcone; largeur: number; calcule?: boolean; valeur: (x: Ligne, auj: string) => string | null; tri: (x: Ligne) => string | number };
const COLONNES: Colonne[] = [
  { cle: 'statut', libelle: 'Statut', icone: 'Tag', largeur: 180, valeur: (x) => (STATUTS as Libelles)[x.c.statut] || x.c.statut, tri: (x) => ORDRE_STATUTS.indexOf(x.c.statut) },
  { cle: 'etape', libelle: 'Étape', icone: 'WorkflowRun', largeur: 230, calcule: true, valeur: (x) => (x.etape ? `${x.etape.n}. ${x.etape.libelle}` : null), tri: (x) => (x.etape ? x.etape.n : 99) },
  { cle: 'action', libelle: 'Prochaine action', icone: 'CheckSquare', largeur: 310, valeur: (x) => x.c.prochaine_action || null, tri: (x) => x.c.prochaine_action || '~' },
  { cle: 'echeance', libelle: 'Échéance', icone: 'CalendarArrowRight', largeur: 180, calcule: true, valeur: (x) => (x.c.prochaine_action_le ? echeance(x.c.prochaine_action_le) : null), tri: (x) => x.c.prochaine_action_le || '9999' },
  { cle: 'suivi', libelle: 'Suivi par', icone: 'Handshake', largeur: 170, valeur: (x) => x.c.suivi_par || null, tri: (x) => x.c.suivi_par || '~' },
  { cle: 'contact', libelle: 'Contact', icone: 'UserPlaceholderLight', largeur: 200, valeur: (x) => x.c.contact || null, tri: (x) => x.c.contact || '~' },
  { cle: 'secteur', libelle: 'Secteur', icone: 'Company', largeur: 180, valeur: (x) => x.c.secteur || null, tri: (x) => x.c.secteur || '~' },
  { cle: 'territoire', libelle: 'Territoire', icone: 'Location', largeur: 180, valeur: (x) => x.c.territoire || null, tri: (x) => x.c.territoire || '~' },
  { cle: 'tel', libelle: 'Téléphone', icone: 'Phone', largeur: 180, valeur: (x) => x.c.telephone || null, tri: (x) => x.c.telephone || '~' },
  { cle: 'mail', libelle: 'E-mail', icone: 'At', largeur: 250, valeur: (x) => x.c.email || null, tri: (x) => x.c.email || '~' },
  { cle: 'source', libelle: 'Source', icone: 'DataText', largeur: 180, valeur: (x) => x.c.source || null, tri: (x) => x.c.source || '~' },
  // lot 1 : le choix des clients (src/lib/choix-client.js)
  { cle: 'voie', libelle: 'Voie', icone: 'Briefcase', largeur: 190, calcule: true, valeur: (x) => x.choix.voie, tri: (x) => x.choix.voieCle || '~' },
  { cle: 'fond', libelle: 'Au fond', icone: 'Pin', largeur: 160, valeur: (x) => (x.choix.fond ? 'Au fond' : 'Démo commune'), tri: (x) => (x.choix.fond ? 0 : 1) },
  { cle: 'calendrier', libelle: 'Calendrier', icone: 'Calendar', largeur: 280, calcule: true, valeur: (x) => (x.choix.echeance ? `${x.choix.echeance}${x.choix.alerte ? ' · alerte' : ''}` : null), tri: (x) => x.choix.echeanceTri },
  { cle: 'reco', libelle: 'Recommandé par', icone: 'UserPlaceholderDark', largeur: 200, valeur: (x) => x.choix.reco, tri: (x) => x.choix.reco || '~' },
];
const PAR_DEFAUT = ['statut', 'etape', 'action', 'echeance', 'suivi', 'voie', 'fond'];
const VIDES: Record<string, string> = {
  statut: '—',
  etape: 'Hors parcours',
  action: 'Aucune action',
  echeance: 'Sans échéance',
  suivi: 'Personne',
  contact: 'Aucun contact',
  secteur: 'Aucun secteur',
  territoire: 'Aucun territoire',
  tel: 'Aucun téléphone',
  mail: 'Aucun e-mail',
  source: 'Inconnue',
  voie: 'Voie à trancher',
  fond: 'Démo commune',
  calendrier: 'Aucune date',
  reco: 'Personne',
};

/* ce que la page garde d'une visite à l'autre (l'écran d'avant gardait ses filtres de même) */
const CLE_COLONNES = 'equipe.clients.colonnes';
const memoire = { q: '', suivi: null as string | null, tri: null as string | null, desc: false, groupe: null as null | 'statut' | 'suivi', epingle: null as string | null };
const CLE_REPLIE = 'equipe.clients.replie';
const lireCols = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem(CLE_COLONNES) || 'null');
    return Array.isArray(v) ? v.filter((c) => COLONNES.some((x) => x.cle === c)) : PAR_DEFAUT;
  } catch {
    return PAR_DEFAUT;
  }
};
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

/* la pastille de vigilance de l'annuaire (Force), ici le statut ; la couleur sert aussi à la liste des groupes (./ListeGroupes.tsx) */
export { COULEUR_STATUT };
function Force({ statut }: { statut: string }) {
  return (
    <span className="dat-force">
      <svg width={16} height={16} viewBox="0 0 16 16" aria-hidden="true">
        <rect x={4} y={4} width={8} height={8} rx={3} fill={COULEUR_STATUT[statut] ?? 'var(--ef-muted-foreground)'} />
      </svg>
      <span className="dat-td-texte">{(STATUTS as Libelles)[statut] || statut}</span>
    </span>
  );
}

/* l'avatar sans photo d'Attio (UserPlaceholder, clair et sombre) */
export function Avatar({ taille = 16 }: { taille?: number }) {
  return (
    <span className="dat-avatar-ph" aria-hidden="true">
      <DatIcone nom="UserPlaceholderLight" taille={taille} className="dat-clair" />
      <DatIcone nom="UserPlaceholderDark" taille={taille} className="dat-sombre" />
    </span>
  );
}

/* un menu sous son bouton (Échap ou un clic dehors le ferme) */
function useMenu() {
  const [ouvert, setOuvert] = useState(false);
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: MouseEvent) => {
      if (!boite.current?.contains(e.target as Node)) setOuvert(false);
    };
    const echap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOuvert(false);
    };
    document.addEventListener('mousedown', dehors);
    document.addEventListener('keydown', echap);
    return () => {
      document.removeEventListener('mousedown', dehors);
      document.removeEventListener('keydown', echap);
    };
  }, [ouvert]);
  return [ouvert, setOuvert, boite] as const;
}

export function Menu({ declencheur, libelle, children, droite, className, titre }: { declencheur: React.ReactNode; libelle: string; children: (fermer: () => void) => React.ReactNode; droite?: boolean; className?: string; titre?: string }) {
  const [ouvert, setOuvert, boite] = useMenu();
  return (
    <div className="dat-menu-boite" ref={boite}>
      <button type="button" className={className ?? 'dat-bouton'} aria-haspopup="menu" aria-expanded={ouvert} aria-label={titre} title={titre} onClick={() => setOuvert((o) => !o)}>
        {declencheur}
      </button>
      {ouvert ? (
        <div className="dat-menu" role="menu" aria-label={libelle} style={droite ? { left: 'auto', right: 0 } : undefined}>
          {children(() => setOuvert(false))}
        </div>
      ) : null}
    </div>
  );
}

/* « Collapse sidebar » d'Attio : le volet des pages de la coquille se replie (gardé sur ce Mac) */
const abonnes = new Set<() => void>();
export function useReplie(): [boolean, () => void] {
  const replie = useSyncExternalStore(
    (cb) => {
      abonnes.add(cb);
      return () => abonnes.delete(cb);
    },
    () => localStorage.getItem(CLE_REPLIE) === '1',
    () => false,
  );
  useEffect(() => {
    const html = document.documentElement;
    if (replie) html.dataset.datReplie = '';
    else delete html.dataset.datReplie;
    return () => {
      delete html.dataset.datReplie;
    };
  }, [replie]);
  return [
    replie,
    () => {
      if (replie) localStorage.removeItem(CLE_REPLIE);
      else localStorage.setItem(CLE_REPLIE, '1');
      abonnes.forEach((f) => f());
    },
  ];
}

export function ListeClients({ route }: { route: { statut?: string | null } }) {
  const etat = useEtat();
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans (FournisseurInterface)
  const [replie, replier] = useReplie();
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
  };
  const auj = aujourdHui();
  const statut = route.statut || 'tous';
  const colonnes = cles.map((c) => COLONNES.find((x) => x.cle === c)!).filter(Boolean);
  const cachees = COLONNES.filter((c) => !cles.includes(c.cle));
  const colTri = COLONNES.find((c) => c.cle === tri) ?? null;

  /* l'étape de chaque client, d'après ses documents (src/lib/parcours.js) */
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
        /* la liste ne range que six des listes du dossier : src/lib/parcours.js lit les autres comme vides (dossier.syntheses || []) */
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
    groupe === 'statut' ? { cle: x.c.statut, libelle: (STATUTS as Libelles)[x.c.statut] || x.c.statut, rang: ORDRE_STATUTS.indexOf(x.c.statut) } : groupe === 'suivi' ? { cle: x.c.suivi_par || '', libelle: x.c.suivi_par || 'Personne', rang: x.c.suivi_par ? 0 : 1 } : { cle: '', libelle: '', rang: 0 };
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
  const colsGrille = `250px ${colonnes.map((c) => `${c.largeur}px`).join(' ')} 250px`;
  const nbGroupes = groupe ? new Set(visibles.map((x) => rangement(x).cle)).size : 0;
  const filtre = Boolean(q || suivi);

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
          <span>Clients</span>
        </nav>
      </header>
      <h1 className="v2-sr">Clients</h1>
      <div className="dat-barre">
        <Menu
          libelle="Vues"
          declencheur={
            <>
              <DatIcone nom="TableViewColor" />
              {statut === 'tous' ? 'Tous les clients' : statut === 'au-fond' ? 'Au fond' : (STATUTS as Libelles)[statut] || statut}
              <DatIcone nom="ChevronDown" className="dat-chevron" />
            </>
          }
        >
          {(fermer) => (
            <>
              <div className="dat-menu-titre">Vues</div>
              {['tous', ...vues].map((v) => (
                <Link key={v} href={v === 'tous' ? '/clients' : `/clients?statut=${v}`} role="menuitemradio" aria-checked={statut === v} className="dat-menu-option" onClick={fermer}>
                  {v === 'tous' ? `Tous les clients (${etat.clients.length})` : `${(STATUTS as Libelles)[v]} (${comptes.parStatut[v]})`}
                </Link>
              ))}
              {/* lot 1 : trois clients au plus sont travaillés au fond, les autres voient la démo commune */}
              <Link href="/clients?statut=au-fond" role="menuitemradio" aria-checked={statut === 'au-fond'} className="dat-menu-option" onClick={fermer}>
                {`Au fond (${fond.n} sur ${AU_FOND_MAX})`}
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
              <button type="button" role="menuitemradio" aria-checked={!groupe} className="dat-menu-option" onClick={() => setGroupe(null)}>
                Sans regroupement
              </button>
              <button type="button" role="menuitemradio" aria-checked={groupe === 'statut'} className="dat-menu-option" onClick={() => setGroupe('statut')}>
                Par statut
              </button>
              <button type="button" role="menuitemradio" aria-checked={groupe === 'suivi'} className="dat-menu-option" onClick={() => setGroupe('suivi')}>
                Par personne qui suit
              </button>
              {cles.join() !== PAR_DEFAUT.join() || groupe || epingle ? (
                <>
                  <div className="dat-menu-sep" />
                  <button
                    type="button"
                    className="dat-menu-option"
                    onClick={() => {
                      ecrireCols(PAR_DEFAUT);
                      setGroupe(null);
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
        <span className="dat-pousse" />
        <button type="button" className="dat-bouton dat-bouton-bleu" onClick={() => ui.nouveauClient()}>
          <DatIcone nom="Plus" />
          Nouveau client
        </button>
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
              {filtre ? `Filtré${q && suivi ? ' (2)' : ''}` : 'Filtrer'}
            </>
          }
        >
          {() => (
            <>
              <input className="dat-menu-champ" type="search" placeholder="Nom, contact, secteur" aria-label="Rechercher un client par nom, contact ou secteur" value={q} onChange={(e) => setQ(e.target.value)} autoFocus spellCheck={false} />
              <div className="dat-menu-titre">Suivi par</div>
              {[null, ...Object.keys(comptes.parPersonne).sort()].map((p) => (
                <button key={p ?? 'tous'} type="button" role="menuitemradio" aria-checked={suivi === p} className="dat-menu-option" onClick={() => setSuivi(p)}>
                  <DatIcone nom="Handshake" />
                  {p ? `${p} (${comptes.parPersonne[p]})` : "Toute l'équipe"}
                </button>
              ))}
            </>
          )}
        </Menu>
      </div>
      {!etat.clients.length ? (
        <p className="dat-vide">Aucun client pour l&apos;instant : « Nouveau client » en crée un.</p>
      ) : (
        <div className="dat-grille-boite">
          <div className="dat-grille" role="grid" aria-label="Clients" aria-rowcount={visibles.length + 1} style={{ gridTemplateColumns: colsGrille, gridTemplateRows: `40px repeat(${(visibles.length || 1) + nbGroupes}, 36px) 1fr 37px` }}>
            <div className="dat-rangee" role="row">
              <div className="dat-th dat-fige" role="columnheader">
                <input type="checkbox" className="dat-case" aria-label="Tout sélectionner" checked={tousCoches} onChange={() => setSelection(tousCoches ? new Set() : new Set(visibles.map((x) => x.c.id)))} />
                <span className="dat-th-texte">Client</span>
                <button type="button" className="dat-th-bouton dat-th-plus" aria-label="Nouveau client" title="Nouveau client" onClick={() => ui.nouveauClient()}>
                  <DatIcone nom="Plus" />
                </button>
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
                <div key={x.c.id} className="dat-rangee" role="row" aria-selected={selection.has(x.c.id)}>
                  <div className="dat-td dat-fige" role="gridcell">
                    <input type="checkbox" className="dat-case" aria-label={`Sélectionner ${x.c.nom}`} checked={selection.has(x.c.id)} onChange={() => basculerSel(x.c.id)} />
                    <Link href={`/clients/${x.c.id}`} className="dat-personne">
                      <Avatar />
                      <span>{x.c.nom}</span>
                    </Link>
                  </div>
                  {colonnes.map((c) => {
                    const v = c.valeur(x, auj);
                    const retard = c.cle === 'echeance' && x.c.prochaine_action_le && x.c.prochaine_action_le < auj;
                    return (
                      <div key={c.cle} className={`dat-td${c.cle === epingle ? ' dat-fige dat-fige-2' : ''}`} role="gridcell" data-calcule={c.calcule ? '' : undefined} data-vide={v || c.cle === 'statut' ? undefined : ''}>
                        {c.cle === 'statut' ? (
                          <Force statut={x.c.statut} />
                        ) : c.cle === 'mail' && v ? (
                          <a className="dat-lien dat-td-texte" href={`mailto:${v}`}>
                            {v}
                          </a>
                        ) : c.cle === 'tel' && v ? (
                          <a className="dat-lien dat-td-texte" href={`tel:${String(v).replace(/[^\d+]/g, '')}`}>
                            {v}
                          </a>
                        ) : (
                          <span className="dat-td-texte" style={retard ? { color: 'var(--ef-red)' } : undefined} title={c.cle === 'echeance' && x.c.prochaine_action_le ? jourBref(x.c.prochaine_action_le) : c.cle === 'etape' && x.etape ? `${x.etape.n} sur ${ETAPES_PARCOURS.length}` : v || undefined}>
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
                  Aucun client ne correspond.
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
                <strong>{visibles.length}</strong>&nbsp;<span className="dat-pied-vide">{visibles.length > 1 ? 'clients' : 'client'}</span>
                {visibles.length !== etat.clients.length ? <span className="dat-pied-vide">&nbsp;sur {etat.clients.length}</span> : null}
                <span className="dat-pied-vide" title="Trois clients au plus sont travaillés au fond ; les autres voient la démo commune, chargée de leur export.">
                  &nbsp;· {fond.n} sur {AU_FOND_MAX} au fond
                </span>
              </div>
              {colonnes.map((c) => (
                <div key={c.cle} role="gridcell" className={c.cle === epingle ? 'dat-fige dat-fige-2' : undefined} />
              ))}
              <div role="gridcell" />
            </div>
          </div>
        </div>
      )}
      {choisis.length ? (
        <div className="dat-selection" role="toolbar" aria-label="Actions sur la sélection">
          <span className="dat-selection-nb">{pluriel(choisis.length, 'sélectionné')}</span>
          <button
            type="button"
            className="dat-bouton"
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
            <DatIcone nom="Copy" />
            Copier les e-mails
          </button>
          <button type="button" className="dat-bouton" onClick={() => aller(`clients/${choisis[0].c.id}`)}>
            <DatIcone nom="Briefcase" />
            Ouvrir la fiche
          </button>
          <button type="button" className="dat-icone-bouton" aria-label="Vider la sélection" title="Vider la sélection" onClick={() => setSelection(new Set())}>
            <DatIcone nom="Cross" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
