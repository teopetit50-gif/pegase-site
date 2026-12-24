import Image, { getImageProps, type ImageProps } from "next/image";

/* Un écran du logiciel (23/12/2026, « Corrige tout » sur la version mobile).

   Un écran de 1 440 px rétréci à la largeur d'un téléphone se lisait à 3 ou
   4 px. Sous 768 px, la page prend donc la version téléphone du même écran :
   mêmes données, rangées pour 344 px de large, peintes dans le même atelier
   (outils/ecrans-erx, plans « …-telephone »). Au-dessus, rien ne change.

   Une seule des deux images est téléchargée. La balise <picture> n'a pas de
   boîte (`display: contents`) : les règles écrites pour `img` tiennent. Et
   <source> est masquée : sinon elle prend une case dans une grille.
   En haut de page, passer `loading="eager"` et `fetchPriority="high"` :
   `preload` ferait charger les deux (documentation de getImageProps). */

/** L'écran large → le nom et la hauteur de sa version téléphone (1 032 px
 *  de large). Une hauteur qui change dans l'atelier se change ici. */
const TELEPHONE: Record<string, [nom: string, hauteur: number]> = {
  "/erx/ecrans/enonce-logiciel.webp": ["enonce-logiciel", 1893],
  "/erx/ecrans/garantie-automatisation.webp": ["garantie-automatisation", 1293],
  "/erx/ecrans/garantie-donnees.webp": ["garantie-donnees", 1515],
  "/erx/ecrans/garantie-pourquoi.webp": ["garantie-pourquoi", 1755],
  "/erx/ecrans/garantie-validation.webp": ["garantie-validation", 1698],
  "/erx/ecrans/hero-boite.webp": ["hero-boite", 1848],
  "/erx/ecrans/hero-tableau-de-bord.webp": ["hero-tableau-de-bord", 2217],
  "/erx/ecrans/survol-documents.webp": ["survol-documents", 1377],
  "/erx/ecrans/survol-piece.webp": ["survol-piece", 1590],
  "/erx/ecrans/survol-question.webp": ["survol-question", 1533],
  "/erx/ecrans/survol-relance.webp": ["survol-relance", 1554],
  "/produit/tableau-de-bord.webp": ["hero-tableau-de-bord", 2217],
};

export default function EcranLogiciel({ alt, ...large }: ImageProps) {
  const telephone = typeof large.src === "string" ? TELEPHONE[large.src] : undefined;
  if (!telephone) return <Image alt={alt} {...large} />;
  const [nom, hauteur] = telephone;
  const { props } = getImageProps({ alt, ...large });
  const {
    props: { srcSet, sizes },
  } = getImageProps({ alt, src: `/erx/ecrans/${nom}-telephone.webp`, width: 1032, height: hauteur, sizes: "92vw" });
  return (
    <picture style={{ display: "contents" }}>
      <source media="(max-width: 767px)" srcSet={srcSet} sizes={sizes} width={1032} height={hauteur} style={{ display: "none" }} />
      <img {...props} alt={alt} />
    </picture>
  );
}
