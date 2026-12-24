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

/** L'écran large → la hauteur de sa version téléphone (1 032 px de large),
 *  rangée à côté sous le même nom ; ou bien [un autre écran, sa hauteur].
 *  Une hauteur qui change dans l'atelier se change ici. */
const TELEPHONE: Record<string, number | [chemin: string, hauteur: number]> = {
  "/erx/ecrans/enonce-logiciel": 1893,
  "/erx/ecrans/garantie-automatisation": 1293,
  "/erx/ecrans/garantie-donnees": 1515,
  "/erx/ecrans/garantie-pourquoi": 1755,
  "/erx/ecrans/garantie-validation": 1698,
  "/erx/ecrans/hero-boite": 1848,
  "/erx/ecrans/hero-tableau-de-bord": 2217,
  "/erx/ecrans/survol-documents": 1377,
  "/erx/ecrans/survol-piece": 1590,
  "/erx/ecrans/survol-question": 1533,
  "/erx/ecrans/survol-relance": 1554,
  "/offres/ecrans/achats": 1656,
  "/offres/ecrans/agents": 2100,
  "/offres/ecrans/banque": 2091,
  "/offres/ecrans/boite-mail": ["/erx/ecrans/hero-boite", 1848],
  "/offres/ecrans/comptabilite": 2091,
  "/offres/ecrans/documents": 1971,
  "/offres/ecrans/stock": 2022,
  "/offres/ecrans/ventes": 1656,
  "/produit/tableau-de-bord": ["/erx/ecrans/hero-tableau-de-bord", 2217],
};

export default function EcranLogiciel({ alt, ...large }: ImageProps) {
  const ecran = typeof large.src === "string" ? large.src.replace(/\.webp$/, "") : "";
  const telephone = TELEPHONE[ecran];
  if (!telephone) return <Image alt={alt} {...large} />;
  const [chemin, hauteur] = typeof telephone === "number" ? [ecran, telephone] : telephone;
  const { props } = getImageProps({ alt, ...large });
  const {
    props: { srcSet, sizes },
  } = getImageProps({ alt, src: `${chemin}-telephone.webp`, width: 1032, height: hauteur, sizes: "92vw" });
  return (
    <picture style={{ display: "contents" }}>
      <source media="(max-width: 767px)" srcSet={srcSet} sizes={sizes} width={1032} height={hauteur} style={{ display: "none" }} />
      <img {...props} alt={alt} />
    </picture>
  );
}
