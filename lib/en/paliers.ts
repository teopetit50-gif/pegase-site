/* GÉNÉRÉ par outils/en/traduire.mjs depuis lib/paliers.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs v4 — grille publique et catalogue des postes (28/08/2026)

   05/09/2026 (demande des associés) : la ligne « Paiement » du comparatif
   ne dit plus « tout se règle à l'installation » — moyen de paiement
   enregistré à la réservation, premier prélèvement à la mise en service
   (même promesse que la FAQ de /tarifs et la note de la grille).

   REVIREMENT ASSUMÉ, décision Teo du 27-28/08 : la v3 interdisait tout
   montant (« le prix sort de vos volumes ») ; le modèle commercial arrêté
   fait l'inverse pour les indépendants et TPE-PME — prix publics, achat
   direct, réunion d'installation incluse. L'ancienne règle ne survit que
   d'un côté : POUR LES STRUCTURES OÙ PLUSIEURS PERSONNES VALIDENT, aucun
   montant ne s'affiche — leur prix sort de l'audit, comme avant.

   ══════════════════════════════════════════════════════════════════════
   GRILLE EN VIGUEUR — 299/790/1990 €/mois (15/09/2026), plus une
   installation facturée à part : 590/790/1490 €.

   CE QU'ELLE REMPLACE. La grille du 01/09 (59/89/119) se justifiait ici
   même par « des points de prix standards » et « si l'on franchit la barre
   des 100 €, autant qu'elle rapporte ». Teo, le 15/09 : « les prix sont
   trop bas, on se base sur rien ». Vérifié — et pire : LES TROIS PALIERS
   VENDAIENT À PERTE. Un artisan coûtait 153 €/mois et se vendait 59 ; une
   PME coûtait 637 €/mois et se vendait 119.

   D'OÙ SORTENT CES TROIS NOMBRES. De PEGASE/calcul-prix.py, dont
   PEGASE/modele-cout-client.md porte la démonstration. Le coût d'un client
   n'est pas l'IA (0,65 centime la pièce, 0,3 % du prix) mais le TEMPS, et
   le temps est porté par le nombre de pièces qui reviennent à un humain.

   POURQUOI 299 ET NON 399. Le premier jet posait 399, arrondi du coût ×
   marge. Contrôle de cohérence : rapporté au plafond, ça faisait 2,66 € la
   pièce contre 1,98 et 1,99 pour les deux autres paliers — l'entrée était
   34 % plus chère à la pièce, sans raison. L'effet se voyait au
   calculateur : à 399 €, sur trois postes sur quatre, il devenait
   IMPOSSIBLE de rentabiliser le palier dès que le travail est fait par
   quelqu'un à 35 €/h chargés — il aurait fallu plus de pièces que le
   plafond du palier n'en autorise. Un palier qui ne se justifie pas à
   l'intérieur de ses propres limites n'est pas un palier. 299 = 150 × 2 €.

   ET L'INSTALLATION SORT DE L'ABONNEMENT : grille-prix-interne.md §4 et
   omega-onboarding §8 l'écrivaient déjà, le site faisait l'inverse. Effet
   de bord réparé au passage : le Chèque TIC porte sur l'installation —
   quand elle valait 0 €, l'argument n'avait aucune assiette.

   Les prix ne vivent QU'ICI ; la fonction SQL reserver_audit en garde sa
   propre copie (source de vérité de l'instantané stocké) : toute
   modification se fait AUX DEUX ENDROITS — la REMISE ANNUELLE aussi
   (0,85 dans la SQL).
   ══════════════════════════════════════════════════════════════════════

   FORMULE ANNUELLE — 02/09/2026 (Teo) : un sélecteur Mensuel | Annuel
   au-dessus des cartes, 15 % de remise sur l'annuel (10 % le 02/09, relevé le 03/09 : sous la norme du marché), l'économie mise en
   évidence « comme ça se fait ». L'annuel est facturé en une fois pour
   douze mois ; le satisfait ou remboursé 30 jours s'applique pareil. Le
   mensuel reste sans engagement, inchangé. PALIERS.prix reste le prix
   MENSUEL de référence — l'annuel se DÉRIVE (prixAnnuel & co), il ne se
   stocke pas ici. RÈGLE D'ARRONDI (02/09, relecture — la même que la
   SQL, qui est la source de vérité de l'instantané stocké) : l'équivalent
   mensuel remisé est arrondi à l'euro INFÉRIEUR, puis multiplié par 12.
   Un round(mensuel × 12 × 0,9) donnerait 637 / 961 / 1285, non
   divisibles par 12 : le client lisait « 80 €/mois — facturé 961 € par
   an » (80 × 12 ≠ 961) et la base figeait 960. Chiffres actés :
   600 / 900 / 1212 €/an, soit 50 / 75 / 101 €/mois, économie 108 / 168 /
   144 € par an.

   07/09/2026 — LE TEXTE DE LA GRILLE RÉÉCRIT (Teo : « pas très pro,
   pas assez détaillé ; le principe d'Omega c'est une machine qui construit
   des systèmes puissants »). Les noms des postes décrivaient des corvées
   (« la paperasse traitée »), les résumés étaient des slogans d'une
   ligne, les promesses des paliers du remplissage et les quatre points
   identiques d'une carte à l'autre. Désormais : un nom en nom commun,
   même grammaire pour les quatre ; un résumé qui donne le PÉRIMÈTRE —
   ce que le système lit, décide, écrit, et ce qui reste sous validation ;
   une promesse par palier qui dit ce que la machine fait à ce niveau ;
   des points propres à chaque carte, sans code interne (PULSE, VAULT
   sont dits par leur résultat). Règle intacte : chaque phrase redit un
   fait posé dans lib/content.ts — rien qui n'existe pas.

   Le critère qui sépare les deux mondes n'est pas la taille mais QUI
   VALIDE : une personne qui tient les outils → grille ; plusieurs
   services qui se partagent la validation → audit d'abord. C'est le
   déterminant réel du coût d'installation (entretiens individuels,
   points de validation — voir les formats « Entreprise & équipes »).

   08/09/2026 — TROIS CHAMPS DE PLUS, décision de l'associé :
   · Palier.teinte (« bleu » | « or » | « nuit ») : les trois têtes de
     carte de /tarifs avaient le même gris (seule « Trois postes » était
     dorée) — « on dirait que c'est la même chose ». Un poste part bleu
     calme, Trois postes garde l'or, Tout Omega arrive en nuit ;
   · Palier.badge sur « Tout Omega » (« Le plus complet ») : la dernière
     carte doit attirer, pas seulement coûter plus cher ;
   · Poste.court et SUR_MESURE.court : une ligne factuelle tirée du
     résumé long, pour les tuiles de la grille où le texte du 07/09
     prenait toute la carte. Le résumé long RESTE : la page Mon compte
     (AbonnementCarte) s'en sert, et il y a la place de le lire.

   15/09/2026 — PASSE DE REGISTRE (Teo : « trop amateur, plus pro, genre
   Qonto, des termes précis »). Les promesses de palier, les points, le
   comparatif, la carte sur mesure, le volet grande structure et tous les
   textes du calculateur passent au vocabulaire de la facturation :
   tarification à l'usage, volumétrie, échéance, périmètre, résiliation,
   réversibilité. Aucun montant, aucun plafond, aucune règle de calcul ne
   bouge — seules les chaînes affichées changent. Deux pièges vus en
   chemin : PORTES.critere avait une COPIE littérale dans
   CARTE_SUR_MESURE.note (les deux se corrigent), et l'aide de la ligne
   « Pièces comprises » disait encore « les moteurs », mot proscrit depuis
   le 14/09. Charte : OMEGA/DOCTRINE-TEXTES-SAAS.md, partie III.
   ══════════════════════════════════════════════════════════════════════ */

/* ——— les quatre postes facturables (mêmes slugs que /offres) ——— */

export type Poste = {
  id: "cashd" | "reload" | "frontd" | "filed";
  system: string;
  nom: string;
  slug: string; // page /offres/<slug>
  resume: string;
  /* 08/09 — la ligne courte des tuiles de la grille (≤ 75 caractères) */
  court: string;
};

