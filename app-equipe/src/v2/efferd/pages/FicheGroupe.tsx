/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la page d'un groupe, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Le cadre est celui de la fiche d'un client refaite (./Fiche.tsx) : le
   fil d'Ariane et son « ⋮ », le site en bouton, les onglets « line »
   Aperçu · Schéma · Sociétés, le bouton de la colonne des détails (⌘ I).
   Tout ce que faisait la page d'avant (src/v2/daliro/FicheGroupe.tsx et
   les écrans Schema et Societes de src/ecrans/Groupes.jsx) reste, avec la
   même logique, recopiée :

     Aperçu     chiffres clés (fiches suivies, schéma, prochain
                rendez-vous) ; Maintenant (les fiches par statut, la
                priorité, la santé, le dirigeant, la prochaine action, la
                dernière nouvelle) ; Ressources (les fiches, le site) ;
                Description ; les sociétés en tableau (suivies, puis sans
                fiche, triables, groupes repliables)
     détails    Propriétés, Avancement (statuts, sociétés, rendez-vous),
                Rendez-vous, Activité
     Schéma     le groupe, ses directions, ses pôles et leurs sociétés,
                une case suivie mène à sa fiche ; « Le groupe » et « D'où
                vient ce schéma »
     Sociétés   la liste filtrable (texte ; toutes, suivies, sans fiche)
   Un groupe se crée et se range en le demandant à Claude : rien ne s'en
   modifie ici.
   ══════════════════════════════════════════════════════════════════════ */

import { Fragment, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowUp,
  Briefcase,
  Building2,
  Calendar,
  CircleCheck,
  CircleX,
  Circle,
  EllipsisVertical,
  Factory,
  Flag,
  Link as IconeLien,
  MessageSquare,
  Network,
  PanelRight,
  Phone,
  Plus,
  Store,
  Users,
  type LucideIcon,
} from 'lucide-react';
import Link from '../../lien';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Chiffre, Indice, Recherche, TABLEAU, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx, useLg } from '../ui';
import { Deroulant } from '../menus';
import { Bascule, Bascules, FilAriane, I, OngletsLigne, Page, Tableau, TitreGroupe, Vide } from '../blocs';
import { BoutonA, Points, Propriete, Replier, TEINTE_PRIORITE, TEINTE_SANTE, VoirTout, ic } from './Fiche';
import { TEINTE_STATUT } from './Clients';
import { SANTE_LIBELLE, dateLinear, priorite, quand, sante } from '../../daliro/FicheClient';
import { NOM_PRIORITE } from '../../daliro/IconesProjet';
import { useEtat } from '../../../donnees/depot.js';
import { useInterface } from '../../../coquille/Communs.jsx';
import { aller } from '../../../lib/route.js';
import { aujourdHui, ecart, echeance, heure, jourBref, jourCourt } from '../../../lib/dates.js';
import { STATUTS, TYPES_SUIVI, normaliser } from '../../../lib/libelles.js';
import { GENRES, avancement, casesEnOrdre, cheminCase, compteSchema, fichesDuGroupe, lireSchema, prochaineAction, sansFonction } from '../../../lib/groupes.js';

/* Les lignes de la base (groupe, fiche client, rendez-vous, suivi, case du schéma) et ce que la coquille prête aux
   écrans arrivent de src/donnees, de src/lib et de src/coquille, écrits en JavaScript : ces types nomment ce que la
   page lit, pas plus. */
/** ce que l'adresse porte pour la page d'un groupe (#/groupes/<id>?onglet=…) */
export type RouteGroupe = { id: string; onglet: string };
type LigneGroupe = {
  id: string; nom: string; client_id?: string | null; site?: string | null; territoire?: string | null; siege?: string | null;
  dirigeant?: string | null; presentation?: string | null; sources?: string | null; cree_le?: string | null;
};
type LigneClient = { id: string; nom: string; statut: string; contact?: string | null; prochaine_action?: string | null; prochaine_action_le?: string | null };
type LigneRdv = { id: string; client_id: string; titre: string; debut: string; annule_le?: string | null };
type LigneSuivi = {
  id: string; client_id: string; type: string; contenu?: string | null; auteur?: string | null; date_le: string; cree_le: string;
  ancien_statut?: string | null; nouveau_statut?: string | null;
};
/** une case du schéma : un pôle, une société, une enseigne, une direction (ou le groupe, en tête des sociétés) */
type Case = { id: string; nom: string; genre: string; client_id?: string | null; contact?: string | null; activite?: string | null; territoire?: string | null; note?: string | null; sources?: string | null };
type Schema = ReturnType<typeof lireSchema>;
/** on y cherche aussi la fiche d'un groupe ou d'une case qui n'en a pas : la réponse est alors « rien » */
type FichesParId = Map<string | null | undefined, LigneClient>;
type LigneSociete = { c: Case; n: number; fiche: LigneClient | null; chemin: string };
type Libelles = Record<string, string | undefined>;
type TypesSuivi = Record<string, { nom: string } | undefined>;
type Interface = { ouvrirRdv?: (rdv: LigneRdv) => void; nouveauRdv: (brouillon: { client_id: string }) => void };

const ONGLETS_GROUPE: [string, string][] = [
  ['apercu', 'Aperçu'],
  ['schema', 'Schéma'],
  ['societes', 'Sociétés'],
];
/** l'icône d'une case selon sa place dans le schéma */
const ICONE_GENRE: Record<string, LucideIcon> = { pole: Network, societe: Factory, enseigne: Store, direction: Users, groupe: Briefcase };
const libelleStatut = (s: string | null | undefined) => (STATUTS as Libelles)[s ?? ''] || s || '';
const parDebut = (a: { debut: string }, b: { debut: string }) => +new Date(a.debut) - +new Date(b.debut);
const sansHttp = (url: string) => url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
const pluriel = (n: number, un: string, plusieurs = `${un}s`) => `${n} ${n > 1 ? plusieurs : un}`;
const placeDe = (c: Case) => (c.genre === 'groupe' ? 'Groupe' : (GENRES as Libelles)[c.genre] || '');
/* une ligne « statut » du suivi : l'ancien → le nouveau, puis la note */
const texteSuivi = (f: LigneSuivi, type: { nom: string }) =>
  f.type === 'statut' ? `${libelleStatut(f.ancien_statut) || '—'} → ${libelleStatut(f.nouveau_statut)}${f.contenu ? `. ${f.contenu}` : ''}` : f.contenu || type.nom;
/* un bouton qui porte un badge (les pilules de propriétés de la page d'avant ouvraient les détails) */
const PILULE = 'cursor-pointer rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';

