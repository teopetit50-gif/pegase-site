// La navigation d'Omega Équipe rangée comme celle d'espace2 (components/espace2/Coquille.tsx et modules.ts) :
// un rail de sections (Accueil · Clients et Travail · Vendre et Livrer ; Réglages en bas ; « Suivi » retiré par Teo le 05/12), et pour la
// section ouverte un volet de pages, par groupe. Validé par Teo le 05/12/2026 :
//   · chaque page de l'app prend la place d'une page d'espace2 (Aujourd'hui → Vue d'ensemble, Clients → Entreprises…) ;
//   · les pages d'espace2 sans équivalent gardent leur place, sous cadenas « à venir » ;
//   · les modules d'espace2 sans équivalent (FILED, TAVARO…) sont sous cadenas dans le menu de la portée ;
//   · un client ouvert est une portée, comme un module d'espace2 : le volet liste ses pages.
//   · la section « Fiches » d'espace2 s'appelle « Clients » et vient juste sous l'Accueil (Teo, 05/12 : « je veux une page client »).
//   · une section « Équipe » sous Vendre et Livrer (Teo, 06/12 : « la page équipe où tout ce qui touche à l'équipe, genre gestion
//     des plannings ») : le planning (Float), les membres (Linear) et les renforts, qui quittent le groupe « Sur le terrain » de Livrer.
//   · une section « Documents » sous Équipe (10/12/2026) : un document d'Omega par partie de l'entreprise, au dessin Bleu nuit
//     (src/v2/pages/DocumentsOmega.tsx). Le volet liste les documents rangés en base, puis les parties de celui qui est ouvert.
import type { LucideIcon } from 'lucide-react';
import { BookOpen, Building,Building2, CalendarDays, CarFront, Compass, FileText, Gauge, FolderLock, HandCoins, Handshake, HardHat, Home, MessageSquareText, Rocket, Settings, Smile, Stamp, UserMinus, Users } from 'lucide-react';
import { BLOCS, ETAPES_PARCOURS, etapeParCle } from '../lib/parcours.js';
import { estFicheLancement, estFicheR1, estFicheR2, estFicheRestitution } from '../lib/audit.js';
import { CLES_SYNTHESE } from '../lib/synthese-audit.js';
import { PAGES_TERRAIN, pageTerrain } from '../lib/terrain.js';
import { documentsRanges } from '../lib/document-bleu-nuit.js';

export type Lien = { libelle: string; href: string; actif?: boolean; compteur?: number; bientot?: boolean; vide?: boolean; detail?: string };
export type Groupe = { titre?: string; liens: Lien[] };
export type Section = { cle: string; titre: string; sousTitre?: string; icone: LucideIcon; href: string; groupes: Groupe[] };
type Route = Record<string, any>;

/** Les modules d'espace2 qui n'ont pas d'équivalent dans l'app : leur place, sous cadenas (menu de la portée). */
export const MODULES_A_VENIR: { cle: string; nom: string; libelle: string; icone: LucideIcon }[] = [
  { cle: 'filed', nom: 'FILED', libelle: 'Documents reçus', icone: FileText },
  { cle: 'cashd', nom: 'CASHD', libelle: 'Relances', icone: HandCoins },
  { cle: 'reput', nom: 'REPUT', libelle: 'Demandes clients', icone: MessageSquareText },
  { cle: 'offload', nom: 'OFFLOAD', libelle: 'Clients qui décrochent', icone: UserMinus },
  { cle: 'varelo', nom: 'VARELO', libelle: 'Référentiel du groupe', icone: Building },
  { cle: 'tavaro', nom: 'TAVARO', libelle: 'Location', icone: CarFront },
  { cle: 'lorani', nom: 'LORANI', libelle: 'Permis', icone: Stamp },
  { cle: 'tiroma', nom: 'TIROMA', libelle: 'Cabinet dentaire', icone: Smile },
  { cle: 'tamila', nom: 'TAMILA', libelle: 'Dossiers du cabinet', icone: FolderLock },
  { cle: 'daliro', nom: 'DALIRO', libelle: 'Chantiers', icone: HardHat },
];

/** Les deux modules de l'app : le parcours, en deux blocs (On vend, On livre). */
export const MODULES_EQUIPE = [
  { cle: 'vendre', nom: 'Vendre', libelle: 'On vend', icone: Handshake },
  { cle: 'livrer', nom: 'Livrer', libelle: 'On livre', icone: Rocket },
] as const;

