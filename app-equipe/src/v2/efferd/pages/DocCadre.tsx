/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Documents › le cadre commun des documents (19/12/2026).

   Teo : « c'est encore trop mal organisé, il faut des sections, trouve une
   méthode ». La méthode, validée par lui le même jour, vaut pour tous les
   documents (le dossier « Leçons des vingt vidéos » comme la feuille
   « Notre manière de travailler ») : trois niveaux, toujours les mêmes.

     1. l'accueil du document : son titre, ses chiffres, une carte par
        section (numéro, titre, ce qu'elle contient, son état) ;
     2. une page par section : toutes ses sous-sections dans l'ordre, chacune
        sous son titre ; à droite, « Sur cette page » mène à chacune et suit
        la lecture ;
     3. la ligne d'un tableau s'ouvre en entier à droite (./Dossier.tsx).

   À gauche, le menu ne garde que « Vue d'ensemble » et les sections ; en
   bas, la section d'avant et celle d'après.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import Link from '../../lien';
import { Badge, Bouton } from '../ui';
import { Tuile } from '../verre-ui';
import { PastilleGlissante } from '../glisse';
import { I } from '../blocs';

export type SectionDoc = {
  titre: string;
  /** ce qu'elle contient, en quelques mots (« 8 sous-sections · 49 lignes ») */
  detail?: string;
  /** les lignes qui attendent une réponse ; null quand la section n'a pas de colonne de réponse */
  aRepondre?: number | null;
};
export type EntreeSommaire = { id: string; titre: string };

/** L'élément qui défile autour de la page (le cadre de Page, ou celui de la feuille Bleu nuit). */
function defileur(el: HTMLElement | null) {
  for (let p = el?.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if (o === 'auto' || o === 'scroll') return p;
  }
  return null;
}

/** L'état d'une section, en pastille : « 12 sans réponse » ou « Tout répondu ». Une case « Votre réponse » vide n'est pas
   un retard : le Doc dit que chaque ligne a sa réponse et que la case reste ouverte pour qui veut y écrire (relu le
   19/12/2026, les six onglets identiques à la copie du 13/12) ; la pastille reste donc grise, jamais orange. */
export function EtatSection({ aRepondre }: { aRepondre?: number | null }) {
  if (aRepondre === null || aRepondre === undefined) return null;
  return aRepondre > 0 ? <Badge couleur="neutre">{`${aRepondre} sans réponse`}</Badge> : <Badge couleur="emeraude">Tout répondu</Badge>;
}

/** Les chiffres d'un document ou d'une section, en ligne. */
export function ChiffresDoc({ chiffres }: { chiffres: { valeur: number; libelle: string; alerte?: boolean }[] }) {
  return (
    <div className="vr-docs-chiffres">
      {chiffres.map((c) => (
        <span key={c.libelle} data-alerte={c.alerte && c.valeur > 0 ? '' : undefined}>
          <b>{c.valeur.toLocaleString('fr-FR')}</b> {c.libelle}
        </span>
      ))}
    </div>
  );
}

/** Niveau 1 : une carte par section. */
export function CartesSections({ sections, lien }: { sections: SectionDoc[]; lien: (i: number | null) => string }) {
  return (
    <ul className="vr-docs-cartes">
      {sections.map((s, i) => (
        <li key={i}>
          <Link href={lien(i)} className="vr-docs-carte">
            <span className="vr-docs-carte-haut">
              <Tuile teinte="bleu" texte={String(i + 1)} />
              <ChevronRight {...I} className="vr-docs-carte-fleche" />
            </span>
            <span className="vr-docs-carte-titre">{s.titre}</span>
            {s.detail ? <span className="vr-docs-carte-detail">{s.detail}</span> : null}
            <span className="vr-docs-carte-etat">
              <EtatSection aRepondre={s.aRepondre} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** « Sur cette page » : les sous-sections de la section, la lue allumée. */
function Sommaire({ entrees }: { entrees: EntreeSommaire[] }) {
  const ref = useRef<HTMLElement>(null);
  const [actif, setActif] = useState<string | null>(null);
  useEffect(() => {
    const zone = defileur(ref.current);
    if (!zone) return;
    /* une dizaine de titres à mesurer : le calcul tient dans chaque événement de défilement */
    const lire = () => {
      const haut = zone.getBoundingClientRect().top + 140;
      let ici = entrees[0]?.id ?? null;
      for (const e of entrees) {
        const el = document.getElementById(e.id);
        if (el && el.getBoundingClientRect().top <= haut) ici = e.id;
      }
      /* en bas de la page, la dernière sous-section est la lue, même courte */
      if (zone.scrollTop + zone.clientHeight >= zone.scrollHeight - 4) ici = entrees[entrees.length - 1]?.id ?? ici;
      setActif(ici);
    };
    const premier = setTimeout(lire, 0);
    zone.addEventListener('scroll', lire, { passive: true });
    return () => {
      clearTimeout(premier);
      zone.removeEventListener('scroll', lire);
    };
  }, [entrees]);
  return (
    <aside ref={ref} className="vr-sommaire" aria-label="Sur cette page">
      <p>Sur cette page</p>
      <ol>
        {entrees.map((e, i) => (
          <li key={e.id}>
            <button type="button" aria-current={actif === e.id ? 'true' : undefined} onClick={() => document.getElementById(e.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              <span className="vr-sommaire-num">{i + 1}</span>
              <span>{e.titre}</span>
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function CadreDoc({
  titreDoc,
  sections,
  ici,
  lien,
  actions,
  sommaire,
  cible,
  children,
}: {
  titreDoc: string;
  sections: SectionDoc[];
  /** la section ouverte (0 = la première) ; null = l'accueil du document */
  ici: number | null;
  lien: (i: number | null) => string;
  /** les boutons de droite de la barre (Ouvrir le PDF, Ouvrir le Doc) */
  actions?: ReactNode;
  sommaire?: EntreeSommaire[];
  /** l'id d'une sous-section où aller en ouvrant la page (?vue=K) */
  cible?: string | null;
  children: ReactNode;
}) {
  const racine = useRef<HTMLDivElement>(null);
  /* une autre section : on la lit depuis le haut, ou depuis la sous-section demandée */
  useEffect(() => {
    const zone = defileur(racine.current);
    const el = cible ? document.getElementById(cible) : null;
    if (el) el.scrollIntoView({ block: 'start' });
    else zone?.scrollTo({ top: 0, behavior: 'instant' });
  }, [ici, cible, titreDoc]);

  const etapes: (number | null)[] = [null, ...sections.map((_, i) => i)];
  const pos = etapes.indexOf(ici);
  const avant = pos > 0 ? etapes[pos - 1] : undefined;
  const apres = pos >= 0 && pos < etapes.length - 1 ? etapes[pos + 1] : undefined;
  const nom = (i: number | null | undefined) => (i === null ? 'Vue d’ensemble' : i === undefined ? '' : `${i + 1}. ${sections[i].titre}`);
  const avecSommaire = !!sommaire && sommaire.length > 1;

  return (
    <div ref={racine} className="dc-cadre vr-docs">
      <div className="dc vr-docs-grille" data-sommaire={avecSommaire ? '' : undefined}>
        <nav className="dc-onglets vr-docs-menu" aria-label="Sections du document">
          <PastilleGlissante cle={String(ici)} selecteur='[aria-current="page"]' classe="vr-glisse vr-glisse--doc" />
          <ul>
            <li>
              <Link href={lien(null)} className="dc-onglet" aria-current={ici === null ? 'page' : undefined}>
                <LayoutGrid {...I} />
                <span>Vue d’ensemble</span>
              </Link>
            </li>
            {sections.map((s, i) => (
              <li key={i}>
                <Link href={lien(i)} className="dc-onglet vr-docs-section" aria-current={ici === i ? 'page' : undefined} title={s.titre}>
                  <span className="vr-docs-num">{i + 1}</span>
                  <span className="vr-docs-nom">{s.titre}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="dc-feuille">
          <div className="dc-barre">
            <span className="dc-ou">
              {ici === null ? (
                titreDoc
              ) : (
                <>
                  <Link href={lien(null)}>{titreDoc}</Link> · section {ici + 1} sur {sections.length}
                </>
              )}
            </span>
            {avant !== undefined ? (
              <Bouton href={lien(avant)} variante="outline" taille="icon-sm" aria-label="Section précédente" title={nom(avant)}>
                <ChevronLeft {...I} />
              </Bouton>
            ) : null}
            {apres !== undefined ? (
              <Bouton href={lien(apres)} variante="outline" taille="icon-sm" aria-label="Section suivante" title={nom(apres)}>
                <ChevronRight {...I} />
              </Bouton>
            ) : null}
            {actions}
          </div>

          {children}

          <nav className="dc-suite" aria-label="Suite de la lecture">
            {avant !== undefined ? (
              <Link href={lien(avant)} className="dc-avant">
                <small>Section précédente</small>
                <span>{nom(avant)}</span>
              </Link>
            ) : null}
            {apres !== undefined ? (
              <Link href={lien(apres)} className="dc-apres">
                <small>Section suivante</small>
                <span>{nom(apres)}</span>
              </Link>
            ) : null}
          </nav>
        </article>

        {avecSommaire ? <Sommaire key={String(ici)} entrees={sommaire} /> : null}
      </div>
    </div>
  );
}
