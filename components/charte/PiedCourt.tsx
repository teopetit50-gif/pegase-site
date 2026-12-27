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
  { href: "/offres", nom: "Toute l'offre" },
  { href: "/metiers", nom: "Métiers" },
  { href: "/studio", nom: "Omega Studio" },
  { href: "/tarifs", nom: "Tarifs" },
  { href: "/blog", nom: "Blog" },
  { href: "/reserver-un-audit", nom: "Réserver un appel" },
  { href: "/contact", nom: "Service client" },
  { href: "/sur-mesure", nom: "Sur mesure" },
  { href: "/cybersecurite", nom: "Cybersécurité" },
  { href: "/vos-donnees", nom: "Où vont vos données" },
];
const LEGAL = [
  { href: "/mentions-legales", nom: "Mentions légales" },
  { href: "/conditions-generales", nom: "Conditions générales" },
  { href: "/sous-traitance-donnees", nom: "Sous-traitance des données" },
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