/* 08/09/2026 — DEUX LONGUEURS DE TEXTE PAR POSTE. Le résumé long du
   07/09 (Teo) donne le périmètre complet — il sert la page Mon compte,
   où chaque poste a une carte pour lui. Dans la grille de /tarifs, ces
   quatre paragraphes empilés dans une carte de 280 px noyaient le choix
   (l'associé : « trop de texte ») : `court` en garde UNE ligne factuelle,
   tirée du résumé, sans code interne — le nom du poste fait le reste. */
export const POSTES: Poste[] = [
  {
    id: "cashd",
    system: "CASHD",
    nom: "Quote and invoice follow-ups",
    slug: "relances-impayes",
    resume:
      "Every unanswered quote and every overdue invoice is followed up at D+3, D+7 and D+21, with a message written according to the amount, the delay and the customer's history. Nothing sent without your approval.",
    court: "Unanswered quotes and overdue invoices followed up at D+3, D+7 and D+21.",
  },
  {
    id: "frontd",
    system: "REPUT",
    nom: "Replies to customer requests",
    slug: "demandes-clients",
    resume:
      "Requests received by email and WhatsApp (opening hours, prices, availability, appointments) get a reply at any hour, drawn from the knowledge base you approved. Every satisfied customer is invited to leave a review.",
    court: "Replies at any hour to requests received by email and WhatsApp.",
  },
  {
    id: "reload",
    system: "OFFLOAD",
    nom: "Inactive customer follow-ups",
    slug: "nouvelles-affaires",
    resume:
      "Your inactive customers are identified in your sales history, ranked by value, then contacted one by one. Services coming due again and orders nobody came to pick up go into the same list.",
    court: "Inactive customers contacted again, due dates and pending orders picked up.",
  },
  {
    id: "filed",
    system: "FILED",
    nom: "Supplier invoices and accounting documents",
    slug: "factures-fournisseurs",
    resume:
      "Every supplier invoice is read whatever its format, its amounts extracted and cross-checked, the document filed by supplier and sent to accounting in a complete folder.",
    court: "Supplier invoices read, checked, filed, sent to accounting.",
  },
];

/* 24/11/2026 — dans une adresse, un poste s'écrit par le slug de son offre
   (« relances-impayes »), plus par son identifiant interne : l'adresse se
   lit dans la barre du navigateur et reste dans le source de la page. Les
   anciens identifiants restent LUS, pour qu'un lien déjà envoyé ouvre
   toujours la bonne estimation. L'identifiant interne, lui, ne change pas :
   c'est celui que reçoit la fonction SQL de /installation. */
export const cleUrlDuPoste = (id: string) => POSTES.find((p) => p.id === id)?.slug ?? id;

export const postesDepuisUrl = (brut: string | null | undefined): Poste[] => {
  const demandes = (brut ?? "").split(",").map((x) => x.trim());
  return POSTES.filter((p) => demandes.includes(p.slug) || demandes.includes(p.id));
};

/* ——— la cinquième ligne des cartes (07/09/2026, Teo : « une option pour
   faire comprendre qu'Omega peut tout faire ») ———
   Pas un poste de plus : une ligne sous les quatre, dans chaque carte, qui
   dit que ce qui n'est pas dans la liste se construit aussi. Elle ne se
   coche pas — elle mène à /offres/sur-mesure, où la promesse est cadrée
   (devis avant tout engagement). Le texte redit celui de cette page. */
export const SUR_MESURE = {
  nom: "A role specific to your trade",
  resume:
    "The task that costs you the most isn't on the list? It gets built on the same foundations: your tools, your rules, your approval. The scope and the quote are written before any commitment.",
  /* 08/09 — la ligne courte de la tuile (même règle que Poste.court) */
  court: "A task not on the list? It gets built on the same foundations.",
  cta: "Describe your case",
  href: "/offres/sur-mesure",
};

/* 15/09/2026 — la table COMPRIS (PULSE / VAULT et leurs slugs) est retirée :
   elle n'existait que pour fabriquer les deux liens du bas de la grille, et
   le site ne montre plus que les quatre paquets qui s'installent. Ce que les
   deux faisaient est toujours dit — « le point du matin et les verrous,
   compris dès le premier jour » — mais comme une garantie, sans nom de code
   et sans page où aller. */

/* ——— la grille ——— */

export type Palier = {
  id: "un" | "trois" | "complet";
  nom: string;
  prix: number; // €/mois TTC — grille du 15/09/2026 (voir l'en-tête)
  sousPrix: string;
  /* 15/09 — LE PLAFOND DE VOLUME, la variable qui manquait à la grille : le
     nombre de pièces traitées par mois, tous postes confondus (factures lues,
     demandes reçues, relances parties, reprises de contact). C'est lui qui
     porte notre coût — une pièce sur dix revient à un humain — et la valeur
     rendue au client. Au-delà du dernier plafond, le prix sort d'un devis.
     ATTENTION : ce plafond ne vient PAS du coût technique. L'IA coûte
     0,65 centime la pièce, soit 0,3 % du prix à tous les paliers ; elle ne
     freine rien. Le plafond est celui du TEMPS HUMAIN de rattrapage. Si le
     taux d'anomalie baisse, il peut monter beaucoup, au même prix. */
  plafond: number;
  /* 15/09 — l'installation, facturée à part et une seule fois (en-tête) */
  installation: number;
  /* combien de postes le visiteur coche — null : tous, rien à choisir */
  aChoisir: number | null;
  /* 08/09 — la couleur de la tête de carte (voir l'en-tête) : trois têtes
     distinctes, la dernière en nuit pour que « Tout Omega » se voie */
  teinte: "bleu" | "or" | "nuit";
  phare?: boolean;
  badge?: string;
  promesse: string;
  points: string[];
};

export const PALIERS: Palier[] = [
  {
    id: "un",
    nom: "One role",
    prix: 299,
    sousPrix: "per month, no commitment",
    plafond: 150,
    installation: 590,
    aChoisir: 1,
    teinte: "bleu",
    promesse:
      "One task handled end to end. You approve before each message is sent.",
    points: [
      "One role of your choice among the four",
      "Up to 150 documents processed per month",
      "Connected to your existing tools, no migration",
    ],
  },
  {
    id: "trois",
    nom: "Three roles",
    prix: 790,
    sousPrix: "per month, no commitment",
    plafond: 400,
    installation: 790,
    aChoisir: 3,
    teinte: "or",
    phare: true,
    badge: "Recommended",
    promesse:
      "Three tasks handled, a single approval queue.",
    points: [
      "Three roles of your choice among the four",
      "Up to 400 documents processed per month",
      "Shared approval queue and activity log",
    ],
  },
  {
    id: "complet",
    nom: "All of Omega",
    prix: 1990,
    sousPrix: "per month, no commitment",
    plafond: 1000,
    installation: 1490,
    aChoisir: null,
    teinte: "nuit",
    badge: "The most complete", // 08/09 (associé) : la dernière carte doit attirer
    promesse:
      "All four agents, from admin to sales.",
    points: [
      "All four roles active from go-live",
      "Up to 1,000 documents processed per month",
      "Shared approval queue and activity log",
    ],
  },
];

/** Prix d'un choix de postes — même barème que la fonction SQL. */
export function prixPour(nb: number): number {
  if (nb <= 1) return 299;
  if (nb <= 3) return 790;
  return 1990;
}

/* ══════════════════════════════════════════════════════════════════════
   LE PRIX CONTINU (15/09/2026, Teo) — « le pricing doit évoluer et se
   modifier en fonction des dossiers ; là ça reste les mêmes prix, genre
   1990 ; c'est censé être des chiffres qui varient, ça peut être 146 €
   pour le deuxième ».

   CE QUE ÇA REMPLACE. Les trois montants de PALIERS étaient des paliers
   au sens fort : quel que soit le volume, on retombait sur 299, 790 ou
   1990. Deux clients aux volumes très différents payaient pareil, et le
   chiffre redevenait une étiquette — exactement le reproche d'origine.

   POURQUOI ÇA NE CONTREDIT RIEN. La grille arrêtée le matin même EST une
   droite : 299/150, 790/400 et 1990/1000 valent 1,99 · 1,98 · 1,99 € la
   pièce. Le prix continu ne change donc pas le barème, il l'expose. Les
   trois montants de PALIERS restent en place comme REPÈRES (ils servent
   au comparatif, à /installation et à l'instantané stocké quand aucun
   volume n'a été saisi), mais ce qui s'affiche au visiteur qui a répondu
   est désormais calculé.

   LE PLANCHER. Un client coûte du temps même à volume nul : le rituel
   hebdomadaire et le support ne dépendent pas des pièces (~85 min/mois,
   voir PEGASE/calcul-prix.py). 149 € couvre ce socle avec une marge fine.
   En dessous, chaque client ferait perdre de l'argent quel que soit son
   volume.

   LE PLAFOND. Au-delà de PLAFOND_GRILLE pièces, on sort de la grille :
   à ce volume le coût dépend de qui valide et de combien de sociétés, pas
   du nombre de pièces. C'est l'audit qui prend, comme avant.
   ══════════════════════════════════════════════════════════════════════ */

