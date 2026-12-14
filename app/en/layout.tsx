import type { Metadata } from "next";

/* ══════════════════════════════════════════════════════════════════════
   /en — la version anglaise du site (14/12/2026)

   Les pages sous app/en sont GÉNÉRÉES par outils/en/traduire.mjs depuis
   les pages françaises (voir l'en-tête de l'outil). Ce gabarit-ci est écrit
   à la main : il dit aux navigateurs, aux lecteurs d'écran et aux moteurs
   que le contenu est en anglais (le <html lang="fr"> du gabarit racine
   reste celui du site français), et donne les valeurs anglaises par défaut
   des partages.
   ══════════════════════════════════════════════════════════════════════ */

const TITRE = "Omega.AI | Your whole back office in one ERX";
const DESCRIPTION =
  "Omega is an ERX: business software where AI agents prepare your follow-ups, customer replies and invoice entry. Free 30-minute audit.";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  openGraph: { type: "website", locale: "en_US", siteName: "Omega.AI", title: TITRE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

export default function MiseEnPageAnglaise({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en" className="contents">
      {children}
    </div>
  );
}
