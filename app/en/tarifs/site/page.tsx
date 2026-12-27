/* GÉNÉRÉ par outils/en/traduire.mjs depuis app/tarifs/site/page.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { Metadata } from "next";
import { langues } from "@/lib/seo";
import Link from "next/link";
import PageShell from "@/components/en/PageShell";
import PageMotion from "@/components/PageMotion";
import { Chevron } from "@/components/en/offres/MediaMoteurs";
import MurModeles from "@/components/en/tarifs/site/MurModeles";
import FaitsSite from "@/components/tarifs/site/FaitsSite";
import { MODELES } from "@/components/en/modeles/donnees";
import { FORMULES_SITE, pluriel } from "@/lib/en/formules-site";
import GrilleSite from "@/components/en/tarifs/site/GrilleSite";
import JournalDemandes from "@/components/en/tarifs/site/JournalDemandes";
import EtapesDefilantes from "@/components/en/tarifs/site/EtapesDefilantes";
import CircuitNuit from "@/components/en/tarifs/site/CircuitNuit";
import FaqSite from "@/components/tarifs/site/FaqSite";
import ClotureSite from "@/components/en/tarifs/site/ClotureSite";

/* ══════════════════════════════════════════════════════════════════════
   07/12/2026 — PLUS AUCUN PRIX PUBLIC (Teo : « il ne faut plus qu'on
   affiche de prix publics »). La page garde ses formules, leurs pages et
   leurs allers-retours ; tout montant part (formules, page ou aller-retour
   de plus, maintenance sans abonnement, reste à charge Chèque TIC). Le
   prix se fixe à l'audit et s'écrit dans la proposition. Les montants
   restent, en interne, dans lib/formules-site.ts.

   /tarifs/site — l'offre site à prix public (01/09/2026)

   Jusqu'ici le site se vendait uniquement sur devis, à l'audit. Décision
   Teo du 01/09 : prix public, comme la grille des postes — 990 € le site
   catalogue, présenté avec son reste à charge Chèque TIC (198 € si 80 %
   financés), et la maintenance OFFERTE tant qu'un abonnement Omega est
   actif (19 €/mois sinon). Le site n'est pas un produit isolé : c'est la
   porte d'entrée de la grille — d'où le « + » posé à droite des paliers
   sur /tarifs, qui mène ici.

   /modeles reste la galerie et continue de ne PAS vendre : ses CTA ne
   changent pas. Cette page-ci assume le prix ; l'achat passe par
   /site/commande (02/09 : modèle → compte → brief, on appelle pour
   régler), et le Chèque TIC continue de se vérifier à l'audit — règle
   « qui valide » inchangée : les organisations restent sur devis.

   07/09 — REFONTE (Teo : « la page qui s'affiche est trop cheap »). La v2
   du 01/09 vivait dans le monde .resa (la grille de Qonto) avec ses
   propres couleurs — carte à filet orange, encart rose, bande violette —
   et rien de ce qui fait la finition du reste du site. Une première
   passe avait collé le design de /tarifs ; Teo : « non, tu l'as copié mot
   pour mot, je voulais que tu t'inspires — l'écriture, les espaces, les
   trucs qu'on utilise — de l'accueil, de nos offres, des intégrations ».

   La page est donc réécrite dans le monde de l'ACCUEIL et de /offres
   (.offres, classes o-*), avec ses gestes :
     · hero centré — pastille o-pill, o-h1, o-lead, deux o-btn, sous-note
       — sur la trame pointillée de /offres et /integrations ;
     · sous le hero, ce que l'accueil met à la place de sa maquette de
       tableau de bord : ici QUATRE MODÈLES RÉELS du catalogue, dans leur
       cadre de navigateur (components/modeles/MiniSite) — une page qui
       vend un site doit montrer des sites, pas des prix ;
     · la bande de faits, comme « Branché sur les outils » ;
     · l'offre en deux blocs « maquette + étiquette + titre + texte » —
       le geste des bénéfices de l'accueil : la maquette du prix est un
       récapitulatif de commande où le Chèque TIC se soustrait ligne à
       ligne, celle de la suite est le journal des demandes reçues ;
     · la frise d'étapes sous filet, numéros gris (le « déroulé ») ;
     · la bande nuit avec sa carte sombre (l'« échéance » de l'accueil) ;
     · la FAQ o-faq-item et la clôture au noir.
   Les faits sont ceux de la v2 ; les seuls textes nouveaux sont ceux
   que ces emplacements imposaient (étapes, légendes des maquettes), et
   ils redisent ce qui est déjà posé ici ou sur /site/commande.

   Transitions (02/09) : le cadre bordeaux de la carte « Découvrir nos
   sites » de /commencer est un objet PARTAGÉ (« cadre-modeles ») — il se
   pose sur la maquette du prix (Partage as="div", sans data-reveal :
   l'objet doit être visible à l'arrivée). Pastille, titre, chapô et
   boutons entrent en cascade ([data-arrivee], components/Arrivee.tsx).

   14/09/2026 — REFONTE par composants repris (chantier « fais comme tu le
   sens, je veux des beaux trucs bien développés et pro »). Même ordre de
   sections, mêmes textes, mêmes liens ; ce qui change est la matière :
     1. mur        → <MurModeles>       (Aceternity « 3D card » + le cadre
                                         Safari de Magic UI : les quatre
                                         vitrines s'inclinent sous le pointeur)
     2. faits      → <FaitsSite>        (Tailark « stats two » ; le « 21 » se
                                         compte à l'arrivée, <CompteurFait>)
     3. prix       → <PrixSite>         (Tailark « pricing » : trois taux de
                                         Chèque TIC, le reste à charge glisse)
        la suite   → <JournalDemandes>  (Magic UI « animated list » : les
                                         quatre lignes entrent l'une après
                                         l'autre)
     4. déroulé    → <EtapesDefilantes>
     5. bande nuit → <CircuitNuit>      (Magic UI « border beam » : un
                                         faisceau fait le tour de la carte)
     6. FAQ        → <FaqSite>          (Tailark « faqs three », accordéon
                                         Radix : une seule réponse ouverte)
     7. clôture    → <ClotureSite>      (shadcnblocks cta13)
   Chaque composant porte son en-tête ORIGINE / POURQUOI ICI / CE QUI EST
   JETÉ / ÉCARTS ASSUMÉS et sa feuille CSS scopée sous `.offres`. Les
   maquettes locales (BarreFenetre, MaqCommande, MaqDemandes) et les
   constantes ETAPES, CIRCUIT, VITRINE sont parties avec elles : leur
   contenu vit désormais dans le composant qui le rend.

   27/09/2026 — TROIS FORMULES (Teo : « trois prix par site, 990 pour un
   site vitrine simple, 1 990 avec x pages et allers-retours, et un
   au-dessus »). Le prix unique de 990 € n'avait aucune borne, ni pages
   ni allers-retours, et ne payait que 6,6 h de travail. La section 3
   porte maintenant <GrilleSite> (21st.dev « blueprint-tiers ») :
   Essentiel, Standard, Complet, le taux du Chèque TIC en sélecteur, SANS
   aide par défaut (le site parle à toute la France). <PrixSite> est parti
   avec l'ancienne colonne de gauche ; le cadre partagé « cadre-modeles »
   est désormais celui de la grille, et « la suite » passe dessous. Les
   montants vivent dans lib/formules-site.ts et nulle part ailleurs : la
   FAQ et la méta-description les y lisent.
   ══════════════════════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  alternates: langues("/en/tarifs/site"),
  title: "Your website, connected to your systems | Omega",
  description:
    `Three catalog website plans, priced during the call and paid once. Maintenance is included with an active Omega.AI subscription. ${MODELES.length} templates online.`,
};

/* ——— les quatre modèles du mur : le premier de chaque famille du
   catalogue, pour montrer quatre partis pris et non quatre variantes ——— */