/** Ce que coûte une pièce traitée, par mois. Relevé sur la grille du
    15/09 : les trois paliers valaient 1,99 · 1,98 · 1,99 € la pièce. */
export const TARIF_PIECE = 2;

/** Le socle incompressible : rituel hebdomadaire et support ne dépendent
    pas du volume. En dessous, un client fait perdre de l'argent. */
export const PLANCHER_MENSUEL = 149;

/** Au-delà, le prix ne se calcule plus : il sort d'un audit. */
export const PLAFOND_GRILLE = 1000;

/* ══════════════════════════════════════════════════════════════════════
   RÈGLE ABSOLUE (15/09/2026, Teo) — LE VISITEUR NE VOIT JAMAIS UN GAIN
   PLUS PETIT QUE LE PRIX.

   « Faut jamais que le client voie un prix négatif, genre vous économisez
   100 mais on facture 150 : c'est impossible ça. »

   Ce que ça interdit, exactement : afficher côte à côte un montant récupéré
   et un abonnement plus cher. Une page qui fait cette soustraction devant le
   client démontre elle-même que l'offre ne vaut pas son prix.

   ET LA VARIANTE SOURNOISE, interdite au même titre : un net positif mais
   dérisoire. « = 14 € net par mois » sous un abonnement à 756 € passe tous
   les tests naïfs (le net est positif) et se lit pourtant comme un aveu.
   D'où un SEUIL, et non un simple test de signe.

   POURQUOI CE N'EST PAS QU'UN PROBLÈME D'AFFICHAGE. À 30 €/h, la valeur
   récupérée vaut ≈ 1,99 € la pièce pour un prix de 2 € la pièce : le net est
   structurellement nul. Le temps seul ne vend pas Omega à quelqu'un dont
   l'heure coûte peu — c'est un fait du modèle, pas un bug. Dans ce cas on
   n'affiche AUCUNE soustraction : on dit ce que le système fait en heures,
   et on renvoie à l'audit, qui chiffre ce que le temps ne capture pas
   (devis sans réponse, factures échues, clients jamais rappelés).

   L'invariant à tenir, testé dans PEGASE/test-regle-gain.md :
   si `viable` est faux, AUCUN montant d'économie ne s'affiche.
   ══════════════════════════════════════════════════════════════════════ */

/** La marge minimale pour qu'une soustraction ait le droit de s'afficher :
    le net doit valoir au moins ce pourcentage du prix. En dessous, l'offre
    ne se défend pas sur le temps seul, et on ne fait pas semblant. */
export const MARGE_MINIMALE = 0.15;

/** Le prix mensuel pour un volume de pièces — null au-delà de la grille.
    C'est LA fonction du prix public depuis le 15/09 ; `prixPour` ne sert
    plus qu'aux repères et aux cas où aucun volume n'a été saisi.
    Jumelle de la fonction SQL reserver_audit : toute modification se fait
    AUX DEUX ENDROITS. */
export function prixPourVolume(pieces: number): number | null {
  if (pieces <= 0) return null;
  if (pieces > PLAFOND_GRILLE) return null;
  return arrondiCommercial(
    Math.max(PLANCHER_MENSUEL, Math.round(pieces * TARIF_PIECE)),
  );
}

/** L'ARRONDI COMMERCIAL (15/09/2026, Teo) — « ça donne un chiffre genre un
    arrondi ; si c'est genre 123, bah on le met à 129 ».

    `pièces × 2` tombe toujours sur un nombre PAIR : 720, 792, 1 200. Ça ne
    se lit pas comme un prix, ça se lit comme le résultat d'un calcul — et
    un résultat de calcul, ça se discute. On monte au montant terminé par 9
    juste au-dessus : 720 → 729, 1 200 → 1 209, 149 → 149.

    TOUJOURS AU-DESSUS, jamais en dessous : le brut est ce que le volume
    coûte, on ne vend pas sous son propre calcul. L'écart vaut 9 € au plus.

    PAS de paliers d'arrondi (49/99/149/199…) : à 1 500 € la marche suivante
    aurait été 1 990, soit 490 € pris au client par le seul effet de
    l'arrondi. Une règle unique, à la dizaine, partout.

    JUMELLE DE LA FONCTION SQL reserver_audit (v3.4, appliquée le 15/09) :
    les deux ne se séparent jamais, sinon l'écran annonce 1 209 € et la base
    fige 1 200. La SQL se pose TOUJOURS en premier. */
export function arrondiCommercial(montant: number): number {
  return Math.ceil((montant + 1) / 10) * 10 - 1;
}
/** L'installation du palier correspondant — facturée à part, une seule fois,
    et non plus « comprise ». Même barème que la fonction SQL. */
export function installationPour(nb: number): number {
  if (nb <= 1) return 590;
  if (nb <= 3) return 790;
  return 1490;
}

/** Le palier qui couvre ce volume mensuel de pièces — null au-delà de la
    grille, c'est-à-dire quand le prix doit sortir d'un audit. */
export function palierPourVolume(pieces: number): Palier | null {
  return PALIERS.find((p) => pieces <= p.plafond) ?? null;
}

/** Quels postes une carte compte, quand le visiteur n'a rien coché dedans.

    Le calculateur est rempli une fois, mais les cartes « Un poste » et
    « Trois postes » ne savent pas LESQUELS. Plutôt que de les laisser
    muettes — le visiteur aurait rempli le formulaire pour voir deux cartes
    sur trois rester à « À calculer » —, on retient les postes où il a le
    plus de volume : c'est ce qu'un acheteur rationnel automatise en premier,
    et c'est le chiffre le plus haut, donc jamais une bonne surprise qu'on
    devrait retirer ensuite. Dès qu'il coche lui-même, son choix prime. */
export function postesPourCarte(
  saisie: SaisieVolumes,
  aChoisir: number | null,
  choisis: readonly string[],
): string[] {
  if (aChoisir === null) return POSTES.map((x) => x.id);
  if (choisis.length === aChoisir) return [...choisis];
  return QUESTIONS_VOLUME.map((q) => ({
    id: q.posteId,
    pieces: (saisie[q.posteId] ?? 0) * q.coefficient,
  }))
    .filter((x) => x.pieces > 0)
    .sort((a, b) => b.pieces - a.pieces)
    .slice(0, aChoisir)
    .map((x) => x.id);
}

/** Les pièces mensuelles d'une SÉLECTION de postes — c'est ce qui permet
    aux trois cartes d'afficher trois prix différents à partir des mêmes
    réponses : chacune ne compte que les postes qu'elle comprend. */
export function piecesPourPostes(saisie: SaisieVolumes, postes: readonly string[]): number {
  return Math.round(
    QUESTIONS_VOLUME.filter((q) => postes.includes(q.posteId)).reduce(
      (t, q) => t + (saisie[q.posteId] ?? 0) * q.coefficient,
      0,
    ),
  );
}

/* ——— la formule annuelle (02/09/2026) ———
   UNE seule constante à changer pour bouger la remise — et sa jumelle
   dans la fonction SQL reserver_audit (voir l'en-tête). */

export const REMISE_ANNUELLE = 0.15; // 03/09 (Teo) : 10 % → 15 %, dans la norme du marché (15-20 %)

export type Periodicite = "mensuel" | "annuel";

/** Ce qu'on facture en une fois pour douze mois : l'équivalent mensuel
    remisé arrondi à l'euro inférieur, × 12 — MÊME règle que la fonction
    SQL reserver_audit (floor(v_prix * 0.85) * 12), voir l'en-tête. */
