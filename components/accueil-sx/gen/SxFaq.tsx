/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxFaq ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/* 27/12/2026 — six questions gardées, écrites ici (la page d'accueil répond
   au reste) : à reposer après toute régénération. */
const QUESTIONS: { cle: string; q: string; r: ReactNode }[] = [
  {
    cle: "prix",
    q: "Combien coûte Omega ?",
    r: "Un forfait par mois et par société, utilisateurs illimités, IA de tous les jours comprise. L'installation a un prix fixe. Tout est écrit dans votre proposition, avant tout engagement.",
  },
  {
    cle: "delai",
    q: "Combien de temps faut-il pour passer sur Omega ?",
    r: "En trois temps : vos données sont reprises, vos équipes passent sur Omega, puis vos agents sur mesure arrivent. Chaque durée est écrite dans votre proposition.",
  },
  {
    cle: "logiciel",
    q: "Puis-je garder mon logiciel actuel ?",
    r: "Oui. Omega s'installe à côté et s'y branche, ou prend sa place. Vous choisissez pendant l'installation.",
  },
  {
    cle: "metier",
    q: "Omega convient-il à mon métier ?",
    r: "Oui, aux petites entreprises, aux PME et aux groupes de plusieurs sociétés, quel que soit leur métier. Nous réglons Omega sur vos mots et vos règles.",
  },
  {
    cle: "ia",
    q: "Faut-il s'y connaître en IA ?",
    r: "Non. Vous cliquez ou vous écrivez une phrase, comme dans un message.",
  },
  {
    cle: "qui",
    q: "Qui est derrière Omega ?",
    r: (
      <>
        {"Omega est une entreprise française née aux Antilles, portée par trois associés : l'un rencontre les clients, l'un organise l'installation, l'un développe le logiciel. La société éditrice et ses contacts sont dans les "}
        <Link href={"/mentions-legales"} className={"underline underline-offset-[3px]"}>
          {"mentions légales"}
        </Link>
        {". Omega n'a aucun lien avec les autres produits qui portent un nom proche."}
      </>
    ),
  },
];

export default function SxFaq() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px] py-0"}>
      <div id={"faqs"} className={"platform-section faq-section"} data-gutter-guide={"bottom"}>
        <header className={"platform-intro faq-intro"}>
          <div className={"faq-intro-copy"}>
            <span className={"platform-eyebrow"}>
              {"FAQ"}
            </span>
            <h2>
              {"Vos questions."}
            </h2>
            <div className={"faq-aside"}>
              <p>
                {"Une autre question ? Écrivez-nous."}
              </p>
              <Button asChild variant={"link"}>
                <Link href={"/contact"}>
                  {"Écrire à l'équipe"}
                  <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
                </Link>
              </Button>
            </div>
          </div>
          <span className={"faq-intro-guide"} data-gutter-guide={"bottom"} aria-hidden={"true"} />
        </header>
        <ul className={"faq-list"}>
          {QUESTIONS.map((x, i) => (
            <li key={x.cle} className={i ? "faq-item" : "faq-item is-open"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={`sx-faq-q-${x.cle}`} aria-expanded={i === 0} aria-controls={`sx-faq-r-${x.cle}`}>
              <span>
                {x.q}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <use href={"/icones/accueil.svg#alt-arrow-down-outline"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={`sx-faq-r-${x.cle}`} role={"region"} aria-labelledby={`sx-faq-q-${x.cle}`} inert={i > 0}>
              <div>
                <p>
                  {x.r}
                </p>
              </div>
            </div>
          </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
