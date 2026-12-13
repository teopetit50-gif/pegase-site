/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la page d'une étape du parcours sur la première page de
   FILED (05/12/2026, Teo : « tu ne dois jamais inventer une page »).

   La page est components/espace2/filed/TableauFiled.tsx (branche
   principale de pegase-site), la page « Projects » de Linear : un
   tableau de bord (la page d'un projet) et une liste (le tableau des
   projets). Son gabarit (../lin/lin.css, ../lin/Lin.tsx,
   ../lin/icones.tsx) et sa feuille (./tableau-filed.css) sont recopiés
   tels quels, comme ses petites briques (IconeSante, IconeStatut,
   Losange). Seules les données changent : l'étape devient le projet, un
   client à cette étape devient un document.

     tableau de bord  le bloc (On vend, On livre) ; Aperçu · Clients ·
                      En cours · Fait ; tuile, étape, ce qui en sort et
                      les comptes ; Propriétés (en cours, passée, qui) ;
                      « À faire à cette étape » (ce qu'on y fait, puis
                      chaque client et ce qu'il reste à faire) ; les
                      clients en cours ; à droite Propriétés, Parcours
                      des clients (les 15 étapes) et Activité (les
                      clients qui l'ont passée, avec ce qui le prouve)
     liste            ?vue=clients : un client par ligne, en cours ou
                      fait, ce qu'il reste à faire ou ce qui est fait,
                      la date, qui suit ; filtre, tri, détails
   L'étape R2 garde, sous ses clients, les fiches démo de l'app
   (FicheDemo de src/ecrans/Parcours.jsx). Ici on lit et on ouvre, rien
   ne s'écrit (comme l'écran d'avant) : l'étape se change à la main
   depuis la fiche du client.
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from 'react';
import Link from '../lien';
import { ArrowRight, ExternalLink, ListFilter, PanelRight, SlidersHorizontal } from 'lucide-react';
import { CarteDroite, Choix, Menu, MenuActions, MenuOptions, type Option } from '../lin/Lin';
import { IconeCalendrier, IconeDiese, IconeGroupe, IconeStatutProjet, type EtatProjet } from '../lin/icones';
import '../lin/lin.css';
import './tableau-filed.css';
import { Icone } from '../../coquille/Icone.jsx';
import { useEtat } from '../../donnees/depot.js';
import { ecartJours, jourBref } from '../../lib/dates.js';
import { normaliser } from '../../lib/libelles.js';
import { BLOCS, ETAPES_PARCOURS, etapeParCle, etapesDeTous, ficheDemo, listeEtape } from '../../lib/parcours.js';
import { FicheDemo } from '../../ecrans/Parcours.jsx';

/* la santé d'un client sur la page de l'étape : en cours (l'étape du moment), ou fait (il l'a passée) */
export type Famille = 'encours' | 'fait';
export const SANTES: Record<Famille, { libelle: string; teinte: 'vert' | 'jaune' | 'rouge' | 'gris' }> = {
  encours: { libelle: 'En cours', teinte: 'gris' },
  fait: { libelle: 'Fait', teinte: 'vert' },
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

/* la santé d'un projet : un disque à 25 % et son signe, 16 px (repris de CASHD) */
export function IconeSante({ sante }: { sante: Famille }) {
  const t = SANTES[sante].teinte;
  if (t === 'gris')
    return (
      <svg className="lin-sante" data-teinte={t} viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1.6 1.6" />
      </svg>
    );
  return (
    <svg className="lin-sante" data-teinte={t} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.25" />
      {t === 'vert' ? <path d="M4.8 8.3 7 10.4l4.2-4.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {t === 'jaune' ? <path d="M5 10.8 7.4 8.3l1.6 1.4L11.2 6M9 6h2.2v2.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {t === 'rouge' ? <path d="M5 5.6 7.4 8l1.6-1.4 2.2 3.6M9 10.2h2.2V8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
}

/* la santé d'un client, en hexagone de projet (pastilles, cartes, menus) ; le cercle de
   santé reste là où Linear met la santé : la ligne d'auteur et la colonne Santé */
const ETAT_PROJET: Record<Famille, EtatProjet> = { encours: 'en-cours', fait: 'fait' };
export function IconeStatut({ sante }: { sante: Famille }) {
  return <IconeStatutProjet etat={ETAT_PROJET[sante]} titre={SANTES[sante].libelle} />;
}

/* le losange d'un jalon : contour seul, jaune une fois l'étape atteinte */
export function Losange({ atteint }: { atteint: boolean }) {
  return (
    <svg className="lin-losange" data-atteint={atteint ? '' : undefined} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1.8 12.9 8 8 14.2 3.1 8z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeOpacity={atteint ? 0.4 : 1} />
    </svg>
  );
}

type Ligne = { id: string; x: any; famille: Famille; quand: string | null; texte: string; href: string };
type Tri = 'rang' | 'date' | 'nom' | 'suivi';

export function EtapeEquipe({ route }: { route: any }) {
  const etat: any = useEtat();
  const e: any = etapeParCle(route.cle);
  const [tri, setTri] = useState<Tri>('rang');
  const [details, setDetails] = useState(false);
  const [ongletDetails, setOngletDetails] = useState<'etats' | 'suivi'>('etats');
  const [filtre, setFiltre] = useState('');

  const tous = useMemo(() => etapesDeTous(etat), [etat]);
  const { enCours, faits } = useMemo(() => listeEtape(tous, e.cle), [tous, e.cle]);
  /* combien de clients sont à chaque étape en ce moment : les jalons du parcours */
  const enCoursPar = useMemo(() => {
    const m: Record<string, number> = {};
    for (const x of tous.values() as any) m[x.cle] = (m[x.cle] || 0) + 1;
    return m;
  }, [tous]);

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
  const suiveurs = useMemo(() => {
    const m = new Map<string, number>();
    for (const x of enCours as any[]) {
      const qui = x.client.suivi_par || 'Personne';
      m.set(qui, (m.get(qui) || 0) + 1);
    }
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [enCours]);
  const plusAncien = enCoursTries.find((x: any) => x.depuis) || null;
  const optionsEnCours: Option[] = [
    ...enCoursTries.map(
      (x: any): Option => ({
        cle: x.client.id,
        libelle: x.client.nom,
        meta: [x.faire, depuis(x.depuis)].filter(Boolean).join(' · '),
        icone: <IconeStatut sante="encours" />,
        href: versEnCours(x),
      }),
    ),
    { cle: 'liste', libelle: 'Seulement les clients en cours', icone: <ListFilter width={16} height={16} />, href: `${LISTE}&etat=encours` },
  ];
  const optionsFaits: Option[] = [
    ...faitsTries.map(
      (x: any): Option => ({
        cle: x.client.id,
        libelle: x.client.nom,
        meta: x.trace.texte,
        icone: <IconeStatut sante="fait" />,
        href: versFait(x),
      }),
    ),
    { cle: 'liste', libelle: "Seulement les clients qui l'ont passée", icone: <ListFilter width={16} height={16} />, href: `${LISTE}&etat=fait` },
  ];
  const optionsQui: Option[] = [
    ...suiveurs.map(([qui, n]): Option => ({ cle: qui, libelle: qui, meta: pluriel(n, 'client'), icone: <IconeGroupe />, href: LISTE })),
    { cle: 'liste', libelle: 'Voir les clients de cette étape', icone: <ListFilter width={16} height={16} />, href: LISTE },
  ];
  const resume = `Ce qui en sort : ${e.sort} ${
    enCours.length ? `${pluriel(enCours.length, 'client')} ${enCours.length > 1 ? 'en sont' : 'en est'} là` : "Aucun client n'en est là"
  }${avecFaits ? (faits.length ? `, ${faits.length} l'${faits.length > 1 ? 'ont' : 'a'} passée.` : ", personne ne l'a encore passée.") : '.'}`;

  if (route.vue !== 'clients') {
    return (
      <div className="lin">
        <h1 className="v2-sr">{e.libelle}</h1>
        <header className="lin-tete">
          <span className="lin-tete-titre">{blocNom}</span>
        </header>
        <div className="lin-outils">
          <nav className="lin-onglets" aria-label="Vues de l'étape">
            <span className="v2-btn v2-btn--petit" data-actif="" aria-current="page">
              Aperçu
            </span>
            <Link href={LISTE} className="v2-btn v2-btn--petit">
              Clients
            </Link>
            {enCours.length ? (
              <Link href={`${LISTE}&etat=encours`} className="v2-btn v2-btn--petit">
                En cours
              </Link>
            ) : null}
            {faitsTries.length ? (
              <Link href={`${LISTE}&etat=fait`} className="v2-btn v2-btn--petit">
                Fait
              </Link>
            ) : null}
          </nav>
        </div>

        <div className="lin-projet">
          <article className="lin-projet-texte">
            <span
              className="lin-tuile"
              style={{
                background: 'color-mix(in srgb, var(--ef-foreground) 18%, transparent)',
                color: 'var(--ef-foreground)',
              }}
            >
              <Icone nom={e.icone} taille={24} />
            </span>
            <h2 className="lin-projet-h1">{e.libelle}</h2>
            <p className="lin-projet-resume">{resume}</p>
            <div className="lin-projet-ligne">
              <span className="lin-projet-etiquette">Propriétés</span>
              <MenuOptions
                raccourci="s"
                titre="Clients en cours…"
                teinte={SANTES.encours.teinte}
                declencheur={
                  <>
                    <IconeStatut sante="encours" />
                    {enCours.length ? `${pluriel(enCours.length, 'client')} en cours` : 'Aucun client en cours'}
                  </>
                }
                options={optionsEnCours}
                largeur={360}
              />
              {avecFaits ? (
                <MenuOptions
                  raccourci="v"
                  titre="Clients qui l'ont passée…"
                  declencheur={
                    <>
                      <Losange atteint={faits.length > 0} />
                      {faits.length ? `${pluriel(faits.length, 'client')} l'${faits.length > 1 ? 'ont' : 'a'} passée` : "Personne ne l'a passée"}
                    </>
                  }
                  options={optionsFaits}
                  largeur={360}
                />
              ) : null}
              <MenuOptions
                raccourci="e"
                titre="Qui s'en charge…"
                declencheur={
                  <>
                    <IconeGroupe />
                    <span className="eq-lin-texte" title={e.qui}>
                      {e.qui}
                    </span>
                  </>
                }
                options={optionsQui}
                largeur={300}
              />
            </div>

            <details className="lin-maj" open aria-label="À faire à cette étape">
              <summary className="lin-maj-tete">
                <span className="lin-maj-titre">
                  À faire à cette étape
                  <svg className="lin-maj-fleche" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M5.2 6.4h5.6L8 9.6z" fill="currentColor" />
                  </svg>
                </span>
                <Link href={`${LISTE}&etat=encours`} className="lin-maj-lien">
                  <ExternalLink width={14} height={14} aria-hidden="true" /> En cours
                </Link>
              </summary>
              <p className="lin-maj-auteur">
                <IconeSante sante={enCours.length ? 'encours' : 'fait'} />
                <span data-teinte={SANTES[enCours.length ? 'encours' : 'fait'].teinte}>{enCours.length ? `${pluriel(enCours.length, 'client')} en cours` : 'Personne en cours'}</span>
                <span className="lin-avatar-auteur" aria-hidden="true">
                  <Icone nom={e.icone} taille={11} />
                </span>
                <span className="lin-maj-gris">{blocNom}</span>
                <span className="lin-maj-gris">{`étape ${e.n} sur ${ETAPES_PARCOURS.length}`}</span>
              </p>
              <p className="lin-maj-texte">{e.quoi}</p>
              {enCoursTries.length ? (
                <dl className="lin-maj-citation">
                  {enCoursTries.slice(0, 5).map((x: any) => (
                    <div key={x.client.id}>
                      <dt>{x.client.nom}</dt>
                      <dd>{[x.faire, x.manuelle && 'étape choisie à la main', depuis(x.depuis)].filter(Boolean).join(' · ')}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </details>

            <h3 className="lin-projet-h2">Clients en cours, du plus ancien au plus récent</h3>
            {enCoursTries.length ? (
              <ul className="lin-projet-liste">
                {enCoursTries.slice(0, 8).map((x: any) => (
                  <li key={x.client.id}>
                    <Link href={versEnCours(x)} className="lin-projet-lien">
                      <IconeStatut sante="encours" />
                      <span>{x.client.nom}</span>
                      <span className="lin-meta">{[x.client.suivi_par && `suivi par ${x.client.suivi_par}`, depuis(x.depuis)].filter(Boolean).join(' · ')}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="lin-maj-texte lin-maj-gris">Aucun client à cette étape.</p>
            )}
            {fiches.length ? (
              <div className="eq-lin-habille">
                {fiches.map((x: any) => (
                  <FicheDemo key={x.client.id} x={x} />
                ))}
              </div>
            ) : null}
            <Link href={LISTE} className="lin-voir-tout">
              Voir tous les clients <ArrowRight width={14} height={14} aria-hidden="true" />
            </Link>
          </article>

          <aside className="lin-cartes-droite" aria-label="Les chiffres">
            {/* l'ordre des cartes de Linear : Properties, Milestones, Activity */}
            <CarteDroite titre="Propriétés">
              <dl className="lin-props">
                <div>
                  <dt>Bloc</dt>
                  <dd>
                    <MenuOptions
                      plat
                      titre="Les étapes de ce bloc…"
                      declencheur={
                        <>
                          <IconeDiese />
                          {blocNom}
                        </>
                      }
                      options={ETAPES_PARCOURS.filter((x: any) => x.bloc === e.bloc).map(
                        (x: any): Option => ({ cle: x.cle, libelle: x.libelle, meta: pluriel(enCoursPar[x.cle] || 0, 'client'), icone: <Losange atteint={(enCoursPar[x.cle] || 0) > 0} />, coche: x.cle === e.cle, href: `/etapes/${x.cle}` }),
                      )}
                      largeur={300}
                    />
                  </dd>
                </div>
                <div>
                  <dt>En cours</dt>
                  <dd>
                    <MenuOptions
                      plat
                      titre="Clients en cours…"
                      declencheur={
                        <>
                          <IconeStatut sante="encours" />
                          {enCours.length}
                        </>
                      }
                      options={optionsEnCours}
                      largeur={360}
                    />
                  </dd>
                </div>
                {avecFaits ? (
                  <div>
                    <dt>Passée</dt>
                    <dd>
                      <MenuOptions
                        plat
                        titre="Clients qui l'ont passée…"
                        declencheur={
                          <>
                            <IconeStatut sante="fait" />
                            {faits.length}
                          </>
                        }
                        options={optionsFaits}
                        largeur={360}
                      />
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt>Qui</dt>
                  <dd>
                    <MenuOptions
                      plat
                      titre="Qui s'en charge…"
                      declencheur={
                        <>
                          <IconeGroupe />
                          <span className="eq-lin-texte" title={e.qui}>
                            {e.qui}
                          </span>
                        </>
                      }
                      options={optionsQui}
                      largeur={300}
                    />
                  </dd>
                </div>
                <div>
                  <dt>Plus ancien</dt>
                  <dd className={plusAncien ? undefined : 'lin-props-vide'}>
                    <MenuOptions
                      plat
                      titre="En cours depuis…"
                      declencheur={
                        <>
                          <IconeCalendrier />
                          {plusAncien ? jourBref(plusAncien.depuis) : 'Aucun'}
                        </>
                      }
                      options={optionsEnCours}
                      largeur={360}
                    />
                  </dd>
                </div>
              </dl>
            </CarteDroite>

            <CarteDroite titre="Parcours des clients">
              <ul className="lin-jalons">
                {ETAPES_PARCOURS.map((x: any) => {
                  const n = enCoursPar[x.cle] || 0;
                  return (
                    <li key={x.cle}>
                      <Losange atteint={n > 0} />
                      <span className="lin-jalon-nom">{x.libelle}</span>
                      <span className="lin-meta">{pluriel(n, 'client')}</span>
                      <MenuActions
                        titre={`${x.libelle}…`}
                        options={[
                          { cle: 'etape', libelle: 'Ouvrir cette étape', icone: <ArrowRight width={16} height={16} />, href: `/etapes/${x.cle}` },
                          { cle: 'clients', libelle: 'Voir ces clients dans la liste', icone: <ListFilter width={16} height={16} />, href: `/etapes/${x.cle}?vue=clients&etat=encours` },
                        ]}
                      />
                    </li>
                  );
                })}
              </ul>
            </CarteDroite>

            {avecFaits ? (
              <CarteDroite
                titre="Activité"
                action={
                  <Link href={`${LISTE}&etat=fait`} className="lin-carte-lien">
                    Tout voir
                  </Link>
                }
              >
                {faitsTries.length ? (
                  <ul className="lin-activite">
                    {faitsTries.slice(0, 5).map((x: any) => (
                      <li key={x.client.id}>
                        <Losange atteint />
                        <span>
                          <b>{x.client.nom}</b> · {x.trace.texte}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="lin-activite-vide">Aucun client n&apos;a encore passé cette étape.</p>
                )}
              </CarteDroite>
            ) : null}
          </aside>
        </div>
      </div>
    );
  }

  /* ——— la liste : le tableau des projets (« Voir tous les clients ») ——— */
  const onglet: Famille | 'tous' = route.etat || 'tous';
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
  const ongletLien = (x: Famille | 'tous') => `${LISTE}${x === 'tous' ? '' : `&etat=${x}`}`;
  const parSuivi = new Map<string, number>();
  for (const l of lignes) parSuivi.set(l.x.client.suivi_par || 'Personne', (parSuivi.get(l.x.client.suivi_par || 'Personne') || 0) + 1);
  const lignesDetails =
    ongletDetails === 'etats'
      ? presentes.map((x) => ({ cle: x, libelle: SANTES[x].libelle, valeur: String(lignes.filter((l) => l.famille === x).length) }))
      : [...parSuivi.entries()].sort((a, b) => b[1] - a[1]).map(([qui, n]) => ({ cle: qui, libelle: qui, valeur: String(n) }));

  return (
    <div className="lin">
      <h1 className="v2-sr">{e.libelle}</h1>
      <header className="lin-tete">
        <nav className="lin-fil" aria-label="Fil d'Ariane">
          <Link href={BASE} className="lin-fil-equipe">
            {e.libelle}
          </Link>
          <span className="lin-fil-sep" aria-hidden="true">
            ›
          </span>
          <span className="lin-fil-ici" aria-current="page">
            Clients
          </span>
        </nav>
      </header>

      <div className="lin-outils">
        <nav className="lin-onglets" aria-label="Santé">
          <Link href={ongletLien('tous')} className="v2-btn v2-btn--petit" data-actif={onglet === 'tous' ? '' : undefined} aria-current={onglet === 'tous' ? 'page' : undefined}>
            Tous les clients
          </Link>
          {presentes.map((x) => (
            <Link key={x} href={ongletLien(x)} className="v2-btn v2-btn--petit" data-actif={onglet === x ? '' : undefined} aria-current={onglet === x ? 'page' : undefined}>
              {SANTES[x].libelle}
            </Link>
          ))}
        </nav>
        <div className="lin-outils-droite">
          <Menu
            largeur={260}
            bouton={(ouvert, basculer) => (
              <button type="button" className="v2-btn v2-btn--petit v2-btn--icone" aria-label="Filtrer" title="Filtrer" aria-expanded={ouvert} aria-pressed={!!filtre} onClick={basculer}>
                <ListFilter width={14} height={14} aria-hidden="true" />
              </button>
            )}
          >
            {(fermer) => (
              <input
                className="lin-menu-champ"
                autoFocus
                placeholder="Filtrer par client, contact ou suivi…"
                aria-label="Filtrer les clients"
                value={filtre}
                onChange={(ev) => setFiltre(ev.target.value)}
                onKeyDown={(ev) => ev.key === 'Enter' && fermer()}
              />
            )}
          </Menu>
          <Menu
            bouton={(ouvert, basculer) => (
              <button type="button" className="v2-btn v2-btn--petit v2-btn--icone" aria-label="Options d'affichage" title="Options d'affichage" aria-expanded={ouvert} onClick={basculer}>
                <SlidersHorizontal width={14} height={14} aria-hidden="true" />
              </button>
            )}
          >
            {() => (
              <div className="lin-menu-section">
                <label className="lin-reglage">
                  Tri
                  <Choix<Tri>
                    libelle="Tri"
                    valeur={tri}
                    onChange={setTri}
                    options={[
                      { cle: 'rang', libelle: "En cours d'abord" },
                      { cle: 'date', libelle: 'Date' },
                      { cle: 'nom', libelle: 'Client' },
                      { cle: 'suivi', libelle: 'Suivi par' },
                    ]}
                  />
                </label>
              </div>
            )}
          </Menu>
          <button type="button" className="v2-btn v2-btn--petit v2-btn--icone" aria-label="Détails" title="Détails" aria-pressed={details} onClick={() => setDetails((v) => !v)}>
            <PanelRight width={14} height={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="lin-corps" data-details={details ? '' : undefined}>
        <div className="lin-liste">
          <div className="lin-table eq-lin-table-etape" role="table" aria-label={`Clients de l'étape ${e.libelle}`}>
            <div className="lin-table-tete" role="row">
              <span role="columnheader" aria-hidden="true" />
              <span role="columnheader">Client</span>
              <span role="columnheader">Santé</span>
              <span role="columnheader">Date</span>
              <span role="columnheader">Suivi par</span>
            </div>
            {filtres.length === 0 ? (
              <p className="lin-vide">{lignes.length ? 'Aucun client ne correspond.' : "Aucun client à cette étape pour l'instant."}</p>
            ) : (
              filtres.map((l) => (
                <Link key={`${l.famille}-${l.id}`} href={l.href} className="lin-table-ligne" role="row">
                  <span className="lin-case" aria-hidden="true" />
                  <span className="lin-table-nom" role="cell">
                    <IconeStatut sante={l.famille} />
                    <span className="lin-table-titre">{l.x.client.nom}</span>
                    <span className="lin-jalon-puce" title={l.texte}>
                      <Losange atteint={l.famille === 'fait'} />
                      {l.texte}
                    </span>
                  </span>
                  <span className="lin-table-sante" role="cell" data-teinte={SANTES[l.famille].teinte}>
                    <IconeSante sante={l.famille} />
                    <span>{SANTES[l.famille].libelle}</span>
                  </span>
                  <span role="cell" className="lin-table-date" title={l.famille === 'encours' ? depuis(l.quand) : undefined}>
                    <IconeCalendrier />
                    {l.quand ? jourBref(l.quand) : '—'}
                  </span>
                  <span role="cell" className="lin-table-statut">
                    {l.x.client.suivi_par || '—'}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>

        {details ? (
          <aside className="lin-details" aria-label="Détails">
            <div className="lin-details-onglets" role="tablist">
              {(
                [
                  ['etats', 'Santé'],
                  ['suivi', 'Suivi par'],
                ] as const
              ).map(([cle, lib]) => (
                <button key={cle} type="button" role="tab" className="lin-details-onglet" aria-selected={ongletDetails === cle} onClick={() => setOngletDetails(cle)}>
                  {lib}
                </button>
              ))}
            </div>
            <ul className="lin-details-lignes">
              {lignesDetails.length ? (
                lignesDetails.map((x) => (
                  <li key={x.cle}>
                    <span>{x.libelle}</span>
                    <span className="lin-details-valeur">{x.valeur}</span>
                  </li>
                ))
              ) : (
                <li>
                  <span>Aucun client à cette étape.</span>
                </li>
              )}
            </ul>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