export function prixAnnuel(mensuel: number): number {
  return Math.floor(mensuel * (1 - REMISE_ANNUELLE)) * 12;
}

/** Ce que l'annuel fait gagner sur l'année — le chiffre qu'on met en avant. */
export function economieAnnuelle(mensuel: number): number {
  return mensuel * 12 - prixAnnuel(mensuel);
}

/** Le mensuel équivalent de l'annuel — le grand chiffre de la carte. Un
    entier par construction (prixAnnuel est un multiple de 12) ; le round
    ne coûte rien et protège d'une virgule flottante capricieuse. */
export function equivalentMensuel(mensuel: number): number {
  return Math.round(prixAnnuel(mensuel) / 12);
}

/** Lit une périodicité venue de l'extérieur (paramètre d'URL, colonne) :
    tout ce qui n'est pas « annuel » retombe sur le mensuel, le défaut. */
export function lirePeriodicite(v: unknown): Periodicite {
  return v === "annuel" ? "annuel" : "mensuel";
}

/* ——— les deux portes : qui valide ? ———
   Servent le bandeau d'orientation de /tarifs et le panneau TPE de
   /reserver-un-audit. La formulation évite « petite / grosse entreprise » :
   ce qui change le prix, c'est la structure de validation. */

export const PORTES = {
  critere: "The cost depends on your approval structure, not on your revenue.",
  solo: {
    titre: "Centralized approval",
    texte:
      "For a freelancer, a micro-business or an SME, one or two people see the requests, quotes and invoices go by, and approve what goes out. The estimate on this page applies, and the audit confirms it.",
  },
  equipe: {
    titre: "Approval spread across departments",
    texte:
      "When reception, accounting and operations each approve within their own scope, the cost depends on the number of rule sets to write. The assessment first measures volumes department by department, then the quote follows.",
  },
};

/* ——— le comparatif des paliers (05/09/2026) ———
   /tarifs reprend le DESIGN de /reserver-un-audit (demande Teo, 05/09 :
   « le même design, les infos de tarifs restent »). La page audit compare
   ses formats dans un tableau ; celui-ci compare les paliers avec les
   mêmes lignes de six colonnes. Aucune règle nouvelle : chaque cellule
   redit un fait déjà posé ailleurs sur la page (points des cartes, note
   TTC, « ce que nous ne facturons jamais », FAQ). Les montants sont
   DÉRIVÉS de PALIERS — jamais recopiés. */

export type LignePaliers = {
  libelle: string;
  aide: string;
  valeurs: [string, string, string];
};

export type FamillePaliers = {
  titre: string;
  /* les deux premières familles sont visibles, la suivante est derrière
     le bouton « Voir tous les points » — comme sur la page audit */
  repliee?: boolean;
  lignes: LignePaliers[];
};

const NBSP = " ";
const REMISE_PCT_TXT = Math.round(REMISE_ANNUELLE * 100);
const meme = (v: string): [string, string, string] => [v, v, v];
const parPalier = (f: (p: Palier, i: number) => string): [string, string, string] =>
  PALIERS.map(f) as [string, string, string];

/* 15/09, correctif — LE COMPARATIF SUIT LES VOLUMES, COMME LES CARTES.
   Ses lignes de prix lisaient `p.prix`, les trois repères de PALIERS : sous
   des cartes qui affichaient 220 / 620 / 800 €, le tableau redisait
   299 / 790 / 1 990 € et son bouton emmenait sur ce dernier montant. Il
   prend donc les prix et les volumes du haut de page. Sans volumes saisis
   la section n'est pas rendue ; les valeurs par défaut ne servent qu'aux
   repères (et au typage), elles ne s'affichent jamais devant un visiteur
   qui a répondu. */
/* 15/09, dernière passe — LE COMPARATIF NE COMPARE PLUS DES PRIX.
   Ses trois lignes de facturation (mensuel, annuel, économie) et la ligne
   d'installation n'étaient QUE des montants : elles sont sorties avec le
   reste des prix du site. Ce qui reste se compare sans euro — périmètre,
   volumétrie, engagement, réversibilité — et le paramètre `prix` a
   disparu de la signature, faute d'emploi. */
export function comparatifPaliers(
  volumes: readonly [number, number, number] = PALIERS.map((p) => p.plafond) as unknown as [
    number,
    number,
    number,
  ],
): FamillePaliers[] {
  return [
  {
    titre: "Scope and volume",
    lignes: [
      {
        libelle: "Included volume",
        aide: "All the units processed by the system: invoices read, requests received, follow-ups sent, re-engagements. Volume is what determines the amount, never the number of users.",
        valeurs: parPalier((_p, i) => `${volumes[i].toLocaleString("fr-FR")} per month`),
      },
      {
        libelle: "Roles in service",
        aide: "Among the four: follow-ups, customer requests, inactive customers, supplier invoices.",
        valeurs: parPalier((p) =>
          p.aChoisir === null ? "All four, in service" : `${p.aChoisir}, of your choice`,
        ),
      },
      {
        libelle: "Daily report",
        aide: "The morning briefing: the previous day's activity and the documents waiting for your approval, sent every morning. Included in every tier.",
        valeurs: meme("Included"),
      },
      {
        libelle: "Approval before sending",
        aide: "No document goes out without human approval. Included in every tier.",
        valeurs: meme("Included"),
      },
    ],
  },
  {
    titre: "Billing and commitment",
    lignes: [
      {
        libelle: "Monthly, no commitment",
        aide: "Cancellation takes effect at the end of the current month, when sending stops.",
        valeurs: meme("Available"),
      },
      {
        libelle: `Annual, −${REMISE_PCT_TXT}${NBSP}%`,
        aide: "Billed once for twelve months, discount deducted. The 30-day money-back guarantee applies under the same conditions.",
        valeurs: meme("Available"),
      },
      {
        libelle: "Subscription amount",
        aide: "It is indexed on the number of documents processed and on the share of them that goes to an operator. Both figures are measured at the audit, from your exports.",
        valeurs: meme("Set at the audit"),
      },
      {
        libelle: "Beyond the included volume",
        aide: "You're notified before you go over: the next tier applies, or the scope is adjusted with you.",
        valeurs: meme("Notified in advance, never billed without agreement"),
      },
      {
        libelle: "Per-user billing",
        aide: "The amount is indexed on the volume processed, never on the number of accounts opened.",
        valeurs: meme("None"),
      },
      {
        libelle: "Success fee",
        aide: "No percentage is taken on the amounts collected.",
        valeurs: meme("None"),
      },
    ],
  },
  {
    titre: "Go-live and reversibility",
    repliee: true,
    lignes: [
      {
        /* 15/09/2026 — L'INSTALLATION SE FACTURE. Elle était « comprise »
           depuis le 28/08, contre notre propre doctrine : grille-prix-interne
           §4 et omega-onboarding/00-procedure-onboarding.md §8 écrivent toutes
           deux que confondre installation et abonnement revient à financer
           l'installation avec les mois suivants, donc à perdre sur un client
           qui part à trois mois. La procédure chiffre 5 h 20 au minimum ;
           « 45 min » ne décrivait que la réunion visible. */
        libelle: "Installation",
        aide: "Connecting your tools, bringing over your history and running in the system until the first real message. Billed only once, at go-live.",
        valeurs: meme("Billed once, priced in the quote"),
      },
      {
        libelle: "Specific connection",
        aide: "Uncommon business software, a large history to bring over.",
        valeurs: meme("Priced before any commitment"),
      },
      {
        /* 05/09 (relecture) — la ligne disait encore « tout se règle à la
           réunion d'installation » sous une FAQ qui dit le contraire :
           même promesse que la FAQ et la note de la grille, mot pour mot */
        libelle: "Payment",
        aide: "Card or SEPA direct debit registered at booking. Nothing is charged before the end of setup: on go-live day, the setup is billed and the first subscription payment goes out.",
        valeurs: meme("At go-live"),
      },
      {
        libelle: "Money-back guarantee",
        aide: "No justification required, on monthly or annual plans.",
        valeurs: meme("30 days"),
      },
      {
        libelle: "Changing tiers",
        aide: "The amount follows the number of roles in service and the volume they process.",
        valeurs: meme("At any time, no fees"),
      },
      {
        libelle: "Data reversibility",
        aide: "The full export is handed over to you on cancellation, unconditionally and at no cost.",
        valeurs: meme("Full export, no fees"),
      },
      {
        /* 15/09 — la ligne avait cessé d'avoir un sens : le dispositif porte
           sur l'installation, et l'installation valait 0 €. La subvention
           n'avait aucune assiette. Elle en a une de nouveau. */
        libelle: "Chèque TIC",
        aide: "Guadeloupe Region: the scheme can fund part of the setup, never the subscription. Eligibility is checked before booking.",
        /* 15/09, dernière passe — le reste à charge était calculé sur le prix
           d'installation : c'était le dernier montant du comparatif, et il
           part avec les autres. Le TAUX, lui, est un fait public du
           dispositif régional et pouvait s'écrire ; Teo l'a retiré le
           07/12/2026 (aucun chiffre du Chèque TIC sur le site). */
        valeurs: meme("Part of the setup"),
      },
    ],
  },
  ];
}

