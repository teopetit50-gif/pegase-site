import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cadre from "@/components/charte/Cadre";
import Footer from "@/components/Footer";
import "@/components/charte/pages/vos-donnees.css";
import Apparition from "@/components/donnees/Apparition";
import { MARQUE_SITE, NOM_SITE, titreSite } from "@/components/espace2/portail";
import HeroPlein from "@/components/donnees/HeroPlein";
import Options, { type Option } from "@/components/donnees/Options";
import { SchemaTrajet } from "@/components/donnees/Media";
import CarteLieux from "@/components/donnees/CarteLieux";
import CartesGaranties from "@/components/donnees/CartesGaranties";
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
  alternates: { canonical: "/vos-donnees" },
  /* 10/11/2026 — « | DALIRO » sur un site dédié à un logiciel (components/espace2/portail.ts) */
  title: titreSite("Où vont vos données"),
  description:
    "Vos données sont stockées à Paris, en France, ou sur vos propres serveurs. Sous-traitants, chiffrement, journalisation et réversibilité.",
};


/* ——— les six garanties ——— */
const GARANTIES = [
  {
    icone: IconeLieu,
    titre: "Hébergement en France",
    texte:
      "Notre base est hébergée à Paris, en France. Aucune réplication de la base hors de l'Union européenne.",
  },
  {
    icone: IconeBarriere,
    titre: "Aucun entraînement",
    texte:
      "Nos fournisseurs de modèles n'entraînent pas leurs modèles sur vos données, ni en entrée ni en sortie. C'est écrit dans nos contrats. Vous n'avez rien à faire.",
  },
  {
    icone: IconeCadenas,
    titre: "Chiffré en transit et au repos",
    texte:
      "Liaisons chiffrées en TLS, données chiffrées au repos chez notre hébergeur. Les accès passent par des jetons nominatifs, révoqués sur simple demande.",
  },
  {
    icone: IconeOeil,
    titre: "Validation avant envoi",
    texte:
      "Chaque envoi est soumis à la personne habilitée chez vous. Sans validation, le message reste un brouillon.",
  },
  {
    icone: IconeJournal,
    titre: "Tout est journalisé",
    texte:
      "Chaque action laisse une ligne au journal : date, agent, décision, destinataire. Consultable et exportable à tout moment, y compris pour un contrôle.",
  },
  {
    icone: IconeEmporter,
    titre: "Réversibilité",
    texte:
      "Vos automatisations s'exportent en fichiers lisibles, vos données dans un format standard. Aucun format propriétaire. Vous repartez avec tout, sans conversion.",
  },
];

/* ——— les trois chiffres ——— */
const CHIFFRES = [
  {
    icone: IconeServeur,
    etiquette: "HÉBERGEMENT",
    valeur: "Paris",
    texte: "En France, sans réplication hors de l'Union européenne",
  },
  {
    icone: IconeZero,
    etiquette: "ENTRAÎNEMENT",
    valeur: "0",
    texte: "Aucune de vos données ne sert à entraîner un modèle",
  },
  {
    icone: IconeSablier,
    etiquette: "RÉTENTION MODÈLE",
    valeur: "30 j",
    texte: "Durée maximale de rétention chez notre fournisseur, puis effacement",
  },
];

/* ——— le tableau « qui reçoit quoi » ———
   Les couleurs de pastille reprennent la palette de la référence, qui donne
   une teinte par catégorie sans jamais la légender : c'est un repère de
   lecture, pas un code. */