/** Les deux sections du rail qui remplacent Vendre et Livrer (Teo, 07/12/2026 : « remplace »). La fiche client dit où en est
    un client ; Terrain met tous les clients côte à côte, et Pilotage est le rôle de l'arbitre de la méthode (point 51) : les
    chiffres, et ce qui entre au socle. Les quinze pages d'étape restent, derrière « Parcours » dans Clients. */
export const SECTIONS_METHODE = [
  { cle: 'terrain', nom: 'Terrain', libelle: 'Tous les clients côte à côte', icone: Compass, href: '/terrain/choisir' },
  { cle: 'pilotage', nom: 'Pilotage', libelle: 'Les chiffres et le socle', icone: Gauge, href: '/chiffres' },
] as const;

const a = (route: Route, ecran: string) => route.ecran === ecran;

/** Les compteurs du volet : relances prêtes, messages non lus, clients en cours à chaque étape. */
export type Compteurs = { relances: number; whatsapp: number; clients: number; groupes: number; aValider: number; parEtape: Record<string, number>; missions?: number; documents?: DocumentVolet[] };
/** Un document d'Omega dans le volet : sa clé, son nom, et les titres de ses parties (pour « Dans ce document »). */
export type DocumentVolet = { cle: string; titre: string; parties: string[] };

/** Le document ouvert : celui de la route, sinon le premier rangé. */
export const documentOuvert = <T extends { cle: string }>(route: Route, docs: T[]): T | undefined => docs.find((d) => d.cle === route.cle) || (route.cle ? undefined : docs[0]);

export function sections(route: Route, n: Compteurs): Section[] {
  return [
    {
      cle: 'accueil',
      titre: 'Accueil',
      icone: Home,
      href: '/',
      groupes: [
        {
          titre: 'Tableau de bord',
          liens: [
            { libelle: "Vue d'ensemble", href: '/', actif: a(route, 'aujourdhui') },
            /* « À valider » retiré (Teo, 07/12/2026) : sa file est dans « Actions à faire » de la Vue d'ensemble */
            /* « Point du matin » et « Demandes reçues » (à venir) retirés du menu : Teo, 07/12/2026, « enlève ça aussi » */
          ],
        },
      ],
    },
    {
      cle: 'fiches',
      titre: 'Clients',
      icone: Building2,
      href: '/clients',
      groupes: [
        {
          titre: 'Annuaire',
          liens: [
            { libelle: 'Clients', href: '/clients', actif: a(route, 'clients'), compteur: n.clients || undefined },
            { libelle: 'Groupes', href: '/groupes', actif: a(route, 'groupes') || a(route, 'groupe'), compteur: n.groupes || undefined },
            /* les quinze pages d'étape, sorties du rail avec Vendre et Livrer (07/12/2026) : la page d'une étape mène aux autres */
            { libelle: 'Parcours', href: '/etapes/mise-en-relation', actif: a(route, 'etape') },
            /* « Contacts » (à venir) retiré du menu : Teo, 07/12/2026, « enlève Contacts » */
          ],
        },
      ],
    },
    // La section Travail devient l'Agenda (07/12/2026, Teo : « un agenda pour les rendez-vous qui remplacera la page
    // travail ») : l'Agenda d'abord, avec l'avant, le pendant et l'après de chaque rendez-vous ; les Relances sont l'après ;
    // Mail et WhatsApp restent à portée. La clé reste « travail » : rien d'autre ne change.
    {
      cle: 'travail',
      titre: 'Agenda',
      icone: CalendarDays,
      href: '/agenda',
      groupes: [
        {
          titre: 'Rendez-vous',
          liens: [
            { libelle: 'Agenda', href: '/agenda', actif: a(route, 'agenda') },
            /* « Relances » retiré du menu (Teo, 07/12/2026) : les relances prêtes sont dans « Actions à faire » de la Vue
               d'ensemble, dont la flèche ouvre toujours la page Relances (#/relances), où se font les gestes */
            { libelle: 'Mail', href: '/mail', actif: a(route, 'mail') },
            { libelle: 'WhatsApp', href: '/whatsapp', actif: a(route, 'whatsapp'), compteur: n.whatsapp || undefined },
          ],
        },
      ],
    },
    /* Terrain (07/12/2026) : tous les clients côte à côte (src/v2/tamila/TerrainEquipe.tsx), et l'audit sur site, venu de Livrer */
    {
      cle: 'terrain',
      titre: 'Terrain',
      sousTitre: SECTIONS_METHODE[0].libelle,
      icone: SECTIONS_METHODE[0].icone,
      href: SECTIONS_METHODE[0].href,
      groupes: [
        {
          titre: 'Les prospects',
          liens: PAGES_TERRAIN.slice(0, 2).map((p) => ({ libelle: p.libelle, href: `/terrain/${p.cle}`, actif: a(route, 'terrain') && route.page === p.cle })),
        },
        {
          titre: 'Chez les clients',
          liens: [
            { libelle: 'Audits sur site', href: '/audits', actif: a(route, 'audits'), compteur: n.missions || undefined },
            ...PAGES_TERRAIN.slice(2).map((p) => ({ libelle: p.libelle, href: `/terrain/${p.cle}`, actif: a(route, 'terrain') && route.page === p.cle })),
          ],
        },
      ],
    },
    /* Pilotage (07/12/2026) : les huit chiffres, les coûts et la marge (venus d'Équipe), le registre du socle et la revue du
       lundi (venus de Livrer) */
    {
      cle: 'pilotage',
      titre: 'Pilotage',
      sousTitre: SECTIONS_METHODE[1].libelle,
      icone: SECTIONS_METHODE[1].icone,
      href: SECTIONS_METHODE[1].href,
      groupes: [
        {
          titre: 'Les chiffres',
          liens: [
            { libelle: 'Les huit chiffres', href: '/chiffres', actif: a(route, 'chiffres') && route.vue !== 'couts' },
            { libelle: 'Les coûts et la marge', href: '/chiffres?vue=couts', actif: a(route, 'chiffres') && route.vue === 'couts' },
          ],
        },
        {
          titre: 'Le socle',
          liens: [
            { libelle: 'Registre', href: '/socle', actif: a(route, 'socle') && route.vue !== 'revue' },
            { libelle: 'Revue du lundi', href: '/socle?vue=revue', actif: a(route, 'socle') && route.vue === 'revue' },
          ],
        },
      ],
    },
    {
      cle: 'equipe',
      titre: 'Équipe',
      icone: Users,
      href: '/equipe/planning',
      groupes: [
        {
          titre: 'Organisation',
          liens: [
            { libelle: 'Planning', href: '/equipe/planning', actif: a(route, 'equipe-planning') },
            { libelle: 'Membres', href: '/equipe/membres', actif: a(route, 'equipe-membres') },
            { libelle: 'Renforts', href: '/equipe', actif: a(route, 'equipe') || a(route, 'equipe-renfort') },
          ],
        },
        /* les huit chiffres (lot 5) sont passés dans la section Pilotage le 07/12/2026 */
      ],
    },
    /* Documents (10/12/2026) : les documents de l'entreprise rangés en base (equipe_documents_omega), dans l'ordre choisi ;
       « Notre manière de travailler » d'abord. Un document ajouté en base y paraît sans toucher au code. */
    sectionDocuments(route, n.documents || []),
  ];
}

