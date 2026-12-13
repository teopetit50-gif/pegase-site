/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la page d'un groupe sur la fiche d'un chantier de DALIRO
   (05/12/2026, Teo : « tu ne dois jamais inventer une page »).

   Le dessin est celui de components/espace2/daliro/FicheChantier.tsx et
   ApercuChantier.tsx (branche principale de pegase-site), déjà repris
   pour la fiche d'un client (./FicheClient.tsx) : mêmes feuilles
   (./dal-ini.css, ./dal-initiative.css, ../lin/lin.css,
   ../lin/linear-initiative.css), mêmes briques (./DalCadre.tsx,
   ./DalIcone.tsx, ./IconesProjet.tsx, les petites fonctions de
   FicheClient). Seules les données changent : le chantier devient le
   groupe, ses lots deviennent ses sociétés.

     tête      « Groupes › nom », le menu « … » du groupe, le site
     onglets   Aperçu · Schéma · Sociétés en pilules ; le bouton du volet
               de détails (⌘ I)
     Aperçu    tuile, nom, territoire et schéma ; Propriétés (les fiches
               par statut, la priorité de la prochaine action, le
               dirigeant, le prochain rendez-vous des fiches, « … ») ;
               Ressources (les fiches suivies, le site) ; Dernière
               nouvelle (la dernière entrée du suivi des fiches) ;
               Description (présentation, prochaine action, sources) ;
               Sociétés au format du tableau « Projects » (suivies, puis
               sans fiche)
     volet     Propriétés, Avancement, Rendez-vous, Activité
   Le schéma et la liste filtrable des sociétés gardent les écrans de
   l'app (Schema et Societes de src/ecrans/Groupes.jsx), posés dans la
   zone de la page comme la fiche client y pose ses onglets. Un groupe se
   crée et se range en le demandant à Claude : rien ne s'en modifie ici.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useState } from 'react';
import Link from '../lien';
import { DalCarte, DalMenu, type OptionMenu } from './DalCadre';
import { DalIcone, type NomDalIcone } from './DalIcone';
import { IconePriorite, IconeSante, IconeStatut, NOM_PRIORITE } from './IconesProjet';
import { COULEUR_FIL, FlecheTri, SANTE_LIBELLE, STATUT_DAL, dateLinear, initiales, priorite, quand, sante, useLarge } from './FicheClient';
import '../lin/lin.css';
import '../lin/linear-initiative.css';
import './dal-initiative.css';
import './dal-ini.css';
import { useEtat } from '../../donnees/depot.js';
import { useInterface } from '../../coquille/Communs.jsx';
import { aller } from '../../lib/route.js';
import { ecart, echeance, heure, jourCourt } from '../../lib/dates.js';
import { STATUTS, TYPES_SUIVI } from '../../lib/libelles.js';
import { GENRES, avancement, casesEnOrdre, cheminCase, compteSchema, fichesDuGroupe, lireSchema, prochaineAction, sansFonction } from '../../lib/groupes.js';
import { Groupe, Schema, Societes } from '../../ecrans/Groupes.jsx';

/* Les lignes de la base (groupe, fiche client, rendez-vous, suivi, case du schéma) et ce que la coquille prête aux
   écrans arrivent de src/donnees, de src/lib et de src/coquille, écrits en JavaScript : rien n'y décrit leurs champs.
   Ces types nomment ceux que cette page lit, pas plus. */
type LigneGroupe = {
  id: string; nom: string; client_id?: string | null; site?: string | null; territoire?: string | null; siege?: string | null;
  dirigeant?: string | null; presentation?: string | null; sources?: string | null; cree_le?: string | null;
};
type LigneClient = { id: string; nom: string; statut: string; contact?: string | null };
type LigneRdv = { id: string; client_id: string; titre: string; debut: string; annule_le?: string | null };
type LigneSuivi = {
  id: string; client_id: string; type: string; contenu?: string | null; auteur?: string | null; date_le: string; cree_le: string;
  ancien_statut?: string | null; nouveau_statut?: string | null;
};
type Case = { id: string; nom: string; genre: string; client_id?: string | null; contact?: string | null; activite?: string | null; territoire?: string | null }; // une case du schéma : un pôle, une société, une enseigne, une direction
type Schema = ReturnType<typeof lireSchema>;
type FichesParId = Map<string | null | undefined, LigneClient>; // on y cherche aussi la fiche d'un groupe ou d'une case qui n'en a pas : la réponse est alors « rien »
type LigneSociete = { c: Case; n: number; fiche: LigneClient | null; chemin: string }; // une ligne du tableau des sociétés
type Libelles = Record<string, string | undefined>; // un statut ou un genre inconnu de la liste s'affiche tel qu'il est en base
type TypesSuivi = Record<string, { nom: string; icone: string } | undefined>;
type Interface = { ouvrirRdv: (rdv: LigneRdv) => void; nouveauRdv: (brouillon: { client_id: string }) => void };
/* ce que l'adresse porte pour la page d'un groupe (#/groupes/<id>?onglet=…) */
export type RouteGroupe = { id: string; onglet: string };

