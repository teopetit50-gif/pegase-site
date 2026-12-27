import type { NextConfig } from "next";

/* ══════════════════════════════════════════════════════════════════════════
   10/09/2026 — en-têtes de sécurité. Audit : le site était à 0/6 ; Vercel ne
   pose que HSTS. Le manque qui comptait est `X-Frame-Options` — sans lui,
   n'importe quel site pouvait encadrer omegaai.fr dans une iframe et
   l'habiller à sa façon.

   25/09/2026 — phase de sécurisation : la politique de contenu passe du MODE
   RAPPORT au mode APPLIQUÉ. En rapport, elle ne protégeait de rien : aucune
   adresse de rapport n'était déclarée, les violations mouraient dans la
   console de chaque visiteur. Relevé fait avant de l'écrire (accueil, offres,
   tarifs, réservation, contact, modèles, blog) : tout vient de notre origine,
   sauf trois choses, nommées une par une ci-dessous —
     · l'armoire Supabase, appelée DEPUIS le navigateur par le calendrier
       (agenda_public) et la réservation (reserver_audit). Oubliée dans la
       politique en rapport : appliquée telle quelle, elle aurait coupé la
       prise de rendez-vous sans une ligne dans les journaux
       (mémoire csp-connect-src-avale-lappel). L'URL est écrite en dur :
       next.config est évalué au build, où les variables Vercel ne sont pas
       toujours là ;
     · le pixel Meta (script + envois), chargé seulement après consentement ;
     · les images et médias en https, gardés larges : c'est le seul endroit
       où un visuel hébergé ailleurs pourrait apparaître sans qu'on le sache.
   'unsafe-inline' reste nécessaire aux scripts d'amorçage de Next sur des
   pages statiques (un nonce rendrait chaque page dynamique). 'unsafe-eval'
   ne sert qu'au serveur de développement : il sort de la production.
   ═══════════════════════════════════════════════════════════════════════ */
const DEV = process.env.NODE_ENV !== "production";
const ARMOIRE = "https://noepmkkplxshjbmqqxft.supabase.co";
const ARMOIRE_ENV = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");

const POLITIQUE = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${DEV ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""} https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${ARMOIRE} ${ARMOIRE.replace("https://", "wss://")}${ARMOIRE_ENV && ARMOIRE_ENV !== ARMOIRE ? ` ${ARMOIRE_ENV} ${ARMOIRE_ENV.replace("https://", "wss://")}` : ""} https://www.facebook.com https://connect.facebook.net${DEV ? " ws: https://va.vercel-scripts.com" : ""}`,
  "worker-src 'self' blob:",
  /* 09/10/2026 — les lecteurs vidéo de la page Formation du pilotage (/omega/aide) */
  "frame-src 'self' https://www.youtube-nocookie.com https://www.loom.com https://player.vimeo.com",
  "manifest-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(DEV ? [] : ["upgrade-insecure-requests"]),
  /* 25/09/2026 — les rapports partent vers /api/csp (app/api/csp/route.ts),
     qui les écrit dans les journaux Vercel ; report-to pour Chrome et Edge,
     report-uri pour Firefox et Safari. Posés d'abord pour une semaine de
     relevés en mode rapport ; la politique est appliquée le même soir (0
     violation sur huit pages en recette) et les rapports restent : en mode
     appliqué, chaque ligne « [csp] violation » est une ressource BLOQUÉE —
     c'est là qu'on voit si un visuel ou un script manque à la liste. */
  "report-uri /api/csp",
  "report-to csp",
].join("; ");

