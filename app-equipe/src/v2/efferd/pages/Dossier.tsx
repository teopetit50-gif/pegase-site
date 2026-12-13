/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Documents › un Claude Doc (#/documents/<cle>), 13/12/2026.

   Deuxième version, le soir même. La première rangeait le Doc en fiche
   (aperçu chiffré, cartes, lignes de tableau coupées qui s'ouvraient sur le
   côté) ; Teo : « j'aime pas la manière dont c'est présenté dans l'app, je
   veux que ce soit la même police que l'artefact et la même chose ». Puis,
   à la question posée : « comme l'artefact, par parties » : mêmes titres,
   tableaux entiers avec toutes les colonnes et tout le texte, mais une
   partie à la fois pour ne pas défiler.

   Donc, ici :
     · les onglets du Doc, sous leur nom et dans leur ordre, dans une liste à
       gauche comme dans l'artefact ; sous l'onglet ouvert, ses parties ;
     · un onglet s'ouvre sur son titre, son introduction et la liste de ses
       parties ; une partie (un titre de niveau 2 du Doc) = une page ;
     · le texte et les tableaux tels que le Doc les montre : rien n'est
       résumé, coupé ni regroupé ; le dessin est celui du Doc
       (./doc-claude.css, mesuré sur l'artefact) ;
     · en haut et en bas, la partie d'avant et la partie d'après.

   Le texte n'est pas dans le dépôt (il cite des prospects) : c'est un
   fichier <cle>.json rangé avec les PDF dans « Omega - documents/App Omega
   Équipe/ », copié à la construction (build.mjs) et nommé par la colonne
   dossier du document (base/040_documents_dossier.sql). Il sort des onglets
   du Doc par le script rangé à côté des copies (« 2026-12-13 appliquer les
   lecons des videos/dossier-app/v2/convertir.py »). La page ne fait que
   lire : les réponses s'écrivent dans le Doc (« Ouvrir le Doc »).

   L'adresse (19/12/2026, trois niveaux, voir ./DocCadre.tsx) : sans rien,
   l'accueil du document ; ?partie=N, l'onglet N (0 = le premier) ; &vue=K,
   sa partie K sur la page de l'onglet.
   ══════════════════════════════════════════════════════════════════════ */

import { Fragment, createContext, useContext, useMemo, useState } from 'react';
import { Calendar, ChevronRight, ExternalLink, FileText } from 'lucide-react';
import Link from '../../lien';
import { Badge } from '../ui';
import { Tuile, type TeinteTuile } from '../verre-ui';
import { Feuille, I, Page, Section, Vide } from '../blocs';
import { CadreDoc, CartesSections, ChiffresDoc, EtatSection, type SectionDoc } from './DocCadre';
import { BoutonA } from './Fiche';
import './doc-claude.css';

type Table = {
  t: 'table';
  colonnes: string[];
  largeurs?: (number | null)[];
  lignes: string[][];
};
type Bloc = { t: 'p'; x: string } | { t: 'ul' | 'ol'; items: string[] } | Table;
type Groupe = { titre: string | null; blocs: Bloc[] };
type Vue = { titre: string; groupes: Groupe[] };
type Onglet = {
  id: string;
  onglet: string;
  titre: string;
  avant?: Bloc[];
  intro?: Bloc[];
  vues: Vue[];
};
export type Dossier = { version: 2; titre: string; pages: Onglet[] };

/** Un dossier lu dans son fichier : le bon format, ou rien. */
export const estDossier = (d: unknown): d is Dossier => !!d && typeof d === 'object' && (d as Dossier).version === 2 && Array.isArray((d as Dossier).pages) && (d as Dossier).pages.length > 0;

/* ——— le texte du Doc : le gras (**…**), l'italique (*…*), le code (`…`) et ses pastilles ([[date|…]],
   [[personne|…]], [[onglet:<id>|…]]) ——— */
const VersOnglet = createContext<(id: string) => string | null>(() => null);
const MARQUE = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`|\[\[[^\]|]+\|[^\]]+\]\])/g;
function Marques({ t }: { t: string }) {
  const versOnglet = useContext(VersOnglet);
  return (
    <>
      {t.split(MARQUE).map((m, i) => {
        if (m.length > 4 && m.startsWith('**') && m.endsWith('**'))
          return (
            <strong key={i}>
              <Marques t={m.slice(2, -2)} />
            </strong>
          );
        if (m.length > 2 && m.startsWith('`') && m.endsWith('`')) return <code key={i}>{m.slice(1, -1)}</code>;
        if (m.startsWith('[[') && m.endsWith(']]')) {
          const coupe = m.indexOf('|');
          const genre = m.slice(2, coupe);
          const texte = m.slice(coupe + 1, -2);
          const href = genre.startsWith('onglet:') ? versOnglet(genre.slice(7)) : null;
          return href ? (
            <Link key={i} href={href} className="dc-pastille">
              <FileText {...I} />
              {texte}
            </Link>
          ) : (
            <span key={i} className="dc-pastille">
              {genre === 'date' ? <Calendar {...I} /> : null}
              {texte}
            </span>
          );
        }
        if (m.length > 2 && m.startsWith('*') && m.endsWith('*'))
          return (
            <em key={i}>
              <Marques t={m.slice(1, -1)} />
            </em>
          );
        return <Fragment key={i}>{m}</Fragment>;
      })}
    </>
  );
}
const sansMarques = (t: string) => t.replace(/\[\[[^\]|]+\|([^\]]+)\]\]/g, '$1').replace(/[*`]/g, '');
/** Un paragraphe fait seulement de pastilles : la ligne « date · auteur » sous le titre du Doc. */
const estMeta = (t: string) => t.includes('[[') && !t.replace(/\[\[[^\]]+\]\]/g, '').replace(/[·\s]/g, '');

