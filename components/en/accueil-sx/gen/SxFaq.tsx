/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxFaq.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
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
    q: "How much does Omega cost?",
    r: "One flat fee per month per company, unlimited users, everyday AI included. The installation has a fixed price. Everything is written in your proposal, before you commit to anything.",
  },
  {
    cle: "delai",
    q: "How long does it take to move to Omega?",
    r: "In three stages: your data is migrated, your teams move to Omega, then your custom agents arrive. Each timeline is written in your proposal.",
  },
  {
    cle: "logiciel",
    q: "Can I keep my current software?",
    r: "Yes. Omega sits alongside it and plugs in, or takes its place. You choose during setup.",
  },
  {
    cle: "metier",
    q: "Does Omega fit my trade?",
    r: "Yes, for small businesses, mid-sized companies and groups of several companies, whatever their trade. We set Omega up with your words and your rules.",
  },
  {
    cle: "ia",
    q: "Do I need to know about AI?",
    r: "No. You click, or you write a sentence, as you would in a message.",
  },
  {
    cle: "qui",
    q: "Who is behind Omega?",
    r: (
      <>
        {"Omega is a French company born in the Caribbean, run by three partners: one meets customers, one organizes the installation, one builds the software. The publishing company and its contact details are in the "}
        <Link href={"/en/mentions-legales"} className={"underline underline-offset-[3px]"}>
          {"legal notice"}
        </Link>
        {". Omega has no connection with other products that have a similar name."}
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
              {"Your questions."}
            </h2>
            <div className={"faq-aside"}>
              <p>
                {"Another question? Write to us."}
              </p>
              <Button asChild variant={"link"}>
                <Link href={"/en/contact"}>
                  {"Write to the team"}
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
