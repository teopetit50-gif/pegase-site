// 12/12/2026 : la coquille prend le dessin d'efferd (dashboard-12, shadcn « nova ») : une seule barre latérale de 256 px
// (repliable en icônes, 64 px), le panneau principal arrondi, l'en-tête « titre + Assistant | ▾ ». Toutes les fonctions
// d'avant restent, à leur nouvelle place (docs/app-equipe/refonte-efferd/INVENTAIRE-2026-12-12.md, § 2).
// Avant : la fenêtre d'Omega Équipe dans la coquille d'espace2 (05/12/2026, validé par Teo : « déploie en app le dashboard
// et remplace après »). Le balisage, les classes et le comportement sont ceux de components/espace2/Coquille.tsx
// (pegase-site, version du 29/10/2026) : rail d'icônes de 48 px qui s'ouvre au survol, volet de 256 px avec les pages
// de la section, barre du haut avec la portée à gauche, le titre au centre, Rechercher, Nouveau… et Assistant à droite.
// Ce qui change : les sections et les pages sont celles de l'app (src/v2/navigation.tsx), les données viennent du
// dépôt de l'app, et ce que l'ancienne coquille faisait (pont de Claude, fenêtres de dialogue, Google, WhatsApp,
// flèches de l'historique) est repris tel quel.
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type Provider, type ReactNode, type RefObject } from 'react';
import { ArrowRight, Bell, CalendarPlus, Check, ChevronDown, ChevronsUpDown, CircleHelp, LayoutGrid, Link2, Lock, LogOut, MessageCircle, Moon, PanelLeft, Plus, RefreshCw, Search, Sparkles, Sun, Unlink, UserPlus } from 'lucide-react';
import { BookOpen, Building2, CalendarDays, CalendarRange, ClipboardCheck, Compass, Euro, FileText, Gauge, Home, Layers, ListChecks, Mail, Network, PenLine, Repeat, Route as IconeParcours, Settings, TrendingUp, Users } from 'lucide-react';
import { createPortal } from 'react-dom';
import { Button, Dialog, DialogTrigger, Modal, ModalOverlay, Popover, RouterProvider } from 'react-aria-components';
import Link, { naviguer, versAncre } from './lien';
import { ItemMenu, MenuDeroulant, SectionMenu, SeparateurMenu } from './espace2/ui';
import { useCalme } from './espace2/mouvement';
import { PastilleGlissante, TitreQuiMonte, useEntreePage } from './efferd/glisse';
import { useTheme } from './theme';
import Palette from './Palette';
import { MODULES_A_VENIR, SECTIONS_METHODE, reglages, sectionClient, sectionDe, sections, titreDe, type Section } from './navigation';
import logoBlanc from './logo-pegase-blanc.png';
import logoNoir from './logo-pegase.png';
import { Confirmation, FournisseurInterface as FournisseurJs, Messages, dire, tenter } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { avancer, reculer, useRoute } from '../lib/route.js';
import { aujourdHui } from '../lib/dates.js';
import { NATIF, ouvrirClaude } from '../lib/natif.js';
import { brancherInterface } from '../pont/pont.js';
import { dossiers, etapeDuClient, etapesDeTous } from '../lib/parcours.js';
import { comptesRendusAFaire } from '../lib/compte-rendu.js';
import { finMission, lireMission } from '../lib/missions-audit.js';
// 05/12 : les relances sont l'« À faire » de Daliro (./daliro/RelancesEquipe.tsx) ; la vue « valider » d'Aujourdhui.jsx et
// Relances de Parcours.jsx restent, inutilisées. 07/12 : la page « À valider » (./pages/ValidationsEquipe.tsx) n'est plus
// montée : sa file et sa carte servent « Actions à faire » de la Vue d'ensemble (./daliro/JourneeAccueil.tsx).
// 13/12 : la liste des clients est refaite sur la carte et le tableau de la référence (./efferd/pages/Clients.tsx), avec
// toute la logique de l'annuaire de Daliro (./daliro/ListeClients.tsx, qui reste, inutilisé, comme src/ecrans/Clients.jsx).
import { AccueilEfferd } from './efferd/pages/Accueil';
import { ClientsEfferd } from './efferd/pages/Clients';
// 13/12 : l'agenda et le planning de l'équipe, sur les composants de la référence (./efferd/pages/Agenda.tsx, Planning.tsx)
import { AgendaEfferd } from './efferd/pages/Agenda';
import { PlanningEquipeEfferd } from './efferd/pages/Planning';
import { RelancesEfferd } from './efferd/pages/Relances';
import { MailEfferd } from './efferd/pages/Mail';
import { WhatsAppEfferd } from './efferd/pages/WhatsApp';
import { ActiviteEfferd } from './efferd/pages/Activite';
import { GroupesEfferd } from './efferd/pages/Groupes';
import { FicheGroupeEfferd, type RouteGroupe } from './efferd/pages/FicheGroupe';
import { AuditsEfferd } from './efferd/pages/Audits';
import { RenfortsEfferd } from './efferd/pages/Renforts';
import { FicheRenfortEfferd } from './efferd/pages/FicheRenfort';
import { MembresEfferd } from './efferd/pages/Membres';
import { DocumentsEfferd } from './efferd/pages/Documents';
import { TerrainEfferd } from './efferd/pages/Terrain';
import { ChiffresEfferd } from './efferd/pages/Chiffres';
import { SkillsEfferd } from './efferd/pages/Skills';
import { SocleEfferd } from './efferd/pages/Socle'; // lot 3 : le registre du socle
import { EtapeEfferd } from './efferd/pages/Etape'; // la feuille garde le dessin Bleu nuit des documents d'Omega
import { Fiche } from '../ecrans/Fiche.jsx';
import { documentsRanges, partiesDuDocument } from '../lib/document-bleu-nuit.js';
import type { RouteMail } from './teo/MailsEquipe';
import { compteRelances } from '../ecrans/Parcours.jsx';
import { DialogueClient, DialogueGoogle, DialogueRdv } from '../ecrans/Dialogues.jsx';
import { delier, relier, useGoogle } from '../google/lien.js';
import { oublierWhatsApp, rechargerWhatsApp, useWhatsApp } from '../whatsapp/lien.js';

const coche = (oui: boolean) => (oui ? <Check width={16} height={16} aria-label="choisi" /> : null);
const I = { width: 16, height: 16, strokeWidth: 1.6, 'aria-hidden': true } as const;

/* Le dépôt, la route et les lignes de la base (useDepot, useRoute, useEtat) arrivent de src/donnees et de src/lib, écrits
   en JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que la coquille lit, pas plus. */
type Depot = { recharger: () => Promise<unknown>; deconnexion: () => unknown };
type Route = Parameters<typeof sectionDe>[0]; // la route telle que ./navigation la reçoit : ses champs dépendent de l'écran, chaque page nomme ceux qu'elle lit
type LigneClient = { id: string; nom: string; maj_le?: string | null; prochaine_action?: string | null; prochaine_action_le?: string | null; suivi_par?: string | null };
type LigneRdv = { id: string; google?: boolean }; // un rendez-vous de l'app, ou un événement de Google Agenda (google)
type LigneTache = { fait_le?: string | null; supprime_le?: string | null };
type LigneMission = { client_id?: string | null; debut?: string | null; supprime_le?: string | null };
type LigneTranscription = { client_id: string; supprime_le?: string | null };