/** Le comparatif sur les repères de PALIERS — ce que voyait la page avant
    le prix continu. Gardé pour les surfaces qui n'ont pas de volumes. */
export const COMPARATIF_PALIERS: FamillePaliers[] = comparatifPaliers();

/* ——— LA QUATRIÈME CARTE : SUR MESURE, SANS MONTANT (15/09/2026, Teo) ———

   La grille montrait trois paliers chiffrés et renvoyait le sur-mesure à
   une ligne discrète au bas de chaque carte (SUR_MESURE, 07/09). Il prend
   maintenant sa place de palier à part entière, en quatrième colonne,
   avec « Sur devis » là où les autres portent un prix.

   POURQUOI IL N'EST PAS DANS `PALIERS` : cette liste est le barème, et
   trois choses en dépendent qu'un quatrième élément casserait en silence —
   la fonction SQL reserver_audit (qui garde sa copie des trois prix),
   `prixPour`, et le comparatif, dont chaque ligne tient exactement trois
   valeurs. Le sur-mesure n'a pas de prix à comparer : toutes ses cellules
   diraient « ça dépend ». Il vit donc à côté, et la carte est rendue à
   part dans components/tarifs/Grille.tsx.

   CE QUE LA CARTE A LE DROIT DE DIRE : rien de neuf. Elle reprend le
   périmètre de /offres/sur-mesure (SUR_MESURE.resume) et le critère des
   deux portes (PORTES.critere / PORTES.equipe) — un prix ne s'affiche pas
   quand plusieurs services se partagent la validation, c'est la règle
   d'origine de la v3, restée en vigueur de ce côté-là.

   PAS DE PÉRIODICITÉ : l'interrupteur mensuel / annuel ne touche pas
   cette carte — il n'y a pas de montant à remiser. */

export type CarteSurMesure = {
  id: "sur-mesure";
  nom: string;
  promesse: string;
  /* ce qui s'affiche à la place du prix, et les deux lignes dessous */
  prixTexte: string;
  sousPrix: string;
  note: string;
  /* les deux cas qui mènent ici — même rangée que le choix des postes */
  casTitre: string;
  cas: string[];
  /* la rangée « Compris dans le palier » des autres cartes */
  pointsTitre: string;
  points: string[];
  cta: string;
  /* le lien de la ligne sous le bouton, vers la page qui cadre l'offre */
  enSavoirPlus: string;
  href: string;
};

export const CARTE_SUR_MESURE: CarteSurMesure = {
  id: "sur-mesure",
  nom: "Custom",
  promesse:
    "For a need outside the catalog, or several departments with different rules.",
  prixTexte: "Quoted",
  sousPrix: "set after assessment",
  note: "The cost depends on your approval structure, not on your revenue.",
  casTitre: "Scope concerned",
  cas: [
    "A process outside the four roles",
    "Several departments with different approval rules",
    "Uncommon software to connect",
  ],
  pointsTitre: "Included in the quote",
  points: [
    "An assessment that measures your volumes before any pricing",
    "The same technical base: your tools, your rules, your approval",
    "Scope, setup and price written before any commitment",
  ],
  cta: "Describe your need",
  enSavoirPlus: "See the custom offer",
  href: SUR_MESURE.href,
};

/* ——— LES DEUX MONDES, AU-DESSUS DES CARTES (15/09/2026, Teo) ———

   « Un autre bouton pour changer le truc : soit on est PME, soit grosse
   structure, ce qui changerait du coup les prix. » Le sélecteur est posé
   à côté de l'interrupteur de facturation, et il bascule la grille entre
   les DEUX PORTES déjà écrites plus haut (`PORTES`) — qui, jusqu'ici,
   n'étaient dites nulle part sur la page depuis la refonte du 14/09.

   CE QUI CHANGE, ET CE QUI NE CHANGE PAS. Côté « Grande structure », les
   quatre cartes gardent leurs postes et leurs paliers — un poste, trois,
   les quatre, ou le sur-mesure : ce sont des PÉRIMÈTRES, ils ne dépendent
   pas de la taille. Ce qui change, c'est le prix : il disparaît. C'est la
   règle d'origine, jamais levée — quand plusieurs services se partagent la
   validation, aucun montant ne s'affiche, parce que le coût d'installation
   dépend du nombre d'entretiens et de points de validation, pas du chiffre
   d'affaires.

   POURQUOI PAS UNE SECONDE GRILLE CHIFFRÉE (arbitrage du 15/09) : il
   aurait fallu inventer trois montants, et les poser AUSSI dans la
   fonction SQL reserver_audit, qui garde sa propre copie des prix. Teo a
   tranché pour la bascule vers l'audit.

   CE QUI DISPARAÎT CÔTÉ « GRANDE STRUCTURE » : l'interrupteur mensuel /
   annuel (il n'y a pas de montant à remiser), la phrase « Le quatrième
   poste pour N € de plus », et le comparatif du bas de page — ses quinze
   lignes comparent des prix, des réunions d'installation de 45 minutes et
   un satisfait ou remboursé qui n'ont pas été promis de ce côté-là. Les
   points des paliers changent pour la même raison : aucune promesse n'est
   reprise telle quelle sans avoir été posée pour ce monde. */

export type Monde = "pme" | "structure";

export const MONDES: { id: Monde; label: string }[] = [
  { id: "pme", label: "Freelancers and SMEs" },
  { id: "structure", label: "Groups and multi-site" },
];

export function lireMonde(v: unknown): Monde {
  return v === "structure" ? "structure" : "pme";
}

/* Tout ce que la grille dit d'autre quand « Grande structure » est actif.
   Chaque phrase redit un fait déjà posé : PORTES.equipe pour le critère et
   le diagnostic, le comparatif pour le point du matin et les verrous, la ligne
   « Raccordement particulier » du comparatif pour le chiffrage. */
