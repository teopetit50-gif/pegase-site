import type { Metadata } from "next";
import Link from "next/link";
import { NOM_SITE, titreSite } from "@/components/espace2/portail";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import { Carte, GrilleCartes, Scene } from "@/components/charte/Cartes";
import { Automatisations, Bulle, CarteProposition, Comparaison, PointDuJour } from "@/components/il-analyse/Ecrans";
import {
  ANALYSE,
  APPEL,
  CHEMIN,
  CONNAIT,
  CONSEIL,
  DECIDE,
  HEROS,
  MAIN,
  MATIN,
  META,
  NOM,
  PROPOSE,
  RESERVER,
  TRAVAIL,
} from "@/components/il-analyse/textes";
import "./il-analyse.css";

/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — « Un ERX qui analyse votre entreprise. » (21/12/2026)

   La page qui remplace l'entrée « Agents » du menu (elle menait à
   /offres#catalogue). Le fil, voulu par Teo le 21/12 : une fois livré,
   l'ERX fait le travail qui revient (01), il connaît toute l'entreprise
   (02), il l'analyse (03), il propose la solution (04), vous décidez (05),
   comme un cabinet de conseil mais chaque jour (06), et le point du matin
   (07). Tous les textes et leurs sources : components/il-analyse/textes.ts.

   Le dessin est celui de la charte (components/charte) : cadre hachuré,
   sections à filet, en-têtes à pastille, cartes jointives, bandeau
   d'appel, comme /erx. Les écrans sont dessinés en HTML
   (components/il-analyse/Ecrans.tsx).
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: titreSite(META.titre),
  description: META.description,
  alternates: { canonical: CHEMIN },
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

export default function PageIlAnalyse() {
  return (
    <PageShell>
      <Cadre>
        <div className="ia">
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
              <Scene trame className="ia-scene-heros">
                <CarteProposition />
              </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={TRAVAIL.pastille} titre={TRAVAIL.titre} chapo={TRAVAIL.chapo} />
            <GrilleCartes colonnes={4}>
              {TRAVAIL.cartes.map((c) => (
                <Carte
                  key={c.titre}
                  titre={c.titre}
                  texte={c.texte}
                  lien={c.href ? { href: c.href, label: TRAVAIL.lien } : undefined}
                />
              ))}
            </GrilleCartes>
            <div className="ch-contenu ia-autre">
              <p>
                {TRAVAIL.autre}{" "}
                <Link className="ch-lien" href={TRAVAIL.autreLien.href}>
                  {TRAVAIL.autreLien.texte}
                </Link>
              </p>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={CONNAIT.pastille} titre={CONNAIT.titre} chapo={CONNAIT.chapo} />
            <GrilleCartes colonnes={3}>
              {CONNAIT.cartes.map((c) => (
                <Carte key={c.titre} titre={c.titre} texte={c.texte} />
              ))}
            </GrilleCartes>
          </Section>

          <Section>
            <EnTeteSection pastille={ANALYSE.pastille} titre={ANALYSE.titre} chapo={ANALYSE.chapo} />
            <GrilleCartes colonnes={4}>
              {ANALYSE.cartes.map((c) => (
                <Carte key={c.titre} titre={c.titre} texte={c.texte} />
              ))}
            </GrilleCartes>
          </Section>

          <Section>
            <EnTeteSection pastille={PROPOSE.pastille} titre={PROPOSE.titre} chapo={PROPOSE.chapo} />
            <GrilleCartes colonnes={3}>
              {PROPOSE.cartes.map((c) => (
                <Carte
                  key={c.titre}
                  titre={c.titre}
                  texte={c.texte}
                  scene={
                    <Scene trame className="ia-scene-bulle">
                      <Bulle texte={c.question} />
                    </Scene>
                  }
                />
              ))}
            </GrilleCartes>
          </Section>

          <Section>
            <EnTeteSection pastille={DECIDE.pastille} titre={DECIDE.titre} chapo={DECIDE.chapo} />
            <div className="ch-contenu">
              <Scene trame className="ia-scene-large">
                <Automatisations />
              </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={CONSEIL.pastille} titre={CONSEIL.titre} suite={CONSEIL.suite} chapo={CONSEIL.chapo} />
            <div className="ch-contenu">
              <Scene trame className="ia-scene-large">
                <Comparaison />
              </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={MATIN.pastille} titre={MATIN.titre} chapo={MATIN.chapo} />
            <div className="ch-contenu">
              <Scene trame className="ia-scene-large">
                <PointDuJour />
              </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={MAIN.pastille} titre={MAIN.titre} chapo={MAIN.chapo} />
          </Section>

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
