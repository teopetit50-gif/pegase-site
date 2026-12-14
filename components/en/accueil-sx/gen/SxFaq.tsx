/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxFaq.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxFaq ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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
              <br />
              <span>
                {"What people ask us before moving to Omega."}
              </span>
            </h2>
            <div className={"faq-aside"}>
              <p>
                {"A question we haven't covered? The team that builds Omega will be glad to answer it."}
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
                  {"Omega is an ERX, the name Gartner gave in 2026 to the generation that follows the ERP: an ERP records sales, purchasing and accounting; an ERX also does part of the work. In practice, three things change. Omega replaces your business software and the tools around it. AI agents do the work inside it: follow-ups, invoice entry, payment checks, replies to customers. They act on their own below a threshold you set, and a person approves above it. And it is set up by our AI models, with no integrator."}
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
                  {"The ERX is a flat monthly fee per company: unlimited users, with everyday AI included. Setup has a fixed price, written into the contract. The amounts are set during the audit, which is free, and you receive them in a written proposal before you commit to anything."}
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
                  {"Yes. You can add packs or custom agents whenever you like. Each addition is quoted in writing before it is installed."}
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
                  {"The move happens in three stages. First, your data is brought over: customers, items, open invoices and balances. Then your teams start working in the ERX, once your accountant has checked the setup. Your custom agents come last. Each stage has its own timeline and conditions, written into your proposal."}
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
                  {"Only if you decide so. Agents act on their own below a threshold you set, and a named person approves above it. At the start, that threshold is zero: everything goes through you. Accounting is always approved by a person, and every action is logged with who did it and when."}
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
                  {"Encrypted at rest and in transit, in a space reserved for your company, and stored in Paris, France. If your internal policy requires it, it can stay on your own premises."}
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
                  {"Yes. Omega connects to Gmail, WhatsApp, Google Sheets, Google Drive, Sage, QuickBooks, HubSpot and more. You can also keep your current software and start with the agents."}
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
                  {"Yes. During the audit, we look at how you work. You leave with a written proposal, price included, and the module is added to your ERX."}
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
