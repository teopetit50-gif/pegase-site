/* ══════════════════════════════════════════════════════════════════════
   Les « portées » du nouvel espace (06/10/2026, session C1)

   Comme le tableau de bord de référence : une portée ORGANISATION (ses
   onglets : vue d'ensemble, validations, point du matin, activité,
   réglages) et, en dessous, une portée par MODULE (la carte « projet »,
   avec ses propres onglets). Les écrans pas encore redessinés renvoient
   vers leur écran actuel, sous /espace.
   ══════════════════════════════════════════════════════════════════════ */

import type { LucideIcon } from "lucide-react";
import { Building, CarFront, FileText, FolderLock, HandCoins, HardHat, MessageSquareText, Smile, Stamp, UserMinus, UserRound } from "lucide-react";
import { estFerme } from "./portail";

export const RACINE = "/espace2";

/** aussi : les adresses qui allument aussi l'entrée (une fiche ouverte depuis cette sous-page, 04/11) */
export type Onglet = { libelle: string; href: string; exact?: boolean; aussi?: string[] };

export const ONGLETS_ORGANISATION: Onglet[] = [
  { libelle: "Vue d'ensemble", href: RACINE, exact: true },
  { libelle: "À valider", href: `${RACINE}/validations` },
  { libelle: "Point du matin", href: `${RACINE}/point` },
  { libelle: "Demandes reçues", href: `${RACINE}/demandes` },
  { libelle: "Carte", href: `${RACINE}/carte` },
  { libelle: "Activité", href: `${RACINE}/activite` },
  { libelle: "Tâches", href: `${RACINE}/taches` },
  { libelle: "Notes", href: `${RACINE}/notes` },
  { libelle: "Appels", href: `${RACINE}/appels` },
  { libelle: "Entreprises", href: `${RACINE}/entreprises` },
  { libelle: "Contacts", href: `${RACINE}/contacts` },
  { libelle: "Automatisations", href: `${RACINE}/automatisations` },
  { libelle: "Utilisation", href: `${RACINE}/utilisation` },
  { libelle: "Réglages", href: `${RACINE}/reglages` },
  { libelle: "Équipe", href: `${RACINE}/equipe` },
  { libelle: "Formation", href: `${RACINE}/formation` },
];

export type ModuleV2 = {
  cle: string;
  nom: string;
  libelle: string;
  description: string;
  icone: LucideIcon;
  /* l'écran actuel, sous /espace */
  ancien: string;
  /* redessiné dans ce palier */
  pret: boolean;
  onglets: Onglet[];
};

const m = (cle: string, nom: string, libelle: string, description: string, icone: LucideIcon, onglets?: Onglet[], pret = false): ModuleV2 => ({
  cle,
  nom,
  libelle,
  description,
  icone,
  ancien: `/espace/${cle}?ancien=1`,
  pret,
  onglets: onglets ?? [{ libelle: "Vue d'ensemble", href: `${RACINE}/${cle}`, exact: true }],
});

