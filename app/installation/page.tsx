import type { Metadata } from "next";
import { redirect } from "next/navigation";

/* ══════════════════════════════════════════════════════════════════════
   /installation — réserver la réunion d'installation (28/08/2026)

   L'atterrissage du parcours « la grille » : le visiteur a choisi ses
   postes sur /tarifs (?postes=cashd,frontd,…), il bloque ici son créneau
   de réglage — 45 min en visio, OAuth et branchements faits ensemble.
   C'est la conversion du modèle arrêté les 27-28/08 : pas de paiement en
   ligne (pas encore de compte pro), la réunion EST l'engagement.
   → 05/09 (demande des associés) : le client ENREGISTRE son moyen de
   paiement — carte ou prélèvement SEPA, via Stripe — juste après la
   réservation, sur l'écran final du module ; rien n'est débité avant la
   fin de l'installation, le premier prélèvement part le jour de la mise
   en service. Le chapô et la description ne disent plus « rien à payer
   aujourd'hui » ni « sans paiement en ligne ».

   Page volontairement distincte de /reserver (les audits) : autre
   parcours, autre récapitulatif, autre suite — on n'audite pas, on met
   en route.

   Sans postes valides dans l'URL, retour à la grille : le prix dépend du
   choix, on ne devine pas à la place du visiteur.

   02/09 — le compte client. La réservation d'une installation exige
   d'être connecté (décision Teo : le compte donne l'identité, la demande
   lui est rattachée). La page lit la session côté serveur (cookies,
   jeton vérifié) et la passe au module : connecté, le formulaire s'ouvre
   directement ; sinon, le module propose la connexion par code à
   l'étape des coordonnées, sans quitter la page ni perdre le créneau.
   La page était déjà dynamique (searchParams) — lire les cookies ne
   change rien à son coût.

   02/09 (soir) — la formule annuelle : `?periodicite=annuel` arrive de la
   grille à côté de `postes=` ; tout autre valeur (absente, inconnue) vaut
   mensuel. La page ne fait que la lire et la passer au module, qui la
   garde MODIFIABLE dans son récapitulatif (décision Teo).
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: { canonical: "/installation" },
  title: "Réserver l'installation | Omega.AI",
  description:
    "Choisissez votre créneau : 45 minutes en visioconférence pour connecter vos postes à vos outils. Rien n'est débité avant la fin de l'installation.",
};

/* 07/12/2026 — PLUS AUCUN PRIX PUBLIC (Teo). Cette page était
   l'atterrissage de l'achat direct sur la grille publique d'août-septembre :
   elle affichait l'abonnement en euros (lib/paliers.ts). Plus aucune page ne
   la lie depuis le 27/11 et le prix se fixe désormais à l'audit : elle renvoie
   vers la réservation de l'audit. Le parcours « installation » de
   PriseDeCreneau reste au dépôt, sans point d'entrée public. */
export default function InstallationPage(): never {
  redirect("/reserver-un-audit");
}
