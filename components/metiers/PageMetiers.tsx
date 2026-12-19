/* ══════════════════════════════════════════════════════════════════════
   /metiers — la page (19/12/2026)

   Une seule page « Métiers », un sélecteur qui change le contenu (Teo,
   19/12). Teo, le même jour : « ça ne doit ni ressembler mot pour mot à
   la page d'accueil, ni à une deuxième page d'accueil : ça doit
   ressembler à une page ». Donc le cadre est celui des pages intérieures
   du site (PageShell + la charte, comme /integrations) : titre de page à
   gauche, pas de héros centré. L'ordre des sections vient du gabarit
   Relay (écran du logiciel, quatre cartes, socle, journée, démarrage,
   questions, appel). Le tableau de bord est celui de l'accueil
   (TableauMetier), au contenu du métier.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { Calculator, FileCheck2, FileText, Landmark, Mic, Package, Send, FolderOpen, Truck } from "lucide-react";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import Appel from "@/components/charte/Appel";
import Faq from "@/components/charte/Faq";
import { Carte, GrilleCartes, Scene } from "@/components/charte/Cartes";
import TableauMetier from "./TableauMetier";
import { COMMUN, METIERS, RESERVER, SUR_MESURE, type Metier } from "./textes";

/* ── 1 · Le titre de page et le choix du métier ── */
function Titre({ metier }: { metier: Metier }) {
  return (
    <Section>
      <EnTeteSection
        niveau={1}
        haut
        pastille={COMMUN.pastille}
        titre={COMMUN.titre}
        suite={COMMUN.suite}
        chapo={COMMUN.texte}
        actions={
          <Bouton href={RESERVER} icone="calendrier">
            {COMMUN.bouton}
          </Bouton>
        }
      />
      <div className="m-selecteur" id="choisir">
        <p className="m-selecteur-titre">{COMMUN.choisir}</p>
        <nav aria-label="Métiers" className="m-onglets">
          {METIERS.map((m) => (
            <Link
              key={m.slug}
              href={`/metiers/${m.slug}`}
              scroll={false}
              aria-current={m.slug === metier.slug ? "page" : undefined}
              className="m-onglet"
            >
              {m.choix}
            </Link>
          ))}
        </nav>
        <p className="m-selecteur-note">{COMMUN.absent}</p>
      </div>
    </Section>
  );
}

/* ── 2 · L'écran du métier : le tableau de bord de l'accueil ── */
function Ecran({ metier }: { metier: Metier }) {
  return (
    <Section id="ecran">
      <EnTeteSection pastille={metier.choix} titre={`${metier.titre}.`} suite={metier.texte} chapo={metier.ecran} />
      <Scene trame className="m-scene-ecran">
        {/* le panneau de l'accueil vit sous .sx .platform-section */}
        <div className="sx" style={{ background: "transparent", width: "100%" }}>
          <div className="platform-section m-ecran">
            <TableauMetier t={metier.tableau} />
          </div>
        </div>
      </Scene>
    </Section>
  );
}