/* ——— une case de tableau : ses paragraphes, et ses puces quand elle en a ——— */
function Case({ t }: { t: string }) {
  const morceaux: { puces: boolean; lignes: string[] }[] = [];
  for (const l of t.split('\n')) {
    const puce = l.startsWith('• ');
    const dernier = morceaux[morceaux.length - 1];
    if (puce && dernier?.puces) dernier.lignes.push(l.slice(2));
    else morceaux.push({ puces: puce, lignes: [puce ? l.slice(2) : l] });
  }
  return (
    <>
      {morceaux.map((m, i) =>
        m.puces ? (
          <ul key={i}>
            {m.lignes.map((l, j) => (
              <li key={j}>
                <Marques t={l} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Marques t={m.lignes[0]} />
          </p>
        ),
      )}
    </>
  );
}

/* ——— un tableau du Doc, en cartes (19/12/2026, Teo : « beaucoup trop de lignes et de texte ») ———
   Chaque ligne devient une petite carte : son numéro, son titre (la première colonne longue, ou sa phrase en gras), une
   phrase de la colonne suivante coupée à deux lignes, les colonnes courtes en pastilles (quand, qui, créneau) et, quand
   le tableau a une colonne de réponse, son état : « Répondu » ou « Sans réponse » (gris : une case vide reste ouverte, ce n’est pas un retard). Un clic ouvre la ligne entière sur le
   côté, toutes ses colonnes, avec la ligne d'avant et celle d'après. Rien n'est retiré du texte : il est rangé. */
type LigneOuverte = { cle: string; bloc: Table; i: number };
const OuvrirLigne = createContext<{
  ouverte: LigneOuverte | null;
  ouvrir: (bloc: Table, i: number) => void;
}>({ ouverte: null, ouvrir: () => {} });

const estNumero = (nom: string) => /^n°$/i.test(nom.trim());
const estReponse = (nom: string) => /réponse/i.test(nom);

/** Le rôle de chaque colonne : numéro, titre, phrase, pastilles, réponse. */
function rolesDe(bloc: Table) {
  const long = (k: number) => {
    const t = bloc.lignes.map((r) => sansMarques(r[k] || ''));
    return t.reduce((n, x) => n + x.length, 0) / Math.max(1, t.length);
  };
  const max = (k: number) => Math.max(0, ...bloc.lignes.map((r) => sansMarques(r[k] || '').length));
  const ks = bloc.colonnes.map((_, k) => k);
  const numero = ks.find((k) => estNumero(bloc.colonnes[k])) ?? -1;
  const reponse = ks.find((k) => estReponse(bloc.colonnes[k])) ?? -1;
  const libres = ks.filter((k) => k !== numero && k !== reponse);
  const titre = libres.find((k) => long(k) > 14) ?? libres[0] ?? 0;
  const pastilles = libres.filter((k) => k !== titre && max(k) <= 36).slice(0, 3);
  const phrase = libres.find((k) => k !== titre && !pastilles.includes(k)) ?? -1;
  return { numero, reponse, titre, phrase, pastilles };
}

/** Le titre d'une carte : la phrase en gras qui ouvre la case, sinon la case entière (coupée par le dessin). */
function titreDe(t: string) {
  const gras = /^\*\*([^*]+)\*\*/.exec(t.trim());
  return sansMarques(gras ? gras[1] : t.split('\n')[0]).replace(/[.:]\s*$/, '');
}
/** La phrase d'une carte : la case sans sa phrase en gras d'ouverture, en une ligne. */
function phraseDe(t: string, titreEnGras: boolean) {
  const sans = titreEnGras ? t.trim().replace(/^\*\*[^*]+\*\*\s*/, '') : t;
  return sansMarques(sans)
    .replace(/\n•\s*/g, ' · ')
    .replace(/\s*\n\s*/g, ' ');
}

function Tableau({ bloc }: { bloc: Table }) {
  const { ouverte, ouvrir } = useContext(OuvrirLigne);
  const r = useMemo(() => rolesDe(bloc), [bloc]);
  return (
    <ul className="vr-cartes-doc" aria-label={bloc.colonnes.join(', ')}>
      {bloc.lignes.map((l, i) => {
        const caseTitre = l[r.titre] || '';
        const enGras = /^\*\*[^*]+\*\*/.test(caseTitre.trim());
        const phrase = r.phrase >= 0 ? phraseDe(l[r.phrase] || '', false) : enGras ? phraseDe(caseTitre, true) : '';
        const repondu = r.reponse >= 0 ? !!(l[r.reponse] || '').trim() : null;
        const num = r.numero >= 0 && (l[r.numero] || '').trim() ? sansMarques(l[r.numero]).trim() : String(i + 1);
        return (
          <li key={i}>
            <button type="button" className="vr-carte-doc" data-actif={ouverte?.bloc === bloc && ouverte.i === i ? '' : undefined} onClick={() => ouvrir(bloc, i)}>
              <Tuile teinte={repondu ? 'vert' : repondu === false ? 'bleu' : TEINTES[i % TEINTES.length]} texte={num.length <= 3 ? num : String(i + 1)} />
              <span className="vr-carte-doc-corps">
                <span className="vr-carte-doc-titre">{titreDe(caseTitre) || '—'}</span>
                {phrase ? <span className="vr-carte-doc-phrase">{phrase}</span> : null}
                {r.pastilles.some((k) => (l[k] || '').trim()) || repondu !== null ? (
                  <span className="vr-carte-doc-pied">
                    {repondu !== null ? <Badge couleur={repondu ? 'emeraude' : 'neutre'}>{repondu ? 'Répondu' : 'Sans réponse'}</Badge> : null}
                    {r.pastilles.map((k) =>
                      (l[k] || '').trim() ? (
                        <span key={k} className="vr-carte-doc-pastille" title={bloc.colonnes[k]}>
                          {sansMarques(l[k]).split('\n')[0]}
                        </span>
                      ) : null,
                    )}
                  </span>
                ) : null}
              </span>
              <ChevronRight {...I} className="vr-carte-doc-fleche" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** La ligne ouverte, entière, sur le côté. */
function DetailLigne({ ouverte, fermer, ouvrir, source }: { ouverte: LigneOuverte; fermer: () => void; ouvrir: (bloc: Table, i: number) => void; source?: string | null }) {
  const { bloc, i } = ouverte;
  const l = bloc.lignes[i];
  const r = rolesDe(bloc);
  const repondu = r.reponse >= 0 ? !!(l[r.reponse] || '').trim() : null;
  return (
    <Feuille
      libelle={`Ligne ${i + 1} : ${titreDe(l[r.titre] || '')}`}
      large
      marque={repondu !== null ? <Badge couleur={repondu ? 'emeraude' : 'neutre'}>{repondu ? 'Répondu' : 'Sans réponse'}</Badge> : undefined}
      titre={titreDe(l[r.titre] || '') || `Ligne ${i + 1}`}
      position={`${i + 1} sur ${bloc.lignes.length}`}
      precedente={i > 0 ? () => ouvrir(bloc, i - 1) : null}
      suivante={i < bloc.lignes.length - 1 ? () => ouvrir(bloc, i + 1) : null}
      fermer={fermer}
      pied={
        source ? (
          <BoutonA href={source} taille="xs" nouvelOnglet titre="Les réponses s’écrivent dans le Doc">
            <ExternalLink {...I} data-icon="inline-start" />
            {repondu === false ? 'Répondre dans le Doc' : 'Ouvrir le Doc'}
          </BoutonA>
        ) : undefined
      }
    >
      {bloc.colonnes.map((c, k) =>
        k === r.numero ? null : (
          <Section key={k} titre={c}>
            <div className="vr-detail-doc">{(l[k] || '').trim() ? <Case t={l[k]} /> : <p className="text-muted-foreground">{estReponse(c) ? 'Pas encore de réponse.' : '—'}</p>}</div>
          </Section>
        ),
      )}
    </Feuille>
  );
}

function Blocs({ blocs }: { blocs: Bloc[] }) {
  return (
    <>
      {blocs.map((b, j) => {
        if (b.t === 'p')
          return (
            <p key={j} className={estMeta(b.x) ? 'dc-meta' : undefined}>
              <Marques t={b.x} />
            </p>
          );
        if (b.t === 'table') return <Tableau key={j} bloc={b} />;
        const Liste = b.t === 'ol' ? 'ol' : 'ul';
        return (
          <Liste key={j} className="dc-liste">
            {b.items.map((x, i) => (
              <li key={i}>
                <Marques t={x} />
              </li>
            ))}
          </Liste>
        );
      })}
    </>
  );
}

const TEINTES: TeinteTuile[] = ['bleu', 'violet', 'orange', 'vert', 'rouge', 'noir'];

/* ——— les chiffres d'une sous-section et d'une section : ses lignes de tableau, celles qui attendent une réponse ——— */
function chiffresVue(v: Vue) {
  let lignes = 0;
  let aRepondre: number | null = null;
  for (const b of v.groupes.flatMap((g) => g.blocs)) {
    if (b.t !== 'table') continue;
    lignes += b.lignes.length;
    const k = b.colonnes.findIndex(estReponse);
    if (k >= 0) aRepondre = (aRepondre ?? 0) + b.lignes.filter((l) => !(l[k] || '').trim()).length;
  }
  return { lignes, aRepondre };
}
function chiffresOnglet(o: Onglet) {
  return o.vues
    .map(chiffresVue)
    .reduce<{ lignes: number; aRepondre: number | null }>((t, c) => ({ lignes: t.lignes + c.lignes, aRepondre: c.aRepondre === null ? t.aRepondre : (t.aRepondre ?? 0) + c.aRepondre }), {
      lignes: 0,
      aRepondre: null,
    });
}
const pluriel = (n: number, mot: string) => `${n.toLocaleString('fr-FR')} ${mot}${n > 1 ? 's' : ''}`;
/** Le titre d'une sous-section sans le numéro que le Doc lui donne (la page le remet, le même pour toutes). */
const sansNumero = (t: string) => t.replace(/^\d+\.\s*/, '');

type Props = {
  doc: { cle: string; titre: string; source_url?: string | null };
  dossier: Dossier;
  partie: number | null;
  vue: string | null;
  /* gardés pour l'appelant (./Documents.tsx) : la première version s'en servait */
  groupe?: string | null;
  ligne?: string | null;
};

/* 19/12/2026 (Teo : « c'est encore trop mal organisé, il faut des sections, trouve une méthode ») : le dossier suit les
   trois niveaux du cadre commun (./DocCadre.tsx). Un onglet du Doc = une section ; ses parties = ses sous-sections, toutes
   sur la page de la section, chacune dans sa carte sous son titre ; les tableaux en cartes qui s'ouvrent à droite.
   L'adresse : sans rien, l'accueil du document ; ?partie=N, l'onglet N (0 = le premier) ; &vue=K, sa sous-section K. */
export function DossierEfferd({ doc, dossier, partie, vue }: Props) {
  const pages = dossier.pages;
  const base = `/documents/${doc.cle}`;
  const ici = partie !== null && partie >= 0 && partie < pages.length ? partie : null;
  const page = ici === null ? null : pages[ici];
  const kVue = page && /^\d{1,3}$/.test(vue || '') && Number(vue) >= 1 && Number(vue) <= page.vues.length ? Number(vue) : 0;

  const { lien, versOnglet, sections, total } = useMemo(() => {
    const lien = (n: number | null) => (n === null ? base : `${base}?partie=${n}`);
    const versOnglet = (id: string) => {
      const n = pages.findIndex((p) => p.id === id);
      return n < 0 ? null : lien(n);
    };
    const parOnglet = pages.map(chiffresOnglet);
    const sections: SectionDoc[] = pages.map((p, n) => ({
      titre: p.onglet,
      detail: [pluriel(p.vues.length, 'sous-section'), parOnglet[n].lignes ? pluriel(parOnglet[n].lignes, 'ligne') : ''].filter(Boolean).join(' · '),
      aRepondre: parOnglet[n].aRepondre,
    }));
    const total = parOnglet.reduce((t, c) => ({ lignes: t.lignes + c.lignes, aRepondre: t.aRepondre + (c.aRepondre ?? 0) }), { lignes: 0, aRepondre: 0 });
    return { lien, versOnglet, sections, total };
  }, [pages, base]);

  const sommaire = useMemo(() => (page ? page.vues.map((v, i) => ({ id: `ss-${i + 1}`, titre: sansNumero(v.titre) })) : undefined), [page]);

  /* la ligne de tableau ouverte sur le côté : elle ne vaut que pour la section où on l'a ouverte */
  const cleIci = String(ici);
  const [ligneOuverte, setLigneOuverte] = useState<LigneOuverte | null>(null);
  const ouverte = ligneOuverte?.cle === cleIci ? ligneOuverte : null;
  const choixLigne = useMemo(() => ({ ouverte, ouvrir: (bloc: Table, i: number) => setLigneOuverte({ cle: cleIci, bloc, i }) }), [ouverte, cleIci]);

  const actions = doc.source_url ? (
    <BoutonA href={doc.source_url} taille="xs" nouvelOnglet titre="Ouvrir le Doc dans le navigateur : c’est là que s’écrivent les réponses">
      <ExternalLink {...I} data-icon="inline-start" />
      Ouvrir le Doc
    </BoutonA>
  ) : null;

  return (
    <Page titre={doc.titre}>
      <VersOnglet.Provider value={versOnglet}>
        <OuvrirLigne.Provider value={choixLigne}>
          <CadreDoc titreDoc={doc.titre} sections={sections} ici={ici} lien={lien} actions={actions} sommaire={sommaire} cible={kVue ? `ss-${kVue}` : null}>
            {page === null ? (
              <>
                {/* niveau 1 : l'accueil du document */}
                <div className="vr-doc-tete">
                  <p className="vr-doc-sur">Document · {pluriel(pages.length, 'section')}</p>
                  <h1>{doc.titre}</h1>
                  <Blocs blocs={pages[0].avant || []} />
                  <ChiffresDoc
                    chiffres={[
                      { valeur: pages.length, libelle: 'sections' },
                      { valeur: total.lignes, libelle: 'lignes' },
                      { valeur: total.aRepondre, libelle: 'sans réponse' },
                    ]}
                  />
                </div>
                <CartesSections sections={sections} lien={lien} />
              </>
            ) : (
              <>
                {/* niveau 2 : la section, toutes ses sous-sections */}
                <div className="vr-doc-tete">
                  <p className="vr-doc-sur">
                    Section {(ici ?? 0) + 1} sur {pages.length}
                  </p>
                  <h1>{page.onglet}</h1>
                  {page.titre && page.titre !== page.onglet && page.titre !== doc.titre ? <p className="vr-doc-sous">{page.titre}</p> : null}
                  <Blocs blocs={[...(ici === 0 ? [] : page.avant || []), ...(page.intro || [])]} />
                  <ChiffresDoc
                    chiffres={[
                      { valeur: page.vues.length, libelle: page.vues.length > 1 ? 'sous-sections' : 'sous-section' },
                      { valeur: sections[ici ?? 0] ? chiffresOnglet(page).lignes : 0, libelle: 'lignes' },
                      ...(sections[ici ?? 0]?.aRepondre !== null ? [{ valeur: sections[ici ?? 0].aRepondre ?? 0, libelle: 'sans réponse' }] : []),
                    ]}
                  />
                </div>
                {page.vues.map((v, i) => {
                  const c = chiffresVue(v);
                  return (
                    <section key={i} id={`ss-${i + 1}`} className="vr-ss">
                      <header className="vr-ss-tete">
                        <span className="vr-ss-num">{i + 1}</span>
                        <h2>{sansNumero(v.titre)}</h2>
                        {c.aRepondre !== null ? <EtatSection aRepondre={c.aRepondre} /> : c.lignes ? <span className="vr-ss-compte">{pluriel(c.lignes, 'ligne')}</span> : null}
                      </header>
                      <div className="vr-ss-corps">
                        {v.groupes.map((g, k) =>
                          g.titre ? (
                            <div key={k} className="vr-ss-groupe">
                              <h3>{g.titre}</h3>
                              <Blocs blocs={g.blocs} />
                            </div>
                          ) : (
                            <div key={k} className="vr-ss-groupe">
                              <Blocs blocs={g.blocs} />
                            </div>
                          ),
                        )}
                      </div>
                    </section>
                  );
                })}
              </>
            )}
          </CadreDoc>
        </OuvrirLigne.Provider>
      </VersOnglet.Provider>
      {ouverte ? <DetailLigne ouverte={ouverte} fermer={() => setLigneOuverte(null)} ouvrir={choixLigne.ouvrir} source={doc.source_url} /> : null}
    </Page>
  );
}

/** Le dossier nommé par le document n'est pas dans cette app (fichier pas copié à la construction). */
export function DossierAbsent({ doc }: { doc: { titre: string; source_url?: string | null } }) {
  return (
    <Page titre={doc.titre}>
      <Vide
        icone={<FileText {...I} />}
        titre="Ce dossier n’est pas dans cette app"
        action={
          doc.source_url ? (
            <BoutonA href={doc.source_url} taille="xs" nouvelOnglet titre="Ouvrir le Doc dans le navigateur">
              <ExternalLink {...I} data-icon="inline-start" />
              Ouvrir le Doc
            </BoutonA>
          ) : null
        }
      >
        Son fichier se copie à la construction de l’app, depuis « Omega - documents/App Omega Équipe ».
      </Vide>
    </Page>
  );
}

export default DossierEfferd;
