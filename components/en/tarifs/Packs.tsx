"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/Packs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   Les quatre packs d'automatisations — 27/11/2026.

   07/12/2026 — PLUS AUCUN MONTANT PUBLIC (Teo). Les paliers « à partir
   de » ci-dessous ne s'affichent plus : la carte dit « Une fois,
   l'installation, au prix fixé à l'audit ». Le montant est écrit dans la
   proposition, après l'audit.

   CONTENU : le pitch deck « Omega — Pitch deck » du 27/11 (slide 9).
   Teo, le même jour : « tout remplacer ». Les agents à 199 € par mois et
   les recharges de pièces quittent le site.
   · l'installation d'un pack, « À PARTIR DE » : 1 750 € pour 3
     automatisations au choix, 2 900 € pour 6, 4 000 € pour les 10 ;
   · les dix automatisations de chaque pack (libellés de la slide) ;
   · le prix de la pièce n'est PAS écrit. Teo, 27/11 : « on n'est pas sûr,
     c'est à l'audit qu'on verra combien ça coûte réellement au client ».
     On écrit l'unité facturée, jamais le montant ;
   · ni remise pilote, ni pourcentage de partage, ni nom de code de pack.

   DESSIN : 21st.dev, diarmuradi/pricing-7 « Toggle Pricing Cards », choisi
   par Teo sur planche le 27/11 (« N »). Le registre demande un compte : le
   code n'a pas été récupéré, le composant est REDESSINÉ d'après son rendu
   (variante claire) : pastille, titre centré, piste segmentée, une carte
   blanche à deux colonnes (liste cochée | nom, texte, prix, bouton), la
   phrase d'aide et son lien sous la carte. Le prix, le texte et la liste
   s'animent au changement d'onglet (motion).
   Écarts voulus : DEUX pistes (le pack, puis 3 / 6 / 10), le bouton blanc
   de la charte (25/11 : tous les boutons sont blancs), les couleurs de la
   charte de l'accueil. Le dessin vit dans ./packs.css.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import { cn } from "@/lib/cn";
import { lienContact } from "@/lib/en/reservation";
import "@/components/tarifs/packs.css";

type Palier = {
  id: "3" | "6" | "10";
  onglet: string;
  nom: string;
  /* la phrase entière, pour les lecteurs d'écran */
  lu: string;
  texte: string;
};

/* les trois paliers d'installation, identiques pour les quatre packs */
const PALIERS: Palier[] = [
  {
    id: "3",
    onglet: "3 automations",
    nom: "3 automations of your choice",
    lu: "Fixed-price setup, written down at signing",
    texte: "To start with the essentials. You choose three automations from the pack's ten.",
  },
  {
    id: "6",
    onglet: "6 automations",
    nom: "6 automations of your choice",
    lu: "Fixed-price setup, written down at signing",
    texte: "To cover almost the whole task. You choose six automations from the pack's ten.",
  },
  {
    id: "10",
    onglet: "Full pack",
    nom: "The full pack",
    lu: "Fixed-price setup, written down at signing",
    texte: "All ten automations in the pack, to cover the task end to end.",
  },
];

type Pack = {
  id: string;
  onglet: string;
  nom: string;
  /* l'unité facturée à la pièce, sans montant (voir l'en-tête) */
  piece: string;
  href: string;
  automatisations: string[];
};

const PACKS: Pack[] = [
  {
    id: "relances",
    onglet: "Follow-ups",
    nom: "Unpaid invoice follow-ups",
    piece: "the follow-up sent",
    href: "/en/offres/relances-impayes",
    automatisations: [
      "Follow-up on unanswered quotes",
      "Polite reminder at D+7",
      "Firm reminder at D+21",
      "Formal notice ready to sign",
      "Tone adapted to amount and delay",
      "Stops as soon as payment is received",
      "Allowlist of excluded customers",
      "Delays adapted to the industry",
      "Log of every message sent",
      "Approval queue",
    ],
  },
  {
    id: "dormants",
    onglet: "Dormant customers",
    nom: "Dormant customers",
    piece: "the win-back message sent",
    href: "/en/offres/nouvelles-affaires",
    automatisations: [
      "Detection of silent customers",
      "Analysis of sales and contacts",
      "Ranked by value",
      "First wave approved",
      "Message based on the last purchase",
      "A single message per customer",
      "Instructions followed to the letter",
      "Stops at the first doubt",
      "Approved re-engagement",
      "Reply tracking",
    ],
  },
  {
    id: "demandes",
    onglet: "Requests",
    nom: "Incoming requests",
    piece: "the request handled",
    href: "/en/offres/demandes-clients",
    automatisations: [
      "Email intake",
      "WhatsApp intake",
      "Reply in under a minute",
      "Replies drawn from your database",
      "Requests sorted by urgency",
      "Appointments in the calendar",
      "Complaints forwarded",
      "Google review request",
      "“I am an AI” disclosure",
      "Daily safety cap",
    ],
  },
  {
    id: "factures",
    onglet: "Supplier invoices",
    nom: "Supplier invoices",
    piece: "the invoice read",
    href: "/en/offres/factures-fournisseurs",
    automatisations: [
      "Reading received invoices",
      "PDFs, scans, photos and emails",
      "Amounts and due date extracted",
      "Filing by supplier",
      "Industry accounting category",
      "Check: net + VAT = gross",
      "Filing on the Drive",
      "Sent straight to the accountant",
      "Monthly export",
      "Tracking what's owed",
    ],
  },
];