/* l'avancement d'un statut sur l'hexagone (celui de la fiche client : l'étape sur 14 ; ici, le statut seul) */
const PCT: Record<string, number> = { nouveau: 0, contacte: 25, rdv: 50, pilote: 75, client: 100, perdu: 0 };
/* l'icône d'une société dans le tableau, selon sa place dans le schéma */
const ICONE_GENRE: Record<string, NomDalIcone> = { pole: 'Team', societe: 'Factory', enseigne: 'Home', direction: 'Members', groupe: 'Briefcase' };
const ONGLETS: [string, string][] = [
  ['apercu', 'Aperçu'],
  ['schema', 'Schéma'],
  ['societes', 'Sociétés'],
];
const parDebut = (a: { debut: string }, b: { debut: string }) => +new Date(a.debut) - +new Date(b.debut);
const sansHttp = (url: string) => url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

export function FicheGroupe({ route }: { route: RouteGroupe }) {
  const etat = useEtat();
  const large = useLarge();
  const [voletChoisi, setVoletChoisi] = useState<boolean | null>(null);
  const volet = voletChoisi ?? large;
  const groupe = etat.groupes.find((g: LigneGroupe) => g.id === route.id);
  const parClient = useMemo((): FichesParId => new Map(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  const schema = useMemo(() => (groupe ? lireSchema(groupe, etat.societes) : null), [groupe, etat.societes]);
  /* ⌘ I ouvre ou ferme le volet de détails (raccourci de Linear) */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'i') return;
      e.preventDefault();
      setVoletChoisi(!volet);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [volet]);

  /* un groupe introuvable (à la corbeille, ou une adresse fausse) garde l'écran de l'app */
  if (!groupe) return <Groupe route={route} />;

  const fiches = fichesDuGroupe(groupe, schema, parClient);
  const base = `/groupes/${groupe.id}`;
  const lienOnglet = (cle: string) => (cle === 'apercu' ? base : `${base}?onglet=${cle}`);
  const ficheGroupe = parClient.get(groupe.client_id);
  const site = /^https?:\/\//i.test(groupe.site || '') ? groupe.site : null;
  const avecVolet = route.onglet === 'apercu';
  const ouvrirVolet = () => {
    setVoletChoisi(true);
    if (route.onglet !== 'apercu') aller(`groupes/${groupe.id}`);
  };

  return (
    <DalCarte className="dal-fc eq-dal-fiche">
      <div className="lin lit">
        <h1 className="v2-sr">{groupe.nom}</h1>
        <header className="dal-tete">
          <div className="dal-ligne1">
            <nav className="dal-fc-fil" aria-label="Fil d'Ariane">
              <Link href="/groupes" className="dal-fc-fil-lien">
                Groupes
              </Link>
              <span className="dal-fc-fil-sep" aria-hidden="true">
                ›
              </span>
              <span className="dal-fc-fil-ici" aria-current="page">
                <DalIcone nom="Team" style={{ color: COULEUR_FIL[ficheGroupe?.statut ?? ''] ?? COULEUR_FIL.contacte }} />
                <span>{groupe.nom}</span>
              </span>
            </nav>
            <DalMenu
              libelle="Actions sur le groupe"
              options={[
                { libelle: 'Le schéma', icone: 'Project', href: `${base}?onglet=schema` },
                { libelle: 'Les sociétés', icone: 'Users', href: `${base}?onglet=societes` },
                'sep',
                { libelle: 'Détails du groupe', icone: 'Volet', action: ouvrirVolet },
                ...(ficheGroupe ? [{ libelle: `Fiche du groupe : ${ficheGroupe.nom}`, icone: 'Briefcase' as NomDalIcone, href: `/clients/${ficheGroupe.id}` }] : []),
              ]}
            />
            <span className="dal-pousse" />
            {site ? (
              <a className="dal-rond" href={site} target="_blank" rel="noreferrer noopener" aria-label={`Ouvrir le site ${sansHttp(site)}`} title={`Ouvrir le site ${sansHttp(site)}`}>
                <DalIcone nom="LienUrl" taille={14} />
              </a>
            ) : null}
          </div>
          <div className="dal-ligne2 dal-fc-ligne2">
            <span className="dal-fc-onglets">
              {ONGLETS.map(([cle, libelle]) => (
                <Link key={cle} href={lienOnglet(cle)} className="dal-onglet" aria-current={route.onglet === cle ? 'page' : undefined}>
                  {libelle}
                </Link>
              ))}
            </span>
            <span className="dal-pousse" />
            {avecVolet ? (
              <button
                type="button"
                className="dal-rond dal-rond--plein"
                aria-label={volet ? 'Fermer les détails du groupe' : 'Ouvrir les détails du groupe'}
                title={volet ? 'Fermer les détails du groupe (⌘ I)' : 'Ouvrir les détails du groupe (⌘ I)'}
                aria-expanded={volet}
                aria-controls={volet ? 'dal-ini-volet' : undefined}
                onClick={() => setVoletChoisi(!volet)}
              >
                <DalIcone nom="Volet" />
              </button>
            ) : null}
          </div>
        </header>
        <div className="dal-ini-corps">
          <div key={route.onglet} className={`dal-ini-zone${route.onglet === 'apercu' ? '' : ' eq-dal-habille'}`}>
            {route.onglet === 'apercu' ? (
              <ApercuGroupe groupe={groupe} schema={schema!} fiches={fiches} parClient={parClient} site={site} ouvrirVolet={ouvrirVolet} />
            ) : route.onglet === 'societes' ? (
              <Societes groupe={groupe} schema={schema} parClient={parClient} />
            ) : (
              <Schema groupe={groupe} schema={schema} fiches={fiches} parClient={parClient} />
            )}
          </div>
          {avecVolet && volet ? <VoletGroupe groupe={groupe} schema={schema!} fiches={fiches} parClient={parClient} site={site} /> : null}
        </div>
      </div>
    </DalCarte>
  );
}