/* Ce qu'un écran demande avant une suppression, la fenêtre ouverte par-dessus l'écran, et ce que la coquille prête
   aux écrans (useInterface). */
type DemandeConfirmation = { titre: string; texte: string; libelle?: string; danger?: boolean; fait?: string; faire: () => unknown; surRefus?: () => void };
type DemandeDuPont = { titre: string; texte: string; supprimer: () => unknown };
type Dialogue =
  | { sorte: 'rdv'; rdv?: LigneRdv; brouillon?: object }
  | { sorte: 'google'; evenement: LigneRdv }
  | { sorte: 'client'; client?: LigneClient }
  | ({ sorte: 'confirmer' } & DemandeConfirmation);
type Interface = {
  ouvrirRdv: (rdv: LigneRdv) => void;
  nouveauRdv: (brouillon?: object) => void;
  nouveauClient: () => void;
  modifierClient: (client: LigneClient) => void;
  ouvrirRecherche: () => void;
  confirmer: (demande: DemandeConfirmation) => void;
};
/* Communs.jsx crée ce contexte avec null, en JavaScript : TypeScript n'y accepterait que null. Ce que la coquille y pose
   est décrit ci-dessus. */
const FournisseurInterface = FournisseurJs as Provider<Interface | null>;

const initiales = (nom = '') =>
  nom
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m.charAt(0).toUpperCase())
    .join('') || '?';

/** Un menu, une fenêtre ou la palette est-il ouvert par-dessus l'écran ? (WhatsApp cache alors sa vue du Mac.) */
function useCouvert() {
  const [couvert, setCouvert] = useState(false);
  useEffect(() => {
    const voir = () => setCouvert(!!document.querySelector('.v2-popover, .v2-voile, .v2-modale'));
    const obs = new MutationObserver(voir);
    obs.observe(document.body, { childList: true, subtree: false });
    return () => obs.disconnect();
  }, []);
  return couvert;
}