const TOUS_LES_MODULES: ModuleV2[] = [
  m(
    "filed",
    "FILED",
    "Documents reçus",
    "Factures lues, contrôlées et mises à payer",
    FileText,
    [
      { libelle: "Documents reçus", href: `${RACINE}/filed`, exact: true },
      { libelle: "Boîte de réception", href: `${RACINE}/filed/boite` },
      { libelle: "À payer", href: `${RACINE}/filed/a-payer` },
      { libelle: "Fournisseurs", href: `${RACINE}/filed/fournisseurs` },
      { libelle: "Comptabilité", href: `${RACINE}/filed/comptabilite` },
      /* 21/10/2026 — les pages de fonction */
      { libelle: "Contrôles et fraude", href: `${RACINE}/filed/controles` },
      { libelle: "Circuit de validation", href: `${RACINE}/filed/circuit` },
      /* 26/10/2026 — les factures refusées, à reprendre ou à classer */
      { libelle: "Refusées", href: `${RACINE}/filed/refusees` },
    ],
    true,
  ),
  m("cashd", "CASHD", "Relances", "Qui vous doit, depuis quand, où en est chaque relance", HandCoins, [
    { libelle: "Tableau de bord", href: `${RACINE}/cashd`, exact: true },
    { libelle: "Débiteurs et relances", href: `${RACINE}/cashd/suivi` },
    /* 21/10/2026 — les pages de fonction (le titre de la barre du haut) */
    { libelle: "Balance âgée", href: `${RACINE}/cashd/balance` },
    { libelle: "Litiges et pauses", href: `${RACINE}/cashd/litiges` },
    { libelle: "Risque client", href: `${RACINE}/cashd/risque` },
    { libelle: "Devis sans réponse", href: `${RACINE}/cashd/devis` },
    { libelle: "Encaissements", href: `${RACINE}/cashd/encaissements` },
  ]),
  m("reput", "REPUT", "Demandes clients", "Demandes reçues et réponses préparées", MessageSquareText, [
    { libelle: "Demandes", href: `${RACINE}/reput`, exact: true },
    { libelle: "Base de connaissances", href: `${RACINE}/reput/base` },
    { libelle: "Sujets autorisés", href: `${RACINE}/reput/sujets` },
    { libelle: "Réglages et avis", href: `${RACINE}/reput/reglages` },
    { libelle: "Urgences et escalade", href: `${RACINE}/reput/urgences` },
  ]),
  /* 02/11/2026 — refonte : sept sous-pages, chacune la copie d'une page réelle (docs/refonte-metiers/cloud/VARELO.md) */
  m("varelo", "VARELO", "Référentiel du groupe", "Sociétés, lots et objets du groupe", Building, [
    { libelle: "Ce matin", href: `${RACINE}/varelo`, exact: true },
    { libelle: "Référentiel", href: `${RACINE}/varelo/referentiel` },
    { libelle: "Finance", href: `${RACINE}/varelo/finance` },
    { libelle: "Contrats", href: `${RACINE}/varelo/contrats` },
    { libelle: "Opérations", href: `${RACINE}/varelo/operations` },
    { libelle: "Groupe", href: `${RACINE}/varelo/groupe` },
    { libelle: "Sources et structure", href: `${RACINE}/varelo/sources` },
  ]),
  /* 02/11/2026 — refonte de TAVARO : une sous-page par usage (docs/refonte-metiers/cloud/TAVARO.md) */
  m("tavaro", "TAVARO", "Location", "Contrats, retours et barèmes", CarFront, [
    { libelle: "Vue d'ensemble", href: `${RACINE}/tavaro`, exact: true },
    { libelle: "Retours à facturer", href: `${RACINE}/tavaro/retours`, aussi: [`${RACINE}/tavaro/contrats`] },
    { libelle: "Parc et atelier", href: `${RACINE}/tavaro/parc` },
    { libelle: "Amendes, péages, contestations", href: `${RACINE}/tavaro/amendes` },
    { libelle: "Incidents", href: `${RACINE}/tavaro/incidents` },
    { libelle: "Réseau et flotte", href: `${RACINE}/tavaro/reseau` },
    { libelle: "Pilotage", href: `${RACINE}/tavaro/pilotage` },
    { libelle: "Réglages", href: `${RACINE}/tavaro/reglages` },
  ]),
  /* 29/10/2026 — refonte : une page par usage (docs/refonte-metiers/DECOUPAGES.md) */
  m("lorani", "LORANI", "Permis", "Demandes de permis et délais d'instruction", Stamp, [
    { libelle: "Vue d'ensemble", href: `${RACINE}/lorani`, exact: true },
    /* 04/11 — les projets n'avaient pas d'entrée : on n'y arrivait que par une question */
    { libelle: "Projets", href: `${RACINE}/lorani/projets` },
    { libelle: "Courrier à ranger", href: `${RACINE}/lorani/courrier` },
    { libelle: "Questions et réponses", href: `${RACINE}/lorani/questions` },
    { libelle: "À viser", href: `${RACINE}/lorani/a-viser` },
    { libelle: "Honoraires et temps", href: `${RACINE}/lorani/honoraires` },
    { libelle: "Réglages", href: `${RACINE}/lorani/reglages` },
  ]),
  /* 02/11/2026 — refonte : une page par usage (docs/refonte-metiers/cloud/TIROMA.md) */
  m("tiroma", "TIROMA", "Cabinet dentaire", "Créneaux, fauteuils et liste d'attente", Smile, [
    { libelle: "Aujourd'hui", href: `${RACINE}/tiroma`, exact: true },
    { libelle: "Créneaux et appels", href: `${RACINE}/tiroma/creneaux` },
    { libelle: "Fauteuils", href: `${RACINE}/tiroma/fauteuils` },
    { libelle: "Plans et devis", href: `${RACINE}/tiroma/plans` },
    { libelle: "Avant les rendez-vous", href: `${RACINE}/tiroma/avant` },
    { libelle: "Pilotage", href: `${RACINE}/tiroma/pilotage` },
    { libelle: "Réglages", href: `${RACINE}/tiroma/reglages` },
  ]),
  /* 30/10/2026 — refonte : une page par usage (docs/refonte-metiers/DECOUPAGES.md) */
  m("tamila", "TAMILA", "Dossiers du cabinet", "Dossiers chiffrés et pièces", FolderLock, [
    { libelle: "Vue d'ensemble", href: `${RACINE}/tamila`, exact: true, aussi: [`${RACINE}/tamila/dossiers`] },
    { libelle: "Arrivées", href: `${RACINE}/tamila/arrivees` },
    { libelle: "Honoraires du cabinet", href: `${RACINE}/tamila/honoraires` },
    { libelle: "Pilotage", href: `${RACINE}/tamila/pilotage` },
    { libelle: "Conformité du cabinet", href: `${RACINE}/tamila/conformite` },
    { libelle: "Réglages", href: `${RACINE}/tamila/reglages` },
  ]),
  /* 29/10/2026 — refonte : une page par usage (docs/refonte-metiers/DECOUPAGES.md) */
  m("daliro", "DALIRO", "Chantiers", "Chantiers, envois et accords", HardHat, [
    { libelle: "Vue d'ensemble", href: `${RACINE}/daliro`, exact: true },
    { libelle: "Chantiers", href: `${RACINE}/daliro/chantiers` },
    { libelle: "À ranger", href: `${RACINE}/daliro/a-ranger` },
    { libelle: "À faire", href: `${RACINE}/daliro/a-faire` },
    { libelle: "Appels", href: `${RACINE}/daliro/appels` },
    { libelle: "Mails", href: `${RACINE}/daliro/mails` },
    { libelle: "Devis dictés", href: `${RACINE}/daliro/appels?filtre=devis` },
    { libelle: "Avenants et situations", href: `${RACINE}/daliro/avenants` },
    { libelle: "Approvisionnement", href: `${RACINE}/daliro/approvisionnement` },
    { libelle: "Annuaire", href: `${RACINE}/daliro/annuaire` },
    { libelle: "Équipes", href: `${RACINE}/daliro/equipes` },
    { libelle: "Réglages", href: `${RACINE}/daliro/reglages` },
  ]),
  m("offload", "OFFLOAD", "Clients qui décrochent", "Rythme d'achat, décrochages et reprises de contact", UserMinus, [
    { libelle: "Comptes à risque", href: `${RACINE}/offload`, exact: true },
    { libelle: "Échéances et renouvellements", href: `${RACINE}/offload/echeances` },
    { libelle: "Affaires restées en plan", href: `${RACINE}/offload/affaires` },
    { libelle: "Groupes clients", href: `${RACINE}/offload/groupes` },
    { libelle: "Garde-fous", href: `${RACINE}/offload/garde-fous` },
    { libelle: "Pilotage", href: `${RACINE}/offload/pilotage` },
  ]),
];

