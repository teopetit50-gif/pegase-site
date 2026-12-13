/* eslint-disable @typescript-eslint/no-explicit-any -- la fiche reçoit le dossier entier du client tel que le construit
   src/ecrans/Fiche.jsx (rendez-vous, audits, comptes rendus, réponses, propositions…) et lit les bibliothèques en JS
   de src/lib : des données sans types, comme dans l'ancienne fiche (src/v2/daliro/FicheClient.tsx). */
/* La fiche d'un client sur les composants de la référence (efferd.com/view/dashboard-12), 13/12/2026.

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là que je voulais ». La fiche reprend la
   composition du tableau de bord de la référence : une rangée de chiffres clés, puis des cartes (cn-card), deux tiers à
   gauche et un tiers à droite (la colonne des détails, qui se ferme au ⌘ I comme l'ancien volet). Les problèmes du
   client prennent le tableau « At-risk deals », les pages de la fiche les onglets « line » du calendrier.

   Tout ce que faisait l'ancienne fiche (src/v2/daliro/FicheClient.tsx, ApercuClient, VoletClient, QuiDecideClient,
   ChiffresDuClient, ChoixClient) est ici, geste pour geste : menus d'actions et de documents, appeler, WhatsApp, e-mail,
   nouveau rendez-vous, marquer l'action faite, la grille du dirigeant, les jours, le code, le choix, déjà en place,
   le calendrier, le réseau, les compteurs du volet. Les onglets d'un document (compte rendu, réponses, proposition…)
   gardent pour l'instant leur écran, posé sous l'en-tête dans son ancien cadre : ils sont refaits un par un.

   La racine de la page n'est PAS une zone .efd : un écran pas encore refait doit garder ses feuilles. Seuls l'en-tête,
   l'aperçu et la colonne des détails en sont (voir outils/habillage-efferd.mjs). */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Circle,
  CircleCheck,
  CircleDot,
  CircleX,
  ClipboardList,
  EllipsisVertical,
  Euro,
  FileText,
  Flag,
  Hourglass,
  Link as IconeLien,
  ListChecks,
  Lock,
  Mail,
  MessageCircle,
  MessageSquare,
  Mic,
  PanelRight,
  Paperclip,
  Pencil,
  Phone,
  Plus,
  Signature,
  Timer,
  Trash2,
  TriangleAlert,
  Users,
  Wrench,
} from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Chiffre, Indice, ONGLETS, ONGLET_LIGNE, TABLEAU, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, TABLEAU_TETE, classesBouton, cx, useLg, type TeinteBadge } from '../ui';
import { Deroulant, type ElementMenu } from '../menus';
import { DalCarte } from '../../daliro/DalCadre';
import { SANTE_LIBELLE, dateLinear, priorite, quand, sante } from '../../daliro/FicheClient';
import { NOM_PRIORITE } from '../../daliro/IconesProjet';
import { PAGES_FICHE, pagesDuClient } from '../../navigation';
import { FenetreCodeEfferd, FenetreJoursEfferd } from './Chiffres';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { aller } from '../../../lib/route.js';
import { aujourdHui, ecart, echeance, heure, jourCourt } from '../../../lib/dates.js';
import { STATUTS, TYPES_DOCUMENT, TYPES_SUIVI } from '../../../lib/libelles.js';
import { ETAPES_PARCOURS, etapeParCle } from '../../../lib/parcours.js';
import { groupesDuClient } from '../../../lib/groupes.js';
import { porteR2 } from '../../../lib/r2.js';
import { estFicheLancement, estFicheR1, estFicheR2, estFicheRestitution } from '../../../lib/audit.js';
import { court, quiDecide } from '../../../lib/dirigeant.js';
import { ceQuiSestDit, problemesDuClient } from '../../../lib/apercu-client.js';
import { CLES_SYNTHESE, VUES_SYNTHESE } from '../../../lib/synthese-audit.js';
import { signalResponsable } from '../../../lib/jalon-direction.js';
import { CLE_CODE, DIT_CODE, NOM_PHASE, REPERE_DONNEES, codeDuClient, delaiDuClient, estSigne, margesParClient } from '../../../lib/mesures-clients.js';
import { CLE_JOURS } from '../../../lib/jours-client.js';
import { noterGrille, suivantGrille } from '../../../lib/salle.js';
import { numeroWhatsApp, ouvrirConversation, useWhatsApp } from '../../../whatsapp/lien.js';
import { cheminEtape, documentsEtape, etatEtape } from '../../../ecrans/Fiche.jsx';
import {
  AU_FOND_MAX,
  CLE_PROFILS,
  SORTES_DEJA,
  VOIES,
  ajouterA,
  auFond,
  dejaEnPlace,
  echeancesDuClient,
  entree,
  lireEcheance,
  peutAllerAuFond,
  periode,
  profilDe,
  recommandations,
  retirerDe,
  sorteDeja,
  trouverClient,
  voieDuClient,
} from '../../../lib/choix-client.js';

/* `neuf` : l'onglet refait sur la référence (src/v2/efferd/onglets), posé dans la zone .efd ; `children` : l'ancien écran, le temps qu'il soit refait. */
type Props = { client: any; route: any; dossier: any; ici: any; rdv: any[]; suivi: any[]; documents: any[]; children?: ReactNode; neuf?: ReactNode };

const TOTAL = ETAPES_PARCOURS.length;
const TEINTE_STATUT: Record<string, TeinteBadge> = { nouveau: 'neutre', contacte: 'contour', rdv: 'ambre', pilote: 'ambre', client: 'emeraude', perdu: 'rouge' };
export const TEINTE_PRIORITE: TeinteBadge[] = ['neutre', 'rouge', 'ambre', 'neutre', 'contour'];
export const TEINTE_SANTE: Record<string, TeinteBadge> = { on: 'emeraude', risk: 'ambre', off: 'rouge' };
const I = { 'aria-hidden': true } as const;
const libelleStatut = (s: string) => (STATUTS as any)[s] || s;
/* une ligne « statut » du suivi : l'ancien → le nouveau, puis la note ; sans nouveau statut connu, la note seule */
const texteStatut = (f: any) =>
  [f.nouveau_statut ? `${libelleStatut(f.ancien_statut) || '—'} → ${libelleStatut(f.nouveau_statut)}` : null, f.contenu || null].filter(Boolean).join('. ') || 'Changement de statut';
const pluriel = (n: number, mot: string, pl = `${mot}s`) => `${n} ${n > 1 ? pl : mot}`;

/* les pages de la fiche en onglets ; un document ouvert prend le sien (voir nomDocument) */
const ONGLETS_FICHE: [string, string][] = [
  ['ensemble', 'Aperçu'],
  ['suivi', 'Le point'],
];
/* Les sections de l'Aperçu (13/12, Teo : « trop d'info […] remplace ça plutôt par des boutons qui changent de section
   dans la page client ») : un bouton par section, un clic remplace le contenu ; la section se garde dans ?section=. */
type Section = 'essentiel' | 'qui-decide' | 'problemes' | 'echanges' | 'avancement' | 'proprietes';
const SECTIONS: [Section, string][] = [
  ['essentiel', 'Essentiel'],
  ['qui-decide', 'Qui décide'],
  ['problemes', 'Problèmes'],
  ['echanges', 'Échanges'],
  ['avancement', 'Avancement'],
  ['proprietes', 'Propriétés'],
];
const BOUTONS_GROUPE =
  "cn-button-group group/button-group flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1 cn-button-group-orientation-horizontal [&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none";
function nomDocument(route: any): string | null {
  switch (route.onglet) {
    case 'audit':
      return route.etape === 'r2' ? 'Fiche de la R2' : route.etape === 'lancement' ? 'Visio de lancement' : route.etape === 'restitution' ? 'Préparer la restitution' : "Fiche d'audit";
    case 'compte-rendu':
      return 'Compte rendu';
    case 'transcription':
      return 'Transcription';
    case 'reponses':
      return 'Réponses et démo';
    case 'proposition':
      return 'Proposition';
    case 'sur-site':
      return route.poste === 'problemes' ? 'Problèmes relevés' : CLES_SYNTHESE.includes(route.poste) ? 'Synthèse et plan' : 'Audit sur site';
    case 'pieces':
      return route.poste === 'a-recevoir' ? 'Documents à recevoir' : 'Pièces';
    case 'rendez-vous':
      return 'Rendez-vous';
    case 'restitution':
      return route.poste === 'support' ? 'Support de la restitution' : 'Réunion de restitution';
    case 'mise-en-place':
      return ({ donnees: 'Reprise des données', agents: 'Agents à blanc', recette: 'Recette de la mise en place', semaine: 'Point de la semaine' } as Record<string, string>)[route.poste] || 'Mise en place';
    case 'formation':
      return ({ seances: 'Les séances', 'sait-faire': 'Il sait faire', fiches: 'Les fiches au poste', pret: 'Prêt à démarrer' } as Record<string, string>)[route.poste] || 'Qui apprend quoi';
    case 'demarrage':
      return ({ bascule: 'Veille et jour J', agents: 'Agents en réel', journal: 'Questions et incidents', 'trente-jours': 'Les 30 jours' } as Record<string, string>)[route.poste] || 'Démarrage';
    case 'suivi-mensuel':
      return ({ sante: 'La santé', historique: "L'historique", ameliorations: 'Améliorations et demandes', jalon: 'Jalon de direction' } as Record<string, string>)[route.poste] || 'Le mois';
    case 'etape':
      return etapeParCle(route.etape)?.libelle || 'Étape';
    default:
      return null;
  }
}
const lienFicheAudit = (base: string, a: any) =>
  `${base}?onglet=audit&fiche=${a.id}&etape=${estFicheR2(a) ? 'r2' : estFicheLancement(a) ? 'lancement' : estFicheRestitution(a) ? 'restitution' : 'r1'}`;

/* ——— petites briques au dessin de la référence ——— */

