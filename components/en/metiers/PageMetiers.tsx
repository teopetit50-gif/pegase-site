/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/metiers/PageMetiers.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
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
   23/12/2026 : /metiers présente les métiers ; chaque métier a sa
   page, avec son grand titre et ses questions (raison dans textes.ts).
   26/12/2026 : ils sont huit, et se choisissent dans un champ avec
   recherche (ChoixMetier.tsx) : la page ne s'allonge plus à chaque ajout.
   27/12/2026 : les six métiers qui avaient leur logiciel montrent toutes
   ses fonctions, un sujet à la fois (fonctions.ts, Fonctions.tsx).
   ══════════════════════════════════════════════════════════════════════ */
import type { CSSProperties } from "react";
import Link from "next/link";
import { BedDouble, BellRing, CalendarX, Camera, Car, ConciergeBell, FlaskConical, Scale, Sun, TriangleAlert, Sparkles, Wrench, Building, Building2, Calculator, CreditCard, DatabaseBackup, FileText, FolderOpen, Factory, HandCoins, HardHat, History, Inbox, Landmark, LineChart, Mic, Package, Store, Truck, Users } from "lucide-react";
import PageShell from "@/components/en/PageShell";
import Cadre from "@/components/charte/Cadre";
import Section from "@/components/charte/Section";
import EnTeteSection from "@/components/charte/EnTeteSection";
import Bouton from "@/components/charte/Bouton";
import Appel from "@/components/charte/Appel";
import Faq from "@/components/charte/Faq";
import { Scene } from "@/components/charte/Cartes";
import CarteFlux, { type CleIcone } from "@/components/metiers/CarteFlux";
import { ChampMetier, ChoisirMetier } from "@/components/en/metiers/ChoixMetier";
import { EtapesLigne, FilJournee, GrilleModules } from "@/components/metiers/Blocs21st";
import Fonctions from "@/components/en/metiers/Fonctions";
import { FONCTIONS } from "@/components/en/metiers/fonctions";
import TableauMetier from "@/components/en/metiers/TableauMetier";
import { COMMUN, METIERS, RESERVER, STUDIO, type Metier } from "@/components/en/metiers/textes";
import { Reduit } from "@/components/ui/Reduit";

const TEXTES_CHAMP = {
  ...COMMUN.champ,
  titre: COMMUN.choisir,
  appel: { href: RESERVER, texte: COMMUN.bouton },
};

/* Au téléphone, un texte ne garde que sa première phrase (Teo, 27/12 : « il y a
   peut-être beaucoup trop de texte sur la partie téléphone des nouvelles
   pages ») ; `.m-long` se cache sous 768 px (app/telephone.css). */
function Phrase({ texte }: { texte: string }) {
  const [, debut, reste] = texte.match(/^(.+?[.!?])\s+(.+)$/) ?? [null, texte, null];
  return (
    <>
      {debut}
      {reste ? <span className="m-long"> {reste}</span> : null}
    </>
  );
}
const Long = ({ children }: { children: string }) => <span className="m-long">{children}</span>;

/* ── 1 · Le titre de page ; sur la page d'un métier, le choix des autres ── */
function Titre({ metier }: { metier?: Metier }) {
  return (
    <Section>
      <EnTeteSection
        niveau={1}
        haut
        pastille={metier?.choix ?? COMMUN.pastille}
        titre={metier?.h1 ?? COMMUN.titre}
        suite={metier ? undefined : <Long>{COMMUN.suite}</Long>}
        chapo={metier ? <Phrase texte={metier.chapo} /> : COMMUN.texte}
        actions={
          <Bouton href={RESERVER} icone="calendrier">
            {COMMUN.bouton}
          </Bouton>
        }
      />
      {metier ? (
        <div className="m-selecteur" id="choisir">
          <ChampMetier
            actuel={metier.slug}
            textes={TEXTES_CHAMP}
            metiers={METIERS.map((m) => ({ slug: m.slug, choix: m.choix, mots: m.mots }))}
          />
        </div>
      ) : null}
    </Section>
  );
}