/* 23/12/2026 — les logiciels métier fermés (portail.ts) ne se proposent plus :
   ni dans le rail, ni dans « Tous les modules », ni dans la palette. */
export const MODULES: ModuleV2[] = TOUS_LES_MODULES.filter((x) => !estFerme(x.cle));

/* ══════════════════════════════════════════════════════════════════════
   MON ESPACE — l'espace personnel de Teo dans Espace 2 (11/11/2026)

   Teo : « tu dois me faire mon espace à moi : copier le dashboard d'espace 2
   en 1:1, la page du BTP, sauf que tout le contenu doit être pour moi — mes
   clients, mon agenda, mes conversations WhatsApp, mon mail connecté ».
   Un module hors de MODULES (jamais proposé aux clients : ni dans « Tous
   les modules », ni dans la formation, ni dans la palette), ouvert sous
   /espace2/teo au seul compte gérant (omega_est_admin, app/espace2/teo/
   layout.tsx). Ses pages reprennent celles de DALIRO, référence pour
   référence (docs/espace-teo/README.md).
   ══════════════════════════════════════════════════════════════════════ */
export const TEO = "teo";
export const MODULE_TEO: ModuleV2 = m(TEO, "MON ESPACE", "Clients, agenda, WhatsApp et mails", "L'espace personnel du gérant : ses clients, son agenda Google, ses conversations WhatsApp et sa boîte Gmail", UserRound, [
  { libelle: "Vue d'ensemble", href: `${RACINE}/${TEO}`, exact: true },
  { libelle: "Clients", href: `${RACINE}/${TEO}/clients` },
  { libelle: "Agenda", href: `${RACINE}/${TEO}/agenda` },
  { libelle: "WhatsApp", href: `${RACINE}/${TEO}/whatsapp` },
  { libelle: "Mails", href: `${RACINE}/${TEO}/mails` },
], true);
/** le chemin est-il dans Mon espace ? */
export const dansMonEspace = (chemin: string) => chemin === `${RACINE}/${TEO}` || chemin.startsWith(`${RACINE}/${TEO}/`);

