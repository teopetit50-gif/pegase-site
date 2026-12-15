/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/vos-donnees/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cadre from "@/components/charte/Cadre";
import Footer from "@/components/en/Footer";
import "@/components/charte/pages/vos-donnees.css";
import Apparition from "@/components/donnees/Apparition";
import { NOM_SITE, titreSite } from "@/components/en/espace2/portail";
import HeroPlein from "@/components/donnees/HeroPlein";
import Options, { type Option } from "@/components/en/donnees/Options";
import { SchemaTrajet } from "@/components/en/donnees/Media";
import CarteLieux from "@/components/en/donnees/CarteLieux";
import CartesGaranties from "@/components/en/donnees/CartesGaranties";
import {
  Chevron,
  Guillemet,
  IconeBarriere,
  IconeCadenas,
  IconeEmporter,
  IconeJournal,
  IconeLieu,
  IconeOeil,
  IconeSablier,
  IconeServeur,
  IconeZero,
} from "@/components/donnees/Icones";

/* ══════════════════════════════════════════════════════════════════════
   /vos-donnees — « Où vont vos données » (v2, 08/08/2026)

   Reproduction à l'identique de **scale.com/global-public-sector**, demandée
   par Teo le 08/08 en remplacement de la v1, qui reproduisait
   scale.com/public-sector. Mêmes sections dans le même ordre, mêmes
   proportions, même échelle typographique, mêmes rayons. Le relevé au pixel
   et le choix de police sont documentés en tête du bloc `.vd` de globals.css.

   Correspondance section par section avec la référence :
     hero plein cadre, titre 3 lignes en dégradé   → « Où / vont / vos données »
     H2 à gauche + para à droite                   → « Stockées à Paris »
     grande carte bleu ardoise + schéma au trait   → le trajet d'une donnée
     H2 centré + 3 vignettes dans un bloc gris     → les trois lieux de passage
     « How Scale Delivers Value » + 6 cartes       → les six garanties
     carte citation bleu ardoise                   → notre engagement contractuel
     3 chiffres                                    → Paris / 0 / 30 jours
     tableau « Solutions Portfolio »               → qui reçoit quoi
     bandeau vidéo                                 → bandeau photo
     « USE CASES » à onglets                       → les deux hébergements
     CTA final plein cadre                         → « Vos données, votre choix »

   ── ⚠ AUCUN NOM DE PRESTATAIRE SUR CETTE PAGE (14/08/2026) ─────────────
   Règle posée par Teo : le site ne dit JAMAIS quels outils nous utilisons.
   On écrit « notre base de données », « nos automatisations », « notre
   fournisseur de modèles » — jamais le nom de l'éditeur. Cette page les
   nommait tous (tableau « qui reçoit quoi », six garanties, deux
   hébergements, citation, colonne « Sources » du pied) : c'était la plus
   exposée du site. Ne pas les réintroduire, même « pour faire sérieux » —
   la preuve passe désormais par le contrat, pas par la marque d'un tiers.

   Contrepartie assumée : la carte ardoise ne cite plus un tiers vérifiable,
   elle porte notre engagement. Et le tableau annonce désormais que la liste
   NOMINATIVE est annexée au contrat et donnée sur demande — c'est ce qui
   tient la page côté RGPD, un client doit pouvoir savoir qui traite ses
   données. Cette annexe doit donc exister avant la signature du premier
   contrat.

   ── CE QUI EST VÉRIFIÉ (interne — ne pas republier les noms) ────────────
   • Le lieu de la base. Le 07/08, le projet de base `omega-core-eu` (ref
     noepmkkplxshjbmqqxft) a été relevé en région `eu-central-1` (Francfort)
     via l'API de l'hébergeur. Le 09/12/2026, Teo a dit que les données sont
     désormais stockées à Paris, en France, et a validé ces phrases : la page
     écrit Paris sur sa parole. Ce jour-là, l'adresse de ce projet répondait
     encore depuis `eu-central-1` et le nouvel hébergement n'a pas pu être
     relevé : à relever dès que son identifiant est connu, et ne remettre
     aucun identifiant de région sur la page d'ici là.
   • Le fournisseur de modèles n'entraîne pas sur les produits commerciaux :
     c'est son réglage par défaut, documenté dans son centre de
     confidentialité (lien retiré de la page, conservé côté interne).
   • Rétention par défaut de 30 jours sur l'API, et accord « zéro rétention »
     possible sur approbation.
   • Certifications du fournisseur de modèles : SOC 2 Type I et II,
     ISO 27001:2022, ISO/IEC 42001:2023.

   ── CE QUI DOIT ÊTRE VALIDÉ PAR TEO ────────────────────────────────────
   Inchangé depuis la v1 — ces phrases décrivent des ENGAGEMENTS, pas des
   faits relevés, et la page est publique :
     1. Le périmètre exact lu par chaque moteur (tableau « qui reçoit quoi »).
     2. La liste des sous-traitants, tirée des URL présentes dans le dépôt.
        Surtout : la RÉGION de l'instance qui fait tourner les moteurs, qui
        n'a pas pu être relevée. Si elle n'est pas en UE, « rien ne sort de
        l'UE » ne vaut que pour la base, pas pour le flux.
     3. L'offre « installation locale » : vendable aujourd'hui, à quel prix,
        avec quel modèle local ? Les trois chiffres de son onglet aussi.
     4. Le délai d'effacement de 30 jours annoncé « écrit au contrat » — il
        doit exister dans un contrat avant d'être annoncé ici.

   Les cinq photos ont été sourcées le 08/08 (Teo : les précédentes « sont
   moches »). Unsplash, bibliothèque gratuite, crédits dans
   public/photos/CREDITS.txt.

   ── LA BARRE DU HAUT EST CELLE DU SITE (14/08/2026) ────────────────────
   Teo : « la barre du haut de la page où vont vos données est différente de
   la barre du haut des autres pages […] que ce soit exactement le même ».
   La page portait son propre chrome, relevé sur scale.com/public-sector :
   un bandeau noir d'annonce « Francfort, UE » surmontant une barre blanche
   à liens inline et deux boutons. Les deux sont supprimés au profit de
   <Header />, le header caméléon de tout le site — components/Header.tsx.
   L'ancien composant (components/donnees/Chrome.tsx) est supprimé avec eux.

   Il est posé HORS du `<div className="vd">`, et c'est la condition pour
   qu'il soit vraiment identique : sous `.vd` il hériterait de Hanken
   Grotesk et du noir du bloc, alors que tout le reste du site est en Inter.

   25/11/2026 : le pied propre à la page (`.vd-pied`) a laissé la place au
   pied commun du site (charte de l'accueil). Note d'origine : Teo n'a parlé
   que du haut.

   ── LE HEADER N'EST PLUS MONTÉ ICI (14/09/2026) ─────────────────────
   Depuis le 01/09, app/layout.tsx rend <Header /> pour tout le site, hors
   du sous-arbre de page. Cette page était la dernière à en monter un
   second ; tant que la barre était `fixed` les deux se superposaient sans
   que rien ne se voie, et depuis qu'elle est `sticky` (menu du 11/09) ils
   s'empilaient : deux barres l'une sous l'autre — Teo : « ça met deux
   trucs comme ça, c'est un bug ». La condition « hors de `.vd` » tient
   toujours, le layout le pose avant {children}.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: { canonical: "/en/vos-donnees" },
  title: titreSite("Where your data goes"),
  description:
    "Your data is stored in Paris, France, or on your own servers. Sub-processors, encryption, logging and reversibility.",
};


/* ——— les six garanties ——— */
const GARANTIES = [
  {
    icone: IconeLieu,
    titre: "Hosted in France",
    texte:
      "Our database is hosted in Paris, France. No replication of the database outside the European Union.",
  },
  {
    icone: IconeBarriere,
    titre: "No training",
    texte:
      "Our model providers do not train their models on your data, neither inputs nor outputs. It's written into our contracts. You have nothing to do.",
  },
  {
    icone: IconeCadenas,
    titre: "Encrypted in transit and at rest",
    texte:
      "TLS-encrypted connections, data encrypted at rest with our host. Access goes through named tokens, revoked on simple request.",
  },
  {
    icone: IconeOeil,
    titre: "Approval above your threshold",
    texte:
      "Below the threshold you set, the agent acts on its own, and every action is logged. Above it, sending is submitted to the authorized person on your side.",
  },
  {
    icone: IconeJournal,
    titre: "Everything is logged",
    texte:
      "Every action leaves a line in the log: date, agent, decision, recipient. You can view and export it at any time, including for an inspection.",
  },
  {
    icone: IconeEmporter,
    titre: "Reversibility",
    texte:
      "Your automations export as readable files, your data in a standard format. No proprietary format. You leave with everything, with no conversion.",
  },
];