export const GRANDE_STRUCTURE = {
  titre: "A price set after assessment",
  kicker: "Quoted",
  chapo:
    "When reception, accounting and operations each approve within their own scope, the cost depends on the number of rule sets to write, not on your revenue. The assessment measures your volumes department by department, then the quote follows. The roles themselves stay the same.",
  prixTexte: "Quoted",
  sousPrix: "after the assessment",
  note: PORTES.critere,
  pointsTitre: "Included in the quote",
  points: [
    "An assessment that measures your volumes department by department",
    "The approval rules specific to each department",
    "Scope, setup and price written before any commitment",
  ],
  cta: "Book an assessment",
  /* 15/09 (Teo) — SANS ancre. La destination portait `#reserver`, qui est
     la section « Réservez votre créneau » : le visiteur qui cliquait
     « Réserver un diagnostic » atterrissait en BAS de /reserver-un-audit,
     sous les formats et le comparatif — donc après tout ce qui lui dit
     quel format demander. La page commence par son <h1>,
     « Un audit à la mesure de votre organisation » : on y arrive en haut. */
  href: "/en/reserver-un-audit",
  /* la note de bas de grille, à la place du pavé TTC de la formule PME */
  bas: "No amount is shown for this scope: the assessment records your volumes and approval rules, then the scope, setup and price are written into the quote before any commitment. It's free in its first two formats, with no commitment.",
  /* le bandeau d'orientation reprend la même destination */
  bandeau: {
    titre: "We identify the right assessment format",
    texte:
      "Describe your organization in two lines. We get back to you with the matching format, and the slot is booked online.",
  },

  /* ——— LES DEUX SECTIONS QUI SUIVENT LA GRILLE (15/09/2026, seconde passe) ———

     Le sélecteur des mondes est né dans la grille, avec son état : le reste
     de la page ne le voyait pas, et disait encore « Réserver un audit » sous
     une grille qui venait d'annoncer « Réserver un diagnostic ». Rien n'était
     cassé — les deux boutons mènent à /reserver-un-audit — mais c'était deux
     vocabulaires sur un même écran. L'état vit désormais dans
     components/tarifs/monde.tsx, et ces textes avec les autres.

     CE N'EST PAS UN CHANGEMENT DE MOT. Trois affirmations de la version PME
     ne tiennent PAS de ce côté, et c'est ce qui rend ces textes nécessaires :
       1. « en trente minutes » : côté groupes, le premier format est le
          Cadrage, 45 min (PROFILS, lib/reservation.ts). Trente minutes
          n'existe que chez les indépendants ;
       2. « il est gratuit », sans réserve : gratuit dans les DEUX premiers
          formats (Cadrage, Audit process) ; l'Audit + atelier est sur devis,
          déduit de l'installation ;
       3. « votre tarif arrêté » à l'issue du rendez-vous : ici le diagnostic
          relève, et c'est le DEVIS qui arrête — même règle que la carte.
     Chaque phrase ci-dessous redit un fait déjà posé ailleurs (PROFILS pour
     les formats et leur gratuité, `points` et `bas` pour le devis) ; aucune
     promesse nouvelle n'est faite de ce côté. */
  chequeTic: {
    /* seul « à l'audit » change : l'assiette du dispositif et le plafond ne
       dépendent pas de qui valide chez le client */
    chapo:
      "The scheme covers the setup, never the subscription. Eligibility checked at the assessment, application put together with you.",
  },
  appel: {
    titre: "Your quote starts from a forty-five-minute scoping session",
    chapo:
      "The assessment records your volume department by department, from your own exports: what is processed each month, the share that goes to an operator, and the approval rules specific to each department. The scope, setup and price are then written into the quote, before any commitment. It's free in its first two formats.",
    /* LA DURÉE DU CALENDRIER, et non un texte : l'agenda de cette section
       montre les jours où un créneau tient encore, et un jour montré libre
       ici doit l'être encore sur /reserver-un-audit. Côté PME c'est le
       Diagnostic (30 min) ; ici le premier format est le Cadrage (45 min).
       La clé est celle de DUREES_RDV (lib/creneaux.ts) et de PROFILS. */
    parcours: "cadrage",
    jour: "Book the assessment to hold one of them.",
    /* le pied garde l'installation pour qui a déjà fait le chemin — de ce
       côté, ce chemin passe par le devis et non par un tarif affiché */
    pied: "Your assessment is done and your quote is ready? The installation meeting can be booked directly.",
  },
};

/* ══════════════════════════════════════════════════════════════════════
   LE CALCULATEUR DE PALIER (15/09/2026, Teo)

   « Un bouton qui calcule : tu dis combien de factures tu as par mois, boum
   ça affiche un prix ; et si t'as pris Tout Omega, tu remplis les données. »

   DEUX RÈGLES qui le rendent tenable, et qu'il ne faut pas défaire :

   1. IL ORIENTE, IL NE DEVISE PAS. Il atterrit sur l'un des trois paliers
      existants, ou il sort de la grille vers l'audit. Jamais un montant
      intermédiaire : un calculateur qui sort 623 €/mois ouvre une
      négociation à chaque cas limite et rend la grille publique caduque.

   2. IL MONTRE SA CONVERSION. Personne ne sait combien de « pièces » il
      traite — tout le monde sait combien de factures il reçoit. On demande
      ce que le visiteur sait, on affiche le total intermédiaire, puis le
      palier. En rendez-vous, le chiffre se défend ligne par ligne.

   IL NE VIT QUE DU CÔTÉ « Indépendant & TPE ». Le sélecteur « plusieurs
   services valident » mène à l'audit et ne le voit jamais — même règle que
   PORTES, et même raison.

   LE CALCUL RESTE SUR L'APPAREIL. Aucun appel réseau : c'est ce qui autorise
   la phrase « aucun de ces chiffres n'est envoyé nulle part », et ça évite
   d'ouvrir une surface serveur sur un site qui n'en a presque pas. Les
   volumes saisis ne partent PAS dans la réservation : reserver_audit fige
   son propre instantané de prix, lui passer un volume déclaré créerait deux
   sources de vérité sur le même prix.
   ══════════════════════════════════════════════════════════════════════ */

export type QuestionVolume = {
  posteId: Poste["id"];
  question: string;
  aide: string;
  /* ce qui s'écrit à droite du champ */
  unite: string;
  /* ce qu'une unité saisie vaut en pièces mensuelles */
  coefficient: number;
  /* la phrase du détail du calcul, sous les champs */
  conversion: string;
  /* minutes que cette pièce coûte AUJOURD'HUI, à la main. Ces durées sont
     vérifiables par le lecteur contre sa propre expérience en une seconde —
     c'est ce qui les rend honnêtes, à défaut d'être mesurées. */
  minutes: number;
  /* 15/09/2026 — LES BORNES DU CURSEUR, posées ici parce qu'elles disent
     quelque chose du produit et pas du composant : `max` est la valeur qui,
     SEULE, dépasse tout juste le dernier plafond de la grille (1 000 pièces
     par mois). Le curseur va donc exactement de « rien » à « au-delà, c'est
     l'audit » — la dernière graduation porte un « + » et bascule le verdict
     hors grille, sans qu'on ait besoin d'écrire la règle deux fois.
     `pas` vaut max / 60 environ : assez fin pour se poser sur un chiffre
     rond, assez gros pour que le pouce ne cherche pas le pixel. */
  max: number;
  pas: number;
};

export const QUESTIONS_VOLUME: QuestionVolume[] = [
  {
    posteId: "filed",
    question: "How many supplier invoices do you receive per month?",
    aide: "All sources combined — email, scanned paper, supplier portal. An estimate is enough.",
    unite: "invoices per month",
    coefficient: 1,
    conversion: "one invoice, one document",
    minutes: 6,
    /* 1 200 factures = 1 200 pièces */
    max: 1200,
    pas: 20,
  },
  {
    posteId: "frontd",
    question: "How many requests do you receive per day?",
    aide: "Questions that call for a reply: opening hours, prices, availability, appointment booking. Email and WhatsApp combined.",
    unite: "requests per day",
    coefficient: 22,
    conversion: "22 business days per month",
    minutes: 5,
    /* 60 demandes par jour = 1 320 pièces par mois */
    max: 60,
    pas: 1,
  },
  {
    posteId: "cashd",
    question: "How many quotes and invoices do you send per month?",
    aide: "We count follow-ups, not sends: out of ten documents, three go unanswered and are followed up twice on average.",
    unite: "documents per month",
    coefficient: 0.6,
    conversion: "three in ten go unanswered, two follow-ups each",
    minutes: 6,
    /* 2 000 documents = 1 200 relances */
    max: 2000,
    pas: 25,
  },
  {
    posteId: "reload",
    question: "How many customers are in your file?",
    aide: "The full file, including former customers — they're the ones the system goes after. We count the share that becomes inactive each month.",
    unite: "customers in total",
    coefficient: 0.02,
    conversion: "the share that becomes inactive each month",
    minutes: 8,
    /* 60 000 clients au fichier = 1 200 reprises par mois */
    max: 60000,
    pas: 1000,
  },
];

/* Le système ne rend pas 100 % du temps : le client valide encore, et une
   pièce sur dix lui revient (taux d'anomalie du modèle de coût). Annoncer
   la totalité serait faux, et se verrait au premier mois. */
export const PART_RECUPEREE = 0.75;

/* ——— qui fait ce travail aujourd'hui ———
   LA question du calculateur. Le gain bascule entre 30 et 41 €/h selon le
   palier : un taux par défaut choisi au hasard rendrait tout le résultat
   faux. On demande donc qui tient les outils, et le taux s'affiche à côté
   de la réponse — le visiteur peut le contester, c'est le but. */
export type ProfilHoraire = {
  id: "dirigeant" | "temps-partiel" | "service";
  libelle: string;
  detail: string;
  taux: number; // € de l'heure, charges comprises
};

