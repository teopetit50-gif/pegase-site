/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/vos-donnees/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import Link from "next/link";
import { NOM_SITE, titreSite } from "@/components/en/espace2/portail";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import { Scene } from "@/components/charte/Cartes";
import { Compare07 } from "@/components/ui/compare-07";
import { CarteParis, Garanties, Trajet } from "@/components/en/donnees/Dessins";
import Hebergements from "@/components/en/donnees/Hebergements";
import { APPEL, CHEMIN, GARANTIES, HEBERGEMENT, HEROS, META, RECOIT, RESERVER, TRAJET } from "@/components/en/donnees/textes";
import "@/app/vos-donnees/vos-donnees.css";

/* ══════════════════════════════════════════════════════════════════════
   /vos-donnees — « Où vont vos données ? À Paris, en France. »

   REFAITE LE 23/12/2026. Teo : « il faut refaire la page où vont vos
   données dans le style et la DA d'Omega, elle date trop, c'était une page
   copiée de Scale AI, il faut la refaire avec des composants de 21st.dev ».
   La version du 08/08 reproduisait scale.com/global-public-sector section
   par section (héros photo plein écran, cartes ardoise, bandeaux photo).
   Il n'en reste rien : ni photo, ni monde `.vd`, ni ses composants.

   La page répond à une question, dans l'ordre où elle se pose :
     héros  où ?                     la carte          World Map
     01     par où passent-elles ?   le trajet         Animated Beam
     02     qui les reçoit ?         le tableau        Compare Section
     03     qu'est-ce qui me garde ? cinq cases        Bento Features
     04     et si je veux chez moi ? deux cartes       Us vs Them Comparison
   À droite, le composant de 21st.dev repris ; chacun dit en tête de son
   fichier (components/ui) ce qui a été gardé et changé.

   Dessin de la charte (components/charte), comme /cybersecurite, qui dit
   comment les données sont protégées ; ici, où elles sont.
   Textes, sources, et ce que la page ne dit pas : components/donnees/textes.ts.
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

export default function VosDonnees() {
  return (
    <PageShell>
      <Cadre>
        <div className="dn">
          <Section>
            <EnTeteSection
              niveau={1}
              haut
              pastille={HEROS.pastille}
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
              <CarteParis />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={TRAJET.pastille} titre={TRAJET.titre} suite={TRAJET.suite} chapo={TRAJET.chapo} />
            <div className="ch-contenu">
              <Scene trame className="dn-scene-trajet">
                <Trajet />
              </Scene>
            </div>
            <ol className="dn-etapes">
              {TRAJET.etapes.map((e, i) => (
                <li key={e.titre}>
                  <span aria-hidden="true">{i + 1}</span>
                  <h3>{e.titre}</h3>
                  <p>{e.texte}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section>
            <EnTeteSection pastille={RECOIT.pastille} titre={RECOIT.titre} suite={RECOIT.suite} chapo={RECOIT.chapo} />
            <Compare07
              legende={RECOIT.titre}
              colonnes={{ nom: RECOIT.colonnes.qui, valeur: RECOIT.colonnes.recoit, conclusion: RECOIT.colonnes.limite }}
              groupes={RECOIT.groupes.map((g) => ({
                nom: g.nom,
                lignes: g.lignes.map((l) => ({ nom: l.nom, role: l.role, valeur: l.recoit, conclusion: l.limite })),
              }))}
            />
            <div className="dn-note">
              <p>{RECOIT.note}</p>
              <Link className="ch-lien" href={RECOIT.lien.href}>
                {RECOIT.lien.label}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={GARANTIES.pastille} titre={GARANTIES.titre} suite={GARANTIES.suite} chapo={GARANTIES.chapo} />
            <div className="ch-contenu">
              <Garanties />
              <Link className="ch-lien dn-suite" href={GARANTIES.lien.href}>
                {GARANTIES.lien.label}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={HEBERGEMENT.pastille} titre={HEBERGEMENT.titre} suite={HEBERGEMENT.suite} chapo={HEBERGEMENT.chapo} />
            <div className="ch-contenu">
              <Hebergements />
            </div>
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