function sectionDocuments(route: Route, docs: DocumentVolet[]): Section {
  const ici = a(route, 'documents') ? documentOuvert(route, docs) : undefined;
  const groupes: Groupe[] = [
    {
      titre: 'Nos documents',
      liens: docs.length
        ? docs.map((d) => ({ libelle: d.titre, href: `/documents/${d.cle}`, actif: !!ici && ici.cle === d.cle && !route.partie }))
        : [{ libelle: 'Aucun document rangé', href: '/documents', actif: a(route, 'documents'), vide: true }],
    },
  ];
  if (ici && ici.parties.length) {
    groupes.push({
      titre: 'Dans ce document',
      liens: ici.parties.map((p, k) => ({ libelle: `${k + 1}. ${p}`, href: `/documents/${ici.cle}?partie=${k + 1}`, actif: route.partie === k + 1 })),
    });
  }
  return { cle: 'documents', titre: 'Documents', sousTitre: 'Comment Omega travaille', icone: BookOpen, href: '/documents', groupes };
}

/** Le volet Réglages ; la route allume « Skills de Claude » quand on y est. */
export const reglages = (route: Route): Section => ({
  cle: 'reglages',
  titre: 'Réglages',
  icone: Settings,
  href: '/reglages/skills',
  groupes: [
    {
      titre: 'Réglages',
      liens: [
        { libelle: 'Général', href: '/reglages', bientot: true },
        { libelle: 'Accessibilité', href: '/reglages/accessibilite', bientot: true },
        { libelle: 'Données', href: '/reglages/donnees', bientot: true },
        { libelle: 'Équipe', href: '/equipe/membres' },
        { libelle: 'Skills de Claude', href: '/reglages/skills', actif: route.ecran === 'skills' },
      ],
    },
  ],
});
export const REGLAGES: Section = reglages({});