const RECOIT: { point: string; nom: string; role: string; jetons: string[] }[] = [
  {
    point: "#7c6cf0",
    nom: "Notre base de données",
    role: "hébergement en France",
    jetons: ["Paris · France", "Fiches clients", "Journal d'exécution", "Chiffré au repos"],
  },
  {
    point: "#5b8def",
    nom: "Nos automatisations",
    role: "orchestration des agents",
    jetons: ["Les agents", "Les identifiants de connexion", "Aucune archive de contenu"],
  },
  {
    point: "#d97757",
    nom: "Notre fournisseur de modèles",
    role: "intelligence artificielle",
    jetons: ["Le texte à traiter", "Aucun entraînement", "Rétention 30 jours max"],
  },
  {
    point: "#2fb6a8",
    nom: "Votre messagerie",
    role: "l'outil que vous aviez déjà",
    jetons: ["Vos e-mails", "Vos pièces jointes", `Déjà chez vous avant ${NOM_SITE}`],
  },
  {
    point: "#4ac26b",
    nom: "Votre WhatsApp",
    role: "l'outil que vous aviez déjà",
    jetons: ["Les conversations du numéro branché", "Rien d'autre"],
  },
  {
    point: "#a1a1aa",
    nom: "L'hébergeur de ce site",
    role: "site vitrine",
    jetons: ["Ce site", "Aucune donnée client"],
  },
];

/* ——— les deux hébergements, pour la section à onglets ——— */
const OPTIONS: Option[] = [
  {
    cle: "paris",
    onglet: `Hébergement ${NOM_SITE} · Paris`,
    titre: "Votre base hébergée à Paris",
    resume:
      "Vous n'avez aucune machine à administrer : notre base tourne à Paris, nos automatisations font tourner les agents, et vos équipes relisent ce qu'ils préparent.",
    image: "/photos/donnees-hebergement-datacenter.jpg",
    alt: "Allée d'une salle de serveurs, baies métalliques alignées",
    chiffres: [
      { valeur: "48 h", libelle: "Mise en route" },
      { valeur: "0 €", libelle: "Matériel à acheter" },
      { valeur: "Paris", libelle: "Lieu de la base" },
    ],
    principe:
      "Vos outils restent en place. Omega s'y connecte, lit ce dont il a besoin, écrit son résultat dans la base et vous le soumet.",
    obtenez: [
      "Une base de données à Paris, chiffrée au repos",
      "Les sauvegardes et la supervision comprises",
      "Un export complet en un clic, à tout moment",
      "L'effacement de la base et des sauvegardes sur demande",
    ],
  },
  {
    cle: "local",
    onglet: "Installation locale · vos serveurs",
    titre: "Une installation sur vos propres serveurs",
    resume:
      "Ce dispositif s'adresse aux organisations dont la politique interne interdit toute sortie de données. Nous installons les agents sur un serveur qui vous appartient, en conteneurs isolés et sur disque chiffré, à l'intérieur de votre réseau.",
    image: "/photos/donnees-rack-local.jpg",
    alt: "Baie de brassage vue de près, câble orange lové",
    chiffres: [
      { valeur: "0", libelle: "Base distante" },
      { valeur: "100 %", libelle: "Chez vous" },
      { valeur: "∞", libelle: "Durée après contrat" },
    ],
    principe:
      "Aucun appel sortant n'est émis sans votre autorisation. Si votre politique interdit tout appel externe, un modèle ouvert s'exécute sur la machine, avec une qualité de rédaction inférieure.",
    obtenez: [
      "Les agents installés sur votre machine, en conteneurs",
      "Les sauvegardes chez vous, sur le support de votre choix",
      "Une installation qui continue de fonctionner si le contrat prend fin",
      "La documentation d'exploitation, pour reprendre la main",
    ],
  },
];