const FAITS: [string, string][] = [
  [`${MODELES.length} templates`, "all online, all open to visit"],
  ["Content rewritten", "for your trade, for your brand"],
  ["Connected to your systems", "requests, follow-ups, reviews"],
  ["Several brands", "one shared foundation, one view"],
];

/* ——— ce que les trois formules comprennent : la bande commune de la
   grille (les différences — pages, allers-retours, mise en page — sont
   dans lib/formules-site.ts) ——— */
const COMPRIS_SITE: string[] = [
  `One of the ${MODELES.length} templates, your choice, all open to browse`,
  "Text rewritten for your trade and your brand",
  "Your images, contact details, hours and locations in place",
  "Domain name for the first year, launch included",
  "Form connected: every request goes into your workspace",
  "A summary of what the website receives, every week",
];

/* ——— la FAQ site. 07/12/2026 : plus aucun montant public (Teo) ; le
   prix d'une formule se fixe à l'audit et s'écrit dans la proposition. ——— */
const FAQ_SITE: { q: string; a: string }[] = [
  {
    q: "Who owns the website?",
    a: "You do, from day one. The domain name is yours, the logins are handed to you, and if we part ways the website leaves with you, files and content included. Nothing is rented, nothing is held back. Without maintenance, nothing shuts down without notice: hosting and the domain move to your name, and we help you with the switch.",
  },
  {
    q: "What does each plan include?",
    a: `All three start from a template in the catalog, rewritten in English or French for your trade and your brand, with your images and contact details, the domain name for the first year, the launch and the connected form. What changes is the size: ${FORMULES_SITE.map((f) => `${f.nom}, ${pluriel(f.pages, "page", "pages")} and ${pluriel(f.allersRetours, "revision round", "revision rounds")}`).join("; ")}, with a layout adapted to your business as well. Legal notices do not count as pages. An extra page or revision round is priced in your proposal; a revision round is one list of corrections sent in one go. Anything outside the catalog, such as an online store, a members' area, specific software or several brands on one foundation, is priced on quote, after a call.`,
  },
  {
    q: "What happens to what the website records?",
    a: "It belongs to you, and it stays readable: the requests received, the page they came from, what is searched for and not found, what does not go through. You read it in plain words in your workspace, not as traffic charts. It serves two purposes: correcting what the website says badly, and triggering what needs to happen, such as a quote followed up, a past customer coming back to a product range, or an off-catalog request flagged to the manager. Nothing is sold or passed on; the details are on the “Where your data goes” page.",
  },
  {
    q: "We have several brands. What about us?",
    a: "The foundation is the same, set up once per brand: each keeps its own look, domain and text, and you read everything in one place: requests received, quotes in progress, payments and reviews, by brand or combined. Follow-up rules are written once and apply everywhere, with the exceptions you set. This cannot be ordered online: it starts with one pilot brand and is priced after a call.",
  },
  {
    q: "How does the Chèque TIC grant work?",
    a: `This Guadeloupe Region grant can fund part of a digital project, for an eligible company registered there. It covers building the website, an invoiced investment, not a monthly fee. Your eligibility is checked during the call, before you commit to anything, and if an application makes sense, we put it together with you.`,
  },
  {
    q: "Why is maintenance included with the subscription?",
    a: `Because a website connected to your systems lives with them: what it receives feeds follow-ups, reviews and the morning briefing, and what it records shows what to correct on the website itself. Looking after the website is part of the work, and billing it separately would make no sense. Without an active subscription, it is available by the month, with no commitment, at the price written in your proposal.`,
  },
  {
    q: "What if no template suits us?",
    a: "The catalog is made to be browsed: every template is online, not a screenshot. If none suits you, describe what you expect: brand guidelines to follow, a set page structure, a separate customer portal. A website designed for you is priced on quote, after a call, like anything outside the catalog.",
  },
];


