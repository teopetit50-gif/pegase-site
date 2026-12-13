/* ═════════════════════════════════════════════════════════════════════
   Omega Équipe › Documents (#/documents/<cle>), 10/12/2026 : les documents de l'entreprise, un par partie, au dessin
   « Bleu nuit » des comptes rendus clients. Le premier est « Notre manière de travailler : le parcours d'un client »
   (version 2 du 10/12/2026) ; « La carte d'Omega » et « L'argent » s'y rangeront de la même façon, sans toucher au code.

   La page reprend tel quel le PDF fait le 10/12 (OMEGA/veille/methode-terrain-v2/parcours-bleu-nuit) : la couverture et
   son panneau bleu nuit à quatre tuiles, un bandeau par partie, le titre de chaque sous-partie à gauche, les tableaux, les
   encadrés « Pourquoi », le schéma de la boucle redessiné en HTML, les liens. Le HTML sort de src/lib/document-bleu-nuit.js
   (copie de fabriquer.py), la feuille est ./bleu-nuit.css (copie de bleu-nuit.css, cantonnée au cadre .bn).

   Le texte n'est pas dans le dépôt : il vit dans equipe_documents_omega (base/039_documents_omega.sql), parce qu'il cite des
   prospects et leurs chiffres. L'app ne fait que lire ; Claude range un document après un nouvel export du Doc.
   Le bouton PDF ouvre le PDF que la construction de l'app a copié dans dist/documents/ (build.mjs), s'il y est.
   ═════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useRef, useState } from 'react';
import { useEtat } from '../../donnees/depot.js';
import { Bouton, dire } from '../../coquille/Communs.jsx';
import { ouvrirFichier } from '../../lib/natif.js';
import { documentsRanges, pageBleuNuit } from '../../lib/document-bleu-nuit.js';
import Link from '../lien';
import { documentOuvert } from '../navigation';
import './bleu-nuit.css';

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
  maj_le?: string | null;
};

const LE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Le nom du fichier PDF ouvert sur le Mac : le titre du document, sans deux-points (le Finder les refuse). */
const nomDuPdf = (titre: string) => `${titre.replace(/\s*:\s*/g, ' - ').replace(/[/\\]/g, '-')} (Bleu nuit).pdf`;

export default function DocumentsOmega({ cle, partie }: { cle: string | null; partie: number | null }) {
  const etat = useEtat();
  const docs = useMemo(() => documentsRanges(etat.documentsOmega) as DocumentOmega[], [etat.documentsOmega]);
  const doc = documentOuvert({ cle }, docs);
  const page = useMemo(() => (doc ? pageBleuNuit(doc) : null), [doc]);
  const cadre = useRef<HTMLDivElement>(null);
  const [ouverture, setOuverture] = useState(false);

  /* une partie choisie dans le volet : on y va ; un autre document : on revient en haut */
  useEffect(() => {
    const cible = partie ? cadre.current?.querySelector(`#partie-${partie}`) : cadre.current;
    cible?.scrollIntoView({ block: 'start' });
  }, [partie, doc?.id]);

  if (!doc || !page) {
    const posee = etat.tablesPosees?.documentsOmega;
    return (
      <div className="bn-vide">
        <h1>{cle ? 'Ce document n’est pas rangé' : 'Aucun document rangé'}</h1>
        <p>
          {posee === false
            ? 'La table des documents n’est pas encore installée dans la base (base/039_documents_omega.sql).'
            : 'Les documents d’Omega se rangent depuis Claude, après un export du Doc : demandez-lui de ranger le document dans l’app.'}
        </p>
        {cle && docs.length ? <Link href="/documents">Voir les documents rangés</Link> : null}
      </div>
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

  return (
    <div className="bn-cadre" ref={cadre}>
      <div className="bn-barre">
        <p className="bn-source">{source}</p>
        <div className="bn-actions">
          {doc.pdf ? (
            <Bouton icone="document-text-outline" onClick={ouvrirPdf} disabled={ouverture}>
              {ouverture ? 'Ouverture…' : 'Ouvrir le PDF'}
            </Bouton>
          ) : null}
          {doc.source_url ? (
            <a className="eq-bouton" href={doc.source_url} target="_blank" rel="noopener noreferrer">
              Ouvrir le Doc
            </a>
          ) : null}
        </div>
      </div>
      <article className="bn" lang="fr" aria-label={page.titre} dangerouslySetInnerHTML={{ __html: page.html }} />
    </div>
  );
}
