/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/offres-archi/Ressources.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /offres — Ressources.tsx, « 06 — Ressources »

   Le dessin : les cartes des « Métiers » de /secteurs/architectes
   (Metiers.tsx) — vignette en haut sous un filet, texte à 20-24 px, pied
   en deux cases séparées par un filet. Le rail qui défilait devient une
   grille fixe : quatre cartes tiennent dans la largeur. Le contenu : les
   quatre ressources de l'ancienne page /offres, leur libellé court, leur
   catégorie et leur billet (/blog/<slug>). Le titre complet du billet
   reste le nom du lien, comme avant.

   La vignette : pas de photographie (la page modèle en mettait, mais ici
   ce sont des billets, pas des situations), le pictogramme au trait de
   l'ancienne page sur un fond pointé, l'écho des bandes de points.
   ══════════════════════════════════════════════════════════════════════ */
import Link from "next/link";
import { ArrowUpRight, FileClock, Hourglass, ReceiptText, Send } from "lucide-react";
import { POSTS } from "@/lib/en/content";
import { RESSOURCES } from "@/components/en/offres-archi/textes";

const LISTE = [
  { slug: "impayes-cout-attendre", libelle: "The cost of waiting", icone: Hourglass },
  { slug: "devis-sans-relance", libelle: "Unanswered quotes", icone: FileClock },
  { slug: "repondre-en-premier", libelle: "Answering first", icone: Send },
  { slug: "facturation-electronique-2026", libelle: "E-invoicing", icone: ReceiptText },
]
  .map((r) => ({ ...r, post: POSTS.find((p) => p.slug === r.slug) }))
  .filter((r): r is typeof r & { post: (typeof POSTS)[number] } => Boolean(r.post));

export default function Ressources({ charte = false }: { charte?: boolean }) {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        {charte ? null : (
        <span className="mb-5 block font-mono text-[11px] uppercase tracking-[0.22em] text-[#0a0a0a]/40">
          {RESSOURCES.etiquette}
        </span>
        )}
        {charte ? null : <h2 className="text-balance text-4xl font-medium tracking-tight text-[#0a0a0a]">{RESSOURCES.titre}</h2>}

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {LISTE.map(({ slug, libelle, icone: Icone, post }) => (
            <Link
              key={slug}
              href={`/en/blog/${slug}`}
              aria-label={post.title}
              title={post.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5e5e5] bg-[#fafafa] transition-[border-color,box-shadow] duration-200 hover:border-[#0a0a0a]/15 hover:shadow-lg hover:shadow-gray-950/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a0a0a]"
            >
              <div
                aria-hidden="true"
                className="relative flex aspect-[16/7] shrink-0 md:aspect-[16/9] items-center justify-center overflow-hidden border-b border-[#e5e5e5] bg-white bg-[radial-gradient(rgba(10,10,10,0.09)_1px,transparent_1px)] [background-size:12px_12px]"
              >
                <Icone
                  size={64}
                  strokeWidth={1}
                  className="text-[#0a0a0a]/70 transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="flex flex-1 p-6 text-xl leading-snug tracking-tight text-[#0a0a0a]">{libelle}</h3>
              <footer className="flex items-center border-t border-[#e5e5e5]">
                <span className="min-w-0 flex-1 truncate p-4 text-sm text-[#737373]">{post.cat}</span>
                <span className="border-l border-[#e5e5e5] px-4 py-4 text-[#a3a3a3] transition-colors group-hover:text-[#0a0a0a]">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </footer>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
