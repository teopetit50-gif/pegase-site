/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Outils.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Outils.tsx, la rangée d'outils sous le héros

   Le dessin : la rangée de noms qui défile au pied des « Métiers » de
   /secteurs/architectes (légende à chasse fixe, noms à 22 px, masque en
   fondu sur les bords, arrêt au survol). Le contenu : la bande d'outils de
   l'ancienne page /offres, les cinq mêmes outils DU CLIENT, avec leur
   signe tiré de simple-icons (déjà au dépôt pour /integrations), composé
   en encre comme le reste de la rangée.

   Cinq noms ne couvrent pas la largeur de la colonne : chaque moitié du
   défilement porte la liste deux fois, sinon un trou passerait à droite
   avant la reprise. La seconde moitié est cachée aux lecteurs d'écran.
   ══════════════════════════════════════════════════════════════════════ */
import { siAirtable, siAsana, siHubspot, siQuickbooks, siStripe } from "simple-icons";
import { OUTILS } from "@/components/en/offres-archi/textes";

const LISTE = [
  { marque: siHubspot, nom: "HubSpot" },
  { marque: siStripe, nom: "Stripe" },
  { marque: siQuickbooks, nom: "QuickBooks" },
  { marque: siAsana, nom: "Asana" },
  { marque: siAirtable, nom: "Airtable" },
];

function Rangee({ cachee }: { cachee?: boolean }) {
  return (
    <ul aria-hidden={cachee || undefined} className="flex shrink-0 items-center gap-16 pr-16">
      {[0, 1].map((tour) =>
        LISTE.map(({ marque, nom }) => (
          <li
            key={`${tour}-${nom}`}
            aria-hidden={tour === 1 || undefined}
            className="flex items-center gap-2.5 whitespace-nowrap text-[22px] leading-none font-semibold tracking-tight text-[#0a0a0a]/70"
          >
            <svg viewBox="0 0 24 24" className="size-[22px] shrink-0" fill="currentColor" aria-hidden="true">
              <path d={marque.path} />
            </svg>
            {nom}
          </li>
        )),
      )}
    </ul>
  );
}

export default function Outils() {
  return (
    <section className="py-12 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-8 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
          {OUTILS.legende}
        </p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max items-center animate-[oa-trusted-marquee_40s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
            <Rangee />
            <Rangee cachee />
          </div>
        </div>
      </div>
    </section>
  );
}
