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
import { Automatisations, Bulle, CarteProposition, PointDuJour } from "@/components/il-s-ameliore/Ecrans";
import {
  APPEL,
  CHEMIN,
  DECIDE,
  HEROS,
  MAIN,
  MATIN,
  META,
  NOM,
  PROPOSE,
  REGARDE,
  REPREND,
  RESERVER,
  RETIENT,
} from "@/components/il-s-ameliore/textes";
import "./il-s-ameliore.css";

/* ══════════════════════════════════════════════════════════════════════
   /il-s-ameliore — « Un ERX qui s'améliore. » (20/12/2026)

   La page qui remplace l'entrée « Agents » du menu (elle menait à
   /offres#catalogue). Elle met en tête ce que Yacer montre en rendez-vous :
   l'ERX regarde ce que l'équipe fait, propose de le reprendre, et la tâche
   se fait ensuite chaque jour. Les tâches précises viennent ensuite,
   comme exemples de ce qu'il reprend. Tous les textes et leurs sources :
   components/il-s-ameliore/textes.ts.

   Le dessin est celui de la charte (components/charte) : cadre hachuré,
   sections à filet, en-têtes à pastille, cartes jointives, bandeau
   d'appel, comme /erx. Les écrans sont dessinés en HTML
   (components/il-s-ameliore/Ecrans.tsx).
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

export default function PageIlSAmeliore() {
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
            <EnTeteSection pastille={REGARDE.pastille} titre={REGARDE.titre} chapo={REGARDE.chapo} />
            <GrilleCartes colonnes={4}>
              {REGARDE.cartes.map((c) => (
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
            <EnTeteSection pastille={RETIENT.pastille} titre={RETIENT.titre} chapo={RETIENT.chapo} />
            <GrilleCartes colonnes={3}>
              {RETIENT.cartes.map((c) => (
                <Carte key={c.titre} titre={c.titre} texte={c.texte} />
              ))}
            </GrilleCartes>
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
            <EnTeteSection pastille={REPREND.pastille} titre={REPREND.titre} chapo={REPREND.chapo} />
            <GrilleCartes colonnes={4}>
              {REPREND.cartes.map((c) => (
                <Carte
                  key={c.titre}
                  titre={c.titre}
                  texte={c.texte}
                  lien={c.href ? { href: c.href, label: REPREND.lien } : undefined}
                />
              ))}
            </GrilleCartes>
            <div className="ch-contenu ia-autre">
              <p>
                {REPREND.autre}{" "}
                <Link className="ch-lien" href={REPREND.autreLien.href}>
                  {REPREND.autreLien.texte}
                </Link>
              </p>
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
