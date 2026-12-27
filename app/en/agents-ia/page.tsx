/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/agents-ia/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { metaPage } from "@/lib/seo";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Peinture from "@/components/charte/Peinture";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import Tableau from "@/components/charte/Tableau";
import Faq from "@/components/charte/Faq";
import Appel from "@/components/charte/Appel";
import { Scene } from "@/components/charte/Cartes";
import { APPEL, COMMENCER, EXEMPLE, HEROS, LIMITES, QUESTIONS, RESERVER, TACHES } from "@/components/en/agents-ia/textes";
import "@/app/agents-ia/agents-ia.css";

/* ══════════════════════════════════════════════════════════════════════
   /agents-ia — « Des agents IA pour votre PME » (23/12/2026)

   La recherche la plus fréquente de nos clients (« agent IA » passe devant
   « logiciel de gestion » en France depuis 2026), et aucune page du site
   n'y répondait. Validée par Teo dans le document « Être recommandé par
   les IA ». Une forme par section : l'écran, le tableau, le déroulé à côté
   de son écran, trois refus, trois étapes numérotées, les questions.
   Les écrans sont ceux du logiciel (outils/ecrans-erx), déjà sur /erx.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({
  chemin: "/en/agents-ia",
  titre: "AI agents for small business: what they do every day",
  description:
    "Chasing overdue invoices, reading supplier bills, answering customers: what an AI agent does in a small business, and what stays with you.",
});

export default function PageAgentsIa() {
  const [chatbot, erreur, ...suite] = QUESTIONS.liste;
  const logiciel = {
    q: QUESTIONS.logiciel.q,
    r: (
      <>
        {QUESTIONS.logiciel.r}{" "}
        <Link className="ag-lien" href={QUESTIONS.logiciel.lien.href}>
          {QUESTIONS.logiciel.lien.texte}
        </Link>
      </>
    ),
  };
  return (
    <PageShell>
      <Cadre>
        <div className="ag">
          <Section>
            <EnTeteSection
              niveau={1}
              className="suite-phrase"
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
              <Scene className="ag-scene">
                <Peinture x={24} y={80} zoom={1.3} pale tot />
                <Image
                  src={HEROS.ecran.src}
                  width={HEROS.ecran.l}
                  height={HEROS.ecran.h}
                  alt={HEROS.ecran.alt}
                  sizes="(max-width: 1100px) 92vw, 1040px"
                  priority
                />
              </Scene>
            </div>
          </Section>

          <Section id="taches">
            <EnTeteSection pastille={TACHES.pastille} titre={TACHES.titre} suite={TACHES.suite} />
            <div className="ch-contenu">
              <Tableau
                legende={TACHES.legende}
                colonnes={TACHES.colonnes}
                lignes={TACHES.lignes.map((l) => ({
                  cle: l.ancre,
                  cases: [
                    <span key="nom" id={l.ancre} className="ag-tache">
                      {l.nom}
                    </span>,
                    l.agent,
                    l.vous,
                  ],
                }))}
              />
              <p className="ag-note">
                {TACHES.autre}{" "}
                <Link className="ag-lien" href={TACHES.autreLien.href}>
                  {TACHES.autreLien.texte}
                </Link>
              </p>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={EXEMPLE.pastille} titre={EXEMPLE.titre} suite={EXEMPLE.suite} />
            <div className="ch-contenu ag-exemple">
              <ol>
                {EXEMPLE.etapes.map((e) => (
                  <li key={e.titre}>
                    <h3>{e.titre}</h3>
                    <p>{e.texte}</p>
                  </li>
                ))}
              </ol>
              <Image
                src={EXEMPLE.ecran.src}
                width={EXEMPLE.ecran.l}
                height={EXEMPLE.ecran.h}
                alt={EXEMPLE.ecran.alt}
                sizes="(max-width: 1000px) 92vw, 620px"
              />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={LIMITES.pastille} titre={LIMITES.titre} suite={LIMITES.suite} />
            <div className="ch-contenu">
              <ul className="ag-limites">
                {LIMITES.liste.map((l) => (
                  <li key={l.titre}>
                    <h3>{l.titre}</h3>
                    <p>{l.texte}</p>
                  </li>
                ))}
              </ul>
              <p className="ag-note">{LIMITES.note}</p>
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={COMMENCER.pastille} titre={COMMENCER.titre} suite={COMMENCER.suite} />
            <div className="ch-contenu">
              <ol className="ag-etapes">
                {COMMENCER.etapes.map((e, i) => (
                  <li key={e.titre}>
                    <span aria-hidden="true">{i + 1}</span>
                    <h3>{e.titre}</h3>
                    <p>{e.texte}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          <Faq
            pastille={QUESTIONS.pastille}
            titre={QUESTIONS.titre}
            questions={[chatbot, erreur, logiciel, ...suite]}
          />

          <Appel
            titre={APPEL.titre}
            suite={APPEL.suite}
            chapo={APPEL.chapo}
            actions={
              <Bouton href={RESERVER} icone="calendrier">
                {HEROS.bouton}
              </Bouton>
            }
          />
        </div>
      </Cadre>
    </PageShell>
  );
}