/* ——— les trois chiffres ——— */
const CHIFFRES = [
  {
    icone: IconeServeur,
    etiquette: "HOSTING",
    valeur: "Paris",
    texte: "In France, with no replication outside the European Union",
  },
  {
    icone: IconeZero,
    etiquette: "TRAINING",
    valeur: "0",
    texte: "None of your data is used to train a model",
  },
  {
    icone: IconeSablier,
    etiquette: "MODEL RETENTION",
    valeur: "30 days",
    texte: "Maximum retention period at our provider, then deletion",
  },
];

/* ——— le tableau « qui reçoit quoi » ———
   Les couleurs de pastille reprennent la palette de la référence, qui donne
   une teinte par catégorie sans jamais la légender : c'est un repère de
   lecture, pas un code. */
const RECOIT: { point: string; nom: string; role: string; jetons: string[] }[] = [
  {
    point: "#7c6cf0",
    nom: "Our database",
    role: "hosted in France",
    jetons: ["Paris · France", "Customer records", "Execution log", "Encrypted at rest"],
  },
  {
    point: "#5b8def",
    nom: "Our automations",
    role: "agent orchestration",
    jetons: ["The agents", "Login credentials", "No content archive"],
  },
  {
    point: "#d97757",
    nom: "Our model provider",
    role: "artificial intelligence",
    jetons: ["The text to process", "No training", "30-day retention max"],
  },
  {
    point: "#2fb6a8",
    nom: "Your email",
    role: "the tool you already had",
    jetons: ["Your emails", "Your attachments", `Already with you before ${NOM_SITE}`],
  },
  {
    point: "#4ac26b",
    nom: "Your WhatsApp",
    role: "the tool you already had",
    jetons: ["Conversations on the connected number", "Nothing else"],
  },
  {
    point: "#a1a1aa",
    nom: "This website's host",
    role: "marketing website",
    jetons: ["This website", "No customer data"],
  },
];

