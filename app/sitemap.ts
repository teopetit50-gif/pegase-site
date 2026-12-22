import type { MetadataRoute } from "next";
import { FAMILLES, POSTS } from "@/lib/content";
import { SECTEURS } from "@/lib/secteurs";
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

export default function sitemap(): MetadataRoute.Sitemap {
  const maj = new Date();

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
    /* 10/09 — /offres/sur-mesure manquait depuis toujours (relevé à l'audit
       du 16/08 et resté tel quel). Ce n'est pas une étape de parcours mais
       une porte d'entrée : « logiciel métier », « pont entre deux outils »
       se cherchent, et la page n'était indexable par aucun chemin. Même rang
       que /offres, dont elle est le complément. */
    { url: "/offres/sur-mesure", priorite: 0.9, frequence: "monthly" },
    /* 24/09 — les SaaS verticaux, un par métier : une porte d'entrée
       comme /offres. Les pages métier (/secteurs/<slug>) sont déclarées
       plus bas, tirées de SECTEURS (28/09 : elles ne sont plus un cadre
       sur le site du SaaS, et chacune a son adresse canonique). */
    { url: "/secteurs", priorite: 0.9, frequence: "monthly" },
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

  /* 28/09 — les six pages métier, rapatriées dans omegaai.fr depuis le
     24/09 : chacune a son adresse canonique et se cherche par métier
     (« contrôle des plans architecte », « logiciel loueur »…). Même rang
     que les pages d'offre. Relevé par l'inventaire Lorani du 28/09. */
  const secteurs = SECTEURS.map((s) => ({
    url: `/secteurs/${s.slug}`,
    priorite: 0.8,
    frequence: "monthly" as const,
  }));

  const articles = POSTS.map((p) => ({
    url: `/blog/${p.slug}`,
    priorite: 0.6,
    frequence: "monthly" as const,
  }));

  /* 14/12/2026 — la version anglaise (omegaai.fr/en). Chaque page qui
     existe dans les deux langues est déclarée deux fois, et chacune porte
     les adresses des deux versions (hreflang) : Google sert la française
     aux francophones et l'anglaise aux autres. */
  return [...fixes, ...moteurs, ...secteurs, ...articles].flatMap((e) => {
    const base = {
      lastModified: maj,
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
