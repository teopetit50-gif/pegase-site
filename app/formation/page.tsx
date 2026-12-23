import type { Metadata } from "next";
import { NOM_SITE, titreSite } from "@/components/espace2/portail";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Appel from "@/components/charte/Appel";
import Bouton from "@/components/charte/Bouton";
import { Scene } from "@/components/charte/Cartes";
// en:retirer-debut
import Bientot from "@/components/formation/Bientot";
import { BIENTOT } from "@/components/formation/bientot";
// en:retirer-fin
import { PremierReflexe, Raisons, SixEtapes } from "@/components/formation/Sections";
import { Film, Programme } from "@/components/formation/Videos";
import { APPEL, CHEMIN, ETAPES, HEROS, META, NOM, POURQUOI, REFLEXE, RESERVER, VIDEOS } from "@/components/formation/textes";
import "./formation.css";

/* ══════════════════════════════════════════════════════════════════════
   /formation — « Votre équipe formée en vidéo, rôle par rôle. » (21/12/2026)

   Du 29/10 au 21/12, l'adresse renvoyait vers le guide de démarrage de
   l'espace client (app/espace2/formation). Elle devient la page publique
   qui dit comment Omega forme les équipes : en vidéo, rôle par rôle, sur
   leurs vrais dossiers. Le guide de l'espace client ne bouge pas.

   Le fil : le premier réflexe (01), les vidéos par rôle (02), les six
   étapes (03), pourquoi nous (04), la page Formation qui arrive dans
   l'ERX (05, en français seulement). Textes et sources :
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
                <Film titre={HEROS.lecteur} />
              </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={REFLEXE.pastille} titre={REFLEXE.titre} suite={REFLEXE.suite} chapo={REFLEXE.chapo} />
            <PremierReflexe />
          </Section>

          <Section>
            <EnTeteSection pastille={VIDEOS.pastille} titre={VIDEOS.titre} chapo={VIDEOS.chapo} />
            <Programme />
          </Section>

          <Section>
            <EnTeteSection pastille={ETAPES.pastille} titre={ETAPES.titre} chapo={ETAPES.chapo} />
            <SixEtapes />
          </Section>

          <Section>
            <EnTeteSection pastille={POURQUOI.pastille} titre={POURQUOI.titre} />
            <Raisons />
          </Section>

          {/* // en:retirer-debut */}
          <Section>
            <EnTeteSection pastille={BIENTOT.pastille} titre={BIENTOT.titre} suite={BIENTOT.suite} chapo={BIENTOT.chapo} />
            <Bientot />
          </Section>
          {/* // en:retirer-fin */}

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
