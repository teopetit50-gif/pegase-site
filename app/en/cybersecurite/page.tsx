/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/cybersecurite/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { langues } from "@/lib/seo";
import { NOM_SITE, titreSite } from "@/components/en/espace2/portail";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import Faq from "@/components/charte/Faq";
import { Scene } from "@/components/charte/Cartes";
import { Acces, Couches } from "@/components/en/cybersecurite/Interactifs";
import { Connexion, Ecrit, FauxRib, Protection } from "@/components/en/cybersecurite/Sections";
import {
  APPEL,
  CHEMIN,
  CONNEXION,
  COUCHES,
  COURRIEL,
  ECRIT,
  FRAUDE,
  HEROS,
  META,
  NOM,
  PROTECTION,
  QUESTIONS,
  RESERVER,
} from "@/components/en/cybersecurite/textes";
import "@/app/cybersecurite/cybersecurite.css";
import { Reduit } from "@/components/ui/Reduit";

/* ══════════════════════════════════════════════════════════════════════
   /cybersecurite — « Chaque accès est vérifié. Chaque action est tracée. »
   (22/12/2026)

   La page qui répond à « et si vous vous faites pirater ? », question
   entendue en rendez-vous. Le fil : la connexion (01), les données (02),
   le faux RIB (03), la protection de tous les jours (04), le contrat (05), les questions.
   Textes, sources et ce qu'on ne dit pas : components/cybersecurite/textes.ts.
   Dessin de la charte (components/charte), comme /formation et /il-analyse.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: titreSite(META.titre),
  description: META.description,
  alternates: langues(CHEMIN),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: NOM_SITE,
    title: META.titre,
    description: META.description,
    url: CHEMIN,
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: META.titre, description: META.description },
};

export default function PageCybersecurite() {
  return (
    <PageShell>
      <Cadre>
        <div className="cy">
          <Section>
            <EnTeteSection
              niveau={1}
              haut
              pastille={NOM}
              titre={HEROS.titre}
              suite={HEROS.suite}
              chapo={HEROS.chapo}
              actions={
                <Bouton href={RESERVER} icone="calendrier">
                  {HEROS.bouton}
                </Bouton>
              }
            />
            <div className="ch-contenu">
              <Scene trame className="cy-scene-heros">
                <Acces />
              </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={CONNEXION.pastille} titre={CONNEXION.titre} suite={CONNEXION.suite} chapo={CONNEXION.chapo} />
            <Connexion />
          </Section>

          <Section>
            <EnTeteSection pastille={COUCHES.pastille} titre={COUCHES.titre} suite={COUCHES.suite} chapo={COUCHES.chapo} />
            <Couches />
          </Section>

          <Section>
            <EnTeteSection pastille={FRAUDE.pastille} titre={FRAUDE.titre} suite={FRAUDE.suite} chapo={FRAUDE.chapo} />
            <div className="ch-contenu">
              <Scene trame className="cy-scene-rib">
                <Reduit ecran={780} marges={74}>
                <FauxRib />
                </Reduit>
              </Scene>
              <p className="cy-conseil">{FRAUDE.conseil}</p>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={PROTECTION.pastille} titre={PROTECTION.titre} suite={PROTECTION.suite} chapo={PROTECTION.chapo} />
            <Protection />
          </Section>

          <Section>
            <EnTeteSection pastille={ECRIT.pastille} titre={ECRIT.titre} chapo={ECRIT.chapo} />
            <Ecrit />
          </Section>

          <Faq
            titre={QUESTIONS.titre}
            suite={QUESTIONS.suite}
            aparte={QUESTIONS.aparte}
            action={<Bouton href={`mailto:${COURRIEL}`}>{QUESTIONS.ecrire}</Bouton>}
            questions={QUESTIONS.liste}
          />

          <Appel
            titre={APPEL.titre}
            suite={APPEL.suite}
            actions={
              <Bouton href={RESERVER} icone="calendrier">
                {APPEL.bouton}
              </Bouton>
            }
          />
        </div>
      </Cadre>
    </PageShell>
  );
}