/* ── 1 bis · /metiers : un champ et un seul aperçu (26/12/2026) ── */
function Liste() {
  const l = COMMUN.liste;
  return (
    <Section id="choisir">
      <ChoisirMetier
        textes={TEXTES_CHAMP}
        lien={l.lien}
        metiers={METIERS.map((m) => ({
          slug: m.slug,
          choix: m.choix,
          mots: m.mots,
          texte: m.carte,
          fiche: {
            titre: m.tableau.titre,
            lignes: m.tableau.lignes.slice(0, 4).map((r) => ({ nom: r.nom, montant: r.montant })),
          },
        }))}
      >
        <EnTeteSection pastille={l.sourcil} titre={l.titre} suite={l.suite} disposition="pile" filet={false} />
      </ChoisirMetier>
    </Section>
  );
}

/* ── 2 · L'écran du métier : le tableau de bord de l'accueil ── */
function Ecran({ metier }: { metier: Metier }) {
  return (
    <Section id="ecran">
      <EnTeteSection titre={metier.ecran.titre} suite={<Phrase texte={metier.ecran.suite} />} />
      <Reduit ecran={1296} marges={0} tablette>
      <Scene trame className="m-scene-ecran">
        {/* le panneau de l'accueil vit sous .sx .platform-section */}
        <div className="sx" style={{ background: "transparent", width: "100%" }}>
          <div className="platform-section m-ecran">
            <TableauMetier t={metier.tableau} />
          </div>
        </div>
      </Scene>
      </Reduit>
    </Section>
  );
}

/* ── 3 · Quatre cartes : ce qu'Omega ajoute (bloc G de 21st) ── */
const ICONES_CARTES: Record<string, [CleIcone, CleIcone, CleIcone, CleIcone]> = {
  "commerce-de-gros": ["comptoir", "arrivage", "tarifs", "stock"],
  btp: ["chantier", "sousTraitants", "situation", "retenue"],
  architectes: ["reserves", "micro", "facture", "calendrier"],
  "cabinets-dentaires": ["creneau", "laboratoire", "plan", "controle"],
  "location-de-voitures": ["vehicule", "photos", "amende", "entretien"],
  avocats: ["pieces", "chronologie", "facture", "delais"],
  hotels: ["chambre", "messages", "extras", "commission"],
  groupes: ["communs", "situation", "calendrier", "tresorerie"],
};

function EnPlus({ metier }: { metier: Metier }) {
  const { a, b, c, d } = metier.enPlus;
  const ic = ICONES_CARTES[metier.slug] ?? ICONES_CARTES.architectes;
  const cartes = [
    { titre: a.titre, texte: a.texte, items: a.colonnes.flatMap((col) => col.cartes.map((k) => ({ nom: k.nom, note: col.nom }))) },
    { titre: b.titre, texte: b.texte, items: b.lignes.map((l) => ({ nom: l.titre, note: l.quand })) },
    { titre: c.titre, texte: c.texte, items: c.etapes.map((e, i) => ({ nom: e, note: ["When", "Then", "Next"][i] })) },
    { titre: d.titre, texte: d.texte, items: d.lignes.map((l) => ({ nom: l.nom, note: l.note })) },
  ];
  return (
    <Section>
      <EnTeteSection
        pastille={`Added for ${metier.pour}`}
        titre="What Omega adds for your industry."
        suite={<Long>On top of the modules every company gets.</Long>}
      />
      <div className="grid grid-cols-1 gap-4 min-[768px]:grid-cols-2">
        {cartes.map((k, i) => (
          <CarteFlux key={k.titre} titre={k.titre} texte={k.texte} icone={ic[i]} items={k.items} />
        ))}
      </div>
    </Section>
  );
}

/* ── 3 bis · Toutes les fonctions du métier, un sujet à la fois ── */
function ToutesLesFonctions({ metier }: { metier: Metier }) {
  const sujets = FONCTIONS[metier.slug];
  if (!sujets) return null;
  const f = COMMUN.fonctions;
  const nombre = sujets.reduce((n, s) => n + s.fonctions.length, 0);
  return (
    <Section id="fonctions">
      <EnTeteSection
        pastille={f.sourcil}
        titre={f.titre.replace("{pour}", metier.pour.replace(" ", "\u00a0"))}
        suite={f.suite.replace("{n}", String(nombre))}
      />
      <Fonctions sujets={sujets} />
    </Section>
  );
}

