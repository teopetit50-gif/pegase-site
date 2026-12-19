/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/erx/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { NOM_SITE, titreSite } from "@/components/en/espace2/portail";
import PageShell from "@/components/en/PageShell";
import Voisines from "@/components/en/idees/Voisines";
import Image from "next/image";
import Link from "next/link";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import { Scene } from "@/components/charte/Cartes";
import Schema from "@/components/schema/Schema";
import { Colonnes, SceneHeros } from "@/components/en/erx/Charte";
import Survol from "@/components/en/erx/Survol";
import Carrousel from "@/components/en/erx/Carrousel";
import Accordeon from "@/components/en/erx/Accordeon";
import { ACCORDEON, AUDIT, CARROUSEL, ENONCE_0, ENONCE_1, ENONCE_2, HEROS, SCHEMA } from "@/components/en/erx/textes";
import "@/app/erx/erx.css";
import "@/app/erx/mobile.css";
import "@/app/erx/charte.css";

/* ══════════════════════════════════════════════════════════════════════
   /erx — « Un ERP range. Un ERX exécute. » (12/12/2026)

   Une des trois pages d'idée (avec /garder-ou-remplacer et /sur-mesure).
   Teo : « avoir une page spécialement pour un truc […] on reprend juste
   exactement leur design et on change tout le contenu ». Celle-ci tient
   ce qu'est un ERX : un logiciel de gestion, et des agents posés
   par-dessus qui préparent le travail, que la personne valide.

   Le dessin est celui de /secteurs/groupes, bloc pour bloc : la feuille
   (./erx.css, ./mobile.css) et les composants (components/erx/) en sont
   des copies, portée `.p-groupes` renommée `.p-erx`. Les textes et les
   écrans sont neufs (components/erx/textes.ts, outils/ecrans-erx/).

   Les blocs, dans l'ordre :
    1  le héros          le verre animé, le texte, deux écrans     Heros
    1b le constat        trois paragraphes                         Enonce
    2  le principe       trois paragraphes, un écran               Enonce
    2b le schéma         avec un ERP / avec un ERX                 Demonstration
    3  le survol         quatre scènes, l'écran de la scène        Survol
    4  le carrousel      huit situations types                     Carrousel
    5  l'accordéon       quatre garanties, l'écran de l'ouverte    Accordeon
    6  le commencement   l'audit, deux boutons                     Enonce
   puis « Pour aller plus loin » (components/idees/Voisines), hors de la
   portée, à la place du « Se combine avec » des pages métier.

   Écarts au modèle : le bloc 2b, qui n'existe pas chez lui ; aucune
   ancre (elles servaient la barre du site dédié à Varelo) ; aucun
   réglage de site dédié dans les métadonnées (la page n'existe que sur
   omegaai.fr).
   ══════════════════════════════════════════════════════════════════════ */

const TITRE = "An ERP stores. An ERX executes.";
const DESCRIPTION =
  "An ERP puts your data in one piece of software. You still have to open it every day to follow up, enter and file. An ERX prepares those tasks from your data and attachments, and you review them before they go out.";

export const metadata: Metadata = {
  title: titreSite(TITRE),
  description: DESCRIPTION,
  alternates: { canonical: "/en/erx" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: NOM_SITE,
    title: TITRE,
    description: DESCRIPTION,
    url: "/en/erx",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

/* 19/12/2026 — la présentation d'Omega : cadre hachuré, sections à filet,
   en-têtes de la charte (pastille, titre en deux tons). Les blocs gardent
   leur dessin ; voir components/erx/Charte.tsx et ./charte.css. */
const deuxTons = (t: string): [string, string] => {
  const i = t.search(/[.,]\s/);
  return i < 0 ? [t, ""] : [t.slice(0, i + 1), t.slice(i + 2)];
};

export default function PageErx() {
  const [h1, h1b] = deuxTons(HEROS.titre.replace(/\u00a0/g, " "));
  const [c0, c0b] = deuxTons(ENONCE_0.titre);
  const [c1, c1b] = deuxTons(ENONCE_1.titre.replace("\n", " "));
  const [c2, c2b] = SCHEMA.titre.split("\n");
  return (
    <PageShell>
      <Cadre>
        <div className="offres p-erx erx-charte">
          <Section>
            <EnTeteSection
              niveau={1}
              haut
              pastille="ERX"
              titre={h1.replace("Un ERP", "Un\u00a0ERP")}
              suite={h1b.replace("Un ERX", "Un\u00a0ERX")}
              chapo={HEROS.chapo}
              actions={
                <Bouton href={AUDIT} icone="calendrier">
                  {HEROS.bouton}
                </Bouton>
              }
            />
            <SceneHeros />
          </Section>

          <Section>
            <EnTeteSection pastille="The problem" titre={c0} suite={c0b} />
            <Colonnes>
              {ENONCE_0.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Colonnes>
          </Section>

          <Section>
            <EnTeteSection pastille="The principle" titre={c1} suite={c1b} />
            <Colonnes>
              {ENONCE_1.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Colonnes>
            <div className="ch-contenu erx-ch-suite">
            <Scene trame className="erx-ch-ecran">
              <Image
                src={ENONCE_1.ecran.src}
                width={ENONCE_1.ecran.l}
                height={ENONCE_1.ecran.h}
                alt={ENONCE_1.ecran.alt}
                sizes="(max-width: 760px) 100vw, min(1200px, 90vw)"
              />
            </Scene>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille="With an ERP, with an ERX" titre={c2} suite={c2b} />
            <div className="ch-contenu"><div className="erx-schema-cadre">
              <Schema nom={SCHEMA.nom} vues={SCHEMA.vues} />
            </div></div>
          </Section>

          <Section>
            <EnTeteSection pastille="A day" titre="Four scenes from a day" suite="with an ERX." />
            <div className="ch-contenu"><Survol sansTitre /></div>
          </Section>

          <Section>
            <EnTeteSection pastille={CARROUSEL.etiquette} titre={`${CARROUSEL.titre}.`} />
            <div className="ch-contenu"><Carrousel sansTitre /></div>
          </Section>

          <Section>
            <EnTeteSection pastille="Guarantees" titre={`${ACCORDEON.titre}.`} />
            <div className="ch-contenu"><Accordeon sansTitre /></div>
          </Section>

          <Section>
            <EnTeteSection
              pastille="Get started"
              titre="First,"
              suite="you walk us through your day."
              actions={
                <>
                  {ENONCE_2.boutons.map((b, i) => (
                    <Bouton key={b.href} href={b.href} icone={i === 0 ? "calendrier" : "chevron"}>
                      {b.texte}
                    </Bouton>
                  ))}
                </>
              }
            />
            <Colonnes>
              {ENONCE_2.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>
                {ENONCE_2.renvoi.avant}
                <Link className="ch-lien" href={ENONCE_2.renvoi.lien.href}>
                  {ENONCE_2.renvoi.lien.texte}
                </Link>
                {ENONCE_2.renvoi.apres}
              </p>
            </Colonnes>
          </Section>
        </div>
      </Cadre>
      <Voisines page="erx" />
    </PageShell>
  );
}