/** La section du rail allumée pour cet écran. Une fiche client allume « Clients » (clé « fiches », celle d'espace2). */
export function sectionDe(route: Route): string {
  if (['relances', 'agenda', 'mail', 'whatsapp'].includes(route.ecran)) return 'travail';
  if (['clients', 'groupes', 'groupe', 'fiche'].includes(route.ecran)) return 'fiches';
  if (route.ecran === 'etape') return 'fiches'; // les étapes vivent sous « Parcours » dans Clients (07/12/2026)
  if (['terrain', 'audits'].includes(route.ecran)) return 'terrain';
  if (['socle', 'chiffres'].includes(route.ecran)) return 'pilotage';
  if (['equipe', 'equipe-planning', 'equipe-membres'].includes(route.ecran)) return 'equipe';
  if (route.ecran === 'equipe-renfort') return 'equipe'; // lot 5
  if (route.ecran === 'skills') return 'reglages';
  if (route.ecran === 'documents') return 'documents'; // 10/12/2026
  return 'accueil';
}

/** Une vue d'une page du client : ce que propose le sélecteur en tête de la page (les pilules sous le fil d'Ariane). */
export type VueClient = { cle: string; libelle: string; href: string; actif: boolean; vide?: boolean };
/** Une page du volet d'un client : un seul lien dans le volet, et ses vues, entre lesquelles le sélecteur fait passer. */
export type PageClient = { cle: string; libelle: string; vues: VueClient[]; vide?: boolean };
/** Les pages de la section Fiche : leurs vues restent les onglets de la fiche (Aperçu · Activité · Rendez-vous · Transcriptions · Pièces). */
export const PAGES_FICHE = ['ensemble', 'suivi', 'pieces'];

/* 07/12/2026 (Teo : « ce qui peut être mis dans des sections, je ne veux pas que ça disparaisse, je veux que tu les places
   dans les sections déjà présentes, un bouton qui switch ») : le volet d'un client passe de 32 liens à 14. Rien n'est retiré :
   chaque page regroupée devient une vue de la page qui l'accueille, et le sélecteur en tête de page passe de l'une à l'autre.
     Fiche     Vue d'ensemble · Suivi (Activité, Rendez-vous, Transcriptions) ; Pièces retiré le même jour
     Vendre    Mise en relation · R1 (aperçu, fiche d'audit, compte rendu) · R2 (aperçu, réponses et démo, fiche R2)
               · Proposition (aperçu, proposition, signature)
     Livrer    Lancement (aperçu, visio) · Audit sur site (aperçu, audit, synthèse et plan) · Restitution · Mise en place
               · Formation · Démarrage · Pilotage (jalon de direction, suivi mensuel)
   La section Documents disparaît du volet : chacun de ses documents est une vue de son étape. Les quinze étapes du parcours
   (src/lib/parcours.js) ne changent pas : seul le volet les range par deux quand elles vont ensemble. */