/* ——— en-tête de section : pastille, titre, chapô, centrés — le même
   que l'accueil et /offres ——— */
function EnTete({ pastille, titre, chapo }: { pastille: string; titre: string; chapo: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div data-reveal>
        <span className="o-pill o-pill--xs">{pastille}</span>
      </div>
      <h2 data-reveal className="o-h2 mt-4 max-w-[600px]">
        {titre}
      </h2>
      <p data-reveal className="o-lead mt-4 max-w-[650px]">
        {chapo}
      </p>
    </div>
  );
}

export default function TarifsSitePage() {
  return (
    <PageShell>
      <PageMotion />

      <div className="offres">
        {/* ════════ 1 · HERO — centré, sur la trame pointillée ════════ */}
        <section data-monde="clair" className="relative overflow-hidden pt-[40px] sm:pt-[81px]">
          <div
            aria-hidden
            className="o-dots o-dots-fade pointer-events-none absolute inset-x-0 top-0 h-[600px]"
          />

          <div className="o-wrap relative">
            <div className="flex flex-col items-center pt-[60px] text-center">
              <div data-arrivee="titre">
                <span className="o-pill o-pill--xs">YOUR WEBSITE</span>
              </div>
              <h1 data-arrivee="titre" className="o-h1 mt-4 max-w-[760px]">
                 A website connected to your systems </h1>
              <p data-arrivee="chapo" className="o-lead mt-[15px] max-w-[650px]">
                {MODELES.length}  templates, all online, all open to browse. You choose the look, we rewrite all the content for your trade and your brand. What comes in next, from requests and quotes to follow-ups and reviews, goes straight into your systems. </p>
              <div data-arrivee="bloc" className="mt-[25px] flex flex-col items-center">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link href="/en/reserver-un-audit" className="o-btn o-btn--primary">
                     Book a call </Link>
                  <Link href="/en/modeles" className="o-btn o-btn--ghost">
                     See the {MODELES.length}  templates <Chevron taille={13} />
                  </Link>
                </div>
                <span className="o-flux-sous">
                   Paid once, no subscription, at the price set during the call. Several brands: on quote. </span>
              </div>
            </div>

            {/* le mur — quatre modèles réels, chacun dans un cadre de
                navigateur qui s'incline sous le pointeur. C'est la maquette de
                cette page : ce qu'on achète se voit. */}
            <MurModeles />

            <p data-reveal className="o-small mt-8 text-center">
               And {MODELES.length - 4}  more, sorted by use.{" "}
              <Link href="/en/modeles" className="o-link !text-[14px]">
                 Browse the {MODELES.length}  templates <Chevron taille={12} />
              </Link>
            </p>
          </div>
        </section>

        {/* ════════ 2 · LES FAITS — la bande sous le mur ════════ */}
        <section data-monde="clair" className="pb-[40px] pt-[80px]">
          <div className="o-wrap">
            <FaitsSite faits={FAITS} />
          </div>
        </section>

        {/* ════════ 3 · L'OFFRE — les trois formules, puis la suite ════════
            27/09 : <GrilleSite> remplace le récapitulatif à prix unique
            (<PrixSite>) ; « la suite » passe sous la grille. */}
        <section id="offre" data-monde="clair" className="scroll-mt-24 py-[110px]">
          <div className="o-wrap">
            <EnTete
              pastille="THE PLANS"
              titre="Three plans, priced during the call"
              chapo="The website is paid for once. Each plan sets its number of pages and revision rounds; maintenance is included as long as you have an active Omega.AI subscription."
            />

            <GrilleSite compris={COMPRIS_SITE} />

            <p data-reveal className="o-small mx-auto mt-8 max-w-[760px] text-center !text-[14px] !leading-[22px]">
               Legal notices do not count as pages. Beyond the plan, an extra page or revision round is priced in your proposal. A revision round is one list of corrections sent in one go. Online store, members&apos; area or several brands: on quote, after a call. </p>

            {/* ——— la suite — le site nourrit les postes, la maintenance
                   est comprise avec eux ——— */}
            <div className="mt-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div data-reveal className="o-card overflow-hidden">
                <JournalDemandes />
              </div>
              <div className="flex flex-col">
                <p data-reveal className="o-small !text-[14px] uppercase tracking-[0.08em]">
                   What comes next </p>
                <h3 data-reveal className="o-h4 mt-2">
                   Maintenance? Included with an active subscription. </h3>
                <p data-reveal className="o-body mt-4">
                   Everyday changes, hosting, domain renewal and backups, as long as an Omega agent is in service at your company. A website connected to your systems lives with them: what it receives feeds follow-ups, reviews and the morning briefing, and what it records shows you what to correct. Looking after the website is part of the work. </p>
                <p data-reveal className="o-body mt-4">
                   Without an active subscription, you take it by the month, with no commitment. And the website is yours whatever happens: domain, logins and files in your name. </p>
                <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href="/en/tarifs" className="o-btn o-btn--ghost">
                     See pricing <Chevron taille={13} />
                  </Link>
                  <Link href="/en/reserver-un-audit" className="o-link !text-[15px]">
                     Check your Chèque TIC eligibility <Chevron taille={13} />
                  </Link>
                </div>
              </div>
            </div>

            <p data-reveal className="o-small mx-auto mt-14 max-w-[760px] text-center !text-[13px] !leading-[20px]">
               The price of the plan is set during the call and written in your proposal, before you commit to anything. The Chèque TIC is a Guadeloupe Region grant, reserved for eligible companies; the Region sets its rate, case by case. </p>
          </div>
        </section>

        {/* ════════ 4 · LE DÉROULÉ — frise de quatre étapes ════════ */}
        <section id="commande" data-monde="clair" className="scroll-mt-24 pb-[110px]">
          <div className="o-wrap">
            <EnTete
              pastille="HOW IT WORKS"
              titre="From template to launch."
              chapo="You choose a plan and a template, you send your brief, we write, we launch the website and we connect the form. Payment is made with us, by phone, before production starts."
            />
            <EtapesDefilantes />
          </div>
        </section>

        {/* ════════ 5 · CE QUI SUIT LA DEMANDE — bande nuit ════════
            15/09 (Teo) : la section s'intitulait « CE QUE LES AUTRES VITRINES
            N'ONT PAS » et ouvrait sur le coût d'un site qui ne transforme
            rien. Elle disait le produit par le défaut des autres ; elle dit
            maintenant ce que celui-ci fait d'une demande. */}
        <section className="o-nuit relative py-[110px]">
          <div className="o-wrap relative">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <div data-reveal>
                  <span className="o-pill o-pill--xs o-pill--dark">
                     AFTER THE REQUEST </span>
                </div>
                <h2 data-reveal className="o-h2 mt-4">
                   Every request goes into your systems. </h2>
                <p data-reveal className="o-lead mt-5">
                   Every request received enters the flow, whether you get three a week or three hundred: acknowledgment, quote, follow-up, invoice and review request. What the website records along the way comes back to your teams in plain words, so you can correct a page or a product range based on facts. The website is looked after along with the systems it feeds. </p>
                <div data-reveal className="mt-8 flex flex-wrap gap-3">
                  <Link href="/en/modeles" className="o-btn o-btn--primary">
                     Browse the {MODELES.length}  templates </Link>
                  <Link href="/en/offres" className="o-btn o-btn--ghost">
                     What gets set up <Chevron taille={13} />
                  </Link>
                </div>
              </div>
              <CircuitNuit />
            </div>
          </div>
        </section>

        {/* ════════ 6 · FAQ ════════ */}
        <section id="faq" data-monde="clair" className="py-[110px]">
          <div className="o-wrap">
            <EnTete
              pastille="QUESTIONS"
              titre="Questions about the website."
              chapo="The questions we are asked about the plans, with the answers we give."
            />
            <FaqSite questions={FAQ_SITE} />
          </div>
        </section>

        {/* ════════ 7 · CTA — clôture au noir ════════ */}
        <section className="o-nuit relative py-[120px]">
          <ClotureSite />
        </section>
      </div>
    </PageShell>
  );
}
