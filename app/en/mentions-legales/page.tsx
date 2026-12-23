/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/mentions-legales/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { langues } from "@/lib/seo";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import PageLegale, { type SectionLegale } from "@/components/en/legal/PageLegale";
import { COURRIEL, TELEPHONE_AFFICHE } from "@/lib/en/reservation";
import { titreSite } from "@/components/en/espace2/portail";

/* ══════════════════════════════════════════════════════════════════════
   /mentions-legales

   23/11/2026 — LA PAGE REVIENT. Elle avait été retirée le 15/09 (commit
   d9e8acb) parce que la société n'était pas immatriculée et qu'une page
   sans identité légale se lisait comme un site inachevé. Décision de Teo
   du 23/11 : l'éditeur du site est ORVAL CONSULTING, la SASU de Yacer
   Zozi, qui en est le directeur de la publication. Les identifiants sont
   ceux que la société publie elle-même sur orvalconsulting.com
   (/mentions-legales, relevés le 23/11/2026) — aucun n'est inventé.

   La trame suit celle d'Orval (éditeur en fiche, directeur de la
   publication, hébergeur, propriété intellectuelle, marques de tiers,
   responsabilité, données, droit applicable) ; les sections propres à ce
   site (hébergement des données, mesure d'audience, modèles, crédits
   photo) reviennent du texte du 08/09, revérifiées une à une.

   ⚠ CE QUI EST VOLONTAIREMENT NEUTRE. La propriété des contenus, des
   noms d'offres et du code n'est attribuée à personne nommément : l'éditeur
   légal est Orval Consulting, le produit est celui d'Omega, et la page ne
   tranche pas cette question à leur place. Même raison pour le téléphone
   et l'e-mail : ce sont ceux du site (lib/reservation), pas ceux d'Orval.

   ⚠ LE JOUR OÙ OMEGA EST IMMATRICULÉE : remplacer la fiche EDITEUR et le
   directeur de la publication par ceux de la nouvelle société, et rien
   d'autre.

   Le nom de l'hébergeur est la SEULE exception à la règle « on ne nomme
   jamais nos outils » : la LCEN (art. 6 III) impose de le publier avec
   son adresse.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: langues("/en/mentions-legales"),
  title: titreSite("Legal notice"),
  description:
    "Legal notice for omegaai.fr: publisher, publication director, hosting, personal data, intellectual property.",
};

const SECTIONS: SectionLegale[] = [
  {
    id: "editeur",
    h: "Website publisher",
    p: "The omegaai.fr website, which presents the Omega.AI offers, is published by ORVAL CONSULTING.",
    fiche: [
      ["Company name", "ORVAL CONSULTING"],
      ["Legal form", "SASU (French simplified joint-stock company with a single shareholder) with share capital of €500.00"],
      ["Registered office", "49 rue de Ponthieu, 75008 Paris, France"],
      ["SIREN", "981 724 602"],
      ["SIRET (head office)", "981 724 602 00017"],
      ["RCS", "Paris 981 724 602"],
      ["EU VAT number", "FR66981724602"],
      ["Phone", TELEPHONE_AFFICHE],
      ["Email", COURRIEL],
    ],
  },
  {
    id: "directeur-de-la-publication",
    h: "Publication director",
    p: "Yacer Zozi, president of ORVAL CONSULTING.",
  },
  {
    id: "hebergement-du-site",
    h: "Website hosting",
    p: "The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (vercel.com).",
  },
  {
    id: "hebergement-des-donnees",
    h: "Hosting of our customers' data",
    p: "Data processed as part of our services (invoices, business documents, exchanges with customers) is hosted in a database located in Paris, France. Each customer company has its own isolated space: its data is not mixed with another customer's, resold, or used to train a model. Details are on the “Where your data goes” page.",
  },
  {
    id: "mesure-audience",
    h: "Audience measurement",
    p: "Website traffic is measured by an analytics tool that sets no cookies and builds no advertising profile. That is why this site shows no consent banner: no tracker requiring consent is set. No browsing data is passed on to a third party.",
  },
  {
    id: "donnees-personnelles",
    h: "Personal data",
    p: `The information you send when requesting an audit or getting in touch (name, company, contact details, context of your request) is used solely to handle that request. It is neither passed on nor sold. In accordance with the General Data Protection Regulation (GDPR) and the French Data Protection Act, you have the right to access, rectify, erase, restrict and object. You can exercise these rights by writing to us at ${COURRIEL} or at ${TELEPHONE_AFFICHE}. You can also lodge a complaint with the CNIL (cnil.fr), the French data protection authority.`,
  },
  {
    id: "propriete-intellectuelle",
    h: "Intellectual property",
    p: "All the elements that make up this website (structure, text, names and signs of the offers, illustrations, photographs, videos, visual identity and code) are protected by intellectual property law. Any reproduction, representation, modification or adaptation, in whole or in part, by any means whatsoever, is prohibited without prior written permission. The name “Omega.AI”, its logo and the names of the offers may not be used without written consent. The demo data shown on this website (dashboards, conversations, amounts, company names) is fictitious.",
  },
  {
    id: "marques-de-tiers",
    h: "Third-party trademarks",
    p: "The software names, company names and trademarks mentioned on this website, in particular those of the tools our agents connect to, belong to their respective owners. They are mentioned for descriptive purposes only and imply no affiliation, endorsement or partnership.",
  },
  {
    id: "modeles-et-liens-sortants",
    h: "Website templates and outbound links",
    p: "The “Website templates” page presents templates acquired under license and deployed for demonstration purposes. The names, brands and content shown there belong to their respective authors and are shown only as a preview of the design: they are neither work delivered to customers nor commercial references. The site also contains links to these demos and to third-party websites; the content of third-party websites is the sole responsibility of their publishers.",
  },
  {
    id: "credits-photographiques",
    h: "Photo credits",
    p: `The photographs used on the site come from Unsplash and are covered by the Unsplash license, which allows commercial use. The list of authors and links to the original photos are available on request at ${COURRIEL}.`,
  },
  {
    id: "responsabilite",
    h: "Liability",
    p: "The information published on this website is provided for information only and may change at any time. The publisher strives to keep it accurate and up to date, without guaranteeing that it is free of errors or omissions. It does not constitute legal advice, accounting advice or a contractual commitment: only the terms agreed in writing in a quote or contract are binding. Any public funding amounts cited are subject to the conditions and caps set by the body that grants them, and are checked case by case during the audit.",
  },
  {
    id: "droit-applicable",
    h: "Governing law",
    p: "This website and its legal notice are governed by French law. In the event of a dispute, and failing an amicable resolution, the French courts have sole jurisdiction.",
  },
];

export default function MentionsLegalesPage() {
  return (
    <PageShell>
      {/* 25/11/2026 — la charte de l'accueil (docs/charte-accueil.md) */}
      <Cadre>
      <PageLegale
        titre="Legal notice"
        maj="Last updated: November 23, 2026. This English translation is provided for convenience; the French version prevails."
        sections={SECTIONS}
      />
      </Cadre>
    </PageShell>
  );
}
