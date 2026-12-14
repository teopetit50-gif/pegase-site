import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Grille from "@/components/tarifs/Grille";
import AppelFinal from "@/components/tarifs/AppelFinal";
import FaqTarifs from "@/components/tarifs/FaqTarifs";
import ReglesFacturation, { type Regle } from "@/components/tarifs/ReglesFacturation";
import Packs from "@/components/tarifs/Packs";
import { MondeProvider } from "@/components/tarifs/monde";
import "@/components/charte/pages/tarifs.css";

/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 07/12/2026 : PLUS AUCUN PRIX PUBLIC (Teo : « il ne faut plus
   qu'on affiche de prix publics, il faut qu'on fasse comme eux », à propos
   des agences de la veille YouTube, qui donnent le prix en rendez-vous,
   après l'audit, sur les chiffres du client). La page garde son dessin et
   dit COMMENT on paie (l'ERX au mois par utilisateur, l'installation d'un
   pack une fois, l'IA à la pièce) et QUAND le prix se fixe (à l'audit),
   jamais COMBIEN. Aucun montant d'Omega nulle part : ni ERX, ni packs, ni
   analyse préalable, ni stockage. Le montant vit dans la proposition.

   /tarifs — v4 « La grille publique » (28/08/2026)

   REMPLACE ENTIÈREMENT la v3 « Comment nous chiffrons » (clone
   scale.com/careers, aucun montant affiché). Décision Teo des 27-28/08,
   modèle commercial arrêté : pour ceux qui tiennent leurs outils —
   indépendants, TPE, PME — les prix sont PUBLICS, l'achat est direct, et
   la conversion est la réservation de la réunion d'installation
   (/installation). L'ancienne règle « aucun montant » ne survit que pour
   les structures où plusieurs services valident : leur porte est l'audit
   (/reserver-un-audit), sans prix affiché — le devis sort des volumes.

   La séparation ne se fait PAS par la taille (« grande entreprise ») mais
   par QUI VALIDE — le vrai déterminant du coût d'installation. Les deux
   portes sont posées en haut de page, avant la grille.

   Le design quitte le monde .tf (scale.com) pour le monde .resa de
   /reserver-un-audit — le clone de la page pricing de Qonto, construit
   précisément pour vendre des paliers. Une page de prix dans le langage
   d'une page de prix. La v3 (lib/tarifs.ts, bloc .tf) part avec ce
   commit ; ses photos restent dans public/photos pour un autre usage.

   PAIEMENT : rien en ligne aujourd'hui (pas encore de compte pro). La
   couture est prévue dans components/tarifs/Grille.tsx — une étape
   s'insérera entre le choix des postes et la réunion, sans refonte.
   → 05/09 (demande des associés : « enlève la mention paiement à
   l'installation, ça va porter à confusion ») : le client enregistre son
   moyen de paiement — carte ou prélèvement SEPA — à la réservation, sur
   /installation ; rien n'est débité avant la fin de l'installation, le
   premier prélèvement part le jour de la mise en service. La FAQ
   « Comment se passe le paiement ? », la règle « Aucun engagement
   caché », le chapô du CTA final et la mention légale de la grille
   disent désormais cela — plus « tout se règle à l'installation ».

   05/09 — LE DESIGN DE /reserver-un-audit, COLLÉ (Teo : « quand on clique
   sur Indépendants & TPE, le design doit être le même que celui
   d'Organisations & équipes ; les infos de tarifs restent »). La page
   suit désormais l'ordre exact de la page audit, section pour section :
     1-3. titre, quatre colonnes (colonne de gauche + trois cartes à tête
          grise / dorée), bandeau d'orientation, comparatif — tout dans
          components/tarifs/Grille.tsx, comme reservation/Formules.tsx ;
     3bis. « Ce que nous ne facturons jamais » dans les cartes blanches
          du « Comment se passe l'audit » (note, H2, étiquette, titre) ;
     4.   (supprimée le 15/09 — voir la note en bas de ce bloc) ;
     7.   CTA final centré, avec la voie WhatsApp et la mention discrète
          de l'autre porte — la page audit finit pareil ;
     8.   la FAQ, en dernier.
   → 14/09 (Teo : « ces sections sont mal faites, récupère des composants
   sur 21st.dev ») : les sections 4, 7 et 8 sont des reprises 21st.dev,
   chacune dans components/tarifs/ avec ses écarts en tête — ChequeTic
   (stats-2, puis stats-section-with-text le 15/09), AppelFinal
   (call-to-action), FaqTarifs (faqs-02).

   → 15/09, fin de journée : LA SECTION 4 EST SUPPRIMÉE (Teo, après deux
   passes sur sa composition et une sur sa couleur : « supprime cette
   section finalement »). La page perd sa seule bande sombre et enchaîne
   désormais le chiffrage sur l'appel final. Le Chèque TIC n'est PAS
   retiré du site pour autant — il reste dit à trois endroits : la FAQ de
   cette page (« Le Chèque TIC s'applique-t-il ici ? », qui porte les
   mêmes faits : 40 à 80 %, 10 000 €, assiette sur l'installation), la
   ligne d'engagement « l'installation peut relever du Chèque TIC », et
   l'article de blog cheque-tic-financement. C'est ce qui permet de le
   supprimer sans perdre l'information ni l'incise « Région Guadeloupe ».
   Le composant et sa feuille sont supprimés avec elle ; ils se relisent
   dans l'historique si la section doit revenir.
   Le simulateur et les engagements (5, 6) n'ont pas d'équivalent tarifs
   et ne sont pas meublés. Les textes de la page sont inchangés ; les
   seuls ajouts sont ceux que les emplacements du design imposaient
   (bandeau d'orientation, CTA final, cellules du comparatif) et ils
   redisent des faits déjà posés ici.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: { canonical: "/tarifs" },
  title: "Tarifs | Omega.AI",
  description:
    "Le prix d'Omega se fixe à l'audit, sur vos chiffres\u00a0: un forfait mensuel par société, utilisateurs illimités et IA de tous les jours comprise, et une installation à prix fixe. Audit de 30 minutes offert.",
};

/* 03/09 (relecture de la formule annuelle) — la page disait encore
   « mensuel, rien n'est payé d'avance » à cinq endroits alors que l'annuel
   est justement facturé d'avance pour douze mois : un client qui lit
   « rien n'est payé d'avance » puis reçoit une facture de 900 € a un motif
   de contestation. Chaque phrase distingue désormais les deux formules.
   Textes à valider par Teo. */

/* Ce qu'on ne facture jamais — resserré depuis la v3 (six cartes), qui le
   tenait de /commercial/facturer-omega.md. Quatre survivent : les deux
   retirées (« pas de surcoût si le mois s'emballe », « devis en une
   page ») redisaient le sans-engagement et la réunion d'installation. */
/* ——— la FAQ tarifs — les questions qu'une page de prix doit prendre de
   front, mêmes règles éditoriales que la FAQ de la page audit. ——— */
const FAQ_TARIFS: { q: string; r: string[] }[] = [
  /* 15/09/2026 — les deux premières questions sont nouvelles, et elles
     sont premières. La page n'affiche plus un barème : elle estime. Sans
     ces réponses, l'absence de montant se lit comme une rétention
     d'information — le reproche le plus cher qu'une page de prix puisse
     encaisser.
     15/09, passe de registre (Teo : « trop amateur, plus pro, genre
     Qonto, des termes précis ») : questions et réponses reformulées en
     vocabulaire de facturation — unité facturable, volumétrie, échéance,
     résiliation, réversibilité. Aucun fait nouveau, aucune promesse de
     plus : seul le registre change. */
  /* 25/11/2026 — LES PRIX DEVIENNENT PUBLICS (« Nos prix », v7, et sa note
     du 24/11). Les questions « Pourquoi aucun tarif fixe » et « Quand
     connaîtrai-je le montant » partent : le logiciel a désormais un prix
     écrit, seuls les agents et l'installation sortent de l'audit. Le
     paiement à l'année n'est plus proposé tant que les associés ne l'ont
     pas tranché. */
  /* 27/11/2026, soir — ALIGNÉ SUR /conditions-generales : l'analyse est la
     seule chose payée avant l'installation, et son remboursement vaut pour un
     devis signé dans les trois mois (article « Analyse préalable »). */
  /* 27/11/2026 — LES PACKS REMPLACENT LES AGENTS (pitch deck du 27/11 ;
     Teo : « tout remplacer »). Plus d'agent à 199 € par mois, plus de
     forfait ni de recharges. Le prix de la pièce n'est pas écrit : il se
     fixe à l'audit (Teo, 27/11). L'ERP s'écrit « ERX », comme dans le deck. */
  {
    q: "Combien coûte Omega\u00a0?",
    r: [
      "L'ERX se paie par un forfait mensuel par société, et l'installation a un prix fixe. Le forfait ne dépend pas du nombre de personnes qui utilisent l'ERX, et l'IA de tous les jours y est comprise.",
      "Les montants se fixent pendant l'audit, qui est offert. Vous recevez ensuite une proposition écrite, prix compris, avant tout engagement.",
    ],
  },
  {
    q: "Pourquoi aucun prix n'est-il affiché\u00a0?",
    r: [
      "Deux entreprises de même taille n'ont ni les mêmes tâches ni les mêmes volumes, si bien qu'un prix affiché ne serait juste pour aucune des deux.",
      "Nous calculons donc votre prix sur vos chiffres, pendant l'audit, et vous le recevez par écrit, avant tout engagement.",
    ],
  },
  {
    q: "Que contient un pack\u00a0?",
    r: [
      "Dix automatisations autour d'une même tâche. Il y a quatre packs\u00a0: relances d'impayés, clients dormants, demandes entrantes et factures fournisseurs.",
      "Vous en choisissez 3, 6 ou les 10. Vous pouvez commencer par un seul pack, et même par trois automatisations, puis en ajouter. Un besoin hors de ces quatre packs se construit sur mesure, sur devis.",
    ],
  },
  {
    q: "L'IA est-elle comprise dans le prix\u00a0?",
    r: [
      "Oui pour l'IA de tous les jours\u00a0: celle que vos équipes utilisent dans l'ERX fait partie du forfait.",
      "Le prix du travail des agents que vous retenez est écrit dans votre proposition. Avant la signature, notre IA peut analyser vos fichiers et vos données\u00a0: le prix de l'installation devient alors ferme. Le prix de cette analyse est écrit dans votre proposition, et il vous est remboursé si vous signez le devis dans les trois mois.",
    ],
  },
  {
    q: "Comment l'ERX est-il facturé\u00a0?",
    r: [
      "Il se facture par un forfait mensuel par société. Le nombre d'utilisateurs n'est pas limité, les six modules sont inclus, et nous ne prenons aucun pourcentage sur vos encaissements.",
      "Chaque utilisateur a son propre compte, pour savoir qui a validé chaque facture. 50 Go de documents sont inclus\u00a0; au-delà, le stockage se facture par tranche de 25 Go, au prix écrit dans votre proposition.",
    ],
  },
  {
    q: "Quelles sont les modalités de paiement\u00a0?",
    r: [
      "Le moyen de paiement, carte ou prélèvement SEPA, est enregistré sur une page sécurisée. Vous réglez un acompte à la signature : il couvre l'audit sur site. Le solde de l'installation se règle le jour où vos équipes travaillent dans l'ERX.",
      "L'ERX est facturé au mois, au forfait écrit dans votre proposition. Le prix fixe de l'installation se règle en deux fois. Prix hors taxes, TVA en sus au taux applicable.",
    ],
  },
  {
    q: "Que comprend l'installation d'un pack\u00a0?",
    r: [
      "Le paramétrage des automatisations choisies par nos agents constructeurs, vos règles de validation avant envoi, le raccordement de vos outils et la mise en service. Le délai est écrit dans votre proposition, en trois temps. La réunion d'installation se fait avec vous, en visioconférence.",
      "Un raccordement spécifique, comme un logiciel peu répandu ou une reprise d'historique, est chiffré au devis avant tout engagement. Jamais en cours de projet.",
    ],
  },
  {
    q: "Que se passe-t-il si l'offre ne convient pas ?",
    r: [
      "L'export complet de vos données vous est remis, sans frais.",
      "Pour l'ERX, les conditions de sortie sont écrites dans votre devis, avant tout engagement.",
    ],
  },
  {
    q: "Le Chèque TIC s'applique-t-il ici ?",
    r: [
      "Le Chèque TIC, porté par la Région Guadeloupe, peut financer une partie d'un projet numérique pour les entreprises éligibles qui y sont immatriculées. Il porte sur l'installation, pas sur l'abonnement. Nous vérifions votre éligibilité à l'audit et, si un dossier se justifie, nous le montons avec vous.",
    ],
  },
  {
    q: "Plusieurs services valident chez nous : le prix se calcule-t-il de la même façon ?",
    r: [
      "Oui pour l'ERX\u00a0: le forfait est le même, quel que soit le nombre de services. Ce qui change, c'est l'installation\u00a0: quand l'accueil, la comptabilité et les opérations valident chacun sur leur périmètre, il y a autant de jeux de règles à écrire que de services.",
      "Vous commencez par un audit plus long : nous relevons vos volumes service par service, et le devis en découle. Il est gratuit dans ses deux premiers formats.",
    ],
  },
];

/* ——— « Comment nous chiffrons » (15/09) ———
   Quatre étapes, dans l'ordre : l'unité, le volume, la part qui revient à
   un opérateur, le devis. Aucune affirmation nouvelle — chaque point
   redit un fait déjà posé ailleurs sur la page (le bloc de tête, la FAQ,
   le comparatif, la note sous le calculateur). C'est la règle maison, et
   elle compte double ici : une page qui explique son chiffrage sans
   donner de chiffre ne tient que si rien n'y est inventé.

   CE QU'ON NE DIT PAS : les repères internes du taux de reprise (9 % au
   mieux, 14 % en moyenne — PEGASE/benchmark-prix-marche.md). Ce sont nos
   chiffres de coût, pas ceux du client, et les publier inviterait à
   négocier sur une moyenne de marché plutôt que sur SA mesure. */
const CHIFFRAGE: Regle[] = [
  /* 27/11/2026 — les quatre règles suivent le pitch deck du 27/11 :
     le forfait par société, l'installation à prix fixe, l'IA de tous
     les jours comprise, le prix ferme avant de signer (13/12/2026). */
  {
    titre: "L'ERX se paie par société",
    texte:
      "Vous payez un forfait mensuel par société. Le nombre d'utilisateurs n'est pas limité, et l'IA de tous les jours est comprise. Son montant est écrit dans votre proposition.",
    points: [
      "Les six modules inclus",
      "Aucun pourcentage sur vos encaissements",
    ],
  },
  {
    titre: "L'installation a un prix fixe",
    texte:
      "Son prix est écrit à la signature et il ne se compte jamais en heures. Vous réglez un acompte à la signature, qui couvre l'audit sur site, puis le solde le jour où vos équipes travaillent dans l'ERX.",
    points: [
      "Installé par nos agents constructeurs",
      "L'installation peut relever du Chèque TIC, porté par la Région Guadeloupe",
    ],
  },
  {
    titre: "L'IA de tous les jours est comprise",
    texte:
      "L'IA que vos équipes utilisent chaque jour dans l'ERX fait partie du forfait. Le prix du travail des agents que vous retenez est écrit dans votre proposition.",
    points: [],
  },
  {
    titre: "Un prix ferme avant la signature",
    texte:
      "L'audit fixe votre forfait et le prix de votre installation. Notre IA analyse ensuite vos fichiers et vos données\u00a0: le devis devient ferme.",
    points: [
      "Cette analyse est remboursée si vous signez dans les trois mois",
      "Le sur-mesure est chiffré au devis, avant tout engagement",
    ],
  },
];

export default function TarifsPage() {
  return (
    <PageShell>
      {/* 25/11/2026 — la charte de l'accueil (docs/charte-accueil.md, § 4.2,
          ligne 5) : la page passe dans <Cadre> (fond #f5f5f2, Google Sans,
          marges hachurées), les sections sont jointives et séparées par des
          filets, la FAQ et l'appel final passent aux composants du kit.
          Plus de PageMotion : aucune apparition au défilement. Le dessin
          propre à la page : components/charte/pages/tarifs.css, sous
          `.charte .tf-page`. */}
      <Cadre>
      {/* 15/09, seconde passe — LE SÉLECTEUR DES DEUX MONDES COMMANDE
          TOUTE LA PAGE, plus seulement la grille. Il est né le 15/09 dans
          components/tarifs/Grille avec son état ; le Chèque TIC et l'appel
          final, sur le même écran, disaient encore « Réserver un audit »
          sous une grille passée au « diagnostic ». Le provider ne rend rien
          et ne rend pas cette page cliente : les sections lui sont passées
          en `children`, et le monde s'y lit par useSyncExternalStore
          (instantané serveur « pme »), donc /tarifs reste STATIQUE. */}
      <MondeProvider>
      <div className="resa tf-page">
        {/* ═══ 1 — titre et prix publics ═══ */}
        <Grille />

        {/* ═══ 2 — les quatre packs d'automatisations (pitch deck du
               27/11 : installation par palier, puis l'IA à la pièce ;
               détail dans le composant). Les agents à 199 € par mois et
               la section « Automatisations » (49 €, recharges) partent. ═══ */}
        <Packs />

        {/* ═══ 3 — comment nous chiffrons : quatre règles, en grille de
               cartes jointives ═══ */}
        <ReglesFacturation
          id="chiffrage"
          titre="Comment nous facturons"
          chapo={"Quatre règles, et chaque prix écrit avant la signature."}
          regles={CHIFFRAGE}
        />

        {/* ═══ 4 — l'appel final, avec l'agenda des créneaux d'audit ═══ */}
        <div id="reserver">
          <AppelFinal />
        </div>

        {/* ═══ 5 — la FAQ tarifs, en dernier (elle porte l'ancre #faq) ═══ */}
        {/* la FAQ ne bascule PAS : sa dernière question s'adresse
            explicitement aux structures à validation répartie et les nomme
            depuis le côté PME — c'est une passerelle vers l'autre monde,
            pas un texte à traduire. Les règles de facturation non plus :
            leurs quatre règles valent aux deux, et aucune ne nomme l'audit. */}
        <FaqTarifs items={FAQ_TARIFS} />
      </div>
      </MondeProvider>
      </Cadre>
    </PageShell>
  );
}
