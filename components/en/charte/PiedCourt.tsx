/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/charte/PiedCourt.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import LienLangue from "@/components/LienLangue";

/* ══════════════════════════════════════════════════════════════════════
   LE PIED AU TÉLÉPHONE — 27/12/2026

   Teo, capture du pied : « ça, il faut réduire, ça c'est trop long sur la
   version mobile ». Le pied de l'ordinateur y tenait un écran entier : trente
   liens, dont neuf vers deux pages. Ici, dix liens, puis les pages légales.
   Le reste passe par le menu du haut. Sous 768 px, les blocs `.pied-long` se
   cachent (app/telephone.css, 7) ; au-dessus, c'est celui-ci.
   Sert à PiedSite.tsx et à l'accueil (SxPied.tsx).
   ══════════════════════════════════════════════════════════════════════ */
const LIENS = [
  { href: "/en/offres", nom: "Everything we offer" },
  { href: "/en/gestion", nom: "Operations" },
  { href: "/en/studio", nom: "Omega Studio" },
  { href: "/en/metiers", nom: "Industries" },
  { href: "/en/tarifs", nom: "Pricing" },
  { href: "/en/reserver-un-audit", nom: "Book a call" },
  { href: "/en/contact", nom: "Customer service" },
  { href: "/en/blog", nom: "Blog" },
  { href: "/en/cybersecurite", nom: "Cybersecurity" },
  { href: "/en/vos-donnees", nom: "Where your data goes" },
];
const LEGAL = [
  { href: "/en/mentions-legales", nom: "Legal notice" },
  { href: "/en/conditions-generales", nom: "Terms and conditions" },
  { href: "/en/sous-traitance-donnees", nom: "Data processing agreement" },
];

export default function PiedCourt() {
  return (
    <div className="pied-court">
      <ul className="pied-court-liens">
        {LIENS.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.nom}</Link>
          </li>
        ))}
      </ul>
      <ul className="pied-court-legal">
        {LEGAL.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.nom}</Link>
          </li>
        ))}
        <li>
          <LienLangue />
        </li>
        <li>{"© 2026 Omega"}</li>
      </ul>
    </div>
  );
}
