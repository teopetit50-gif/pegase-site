/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/offres/relances-impayes/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import PageShell from "@/components/en/PageShell";
import { Heros } from "@/components/en/produits/relances/Heros";
import { Bandeau } from "@/components/en/produits/relances/Bandeau";
import Perimetre from "@/components/en/produits/relances/Perimetre";
import { Principe } from "@/components/en/produits/relances/Principe";
import { France } from "@/components/en/produits/relances/France";
import { Bento } from "@/components/en/produits/relances/Bento";
import { Ecrans } from "@/components/en/produits/relances/Ecrans";
import { Questions } from "@/components/en/produits/relances/Questions";
import { Cloture } from "@/components/en/produits/relances/Cloture";
import "@/app/offres/relances-impayes/relances.css";

/* ══════════════════════════════════════════════════════════════════════
   /offres/relances-impayes — CASHD (11/09/2026)

   C'EST LA PAGE D'ACCUEIL DU SITE SaaS `OMEGA/cashd-site`, RAPATRIÉE.
   Elle remplace la fiche produit servie jusqu'ici par `app/offres/
   [system]/` (gabarit « home », décalqué d'ocoya, monde sombre, héros
   « Le facturier qui se défend tout seul »). Voir RAPATRIEMENT.md : un
   segment statique prime sur `[system]`, donc tous les liens existants
   du site tombent seuls ici, sans une redirection à poser.

   Le site source décalquait le gabarit payant **Folio** (Ruixen UI),
   relevé au style calculé le 09/09/2026 à six largeurs. Le relevé complet
   — couleurs, typographie, paliers de conteneur — est recopié en tête de
   `relances.css`, avec la liste de ce que le rapatriement change.

   LES SIX RÈGLES, ET CE QU'ELLES DONNENT ICI
   1. Enveloppée dans `PageShell` : entête, pied et transitions du site.
      `<main>` est plafonné à 1440 — la peau en SORT et prend la largeur
      de la fenêtre (cf. relances.css), sinon la page se lit comme un bloc
      posé entre deux bandes. Seul le fond s'élargit : le contenu reste
      centré par les conteneurs internes des sections.
   2. Les jetons vivent sous `.p-relances`, jamais sur `:root`.
   3. Aucun `@theme` ici : les utilitaires de couleur du site source
      (`bg-card`, `text-muted-foreground`, `border-border`…) n'existent pas
      sur ce site et ne peignent rien, en silence. Toutes converties en
      valeur arbitraire dans les composants, chacune notée en tête du
      fichier concerné.
   4. La bascule clair/sombre NE VIENT PAS — ni le bouton
      (`components/BasculeTheme.tsx`), ni l'amorce `localStorage` sur la
      clé `cashd-theme`, ni le bloc `.dark`. La page est figée dans son
      monde clair, et chaque section porte `data-monde="clair"` pour que
      l'entête du site passe en verre clair au-dessus d'elle.
   5. Les polices sont CELLES DU SITE depuis le 16/09/2026 (demande de
      Teo : « les mêmes polices que sur tout le reste du site, base-toi
      sur la page d'accueil »). LA PAGE N'IMPORTE PLUS AUCUNE FONTE : ses
      trois `next/font/google` — Geist, Geist Mono et la serif Gelasio des
      titres — sont partis. `relances.css` pointe sur les variables de
      l'accueil, qui valent Geist depuis app/polices.css. La règle 5
      d'origine disait le contraire : les polices s'importaient ici parce
      que `html` portait Inter. Détail dans le bloc POLICES du CSS.
   6. Appels à l'action réaiguillés : `/creer-un-compte` →
      `/reserver-un-audit` (héros et clôture), `https://omegaai.fr` → `/`,
      `mailto:bonjour@` → `mailto:contact@`. `/espace` et `/connexion`
      partaient avec l'entête et le pied du site source.

   Ce qui ne vient pas non plus : `<PageMotion />`. Il anime les
   `[data-reveal]`, `[data-intertitre]` et `[data-claire]` du site ; cette
   page n'en pose aucun (elle a ses propres animations, CSS et
   framer-motion). L'inclure aurait chargé GSAP et ScrollTrigger pour rien.
   ══════════════════════════════════════════════════════════════════════ */

const TITRE = "Follow-ups · your due dates tracked every morning";
const DESCRIPTION =
  "Every morning, an agent rereads the invoice book you already keep and follows up on quotes and invoices in your name. No message goes out without your approval. An Omega system.";

export const metadata: Metadata = {
  title: `${TITRE} | Omega.AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/offres/relances-impayes" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Omega.AI",
    title: TITRE,
    description: DESCRIPTION,
    url: "/en/offres/relances-impayes",
    /* 15/09 — SANS CETTE LIGNE, LA PAGE PART SANS VISUEL. Déclarer un bloc
       openGraph remplace celui que Next déduit, image comprise : cette page
       était la seule des quatre à en déclarer un, et donc la seule à perdre
       l'image de app/opengraph-image.tsx. Partagée sur LinkedIn ou WhatsApp,
       elle sortait en texte nu quand ses trois sœurs sortaient illustrées.
       À reproduire sur toute page qui ouvrira un bloc openGraph à elle. */
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

export default function RelancesImpayesPage() {
  return (
    <PageShell>
      <div
        data-monde="clair"
        className="p-relances flex flex-col"
      >
        <div className="relative z-10 overflow-hidden border-[#e6e6e6] border-b">
          <Heros />
        </div>
        <Bandeau />
        <Principe />
        <Bento />
        <Ecrans />
        {/* 14/09 — le périmètre, les cas tordus et l'échelle groupe
            remplacent la bande `Chiffres` (« 1 tableur », « 3 canaux »,
            « 4 paliers », « 0 envoi sans vous ») qui tenait la troisième
            place de la page. Quatre faits de conception, justes, mais qui
            décrivaient la machine au lieu de son étendue. Posés ici, après
            les écrans : le lecteur a vu ce que le système fait, il peut
            lire ce qu'il couvre. `Chiffres.tsx` reste au dépôt, plus
            appelé. ⚠ La colonne `atteste` de
            `lib/produits/capacites/relances.ts` distingue ce qui existe de
            ce qui est écrit sans être construit. */}
        <Perimetre />
        {/* RESYNCHRONISATION 11/09 — « Un produit français » était ici entre
            le Principe et le Bento, où elle coupait la démonstration en deux.
            La source l'a déplacée le même jour (cashd-site/app/page.tsx, et
            son LISEZ-MOI § « avant la FAQ ») : c'est une section de
            réassurance, et la catégorie « Cadre » de la FAQ la prolonge.
            Même enveloppe que ses voisines (`py-20 md:py-28`, même fond,
            même `data-monde`) : le déplacement ne touche qu'à l'ordre de
            lecture. */}
        <France />
        <Questions />
        <Cloture />
      </div>
    </PageShell>
  );
}