export const PROFILS_HORAIRES: ProfilHoraire[] = [
  {
    id: "dirigeant",
    libelle: "The business owner, often after hours",
    detail: "owner's hourly cost",
    taux: 60,
  },
  {
    id: "temps-partiel",
    libelle: "A part-time admin role",
    detail: "fully loaded cost",
    taux: 35,
  },
  {
    id: "service",
    libelle: "A dedicated admin department",
    detail: "fully loaded cost",
    taux: 30,
  },
];

/** Ce que le visiteur a saisi, par poste — la valeur BRUTE du champ, dans
    l'unité de la question (factures/mois, demandes/JOUR, etc.). */
export type SaisieVolumes = Partial<Record<Poste["id"], number>>;

/** Les pièces mensuelles que représente une saisie, poste par poste. */
export function piecesParPoste(saisie: SaisieVolumes) {
  return QUESTIONS_VOLUME.filter((q) => (saisie[q.posteId] ?? 0) > 0).map((q) => ({
    question: q,
    saisi: saisie[q.posteId] as number,
    pieces: (saisie[q.posteId] as number) * q.coefficient,
  }));
}

/** Le total, arrondi : on ne montre pas « 378,4 pièces ». */
export function totalPieces(saisie: SaisieVolumes): number {
  return Math.round(piecesParPoste(saisie).reduce((t, l) => t + l.pieces, 0));
}

/** Les heures que ces pièces coûtent aujourd'hui, à la main. */
export function heuresActuelles(saisie: SaisieVolumes): number {
  return piecesParPoste(saisie).reduce((t, l) => t + (l.pieces * l.question.minutes) / 60, 0);
}

/** Celles que le système rend — jamais la totalité. */
export function heuresRecuperees(saisie: SaisieVolumes): number {
  return heuresActuelles(saisie) * PART_RECUPEREE;
}

/** Les heures en journées, pour que ça se visualise : « 25,7 heures » se
    subit, « près de quatre journées » se projette. Journée de 7 heures,
    arrondie à la demi-journée. */
export function enJournees(heures: number): number {
  return Math.round((heures / 7) * 2) / 2;
}

/** Le verdict complet — tout ce que l'écran de résultat a besoin d'afficher.
    `palier` à null : le volume sort de la grille, c'est l'audit qui prend. */
export function verdictCalculateur(saisie: SaisieVolumes, taux: number) {
  const pieces = totalPieces(saisie);
  const palier = palierPourVolume(pieces);
  /* 15/09 — LE PRIX EST CALCULÉ, plus lu dans le palier. `palier` ne sert
     plus qu'à nommer la zone et à porter l'installation ; c'est
     prixPourVolume qui donne le montant, et il varie avec chaque réponse. */
  const prix = prixPourVolume(pieces);
  const actuelles = heuresActuelles(saisie);
  const recuperees = heuresRecuperees(saisie);
  const valeur = Math.round(recuperees * taux);
  return {
    pieces,
    palier,
    prix,
    heuresActuelles: actuelles,
    heuresRecuperees: recuperees,
    journees: enJournees(recuperees),
    valeurRecuperee: valeur,
    /* null quand le volume sort de la grille : il n'y a pas de prix à
       soustraire, et on n'en invente pas un. */
    net: prix === null ? null : valeur - prix,
    /* LE DRAPEAU QUI COMMANDE L'AFFICHAGE — voir la règle absolue plus haut.
       Faux : on n'affiche ni le montant récupéré, ni la soustraction, ni le
       net. Ni négatif, ni dérisoire : rien de chiffré côté économies. */
    viable: prix !== null && valeur - prix >= prix * MARGE_MINIMALE,
  };
}

/* ——— les textes du calculateur ———
   Ils vivent ici, avec les nombres qu'ils commentent, et non dans le
   composant : c'est la règle du fichier depuis le début. */

export const CALCULATEUR = {
  /* 15/09 (Teo, dans la foulée) — LES PRIX NE S'AFFICHENT PAS AVANT.
     « Je veux pas que les prix s'affichent avant d'avoir rempli le truc,
     sinon on reste sur un truc inventé. » C'est la conséquence logique de
     tout le reste : un montant posé avant que le visiteur ait donné ses
     volumes est un montant qu'on a choisi, pas un montant qui sort de son
     cas. Les cartes gardent donc leur nom, leur promesse, leurs postes et
     leur plafond — tout sauf le chiffre, qui attend ses réponses. Le
     comparatif, qui compare des prix, attend lui aussi. */
  /* 15/09, DERNIÈRE PASSE (Teo) — LE SITE N'AFFICHE PLUS AUCUN MONTANT.
     « Au pire on met aucun prix et on chiffrera à l'audit ce que ça
     coûtera au client. » C'est l'aboutissement de la décision du 15/09 au
     soir : tant qu'un montant s'affichait, il fallait le défendre — et il
     varie d'un facteur 6 selon la part des pièces qui revient à un
     opérateur, chiffre qu'aucune page ne peut connaître avant l'audit
     (voir PEGASE/benchmark-prix-marche.md, partie II).

     CE QUI RESTE : le VOLUME et les HEURES. Ce sont des faits, tirés des
     réponses du visiteur, et ils suffisent à arriver calés en rendez-vous
     — la seule fonction que Teo assigne au calculateur.
     CE QUI PART : le montant de l'abonnement, la remise annuelle, le prix
     d'installation, la soustraction et le net.
     CE QUI RESTE MALGRÉ TOUT EN EUROS : la valeur du temps récupéré.
     C'est le chiffre DU CLIENT, calculé sur SON coût horaire — pas notre
     tarif. La retirer viderait la page de son seul argument. */
  avant: {
    grand: "Choose a case",
    sous: "in the comparison tool below",
    note: "One question per role is enough to establish the volume the system would have to process for you.",
  },
  /* Le bloc qui remplace les montants, en tête de page — dit UNE SEULE
     FOIS. Répétée sur chaque carte, n'importe quelle formule devient du
     remplissage, et « sur devis » trois fois de suite se lit « c'est cher
     et ils ne le disent pas ». La règle qui sauve une page sans prix :
     annoncer DE QUOI le montant dépend. C'est tout ce qui la sépare d'une
     page opaque. */
  sansPrix: {
    titre: "The price is set at the audit, on your real volumes.",
    texte:
      "We don't publish a price list. The amount is indexed on the number of documents the system processes for you, and on the share of them that goes to an operator — two variables no page can know in advance. The audit measures them in thirty minutes, and the quote follows.",
    note: "No per-user billing, and no commission on what you collect.",
  },
  /* 15/09 (Teo) — « ça peut vraiment être n'importe quel prix, c'est en
     fonction des stats précises de l'entreprise ; là ça reste une estimation
     et faut faire un audit pour chiffrer ». D'où le mot ESTIMATION partout
     où un montant s'affiche, et l'audit nommé comme ce qui le fixe. Ce n'est
     pas une précaution juridique : le calcul part de volumes DÉCLARÉS de
     mémoire, et personne ne connaît ses chiffres à la pièce près. */
  estimation: {
    etiquette: "Estimated volume",
    phrase:
      "Based on the orders of magnitude you've just entered. The audit then measures it from your exports, with the share of documents that goes to an operator: the price follows from these two figures.",
  },
  appel: {
    titre: "Estimate your volume",
    texte: "The price is indexed on the number of documents processed. One question per role is enough to establish this volume; the audit then confirms it on your real numbers.",
    cta: "Estimate my volume",
  },
  entete: {
    titre: "Your monthly volumes",
    texte:
      "We only ask for orders of magnitude you already have. The calculation runs on your device: none of these values is sent.",
  },
  qui: {
    question: "Who handles these documents today?",
    aide: "Each hour is valued at its employer cost, charges included. If your real cost is different, enter it: that's the one we'll use.",
  },
  detail: { titre: "Calculation details", total: "Volume used" },
  /* Le bloc de gain. Le montant en euros est un PLANCHER et le dit : une
     heure passée en boutique ne vaut pas ce qu'elle coûte, elle vaut ce
     qu'elle rapporte — et ça, nous ne pouvons pas le chiffrer à la place du
     client. Une page qui annonce son propre plancher se croit plus qu'une
     page qui promet un rendement. On ne écrit JAMAIS de chiffre d'affaires
     supplémentaire ici : invérifiable, impossible à tenir. */
  gain: {
    plancher:
      "These hours are valued at their cost, never at what they produce. The amount obtained is therefore a floor: a day spent with customers, on a job site or in the workshop earns more than its hourly cost, and that value depends on your business.",
    encours:
      "The calculation only covers time. It doesn't count quotes left unanswered or overdue invoices that are never followed up, even though these two items often weigh more. The audit prices them on your own receivables.",
  },
  /* 15/09, dernière passe — L'ÉCRAN « PAS SUR LE TEMPS SEUL » A DISPARU,
     et avec lui le drapeau `viable`. Il existait pour empêcher d'afficher
     une soustraction dérisoire (« 105 € de temps gagné, 149 € d'abonnement »).
     Sans montant d'abonnement affiché, il n'y a plus de soustraction, donc
     plus rien à cacher : le résultat est le même pour tout le monde — un
     volume, des heures, et un bouton vers l'audit. `verdictCalculateur`
     garde `prix`, `net` et `viable` pour l'usage interne ; l'écran ne les
     lit plus. */
  horsGrille: {
    titre: "Your volume is outside the standard range.",
    texte:
      "Beyond this threshold, the amount depends on the number of departments that approve, the number of companies and the software to connect. The audit records these three variables, and the quote follows.",
    cta: "Book an audit",
    souscta: "30 minutes, free, no commitment",
  },
  /* Cette phrase retire au visiteur la peur de se sur-déclarer, qui est la
     première raison pour laquelle on abandonne un calculateur en route. */
  pied: "These volumes guide the discussion, they don't commit you to anything. The final scope is set at the audit, on your real volumes: if they're lower than what you declared, the lower scope applies.",
};