/* les rendez-vous et le suivi des fiches d'un groupe, du plus récent au plus ancien pour le suivi */
function useDossierGroupe(fiches: LigneClient[]) {
  const etat = useEtat();
  return useMemo((): { rdv: LigneRdv[]; suivi: LigneSuivi[] } => {
    const ids = new Set(fiches.map((f) => f.id));
    const rdv = etat.rdv.filter((r: LigneRdv) => ids.has(r.client_id)).sort(parDebut);
    const suivi = etat.suivi
      .filter((s: LigneSuivi) => ids.has(s.client_id))
      .sort((a: LigneSuivi, b: LigneSuivi) => +new Date(b.date_le) - +new Date(a.date_le) || +new Date(b.cree_le) - +new Date(a.cree_le));
    return { rdv, suivi };
  }, [fiches, etat.rdv, etat.suivi]);
}

/* ═════════ le cadre : en-tête, onglets, corps, colonne des détails ═════════ */
export function FicheGroupeEfferd({ route }: { route: RouteGroupe }) {
  const etat = useEtat();
  const large = useLg();
  const [voletChoisi, setVoletChoisi] = useState<boolean | null>(null);
  const volet = voletChoisi ?? large;
  const groupe: LigneGroupe | undefined = etat.groupes.find((g: LigneGroupe) => g.id === route.id);
  const parClient = useMemo((): FichesParId => new Map(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  const schema = useMemo(() => (groupe ? lireSchema(groupe, etat.societes) : null), [groupe, etat.societes]);
  /* ⌘ I ouvre ou ferme la colonne des détails (le raccourci de la page d'avant) */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'i') return;
      e.preventDefault();
      setVoletChoisi(!volet);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [volet]);

  /* un groupe introuvable : à la corbeille, ou une adresse fausse */
  if (!groupe || !schema)
    return (
      <Page titre="Groupe introuvable">
        <Vide
          icone={<Building2 {...I} />}
          titre="Groupe introuvable"
          action={
            <Bouton href="/groupes" variante="outline" taille="sm">
              Revenir aux groupes
            </Bouton>
          }
        >
          Ce groupe n&apos;existe pas, ou il a été mis à la corbeille.
        </Vide>
      </Page>
    );

  const fiches: LigneClient[] = fichesDuGroupe(groupe, schema, parClient);
  const base = `/groupes/${groupe.id}`;
  const ficheGroupe = parClient.get(groupe.client_id);
  const site = /^https?:\/\//i.test(groupe.site || '') ? (groupe.site as string) : null;
  const apercu = route.onglet === 'apercu';
  const ouvrirVolet = () => {
    setVoletChoisi(true);
    if (route.onglet !== 'apercu') aller(`groupes/${groupe.id}`);
  };
  const resume = [groupe.territoire, compteSchema(schema)].filter(Boolean).join(' · ');

  return (
    <Page titre={groupe.nom}>
      <header className="flex shrink-0 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <FilAriane elements={[{ texte: 'Groupes', href: '/groupes' }, { texte: groupe.nom }]} />
          <Points
            libelle="Actions sur le groupe"
            elements={[
              { id: 'schema', texte: 'Le schéma', icone: ic(Network), href: `${base}?onglet=schema` },
              { id: 'societes', texte: 'Les sociétés', icone: ic(Building2), href: `${base}?onglet=societes` },
              'sep',
              { id: 'details', texte: 'Détails du groupe', icone: ic(PanelRight), faire: ouvrirVolet },
              ...(ficheGroupe ? [{ id: 'fiche', texte: `Fiche du groupe : ${ficheGroupe.nom}`, icone: ic(Briefcase), href: `/clients/${ficheGroupe.id}` }] : []),
            ]}
          />
          {resume ? <span className="hidden min-w-0 truncate text-muted-foreground text-xs sm:inline">{resume}</span> : null}
          <span className="flex-1" />
          {site ? (
            <BoutonA href={site} libelle={`Ouvrir le site ${sansHttp(site)}`} nouvelOnglet>
              <IconeLien {...I} />
            </BoutonA>
          ) : null}
        </div>
        <div className="flex min-w-0 items-center gap-2 border-b">
          <OngletsLigne libelle="Vues du groupe" actif={route.onglet} onglets={ONGLETS_GROUPE.map(([cle, libelle]) => ({ cle, libelle, href: cle === 'apercu' ? base : `${base}?onglet=${cle}` }))} />
          <span className="flex-1" />
          {apercu ? (
            <Bouton
              variante={volet ? 'secondary' : 'ghost'}
              taille="icon-sm"
              aria-label={volet ? 'Fermer les détails du groupe' : 'Ouvrir les détails du groupe'}
              title={volet ? 'Fermer les détails du groupe (⌘ I)' : 'Ouvrir les détails du groupe (⌘ I)'}
              aria-expanded={volet}
              aria-controls={volet ? 'groupe-details' : undefined}
              onClick={() => setVoletChoisi(!volet)}
            >
              <PanelRight {...I} />
            </Bouton>
          ) : null}
        </div>
      </header>
      {apercu ? (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
          <div className={cx('flex min-w-0 flex-col gap-4', volet ? 'lg:col-span-2' : 'lg:col-span-3')}>
            <Apercu groupe={groupe} schema={schema} fiches={fiches} parClient={parClient} site={site} ouvrirVolet={ouvrirVolet} />
          </div>
          {volet ? <Volet groupe={groupe} schema={schema} fiches={fiches} parClient={parClient} site={site} /> : null}
        </div>
      ) : route.onglet === 'societes' ? (
        <Societes groupe={groupe} schema={schema} parClient={parClient} />
      ) : (
        <SchemaGroupe groupe={groupe} schema={schema} fiches={fiches} parClient={parClient} site={site} />
      )}
    </Page>
  );
}

/* les fiches par statut, en badges : « 2 Rendez-vous », « 1 Client » */
function Statuts({ fiches, ouvrir }: { fiches: LigneClient[]; ouvrir?: () => void }) {
  return (
    <>
      {(avancement(fiches) as [string, number][]).map(([statut, n]) => {
        const badge = (
          <Badge couleur={TEINTE_STATUT[statut] ?? 'neutre'} titre={ouvrir ? undefined : `${pluriel(n, 'fiche')} au statut ${libelleStatut(statut)}`}>
            {`${n} ${libelleStatut(statut)}`}
          </Badge>
        );
        return ouvrir ? (
          <button key={statut} type="button" className={PILULE} title={`${pluriel(n, 'fiche')} au statut ${libelleStatut(statut)}`} onClick={ouvrir}>
            {badge}
          </button>
        ) : (
          <Fragment key={statut}>{badge}</Fragment>
        );
      })}
    </>
  );
}

