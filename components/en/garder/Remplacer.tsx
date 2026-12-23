/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Remplacer.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — chemin 2, vous remplacez (12/12/2026)

   La section « rapport » de la page Avocats (dessin Radius) : à gauche
   (sept colonnes, 520 / 600 px au moins, carré et en dernier sous `md`)
   le fond en caractères et la pile : la carte du point du matin (signe
   rond à cheval sur le bord haut, titre, filet, étiquette scintillante,
   texte voilé vers le bas, ligne des modules réunis), deux flèches
   blanches, la carte du journal ; sous `md`, la pile est mise à
   l'échelle par une requête de conteneur. À droite (cinq colonnes) la
   tête, trois traits filetés et le bouton.
   Les mots : REMPLACER (textes.ts). Les trois traits disent ce que ce
   chemin vous demande (reprise des données, formation, conduite du
   changement) : la page ne le cache pas. La carte montre ce que vous y
   gagnez : tout est réuni, un seul point du matin.
   ══════════════════════════════════════════════════════════════════════ */
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, DatabaseBackup, GraduationCap, Landmark, MoveDown, MoveUp, Package, Receipt, Route, ScrollText } from "lucide-react";
import { Glyphe } from "@/components/garder/marque";
import { AMORCES, CONTACT, REMPLACER } from "@/components/en/garder/textes";
import { Amorce, Chapo, Conteneur, FOND, Halo, SECTION, Titre, Trait } from "@/components/garder/ui";

const POINT = REMPLACER.point;
/* factures, banque, stocks, planning : ce que le point du matin réunit */
const MODULES = [Receipt, Landmark, Package, CalendarDays];
const TRAITS = [DatabaseBackup, GraduationCap, Route];

export default function Remplacer() {
  return (
    <section id="vous-remplacez" data-monde="clair" className={SECTION} aria-labelledby="vous-remplacez-titre">
      <Conteneur>
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div
            className="@container relative order-last col-span-12 aspect-square min-h-0 select-none overflow-hidden rounded-md bg-[#f4f4f5] md:order-none md:col-span-7 md:aspect-auto md:h-full md:min-h-[520px] lg:min-h-[600px]"
            aria-hidden="true"
          >
            <Image alt="" fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover" src={FOND} />
            <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-8 lg:p-10">
              <div className="flex w-full max-w-[24rem] flex-col gap-4 @[400px]:gap-5 max-md:w-[24rem] max-md:max-w-none max-md:shrink-0 max-md:origin-center max-md:scale-[min(1.2,calc((100cqw-2*2rem)/24rem))]">
                <div className="relative">
                  <div className="relative isolate overflow-visible rounded-lg bg-[#fafafa] shadow-sm ring-1 ring-black/[0.06]">
                    <div className="absolute left-1/2 top-0 z-[100] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#fafafa] p-[3px] md:h-20 md:w-20">
                      <span className="grid h-full w-full place-items-center rounded-full bg-[#0f0e0d] text-[#fafafa]">
                        <Glyphe className="size-5 md:size-9" />
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4 px-6 py-4 pt-8 md:pt-12">
                      <h3 className="text-sm font-medium leading-tight text-[#0f0e0d]">{POINT.titre}</h3>
                    </div>
                    <hr className="m-0 h-0 border-0 border-t border-[#e5e5e3]" />
                    <div className="garder-voile flex flex-col gap-1.5 px-6 py-4">
                      <p className="garder-shimmer text-[12px] font-medium uppercase tracking-wider">{POINT.etiquette}</p>
                      <p className="text-[13px] leading-normal text-[#0f0e0d]">{POINT.extrait}</p>
                    </div>
                    <hr className="m-0 h-0 border-0 border-t border-[#e5e5e3]" />
                    <div className="flex items-center justify-between gap-3 px-6 py-3.5">
                      <div className="text-[13px] text-[#0f0e0d]">{POINT.sources}</div>
                      <div className="flex flex-1 items-center gap-1.5">
                        {MODULES.map((Icone, i) => (
                          <span key={i} className="inline-grid h-5 w-5 place-items-center rounded-full bg-[#f4f4f5] text-[#0f0e0d]">
                            <Icone className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Halo rayon="0.5rem" />
                </div>
                <div className="flex items-center justify-center gap-8 py-1 text-white">
                  <MoveDown className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  <MoveUp className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="relative">
                  <div className="relative flex items-start gap-3 rounded-lg bg-[#fafafa] p-4 shadow-sm ring-1 ring-black/[0.06]">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[#f4f4f5] text-[#0f0e0d]">
                      <ScrollText className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <h3 className="text-balance text-[13px] font-medium leading-normal text-[#0f0e0d]">{POINT.journal.titre}</h3>
                      <p className="text-[13px] leading-normal text-[#524f49]">{POINT.journal.texte}</p>
                    </div>
                  </div>
                  <Halo rayon="0.5rem" />
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 flex flex-col justify-center gap-10 md:col-span-5 md:gap-12">
            <header className="flex flex-col gap-4">
              <Amorce>{AMORCES.remplacer}</Amorce>
              <Titre id="vous-remplacez-titre">
                {REMPLACER.titreL1}
                {" "}
                <br className="br-titre" />
                {REMPLACER.titreL2}
              </Titre>
              <Chapo>{REMPLACER.texte}</Chapo>
            </header>
            <div className="flex flex-col">
              {REMPLACER.traits.map((t, i) => {
                const Icone = TRAITS[i];
                return <Trait key={t.titre} premier={i === 0} titre={t.titre} texte={t.texte} icone={<Icone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} aria-hidden="true" />} />;
              })}
              <div className="border-t border-[#e5e5e3] pt-6">
                <Link href={CONTACT.audit} className="inline-flex items-center justify-center rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1e2939]">
                  {REMPLACER.bouton}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Conteneur>
      <ul className="sr-only">
        <li>
          {POINT.titre}: {POINT.extrait}
        </li>
        <li>
          {POINT.journal.titre}: {POINT.journal.texte}
        </li>
      </ul>
    </section>
  );
}