export function Coquille() {
  const depot: Depot = useDepot()!; // src/main.jsx pose toujours le dépôt au-dessus de la coquille (FournisseurDepot)
  const etat = useEtat();
  const route: Route = useRoute()!; // src/lib/route.js rend toujours une route (son type JavaScript dit null : la valeur de départ de sa mémoire)
  const google = useGoogle();
  const wa = useWhatsApp();
  const [palette, setPalette] = useState(false);
  const [tiroir, setTiroir] = useState(false);
  const [replie, basculerBarre] = useBarreRepliee();
  const [dialogue, setDialogue] = useState<Dialogue | null>(null);
  const couvert = useCouvert();

  const fermerDialogue = useCallback(() => setDialogue(null), []);
  const interfaceEcrans = useMemo<Interface>(
    () => ({
      ouvrirRdv: (rdv) => setDialogue(rdv.google ? { sorte: 'google', evenement: rdv } : { sorte: 'rdv', rdv }),
      nouveauRdv: (brouillon = {}) => setDialogue({ sorte: 'rdv', brouillon }),
      nouveauClient: () => setDialogue({ sorte: 'client' }),
      modifierClient: (client) => setDialogue({ sorte: 'client', client }),
      ouvrirRecherche: () => setPalette(true),
      /** Demande un oui avant une suppression, puis l'exécute. */
      confirmer: (demande) => setDialogue({ sorte: 'confirmer', ...demande }),
    }),
    [],
  );

  // Le pont de Claude se sert de cette fenêtre : savoir si elle est libre, y demander un oui avant de supprimer.
  const occupe = useRef(false);
  useEffect(() => {
    occupe.current = !!dialogue || palette || couvert;
  });
  useEffect(
    () =>
      brancherInterface({
        libre: () => !occupe.current,
        confirmer: ({ titre, texte, supprimer }: DemandeDuPont) =>
          new Promise((repondre, echouer) => {
            setDialogue({
              sorte: 'confirmer',
              titre,
              texte,
              faire: async () => {
                try {
                  await supprimer();
                  repondre(true);
                } catch (e) {
                  echouer(e);
                  throw e;
                }
              },
              surRefus: () => repondre(false),
            });
          }),
      }),
    [],
  );

  /* ⌘K / Ctrl+K partout ; F hors des champs de saisie (comme espace2) */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((v) => !v);
        return;
      }
      /* 19/12/2026 : les flèches ont quitté la barre du haut (le reel n'en a pas) ; ⌘[ et ⌘] les remplacent */
      if ((e.metaKey || e.ctrlKey) && (e.key === '[' || e.key === ']')) {
        e.preventDefault();
        if (e.key === '[') reculer();
        else avancer();
        return;
      }
      const cible = e.target as HTMLElement | null;
      const saisie = cible && (cible.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(cible.tagName));
      if (!saisie && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'f' && !document.querySelector('.v2-voile, .eq-dialogue, [role=dialog]')) {
        e.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, []);

  /* le tiroir se referme à la navigation */
  const cle = `${route.ecran}|${route.id ?? ''}|${route.onglet ?? ''}|${route.cle ?? ''}`;
  const [cleVue, setCleVue] = useState(cle);
  if (cleVue !== cle) {
    setCleVue(cle);
    setTiroir(false);
  }
  /* 19/12/2026 : les cartes de la page montent en fondu à chaque changement de page (fluidité de Crestly) */
  const contenuRef = useRef<HTMLElement>(null);
  useEntreePage(contenuRef, cle);

  const actions = {
    actualiser: () => tenter(() => depot.recharger(), 'Données à jour'),
    deconnecter: () => depot.deconnexion(),
    relierGoogle: () => tenter(() => relier(etat.compte?.email)),
    delierGoogle: () =>
      setDialogue({
        sorte: 'confirmer',
        titre: 'Délier Google ?',
        texte: `L'app ne lira plus l'agenda ni la boîte mail de ${google.compte || 'ce compte'}, et l'accord est retiré chez Google. Rien n'est supprimé : vos événements et vos messages restent dans Google, vos rendez-vous restent dans l'app.`,
        libelle: 'Délier',
        fait: 'Google est délié',
        faire: delier,
      }),
    oublierWhatsApp: () =>
      setDialogue({
        sorte: 'confirmer',
        titre: 'Oublier WhatsApp sur ce Mac ?',
        texte:
          "La session WhatsApp de cette app est effacée de ce Mac : il faudra scanner de nouveau le QR code pour s'en servir ici. Vos conversations restent dans WhatsApp. Sur votre téléphone, cet appareil reste dans « Appareils connectés » tant que vous ne l'y retirez pas.",
        libelle: 'Oublier',
        fait: 'WhatsApp est oublié sur ce Mac',
        faire: oublierWhatsApp,
      }),
  };

  const pages = pagesDeSection(route, etat.documentsOmega);
  /* avec des onglets, l'en-tête nomme la section et l'onglet allumé nomme la page */
  const titre = pages ? pages.titre : titreDe(route, etat);

  return (
    <FournisseurInterface value={interfaceEcrans}>
      <RouterProvider navigate={(href: string) => naviguer(href)} useHref={(href: string) => versAncre(href)}>
        {/* 12/12/2026 : la coquille d'efferd (dashboard-12) : barre latérale de 256 px repliable en icônes, panneau principal
            arrondi, en-tête avec le titre et le groupe « Assistant | ▾ » ; sous 768 px, en-tête collant et barre en feuille */}
        <div className={`v2 oc eq-v2 ef-coquille${NATIF ? ' eq-natif' : ''}`}>
          <button type="button" className="v2-evitement" onClick={() => document.getElementById('contenu')?.focus()}>
            Aller au contenu
          </button>
          <div className="ef-app" data-barre={replie ? 'repliee' : 'ouverte'}>
            <aside className="ef-barre" aria-label="Navigation d'Omega Équipe">
              <BarreLaterale route={route} actions={actions} replie={replie} basculer={basculerBarre} rechercher={() => setPalette(true)} />
            </aside>
            <div className="ef-inset">
              <header className="ef-entete-mobile">
                <Link href="/" className="ef-btn ef-btn--fantome ef-btn--icone" aria-label="Omega : vue d'ensemble">
                  <LogoOmega />
                </Link>
                <span className="ef-entete-mobile-titre">{titre}</span>
                <button type="button" className="ef-btn ef-btn--fantome ef-btn--icone" aria-label="Ouvrir la navigation" onClick={() => setTiroir(true)}>
                  <PanelLeft {...I} />
                </button>
              </header>
              {/* 19/12/2026 (design « verre bleu », reel montré par Teo) : la barre du haut posée sur le bleu, puis le panneau
                  clair arrondi qui porte l'en-tête de la page, ses onglets et l'écran (./efferd/verre.css) */}
              <BarreHaut route={route} actions={actions} rechercher={() => setPalette(true)} />
              <div className="vr-panneau">
              <header className="ef-entete">
                <div className="ef-entete-gauche">
                  {/* le titre visible ; chaque écran garde son propre en-tête. Les flèches de l'historique sont dans la barre du haut. */}
                  <p className="ef-titre">{typeof titre === 'string' ? <TitreQuiMonte key={titre} texte={titre} /> : titre}</p>
                </div>
                <div className="ef-entete-droite">
                  <button type="button" className="ef-btn ef-btn--contour ef-btn--icone ef-seul-mobile" onClick={() => setPalette(true)} aria-keyshortcuts="F Meta+K Control+K" aria-label="Rechercher">
                    <Search {...I} />
                  </button>
                  <div className="ef-groupe-boutons" role="group" aria-label="Assistant et création">
                    <Assistant />
                    <MenuDeroulant
                      etiquette="Nouveau : un client, un rendez-vous ou une note"
                      classe="ef-btn vr-nouveau"
                      largeur={224}
                      declencheur={
                        <>
                          <Plus {...I} /> Nouveau <ChevronDown {...I} />
                        </>
                      }
                    >
                      <SectionMenu titre="Nouveau">
                        <ItemMenu id="client" onAction={() => interfaceEcrans.nouveauClient()} icone={<UserPlus {...I} />}>
                          Nouveau client
                        </ItemMenu>
                        <ItemMenu id="rdv" onAction={() => interfaceEcrans.nouveauRdv(route.ecran === 'fiche' ? { client_id: route.id } : {})} icone={<CalendarPlus {...I} />}>
                          Nouveau rendez-vous
                        </ItemMenu>
                        {route.ecran === 'fiche' ? (
                          <ItemMenu id="note" href={`/clients/${route.id}?onglet=suivi`} icone={<MessageCircle {...I} />}>
                            Noter dans le suivi
                          </ItemMenu>
                        ) : null}
                      </SectionMenu>
                    </MenuDeroulant>
                  </div>
                </div>
              </header>
              {pages ? (
                <nav className="ef-onglets-section" aria-label={`Pages de la section ${pages.titre}`}>
                  <PastilleGlissante cle={cle} selecteur=".ef-onglet-section[data-actif]" classe="vr-glisse vr-glisse--onglet" />
                  {pages.liens.map((l) => (
                    <Link key={l.href} href={l.href} className="ef-onglet-section" data-actif={l.actif ? '' : undefined} aria-current={l.actif ? 'page' : undefined}>
                      {l.libelle}
                    </Link>
                  ))}
                </nav>
              ) : null}
              <main ref={contenuRef} id="contenu" tabIndex={-1} className="ef-contenu" style={{ outline: 'none' }}>
                {/* les pages refaites sur le balisage de la référence (13/12/2026) : hors de l'ancienne racine .sx */}
                {route.ecran === 'aujourdhui' ? (
                  <AccueilEfferd />
                ) : route.ecran === 'clients' ? (
                  <ClientsEfferd route={route} />
                ) : route.ecran === 'agenda' ? (
                  <AgendaEfferd />
                ) : route.ecran === 'equipe-planning' ? (
                  <PlanningEquipeEfferd route={route} />
                ) : route.ecran === 'relances' ? (
                  <RelancesEfferd />
                ) : route.ecran === 'mail' ? (
                  <MailEfferd route={route as RouteMail} />
                ) : route.ecran === 'whatsapp' ? (
                  <WhatsAppEfferd couvert={!!dialogue || palette || couvert} />
                ) : route.ecran === 'activite' ? (
                  <ActiviteEfferd />
                ) : route.ecran === 'groupes' ? (
                  <GroupesEfferd />
                ) : route.ecran === 'groupe' ? (
                  <FicheGroupeEfferd route={route as RouteGroupe} />
                ) : route.ecran === 'audits' ? (
                  <AuditsEfferd />
                ) : route.ecran === 'equipe' ? (
                  <RenfortsEfferd />
                ) : route.ecran === 'equipe-renfort' ? (
                  <FicheRenfortEfferd id={route.id} />
                ) : route.ecran === 'equipe-membres' ? (
                  <MembresEfferd />
                ) : route.ecran === 'documents' ? (
                  <DocumentsEfferd cle={route.cle} partie={route.partie} vue={route.vue} groupe={route.groupe} ligne={route.ligne} />
                ) : route.ecran === 'terrain' ? (
                  <TerrainEfferd page={route.page} />
                ) : route.ecran === 'chiffres' ? (
                  <ChiffresEfferd vue={route.vue} />
                ) : route.ecran === 'skills' ? (
                  <SkillsEfferd nom={route.nom} />
                ) : route.ecran === 'socle' ? (
                  <SocleEfferd vue={route.vue} onglet={route.onglet} id={route.id} />
                ) : route.ecran === 'etape' ? (
                  <EtapeEfferd route={route} />
                ) : route.ecran === 'fiche' ? (
                  <Fiche route={route} />
                ) : null}
              </main>
              </div>
            </div>
          </div>

          {/* sous 768 px : la barre latérale s'ouvre en feuille depuis la gauche (288 px), comme le Sheet d'efferd */}
          <ModalOverlay isOpen={tiroir} onOpenChange={setTiroir} isDismissable className="v2-jetons v2-voile v2-voile--tiroir ef-voile">
            <Modal className="v2-tiroir ef-feuille">
              <Dialog className="v2-modale-dialogue ef-barre ef-barre--feuille" aria-label="Navigation d'Omega Équipe">
                <BarreLaterale route={route} actions={actions} rechercher={() => setPalette(true)} fermer={() => setTiroir(false)} />
              </Dialog>
            </Modal>
          </ModalOverlay>
          <Palette ouverte={palette} changer={setPalette} />

          <div className="sx eq-dialogues">
            {dialogue?.sorte === 'rdv' && <DialogueRdv rdv={dialogue.rdv} brouillon={dialogue.brouillon} fermer={fermerDialogue} />}
            {dialogue?.sorte === 'google' && <DialogueGoogle evenement={dialogue.evenement} fermer={fermerDialogue} />}
            {dialogue?.sorte === 'client' && <DialogueClient client={dialogue.client} fermer={fermerDialogue} />}
            {dialogue?.sorte === 'confirmer' && (
              <Confirmation
                titre={dialogue.titre}
                texte={dialogue.texte}
                libelle={dialogue.libelle}
                danger={dialogue.danger}
                surNon={() => {
                  dialogue.surRefus?.();
                  fermerDialogue();
                }}
                surOui={async () => {
                  const faire = dialogue.faire;
                  fermerDialogue();
                  if (await tenter(faire)) dire(dialogue.fait || 'Mis à la corbeille');
                }}
              />
            )}
            <Messages />
          </div>
        </div>
      </RouterProvider>
    </FournisseurInterface>
  );
}

