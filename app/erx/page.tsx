import type { Metadata } from "next";
import { metaPage } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import Voisines from "@/components/idees/Voisines";
import Image from "next/image";
import Link from "next/link";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import Tableau from "@/components/charte/Tableau";
import Faq from "@/components/charte/Faq";
import DonneesStructurees from "@/components/seo/DonneesStructurees";
import { Scene } from "@/components/charte/Cartes";
import Schema from "@/components/schema/Schema";
import { Colonnes, SceneHeros } from "@/components/erx/Charte";
import Survol from "@/components/erx/Survol";
import Carrousel from "@/components/erx/Carrousel";
import Accordeon from "@/components/erx/Accordeon";
import { ACCORDEON, AUDIT, CARROUSEL, DEFINITION, ENONCE_0, ENONCE_1, ENONCE_2, HEROS, QUESTIONS_ERX, SCHEMA } from "@/components/erx/textes";
import "./erx.css";
import "./mobile.css";
import "./charte.css";

/* ══════════════════════════════════════════════════════════════════════
   27/12/2026 — PAGE FERMÉE : /erx mène à /offres#erx (next.config.ts). La
   page Logiciel a repris la définition, les situations, les garanties et
   les questions (components/logiciel/Erx.tsx), avec les trois feuilles de
   ce dossier : ne pas les supprimer. Pour rouvrir : retirer les deux
   redirections, remettre /erx dans app/sitemap.ts, lib/langues.ts et
   outils/en/pages.json.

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
    1a la définition     ce qu'est un ERX, le tableau (23/12)      Tableau
    1b le constat        trois paragraphes                         Enonce
    2  le principe       trois paragraphes, un écran               Enonce
    2b le schéma         avec un ERP / avec un ERX                 Demonstration
    3  le survol         quatre scènes, l'écran de la scène        Survol
    4  le carrousel      huit situations types                     Carrousel
    5  l'accordéon       quatre garanties, l'écran de l'ouverte    Accordeon
    5b les questions     trois questions repliées (23/12)          Faq
    6  le commencement   l'audit, deux boutons                     Enonce
   puis « Pour aller plus loin » (components/idees/Voisines), hors de la
   portée, à la place du « Se combine avec » des pages métier.

   Écarts au modèle : le bloc 2b, qui n'existe pas chez lui ; aucune
   ancre (elles servaient la barre du site dédié à Varelo) ; aucun
   réglage de site dédié dans les métadonnées (la page n'existe que sur
   omegaai.fr).
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({
  chemin: "/erx",
  titre: "ERX : définition et différence avec un ERP",
  description:
    "Un ERX est un logiciel de gestion qui fait une partie du travail, là où un ERP l'enregistre. Définition, tableau comparatif et exemples.",
});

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
  const [c1, c1b] = ENONCE_1.titre.split("\n");
  const [c3, c3b] = deuxTons(ENONCE_2.titre);
  const [c2, c2b] = SCHEMA.titre.split("\n");
  return (
    <PageShell>
      <DonneesStructurees
        donnees={{
          "@type": "DefinedTerm",
          name: "ERX",
          alternateName: "Enterprise Resource Execution",
          description: `${DEFINITION.texte} ${DEFINITION.origine}`,
        }}
      />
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

          {/* 23/12/2026 — la définition, sous le premier écran */}
          <Section id="definition">
            <EnTeteSection
              pastille={DEFINITION.pastille}
              titre={DEFINITION.titre}
              chapo={<time dateTime={DEFINITION.maj.iso}>{DEFINITION.maj.texte}</time>}
            />
            <div className="ch-contenu">
              <div className="erx-definition">
                <p>
                  <dfn>{DEFINITION.texte}</dfn>
                </p>
                <p>{DEFINITION.origine}</p>
              </div>
              <Tableau
                legende={DEFINITION.tableau.legende}
                colonnes={DEFINITION.tableau.colonnes}
                lignes={DEFINITION.tableau.lignes.map((l) => ({ cle: l[0], cases: l }))}
                accent={2}
              />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille="Le constat" titre={c0} suite={c0b} />
            <Colonnes>
              {ENONCE_0.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Colonnes>
          </Section>

          <Section>
            <EnTeteSection pastille="Le principe" titre={c1} suite={c1b} />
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
            <EnTeteSection pastille="Avec un ERP, avec un ERX" titre={c2} suite={c2b} />
            <div className="ch-contenu"><div className="erx-schema-cadre">
              <Schema nom={SCHEMA.nom} vues={SCHEMA.vues} />
            </div></div>
          </Section>

          <Section>
            <EnTeteSection pastille="Une journée" titre="Une journée avec Omega." />
            <div className="ch-contenu"><Survol sansTitre /></div>
          </Section>

          <Section>
            <EnTeteSection pastille={CARROUSEL.etiquette} titre={`${CARROUSEL.titre}.`} />
            <div className="ch-contenu"><Carrousel sansTitre /></div>
          </Section>

          <Section>
            <EnTeteSection pastille="Garanties" titre={`${ACCORDEON.titre}.`} />
            <div className="ch-contenu"><Accordeon sansTitre /></div>
          </Section>

          <Faq
            pastille={QUESTIONS_ERX.pastille}
            titre={QUESTIONS_ERX.titre}
            suite={QUESTIONS_ERX.suite}
            questions={QUESTIONS_ERX.liste}
          />

          <Section>
            <EnTeteSection
              pastille="Commencer"
              titre={c3}
              suite={c3b}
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
