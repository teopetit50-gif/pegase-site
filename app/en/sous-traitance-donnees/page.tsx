/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/sous-traitance-donnees/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { langues } from "@/lib/seo";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import PageLegale, { type SectionLegale } from "@/components/en/legal/PageLegale";
import { COURRIEL } from "@/lib/en/reservation";
import { titreSite } from "@/components/en/espace2/portail";

/* ══════════════════════════════════════════════════════════════════════
   /sous-traitance-donnees — l'accord de sous-traitance (article 28 du RGPD)

   27/11/2026 — PREMIÈRE VERSION, annexée aux conditions générales
   (/conditions-generales). Les services achats des groupes la demandent
   avant de signer ; /vos-donnees annonçait déjà « ce que le contrat
   garantit » sans qu'aucun contrat ne soit publié.

   La trame suit la liste obligatoire de l'article 28.3 du RGPD. Les
   garanties décrites (Paris, cloisonnement, chiffrement, jetons
   nominatifs, journal, validation avant envoi, aucun entraînement,
   rétention de 30 jours au plus chez le fournisseur de modèles) sont
   celles que /vos-donnees publie déjà : rien de neuf n'est promis.

   ⚠ LES NOMS DES SOUS-TRAITANTS NE SONT PAS PUBLIÉS, comme sur
   /vos-donnees (« on ne nomme jamais nos outils ») : la page décrit des
   catégories, et la liste nominative, avec pays et garanties, est annexée
   au contrat signé et communiquée sur demande. Cette annexe doit exister
   avant la première signature.

   ⚠ CE QUI EST CHOISI ET DOIT ÊTRE TENU :
     · notification d'une violation de données sous 24 heures (Yacer, 14/12) ;
     · effacement de la base 30 jours après la fin du contrat ; les sauvegardes
       chiffrées s'effacent à la fin de leur cycle (Yacer, 14/12)
       (c'était le délai « écrit au contrat » que /vos-donnees annonçait
       sans contrat) — vérifier que la rotation des sauvegardes de la base
       le permet ;
     · accord écrit préalable du client avant tout nouveau sous-traitant
       ultérieur (Yacer, 14/12).
     · Les transferts hors UE sont décrits sans affirmer de région : la
       région de l'instance qui fait tourner les moteurs n'a jamais été
       relevée (note de /vos-donnees).

   23/12/2026 — les deux modes d'envoi, validé ou automatique, au choix du
   client (Teo) : « description du traitement » et « securite », comme les
   conditions générales.

   ⚠ À FAIRE RELIRE PAR UN AVOCAT.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: langues("/en/sous-traitance-donnees"),
  title: titreSite("Data processing agreement"),
  description:
    "Omega.AI data processing agreement (article 28 of the GDPR): description of processing, security, sub-processors, data breaches, deletion and audits.",
};

const SECTIONS: SectionLegale[] = [
  {
    id: "objet",
    h: "Subject",
    p: [
      "This agreement sets the conditions under which ORVAL CONSULTING, which provides the Omega.AI offers and is hereinafter referred to as “Omega”, processes personal data on behalf of the Customer, in accordance with article 28 of the General Data Protection Regulation (GDPR).",
      "It is annexed to the terms and conditions and accepted at the same time. Terms defined in the terms and conditions have the same meaning here. For everything relating to personal data, this agreement prevails over the terms and conditions.",
    ],
  },
  {
    id: "roles",
    h: "Roles of the parties",
    p: "For personal data contained in the Customer Data, the Customer is the data controller: it determines the purposes and means of processing. Omega is the processor: it processes the data solely to provide the Service. For data used to manage the business relationship (User accounts, invoicing, support), Omega is the data controller, and this agreement does not apply.",
  },
  {
    id: "description-du-traitement",
    h: "Description of the processing",
    p: [
      "Nature of operations: hosting and storage of data; reading and analysis of documents and messages by AI; preparation of follow-ups, replies, accounting entries and checks; sending of messages approved by the Customer or that it has chosen to send automatically; logging of actions; backup; export and deletion.",
      "Purpose: to provide the Customer with the subscribed Service, meaning the management of its sales, purchasing, inventory, banking, accounting and exchanges with its customers and suppliers, as well as the preliminary analysis of its files.",
      "Data subjects: the Customer's customers, prospects, suppliers, employees and Users, and their contacts.",
      "Categories of data: identity and contact details (name, job title, email, phone, address); commercial and accounting data (quotes, orders, invoices, amounts, due dates, history of exchanges); third-party bank details, such as a supplier's bank account details; content of emails, WhatsApp messages and attachments received on connected tools; login data and User action logs.",
      "The Service is not intended for sensitive data within the meaning of article 9 of the GDPR, such as health data. Such data may only be added after a written agreement setting out the safeguards.",
      "Duration: the term of the contract, then the deletion period set out in the “End of processing” article.",
    ],
  },
  {
    id: "instructions",
    h: "Customer instructions",
    p: "Omega processes the data only on documented instructions from the Customer. These instructions consist of the contract, the configuration of the Service and the approvals given by Users. Omega uses the data for no other purpose, does not sell it and does not use it to train a model. If an instruction seems to it to breach the GDPR or another data protection rule, Omega informs the Customer immediately. If Union or Member State law requires it to carry out processing, it informs the Customer beforehand, unless that law prohibits it.",
  },
  {
    id: "confidentialite",
    h: "Confidentiality",
    p: "Only people who need it to provide, install or support the Service have access to the data. They are bound to confidentiality by contract or by a legal obligation, and are informed of data protection rules.",
  },
  {
    id: "securite",
    h: "Security",
    p: [
      "Omega implements the appropriate technical and organizational measures provided for by article 32 of the GDPR, including the following.",
      "Database hosted in Paris, France, with no replication of the database outside the European Union. An isolated space for each Customer: its data is never mixed with another's.",
      "Encryption of data in transit (TLS) and at rest. Access through named tokens, revocable on simple request, and staff access limited to need.",
      "Two-factor authentication required for every account.",
      "Messages to third parties follow the Customer's choice, for each type of message: approval by an authorized User, or automatic sending within the limits the Customer has set. Unless the Customer chooses otherwise, approval applies. A log of every action (date, agent, decision, recipient), which the Customer can view and export.",
      "Regular database backups. AI model providers committed to not training their models on the data and not keeping it for more than thirty days, unless required by law.",
      "Where the Quote provides for installation on the Customer's servers, hosting and backups are the Customer's responsibility.",
      "Omega reviews these measures to keep up with the state of the art. It may change them, provided it never lowers the level of protection.",
    ],
  },
  {
    id: "sous-traitants-ulterieurs",
    h: "Sub-processors",
    p: [
      "The Customer authorizes Omega to use sub-processors for the following categories: database hosting, orchestration of automations and provision of artificial intelligence models. Tools the Customer was already using and connects to the Service, such as its email or WhatsApp account, remain its responsibility and are not Omega's sub-processors.",
      "The named list of sub-processors, with their country and the safeguards governing their involvement, is annexed to the contract and provided on simple request.",
      "Omega adds or replaces a sub-processor only with the Customer's prior written consent.",
      "Omega imposes on each sub-processor, by contract, data protection obligations at least equivalent to those of this agreement, and remains fully liable to the Customer for their compliance.",
    ],
  },
  {
    id: "transferts",
    h: "Transfers outside the European Union",
    p: "The Customer's database is hosted in the European Union. If a sub-processor processes data outside the European Economic Area, or may access it from a third country, the transfer only takes place if it is covered by an adequacy decision of the European Commission, such as the EU–US Data Privacy Framework, or by the standard contractual clauses adopted by the Commission. The named list states, for each sub-processor, the applicable country and safeguard.",
  },
  {
    id: "droits-des-personnes",
    h: "Rights of data subjects",
    p: "If a person contacts Omega directly to exercise their rights (access, rectification, erasure, restriction, objection, portability), Omega forwards the request to the Customer without delay and does not answer it itself, unless instructed by the Customer. It helps the Customer respond, in particular through the Service's export, editing and deletion features.",
  },
  {
    id: "violations-de-donnees",
    h: "Data breaches",
    p: "Omega notifies the Customer of any personal data breach no later than twenty-four hours after becoming aware of it, by email to the Customer's contact address. The notification describes, as soon as they are known, the nature of the breach, the categories and approximate number of people and records concerned, its likely consequences and the measures taken or proposed. Omega helps the Customer notify the CNIL and, where applicable, the people concerned.",
  },
  {
    id: "assistance",
    h: "Assistance to the Customer",
    p: "Omega helps the Customer, by providing the information it has, to ensure the security of processing, to carry out a data protection impact assessment where required and, where applicable, to consult the CNIL.",
  },
  {
    id: "fin-du-traitement",
    h: "End of processing",
    p: [
      "At the end of the contract, Omega provides the Customer, on request and free of charge, with a complete export of its data in a standard format, under the conditions of the “Reversibility and end of contract” article of the terms and conditions.",
      "Thirty days after the end of the contract, or earlier if the Customer requests it in writing, Omega deletes the database containing the Customer Data, and confirms this in writing on request. Encrypted backups are then deleted automatically at the end of their retention cycle. Only data that Union or Member State law requires Omega to keep is retained, and only for the period it sets.",
    ],
  },
  {
    id: "documentation-et-audits",
    h: "Documentation and audits",
    p: [
      "Omega keeps a record of the processing it carries out on behalf of its customers (article 30.2 of the GDPR). It makes available to the Customer the information needed to demonstrate compliance with this agreement.",
      "The Customer may have an audit carried out once a year, or at any time after a data breach, by giving Omega at least thirty days' notice. The audit is carried out by the Customer or by an independent auditor who is not a competitor of Omega and is bound to confidentiality. It takes place during business hours, without disrupting the Service or giving access to other customers' data. Its costs are borne by the Customer.",
    ],
  },
  {
    id: "responsabilite",
    h: "Liability",
    p: "Each party is responsible for the obligations the GDPR imposes on it. Between the parties, liability under this agreement is governed by the “Liability” article of the terms and conditions, without prejudice to the rights data subjects hold under the GDPR.",
  },
  {
    id: "contact",
    h: "Contact",
    p: `Any question about this agreement, any request for the named list of sub-processors and any notification should be sent to ${COURRIEL}. Omega's safeguards are also detailed on the “Where your data goes” page.`,
  },
];

export default function SousTraitanceDonneesPage() {
  return (
    <PageShell>
      <Cadre>
        <PageLegale
          titre="Data processing agreement"
          maj="Data processing agreement (article 28 of the GDPR), annexed to the terms and conditions. Version of December 23, 2026. This English translation is provided for convenience; the French version prevails."
          sections={SECTIONS}
        />
      </Cadre>
    </PageShell>
  );
}