/* ══════════════════════════════════════════════════════════════════════
   LE COMPARATEUR DE CAS TYPES (22/09/2026, Teo)

   « Change ce composant par le composant de comparaison, et mets des
   exemples : x factures et y demandes font perdre en moyenne tant de
   temps. » Le calculateur à curseurs (pricing-12) laisse la place au
   tableau de comparaison (comparison-table, 21st.dev) : des lignes
   d'activités types avec leurs volumes, et ce que ces volumes coûtent en
   heures chaque mois — le visiteur en compare deux, et se reconnaît.

   LES VOLUMES SONT DES ORDRES DE GRANDEUR, pas des mesures : ils sont
   posés pour être vraisemblables à qui exerce le métier, et c'est tout
   ce qu'on leur demande. Les heures et la valeur en sortent par le MÊME
   calcul que le calculateur (QUESTIONS_VOLUME × minutes × PART_RECUPEREE,
   au taux de PROFILS_HORAIRES) : rien n'est écrit à la main ici, il n'y a
   donc pas de chiffre à défendre en plus de ceux qui existaient déjà.

   Chaque cas porte QUI traite ses pièces (le dirigeant dans un garage, un
   service dans un cabinet) : c'est ce qui fixe le taux horaire, et donc
   la valeur en euros — la ligne du comparatif le dit à côté du montant.

   La concession dépasse volontairement le plafond de la grille : le
   tableau montre ainsi, sans le dire deux fois, où commence l'audit.
   ══════════════════════════════════════════════════════════════════════ */

export type Secteur = "Automotive" | "Sales" | "Construction & trades" | "Services" | "Healthcare";

export type ExempleVolumes = {
  id: string;
  /* l'activité, telle qu'on la nomme au comptoir */
  nom: string;
  /* la taille, en un mot : « 2 mécaniciens », « 10 salariés » */
  taille: string;
  secteur: Secteur;
  /* qui tient les outils aujourd'hui — fixe le taux horaire */
  profil: ProfilHoraire["id"];
  /* les volumes, dans l'unité de chaque question (factures/mois,
     demandes/JOUR, documents/mois, clients au fichier) */
  volumes: SaisieVolumes;
};

export const EXEMPLES_VOLUMES: ExempleVolumes[] = [
  {
    id: "garage",
    nom: "Independent garage",
    taille: "2 mechanics",
    secteur: "Automotive",
    profil: "dirigeant",
    volumes: { filed: 120, frontd: 12, cashd: 90, reload: 1800 },
  },
  {
    id: "concession",
    nom: "Car dealership",
    taille: "3 sites",
    secteur: "Automotive",
    profil: "service",
    volumes: { filed: 600, frontd: 40, cashd: 400, reload: 12000 },
  },
  {
    id: "boutique",
    nom: "Retail store",
    taille: "1 location",
    secteur: "Sales",
    profil: "dirigeant",
    volumes: { filed: 60, frontd: 8, cashd: 20, reload: 3000 },
  },
  {
    id: "restaurant",
    nom: "Restaurant",
    taille: "60 covers",
    secteur: "Sales",
    profil: "dirigeant",
    volumes: { filed: 90, frontd: 25, reload: 2500 },
  },
  {
    id: "grossiste",
    nom: "Wholesaler",
    taille: "600 customer accounts",
    secteur: "Sales",
    profil: "service",
    volumes: { filed: 450, frontd: 10, cashd: 500, reload: 600 },
  },
  {
    id: "btp",
    nom: "Construction company",
    taille: "10 employees",
    secteur: "Construction & trades",
    profil: "dirigeant",
    volumes: { filed: 200, frontd: 6, cashd: 60, reload: 400 },
  },
  {
    id: "nettoyage",
    nom: "Cleaning company",
    taille: "25 staff",
    secteur: "Services",
    profil: "temps-partiel",
    volumes: { filed: 80, frontd: 5, cashd: 120, reload: 300 },
  },
  {
    id: "agence-immo",
    nom: "Real estate agency",
    taille: "4 agents",
    secteur: "Services",
    profil: "temps-partiel",
    volumes: { filed: 40, frontd: 15, cashd: 30, reload: 1500 },
  },
  {
    id: "cabinet-comptable",
    nom: "Accounting firm",
    taille: "120 clients",
    secteur: "Services",
    profil: "service",
    volumes: { filed: 350, frontd: 20, cashd: 200, reload: 900 },
  },
  {
    id: "cabinet-medical",
    nom: "Medical practice",
    taille: "3 practitioners",
    secteur: "Healthcare",
    profil: "temps-partiel",
    volumes: { filed: 30, frontd: 30, reload: 4000 },
  },
];

export const SECTEURS: Secteur[] = ["Automotive", "Sales", "Construction & trades", "Services", "Healthcare"];

/** Le cas type, chiffré — même calcul que le calculateur, au taux de son
    profil. `palier` à null : le volume sort de la grille, c'est l'audit. */
export function verdictExemple(e: ExempleVolumes) {
  const taux = PROFILS_HORAIRES.find((p) => p.id === e.profil)?.taux ?? 60;
  return { ...verdictCalculateur(e.volumes, taux), taux };
}

export const COMPARATEUR = {
  entete: {
    titre: "What these volumes cost in time",
    texte:
      "Ten typical businesses, with realistic volumes for each, and the hours these documents take up every month when handled by hand. Compare two of them, and find yours.",
  },
  filtres: {
    recherche: "Search for a business",
    tous: "All sectors",
    reinitialiser: "Reset",
  },
  colonnes: {
    activite: "Activity",
    volumes: "Monthly volumes",
    pieces: "Documents / month",
    heures: "Hours lost / month",
    comparer: "Compare",
  },
  boutons: { comparer: "Compare", retirer: "Remove" },
  audit: "Beyond the standard range: audit",
  /* sous le tableau, tant qu'il n'y a pas deux lignes cochées */
  consigne: "Tick two businesses to put them side by side.",
  resultat: {
    titre: "Side by side",
    lignes: {
      pieces: "Documents processed per month",
      actuelles: "Hours lost today",
      rendues: "Hours given back by the system",
      journees: "Days given back per month",
      valeur: "Value of the time recovered",
    },
    note: "The hours given back are counted at 75% of current time: the customer still approves, and one document in ten comes back to them. The value uses the hourly cost of the person who handles these documents in each case.",
    cta: "Book an audit",
    souscta: "30 minutes, free, no commitment · the audit measures your real volumes",
  },
  pied: "These cases are orders of magnitude, set out to place yours. The final scope is set at the audit, on your real volumes.",
};