/** Un lien au dessin d'un bouton (tel:, mailto:, une pièce en ligne) : le balisage du Button de la référence. */
export function BoutonA({ href, variante = 'outline', taille = 'icon-sm', libelle, nouvelOnglet, children, titre }: { href: string; variante?: 'outline' | 'ghost'; taille?: 'icon-sm' | 'xs'; libelle?: string; nouvelOnglet?: boolean; children: ReactNode; titre?: string }) {
  return (
    <a
      href={href}
      data-slot="button"
      data-variant={variante}
      data-size={taille}
      className={classesBouton(variante, taille)}
      aria-label={libelle}
      title={titre ?? libelle}
      {...(nouvelOnglet ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
    >
      {children}
    </a>
  );
}

/** Le « Voir tout → » de la carte At-risk deals : un bouton fantôme xs, la flèche en fin. */
export function VoirTout({ href, children, titre }: { href: string; children: ReactNode; titre?: string }) {
  return (
    <Bouton href={href} variante="ghost" taille="xs" title={titre}>
      {children}
      <ArrowRight aria-hidden="true" data-icon="inline-end" />
    </Bouton>
  );
}

/** Le « ⋮ » des cartes de la référence. */
/* dans l'en-tête d'un chiffre clé, le bouton (32 px) ne doit pas grandir l'en-tête (16,5 px dans la référence) : -my-2 */
export function Points({ libelle, elements, serre = false, raccourci }: { libelle: string; elements: (ElementMenu | 'sep')[]; serre?: boolean; raccourci?: string }) {
  const sections: { id: string; elements: ElementMenu[] }[] = [{ id: 's0', elements: [] }];
  for (const e of elements) {
    if (e === 'sep') sections.push({ id: `s${sections.length}`, elements: [] });
    else sections[sections.length - 1].elements.push(e);
  }
  return <Deroulant libelle={libelle} titre={libelle} raccourci={raccourci} variante="ghost" taille="icon-sm" className={cx('text-muted-foreground', serre && '-my-2')} placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={sections} />;
}

/** Une rangée « libellé · valeur » (la pile du tableau de la référence). */
export function Propriete({ libelle, children, vide = false, titre }: { libelle: string; children: ReactNode; vide?: boolean; titre?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b px-3 py-2.5 text-sm last:border-b-0" title={titre}>
      <dt className="shrink-0 text-muted-foreground text-xs">{libelle}</dt>
      <dd className={cx('flex min-w-0 items-center justify-end gap-2 text-right', vide && 'text-muted-foreground')}>{children}</dd>
    </div>
  );
}

/** Un bouton de carte qui la replie, comme les cartes de l'ancien volet. */
export function Replier({ ouvert, basculer, nom }: { ouvert: boolean; basculer: () => void; nom: string }) {
  return (
    <Bouton variante="ghost" taille="icon-xs" aria-expanded={ouvert} aria-label={ouvert ? `Replier ${nom}` : `Déplier ${nom}`} title={ouvert ? `Replier ${nom}` : `Déplier ${nom}`} onClick={basculer}>
      {ouvert ? <ChevronUp {...I} /> : <ChevronDown {...I} />}
    </Bouton>
  );
}

/* ═════════ le cadre : en-tête, onglets, corps, colonne des détails ═════════ */
export function CadreFiche({ client, route, dossier, ici, rdv, suivi, documents, children, neuf }: Props) {
  const etat: any = useEtat();
  const ui: any = useInterface();
  const wa: any = useWhatsApp();
  const large = useLg();
  const [voletChoisi, setVoletChoisi] = useState<boolean | null>(null);
  /* la colonne des détails est ouverte d'office à partir de 1024 px, sauf sur « Le point », qui a besoin de la largeur */
  const volet = voletChoisi ?? (large && route.onglet !== 'suivi');
  const base = `/clients/${client.id}`;
  const lienOnglet = (cle: string) => (cle === 'ensemble' ? base : `${base}?onglet=${cle}`);
  const doc = nomDocument(route);
  const synthese = route.onglet === 'sur-site' && CLES_SYNTHESE.includes(route.poste);
  const apercu = route.onglet === 'ensemble';
  /* sur l'Aperçu, la colonne des détails est devenue la section « Propriétés » ; elle reste sur « Le point » */
  const avecVolet = route.onglet === 'suivi';
  const section: Section = SECTIONS.some(([c]) => c === route.section) ? route.section : 'essentiel';
  const lienSection = (cle: Section) => (cle === 'essentiel' ? base : `${base}?section=${cle}`);
  /* ⌘ I et le bouton des détails : sur l'Aperçu, la section Propriétés (puis retour à l'Essentiel) */
  const detailsApercu = () => naviguer(lienSection(section === 'proprietes' ? 'essentiel' : 'proprietes'));
  /* la page du menu où l'on est : hors de la section Fiche, ses vues font les onglets (R1 : Aperçu du R1 · Fiche d'audit…) */
  const ouJeSuis = pagesDuClient(
    client,
    route,
    dossier,
    ici,
    (etat.transcriptions || []).filter((t: any) => t.client_id === client.id && !t.supprime_le).length,
    (etat.missions || []).some((m: any) => m.client_id === client.id && !m.supprime_le),
  )
    .flatMap((g: any) => g.pages)
    .find((p: any) => p.vues.some((v: any) => v.actif));
  const selecteur: any[] | null = ouJeSuis && !PAGES_FICHE.includes(ouJeSuis.cle) && ouJeSuis.vues.length > 1 ? ouJeSuis.vues : null;
  const numero = numeroWhatsApp(client.telephone);
  const resume = [client.contact, client.secteur, client.territoire].filter(Boolean).join(' · ');
  const groupes = groupesDuClient(client.id, etat.groupes, etat.societes);
  const ecrire = async () => {
    try {
      await ouvrirConversation(numero);
      aller('whatsapp');
    } catch (e: any) {
      dire(e.message, { erreur: true });
    }
  };
  /* ⌘ I ouvre ou ferme la colonne des détails (le raccourci du volet de Linear, gardé) */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'i') return;
      e.preventDefault();
      if (apercu) naviguer(`/clients/${client.id}${section === 'proprietes' ? '' : '?section=proprietes'}`);
      else setVoletChoisi(!volet);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [volet, apercu, section, client.id]);

  const r1 = dossier.audits.find(estFicheR1);
  const r2 = dossier.audits.find(estFicheR2);
  const lan = dossier.audits.find(estFicheLancement);
  const rst = dossier.audits.find(estFicheRestitution);
  const documentsMenu: ElementMenu[] = [
    { id: 'r1', texte: r1 ? "Fiche d'audit" : "Fiche d'audit (à préparer)", icone: ic(FileText), href: r1 ? `${base}?onglet=audit&fiche=${r1.id}&etape=r1` : `${base}?onglet=audit&etape=r1` },
    { id: 'tr', texte: 'Transcription', icone: ic(Mic), href: `${base}?onglet=transcription` },
    { id: 'cr', texte: dossier.comptesRendus.length ? 'Compte rendu' : 'Compte rendu (à écrire)', icone: ic(ClipboardList), href: `${base}?onglet=compte-rendu` },
    { id: 'rep', texte: 'Réponses et démo', icone: ic(ListChecks), href: `${base}?onglet=reponses` },
    { id: 'r2', texte: r2 ? 'Fiche de la R2' : 'Fiche de la R2 (à préparer)', icone: ic(FileText), href: r2 ? `${base}?onglet=audit&fiche=${r2.id}&etape=r2` : `${base}?onglet=audit&etape=r2` },
    { id: 'prop', texte: 'Proposition', icone: ic(Signature), href: `${base}?onglet=proposition` },
    { id: 'lan', texte: lan ? 'Visio de lancement' : 'Visio de lancement (à préparer)', icone: ic(FileText), href: lan ? `${base}?onglet=audit&fiche=${lan.id}&etape=lancement` : `${base}?onglet=audit&etape=lancement` },
    { id: 'site', texte: 'Audit sur site', icone: ic(Briefcase), href: `${base}?onglet=sur-site` },
    { id: 'rst', texte: rst ? 'Restitution' : 'Restitution (à préparer)', icone: ic(FileText), href: rst ? `${base}?onglet=restitution&poste=reunion&etape=restitution` : `${base}?onglet=audit&etape=restitution` },
    { id: 'mep', texte: (dossier.mises || []).length ? 'Mise en place' : 'Mise en place (à préparer)', icone: ic(Wrench), href: `${base}?onglet=mise-en-place&poste=tableau&etape=mise-en-place` },
    { id: 'fo', texte: (dossier.formations || []).length ? 'Formation' : 'Formation (à préparer)', icone: ic(Users), href: `${base}?onglet=formation&poste=qui&etape=formation` },
    { id: 'dem', texte: (dossier.demarrages || []).length ? 'Démarrage' : 'Démarrage (à préparer)', icone: ic(Flag), href: `${base}?onglet=demarrage&poste=bascule&etape=demarrage` },
    { id: 'sm', texte: (dossier.suivis || []).length ? 'Suivi mensuel' : 'Suivi mensuel (à préparer)', icone: ic(Calendar), href: `${base}?onglet=suivi-mensuel&poste=mois&etape=suivi-mensuel` },
  ];

  /* les onglets : les vues de la page (sélecteur), sinon Aperçu · Le point, plus le document ouvert */
  const onglets: { cle: string; libelle: string; href?: string; actif: boolean; vide?: boolean }[] = selecteur
    ? selecteur.flatMap((v: any) =>
        v.cle === 'synthese' && synthese
          ? VUES_SYNTHESE.map((s: any) => ({ cle: `syn-${s.cle}`, libelle: s.titre, href: `${base}?onglet=sur-site&poste=${s.cle}`, actif: route.poste === s.cle }))
          : [{ cle: v.cle, libelle: v.libelle, href: v.href, actif: !!v.actif, vide: !!v.vide }],
      )
    : [...ONGLETS_FICHE.map(([cle, libelle]) => ({ cle, libelle, href: lienOnglet(cle), actif: route.onglet === cle })), ...(doc ? [{ cle: 'doc', libelle: doc, actif: true }] : [])];

  /* l'ancien écran d'un document, dans son cadre d'origine, le temps qu'il soit refait */
  const ancien = (
    <DalCarte className="dal-fc eq-dal-fiche">
      <div className="lin lit">
        <div className="dal-ini-corps">
          <div key={`${route.onglet}-${route.etape || ''}`} className={`dal-ini-zone${synthese ? ' eq-dal-syn' : ' eq-dal-habille'}`}>
            {children}
          </div>
        </div>
      </div>
    </DalCarte>
  );
  const colonne = volet ? <Volet client={client} dossier={dossier} ici={ici} rdv={rdv} suivi={suivi} /> : null;
  return (
    <div className="efd flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
      <header className="flex flex-col gap-2">
        <h1 className="sr-only">{client.nom}</h1>
        <div className="flex flex-wrap items-center gap-2">
          <nav aria-label="Fil d'Ariane" data-slot="breadcrumb" className="min-w-0">
            <ol data-slot="breadcrumb-list" className="cn-breadcrumb-list flex flex-wrap items-center break-words">
              <li data-slot="breadcrumb-item" className="cn-breadcrumb-item inline-flex items-center">
                <Link href="/clients" data-slot="breadcrumb-link" className="cn-breadcrumb-link">
                  Clients
                </Link>
              </li>
              <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className="cn-breadcrumb-separator">
                <ChevronRight />
              </li>
              {doc ? (
                <>
                  <li data-slot="breadcrumb-item" className="cn-breadcrumb-item inline-flex items-center">
                    <Link href={base} data-slot="breadcrumb-link" className="cn-breadcrumb-link">
                      {client.nom}
                    </Link>
                  </li>
                  <li data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" className="cn-breadcrumb-separator">
                    <ChevronRight />
                  </li>
                  <li data-slot="breadcrumb-item" className="cn-breadcrumb-item inline-flex items-center">
                    <span data-slot="breadcrumb-page" role="link" aria-disabled="true" aria-current="page" className="cn-breadcrumb-page">
                      {doc}
                    </span>
                  </li>
                </>
              ) : (
                <li data-slot="breadcrumb-item" className="cn-breadcrumb-item inline-flex items-center">
                  <span data-slot="breadcrumb-page" role="link" aria-disabled="true" aria-current="page" className="cn-breadcrumb-page">
                    {client.nom}
                  </span>
                </li>
              )}
            </ol>
          </nav>
          <Points
            libelle="Actions sur la fiche"
            elements={[
              { id: 'modifier', texte: 'Modifier la fiche…', icone: ic(Pencil), faire: () => ui.modifierClient(client) },
              { id: 'rdv', texte: 'Nouveau rendez-vous…', icone: ic(Calendar), faire: () => ui.nouveauRdv({ client_id: client.id }) },
              { id: 'noter', texte: 'Noter dans le suivi', icone: ic(MessageSquare), href: `${base}?onglet=suivi` },
              { id: 'piece', texte: 'Ranger une pièce', icone: ic(Paperclip), href: `${base}?onglet=pieces` },
              'sep',
              apercu
                ? { id: 'details', texte: 'Détails du client', icone: ic(PanelRight), href: lienSection('proprietes') }
                : { id: 'details', texte: 'Détails du client', icone: ic(PanelRight), faire: () => setVoletChoisi(true) },
              ...groupes.map(({ groupe }: any) => ({ id: `g-${groupe.id}`, texte: `Groupe : ${groupe.nom}`, icone: ic(Users), href: `/groupes/${groupe.id}` })),
            ]}
          />
          {resume ? <span className="hidden min-w-0 truncate text-muted-foreground text-xs sm:inline">{resume}</span> : null}
          <span className="flex-1" />
          {client.telephone ? (
            <BoutonA href={`tel:${String(client.telephone).replace(/[^\d+]/g, '')}`} libelle={`Appeler le ${client.telephone}`}>
              <Phone {...I} />
            </BoutonA>
          ) : null}
          {wa.disponible && numero ? (
            <Bouton variante="outline" taille="icon-sm" aria-label="Ouvrir la conversation WhatsApp" title={`Ouvrir la conversation WhatsApp du +${numero} (rien n'est envoyé)`} onClick={ecrire}>
              <MessageCircle {...I} />
            </Bouton>
          ) : null}
          {client.email ? (
            <BoutonA href={`mailto:${client.email}`} libelle={`Écrire à ${client.email}`}>
              <Mail {...I} />
            </BoutonA>
          ) : null}
          <Bouton variante="outline" taille="sm" title="Nouveau rendez-vous" onClick={() => ui.nouveauRdv({ client_id: client.id })}>
            <Plus aria-hidden="true" data-icon="inline-start" />
            Rendez-vous
          </Bouton>
        </div>
        <div className="flex min-w-0 items-center gap-2 border-b">
          <div data-slot="tabs" data-orientation="horizontal" className="cn-tabs group/tabs flex min-w-0 data-horizontal:flex-col">
            <nav aria-label="Pages du client" data-slot="tabs-list" data-variant="line" data-orientation="horizontal" className={cx(ONGLETS, 'h-10 w-fit max-w-full gap-1 bg-transparent')}>
              {onglets.map((o) =>
                o.href ? (
                  <Link
                    key={o.cle}
                    href={o.href}
                    data-slot="tabs-trigger"
                    data-state={o.actif ? 'active' : 'inactive'}
                    aria-current={o.actif ? 'page' : undefined}
                    title={o.vide ? 'Rien de rangé pour l’instant' : undefined}
                    className={cx(ONGLET_LIGNE, o.vide && 'opacity-50')}
                  >
                    {o.libelle}
                  </Link>
                ) : (
                  <span key={o.cle} data-slot="tabs-trigger" data-state="active" aria-current="page" className={ONGLET_LIGNE}>
                    {o.libelle}
                  </span>
                ),
              )}
            </nav>
          </div>
          <Deroulant
            libelle="Documents du client"
            variante="ghost"
            taille="sm"
            declencheur={
              <>
                Documents
                <ChevronDown aria-hidden="true" data-icon="inline-end" />
              </>
            }
            sections={[
              { id: 'docs', elements: documentsMenu },
              { id: 'pieces', elements: [{ id: 'pieces', texte: 'Pièces', icone: ic(Paperclip), href: `${base}?onglet=pieces` }] },
            ]}
          />
          <span className="flex-1" />
          {apercu ? (
            <Bouton
              variante={section === 'proprietes' ? 'secondary' : 'ghost'}
              taille="icon-sm"
              aria-label={section === 'proprietes' ? "Revenir à l'essentiel" : 'Afficher les propriétés du client'}
              title={section === 'proprietes' ? "Revenir à l'essentiel (⌘ I)" : 'Afficher les propriétés du client (⌘ I)'}
              aria-pressed={section === 'proprietes'}
              onClick={detailsApercu}
            >
              <PanelRight {...I} />
            </Bouton>
          ) : avecVolet ? (
            <Bouton
              variante={volet ? 'secondary' : 'ghost'}
              taille="icon-sm"
              aria-label={volet ? 'Fermer les détails du client' : 'Ouvrir les détails du client'}
              title={volet ? 'Fermer les détails du client (⌘ I)' : 'Ouvrir les détails du client (⌘ I)'}
              aria-expanded={volet}
              aria-controls={volet ? 'fiche-details' : undefined}
              onClick={() => setVoletChoisi(!volet)}
            >
              <PanelRight {...I} />
            </Bouton>
          ) : null}
        </div>
        {apercu ? (
          <nav aria-label="Sections de la fiche" className="max-w-full overflow-x-auto">
            <div role="group" data-slot="button-group" className={BOUTONS_GROUPE}>
              {SECTIONS.map(([cle, libelle]) => (
                <Bouton key={cle} href={lienSection(cle)} variante={section === cle ? 'secondary' : 'outline'} taille="sm" aria-current={section === cle ? 'page' : undefined}>
                  {libelle}
                </Bouton>
              ))}
            </div>
          </nav>
        ) : null}
      </header>
      {apercu || neuf ? (
        <div className={cx('efd grid grid-cols-1 gap-4', avecVolet && volet && 'xl:grid-cols-3')}>
          <div className={cx('flex min-w-0 flex-col gap-4', avecVolet && volet && 'xl:col-span-2')}>
            {apercu ? <Apercu client={client} dossier={dossier} ici={ici} rdv={rdv} suivi={suivi} documents={documents} section={section} lienSection={lienSection} /> : neuf}
          </div>
          {avecVolet ? colonne : null}
        </div>
      ) : avecVolet && volet ? (
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: large ? 'minmax(0, 2fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', alignItems: 'start' }}>
          {ancien}
          <div className="efd">{colonne}</div>
        </div>
      ) : (
        ancien
      )}
    </div>
  );
}

