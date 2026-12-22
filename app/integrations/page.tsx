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
import PageShell from "@/components/PageShell";
import MurConnecteurs from "@/components/integrations/MurConnecteurs";
import CatalogueConnecteurs from "@/components/integrations/CatalogueConnecteurs";
import FriseRaccordement from "@/components/integrations/FriseRaccordement";
import CartesSystemes from "@/components/integrations/CartesSystemes";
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
} from "@/lib/connecteurs";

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
  alternates: { canonical: "/integrations" },
  /* 19/12 : retirée du site (menu, pied, plan du site) à la demande de Teo, remplacée par /metiers */
  robots: { index: false, follow: false },
  title: "Intégrations | Omega.AI",
  description: `Omega se branche sur ${TOTAL} outils : messagerie, banque, comptabilité, CRM, e-commerce. Ceux qui manquent se raccordent sur mesure. Données stockées à Paris, en France.`,
};

/* Les 36 cases du mur, dans l'ordre d'affichage : la première rangée
   (et les 16 cases du téléphone) montre d'abord ce qu'une PME a le plus
   de chances d'utiliser. */
const MUR = [
  "Gmail", "Outlook", "WhatsApp Business", "Google Sheets", "Excel", "Pennylane",
  "Qonto", "Stripe", "Shopify", "HubSpot", "Google Calendar", "Fiche d'établissement Google",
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
    titre: "Son API",
    texte: "La porte officielle de l'éditeur. Quand elle existe, c'est par elle qu'Omega lit et écrit.",
  },
  {
    icone: Webhook,
    titre: "Ses notifications",
    texte: "L'outil prévient Omega à chaque événement : commande, paiement, formulaire. L'agent s'en saisit aussitôt.",
  },
  {
    icone: Database,
    titre: "Sa base de données",
    texte: "Logiciel installé chez vous ou fait sur mesure : Omega lit la base directement, en lecture seule.",
  },
  {
    icone: FileSpreadsheet,
    titre: "Ses exports",
    texte: "CSV, Excel, dépôt SFTP, pièces reçues par e-mail : même un logiciel ancien, sans API, se raccorde.",
  },
];

const ACCES = [
  {
    icone: KeyRound,
    titre: "L'accès officiel de l'éditeur",
    texte: "Quand l'éditeur prévoit un accès, c'est par lui que l'outil se raccorde. C'est vous qui l'accordez, depuis votre compte.",
  },
  {
    icone: ShieldCheck,
    titre: "Des droits au plus juste",
    texte: "Omega commence en lecture seule. L'écriture ne s'ouvre que là où vous l'autorisez, outil par outil.",
  },
  {
    icone: ScrollText,
    titre: "Tout est tracé",
    texte: "Chaque action laisse une ligne datée au journal. Vous retirez un accès à tout moment, depuis l'outil concerné.",
  },
];

