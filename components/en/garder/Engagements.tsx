/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Engagements.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — les six engagements (12/12/2026)

   La grille de six de la page Avocats (dessin Radius) : tête (amorce,
   titre sur deux lignes, chapô à 36rem), puis six cellules filetées
   (1 → 2 → 3 colonnes, les filets intérieurs tenus par des variantes
   nth-child), chacune avec son carré d'icône, un titre et un texte. Pas
   de filet haut : la section suit directement « votre point de départ »,
   comme dans le modèle.
   Les six engagements valent pour les deux chemins (ENGAGEMENTS,
   textes.ts). Ceux qui parlent de vos données reprennent /vos-donnees mot
   pour mot ; le chapô y mène par un lien, que le modèle n'avait pas.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { ArrowLeftRight, BadgeCheck, DatabaseBackup, Download, GraduationCap, ScrollText } from "lucide-react";
import { AMORCES, CONTACT, ENGAGEMENTS } from "@/components/en/garder/textes";
import { Amorce, Chapo, Conteneur, Pastille, Titre } from "@/components/garder/ui";

const ICONES = [BadgeCheck, Download, ArrowLeftRight, DatabaseBackup, GraduationCap, ScrollText];

export default function Engagements() {
  return (
    <section id="engagements" data-monde="clair" className="scroll-mt-16 bg-[#ffffff] py-16 sm:scroll-mt-[72px] sm:py-20 md:py-24 lg:py-28" aria-labelledby="engagements-titre">
      <Conteneur>
        <header className="mb-10 flex flex-col gap-4 sm:mb-12 md:mb-16">
          <Amorce>{AMORCES.engagements}</Amorce>
          <Titre id="engagements-titre">
            {ENGAGEMENTS.titreL1}
            {" "}
            <br className="br-titre" />
            {ENGAGEMENTS.titreL2}
          </Titre>
          <Chapo className="max-w-xl">
            {ENGAGEMENTS.texte}{" "}
            <Link href={CONTACT.donnees} className="text-[#0f0e0d] underline underline-offset-4">
              {ENGAGEMENTS.lien}
            </Link>
            .
          </Chapo>
        </header>
        <div className="grid grid-cols-1 overflow-hidden rounded-md border border-[#e5e5e3] bg-white sm:grid-cols-2 lg:grid-cols-3 [&>*]:border-b [&>*]:border-r [&>*]:border-[#e5e5e3] [&>*:last-child]:border-b-0 sm:[&>*:nth-child(2n)]:border-r-0 sm:[&>*:nth-last-child(-n+2)]:border-b-0 lg:[&>*:nth-child(2n)]:border-r lg:[&>*:nth-child(3n)]:border-r-0 lg:[&>*:nth-last-child(-n+3)]:border-b-0">
          {ENGAGEMENTS.liste.map((e, i) => {
            const Icone = ICONES[i];
            return (
              <article key={e.titre} className="flex flex-col gap-6 p-6 sm:p-7 md:p-8">
                <Pastille>
                  <Icone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                </Pastille>
                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3 className="text-base font-medium leading-[1.3] text-[#0f0e0d] sm:text-lg">{e.titre}</h3>
                  <p className="text-sm leading-relaxed text-[#524f49]">{e.texte}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Conteneur>
    </section>
  );
}
