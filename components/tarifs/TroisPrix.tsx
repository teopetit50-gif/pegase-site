/* ══════════════════════════════════════════════════════════════════════
   07/12/2026 — PLUS AUCUN PRIX PUBLIC (Teo : « il ne faut plus qu'on
   affiche de prix publics, il faut qu'on fasse comme eux », à propos des
   agences de la veille YouTube : le prix se donne en rendez-vous, après
   l'audit, sur les chiffres du client). Les trois colonnes restent ; le
   grand chiffre devient un grand mot (Offert, Au mois, Une fois) qui dit
   COMMENT on paie, jamais COMBIEN. Le montant vit dans la proposition
   écrite après l'audit (skill proposition). L'historique ci-dessous décrit
   la grille chiffrée qui a précédé.

   Les prix publics d'Omega — 25/11/2026 (Teo, d'après « Nos prix », v7,
   et « Ce qui change par rapport à la version 7 », 24/11).

   Logiciel et agents sont deux facturations indépendantes : le bloc ne
   les additionne JAMAIS en un total « tout compris ».

   Le même jour, L'AFFICHAGE À LA ODOO (relevé sur odoo.com/fr_FR/pricing) :
   un 0 € en première carte (l'audit), le prix d'UNE personne en très gros
   avec les centimes en exposant, « dès 199 » pour les agents. L'installation
   sort des cartes : une ligne dessous, le détail dans « Comment nous
   chiffrons » et la FAQ. Pas de prix barré ni d'affichage à l'année.

   Ce qui n'est PAS écrit ici, faute de décision : l'assistant IA (vendu
   à part ou inclus avec un quota), le compte « léger », le paiement à
   l'année. Ce qui ne s'écrit jamais : le barème interne des agents, les
   marges, la majoration des fichiers en désordre, la TVA antillaise
   (doctrine §17 bis).
   ══════════════════════════════════════════════════════════════════════ */

import { Check } from "lucide-react";
import { Scene } from "@/components/charte/Cartes";
import { cn } from "@/lib/cn";

/* le grand mot de la colonne et l'unité posée à côté, en petit */
type Mot = { mot: string; unite: string | null };

export type Offre = {
  nom: string;
  grand: Mot;
  /* la phrase entière, pour les lecteurs d'écran */
  lu: string;
  sous: string;
  texte: string;
  points: string[];
  fort?: boolean;
};

export const OFFRES: Offre[] = [
  {
    nom: "Audit",
    grand: { mot: "Offert", unite: "30 minutes" },
    lu: "Audit offert, 30 minutes",
    sous: "Sans engagement",
    texte:
      "Nous passons votre activité en revue, puis vous recevez votre prix par écrit.",
    points: [
      "Les modules et les packs dont vous avez besoin",
      "Une proposition écrite, prix compris",
      "Le calendrier de mise en service",
    ],
  },
  {
    nom: "ERX",
    grand: { mot: "Au mois", unite: "par utilisateur" },
    lu: "L'ERX se paie au mois, par utilisateur",
    sous: "Dès le premier utilisateur, sans minimum",
    texte:
      "Ventes, achats, stock, banque, comptabilité et documents, sur les mêmes données. Le prix est écrit dans votre proposition.",
    points: [
      "Les six modules inclus",
      "Un compte par utilisateur\u00a0: chaque validation est tracée",
      "50\u00a0Go de documents compris",
      "Hébergement, sauvegardes et supervision inclus",
    ],
    fort: true,
  },
  {
    nom: "Packs d'automatisations",
    grand: { mot: "Une fois", unite: "par pack installé" },
    lu: "L'installation d'un pack se paie une seule fois",
    sous: "Installation, puis l'IA à la pièce",
    texte:
      "Quatre packs de dix automatisations\u00a0: relances d'impayés, clients dormants, demandes entrantes, factures fournisseurs.",
    points: [
      "3, 6 ou 10 automatisations au choix par pack",
      "Installées par nos agents constructeurs",
      "En place en 2 à 4 semaines",
      "Le prix de l'installation et de la pièce est fixé à l'audit",
    ],
  },
];

export const NOTE_INSTALLATION =
  "L'installation d'un pack se paie une seule fois. Son prix dépend du nombre d'automatisations retenues et de vos volumes\u00a0: il est écrit dans votre proposition, après l'audit.";

export const NOTE_TVA =
  "Les prix de votre proposition sont hors taxes. La TVA s'y ajoute au taux applicable.";

/* le grand mot (07/12/2026) : il prend la place et les cotes du grand
   chiffre à la Odoo (tarifs.css, `.tf-chiffre`), l'unité en petit à côté,
   posée sur la ligne de base. */
export function GrandMot({ o }: { o: Offre }) {
  return (
    <p className="tf-chiffre tf-chiffre--mot">
      <span className="sr-only">{o.lu}</span>
      <span aria-hidden className="tf-chiffre-entier">
        {o.grand.mot}
      </span>
      {o.grand.unite ? (
        <span aria-hidden className="tf-chiffre-suite">
          <span className="tf-chiffre-unite">{o.grand.unite}</span>
        </span>
      ) : null}
    </p>
  );
}

/* 25/11/2026 — charte de l'accueil : trois colonnes jointives séparées
   par des filets (la grille de prix de l'accueil), le prix posé dans une
   scène #eeeee8 de rayon 12 — tramée pour le logiciel, l'offre mise en
   avant —, puis le texte et les points. Plus de cartes blanches. Les
   textes et PRIX_PUBLICS ne changent pas. */
export default function TroisPrix() {
  return (
    <div className="tf-prix">
      <div className="tf-prix-grille">
        {OFFRES.map((p) => (
          <article key={p.nom} className={cn("tf-prix-col", p.fort && "tf-prix-col--fort")}>
            <h3 className="tf-prix-nom">{p.nom}</h3>
            <Scene basse trame={p.fort} className="tf-prix-scene">
              <GrandMot o={p} />
              <p className="tf-prix-sous">{p.sous}</p>
            </Scene>
            <p className="tf-prix-texte">{p.texte}</p>
            <ul className="tf-prix-points">
              {p.points.map((t) => (
                <li key={t}>
                  <Check aria-hidden strokeWidth={2} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="tf-prix-notes">
        <p>{NOTE_INSTALLATION}</p>
        <p className="tf-prix-tva">{NOTE_TVA}</p>
      </div>
    </div>
  );
}