/* 07/10/2026 — demande de Teo : la barre ne montre que les quatre
   modules communs, puis LE module du métier de l'entreprise (un seul).
   Les autres restent atteignables par « Tous les modules », en haut. */
export const MODULES_PRINCIPAUX = ["filed", "cashd", "reput", "offload"];

/** Le module métier d'un secteur (valeurs de SECTEURS, lib/creneaux) ;
    sans compte (démo), celui du BTP. */
export function moduleMetier(secteur: string | undefined, connecte: boolean): string | null {
  if (!connecte) return "daliro";
  const table: Record<string, string> = {
    btp: "daliro",
    archi: "lorani",
    location: "tavaro",
    dentaire: "tiroma",
    avocats: "tamila",
    groupe: "varelo",
    immo: "varelo",
  };
  return (secteur && table[secteur]) || null;
}

/* les modules annoncés, sans écran encore : une place dans la navigation, sans lien */
export const MODULES_A_VENIR: { cle: string; nom: string; libelle: string; icone: LucideIcon }[] = [
];

export const moduleDe = (cle: string | undefined) => TOUS_LES_MODULES.find((x) => x.cle === cle);

/* la portée de la route : l'organisation, ou un module */
export function porteeDe(chemin: string): ModuleV2 | null {
  const seg = chemin.slice(RACINE.length).split("/").filter(Boolean)[0];
  /* 11/11/2026 — Mon espace (le gérant) : une portée à part, hors de MODULES */
  if (seg === TEO) return MODULE_TEO;
  return moduleDe(seg) ?? null;
}

/* 02/11/2026 — le Réseau Omega : quatre pages, entre clients d'Omega */
export const ONGLETS_RESEAU: Onglet[] = [
  { libelle: "Fil", href: `${RACINE}/reseau`, exact: true },
  { libelle: "Membres", href: `${RACINE}/reseau/membres` },
  { libelle: "Messages", href: `${RACINE}/reseau/messages` },
  { libelle: "Opportunités", href: `${RACINE}/reseau/opportunites` },
];

/* le titre de la page, au centre de la barre du haut */
export function titreDe(chemin: string): string {
  /* les pages de la formation portent toutes « Formation » */
  if (chemin.startsWith(`${RACINE}/formation/`)) return "Formation";
  /* l'écosystème (page interne du gérant) n'a pas d'onglet : 03/11/2026, la
     barre affichait « Espace client » */
  if (chemin === `${RACINE}/ecosysteme`) return "Écosystème";
  /* une sous-page du réseau (la fiche d'un membre…) porte le nom de son onglet */
  if (chemin === `${RACINE}/reseau` || chemin.startsWith(`${RACINE}/reseau/`)) return [...ONGLETS_RESEAU].reverse().find((o) => chemin === o.href || chemin.startsWith(`${o.href}/`))?.libelle ?? "Réseau";
  const portee = porteeDe(chemin);
  /* un module sans sous-pages porte son nom ; avec, le nom de la sous-page */
  const onglets = portee ? (portee.onglets.length > 1 ? portee.onglets : []) : ONGLETS_ORGANISATION;
  return onglets.find((o) => o.href === chemin)?.libelle ?? portee?.libelle ?? "Espace client";
}
