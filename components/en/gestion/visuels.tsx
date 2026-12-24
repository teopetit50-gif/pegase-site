/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/gestion/visuels.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   LES ÉCRANS DESSINÉS DE /gestion (22/11/2026, replacés le 23/11)

   La référence (crystal-ai-v1.21st.app) montre une capture de tableau de
   bord, une capture par onglet, deux animations de carte et trois dessins
   d'accordéon. Ici, aucune capture et aucune image générée : chaque visuel
   est un composant, monté avec les briques de
   components/vignettes/briques.tsx.

   Les deux règles de Teo (22/11) :
     1. UN VISUEL PAR EMPLACEMENT, aucun répété sur la page, et aucun ne
        reprend ceux de l'accueil (components/accueil-v3/vignettes.tsx) ni
        ceux de la page Relances (components/produits/relances/
        Apercus.tsx). Crystal AI a dix emplacements d'image :
          héros ............ le tableau de bord, avec son menu
          onglet ventes .... un devis en cours de rédaction
          onglet achats .... un bon de commande fournisseur
          onglet stock ..... une fiche article et ses mouvements
          onglet banque .... le rapprochement d'un relevé
          carte réglages 1 . l'IA pose ses questions
          carte réglages 2 . le plan comptable et la TVA
          volet agents ..... la nuit des quatre agents, heure par heure
          volet métiers .... les modules actifs et ceux à ajouter
          volet sur mesure . le planning des équipes
        Deux écrans du premier montage (douze emplacements sur NexusCloud)
        restent dans ce fichier sans emplacement : le modèle de facture
        (EcranModele) et la reprise des données (EcranReprise).
     2. UN GRAND CADRE EST REMPLI comme un écran de logiciel : colonnes,
        lignes, chiffres, graphique en barres, boutons.

   Couleurs écrites en clair (#0a0a0a, #fff, noir en transparence), aucun
   JavaScript côté navigateur. Les écrans prennent la police de la page
   (Geist, comme les vignettes de l'accueil).

   LES DONNÉES SONT DES EXEMPLES et se tiennent entre elles, ainsi qu'avec
   l'accueil et la page Relances : un distributeur de fournitures de bureau, deux
   dépôts, les clients Bertin & Cie, Roux Conseil et Lemaire SAS,
   le fournisseur Papeteries Dumas. Le devis D-0314 fait 1 384,32 € partout, la
   commande BC-0119 2 496,00 € partout, elle arrive le jeudi 26 novembre
   dans la fiche article comme dans le planning ; la cartouche d'encre noire est
   à 12 en stock, comme sur l'accueil ; l'encours de 39 293,12 € et ses
   14 factures sont ceux de la page Relances.

   Chaque écran porte role="img" et une phrase (ECRANS, dans textes.ts) :
   un lecteur d'écran lit la phrase, pas quarante cellules d'exemple.
   ══════════════════════════════════════════════════════════════════════ */
import {
  ArrowUp,
  Bot,
  Calculator,
  ChartColumn,
  Check,
  Clock,
  FileText,
  FolderOpen,
  Landmark,
  LayoutDashboard,
  Link2,
  MessageSquare,
  Package,
  Plus,
  ReceiptText,
  Search,
  Send,
  Settings2,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Truck,
  UserRoundCheck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  Bulle,
  CARTE,
  Chiffre,
  ENCRE,
  FILET,
  Fait,
  Jauge,
  Ligne,
  Pastille,
  SOURD,
} from "@/components/vignettes/briques";
import { ECRANS } from "@/components/en/gestion/textes";

/* ── les pièces communes ── */

function Points() {
  return (
    <span className="flex shrink-0 gap-1" aria-hidden="true">
      <span className="h-2 w-2 rounded-full bg-black/25" />
      <span className="h-2 w-2 rounded-full bg-black/15" />
      <span className="h-2 w-2 rounded-full bg-black/10" />
    </span>
  );
}

/* la fenêtre des onglets : une barre de titre, un corps blanc */
function Fenetre({ titre, alt, children }: { titre: string; alt: string; children: React.ReactNode }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="ge-ecran w-full overflow-hidden rounded-lg border border-black/10 bg-[#fff] text-left shadow-[0_18px_50px_rgba(0,0,0,0.14)]"
    >
      <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#f5f5f5] px-3 py-2">
        <Points />
        <span className={`truncate text-[11px] ${SOURD}`}>{titre}</span>
      </div>
      <div className="flex flex-col gap-2 p-3">{children}</div>
    </div>
  );
}

/* l'en-tête d'un écran : un titre, une ligne dessous, un état à droite */
function Tete({ titre, sous, droite }: { titre: string; sous: string; droite?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex min-w-0 flex-col">
        <span className={`truncate text-xs font-medium ${ENCRE}`}>{titre}</span>
        <span className={`truncate text-[11px] ${SOURD}`}>{sous}</span>
      </span>
      {droite}
    </div>
  );
}

function Bouton({ children, plein = false }: { children: React.ReactNode; plein?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-medium ${
        plein ? "bg-[#0a0a0a] text-[#fff]" : `border border-black/10 ${ENCRE}`
      }`}
    >
      {children}
    </span>
  );
}

const ENTETE = `px-2 py-1.5 text-[10px] font-medium ${SOURD}`;
const RANGEE = "items-center px-2 py-1.5 text-[11px] leading-tight";
const NOMBRE = "whitespace-nowrap text-right tabular-nums";

/* ══════════ le grand cadre : le tableau de bord ══════════ */

const RAIL_GESTION: [LucideIcon, string][] = [
  [LayoutDashboard, "Dashboard"],
  [ReceiptText, "Sales"],
  [ShoppingCart, "Purchasing"],
  [Package, "Inventory"],
  [Landmark, "Banking"],
  [Calculator, "Accounting"],
  [FolderOpen, "Documents"],
];
const RAIL_AGENTS: [LucideIcon, string, string][] = [
  [Send, "Follow-ups", "6"],
  [MessageSquare, "Customer requests", "3"],
  [FileText, "Supplier invoices", "12"],
  [UserRoundCheck, "Inactive customers", "8"],
];
/* ventes puis achats, en pourcentage de 150 000 € */
const MOIS: [string, number, number][] = [
  ["Jun", 64, 39],
  ["Jul", 69, 42],
  ["August", 47, 27],
  ["Sep", 75, 46],
  ["Oct", 81, 49],
  ["Nov", 86, 51],
];
const A_FAIRE: [string, string, boolean][] = [
  ["3 quotes to send", "Sales", false],
  ["2 orders to receive", "Purchasing", false],
  ["1 item to reorder", "Inventory", false],
  ["3 lines to reconcile", "Banking", false],
  ["November VAT", "Accounting", false],
  ["29 items from the agents", "To approve", true],
];
const PIECES: [string, string, string, string, string, boolean][] = [
  ["D-0314 · Quote", "Bertin & Cie", "Sales", "€1,384.32", "Draft", false],
  ["F-2053 · Invoice", "Roux Conseil", "Sales", "€1,920.00", "Sent", false],
  ["BC-0119 · Order", "Papeteries Dumas", "Purchasing", "€2,496.00", "Sent", false],
  ["BL-0871 · Delivery", "Lemaire SAS", "Inventory", "38 items", "Delivered", false],
  ["8841 · Invoice received", "Papeteries Dumas", "Purchasing", "€1,032.48", "Paid", false],
];
/* des largeurs fixes, jamais `auto` : chaque rangée est sa propre grille,
   et une colonne `auto` ne s'alignerait pas d'une rangée à l'autre */
const COLS_PIECES = "grid grid-cols-[1.3fr_1fr_0.6fr_5.25rem_4.75rem] gap-2";

export function TableauDeBord() {
  return (
    <div role="img" aria-label={ECRANS.tableau} className="ge-ecran flex w-full flex-col bg-[#fafafa] text-left">
      <div className="flex items-center gap-2 border-b border-black/[0.06] bg-[#f5f5f5] px-3 py-2 md:px-4">
        <Points />
        <span className={`truncate text-[11px] ${SOURD}`}>Omega · Operations</span>
        <span
          className={`ml-auto hidden w-60 items-center gap-1.5 rounded-md border border-black/[0.07] bg-[#fff] px-2 py-1 text-[11px] md:flex ${SOURD}`}
        >
          <Search className="h-3 w-3 shrink-0" strokeWidth={1.8} />
          <span className="truncate">Search for a customer, a document…</span>
        </span>
      </div>
      <div className="flex min-w-0">
        {/* le menu : les six modules, puis les quatre agents */}
        <div className="hidden w-48 shrink-0 flex-col gap-3 border-r border-black/[0.06] bg-[#fff] p-3 xl:flex">
          <div className="flex flex-col gap-0.5">
            <span className={`px-2 pb-1 text-[10px] font-medium ${SOURD}`}>Operations</span>
            {RAIL_GESTION.map(([I, nom], k) => (
              <span
                key={nom}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${
                  k === 0 ? "bg-[var(--omega-bleu-voile)] font-medium text-[var(--omega-bleu-texte)]" : ENCRE
                }`}
              >
                <I className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                <span className="truncate">{nom}</span>
              </span>
            ))}
          </div>
          <div className={`flex flex-col gap-0.5 pt-3 ${FILET}`}>
            <span className={`px-2 pb-1 text-[10px] font-medium ${SOURD}`}>Agents</span>
            {RAIL_AGENTS.map(([I, nom, n]) => (
              <span key={nom} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${ENCRE}`}>
                <I className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                <span className="min-w-0 flex-1 truncate">{nom}</span>
                <span className={`shrink-0 text-[10px] tabular-nums ${SOURD}`}>{n}</span>
              </span>
            ))}
          </div>
          <div className={`mt-auto pt-3 ${FILET}`}>
            <span className={`flex items-center gap-2 px-2 py-1.5 text-[11px] ${ENCRE}`}>
              <Sparkles className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
              <span className="truncate">Set up by AI</span>
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 md:gap-3 md:p-4 xl:p-5">
          <Tete
            titre="Dashboard"
            sous="November 2026 · 2 warehouses"
            droite={
              <Bouton plein>
                <Plus className="h-3 w-3" strokeWidth={2.2} />
                 New quote </Bouton>
            }
          />

          <div className="grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4">
            <Chiffre libelle="Sales this month" valeur="€128,400" sous="42 invoices" />
            <Chiffre libelle="To collect" valeur="€39,293.12" sous="14 invoices" />
            <Chiffre libelle="To pay" valeur="€14,870.40" sous="9 invoices received" />
            <Chiffre libelle="In the bank" valeur="€54,210.36" sous="today" />
          </div>

          <div className="grid gap-2 md:gap-3 lg:grid-cols-3">
            <div className={`${CARTE} flex min-w-0 flex-col gap-2 p-3 lg:col-span-2`}>
              <div className="flex items-center justify-between gap-2">
                <span className={`truncate text-xs font-medium ${ENCRE}`}>Sales and purchases</span>
                <span className={`flex shrink-0 items-center gap-3 text-[10px] ${SOURD}`}>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-[var(--omega-bleu)]" />
                     Sales </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-black/15" />
                     Purchasing </span>
                  <span className="hidden md:inline">Last 6 months</span>
                </span>
              </div>
              {/* 209 px dès xl : l'écran entier fait alors 737 px de haut, comme la capture de la
                  référence dans le même cadre (1 180 × 736 à 1440) */}
              <div className="relative my-2 h-28 md:h-36 xl:h-[13.0625rem]">
                {["€150k", "€100k", "€50k", "0"].map((v, k) => (
                  <div key={v} className="absolute inset-x-0 flex h-0 items-center gap-2" style={{ top: `${(k * 100) / 3}%` }}>
                    <span className={`w-9 shrink-0 text-right text-[9px] tabular-nums ${SOURD}`}>{v}</span>
                    <span className="h-px flex-1 bg-black/[0.06]" />
                  </div>
                ))}
                <div className="absolute inset-y-0 left-11 right-0 flex items-end gap-2 md:gap-4">
                  {MOIS.map(([mois, ventes, achats], k) => (
                    <div key={mois} className="flex h-full min-w-0 flex-1 items-end justify-center gap-1">
                      <span
                        className={`w-full max-w-6 rounded-t-sm ${k === MOIS.length - 1 ? "bg-[var(--omega-bleu)]" : "bg-[#0a55ff]/30"}`}
                        style={{ height: `${ventes}%` }}
                      />
                      <span className="w-full max-w-6 rounded-t-sm bg-black/15" style={{ height: `${achats}%` }} />
                    </div>
                  ))}
                </div>
              </div>
              <div className={`flex gap-2 pl-11 text-[10px] md:gap-4 ${SOURD}`}>
                {MOIS.map(([mois]) => (
                  <span key={mois} className="min-w-0 flex-1 truncate text-center">
                    {mois}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${CARTE} hidden min-w-0 flex-col gap-2 p-3 lg:flex`}>
              <div className="flex items-center justify-between gap-2">
                <span className={`truncate text-xs font-medium ${ENCRE}`}>To do today</span>
                <Pastille>6</Pastille>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2">
                {A_FAIRE.map(([quoi, rubrique, pleine]) => (
                  <div key={quoi} className={`pt-2 ${FILET}`}>
                    <Ligne g={quoi} etat={rubrique} pleine={pleine} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden gap-3 lg:grid lg:grid-cols-3">
            <div className={`${CARTE} flex min-w-0 flex-col p-1 lg:col-span-2`}>
              <div className={`${COLS_PIECES} ${ENTETE}`}>
                <span>Latest documents</span>
                <span>Party</span>
                <span>Module</span>
                <span className="text-right">Amount</span>
                <span className="text-right">Status</span>
              </div>
              {PIECES.map(([piece, tiers, rubrique, montant, etat, pleine]) => (
                <div key={piece} className={`${COLS_PIECES} ${RANGEE} ${FILET}`}>
                  <span className={`truncate font-medium ${ENCRE}`}>{piece}</span>
                  <span className={`truncate ${ENCRE}`}>{tiers}</span>
                  <span className={`truncate ${SOURD}`}>{rubrique}</span>
                  <span className={`${NOMBRE} ${ENCRE}`}>{montant}</span>
                  <span className="flex justify-end">
                    <Pastille pleine={pleine}>{etat}</Pastille>
                  </span>
                </div>
              ))}
            </div>

            <div className={`${CARTE} flex min-w-0 flex-col gap-2 p-3`}>
              <Tete titre="Entered once, up to date everywhere" sous="Quote D-0312 · Lemaire SAS" />
              <ul className={`flex flex-col gap-1.5 pt-2 ${FILET}`}>
                <Fait>Quote accepted</Fait>
                <Fait>Delivery note created</Fait>
                <Fait>Stock updated</Fait>
                <Fait>Invoice F-2054 ready</Fait>
                <Fait>Entry posted to accounting</Fait>
                <Fait ok={false}>Payment expected on December 22</Fait>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════ 01 · ventes : un devis en cours de rédaction ══════════ */

const COLS_DEVIS = "grid grid-cols-[minmax(0,1fr)_1.75rem_2.75rem_3.5rem] gap-2";
const LIGNES_DEVIS: [string, string, string, string][] = [
  ["A4 paper, box of 5 reams", "6", "62.00", "372.00"],
  ["Black ink cartridge", "24", "8.90", "213.60"],
  ["Lever arch file", "120", "3.45", "414.00"],
  ["C4 envelopes, box of 250", "4", "38.50", "154.00"],
];

function Totaux({ ht, tva, ttc }: { ht: string; tva: string; ttc: string }) {
  return (
    <div className="ml-auto flex w-44 max-w-full flex-col gap-1">
      <Ligne g="Total excl. VAT" d={ht} />
      <Ligne g="VAT 20%" d={tva} />
      <div className={`flex items-center justify-between gap-2 pt-1 text-xs font-medium ${FILET} ${ENCRE}`}>
        <span>Total incl. VAT</span>
        <span className="whitespace-nowrap tabular-nums">{ttc}</span>
      </div>
    </div>
  );
}

export function EcranDevis() {
  return (
    <Fenetre titre="Sales · Quote D-0314" alt={ECRANS.devis}>
      <Tete
        titre="Quote D-0314 · Bertin & Cie"
        sous="November 20, 2026 · valid for 30 days"
        droite={<Pastille>Draft</Pastille>}
      />
      <div className={`${CARTE} flex flex-col p-1`}>
        <div className={`${COLS_DEVIS} ${ENTETE}`}>
          <span>Description</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Unit price excl. VAT</span>
          <span className="text-right">Total excl. VAT</span>
        </div>
        {LIGNES_DEVIS.map(([quoi, qte, pu, total]) => (
          <div key={quoi} className={`${COLS_DEVIS} ${RANGEE} ${FILET}`}>
            <span className={`truncate max-sm:whitespace-normal max-sm:text-balance ${ENCRE}`}>{quoi}</span>
            <span className={`${NOMBRE} ${SOURD}`}>{qte}</span>
            <span className={`${NOMBRE} ${SOURD}`}>{pu}</span>
            <span className={`${NOMBRE} ${ENCRE}`}>{total}</span>
          </div>
        ))}
        {/* la ligne en cours de saisie */}
        <div className={`${COLS_DEVIS} ${RANGEE} ${FILET}`}>
          <span className={`flex min-w-0 items-center ${ENCRE}`}>
            <span className="truncate">Desk stapler</span>
            <span className="ge-curseur ml-px h-3 w-px shrink-0 bg-[#0a0a0a]" />
          </span>
          <span className={`${NOMBRE} ${SOURD}`}>—</span>
          <span className={`${NOMBRE} ${SOURD}`}>—</span>
          <span className={`${NOMBRE} ${SOURD}`}>—</span>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-md bg-black/[0.04] px-2 py-1.5">
        <Package className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.7} />
        <span className={`min-w-0 flex-1 text-[11px] leading-snug ${ENCRE}`}>Black ink cartridge: 12 in stock, 24 requested</span>
        <Pastille pleine>To order</Pastille>
      </div>
      <Totaux ht="€1,153.60" tva="€230.72" ttc="€1,384.32" />
      <div className="flex items-center justify-end gap-2">
        <Bouton>Save</Bouton>
        <Bouton plein>Send to customer</Bouton>
      </div>
    </Fenetre>
  );
}

/* ══════════ 01 · achats : un bon de commande fournisseur ══════════ */

const SUIVI: [string, boolean][] = [
  ["Ordered", true],
  ["Confirmed", true],
  ["Received", false],
  ["Invoiced", false],
];
const LIGNES_COMMANDE: [string, string, string, string][] = [
  ["Black ink cartridge", "200", "6.20", "1,240.00"],
  ["A4 paper, box of 5 reams", "10", "48.00", "480.00"],
  ["Lever arch file", "150", "2.40", "360.00"],
];

export function EcranCommande() {
  return (
    <Fenetre titre="Purchasing · Order BC-0119" alt={ECRANS.commande}>
      <Tete titre="Purchase order BC-0119" sous="Papeteries Dumas · for the north warehouse" droite={<Pastille>Sent</Pastille>} />
      <ol className={`${CARTE} flex items-start px-1 py-2.5`}>
        {SUIVI.map(([etape, fait], k) => (
          <li key={etape} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <span className="flex w-full items-center">
              <span className={`h-px flex-1 ${k === 0 ? "" : fait ? "bg-[#0a0a0a]" : "bg-black/15"}`} />
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                  fait ? "bg-[#0a0a0a] text-[#fff]" : "border border-black/20 bg-[#fff]"
                }`}
              >
                {fait ? <Check className="h-2.5 w-2.5" strokeWidth={3.2} /> : null}
              </span>
              <span
                className={`h-px flex-1 ${k === SUIVI.length - 1 ? "" : SUIVI[k + 1][1] ? "bg-[#0a0a0a]" : "bg-black/15"}`}
              />
            </span>
            <span className={`max-w-full truncate text-[10px] ${fait ? ENCRE : SOURD}`}>{etape}</span>
          </li>
        ))}
      </ol>
      <div className={`${CARTE} flex flex-col p-1`}>
        <div className={`${COLS_DEVIS} ${ENTETE}`}>
          <span>Item</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Unit price excl. VAT</span>
          <span className="text-right">Total excl. VAT</span>
        </div>
        {LIGNES_COMMANDE.map(([quoi, qte, pu, total]) => (
          <div key={quoi} className={`${COLS_DEVIS} ${RANGEE} ${FILET}`}>
            <span className={`truncate max-sm:whitespace-normal max-sm:text-balance ${ENCRE}`}>{quoi}</span>
            <span className={`${NOMBRE} ${SOURD}`}>{qte}</span>
            <span className={`${NOMBRE} ${SOURD}`}>{pu}</span>
            <span className={`${NOMBRE} ${ENCRE}`}>{total}</span>
          </div>
        ))}
      </div>
      <Totaux ht="€2,080.00" tva="€416.00" ttc="€2,496.00" />
      <div className="flex items-center gap-2 rounded-md bg-black/[0.04] px-2 py-1.5">
        <Truck className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.7} />
        <span className={`min-w-0 flex-1 text-[11px] leading-snug ${ENCRE}`}>Delivery expected Thursday, November 26</span>
        <Bouton plein>Receive</Bouton>
      </div>
    </Fenetre>
  );
}

