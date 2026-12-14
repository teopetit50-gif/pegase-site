/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/modeles/donnees.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /modeles — le catalogue des modèles de sites proposés aux clients
   (03/08/2026 — vague 2 : 7 modèles → 22 ; 06/08/2026 — 22 → 21, AssetX
   retiré pour provenance et licence inconnues, motif détaillé à sa place
   dans la liste)

   Les visuels sont les CAPTURES RÉELLES des templates achetés par Teo,
   prises sur ses déploiements. Depuis la vague 2, on ne capture plus
   seulement l'accueil : le script suit les liens de navigation de chaque
   site et capture aussi ses pages internes (tarifs, à propos, blog,
   contact…). C'est ce que Teo a demandé — montrer qu'un modèle, ce n'est
   pas une page d'accueil, c'est un site complet.

   Capture : Brave headless en CDP, 1440×1080 en ×2, bandeaux de démo
   retirés du DOM avant la prise, réduction à 1200 px et JPEG 82 (36 Mo de
   PNG → 8,8 Mo, sans perte visible à la taille où ces images s'affichent).
   Script réutilisable : `scripts-capture-modeles.mjs` à la racine — on y
   ajoute une URL et on relance.

   ⚠ DEUX ENTRÉES NE SONT PAS DES SITES VITRINES, et sont libellées comme
   telles plutôt que maquillées : Summit est une interface d'application
   (fils de discussion, espace membre) et Material Kit est la page de
   présentation d'une bibliothèque de composants. Elles restent au
   catalogue parce qu'elles répondent à un besoin réel — un espace client,
   un stock de pages toutes faites — mais les vendre comme des vitrines
   serait faux.

   ⚠ TOUS ces templates sont rédigés en anglais et parlent de logiciel. On
   ne peut donc pas les étiqueter « le modèle BTP » : la capture montrerait
   « The AI CRM that closes deals while you sleep » sous une étiquette
   maçonnerie. Ils sont présentés pour ce qu'ils sont — des partis pris de
   design — avec, pour chacun, le type d'entreprise à qui il va bien. Le
   contenu est réécrit en français au métier du client pendant l'audit.
   ══════════════════════════════════════════════════════════════════════ */

export type Modele = {
  /* clé React, ancre, et racine du nom de fichier des captures */
  slug: string;
  /* nom du template tel qu'acheté — sa référence si Teo doit le retrouver */
  nom: string;
  /* le parti pris visuel, en trois mots */
  style: string;
  /* à qui il va bien, en clair */
  pour: string;
  /* ce que la vitrine capte et renvoie aux moteurs */
  capte: string;
  /* démo live — déploiement réel, la carte est cliquable dessus */
  demo: string;
  /* fond posé pendant le chargement de l'image */
  theme: "sombre" | "clair";
  /* suffixes des captures disponibles : "" = accueil, "-2" = page interne…
     Non contigus pour certains modèles : les pages internes identiques à
     l'accueil (sites d'une seule page, dont les liens ne sont que des
     ancres) ont été supprimées après comparaison des empreintes. */
  pages: string[];
  /* posé quand l'entrée n'est pas un site vitrine — affiché sur la carte */
  reserve?: string;
  /* rangement du catalogue — voir CATEGORIES plus bas */
  cat: "chantier" | "rendezvous" | "cabinet" | "produit";
};

export const MODELES: Modele[] = [
  {
    slug: "proactiv",
    cat: "chantier",
    nom: "Proactiv",
    style: "Dark, bold, very assertive",
    pour: "Construction, public works, industry — making an impression from the first page",
    capte: "quote requests, with the type of job, the timeline, and the follow-up that comes after",
    demo: "https://proactiv-aceternity.vercel.app",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "schedule",
    cat: "rendezvous",
    nom: "Schedule",
    style: "Light, orange, mobile-first",
    pour: "After-sales, services, retail networks — anything that gets booked",
    capte: "appointments, reminders before each session, the most requested slots",
    demo: "https://schedule-template-aceternity.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "kinto",
    cat: "rendezvous",
    nom: "Kinto",
    style: "Light, warm serif, elegant",
    pour: "Hotels, residences, wellness, upscale brands",
    capte: "bookings, stay requests, and what guests ask for most often",
    demo: "https://kinto-nextjs-template.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "hive",
    cat: "chantier",
    nom: "Hive",
    style: "Deep black, giant headline, gallery",
    pour: "Agency, production, events, high-end hospitality",
    capte: "project requests, the stated budget, and follow-ups until the answer comes",
    demo: "https://hive-nextjs-template.vercel.app",
    theme: "sombre",
    pages: ["", "-2"],
  },
  {
    slug: "studio",
    cat: "chantier",
    nom: "Studio",
    style: "Black and white, wide type, highly designed",
    pour: "Architecture, project management, design studio",
    capte: "project requests, with floor area and budget, up to the booked meeting",
    demo: "https://studio.tailwindui.com",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "originx",
    cat: "chantier",
    nom: "OriginX",
    style: "Very light gray, coral, 3D shapes",
    pour: "Agency, services company, business development team",
    capte: "assignment requests, the page they came from, and follow-ups on unanswered quotes",
    demo: "https://originx.demos.tailgrids.com",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "sonic",
    cat: "rendezvous",
    nom: "Sonic",
    style: "Light, clean, the product front and center",
    pour: "Distribution, showroom, dealership, store network",
    capte: "orders, availability requests, and the products asked for that you don't stock",
    demo: "https://sonic-nextjs-template.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "fincash",
    cat: "cabinet",
    nom: "Fincash",
    style: "Black and lime green, app on show",
    pour: "Brokerage, insurance, wealth management, financial services",
    capte: "appointment requests, simulations started, and those left hanging",
    demo: "https://fincash.demos.tailgrids.com",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "aspect",
    cat: "cabinet",
    nom: "Aspect",
    style: "Dark, understated, numbers at the center",
    pour: "Accounting, consulting, insurance, management",
    capte: "qualified assignment requests, and call-backs scheduled without having to think about them",
    demo: "https://aspect-nextjs-template.vercel.app/",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "flux",
    cat: "cabinet",
    nom: "Flux",
    style: "Light, premium, texture and depth",
    pour: "Business services, consulting, high-value services",
    capte: "contacts, call-back requests, and follow-up until the answer comes",
    demo: "https://flux-nextjs-template.vercel.app/?banner=false",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "gray",
    cat: "cabinet",
    nom: "Gray",
    style: "White, gray, understated and premium",
    pour: "Consulting firm, leadership that sells seriousness first",
    capte: "demo requests, the booked meeting, and the follow-up when there isn't one",
    demo: "https://preview.cruip.com/gray/",
    theme: "clair",
    pages: ["", "-3", "-4"],
  },
  {
    slug: "streamline",
    cat: "cabinet",
    nom: "Streamline",
    style: "White, minimal, almost bare",
    pour: "Consulting, strategy, leadership — when the text has to come first",
    capte: "contacts, information requests, and what was read just before",
    demo: "https://streamline-nextjs-template.vercel.app",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "folio",
    cat: "chantier",
    nom: "Folio",
    style: "Dark, dense, technical",
    pour: "Engineering consultancy, engineering, industry",
    capte: "study and pricing requests, attachment and timeline included",
    demo: "https://folio-topaz-delta.vercel.app/",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  /* 06/08/2026 — AssetX RETIRÉ du catalogue. Toutes les autres démos du
     catalogue sont celles de leur éditeur (Cruip pour Flux et Gray, Magic UI
     pour Sage, KokonutUI Pro pour Postly, ruixen.ui pour Folio, shadcnblocks,
     TailGrids, Tailwind Plus, Aceternity, KeenThemes, Creative Tim). Celle
     d'AssetX — assetx-ivory.vercel.app — ne porte aucune attribution
     d'éditeur et n'a pu être rattachée à aucun catalogue : ni 21st.dev (ses
     48 modèles ont été comparés un à un sur l'URL de démo), ni la recherche
     sur le texte du gabarit. Provenance inconnue veut dire licence inconnue,
     et les licences lues ce jour-là (Tailwind Plus, shadcnblocks) interdisent
     toutes de « redistribuer le composant en dehors d'un End Product » — ce
     qu'est exactement une copie nue publiée sans contenu client.
     Pour le remettre : rétablir ce bloc, remettre "assetx" à la place de
     "sage" dans MUR, et repasser les compteurs de /modeles à vingt-deux. Les
     captures sont toujours dans public/. Voir OMEGA/commercial/
     grille-prix-sites.md §4. */
  {
    slug: "synthai",
    cat: "produit",
    nom: "SynthAI",
    style: "Light, understated, complete structure",
    pour: "Software publisher, services company, technical provider",
    capte: "quote requests, the page they came from, and follow-ups until signature",
    demo: "https://synthai.demos.tailgrids.com",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "saasspace",
    cat: "produit",
    nom: "SaaSSpace",
    style: "Light, square, very readable",
    pour: "Software publisher, platform, group with several offers",
    capte: "sign-ups, trial requests, and the plans viewed before choosing",
    demo: "https://saasspace.demos.tailgrids.com",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "aispace",
    cat: "produit",
    nom: "AISpace",
    style: "Light, bright blue, product-focused",
    pour: "Digital services, IT, systems integration",
    capte: "assignment requests, where they came from, and scheduled call-backs",
    demo: "https://aispace.demos.tailgrids.com",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "appspace",
    cat: "rendezvous",
    nom: "AppSpace",
    style: "Light, blue, mobile app on show",
    pour: "On-demand service, delivery, booking, app",
    capte: "sign-ups, call-back requests, and the most popular slots",
    demo: "https://appspace.demos.tailgrids.com",
    theme: "clair",
    pages: ["", "-3", "-4"],
  },
  {
    slug: "template07",
    cat: "produit",
    nom: "Postly",
    style: "Black, electric blue, product on show",
    pour: "Communications, brand, social media agency",
    capte: "quote requests, where they came from, and follow-ups on unanswered proposals",
    demo: "https://template-07-saas.vercel.app",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "sage",
    cat: "produit",
    nom: "Sage",
    style: "Black, single page, straight to the point",
    pour: "Product launch, campaign, one-off operation",
    capte: "sign-ups, access requests, and how each campaign performs",
    demo: "https://startup-template-sage.vercel.app",
    theme: "sombre",
    pages: ["", "-2", "-3"],
  },
  {
    slug: "summit",
    cat: "produit",
    nom: "Summit",
    style: "Light interface, columns, discussion threads",
    pour: "Member area, customer extranet, exchange platform",
    capte: "accounts, discussion threads, and requests submitted by your customers",
    demo: "https://summit-nextjs.keenthemes.com",
    theme: "clair",
    pages: [""],
    reserve: "An app interface, not a marketing website",
  },
  {
    slug: "materialkit",
    cat: "produit",
    nom: "Material Kit",
    style: "Library of blocks and pages",
    pour: "When you need lots of pages — 41 templates already designed",
    capte: "depending on the pages chosen",
    demo: "https://demos.creative-tim.com/material-kit-pro-react/#/presentation",
    theme: "sombre",
    pages: ["", "-3", "-4"],
    reserve: "A component library, not a ready-made website",
  },
  /* ══ vague 3 — 15/09/2026 ══════════════════════════════════════════
     Les 42 templates PAYANTS de 21st.dev que Teo a achetés et qui
     n'étaient pas encore au catalogue. Comme pour les vagues 1 et 2, la
     `demo` est le déploiement de l'ÉDITEUR — jamais une copie republiée
     par nous : les licences lues au 06/08 (Tailwind Plus, shadcnblocks)
     interdisent de redistribuer un gabarit hors d'un End Product, et un
     lien vers la démo de l'auteur ne redistribue rien.

     Trois provenances de démo, toutes vérifiées en HTTP 200 le 15/09 :
     les hébergements 21st (`*.21st.app`), les aperçus nextjsshop
     (`*.nextjsshop-preview.workers.dev` — l'URL `nextjsshop.com/.../preview`
     ne rend QUE la coquille du marchand, l'iframe porte la vraie adresse),
     et les démos maison des éditeurs (Cruip, shadcnblocks, MagicUI,
     Aceternity).

     ⚠ 11 de ces entrées ne sont pas des sites vitrines — 3 boutiques en
     ligne, 4 portfolios, une documentation, un blog, une galerie de liens,
     un tableau de bord. Teo a tranché le 15/09 : elles entrent au même
     rang que les autres, sans mention de réserve. Leur ligne `pour` dit
     quand même ce qu'elles sont, pour qu'un client sache ce qu'il regarde.
     ══════════════════════════════════════════════════════════════════ */
  {
    slug: "northstar",
    cat: "chantier",
    nom: "Northstar",
    style: "Light, crisp, promise in a big headline",
    pour: "Software publisher, integrator, services company — delivered in four languages",
    capte: "assignment requests, the visitor's language, and follow-ups until the meeting",
    demo: "https://daliagency-anonymized.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-4"],
  },
  {
    slug: "vertex",
    cat: "produit",
    nom: "Vertex",
    style: "Light, orderly, comparison table",
    pour: "Technical provider, business software, engineering consultancy",
    capte: "quote requests, the plan viewed before choosing, and follow-ups on proposals",
    demo: "https://vertex-one-lovat.vercel.app",
    theme: "clair",
    pages: ["", "-2"],
  },
  {
    slug: "saleshook",
    cat: "chantier",
    nom: "SalesHookAI",
    style: "Light, purple, proof through partners",
    pour: "Tradespeople, repair services, field service companies — the only template whose text already speaks to these trades",
    capte: "service requests, the stated urgency, and call-backs until someone has answered",
    demo: "https://saleshookai-landing-page-2-v1.21st.app",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "qronos",
    cat: "produit",
    nom: "Qronos",
    style: "Dark, high-contrast, product on show",
    pour: "Software publisher, platform, operating company",
    capte: "trial requests, plans compared, and follow-ups on files that went nowhere",
    demo: "https://qronos-ai-agent-scheduler-template-v1.21st.app",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "pulse",
    cat: "cabinet",
    nom: "Pulse AI",
    style: "Bright blue, gradient, sixteen pages already designed",
    pour: "A company with a lot to say — blog, pricing, contact and account pages included",
    capte: "sign-ups, contact requests, and the page that triggered them",
    demo: "https://pulse-ai-one-ashy.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "intellune",
    cat: "produit",
    nom: "Intellune",
    style: "Light, curves and animated logos",
    pour: "Services company, integrator, software publisher",
    capte: "demo requests, where they came from, and scheduled call-backs",
    demo: "https://intellune-ruixen-com.vercel.app",
    theme: "clair",
    pages: ["", "-2", "-4"],
  },
  {
    slug: "nguyen",
    cat: "produit",
    nom: "Nguyen",
    style: "Light, sky blue, video showcase",
    pour: "Software publisher, team platform, internal tool sold externally",
    capte: "access requests, the video watched to the end, and the follow-up",
    demo: "https://nguyen-ai-workspace-saas-landing-page-v1.21st.app",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "guild",
    cat: "produit",
    nom: "Guild",
    style: "Light, floating cards, purple accent",
    pour: "Product launch, one-off operation, product being announced",
    capte: "sign-ups, how each campaign performs, and requests left hanging",
    demo: "https://guild-landing-kit-qa-v1.21st.app",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "smileflow",
    cat: "rendezvous",
    nom: "SmileFlow",
    style: "Light, reassuring, care practice",
    pour: "Dental practice, practitioner, care center — written for a healthcare profession",
    capte: "appointment requests, the stated reason, and reminders before each session",
    demo: "https://smileflow-premium-next-js-16-dental-practice-templ-v1.21st.app",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "personalkit",
    cat: "cabinet",
    nom: "Personal Site Kit",
    style: "Single page, keyboard menu, very understated",
    pour: "Freelancer, consultant, business owner presenting themselves",
    capte: "contacts, the topic raised, and the scheduled call-back",
    demo: "https://personal-site-kit-v2.21st.app",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "t3code",
    cat: "produit",
    nom: "T3Code",
    style: "Cinematic dark, animated depth",
    pour: "Software publisher, tech brand, a launch that has to impress",
    capte: "access requests, the page they came from, and follow-ups until the answer comes",
    demo: "https://t3code-cinematic-dark-saas-landing-page-template-v2.21st.app",
    theme: "sombre",
    pages: ["", "-2"],
  },
  {
    slug: "evolv",
    cat: "produit",
    nom: "Evolv-Ai",
    style: "Dark, flows and steps",
    pour: "Services company, operations, processing provider",
    capte: "quote requests, the step where visitors stop, and the follow-up",
    demo: "https://evolv-ai.nextjsshop-preview.workers.dev/",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "agentai",
    cat: "produit",
    nom: "Agent-AI",
    style: "Dark, numbers, sales-focused",
    pour: "Sales management, sales network, sales tools publisher",
    capte: "demo requests, the stated volume, and scheduled call-backs",
    /* 11/11/2026 — adresse 21st donnée par Teo, même gabarit que l'aperçu
       nextjsshop agent-ai.nextjsshop-preview.workers.dev (captures faites
       sur celui-ci le 15/09, identiques). */
    demo: "https://agent-ai-v1.21st.app/",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "mosa",
    cat: "produit",
    nom: "Mosa AI",
    style: "Dark, conversation on show",
    pour: "Software publisher, support service, exchange platform",
    capte: "trial requests, the questions asked before signing up, and the follow-up",
    demo: "https://mosa-ai.nextjsshop-preview.workers.dev/",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "deo",
    cat: "produit",
    nom: "Deo-Ecommerce",
    style: "Online store, watchmaking, highly polished",
    pour: "Retail, brand, online sales of high-value products",
    capte: "orders, abandoned carts, and products viewed but not bought",
    demo: "https://deo-ecommerce.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "cypon",
    cat: "produit",
    nom: "Cypon-Analytics",
    style: "Light, real-time metrics",
    pour: "Software publisher, platform, leadership that steers by the numbers",
    capte: "trial requests, the pages that convert, and follow-ups on inactive accounts",
    demo: "https://cypon-analytics.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "bookmark",
    cat: "chantier",
    nom: "Bookmark Design",
    style: "Portfolio gallery, very visual",
    pour: "Directory, curated selection, inspiration catalog, partner network",
    capte: "catalog listing requests, what's searched for, and what can't be found",
    demo: "https://bookmarkdesign.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-3", "-4"],
  },
  {
    slug: "shopnext",
    cat: "produit",
    nom: "Ecommerce Template",
    style: "Online store, conversion-focused",
    pour: "Retail, brand, store network that also sells online",
    capte: "orders, abandoned carts, and off-catalog requests flagged to the manager",
    demo: "https://ecommerce-template.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "omegatpl",
    cat: "chantier",
    nom: "Omega (nextjsshop)",
    style: "Light, line illustration, numbers up front",
    pour: "Agency, consulting firm, studio — the work is proven by past projects",
    capte: "project requests, the stated budget, and follow-ups until the answer comes",
    demo: "https://omega.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-3", "-4"],
  },
  {
    slug: "nexflow",
    cat: "produit",
    nom: "Nexflow",
    style: "Light, large dark panel, well-known logos",
    pour: "Software publisher, quality, industry, inspection body",
    capte: "quote requests, the nature of the need, and follow-ups on unanswered proposals",
    demo: "https://nexflow.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "anox",
    cat: "chantier",
    nom: "Anox",
    style: "Redesign studio, highly designed",
    pour: "Studio, agency, redesign and migration provider",
    capte: "redesign requests, the existing site, and the booked meeting",
    demo: "https://anox.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "nexuscloud",
    cat: "produit",
    nom: "Nexuscloud",
    style: "Infrastructure, understated, technical",
    pour: "Hosting, managed IT services, IT services, operator",
    capte: "assignment requests, the stated volume, and scheduled call-backs",
    /* 11/11/2026 — adresse 21st donnée par Teo, même gabarit que l'aperçu
       nextjsshop zensend.nextjsshop-preview.workers.dev (captures du 15/09). */
    demo: "https://nexuscloud-v1.21st.app/",
    theme: "clair",
    pages: ["", "-3"],
  },
  {
    slug: "aceai",
    cat: "produit",
    nom: "Aceai",
    style: "Light pink, team messaging on show",
    pour: "Software publisher, team tool, online service",
    capte: "sign-ups, trial requests, and the plans viewed before choosing",
    demo: "https://aceai.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "fleetops",
    cat: "produit",
    nom: "FleetOps",
    style: "Dashboards, fleet and routes",
    pour: "Transport, logistics, vehicle rental, fleet management",
    capte: "quote requests, the stated fleet size, and the follow-up",
    demo: "https://fleetops.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "bookify",
    cat: "produit",
    nom: "Bookify",
    style: "Light gray, cover showcase, understated",
    pour: "Bookstore, publishing, training, content sales",
    capte: "orders, abandoned carts, and what's searched for but not found",
    demo: "https://bookify.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "thinkscope",
    cat: "cabinet",
    nom: "ThinkScope",
    style: "Light, analysis and method",
    pour: "Consulting, research, studies, expert firm",
    capte: "meeting requests, the topic raised, and the scheduled call-back",
    demo: "https://thinkcope.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "deepflow",
    cat: "produit",
    nom: "Deepflow",
    style: "Dark, technical product on show",
    pour: "Software publisher, data company, integration provider",
    capte: "quote requests, the page they came from, and follow-ups on files that went nowhere",
    demo: "https://deepflow.nextjsshop-preview.workers.dev/",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "persofolio",
    cat: "cabinet",
    nom: "Personal-Portfolio",
    style: "Portfolio, articles, very understated",
    pour: "Freelancer, technical profile, expert who publishes",
    capte: "contacts, the article that brought them, and the scheduled call-back",
    demo: "https://personalportfolio.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "connectsphere",
    cat: "rendezvous",
    nom: "ConnectSphere",
    style: "Mobile app on show",
    pour: "On-demand service, delivery, booking, app",
    capte: "sign-ups, call-back requests, and the most popular slots",
    demo: "https://connectsphere.nextjsshop-preview.workers.dev/",
    theme: "sombre",
    pages: ["", "-2", "-3"],
  },
  {
    slug: "devfolio",
    cat: "cabinet",
    nom: "DevFolio",
    style: "Single page, experience and projects",
    pour: "Freelancer, consultant, profile that sells on past work",
    capte: "contacts, the project viewed, and the scheduled call-back",
    demo: "https://preview.cruip.com/devfolio/",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "openpro",
    cat: "produit",
    nom: "Open PRO",
    style: "Dark and crisp, software",
    pour: "Software publisher, young company, technical product",
    capte: "trial requests, plans compared, and the follow-up",
    demo: "https://preview.cruip.com/open-pro/",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "docs",
    cat: "produit",
    nom: "Docs",
    style: "Documentation, table of contents, search",
    pour: "Software publisher, technical service, knowledge base open to customers",
    capte: "what's searched for but not found, the pages where people get stuck, and help requests",
    demo: "https://preview.cruip.com/docs/",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "simple",
    cat: "produit",
    nom: "Simple",
    style: "Light and simple, a single idea",
    pour: "Product launch, campaign, one-off operation",
    capte: "sign-ups, how each campaign performs, and access requests",
    demo: "https://preview.cruip.com/simple/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "meridian",
    cat: "produit",
    nom: "Meridian",
    style: "Dark, console, opening animation",
    pour: "Tools publisher, technical provider, monitoring company",
    capte: "trial requests, the most-read documentation pages, and the follow-up",
    demo: "https://meridian-nextjs-template.vercel.app/",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "lumen",
    cat: "cabinet",
    nom: "Lumen",
    style: "Bright, every core page included",
    pour: "Software publisher, services company, a business that wants a complete site from day one",
    capte: "quote requests, where they came from, and follow-ups on unanswered proposals",
    demo: "https://lumen-nextjs-template.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "metafi",
    cat: "cabinet",
    nom: "Metafi",
    style: "Understated, sophisticated marketing",
    pour: "Finance, consulting, insurance, a brand that sells seriousness",
    capte: "meeting requests, the topic raised, and the booked meeting",
    demo: "https://metafi-nextjs-template.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "skyagent",
    cat: "produit",
    nom: "AI Agent Template",
    style: "Light, automation on show",
    pour: "Software publisher, automation company, processing provider",
    capte: "demo requests, the need described, and the follow-up",
    demo: "https://agent-magicui.vercel.app/",
    theme: "clair",
    pages: ["", "-3"],
  },
  {
    slug: "blogmagic",
    cat: "produit",
    nom: "Blog Template",
    style: "Blog, articles, table of contents",
    pour: "Publishing brand, media, communications department",
    capte: "subscriptions, the articles that bring in requests, and follow-ups with readers",
    demo: "https://blog-magicui.vercel.app/",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "minimalfolio",
    cat: "cabinet",
    nom: "Minimal Portfolio",
    style: "Centered minimalist, micro-interactions",
    pour: "Freelancer, creative, profile that sells on style",
    capte: "contacts, the project viewed, and the scheduled call-back",
    demo: "https://minimal-portfolio-website-template.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "nodus",
    cat: "produit",
    nom: "Nodus",
    style: "Light, minimal, very modern",
    pour: "Software publisher, young tech company, platform",
    capte: "access requests, the page they came from, and scheduled call-backs",
    demo: "https://notus-agent-marketing-template.vercel.app/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "lume",
    cat: "produit",
    nom: "Lume",
    style: "Light, side-by-side photo, pricing tiers",
    pour: "Software publisher, multi-offer platform, multi-brand group",
    capte: "sign-ups, the tier viewed before choosing, and the follow-up",
    demo: "https://template-lume.vercel.app/",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "daliagents",
    cat: "chantier",
    nom: "Dali Agents",
    style: "Cinematic red, very assertive",
    pour: "Agency, studio, production, events",
    capte: "project requests, the stated budget, and follow-ups until the answer comes",
    demo: "https://red.daliagents.com/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  /* ══ vague 3 bis — les modèles inclus dans l'abonnement 21st ═══════
     21st.dev en donne 45 avec le plan ; on n'en retient que les 20 qui
     sont des SITES D'ENTREPRISE. Écartés : les tableaux de bord admin
     (CoreUI, Berry, MaterialM, Modernize, MaterialPro), les portfolios
     personnels, les bibliothèques de composants (orb-ui, AI Elements,
     Notus), et surtout les six dont la « démo » est le site de PRODUCTION
     d'un tiers (pixelpoint.io, schdesign.hu, studiomojave.com,
     open-agents.dev, p.isera.dev) — envoyer un client sur l'agence de
     quelqu'un d'autre n'est pas une démonstration.
     ══════════════════════════════════════════════════════════════════ */
  {
    slug: "outline",
    cat: "produit",
    nom: "Outline",
    style: "Editorial, light, comparison tables",
    pour: "Software publisher, online service, product compared with a competitor",
    capte: "trial requests, the competitor viewed, and the follow-up",
    demo: "https://21st-outline-preview.vercel.app",
    theme: "clair",
    pages: ["", "-3", "-4"],
  },
  {
    slug: "aura",
    cat: "chantier",
    nom: "AURA",
    style: "Creative agency, very expressive motion",
    pour: "Agency, production, events, creative",
    capte: "project requests, the project that caught their eye, and the booked meeting",
    demo: "https://21st-aura-svelte-preview-jdpo1k26v-larsen3.vercel.app",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "mobilesaas",
    cat: "rendezvous",
    nom: "Mobile SaaS",
    style: "Mobile app, phone-first",
    pour: "On-demand service, app, retail network",
    capte: "sign-ups, call-back requests, and the most popular slots",
    demo: "https://mobile-saas-template-v1.21st.app",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "homeguardian",
    cat: "rendezvous",
    nom: "HomeGuardian",
    style: "Light, home security",
    pour: "Alarms, home automation, remote monitoring, installers — a trade recognizable at a glance",
    capte: "installation requests, the job-site address, and the site-visit appointment",
    demo: "https://homeguardian-v1.21st.app",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "studiova",
    cat: "chantier",
    nom: "Studiova",
    style: "Classic agency, five complete pages",
    pour: "Agency, service SME, general business",
    capte: "quote requests, what they're about, and follow-ups until the answer comes",
    demo: "https://studiova-agency-business-bootstrap-template-v2.21st.app",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "launchui",
    cat: "produit",
    nom: "Launch UI",
    style: "Launch, crisp blocks, no fluff",
    pour: "Product launch, product, campaign",
    capte: "sign-ups, access requests, and how each campaign performs",
    demo: "https://launch-ui-v1.21st.app",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "saascn",
    cat: "produit",
    nom: "SaasCN",
    style: "Software, documentation and blog included",
    pour: "Software publisher, technical service, a company that documents what it sells",
    capte: "trial requests, the most-read documentation pages, and the follow-up",
    demo: "https://saas-landing.techwithanirudh.com/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "chatdeck",
    cat: "produit",
    nom: "ChatDeck",
    style: "Light, product on show, pricing and FAQ",
    pour: "Software publisher, platform, support service",
    capte: "trial requests, the questions asked before signing up, and the follow-up",
    demo: "https://chatdeck-v1.21st.app",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "payload",
    cat: "produit",
    nom: "Payload",
    style: "Dark architectural grid, glass effect",
    pour: "Software publisher, technical provider, engineering company",
    capte: "assignment requests, where they came from, and scheduled call-backs",
    demo: "https://payload-marketing-v1.21st.app",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "vetra",
    cat: "produit",
    nom: "Vetra",
    style: "Animated dark, project management on show",
    pour: "Software publisher, team tool, services company",
    capte: "demo requests, the stated team size, and the follow-up",
    demo: "https://vetra-app.vercel.app/",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "luro",
    cat: "produit",
    nom: "Luro AI",
    style: "Social media, metrics, polished motion",
    pour: "Communications, social media agency, publishing brand",
    capte: "quote requests, where they came from, and follow-ups on unanswered proposals",
    demo: "https://luro.heyshreyas.com/",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "saaslanding",
    cat: "produit",
    nom: "SaaS Landing",
    style: "Dark, feature grid and pricing",
    pour: "Software publisher, platform, online product",
    capte: "sign-ups, the plans viewed before choosing, and the follow-up",
    demo: "https://saas-landing-template-v1.21st.app",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "nexacore",
    cat: "chantier",
    nom: "NexaCore",
    style: "Deep purple, full-screen video, raised cards",
    pour: "Industry, infrastructure, group, technical operations",
    capte: "project requests, the site concerned, and the booked meeting",
    demo: "https://hirael.com/embed/templates/nexacore",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "asme",
    cat: "chantier",
    nom: "Asme",
    style: "Dark, frosted glass, video fade",
    pour: "Brand, upscale retailer, polished hospitality",
    capte: "contact requests, the page they came from, and follow-ups until the answer comes",
    demo: "https://hirael.com/embed/templates/asme",
    theme: "sombre",
    pages: [""],
  },
  {
    slug: "velorah",
    cat: "rendezvous",
    nom: "Velorah",
    style: "Light, pastel sky, very evocative",
    pour: "Dealership, vehicle brand, leisure equipment",
    capte: "test-drive requests, the model viewed, and the appointment slot",
    demo: "https://hirael.com/embed/templates/velorah",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "rivr",
    cat: "cabinet",
    nom: "Rivr",
    style: "Glass cards, numbers, tiled layout",
    pour: "Finance, brokerage, asset management, investment firm",
    capte: "meeting requests, the stated amount, and the scheduled call-back",
    demo: "https://hirael.com/embed/templates/rivr",
    theme: "clair",
    pages: ["", "-2"],
  },
  {
    slug: "usdhalo",
    cat: "cabinet",
    nom: "USD Halo",
    style: "Premium fintech, logo strip",
    pour: "Finance, payments, insurance, a group that reassures through its references",
    capte: "meeting requests, the references viewed, and the booked meeting",
    demo: "https://hirael.com/embed/templates/usd-halo",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "mindloop",
    cat: "produit",
    nom: "Mindloop",
    style: "Dark monochrome, online sign-up",
    pour: "Media, newsletter, communications department",
    capte: "subscriptions, the topics that bring in readers, and the follow-up",
    demo: "https://hirael.com/embed/templates/mindloop",
    theme: "sombre",
    pages: ["", "-2", "-3", "-4"],
  },
  {
    slug: "agencylanding",
    cat: "chantier",
    nom: "Agency Landing",
    style: "Bright, animated background, projects",
    pour: "Agency, studio, creative, communications",
    capte: "project requests, the project that caught their eye, and the booked meeting",
    demo: "https://hirael.com/embed/templates/agency-landing",
    theme: "clair",
    pages: [""],
  },
  {
    slug: "creativestudio",
    cat: "chantier",
    nom: "Creative Studio",
    style: "Cinematic dark, scroll reveals",
    pour: "Production, studio, events, creative",
    capte: "project requests, the stated budget, and follow-ups until the answer comes",
    demo: "https://hirael.com/embed/templates/creative-studio",
    theme: "sombre",
    pages: [""],
  },
  /* ══ vague 4 — 11/11/2026 ══════════════════════════════════════════
     Teo a donné trois adresses à inscrire au catalogue : Radius,
     agent-ai-v1.21st.app et nexuscloud-v1.21st.app. Les deux dernières
     sont les hébergements 21st des gabarits déjà au catalogue sous
     « Agent-AI » et « Nexuscloud » (mêmes pages, comparées capture contre
     capture) : on ne les inscrit pas deux fois, leur `demo` passe à
     l'adresse 21st. Seul Radius entre. Il sert déjà à la page Avocats
     (Tamila), refaite 1:1 dessus le 11/11. Captures : outils/chrome.mjs
     à 1440×1080 ×2, réduites à 1200 px, JPEG 82, comme les autres. */
  {
    slug: "radius",
    cat: "produit",
    nom: "Radius",
    style: "Light, understated, app set on a photo",
    pour: "Software publisher, firm, services company — when the product has to show from the home page",
    capte: "demo requests, the page they came from, and follow-ups until the meeting",
    demo: "https://radius.nextjsshop-preview.workers.dev/",
    theme: "clair",
    pages: ["", "-2", "-3", "-4"],
  },
];