/** La barre latérale repliée en icônes (le bouton du haut, comme « Toggle Sidebar » d'efferd), retenue sur ce Mac. */
const CLE_BARRE = 'omega-equipe.barre';
function useBarreRepliee(): [boolean, () => void] {
  const [replie, setReplie] = useState(() => {
    try {
      return localStorage.getItem(CLE_BARRE) === 'repliee';
    } catch {
      return false;
    }
  });
  const basculer = useCallback(() => {
    setReplie((v) => {
      try {
        localStorage.setItem(CLE_BARRE, v ? 'ouverte' : 'repliee');
      } catch {
        /* stockage refusé : le choix vaut pour la visite */
      }
      return !v;
    });
  }, []);
  return [replie, basculer];
}

function LogoOmega() {
  return (
    <span className="v2-marque-omega" aria-hidden="true">
      <img src={logoBlanc} alt="" width={20} height={20} className="oc-logo-sombre" />
      <img src={logoNoir} alt="" width={20} height={20} className="oc-logo-clair" />
    </span>
  );
}

/* La portée, en haut de la barre (le sélecteur d'équipe des barres shadcn, au dessin du bouton du compte) : l'équipe
   entière, ou le client ouvert. Le menu donne les deux modules de l'app, les modules d'espace2 encore sous cadenas, et
   les clients les plus récemment modifiés. */
function Portee({ client, etat, detail, marque, actualiser }: { client?: LigneClient | null; etat: { clients: LigneClient[] }; detail?: string; marque?: ReactNode; actualiser?: () => void }) {
  const recents = [...etat.clients].sort((a, b) => String(b.maj_le || '').localeCompare(String(a.maj_le || ''))).slice(0, 6);
  return (
    <MenuDeroulant
      etiquette={`Omega, ${client ? client.nom : 'toute l’équipe'}. Changer de portée`}
      classe={marque ? 'vr-marque-bouton' : 'ef-menu-bouton ef-menu-bouton--lg ef-portee'}
      placement="bottom start"
      largeur={256}
      declencheur={
        marque ? (
          marque
        ) : (
        <>
          <span className="ef-avatar ef-avatar--carre" aria-hidden="true">
            {client ? initiales(client.nom) : <LayoutGrid {...I} />}
          </span>
          <span className="ef-portee-textes">
            <span className="ef-portee-nom">{client ? client.nom : 'Toute l’équipe'}</span>
            <span className="ef-portee-detail">{client ? detail || 'Fiche client' : 'Omega Équipe'}</span>
          </span>
          <ChevronsUpDown className="ef-chevrons" width={16} height={16} aria-hidden="true" />
        </>
        )
      }
    >
      <ItemMenu id="equipe" href="/" textValue="Toute l’équipe" icone={<LayoutGrid {...I} />} suffixe={coche(!client)}>
        Toute l’équipe
      </ItemMenu>
      <SeparateurMenu />
      <SectionMenu titre="Modules">
        {SECTIONS_METHODE.map((m) => (
          <ItemMenu key={m.cle} id={m.cle} href={m.href} textValue={m.nom} icone={<m.icone {...I} />}>
            {m.nom} <span className="v2-gris">· {m.libelle}</span>
          </ItemMenu>
        ))}
        {MODULES_A_VENIR.map((m) => (
          <ItemMenu key={m.cle} id={m.cle} isDisabled textValue={`${m.nom} ${m.libelle}, à venir`} icone={<m.icone {...I} />} suffixe={<span className="eq-a-venir"><Lock width={12} height={12} aria-hidden="true" /> à venir</span>}>
            {m.nom} <span className="v2-gris">· {m.libelle}</span>
          </ItemMenu>
        ))}
      </SectionMenu>
      {recents.length ? (
        <>
          <SeparateurMenu />
          <SectionMenu titre="Clients récents">
            {recents.map((c) => (
              <ItemMenu key={c.id} id={`c-${c.id}`} href={`/clients/${c.id}`} textValue={c.nom} icone={<span className="ef-avatar ef-avatar--4">{c.nom.charAt(0).toUpperCase()}</span>} suffixe={coche(c.id === client?.id)}>
                {c.nom}
              </ItemMenu>
            ))}
          </SectionMenu>
        </>
      ) : null}
      {actualiser ? (
        <>
          <SeparateurMenu />
          <SectionMenu>
            <ItemMenu id="actualiser" onAction={actualiser} icone={<RefreshCw {...I} />}>
              Actualiser les données
            </ItemMenu>
          </SectionMenu>
        </>
      ) : null}
    </MenuDeroulant>
  );
}

/* « Assistant » : le bouton « Ask AI » d'efferd. Dans l'app, l'assistant est Claude, relié par le connecteur de la
   fenêtre du Mac. */