/* ── 3 · Quatre cartes : ce que le métier ajoute (Relay « Platform ») ── */
function EnPlus({ metier }: { metier: Metier }) {
  const { a, b, c, d } = metier.enPlus;
  return (
    <Section>
      <EnTeteSection pastille={`En plus pour ${metier.pour}`} titre="Ce qu'Omega ajoute pour votre métier." suite="En plus des six modules que reçoit toute entreprise." />
      <GrilleCartes colonnes={2}>
        <Carte
          titre={a.titre}
          texte={a.texte}
          scene={
            <Scene basse className="m-scene">
              <div className="m-colonnes">
                {a.colonnes.map((col, i) => (
                  <div key={col.nom}>
                    <p className="m-colonne-titre">
                      <i className={`m-point ${i === a.colonnes.length - 1 ? "is-accent" : ""}`} />
                      {col.nom}
                      <span>{col.cartes.length}</span>
                    </p>
                    {col.cartes.map((k) => (
                      <div key={k.nom} className="m-pastille">
                        <span className="m-tronque">{k.nom}</span>
                        <span className="m-muet">{k.note}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </Scene>
          }
        />
        <Carte
          titre={b.titre}
          texte={b.texte}
          scene={
            <Scene basse className="m-scene">
              <div className="m-pile">
                {b.lignes.map((l, i) => {
                  const Icone = [Mic, FileCheck2, Send][i % 3];
                  return (
                    <div key={l.titre} className="m-pastille">
                      <span className="m-rond">
                        <Icone size={15} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="m-fil-texte">
                        <b>{l.titre}</b>
                        <span className="m-muet">{l.note}</span>
                      </span>
                      <span className="m-muet">{l.quand}</span>
                    </div>
                  );
                })}
              </div>
            </Scene>
          }
        />
        <Carte
          titre={c.titre}
          texte={c.texte}
          scene={
            <Scene basse className="m-scene">
              <div className="m-pile m-pile--regle">
                {c.etapes.map((e, i) => (
                  <div key={e} className={`m-pastille ${i === 2 ? "is-accent" : ""}`}>
                    <span className="m-etiquette">{["Quand", "Alors", "Puis"][i]}</span>
                    <span className="m-fil-texte">{e}</span>
                  </div>
                ))}
              </div>
            </Scene>
          }
        />
        <Carte
          titre={d.titre}
          texte={d.texte}
          scene={
            <Scene basse className="m-scene">
              <div className="m-pile m-pile--barres">
                {d.lignes.map((l) => (
                  <div key={l.nom} className="m-barre-ligne">
                    <span className="m-tronque">{l.nom}</span>
                    <span className={`m-note ${l.alerte ? "is-accent" : ""}`}>{l.note}</span>
                    <span className="m-barre">
                      <i className={l.alerte ? "is-accent" : ""} style={{ width: `${l.part}%` }} />
                    </span>
                  </div>
                ))}
              </div>
            </Scene>
          }
        />
      </GrilleCartes>
    </Section>
  );
}

/* ── 4 · Le socle : six lignes à filets (Relay « Craft ») ── */
const ICONES = [FileText, Truck, Package, Landmark, Calculator, FolderOpen];

function Socle() {
  const s = COMMUN.socle;
  return (
    <Section>
      <EnTeteSection pastille={s.sourcil} titre={s.titre} suite={s.suite} />
      <ul className="m-socle">
        {s.cases.map((k, i) => {
          const Icone = ICONES[i];
          return (
            <li key={k.nom}>
              <Icone size={18} strokeWidth={1.6} aria-hidden="true" className="m-socle-icone" />
              <b>{k.nom}</b>
              <span>{k.texte}</span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/* ── 5 · Une journée : une frise de trois heures ── */
function Journee({ metier }: { metier: Metier }) {
  const j = metier.journee;
  return (
    <Section>
      <EnTeteSection pastille={COMMUN.journee.sourcil} titre={`${j.titre}.`} suite={j.texte} />
      <ol className="m-frise">
        {j.moments.map((m) => (
          <li key={m.heure}>
            <span className="m-frise-heure">{m.heure}</span>
            <b>{m.titre}</b>
            <p>{m.texte}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ── 6 · Comment on démarre : trois cartes ── */
function Demarrer() {
  const d = COMMUN.demarrer;
  return (
    <Section>
      <EnTeteSection
        pastille={d.sourcil}
        titre={d.titre}
        suite={d.suite}
        chapo={
          <>
            {d.surMesure}{" "}
            <Link href={SUR_MESURE} className="ch-lien">
              {d.surMesureLien}
            </Link>
          </>
        }
      />
      <GrilleCartes colonnes={3}>
        {d.etapes.map((e, i) => (
          <Carte key={e.titre} titre={e.titre} texte={e.texte}>
            <span aria-hidden="true" className="m-numero">
              {String(i + 1).padStart(2, "0")}
            </span>
          </Carte>
        ))}
      </GrilleCartes>
    </Section>
  );
}

export default function PageMetiers({ metier }: { metier: Metier }) {
  return (
    <PageShell>
      <Cadre>
        <div className="offres m-page">
          <Titre metier={metier} />
          <Ecran metier={metier} />
          <EnPlus metier={metier} />
          <Socle />
          <Journee metier={metier} />
          <Demarrer />
          <Faq pastille="Questions fréquentes" titre={COMMUN.faq.titre} questions={COMMUN.faq.questions} />
          <Appel
            pastille={COMMUN.appel.sourcil}
            titre={COMMUN.appel.titre}
            chapo={COMMUN.appel.texte}
            actions={
              <Bouton href={RESERVER} icone="calendrier">
                {COMMUN.bouton}
              </Bouton>
            }
          />
        </div>
      </Cadre>
    </PageShell>
  );
}
