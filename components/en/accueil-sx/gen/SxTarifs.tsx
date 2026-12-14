/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxTarifs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxTarifs ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SxTarifs() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px] py-0"}>
      <div id={"pricing"} className={"platform-section pr-section"}>
        <header className={"platform-intro pr-intro"} data-gutter-guide={"bottom"}>
          <div>
            <span className={"platform-eyebrow"}>
              {"Pricing"}
            </span>
            <h2>
              {"A price based on your business."}
              <br />
              <span>
                {"Set at the audit, written down before you sign."}
              </span>
            </h2>
            <p className={"platform-lede"}>
              {"The ERX includes every module and is a flat monthly fee per company: unlimited users, with everyday AI included. Setup has a fixed price, written into the contract. The amounts are set during the audit and appear in your proposal."}
            </p>
          </div>
        </header>
        <div className={"pr-grid"}>
          <article className={"pr-tier"} data-gutter-guide={"bottom"}>
            <div className={"pr-name"}>
              <h3>
                {"Audit"}
              </h3>
            </div>
            <p className={"pr-desc"}>
              {"We see what Omega can do for you, and at what price."}
            </p>
            <div className={"pr-price"}>
              <p className={"pr-amount"}>
                <strong>
                  <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                      {"Free"}
                    </span>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                      {"Free"}
                    </span>
                    <span className={"sr-only"}>
                      {"Free"}
                    </span>
                  </span>
                </strong>
                <span>
                  {"30 minutes"}
                  <br />
                  {"no commitment"}
                </span>
              </p>
              <p className={"pr-total"}>
                <b>
                  <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                      {"Your price"}
                    </span>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                      {"Your price"}
                    </span>
                    <span className={"sr-only"}>
                      {"Your price"}
                    </span>
                  </span>
                </b>
                {" written in the proposal"}
              </p>
            </div>
            <div className={"pr-cta"} data-gutter-guide={"bottom"}>
              <Button asChild variant={"link"}>
                <Link href={"/en/reserver-un-audit"}>
                  {"Book the audit"}
                  <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
                </Link>
              </Button>
            </div>
            <div className={"pr-features"}>
              <h4>
                {"What's included"}
              </h4>
              <ul>
                <li className={"is-ai"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <defs>
                      <linearGradient id={"_R_2d9ktavb_"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
                        <stop offset={"0"} stopColor={"#2D00F7"} />
                        <stop offset={"0.2"} stopColor={"#F4001D"} />
                        <stop offset={"0.4"} stopColor={"#F21A00"} />
                        <stop offset={"0.6"} stopColor={"#DD3700"} />
                        <stop offset={"0.8"} stopColor={"#F06A00"} />
                        <stop offset={"1"} stopColor={"#F28900"} />
                      </linearGradient>
                    </defs>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"url(#_R_2d9ktavb_)"} />
                  </svg>
                  <span>
                    {"Your business, reviewed"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"The modules and packs you need"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"A written proposal, price included"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"The start-up schedule"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Your price, in writing at the end"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"No commitment"}
                  </span>
                </li>
              </ul>
            </div>
          </article>
          <article className={"pr-tier is-featured"} data-gutter-guide={"bottom"}>
            <div className={"pr-name"}>
              <h3>
                {"Operations"}
              </h3>
              <span className={"pr-tag"}>
                {"One flat fee per company"}
              </span>
            </div>
            <p className={"pr-desc"}>
              {"Your whole back office in one ERX, configured for your business."}
            </p>
            <div className={"pr-price"}>
              <p className={"pr-amount"}>
                <strong>
                  <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                      {"Monthly"}
                    </span>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                      {"Monthly"}
                    </span>
                    <span className={"sr-only"}>
                      {"Monthly"}
                    </span>
                  </span>
                </strong>
                <span>
                  {"per company"}
                  <br />
                  {"unlimited users"}
                </span>
              </p>
              <p className={"pr-total"}>
                <b>
                  <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                      {"Price set"}
                    </span>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                      {"Price set"}
                    </span>
                    <span className={"sr-only"}>
                      {"Price set"}
                    </span>
                  </span>
                </b>
                {" at the audit"}
              </p>
            </div>
            <div className={"pr-cta"} data-gutter-guide={"bottom"}>
              <Button asChild variant={"link"}>
                <Link href={"/en/contact"}>
                  {"Talk to the team"}
                  <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
                </Link>
              </Button>
            </div>
            <div className={"pr-features"}>
              <h4>
                {"What's included"}
              </h4>
              <ul>
                <li className={"is-ai"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <defs>
                      <linearGradient id={"_R_2daktavb_"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
                        <stop offset={"0"} stopColor={"#2D00F7"} />
                        <stop offset={"0.2"} stopColor={"#F4001D"} />
                        <stop offset={"0.4"} stopColor={"#F21A00"} />
                        <stop offset={"0.6"} stopColor={"#DD3700"} />
                        <stop offset={"0.8"} stopColor={"#F06A00"} />
                        <stop offset={"1"} stopColor={"#F28900"} />
                      </linearGradient>
                    </defs>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"url(#_R_2daktavb_)"} />
                  </svg>
                  <span>
                    {"All six business modules"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Everyday AI included"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Fixed-price setup: your data brought over"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Setup checked by your accountant"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"50 GB of documents included"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"A dedicated contact on our team"}
                  </span>
                </li>
              </ul>
            </div>
          </article>
          <article className={"pr-tier"} data-gutter-guide={"bottom"}>
            <div className={"pr-name"}>
              <h3>
                {"Automation packs"}
              </h3>
            </div>
            <p className={"pr-desc"}>
              {"Four packs of ten automations for your repetitive tasks."}
            </p>
            <div className={"pr-price"}>
              <p className={"pr-amount"}>
                <strong>
                  <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                      {"One-time"}
                    </span>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                      {"One-time"}
                    </span>
                    <span className={"sr-only"}>
                      {"One-time"}
                    </span>
                  </span>
                </strong>
                <span>
                  {"setup"}
                  <br />
                  {"at a fixed price"}
                </span>
              </p>
              <p className={"pr-total"}>
                <b>
                  <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                      {"Price set"}
                    </span>
                    <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                      {"Price set"}
                    </span>
                    <span className={"sr-only"}>
                      {"Price set"}
                    </span>
                  </span>
                </b>
                {" at the audit, based on your volumes"}
              </p>
            </div>
            <div className={"pr-cta"} data-gutter-guide={"bottom"}>
              <Button asChild variant={"link"}>
                <Link href={"/en/tarifs"}>
                  {"See pricing"}
                  <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
                </Link>
              </Button>
            </div>
            <div className={"pr-features"}>
              <h4>
                {"In every pack"}
              </h4>
              <ul>
                <li className={"is-ai"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <defs>
                      <linearGradient id={"_R_2dbktavb_"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
                        <stop offset={"0"} stopColor={"#2D00F7"} />
                        <stop offset={"0.2"} stopColor={"#F4001D"} />
                        <stop offset={"0.4"} stopColor={"#F21A00"} />
                        <stop offset={"0.6"} stopColor={"#DD3700"} />
                        <stop offset={"0.8"} stopColor={"#F06A00"} />
                        <stop offset={"1"} stopColor={"#F28900"} />
                      </linearGradient>
                    </defs>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"url(#_R_2dbktavb_)"} />
                  </svg>
                  <span>
                    {"Never a percentage of what you collect"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"3, 6 or 10 automations, your choice"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"A deposit on signing, the balance at go-live"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Timeline written into your proposal"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Full export of your data"}
                  </span>
                </li>
              </ul>
            </div>
          </article>
          <article className={"pr-tier"} data-gutter-guide={"bottom"}>
            <div className={"pr-name"}>
              <h3>
                {"Custom"}
              </h3>
            </div>
            <p className={"pr-desc"}>
              {"We build the module or agent that only your business needs."}
            </p>
            <div className={"pr-price"}>
              <p className={"pr-amount"}>
                <strong>
                  {"Quoted"}
                </strong>
              </p>
              <p className={"pr-total"}>
                {"An automation or an agent, "}
                <b>
                  {"priced after the audit"}
                </b>
              </p>
            </div>
            <div className={"pr-cta"} data-gutter-guide={"bottom"}>
              <Button asChild variant={"link"}>
                <Link href={"/en/sur-mesure"}>
                  {"Explore custom builds"}
                  <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
                </Link>
              </Button>
            </div>
            <div className={"pr-features"}>
              <h4>
                {"Built for you"}
              </h4>
              <ul>
                <li className={"is-ai"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <defs>
                      <linearGradient id={"_R_2dcktavb_"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
                        <stop offset={"0"} stopColor={"#2D00F7"} />
                        <stop offset={"0.2"} stopColor={"#F4001D"} />
                        <stop offset={"0.4"} stopColor={"#F21A00"} />
                        <stop offset={"0.6"} stopColor={"#DD3700"} />
                        <stop offset={"0.8"} stopColor={"#F06A00"} />
                        <stop offset={"1"} stopColor={"#F28900"} />
                      </linearGradient>
                    </defs>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"url(#_R_2dcktavb_)"} />
                  </svg>
                  <span>
                    {"Your organization, studied with you"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"A module added to your software"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Your current tools connected"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"Data brought over from other software"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"What it does, in writing before we start"}
                  </span>
                </li>
                <li>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                    <path d={"M18.4697 6.46973C18.7626 6.17684 19.2373 6.17684 19.5302 6.46973C19.8231 6.76262 19.8231 7.23738 19.5302 7.53028L9.53022 17.5303C9.23732 17.8232 8.76256 17.8232 8.46967 17.5303L4.46967 13.5303C4.17678 13.2374 4.17678 12.7626 4.46967 12.4697C4.76256 12.1768 5.23732 12.1768 5.53022 12.4697L8.99994 15.9395L18.4697 6.46973Z"} fill={"currentColor"} />
                  </svg>
                  <span>
                    {"All six modules as the foundation"}
                  </span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
