/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/menu.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   Le menu principal — une seule source pour les deux surfaces (11/09/2026)

   Jusqu'ici la navigation était une liste plate de sept liens (`NAV`, dans
   components/Header.tsx) qui ne servait QU'AU panneau plein écran : le
   header n'affichait aucun lien, à aucune largeur, juste un burger façon
   Qonto. Conséquence : les quatre pages produit rapatriées le 11/09
   (/offres/relances-impayes, …/nouvelles-affaires, …/demandes-clients,
   …/factures-fournisseurs) n'étaient atteignables que par /offres — le
   catalogue entier tenait derrière une seule entrée, et il fallait deux
   clics et un scroll pour arriver sur un produit.

   Le menu devient donc une structure à deux niveaux, lue par les deux
   surfaces pour qu'elles ne puissent plus diverger :
   - le bandeau horizontal du header, à partir de `lg` (composant
     components/ui/navigation-menu.tsx) ;
   - le panneau plein écran, conservé sous `lg`, où les mêmes rubriques se
     DÉPLIENT au doigt (une seule à la fois).

   ─ Les arbitrages hérités de l'ancienne liste, tous conservés ─

   · 25/07 — « Solutions » a disparu : la page liste ET les fiches moteurs
     vivent sous /offres. /solutions et /solutions/[moteur] sont redirigées
     en 308 par next.config.ts, aucun lien externe ne casse.
   · 30/07 — « À propos » saute : Teo ne voulait pas de la page
     (reproduction qonto.com/en/about jugée non conforme).
   · 30/07 — « Articles » devient « Blog » (redirection 308 depuis
     /articles).
   · 03/08 — /modeles, la galerie de vitrines sectorielles : l'entrée que
     comprend un patron qui ne sait pas encore ce qu'est un « moteur ».
   · 05/08 — /tarifs : un patron qui a compris ce qu'est un paquet cherche
     le prix juste après.
   · 07/08 — /vos-donnees est ENTRÉE dans la liste ce jour-là, précisément
     parce qu'elle n'était qu'au pied de page (Teo : « bah nan elle est pas
     dans la liste »). ⚠ Elle passe aujourd'hui sous « Ressources », donc à
     un survol du bandeau au lieu d'un coup d'œil — c'est le seul recul de
     ce chantier, assumé pour tenir cinq entrées au lieu de sept. Elle est
     posée en TÊTE de son groupe pour qu'on la voie en premier dès qu'il
     s'ouvre. Si Teo la veut de nouveau au premier plan, la sortir en
     rubrique simple suffit (`{ label, href }`).
   · 14/09 — les deux entrées de « Votre site » sont renommées (Teo : « les
     noms c'est pas clair »). « Modèles de sites » redisait sa rubrique sans
     rien ajouter, et « Votre site, à prix public » ne disait pas ce qu'on
     trouve sur la page. Les intitulés disent maintenant l'ACTE : « Voir les
     modèles » (regarder, rien à décider) et « Prix et commande » (le prix,
     ce qu'il comprend, le tunnel). Les titres des PAGES ne bougent pas —
     « Votre site, à prix public » reste le <title> de /tarifs/site, il
     travaille pour la recherche, pas pour la navigation.

   · 15/09 — /secteurs est entrée en tête du groupe des offres, puis en est
     RESSORTIE le même jour : Teo a fait supprimer la page (« supprime cette
     page finalement »). Le groupe revient donc à six destinations, et le
     panneau tactile retrouve son défilement à zéro. Noté pour que personne
     ne repropose l'entrée en croyant à un oubli : ce n'est pas le menu qui
     a été arbitré, c'est la page.

   · 24/09 — /secteurs REVIENT, cette fois en rubrique à part, juste après
     « Nos offres » : Teo veut une entrée par métier (« pour les avocats on a
     ça, pour le BTP on a ça »). Les offres classent par PROBLÈME (relances,
     pièces, demandes), les secteurs par MÉTIER ; mélangés, le menu se
     contredirait. Les entrées se lisent dans lib/secteurs.ts : ajouter un
     SaaS là-bas l'ajoute ici. Six rubriques au lieu de cinq : le panneau
     mobile les rend repliées, il tient toujours sans défilement.

   · 25/09 — « Secteurs » RENTRE dans « Nos offres », en seconde colonne.
     Teo : « on peut aussi bien prendre le SaaS BTP et vouloir prendre CASHD
     aussi, mais c'est pas très compréhensible ». Deux rubriques côte à côte
     qui vendent chacune des logiciels faisaient croire à un choix entre
     elles. Un seul panneau, deux colonnes titrées (`colonne`) : « Pour
     toutes les entreprises » et « Pour votre métier », et la vedette dit
     que tout se combine. On n'a PAS renommé en « Par besoin / Par métier » :
     chez les SaaS qui font ça, ce sont les MÊMES produits rangés deux fois ;
     ici ce sont des produits différents, et ce nommage aurait fait croire
     que Daliro est CASHD vu autrement. /secteurs reste la page d'ensemble
     des métiers, atteinte depuis /offres. Cinq rubriques au lieu de six.

   · 10/09 — /offres/sur-mesure : la page n'était atteignable que par un
     lien en bas de /offres. Le seul endroit du site où l'on vend ce qui ne
     rentre dans aucun paquet était donc le seul qu'on ne pouvait pas
     atteindre depuis la navigation. Elle reste dans le groupe des offres,
     en dernier, parce qu'elle se lit comme leur complément — « et si rien
     de tout ça ne correspond ».

   · 22/11 — le site passe au discours ERP (Teo : « le site est trop
     fouillis », puis « oui top, fais ça »). « Nos offres » devient
     « Logiciel » :
     - une entrée « Gestion » en tête. Elle menait d'abord au bloc Gestion
       de l'accueil (`/#gestion`), ce que Teo a lu comme un copier-coller de
       l'accueil ; depuis le soir même elle mène à sa propre page, /gestion,
       décalque du gabarit Crystal AI (21st.dev), acheté par Teo le 23/11 ;
     - les quatre agents sont nommés par ce qu'ils font (Relances, Clients
       inactifs, Demandes clients, Factures fournisseurs), plus par leur
       marque, comme les métiers depuis le 25/09. La marque reste dans
       `marque` : components/reservation/UnSeulAudit.tsx s'en sert pour
       choisir le signe et écrire le nom, il ne change donc pas ;
     - quatre métiers seulement dans le panneau (BTP, avocats, architectes,
       grands groupes) et « Tous les métiers » pour les trois autres, qui
       gardent leur page et leur place sur /secteurs.
     « Votre site » SORT du menu : /modeles et /tarifs/site restent en
     ligne, on y arrive par le pied de l'accueil et par /tarifs. Quatre
     rubriques au lieu de cinq. Seul le contenu change : aucun composant
     ni aucune feuille de style du menu n'est touché.

   · 25/11 — plus aucun métier dans le menu (Teo : « arrête de parler ou
     montrer comme exemple les trucs BTP etc, les SaaS métier ; focus sur
     l'ERP, les agents qu'on vend »). La colonne « Pour votre métier » et
     « Tous les métiers » sortent ; « Logiciel » se range en deux colonnes,
     le logiciel (Gestion, Sur mesure) et les agents. Les pages /secteurs
     restent en ligne, plus rien ne les met en avant.

   · 12/12 — trois pages d'idée entrent dans la colonne « Le logiciel »
     (Teo : « l'idée de l'ERX, le sur-mesure, le fait d'avoir deux choix,
     soit on se branche soit on remplace tout : il manque beaucoup de
     choses », puis « avoir une page spécialement pour un truc »). /erx dit
     ce qu'est un ERX, /garder-ou-remplacer les deux chemins, /sur-mesure
     la construction à la demande. « Sur mesure » mène désormais à
     /sur-mesure ; /offres/sur-mesure reste en ligne, liée depuis /offres,
     l'accueil, le pied et la nouvelle page. Quatre entrées par colonne.

   · 23/12 — « Agents IA pour PME » (/agents-ia) ouvre la colonne « Les
     agents » : la page qui explique ce qu'est un agent avant les quatre
     qui en vendent un.

   · 23/12 — /vos-donnees revient au premier plan, sous « Vos données »,
     après « Cybersécurité » (Teo : « ajoute la page dans la barre du haut,
     parce qu'elle n'y est pas »). Elle quitte « Ressources ».

   ─ Les textes ─

   Ils ne sont pas écrits ici : ce sont ceux des cartes de /offres
   (app/offres/page.tsx, tableau PAQUETS) et des `description` de chaque
   page, resserrés au format d'un menu. Budget visé : 40 à 60 signes par
   entrée, une ligne à 1280 px, deux au maximum. Aucun prix, aucun chiffre
   de traction, aucun nom d'outil — voir les règles maison.
   ══════════════════════════════════════════════════════════════════════ */

export type Entree = {
  href: string;
  label: string;
  /* la ligne grise sous l'intitulé, dans le panneau déroulant. Absente, la
     rangée se rend en une seule ligne (cas des « Ressources »). */
  texte?: string;
  /* 25/09 — le titre de la colonne où l'entrée se range, dans un panneau
     à plusieurs colonnes (« Nos offres »). Les entrées d'une même colonne
     se suivent dans la liste ; le panneau mobile en fait un intertitre. */
  colonne?: string;
  /* 22/11 — la marque du logiciel (CASHD, REPUT…) quand l'intitulé du menu
     dit ce qu'il fait. Lue par UnSeulAudit pour le signe et le nom. */
  marque?: string;
};

export type Rubrique = {
  label: string;
  /* rubrique SIMPLE : un lien direct dans le bandeau, sans chevron. */
  href?: string;
  /* rubrique à panneau : la case large en tête, puis les rangées. */
  vedette?: Required<Omit<Entree, "colonne" | "marque">>;
  entrees?: Entree[];
  /* chemins hors entrées qui allument aussi la rubrique (page d'ensemble
     d'une colonne, par exemple /secteurs) */
  racines?: string[];
};

/* l'intitulé de la rubrique du logiciel : UnSeulAudit la retrouve par lui */
export const RUBRIQUE_LOGICIEL = "Software";

export const MENU: Rubrique[] = [
  {
    label: RUBRIQUE_LOGICIEL,
    vedette: {
      href: "/en/offres",
      label: "All modules",
      texte: "Everything combines, with a single audit.",
    },
    entrees: [
      {
        href: "/en/erx",
        label: "The ERX",
        texte: "Business software, and agents that execute",
        colonne: "The software",
      },
      {
        href: "/en/gestion",
        label: "Operations",
        texte: "Sales, purchasing, inventory, banking, accounting",
        colonne: "The software",
      },
      {
        href: "/en/garder-ou-remplacer",
        label: "Keep or replace",
        texte: "Omega alongside your software, or in its place",
        colonne: "The software",
      },
      {
        href: "/en/sur-mesure",
        label: "Custom",
        texte: "The way you work becomes your software",
        colonne: "The software",
      },
      {
        href: "/en/agents-ia",
        label: "AI agents for small business",
        texte: "What an agent does, and what stays with you",
        colonne: "The agents",
      },
      {
        href: "/en/offres/relances-impayes",
        label: "Follow-ups",
        marque: "CASHD",
        texte: "Follow-ups on quotes and overdue invoices",
        colonne: "The agents",
      },
      {
        href: "/en/offres/nouvelles-affaires",
        label: "Inactive customers",
        marque: "OFFLOAD",
        texte: "Getting back in touch with your former customers",
        colonne: "The agents",
      },
      {
        href: "/en/offres/demandes-clients",
        label: "Customer requests",
        marque: "REPUT",
        texte: "Every request handled, at any hour",
        colonne: "The agents",
      },
      {
        href: "/en/offres/factures-fournisseurs",
        label: "Supplier invoices",
        marque: "FILED",
        texte: "Every invoice read, checked and forwarded",
        colonne: "The agents",
      },
    ],
  },
  /* 22/12/2026 — au premier niveau, comme dans la barre (Teo ne la trouvait pas) */
  { label: "Cybersecurity", href: "/en/cybersecurite" },
  /* 23/12/2026 — idem (Teo : « elle n'y est pas ») : sortie de « Ressources » */
  { label: "Your data", href: "/en/vos-donnees" },
  { label: "Industries", href: "/metiers" },
  { label: "Pricing", href: "/en/tarifs" },
  {
    label: "Resources",
    entrees: [
      {
        href: "/en/reserver-un-audit",
        label: "Book a call",
        texte: "One hour, on us, to walk us through your day.",
      },
      {
        href: "/en/formation",
        label: "Training",
        texte: "Your team trained on video, role by role.",
      },
      {
        href: "/en/blog",
        label: "Blog",
        texte: "Our analyses, for business leaders.",
      },
    ],
  },
];

/* Le panneau mobile a besoin de la liste à plat pour cadencer sa cascade
   d'entrée (un délai par rangée) : on la calcule ici pour que les deux
   surfaces comptent la même chose. La vedette d'un groupe n'y figure qu'une
   fois, en tête de son groupe. */
export const RANGEES: { groupe: string; entrees: Entree[] }[] = MENU.map(
  (r) => ({
    groupe: r.label,
    entrees: r.href
      ? [{ href: r.href, label: r.label }]
      : [...(r.vedette ? [r.vedette] : []), ...(r.entrees ?? [])],
  }),
);

/* Le panneau du téléphone rend les MÊMES CINQ RUBRIQUES que le bandeau, et
   rien de plus : les groupes s'y déplient au doigt au lieu d'être aplatis.

   11/09/2026, deuxième passe. La première version listait les onze
   destinations à la suite, sous trois intitulés de groupe — Teo : « sur la
   version mobile c'est pas des trucs déroulants […] du coup c'est gênant,
   trop chargé ». Il avait raison : le panneau était passé de sept rangées à
   quatorze et débordait de l'écran. Replié, il en fait cinq et tient sans
   défilement.

   `rang` sert la cascade d'entrée : un délai par RUBRIQUE, donc cinq, plus
   les trois boutons du pied. Les entrées d'un groupe n'en ont pas besoin —
   elles apparaissent d'un coup au dépli, pas au chargement du panneau. */
export const GROUPES = MENU.map((r, rang) => ({
  titre: r.label,
  rang,
  /* rubrique simple : une rangée-lien, exactement celle d'avant ce chantier */
  href: r.href,
  seul: Boolean(r.href),
  entrees: (r.href
    ? []
    : [...(r.vedette ? [r.vedette] : []), ...(r.entrees ?? [])]) as Entree[],
}));

/* Cinq rangées, pas onze : le pied enchaîne sa cascade derrière elles. */
export const NB_RANGEES = GROUPES.length;

/* 25/09 — un panneau à plusieurs colonnes (« Nos offres ») : les entrées
   portent le titre de leur colonne, et celles d'une même colonne se
   suivent. On les regroupe dans l'ordre de la liste. Aucune entrée
   titrée : `null`, le panneau garde sa géométrie d'origine. Partagé par
   le bandeau (MenuPrincipal) et le dépli du téléphone (Header). */
export function enColonnes(entrees: Entree[] = []) {
  if (!entrees.some((e) => e.colonne)) return null;
  const colonnes: { titre: string; entrees: Entree[] }[] = [];
  for (const e of entrees) {
    const titre = e.colonne ?? "";
    const derniere = colonnes[colonnes.length - 1];
    if (derniere && derniere.titre === titre) derniere.entrees.push(e);
    else colonnes.push({ titre, entrees: [e] });
  }
  return colonnes;
}

export function rubriqueCourante(pathname: string): string | null {
  for (const r of RANGEES) {
    for (const e of r.entrees) {
      if (pathname === e.href || pathname.startsWith(e.href + "/"))
        return r.groupe;
    }
  }
  for (const r of MENU) {
    if (r.racines?.some((h) => pathname === h || pathname.startsWith(h + "/")))
      return r.label;
  }
  return null;
}
