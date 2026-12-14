/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Bandeau.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — le bandeau (12/12/2026)

   Le bandeau de la page Avocats (dessin Radius) : une bande filetée haut
   et bas, une piste qui défile de droite à gauche (22 s, garder.css),
   chaque entrée à 60 % et en gris, deux fois la même liste pour la
   boucle. Aucun logo (règle maison) : les neuf tâches que les agents
   préparent dans les deux chemins (TACHES, textes.ts), chacune avec le
   pictogramme que lui donne le schéma (components/schema/Schema.tsx).
   ══════════════════════════════════════════════════════════════════════ */
import { ChartColumn, FileCheck, FolderOpen, Landmark, Mail, Package, Receipt, Send, Table2 } from "lucide-react";
import { TACHES } from "@/components/en/garder/textes";
import { Conteneur } from "@/components/garder/ui";

const ICONES = [Send, Table2, FileCheck, Landmark, Package, Mail, FolderOpen, ChartColumn, Receipt];

function Liste({ lazy = false }: { lazy?: boolean }) {
  return (
    <div className="flex items-center gap-x-10 sm:gap-x-14" aria-hidden={lazy || undefined}>
      {TACHES.liste.map((t, i) => {
        const Icone = ICONES[i % ICONES.length];
        return (
          <div key={t} className="flex items-center justify-center opacity-60 grayscale transition-opacity hover:opacity-100 hover:grayscale-0">
            <span className="flex h-5 w-auto items-center gap-2 whitespace-nowrap text-sm font-medium text-[#101828] sm:h-6 sm:text-base">
              <Icone className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              {t}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function Bandeau() {
  return (
    <section data-monde="clair" className="w-full border-y border-[#e5e7eb]/70 bg-white py-6 sm:py-8" aria-label={TACHES.nom}>
      <Conteneur large>
        <div className="group relative overflow-hidden">
          <div className="garder-bandeau flex w-max items-center gap-x-10 group-hover:[animation-play-state:paused] sm:gap-x-14">
            <Liste />
            <Liste lazy />
          </div>
          <div aria-hidden="true" className="absolute inset-0" />
        </div>
      </Conteneur>
    </section>
  );
}
