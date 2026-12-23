/* ══════════════════════════════════════════════════════════════════════
   14/12/2026 — la version anglaise du site (omegaai.fr/en).

   Les pages anglaises sont des copies générées par outils/en/traduire.mjs.
   Les routes ci-dessous sont celles de outils/en/pages.json : une page qui
   n'y est pas n'existe qu'en français, et le lien de langue mène alors à
   l'accueil de l'autre langue.
   ══════════════════════════════════════════════════════════════════════ */

const ROUTES_EN = [
  "/erx",
  "/agents-ia",
  "/formation",
  "/cybersecurite",
  "/offres",
  "/offres/relances-impayes",
  "/offres/demandes-clients",
  "/offres/nouvelles-affaires",
  "/offres/factures-fournisseurs",
  "/garder-ou-remplacer",
  "/sur-mesure",
  "/gestion",
  "/tarifs",
  "/integrations",
  "/modeles",
  "/blog",
  "/reserver-un-audit",
  "/contact",
  "/mentions-legales",
  "/conditions-generales",
  "/sous-traitance-donnees",
  "/vos-donnees",
];

export const estAnglais = (chemin: string) => chemin === "/en" || chemin.startsWith("/en/");

export const existeEnAnglais = (chemin: string) =>
  chemin === "/" || ROUTES_EN.includes(chemin) || /^\/blog\/[^/]+$/.test(chemin);

/** La même page en anglais, ou l'accueil anglais si elle n'a pas de version anglaise. */
export function versAnglais(chemin: string): string {
  if (estAnglais(chemin)) return chemin;
  if (!existeEnAnglais(chemin)) return "/en";
  return chemin === "/" ? "/en" : `/en${chemin}`;
}

/** La même page en français. */
export function versFrancais(chemin: string): string {
  if (!estAnglais(chemin)) return chemin;
  return chemin.slice(3) || "/";
}

/** Les adresses des deux versions d'une page, pour les balises hreflang. */
export function alternates(cheminFr: string) {
  const en = versAnglais(cheminFr);
  return {
    canonical: cheminFr,
    languages: { "fr-FR": cheminFr, en, "x-default": cheminFr },
  };
}

export function alternatesEn(cheminFr: string) {
  const en = versAnglais(cheminFr);
  return {
    canonical: en,
    languages: { "fr-FR": cheminFr, en, "x-default": cheminFr },
  };
}
