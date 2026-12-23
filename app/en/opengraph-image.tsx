import { imagePartage, TAILLE_PARTAGE } from "@/lib/image-partage";

/* L'image de partage des pages anglaises (23/12/2026), écrite à la main :
   le générateur n'efface que les fichiers qui portent sa marque. */
export const alt = "Omega: the software that does the work.";
export const size = TAILLE_PARTAGE;
export const contentType = "image/png";

export default function Image() {
  return imagePartage(
    "The software that does the work.",
    "Business management software where AI agents do part of the work: sales, purchasing, inventory, banking, accounting, documents.",
  );
}