/* la piste segmentée de la référence : l'onglet actif est une pastille
   blanche qui glisse d'un onglet à l'autre (layoutId) */
function Piste<T extends string>({
  label,
  options,
  valeur,
  choisir,
  className,
}: {
  label: string;
  className?: string;
  options: { id: T; libelle: string }[];
  valeur: T;
  choisir: (v: T) => void;
}) {
  const reduit = useReducedMotion();
  const nom = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cn("pk-piste", className)}>
      {options.map((o) => {
        const actif = o.id === valeur;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={actif}
            onClick={() => choisir(o.id)}
            className={cn("pk-onglet", actif && "pk-onglet--actif")}
          >
            {actif ? (
              <motion.span
                layoutId={`pk-curseur-${nom}`}
                className="pk-curseur"
                transition={reduit ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.45 }}
              />
            ) : null}
            <span className="pk-onglet-texte">{o.libelle}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Packs() {
  const [packId, setPackId] = useState(PACKS[0].id);
  const [palierId, setPalierId] = useState<Palier["id"]>("3");
  const reduit = useReducedMotion();
  const pack = PACKS.find((p) => p.id === packId) ?? PACKS[0];
  const palier = PALIERS.find((p) => p.id === palierId) ?? PALIERS[0];
  const complet = palier.id === "10";
  const fondu = reduit
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 6, filter: "blur(4px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -6, filter: "blur(4px)" },
        transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <Section id="packs">
      <EnTeteSection
        disposition="centre"
        pastille="Automation packs"
        titre="Choose your pack."
        chapo="Four packs of ten automations. In each one, you take 3, 6 or all 10. The packs chosen and their price are written into your proposal."
      />

      <div className="pk">
        <div className="pk-pistes">
          <Piste
            label="The pack"
            className="pk-piste--packs"
            options={PACKS.map((p) => ({ id: p.id, libelle: p.onglet }))}
            valeur={packId}
            choisir={setPackId}
          />
          <Piste
            label="Number of automations"
            className="pk-piste--paliers"
            options={PALIERS.map((p) => ({ id: p.id, libelle: p.onglet }))}
            valeur={palierId}
            choisir={setPalierId}
          />
        </div>

        <div className="pk-carte">
          {/* gauche : les dix automatisations du pack. Au palier 3 ou 6,
              ce sont les dix CHOIX possibles (cercle vide) ; au pack complet,
              les dix sont comprises (cercle plein). */}
          <div className="pk-liste">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${pack.id}-${complet}`} {...fondu}>
                <p className="pk-legende">
                  {complet ? "The ten automations included" : `${palier.id} of your choice from these ten`}
                </p>
                <ul>
                  {pack.automatisations.map((a) => (
                    <li key={a}>
                      <span aria-hidden className={cn("pk-coche", complet && "pk-coche--pleine")}>
                        <Check strokeWidth={3} />
                      </span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* droite : le nom, le texte, le prix « dès », le bouton */}
          <div className="pk-offre">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={`${pack.id}-${palier.id}`} className="pk-offre-corps" {...fondu}>
                <p className="pk-pack">{pack.nom}</p>
                <h3 className="pk-nom">{palier.nom}</h3>
                <p className="pk-texte">{palier.texte}</p>
                {/* 07/12/2026 — plus aucun montant public (Teo) : le grand
                    mot dit que l'installation a un prix fixe (13/12/2026) */}
                <p className="pk-prix">
                  <span className="sr-only">{palier.lu}</span>
                  <span aria-hidden className="pk-prix-montant">
                     Fixed price </span>
                  <span aria-hidden className="pk-prix-unite">
                     for setup, written down at signing </span>
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="pk-actions">
              <Bouton href="/en/reserver-un-audit" plein>
                 Book an audit </Bouton>
              <Link href={pack.href} className="pk-detail">
                 See the pack {pack.nom.toLowerCase()}
                <ArrowUpRight aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        {/* le site n'est pas le catalogue : ce qui sort des quatre packs se
            construit sur mesure, et la page le dit (CLAUDE.md, « Vente ») */}
        <div className="pk-aide">
          <p>A need outside these four packs? We build it on a custom basis, on quote.</p>
          <Link href={lienContact("avant")} className="pk-aide-lien">
             Describe your need <ArrowUpRight aria-hidden />
          </Link>
        </div>
      </div>
    </Section>
  );
}