export function pagesDuClient(client: any, route: Route, dossier: any, etapeIci: any, nTranscriptions: number, aMission = false): { titre: string; pages: PageClient[] }[] {
  const base = `/clients/${client.id}`;
  const sur = (onglet: string) => route.onglet === onglet;
  const r1 = dossier.audits.find(estFicheR1);
  const r2 = dossier.audits.find(estFicheR2);
  const lan = dossier.audits.find(estFicheLancement);
  const rst = dossier.audits.find(estFicheRestitution);
  const nIci = etapeIci ? etapeParCle(etapeIci.cle)?.n ?? 0 : 0;
  const atteinte = (cle: string) => !!etapeIci && (etapeParCle(cle)?.n ?? Infinity) <= nIci;
  const syn = sur('sur-site') && CLES_SYNTHESE.includes(route.poste);
  const jalon = sur('suivi-mensuel') && route.poste === 'jalon';
  /* l'aperçu d'une étape pour ce client (src/v2/pages/EtapeClient.tsx), grisé tant qu'elle n'est pas atteinte */
  const apercu = (cle: string, libelle: string): VueClient => ({ cle: `etape-${cle}`, libelle, href: `${base}?etape=${cle}`, actif: sur('etape') && route.etape === cle, vide: !atteinte(cle) });
  /* un document ou un onglet de la fiche, grisé tant qu'il n'est pas rangé */
  const vue = (cle: string, libelle: string, onglet: string, existe: boolean, requete = '', actif = sur(onglet)): VueClient => ({
    cle,
    libelle,
    href: `${base}?onglet=${onglet}${requete}`,
    actif,
    vide: !existe,
  });
  const page = (cle: string, libelle: string, etapes: string[], vues: VueClient[]): PageClient => ({ cle, libelle, vues, vide: etapes.length > 0 && etapes.every((e) => !atteinte(e)) });
  return [
    {
      titre: 'Fiche',
      pages: [
        page('ensemble', "Vue d'ensemble", [], [{ cle: 'ensemble', libelle: 'Aperçu', href: base, actif: sur('ensemble') }]),
        page('suivi', 'Suivi', [], [
          vue('suivi', 'Le point', 'suivi', true), // 07/12/2026 : le point sur l'affaire ; l'ancienne Activité est à ?vue=historique
          vue('rendez-vous', 'Rendez-vous', 'rendez-vous', true),
          /* Transcriptions retiré (Teo, 07/12/2026) : ouvrable par « Documents du client » */
        ]),
        /* Pièces retiré du volet (Teo, 07/12/2026 : « enlève-le aussi ») ; la page reste ouvrable par « Documents du client »
           et par le volet de droite de la fiche */
      ],
    },
    {
      titre: MODULES_EQUIPE[0].nom,
      pages: [
        page('mise-en-relation', 'Mise en relation', ['mise-en-relation'], [apercu('mise-en-relation', 'Aperçu')]),
        page('r1', 'R1', ['r1', 'compte-rendu'], [
          apercu('r1', 'Aperçu du R1'),
          vue('fiche-r1', "Fiche d'audit", 'audit', !!r1, r1 ? `&fiche=${r1.id}&etape=r1` : '&etape=r1', sur('audit') && !['r2', 'lancement', 'restitution'].includes(route.etape as string) && (!route.fiche || route.fiche === r1?.id)),
          apercu('compte-rendu', 'Aperçu du compte rendu'),
          vue('compte-rendu', 'Compte rendu', 'compte-rendu', dossier.comptesRendus.length > 0),
        ]),
        page('r2', 'R2', ['r2'], [
          apercu('r2', 'Aperçu'),
          vue('reponses', 'Réponses et démo', 'reponses', dossier.reponses.length > 0),
          vue('fiche-r2', 'Fiche R2', 'audit', !!r2, r2 ? `&fiche=${r2.id}&etape=r2` : '&etape=r2', sur('audit') && (route.etape === 'r2' || (!!r2 && route.fiche === r2.id))),
        ]),
        page('proposition', 'Proposition', ['proposition', 'signature'], [
          apercu('proposition', 'Aperçu'),
          vue('proposition', 'Proposition', 'proposition', dossier.propositions.length > 0),
          apercu('signature', 'Signature'),
        ]),
      ],
    },
    {
      titre: MODULES_EQUIPE[1].nom,
      pages: [
        page('lancement', 'Lancement', ['lancement'], [
          apercu('lancement', 'Aperçu'),
          vue('visio', 'Visio de lancement', 'audit', !!lan, lan ? `&fiche=${lan.id}&etape=lancement` : '&etape=lancement', sur('audit') && (route.etape === 'lancement' || (!!lan && route.fiche === lan.id))),
        ]),
        page('audit-sur-site', 'Audit sur site', ['audit-sur-site', 'synthese'], [
          apercu('audit-sur-site', "Aperçu de l'audit"),
          vue('sur-site', 'Audit sur site', 'sur-site', dossier.fichesPoste.length > 0 || aMission, '', sur('sur-site') && !syn),
          apercu('synthese', 'Aperçu de la synthèse'),
          vue('synthese', 'Synthèse et plan', 'sur-site', (dossier.syntheses || []).length > 0, '&poste=document', syn),
        ]),
        page('restitution', 'Restitution', ['restitution'], [
          apercu('restitution', 'Aperçu'),
          vue('restitution', 'Restitution', rst ? 'restitution' : 'audit', !!rst, rst ? '&poste=reunion&etape=restitution' : '&etape=restitution', sur('restitution') || (sur('audit') && (route.etape === 'restitution' || (!!rst && route.fiche === rst.id)))),
        ]),
        page('mise-en-place', 'Mise en place', ['mise-en-place'], [apercu('mise-en-place', 'Aperçu'), vue('mise-en-place', 'Mise en place', 'mise-en-place', (dossier.mises || []).length > 0, '&poste=tableau&etape=mise-en-place')]),
        page('formation', 'Formation', ['formation'], [apercu('formation', 'Aperçu'), vue('formation', 'Formation', 'formation', (dossier.formations || []).length > 0, '&poste=qui&etape=formation')]),
        page('demarrage', 'Démarrage', ['demarrage'], [apercu('demarrage', 'Aperçu'), vue('demarrage', 'Démarrage', 'demarrage', (dossier.demarrages || []).length > 0, '&poste=bascule&etape=demarrage')]),
        page('pilotage', 'Pilotage', ['jalon-direction', 'suivi-mensuel'], [
          apercu('jalon-direction', 'Aperçu du jalon'),
          vue('jalon', 'Jalon de direction', 'suivi-mensuel', (dossier.rdv || []).some((r: any) => !r.annule_le && /\bjalon\b/i.test(r.titre || '')), '&poste=jalon', jalon),
          apercu('suivi-mensuel', 'Aperçu du suivi mensuel'),
          vue('suivi-mensuel', 'Suivi mensuel', 'suivi-mensuel', (dossier.suivis || []).length > 0, '&poste=mois&etape=suivi-mensuel', sur('suivi-mensuel') && !jalon),
        ]),
      ],
    },
  ];
}

