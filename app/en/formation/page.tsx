/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/formation/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { NOM_SITE, titreSite } from "@/components/en/espace2/portail";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import { Carte, GrilleCartes, Scene } from "@/components/charte/Cartes";
import { Lecteur, VideosParRole } from "@/components/en/formation/Videos";
import { APPEL, CHEMIN, ETAPES, HEROS, META, NOM, POURQUOI, REFLEXE, RESERVER, VIDEOS } from "@/components/en/formation/textes";
import "@/app/formation/formation.css";

/* ══════════════════════════════════════════════════════════════════════
   /formation — « Votre équipe formée en vidéo, rôle par rôle. » (21/12/2026)

   Du 29/10 au 21/12, l'adresse renvoyait vers le guide de démarrage de
   l'espace client (app/espace2/formation). Elle devient la page publique
   qui dit comment Omega forme les équipes : en vidéo, rôle par rôle, sur
   leurs vrais dossiers. Le guide de l'espace client ne bouge pas.

   Le fil : le premier réflexe (01), les vidéos par rôle (02), les six
   étapes (03), pourquoi nous (04). Textes et sources :
   components/formation/textes.ts. Dessin de la charte (components/charte),
   comme /erx et /il-analyse.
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

export default function PageFormation() {
  return (
    <PageShell>
      <Cadre>
        <div className="fo">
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
              <Scene trame className="fo-scene-heros">
                <Lecteur titre={HEROS.lecteur} />
              </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={REFLEXE.pastille} titre={REFLEXE.titre} suite={REFLEXE.suite} chapo={REFLEXE.chapo} />
            <GrilleCartes colonnes={3}>
              {REFLEXE.cartes.map((c) => (
                <Carte key={c.titre} titre={c.titre} texte={c.texte} />
              ))}
            </GrilleCartes>
          </Section>

          <Section>
            <EnTeteSection pastille={VIDEOS.pastille} titre={VIDEOS.titre} chapo={VIDEOS.chapo} />
            <div className="ch-contenu">
              <VideosParRole />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={ETAPES.pastille} titre={ETAPES.titre} chapo={ETAPES.chapo} />
            <GrilleCartes colonnes={3}>
              {ETAPES.etapes.map((e, i) => (
                <Carte
                  key={e.titre}
                  titre={
                    <>
                      <span className="fo-numero">{i + 1}</span>
                      {e.titre}
                    </>
                  }
                  texte={e.texte}
                />
              ))}
            </GrilleCartes>
            <div className="ch-contenu fo-but">
              <p>{ETAPES.but}</p>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={POURQUOI.pastille} titre={POURQUOI.titre} />
            <GrilleCartes colonnes={4}>
              {POURQUOI.cartes.map((c) => (
                <Carte key={c.titre} titre={c.titre} />
              ))}
            </GrilleCartes>
          </Section>

          <Appel
            titre={APPEL.titre}
            suite={APPEL.suite}
            chapo={APPEL.chapo}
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
