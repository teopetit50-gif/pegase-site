import { imagePartage, TAILLE_PARTAGE } from "@/lib/image-partage";
import { SITE_BASELINE, SITE_NOM } from "@/lib/site";

/* L'image de partage du site français (30/07/2026, refaite le 23/12/2026) :
   le dessin est dans lib/image-partage.tsx. */
export const alt = `${SITE_NOM} : ${SITE_BASELINE}`;
export const size = TAILLE_PARTAGE;
export const contentType = "image/png";

export default function Image() {
  return imagePartage(
    SITE_BASELINE,
    "Un logiciel de gestion d'entreprise où des agents IA font une partie du travail : ventes, achats, stock, banque, comptabilité, documents.",
  );
}