/* chemin d'une capture — les fichiers vivent dans public/modeles/ */
export const capture = (m: Modele, i = 0) => `/en/modeles/${m.slug}${m.pages[i] ?? ""}.jpg`;

/* ——— rangement du catalogue (03/08, Teo : « range les design et site par
   catégorie […] tu mets 3 et un bouton voir plus ») ———

   Vingt-deux cartes d'affilée, c'est un mur qu'on scrolle sans jamais
   choisir. Rangées par USAGE, on lit trois exemples par famille et on
   déplie seulement celle qui nous concerne.

   Le classement se fait sur ce que le site doit FAIRE, jamais sur le
   métier : ces templates sont génériques, un même design sert un maçon et
   un architecte. « Vous montrez ce que vous réalisez » est vrai pour les
   deux ; « modèle BTP » ne l'aurait été pour aucun. */
export const CATEGORIES = [
  {
    cle: "chantier" as const,
    titre: "You show what you build",
    pour: "Construction, engineering, industry, design: the work can be seen, so it's proven with images.",
  },
  {
    cle: "rendezvous" as const,
    titre: "Your customers book",
    pour: "Networks, dealerships, after-sales: a slot, a visit, an order.",
  },
  {
    cle: "cabinet" as const,
    titre: "You sell your expertise",
    pour: "Consulting, finance, insurance, accounting: seriousness decides, not the photo.",
  },
  {
    cle: "produit" as const,
    titre: "You sell an online service",
    pour: "Platform, customer area, extranet, and catalogs supplied as ready-made pages.",
  },
];

