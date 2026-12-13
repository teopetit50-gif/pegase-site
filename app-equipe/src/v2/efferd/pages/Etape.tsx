/* eslint-disable @typescript-eslint/no-explicit-any -- l'étape lit le parcours de chaque client (src/lib/parcours.js) sur l'état de l'app (src/donnees/depot.js) : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Clients › Parcours › la page d'une étape (#/etapes/<clé>
   et #/etapes/<clé>?vue=clients&etat=…), sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Le fonctionnement est celui de la page d'avant (../../pages/
   EtapeEquipe.tsx), recopié tel quel : l'aperçu (ce qu'on fait à
   l'étape, ce qui en sort, les clients en cours du plus ancien au plus
   récent, les fiches démo de la R2, les propriétés, le parcours des
   quinze étapes, l'activité) et la liste (un client par ligne, en cours
   ou fait, filtre, tri, détails), avec les mêmes adresses, les mêmes
   menus et les raccourcis S, V et E. On lit et on ouvre, rien ne
   s'écrit : l'étape se change depuis la fiche du client. Le dessin
   prend les pièces de la référence : les trois chiffres clés et leur
   menu « ⋮ », les cartes, le tableau « At-risk deals », les onglets
   « line », les menus déroulants.
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState, type MouseEvent as SourisReact, type ReactNode } from 'react';
import { ArrowRight, Circle, CircleCheck, CircleDot, Diamond, ExternalLink, FileText, Lightbulb, ListFilter, PanelRight, SlidersHorizontal, Users } from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { useEtat } from '../../../donnees/depot.js';
import { ecartJours, jourBref, jourCourt } from '../../../lib/dates.js';
import { normaliser } from '../../../lib/libelles.js';
import { BLOCS, ETAPES_PARCOURS, etapeParCle, etapesDeTous, ficheDemo, listeEtape } from '../../../lib/parcours.js';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Indice, Recherche, TABLEAU, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx, useLg } from '../ui';
import { Alerte, ChiffreCle, FilAriane, I, OngletsLigne, Page, Tableau, Vide } from '../blocs';
import { Deroulant, type ElementMenu, type SectionMenu } from '../menus';
import { Points, Propriete, Replier, VoirTout, ic } from './Fiche';

type Famille = 'encours' | 'fait';
const SANTES: Record<Famille, { libelle: string; couleur: 'neutre' | 'emeraude' }> = {
  encours: { libelle: 'En cours', couleur: 'neutre' },
  fait: { libelle: 'Fait', couleur: 'emeraude' },
};
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;
/* les fiches d'audit, comptes rendus… : le document d'une étape existe-t-il pour ce client ? Sinon la ligne ouvre la fiche
   (les mêmes règles que l'écran d'avant, src/ecrans/Parcours.jsx) */
const TABLE_DE: Record<string, string> = { audit: 'audits', 'compte-rendu': 'comptesRendus', reponses: 'reponses', proposition: 'propositions', 'sur-site': 'fichesPoste' };
/* « depuis 3 j », « aujourd'hui », « dans 2 j » pour un rendez-vous à venir (src/ecrans/Parcours.jsx) */
function depuis(valeur: string | null | undefined) {
  if (!valeur) return '';
  const j = -ecartJours(valeur);
  if (j === 0) return "aujourd'hui";
  return j > 0 ? `depuis ${j} j` : `dans ${-j} j`;
}
const PARCOURS = '/etapes/mise-en-relation';

type Ligne = { id: string; x: any; famille: Famille; quand: string | null; texte: string; href: string };
type Tri = 'rang' | 'date' | 'nom' | 'suivi';
const TRIS: { cle: Tri; libelle: string }[] = [
  { cle: 'rang', libelle: "En cours d'abord" },
  { cle: 'date', libelle: 'Date' },
  { cle: 'nom', libelle: 'Client' },
  { cle: 'suivi', libelle: 'Suivi par' },
];

/* un menu « choisir un élément » : chaque option mène à son adresse, celles d'avant (MenuOptions de ../lin/Lin.tsx) */
type Option = { cle: string; libelle: string; meta?: string; icone?: ReactNode; href: string; coche?: boolean };
const versElement = (o: Option): ElementMenu => ({
  id: o.cle,
  mots: o.libelle,
  icone: o.icone,
  href: o.href,
  texte: (
    <span className="flex w-full min-w-0 items-center gap-3">
      <span className="min-w-0 flex-1 truncate">{o.libelle}</span>
      {o.meta ? <span className="max-w-40 shrink-0 truncate text-muted-foreground text-xs">{o.meta}</span> : null}
    </span>
  ),
});
/* les options d'avant gardent leur dernière ligne (« Seulement les clients en cours ») sous un séparateur */
const enPoints = (options: Option[]): (ElementMenu | 'sep')[] => [...options.slice(0, -1).map(versElement), 'sep', ...options.slice(-1).map(versElement)];
const enSections = (options: Option[]): SectionMenu[] => [
  { id: 'clients', elements: options.slice(0, -1).map(versElement) },
  { id: 'liste', elements: options.slice(-1).map(versElement) },
];

