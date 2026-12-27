import type { Metadata } from "next";
import Link from "next/link";
import { metaPage } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import Faq from "@/components/charte/Faq";
import Appel from "@/components/charte/Appel";
import { APPEL, FACTURE, HEROS, PREMIER, QUESTIONS, RESERVER } from "@/components/antilles/textes";
import "./antilles.css";

/* ══════════════════════════════════════════════════════════════════════
   /antilles — « en Guadeloupe et en Martinique » (24/12/2026)

   Discrète, comme /agents-ia : ni dans le menu ni au pied des pages. On y
   arrive par une recherche, par le plan du site ou par la question « Où
   travaillez-vous ? » de l'accueil. En français seulement (absente de
   outils/en/pages.json) : elle s'adresse à des dirigeants des Antilles.
   Ce qu'elle a et qu'aucune autre page n'a : la facture avec octroi de mer.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = metaPage({
  chemin: "/antilles",
  titre: "Agents IA pour entreprises en Guadeloupe et Martinique",
  court: true,
  description:
    "Vos relances, vos factures fournisseurs avec octroi de mer et vos réponses aux clients, préparées par des agents IA. Vous validez.",
});

function FactureControlee() {
  const { legende, titre, note, lignes, total, imprime, ecart } = FACTURE.exemple;
  return (
    <figure className="an-facture">
      <figcaption>
        <strong>{titre}</strong>
        <span>{note}</span>
      </figcaption>
      <table>
        <caption className="sr-only">{legende}</caption>
        <tbody>
          {lignes.map((l) => (
            <tr key={l.nom}>
              <th scope="row">{l.nom}</th>
              <td>{l.montant}</td>
            </tr>
          ))}
          <tr className="an-total">
            <th scope="row">{total.nom}</th>
            <td>{total.montant}</td>
          </tr>
          <tr>
            <th scope="row">{imprime.nom}</th>
            <td>{imprime.montant}</td>
          </tr>
          <tr className="an-ecart">
            <th scope="row">{ecart.nom}</th>
            <td>{ecart.montant}</td>
          </tr>
        </tbody>
      </table>
    </figure>
  );
}

export default function PageAntilles() {
  const reserver = (
    <Bouton href={RESERVER} icone="calendrier">
      {HEROS.bouton}
    </Bouton>
  );
  return (
    <PageShell>
      <Cadre>
        <div className="an">
          <Section>
            <EnTeteSection
              niveau={1}
              className="suite-phrase"
              haut
              pastille={HEROS.pastille}
              titre={HEROS.titre}
              suite={HEROS.suite}
              chapo={HEROS.chapo}
              actions={reserver}
              filet={false}
            />
          </Section>

          <Section id="octroi-de-mer">
            <EnTeteSection pastille={FACTURE.pastille} titre={FACTURE.titre} suite={FACTURE.suite} />
            <div className="ch-contenu an-controle">
              <ol>
                {FACTURE.etapes.map((e) => (
                  <li key={e.titre}>
                    <h3>{e.titre}</h3>
                    <p>{e.texte}</p>
                  </li>
                ))}
              </ol>
              <FactureControlee />
            </div>
          </Section>

          <Section>
            <EnTeteSection pastille={PREMIER.pastille} titre={PREMIER.titre} suite={PREMIER.suite} />
            <div className="ch-contenu">
              <p className="an-texte">
                {PREMIER.texte}{" "}
                <Link className="an-lien" href={PREMIER.lien.href}>
                  {PREMIER.lien.texte}
                </Link>
              </p>
              <ol className="an-etapes">
                {PREMIER.etapes.map((e, i) => (
                  <li key={e.titre}>
                    <span aria-hidden="true">{i + 1}</span>
                    <h3>{e.titre}</h3>
                    <p>{e.texte}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          <Faq pastille={QUESTIONS.pastille} titre={QUESTIONS.titre} questions={QUESTIONS.liste} />

          <Appel titre={APPEL.titre} suite={APPEL.suite} chapo={APPEL.chapo} actions={reserver} />
        </div>
      </Cadre>
    </PageShell>
  );
}
