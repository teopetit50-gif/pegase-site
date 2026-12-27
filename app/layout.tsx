import type { Metadata } from "next";
import { omega, omegaMono, omegaTitre } from "./_polices";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Veille from "@/components/Veille";
import PixelMeta from "@/components/pub/PixelMeta";
import Consentement from "@/components/pub/Consentement";
import "./globals.css";
import "./polices.css";
import "./echelle-mobile.css";
import "./finition-texte.css";
import "./telephone.css";
import { languePage } from "@/lib/langue-page";
import { SITE_NOM, SITE_URL } from "@/lib/site";

/* 01/08 — ramenée sous ~160 caractères : Google tronquait l'ancienne (278). */
const DESCRIPTION =
  "Omega est un logiciel de gestion d'entreprise où des agents IA font une partie du travail : relances, saisie des factures, réponses aux clients.";

const TITRE = "Omega ERX : le logiciel qui fait le travail";

export const metadata: Metadata = {
  /* 30/07 — `metadataBase` est ce qui transforme les chemins relatifs des
     images Open Graph en URL absolues. Sans lui, l'image générée par
     app/opengraph-image.tsx n'est pas résolue et les aperçus de partage
     restent vides — précisément sur WhatsApp, devenu le canal principal. */
  metadataBase: new URL(SITE_URL),
  title: TITRE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE_NOM,
    title: TITRE,
    description: DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: TITRE,
    description: DESCRIPTION,
  },
  /* 23/12/2026 — prouve à Google Search Console et à Bing Webmaster Tools que
     le site est à nous. À garder : ils les relisent, et le site n'est plus
     vérifié sans elles. */
  verification: {
    google: "k326RuFvok7bI80uGLJI-1Hm7ZGvh6b37Wk-m0ciCn8",
    other: { "msvalidate.01": "E6ADD6DC63BC7C0C8665902DF4FAE0BD" },
  },
};

/* 24/12/2026 — SANS MOLETTE SUR UN ÉCRAN TACTILE. Teo : « ça laguait, c'était
   pas fluide ». React et GSAP écoutent la molette de souris sur toute la page.
   Le moteur de l'iPhone reparcourt alors la page entière à chaque image où
   quelque chose bouge, pour savoir où cette molette pourrait servir : 3 ms par
   image, un quart de son travail, pour un geste qui n'existe pas au doigt. Là
   où aucun pointeur ne survole (téléphone, tablette sans souris), cette écoute
   n'est donc jamais posée. Le script est dans <head> : il doit passer avant
   React, qui la pose en démarrant. */
const SANS_MOLETTE = `(function(){if(!window.matchMedia||!matchMedia("(any-hover: none)").matches)return;var p=EventTarget.prototype,e=p.addEventListener;p.addEventListener=function(t){if(t!=="wheel"&&t!=="mousewheel")return e.apply(this,arguments)}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* suppressHydrationWarning : le script d'amorce de /espace2 pose
       data-v2-theme="dark" sur <html> avant React (pas d'éclair blanc) */
    <html
      lang={languePage()}
      className={`${omega.variable} ${omegaTitre.variable} ${omegaMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SANS_MOLETTE }} />
      </head>
      {/* Vercel Web Analytics — sans cookie, donc pas de bandeau consentement.
          Le script ne collecte qu'une fois « Web Analytics » activé sur le
          projet Vercel (dashboard → pegase-site → Analytics → Enable). */}
      <body>
        {/* 27/12/2026 — PLUS DE LENIS : c'est le navigateur qui fait défiler,
            sur ordinateur comme au téléphone. Teo : « je fais défiler des
            pages, c'est pas fluide ». Lenis retenait chaque cran de molette et
            déplaçait la page lui-même : dès qu'elle calculait quelque chose,
            le défilement se figeait avec elle. Mesuré, la page occupée 250 ms
            sur 600 : 5 arrêts de 250 ms avec Lenis, aucun sans. Ne pas le
            remettre, ni rien qui retienne la molette (`preventDefault`). */}
        {/* 01/09 — transitions de page : le Header vit ICI, hors du sous-arbre
            de page, et survit aux navigations. Avant, chaque page le remontait
            (barre noire d'une image). */}
        {/* 24/12/2026 — les animations sans fin dorment hors de l'écran */}
        <Veille />
        <Header />
        {children}
        <Analytics />
        {/* 21/09/2026 — pixel Meta pour la pub en ligne, derrière le bandeau
            de consentement. Sans NEXT_PUBLIC_META_PIXEL_ID, les deux rendent
            null (lib/pixel.ts). */}
        <PixelMeta />
        <Consentement />
        {/* 15/09/2026 — <TrackWhatsApp /> retiré. Il comptait les clics sur
            les liens wa.me ; il n'en reste aucun sur le site depuis le
            14/09, donc il écoutait chaque clic de chaque page pour un
            sélecteur qui ne peut plus rien attraper. Le fichier
            components/TrackWhatsApp.tsx est supprimé avec lui — c'était
            la dernière trace de WhatsApp dans le code servi. */}
      </body>
    </html>
  );
}