/* ——— pied de page ——— */
/* l'appel à l'action de la page : /commencer n'existe pas sur un site dédié, l'audit le remplace */
const CTA = MARQUE_SITE ? { href: "/#audit", label: "Réserver un audit" } : { href: "/reserver-un-audit", label: "Commencer" };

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
                  Où
                  <br />
                  vont
                  <br />
                  vos données
                </h1>
                <p className="vd-lead max-w-[42rem]">
                  À Paris, en France, ou dans vos locaux si votre politique interne l&apos;exige. Voici les deux options, nos sous-traitants et ce que le contrat garantit.
                </p>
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
                  Stockées à Paris, sans réplication hors de l&apos;Union européenne.
                </h2>
                <p className="vd-body lg:pt-3">
                  Omega ne copie ni votre messagerie ni vos fichiers. Il lit les champs utiles à la tâche, écrit son résultat et laisse le reste à sa place. Voici le trajet d&apos;une donnée, de bout en bout.
                </p>
              </div>

              {/* le schéma se dessine à l'entrée dans l'écran — arcs tracés,
                  puis flèches, puis libellés (voir le bloc « apparitions » de
                  globals.css) */}
              <Apparition className="vd-ardoise mt-14 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-24 lg:pb-28">
                <div className="vd-monte">
                  <h3 className="text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.01em] text-white">
                    Cinq étapes. Une seule conserve une donnée.
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.6] tracking-[-0.01em] text-white/85">
                    Omega lit la donnée, le modèle rédige une proposition, vos équipes valident avant tout envoi. Seule la dernière étape écrit durablement, en France.
                  </p>
                </div>
                <SchemaTrajet className="h-auto w-full text-white/85" />
              </Apparition>
            </div>
          </section>

          {/* ─── LES TROIS LIEUX ──────────────────────────────────────── */}
          <section className="py-16 md:py-24">
            <div className="vd-wrap">
              <div className="mx-auto max-w-[46rem] text-center">
                <h2 className="vd-h2">Votre donnée passe par trois environnements.</h2>
                <p className="vd-lead mt-5">
                  Votre outil actuel, l&apos;agent qui exécute la tâche, notre base à Paris. Aucune copie de travail n&apos;est conservée ailleurs.
                </p>
              </div>

              <CarteLieux />
            </div>
          </section>

          {/* ─── LES SIX GARANTIES ────────────────────────────────────── */}
          <section id="garanties" className="scroll-mt-24 py-16 md:py-24">
            <div className="vd-wrap">
              <h2 className="vd-h2 text-center">Ce que vous garantit cette architecture</h2>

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
                    ENGAGEMENT
                    <br />
                    CONTRACTUEL
                  </p>
                  <div>
                    <Guillemet className="h-4 w-auto text-white/60" />
                    <blockquote className="mt-5 text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] leading-[1.25] tracking-[-0.01em] text-white">
                      Aucune de vos données ne sert à entraîner un modèle d&apos;IA. Ni ce que vous nous confiez, ni ce que les agents produisent.
                    </blockquote>
                    <p className="mt-8 text-[15px] leading-[1.5] tracking-[-0.01em] text-white/85">
                      {NOM_SITE}
                      <br />
                      <span className="text-white/60">
                        Engagement repris dans le contrat de service
                      </span>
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
              <h2 className="vd-h2 text-center">Qui reçoit quoi</h2>
              <p className="vd-lead mx-auto mt-5 max-w-[42rem] text-center">
                Chaque sous-traitant, et exactement ce qu&apos;il reçoit.
              </p>

              <div className="mt-14 overflow-x-auto">
                <table className="vd-tbl min-w-[720px]">
                  <thead>
                    <tr>
                      <th className="w-[34%]">Sous-traitant</th>
                      <th>Ce qu&apos;il reçoit</th>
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
                Aucun autre tiers n&apos;intervient. La liste nominative de nos prestataires, avec leur pays et leurs garanties, est annexée au contrat et communiquée sur demande.
                {/* 27/11/2026 — le contrat que cette page annonçait existe : il est publié. */}
                {" "}Les engagements de cette page sont écrits dans notre{" "}
                <Link href="/sous-traitance-donnees" className="underline underline-offset-4">
                  accord de sous-traitance des données
                </Link>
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
                    Vos données sont stockées à Paris, en France
                  </h2>
                  <p className="vd-body mt-4">
                    Ce lieu figure au contrat.
                  </p>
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
                <h2 className="vd-h1 vd-titre-degrade">Choisir votre hébergement</h2>
                <p className="vd-lead max-w-[38rem]">
                  En trente minutes, nous voyons quelle option vous convient, ce qu&apos;elle change pour votre système d&apos;information et ce qu&apos;elle coûte.
                </p>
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
