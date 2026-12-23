/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/conditions-generales/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { langues } from "@/lib/seo";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import PageLegale, { type SectionLegale } from "@/components/en/legal/PageLegale";
import { COURRIEL } from "@/lib/en/reservation";
import { titreSite } from "@/components/en/espace2/portail";

/* ══════════════════════════════════════════════════════════════════════
   /conditions-generales — conditions générales de vente et d'utilisation

   07/12/2026 — PLUS AUCUN PRIX PUBLIC (Teo). L'article « Prix » ne cite
   plus aucun montant : tous les prix (ERX, installation, pièce, stockage
   au-delà de 50 Go, analyse préalable) sont fixés au Devis. L'analyse
   préalable est facturée au prix annoncé dans la proposition. La version
   passe au 7 décembre 2026.

   27/11/2026 — PREMIÈRE VERSION. Teo : « fais tout ça, choisis le mieux et
   mets sur le site ». Le site n'avait que des mentions légales ; un ERP
   qui traite les données de ses clients doit publier ses conditions, et
   le contrat de sous-traitance qui les accompagne
   (/sous-traitance-donnees).

   D'OÙ VIENNENT LES FAITS. Tout ce qui décrit l'offre est recopié de la
   page /tarifs du 27/11 (ERX à 34,90 € HT par utilisateur et par mois,
   packs installés une fois, IA à la pièce, analyse préalable à 390 € HT
   remboursée si le client signe, 50 Go inclus puis 15 € HT par tranche de
   25 Go, carte ou SEPA, rien n'est débité avant la fin de l'installation)
   et de /vos-donnees (Paris, validation avant envoi, journal, export
   sans frais, aucun entraînement). Si un prix change sur /tarifs, il
   change ici le même jour.

   CE QUI A ÉTÉ CHOISI (aucune page ne le disait ; Teo a délégué le choix) :
     · ERX au mois, sans durée minimale sauf devis, résiliable à tout
       moment avec effet à la fin du mois en cours. Cohérent avec /tarifs,
       qui renvoie les « conditions de sortie » au devis.
     · Support : réponse au plus tard le jour ouvré suivant.
     · Disponibilité : un OBJECTIF de 99,5 % par mois, pas une garantie
       assortie de pénalités.
     · Responsabilité plafonnée aux sommes HT payées sur les douze derniers
       mois, dommages indirects exclus, sauf faute lourde ou dolosive.
     · L'analyse préalable est remboursée si le devis est signé dans les
       trois mois suivant sa remise.
     · Omega peut citer le client comme référence, sauf refus écrit.
     · 27/11, soir — GARANTIE DE REMBOURSEMENT 30 JOURS (Teo : « mets-la
       dans les CGV »). Elle était affichée par le module de réservation
       (components/reservation/PriseDeCreneau.tsx, sous le prix de
       l'abonnement) sans exister au contrat. Choix : elle couvre
       l'abonnement (ERX et pièces, y compris l'annuel payé d'avance), une
       fois par client ; l'installation et le sur-mesure en sont exclus sauf
       devis contraire. Si Teo veut y inclure l'installation, c'est ici.
     · Omega peut arrêter l'abonnement ou un module avec trois mois de
       préavis ; une installation abandonnée se paie au prorata.
     · Prélèvement SEPA annoncé au moins deux jours avant l'échéance.
     · 23/12 — LES DEUX MODES D'ENVOI (Teo : « soit il veut que ça s'envoie
       tout seul, ou alors que ce soit validé, c'est lui qui choisit »). La
       version du 7/12 disait qu'aucun envoi ne partait sans validation. Par
       défaut, tout est validé ; la comptabilité l'est toujours. L'exclusion
       de responsabilité d'Omega n'a PAS été étendue aux envois automatiques :
       à trancher avec l'avocat.
     Relecture du 27/11 (agent relecteur) appliquée. Restent à trancher par
     un avocat : le plafond de responsabilité (douze mois, peut-être trop bas
     face à une perte de données) et l'intitulé du tribunal.
     ⚠ /tarifs ne dit pas encore « en dehors de l'analyse préalable » ni le
     délai de trois mois pour le remboursement de l'analyse.

   ⚠ L'ÉDITEUR. Le contrat est conclu avec ORVAL CONSULTING, la société qui
   édite le site (mêmes identifiants que /mentions-legales). Le jour où
   Omega est immatriculée, remplacer la fiche du prestataire ici, dans
   /sous-traitance-donnees et dans /mentions-legales.

   ⚠ À FAIRE RELIRE PAR UN AVOCAT. Le texte est écrit pour être juste et
   prudent, pas validé par un professionnel du droit.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: langues("/en/conditions-generales"),
  title: titreSite("Terms and conditions"),
  description:
    "Omega.AI terms of sale and use: ERX subscription, pack installation, AI per task, payment, termination, reversibility, liability.",
};

const SECTIONS: SectionLegale[] = [
  {
    id: "objet",
    h: "Purpose and scope",
    p: [
      "These terms and conditions govern the sale and use of Omega.AI offers: the ERX subscription, the installation of automation packs, the processing of tasks by AI and custom development.",
      "They are intended exclusively for professionals, meaning businesses and people acting for the purposes of their trade. They apply to every order and prevail over the Customer's general terms of purchase, unless otherwise agreed in writing.",
    ],
  },
  {
    id: "prestataire",
    h: "The provider",
    p: "Omega.AI offers are provided by ORVAL CONSULTING, hereinafter referred to as “Omega”.",
    fiche: [
      ["Company name", "ORVAL CONSULTING"],
      ["Legal form", "SASU with share capital of €500.00"],
      ["Registered office", "49 rue de Ponthieu, 75008 Paris, France"],
      ["RCS", "Paris 981 724 602"],
      ["EU VAT number", "FR66981724602"],
      ["Email", COURRIEL],
    ],
  },
  {
    id: "definitions",
    h: "Definitions",
    p: [
      "“Customer”: the professional who subscribes to an offer. “User”: any person the Customer authorizes to log in to the Service, with a named account.",
      "“Service”: all the offers subscribed to, meaning the ERX (the online business software and its modules), the installed automations and the processing of tasks by AI.",
      "“Pack”: a set of automations installed for the Customer. “Task”: a piece of work done by the AI, for example a follow-up sent, a request handled or an invoice read.",
      "“Quote”: the written proposal accepted by the Customer, which sets the scope, the prices and any special conditions. “Customer Data”: the information and documents that the Customer or its Users put into the Service, or that the Service receives on their behalf.",
    ],
  },
  {
    id: "formation-du-contrat",
    h: "Formation of the contract and applicable documents",
    p: [
      "The contract is formed when the Customer accepts the Quote, by signature or online approval. Acceptance includes acceptance of these terms and conditions and of the data processing agreement, published on the “Data processing agreement” page and annexed to them.",
      "In the event of any conflict, the documents apply in the following order: the Quote and its special conditions, then the data processing agreement for everything relating to personal data, then these terms and conditions.",
    ],
  },
  {
    id: "analyse-prealable",
    h: "Preliminary analysis",
    p: "Before signing, Omega may analyze the files and data the Customer entrusts to it in order to set the firm price of the installation and the price per task. This analysis is invoiced at the price stated by Omega in its proposal, which the Customer accepts before it begins. It is refunded, by deduction from the first invoice, if the Customer signs the resulting Quote within three months of receiving it. Ordering the preliminary analysis implies acceptance of these terms and conditions and of the data processing agreement. Files provided for the analysis are processed under the terms of that agreement, then deleted at the end of those three months if no contract is signed.",
  },
  {
    id: "service",
    h: "Description of the Service",
    p: [
      "The ERX is online business software. It includes the six modules presented on the website. Each User has their own account, so that every approval is attributed to an identified person. The Customer has 50 GB of document storage, shared among all its Users.",
      "Automation packs are installed by Omega according to the scope of the Quote: configuration of the chosen automations, approval rules before sending, connection of the Customer's tools and go-live.",
      "The automations and the AI prepare follow-ups, replies, accounting entries and checks. For each type of message sent to a third party, the Customer chooses: it waits for the approval of an authorized User, or it is sent automatically within the limits the Customer has set. Unless the Customer chooses otherwise, every message waits for approval. The Customer can change this choice at any time. Accounting entries are always approved by a User. Every action is recorded in the Service log, with its author and date.",
    ],
  },
  {
    id: "installation",
    h: "Installation and go-live",
    p: [
      "Installing a pack generally takes two to four weeks from the installation meeting. This timeline assumes the Customer provides the requested access, data and approvals on time. Any delay on the Customer's side pushes back the go-live accordingly.",
      "Omega notifies the go-live by email. The Customer then has eight business days to report in writing any defect that prevents the use set out in the Quote; Omega corrects it within a reasonable time. If nothing is reported within that period, the go-live is deemed accepted.",
      "A specific connection, such as a link to uncommon software or the transfer of historical data, is priced in the Quote before any commitment, never during the project.",
    ],
  },
  {
    id: "prix",
    h: "Price",
    p: [
      "Omega does not publish a price list. The price of the ERX, per User per month with no minimum number of Users, the price of installing each pack, the price per task and, where applicable, the price of storage beyond the 50 GB included, in blocks of 25 GB, are set in the Quote, after the audit. Only the Quote is binding.",
      "Prices are exclusive of tax; VAT is added at the applicable rate. Prices set in the Quote remain fixed for the period it specifies. Otherwise, Omega may change its prices by notifying the Customer by email at least thirty days in advance. A Customer who refuses the increase may terminate before it takes effect, at no cost.",
    ],
  },
  {
    id: "facturation-et-paiement",
    h: "Invoicing and payment",
    p: [
      "The payment method, card or SEPA direct debit, is registered on a secure page when the installation is booked. Apart from the preliminary analysis, nothing is charged before the installation is complete. The Customer agrees that each SEPA direct debit will be announced at least two days before its due date, by invoice or by email.",
      "Installing a pack is invoiced once, at go-live. The ERX is invoiced monthly, in advance, from go-live, based on the number of active Users. Tasks are invoiced monthly, in arrears, based on what the AI processed during the month. Invoices are payable on receipt, by debit from the registered payment method.",
      "Any late payment automatically incurs penalties equal to three times the legal interest rate and a fixed indemnity of €40 for collection costs (article L. 441-10 of the French Commercial Code). If an invoice remains unpaid fifteen days after a formal notice by email, Omega may suspend access to the Service until payment, without the Customer Data being deleted during the suspension.",
    ],
  },
  {
    id: "garantie-de-remboursement",
    h: "Money-back guarantee",
    p: [
      "For thirty days after go-live, a Customer who is not satisfied may request by email a full refund of the amounts paid for the subscription, meaning the ERX and the tasks, including an annual installment paid in advance. Omega refunds to the payment method used, within fourteen days of the request.",
      "The request terminates the contract. The Customer receives the export of its data under the conditions of the “Reversibility and end of contract” article. The guarantee applies once per Customer, for its first subscription. It does not cover pack installation or custom development, unless the Quote provides for it, nor the preliminary analysis.",
    ],
  },
  {
    id: "duree-et-resiliation",
    h: "Term and termination",
    p: [
      "Unless a commitment period is set in the Quote, the ERX subscription is monthly and renews each month. The Customer may terminate it at any time by email; termination takes effect at the end of the current month, and the month started remains due. A completed pack installation remains due, and tasks processed up to the effective date are invoiced. If the Customer withdraws during installation, the work already done is invoiced in proportion to its progress, up to the price set in the Quote.",
      "Omega may end the subscription or stop providing a module by notifying the Customer by email at least three months in advance. The Customer then keeps its right to export its data.",
      "Either party may terminate the contract in the event of a serious breach by the other, thirty days after a formal notice that has remained without effect, without prejudice to any damages it may claim.",
    ],
  },
  {
    id: "reversibilite",
    h: "Reversibility and end of contract",
    p: [
      "The Customer can export its data at any time from the Service. At the end of the contract, Omega provides free of charge, on simple request, a complete export of its data in a standard, readable format, together with a description of its automations in readable files.",
      "The Customer has thirty days after the end of the contract to request this export, which Omega provides before any deletion. After that period, the Customer Data is deleted under the conditions of the data processing agreement.",
    ],
  },
  {
    id: "obligations-du-client",
    h: "Customer obligations",
    p: [
      "The Customer keeps its login details confidential, designates the Users authorized to approve messages and promptly removes access for any User who leaves the company. It is responsible for use of the Service made with its accounts.",
      "The Customer warrants that it has the right to process the data it puts into the Service, that it has informed the people concerned and that its use of the Service, in particular the messages it approves or has chosen to send automatically, complies with the law. It shall not put into the Service sensitive data within the meaning of article 9 of the GDPR, such as health data, without prior written agreement setting out the safeguards.",
      "The Customer shall not use the Service to send unsolicited messages in breach of the law, attempt to bypass its security measures, resell access to it or decompile it, except where permitted by article L. 122-6-1 of the French Intellectual Property Code.",
    ],
  },
  {
    id: "agents-et-ia",
    h: "Agents and artificial intelligence",
    p: [
      "What the AI prepares (follow-ups, replies, entries, checks, summaries) remains a proposal until a User has approved it, except for the messages the Customer has chosen to send automatically. These proposals may contain errors or omissions, and the Customer reviews them before approving them. A proposal approved by a User, or sent automatically within the limits set by the Customer, binds the Customer as if it had written it itself.",
      "Automatic checks, for example on changed bank details or a duplicate invoice, reduce a risk without eliminating it. They do not relieve the Customer of its own checks, nor of its accountant's advice on its accounting and tax obligations.",
      "Customer Data is not used to train an artificial intelligence model, neither at Omega nor at its suppliers.",
    ],
  },
  {
    id: "disponibilite-et-support",
    h: "Availability and support",
    p: [
      "Omega uses reasonable means to keep the Service continuously available. Its target is 99.5% availability per month, excluding scheduled maintenance; this is a target, not a guarantee backed by penalties. Scheduled maintenance is announced at least forty-eight hours in advance where possible, and preferably outside business hours.",
      `Support can be reached by email (${COURRIEL}) and by WhatsApp, on business days. Omega answers every request by the next business day at the latest; an incident that blocks use of the Service is handled as a priority.`,
    ],
  },
  {
    id: "propriete-intellectuelle",
    h: "Intellectual property",
    p: [
      "Omega grants the Customer, for the term of the contract, a personal, non-exclusive and non-transferable right to use the Service for the purposes of its business. The software, the automations, the processing models, the instructions given to the AI, the documentation and the trademarks remain the property of Omega or its licensors.",
      "The same applies to custom development, unless an express assignment is provided for in the Quote: the Customer may use it under the same conditions as the rest of the Service. At the end of the contract, it may use for its internal needs the export files of its automations that were provided to it.",
      "The Customer remains the owner of the Customer Data and of the documents produced with the Service. Omega may freely use any suggestions for improvement the Customer sends it.",
    ],
  },
  {
    id: "donnees-personnelles",
    h: "Personal data",
    p: [
      "For personal data contained in the Customer Data, the Customer is the data controller and Omega acts as processor, under the conditions of the data processing agreement annexed hereto.",
      `For the data needed to manage the business relationship (User accounts, invoicing, exchanges with support), Omega is the data controller. This data is used solely to perform the contract and meet its legal obligations. It is kept for the term of the contract, then archived for the period required by law, i.e. ten years for accounting records. Data subjects exercise their rights by writing to ${COURRIEL} and may lodge a complaint with the CNIL (the French data protection authority).`,
    ],
  },
  {
    id: "confidentialite",
    h: "Confidentiality",
    p: "Each party keeps confidential the other's information it learns in connection with the contract, in particular the Customer Data, the prices in the Quote and the workings of the Service, and uses it only to perform the contract. This obligation lasts for the term of the contract and three years after it ends. It does not cover public information or information that an authority or the law requires to be disclosed.",
  },
  {
    id: "responsabilite",
    h: "Liability",
    p: [
      "Omega is bound by an obligation of means. It is not liable for the consequences of a proposal approved by a User, an error in the data supplied by the Customer, or a failure of a third-party tool the Customer has connected to the Service.",
      "Neither party is liable to the other for indirect damage, such as loss of revenue, customers or reputation. Omega's total liability under the contract, for all causes combined, is limited to the amount excluding tax paid by the Customer during the twelve months preceding the event giving rise to the claim.",
      "These limits do not apply in the event of gross negligence or willful misconduct, to personal injury, or where the law prohibits them.",
    ],
  },
  {
    id: "force-majeure",
    h: "Force majeure",
    p: "Neither party is liable for a failure caused by force majeure within the meaning of article 1218 of the French Civil Code. If the impediment lasts more than thirty days, either party may terminate the contract by email, without compensation.",
  },
  {
    id: "reference-commerciale",
    h: "Commercial reference",
    p: "Omega may cite the Customer's name and logo as a commercial reference, on its website and in its presentations, without ever disclosing its data. The Customer may object at any time, by simple email.",
  },
  {
    id: "modification",
    h: "Changes to the terms",
    p: "Omega may change these terms and conditions. The new version is published on this page and notified to the Customer by email at least thirty days before it takes effect. A Customer who refuses it may terminate the contract before that date, at no cost.",
  },
  {
    id: "droit-applicable",
    h: "Governing law and disputes",
    p: "The contract is governed by French law. The parties first seek an amicable solution for thirty days from the written complaint of either of them. Failing that, where the Customer is a trader, any dispute relating to the contract falls under the exclusive jurisdiction of the Paris economic activities court (formerly the commercial court); in other cases, of the court with jurisdiction under ordinary law.",
  },
];

export default function ConditionsGeneralesPage() {
  return (
    <PageShell>
      <Cadre>
        <PageLegale
          titre="Terms and conditions"
          maj="Version of December 23, 2026. This English translation is provided for convenience; the French version prevails."
          sections={SECTIONS}
        />
      </Cadre>
    </PageShell>
  );
}
