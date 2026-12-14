/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/contact/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import Pastille from "@/components/charte/Pastille";
import { Scene } from "@/components/charte/Cartes";
import FormulaireContact from "@/components/en/contact/FormulaireContact";
import { AttendreContact, BesoinsContact } from "@/components/contact/VoiesContact";
import { COURRIEL, LIEN_TELEPHONE, TELEPHONE_AFFICHE, lienCourriel } from "@/lib/en/reservation";
import { EDITEUR, titreSite } from "@/components/en/espace2/portail";
import "@/components/charte/pages/contact.css";

/* ══════════════════════════════════════════════════════════════════════
   /contact — le service client (08/09/2026)

   14/09/2026 — WhatsApp n'est plus une porte du site (lib/reservation.ts) :
   la carte « Ouvrir la conversation » est partie, la page donne le
   formulaire et l'adresse e-mail. Le texte ci-dessous date du 08/09.

   Demande de l'associé : « change les mentions nous contacter sur le site
   et mets en place un vrai service client avec le bon e-mail ». Jusqu'ici
   le site n'affichait AUCUNE adresse e-mail : tous les boutons de contact
   ouvraient WhatsApp (arbitrage Teo du 30/07, qui tient toujours pour la
   vitesse), et la seule adresse du code, contact@pegase.gp, était un
   repli sur un domaine qui n'a jamais existé. L'adresse
   contact@omegaai.fr existe depuis le 08/09 (redirection OVH vers les
   boîtes des associés) : elle devient le courriel du service client,
   celui que porte aussi le « répondre à » de l'e-mail de bienvenue du
   cockpit.

   La page donne les DEUX canaux et dit à quoi chacun sert — WhatsApp
   pour le court et l'urgent, l'e-mail pour ce qui mérite d'être écrit —
   puis ce qu'un client peut attendre, et où se font les gestes qui n'ont
   pas besoin de nous (Mon compte, l'application). Aucune promesse
   nouvelle : « le jour même » est celle de /tarifs et de la réservation,
   le traitement des demandes d'abonnement depuis Mon compte est celui
   du 03/09.

   08/09 (troisième passe, demande de l'associé) : plus de « le jour même »
   sur cette page — « on ne pourra sans doute pas répondre tout le temps
   sous 24 h ». La promesse devient « dans les deux jours ouvrés, souvent
   le jour même » ; le titre ne promet plus de délai.

   08/09 (seconde passe, demande de l'associé) : un FORMULAIRE en tête,
   comme celui de l'audit — coordonnées, sujet, et un grand champ pour
   écrire (components/contact/FormulaireContact.tsx → POST /api/contact,
   qui envoie le message à contact@omegaai.fr). WhatsApp et l'adresse
   restent en dessous, « ou directement ».

   Monde clair .resa, mêmes classes que /application (.ap-*, globals.css).
   Qui mène ici : le pied de page (« Service client »), les mentions
   légales, le bandeau d'orientation de /tarifs.

   25/11/2026 — LA CHARTE DE L'ACCUEIL (docs/charte-accueil.md, § 4.2,
   ligne 4). La page passe dans <Cadre> ; l'étiquette « Service client »
   devient la pastille du h1 (EnTeteSection niveau 1). Le formulaire et les
   deux canaux directs sont deux cellules jointives, séparées par un filet ;
   les sections suivantes prennent l'en-tête de section de l'accueil, la
   bande blanche disparaît, « Selon votre besoin » prend la composition de
   la FAQ de l'accueil, et l'encart « Pas encore client ? » devient le
   bandeau d'appel (<Appel>). Tous les boutons sont les `ch-btn` blancs.
   Plus de PageMotion. Les textes sont ceux d'avant, mot pour mot ; seules
   les pastilles « Contact », « Réponse », « Tarifs » reprennent des mots
   déjà présents sur la page. Le dessin propre à la page :
   components/charte/pages/contact.css (règles sous `.charte .ct-page`).
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: { canonical: "/en/contact" },
  title: titreSite("Customer service"),
  description:
    "A question about your installation, your subscription or an agent in service? Write to us or call us.",
};

const ATTENDRE = [
  {
    n: "01",
    titre: "Within two business days",
    texte:
      "A reply within two business days, often the same day. If something needs checking, we tell you when you'll have the answer.",
  },
  {
    n: "02",
    titre: "The team that did your installation",
    texte:
      "The people who did your installation are the ones who answer: they know your tools and your settings.",
  },
  {
    n: "03",
    titre: "Ongoing follow-up",
    texte:
      "Change of plan, cancellation, payment method: write to us. We handle the request and confirm it by email.",
  },
];

const BESOINS = [
  /* 17/09 — les deux lignes « Mon espace client » (cockpit) et
     « Installer l'application » (/application) sont retirées : plus
     rien du site ne mène à un compte, à une connexion ni à
     l'installation de l'application. */
  { q: "Book my installation meeting", href: "/en/tarifs", lien: "Pricing" },
  { q: "Request an audit for my company", href: "/en/reserver-un-audit", lien: "Book an audit" },
  { q: "Find out where my data goes", href: "/en/vos-donnees", lien: "Your data" },
];