/** Le volet d'un client ouvert : ses pages, rangées en Fiche, Vendre et Livrer (voir pagesDuClient). Un lien ouvre l'étape où en est
    le client quand elle est dans la page, sinon la première vue ; il reste allumé sur chacune de ses vues. */
export function sectionClient(client: any, route: Route, dossier: any, etapeIci: any, nTranscriptions: number, aMission = false): Section {
  const base = `/clients/${client.id}`;
  const lien = (p: PageClient): Lien => {
    const ici = etapeIci ? p.vues.find((v) => v.cle === `etape-${etapeIci.cle}`) : undefined;
    return { libelle: p.libelle, href: (ici || p.vues[0]).href, actif: p.vues.some((v) => v.actif), vide: p.vide };
  };
  return {
    cle: 'client',
    titre: client.nom,
    sousTitre: etapeIci ? `${etapeParCle(etapeIci.cle)?.nom} · ${etapeParCle(etapeIci.cle)?.n}/${ETAPES_PARCOURS.length}` : undefined,
    icone: Building2,
    href: base,
    groupes: pagesDuClient(client, route, dossier, etapeIci, nTranscriptions, aMission).map((g) => ({ titre: g.titre, liens: g.pages.map(lien) })),
  };
}

/** Le titre au centre de la barre du haut. */
export function titreDe(route: Route, etat: any): string {
  switch (route.ecran) {
    case 'aujourdhui':
      return "Vue d'ensemble";
    case 'activite':
      return 'Activité';
    case 'relances':
      return 'Relances';
    case 'agenda':
      return 'Agenda';
    case 'mail':
      return route.fil ? 'Conversation' : 'Mail';
    case 'whatsapp':
      return 'WhatsApp';
    case 'audits':
      return 'Audits sur site';
    case 'equipe':
      return 'Renforts';
    case 'equipe-planning':
      return 'Planning';
    case 'equipe-membres':
      return 'Membres';
    case 'chiffres': // lot 5 ; les coûts et la marge, 07/12/2026
      return route.vue === 'couts' ? 'Les coûts et la marge' : 'Les huit chiffres';
    case 'terrain': // 07/12/2026
      return pageTerrain(route.page).libelle;
    case 'equipe-renfort': // lot 5
      return (etat.renforts || []).find((r: any) => r.id === route.id)?.nom || 'Renfort introuvable';
    case 'skills':
      return 'Skills de Claude';
    case 'socle': // lot 3
      return route.vue === 'revue' ? 'Revue du lundi' : 'Registre du socle';
    case 'clients':
      return 'Clients';
    case 'groupes':
      return 'Groupes';
    case 'groupe':
      return etat.groupes.find((g: any) => g.id === route.id)?.nom || 'Groupe introuvable';
    case 'fiche':
      return etat.clients.find((c: any) => c.id === route.id)?.nom || 'Fiche introuvable';
    case 'etape':
      return etapeParCle(route.cle)?.libelle || 'Étape';
    case 'documents': // 10/12/2026
      return documentOuvert(route, documentsRanges(etat.documentsOmega))?.titre || 'Documents';
    default:
      return "Vue d'ensemble";
  }
}

export { BLOCS };
