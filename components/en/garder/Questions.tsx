"use client";
/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/garder/Questions.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /garder-ou-remplacer — les questions de rendez-vous (12/12/2026)

   La section en accordéon de la page Avocats (dessin Radius) : à gauche
   (cinq colonnes) la tête ; à droite (sept) un accordéon Radix
   (@radix-ui/react-accordion) : chaque entrée filetée en bas, le bouton
   sur py-5 / py-6 en 16 / 18 px médium, un chevron bas qui devient haut
   quand l'entrée est ouverte, le contenu en 14 / 16 px gris, animé par
   les keyframes de garder.css.
   Dans le modèle, chaque entrée portait aussi un tableau d'exemple ; ici
   ce sont de vraies questions, celles qu'on nous pose au premier
   rendez-vous, et la réponse tient en un paragraphe (QUESTIONS,
   textes.ts). Aucune réponse ne promet un délai ni un résultat.
   ══════════════════════════════════════════════════════════════════════ */
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { AMORCES, QUESTIONS } from "@/components/en/garder/textes";
import { Amorce, Chapo, Conteneur, SECTION, Titre } from "@/components/garder/ui";

export default function Questions() {
  return (
    <section id="questions" data-monde="clair" className={SECTION} aria-labelledby="questions-titre">
      <Conteneur>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          <header className="flex flex-col gap-4 md:col-span-5">
            <Amorce>{AMORCES.questions}</Amorce>
            <Titre id="questions-titre">
              {QUESTIONS.titreL1}
              {" "}
              <br className="br-titre" />
              {QUESTIONS.titreL2}
            </Titre>
            <Chapo>{QUESTIONS.texte}</Chapo>
          </header>
          <div className="md:col-span-7">
            <Accordion.Root type="single" collapsible className="flex w-full flex-col">
              {QUESTIONS.liste.map((c, i) => (
                <Accordion.Item key={c.q} value={`item-${i}`} className="border-b border-[#e5e5e3] first:border-t-0 last:border-b-0">
                  <Accordion.Header className="flex">
                    <Accordion.Trigger className="group/trigger relative flex flex-1 items-start justify-between gap-4 rounded-lg border border-transparent py-5 text-left text-base font-medium leading-[1.35] text-[#0f0e0d] outline-none transition-all focus-visible:border-[#0f0e0d] sm:py-6 sm:text-lg [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-[#524f49]">
                      {c.q}
                      <ChevronDown className="pointer-events-none ml-auto shrink-0 group-aria-expanded/trigger:hidden" aria-hidden="true" />
                      <ChevronUp className="pointer-events-none ml-auto hidden shrink-0 group-aria-expanded/trigger:inline" aria-hidden="true" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="garder-accordeon overflow-hidden text-sm">
                    <div className="flex flex-col gap-4 pb-5 sm:pb-6">
                      <p className="max-w-[62ch] text-sm leading-relaxed text-[#524f49] sm:text-base">{c.r}</p>
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </Conteneur>
    </section>
  );
}