export function EtapeEfferd({ route }: { route: any }) {
  const etat: any = useEtat();
  const e: any = etapeParCle(route.cle);
  if (!e) {
    return (
      <Page titre="Étape introuvable">
        <FilAriane elements={[{ texte: 'Parcours', href: PARCOURS }, { texte: 'Étape introuvable' }]} />
        <Vide icone={<Diamond {...I} />} titre="Cette étape n'existe pas" action={<Bouton variante="outline" href={PARCOURS}>Revenir au parcours</Bouton>}>
          Le parcours compte {ETAPES_PARCOURS.length} étapes ; celle-ci n&apos;en fait pas partie.
        </Vide>
      </Page>
    );
  }
  return <Etape key={e.cle} e={e} route={route} etat={etat} />;
}
export default EtapeEfferd;

function Etape({ e, route, etat }: { e: any; route: any; etat: any }) {
  const tous = useMemo(() => etapesDeTous(etat), [etat]);
  const { enCours, faits } = useMemo(() => listeEtape(tous, e.cle), [tous, e.cle]);
  /* combien de clients sont à chaque étape en ce moment : les jalons du parcours */
  const enCoursPar = useMemo(() => {
    const m: Record<string, number> = {};
    for (const x of tous.values() as any) m[x.cle] = (m[x.cle] || 0) + 1;
    return m;
  }, [tous]);
  const suiveurs = useMemo(() => {
    const m = new Map<string, number>();
    for (const x of enCours as any[]) {
      const qui = x.client.suivi_par || 'Personne';
      m.set(qui, (m.get(qui) || 0) + 1);
    }
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [enCours]);

  const blocNom = (BLOCS.find(([cle]: any) => cle === e.bloc) || [e.bloc, e.bloc])[1];
  const avecFaits = e.cle !== 'mise-en-relation';
  const enCoursTries = [...enCours].sort((a: any, b: any) => +new Date(a.depuis || 0) - +new Date(b.depuis || 0));
  const faitsTries = avecFaits ? [...faits].sort((a: any, b: any) => +new Date(b.trace.quand || 0) - +new Date(a.trace.quand || 0)) : [];
  const fiches = e.cle === 'r2' ? enCoursTries.map((x: any) => ({ ...x, demo: ficheDemo(x) })).filter((x: any) => x.demo) : [];
  const versEnCours = (x: any) => {
    const table = e.onglet && TABLE_DE[e.onglet];
    return table && x.dossier[table].length ? `/clients/${x.client.id}?onglet=${e.onglet}` : `/clients/${x.client.id}`;
  };
  const versFait = (x: any) => (x.trace.vers ? `/clients/${x.client.id}?onglet=${x.trace.vers}` : `/clients/${x.client.id}`);
  const BASE = `/etapes/${e.cle}`;
  const LISTE = `${BASE}?vue=clients`;
  const lignes: Ligne[] = [
    ...enCoursTries.map((x: any) => ({ id: x.client.id, x, famille: 'encours' as Famille, quand: x.depuis || null, texte: [x.faire, x.manuelle && 'étape choisie à la main'].filter(Boolean).join(' · '), href: versEnCours(x) })),
    ...faitsTries.map((x: any) => ({ id: x.client.id, x, famille: 'fait' as Famille, quand: x.trace.quand || null, texte: x.trace.texte, href: versFait(x) })),
  ];
  const plusAncien = enCoursTries.find((x: any) => x.depuis) || null;
  const optionsEnCours: Option[] = [
    ...enCoursTries.map((x: any): Option => ({ cle: x.client.id, libelle: x.client.nom, meta: [x.faire, depuis(x.depuis)].filter(Boolean).join(' · '), icone: ic(CircleDot), href: versEnCours(x) })),
    { cle: 'liste', libelle: 'Seulement les clients en cours', icone: ic(ListFilter), href: `${LISTE}&etat=encours` },
  ];
  const optionsFaits: Option[] = [
    ...faitsTries.map((x: any): Option => ({ cle: x.client.id, libelle: x.client.nom, meta: x.trace.texte, icone: ic(CircleCheck), href: versFait(x) })),
    { cle: 'liste', libelle: "Seulement les clients qui l'ont passée", icone: ic(ListFilter), href: `${LISTE}&etat=fait` },
  ];
  const optionsQui: Option[] = [
    ...suiveurs.map(([qui, n]): Option => ({ cle: qui, libelle: qui, meta: pluriel(n, 'client'), icone: ic(Users), href: LISTE })),
    { cle: 'liste', libelle: 'Voir les clients de cette étape', icone: ic(ListFilter), href: LISTE },
  ];
  const resume = `Ce qui en sort : ${e.sort} ${
    enCours.length ? `${pluriel(enCours.length, 'client')} ${enCours.length > 1 ? 'en sont' : 'en est'} là` : "Aucun client n'en est là"
  }${avecFaits ? (faits.length ? `, ${faits.length} l'${faits.length > 1 ? 'ont' : 'a'} passée.` : ", personne ne l'a encore passée.") : '.'}`;

  const fil = [{ texte: 'Parcours', href: PARCOURS }, { texte: blocNom }];
  const onglets = [
    { cle: 'apercu', libelle: 'Aperçu', href: BASE },
    { cle: 'tous', libelle: 'Clients', href: LISTE, compte: lignes.length },
    ...(enCours.length ? [{ cle: 'encours', libelle: 'En cours', href: `${LISTE}&etat=encours`, compte: enCours.length }] : []),
    ...(faitsTries.length ? [{ cle: 'fait', libelle: 'Fait', href: `${LISTE}&etat=fait`, compte: faitsTries.length }] : []),
  ];
  const actif = route.vue !== 'clients' ? 'apercu' : route.etat === 'encours' || route.etat === 'fait' ? route.etat : 'tous';

  return (
    <Page titre={e.libelle}>
      <header className="flex shrink-0 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <FilAriane elements={route.vue === 'clients' ? [...fil, { texte: e.libelle, href: BASE }, { texte: 'Clients' }] : [...fil, { texte: e.libelle }]} />
          <span className="hidden min-w-0 truncate text-muted-foreground text-xs sm:inline">{`Étape ${e.n} sur ${ETAPES_PARCOURS.length}`}</span>
        </div>
        <div className="flex min-w-0 items-center gap-2 border-b">
          <OngletsLigne libelle="Vues de l'étape" actif={actif} onglets={onglets} />
        </div>
      </header>
      {route.vue === 'clients' ? (
        <Liste e={e} lignes={lignes} onglet={actif === 'apercu' ? 'tous' : (actif as Famille | 'tous')} />
      ) : (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            {/* les chiffres clés (Leads / Conversion Rate / CLV dans la référence), chacun avec le menu de la page d'avant */}
            <div className={cx('grid grid-cols-1 gap-4', avecFaits ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
              <ChiffreCle
                titre="Clients en cours"
                indice="Les clients dont c'est l'étape du moment. Le menu les ouvre un par un (raccourci S)."
                valeur={enCours.length}
                sous={suiveurs.length ? suiveurs.map(([qui, n]) => `${qui} ${n}`).join(' · ') : 'Aucun client en cours'}
                action={<Points serre raccourci="s" libelle="Clients en cours…" elements={enPoints(optionsEnCours)} />}
              />
              {avecFaits ? (
                <ChiffreCle
                  titre="L'ont passée"
                  indice="Les clients qui ont passé l'étape, avec ce qui le prouve. Le menu les ouvre un par un (raccourci V)."
                  valeur={faits.length}
                  sous={faitsTries[0] ? `dernier : ${faitsTries[0].client.nom}` : "Personne ne l'a passée"}
                  action={<Points serre raccourci="v" libelle="Clients qui l'ont passée…" elements={enPoints(optionsFaits)} />}
                />
              ) : null}
              <ChiffreCle
                titre="Plus ancien"
                indice="Depuis quand le premier client en cours attend à cette étape."
                valeur={plusAncien ? jourBref(plusAncien.depuis) : '—'}
                sous={plusAncien ? `${plusAncien.client.nom}, ${depuis(plusAncien.depuis)}` : 'Aucun client en cours'}
                action={<Points serre libelle="En cours depuis…" elements={enPoints(optionsEnCours)} />}
              />
            </div>
            <AFaire e={e} blocNom={blocNom} enCours={enCoursTries} resume={resume} LISTE={LISTE} />
            <Carte>
              <CarteEntete>
                <CarteTitre>
                  Clients en cours
                  <Indice libelle="À propos : Clients en cours" texte="Du plus ancien au plus récent ; une ligne ouvre la pièce de l'étape du client, ou sa fiche." />
                </CarteTitre>
                <VoirTout href={LISTE}>Voir tous les clients</VoirTout>
              </CarteEntete>
              <CarteContenu className="px-2">
                {enCoursTries.length ? (
                  <Tableau libelle="Clients en cours, du plus ancien au plus récent" grille={GRILLE_APERCU} colonnes={['Client', 'À faire', 'Suivi par', 'Depuis']}>
                    {enCoursTries.slice(0, 8).map((x: any) => (
                      <RangeeEnCours key={x.client.id} x={x} href={versEnCours(x)} />
                    ))}
                  </Tableau>
                ) : (
                  <p className="px-2 pb-2 text-muted-foreground text-sm">Aucun client à cette étape.</p>
                )}
              </CarteContenu>
            </Carte>
            {fiches.map((x: any) => (
              <CarteDemo key={x.client.id} x={x} />
            ))}
          </div>

          <aside aria-label="Les chiffres" className="flex min-w-0 flex-col gap-4">
            <Proprietes e={e} blocNom={blocNom} enCoursPar={enCoursPar} enCours={enCours} faits={faits} avecFaits={avecFaits} plusAncien={plusAncien} optionsEnCours={optionsEnCours} optionsFaits={optionsFaits} optionsQui={optionsQui} />
            <Parcours e={e} enCoursPar={enCoursPar} />
            {avecFaits ? <Activite faits={faitsTries} LISTE={LISTE} /> : null}
          </aside>
        </div>
      )}
    </Page>
  );
}

/* ═════════ l'aperçu ═════════ */
const GRILLE_APERCU = { gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1.6fr) minmax(0,1fr) minmax(0,0.8fr)' };

function RangeeEnCours({ x, href }: { x: any; href: string }) {
  const lg = useLg();
  const surClic = (ev: SourisReact) => {
    if ((ev.target as HTMLElement).closest('a,button')) return;
    naviguer(href);
  };
  const nom = (
    <Link href={href} className="min-w-0 truncate font-medium hover:underline">
      {x.client.nom}
    </Link>
  );
  const faire = [x.faire, x.manuelle && 'étape choisie à la main'].filter(Boolean).join(' · ');
  return (
    <div role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer hover:bg-muted/50')} onClick={surClic}>
      {lg ? (
        <div className={TABLEAU_LIGNE} style={GRILLE_APERCU}>
          <div role="rowheader" className="flex min-w-0 items-center gap-2">
            <Avatar nom={x.client.nom} className="size-5" />
            {nom}
          </div>
          <span role="cell" className="min-w-0 truncate text-muted-foreground" title={faire}>
            {faire || '—'}
          </span>
          <span role="cell" className="min-w-0 truncate">
            {x.client.suivi_par || '—'}
          </span>
          <span role="cell" className="min-w-0 truncate text-muted-foreground text-xs tabular-nums" title={x.depuis ? jourCourt(x.depuis) : undefined}>
            {depuis(x.depuis) || '—'}
          </span>
        </div>
      ) : (
        <div className={TABLEAU_PILE}>
          <div className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2">
              <Avatar nom={x.client.nom} className="size-5" />
              {nom}
            </span>
            <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{depuis(x.depuis) || '—'}</span>
          </div>
          {faire ? <span className="text-muted-foreground text-xs">{faire}</span> : null}
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground text-xs">Suivi par</span>
            <span className="min-w-0 truncate">{x.client.suivi_par || '—'}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* « À faire à cette étape » : ce qu'on y fait, ce qui en sort, puis chaque client et ce qu'il lui reste (repliable, comme
   le bloc <details> de la page d'avant) */
function AFaire({ e, blocNom, enCours, resume, LISTE }: { e: any; blocNom: string; enCours: any[]; resume: string; LISTE: string }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          À faire à cette étape
          <Indice libelle="À propos : À faire à cette étape" texte="Ce qu'on fait à l'étape et ce qui en sort, puis les clients en cours et ce qu'il leur reste à faire. L'étape se change depuis la fiche du client." />
        </CarteTitre>
        <div className="flex items-center gap-1">
          <Bouton variante="ghost" taille="xs" href={`${LISTE}&etat=encours`}>
            <ExternalLink {...I} data-icon="inline-start" />
            En cours
          </Bouton>
          <Replier ouvert={ouvert} basculer={() => setOuvert((v) => !v)} nom="« À faire à cette étape »" />
        </div>
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="flex flex-col gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <Badge couleur={enCours.length ? 'ambre' : 'emeraude'}>{enCours.length ? `${pluriel(enCours.length, 'client')} en cours` : 'Personne en cours'}</Badge>
            <span className="text-muted-foreground text-xs">{`${blocNom} · étape ${e.n} sur ${ETAPES_PARCOURS.length}`}</span>
          </div>
          <p className="leading-relaxed">{e.quoi}</p>
          <p className="text-muted-foreground">{resume}</p>
          {enCours.length ? (
            <dl className={TABLEAU}>
              {enCours.slice(0, 5).map((x: any) => (
                <Propriete key={x.client.id} libelle={x.client.nom}>
                  <span className="min-w-0 truncate text-muted-foreground">{[x.faire, x.manuelle && 'étape choisie à la main', depuis(x.depuis)].filter(Boolean).join(' · ')}</span>
                </Propriete>
              ))}
            </dl>
          ) : null}
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

/* la fiche démo d'un client à la R2 (FicheDemo de src/ecrans/Parcours.jsx) : où on en est, ce qui manque, ce qu'on lui
   montre, puis les pièces à ouvrir */
const IDEES_VISIBLES = 8;
function CarteDemo({ x }: { x: any }) {
  const d = x.demo;
  const ou = d.reponses;
  const le = (v: string) => jourCourt(v).toLowerCase();
  const base = `/clients/${x.client.id}`;
  const reperes = [
    { nom: 'R1', fait: true, texte: d.r1 ? `le ${le(d.r1)}` : 'fait' },
    { nom: 'Compte rendu', fait: d.cr === 'relu', texte: d.cr || "pas dans l'app" },
    { nom: 'Réponses', fait: !!ou?.retenues, texte: ou ? (ou.coches ? `${ou.coches} cochés sur ${ou.problemes}, ${ou.retenues} retenues` : `${ou.problemes} ${ou.problemes > 1 ? 'problèmes' : 'problème'}, rien de coché`) : 'pas encore proposées' },
    { nom: 'Démo', fait: !!d.demoUrl || (ou?.retenues > 0 && ou.construits === ou.retenues), texte: d.demoUrl ? 'prête' : ou?.retenues ? `${ou.construits} construites sur ${ou.retenues}` : 'pas commencée' },
    { nom: 'R2', fait: false, texte: d.r2 ? `le ${le(d.r2)}` : 'date à fixer' },
  ];
  const visibles = d.idees.slice(0, IDEES_VISIBLES);
  const reste = d.idees.length - visibles.length;
  return (
    <Carte>
      <CarteEntete>
        <div className="flex min-w-0 flex-col gap-1">
          <CarteTitre>
            Fiche démo
            <Indice libelle="À propos : Fiche démo" texte="Où en est la R2 de ce client : le compte rendu, les réponses retenues, la démo, la date. Ce qu'on lui montre vient des problèmes cochés dans Réponses." />
          </CarteTitre>
          <Link href={base} className="flex min-w-0 items-center gap-2 font-medium hover:underline">
            <Avatar nom={x.client.nom} className="size-5" />
            <span className="truncate">{x.client.nom}</span>
          </Link>
          <span className="truncate text-muted-foreground text-xs">{[x.faire, x.client.suivi_par && `suivi par ${x.client.suivi_par}`].filter(Boolean).join(' · ')}</span>
        </div>
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-4 text-sm">
        <ol aria-label="Où on en est" className="grid grid-cols-1 gap-3 sm:grid-cols-5">
          {reperes.map((r) => (
            <li key={r.nom} className="flex min-w-0 flex-col gap-0.5">
              <span className="flex items-center gap-2 font-medium">
                {r.fait ? <CircleCheck {...I} className="size-4 shrink-0 text-emerald-500" /> : <Circle {...I} className="size-4 shrink-0 text-muted-foreground" />}
                {r.nom}
              </span>
              <span className="text-muted-foreground text-xs">{r.texte}</span>
            </li>
          ))}
        </ol>
        {d.manque ? <Alerte titre="Ce qui manque">{d.manque}</Alerte> : null}
        {visibles.length ? (
          <div className="flex flex-col gap-2">
            <h3 className="text-muted-foreground text-xs">{ou?.coches ? 'Ce qu’on lui montre (problèmes cochés)' : 'Ce qu’on pourrait lui montrer'}</h3>
            <ul className={TABLEAU}>
              {visibles.map((i: any) => (
                <li key={i.numero} className={cx(TABLEAU_RANGEE, 'flex items-start gap-3 px-3 py-2.5')}>
                  <Badge couleur="contour">{i.numero}</Badge>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span>
                      <span className="font-medium">{i.probleme}</span>
                      {i.cout ? <span className="text-muted-foreground">{` · ${i.cout}`}</span> : null}
                    </span>
                    {i.titre || i.montre ? (
                      <span className="text-muted-foreground">
                        {i.titre ? <em>{`${i.retenue ? 'Retenue : ' : 'Piste : '}${i.titre}. `}</em> : null}
                        {i.montre ? `En R2, on lui montre : ${i.montre}` : null}
                        {i.construit ? <span className="text-emerald-500"> · construite</span> : null}
                      </span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
            {reste > 0 ? <p className="text-muted-foreground text-xs">{`Et ${reste} ${reste > 1 ? 'autres problèmes' : 'autre problème'} dans Réponses.`}</p> : null}
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {x.dossier.reponses.length > 0 ? (
            <Bouton variante="outline" taille="sm" href={`${base}?onglet=reponses`}>
              <Lightbulb {...I} data-icon="inline-start" />
              Ouvrir les réponses
            </Bouton>
          ) : null}
          {x.dossier.comptesRendus.length > 0 ? (
            <Bouton variante="outline" taille="sm" href={`${base}?onglet=compte-rendu`}>
              <FileText {...I} data-icon="inline-start" />
              Ouvrir le compte rendu
            </Bouton>
          ) : null}
          <Bouton variante="outline" taille="sm" href={base}>
            Ouvrir la fiche
            <ArrowRight {...I} data-icon="inline-end" />
          </Bouton>
        </div>
      </CarteContenu>
    </Carte>
  );
}

/* ——— la colonne de droite : Propriétés, Parcours des clients, Activité (l'ordre des cartes de la page d'avant) ——— */
function MenuPropriete({ libelle, declencheur, options, raccourci }: { libelle: string; declencheur: ReactNode; options: Option[]; raccourci?: string }) {
  return <Deroulant libelle={libelle} raccourci={raccourci} variante="ghost" taille="xs" className="-mr-2 max-w-full" placement="bottom end" declencheur={declencheur} sections={enSections(options)} />;
}
function Proprietes({ e, blocNom, enCoursPar, enCours, faits, avecFaits, plusAncien, optionsEnCours, optionsFaits, optionsQui }: { e: any; blocNom: string; enCoursPar: Record<string, number>; enCours: any[]; faits: any[]; avecFaits: boolean; plusAncien: any; optionsEnCours: Option[]; optionsFaits: Option[]; optionsQui: Option[] }) {
  const [ouvert, setOuvert] = useState(true);
  const duBloc = ETAPES_PARCOURS.filter((x: any) => x.bloc === e.bloc);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>Propriétés</CarteTitre>
        <Replier ouvert={ouvert} basculer={() => setOuvert((v) => !v)} nom="les propriétés" />
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="px-2">
          <dl className={TABLEAU}>
            <Propriete libelle="Bloc">
              <Deroulant
                libelle="Les étapes de ce bloc"
                variante="ghost"
                taille="xs"
                className="-mr-2 max-w-full"
                placement="bottom end"
                declencheur={<span className="truncate">{blocNom}</span>}
                sections={[
                  {
                    id: 'bloc',
                    titre: blocNom,
                    choix: 'unique',
                    coches: [e.cle],
                    elements: duBloc.map((x: any) => ({
                      id: x.cle,
                      mots: x.libelle,
                      faire: () => naviguer(`/etapes/${x.cle}`),
                      texte: (
                        <span className="flex w-full min-w-0 items-center gap-3">
                          <span className="min-w-0 flex-1 truncate">{x.libelle}</span>
                          <span className="shrink-0 text-muted-foreground text-xs">{pluriel(enCoursPar[x.cle] || 0, 'client')}</span>
                        </span>
                      ),
                    })),
                  },
                ]}
              />
            </Propriete>
            <Propriete libelle="En cours" vide={!enCours.length}>
              <MenuPropriete libelle="Clients en cours…" options={optionsEnCours} declencheur={<span className="tabular-nums">{enCours.length}</span>} />
            </Propriete>
            {avecFaits ? (
              <Propriete libelle="Passée" vide={!faits.length}>
                <MenuPropriete libelle="Clients qui l'ont passée…" options={optionsFaits} declencheur={<span className="tabular-nums">{faits.length}</span>} />
              </Propriete>
            ) : null}
            <Propriete libelle="Qui" titre={e.qui}>
              <MenuPropriete libelle="Qui s'en charge…" raccourci="e" options={optionsQui} declencheur={<span className="truncate">{e.qui}</span>} />
            </Propriete>
            <Propriete libelle="Plus ancien" vide={!plusAncien}>
              <MenuPropriete libelle="En cours depuis…" options={optionsEnCours} declencheur={<span>{plusAncien ? jourBref(plusAncien.depuis) : 'Aucun'}</span>} />
            </Propriete>
          </dl>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

function Parcours({ e, enCoursPar }: { e: any; enCoursPar: Record<string, number> }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          Parcours des clients
          <Indice libelle="À propos : Parcours des clients" texte="Les quinze étapes du parcours et le nombre de clients à chacune en ce moment." />
        </CarteTitre>
        <Replier ouvert={ouvert} basculer={() => setOuvert((v) => !v)} nom="le parcours des clients" />
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="px-2">
          <ol className={TABLEAU}>
            {ETAPES_PARCOURS.map((x: any) => {
              const n = enCoursPar[x.cle] || 0;
              const ici = x.cle === e.cle;
              return (
                <li key={x.cle} className={cx(TABLEAU_RANGEE, 'flex items-center gap-3 px-3 py-1.5 text-sm', ici && 'bg-muted/50')} aria-current={ici ? 'step' : undefined}>
                  <Diamond {...I} className={cx('size-4 shrink-0', n > 0 ? 'text-amber-500' : 'text-muted-foreground')} />
                  <span className={cx('min-w-0 flex-1 truncate', ici && 'font-medium')}>{x.libelle}</span>
                  <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{pluriel(n, 'client')}</span>
                  <Points
                    serre
                    libelle={`${x.libelle}…`}
                    elements={[
                      { id: 'etape', texte: 'Ouvrir cette étape', icone: ic(ArrowRight), href: `/etapes/${x.cle}` },
                      { id: 'clients', texte: 'Voir ces clients dans la liste', icone: ic(ListFilter), href: `/etapes/${x.cle}?vue=clients&etat=encours` },
                    ]}
                  />
                </li>
              );
            })}
          </ol>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

function Activite({ faits, LISTE }: { faits: any[]; LISTE: string }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>Activité</CarteTitre>
        <div className="flex items-center gap-1">
          <VoirTout href={`${LISTE}&etat=fait`}>Tout voir</VoirTout>
          <Replier ouvert={ouvert} basculer={() => setOuvert((v) => !v)} nom="l'activité" />
        </div>
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="px-2">
          {faits.length ? (
            <ul className={TABLEAU}>
              {faits.slice(0, 5).map((x: any) => (
                <li key={x.client.id} className={cx(TABLEAU_RANGEE, 'flex items-start gap-3 px-3 py-2.5 text-sm')}>
                  <CircleCheck {...I} className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  <span className="min-w-0 flex-1">
                    <span className="font-medium">{x.client.nom}</span> <span className="text-muted-foreground">{x.trace.texte}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-2 pb-2 text-muted-foreground text-sm">Aucun client n&apos;a encore passé cette étape.</p>
          )}
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

/* ═════════ la liste : un client par ligne (« Voir tous les clients ») ═════════ */
const GRILLE_LISTE = { gridTemplateColumns: 'minmax(0,2.2fr) minmax(0,0.8fr) minmax(0,0.9fr) minmax(0,1fr)' };

function Liste({ e, lignes, onglet }: { e: any; lignes: Ligne[]; onglet: Famille | 'tous' }) {
  const lg = useLg();
  const [tri, setTri] = useState<Tri>('rang');
  const [details, setDetails] = useState(false);
  const [ongletDetails, setOngletDetails] = useState<'etats' | 'suivi'>('etats');
  const [filtre, setFiltre] = useState('');
  const mots = normaliser(filtre.trim()).split(/\s+/).filter(Boolean);
  const rang = (l: Ligne): string | number =>
    tri === 'nom' ? l.x.client.nom.toLowerCase() : tri === 'suivi' ? (l.x.client.suivi_par || '~').toLowerCase() : tri === 'date' ? -+new Date(l.quand || 0) : l.famille === 'encours' ? +new Date(l.quand || 0) : 1e15 - +new Date(l.quand || 0);
  const filtres = lignes
    .filter((l) => onglet === 'tous' || l.famille === onglet)
    .filter((l) => {
      if (!mots.length) return true;
      const foin = normaliser([l.x.client.nom, l.x.client.contact, l.x.client.suivi_par, l.texte].filter(Boolean).join(' '));
      return mots.every((m: string) => foin.includes(m));
    })
    .sort((a, b) => {
      if (tri === 'rang' && a.famille !== b.famille) return a.famille === 'encours' ? -1 : 1;
      const ra = rang(a);
      const rb = rang(b);
      return ra < rb ? -1 : ra > rb ? 1 : a.x.client.nom.localeCompare(b.x.client.nom, 'fr');
    });
  const presentes = (['encours', 'fait'] as Famille[]).filter((x) => lignes.some((l) => l.famille === x));
  const parSuivi = new Map<string, number>();
  for (const l of lignes) parSuivi.set(l.x.client.suivi_par || 'Personne', (parSuivi.get(l.x.client.suivi_par || 'Personne') || 0) + 1);
  const lignesDetails =
    ongletDetails === 'etats'
      ? presentes.map((x) => ({ cle: x, libelle: SANTES[x].libelle, valeur: String(lignes.filter((l) => l.famille === x).length) }))
      : [...parSuivi.entries()].sort((a, b) => b[1] - a[1]).map(([qui, n]) => ({ cle: qui, libelle: qui, valeur: String(n) }));

  const rangee = (l: Ligne) => {
    const surClic = (ev: SourisReact) => {
      if ((ev.target as HTMLElement).closest('a,button')) return;
      naviguer(l.href);
    };
    const nom = (
      <Link href={l.href} className="min-w-0 truncate font-medium hover:underline">
        {l.x.client.nom}
      </Link>
    );
    const texte = (
      <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground text-xs" title={l.texte}>
        <Diamond {...I} className={cx('size-3 shrink-0', l.famille === 'fait' ? 'text-amber-500' : 'text-muted-foreground')} />
        <span className="truncate">{l.texte}</span>
      </span>
    );
    const sante = <Badge couleur={SANTES[l.famille].couleur}>{SANTES[l.famille].libelle}</Badge>;
    const date = (
      <span className="text-muted-foreground text-xs tabular-nums" title={l.famille === 'encours' ? depuis(l.quand) : undefined}>
        {l.quand ? jourBref(l.quand) : '—'}
      </span>
    );
    return (
      <div key={`${l.famille}-${l.id}`} role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer hover:bg-muted/50')} onClick={surClic}>
        {lg ? (
          <div className={TABLEAU_LIGNE} style={GRILLE_LISTE}>
            <div role="rowheader" className="flex min-w-0 flex-col gap-0.5">
              {nom}
              {l.texte ? texte : null}
            </div>
            <span role="cell">{sante}</span>
            <span role="cell">{date}</span>
            <span role="cell" className="min-w-0 truncate">
              {l.x.client.suivi_par || '—'}
            </span>
          </div>
        ) : (
          <div className={TABLEAU_PILE}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-0.5">
                {nom}
                {l.texte ? texte : null}
              </div>
              {sante}
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Date</span>
              {date}
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground text-xs">Suivi par</span>
              <span className="min-w-0 truncate">{l.x.client.suivi_par || '—'}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
      <Carte className={cx('min-w-0', details ? 'lg:col-span-2' : 'lg:col-span-3')}>
        <CarteEntete>
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              {`Clients de l'étape ${e.libelle}`}
              <Indice libelle="À propos : Clients de l'étape" texte="En cours : l'étape du moment du client. Fait : il l'a passée, avec ce qui le prouve. Une ligne ouvre la pièce de l'étape du client, ou sa fiche." />
            </CarteTitre>
            <span className="text-muted-foreground text-xs">{`${pluriel(filtres.length, 'client')}${filtres.length !== lignes.length ? ` sur ${lignes.length}` : ''}`}</span>
          </div>
          <Bouton
            variante={details ? 'secondary' : 'ghost'}
            taille="icon-sm"
            aria-label="Détails"
            title={details ? 'Fermer les détails' : 'Détails'}
            aria-pressed={details}
            aria-expanded={details}
            aria-controls={details ? 'etape-details' : undefined}
            onClick={() => setDetails((v) => !v)}
          >
            <PanelRight {...I} />
          </Bouton>
        </CarteEntete>
        <CarteContenu className="px-2">
          <div className="flex flex-wrap items-center gap-2 px-2 pb-3">
            <Recherche valeur={filtre} changer={setFiltre} libelle="Filtrer les clients" indication="Filtrer par client, contact ou suivi…" className="max-w-xs" />
            <Deroulant
              libelle="Options d'affichage"
              taille="default"
              declencheur={
                <>
                  <SlidersHorizontal {...I} data-icon="inline-start" />
                  {`Tri : ${TRIS.find((t) => t.cle === tri)?.libelle}`}
                </>
              }
              sections={[{ id: 'tri', titre: 'Tri', choix: 'unique', coches: [tri], elements: TRIS.map((t) => ({ id: t.cle, texte: t.libelle, faire: () => setTri(t.cle) })) }]}
            />
            {presentes.length ? (
              <span className="flex items-center gap-1">
                {presentes.map((x) => (
                  <Badge key={x} couleur={SANTES[x].couleur}>{`${lignes.filter((l) => l.famille === x).length} ${SANTES[x].libelle.toLowerCase()}`}</Badge>
                ))}
              </span>
            ) : null}
          </div>
          {filtres.length ? (
            <Tableau libelle={`Clients de l'étape ${e.libelle}`} grille={GRILLE_LISTE} colonnes={['Client', 'Santé', 'Date', 'Suivi par']}>
              {filtres.map(rangee)}
            </Tableau>
          ) : (
            <Vide icone={<ListFilter {...I} />} titre={lignes.length ? 'Aucun client ne correspond.' : "Aucun client à cette étape pour l'instant."} className="mx-2 mb-2">
              {lignes.length ? 'Essayez un autre mot, ou un autre onglet.' : "Les clients y arrivent depuis l'étape d'avant, ou à la main depuis leur fiche."}
            </Vide>
          )}
        </CarteContenu>
      </Carte>
      {details ? (
        <aside id="etape-details" aria-label="Détails" className="flex min-w-0 flex-col gap-4">
          <Carte>
            <CarteEntete>
              <CarteTitre>Détails</CarteTitre>
            </CarteEntete>
            <CarteContenu className="flex flex-col gap-2 px-2">
              <div className="px-2">
                <OngletsLigne
                  libelle="Détails"
                  actif={ongletDetails}
                  onglets={[
                    { cle: 'etats', libelle: 'Santé', faire: () => setOngletDetails('etats') },
                    { cle: 'suivi', libelle: 'Suivi par', faire: () => setOngletDetails('suivi') },
                  ]}
                />
              </div>
              <dl className={TABLEAU}>
                {lignesDetails.length ? (
                  lignesDetails.map((x) => (
                    <Propriete key={x.cle} libelle={x.libelle}>
                      <span className="tabular-nums">{x.valeur}</span>
                    </Propriete>
                  ))
                ) : (
                  <p className="px-3 py-2.5 text-muted-foreground text-sm">Aucun client à cette étape.</p>
                )}
              </dl>
            </CarteContenu>
          </Carte>
        </aside>
      ) : null}
    </div>
  );
}
