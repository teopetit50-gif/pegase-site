import type { MetadataRoute } from "next";
import { FAMILLES, POSTS } from "@/lib/content";
import { METIERS } from "@/components/metiers/textes";
import { SITE_URL } from "@/lib/site";
import { existeEnAnglais, versAnglais } from "@/lib/langues";

/* ══════════════════════════════════════════════════════════════════════
   /sitemap.xml (30/07/2026)

   Le site n'en avait aucun : Google devait deviner l'existence des douze
   fiches moteurs et des articles en suivant les liens. Les listes sont
   dérivées des mêmes sources que les pages (FAMILLES, POSTS), donc un
   moteur ou un article ajouté demain y entre tout seul.

   Les URL redirigées — /audit, /articles, /moteurs, /solutions — (et plus
   /contact depuis le 08/09 : c'est la page du service client)
   n'y figurent PAS : un sitemap ne déclare que des destinations finales.
   ══════════════════════════════════════════════════════════════════════ */

/* 23/12/2026 — la date de la dernière VRAIE modification du contenu. Jusqu'ici
   chaque page se disait modifiée à chaque mise en ligne : Google cesse de
   lire une date qu'il sait fausse. Quand le texte d'une page change, on met
   sa date ici ; une page sans date n'en déclare pas. Les articles portent la
   leur (lib/content.ts, champ `iso`). */
const MODIFIEES: Record<string, string> = {
  "/": "2026-12-23",
  "/erx": "2026-12-23",
  "/agents-ia": "2026-12-23",
  "/metiers": "2026-12-23",
  ...Object.fromEntries(METIERS.map((m) => [`/metiers/${m.slug}`, "2026-12-23"])),
  "/cybersecurite": "2026-12-22",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const fixes: { url: string; priorite: number; frequence: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { url: "/", priorite: 1, frequence: "weekly" },
    { url: "/offres", priorite: 0.9, frequence: "weekly" },
    /* 22/11 — la page du logiciel de gestion (l'ERP), ouverte ce jour. */
    { url: "/gestion", priorite: 0.9, frequence: "monthly" },
    /* 12/12 — les trois pages d'idée : ce qu'est un ERX, les deux chemins
       (garder son logiciel ou le remplacer), le sur-mesure. Des portes
       d'entrée, au même rang que /gestion. */
    { url: "/erx", priorite: 0.9, frequence: "monthly" },
    { url: "/garder-ou-remplacer", priorite: 0.9, frequence: "monthly" },
    { url: "/sur-mesure", priorite: 0.9, frequence: "monthly" },
    /* 20/12 — « Il analyse » : la page qui remplace l'entrée « Agents ». */
    { url: "/il-analyse", priorite: 0.9, frequence: "monthly" },
    { url: "/formation", priorite: 0.8, frequence: "monthly" },
    /* 23/12/2026 — /offres/sur-mesure renvoie vers /sur-mesure
       (next.config.ts) : elle sort du plan. Entrent la page qui explique les
       agents, et les pages Métiers, absentes depuis leur ouverture. */
    { url: "/agents-ia", priorite: 0.9, frequence: "monthly" },
    { url: "/metiers", priorite: 0.8, frequence: "monthly" },
    ...METIERS.map((m) => ({
      url: `/metiers/${m.slug}`,
      priorite: 0.8,
      frequence: "monthly" as const,
    })),
    /* 23/12/2026 — /secteurs et ses pages sont fermées (next.config.ts) :
       elles sortent du plan du site. */
    { url: "/modeles", priorite: 0.9, frequence: "monthly" },
    { url: "/tarifs", priorite: 0.9, frequence: "monthly" },
    /* 01/09 — l'offre site à prix public, sœur de /tarifs. */
    { url: "/tarifs/site", priorite: 0.8, frequence: "monthly" },
    { url: "/reserver-un-audit", priorite: 0.9, frequence: "monthly" },
    /* 28/08 — les deux pages de réservation en ligne. Priorité modérée :
       ce sont des étapes de parcours, pas des portes d'entrée SEO. */
    { url: "/reserver", priorite: 0.5, frequence: "monthly" },
    /* 17/09 — /application est SUPPRIMÉE du site (Teo). Elle sort
       donc aussi du plan du site. */
    /* 08/09 — le service client : WhatsApp et contact@omegaai.fr. */
    { url: "/contact", priorite: 0.6, frequence: "monthly" },
    /* 07/08 — « Où vont vos données ». Priorité haute pour une page qui ne
       vend rien : c'est celle qu'on cherche avant de signer, et elle répond
       à une question à laquelle aucune autre page du site ne répond. */
    { url: "/vos-donnees", priorite: 0.8, frequence: "monthly" },
    /* 22/12/2026 — « Cybersécurité », sa voisine : comment un client est
       protégé, quand /vos-donnees dit où sont ses données. */
    { url: "/cybersecurite", priorite: 0.8, frequence: "monthly" },
    { url: "/blog", priorite: 0.7, frequence: "weekly" },
    { url: "/mentions-legales", priorite: 0.2, frequence: "yearly" },
    /* 27/11/2026 — les conditions générales et l'accord de sous-traitance (article 28 du RGPD). */
    { url: "/conditions-generales", priorite: 0.2, frequence: "yearly" },
    { url: "/sous-traitance-donnees", priorite: 0.2, frequence: "yearly" },
  ];

  /* 15/09/2026 — seuls les QUATRE paquets qui s'installent entrent au plan du
     site. Les deux compris (PULSE, VAULT) ne sont plus affichés ni liés nulle
     part : leurs pages existent encore, mais les déclarer ici reviendrait à
     les proposer à l'indexation comme des offres de plus. */
  const AFFICHES = new Set([
    "relances-impayes",
    "nouvelles-affaires",
    "demandes-clients",
    "factures-fournisseurs",
  ]);

  const moteurs = FAMILLES.flatMap((f) => f.moteurs)
    .filter((m) => AFFICHES.has(m.slug))
    .map((m) => ({
      url: `/offres/${m.slug}`,
      priorite: 0.8,
      frequence: "monthly" as const,
    }));

  const articles = POSTS.map((p) => ({
    url: `/blog/${p.slug}`,
    maj: p.iso,
    priorite: 0.6,
    frequence: "monthly" as const,
  }));

  /* 14/12/2026 — la version anglaise (omegaai.fr/en). Chaque page qui
     existe dans les deux langues est déclarée deux fois, et chacune porte
     les adresses des deux versions (hreflang) : Google sert la française
     aux francophones et l'anglaise aux autres. */
  return [...fixes, ...moteurs, ...articles].flatMap((e) => {
    const maj = "maj" in e ? (e.maj as string) : MODIFIEES[e.url];
    const base = {
      ...(maj ? { lastModified: maj } : {}),
      changeFrequency: e.frequence,
      priority: e.priorite,
    };
    if (!existeEnAnglais(e.url)) return [{ url: `${SITE_URL}${e.url}`, ...base }];
    const fr = `${SITE_URL}${e.url}`;
    const en = `${SITE_URL}${versAnglais(e.url)}`;
    const alternates = { languages: { "fr-FR": fr, en, "x-default": fr } };
    return [
      { url: fr, ...base, alternates },
      { url: en, ...base, alternates },
    ];
  });
}
