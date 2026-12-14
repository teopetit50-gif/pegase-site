/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/SxMenuMobile.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import LienLangue from "@/components/LienLangue";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ══════════════════════════════════════════════════════════════════════
   LE MENU MOBILE — le seul bloc de la page que la référence n'a pas.

   Sous 1280 px, sa barre remplace les liens par un bouton « menu »… qui ne
   fait rien : c'est un gabarit de démonstration. Sur un site en ligne, un
   visiteur au téléphone n'aurait plus aucun moyen d'atteindre les tarifs.
   On garde donc son bouton, au pixel, et on lui donne ce panneau : les
   cinq entrées et les deux boutons de la barre large, au dessin du
   bouton originui « link » comme partout sur la page (25/11) — sx.css,
   « 5. LE MENU MOBILE ».

   Fermé par défaut (`hidden`) ; SxComportements l'ouvre et le referme.
   Les destinations sont celles de la barre : outils/sx/textes.py, LIENS.nav.
   ══════════════════════════════════════════════════════════════════════ */

const ENTREES: [string, string][] = [
  ["ERX", "/en/erx"],
  ["Software", "/en/offres"],
  ["Agents", "/en/offres#catalogue"],
  ["Integrations", "/en/integrations"],
  ["Pricing", "/en/tarifs"],
];

export default function SxMenuMobile() {
  return (
    <div id="sx-menu" className="sx-menu" hidden>
      <nav aria-label="Main navigation, mobile">
        <ul>
          {ENTREES.map(([nom, href]) => (
            <li key={href}>
              <Link href={href}>{nom}</Link>
            </li>
          ))}
        </ul>
        <div className="sx-menu-actions">
          <Button asChild variant="link" className="px-0">
            <Link href="/en/contact">
               Talk to the team <ChevronRight className="ms-1 opacity-60" size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="link" className="px-0">
            <Link href="/en/reserver-un-audit">
               Get started <ChevronRight className="ms-1 opacity-60" size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </Button>
          {/* 14/12/2026 — le lien vers l'autre langue */}
          <LienLangue className="inline-flex min-h-11 items-center text-[15px] text-black/55 hover:text-black" />
        </div>
      </nav>
    </div>
  );
}
