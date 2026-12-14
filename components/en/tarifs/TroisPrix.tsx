/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/TroisPrix.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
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
    grand: { mot: "Free", unite: "30 minutes" },
    lu: "Free audit, 30 minutes",
    sous: "No commitment",
    texte:
      "We review your business, then you receive your price in writing.",
    points: [
      "The modules and packs you need",
      "A written proposal, price included",
      "The go-live schedule",
    ],
  },
  {
    nom: "ERX",
    grand: { mot: "Monthly", unite: "per company" },
    lu: "The ERX is paid monthly, per company",
    sous: "Unlimited users, everyday AI included",
    texte:
      "Sales, purchasing, inventory, banking, accounting and documents, on the same data. The price is written into your proposal.",
    points: [
      "All six modules included",
      "One account per user: every approval is traced",
      "50 GB of documents included",
      "Hosting, backups and monitoring included",
    ],
    fort: true,
  },
  {
    nom: "Automation packs",
    grand: { mot: "Fixed price", unite: "written down at signing" },
    lu: "Setup has a fixed price",
    sous: "Fixed-price setup",
    texte:
      "Four packs of ten automations: unpaid invoice follow-ups, dormant customers, incoming requests, supplier invoices.",
    points: [
      "3, 6 or 10 automations of your choice per pack",
      "Installed by our builder agents",
      "Timeline written into your proposal",
      "The setup price is set at the audit",
    ],
  },
];

export const NOTE_INSTALLATION =
  "Setup has a fixed price. Its price depends on what we install for you: it is written into your proposal, after the audit.";

export const NOTE_TVA =
  "The prices in your proposal exclude tax. VAT is added at the applicable rate.";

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
