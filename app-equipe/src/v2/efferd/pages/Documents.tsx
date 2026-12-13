/* eslint-disable @typescript-eslint/no-explicit-any -- la page lit l'état de l'app (src/donnees/depot.js) : des données sans types, comme dans la page d'avant. */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › Documents (#/documents/<cle>), sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Le cadre de la page suit les fiches refaites (./FicheGroupe.tsx) : une
   ligne d'en-tête (d'où vient le texte, puis les gestes en boutons xs de la
   référence), l'état vide de la référence quand rien n'est rangé. La feuille
   elle-même garde le dessin « Bleu nuit » des documents d'Omega (la copie
   du PDF du 10/12, ../../pages/bleu-nuit.css) : c'est le document, montré
   comme un PDF dans l'app, pas un écran de l'app. Elle reste donc hors du
   cadre .efd : la remise à zéro de la référence (#omega .efd *, marges,
   retraits, bordures, tailles des titres) écraserait la feuille.

   Rien ne change dans la logique de la page d'avant
   (../../pages/DocumentsOmega.tsx) : le document ouvert, la partie choisie
   dans le volet, le PDF copié à la construction, le lien vers le Doc.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { useEtat } from '../../../donnees/depot.js';
import { dire } from '../../../coquille/Communs.jsx';
import { ouvrirFichier } from '../../../lib/natif.js';
import { documentsRanges, pageBleuNuit } from '../../../lib/document-bleu-nuit.js';
import { documentOuvert } from '../../navigation';
import { Bouton } from '../ui';
import { I, Page, Vide } from '../blocs';
import { BoutonA } from './Fiche';
import { DossierAbsent, DossierEfferd, estDossier, type Dossier } from './Dossier';
import { CadreDoc, CartesSections, type SectionDoc } from './DocCadre';
import '../../pages/bleu-nuit.css';

type DocumentOmega = {
  id: string;
  cle: string;
  titre: string;
  contenu: string;
  couverture?: object;
  schemas?: object;
  source_url?: string | null;
  source_version?: number | null;
  pdf?: string | null;
  /** le fichier du dossier (base/040) : le document s'ouvre alors comme l'artefact, onglet par onglet, voir ./Dossier.tsx */
  dossier?: string | null;
  maj_le?: string | null;
};

/* Le dossier d'un document (13/12/2026) : un fichier copié à la construction dans documents/, comme les PDF. Lu une
   fois par fichier ; `undefined` tant qu'il se charge, `null` s'il n'est pas dans cette app. */