/* les rendez-vous et le suivi des fiches d'un groupe, du plus récent au plus ancien pour le suivi */
function useDossierGroupe(fiches: LigneClient[]) {
  const etat = useEtat();
  return useMemo((): { rdv: LigneRdv[]; suivi: LigneSuivi[] } => {
    const ids = new Set(fiches.map((f) => f.id));
    const rdv = etat.rdv.filter((r: LigneRdv) => ids.has(r.client_id)).sort(parDebut);
    const suivi = etat.suivi.filter((s: LigneSuivi) => ids.has(s.client_id)).sort((a: LigneSuivi, b: LigneSuivi) => +new Date(b.date_le) - +new Date(a.date_le) || +new Date(b.cree_le) - +new Date(a.cree_le));
    return { rdv, suivi };
  }, [fiches, etat.rdv, etat.suivi]);
}

/* ═════════ l'aperçu : le corps de la page d'une Initiative (ApercuChantier) ═════════ */
function ApercuGroupe({ groupe, schema, fiches, parClient, site, ouvrirVolet }: { groupe: LigneGroupe; schema: Schema; fiches: LigneClient[]; parClient: FichesParId; site: string | null; ouvrirVolet: () => void }) {
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans (FournisseurInterface)
  const { rdv, suivi } = useDossierGroupe(fiches);
  const maintenant = new Date();
  const prochain = rdv.find((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const action = prochaineAction(fiches);
  const p = priorite(action || {});
  const s = action ? sante(action) : null;
  const comptes = avancement(fiches) as [string, number][]; // des paires [statut, nombre de fiches]
  const derniere = suivi[0];
  const ficheDerniere = derniere ? parClient.get(derniere.client_id) : null;
  /* typeDerniere existe dès que derniere existe : il n'est lu plus bas que sous cette condition */
  const typeDerniere = derniere ? (TYPES_SUIVI as TypesSuivi)[derniere.type] || TYPES_SUIVI.note : null;
  const ficheGroupe = parClient.get(groupe.client_id);
  const resume = [groupe.territoire, compteSchema(schema)].filter(Boolean).join(' · ');
  return (
    <>
      <div className="dal-ini-colonne">
        <span className="dal-ini-tuile" aria-hidden="true">
          <DalIcone nom="Team" taille={24} />
        </span>
        <h2 className="dal-ini-titre">{groupe.nom}</h2>
        <p className="dal-ini-resume">{resume || 'Aucun territoire, et le schéma est vide.'}</p>
        <div className="dal-ini-rangee">
          <h3 className="dal-ini-etiquette">Propriétés</h3>
          <ul className="dal-ini-pilules">
            {comptes.length ? (
              comptes.map(([statut, n]) => (
                <li key={statut}>
                  <button type="button" className="dal-ini-pilule" title={`${n} fiche${n > 1 ? 's' : ''} au statut ${(STATUTS as Libelles)[statut] || statut}`} onClick={ouvrirVolet}>
                    <IconeStatut statut={STATUT_DAL[statut] || 'preparation'} pct={PCT[statut] ?? 0} />
                    {`${n} ${(STATUTS as Libelles)[statut] || statut}`}
                  </button>
                </li>
              ))
            ) : (
              <li>
                <button type="button" className="dal-ini-pilule" data-vide="" title="Aucune fiche client dans ce groupe" onClick={ouvrirVolet}>
                  <IconeStatut statut="preparation" pct={0} />
                  Aucune fiche suivie
                </button>
              </li>
            )}
            <li>
              <button type="button" className="dal-ini-pilule" title={`Priorité : ${NOM_PRIORITE[p.n]} — ${p.texte}`} onClick={ouvrirVolet}>
                <IconePriorite n={p.n} />
                {p.n ? NOM_PRIORITE[p.n] : 'Aucune urgence'}
              </button>
            </li>
            <li>
              <button type="button" className="dal-ini-pilule" data-vide={groupe.dirigeant ? undefined : ''} title="Dirigeant" onClick={ouvrirVolet}>
                {groupe.dirigeant ? <span className="dal-ini-avatar">{initiales(groupe.dirigeant) || '?'}</span> : <DalIcone nom="ProjectLead" />}
                {groupe.dirigeant || 'Dirigeant'}
              </button>
            </li>
            <li>
              {prochain ? (
                <button type="button" className="dal-ini-pilule" title={`Prochain rendez-vous : ${prochain.titre}, ${quand(prochain.debut)}`} onClick={() => ui.ouvrirRdv?.(prochain)}>
                  <DalIcone nom="Calendar" />
                  {`${dateLinear(prochain.debut)}, ${heure(prochain.debut)}`}
                </button>
              ) : ficheGroupe ? (
                <button type="button" className="dal-ini-pilule" data-vide="" title={`Aucun rendez-vous à venir : en ajouter un pour ${ficheGroupe.nom}`} onClick={() => ui.nouveauRdv({ client_id: ficheGroupe.id })}>
                  <DalIcone nom="Calendar" />
                  Prochain rendez-vous
                </button>
              ) : (
                <span className="dal-ini-pilule" data-vide="" title="Aucun rendez-vous à venir sur les fiches du groupe">
                  <DalIcone nom="Calendar" />
                  Prochain rendez-vous
                </span>
              )}
            </li>
            <li>
              <DalMenu
                libelle="Autres propriétés"
                options={[
                  { libelle: groupe.territoire ? `Territoire : ${groupe.territoire}` : 'Territoire inconnu', icone: 'Home', action: ouvrirVolet },
                  { libelle: groupe.siege ? `Siège : ${groupe.siege}` : 'Siège inconnu', icone: 'Factory', action: ouvrirVolet },
                  { libelle: compteSchema(schema) || 'Schéma vide', icone: 'Project', href: `/groupes/${groupe.id}?onglet=schema` },
                  ...(ficheGroupe ? [{ libelle: `Fiche du groupe : ${ficheGroupe.nom}`, icone: 'Briefcase' as NomDalIcone, href: `/clients/${ficheGroupe.id}` }] : []),
                ]}
              />
            </li>
          </ul>
        </div>
        <div className="dal-ini-rangee">
          <h3 className="dal-ini-etiquette">Ressources</h3>
          <ul className="dal-ini-pilules">
            {fiches.map((f) => (
              <li key={f.id}>
                <Link href={`/clients/${f.id}`} className="dal-ini-pilule" title={`Ouvrir la fiche ${f.nom}`}>
                  <DalIcone nom="Briefcase" />
                  {f.nom}
                </Link>
              </li>
            ))}
            {site ? (
              <li>
                <a href={site} target="_blank" rel="noreferrer noopener" className="dal-ini-pilule" title="Le site du groupe">
                  <DalIcone nom="LienUrl" />
                  {sansHttp(site)}
                </a>
              </li>
            ) : null}
            {!fiches.length && !site ? (
              <li>
                <span className="dal-ini-pilule" data-vide="">
                  <DalIcone nom="Briefcase" />
                  Aucune fiche suivie
                </span>
              </li>
            ) : null}
          </ul>
        </div>
        {/* « Latest update » : la dernière entrée du suivi des fiches du groupe, avec la santé de sa prochaine action en pastille */}
        <section className="dal-ini-maj" aria-labelledby="eq-dal-nouvelle-groupe">
          <div className="dal-ini-tete">
            <h3 id="eq-dal-nouvelle-groupe">Dernière nouvelle</h3>
            {ficheDerniere ? (
              <Link href={`/clients/${ficheDerniere.id}?onglet=suivi`} className="dal-ini-bouton" title={`Le suivi de ${ficheDerniere.nom}`}>
                <DalIcone nom="Write" taille={14} />
                Le suivi
              </Link>
            ) : null}
          </div>
          <div className="dal-ini-maj-corps">
            <div className="dal-ini-meta">
              {s ? (
                <span className="dal-ini-sante" data-sante={s}>
                  <IconeSante etat={s} />
                  {SANTE_LIBELLE[s]}
                </span>
              ) : null}
              {derniere?.auteur ? (
                <>
                  <span className="dal-ini-avatar">{initiales(derniere.auteur) || '?'}</span>
                  <span className="dal-ini-auteur">{derniere.auteur}</span>
                </>
              ) : null}
              {derniere ? (
                <span className="dal-ini-quand" title={`${typeDerniere!.nom} · ${quand(derniere.date_le)}`}>
                  {ecart(derniere.date_le)}
                </span>
              ) : null}
            </div>
            <p className="dal-ini-texte" data-vide={derniere ? undefined : ''}>
              {derniere
                ? `${ficheDerniere ? `${ficheDerniere.nom} · ` : ''}${
                    derniere.type === 'statut'
                      ? `${typeDerniere!.nom} : ${(STATUTS as Libelles)[derniere.ancien_statut ?? ''] || '—'} → ${(STATUTS as Libelles)[derniere.nouveau_statut ?? ''] || derniere.nouveau_statut}${derniere.contenu ? `. ${derniere.contenu}` : ''}`
                      : `${typeDerniere!.nom} : ${derniere.contenu || ''}`.replace(/ : $/, '')
                  }`
                : "Rien de neuf : aucune note ni aucun appel sur les fiches du groupe pour l'instant."}
            </p>
            {ficheDerniere ? (
              <div className="dal-ini-actions">
                <Link href={`/clients/${ficheDerniere.id}?onglet=suivi`} className="dal-ini-commentaires" aria-label={`Le suivi de ${ficheDerniere.nom}`} title={`Le suivi de ${ficheDerniere.nom}`}>
                  <DalIcone nom="Chat" />
                </Link>
                <Link href={`/clients/${ficheDerniere.id}?onglet=rendez-vous`} className="dal-ini-reaction" aria-label={`Les rendez-vous de ${ficheDerniere.nom}`} title={`Les rendez-vous de ${ficheDerniere.nom}`}>
                  <DalIcone nom="Calendar" taille={14} />
                </Link>
              </div>
            ) : null}
          </div>
        </section>
        {/* « Description » : la présentation du groupe, la prochaine action de ses fiches, d'où vient le schéma */}
        <section className="dal-ini-description" aria-labelledby="eq-dal-description-groupe">
          <h3 id="eq-dal-description-groupe">Description</h3>
          {groupe.presentation
            ? String(groupe.presentation)
                .split('\n\n')
                .filter(Boolean)
                .map((para: string, i: number) => <p key={i}>{para}</p>)
            : null}
          <p>
            {action ? (
              <>
                {`Prochaine action : ${action.prochaine_action} (${sansFonction(action.contact) || action.nom})${action.prochaine_action_le ? `, ${echeance(action.prochaine_action_le).toLowerCase()}` : ''}. `}
                <Link href={`/clients/${action.id}`}>Ouvrir la fiche</Link>.
              </>
            ) : (
              'Aucune prochaine action sur les fiches du groupe.'
            )}
          </p>
          {groupe.sources ? <p>{`D'où vient ce schéma : ${groupe.sources}`}</p> : null}
        </section>
      </div>
      <SocietesGroupe groupe={groupe} schema={schema} parClient={parClient} />
    </>
  );
}

/* ═════════ les sociétés : le tableau « Projects » de l'Initiative (LotsChantier), une société par ligne ═════════ */
type Tri = 'ordre' | 'nom' | 'genre';
function SocietesGroupe({ groupe, schema, parClient }: { groupe: LigneGroupe; schema: Schema; parClient: FichesParId }) {
  const [replies, setReplies] = useState<Set<string>>(new Set());
  const [tri, setTri] = useState<Tri>('ordre');
  const [sansFiche, setSansFiche] = useState(true);
  const lignes = useMemo(() => {
    // La fiche qui suit le groupe lui-même ouvre la liste, comme dans l'écran des sociétés.
    const tete = groupe.client_id && parClient.get(groupe.client_id) ? [{ id: 'groupe', nom: groupe.nom, genre: 'groupe', territoire: groupe.territoire, client_id: groupe.client_id }] : [];
    return [...tete, ...casesEnOrdre(schema)].map((c: Case, i: number): LigneSociete => ({ c, n: i + 1, fiche: parClient.get(c.client_id) || null, chemin: c.genre === 'groupe' ? '' : cheminCase(c, schema) }));
  }, [groupe, schema, parClient]);
  const rang = (x: LigneSociete): number | string => (tri === 'nom' ? x.c.nom.toLowerCase() : tri === 'genre' ? `${x.c.genre === 'groupe' ? 'Groupe' : (GENRES as Libelles)[x.c.genre] || ''} ${String(x.n).padStart(3, '0')}` : x.n);
  const trier = (a: LigneSociete, b: LigneSociete) => {
    const ra = rang(a);
    const rb = rang(b);
    return ra < rb ? -1 : ra > rb ? 1 : a.n - b.n;
  };
  const basculer = (cle: string) =>
    setReplies((p) => {
      const s = new Set(p);
      if (s.has(cle)) s.delete(cle);
      else s.add(cle);
      return s;
    });
  const entete = (cle: Tri, libelle: string, col?: string) => (
    <button type="button" className="dal-ini-tri" data-col={col} aria-pressed={tri === cle} onClick={() => setTri(cle)} title={`Trier par ${libelle.toLowerCase()}`}>
      {libelle}
      {tri === cle ? <FlecheTri /> : null}
    </button>
  );
  const GROUPES: { cle: 'suivies' | 'sans'; libelle: string }[] = [
    { cle: 'suivies', libelle: 'Suivies par une fiche' },
    { cle: 'sans', libelle: 'Sans fiche' },
  ];
  const options: OptionMenu[] = [
    { libelle: sansFiche ? 'Masquer les sociétés sans fiche' : 'Montrer les sociétés sans fiche', icone: 'IssueStatusDone', action: () => setSansFiche((v) => !v) },
    { libelle: "Trier dans l'ordre du schéma", icone: 'Project', action: () => setTri('ordre') },
    { libelle: 'Chercher dans les sociétés…', icone: 'Search', href: `/groupes/${groupe.id}?onglet=societes` },
  ];
  return (
    <section className="dal-ini-lots" aria-labelledby="eq-dal-societes">
      <div className="dal-ini-lots-tete">
        <h3 id="eq-dal-societes" className="dal-ini-lots-titre">
          Sociétés
        </h3>
        <DalMenu libelle="Options d'affichage" icone="Affichage" alignement="droite" options={options} />
      </div>
      {lignes.length ? (
        <div className="dal-ini-table eq-dal-societes" role="table" aria-label="Sociétés du groupe">
          <div className="dal-ini-entete" role="row">
            <span />
            <span />
            {entete('nom', 'Société')}
            {entete('ordre', 'N°')}
            {entete('genre', 'Place', 'priorite')}
            <span className="dal-ini-tri dal-ini-tri--simple" data-col="lead">
              Contact
            </span>
            <span className="dal-ini-tri dal-ini-tri--simple" data-col="date">
              Rattachée à
            </span>
            <span className="dal-ini-tri dal-ini-tri--simple">Statut</span>
            <span />
          </div>
          {GROUPES.map((g) => {
            if (g.cle === 'sans' && !sansFiche) return null;
            const ls = lignes.filter((x) => (g.cle === 'suivies') === Boolean(x.fiche)).sort(trier);
            if (!ls.length) return null;
            const replie = replies.has(g.cle);
            return (
              <div key={g.cle} role="rowgroup" style={{ display: 'contents' }}>
                <div className="dal-ini-groupe" role="row">
                  <span />
                  <div className="dal-ini-groupe-tete">
                    <button type="button" className="dal-ini-chevron" aria-expanded={!replie} aria-label={replie ? `Déplier ${g.libelle}` : `Replier ${g.libelle}`} onClick={() => basculer(g.cle)}>
                      <DalIcone nom="Chevron" />
                    </button>
                    <h4 className="dal-ini-groupe-nom">{g.libelle}</h4>
                    <span className="dal-ini-groupe-filet" aria-hidden="true" />
                  </div>
                </div>
                {replie
                  ? null
                  : ls.map((x) => {
                      const contact = x.fiche ? sansFonction(x.fiche.contact) || x.fiche.nom : sansFonction(x.c.contact);
                      const place = x.c.genre === 'groupe' ? 'Groupe' : (GENRES as Libelles)[x.c.genre] || '';
                      const cellules = (
                        <>
                          <span />
                          <span className="dal-ini-coche" aria-hidden="true" />
                          <span className="dal-ini-nom">
                            <span className="dal-ini-nom-icone" style={{ color: x.fiche ? COULEUR_FIL[x.fiche.statut] : COULEUR_FIL.perdu }}>
                              <DalIcone nom={ICONE_GENRE[x.c.genre] || 'Factory'} />
                            </span>
                            <span>{x.c.nom}</span>
                          </span>
                          <span className="dal-ini-cellule">{x.n}</span>
                          <span className="dal-ini-cellule" data-col="priorite">
                            {place}
                          </span>
                          <span className="dal-ini-cellule" data-col="lead" title={contact || 'Aucun contact'}>
                            {contact ? <span className="dal-ini-avatar dal-ini-avatar--16">{initiales(contact) || '?'}</span> : <DalIcone nom="UnassignedCircle" />}
                          </span>
                          <span className="dal-ini-cellule" data-col="date" title={x.chemin || 'Sous le groupe'}>
                            <span>{x.chemin || '—'}</span>
                          </span>
                          <span className="dal-ini-cellule" title={x.fiche ? (STATUTS as Libelles)[x.fiche.statut] || x.fiche.statut : 'Sans fiche'}>
                            <IconeStatut statut={x.fiche ? STATUT_DAL[x.fiche.statut] || 'preparation' : 'preparation'} pct={x.fiche ? PCT[x.fiche.statut] ?? 0 : 0} />
                            <span data-col="pct">{x.fiche ? (STATUTS as Libelles)[x.fiche.statut] || x.fiche.statut : '—'}</span>
                          </span>
                          <span />
                        </>
                      );
                      const titre = [x.fiche && `Ouvrir la fiche ${x.fiche.nom}`, x.c.activite, x.c.territoire].filter(Boolean).join(' · ') || undefined;
                      return x.fiche ? (
                        <Link key={x.c.id} href={`/clients/${x.fiche.id}`} className="dal-ini-ligne" role="row" title={titre}>
                          {cellules}
                        </Link>
                      ) : (
                        <div key={x.c.id} className="dal-ini-ligne" role="row" title={titre}>
                          {cellules}
                        </div>
                      );
                    })}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="dal-ini-aide">Le schéma de ce groupe est vide. Demandez à Claude d&apos;y ranger ses pôles et ses sociétés.</p>
      )}
    </section>
  );
}

/* ═════════ le volet de détails (⌘ I) : VoletChantier ═════════ */
type Vue = 'statuts' | 'societes' | 'rdv';
function VoletGroupe({ groupe, schema, fiches, parClient, site }: { groupe: LigneGroupe; schema: Schema; fiches: LigneClient[]; parClient: FichesParId; site: string | null }) {
  const [ouvertes, setOuvertes] = useState({ proprietes: true, progres: true, rdv: true, activite: true });
  const [vue, setVue] = useState<Vue>('statuts');
  const { rdv, suivi } = useDossierGroupe(fiches);
  const maintenant = new Date();
  const action = prochaineAction(fiches);
  const p = priorite(action || {});
  const ficheGroupe = parClient.get(groupe.client_id);
  const aVenir = rdv.filter((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).slice(-3).reverse();
  const nGenre = (genre: string) => schema.cases.filter((c: Case) => c.genre === genre).length;
  const comptes: { cle: string; icone: React.ReactNode; libelle: string; n: number }[] =
    vue === 'statuts'
      ? (avancement(fiches) as [string, number][]).map(([statut, n]) => ({ cle: statut, icone: <IconeStatut statut={STATUT_DAL[statut] || 'preparation'} pct={PCT[statut] ?? 0} />, libelle: (STATUTS as Libelles)[statut] || statut, n }))
      : vue === 'societes'
        ? [
            { cle: 'pole', icone: <DalIcone nom="Team" />, libelle: 'Pôles', n: nGenre('pole') },
            { cle: 'societe', icone: <DalIcone nom="Factory" />, libelle: 'Sociétés', n: nGenre('societe') },
            { cle: 'enseigne', icone: <DalIcone nom="Home" />, libelle: 'Enseignes', n: nGenre('enseigne') },
            { cle: 'direction', icone: <DalIcone nom="Members" />, libelle: 'Directions', n: nGenre('direction') },
            { cle: 'sans', icone: <DalIcone nom="UnassignedCircle" />, libelle: 'Sans fiche', n: schema.cases.filter((c: Case) => !parClient.get(c.client_id)).length },
          ]
        : [
            { cle: 'avenir', icone: <DalIcone nom="Calendar" />, libelle: 'À venir', n: aVenir.length },
            { cle: 'passes', icone: <DalIcone nom="CompletedDate" />, libelle: 'Passés', n: rdv.filter((r) => new Date(r.debut) < maintenant).length },
            { cle: 'annules', icone: <DalIcone nom="CrossedOutCalendar" />, libelle: 'Annulés', n: rdv.filter((r) => r.annule_le).length },
          ];
  const tete = (cle: keyof typeof ouvertes, titre: string) => (
    <button type="button" className="dal-ini-carte-tete" aria-expanded={ouvertes[cle]} onClick={() => setOuvertes((o) => ({ ...o, [cle]: !o[cle] }))}>
      {titre}
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
        <path d="M5.2 6.4h5.6L8 9.6z" />
      </svg>
    </button>
  );
  const prop = (libelle: string, icone: React.ReactNode, valeur: React.ReactNode, vide: boolean) => (
    <div className="dal-ini-prop">
      <dt>{libelle}</dt>
      <dd>
        <span className="dal-ini-valeur" data-vide={vide ? '' : undefined}>
          {icone}
          {valeur}
        </span>
      </dd>
    </div>
  );
  const nomFiche = (id: string) => parClient.get(id)?.nom;
  return (
    <aside id="dal-ini-volet" className="dal-ini-volet" aria-label="Détails du groupe">
      <section className="dal-ini-carte" aria-label="Propriétés">
        {tete('proprietes', 'Propriétés')}
        {ouvertes.proprietes ? (
          <dl className="dal-ini-props">
            {prop('Fiches', <DalIcone nom="Briefcase" />, fiches.length ? `${fiches.length} suivie${fiches.length > 1 ? 's' : ''}` : 'Aucune', !fiches.length)}
            {prop('Priorité', <IconePriorite n={p.n} />, <span title={p.texte}>{p.n ? NOM_PRIORITE[p.n] : 'Aucune urgence'}</span>, false)}
            {prop('Schéma', <DalIcone nom="Project" />, compteSchema(schema) || 'Vide', !schema.cases.length)}
            {prop('Dirigeant', groupe.dirigeant ? <span className="dal-ini-avatar">{initiales(groupe.dirigeant) || '?'}</span> : <DalIcone nom="ProjectLead" />, groupe.dirigeant || '—', !groupe.dirigeant)}
            {prop('Territoire', <DalIcone nom="Home" />, groupe.territoire || '—', !groupe.territoire)}
            {prop('Siège', <DalIcone nom="Factory" />, groupe.siege || '—', !groupe.siege)}
            {prop('Site', <DalIcone nom="LienUrl" />, site ? <a href={site} target="_blank" rel="noreferrer noopener">{sansHttp(site)}</a> : groupe.site || '—', !groupe.site)}
            {ficheGroupe ? prop('Fiche du groupe', <DalIcone nom="Team" />, <Link href={`/clients/${ficheGroupe.id}`}>{ficheGroupe.nom}</Link>, false) : null}
            {prop('Créé le', <DalIcone nom="Created" />, groupe.cree_le ? jourCourt(groupe.cree_le) : '—', !groupe.cree_le)}
          </dl>
        ) : null}
      </section>
      <section className="dal-ini-carte" aria-label="Avancement">
        {tete('progres', 'Avancement')}
        {ouvertes.progres ? (
          <>
            <div className="dal-ini-segments" role="group" aria-label="Compter par">
              {(
                [
                  ['statuts', 'Statuts'],
                  ['societes', 'Sociétés'],
                  ['rdv', 'Rendez-vous'],
                ] as const
              ).map(([cle, libelle]) => (
                <button key={cle} type="button" className="dal-ini-segment" aria-pressed={vue === cle} onClick={() => setVue(cle)}>
                  {libelle}
                </button>
              ))}
            </div>
            {comptes.length ? (
              comptes.map((x) => (
                <div key={x.cle} className="dal-ini-compte">
                  {x.icone}
                  <span>{x.libelle}</span>
                  <span>{x.n}</span>
                </div>
              ))
            ) : (
              <p className="dal-ini-aide">Aucune fiche client dans ce groupe.</p>
            )}
          </>
        ) : null}
      </section>
      <section className="dal-ini-carte" aria-label="Rendez-vous">
        <div className="dal-ini-carte-titre">
          {tete('rdv', 'Rendez-vous')}
          <Link href="/agenda" className="dal-ini-carte-lien">
            Tout voir
          </Link>
        </div>
        {ouvertes.rdv ? (
          [...aVenir, ...passes].length ? (
            <ul className="dal-ini-evenements">
              {[...aVenir, ...passes].map((r) => (
                <li key={r.id} className="dal-ini-evenement">
                  <DalIcone nom={r.annule_le ? 'CrossedOutCalendar' : new Date(r.debut) >= maintenant ? 'Calendar' : 'CompletedDate'} />
                  <span>
                    <strong>{r.titre}</strong>
                    <span title={quand(r.debut)}>{` · ${nomFiche(r.client_id) ? `${nomFiche(r.client_id)}, ` : ''}${quand(r.debut)}`}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="dal-ini-aide">Aucun rendez-vous sur les fiches du groupe pour l&apos;instant.</p>
          )
        ) : null}
      </section>
      <section className="dal-ini-carte" aria-label="Activité">
        <div className="dal-ini-carte-titre">
          {tete('activite', 'Activité')}
          <Link href="/activite" className="dal-ini-carte-lien">
            Tout voir
          </Link>
        </div>
        {ouvertes.activite ? (
          suivi.length ? (
            <ul className="dal-ini-evenements">
              {suivi.slice(0, 5).map((f) => {
                const type = (TYPES_SUIVI as TypesSuivi)[f.type] || TYPES_SUIVI.note;
                return (
                  <li key={f.id} className="dal-ini-evenement">
                    <DalIcone nom={f.type === 'appel' ? 'Phone' : f.type === 'action' ? 'IssueStatusTodo' : f.type === 'statut' ? 'Refresh' : 'Comment'} />
                    <span>
                      {f.auteur ? <strong>{f.auteur}</strong> : <strong>{type.nom}</strong>}{' '}
                      {nomFiche(f.client_id) ? `${nomFiche(f.client_id)} : ` : ''}
                      {f.type === 'statut' ? `${(STATUTS as Libelles)[f.ancien_statut ?? ''] || '—'} → ${(STATUTS as Libelles)[f.nouveau_statut ?? ''] || f.nouveau_statut}` : f.contenu || type.nom}
                      <span title={quand(f.date_le)}>{` · ${ecart(f.date_le)}`}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="dal-ini-aide">Aucune note ni aucun appel sur les fiches du groupe pour l&apos;instant.</p>
          )
        ) : null}
      </section>
    </aside>
  );
}
