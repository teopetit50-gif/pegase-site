/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/integrations/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import {
  Database,
  FileSpreadsheet,
  KeyRound,
  Plug,
  ScrollText,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import PageShell from "@/components/en/PageShell";
import MurConnecteurs from "@/components/en/integrations/MurConnecteurs";
import CatalogueConnecteurs from "@/components/en/integrations/CatalogueConnecteurs";
import FriseRaccordement from "@/components/en/integrations/FriseRaccordement";
import CartesSystemes from "@/components/en/integrations/CartesSystemes";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import { AppelPhoto } from "@/components/charte/Photo";
import Bouton from "@/components/charte/Bouton";
import Faq, { type QuestionFaq } from "@/components/charte/Faq";
import { Carte, GrilleCartes, Scene } from "@/components/charte/Cartes";
import "@/components/charte/pages/integrations.css";
import {
  AGENT_CONNECTEURS,
  CONNECTEURS,
  FAMILLES_CONNECTEURS,
  aplatir,
  connecteur,
} from "@/lib/en/connecteurs";

/* ══════════════════════════════════════════════════════════════════════
   /integrations — « Sur quoi Omega se branche »

   HISTORIQUE. 30/07/2026, page créée sur le modèle d'ocoya.com/integrations
   (28 outils). 14/09, refonte par composants repris (orbite, grille
   filtrée, frise, cartes par agent). 22/11, textes alignés sur l'ERP
   (« agent », « audit », les deux chemins : vous passez sur Omega, ou vous
   gardez votre logiciel). 25/11, passage à la charte de l'accueil.

   29/11/2026 — REFONTE COMPLÈTE (Teo : « refais la page intégration
   complète avec tous les connecteurs d'Omega »).
     1. ouverture → titre de page + <MurConnecteurs> (bande à cellules)
     2. catalogue → <CatalogueConnecteurs> : recherche, 15 familles, 96
                    connecteurs, « Essentiels » par défaut
     3. sur mesure → les quatre portes d'entrée (API, notifications, base,
                    exports) : l'outil absent se raccorde
     4. raccordement → <FriseRaccordement>, inchangée
     5. par agent → <CartesSystemes>, outils élargis (sigles acceptés)
     6. accès → trois engagements : accès officiel, droits au plus juste,
                    traces
     7. FAQ → les six objections d'un raccordement
     8. appel → l'audit
   Les données vivent dans lib/connecteurs.ts (règles d'écriture en tête de
   fichier : outils du client seulement, aucun nom de code d'agent, aucun
   drapeau « prêt / en préparation » — règle de vente du 14/11).
   <OrbiteOutils>, <GrilleOutils> et <FamilleOutils> ne sont plus appelés
   ici ; lib/integrations.ts reste pour /offres/sur-mesure.
   ══════════════════════════════════════════════════════════════════════ */

const TOTAL = CONNECTEURS.length;

export const metadata: Metadata = {
  alternates: { canonical: "/en/integrations" },
  /* 19/12 : retirée du site (menu, pied, plan du site) à la demande de Teo, remplacée par /metiers */
  robots: { index: false, follow: false },
  title: "Integrations | Omega.AI",
  description: `Omega connects to ${TOTAL} tools: email, banking, accounting, CRM, e-commerce. Any that are missing are connected on a custom basis. Data stored in Paris, France.`,
};

/* Les 36 cases du mur, dans l'ordre d'affichage : la première rangée
   (et les 16 cases du téléphone) montre d'abord ce qu'une PME a le plus
   de chances d'utiliser. */
const MUR = [
  "Gmail", "Outlook", "WhatsApp Business", "Google Sheets", "Excel", "Pennylane",
  "Qonto", "Stripe", "Shopify", "HubSpot", "Google Calendar", "Google Business Profile",
  "Notion", "Google Drive", "Sage", "QuickBooks", "Odoo", "SAP",
  "Slack", "Microsoft Teams", "PayPal", "Revolut Business", "Airtable", "Dropbox",
  "Mailchimp", "Brevo", "Calendly", "Zoom", "Trello", "Asana",
  "Zendesk", "Intercom", "Facebook", "Instagram", "WordPress", "Zapier",
].flatMap((nom) => {
  const c = connecteur(nom);
  return c ? [aplatir(c)] : [];
});

const PORTES = [
  {
    icone: Plug,
    titre: "Its API",
    texte: "The vendor's official door. When it exists, Omega reads and writes through it.",
  },
  {
    icone: Webhook,
    titre: "Its notifications",
    texte: "The tool alerts Omega at every event: order, payment, form. The agent picks it up straight away.",
  },
  {
    icone: Database,
    titre: "Its database",
    texte: "Software installed on your premises or custom-built: Omega reads the database directly, read-only.",
  },
  {
    icone: FileSpreadsheet,
    titre: "Its exports",
    texte: "CSV, Excel, SFTP drop, documents received by email: even old software with no API can be connected.",
  },
];

const ACCES = [
  {
    icone: KeyRound,
    titre: "The vendor's official access",
    texte: "When the vendor provides access, the tool connects through it. You are the one who grants it, from your account.",
  },
  {
    icone: ShieldCheck,
    titre: "Only the rights needed",
    texte: "Omega starts read-only. Writing is only opened where you allow it, tool by tool.",
  },
  {
    icone: ScrollText,
    titre: "Everything is traced",
    texte: "Every action leaves a dated line in the log. You can remove access at any time, from the tool concerned.",
  },
];

const QUESTIONS: QuestionFaq[] = [
  {
    q: "Do I have to change software to use Omega?",
    r: "No. The agents connect to the tools you already have. If you'd rather make Omega your ERX, we bring your data over: customers, invoices, history.",
  },
  {
    q: "My tool isn't on the list. What happens?",
    r: "This list is not a limit. If your tool gives access to its data, through an API, exports or its database, we build the connection on a custom basis. We confirm it during the audit.",
  },
  {
    q: "How long does a connection take?",
    r: "Catalog connectors are set up during onboarding. A custom connection gets its price and timeline at the audit, before any commitment.",
  },
  {
    q: "Does Omega send messages on my behalf?",
    r: "Only if you decide so. At the start, every prepared message waits for someone on your side to review it. Then you set the threshold below which messages go out on their own.",
  },
  {
    q: "Where does my data go?",
    r: "It is stored in Paris, France, in an encrypted space kept separate from other customers'. AI models receive only what each task strictly needs. If you stop, you receive the full export.",
  },
  {
    q: "What if I change tools?",
    r: "The connection follows. You change accounting or email software: we reconnect the agent, and your rules and history stay in place.",
  },
];

export default function Integrations() {
  return (
    <PageShell>
      <Cadre>
        <div className="offres it-page">
          {/* ════════ 1 · LE TITRE DE PAGE, puis le mur de connecteurs ════════ */}
          <Section>
            <EnTeteSection
              niveau={1}
              haut
              pastille="Integrations"
              titre={`${TOTAL} tools, connected.`}
              suite="Yours too, if it's missing."
              chapo={
                <>
                   Email, banking, accounting, online store, CRM: Omega reads and writes where your teams already work. If Omega becomes your ERX, we bring over your history. Your data is stored in Paris, France, in an encrypted space. </>
              }
              actions={
                <>
                  <Bouton href="/en/reserver-un-audit" icone="calendrier">
                     Book a free audit </Bouton>
                  <Bouton href="#catalogue" icone="chevron">
                     Find my tool </Bouton>
                </>
              }
            />
            <MurConnecteurs cases={MUR} />
          </Section>

          {/* ════════ 2 · LE CATALOGUE ════════ */}
          <Section id="catalogue">
            <EnTeteSection
              pastille="Catalog"
              titre="Search for your tool."
              suite="Chances are it's there."
              chapo={
                <>
                   Each card says what Omega does with the tool: what it reads, what it prepares, what it updates. </>
              }
            />
            <CatalogueConnecteurs
              connecteurs={CONNECTEURS.map(aplatir)}
              familles={FAMILLES_CONNECTEURS}
            />
          </Section>

          {/* ════════ 3 · LE SUR-MESURE : les quatre portes d'entrée ════════ */}
          <Section>
            <EnTeteSection
              pastille="Custom"
              titre={<>Not on the list?</>}
              suite="We'll connect it anyway."
              chapo={
                <>
                   If a tool gives access to its data, we build the connection. Four entry points cover almost every case. </>
              }
            />
            <GrilleCartes colonnes={4}>
              {PORTES.map(({ icone: Icone, titre, texte }) => (
                <Carte
                  key={titre}
                  titre={titre}
                  texte={texte}
                  scene={
                    <Scene trame basse className="it-scene-icone">
                      <Icone aria-hidden size={56} strokeWidth={1} />
                    </Scene>
                  }
                />
              ))}
            </GrilleCartes>
          </Section>

          {/* ════════ 4 · LE RACCORDEMENT ════════ */}
          <Section>
            <EnTeteSection
              pastille="The connection"
              titre="Four steps, always in the same order."
              chapo={
                <>
                   Omega starts by reading. It only writes in the tools where you&apos;ve allowed it. </>
              }
            />
            <div className="it-cellule">
              <FriseRaccordement />
            </div>
          </Section>

          {/* ════════ 5 · CE QUE CONSOMME CHAQUE AGENT ════════ */}
          <Section>
            <EnTeteSection
              pastille="By agent"
              titre="Each agent, its tools."
              chapo={
                <>
                   An agent only connects to the software that holds the information it handles. </>
              }
            />
            <CartesSystemes
              className="it-agents"
              systemes={AGENT_CONNECTEURS.map((a) => ({
                slug: a.slug,
                role: a.role,
                /* aplati ici : CartesSystemes est un composant client, il
                   ne reçoit que du sérialisable, jamais simple-icons */
                outils: a.outils.flatMap((nom) => {
                  const c = connecteur(nom);
                  if (!c) return [];
                  const { hex, path, sigle } = aplatir(c);
                  return [{ title: c.nom, hex, path, sigle }];
                }),
              }))}
            />
          </Section>

          {/* ════════ 6 · LES ACCÈS ════════ */}
          <Section>
            <EnTeteSection
              pastille="Security"
              titre="Your access stays yours."
              suite="You grant it tool by tool and remove it whenever you like."
            />
            <GrilleCartes colonnes={3}>
              {ACCES.map(({ icone: Icone, titre, texte }) => (
                <Carte key={titre} titre={titre} texte={texte}>
                  {/* le pictogramme passe sous le texte dans <Carte> : il
                      est remonté en tête par `order` (voir .it-acces-icone) */}
                  <span aria-hidden className="it-acces-icone">
                    <Icone size={20} strokeWidth={1.5} />
                  </span>
                </Carte>
              ))}
            </GrilleCartes>
          </Section>

          {/* ════════ 7 · FAQ ════════ */}
          <Faq
            pastille="Frequently asked questions"
            titre="Questions about integrations"
            questions={QUESTIONS}
          />

          {/* ════════ 8 · L'APPEL ════════ */}
          <AppelPhoto
            src="/photos/regle-execution.jpg"
            cadrage="30% 60%"
            telephone="82%"
            titre="Let's list your tools."
            chapo={
              <>
                 During the audit, we go through each of your tools and what the agents can do with it. Any missing from the catalog get their price and timeline before any commitment. </>
            }
            actions={
              <Bouton href="/en/reserver-un-audit" icone="calendrier">
                 Book a free audit </Bouton>
            }
          />
        </div>
      </Cadre>
    </PageShell>
  );
}