/* ══════════ 01 · stock : une fiche article et ses mouvements ══════════ */

const COLS_MOUVEMENTS = "grid grid-cols-[2.75rem_minmax(0,1fr)_2rem_1.5rem_2.5rem] gap-2";
/* date, mouvement, quantité, stock après, niveau sur 66 */
const MOUVEMENTS: [string, string, string, string, number][] = [
  ["Nov 20", "Sale · F-2053", "− 24", "12", 18],
  ["Nov 18", "Sale · F-2048", "− 30", "36", 55],
  ["Nov 13", "Receipt · BC-0116", "+ 60", "66", 100],
  ["Nov 9", "Sale · F-2039", "− 18", "6", 9],
  ["Nov 2", "Stock count", "—", "24", 36],
];

export function EcranArticle() {
  return (
    <Fenetre titre="Inventory · Black ink cartridge" alt={ECRANS.article}>
      <Tete titre="Black ink cartridge" sous="Ref. CE-N01 · 2 warehouses" droite={<Pastille pleine>To order</Pastille>} />
      <div className="grid grid-cols-3 gap-2">
        <Chiffre libelle="In stock" valeur="12" />
        <Chiffre libelle="Threshold" valeur="40" />
        <Chiffre libelle="On order" valeur="200" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <Ligne g="North warehouse" d="8" />
          <Jauge niveau={20} />
        </div>
        <div className="flex flex-col gap-1">
          <Ligne g="South warehouse" d="4" />
          <Jauge niveau={10} />
        </div>
      </div>
      <div className={`${CARTE} flex flex-col p-1`}>
        <div className={`${COLS_MOUVEMENTS} ${ENTETE}`}>
          <span>Date</span>
          <span>Movement</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Inventory</span>
          <span />
        </div>
        {MOUVEMENTS.map(([date, quoi, qte, apres, niveau]) => (
          <div key={date} className={`${COLS_MOUVEMENTS} ${RANGEE} ${FILET}`}>
            <span className={`whitespace-nowrap tabular-nums ${SOURD}`}>{date}</span>
            <span className={`truncate max-sm:whitespace-normal max-sm:text-balance ${ENCRE}`}>{quoi}</span>
            <span className={`${NOMBRE} ${SOURD}`}>{qte}</span>
            <span className={`${NOMBRE} font-medium ${ENCRE}`}>{apres}</span>
            <Jauge niveau={niveau} />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-md bg-black/[0.04] px-2 py-1.5">
        <Truck className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.7} />
        <span className={`min-w-0 flex-1 truncate text-[11px] ${ENCRE}`}>BC-0119 · 200 expected Thursday, November 26</span>
      </div>
    </Fenetre>
  );
}

/* ══════════ 01 · banque : le rapprochement d'un relevé ══════════ */

const RELEVE: [string, string, string, string, boolean][] = [
  ["TRF BERTIN ET CIE", "+€1,240.00", "F-2048", "Reconciled", false],
  ["TRF ROUX CONSEIL", "+€3,860.40", "F-2049", "Reconciled", false],
  ["DD STE ELECTRA", "−€1,032.48", "Invoice 8841", "Reconciled", false],
  ["TRF LEMAIRE SAS", "+€684.00", "F-2044", "Suggested", true],
  ["CARD FUEL", "−€86.40", "Expense report", "Suggested", true],
  ["DD WAREHOUSE RENT", "−€2,300.00", "No document", "To justify", false],
];

export function EcranRapprochement() {
  return (
    <Fenetre titre="Banking · Reconciliation" alt={ECRANS.rapprochement}>
      <Tete titre="November statement" sous="Current account · €54,210.36" droite={<Pastille>9 lines out of 12</Pastille>} />
      <Jauge niveau={75} />
      <div className={`${CARTE} flex flex-col p-1`}>
        <div className={`grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)_4.25rem] gap-2 ${ENTETE}`}>
          <span>Statement line</span>
          <span>Document found</span>
          <span className="text-right">Status</span>
        </div>
        {RELEVE.map(([ligne, montant, piece, etat, pleine]) => (
          <div key={ligne} className={`grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)_4.25rem] gap-2 ${RANGEE} ${FILET}`}>
            <span className="flex min-w-0 flex-col">
              <span className={`truncate text-[10px] ${ENCRE}`}>{ligne}</span>
              <span className={`whitespace-nowrap text-[10px] tabular-nums ${SOURD}`}>{montant}</span>
            </span>
            <span className="flex min-w-0 items-center gap-1">
              <Link2 className={`hidden h-3 w-3 shrink-0 sm:block ${SOURD}`} strokeWidth={1.8} />
              <span className={`truncate ${piece === "No document" ? SOURD : ENCRE}`}>{piece}</span>
            </span>
            <span className="flex justify-end">
              <Pastille pleine={pleine}>{etat}</Pastille>
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className={`truncate text-[11px] ${SOURD}`}>3 lines to handle</span>
        <Bouton plein>Approve the 2 suggestions</Bouton>
      </div>
    </Fenetre>
  );
}

/* ══════════ 02 · conversation : l'IA pose ses questions ══════════ */

export function EcranConversation() {
  return (
    <Fenetre titre="Settings · Conversation with the AI" alt={ECRANS.conversation}>
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-[#fff]">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className={`truncate text-xs font-medium ${ENCRE}`}>Setting up your software</span>
          <span className={`truncate text-[11px] ${SOURD}`}>Question 4 of 7</span>
        </span>
        <span className="w-16 shrink-0">
          <Jauge niveau={57} />
        </span>
      </div>
      <div className={`flex flex-col gap-1.5 pt-2 ${FILET}`}>
        <Bulle>Do you hold stock in both your warehouses?</Bulle>
        <Bulle moi>Yes, in both.</Bulle>
        <Bulle>I&apos;m turning on the Inventory module, with stock per warehouse. Do your quotes carry your logo?</Bulle>
        <Bulle moi>Yes, with our terms of sale.</Bulle>
        <span className="flex items-center gap-1 self-start rounded-lg bg-black/[0.05] px-2.5 py-2" aria-hidden="true">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0a0a0a]" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0a0a0a] [animation-delay:200ms]" />
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0a0a0a] [animation-delay:400ms]" />
        </span>
      </div>
      <div className={`flex flex-wrap items-center gap-1 pt-2 ${FILET}`}>
        <span className={`mr-1 text-[10px] ${SOURD}`}>Already set</span>
        <Pastille>Inventory module</Pastille>
        <Pastille>2 warehouses</Pastille>
        <Pastille>Quote template</Pastille>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-black/10 py-1 pl-2.5 pr-1">
        <span className={`min-w-0 flex-1 truncate text-[11px] ${SOURD}`}>Type your answer…</span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0a0a0a] text-[#fff]">
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
      </div>
    </Fenetre>
  );
}

/* ══════════ 02 · réglages : le plan comptable et la TVA ══════════ */

const COLS_COMPTES = "grid grid-cols-[3.25rem_minmax(0,1fr)_3.5rem] gap-2";
const COMPTES: [string, string, string][] = [
  ["401000", "Suppliers", "Purchasing"],
  ["411000", "Customers", "Sales"],
  ["607000", "Purchases of goods", "Purchasing"],
  ["707000", "Sales of goods", "Sales"],
  ["445660", "Input VAT", "VAT"],
  ["445710", "Output VAT", "VAT"],
];

export function EcranComptes() {
  return (
    <Fenetre titre="Settings · Accounting" alt={ECRANS.comptes}>
      <Tete titre="Chart of accounts" sous="Prepared by the AI for a trading business" droite={<Pastille>42 accounts</Pastille>} />
      <div className={`${CARTE} flex flex-col p-1`}>
        <div className={`${COLS_COMPTES} ${ENTETE}`}>
          <span>Account</span>
          <span>Name</span>
          <span className="text-right">Used for</span>
        </div>
        {COMPTES.map(([numero, nom, rubrique]) => (
          <div key={numero} className={`${COLS_COMPTES} ${RANGEE} ${FILET}`}>
            <span className={`tabular-nums ${SOURD}`}>{numero}</span>
            <span className={`truncate ${ENCRE}`}>{nom}</span>
            <span className="flex justify-end">
              <Pastille>{rubrique}</Pastille>
            </span>
          </div>
        ))}
      </div>
      <div className={`${CARTE} grid gap-x-3 gap-y-1 px-2.5 py-2 sm:grid-cols-2`}>
        <Ligne g="VAT rate" d="20% and 10%" />
        <Ligne g="Return" d="monthly" />
      </div>
      <div className="flex items-center gap-2 rounded-md bg-black/[0.04] px-2 py-1.5">
        <Clock className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.7} />
        <span className={`min-w-0 flex-1 text-[11px] leading-snug ${ENCRE}`}>To be checked by your accountant</span>
        <Bouton plein>Send it to them</Bouton>
      </div>
    </Fenetre>
  );
}

/* ══════════ 02 · documents : un modèle de facture à l'en-tête ══════════ */

const TRAIT = "h-1 rounded-full bg-black/10";
const LIGNES_FACTURE: [string, string, string][] = [
  ["Lever arch file", "40", "138.00"],
  ["A4 paper, box of 5 reams", "2", "124.00"],
  ["Black ink cartridge", "10", "89.00"],
];

export function EcranModele() {
  return (
    <Fenetre titre="Documents · Your templates" alt={ECRANS.modele}>
      <div className="flex items-center gap-1">
        <Pastille>Quotes</Pastille>
        <Pastille pleine>Invoice</Pastille>
        <Pastille>Delivery note</Pastille>
        <Pastille>Credit note</Pastille>
        <span className={`ml-auto hidden min-w-0 truncate text-[10px] sm:block ${SOURD}`}>Your letterhead everywhere</span>
      </div>
      {/* la feuille */}
      <div className="rounded-md bg-black/[0.04] p-2.5">
        <div className="mx-auto flex w-full max-w-[330px] flex-col gap-2 rounded-sm border border-black/[0.07] bg-[#fff] p-3 shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1.5">
              <span
                className={`flex h-8 w-16 items-center justify-center rounded border border-dashed border-black/25 text-[9px] ${SOURD}`}
              >
                 Your logo </span>
              <span className={`${TRAIT} w-24`} />
              <span className={`${TRAIT} w-16`} />
            </div>
            <div className="flex shrink-0 flex-col items-end gap-0.5">
              <span className={`text-[10px] font-medium tracking-[0.14em] ${ENCRE}`}>INVOICE</span>
              <span className={`text-[10px] tabular-nums ${SOURD}`}>F-2055</span>
              <span className={`text-[10px] ${SOURD}`}>November 20, 2026</span>
            </div>
          </div>
          <div className="ml-auto flex w-1/2 flex-col gap-1.5">
            <span className={`truncate text-[10px] font-medium ${ENCRE}`}>Lemaire SAS</span>
            <span className={`${TRAIT} w-full`} />
            <span className={`${TRAIT} w-2/3`} />
          </div>
          <div className="flex flex-col">
            <div className={`grid grid-cols-[minmax(0,1fr)_1.5rem_3rem] gap-2 pb-1 text-[9px] font-medium ${SOURD}`}>
              <span>Description</span>
              <span className="text-right">Qty</span>
              <span className="text-right">Total excl. VAT</span>
            </div>
            {LIGNES_FACTURE.map(([quoi, qte, total]) => (
              <div key={quoi} className={`grid grid-cols-[minmax(0,1fr)_1.5rem_3rem] gap-2 py-1 text-[10px] ${FILET}`}>
                <span className={`truncate max-sm:whitespace-normal max-sm:text-balance ${ENCRE}`}>{quoi}</span>
                <span className={`${NOMBRE} ${SOURD}`}>{qte}</span>
                <span className={`${NOMBRE} ${ENCRE}`}>{total}</span>
              </div>
            ))}
          </div>
          <div className={`ml-auto flex w-1/2 flex-col gap-0.5 pt-1.5 text-[10px] ${FILET}`}>
            <span className={`flex justify-between gap-2 ${SOURD}`}>
              <span>Total excl. VAT</span>
              <span className="tabular-nums">€351.00</span>
            </span>
            <span className={`flex justify-between gap-2 ${SOURD}`}>
              <span>VAT 20%</span>
              <span className="tabular-nums">€70.20</span>
            </span>
            <span className={`flex justify-between gap-2 font-medium ${ENCRE}`}>
              <span>Total incl. VAT</span>
              <span className="tabular-nums">€421.20</span>
            </span>
          </div>
          <div className={`flex items-center gap-2 pt-2 ${FILET}`}>
            <span className={`shrink-0 text-[9px] ${SOURD}`}>Payment within 30 days</span>
            <span className={`${TRAIT} min-w-0 flex-1`} />
          </div>
        </div>
      </div>
    </Fenetre>
  );
}

/* ══════════ 02 · démarrage : la reprise des données ══════════ */

const REPRISE: [LucideIcon, string, string, string, boolean][] = [
  [Users, "Customers", "412 records", "Imported", true],
  [Truck, "Suppliers", "86 records", "Imported", true],
  [Package, "Items", "1,860 SKUs", "Imported", true],
  [ReceiptText, "Open invoices", "14 invoices · €39,293.12", "Imported", true],
  [Calculator, "Account balances", "as of October 31", "To check", false],
];

export function EcranReprise() {
  return (
    <Fenetre titre="Go-live · Bringing over your data" alt={ECRANS.reprise}>
      <Tete titre="From your current software" sous="4 of 5 imports done" droite={<Pastille>80%</Pastille>} />
      <Jauge niveau={80} />
      <div className={`${CARTE} flex flex-col p-1`}>
        {REPRISE.map(([I, quoi, combien, etat, fait], k) => (
          <div key={quoi} className={`flex items-center gap-2 px-2 py-2 ${k ? FILET : ""}`}>
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-black/[0.05] ${ENCRE}`}>
              <I className="h-3.5 w-3.5" strokeWidth={1.7} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className={`truncate text-[11px] font-medium leading-tight ${ENCRE}`}>{quoi}</span>
              <span className={`truncate text-[10px] leading-tight ${SOURD}`}>{combien}</span>
            </span>
            <span className="hidden w-12 shrink-0 lg:block">
              <Jauge niveau={fait ? 100 : 60} />
            </span>
            <Pastille pleine={!fait}>{etat}</Pastille>
          </div>
        ))}
      </div>
      <div className={`${CARTE} flex items-center gap-2 p-2.5`}>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/15 text-[10px] font-medium ${ENCRE}`}
        >
           AC </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className={`truncate text-[11px] font-medium leading-tight ${ENCRE}`}>Your accountant checks</span>
          <span className={`truncate text-[10px] leading-tight ${SOURD}`}>Before go-live</span>
        </span>
        <Clock className={`h-3.5 w-3.5 shrink-0 ${SOURD}`} strokeWidth={1.7} />
      </div>
    </Fenetre>
  );
}

/* ══════════ 03 · agents : la nuit, heure par heure ══════════ */

/* l'agent, ce qu'il a préparé, ses plages de travail en % de la nuit
   (22 h → 6 h, soit 12,5 % par heure) */
const NUIT: [LucideIcon, string, string, [number, number][]][] = [
  [MessageSquare, "Customer requests", "3 replies drafted", [[0, 5], [61, 5]]],
  [Send, "Follow-ups", "6 follow-ups written", [[37.5, 12.5]]],
  [FileText, "Supplier invoices", "12 invoices read", [[56, 19]]],
  [UserRoundCheck, "Inactive customers", "8 messages drafted", [[78, 13]]],
];
const HEURES = ["10 pm", "12 am", "2 am", "4 am", "6 am"];

export function EcranNuit() {
  return (
    <Fenetre titre="Agents · Overnight" alt={ECRANS.nuit}>
      <Tete titre="The night's work" sous="From 10 pm to 6 am" droite={<Pastille pleine>29 to approve</Pastille>} />
      <div className={`${CARTE} flex flex-col gap-2.5 p-2.5`}>
        <div className={`flex justify-between text-[9px] tabular-nums ${SOURD}`}>
          {HEURES.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
        {NUIT.map(([I, agent, produit, plages]) => (
          <div key={agent} className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
              <I className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.7} />
              <span className={`min-w-0 flex-1 truncate text-[11px] font-medium leading-tight ${ENCRE}`}>{agent}</span>
              <span className={`shrink-0 whitespace-nowrap text-[10px] ${SOURD}`}>{produit}</span>
            </div>
            <div className="relative h-3 overflow-hidden rounded bg-black/[0.05]">
              {[25, 50, 75].map((x) => (
                <span key={x} className="absolute inset-y-0 w-px bg-black/[0.08]" style={{ left: `${x}%` }} />
              ))}
              {plages.map(([debut, duree]) => (
                <span
                  key={debut}
                  className="absolute inset-y-0 rounded bg-[var(--omega-bleu)]"
                  style={{ left: `${debut}%`, width: `${duree}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={`${CARTE} flex items-center gap-2 p-2.5`}>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-[#fff]">
          <Bot className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          {/* sans `truncate` : à 306 px de large (téléphone) ces deux lignes passent sur deux rangs au lieu
              d'être coupées ; c'est la phrase que l'écran est là pour dire */}
          <span className={`text-[11px] font-medium leading-tight ${ENCRE}`}>This morning, nothing has gone out</span>
          <span className={`text-[10px] leading-tight ${SOURD}`}>Everything is waiting for your approval</span>
        </span>
        <Bouton plein>View and approve</Bouton>
      </div>
    </Fenetre>
  );
}

/* ══════════ 03 · automatisations : les modules actifs, celles à ajouter ══════════
   25/11 (Teo : « arrête de parler ou montrer comme exemple les trucs BTP
   etc, les SaaS métier ; focus sur l'ERP, les agents ») — l'écran listait
   les sept modules métier à ajouter ; il liste des automatisations, l'offre
   de /tarifs (installée une fois). Exemples, choisis hors du travail des
   quatre agents. */

const SIX = ["Sales", "Purchasing", "Inventory", "Banking", "Accounting", "Documents"];
const AUTOMATISATIONS: { nom: string; ligne: string; icone: LucideIcon }[] = [
  { nom: "Stock alert", ligne: "An item drops below its threshold", icone: Package },
  { nom: "Cash threshold", ligne: "The balance drops below your floor", icone: Wallet },
  { nom: "Supplier delay", ligne: "An expected delivery hasn't arrived", icone: Clock },
  { nom: "Restock", ligne: "The supplier order, prepared", icone: Truck },
  { nom: "Price increase", ligne: "A supplier price goes up", icone: TrendingUp },
  { nom: "Monthly report", ligne: "Sales and margin, on the 1st of the month", icone: ChartColumn },
];

export function EcranModules() {
  return (
    <Fenetre titre="Settings · Your modules" alt={ECRANS.modules}>
      <div className="flex items-center justify-between gap-2">
        <span className={`text-xs font-medium ${ENCRE}`}>Operations</span>
        <Pastille>6 active</Pastille>
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {SIX.map((nom) => (
          <span key={nom} className="flex min-w-0 items-center gap-1.5 rounded-md border border-black/[0.07] px-2 py-1.5">
            <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-[#fff]">
              <Check className="h-2 w-2" strokeWidth={3.5} />
            </span>
            <span className={`truncate text-[11px] ${ENCRE}`}>{nom}</span>
          </span>
        ))}
      </div>
      <div className={`flex items-center justify-between gap-2 pt-2 ${FILET}`}>
        <span className={`text-xs font-medium ${ENCRE}`}>Automations</span>
        <span className={`text-[11px] ${SOURD}`}>6 suggested</span>
      </div>
      <div className={`${CARTE} flex flex-col p-1`}>
        {AUTOMATISATIONS.map(({ nom, ligne, icone: I }, k) => (
          <div key={nom} className={`flex items-center gap-2 px-2 py-1 ${k ? FILET : ""}`}>
            <I className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.7} />
            <span className={`shrink-0 whitespace-nowrap text-[11px] font-medium ${ENCRE}`}>{nom}</span>
            <span className={`min-w-0 flex-1 truncate text-[10px] ${SOURD}`}>{ligne}</span>
            <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border border-black/15 ${ENCRE}`}>
              <Plus className="h-2.5 w-2.5" strokeWidth={2.4} />
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-md border border-dashed border-black/20 px-2 py-1.5">
        <Plus className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.8} />
        <span className={`shrink-0 text-[11px] font-medium ${ENCRE}`}>Your automation</span>
        <span className={`min-w-0 flex-1 truncate text-[10px] ${SOURD}`}>Custom-built</span>
      </div>
    </Fenetre>
  );
}

/* ══════════ 03 · sur mesure : le planning des équipes ══════════ */

const JOURS = ["Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27"];
/* « p » : le poste habituel ; « t » : une tâche de la semaine ; « a » : une absence */
const EQUIPE: [string, string, [string, "p" | "t" | "a"][]][] = [
  ["Julie M.", "North warehouse", [["Warehouse", "p"], ["Warehouse", "p"], ["Stock count", "t"], ["Receipt", "t"], ["Warehouse", "p"]]],
  ["Karim B.", "Deliveries", [["Delivery round", "p"], ["Delivery round", "p"], ["Delivery round", "p"], ["Receipt", "t"], ["Delivery round", "p"]]],
  ["Sonia L.", "Counter", [["Counter", "p"], ["Counter", "p"], ["Leave", "a"], ["Counter", "p"], ["Counter", "p"]]],
  ["Marc D.", "South warehouse", [["Warehouse", "p"], ["Stock count", "t"], ["Warehouse", "p"], ["Warehouse", "p"], ["Leave", "a"]]],
];
/* quatre jours sur téléphone, cinq dès sm : à cinq, une case de 36 px coupait « Tournée » */
const COLS_PLANNING = "grid grid-cols-[3.5rem_repeat(4,minmax(0,1fr))] gap-1 sm:grid-cols-[4.25rem_repeat(5,minmax(0,1fr))]";
const TON = {
  p: `bg-black/[0.06] ${ENCRE}`,
  t: "bg-[#0a0a0a] text-[#fff]",
  a: `border border-dashed border-black/25 ${SOURD}`,
};

export function EcranPlanning() {
  return (
    <Fenetre titre="Custom · Team schedule" alt={ECRANS.planning}>
      <Tete titre="Team schedule" sous="Week of November 23" droite={<Pastille>Custom</Pastille>} />
      <div className={`${CARTE} flex flex-col gap-1 p-2`}>
        <div className={`${COLS_PLANNING} text-[9px] font-medium ${SOURD}`}>
          <span />
          {JOURS.map((j, k) => (
            <span key={j} className={`truncate text-center ${k === 4 ? "hidden sm:block" : ""}`}>
              {j}
            </span>
          ))}
        </div>
        {EQUIPE.map(([qui, ou, semaine]) => (
          <div key={qui} className={`${COLS_PLANNING} items-center pt-1 ${FILET}`}>
            <span className="flex min-w-0 flex-col">
              <span className={`truncate text-[11px] font-medium leading-tight ${ENCRE}`}>{qui}</span>
              <span className={`truncate text-[9px] leading-tight ${SOURD}`}>{ou}</span>
            </span>
            {semaine.map(([poste, ton], k) => (
              <span
                key={k}
                className={`truncate rounded px-0.5 py-1.5 text-center text-[9px] font-medium ${TON[ton]} ${k === 4 ? "hidden sm:block" : ""}`}
              >
                {poste}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] ${SOURD}`}>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm bg-black/15" />
           Usual post </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm bg-[var(--omega-bleu)]" />
           This week&apos;s task </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-sm border border-dashed border-black/40" />
          Absence
        </span>
      </div>
      <div className="flex items-center gap-2 rounded-md bg-black/[0.04] px-2 py-1.5">
        <Settings2 className={`h-3.5 w-3.5 shrink-0 ${ENCRE}`} strokeWidth={1.7} />
        <span className={`min-w-0 flex-1 text-[11px] leading-snug ${ENCRE}`}>Thursday: 2 people to receive BC-0119</span>
        <Bouton plein>Publish</Bouton>
      </div>
    </Fenetre>
  );
}

/* l'onglet → son écran */
export function EcranOnglet({ id }: { id: string }) {
  if (id === "ventes") return <EcranDevis />;
  if (id === "achats") return <EcranCommande />;
  if (id === "stock") return <EcranArticle />;
  if (id === "banque") return <EcranRapprochement />;
  if (id === "conversation") return <EcranConversation />;
  if (id === "comptes") return <EcranComptes />;
  if (id === "documents") return <EcranModele />;
  if (id === "demarrage") return <EcranReprise />;
  if (id === "quatre-agents") return <EcranNuit />;
  if (id === "metiers") return <EcranModules />;
  return <EcranPlanning />;
}