const DOSSIERS = new Map<string, Promise<Dossier | null>>();
function lireDossier(fichier: string) {
  let lu = DOSSIERS.get(fichier);
  if (!lu) {
    lu = fetch(`documents/${fichier}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (estDossier(d) ? d : null))
      .catch(() => null);
    DOSSIERS.set(fichier, lu);
  }
  return lu;
}
function useDossier(fichier: string | null) {
  const [lu, setLu] = useState<{ fichier: string; dossier: Dossier | null } | null>(null);
  useEffect(() => {
    if (!fichier) return;
    let vivant = true;
    void lireDossier(fichier).then((dossier) => {
      if (vivant) setLu({ fichier, dossier });
    });
    return () => {
      vivant = false;
    };
  }, [fichier]);
  return fichier && lu?.fichier === fichier ? lu.dossier : undefined;
}

/* Le cadre de défilement de la page, hors .efd (la feuille Bleu nuit y vit, voir plus haut) : il reprend les valeurs que
   .efd donne au cadre de Page (blocs.tsx) et dont ses classes ont besoin, le pas des espacements et la barre de défilement. */
const CADRE = { '--spacing': '.25rem', scrollBehavior: 'smooth', scrollbarWidth: 'thin', scrollbarColor: 'var(--muted-foreground) transparent' } as CSSProperties;

const LE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Le nom du fichier PDF ouvert sur le Mac : le titre du document, sans deux-points (le Finder les refuse). */
const nomDuPdf = (titre: string) => `${titre.replace(/\s*:\s*/g, ' - ').replace(/[/\\]/g, '-')} (Bleu nuit).pdf`;

/** La feuille découpée pour l'écran : la couverture, puis chaque partie avec son bandeau lu à part et ses sous-sections. */
type PartieFeuille = { titre: string; surtitre: string; pastilles: string[]; html: string; sous: { id: string; titre: string }[] };
function decouper(html: string): { couverture: string; parties: PartieFeuille[] } {
  const racine = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html').body.firstElementChild;
  if (!racine) return { couverture: html, parties: [] };
  const cover = racine.querySelector(':scope > .cover');
  const parties = [...racine.querySelectorAll(':scope > .part')].map((p, n) => {
    const band = p.querySelector(':scope > .band');
    const surtitre = band?.querySelector('.eb')?.textContent?.trim() || '';
    const titre = band?.querySelector('h2')?.textContent?.trim() || `Partie ${n + 1}`;
    const pastilles = [...(band?.querySelectorAll('.inpart li') ?? [])].map((li) => li.textContent?.trim() || '').filter(Boolean);
    band?.remove();
    const sous: { id: string; titre: string }[] = [];
    for (const g of p.querySelectorAll(':scope > .grp')) {
      const h = g.querySelector('.gl h3')?.textContent?.trim();
      if (!h) continue;
      g.id = `ss-${sous.length + 1}`;
      sous.push({ id: g.id, titre: h });
    }
    return { titre, surtitre, pastilles, html: p.innerHTML, sous };
  });
  return { couverture: cover?.outerHTML || '', parties };
}

export function DocumentsEfferd({ cle, partie, vue = null, groupe = null, ligne = null }: { cle: string | null; partie: number | null; vue?: string | null; groupe?: string | null; ligne?: string | null }) {
  const etat: any = useEtat();
  const docs = useMemo(() => documentsRanges(etat.documentsOmega) as DocumentOmega[], [etat.documentsOmega]);
  const doc = documentOuvert({ cle }, docs) as DocumentOmega | null;
  const page = useMemo(() => (doc ? pageBleuNuit(doc) : null), [doc]);
  const cadre = useRef<HTMLDivElement>(null);
  const [ouverture, setOuverture] = useState(false);
  const fichier = doc?.dossier && /^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(doc.dossier) ? doc.dossier : null;
  const dossier = useDossier(fichier);

  /* 19/12/2026 (Teo : « c'est encore trop mal organisé, il faut des sections, trouve une méthode ») : la feuille se lit
     sur les trois niveaux du cadre commun (./DocCadre.tsx). Elle est découpée ici, sans changer son texte : la couverture
     fait l'accueil, chaque partie (.part) devient une section avec sa page, chaque groupe titré (.grp et son h3) une
     sous-section que « Sur cette page » sait trouver. Le PDF, lui, reste la feuille entière. */
  const decoupe = useMemo(() => (page ? decouper(page.html) : null), [page]);
  const ici = decoupe && partie && partie >= 1 && partie <= decoupe.parties.length ? partie - 1 : null;

  /* l'accueil : la couverture garde son premier paragraphe, « Lire la suite » déplie les autres et la note de version */
  const couverture = decoupe?.couverture;
  useEffect(() => {
    const feuille = cadre.current?.querySelector('article.bn');
    if (!feuille || fichier || ici !== null) return;
    const b = feuille.querySelector<HTMLElement>('.cover');
    if (!b || b.querySelector('.vr-doc-suite')) return;
    const caches = b.querySelectorAll('.bref > p:nth-of-type(n+2)');
    if (!caches.length) return;
    b.setAttribute('data-repli', '');
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'vr-doc-suite';
    bouton.textContent = 'Lire la suite';
    bouton.setAttribute('aria-expanded', 'false');
    bouton.addEventListener('click', () => {
      const ouvrir = !b.hasAttribute('data-ouvert');
      b.toggleAttribute('data-ouvert', ouvrir);
      bouton.textContent = ouvrir ? 'Replier' : 'Lire la suite';
      bouton.setAttribute('aria-expanded', String(ouvrir));
    });
    caches[caches.length - 1].after(bouton);
  }, [couverture, fichier, ici]);

  /* un document rangé en dossier : la page au dessin de l'artefact (./Dossier.tsx) à la place de la feuille Bleu nuit */
  if (doc && fichier) {
    if (dossier === undefined) return <Page titre={doc.titre}>{null}</Page>;
    return dossier ? <DossierEfferd doc={doc} dossier={dossier} partie={partie} vue={vue} groupe={groupe} ligne={ligne} /> : <DossierAbsent doc={doc} />;
  }

  if (!doc || !page) {
    const posee = etat.tablesPosees?.documentsOmega;
    return (
      <Page titre="Documents">
        <Vide
          icone={<FileText {...I} />}
          titre={cle ? 'Ce document n’est pas rangé' : 'Aucun document rangé'}
          action={
            cle && docs.length ? (
              <Bouton href="/documents" variante="outline" taille="sm">
                Voir les documents rangés
              </Bouton>
            ) : null
          }
        >
          {posee === false
            ? 'La table des documents n’est pas encore installée dans la base (base/039_documents_omega.sql).'
            : 'Les documents d’Omega se rangent depuis Claude, après un export du Doc : demandez-lui de ranger le document dans l’app.'}
        </Vide>
      </Page>
    );
  }

  const ouvrirPdf = async () => {
    if (!doc.pdf) return;
    setOuverture(true);
    try {
      const reponse = await fetch(`documents/${doc.pdf}`);
      if (!reponse.ok) throw new Error(String(reponse.status));
      const fait = await ouvrirFichier(nomDuPdf(page.titre), await reponse.blob());
      if (fait === 'telecharge') dire('Le PDF est téléchargé');
    } catch {
      dire('Le PDF n’est pas dans cette app : il se copie à la construction, depuis « Omega - documents/App Omega Équipe ».');
    } finally {
      setOuverture(false);
    }
  };

  const source = [
    doc.source_version ? `Texte du Doc, version ${doc.source_version}` : 'Texte du Doc',
    doc.maj_le ? `rangé le ${LE.format(new Date(doc.maj_le))}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const parties = decoupe?.parties ?? [];
  const sections: SectionDoc[] = parties.map((x) => ({ titre: x.titre, detail: x.sous.length ? `${x.sous.length} sous-section${x.sous.length > 1 ? 's' : ''}` : undefined }));
  const lien = (i: number | null) => (i === null ? `/documents/${doc.cle}` : `/documents/${doc.cle}?partie=${i + 1}`);
  const partieOuverte = ici === null ? null : parties[ici];
  const actions = (
    <>
      {doc.pdf ? (
        <Bouton variante="outline" taille="xs" onClick={() => void ouvrirPdf()} disabled={ouverture}>
          <FileText {...I} data-icon="inline-start" />
          {ouverture ? 'Ouverture…' : 'Ouvrir le PDF'}
        </Bouton>
      ) : null}
      {doc.source_url ? (
        <BoutonA href={doc.source_url} taille="xs" nouvelOnglet titre="Ouvrir le Doc dans le navigateur">
          <ExternalLink {...I} data-icon="inline-start" />
          Ouvrir le Doc
        </BoutonA>
      ) : null}
    </>
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4" style={CADRE}>
      <h1 className="sr-only">{page.titre}</h1>
      <CadreDoc titreDoc={page.titre} sections={sections} ici={ici} lien={lien} actions={actions} sommaire={partieOuverte?.sous}>
        {/* le texte garde les balises de la feuille (document-bleu-nuit.js) ; à l'écran il prend le dessin du reel
            (verre.css, section « Documents ») ; le PDF garde le dessin Bleu nuit */}
        <div ref={cadre} className="vr-doc min-w-0" style={{ containerType: 'inline-size' }}>
          {partieOuverte === null ? (
            <>
              <article className="bn vr-doc-accueil" lang="fr" aria-label={page.titre} dangerouslySetInnerHTML={{ __html: decoupe?.couverture || '' }} />
              <p className="vr-doc-source">{source}</p>
            </>
          ) : (
            <article className="bn" lang="fr" aria-label={partieOuverte.titre}>
              <div className="vr-doc-tete">
                <p className="vr-doc-sur">{`Section ${(ici ?? 0) + 1} sur ${parties.length}`}</p>
                <h1 className="vr-doc-titre">{partieOuverte.titre}</h1>
                {partieOuverte.pastilles.length ? (
                  <ul className="vr-doc-pastilles">
                    {partieOuverte.pastilles.map((p, k) => (
                      <li key={k}>{p}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <section className="part vr-part-corps" dangerouslySetInnerHTML={{ __html: partieOuverte.html }} />
            </article>
          )}
        </div>
        {partieOuverte === null ? <CartesSections sections={sections} lien={lien} /> : null}
      </CadreDoc>
    </div>
  );
}

export default DocumentsEfferd;