const QUESTIONS: QuestionFaq[] = [
  {
    q: "Faut-il changer de logiciel pour utiliser Omega ?",
    r: "Non. Les agents se branchent sur les outils que vous avez déjà. Si vous préférez faire d'Omega votre ERX, nous reprenons vos données : clients, factures, historique.",
  },
  {
    q: "Mon outil n'est pas dans la liste. Que se passe-t-il ?",
    r: "Cette liste n'est pas une limite. Si votre outil donne accès à ses données, par une API, des exports ou sa base, nous construisons le raccordement sur mesure. Nous vous le confirmons pendant l'audit.",
  },
  {
    q: "Combien de temps prend un raccordement ?",
    r: "Les connecteurs du catalogue sont posés pendant la mise en place. Un raccordement sur mesure reçoit son prix et son délai à l'audit, avant tout engagement.",
  },
  {
    q: "Omega envoie-t-il des messages à ma place ?",
    r: "Seulement si vous le décidez. Au départ, chaque message préparé attend que quelqu'un de chez vous le relise. Ensuite, vous réglez le seuil sous lequel les envois partent seuls.",
  },
  {
    q: "Où vont mes données ?",
    r: "Elles sont stockées à Paris, en France, dans un espace chiffré et séparé de celui des autres clients. Les modèles d'intelligence artificielle ne reçoivent que le strict nécessaire à chaque tâche. Si vous arrêtez, vous recevez l'export complet.",
  },
  {
    q: "Et si je change d'outil ?",
    r: "Le raccordement suit. Vous changez de logiciel de comptabilité ou de messagerie : nous rebranchons l'agent, et vos règles comme votre historique restent en place.",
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
              pastille="Intégrations"
              titre={`${TOTAL} outils, branchés.`}
              suite="Le vôtre aussi, s'il manque."
              chapo={
                <>
                  Messagerie, banque, comptabilité, boutique, CRM&nbsp;: Omega lit et écrit là où vos équipes travaillent déjà. Si Omega devient votre ERX, nous reprenons votre historique. Vos données sont stockées à Paris, en France, dans un espace chiffré.
                </>
              }
              actions={
                <>
                  <Bouton href="/reserver-un-audit" icone="calendrier">
                    Réserver un audit offert
                  </Bouton>
                  <Bouton href="#catalogue" icone="chevron">
                    Chercher mon outil
                  </Bouton>
                </>
              }
            />
            <MurConnecteurs cases={MUR} />
          </Section>

          {/* ════════ 2 · LE CATALOGUE ════════ */}
          <Section id="catalogue">
            <EnTeteSection
              pastille="Catalogue"
              titre="Cherchez votre outil."
              suite="Il a toutes les chances d'y être."
              chapo={
                <>
                  Chaque fiche dit ce qu&apos;Omega fait de l&apos;outil&nbsp;: ce qu&apos;il y lit, ce qu&apos;il prépare, ce qu&apos;il met à jour.
                </>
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
              pastille="Sur mesure"
              titre={<>Pas dans la liste&nbsp;?</>}
              suite="Nous le branchons quand même."
              chapo={
                <>
                  Si un outil donne accès à ses données, nous construisons le raccordement. Quatre portes d&apos;entrée couvrent presque tous les cas.
                </>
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
              pastille="Le raccordement"
              titre="Quatre étapes, toujours dans le même ordre."
              chapo={
                <>
                  Omega commence par lire. Il n&apos;écrit que dans les outils où vous l&apos;avez autorisé.
                </>
              }
            />
            <div className="it-cellule">
              <FriseRaccordement />
            </div>
          </Section>

          {/* ════════ 5 · CE QUE CONSOMME CHAQUE AGENT ════════ */}
          <Section>
            <EnTeteSection
              pastille="Par agent"
              titre="Chaque agent, ses outils."
              chapo={
                <>
                  Un agent ne se branche que sur les logiciels où se trouve l&apos;information qu&apos;il traite.
                </>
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
              pastille="Sécurité"
              titre="Vos accès restent à vous."
              suite="Vous les accordez outil par outil et les retirez quand vous voulez."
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
            pastille="Questions fréquentes"
            titre="Questions sur les intégrations"
            questions={QUESTIONS}
          />

          {/* ════════ 8 · L'APPEL ════════ */}
          <AppelPhoto
            src="/photos/regle-execution.jpg"
            cadrage="30% 60%"
            telephone="82%"
            titre="Faisons la liste de vos outils."
            chapo={
              <>
                Pendant l&apos;audit, nous passons en revue chacun de vos outils et ce que les agents peuvent en faire. Ceux qui manquent au catalogue reçoivent leur prix et leur délai avant tout engagement.
              </>
            }
            actions={
              <Bouton href="/reserver-un-audit" icone="calendrier">
                Réserver un audit offert
              </Bouton>
            }
          />
        </div>
      </Cadre>
    </PageShell>
  );
}