/* ═════════ l'aperçu ═════════ */
function Apercu({ groupe, schema, fiches, parClient, site, ouvrirVolet }: { groupe: LigneGroupe; schema: Schema; fiches: LigneClient[]; parClient: FichesParId; site: string | null; ouvrirVolet: () => void }) {
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans
  const { rdv, suivi } = useDossierGroupe(fiches);
  const base = `/groupes/${groupe.id}`;
  const maintenant = new Date();
  const prochain = rdv.find((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => !r.annule_le && new Date(r.debut) < maintenant).length;
  const action = prochaineAction(fiches) as LigneClient | null;
  const p = priorite(action || {});
  const s = action ? sante(action) : null;
  const comptes = avancement(fiches) as [string, number][];
  const derniere = suivi[0];
  const ficheDerniere = derniere ? parClient.get(derniere.client_id) : null;
  const typeDerniere = derniere ? (TYPES_SUIVI as TypesSuivi)[derniere.type] || (TYPES_SUIVI as TypesSuivi).note! : null;
  const ficheGroupe = parClient.get(groupe.client_id);
  const enRetard = !!action?.prochaine_action_le && action.prochaine_action_le < aujourdHui();

  return (
    <>
      {/* les chiffres clés (Leads / Conversion Rate / CLV dans la référence) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Fiches suivies
              <Indice libelle="À propos : Fiches suivies" texte="Les fiches clients du groupe : celle du groupe lui-même, puis celles de ses cases, sans doublon." />
            </CarteTitre>
            <Points
              serre
              libelle="Autres propriétés"
              elements={[
                { id: 'territoire', texte: groupe.territoire ? `Territoire : ${groupe.territoire}` : 'Territoire inconnu', icone: ic(Flag), faire: ouvrirVolet },
                { id: 'siege', texte: groupe.siege ? `Siège : ${groupe.siege}` : 'Siège inconnu', icone: ic(Factory), faire: ouvrirVolet },
                { id: 'schema', texte: compteSchema(schema) || 'Schéma vide', icone: ic(Network), href: `${base}?onglet=schema` },
                ...(ficheGroupe ? [{ id: 'fiche', texte: `Fiche du groupe : ${ficheGroupe.nom}`, icone: ic(Briefcase), href: `/clients/${ficheGroupe.id}` }] : []),
              ]}
            />
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            <Chiffre>{fiches.length}</Chiffre>
            <span className="min-w-0 truncate text-muted-foreground text-xs">{comptes.length ? comptes.map(([st, n]) => `${n} ${libelleStatut(st)}`).join(' · ') : 'aucune fiche'}</span>
          </CarteContenu>
        </Carte>
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Schéma
              <Indice libelle="À propos : Schéma" texte="Les cases du groupe : ses pôles, ses sociétés et enseignes, ses directions. Chacune dit d'où vient l'information." />
            </CarteTitre>
            <Points
              serre
              libelle="Le schéma du groupe"
              elements={[
                { id: 'schema', texte: 'Le schéma', icone: ic(Network), href: `${base}?onglet=schema` },
                { id: 'societes', texte: 'Les sociétés', icone: ic(Building2), href: `${base}?onglet=societes` },
              ]}
            />
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            <Chiffre>{schema.cases.length}</Chiffre>
            <span className="min-w-0 truncate text-muted-foreground text-xs">{compteSchema(schema) || 'schéma vide'}</span>
          </CarteContenu>
        </Carte>
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Prochain rendez-vous
              <Indice libelle="À propos : Prochain rendez-vous" texte={`Le prochain rendez-vous calé sur une fiche du groupe ; ${pluriel(passes, 'rendez-vous passé', 'rendez-vous passés')}.`} />
            </CarteTitre>
            <Points
              serre
              libelle="Rendez-vous du groupe"
              elements={[
                ...(prochain ? [{ id: 'ouvrir', texte: 'Ouvrir le rendez-vous', icone: ic(Calendar), faire: () => ui.ouvrirRdv?.(prochain) }] : []),
                ...(ficheGroupe ? [{ id: 'nouveau', texte: `Nouveau rendez-vous pour ${ficheGroupe.nom}…`, icone: ic(Plus), faire: () => ui.nouveauRdv({ client_id: ficheGroupe.id }) }] : []),
                { id: 'agenda', texte: "L'agenda", icone: ic(Calendar), href: '/agenda' },
              ]}
            />
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            {prochain ? (
              <>
                <button type="button" className="shrink-0 cursor-pointer whitespace-nowrap text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" title={`Prochain rendez-vous : ${prochain.titre}, ${quand(prochain.debut)}`} onClick={() => ui.ouvrirRdv?.(prochain)}>
                  <Chiffre>{dateLinear(prochain.debut).replace(/ \d{4}$/, '')}</Chiffre>
                </button>
                <span className="min-w-0 truncate text-muted-foreground text-xs">{`${heure(prochain.debut)} · ${prochain.titre}`}</span>
              </>
            ) : (
              <>
                <Chiffre>—</Chiffre>
                {ficheGroupe ? (
                  <Bouton variante="link" taille="xs" title={`Aucun rendez-vous à venir : en ajouter un pour ${ficheGroupe.nom}`} onClick={() => ui.nouveauRdv({ client_id: ficheGroupe.id })}>
                    En caler un
                  </Bouton>
                ) : (
                  <span className="min-w-0 truncate text-muted-foreground text-xs" title="Aucun rendez-vous à venir sur les fiches du groupe">
                    aucun à venir
                  </span>
                )}
              </>
            )}
          </CarteContenu>
        </Carte>
      </div>

      {/* Maintenant : où en sont les fiches du groupe, et la dernière nouvelle */}
      <Carte>
        <CarteEntete>
          <CarteTitre>
            Maintenant
            <Indice libelle="À propos : Maintenant" texte="Les fiches du groupe par statut, la prochaine action la plus pressée et la dernière nouvelle de leur suivi." />
          </CarteTitre>
          <Bouton variante="ghost" taille="xs" title="Les détails du groupe (⌘ I)" onClick={ouvrirVolet}>
            Détails
            <PanelRight {...I} data-icon="inline-end" />
          </Bouton>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            {comptes.length ? (
              <Statuts fiches={fiches} ouvrir={ouvrirVolet} />
            ) : (
              <button type="button" className={PILULE} title="Aucune fiche client dans ce groupe" onClick={ouvrirVolet}>
                <Badge couleur="contour">Aucune fiche suivie</Badge>
              </button>
            )}
            <button type="button" className={PILULE} title={`Priorité : ${NOM_PRIORITE[p.n]} — ${p.texte}`} onClick={ouvrirVolet}>
              <Badge couleur={p.n ? TEINTE_PRIORITE[p.n] : 'contour'}>{p.n ? NOM_PRIORITE[p.n] : 'Aucune urgence'}</Badge>
            </button>
            {s ? <Badge couleur={TEINTE_SANTE[s]}>{SANTE_LIBELLE[s as 'on' | 'risk' | 'off']}</Badge> : null}
            <button type="button" className={cx(PILULE, 'flex items-center gap-1.5 text-xs', !groupe.dirigeant && 'text-muted-foreground')} title="Dirigeant" onClick={ouvrirVolet}>
              {groupe.dirigeant ? <Avatar nom={groupe.dirigeant} className="size-5" /> : <Users {...I} className="size-4" />}
              {groupe.dirigeant || 'Dirigeant'}
            </button>
          </div>
          <p className={cx(!action && 'text-muted-foreground')}>
            {action ? (
              <>
                {`Prochaine action : ${action.prochaine_action} (${sansFonction(action.contact) || action.nom})`}
                {action.prochaine_action_le ? <span className={cx(enRetard ? 'text-red-500' : 'text-muted-foreground')}>{`, ${echeance(action.prochaine_action_le).toLowerCase()}`}</span> : null}
                {'. '}
                <Link href={`/clients/${action.id}`} className="font-medium underline-offset-4 hover:underline">
                  Ouvrir la fiche
                </Link>
                .
              </>
            ) : (
              'Aucune prochaine action sur les fiches du groupe.'
            )}
          </p>
          <p className="text-muted-foreground" title={derniere && typeDerniere ? `${typeDerniere.nom} · ${quand(derniere.date_le)}` : undefined}>
            {derniere && typeDerniere
              ? `Dernière nouvelle, ${ecart(derniere.date_le)}${derniere.auteur ? `, ${derniere.auteur}` : ''} : ${ficheDerniere ? `${ficheDerniere.nom} · ` : ''}${typeDerniere.nom} : ${texteSuivi(derniere, typeDerniere)}`
              : "Rien de neuf : aucune note ni aucun appel sur les fiches du groupe pour l'instant."}
          </p>
          {ficheDerniere ? (
            <div className="flex flex-wrap gap-2">
              <Bouton href={`/clients/${ficheDerniere.id}?onglet=suivi`} variante="outline" taille="xs" title={`Le suivi de ${ficheDerniere.nom}`}>
                <MessageSquare {...I} data-icon="inline-start" />
                Le suivi
              </Bouton>
              <Bouton href={`/clients/${ficheDerniere.id}?onglet=rendez-vous`} variante="outline" taille="xs" title={`Les rendez-vous de ${ficheDerniere.nom}`}>
                <Calendar {...I} data-icon="inline-start" />
                Rendez-vous
              </Bouton>
            </div>
          ) : null}
        </CarteContenu>
      </Carte>

      <Carte>
        <CarteEntete>
          <CarteTitre>
            Ressources
            <Indice libelle="À propos : Ressources" texte="Les fiches clients suivies dans ce groupe, et son site." />
          </CarteTitre>
        </CarteEntete>
        <CarteContenu className="flex flex-wrap gap-2">
          {fiches.map((f) => (
            <Bouton key={f.id} href={`/clients/${f.id}`} variante="outline" taille="xs" title={`Ouvrir la fiche ${f.nom}`}>
              <Briefcase {...I} data-icon="inline-start" />
              {f.nom}
            </Bouton>
          ))}
          {site ? (
            <BoutonA href={site} taille="xs" nouvelOnglet titre="Le site du groupe">
              <IconeLien {...I} data-icon="inline-start" />
              {sansHttp(site)}
            </BoutonA>
          ) : null}
          {!fiches.length && !site ? <p className="text-muted-foreground text-sm">Aucune fiche suivie.</p> : null}
        </CarteContenu>
      </Carte>

      {groupe.presentation || groupe.sources ? (
        <Carte>
          <CarteEntete>
            <CarteTitre>Description</CarteTitre>
          </CarteEntete>
          <CarteContenu className="flex flex-col gap-2 text-sm">
            {groupe.presentation
              ? String(groupe.presentation)
                  .split('\n\n')
                  .filter(Boolean)
                  .map((para: string, i: number) => (
                    <p key={i} className="whitespace-pre-line">
                      {para}
                    </p>
                  ))
              : null}
            {groupe.sources ? <p className="text-muted-foreground">{`D'où vient ce schéma : ${groupe.sources}`}</p> : null}
          </CarteContenu>
        </Carte>
      ) : null}

      <SocietesApercu groupe={groupe} schema={schema} parClient={parClient} />
    </>
  );
}

/* ═════════ les sociétés de l'aperçu : suivies par une fiche, puis sans fiche ═════════ */
type Tri = 'ordre' | 'nom' | 'genre';
const GRILLE_APERCU: CSSProperties = { gridTemplateColumns: 'minmax(0,2fr) 3rem minmax(5rem,.7fr) minmax(8rem,1fr) minmax(0,1.2fr) 8rem' };
function SocietesApercu({ groupe, schema, parClient }: { groupe: LigneGroupe; schema: Schema; parClient: FichesParId }) {
  const [replies, setReplies] = useState<Set<string>>(new Set());
  const [tri, setTri] = useState<Tri>('ordre');
  const [sansFiche, setSansFiche] = useState(true);
  const lignes = useMemo(() => {
    // La fiche qui suit le groupe lui-même ouvre la liste, comme dans l'onglet des sociétés.
    const tete: Case[] = groupe.client_id && parClient.get(groupe.client_id) ? [{ id: 'groupe', nom: groupe.nom, genre: 'groupe', territoire: groupe.territoire, client_id: groupe.client_id }] : [];
    return [...tete, ...(casesEnOrdre(schema) as Case[])].map((c: Case, i: number): LigneSociete => ({ c, n: i + 1, fiche: parClient.get(c.client_id) || null, chemin: c.genre === 'groupe' ? '' : cheminCase(c, schema) }));
  }, [groupe, schema, parClient]);
  const rang = (x: LigneSociete): number | string => (tri === 'nom' ? x.c.nom.toLowerCase() : tri === 'genre' ? `${placeDe(x.c)} ${String(x.n).padStart(3, '0')}` : x.n);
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
  const entete = (cle: Tri, libelle: string) => (
    <button type="button" className={cx('-ms-1 inline-flex items-center gap-1 rounded-md px-1 hover:text-foreground', tri === cle && 'text-foreground')} aria-pressed={tri === cle} onClick={() => setTri(cle)} title={`Trier par ${libelle.toLowerCase()}`}>
      {libelle}
      {tri === cle ? <ArrowUp {...I} className="size-3" /> : null}
    </button>
  );
  const GROUPES: { cle: 'suivies' | 'sans'; libelle: string }[] = [
    { cle: 'suivies', libelle: 'Suivies par une fiche' },
    { cle: 'sans', libelle: 'Sans fiche' },
  ];
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          Sociétés
          <Indice libelle="À propos : Sociétés" texte="Chaque case du schéma, dans son ordre ; celles qu'une fiche suit mènent à leur fiche." />
        </CarteTitre>
        <Deroulant
          libelle="Options d'affichage"
          titre="Options d'affichage"
          variante="ghost"
          taille="icon-sm"
          className="text-muted-foreground"
          placement="bottom end"
          declencheur={<EllipsisVertical {...I} />}
          sections={[
            {
              id: 'options',
              elements: [
                { id: 'sans', texte: sansFiche ? 'Masquer les sociétés sans fiche' : 'Montrer les sociétés sans fiche', icone: ic(CircleCheck), faire: () => setSansFiche((v) => !v) },
                { id: 'ordre', texte: "Trier dans l'ordre du schéma", icone: ic(Network), faire: () => setTri('ordre') },
                { id: 'chercher', texte: 'Chercher dans les sociétés…', icone: ic(Building2), href: `/groupes/${groupe.id}?onglet=societes` },
              ],
            },
          ]}
        />
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-3 px-2">
        {lignes.length ? (
          <Tableau libelle="Sociétés du groupe" grille={GRILLE_APERCU} colonnes={[entete('nom', 'Société'), entete('ordre', 'N°'), entete('genre', 'Place'), 'Contact', 'Rattachée à', 'Statut']}>
            {GROUPES.map((g) => {
              if (g.cle === 'sans' && !sansFiche) return null;
              const ls = lignes.filter((x) => (g.cle === 'suivies') === Boolean(x.fiche)).sort(trier);
              if (!ls.length) return null;
              const replie = replies.has(g.cle);
              return (
                <div key={g.cle} role="rowgroup" className="flex flex-col gap-1 pt-3">
                  <TitreGroupe libelle={g.libelle} compte={ls.length} replie={replie} basculer={() => basculer(g.cle)} />
                  {replie ? null : (
                    <div>
                      {ls.map((x) => (
                        <LigneSocieteApercu key={x.c.id} x={x} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </Tableau>
        ) : (
          <p className="px-3 pb-2 text-muted-foreground text-sm">Le schéma de ce groupe est vide. Demandez à Claude d&apos;y ranger ses pôles et ses sociétés.</p>
        )}
      </CarteContenu>
    </Carte>
  );
}
/* une société de l'aperçu : la case, son numéro, sa place, le contact, ce à quoi elle est rattachée, le statut de sa fiche */
function LigneSocieteApercu({ x }: { x: LigneSociete }) {
  const contact = x.fiche ? sansFonction(x.fiche.contact) || x.fiche.nom : sansFonction(x.c.contact);
  const Icone = ICONE_GENRE[x.c.genre] || Factory;
  const titre = [x.fiche && `Ouvrir la fiche ${x.fiche.nom}`, x.c.activite, x.c.territoire].filter(Boolean).join(' · ') || undefined;
  const nom = (
    <span className="flex min-w-0 items-center gap-2">
      <Icone {...I} className="size-4 shrink-0 text-muted-foreground" />
      <span className={cx('truncate font-medium', !x.fiche && 'text-muted-foreground')}>{x.c.nom}</span>
    </span>
  );
  const statut = x.fiche ? <Badge couleur={TEINTE_STATUT[x.fiche.statut] ?? 'neutre'}>{libelleStatut(x.fiche.statut)}</Badge> : <span className="text-muted-foreground text-xs">Sans fiche</span>;
  const qui = contact ? (
    <span className="flex min-w-0 items-center gap-2" title={contact}>
      <Avatar nom={contact} className="size-5" />
      <span className="truncate text-xs">{contact}</span>
    </span>
  ) : (
    <span className="text-muted-foreground text-xs">Aucun contact</span>
  );
  const dedans = (
    <>
      <div className={TABLEAU_PILE}>
        <div className="flex items-center justify-between gap-3">
          {nom}
          {statut}
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground text-xs">Place</span>
          <span className="text-xs">{`${placeDe(x.c)} · n° ${x.n}`}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-muted-foreground text-xs">Contact</span>
          {qui}
        </div>
        {x.chemin ? (
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground text-xs">Rattachée à</span>
            <span className="truncate text-xs">{x.chemin}</span>
          </div>
        ) : null}
      </div>
      <div className={TABLEAU_LIGNE} style={GRILLE_APERCU}>
        <span role="cell" className="min-w-0">
          {nom}
        </span>
        <span role="cell" className="text-muted-foreground text-xs tabular-nums">
          {x.n}
        </span>
        <span role="cell" className="truncate text-xs">
          {placeDe(x.c)}
        </span>
        <span role="cell" className="min-w-0">
          {qui}
        </span>
        <span role="cell" className={cx('truncate text-xs', !x.chemin && 'text-muted-foreground')} title={x.chemin || 'Sous le groupe'}>
          {x.chemin || '—'}
        </span>
        <span role="cell">{statut}</span>
      </div>
    </>
  );
  return x.fiche ? (
    <Link href={`/clients/${x.fiche.id}`} role="row" className={cx(TABLEAU_RANGEE, 'block outline-none hover:bg-muted/50 focus-visible:ring-[3px] focus-visible:ring-ring/50')} title={titre}>
      {dedans}
    </Link>
  ) : (
    <div role="row" className={TABLEAU_RANGEE} title={titre}>
      {dedans}
    </div>
  );
}

/* ═════════ la colonne des détails (⌘ I) ═════════ */
type Vue = 'statuts' | 'societes' | 'rdv';
function Volet({ groupe, schema, fiches, parClient, site }: { groupe: LigneGroupe; schema: Schema; fiches: LigneClient[]; parClient: FichesParId; site: string | null }) {
  const ui: Interface = useInterface()!;
  const [ouvertes, setOuvertes] = useState({ proprietes: true, progres: true, rdv: true, activite: true });
  const [vue, setVue] = useState<Vue>('statuts');
  const { rdv, suivi } = useDossierGroupe(fiches);
  const maintenant = new Date();
  const action = prochaineAction(fiches) as LigneClient | null;
  const p = priorite(action || {});
  const ficheGroupe = parClient.get(groupe.client_id);
  const aVenir = rdv.filter((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).slice(-3).reverse();
  const nGenre = (genre: string) => (schema.cases as Case[]).filter((c) => c.genre === genre).length;
  const gris = 'size-4 text-muted-foreground';
  const comptes: { cle: string; icone: ReactNode; libelle: string; n: number }[] =
    vue === 'statuts'
      ? (avancement(fiches) as [string, number][]).map(([statut, n]) => ({ cle: statut, icone: <Circle {...I} className={gris} />, libelle: libelleStatut(statut), n }))
      : vue === 'societes'
        ? [
            { cle: 'pole', icone: <Network {...I} className={gris} />, libelle: 'Pôles', n: nGenre('pole') },
            { cle: 'societe', icone: <Factory {...I} className={gris} />, libelle: 'Sociétés', n: nGenre('societe') },
            { cle: 'enseigne', icone: <Store {...I} className={gris} />, libelle: 'Enseignes', n: nGenre('enseigne') },
            { cle: 'direction', icone: <Users {...I} className={gris} />, libelle: 'Directions', n: nGenre('direction') },
            { cle: 'sans', icone: <CircleX {...I} className={gris} />, libelle: 'Sans fiche', n: (schema.cases as Case[]).filter((c) => !parClient.get(c.client_id)).length },
          ]
        : [
            { cle: 'avenir', icone: <Calendar {...I} className={gris} />, libelle: 'À venir', n: aVenir.length },
            { cle: 'passes', icone: <CircleCheck {...I} className={gris} />, libelle: 'Passés', n: rdv.filter((r) => new Date(r.debut) < maintenant).length },
            { cle: 'annules', icone: <CircleX {...I} className={gris} />, libelle: 'Annulés', n: rdv.filter((r) => r.annule_le).length },
          ];
  const basculer = (cle: keyof typeof ouvertes) => () => setOuvertes((o) => ({ ...o, [cle]: !o[cle] }));
  const vide = (t: string) => <p className="px-2 pb-2 text-muted-foreground text-sm">{t}</p>;
  const nomFiche = (id: string) => parClient.get(id)?.nom;
  return (
    <aside id="groupe-details" aria-label="Détails du groupe" className="flex min-w-0 flex-col gap-4">
      <Carte>
        <CarteEntete>
          <CarteTitre>Propriétés</CarteTitre>
          <Replier ouvert={ouvertes.proprietes} basculer={basculer('proprietes')} nom="les propriétés" />
        </CarteEntete>
        {ouvertes.proprietes ? (
          <CarteContenu className="px-2">
            <dl className={TABLEAU}>
              <Propriete libelle="Fiches" vide={!fiches.length}>
                {fiches.length ? pluriel(fiches.length, 'suivie') : 'Aucune'}
              </Propriete>
              <Propriete libelle="Priorité" titre={p.texte}>
                {p.n ? <Badge couleur={TEINTE_PRIORITE[p.n]}>{NOM_PRIORITE[p.n]}</Badge> : <span className="text-muted-foreground">Aucune urgence</span>}
              </Propriete>
              <Propriete libelle="Schéma" vide={!schema.cases.length}>
                <span className="truncate">{compteSchema(schema) || 'Vide'}</span>
              </Propriete>
              <Propriete libelle="Dirigeant" vide={!groupe.dirigeant}>
                {groupe.dirigeant ? <Avatar nom={groupe.dirigeant} className="size-5" /> : null}
                <span className="truncate">{groupe.dirigeant || '—'}</span>
              </Propriete>
              <Propriete libelle="Territoire" vide={!groupe.territoire}>
                <span className="truncate">{groupe.territoire || '—'}</span>
              </Propriete>
              <Propriete libelle="Siège" vide={!groupe.siege}>
                <span className="truncate">{groupe.siege || '—'}</span>
              </Propriete>
              <Propriete libelle="Site" vide={!groupe.site}>
                {site ? (
                  <a href={site} target="_blank" rel="noreferrer noopener" className="truncate underline-offset-4 hover:underline">
                    {sansHttp(site)}
                  </a>
                ) : (
                  <span className="truncate">{groupe.site || '—'}</span>
                )}
              </Propriete>
              {ficheGroupe ? (
                <Propriete libelle="Fiche du groupe">
                  <Link href={`/clients/${ficheGroupe.id}`} className="truncate underline-offset-4 hover:underline">
                    {ficheGroupe.nom}
                  </Link>
                </Propriete>
              ) : null}
              <Propriete libelle="Créé le" vide={!groupe.cree_le}>
                {groupe.cree_le ? jourCourt(groupe.cree_le) : '—'}
              </Propriete>
            </dl>
          </CarteContenu>
        ) : null}
      </Carte>

      <Carte>
        <CarteEntete>
          <CarteTitre>Avancement</CarteTitre>
          <Replier ouvert={ouvertes.progres} basculer={basculer('progres')} nom="l'avancement" />
        </CarteEntete>
        {ouvertes.progres ? (
          <CarteContenu className="flex flex-col gap-3">
            <OngletsLigne
              libelle="Compter par"
              actif={vue}
              className="border-b"
              onglets={(
                [
                  ['statuts', 'Statuts'],
                  ['societes', 'Sociétés'],
                  ['rdv', 'Rendez-vous'],
                ] as const
              ).map(([cle, libelle]) => ({ cle, libelle, faire: () => setVue(cle) }))}
            />
            {comptes.length ? (
              <ul role="tabpanel" className="flex flex-col">
                {comptes.map((x) => (
                  <li key={x.cle} className="flex items-center gap-2 border-b py-2 text-sm last:border-b-0">
                    {x.icone}
                    <span className="flex-1">{x.libelle}</span>
                    <span className="font-medium tabular-nums">{x.n}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-sm">Aucune fiche client dans ce groupe.</p>
            )}
          </CarteContenu>
        ) : null}
      </Carte>

      <Carte>
        <CarteEntete>
          <CarteTitre>Rendez-vous</CarteTitre>
          <div className="flex items-center gap-1">
            <VoirTout href="/agenda">Tout voir</VoirTout>
            <Replier ouvert={ouvertes.rdv} basculer={basculer('rdv')} nom="les rendez-vous" />
          </div>
        </CarteEntete>
        {ouvertes.rdv ? (
          <CarteContenu className="px-2">
            {[...aVenir, ...passes].length ? (
              <ul className={TABLEAU}>
                {[...aVenir, ...passes].map((r) => {
                  const Icone = r.annule_le ? CircleX : new Date(r.debut) >= maintenant ? Calendar : CircleCheck;
                  return (
                    <li key={r.id} className={TABLEAU_RANGEE}>
                      <button type="button" className="flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" onClick={() => ui.ouvrirRdv?.(r)} title={quand(r.debut)}>
                        <Icone {...I} className="size-4 shrink-0 text-muted-foreground" />
                        <span className="min-w-0 flex-1 truncate">
                          <span className="font-medium">{r.titre}</span>
                          {nomFiche(r.client_id) ? <span className="text-muted-foreground">{` · ${nomFiche(r.client_id)}`}</span> : null}
                        </span>
                        <span className="shrink-0 text-muted-foreground text-xs">{quand(r.debut)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              vide("Aucun rendez-vous sur les fiches du groupe pour l'instant.")
            )}
          </CarteContenu>
        ) : null}
      </Carte>

      <Carte>
        <CarteEntete>
          <CarteTitre>Activité</CarteTitre>
          <div className="flex items-center gap-1">
            <VoirTout href="/activite">Tout voir</VoirTout>
            <Replier ouvert={ouvertes.activite} basculer={basculer('activite')} nom="l'activité" />
          </div>
        </CarteEntete>
        {ouvertes.activite ? (
          <CarteContenu className="px-2">
            {suivi.length ? (
              <ul className={TABLEAU}>
                {suivi.slice(0, 5).map((f) => {
                  const type = (TYPES_SUIVI as TypesSuivi)[f.type] || (TYPES_SUIVI as TypesSuivi).note!;
                  const Icone = f.type === 'appel' ? Phone : f.type === 'action' ? Circle : f.type === 'statut' ? Flag : MessageSquare;
                  return (
                    <li key={f.id} className={cx(TABLEAU_RANGEE, 'flex items-start gap-3 px-3 py-2.5 text-sm')}>
                      <Icone {...I} className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1">
                        <span className="font-medium">{f.auteur || type.nom}</span>{' '}
                        <span className="text-muted-foreground">
                          {nomFiche(f.client_id) ? `${nomFiche(f.client_id)} : ` : ''}
                          {texteSuivi(f, type)}
                        </span>
                        <span className="text-muted-foreground text-xs" title={quand(f.date_le)}>{` · ${ecart(f.date_le)}`}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              vide("Aucune note ni aucun appel sur les fiches du groupe pour l'instant.")
            )}
          </CarteContenu>
        ) : null}
      </Carte>
    </aside>
  );
}

/* ═════════ le schéma : le groupe, ses directions, ses pôles et leurs sociétés ═════════ */
/** Une case du schéma, au dessin des évènements du calendrier de la référence. Suivie par une fiche, elle en montre
    le contact et le statut, et y mène. */
function CaseSchema({ c, fiche, racine }: { c: Case; fiche: LigneClient | null | undefined; racine?: boolean }) {
  const contact = fiche ? sansFonction(fiche.contact) || fiche.nom : sansFonction(c.contact);
  // Au survol : ce qu'on sait de plus sur la case, et d'où vient l'information.
  const bulle = [fiche && `Ouvrir la fiche ${fiche.nom}`, c.note, c.sources && `Source : ${c.sources}`].filter(Boolean).join('\n');
  const dedans = (
    <>
      {!racine && (c.genre === 'pole' || c.genre === 'direction') ? <span className="text-muted-foreground text-xs">{(GENRES as Libelles)[c.genre]}</span> : null}
      <span className={cx('font-medium', racine && 'text-base')}>{c.nom}</span>
      {c.activite ? (
        <span className="line-clamp-2 text-muted-foreground text-xs" title={c.activite}>
          {c.activite}
        </span>
      ) : null}
      {c.territoire && !racine ? <span className="text-muted-foreground text-xs">{c.territoire}</span> : null}
      {fiche ? (
        <span className="mt-1 flex min-w-0 items-center justify-between gap-2" title={fiche.contact || undefined}>
          <span className="flex min-w-0 items-center gap-1.5">
            <Avatar nom={contact} className="size-5" />
            <span className="truncate text-xs">{contact}</span>
          </span>
          <Badge couleur={TEINTE_STATUT[fiche.statut] ?? 'neutre'}>{libelleStatut(fiche.statut)}</Badge>
        </span>
      ) : contact ? (
        <span className="text-muted-foreground text-xs" title={c.contact || undefined}>
          {contact}
        </span>
      ) : null}
    </>
  );
  const boite = 'flex min-w-0 flex-col gap-0.5 rounded-md border bg-card p-2.5 text-sm shadow-xs';
  return fiche ? (
    <Link href={`/clients/${fiche.id}`} className={cx(boite, 'outline-none hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50')} title={bulle || undefined}>
      {dedans}
    </Link>
  ) : (
    <div className={boite} title={bulle || undefined}>
      {dedans}
    </div>
  );
}

function Filles({ cases, schema, parClient }: { cases: Case[]; schema: Schema; parClient: FichesParId }) {
  if (!cases.length) return null;
  return (
    <ul className="ml-4 flex flex-col gap-2 border-l pl-4">
      {cases.map((c) => (
        <li key={c.id} className="flex flex-col gap-2">
          <CaseSchema c={c} fiche={parClient.get(c.client_id)} />
          <Filles cases={schema.sous(c.id) as Case[]} schema={schema} parClient={parClient} />
        </li>
      ))}
    </ul>
  );
}

function SchemaGroupe({ groupe, schema, fiches, parClient, site }: { groupe: LigneGroupe; schema: Schema; fiches: LigneClient[]; parClient: FichesParId; site: string | null }) {
  const colonnes: { cle: string; tete: Case | null; filles: Case[] }[] = [
    ...(schema.branches as Case[]).map((tete) => ({ cle: tete.id, tete, filles: schema.sous(tete.id) as Case[] })),
    ...(schema.isolees.length ? [{ cle: 'isolees', tete: null, filles: schema.isolees as Case[] }] : []),
  ];
  const termes: [string, ReactNode][] = (
    [
      ['Territoire', groupe.territoire],
      ['Siège', groupe.siege],
      ['Dirigeant', groupe.dirigeant],
      [
        'Site',
        site ? (
          <a href={site} target="_blank" rel="noreferrer noopener" className="underline-offset-4 hover:underline">
            {sansHttp(site)}
          </a>
        ) : (
          groupe.site
        ),
      ],
    ] as [string, ReactNode][]
  ).filter(([, valeur]) => valeur);
  return (
    <>
      <Carte className="shrink-0">
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              Schéma
              <Indice libelle="À propos : Schéma" texte="Une case qui porte un nom et un statut mène à sa fiche." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs">Une case qui porte un nom et un statut mène à sa fiche.</span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <span className="font-medium text-sm">{fiches.length ? pluriel(fiches.length, 'fiche suivie', 'fiches suivies') : 'Aucune fiche suivie'}</span>
            {fiches.length ? <Statuts fiches={fiches} /> : null}
          </div>
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-4 overflow-x-auto">
          {schema.cases.length ? (
            <>
              <div className="flex flex-wrap items-start gap-2">
                <div className="w-64 max-w-full">
                  <CaseSchema racine c={{ id: 'groupe', nom: groupe.nom, genre: 'groupe', activite: null, contact: groupe.dirigeant }} fiche={parClient.get(groupe.client_id)} />
                </div>
                {(schema.directions as Case[]).map((d) => (
                  <div key={d.id} className="w-56 max-w-full">
                    <CaseSchema c={d} fiche={parClient.get(d.client_id)} />
                  </div>
                ))}
              </div>
              {colonnes.length ? (
                <ul className="grid items-start gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(14rem, 1fr))' }}>
                  {colonnes.map((colonne) => (
                    <li key={colonne.cle} className="flex min-w-0 flex-col gap-2">
                      {colonne.tete ? (
                        <CaseSchema c={colonne.tete} fiche={parClient.get(colonne.tete.client_id)} />
                      ) : (
                        <div className="rounded-md border border-dashed p-2.5 text-muted-foreground text-sm">Sans pôle connu</div>
                      )}
                      <Filles cases={colonne.filles} schema={schema} parClient={parClient} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          ) : (
            <Vide icone={<Network {...I} />} titre="Schéma vide">
              Le schéma de ce groupe est vide. Demandez à Claude d&apos;y ranger ses pôles et ses sociétés.
            </Vide>
          )}
        </CarteContenu>
      </Carte>

      {groupe.presentation || termes.length || groupe.sources ? (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <Carte>
            <CarteEntete>
              <CarteTitre>
                <Building2 {...I} className="size-4 text-muted-foreground" />
                Le groupe
              </CarteTitre>
            </CarteEntete>
            <CarteContenu className="flex flex-col gap-3 text-sm">
              {groupe.presentation ? <p className="whitespace-pre-line">{groupe.presentation}</p> : null}
              {termes.length ? (
                <dl className={TABLEAU}>
                  {termes.map(([nom, valeur]) => (
                    <Propriete key={nom} libelle={nom}>
                      <span className="truncate">{valeur}</span>
                    </Propriete>
                  ))}
                </dl>
              ) : null}
            </CarteContenu>
          </Carte>
          <Carte>
            <CarteEntete>
              <CarteTitre>D&apos;où vient ce schéma</CarteTitre>
            </CarteEntete>
            <CarteContenu>
              <p className={cx('text-sm', !groupe.sources && 'text-muted-foreground')}>{groupe.sources || 'Aucune source notée pour ce groupe.'}</p>
            </CarteContenu>
          </Carte>
        </div>
      ) : null}
    </>
  );
}

/* ═════════ les sociétés : la liste filtrable (texte ; toutes, suivies, sans fiche) ═════════ */
const FILTRES: ['toutes' | 'suivies' | 'sans', string][] = [
  ['toutes', 'Toutes'],
  ['suivies', 'Suivies'],
  ['sans', 'Sans fiche'],
];
const GRILLE_SOCIETES: CSSProperties = { gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr) 7rem minmax(0,1.6fr)' };
function Societes({ groupe, schema, parClient }: { groupe: LigneGroupe; schema: Schema; parClient: FichesParId }) {
  const [texte, setTexte] = useState('');
  const [filtre, setFiltre] = useState<'toutes' | 'suivies' | 'sans'>('toutes');
  const jour = aujourdHui();
  const toutes = useMemo(() => {
    // La fiche qui suit le groupe lui-même ouvre la liste.
    const tete: Case[] = groupe.client_id && parClient.get(groupe.client_id) ? [{ id: 'groupe', nom: groupe.nom, genre: 'groupe', territoire: groupe.territoire, client_id: groupe.client_id }] : [];
    return [...tete, ...(casesEnOrdre(schema) as Case[])].map((c) => ({ c, fiche: parClient.get(c.client_id) || null, chemin: c.genre === 'groupe' ? '' : (cheminCase(c, schema) as string) }));
  }, [groupe, schema, parClient]);
  const comptes = { toutes: toutes.length, suivies: toutes.filter((l) => l.fiche).length, sans: toutes.filter((l) => !l.fiche).length };
  const lignes = useMemo(() => {
    const mots = normaliser(texte.trim()).split(/\s+/).filter(Boolean);
    return toutes
      .filter((l) => filtre === 'toutes' || (filtre === 'suivies') === Boolean(l.fiche))
      .filter((l) => {
        if (!mots.length) return true;
        const foin = normaliser([l.c.nom, l.c.activite, l.c.territoire, l.c.contact, l.chemin, l.fiche?.contact, l.fiche?.nom].filter(Boolean).join(' '));
        return mots.every((m: string) => foin.includes(m));
      });
  }, [toutes, filtre, texte]);

  return (
    <Carte className="shrink-0">
      <CarteEntete>
        <div className="flex min-w-0 flex-col gap-1">
          <CarteTitre>
            Sociétés
            <Indice libelle="À propos : Sociétés" texte="Toutes les cases du schéma, la fiche du groupe en tête ; une société suivie mène à sa fiche." />
          </CarteTitre>
          <span className="text-muted-foreground text-xs tabular-nums">
            {pluriel(lignes.length, 'société')}
            {lignes.length !== toutes.length ? ` sur ${toutes.length}` : ''}
          </span>
        </div>
      </CarteEntete>
      <CarteContenu className="px-2">
        <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
          <Recherche valeur={texte} changer={setTexte} libelle="Filtrer les sociétés" indication="Filtrer par nom, activité, contact" className="max-w-xs" />
          <Bascules libelle="Suivi des sociétés">
            {FILTRES.map(([cle, nom]) => (
              <Bascule key={cle} actif={filtre === cle} libelle={nom} onClick={() => setFiltre(cle)}>
                {nom}
                <span className="text-muted-foreground text-xs tabular-nums">{comptes[cle]}</span>
              </Bascule>
            ))}
          </Bascules>
        </div>
        {lignes.length ? (
          <Tableau libelle="Sociétés" grille={GRILLE_SOCIETES} colonnes={['Société', 'Rattachée à', 'Activité', 'Contact', 'Statut', 'Prochaine action']}>
            {lignes.map(({ c, fiche, chemin }) => {
              const contact = fiche ? sansFonction(fiche.contact) : sansFonction(c.contact);
              const activite = [c.activite, c.territoire].filter(Boolean).join(' · ');
              const retard = !!fiche?.prochaine_action_le && fiche.prochaine_action_le < jour;
              const prochaine = fiche ? (
                <span className="min-w-0 truncate text-xs" title={fiche.prochaine_action || undefined}>
                  {fiche.prochaine_action_le ? <span className={retard ? 'text-red-500' : 'text-muted-foreground'}>{`${jourBref(fiche.prochaine_action_le)} · `}</span> : null}
                  {fiche.prochaine_action}
                </span>
              ) : null;
              const statut = fiche ? <Badge couleur={TEINTE_STATUT[fiche.statut] ?? 'neutre'}>{libelleStatut(fiche.statut)}</Badge> : null;
              const nom = (
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className={cx('truncate font-medium', !fiche && 'text-muted-foreground')}>{c.nom}</span>
                  <span className="truncate text-muted-foreground text-xs">{placeDe(c)}</span>
                </span>
              );
              const dedans = (
                <>
                  <div className={TABLEAU_PILE}>
                    <div className="flex items-center justify-between gap-3">
                      {nom}
                      {statut}
                    </div>
                    {chemin ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Rattachée à</span>
                        <span className="truncate text-xs">{chemin}</span>
                      </div>
                    ) : null}
                    {activite ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Activité</span>
                        <span className="truncate text-xs">{activite}</span>
                      </div>
                    ) : null}
                    {contact ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Contact</span>
                        <span className="truncate text-xs">{contact}</span>
                      </div>
                    ) : null}
                    {prochaine ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="shrink-0 text-muted-foreground text-xs">Prochaine action</span>
                        {prochaine}
                      </div>
                    ) : null}
                  </div>
                  <div className={TABLEAU_LIGNE} style={GRILLE_SOCIETES}>
                    <span role="cell" className="min-w-0">
                      {nom}
                    </span>
                    <span role="cell" className="truncate text-muted-foreground text-xs" title={chemin || undefined}>
                      {chemin}
                    </span>
                    <span role="cell" className="truncate text-muted-foreground text-xs" title={activite || undefined}>
                      {activite}
                    </span>
                    <span role="cell" className={cx('truncate text-xs', !fiche && 'text-muted-foreground')} title={(fiche ? fiche.contact : c.contact) || undefined}>
                      {contact}
                    </span>
                    <span role="cell">{statut}</span>
                    <span role="cell" className="min-w-0">
                      {prochaine}
                    </span>
                  </div>
                </>
              );
              return fiche ? (
                <Link key={c.id} href={`/clients/${fiche.id}`} role="row" className={cx(TABLEAU_RANGEE, 'block outline-none hover:bg-muted/50 focus-visible:ring-[3px] focus-visible:ring-ring/50')} title={`Ouvrir la fiche ${fiche.nom}`}>
                  {dedans}
                </Link>
              ) : (
                <div key={c.id} role="row" className={TABLEAU_RANGEE}>
                  {dedans}
                </div>
              );
            })}
          </Tableau>
        ) : (
          <p className="px-3 py-8 text-center text-muted-foreground text-sm">{toutes.length ? 'Aucune société ne correspond à ces filtres.' : "Aucune société dans ce groupe pour l'instant."}</p>
        )}
      </CarteContenu>
    </Carte>
  );
}