function Assistant() {
  return (
    <DialogTrigger>
      <Button className="ef-btn ef-btn--secondaire ef-btn--assistant">
        <Sparkles {...I} /> Assistant
      </Button>
      <Popover placement="bottom end" offset={8} className="v2-jetons v2-popover ef-popover" style={{ width: 340 }}>
        <Dialog className="v2-modale-dialogue eq-assistant" aria-label="Assistant">
          {NATIF ? (
            <>
              <p>
                <strong>Claude est relié à cette app.</strong> Écrivez-lui « cale un rendez-vous avec… jeudi à 10 h » ou « ajoute une note sur… » : l&apos;action apparaît ici, dans l&apos;agenda ou la fiche.
              </p>
              <p className="v2-gris">Une suppression demandée à Claude s&apos;affiche d&apos;abord ici : rien n&apos;est supprimé sans votre oui.</p>
              <button type="button" className="ef-btn ef-btn--primaire" onClick={ouvrirClaude}>
                Ouvrir Claude
              </button>
            </>
          ) : (
            <p>
              <strong>Claude se relie à l&apos;app installée sur le Mac.</strong> Dans cette app, vos demandes à Claude apparaissent dans l&apos;agenda ou la fiche.
            </p>
          )}
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}

/* Les alertes : ce qui est en retard. Lues par la carte du pied de la barre et par la cloche de la barre du haut. */
function useAlertes(): Alerte[] {
  const etat = useEtat();
  const jour = aujourdHui();
  const crAFaire = useMemo(() => comptesRendusAFaire(etat), [etat]);
  return [
    ...crAFaire.filter((x) => x.retard).map((x) => ({ id: `cr-${x.rdv.id}`, texte: `Compte rendu en retard : ${x.client?.nom || x.rdv.titre}`, lien: `/clients/${x.rdv.client_id}?onglet=compte-rendu` })),
    ...etat.clients
      .filter((c: LigneClient) => c.prochaine_action && c.prochaine_action_le && c.prochaine_action_le < jour && c.suivi_par === etat.membre?.nom)
      .map((c: LigneClient) => ({ id: `a-${c.id}`, texte: `${c.nom} : ${c.prochaine_action}`, lien: `/clients/${c.id}` })),
  ];
}

/* La barre du haut du design « verre bleu » (19/12/2026), posée sur le bleu : les flèches de l'historique, la recherche en
   verre, puis la cloche des alertes, l'orbe de l'assistant et le compte (le « James Rowe · Owner » du reel). */
function BarreHaut({ actions, rechercher }: { route: Route; actions: Actions; rechercher: () => void }) {
  const etat = useEtat();
  const google = useGoogle();
  const wa = useWhatsApp();
  const alertes = useAlertes();
  const [theme, changerTheme] = useTheme();
  const nom = etat.membre?.nom || etat.compte?.email || 'Non connecté';
  return (
    <div className="vr-haut">
      <div className="vr-haut-gauche">
        <button type="button" className="vr-recherche" onClick={rechercher} aria-keyshortcuts="F Meta+K Control+K" aria-label="Rechercher">
          <Search {...I} />
          <span className="vr-recherche-texte">Rechercher un client, un rendez-vous, une page…</span>
          <kbd aria-hidden="true">⌘K</kbd>
        </button>
      </div>
      <div className="vr-haut-droite">
        <DialogTrigger>
          <Button className="vr-rond" aria-label={alertes.length ? `Alertes : ${alertes.length}` : 'Alertes : aucune'}>
            <Bell {...I} />
            {alertes.length ? <span className="vr-point" aria-hidden="true" /> : null}
          </Button>
          <Popover placement="bottom end" offset={8} className="v2-jetons v2-popover ef-popover ef-popover--menu" style={{ width: 320 }}>
            <ListeAlertes alertes={alertes} />
          </Popover>
        </DialogTrigger>
        <AssistantOrbe />
        <MenuDeroulant
          etiquette="Menu du compte"
          classe="vr-compte"
          placement="bottom end"
          largeur={240}
          declencheur={
            <>
              <span className="vr-compte-avatar" aria-hidden="true">
                {initiales(etat.membre?.nom)}
              </span>
              <span className="vr-compte-textes">
                <strong>{nom}</strong>
                <small>{etat.membre?.role || 'Associé'}</small>
              </span>
            </>
          }
        >
          <SectionMenu titre="Apparence">
            <ItemMenu id="clair" textValue="Thème clair" onAction={() => changerTheme('clair')} icone={<Sun {...I} />} suffixe={coche(theme === 'clair')}>
              Clair
            </ItemMenu>
            <ItemMenu id="sombre" textValue="Thème sombre" onAction={() => changerTheme('sombre')} icone={<Moon {...I} />} suffixe={coche(theme === 'sombre')}>
              Nuit
            </ItemMenu>
          </SectionMenu>
          <SeparateurMenu />
          <SectionMenu titre="Comptes reliés">
            {google.configure ? (
              google.relie ? (
                <ItemMenu id="delier" textValue="Délier Google" onAction={actions.delierGoogle} icone={<Unlink {...I} />}>
                  {`Délier Google (${google.compte || 'compte relié'})`}
                </ItemMenu>
              ) : (
                <ItemMenu id="relier" textValue="Relier Google" onAction={actions.relierGoogle} icone={<Link2 {...I} />}>
                  Relier Google (agenda et mail)
                </ItemMenu>
              )
            ) : null}
            {wa.disponible ? (
              <ItemMenu id="recharger-wa" textValue="Recharger WhatsApp" onAction={rechargerWhatsApp} icone={<RefreshCw {...I} />}>
                Recharger WhatsApp
              </ItemMenu>
            ) : null}
            {wa.disponible && wa.charge ? (
              <ItemMenu id="oublier-wa" textValue="Oublier WhatsApp sur ce Mac" onAction={actions.oublierWhatsApp} icone={<MessageCircle {...I} />}>
                Oublier WhatsApp sur ce Mac
              </ItemMenu>
            ) : null}
          </SectionMenu>
          <SeparateurMenu />
          <SectionMenu>
            <ItemMenu id="reglages" href="/reglages/skills" textValue="Réglages" icone={<Settings {...I} />}>
              Réglages
            </ItemMenu>
            <ItemMenu id="actualiser" onAction={actions.actualiser} icone={<RefreshCw {...I} />}>
              Actualiser les données
            </ItemMenu>
            <ItemMenu id="aide" textValue="Raccourcis" onAction={rechercher} icone={<CircleHelp {...I} />} suffixe={<span className="v2-gris">⌘K · ⌘[ ⌘]</span>}>
              Rechercher, page précédente, suivante
            </ItemMenu>
          </SectionMenu>
          <SeparateurMenu />
          <SectionMenu>
            <ItemMenu id="sortir" danger onAction={actions.deconnecter} icone={<LogOut {...I} />}>
              Se déconnecter
            </ItemMenu>
          </SectionMenu>
        </MenuDeroulant>
      </div>
    </div>
  );
}

/* L'orbe irisé de l'assistant, dans la barre du haut : il ouvre la même bulle que le bouton « Assistant ». */
function AssistantOrbe() {
  return (
    <DialogTrigger>
      <Button className="vr-rond vr-orbe" aria-label="Assistant : Claude">
        <Sparkles {...I} />
      </Button>
      <Popover placement="bottom end" offset={8} className="v2-jetons v2-popover ef-popover" style={{ width: 340 }}>
        <Dialog className="v2-modale-dialogue eq-assistant" aria-label="Assistant">
          {NATIF ? (
            <>
              <p>
                <strong>Claude est relié à cette app.</strong> Écrivez-lui « cale un rendez-vous avec… jeudi à 10 h » ou « ajoute une note sur… » : l&apos;action apparaît ici, dans l&apos;agenda ou la fiche.
              </p>
              <button type="button" className="ef-btn ef-btn--primaire" onClick={ouvrirClaude}>
                Ouvrir Claude
              </button>
            </>
          ) : (
            <p>
              <strong>Claude se relie à l&apos;app installée sur le Mac.</strong> Dans cette app, vos demandes à Claude apparaissent dans l&apos;agenda ou la fiche.
            </p>
          )}
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}

type Actions = { actualiser: () => void; deconnecter: () => void; relierGoogle: () => void; delierGoogle: () => void; oublierWhatsApp: () => void };
type Alerte = { id: string; texte: string; lien: string };

function ListeAlertes({ alertes }: { alertes: Alerte[] }) {
  return (
    <Dialog className="v2-modale-dialogue" aria-label="Alertes">
      <div className="ef-menu-etiquette ef-alertes-titre">Alertes</div>
      {alertes.length ? (
        <ul className="ef-alertes">
          {alertes.map((a) => (
            <li key={a.id}>
              <Link href={a.lien} className="ef-alerte">
                <span className="ef-point ef-point--rouge" aria-hidden="true" />
                <span>{a.texte}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ef-alertes-vide">Rien d&apos;urgent.</p>
      )}
    </Dialog>
  );
}

/* Les pages d'une section, pour les onglets sous l'en-tête (13/12/2026 au soir) : la barre n'a plus qu'une ligne par section.
   Rien pour l'accueil ni pour l'agenda, le mail et WhatsApp (chacun a sa ligne), ni sur une fiche client (elle a ses onglets).
   Un document ouvert sur une de ses parties reste l'onglet allumé : la partie est retirée de la route avant le calcul. */
function pagesDeSection(route: Route, documentsOmega: unknown): { titre: string; liens: { libelle: string; href: string; actif: boolean }[] } | null {
  const cle = sectionDe(route);
  if (!['fiches', 'terrain', 'pilotage', 'equipe', 'documents'].includes(cle) || route.ecran === 'fiche') return null;
  const documents = documentsRanges(documentsOmega).map((d: { cle: string; titre: string }) => ({ cle: d.cle, titre: d.titre, parties: [] }));
  const sec = sections({ ...route, partie: null } as Route, { relances: 0, whatsapp: 0, clients: 0, groupes: 0, aValider: 0, parEtape: {}, documents }).find((x) => x.cle === cle);
  if (!sec) return null;
  const liens = sec.groupes
    .flatMap((g) => g.liens)
    .filter((l) => !l.bientot && !l.vide)
    .map((l) => ({ libelle: l.libelle, href: l.href, actif: !!l.actif }));
  return liens.length > 1 && liens.some((l) => l.actif) ? { titre: sec.titre, liens } : null;
}

/* L'icône de chaque page (la barre plate du 13/12/2026 s'en servait ; gardée pour une page qui reviendrait dans la barre) */
const ICONE_PAGE: Record<string, typeof Home> = {
  '/': Home,
  '/clients': Building2,
  '/groupes': Network,
  '/etapes/mise-en-relation': IconeParcours,
  '/agenda': CalendarDays,
  '/mail': Mail,
  '/whatsapp': MessageCircle,
  '/terrain/choisir': Compass,
  '/terrain/signer': PenLine,
  '/audits': ClipboardCheck,
  '/terrain/resultats': TrendingUp,
  '/terrain/ventes-suivantes': Repeat,
  '/chiffres': Gauge,
  '/chiffres?vue=couts': Euro,
  '/socle': Layers,
  '/socle?vue=revue': ListChecks,
  '/equipe/planning': CalendarRange,
  '/equipe/membres': Users,
  '/equipe': UserPlus,
};

function BarreLaterale({ route, actions, replie = false, basculer, rechercher, fermer }: { route: Route; actions: Actions; replie?: boolean; basculer?: () => void; rechercher: () => void; fermer?: () => void }) {
  const etat = useEtat();
  const google = useGoogle();
  const wa = useWhatsApp();
  const [theme, changerTheme] = useTheme();
  useCalme();

  const jour = aujourdHui();
  const parClient = useMemo(() => dossiers(etat), [etat]);
  const tous = useMemo(() => etapesDeTous(etat), [etat]);
  const crAFaire = useMemo(() => comptesRendusAFaire(etat), [etat]);
  const parEtape: Record<string, number> = {};
  for (const x of tous.values()) parEtape[x.cle] = (parEtape[x.cle] || 0) + 1;
  /* les documents d'Omega pour le volet Documents : leur nom et les titres de leurs parties (10/12/2026) */
  const documents = useMemo(
    () => documentsRanges(etat.documentsOmega).map((d: { cle: string; titre: string; contenu: string }) => ({ cle: d.cle, titre: d.titre, parties: partiesDuDocument(d.contenu) })),
    [etat.documentsOmega],
  );
  const ouvertes = (etat.taches || []).filter((t: LigneTache) => !t.fait_le && !t.supprime_le).length;
  const liste = sections(route, {
    relances: compteRelances(etat),
    whatsapp: wa.nonLus || 0,
    clients: etat.clients.length,
    groupes: etat.groupes.length,
    aValider: crAFaire.length + ouvertes,
    parEtape,
    /* les missions d'audit pas encore finies sur place : à dater, ou dont le dernier jour n'est pas passé */
    missions: (etat.missions || []).filter((m: LigneMission) => !m.supprime_le && (!m.debut || (finMission(lireMission(m)) ?? m.debut) >= jour)).length,
    documents,
  });

  /* les alertes : ce qui est en retard (la carte « What's new? » d'efferd, la cloche de la barre du haut) */
  const alertes = useAlertes();

  const client = route.ecran === 'fiche' ? etat.clients.find((c: LigneClient) => c.id === route.id) : null;
  const dossier = client ? parClient.get(client.id) : null;
  const allumee = route.ecran === 'reglages' ? 'reglages' : sectionDe(route);
  const nom = etat.membre?.nom || etat.compte?.email || 'Non connecté';
  const replie2 = replie && !fermer; // la feuille du mobile n'est jamais repliée
  const cadre = useRef<HTMLDivElement>(null);

  /* la barre courte (13/12/2026 au soir, Teo : « beaucoup trop de pages dans la barre de gauche, il faut l'essentiel ») : une
     ligne par section, et l'agenda, le mail et WhatsApp gardent chacun la leur. Les autres pages d'une section sont les
     onglets sous l'en-tête (pagesDeSection) ; les réglages sont dans le menu du compte, en bas de la barre. La barre plate
     du même jour, 20 h 16, montrait les 22 pages à la fois, plus les parties du document ouvert. */
  type LienPlat = { libelle: string; href: string; actif: boolean; compteur?: number; icone: typeof Home };
  const lienDe = (href: string) => liste.flatMap((x) => x.groupes).flatMap((g) => g.liens).find((l) => l.href === href);
  /* 19/12/2026 (design « verre bleu ») : les mêmes neuf lignes, rangées sous trois intertitres en capitales, comme le reel */
  const groupesPlats: { titre: string; liens: LienPlat[] }[] = [
    {
      titre: 'Espace de travail',
      liens: [
        { libelle: "Vue d'ensemble", href: '/', actif: allumee === 'accueil', icone: Home },
        { libelle: 'Clients', href: '/clients', actif: allumee === 'fiches', compteur: lienDe('/clients')?.compteur, icone: Building2 },
        { libelle: 'Terrain', href: '/terrain/choisir', actif: allumee === 'terrain', icone: Compass },
      ],
    },
    {
      titre: 'Échanges',
      liens: [
        { libelle: 'Agenda', href: '/agenda', actif: route.ecran === 'agenda', icone: CalendarDays },
        { libelle: 'Mail', href: '/mail', actif: route.ecran === 'mail', icone: Mail },
        { libelle: 'WhatsApp', href: '/whatsapp', actif: route.ecran === 'whatsapp', compteur: lienDe('/whatsapp')?.compteur, icone: MessageCircle },
      ],
    },
    {
      titre: 'Pilotage',
      liens: [
        { libelle: 'Pilotage', href: '/chiffres', actif: allumee === 'pilotage', icone: Gauge },
        { libelle: 'Équipe', href: '/equipe/planning', actif: allumee === 'equipe', icone: Users },
        { libelle: 'Documents', href: '/documents', actif: allumee === 'documents', icone: BookOpen },
      ],
    },
  ];

  return (
    <div ref={cadre} className="ef-barre-int" data-replie={replie2 ? '' : undefined}>
      <InfobulleBarre cadre={cadre} replie={replie2} />
      <div className="ef-barre-entete">
        <div className="ef-barre-haut">
          {/* 19/12/2026 : la marque du reel (tuile, nom, ligne « centre de pilotage ») */}
          {/* 19/12/2026 : la marque du reel (tuile, nom, ligne dessous). Elle ouvre le menu de portée : toute l'équipe,
              un module, un client récent ; le cadre « Toute l'équipe » de l'ancien design a disparu. */}
          <div className="vr-marque">
            <Portee
              client={client}
              etat={etat}
              actualiser={actions.actualiser}
              marque={
                <>
                  <span className="ef-logo" aria-hidden="true">
                    <LogoOmega />
                  </span>
                  <span className="vr-marque-textes">
                    <strong>Omega</strong>
                    <small>{client ? client.nom : 'Centre de pilotage'}</small>
                  </span>
                </>
              }
            />
          </div>
          {fermer ? (
            /* dans la feuille, le même bouton que la barre (icône du panneau), qui la referme : le Sheet d'efferd n'a pas de croix */
            <button type="button" className="ef-btn ef-btn--fantome ef-btn--icone" aria-label="Fermer la navigation" onClick={fermer}>
              <PanelLeft {...I} />
            </button>
          ) : (
            <button type="button" className="ef-btn ef-btn--fantome ef-btn--icone" aria-label={replie2 ? 'Déplier la barre latérale' : 'Replier la barre latérale'} aria-expanded={!replie2} onClick={basculer} data-infobulle={replie2 ? 'Déplier la barre' : 'Replier la barre'} data-infobulle-toujours="">
              <PanelLeft {...I} />
            </button>
          )}
        </div>
        {/* 19/12/2026 : sur grand écran, la recherche est dans la barre du haut ; la feuille du mobile la garde */}
        {fermer ? (
          <button type="button" className="ef-menu-bouton ef-recherche" onClick={rechercher} aria-keyshortcuts="F Meta+K Control+K" aria-label="Rechercher" data-infobulle="Rechercher">
            <Search {...I} />
            <span className="ef-menu-libelle ef-recherche-texte">Rechercher…</span>
          </button>
        ) : null}
      </div>

      <div className="ef-barre-contenu">
        {/* 19/12/2026 : une seule pastille, qui glisse d'un bouton à l'autre (fluidité de Crestly) */}
        <PastilleGlissante cle={`${route.ecran}|${route.id ?? ''}|${route.onglet ?? ''}|${route.cle ?? ''}|${replie2 ? 1 : 0}`} selecteur=".ef-menu-bouton[data-actif]" classe="vr-glisse vr-glisse--barre" />
        {/* 13/12/2026 (Teo : « tu cliques sur un truc, ça ouvre tous les sous-trucs, j'aime pas ») : comme la référence, une
            liste plate. Chaque page est une ligne avec son icône, toujours visible, rangée sous un intertitre de groupe ;
            plus aucun sous-menu qui se déplie. */}
        {groupesPlats.map((g) => (
          <nav key={g.titre} className="ef-groupe" aria-label={g.titre || 'Pages'}>
            {g.titre ? <div className="ef-groupe-titre">{g.titre}</div> : null}
            <ul className="ef-menu">
              {g.liens.map((l) => (
                <li key={l.href + l.libelle} className="ef-menu-item">
                  <Link href={l.href} className="ef-menu-bouton" data-actif={l.actif ? '' : undefined} aria-current={l.actif ? 'page' : undefined} data-infobulle={l.libelle}>
                    <l.icone {...I} />
                    <span className="ef-menu-libelle">{l.libelle}</span>
                    {l.compteur && !replie2 ? <span className="ef-compteur">{l.compteur}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="ef-barre-pied">
        {/* la carte « What's new? » d'efferd : ici, ce qui est en retard */}
        <div className="ef-carte-nouveau">
          <p className="ef-carte-nouveau-titre">
            <Bell width={14} height={14} aria-hidden="true" />
            {alertes.length ? `Alertes · ${alertes.length}` : 'Alertes'}
          </p>
          {alertes.length ? (
            <div className="ef-carte-nouveau-liste">
              <span className="ef-carte-nouveau-trait" aria-hidden="true" />
              {alertes.slice(0, 3).map((a) => (
                <Link key={a.id} href={a.lien} className="ef-btn ef-btn--fantome ef-carte-nouveau-item">
                  <span className="ef-carte-nouveau-corps">
                    <span className="ef-carte-nouveau-point" aria-hidden="true" />
                    <span className="ef-tronque">{a.texte}</span>
                  </span>
                  <ArrowRight className="ef-carte-nouveau-fleche" aria-hidden="true" />
                </Link>
              ))}
              {alertes.length > 3 ? (
                <DialogTrigger>
                  <Button className="ef-btn ef-btn--fantome ef-carte-nouveau-item">
                    <span className="ef-carte-nouveau-corps">
                      <span className="ef-carte-nouveau-point" aria-hidden="true" />
                      <span className="ef-tronque">Toutes les alertes ({alertes.length})</span>
                    </span>
                    <ArrowRight className="ef-carte-nouveau-fleche" aria-hidden="true" />
                  </Button>
                  <Popover placement="end bottom" offset={8} className="v2-jetons v2-popover ef-popover ef-popover--menu" style={{ width: 320 }}>
                    <ListeAlertes alertes={alertes} />
                  </Popover>
                </DialogTrigger>
              ) : null}
            </div>
          ) : (
            <p className="ef-carte-nouveau-vide">Rien d&apos;urgent.</p>
          )}
        </div>
        <ul className="ef-menu">
          {/* barre repliée : la carte disparaît, la cloche la remplace */}
          <li className="ef-menu-item ef-seul-replie">
            <DialogTrigger>
              <Button className="ef-menu-bouton ef-menu-bouton--sm" aria-label={alertes.length ? `Alertes : ${alertes.length}` : 'Alertes : aucune'} data-infobulle="Alertes">
                <Bell {...I} />
                {alertes.length ? <span className="ef-pastille-alerte" aria-hidden="true" /> : null}
              </Button>
              <Popover placement="end bottom" offset={8} className="v2-jetons v2-popover ef-popover ef-popover--menu" style={{ width: 320 }}>
                <ListeAlertes alertes={alertes} />
              </Popover>
            </DialogTrigger>
          </li>
          <li className="ef-menu-item">
            <DialogTrigger>
              <Button className="ef-menu-bouton ef-menu-bouton--sm" aria-label="Aide" data-infobulle="Aide">
                <CircleHelp {...I} />
                <span className="ef-menu-libelle">Aide</span>
              </Button>
              <Popover placement="end bottom" offset={8} className="v2-jetons v2-popover ef-popover ef-popover--menu" style={{ width: 320 }}>
                <Dialog className="v2-modale-dialogue eq-aide" aria-label="Aide">
                  <div className="ef-menu-etiquette">Raccourcis</div>
                  <ul className="ef-aide">
                    <li>
                      Rechercher un client, une page
                      <span className="ef-kbds">
                        <kbd className="ef-kbd">⌘</kbd>
                        <kbd className="ef-kbd">K</kbd>
                      </span>
                    </li>
                    <li>
                      Fermer une fenêtre <kbd className="ef-kbd">Échap</kbd>
                    </li>
                  </ul>
                  <div className="ef-menu-sep" />
                  <p className="ef-aide-note">Rien ne s&apos;efface pour de bon : une suppression demande toujours une confirmation et part à la corbeille.</p>
                </Dialog>
              </Popover>
            </DialogTrigger>
          </li>
        </ul>
        <MenuDeroulant
          etiquette="Menu du compte"
          classe="ef-menu-bouton ef-compte"
          placement={fermer ? 'top start' : 'end bottom'}
          largeur={256}
          entete={
            <div className="ef-compte-entete">
              <span className="ef-avatar ef-avatar--8" aria-hidden="true">
                {initiales(etat.membre?.nom)}
              </span>
              <span className="ef-compte-textes">
                <strong>{nom}</strong>
                <small>{etat.membre?.role || etat.compte?.email || ''}</small>
              </span>
            </div>
          }
          declencheur={
            <>
              <span className="ef-avatar ef-avatar--4" aria-hidden="true">
                {initiales(etat.membre?.nom).charAt(0)}
              </span>
              <span className="ef-menu-libelle ef-compte-nom">{nom}</span>
              <ChevronsUpDown className="ef-chevrons" width={16} height={16} aria-hidden="true" />
            </>
          }
        >
          <SectionMenu titre="Apparence">
            <ItemMenu id="sombre" textValue="Thème sombre" onAction={() => changerTheme('sombre')} icone={<Moon {...I} />} suffixe={coche(theme === 'sombre')}>
              Sombre
            </ItemMenu>
            <ItemMenu id="clair" textValue="Thème clair" onAction={() => changerTheme('clair')} icone={<Sun {...I} />} suffixe={coche(theme === 'clair')}>
              Clair
            </ItemMenu>
          </SectionMenu>
          <SeparateurMenu />
          <SectionMenu titre="Comptes reliés">
            {google.configure ? (
              google.relie ? (
                <ItemMenu id="delier" textValue="Délier Google" onAction={actions.delierGoogle} icone={<Unlink {...I} />}>
                  {`Délier Google (${google.compte || 'compte relié'})`}
                </ItemMenu>
              ) : (
                <ItemMenu id="relier" textValue="Relier Google" onAction={actions.relierGoogle} icone={<Link2 {...I} />}>
                  Relier Google (agenda et mail)
                </ItemMenu>
              )
            ) : null}
            {wa.disponible ? (
              <ItemMenu id="recharger-wa" textValue="Recharger WhatsApp" onAction={rechargerWhatsApp} icone={<RefreshCw {...I} />}>
                Recharger WhatsApp
              </ItemMenu>
            ) : null}
            {wa.disponible && wa.charge ? (
              <ItemMenu id="oublier-wa" textValue="Oublier WhatsApp sur ce Mac" onAction={actions.oublierWhatsApp} icone={<MessageCircle {...I} />}>
                Oublier WhatsApp sur ce Mac
              </ItemMenu>
            ) : null}
          </SectionMenu>
          <SeparateurMenu />
          <SectionMenu>
            {/* 13/12/2026 au soir : la ligne « Réglages » a quitté la barre */}
            <ItemMenu id="reglages" href="/reglages/skills" textValue="Réglages" icone={<Settings {...I} />}>
              Réglages
            </ItemMenu>
            <ItemMenu id="actualiser" onAction={actions.actualiser} icone={<RefreshCw {...I} />}>
              Actualiser les données
            </ItemMenu>
          </SectionMenu>
          <SeparateurMenu />
          <SectionMenu>
            <ItemMenu id="sortir" danger onAction={actions.deconnecter} icone={<LogOut {...I} />}>
              Se déconnecter
            </ItemMenu>
          </SectionMenu>
        </MenuDeroulant>
      </div>
    </div>
  );
}

/* L'infobulle de la barre (le Tooltip de shadcn) : au survol ou au focus clavier d'une ligne quand la barre est repliée en
   icônes, et toujours sur le bouton de repli. Une seule bulle, posée en position fixe hors de la barre, qui rogne ce qui
   dépasse d'elle. */
type Bulle = { texte: string; x: number; y: number; cote: 'droite' | 'bas' };
function InfobulleBarre({ cadre, replie }: { cadre: RefObject<HTMLDivElement | null>; replie: boolean }) {
  const [bulle, setBulle] = useState<Bulle | null>(null);
  useEffect(() => {
    const el = cadre.current;
    if (!el) return;
    const montrer = (e: Event) => {
      const cible = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-infobulle]');
      if (!cible || !el.contains(cible) || !cible.dataset.infobulle) return;
      if (e.type === 'focusin' && !cible.matches(':focus-visible')) return;
      if (!replie && !cible.hasAttribute('data-infobulle-toujours')) return;
      const r = cible.getBoundingClientRect();
      setBulle(
        replie
          ? { texte: cible.dataset.infobulle, x: r.right + 5, y: r.top + r.height / 2, cote: 'droite' }
          : { texte: cible.dataset.infobulle, x: r.left + r.width / 2, y: r.bottom + 5, cote: 'bas' },
      );
    };
    const quitter = (e: Event) => {
      const cible = (e.target as HTMLElement | null)?.closest('[data-infobulle]');
      const vers = (e as FocusEvent).relatedTarget as Node | null;
      if (cible && vers && cible.contains(vers)) return;
      setBulle(null);
    };
    const cacher = () => setBulle(null);
    el.addEventListener('pointerover', montrer);
    el.addEventListener('pointerout', quitter);
    el.addEventListener('focusin', montrer);
    el.addEventListener('focusout', quitter);
    el.addEventListener('click', cacher);
    return () => {
      el.removeEventListener('pointerover', montrer);
      el.removeEventListener('pointerout', quitter);
      el.removeEventListener('focusin', montrer);
      el.removeEventListener('focusout', quitter);
      el.removeEventListener('click', cacher);
    };
  }, [cadre, replie]);
  /* une bulle posée avant un repli ou un dépli ne correspond plus à la barre : elle ne s'affiche pas */
  if (!bulle || (bulle.cote === 'droite') !== replie) return null;
  return createPortal(
    <div className="ef-infobulle" data-cote={bulle.cote} style={{ left: bulle.x, top: bulle.y }} aria-hidden="true">
      {bulle.texte}
    </div>,
    document.body,
  );
}

