/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Agents.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Agents.tsx, « 05 — Les agents » (ancre #catalogue)

   Le dessin : les quatre formules de /secteurs/architectes
   (Formules.tsx) — cartes blanches à 12 px d'arrondi, filet pointillé,
   liste cochée, planche au trait en fond d'en-tête. Le contenu : le
   catalogue de l'ancienne page /offres, les quatre agents, leurs puces et
   leur page (/offres/<agent>).

   Une formule portait un prix, une cible et un bouton ; un agent n'a ni
   prix ni cible sur cette page, et toute la carte mène à sa page, comme
   sur l'ancienne : la ligne du prix et le bouton partent, la flèche en
   haut à droite dit que la carte est un lien. Aucune carte n'est « mise en
   avant » : les quatre agents sont sur le même plan.

   L'ancre `#catalogue` est conservée : d'autres pages y renvoient.
   ══════════════════════════════════════════════════════════════════════ */
/* eslint-disable @next/next/no-img-element -- planche décorative à 22 % d'opacité, masquée en CSS : pas d'optimiseur. */
import Link from "next/link";
import { ArrowUpRight, Bell, Check, FileText, MessageSquare, Users } from "lucide-react";
import { AGENTS } from "@/components/en/offres-archi/textes";

const PAQUETS = [
  {
    icone: Bell,
    titre: "Follow-ups",
    href: "/en/offres/relances-impayes",
    lignes: ["Quote follow-ups", "Overdue invoice follow-ups", "The tone follows the delay", "The invoice attached"],
  },
  {
    icone: Users,
    titre: "Inactive customers",
    href: "/en/offres/nouvelles-affaires",
    lignes: ["Found in your history", "Ranked by value", "One message per quarter"],
  },
  {
    icone: MessageSquare,
    titre: "Customer requests",
    href: "/en/offres/demandes-clients",
    lignes: ["Replies at any hour", "Appointment booking"],
  },
  {
    icone: FileText,
    titre: "Supplier invoices",
    href: "/en/offres/factures-fournisseurs",
    lignes: ["Reading and filing"],
  },
];

export default function Agents({ charte = false }: { charte?: boolean }) {
  return (
    <div id="catalogue" className="scroll-mt-24">
      <section className="relative isolate py-16 md:py-20">
        {charte ? null : (
        <div
          aria-hidden="true"
          data-reveal="1"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[280px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_62%,transparent)] md:h-[260px] lg:h-[290px]"
        >
          <img
            alt=""
            loading="lazy"
            decoding="async"
            width="1600"
            height="922"
            src="/offres/plans/piscine.webp"
            className="absolute -top-[90px] right-[-2%] w-[min(66%,940px)] max-w-none select-none opacity-[0.22] [mask-image:radial-gradient(ellipse_62%_62%_at_58%_46%,black_32%,transparent_80%)] max-md:top-0 max-md:right-[-42%] max-md:w-[118%] max-md:opacity-[0.13]"
          />
        </div>
        )}
        <div className="mx-auto max-w-7xl px-6">
          {charte ? null : (
          <div className="max-w-xl">
            <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
              {AGENTS.etiquette}
            </span>
            <h2 className="text-balance text-4xl font-medium tracking-tight text-[#737373]">
              <span className="text-[#0a0a0a]">{AGENTS.titreFonce}</span> {AGENTS.titreClair}
            </h2>
          </div>
          )}

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {PAQUETS.map(({ icone: Icone, titre, href, lignes }) => (
              <Link
                key={titre}
                href={href}
                className="group flex flex-col rounded-[12px] border border-[#e5e5e5] bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-[#0a0a0a]/15 hover:shadow-lg hover:shadow-gray-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a0a]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-10 items-center justify-center rounded-[10px] border border-[#e5e5e5] bg-[#fafafa] text-[#0a0a0a]"
                  >
                    <Icone size={20} strokeWidth={1.5} />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-[#a3a3a3] transition-colors group-hover:text-[#0a0a0a]"
                  />
                </div>
                <h3 className="mt-5 text-[17px] font-medium text-[#0a0a0a]">{titre}</h3>

                <hr className="my-5 border-dashed border-[#e5e5e5]" />

                <ul className="list-outside space-y-3 text-sm text-[#525252]">
                  {lignes.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <Check className="mt-1 size-3 shrink-0 text-[var(--omega-bleu)]" strokeWidth={2.5} aria-hidden />
                      {l}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