/* ── 4 · Le socle : dix-neuf tuiles, les modules de l'ERX (bloc F de 21st, 20/12/2026) ── */
const ICONES_SOCLE = [Users, FileText, HardHat, Truck, CreditCard, Package, Factory, Landmark, LineChart, HandCoins, BellRing, Calculator, Building, FolderOpen, Inbox, Wrench, Sparkles, DatabaseBackup, History];

function Socle() {
  const s = COMMUN.socle;
  return (
    <Section id="modules">
      <EnTeteSection pastille={s.sourcil} titre={s.titre} suite={<Long>{s.suite}</Long>} />
      <GrilleModules cases={s.cases.map((k, i) => ({ nom: k.nom, texte: k.texte, icone: ICONES_SOCLE[i] }))} />
    </Section>
  );
}

/* ── 4 bis · Les mêmes modules, en une liste : ce qu'une page de métier en dit ── */
function SocleCourt() {
  const c = COMMUN.court;
  const { cases } = COMMUN.socle;
  return (
    <Section>
      <EnTeteSection pastille={c.sourcil} titre={c.titre} suite={<Long>{c.suite}</Long>} />
      <div className="ch-contenu">
        <ul className="m-modules" style={{ "--rangs-2": Math.ceil(cases.length / 2), "--rangs-4": Math.ceil(cases.length / 4) } as CSSProperties}>
          {cases.map((k) => (
            <li key={k.nom}>{k.nom}</li>
          ))}
        </ul>
        <Link href="/en/metiers#modules" className="ch-lien m-modules-lien m-long">
          {c.lien}
        </Link>
      </div>
    </Section>
  );
}

/* ── 5 · Une journée : le fil d'activité (bloc S de 21st) ── */
const ICONES_JOURNEE = {
  "commerce-de-gros": [Store, Truck, Landmark, BellRing],
  btp: [HardHat, FileText, Users, LineChart],
  architectes: [Mic, Building2, Landmark],
  "cabinets-dentaires": [Sun, CalendarX, FlaskConical, HandCoins],
  "location-de-voitures": [Sun, Camera, Car, TriangleAlert],
  avocats: [Scale, FolderOpen, Inbox, HandCoins],
  hotels: [ConciergeBell, BedDouble, Users, FileText],
  groupes: [Building2, Users, FileText, LineChart],
} as const;

function Journee({ metier }: { metier: Metier }) {
  const j = metier.journee;
  const ic = ICONES_JOURNEE[metier.slug as keyof typeof ICONES_JOURNEE] ?? ICONES_JOURNEE.architectes;
  return (
    <Section>
      <EnTeteSection pastille={COMMUN.journee.sourcil} titre={`${j.titre}.`} suite={<Long>{j.texte}</Long>} />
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
            <Link href={STUDIO} className="ch-lien">
              {d.surMesureLien}
            </Link>
          </>
        }
      />
      <EtapesLigne etapes={d.etapes} bouton={{ href: RESERVER, texte: COMMUN.bouton }} />
    </Section>
  );
}

function AppelFinal() {
  return (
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
  );
}

/* La page d'un métier : elle ne parle que de lui. Les questions sont les
   siennes, plus celle qui rassure tout le monde (« Qui décide de ce qui
   part ? »). Sans métier, c'est /metiers : tous les métiers, les modules en
   détail et le démarrage. */
export default function PageMetiers({ metier }: { metier?: Metier }) {
  const decide = COMMUN.faq.questions[1];
  return (
    <PageShell>
      <Cadre>
        <div className="offres m-page">
          <Titre metier={metier} />
          {metier ? (
            <>
              <Ecran metier={metier} />
              <EnPlus metier={metier} />
              <ToutesLesFonctions metier={metier} />
              <Journee metier={metier} />
              <Faq pastille="Frequently asked questions" titre={metier.faq.titre} questions={[...metier.faq.questions, decide]} repliee />
              <SocleCourt />
            </>
          ) : (
            <>
              <Liste />
              <Socle />
              <Demarrer />
              <Faq pastille="Frequently asked questions" titre={COMMUN.faq.titre} questions={COMMUN.faq.questions} repliee />
            </>
          )}
          <AppelFinal />
        </div>
      </Cadre>
    </PageShell>
  );
}
