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
   (TableauMetier), au contenu du métier. Les blocs des sections 3 à 6
   sont des composants de 21st.dev choisis par Teo (voir Blocs21st.tsx).
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { BellRing, Sparkles, Wrench, Building, Building2, Calculator, CreditCard, DatabaseBackup, FileText, FolderOpen, Factory, HandCoins, HardHat, History, Inbox, Landmark, LineChart, Mic, Package, Store, Truck, Users } from "lucide-react";
import PageShell from "@/components/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import Appel from "@/components/charte/Appel";
import Faq from "@/components/charte/Faq";
import { Scene } from "@/components/charte/Cartes";
import CarteFlux, { type CleIcone } from "./CarteFlux";
import { EtapesLigne, FilJournee, GrilleModules } from "./Blocs21st";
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

/* ── 3 · Quatre cartes : ce qu'Omega ajoute (bloc G de 21st) ── */
const ICONES_CARTES: Record<string, [CleIcone, CleIcone, CleIcone, CleIcone]> = {
  "commerce-de-gros": ["comptoir", "arrivage", "tarifs", "stock"],
  btp: ["chantier", "sousTraitants", "situation", "retenue"],
  architectes: ["reserves", "micro", "facture", "calendrier"],
};

function EnPlus({ metier }: { metier: Metier }) {
  const { a, b, c, d } = metier.enPlus;
  const ic = ICONES_CARTES[metier.slug] ?? ICONES_CARTES.architectes;
  const cartes = [
    { titre: a.titre, texte: a.texte, items: a.colonnes.flatMap((col) => col.cartes.map((k) => ({ nom: k.nom, note: col.nom }))) },
    { titre: b.titre, texte: b.texte, items: b.lignes.map((l) => ({ nom: l.titre, note: l.quand })) },
    { titre: c.titre, texte: c.texte, items: c.etapes.map((e, i) => ({ nom: e, note: ["Quand", "Alors", "Puis"][i] })) },
    { titre: d.titre, texte: d.texte, items: d.lignes.map((l) => ({ nom: l.nom, note: l.note })) },
  ];
  return (
    <Section>
      <EnTeteSection
        pastille={`En plus pour ${metier.pour}`}
        titre="Ce qu'Omega ajoute pour votre métier."
        suite="En plus des modules que reçoit toute entreprise."
      />
      <div className="grid grid-cols-1 gap-4 min-[768px]:grid-cols-2">
        {cartes.map((k, i) => (
          <CarteFlux key={k.titre} titre={k.titre} texte={k.texte} icone={ic[i]} items={k.items} />
        ))}
      </div>
    </Section>
  );
}

/* ── 4 · Le socle : dix-neuf tuiles, les modules de l'ERX (bloc F de 21st, 20/12/2026) ── */
const ICONES_SOCLE = [Users, FileText, HardHat, Truck, CreditCard, Package, Factory, Landmark, LineChart, HandCoins, BellRing, Calculator, Building, FolderOpen, Inbox, Wrench, Sparkles, DatabaseBackup, History];

function Socle() {
  const s = COMMUN.socle;
  return (
    <Section>
      <EnTeteSection pastille={s.sourcil} titre={s.titre} suite={s.suite} />
      <GrilleModules cases={s.cases.map((k, i) => ({ nom: k.nom, texte: k.texte, icone: ICONES_SOCLE[i] }))} />
    </Section>
  );
}

/* ── 5 · Une journée : le fil d'activité (bloc S de 21st) ── */
const ICONES_JOURNEE = {
  "commerce-de-gros": [Store, Truck, Landmark],
  btp: [HardHat, FileText, Users],
  architectes: [Mic, Building2, Landmark],
} as const;

function Journee({ metier }: { metier: Metier }) {
  const j = metier.journee;
  const ic = ICONES_JOURNEE[metier.slug as keyof typeof ICONES_JOURNEE] ?? ICONES_JOURNEE.architectes;
  return (
    <Section>
      <EnTeteSection pastille={COMMUN.journee.sourcil} titre={`${j.titre}.`} suite={j.texte} />
      <FilJournee
        jour={COMMUN.journee.jour}
        moments={j.moments.map((m, i) => ({ ...m, icone: ic[i] }))}
      />
    </Section>
  );
}

/* ── 6 · Démarrer : trois étapes sur une ligne (bloc W de 21st) ── */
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
      <EtapesLigne etapes={d.etapes} bouton={{ href: RESERVER, texte: COMMUN.bouton }} />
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