/* ——— les deux hébergements, pour la section à onglets ——— */
const OPTIONS: Option[] = [
  {
    cle: "paris",
    onglet: `Hosting ${NOM_SITE} · Paris`,
    titre: "Your database hosted in Paris",
    resume:
      "You have no machine to manage: our database runs in Paris, our automations run the agents, and your teams review what they prepare.",
    image: "/photos/donnees-hebergement-datacenter.jpg",
    alt: "Aisle of a server room, rows of metal racks",
    chiffres: [
      { valeur: "48 h", libelle: "Setup" },
      { valeur: "€0", libelle: "Hardware to buy" },
      { valeur: "Paris", libelle: "Database location" },
    ],
    principe:
      "Your tools stay in place. Omega connects to them, reads what it needs, writes its result to the database and submits it to you.",
    obtenez: [
      "A database in Paris, encrypted at rest",
      "Backups and monitoring included",
      "A full export in one click, at any time",
      "Deletion of the database on request, then of encrypted backups at the end of their cycle",
    ],
  },
  {
    cle: "local",
    onglet: "On-premises installation · your servers",
    titre: "An installation on your own servers",
    resume:
      "This setup is for organizations whose internal policy forbids any data leaving the premises. We install the agents on a server you own, in isolated containers and on an encrypted disk, inside your network.",
    image: "/photos/donnees-rack-local.jpg",
    alt: "Close-up of a patch panel, coiled orange cable",
    chiffres: [
      { valeur: "0", libelle: "Remote database" },
      { valeur: "100 %", libelle: "On your premises" },
      { valeur: "∞", libelle: "Duration after contract" },
    ],
    principe:
      "No outbound call is made without your permission. If your policy forbids any external call, an open model runs on the machine, with lower writing quality.",
    obtenez: [
      "The agents installed on your machine, in containers",
      "Backups on your side, on the medium of your choice",
      "An installation that keeps working if the contract ends",
      "Operating documentation, so you can take over",
    ],
  },
];

/* ——— pied de page ——— */
/* l'appel à l'action de la page */
const CTA = { href: "/en/reserver-un-audit", label: "Get started" };

/* ══ la page ══════════════════════════════════════════════════════════ */

