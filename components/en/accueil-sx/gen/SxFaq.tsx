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

/* 23/12/2026 — qui est Omega, où, pour qui : trois questions ajoutées à la
   main, à reposer après toute régénération, comme le lien vers /erx dans la
   première réponse. */
const EN_PLUS: { cle: string; q: string; r: ReactNode }[] = [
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
  {
    cle: "ou",
    q: "Where do you work?",
    r: "In Guadeloupe and Martinique, across France, in Europe and internationally. The first call takes place by video.",
  },
  {
    cle: "pour-qui",
    q: "Who is Omega for?",
    r: "Small businesses, mid-sized companies and groups of several companies, whatever their trade.",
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
              {"Your questions, answered."}
              {" "}
              <br className="br-titre" />
              <span>
                {"What people ask us before moving to Omega."}
              </span>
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
          <li className={"faq-item is-open"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q7"} aria-expanded={"true"} aria-controls={"_R_ltavb_-a7"}>
              <span>
                {"How is Omega different from a traditional ERP?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a7"} role={"region"} aria-labelledby={"_R_ltavb_-q7"}>
              <div>
                <p>
                  {"An ERP records your sales, purchasing and accounting. An ERX also does part of the work: follow-ups, invoice entry, payment checks, customer replies. It's the name Gartner has given since 2026 to the generation that follows the ERP."}
                  {" "}
                  <Link href={"/en/erx"} className={"underline underline-offset-[3px]"}>
                    {"Read the definition of ERX"}
                  </Link>
                </p>
              </div>
            </div>
          </li>
          <li className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q0"} aria-expanded={"false"} aria-controls={"_R_ltavb_-a0"}>
              <span>
                {"How much does Omega cost?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a0"} role={"region"} aria-labelledby={"_R_ltavb_-q0"} inert={true}>
              <div>
                <p>
                  {"One flat fee per month per company, unlimited users, everyday AI included. The installation has a fixed price. Everything is written in your proposal, before you commit to anything."}
                </p>
              </div>
            </div>
          </li>
          <li className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q1"} aria-expanded={"false"} aria-controls={"_R_ltavb_-a1"}>
              <span>
                {"Can we change plans later?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a1"} role={"region"} aria-labelledby={"_R_ltavb_-q1"} inert={true}>
              <div>
                <p>
                  {"Yes. You add a pack or an agent whenever you want. The price of each addition is written before it's installed."}
                </p>
              </div>
            </div>
          </li>
          <li className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q2"} aria-expanded={"false"} aria-controls={"_R_ltavb_-a2"}>
              <span>
                {"How long does it take to move to Omega?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a2"} role={"region"} aria-labelledby={"_R_ltavb_-q2"} inert={true}>
              <div>
                <p>
                  {"In three stages: your data is migrated, your teams move to Omega, then your custom agents arrive. Each timeline is written in your proposal."}
                </p>
              </div>
            </div>
          </li>
          <li className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q3"} aria-expanded={"false"} aria-controls={"_R_ltavb_-a3"}>
              <span>
                {"Do the agents do anything without asking?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a3"} role={"region"} aria-labelledby={"_R_ltavb_-q3"} inert={true}>
              <div>
                <p>
                  {"Only below the threshold you set. At first, everything goes through you. Accounting is always approved."}
                </p>
              </div>
            </div>
          </li>
          <li className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q4"} aria-expanded={"false"} aria-controls={"_R_ltavb_-a4"}>
              <span>
                {"Where is our data stored?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a4"} role={"region"} aria-labelledby={"_R_ltavb_-q4"} inert={true}>
              <div>
                <p>
                  {"In Paris, France, encrypted, in a space reserved for your company. Never used to train a model."}
                </p>
              </div>
            </div>
          </li>
          <li className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q5"} aria-expanded={"false"} aria-controls={"_R_ltavb_-a5"}>
              <span>
                {"Does Omega work with our tools?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a5"} role={"region"} aria-labelledby={"_R_ltavb_-q5"} inert={true}>
              <div>
                <p>
                  {"Yes. Gmail, WhatsApp, Google Sheets, Google Drive, Sage, QuickBooks, HubSpot and more. You can also keep your software: Omega installs alongside it."}
                </p>
              </div>
            </div>
          </li>
          <li className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={"_R_ltavb_-q6"} aria-expanded={"false"} aria-controls={"_R_ltavb_-a6"}>
              <span>
                {"Can you build a module just for us?"}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={"_R_ltavb_-a6"} role={"region"} aria-labelledby={"_R_ltavb_-q6"} inert={true}>
              <div>
                <p>
                  {"Yes. We build it into your ERX, and its price is written before we start."}
                </p>
              </div>
            </div>
          </li>
          {EN_PLUS.map((x) => (
            <li key={x.cle} className={"faq-item"} data-gutter-guide={"bottom"}>
            <button type={"button"} className={"faq-q"} id={`sx-faq-q-${x.cle}`} aria-expanded={"false"} aria-controls={`sx-faq-r-${x.cle}`}>
              <span>
                {x.q}
              </span>
              <span className={"faq-icon"} aria-hidden={"true"}>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                  <path d={"M4.43057 8.5119C4.70014 8.19741 5.17361 8.16099 5.48811 8.43056L12 14.0122L18.5119 8.43056C18.8264 8.16099 19.2999 8.19741 19.5695 8.51191C19.839 8.8264 19.8026 9.29987 19.4881 9.56944L12.4881 15.5694C12.2072 15.8102 11.7928 15.8102 11.5119 15.5694L4.51192 9.56944C4.19743 9.29987 4.161 8.8264 4.43057 8.5119Z"} fillRule={"evenodd"} clipRule={"evenodd"} fill={"currentColor"} />
                </svg>
              </span>
            </button>
            <div className={"faq-panel"} id={`sx-faq-r-${x.cle}`} role={"region"} aria-labelledby={`sx-faq-q-${x.cle}`} inert={true}>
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