export const parCategorie = (cle: Modele["cat"]) => MODELES.filter((m) => m.cat === cle);

/* ——— composition du collage du hero ———
   Six colonnes de deux : douze vignettes prises dans le catalogue,
   choisies pour que le mur alterne sombre et clair et qu'aucune colonne ne
   soit monochrome. Ce ne sont que des accueils — les pages internes n'ont
   rien à faire dans un collage, elles se ressemblent trop d'un site à
   l'autre pour donner de la variété.

   06/08 — « sage » remplace « assetx », retiré du catalogue. Même thème
   sombre, donc la colonne 2 reste mixte face à « flux » qui est clair.

   15/09 — la vague 3 fait passer le catalogue de 21 à 83 modèles, et ce
   collage n'est PAS refait : les douze vignettes sont choisies une à une
   pour qu'aucune colonne ne soit monochrome, et les remplacer au hasard
   casserait l'alternance sans rien gagner. À reprendre quand on voudra
   mettre la vague 3 en avant — candidats sombres : t3code, asme, qronos,
   creativestudio ; candidats clairs : smileflow, guild, nexacore. */
export const MUR: string[][] = [
  ["proactiv", "kinto"],
  ["flux", "sage"],
  ["hive", "sonic"],
  ["originx", "fincash"],
  ["studio", "aspect"],
  ["gray", "template07"],
];

export const parSlug = (slug: string) => MODELES.find((m) => m.slug === slug)!;
