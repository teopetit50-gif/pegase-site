import type { Metadata } from "next";
import LangueHtml from "@/components/LangueHtml";

/* ══════════════════════════════════════════════════════════════════════
   /en — la version anglaise du site (14/12/2026)

   Les pages sous app/en sont GÉNÉRÉES par outils/en/traduire.mjs depuis
   les pages françaises (voir l'en-tête de l'outil). Ce gabarit-ci est écrit
   à la main : il dit aux navigateurs, aux lecteurs d'écran et aux moteurs
   que le contenu est en anglais, et donne les valeurs anglaises par défaut
   des partages.

   23/12/2026 — le gabarit racine écrit <html lang="fr"> pour tout le site.
   Deux gestes le corrigent ici : outils/en/langue-html.mjs, après la
   construction, dans les pages déjà fabriquées (ce que lisent les robots),
   et <LangueHtml /> quand on passe d'une langue à l'autre sans recharger.
   ══════════════════════════════════════════════════════════════════════ */

const TITRE = "Omega ERX: the software that does the work";
const DESCRIPTION =
  "Omega is business management software where AI agents do part of the work: payment follow-ups, invoice entry, replies to customers.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  openGraph: { type: "website", locale: "en_US", siteName: "Omega", title: TITRE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

export default function MiseEnPageAnglaise({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" className="contents">
      <LangueHtml />
      {children}
    </div>
  );
}