const EN_TETES_SECURITE = [
  /* HSTS : Vercel pose max-age seul. includeSubDomains couvre app.omegaai.fr
     (déjà en HTTPS) et interdit qu'un sous-domaine soit un jour servi en
     clair ; preload rend l'inscription possible sur hstspreload.org — elle
     reste un geste à faire, à part, et difficile à défaire. */
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Content-Security-Policy", value: POLITIQUE },
  { key: "Reporting-Endpoints", value: 'csp="/api/csp"' },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  /* Coupe le lien entre un onglet ouvert depuis ailleurs et le nôtre
     (window.opener) : ni redirection de l'onglet d'origine, ni fuite par
     fenêtre croisée. Aucune fenêtre surgissante ne parle au site. */
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  /* 06/11 — microphone=(self) : « Dicter un devis » (Daliro) écoute la voix
     dans la page. Avec microphone=() le navigateur refusait le micro sans
     même demander. (self) : nos pages seulement, jamais un cadre d'ailleurs ;
     le navigateur demande toujours l'accord de la personne. */
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(self), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), midi=(), magnetometer=(), gyroscope=(), accelerometer=(), display-capture=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  /* 25/09 — ne pas annoncer le cadriciel dans chaque réponse. */
  poweredByHeader: false,
  /* 01/09 — transitions de page : <ViewTransition> React dans PageShell.
     10/09 — le drapeau `experimental.viewTransition` a DISPARU de Next 16.3 :
     il n'existe plus dans le paquet, et `tsc` refuse la clé. On l'enlève ; le
     composant continue d'être résolu par l'alias React de Next. Si un jour
     `<ViewTransition>` devient introuvable à l'exécution, c'est ici qu'il
     faut regarder — et non dans PageShell. */
  async headers() {
    return [{ source: "/:chemin*", headers: EN_TETES_SECURITE }];
  },
  async redirects() {
    // Historique des routes : /moteurs (jusqu'au 20/07) → /solutions
    // (jusqu'au 25/07) → /offres. La liste comme les fiches vivent désormais
    // sous /offres ; les deux anciennes familles d'URL y sont redirigées en
    // 308 pour ne casser ni les liens externes ni les favoris.
    return [
      /* 14/09 : `www.omegaai.fr` renvoie vers l'apex. Le sous-domaine a servi
         le banc d'essai (projet omega-site-v3, robots fermé) pendant que la
         vitrine vivait sur l'apex ; depuis le portage du 14/09 ce dédoublement
         n'a plus de raison d'être. La règle ne vise que l'hôte www : l'apex
         et les URL *.vercel.app ne sont pas touchés. Elle prend effet le jour
         où www est rattaché au projet qui sert cet arbre (pegase-site2), ou
         au prochain déploiement du banc si www y reste. */
      {
        source: "/:chemin*",
        has: [{ type: "host", value: "www.omegaai.fr" }],
        destination: "https://omegaai.fr/:chemin*",
        permanent: true,
      },
      { source: "/moteurs", destination: "/offres", permanent: true },
      { source: "/solutions", destination: "/offres", permanent: true },
      { source: "/moteurs/:system", destination: "/offres/:system", permanent: true },
      { source: "/solutions/:system", destination: "/offres/:system", permanent: true },
      /* 22/11 (Teo, « le site est trop fouillis ») — /commencer aiguillait
         entre les tarifs des groupes, ceux des PME et les sites web. Depuis
         le passage au discours ERP il n'y a plus qu'une entrée : l'audit.
         Redirection TEMPORAIRE (307) à dessein : la page existe toujours
         dans app/commencer, et un navigateur garde une 308 en mémoire. */
      { source: "/commencer", destination: "/reserver-un-audit", permanent: false },
      /* 30/07 : la page À propos (/contact) est supprimée à la demande de Teo.
         L'URL était dans le header, le pied de page et plusieurs fiches — on
         la redirige vers la page d'audit plutôt que de servir un 404. */
      /* 30/07 : c'est /audit qui disparaît — l'ancienne page, en charte v2.
         La page travaillée (monde .r-*, formules, simulateur, comparatif,
         FAQ) est /reserver-un-audit : les deux autres URL y convergent. */
      /* 08/09 : /contact redevient une vraie page (le service client, WhatsApp +
         contact@omegaai.fr) — la redirection vers /reserver-un-audit est
         retirée. Les navigateurs qui ont mémorisé le 308 le gardent un
         temps ; une visite en navigation privée le confirme. */
      { source: "/audit", destination: "/reserver-un-audit", permanent: true },
      /* 27/12/2026 — Teo : « elle est censée ne plus exister cette page. La
         nouvelle page, c'est censé être studio ». Les deux pages du sur-mesure
         (/offres/sur-mesure, fermée le 23/12, et /sur-mesure) mènent à Omega
         Studio, chacune dans sa langue. Le code reste dans app/sur-mesure et
         app/offres/sur-mesure ; ne plus écrire de lien vers elles. */
      { source: "/offres/sur-mesure", destination: "/studio", permanent: true },
      { source: "/en/offres/sur-mesure", destination: "/en/studio", permanent: true },
      { source: "/sur-mesure", destination: "/studio", permanent: true },
      { source: "/en/sur-mesure", destination: "/en/studio", permanent: true },
      /* 27/12/2026 — Teo : « pourquoi on ferait pas une et même page ? ». /erx
         (ce qu'est un ERX) a rejoint la page Logiciel. Son code reste dans
         app/erx, dont /offres reprend les feuilles et quatre blocs. */
      { source: "/erx", destination: "/offres#erx", permanent: true },
      { source: "/en/erx", destination: "/en/offres#erx", permanent: true },
      /* 23/12/2026 — Teo : « ces pages-là, on les propose plus sur le site,
         elles doivent être inaccessibles », puis « Oui, ferme tout ». Les
         logiciels métier (Daliro, Tamila, Lorani, Tavaro, Tiroma, Ostelo,
         Varelo) n'existent plus : il n'y a qu'Omega, et /metiers a remplacé
         /secteurs le 19/12. Le code reste dans le dépôt. Pour rouvrir une
         page, retirer sa ligne ici (et la remettre dans app/sitemap.ts) ;
         pour un écran, voir aussi LOGICIELS_OUVERTS dans
         components/espace2/portail.ts. Les écrans sont en 307 : un
         navigateur garde une 308 en mémoire. */
      { source: "/secteurs/btp", destination: "/metiers/btp", permanent: true },
      { source: "/secteurs/architectes", destination: "/metiers/architectes", permanent: true },
      { source: "/secteurs/architectes-nivara", destination: "/metiers/architectes", permanent: true },
      /* 26/12/2026 — ces cinq métiers ont leur page dans /metiers. */
      { source: "/secteurs/dentaire", destination: "/metiers/cabinets-dentaires", permanent: true },
      { source: "/secteurs/location-automobile", destination: "/metiers/location-de-voitures", permanent: true },
      { source: "/secteurs/avocats", destination: "/metiers/avocats", permanent: true },
      { source: "/secteurs/hotellerie", destination: "/metiers/hotels", permanent: true },
      { source: "/secteurs/groupes", destination: "/metiers/groupes", permanent: true },
      { source: "/secteurs", destination: "/metiers", permanent: true },
      { source: "/secteurs/:page*", destination: "/metiers", permanent: true },
      { source: "/essai-blocs", destination: "/", permanent: false },
      { source: "/daliro", destination: "/metiers/btp", permanent: false },
      { source: "/lorani", destination: "/metiers/architectes", permanent: false },
      { source: "/:logiciel(tamila|tavaro|tiroma|varelo)", destination: "/metiers", permanent: false },
      { source: "/:espace(espace|espace2)/daliro/:page*", destination: "/metiers/btp", permanent: false },
      { source: "/:espace(espace|espace2)/lorani/:page*", destination: "/metiers/architectes", permanent: false },
      { source: "/:espace(espace|espace2)/:logiciel(tamila|tavaro|tiroma|varelo)/:page*", destination: "/metiers", permanent: false },
      { source: "/espace2/formation/:logiciel(daliro|tamila|lorani|tavaro|tiroma|varelo)", destination: "/espace2/formation", permanent: false },
      /* même jour, « Oui, ferme-les » : la démo de tableau de bord d'un groupe
         (octobre, écran Varelo), que plus aucune page ne propose. */
      { source: "/espace3/:page*", destination: "/metiers", permanent: false },
      /* 24/12/2026 — « Retirer ces pages » : les quatre pages d'agents étaient
         les pages d'accueil des anciens SaaS (CASHD, FILED, FRONTD, RELOAD),
         rapatriées le 11/09. /agents-ia présente les quatre agents : chaque
         ancienne adresse mène à sa ligne. Le code reste dans app/offres/ et
         components/produits/. Pour rouvrir une page : retirer sa ligne ici, la
         remettre dans app/sitemap.ts, lib/langues.ts et outils/en/pages.json. */
      { source: "/offres/relances-impayes", destination: "/agents-ia#relances", permanent: true },
      { source: "/en/offres/relances-impayes", destination: "/en/agents-ia#relances", permanent: true },
      { source: "/offres/factures-fournisseurs", destination: "/agents-ia#factures", permanent: true },
      { source: "/en/offres/factures-fournisseurs", destination: "/en/agents-ia#factures", permanent: true },
      { source: "/offres/demandes-clients", destination: "/agents-ia#demandes", permanent: true },
      { source: "/en/offres/demandes-clients", destination: "/en/agents-ia#demandes", permanent: true },
      { source: "/offres/nouvelles-affaires", destination: "/agents-ia#clients-inactifs", permanent: true },
      { source: "/en/offres/nouvelles-affaires", destination: "/en/agents-ia#clients-inactifs", permanent: true },
      /* 30/07 : /articles devient /blog (reproduction de la référence
         blog.ocoya.com, liste + articles). Slugs inchangés. */
      /* 01/08 : /offres/moteurs n'a jamais existé mais circulait — 404 sèche. */
      { source: "/offres/moteurs", destination: "/offres", permanent: true },
      { source: "/articles", destination: "/blog", permanent: true },
      { source: "/articles/:slug", destination: "/blog/:slug", permanent: true },
      /* 05/08 : les douze fiches moteur deviennent six pages de paquet, et
         l'URL passe du nom de code au slug descriptif. Les six moteurs réels
         pointent vers le paquet qui les contient ; les six qui n'ont jamais
         existé — POSTD, REACH, HIRED, BILLD, STAYD, COLLECT — retombent sur
         la liste des offres plutôt que sur un 404 : ils étaient servis en
         statique depuis fin juillet, donc potentiellement indexés.
         Les vieilles URL /moteurs/payd et /solutions/payd restent servies :
         elles tombent d'abord sur /offres/payd, qui rebondit ici. Deux sauts,
         mais aucune adresse morte depuis juillet. */
      { source: "/offres/payd", destination: "/agents-ia#relances", permanent: true },
      { source: "/offres/answr", destination: "/agents-ia#demandes", permanent: true },
      /* 27/09/2026 — OFFLOAD n'est plus l'ancien moteur de FILED : c'est le
         nouveau nom de RELOAD. Son adresse mène donc à sa ligne, et REPUT
         (le nouveau nom de FRONTD) à la sienne. */
      { source: "/offres/offload", destination: "/agents-ia#clients-inactifs", permanent: true },
      { source: "/offres/reput", destination: "/agents-ia#demandes", permanent: true },
      /* 27/09/2026 — PULSE et VAULT ne sont plus des paquets depuis le 15/09 :
         leurs deux fiches restaient joignables à la main, les derniers
         endroits du site où ces noms s'écrivaient encore. Elles retombent
         sur /offres, comme les moteurs qui n'existent plus. */
      { source: "/offres/brief", destination: "/offres", permanent: true },
      { source: "/offres/point-du-matin", destination: "/offres", permanent: true },
      { source: "/offres/securite", destination: "/offres", permanent: true },
      { source: "/offres/revive", destination: "/agents-ia#clients-inactifs", permanent: true },
      { source: "/offres/publiq", destination: "/agents-ia#clients-inactifs", permanent: true },
      { source: "/offres/postd", destination: "/offres", permanent: true },
      { source: "/offres/reach", destination: "/offres", permanent: true },
      { source: "/offres/hired", destination: "/offres", permanent: true },
      { source: "/offres/billd", destination: "/offres", permanent: true },
      { source: "/offres/stayd", destination: "/offres", permanent: true },
      { source: "/offres/collect", destination: "/offres", permanent: true },
    ];
  },
};

export default nextConfig;