/* ═════════ l'aperçu ═════════ */
/* deux textes qui disent la même chose (la prochaine action recopiée dans le suivi) : l'un contient l'autre, ou ils ont
   au moins 80 % de leurs mots en commun */
const motsDe = (t: string) =>
  String(t)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
function memeTexte(a: string, b: string) {
  const x = motsDe(a);
  const y = motsDe(b);
  if (!x || !y) return false;
  if (x.includes(y) || y.includes(x)) return true;
  const A = new Set(x.split(' '));
  const B = new Set(y.split(' '));
  let communs = 0;
  A.forEach((m) => {
    if (B.has(m)) communs += 1;
  });
  return communs / Math.min(A.size, B.size) >= 0.8;
}

function Apercu({ client, dossier, ici, rdv, suivi, documents, section, lienSection }: { client: any; dossier: any; ici: any; rdv: any[]; suivi: any[]; documents: any[]; section: Section; lienSection: (cle: Section) => string }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const etat: any = useEtat();
  const base = `/clients/${client.id}`;
  const maintenant = new Date();
  const sur = ici && etapeParCle(ici.cle);
  const n = sur ? sur.n : 0;
  const prochain = rdv.find((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => !r.annule_le && new Date(r.debut) < maintenant).length;
  const p = priorite(client);
  const s = sante(client);
  const signal: any = (signalResponsable as any)(client, etat);
  const enRetard = !!client.prochaine_action_le && client.prochaine_action_le < aujourdHui();
  const derniere = suivi[0];
  const typeDerniere = derniere ? (TYPES_SUIVI as any)[derniere.type] || (TYPES_SUIVI as any).note : null;
  const vers = sur && cheminEtape(client.id, sur, sur.n, dossier);
  const fait = () => tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique");
  const pb: any = useMemo(() => (problemesDuClient as (c: any, d: any) => any)(client, dossier), [client, dossier]);
  const ouvrirVolet = () => naviguer(lienSection('proprietes'));
  /* la prochaine action en deux lignes au plus ; « Lire la suite » la déplie quand elle est coupée */
  const [entiere, setEntiere] = useState(false);
  const [coupee, setCoupee] = useState(false);
  const refAction = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = refAction.current;
    if (!el || entiere) return;
    const mesurer = () => setCoupee(el.scrollHeight > el.clientHeight + 1);
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(el);
    return () => ro.disconnect();
  }, [entiere, client.prochaine_action, section]);
  const nouvelle = derniere ? (derniere.type === 'statut' ? texteStatut(derniere) : derniere.contenu || typeDerniere.nom) : null;
  /* la dernière nouvelle ne se répète pas quand elle redit la prochaine action */
  const redite = !!(nouvelle && client.prochaine_action && memeTexte(nouvelle, client.prochaine_action));
  const ligneEtape = sur ? `Étape ${sur.n} sur ${TOTAL} · ${sur.libelle}${ici.manuelle ? ' (choisie à la main)' : ''}` : client.statut === 'perdu' ? 'Hors parcours' : 'Pas encore dans le parcours';

  if (section === 'qui-decide') return <QuiDecide client={client} dossier={dossier} base={base} />;
  if (section === 'problemes') return <Problemes p={pb} base={base} />;
  if (section === 'echanges')
    return (
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 xl:col-span-2">
          <Dit client={client} dossier={dossier} base={base} />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <CarteRendezVous client={client} rdv={rdv} />
          <CarteActivite client={client} suivi={suivi} />
        </div>
      </div>
    );
  if (section === 'avancement')
    return (
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 xl:col-span-2">
          <Etapes client={client} dossier={dossier} ici={ici} n={n} />
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <CarteAvancement dossier={dossier} n={n} rdv={rdv} />
          <Ressources client={client} dossier={dossier} documents={documents} />
        </div>
      </div>
    );
  if (section === 'proprietes')
    return (
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4">
          <CarteProprietes client={client} ici={ici} />
        </div>
        <div className="flex min-w-0 flex-col gap-4 xl:col-span-2">
          <Notes client={client} />
          <Reste client={client} dossier={dossier} />
        </div>
      </div>
    );

  return (
    <>
      {/* les chiffres clés (Leads / Conversion Rate / CLV dans la référence) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Étape du parcours
              <Indice libelle="À propos : Étape du parcours" texte="Les quinze étapes du parcours d'un client, de la mise en relation au suivi mensuel. L'étape en cours est la première dont la pièce n'est pas rangée." />
            </CarteTitre>
            <Points
              serre
              libelle="Autres propriétés"
              elements={[
                { id: 'etape', texte: sur ? `Étape ${sur.n} sur ${TOTAL} · ${sur.libelle}` : 'Hors parcours', icone: ic(Flag), faire: ouvrirVolet },
                { id: 'suivi', texte: client.suivi_par ? `Suivi par ${client.suivi_par}` : 'Suivi par : personne', icone: ic(Users), faire: ouvrirVolet },
                { id: 'source', texte: client.source ? `Source : ${client.source}` : 'Source inconnue', icone: ic(IconeLien), faire: ouvrirVolet },
                { id: 'modifier', texte: 'Modifier la fiche…', icone: ic(Pencil), faire: () => ui.modifierClient(client) },
              ]}
            />
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            <Chiffre>{n ? `${n} / ${TOTAL}` : '—'}</Chiffre>
            <span className="min-w-0 truncate text-muted-foreground text-xs">{sur ? sur.libelle : client.statut === 'perdu' ? 'Hors parcours' : 'Pas encore dans le parcours'}</span>
          </CarteContenu>
        </Carte>
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Problèmes
              <Indice
                libelle="À propos : Problèmes"
                texte={pb.source === 'audit' ? "Les problèmes relevés à l'audit sur site, avec ce que chacun lui coûte." : 'Les problèmes dits en R1 (compte rendu), avec ce que chacun lui coûte.'}
              />
            </CarteTitre>
            <Points
              serre
              libelle="D'où viennent les problèmes"
              elements={[
                ...(pb.requeteReponses ? [{ id: 'reponses', texte: 'Réponses et démo', icone: ic(ListChecks), href: `${base}?${pb.requeteReponses}` }] : []),
                ...(pb.requete ? [{ id: 'source', texte: pb.source === 'audit' ? 'Synthèse de l’audit' : 'Compte rendu du R1', icone: ic(ClipboardList), href: `${base}?${pb.requete}` }] : []),
                { id: 'cr', texte: 'Tous les comptes rendus', icone: ic(ClipboardList), href: `${base}?onglet=compte-rendu` },
              ]}
            />
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            <Chiffre>{pb.lignes.length}</Chiffre>
            <span className="min-w-0 truncate text-muted-foreground text-xs" title={pb.lignes.length ? [pb.total || pluriel(pb.chiffres, 'chiffré'), pluriel(pb.retenues, 'réponse retenue', 'réponses retenues')].join(' · ') : undefined}>
              {pb.lignes.length ? `${pb.total || pluriel(pb.chiffres, 'chiffré')} · ${pluriel(pb.retenues, 'retenue')}` : 'aucun rangé'}
            </span>
          </CarteContenu>
        </Carte>
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Prochain rendez-vous
              <Indice libelle="À propos : Prochain rendez-vous" texte={`Le prochain rendez-vous calé avec le client ; ${pluriel(passes, 'rendez-vous passé', 'rendez-vous passés')}.`} />
            </CarteTitre>
            <Points
              serre
              libelle="Rendez-vous du client"
              elements={[
                ...(prochain ? [{ id: 'ouvrir', texte: 'Ouvrir le rendez-vous', icone: ic(Calendar), faire: () => ui.ouvrirRdv?.(prochain) }] : []),
                { id: 'nouveau', texte: 'Nouveau rendez-vous…', icone: ic(Plus), faire: () => ui.nouveauRdv({ client_id: client.id }) },
                { id: 'tous', texte: 'Tous les rendez-vous', icone: ic(Calendar), href: `${base}?onglet=rendez-vous` },
              ]}
            />
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            {prochain ? (
              <>
                <button type="button" className="shrink-0 cursor-pointer whitespace-nowrap text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" title={`${prochain.titre}, ${quand(prochain.debut)}`} onClick={() => ui.ouvrirRdv?.(prochain)}>
                  <Chiffre>{dateLinear(prochain.debut).replace(/ \d{4}$/, '')}</Chiffre>
                </button>
                <span className="min-w-0 truncate text-muted-foreground text-xs">{`${heure(prochain.debut)} · ${prochain.titre}`}</span>
              </>
            ) : (
              <>
                <Chiffre>—</Chiffre>
                <Bouton variante="link" taille="xs" onClick={() => ui.nouveauRdv({ client_id: client.id })}>
                  En caler un
                </Bouton>
              </>
            )}
          </CarteContenu>
        </Carte>
      </div>

      {/* Maintenant : où on en est et quoi faire */}
      <Carte>
        <CarteEntete>
          <CarteTitre id="fiche-maintenant">
            Maintenant
            <Indice libelle="À propos : Maintenant" texte="Ce que l'étape en cours demande, la prochaine action et la dernière nouvelle du suivi." />
          </CarteTitre>
          {vers ? (
            <VoirTout href={`/${vers}`} titre="Ouvrir l'étape en cours">
              Ouvrir l&apos;étape
            </VoirTout>
          ) : null}
        </CarteEntete>
        <CarteContenu className="flex flex-col gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <Badge couleur={TEINTE_STATUT[client.statut] || 'neutre'} titre={`Statut : ${libelleStatut(client.statut)}`}>
              {libelleStatut(client.statut)}
            </Badge>
            {p.n ? (
              <Badge couleur={TEINTE_PRIORITE[p.n]} titre={`Priorité : ${NOM_PRIORITE[p.n]} — ${p.texte}`}>
                {NOM_PRIORITE[p.n]}
              </Badge>
            ) : null}
            {s ? <Badge couleur={TEINTE_SANTE[s]}>{SANTE_LIBELLE[s as 'on' | 'risk' | 'off']}</Badge> : null}
            {signal ? (
              <Bouton variante="outline" taille="xs" title={signal.texte} onClick={() => ui.modifierClient(client)}>
                <TriangleAlert aria-hidden="true" data-icon="inline-start" className="text-amber-500" />
                {signal.court}
              </Bouton>
            ) : null}
            <span className="text-muted-foreground text-xs">{ligneEtape}</span>
          </div>
          <p className="font-medium">{sur ? ici.faire : client.statut === 'perdu' ? 'Client perdu.' : 'Jamais contacté.'}</p>
          {client.prochaine_action ? (
            <div className="flex flex-col gap-1">
              <p ref={refAction} className={cx('text-muted-foreground', !entiere && 'line-clamp-2')} title={entiere ? undefined : client.prochaine_action}>
                {`Prochaine action : ${client.prochaine_action}${client.prochaine_action_le ? ` (${echeance(client.prochaine_action_le).toLowerCase()})` : ''}.`}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className={cx('cursor-pointer font-medium underline-offset-4 hover:underline', enRetard ? 'text-red-500' : 'text-foreground')} onClick={fait}>
                  Marquer comme faite
                </button>
                {coupee || entiere ? (
                  <button type="button" className="cursor-pointer text-muted-foreground underline-offset-4 hover:text-foreground hover:underline" aria-expanded={entiere} onClick={() => setEntiere((v) => !v)}>
                    {entiere ? 'Réduire' : 'Lire la suite'}
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">
              Aucune prochaine action :{' '}
              <Link href={`${base}?onglet=suivi`} className="font-medium text-foreground underline-offset-4 hover:underline">
                en noter une dans le suivi
              </Link>
              .
            </p>
          )}
          {redite ? null : (
            <p className="line-clamp-2 text-muted-foreground" title={derniere ? `${typeDerniere.nom} · ${quand(derniere.date_le)} : ${nouvelle}` : undefined}>
              {derniere ? `Dernière nouvelle, ${ecart(derniere.date_le)}${derniere.auteur ? `, ${derniere.auteur}` : ''} : ${nouvelle}` : "Aucune note ni aucun appel dans le suivi pour l'instant."}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Bouton href={`${base}?onglet=suivi`} variante="outline" taille="xs" title="Le point sur l'affaire">
              <MessageSquare aria-hidden="true" data-icon="inline-start" />
              Le point sur l&apos;affaire
            </Bouton>
            <Bouton href={`${base}?onglet=rendez-vous`} variante="outline" taille="xs" title="Les rendez-vous">
              <Calendar aria-hidden="true" data-icon="inline-start" />
              Rendez-vous
            </Bouton>
          </div>
        </CarteContenu>
      </Carte>
    </>
  );
}
/* ═════════ Ressources : chaque pièce rangée pour ce client (section Avancement) ═════════ */
function Ressources({ client, dossier, documents }: { client: any; dossier: any; documents: any[] }) {
  const base = `/clients/${client.id}`;
  const { audits, comptesRendus, reponses, propositions, fichesPoste } = dossier;
  const ressources: { cle: string; libelle: string; href: string; icone: ReactNode }[] = [
    ...audits.map((a: any) => ({
      cle: a.id,
      libelle: estFicheR2(a) ? 'Fiche de la R2' : estFicheLancement(a) ? 'Visio de lancement' : estFicheRestitution(a) ? 'Restitution' : "Fiche d'audit",
      href: lienFicheAudit(base, a),
      icone: <FileText aria-hidden="true" data-icon="inline-start" />,
    })),
    ...comptesRendus.map((x: any) => ({ cle: x.id, libelle: 'Compte rendu', href: `${base}?onglet=compte-rendu&cr=${x.id}`, icone: <ClipboardList aria-hidden="true" data-icon="inline-start" /> })),
    ...reponses.map((x: any) => ({ cle: x.id, libelle: 'Réponses et démo', href: `${base}?onglet=reponses&rep=${x.id}`, icone: <ListChecks aria-hidden="true" data-icon="inline-start" /> })),
    ...propositions.map((x: any) => ({ cle: x.id, libelle: 'Proposition', href: `${base}?onglet=proposition&prop=${x.id}`, icone: <Signature aria-hidden="true" data-icon="inline-start" /> })),
    ...(fichesPoste.length ? [{ cle: 'postes', libelle: `${pluriel(fichesPoste.length, 'fiche')} poste`, href: `${base}?onglet=sur-site`, icone: <Briefcase aria-hidden="true" data-icon="inline-start" /> }] : []),
  ];
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          Ressources
          <Indice libelle="À propos : Ressources" texte="Chaque pièce rangée pour ce client : fiches, comptes rendus, réponses, propositions, liens." />
        </CarteTitre>
        <Deroulant
          libelle="Ajouter une ressource"
          titre="Ajouter une ressource"
          variante="ghost"
          taille="icon-sm"
          placement="bottom end"
          declencheur={<Plus {...I} />}
          sections={[
            {
              id: 'ajout',
              elements: [
                { id: 'tr', texte: 'Ranger une transcription…', icone: ic(Mic), href: `${base}?onglet=transcription` },
                { id: 'piece', texte: 'Ranger une pièce…', icone: ic(Paperclip), href: `${base}?onglet=pieces` },
              ],
            },
          ]}
        />
      </CarteEntete>
      <CarteContenu className="flex flex-wrap gap-2">
        {ressources.map((r) => (
          <Bouton key={r.cle} href={r.href} variante="outline" taille="xs">
            {r.icone}
            {r.libelle}
          </Bouton>
        ))}
        {documents.map((d: any) => (
          <BoutonA key={d.id} href={d.url} taille="xs" nouvelOnglet titre={[(TYPES_DOCUMENT as any)[d.type] || d.type, d.notes].filter(Boolean).join(' · ')}>
            <IconeLien aria-hidden="true" data-icon="inline-start" />
            {d.titre || d.url}
          </BoutonA>
        ))}
        {!ressources.length && !documents.length ? <p className="text-muted-foreground text-sm">Aucun document rangé.</p> : null}
      </CarteContenu>
    </Carte>
  );
}

/* ═════════ Notes : le problème à résoudre et les notes de la fiche (section Propriétés) ═════════ */
function Notes({ client }: { client: any }) {
  if (!client.probleme && !client.notes) return null;
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>Notes</CarteTitre>
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-2 text-sm">
        {client.probleme ? <p>{`Problème à résoudre : ${client.probleme}`}</p> : null}
        {client.notes
          ? String(client.notes)
              .split('\n\n')
              .filter(Boolean)
              .map((para: string, i: number) => (
                <p key={i} className="whitespace-pre-line text-muted-foreground">
                  {para}
                </p>
              ))
          : null}
      </CarteContenu>
    </Carte>
  );
}

export const ic = (C: typeof FileText) => <C aria-hidden="true" />;

/* ═════════ Qui décide : le responsable, les trois noms et le budget de la R1, puis la grille du dirigeant ═════════ */
const ICONE_NOM: Record<string, typeof FileText> = { decideur: Signature, porteur: Users, frein: Lock, budget: Euro };
const VERDICT: Record<string, { texte: string; couleur: TeinteBadge }> = { passe: { texte: 'Elle passe', couleur: 'emeraude' }, non: { texte: 'Démo commune', couleur: 'neutre' }, 'a-finir': { texte: 'À trancher', couleur: 'ambre' } };
function QuiDecide({ client, dossier, base }: { client: any; dossier: any; base: string }) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const ui: any = useInterface();
  const q: any = (quiDecide as (o: any) => any)({ client, audits: dossier.audits });
  const lienR1 = q.r1 ? `${base}?onglet=audit&fiche=${q.r1.id}&etape=r1` : null;
  const juger = (g: any) => {
    const oui = (suivantGrille as (o: any) => boolean | null)(g.oui);
    const suite = (noterGrille as (...a: any[]) => any)(q.r1.reponses || {}, g.cle, oui, etat.membre?.nom || null);
    void tenter(() => depot.noterAudit(q.r1.id, suite), `${g.titre} : ${oui == null ? 'effacé' : oui ? 'oui' : 'non'}`);
  };
  const v = VERDICT[q.verdict.cle] || VERDICT['a-finir'];
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          Qui décide
          <Indice libelle="À propos : Qui décide" texte="Le responsable chez nous, puis le décideur, le porteur, le frein et le budget, notés dans la salle de la R1 ou à l'appel court." />
        </CarteTitre>
        <Badge couleur={v.couleur} titre={`La grille du dirigeant (règle 2) : ${q.verdict.texte}`}>
          {v.texte}
        </Badge>
      </CarteEntete>
      <CarteContenu className="px-2">
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          <dl className={TABLEAU}>
            <Propriete libelle="Responsable" vide={!q.responsable} titre={q.responsable ? `Responsable du client : ${q.responsable}. Un seul nom chez nous, de la signature à J+30.` : 'Aucun responsable : le choisir dans la fiche (Suivi par). Un seul nom, de la signature à J+30.'}>
              <button type="button" className="flex min-w-0 cursor-pointer items-center gap-2 underline-offset-4 hover:underline" onClick={() => ui.modifierClient(client)}>
                {q.responsable ? <Avatar nom={q.responsable} className="size-5" /> : null}
                <span className="truncate">{q.responsable || 'À choisir'}</span>
              </button>
            </Propriete>
            {q.noms.map((nom: any) => {
              const Icone = ICONE_NOM[nom.cle] || Users;
              const titre = nom.valeur ? `${nom.titre} : ${nom.valeur.texte} (${nom.valeur.source})` : `${nom.titre} : pas encore su. « ${nom.question} » Se note dans la salle de la R1, ou à l'appel court.`;
              const valeur = (
                <>
                  <Icone aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
                  <span className="truncate">{nom.valeur ? court(nom.valeur.texte) : 'Pas encore su'}</span>
                </>
              );
              return (
                <Propriete key={nom.cle} libelle={nom.court} vide={!nom.valeur} titre={lienR1 ? titre : `${titre} Aucune fiche de R1 pour l'instant.`}>
                  {lienR1 ? (
                    <Link href={lienR1} className="flex min-w-0 items-center gap-2 underline-offset-4 hover:underline">
                      {valeur}
                    </Link>
                  ) : (
                    valeur
                  )}
                </Propriete>
              );
            })}
          </dl>
          <dl className={TABLEAU} aria-label="Le dirigeant">
            {q.grille.map((g: any) => {
              const titre = `${g.titre} : ${g.question}${g.oui == null ? '' : ` Noté ${g.oui ? 'oui' : 'non'}${g.par ? ` par ${g.par}` : ''}${g.le ? `, le ${jourCourt(g.le)}` : ''}.`}`;
              const Icone = g.oui == null ? Circle : g.oui ? CircleCheck : CircleX;
              const contenu = (
                <>
                  <Icone aria-hidden="true" data-icon="inline-start" className={g.oui == null ? undefined : g.oui ? 'text-emerald-500' : 'text-red-500'} />
                  {g.oui == null ? 'À juger' : g.oui ? 'Oui' : 'Non'}
                </>
              );
              return (
                <Propriete key={g.cle} libelle={g.court} titre={q.r1 ? `${titre} Un clic : oui, puis non, puis effacé.` : `${titre} Elle se tranche après la R1 : aucune fiche de R1 pour l'instant.`}>
                  {q.r1 ? (
                    <Bouton variante="outline" taille="xs" aria-pressed={g.oui == null ? undefined : g.oui} aria-label={`${g.titre} : ${g.oui == null ? 'pas jugée' : g.oui ? 'oui' : 'non'}`} onClick={() => juger(g)}>
                      {contenu}
                    </Bouton>
                  ) : (
                    <Badge couleur="contour">{contenu}</Badge>
                  )}
                </Propriete>
              );
            })}
          </dl>
        </div>
      </CarteContenu>
    </Carte>
  );
}

