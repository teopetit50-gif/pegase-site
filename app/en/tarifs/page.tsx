/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/tarifs/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Grille from "@/components/en/tarifs/Grille";
import AppelFinal from "@/components/en/tarifs/AppelFinal";
import FaqTarifs from "@/components/en/tarifs/FaqTarifs";
import ReglesFacturation, { type Regle } from "@/components/en/tarifs/ReglesFacturation";
import Packs from "@/components/en/tarifs/Packs";
import { MondeProvider } from "@/components/en/tarifs/monde";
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
  alternates: { canonical: "/en/tarifs" },
  title: "Pricing | Omega.AI",
  description:
    "Omega's price is set at the audit, on your numbers: a flat monthly fee per company, unlimited users and everyday AI included, plus a fixed-price setup. Free 30-minute audit.",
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
    q: "How much does Omega cost?",
    r: [
      "The ERX is a flat monthly fee per company, and setup has a fixed price. The fee doesn't depend on how many people use the ERX, and everyday AI is included.",
      "The amounts are set during the audit, which is free. You then receive a written proposal, price included, before you commit to anything.",
    ],
  },
  {
    q: "Why is no price shown?",
    r: [
      "Two companies of the same size have neither the same tasks nor the same volumes, so a published price would be right for neither of them.",
      "So we work out your price from your numbers, during the audit, and you receive it in writing before you commit to anything.",
    ],
  },
  {
    q: "What's in a pack?",
    r: [
      "Ten automations around a single task. There are four packs: unpaid invoice follow-ups, dormant customers, incoming requests and supplier invoices.",
      "You choose 3, 6 or all 10. You can start with a single pack, or even three automations, and add more later. A need outside these four packs is custom-built, on quote.",
    ],
  },
  {
    q: "Is AI included in the price?",
    r: [
      "Yes for everyday AI: the AI your teams use inside the ERX is part of the fee.",
      "The price of the work done by the agents you choose is written into your proposal. Before signing, our AI can analyze your files and data: the setup price then becomes firm. The price of this analysis is written into your proposal, and it is refunded if you sign the quote within three months.",
    ],
  },
  {
    q: "How is the ERX billed?",
    r: [
      "It is billed as a flat monthly fee per company. Users are unlimited, all six modules are included, and we take no percentage of what you collect.",
      "Each user has their own account, so you know who approved each invoice. 50 GB of documents are included; beyond that, storage is billed in blocks of 25 GB, at the price written into your proposal.",
    ],
  },
  {
    q: "What are the payment terms?",
    r: [
      "The payment method, card or SEPA direct debit, is registered on a secure page. You pay a deposit on signing: it covers the on-site audit. The balance of the setup is paid on the day your teams start working in the ERX.",
      "The ERX is billed monthly, at the fee written into your proposal. The fixed setup price is paid in two installments. Prices exclude tax; VAT is added at the applicable rate.",
    ],
  },
  {
    q: "What does installing a pack include?",
    r: [
      "Configuration of the chosen automations by our builder agents, your approval rules before sending, connection of your tools and go-live. The timeline is written into your proposal, in three stages. The installation meeting is held with you, by video call.",
      "A specific connection, such as uncommon software or a transfer of historical data, is priced in the quote before any commitment. Never during the project.",
    ],
  },
  {
    q: "What happens if the offer isn't right for us?",
    r: [
      "You receive the full export of your data, free of charge.",
      "For the ERX, the exit terms are written into your quote, before any commitment.",
    ],
  },
  {
    q: "Does the Chèque TIC grant apply here?",
    r: [
      "The Chèque TIC, run by the Guadeloupe Region, can fund part of a digital project for eligible businesses registered there. It covers the setup, not the subscription. We check your eligibility at the audit and, if an application makes sense, we prepare it with you.",
    ],
  },
  {
    q: "Several departments approve on our side: is the price worked out the same way?",
    r: [
      "Yes for the ERX: the fee is the same whatever the number of departments. What changes is the setup: when reception, accounting and operations each approve within their own scope, there are as many sets of rules to write as there are departments.",
      "You start with a longer audit: we record your volumes department by department, and the quote follows from that. The first two formats are free.",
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
    titre: "The ERX is priced per company",
    texte:
      "You pay a flat monthly fee per company. Users are unlimited, and everyday AI is included. The amount is written into your proposal.",
    points: [
      "All six modules included",
      "No percentage of what you collect",
    ],
  },
  {
    titre: "Setup has a fixed price",
    texte:
      "Its price is written down at signing and is never counted in hours. You pay a deposit on signing, which covers the on-site audit, then the balance on the day your teams start working in the ERX.",
    points: [
      "Installed by our builder agents",
      "Setup may qualify for the Chèque TIC grant, run by the Guadeloupe Region",
    ],
  },
  {
    titre: "Everyday AI is included",
    texte:
      "The AI your teams use every day in the ERX is part of the fee. The price of the work done by the agents you choose is written into your proposal.",
    points: [],
  },
  {
    titre: "A firm price before signing",
    texte:
      "The audit sets your fee and the price of your setup. Our AI then analyzes your files and data: the quote becomes firm.",
    points: [
      "This analysis is refunded if you sign within three months",
      "Custom work is priced in the quote, before any commitment",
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
          titre="How we bill"
          chapo={"Four rules, and every price in writing before signing."}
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
