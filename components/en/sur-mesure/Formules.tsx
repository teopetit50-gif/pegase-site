/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/sur-mesure/Formules.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /sur-mesure — Formules.tsx : les trois points de départ (12/12/2026)

   COPIÉ le 12/12/2026 de `components/secteurs/btp/Formules.tsx` (les trois formules de Daliro, refaites le
   11/11 sur le `pricing-one` de la bibliothèque 21st) : trois cartes à filet, le nom, la ligne de prix,
   une phrase, le bouton, un filet pointillé, cinq points. Mêmes classes, même carte du milieu mise en
   avant (fond #fafafa, ombre légère, bouton plein, pastille bleue).

   CE QUI CHANGE
   · Ce ne sont plus trois paliers d'un même produit mais trois POINTS DE DÉPART : un module, un logiciel
     sur mesure à côté du vôtre, tout votre logiciel.
   · AUCUN PRIX, comme sur le modèle : chaque carte dit « Chiffré à l'audit ».
   · La pastille du milieu ne dit plus « Conseillé » (ce serait une préférence que rien ne fonde) : elle
     dit un fait, « Sans migration », puisque votre logiciel de gestion reste en place.
   · Tout le texte des cartes vit dans textes.ts (`FORMULES.plans`) ; le modèle en gardait une partie ici.
   · Le chapô se termine par un renvoi vers /garder-ou-remplacer, dans le même paragraphe : la page ne
     développe pas ce choix, elle y envoie.
   ══════════════════════════════════════════════════════════════════════ */
import { Check } from "lucide-react";
import Lien from "@/components/Lien";
import { Button } from "@/components/sur-mesure/bouton";
import { CONTACT, FORMULES } from "@/components/en/sur-mesure/textes";

export function Pricing() {
  return (
    <section className="bg-[#ffffff] py-16 md:py-20">
      <div className="px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-bold text-3xl text-[#171717] md:text-4xl lg:text-5xl lg:tracking-tight">{FORMULES.titre}</h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-[#737373]">
            {FORMULES.sous} {FORMULES.renvoi.avant}{" "}
            <Lien href={FORMULES.renvoi.href} className="text-[#171717] underline underline-offset-4 transition-colors hover:text-[#171717]/70">
              {FORMULES.renvoi.label}
            </Lien>
            .
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:mt-14 md:grid-cols-3">
          {FORMULES.plans.map((p) => {
            const avant = "popular" in p && p.popular === true;
            return (
              <article
                key={p.id}
                className={`flex flex-col rounded-lg border p-6 ${avant ? "border-[#171717]/15 bg-[#fafafa] shadow-lg shadow-gray-950/5" : "border-[#e6e6e6] bg-white"}`}
              >
                <div className="flex items-center gap-x-2">
                  <h3 className="font-medium text-lg text-[#171717] tracking-tight">{p.name}</h3>
                  {avant ? (
                    <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-blue-600 text-xs">{FORMULES.repere}</span>
                  ) : null}
                </div>
                <p className="mt-3 text-xl font-semibold text-[#171717]">{FORMULES.prix}</p>
                <p className="text-[#737373] text-sm">{FORMULES.prixSous}</p>
                <p className="mt-3 min-h-[2.8em] text-[#737373] text-sm leading-[1.45]">{p.pour}</p>

                <Button asChild size="sm" variant={avant ? "default" : "outline"} className="mt-5 h-9 w-full rounded-[6px]">
                  <Lien href={CONTACT.audit}>{p.cta}</Lien>
                </Button>

                <hr className="my-5 border-dashed border-[#e6e6e6]" />

                <ul className="space-y-3 text-sm text-[#525252]">
                  {p.lignes.map((l) => (
                    <li key={l} className="flex items-start gap-2">
                      <Check className="mt-1 size-3 shrink-0 text-[#171717]" strokeWidth={2.5} aria-hidden="true" />
                      {l}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