/* ═════════ Ses problèmes : le tableau « At-risk deals », du plus coûteux au moins coûteux ═════════ */
const SORTE_COURTE: Record<string, string> = { patron: 'patron', facile: 'facile', a_verifier: 'à vérifier' };
const GRILLE_PROBLEMES: CSSProperties = { gridTemplateColumns: '2rem minmax(0,1.6fr) minmax(0,1fr) minmax(0,.6fr) minmax(0,1.3fr)' };
function Problemes({ p, base }: { p: any; base: string }) {
  const n = p.lignes.length;
  const compte = n
    ? [`${pluriel(n, 'problème')} ${p.source === 'audit' ? `relevé${n > 1 ? 's' : ''} à l'audit sur site` : `dit${n > 1 ? 's' : ''} en R1`}`, p.total || pluriel(p.chiffres, 'chiffré'), pluriel(p.retenues, 'réponse retenue', 'réponses retenues')].join(' · ')
    : null;
  const lien = p.requete ? `${base}?${p.requete}` : null;
  const reponse = (l: any) =>
    l.reponse ? (
      <Badge couleur={l.construit ? 'emeraude' : 'ambre'} titre={`${l.reponse}${l.construit ? ' (construite dans sa démo)' : ''}`}>
        {l.construit ? 'Construite' : 'Retenue'}
      </Badge>
    ) : (
      <Badge couleur="neutre" titre="Aucune réponse retenue pour l’instant">
        Pas encore retenue
      </Badge>
    );
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre id="fiche-problemes">
          Ses problèmes
          <Indice libelle="À propos : Ses problèmes" texte="Un problème par ligne, du plus coûteux au moins coûteux, avec ce qu'il lui coûte et la réponse retenue." />
        </CarteTitre>
        <div className="flex items-center gap-1">
          {p.requeteReponses ? (
            <VoirTout href={`${base}?${p.requeteReponses}`} titre="Les réponses proposées et celles que l'équipe a retenues">
              Réponses
            </VoirTout>
          ) : null}
          {lien ? (
            <VoirTout href={lien} titre={p.source === 'audit' ? "Les problèmes relevés à l'audit" : 'Le compte rendu du R1'}>
              {p.source === 'audit' ? 'Synthèse' : 'Compte rendu'}
            </VoirTout>
          ) : null}
        </div>
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-2 px-2">
        {n ? (
          <>
            <p className="px-2 text-muted-foreground text-xs">{compte}</p>
            <div className={TABLEAU} role="table" aria-labelledby="fiche-problemes">
              <div className={TABLEAU_TETE} style={GRILLE_PROBLEMES} role="row">
                <span role="columnheader">N°</span>
                <span role="columnheader">Problème</span>
                <span role="columnheader">Ça lui coûte</span>
                <span role="columnheader">Par an</span>
                <span role="columnheader">Notre réponse</span>
              </div>
              {p.lignes.map((l: any) => {
                const titre = [l.titre, l.ou, l.sorte ? `problème ${SORTE_COURTE[l.sorte]}` : null].filter(Boolean).join(' · ');
                const nom = lien ? (
                  <Link href={lien} className="min-w-0 truncate font-medium underline-offset-4 hover:underline" title={titre}>
                    {l.titre}
                  </Link>
                ) : (
                  <span className="min-w-0 truncate font-medium" title={titre}>
                    {l.titre}
                  </span>
                );
                return (
                  <div key={l.cle} className={TABLEAU_RANGEE} role="row">
                    <div className={TABLEAU_PILE}>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="text-muted-foreground tabular-nums">{l.numero}</span>
                          {nom}
                        </span>
                        {reponse(l)}
                      </div>
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className={cx('truncate', !l.cout && 'text-muted-foreground')}>{l.cout || 'non chiffré'}</span>
                        <span className={cx('shrink-0 font-medium tabular-nums', !l.par_an && 'text-muted-foreground')}>{l.par_an || '—'}</span>
                      </div>
                      {l.reponse ? <span className="text-muted-foreground text-xs">{l.reponse}</span> : null}
                    </div>
                    <div className={TABLEAU_LIGNE} style={GRILLE_PROBLEMES}>
                      <span role="cell" className="text-muted-foreground text-sm tabular-nums">
                        {l.numero}
                      </span>
                      <div role="cell" className="flex min-w-0 items-center gap-2 text-sm">
                        {nom}
                        {l.sorte ? <Badge couleur="contour">{SORTE_COURTE[l.sorte]}</Badge> : null}
                      </div>
                      <span role="cell" className={cx('truncate text-sm', !l.cout && 'text-muted-foreground')} title={l.cout || 'Pas de chiffre dans le compte rendu'}>
                        {l.cout || 'non chiffré'}
                      </span>
                      <span role="cell" className={cx('font-medium text-sm tabular-nums', !l.par_an && 'text-muted-foreground')} title={l.par_an || 'Pas encore chiffré sur un an'}>
                        {l.par_an || '—'}
                      </span>
                      <div role="cell" className="flex min-w-0 items-center gap-2">
                        {reponse(l)}
                        {l.reponse ? (
                          <span className="min-w-0 truncate text-muted-foreground text-xs" title={l.reponse}>
                            {l.reponse}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <p className="px-2 pb-2 text-muted-foreground text-sm">Aucun problème rangé pour l&apos;instant : ils apparaissent ici dès que le compte rendu du R1 est rangé, avec ce que chacun lui coûte.</p>
        )}
      </CarteContenu>
    </Carte>
  );
}

/* ═════════ Ce qui s'est dit : un rendez-vous passé par rangée, du plus récent au plus ancien ═════════ */
const VERDICT_DIT: Record<string, { nom: string; couleur: TeinteBadge }> = { chaud: { nom: 'Chaud', couleur: 'emeraude' }, tiede: { nom: 'Tiède', couleur: 'ambre' }, froid: { nom: 'Froid', couleur: 'rouge' } };
const DITS_VISIBLES = 3;
function Dit({ client, dossier, base }: { client: any; dossier: any; base: string }) {
  const etat: any = useEtat();
  const entrees: any[] = useMemo(() => (ceQuiSestDit as (...a: any[]) => any[])(client, dossier, etat.transcriptions), [client, dossier, etat.transcriptions]);
  const dernierEcrit = entrees.slice(0, DITS_VISIBLES).find((e) => e.essentiel.length || e.mots.length) || null;
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          Ce qui s&apos;est dit
          <Indice libelle="À propos : Ce qui s'est dit" texte="Les trois derniers rendez-vous passés : le verdict, l'essentiel du compte rendu, ses mots et la suite." />
        </CarteTitre>
        <VoirTout href={`${base}?onglet=rendez-vous`} titre="Tous les rendez-vous du client">
          {entrees.length > DITS_VISIBLES ? `Les ${entrees.length} rendez-vous` : 'Rendez-vous'}
        </VoirTout>
      </CarteEntete>
      <CarteContenu className="px-2">
        {entrees.length ? (
          <div className={TABLEAU}>
            {entrees.slice(0, DITS_VISIBLES).map((e) => {
              const v = e.verdict ? VERDICT_DIT[e.verdict] : null;
              const entier = e === dernierEcrit;
              const essentiel: string[] = entier ? e.essentiel : e.essentiel.filter((l: string) => !/^qui\s*:/i.test(l)).slice(0, 2);
              return (
                <article key={e.cle} className={cx(TABLEAU_RANGEE, 'flex flex-col gap-3 px-3 py-4 text-sm')} aria-label={`${e.titre}, ${jourCourt(e.quand)}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    {v ? (
                      <Badge couleur={v.couleur} titre={`Verdict du compte rendu : ${v.nom.toLowerCase()}`}>
                        {v.nom}
                      </Badge>
                    ) : null}
                    <span className="font-medium">{e.titre}</span>
                    <span className="text-muted-foreground text-xs" title={quand(e.quand)}>
                      {jourCourt(e.quand)}
                    </span>
                  </div>
                  {e.cr ? (
                    <>
                      {essentiel.length ? (
                        <ul className="flex flex-col gap-1" aria-label="L'essentiel">
                          {essentiel.map((ligne) => {
                            const m = ligne.match(/^([^:]{2,28}) : ([\s\S]+)$/);
                            return (
                              <li key={ligne} className={cx(!entier && 'truncate')} title={entier ? undefined : ligne}>
                                {m ? (
                                  <>
                                    <span className="text-muted-foreground">{m[1]}</span>
                                    {` : ${m[2]}`}
                                  </>
                                ) : (
                                  ligne
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                      {entier
                        ? e.mots.map((mot: string) => (
                            <p key={mot} className="text-muted-foreground">
                              {mot}
                            </p>
                          ))
                        : null}
                      {e.suite.length && e.essentiel.length < 3 ? (
                        <ul className="flex list-disc flex-col gap-1 ps-4 text-muted-foreground" aria-label="La suite">
                          {e.suite.map((ligne: string) => (
                            <li key={ligne}>{ligne}</li>
                          ))}
                        </ul>
                      ) : null}
                      {!e.essentiel.length && !e.mots.length && !e.suite.length ? <p className="text-muted-foreground">Le compte rendu est rangé, sans carte « L&apos;essentiel » ni « La suite ».</p> : null}
                    </>
                  ) : (
                    <p className="text-muted-foreground">{e.transcription ? 'La transcription est rangée ; le compte rendu reste à écrire.' : 'Aucun compte rendu rangé pour ce rendez-vous.'}</p>
                  )}
                  {e.cr || e.transcription || e.audit ? (
                    <div className="flex flex-wrap gap-2">
                      {e.cr ? (
                        <Bouton href={`${base}?onglet=compte-rendu&cr=${e.cr.id}`} variante="outline" taille="xs" title="Ouvrir le compte rendu">
                          <ClipboardList aria-hidden="true" data-icon="inline-start" />
                          Compte rendu
                        </Bouton>
                      ) : null}
                      {e.transcription ? (
                        <Bouton href={`${base}?onglet=transcription&tr=${e.transcription.id}`} variante="outline" taille="xs" title="Ouvrir la transcription du rendez-vous">
                          <Mic aria-hidden="true" data-icon="inline-start" />
                          Transcription
                        </Bouton>
                      ) : null}
                      {e.audit ? (
                        <Bouton href={lienFicheAudit(base, e.audit)} variante="outline" taille="xs" title="Ouvrir la fiche du rendez-vous">
                          <FileText aria-hidden="true" data-icon="inline-start" />
                          Fiche
                        </Bouton>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        ) : (
          <p className="px-2 pb-2 text-muted-foreground text-sm">Aucun rendez-vous passé : ce qui s&apos;y dit apparaît ici dès que le compte rendu est rangé.</p>
        )}
      </CarteContenu>
    </Carte>
  );
}

/* ═════════ les quinze étapes, dans l'ordre ; un clic ouvre la pièce de l'étape ═════════ */
function Etapes({ client, dossier, ici, n }: { client: any; dossier: any; ici: any; n: number }) {
  const r2 = useMemo(() => (ici?.cle === 'r2' ? porteR2(client, dossier) : null), [client, dossier, ici?.cle]);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>
          Étapes
          <Indice libelle="À propos : Étapes" texte="Faite : cochée. En cours : avec ce qu'elle demande. À venir : en gris. Un clic ouvre la pièce de l'étape." />
        </CarteTitre>
        <span className="text-muted-foreground text-xs">{n ? `Étape ${n} sur ${TOTAL}` : client.statut === 'perdu' ? 'Hors parcours' : 'Pas encore dans le parcours'}</span>
      </CarteEntete>
      <CarteContenu className="px-2">
        <ol className={TABLEAU}>
          {ETAPES_PARCOURS.map((e: any) => {
            const etatPas = etatEtape(e, n, dossier) as 'fait' | 'ici' | 'verrou';
            const docs = etatPas === 'verrou' ? [] : documentsEtape(e, dossier);
            const meta =
              etatPas === 'ici' ? [ici?.faire, r2 && r2.total ? `prêts ${r2.faits}/${r2.total}` : null].filter(Boolean).join(' · ') : etatPas === 'fait' ? docs[0]?.nom || 'Faite' : 'À venir';
            const Icone = etatPas === 'fait' ? CircleCheck : etatPas === 'ici' ? CircleDot : Circle;
            return (
              <li key={e.cle} className={TABLEAU_RANGEE}>
                <Link
                  href={`/${cheminEtape(client.id, e, n, dossier)}`}
                  className={cx('flex min-h-10 items-center gap-3 px-3 py-2 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50', etatPas === 'verrou' && 'text-muted-foreground')}
                  title={`${e.n}. ${e.libelle} : ${etatPas === 'ici' ? meta : e.quoi}`}
                >
                  <Icone aria-hidden="true" className={cx('size-4 shrink-0', etatPas === 'fait' ? 'text-emerald-500' : etatPas === 'ici' ? 'text-amber-500' : 'text-muted-foreground')} />
                  <span className={cx('shrink-0', etatPas !== 'verrou' && 'font-medium')}>{`${e.n} · ${e.libelle}`}</span>
                  <span className="min-w-0 flex-1 truncate text-right text-muted-foreground text-xs">{meta}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </CarteContenu>
    </Carte>
  );
}

/* ═════════ Le reste de la fiche : les chiffres, le choix, déjà en place, le calendrier, le réseau (replié) ═════════ */
function Reste({ client, dossier }: { client: any; dossier: any }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre id="fiche-reste">
          Le reste de la fiche
          <Indice libelle="À propos : Le reste de la fiche" texte="Les chiffres (jours passés, données, code, marge), le choix, ce qui est déjà en place chez lui, le calendrier de ses logiciels et contrats, le réseau." />
        </CarteTitre>
        <Bouton variante="ghost" taille="xs" aria-expanded={ouvert} aria-controls={ouvert ? 'fiche-reste-contenu' : undefined} onClick={() => setOuvert((v) => !v)} title="Les chiffres, le choix, ce qui est déjà en place, le calendrier, le réseau">
          {ouvert ? 'Replier' : 'Afficher'}
          {ouvert ? <ChevronUp aria-hidden="true" data-icon="inline-end" /> : <ChevronDown aria-hidden="true" data-icon="inline-end" />}
        </Bouton>
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="px-2" id="fiche-reste-contenu">
          <div className={TABLEAU}>
            <Chiffres client={client} dossier={dossier} />
            <Choix client={client} dossier={dossier} />
          </div>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

/** Une rangée du reste de la fiche : l'étiquette à gauche, ses valeurs et ses gestes à droite. */
function Rangee({ libelle, children, titre }: { libelle: string; children: ReactNode; titre?: string }) {
  return (
    <div className={cx(TABLEAU_RANGEE, 'flex flex-col gap-2 px-3 py-4 lg:flex-row lg:items-center')}>
      <h3 className="w-32 shrink-0 text-muted-foreground text-xs" title={titre}>
        {libelle}
      </h3>
      <ul className="flex min-w-0 flex-wrap items-center gap-2">{children}</ul>
    </div>
  );
}

const jj = (x: number) => `${String(x).replace('.', ',')} j`;
function Chiffres({ client, dossier }: { client: any; dossier: any }) {
  const etat: any = useEtat();
  const [fenetre, setFenetre] = useState<'jours' | 'code' | null>(null);
  const d: any = useMemo(() => (delaiDuClient as any)(client, dossier, etat.suivi, new Date()), [client, dossier, etat.suivi]);
  const m: any = useMemo(() => (margesParClient as any)(etat).find((x: any) => x.client_id === client.id) || null, [etat, client.id]);
  const code: any = (codeDuClient as any)(etat, client.id);
  const signe = (estSigne as any)(client);
  const pose = { jours: Boolean(etat.tablesPosees?.[CLE_JOURS]), code: Boolean(etat.tablesPosees?.[CLE_CODE]) };
  const clients = useMemo(() => (etat.clients || []).filter((c: any) => !c.supprime_le && c.statut !== 'perdu').sort((a: any, b: any) => String(a.nom).localeCompare(String(b.nom), 'fr')), [etat.clients]);
  const donnees =
    d.etat === 'mesure' ? `Données : ${jj(d.jours)} après la signature` : d.etat === 'attend' ? `Données attendues depuis ${jj(d.jours)}` : d.etat === 'sans_date' ? 'Signature pas datée' : 'Données : après la signature';
  const marge = m ? (m.part != null ? `Marge ${Math.round(m.part * 100)} % · ${(NOM_PHASE as any)[m.phase]}` : `${(NOM_PHASE as any)[m.phase]} · marge pas mesurée`) : signe ? 'Acquérir · marge pas mesurée' : 'En vente';
  return (
    <Rangee libelle="Les chiffres">
      <li>
        <Bouton
          variante="outline"
          taille="xs"
          disabled={!pose.jours}
          title={pose.jours ? `Points 86 et 137 : les jours passés chez lui, notés chaque jour (qui, combien, quelle étape).${m?.jours ? ` ${m.texte}.` : ''} Un clic pour en noter.` : 'À installer : base/035_chiffres_equipe.sql'}
          onClick={() => pose.jours && setFenetre('jours')}
        >
          <Timer aria-hidden="true" data-icon="inline-start" />
          {m?.jours ? `${jj(m.jours)} passés` : 'Noter des jours'}
        </Bouton>
      </li>
      <li>
        <Badge couleur={d.etat === 'mesure' ? 'neutre' : 'contour'} titre={`Point 136 : ${d.texte} Repère : ${REPERE_DONNEES} jours.`}>
          <Hourglass aria-hidden="true" />
          {donnees}
        </Badge>
      </li>
      <li>
        {signe && pose.code ? (
          <Bouton
            variante="outline"
            taille="xs"
            title={`Point 135 : sur quel code il tourne. ${code ? `${(DIT_CODE as any)[code.code].libelle}${code.note ? ` (${code.note})` : ''}${code.auteur ? `, noté par ${code.auteur}` : ''}.` : 'Pas encore noté : Yacer le confirme avant la première installation.'} Un clic pour le noter.`}
            onClick={() => setFenetre('code')}
          >
            <Wrench aria-hidden="true" data-icon="inline-start" />
            {code ? `Code : ${(DIT_CODE as any)[code.code].court.toLowerCase()}` : 'Code : pas noté'}
          </Bouton>
        ) : (
          <Badge couleur="contour" titre={signe ? 'À installer : base/038_code_clients.sql' : 'Point 135 : le code se note après la signature, avant la première installation.'}>
            <Wrench aria-hidden="true" />
            Code : après la signature
          </Badge>
        )}
      </li>
      <li>
        <Bouton
          href="/chiffres?vue=couts"
          variante="outline"
          taille="xs"
          title={`Point 137 : ${m ? m.texte : "aucun jour ni chiffre d'affaires noté"}. Chiffre d'affaires moins le coût des renforts ; les jours des associés se comptent en jours. Un clic ouvre Les coûts et la marge.`}
        >
          <Euro aria-hidden="true" data-icon="inline-start" />
          {marge}
        </Bouton>
      </li>
      {fenetre ? (
        fenetre === 'jours' ? <FenetreJoursEfferd clientId={client.id} clients={clients} fermer={() => setFenetre(null)} /> : <FenetreCodeEfferd clientId={client.id} clients={clients} fermer={() => setFenetre(null)} />
      ) : null}
    </Rangee>
  );
}

/* ——— Le choix, déjà en place, le calendrier, le réseau (src/lib/choix-client.js, table equipe_profils_clients) ——— */
type Saisie = { cle: string; libelle: string; valeur?: string; type?: string; poser: (v: string) => void };
const jourBref = (v: string) => jourCourt(v).toLowerCase().replace(/\.$/, '');
const noteePar = (x: any) => (x?.par ? ` Noté par ${x.par}${x.le ? `, le ${jourBref(x.le)}` : ''}.` : '');
const couper = (t: string) => {
  const i = t.indexOf(':');
  return i < 0 ? { quoi: '', quand: t.trim() } : { quoi: t.slice(0, i).trim(), quand: t.slice(i + 1).trim() };
};
const EXEMPLE_DEJA: Record<string, string> = {
  logiciel: 'Son logiciel (le nom, puis une note après « : »)',
  maison: 'Ce qu’il a construit (le nom, puis une note après « : »)',
  dort: 'Ce qu’il paie sans s’en servir (le nom, puis une note)',
};

/** Le champ en place : Entrée enregistre, Échap annule, quitter le champ enregistre. */
function ChampEnPlace({ s, fermer }: { s: Saisie; fermer: () => void }) {
  const [v, setV] = useState(s.valeur || '');
  const annule = useRef(false);
  return (
    <input
      data-slot="input"
      className="cn-input h-7 w-64 min-w-0 outline-none placeholder:text-muted-foreground"
      type={s.type || 'text'}
      autoFocus
      aria-label={s.libelle}
      placeholder={s.libelle}
      value={v}
      onChange={(e) => setV(e.target.value)}
      onBlur={() => {
        fermer();
        if (!annule.current && v.trim() !== (s.valeur || '')) s.poser(v.trim());
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur();
        if (e.key === 'Escape') {
          annule.current = true;
          e.currentTarget.blur();
        }
      }}
    />
  );
}

function Choix({ client, dossier }: { client: any; dossier: any }) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const [saisie, setSaisie] = useState<Saisie | null>(null);
  const posee = etat.tablesPosees?.[CLE_PROFILS] !== false;
  const profil: any = (profilDe as any)(etat, client.id);
  const nom = etat.membre?.nom || null;
  const maintenant = () => new Date().toISOString();
  const v: any = (voieDuClient as any)({ client, dossier, profil });
  const f: any = (auFond as any)(etat);
  const fond = f.ids.has(client.id);
  const deja: any[] = (dejaEnPlace as any)(profil);
  const dates: any[] = (echeancesDuClient as any)(profil);
  const r: any = (recommandations as any)(etat, client.id);

  const ecrire = (champs: any, message: string) =>
    void tenter(() => (profil ? depot.modifierDansLot(CLE_PROFILS, profil.id, champs) : depot.creerDansLot(CLE_PROFILS, { client_id: client.id, ...champs })), message);
  const ouvrir = (s: Saisie) => setSaisie(s);
  const champ = (cle: string) =>
    saisie?.cle === cle ? (
      <li>
        <ChampEnPlace s={saisie} fermer={() => setSaisie(null)} />
      </li>
    ) : null;
  const menu = (libelle: string, plus: boolean, elements: (ElementMenu | 'sep')[]) =>
    posee ? (
      <li>
        {plus ? (
          <Deroulant
            libelle={libelle}
            titre={libelle}
            variante="ghost"
            taille="icon-xs"
            declencheur={<Plus {...I} />}
            sections={elements.reduce<{ id: string; elements: ElementMenu[] }[]>(
              (acc, e) => {
                if (e === 'sep') acc.push({ id: `s${acc.length}`, elements: [] });
                else acc[acc.length - 1].elements.push(e);
                return acc;
              },
              [{ id: 's0', elements: [] }],
            )}
          />
        ) : (
          <Points libelle={libelle} elements={elements} />
        )}
      </li>
    ) : null;

  const choisirVoie = (cle: string | null) =>
    ecrire(
      cle ? { voie: cle, voie_par: nom, voie_le: maintenant() } : { voie: null, voie_par: null, voie_le: null },
      cle ? `Voie : ${(VOIES as any)[cle].libelle.toLowerCase()}.` : `La voie suit la règle : ${v.proposee.cle ? (VOIES as any)[v.proposee.cle].libelle.toLowerCase() : 'à trancher'}.`,
    );
  const basculerFond = () => {
    if (fond) return ecrire({ au_fond: false, au_fond_par: nom, au_fond_le: maintenant() }, 'Retiré du fond : il verra la démo commune, chargée de son export.');
    const pf: any = (peutAllerAuFond as any)(etat, client.id);
    if (!pf.ok) return dire(pf.raison, { erreur: true });
    ecrire({ au_fond: true, au_fond_par: nom, au_fond_le: maintenant() }, `Au fond : ${f.n + 1} sur ${AU_FOND_MAX}.`);
  };
  const poserEffectif = (t: string) => {
    if (!t) return ecrire({ effectif: null }, 'Effectif effacé.');
    const x = Number(t.replace(/\s/g, ''));
    if (!Number.isInteger(x) || x < 1 || x > 99999) return dire(`« ${t} » n’est pas un nombre de personnes.`, { erreur: true });
    ecrire({ effectif: x }, `Effectif : ${x} personne${x > 1 ? 's' : ''}.`);
  };
  const ajouterDate = (sorte: 'logiciel' | 'contrat') => (t: string) => {
    if (!t) return;
    const { quoi } = couper(t);
    let { quand: q } = couper(t);
    let preavis: number | null = null;
    const mm = q.match(/,?\s*pr[ée]avis\s*(?:de\s*)?(\d{1,2})\s*mois\.?$/i);
    if (mm) {
      preavis = Number(mm[1]);
      q = q.slice(0, mm.index).trim();
    }
    const pe: any = (lireEcheance as any)(q);
    if (!pe) return dire(`Date non lue : « ${q} ». Écrire par exemple « juin 2027 », « 2027-2028 », « 31/12/2027 » ou « dans 18 à 24 mois ».`, { erreur: true });
    if (sorte === 'contrat' && pe.du !== pe.au) return dire('Pour un contrat, la date de fin au jour ou au mois près : « 31/12/2027 » ou « fin juin 2027 ».', { erreur: true });
    const ligne = sorte === 'contrat' ? { sorte, quoi: quoi || null, texte: t, du: pe.au, au: pe.au, preavis_mois: preavis } : { sorte, quoi: quoi || null, texte: t, du: pe.du, au: pe.au, preavis_mois: null };
    ecrire({ calendrier: (ajouterA as any)(profil?.calendrier, (entree as any)(ligne, nom)) }, `${quoi || (sorte === 'contrat' ? 'Contrat' : 'Logiciel')} : ${(periode as any)(ligne.du, ligne.au)}.`);
  };
  const poserReco = (t: string) => {
    if (!t) return ecrire({ recommande_par: null }, '« Recommandé par » effacé.');
    const c: any = (trouverClient as any)(etat, t);
    ecrire({ recommande_par: { nom: c ? c.nom : t, client_id: c ? c.id : null, par: nom, le: maintenant() } }, `Recommandé par ${c ? c.nom : t}.`);
  };
  const ajouterPresente = (t: string) => {
    if (!t) return;
    const c: any = (trouverClient as any)(etat, t);
    ecrire({ presentes: (ajouterA as any)(profil?.presentes, (entree as any)({ nom: c ? c.nom : t, client_id: c ? c.id : null }, nom)) }, `Nous a présentés à ${c ? c.nom : t}.`);
  };
  /* une personne : un lien vers sa fiche quand le nom en est une, sinon le nom écrit */
  const personne = (x: any, libelle: string, titre: string) =>
    x.client_id ? (
      <Bouton href={`/clients/${x.client_id}`} variante="outline" taille="xs" title={titre}>
        {libelle}
      </Bouton>
    ) : (
      <Badge couleur="neutre" titre={titre}>
        {libelle}
      </Badge>
    );

  const titreVoie = [
    v.choisie ? `Voie choisie${v.par ? ` par ${v.par}` : ''}${v.le ? `, le ${jourBref(v.le)}` : ''}.` : 'Voie proposée par la règle (moins de 10 personnes, ou un seul problème connu : le pack standard).',
    `La règle : ${v.proposee.raison}`,
    v.ecart ? 'Le choix de l’équipe ne suit pas la règle.' : '',
    v.problemes.n != null ? `Problèmes connus : ${v.problemes.n} (${v.problemes.source}).` : '',
  ]
    .filter(Boolean)
    .join(' ');
  const titreFond = fond
    ? `Travaillé au fond : ${f.n} sur ${AU_FOND_MAX}.${profil?.au_fond_par ? ` Mis au fond par ${profil.au_fond_par}${profil.au_fond_le ? `, le ${jourBref(profil.au_fond_le)}` : ''}.` : ''} Un clic : le retirer.`
    : `${f.n} client${f.n > 1 ? 's' : ''} sur ${AU_FOND_MAX} au fond${f.clients.length ? ` (${f.clients.map((c: any) => c.nom).join(', ')})` : ''}. Celui-ci voit la démo commune, chargée de son export. Un clic : le mettre au fond.`;

  return (
    <>
      <Rangee libelle="Le choix">
        <li>
          <Badge couleur={v.cle ? 'neutre' : 'contour'} titre={titreVoie}>
            {v.cle && !v.choisie ? `${v.libelle} (la règle)` : v.libelle}
          </Badge>
        </li>
        <li>
          {posee ? (
            <Bouton variante={fond ? 'secondary' : 'outline'} taille="xs" aria-pressed={fond} title={titreFond} onClick={basculerFond}>
              {fond ? <Flag aria-hidden="true" data-icon="inline-start" /> : <Users aria-hidden="true" data-icon="inline-start" />}
              {fond ? `Au fond, ${f.n} sur ${AU_FOND_MAX}` : 'Démo commune'}
            </Bouton>
          ) : (
            <Badge couleur="contour" titre={titreFond}>
              Démo commune
            </Badge>
          )}
        </li>
        {saisie?.cle === 'effectif' ? (
          champ('effectif')
        ) : (
          <li>
            {posee ? (
              <Bouton
                variante="outline"
                taille="xs"
                title={v.effectif ? `Effectif : ${v.effectif} personnes. Il sert à la règle de la voie. Un clic : le changer.` : 'Effectif inconnu : la règle de la voie en a besoin. Un clic : le noter.'}
                onClick={() => ouvrir({ cle: 'effectif', libelle: 'Nombre de personnes', type: 'number', valeur: v.effectif ? String(v.effectif) : '', poser: poserEffectif })}
              >
                <Users aria-hidden="true" data-icon="inline-start" />
                {v.effectif ? `${v.effectif} personne${v.effectif > 1 ? 's' : ''}` : 'Effectif ?'}
              </Bouton>
            ) : (
              <Badge couleur="contour" titre="La table du choix des clients n’est pas encore posée (base/031_choix_clients.sql) : rien ne s’écrit pour l’instant.">
                <Lock aria-hidden="true" />
                À installer
              </Badge>
            )}
          </li>
        )}
        {menu('Changer la voie', false, [
          { id: 'pack', texte: `Pack standard${v.proposee.cle === 'pack' ? ' (la règle)' : ''}`, faire: () => choisirVoie('pack') },
          { id: 'sur_place', texte: `Travail sur place${v.proposee.cle === 'sur_place' ? ' (la règle)' : ''}`, faire: () => choisirVoie('sur_place') },
          ...(v.choisie ? ['sep' as const, { id: 'regle', texte: 'Revenir à la règle', faire: () => choisirVoie(null) }] : []),
        ])}
      </Rangee>
      <Rangee libelle="Déjà en place">
        {deja.map((d) => (
          <li key={d.id || d.nom}>
            <Badge couleur="neutre" titre={`${(sorteDeja as any)(d.sorte).titre} : ${d.nom}${d.note ? ` — ${d.note}` : ''}. On ne le remplace pas d’office.${noteePar(d)}`}>
              {d.nom}
            </Badge>
          </li>
        ))}
        {!deja.length && saisie?.cle !== 'deja' ? (
          <li>
            <span className="text-muted-foreground text-xs" title="Son logiciel, ce qu’il a construit lui-même, ce qu’il paie sans s’en servir : le premier concurrent, qu’on ne remplace pas d’office.">
              Rien de noté
            </span>
          </li>
        ) : null}
        {champ('deja')}
        {menu('Ajouter ce qu’il a déjà', true, [
          ...SORTES_DEJA.map((s: any) => ({
            id: `ajout-${s.cle}`,
            texte: `${s.titre}…`,
            faire: () =>
              ouvrir({
                cle: 'deja',
                libelle: EXEMPLE_DEJA[s.cle],
                poser: (t: string) => {
                  if (!t) return;
                  const { quoi, quand: q } = couper(t);
                  const nomDeja = quoi || q;
                  const note = quoi ? q || null : null;
                  ecrire({ deja: (ajouterA as any)(profil?.deja, (entree as any)({ nom: nomDeja, sorte: s.cle, note }, nom)) }, `${s.court} : ${nomDeja}.`);
                },
              }),
          })),
          ...(deja.length
            ? ['sep' as const, ...deja.map((d) => ({ id: `retirer-${d.id || d.nom}`, texte: `Retirer « ${d.nom} »`, icone: ic(Trash2), faire: () => ecrire({ deja: (retirerDe as any)(profil.deja, d.id) }, `« ${d.nom} » retiré.`) }))]
            : []),
        ])}
      </Rangee>
      <Rangee libelle="Calendrier">
        {dates.map((e) => (
          <li key={e.id || e.libelle}>
            <Badge couleur={e.etat === 'alerte' || e.etat === 'maintenant' ? 'ambre' : e.etat === 'passee' ? 'contour' : 'neutre'} titre={`${e.detail}${e.texte ? ` Dit : « ${e.texte} ».` : ''}${noteePar(e)}`}>
              {e.etat === 'alerte' ? `${e.libelle} · alerte` : e.etat === 'maintenant' ? `${e.libelle} · maintenant` : e.libelle}
            </Badge>
          </li>
        ))}
        {!dates.length && saisie?.cle !== 'date' ? (
          <li>
            <span className="text-muted-foreground text-xs" title="La date de changement de logiciel, la fin des contrats et leur préavis : une alerte s’ouvre six mois avant.">
              Aucune date notée
            </span>
          </li>
        ) : null}
        {champ('date')}
        {menu('Ajouter une date', true, [
          { id: 'logiciel', texte: 'Changement de logiciel…', faire: () => ouvrir({ cle: 'date', libelle: 'Sage X3 : dans 18 à 24 mois', poser: ajouterDate('logiciel') }) },
          { id: 'contrat', texte: 'Fin d’un contrat…', faire: () => ouvrir({ cle: 'date', libelle: 'Contrat : 31/12/2027, préavis 3 mois', poser: ajouterDate('contrat') }) },
          ...(dates.length
            ? ['sep' as const, ...dates.map((e) => ({ id: `retirer-${e.id || e.libelle}`, texte: `Retirer « ${e.libelle} »`, icone: ic(Trash2), faire: () => ecrire({ calendrier: (retirerDe as any)(profil.calendrier, e.id) }, `« ${e.libelle} » retiré.`) }))]
            : []),
        ])}
      </Rangee>
      <Rangee libelle="Réseau" titre="Qui nous l’a recommandé, à qui il nous a présentés">
        {saisie?.cle === 'reco' ? (
          champ('reco')
        ) : (
          <li>
            {r.par ? (
              personne(r.par, `Recommandé par ${r.par.nom}`, `Nous l’a recommandé : ${r.par.nom} (${r.par.source}).${noteePar(r.par)}`)
            ) : (
              <span className="text-muted-foreground text-xs" title="Qui nous l’a recommandé : pas encore noté.">
                Recommandé par ?
              </span>
            )}
          </li>
        )}
        {r.presentes.map((x: any) => (
          <li key={x.id || x.client_id || x.nom}>{personne(x, `A présenté ${x.nom}`, `Nous a présentés à ${x.nom} (${x.source}).${noteePar(x)}`)}</li>
        ))}
        {champ('presente')}
        {menu('Noter une recommandation', true, [
          { id: 'reco', texte: r.par ? 'Changer « recommandé par »…' : 'Recommandé par…', faire: () => ouvrir({ cle: 'reco', libelle: 'Qui nous l’a recommandé', valeur: profil?.recommande_par?.nom || '', poser: poserReco }) },
          { id: 'presente', texte: 'Nous a présentés à…', faire: () => ouvrir({ cle: 'presente', libelle: 'À qui il nous a présentés', poser: ajouterPresente }) },
          ...((profil?.presentes || []).length
            ? [
                'sep' as const,
                ...(profil.presentes as any[]).map((x) => ({ id: `retirer-${x.id || x.nom}`, texte: `Retirer « ${x.nom} »`, icone: ic(Trash2), faire: () => ecrire({ presentes: (retirerDe as any)(profil.presentes, x.id) }, `« ${x.nom} » retiré.`) })),
              ]
            : []),
        ])}
      </Rangee>
    </>
  );
}

/* ═════════ la colonne des détails (l'ancien volet, ⌘ I) : propriétés, avancement, rendez-vous, activité ═════════
   Sur « Le point », elle reste une colonne ; sur l'Aperçu, ses cartes vont dans les sections Propriétés, Avancement et
   Échanges. */
function Volet({ client, dossier, ici, rdv, suivi }: { client: any; dossier: any; ici: any; rdv: any[]; suivi: any[] }) {
  const sur = ici && etapeParCle(ici.cle);
  return (
    <aside id="fiche-details" aria-label="Détails du client" className="flex min-w-0 flex-col gap-4">
      <CarteProprietes client={client} ici={ici} />
      <CarteAvancement dossier={dossier} n={sur ? sur.n : 0} rdv={rdv} />
      <CarteRendezVous client={client} rdv={rdv} />
      <CarteActivite client={client} suivi={suivi} />
    </aside>
  );
}

function CarteProprietes({ client, ici }: { client: any; ici: any }) {
  const etat: any = useEtat();
  const ui: any = useInterface();
  const [ouvert, setOuvert] = useState(true);
  const sur = ici && etapeParCle(ici.cle);
  const p = priorite(client);
  const groupes = groupesDuClient(client.id, etat.groupes, etat.societes);
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>Propriétés</CarteTitre>
        <Replier ouvert={ouvert} basculer={() => setOuvert((o) => !o)} nom="les propriétés" />
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="flex flex-col gap-3 px-2">
          <dl className={TABLEAU}>
            <Propriete libelle="Statut">
              <Badge couleur={TEINTE_STATUT[client.statut] || 'neutre'}>{libelleStatut(client.statut)}</Badge>
            </Propriete>
            <Propriete libelle="Priorité" titre={p.texte}>
              {p.n ? <Badge couleur={TEINTE_PRIORITE[p.n]}>{NOM_PRIORITE[p.n]}</Badge> : <span className="text-muted-foreground">Aucune urgence</span>}
            </Propriete>
            <Propriete libelle="Étape" vide={!sur}>
              <span className="truncate">{sur ? `${sur.n} sur ${TOTAL} · ${sur.libelle}` : 'Hors parcours'}</span>
            </Propriete>
            <Propriete libelle="Contact" vide={!client.contact}>
              {client.contact ? <Avatar nom={client.contact} className="size-5" /> : null}
              <span className="truncate">{client.contact || 'À renseigner'}</span>
            </Propriete>
            <Propriete libelle="Téléphone" vide={!client.telephone}>
              {client.telephone ? (
                <a href={`tel:${String(client.telephone).replace(/[^\d+]/g, '')}`} className="truncate underline-offset-4 hover:underline">
                  {client.telephone}
                </a>
              ) : (
                '—'
              )}
            </Propriete>
            <Propriete libelle="E-mail" vide={!client.email}>
              {client.email ? (
                <a href={`mailto:${client.email}`} className="truncate underline-offset-4 hover:underline">
                  {client.email}
                </a>
              ) : (
                '—'
              )}
            </Propriete>
            <Propriete libelle="Suivi par" vide={!client.suivi_par}>
              {client.suivi_par ? <Avatar nom={client.suivi_par} className="size-5" /> : null}
              <span className="truncate">{client.suivi_par || '—'}</span>
            </Propriete>
            <Propriete libelle="Secteur" vide={!client.secteur}>
              <span className="truncate">{client.secteur || '—'}</span>
            </Propriete>
            <Propriete libelle="Territoire" vide={!client.territoire}>
              <span className="truncate">{client.territoire || '—'}</span>
            </Propriete>
            <Propriete libelle="Porteur" vide={!client.porteur}>
              <span className="truncate">{client.porteur || '—'}</span>
            </Propriete>
            <Propriete libelle="Source" vide={!client.source}>
              <span className="truncate">{client.source || '—'}</span>
            </Propriete>
            {groupes.length ? (
              <Propriete libelle="Groupe">
                <span className="truncate">
                  {groupes.map(({ groupe }: any, i: number) => (
                    <span key={groupe.id}>
                      {i > 0 ? ' · ' : ''}
                      <Link href={`/groupes/${groupe.id}`} className="underline-offset-4 hover:underline">
                        {groupe.nom}
                      </Link>
                    </span>
                  ))}
                </span>
              </Propriete>
            ) : null}
            <Propriete libelle="Créée le" vide={!client.cree_le}>
              {client.cree_le ? jourCourt(client.cree_le) : '—'}
            </Propriete>
          </dl>
          <Bouton variante="outline" taille="sm" className="mx-2 mb-2 self-start" onClick={() => ui.modifierClient(client)}>
            <Pencil aria-hidden="true" data-icon="inline-start" />
            Modifier la fiche
          </Bouton>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

type Vue = 'etapes' | 'documents' | 'rdv';
function CarteAvancement({ dossier, n, rdv }: { dossier: any; n: number; rdv: any[] }) {
  const [ouvert, setOuvert] = useState(true);
  const [vue, setVue] = useState<Vue>('etapes');
  const maintenant = new Date();
  const aVenir = rdv.filter((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const etats = ETAPES_PARCOURS.map((e: any) => etatEtape(e, n, dossier));
  const comptes: { cle: string; icone: ReactNode; libelle: string; n: number }[] =
    vue === 'etapes'
      ? [
          { cle: 'fait', icone: <CircleCheck aria-hidden="true" className="size-4 text-emerald-500" />, libelle: 'Faites', n: etats.filter((x: string) => x === 'fait').length },
          { cle: 'ici', icone: <CircleDot aria-hidden="true" className="size-4 text-amber-500" />, libelle: 'En cours', n: etats.filter((x: string) => x === 'ici').length },
          { cle: 'verrou', icone: <Circle aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'À venir', n: etats.filter((x: string) => x === 'verrou').length },
        ]
      : vue === 'documents'
        ? [
            { cle: 'audits', icone: <FileText aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: "Fiches d'audit", n: dossier.audits.length },
            { cle: 'cr', icone: <ClipboardList aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'Comptes rendus', n: dossier.comptesRendus.length },
            { cle: 'rep', icone: <ListChecks aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'Réponses', n: dossier.reponses.length },
            { cle: 'prop', icone: <Signature aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'Propositions', n: dossier.propositions.length },
            { cle: 'postes', icone: <Briefcase aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'Fiches poste', n: dossier.fichesPoste.length },
          ]
        : [
            { cle: 'avenir', icone: <Calendar aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'À venir', n: aVenir.length },
            { cle: 'passes', icone: <CircleCheck aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'Passés', n: rdv.filter((r) => new Date(r.debut) < maintenant).length },
            { cle: 'annules', icone: <CircleX aria-hidden="true" className="size-4 text-muted-foreground" />, libelle: 'Annulés', n: rdv.filter((r) => r.annule_le).length },
          ];
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>Avancement</CarteTitre>
        <Replier ouvert={ouvert} basculer={() => setOuvert((o) => !o)} nom="l'avancement" />
      </CarteEntete>
      {ouvert ? (
        <CarteContenu>
          <div data-slot="tabs" data-orientation="horizontal" className="cn-tabs group/tabs flex data-horizontal:flex-col gap-3">
            <div role="tablist" aria-label="Compter par" data-slot="tabs-list" data-variant="line" data-orientation="horizontal" className={cx(ONGLETS, 'h-10 w-full gap-1 border-b bg-transparent')}>
              {(
                [
                  ['etapes', 'Étapes'],
                  ['documents', 'Documents'],
                  ['rdv', 'Rendez-vous'],
                ] as const
              ).map(([cle, libelle]) => (
                <button key={cle} type="button" role="tab" aria-selected={vue === cle} data-state={vue === cle ? 'active' : 'inactive'} data-slot="tabs-trigger" className={ONGLET_LIGNE} onClick={() => setVue(cle)}>
                  {libelle}
                </button>
              ))}
            </div>
            <ul role="tabpanel" className="flex flex-col">
              {comptes.map((x) => (
                <li key={x.cle} className="flex items-center gap-2 border-b py-2 text-sm last:border-b-0">
                  {x.icone}
                  <span className="flex-1">{x.libelle}</span>
                  <span className="font-medium tabular-nums">{x.n}</span>
                </li>
              ))}
            </ul>
          </div>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

function CarteRendezVous({ client, rdv }: { client: any; rdv: any[] }) {
  const ui: any = useInterface();
  const [ouvert, setOuvert] = useState(true);
  const base = `/clients/${client.id}`;
  const maintenant = new Date();
  const aVenir = rdv.filter((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).slice(-3).reverse();
  const vide = (t: string) => <p className="px-2 pb-2 text-muted-foreground text-sm">{t}</p>;
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>Rendez-vous</CarteTitre>
        <div className="flex items-center gap-1">
          <VoirTout href={`${base}?onglet=rendez-vous`}>Tout voir</VoirTout>
          <Replier ouvert={ouvert} basculer={() => setOuvert((o) => !o)} nom="les rendez-vous" />
        </div>
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="px-2">
          {[...aVenir, ...passes].length ? (
            <ul className={TABLEAU}>
              {[...aVenir, ...passes].map((r: any) => {
                const Icone = r.annule_le ? CircleX : new Date(r.debut) >= maintenant ? Calendar : CircleCheck;
                return (
                  <li key={r.id} className={TABLEAU_RANGEE}>
                    <button type="button" className="flex w-full cursor-pointer items-center gap-3 px-3 py-2.5 text-left text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" onClick={() => ui.ouvrirRdv?.(r)} title={quand(r.debut)}>
                      <Icone aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate font-medium">{r.titre}</span>
                      <span className="shrink-0 text-muted-foreground text-xs">{quand(r.debut)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            vide("Aucun rendez-vous pour l'instant.")
          )}
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

function CarteActivite({ client, suivi }: { client: any; suivi: any[] }) {
  const [ouvert, setOuvert] = useState(true);
  const base = `/clients/${client.id}`;
  const vide = (t: string) => <p className="px-2 pb-2 text-muted-foreground text-sm">{t}</p>;
  return (
    <Carte>
      <CarteEntete>
        <CarteTitre>Activité</CarteTitre>
        <div className="flex items-center gap-1">
          <VoirTout href={`${base}?onglet=suivi`}>Tout voir</VoirTout>
          <Replier ouvert={ouvert} basculer={() => setOuvert((o) => !o)} nom="l'activité" />
        </div>
      </CarteEntete>
      {ouvert ? (
        <CarteContenu className="px-2">
          {suivi.length ? (
            <ul className={TABLEAU}>
              {suivi.slice(0, 5).map((f: any) => {
                const type = (TYPES_SUIVI as any)[f.type] || (TYPES_SUIVI as any).note;
                const Icone = f.type === 'appel' ? Phone : f.type === 'action' ? Circle : f.type === 'statut' ? Flag : MessageSquare;
                return (
                  <li key={f.id} className={cx(TABLEAU_RANGEE, 'flex items-start gap-3 px-3 py-2.5 text-sm')}>
                    <Icone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span className="min-w-0 flex-1">
                      <span className="font-medium">{f.auteur || type.nom}</span>{' '}
                      <span className="text-muted-foreground">
                        {f.type === 'statut' ? texteStatut(f) : f.contenu || type.nom}
                      </span>
                      <span className="text-muted-foreground text-xs" title={quand(f.date_le)}>{` · ${ecart(f.date_le)}`}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            vide("Aucune note ni aucun appel pour l'instant.")
          )}
        </CarteContenu>
      ) : null}
    </Carte>
  );
}