export default function VosDonnees() {
  return (
    /* 25/11/2026 — dans la charte de l'accueil (docs/charte-accueil.md) :
       fond, Google Sans, titres, pastilles et boutons de l'accueil
       (components/charte/pages/vos-donnees.css) ; le pied de la page laisse
       la place au pied commun du site. Textes et visuels inchangés. */
    <Cadre>
      <div className="vd ch-donnees min-h-screen">
        <main className="mx-auto max-w-[1440px]">
          {/* ─── HERO ─────────────────────────────────────────────────────
              Plein écran en haut de page, replié dans son cadre dès qu'on
              défile — voir components/donnees/HeroPlein.tsx et le bloc
              « le hero qui se replie » de globals.css. */}
          <HeroPlein>
            <section className="vd-bleed vd-sur-image">
              <Image
                src="/photos/donnees-couloir.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="relative z-10 flex w-full max-w-[72rem] flex-col gap-6">
                {/* trois lignes forcées, comme « Global / Public / Sector » */}
                <h1 className="vd-h1 vd-titre-degrade">
                   Where <br />
                   your data <br />
                   goes </h1>
                <p className="vd-lead max-w-[42rem]">
                   In Paris, France, or on your premises if your internal policy requires it. Here are the two options, our sub-processors and what the contract guarantees. </p>
                <Link href={CTA.href} className="vd-cta w-fit">
                  {CTA.label}
                  <span>
                    <Chevron className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </section>
          </HeroPlein>

          {/* ─── LE TRAJET D'UNE DONNÉE ───────────────────────────────── */}
          <section id="trajet" className="scroll-mt-24 py-16 md:py-24">
            <div className="vd-wrap">
              {/* titre à gauche, accroche à droite : la composition de la
                  référence pour cette section-là. Les autres sont centrées. */}
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-20">
                <h2 className="vd-h2">
                   Stored in Paris, with no replication outside the European Union. </h2>
                <p className="vd-body lg:pt-3">
                   Omega copies neither your email nor your files. It reads the fields the task needs, writes its result and leaves the rest where it is. Here is the journey of a piece of data, end to end. </p>
              </div>

              {/* le schéma se dessine à l'entrée dans l'écran — arcs tracés,
                  puis flèches, puis libellés (voir le bloc « apparitions » de
                  globals.css) */}
              <Apparition className="vd-ardoise mt-14 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-24 lg:pb-28">
                <div className="vd-monte">
                  <h3 className="text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.01em] text-white">
                     Five steps. Only one keeps any data. </h3>
                  <p className="mt-4 text-[15px] leading-[1.6] tracking-[-0.01em] text-white/85">
                     Omega reads the data, the model drafts a proposal, and your teams approve whatever is above your threshold. Only the last step writes anything lasting, in France. </p>
                </div>
                <SchemaTrajet className="h-auto w-full text-white/85" />
              </Apparition>
            </div>
          </section>

          {/* ─── LES TROIS LIEUX ──────────────────────────────────────── */}
          <section className="py-16 md:py-24">
            <div className="vd-wrap">
              <div className="mx-auto max-w-[46rem] text-center">
                <h2 className="vd-h2">Your data passes through three environments.</h2>
                <p className="vd-lead mt-5">
                   Your current tool, the agent that carries out the task, our database in Paris. No working copy is kept anywhere else. </p>
              </div>

              <CarteLieux />
            </div>
          </section>

          {/* ─── LES SIX GARANTIES ────────────────────────────────────── */}
          <section id="garanties" className="scroll-mt-24 py-16 md:py-24">
            <div className="vd-wrap">
              <h2 className="vd-h2 text-center">What this architecture guarantees you</h2>

              <CartesGaranties
                garanties={GARANTIES.map(({ titre, texte }) => ({ titre, texte }))}
              />
            </div>
          </section>

          {/* ─── LA CITATION ──────────────────────────────────────────── */}
          <section className="py-16 md:py-24">
            <div className="vd-wrap">
              <div className="vd-ardoise relative lg:px-24 lg:py-20">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,180px)_minmax(0,1fr)] lg:gap-16">
                  <p className="vd-eyebrow !text-white/70">
                     COMMITMENT <br />
                     IN THE CONTRACT </p>
                  <div>
                    <Guillemet className="h-4 w-auto text-white/60" />
                    <blockquote className="mt-5 text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] leading-[1.25] tracking-[-0.01em] text-white">
                       None of your data is used to train an AI model. Neither what you entrust to us nor what the agents produce. </blockquote>
                    <p className="mt-8 text-[15px] leading-[1.5] tracking-[-0.01em] text-white/85">
                      {NOM_SITE}
                      <br />
                      <span className="text-white/60">
                         Commitment written into the service contract </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ─── LES TROIS CHIFFRES ───────────────────────────────────── */}
          <section className="pb-16 md:pb-24">
            <div className="vd-wrap">
              <div className="mx-auto grid max-w-[64rem] grid-cols-1 gap-4 sm:grid-cols-3">
                {CHIFFRES.map((c) => {
                  const Icone = c.icone;
                  return (
                    <div key={c.etiquette} className="vd-carte">
                      <div className="flex items-center gap-2.5">
                        <Icone className="h-4 w-4 text-[#8a8a8a]" />
                        <p className="vd-eyebrow">{c.etiquette}</p>
                      </div>
                      <p className="vd-chiffre mt-10">{c.valeur}</p>
                      <p className="vd-small mt-2">{c.texte}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ─── QUI REÇOIT QUOI ──────────────────────────────────────── */}
          <section id="recoit" className="scroll-mt-24 py-16 md:py-24">
            <div className="vd-wrap">
              <h2 className="vd-h2 text-center">Who receives what</h2>
              <p className="vd-lead mx-auto mt-5 max-w-[42rem] text-center">
                 Each sub-processor, and exactly what it receives. </p>

              <div className="mt-14 overflow-x-auto">
                <table className="vd-tbl min-w-[720px]">
                  <thead>
                    <tr>
                      <th className="w-[34%]">Sub-processor</th>
                      <th>What it receives</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECOIT.map((r) => (
                      <tr key={r.nom}>
                        <td>
                          <span className="vd-tbl-nom">
                            <span className="vd-point" style={{ background: r.point }} />
                            {r.nom}
                          </span>
                          <span className="vd-small mt-0.5 block pl-5">{r.role}</span>
                        </td>
                        <td>
                          <div className="flex flex-wrap gap-2">
                            {r.jetons.map((j) => (
                              <span key={j} className="vd-jeton">
                                {j}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="vd-small mx-auto mt-8 max-w-[42rem] text-center">
                 No other third party is involved. The named list of our providers, with their country and safeguards, is annexed to the contract and provided on request. {/* 27/11/2026 — le contrat que cette page annonçait existe : il est publié. */}
                {" "}The commitments on this page are written into our{" "}
                <Link href="/en/sous-traitance-donnees" className="underline underline-offset-4">
                   data processing agreement </Link>
                .
              </p>
            </div>
          </section>

          {/* ─── BANDEAU PHOTO ────────────────────────────────────────── */}
          <section className="pb-16 md:pb-24">
            <div className="vd-wrap">
              <div className="vd-bleed vd-bleed--bande vd-bleed--calque vd-sur-image">
                {/* le calque qui s'élargit au défilement — la colonne de texte
                    ci-dessous, elle, ne bouge pas (bloc « LES BANDEAUX PHOTO
                    QUI S'ÉLARGISSENT À L'ENTRÉE » de globals.css) */}
                <div className="vd-plaque">
                  <Image
                    src="/photos/donnees-baie.jpg"
                    alt=""
                    fill
                    sizes="(min-width:1280px) 1216px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative z-10 max-w-[38rem]">
                  <h2 className="vd-h4">
                     Your data is stored in Paris, France </h2>
                  <p className="vd-body mt-4">
                     This location is written into the contract. </p>
                </div>
              </div>
            </div>
          </section>

          {/* ─── LES DEUX HÉBERGEMENTS ────────────────────────────────── */}
          <section id="hebergement" className="scroll-mt-24 pb-16 md:pb-24">
            <div className="vd-wrap">
              <Options options={OPTIONS} />
            </div>
          </section>

          {/* ─── CTA FINAL ────────────────────────────────────────────── */}
          <div className="px-4 pb-12">
            <section className="vd-bleed vd-bleed--calque vd-sur-image">
              {/* même calque que le bandeau photo : c'est lui qui s'élargit,
                  le titre et le bouton restent à leur place */}
              <div className="vd-plaque">
                <Image
                  src="/photos/donnees-couloir.jpg"
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 flex w-full max-w-[72rem] flex-col gap-6">
                <h2 className="vd-h1 vd-titre-degrade">Choose your hosting</h2>
                <p className="vd-lead max-w-[38rem]">
                   In thirty minutes, we see which option suits you, what it changes for your IT systems and what it costs. </p>
                <Link href={CTA.href} className="vd-cta w-fit">
                  {CTA.label}
                  <span>
                    <Chevron className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </Cadre>
  );
}