export default function ContactPage() {
  const courriel = lienCourriel(`Customer service ${EDITEUR}`);

  return (
    <PageShell>
      <Cadre>
        <div className="resa ct-page">
          {/* ═══ 1 — le titre de page, puis le formulaire et les deux
                 canaux directs, côte à côte, séparés par un filet ═══ */}
          <Section>
            <EnTeteSection
              niveau={1}
              haut
              pastille="Customer service"
              titre="Talk to our team."
              chapo={
                <>
                   A question about your installation, your subscription or an agent that isn&apos;t working as expected? Write to us below or by email. One team answers you. </>
              }
            />

            <div className="ct-corps">
              {/* ═══ 1 bis — le formulaire ═══ */}
              <div id="ecrire" className="ct-ecrire scroll-mt-24">
                <FormulaireContact />
              </div>

              {/* ═══ 2 — les deux canaux, ou directement ═══ */}
              <div className="ct-directement" data-gutter-guide="top">
                <div className="ct-directement-tete">
                  <Pastille>Contact</Pastille>
                  <h2 className="ch-titre">Or directly</h2>
                </div>

                <article className="ct-voie">
                  <h3 className="ct-voie-titre">Email</h3>
                  <p className="ct-voie-sous">For detailed requests</p>
                  <p className="ct-voie-texte">
                     A document to attach, a question about an invoice or your subscription. </p>
                  <Scene basse className="ct-voie-scene">
                    <p className="num ct-voie-valeur select-all">{COURRIEL}</p>
                    <Bouton href={courriel} className="w-full sm:w-auto">
                       Write to {COURRIEL}
                    </Bouton>
                  </Scene>
                </article>

                {/* 15/09/2026 — le téléphone revient. Il n'était plus affiché
                    qu'en mentions légales ; la page retirée, le site n'avait plus
                    aucun numéro. C'est un lien d'APPEL, pas une conversation :
                    WhatsApp n'est plus une porte du site (voir lib/reservation). */}
                <article className="ct-voie">
                  <h3 className="ct-voie-titre">Phone</h3>
                  <p className="ct-voie-sous">For a quicker answer</p>
                  <p className="ct-voie-texte">
                     For a short question, an installation in progress or something to schedule, during business hours. Outside them, leave a message and we&apos;ll call you back. </p>
                  <Scene basse className="ct-voie-scene">
                    <p className="num ct-voie-valeur select-all">{TELEPHONE_AFFICHE}</p>
                    <Bouton href={LIEN_TELEPHONE} className="w-full sm:w-auto">
                       Call {TELEPHONE_AFFICHE}
                    </Bouton>
                  </Scene>
                </article>
              </div>
            </div>
          </Section>

          {/* ═══ 3 — ce que vous pouvez attendre ═══ */}
          <Section>
            <EnTeteSection pastille="Reply" titre="What you can expect from us" />
            <AttendreContact temps={ATTENDRE} />
          </Section>

          {/* ═══ 4 — selon votre besoin : le titre à gauche (collant), les
                 rangées à droite, comme la FAQ de l'accueil ═══ */}
          <section className="ch-section">
            <div className="ct-besoins" data-gutter-guide="bottom">
              <header className="ch-intro">
                <div className="ct-besoins-intro">
                  <Pastille>Customer service</Pastille>
                  <h2 className="ch-titre">Depending on what you need</h2>
                </div>
              </header>
              <BesoinsContact besoins={BESOINS} />
            </div>
          </section>

          {/* ═══ 5 — pas encore client : le bandeau d'appel de fin ═══ */}
          <Appel
            pastille="Pricing"
            titre={<>Not a customer yet?</>}
            chapo={
              <>
                 Describe your situation in two lines, by email or in the form: your business, what takes up most of your time, what gets lost. We reply within two business days and offer you a free 30-minute audit. </>
            }
            actions={
              <Bouton href="/en/tarifs" icone="chevron">
                 See pricing </Bouton>
            }
          />
        </div>
      </Cadre>
    </PageShell>
  );
}
