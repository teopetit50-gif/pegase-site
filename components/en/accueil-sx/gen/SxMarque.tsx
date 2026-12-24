/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxMarque.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxMarque ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
/* eslint-disable @next/next/no-img-element */
/* 26/11/2026 — ÉDITÉ À LA MAIN malgré l’en-tête « généré » : les
   cartes « sociétés » et « proposition » sont remplacées par
   <InkOrbitFeatures /> (Teo). Le téléphone de la carte « kit » reste
   (la roue des documents essayée à sa place a été retirée le 26/11).
   Régénérer ce bloc avec convertir.py ferait revenir les deux cartes. */
import type { CSSProperties } from "react";
import InkOrbitFeatures from "@/components/en/ui/ink-orbit-features";
import { Reduit } from "@/components/ui/Reduit";

export default function SxMarque() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px] py-0"}>
      <div id={"white-label"} className={"platform-section wl-section"}>
        <header className={"platform-intro platform-intro-split wl-intro"} data-gutter-guide={"bottom"}>
          <div>
            <span className={"platform-eyebrow"}>
              {"Documents"}
            </span>
            <h2>
              {"Your name on every document."}
              {" "}
              <br className="br-titre" />
              <span>
                {"Your brand on every quote, invoice and follow-up."}
              </span>
            </h2>
          </div>
          <p className={"platform-lede"}>
            {"Each company keeps its name, its numbering and its legal notices. Its documents go out under its own letterhead."}
          </p>
        </header>
        <div className={"wl-grid"} style={{ "--wl-brand": "#0f766e", "--wl-radius": "12px" } as CSSProperties}>
          <article className={"wl-card is-kit"} data-gutter-guide={"bottom"}>
            <Reduit ecran={1272} tablette>
            <div className={"ft-stage"}>
              <div className={"wl-kit"}>
                <div className={"wl-kit-head"}>
                  <strong>
                    {"Your company"}
                  </strong>
                  <span className={"wl-live"}>
                    <i />
                    {"Preview"}
                  </span>
                </div>
                <p className={"wl-kit-label"} id={"wl-kit-brands"}>
                  {"Choose a company"}
                </p>
                <div className={"wl-kit-brands"} role={"group"} aria-labelledby={"wl-kit-brands"}>
                  <button type={"button"} className={"wl-kit-brand"} aria-pressed={"true"}>
                    <span className={"wl-mark "} aria-hidden={"true"}>
                      {"M"}
                    </span>
                    <span>
                      <strong>
                        {"Maison Laurent"}
                      </strong>
                      <small>
                        {"Main company"}
                      </small>
                    </span>
                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-circle-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                      <use href={"/icones/accueil.svg#check-circle-bold"} />
                    </svg>
                  </button>
                  <button type={"button"} className={"wl-kit-brand"} aria-pressed={"false"}>
                    <span className={"wl-mark "} style={{ "background": "#1e3a8a" } as CSSProperties} aria-hidden={"true"}>
                      {"A"}
                    </span>
                    <span>
                      <strong>
                        {"Alpes Distribution"}
                      </strong>
                      <small>
                        {"Subsidiary"}
                      </small>
                    </span>
                  </button>
                  <button type={"button"} className={"wl-kit-brand"} aria-pressed={"false"}>
                    <span className={"wl-mark "} style={{ "background": "#9d174d" } as CSSProperties} aria-hidden={"true"}>
                      {"J"}
                    </span>
                    <span>
                      <strong>
                        {"Jura Services"}
                      </strong>
                      <small>
                        {"Subsidiary"}
                      </small>
                    </span>
                  </button>
                  <button type={"button"} className={"wl-kit-brand"} aria-pressed={"false"}>
                    <span className={"wl-mark "} style={{ "background": "#4d7c0f" } as CSSProperties} aria-hidden={"true"}>
                      {"H"}
                    </span>
                    <span>
                      <strong>
                        {"Holding Laurent"}
                      </strong>
                      <small>
                        {"Holding company"}
                      </small>
                    </span>
                  </button>
                </div>
                <div className={"wl-kit-row"}>
                  <span id={"wl-kit-colour"}>
                    {"Color"}
                  </span>
                  <div className={"wl-swatches"} role={"group"} aria-labelledby={"wl-kit-colour"}>
                    <button type={"button"} aria-label={"Teal"} aria-pressed={"true"} style={{ "--c": "#0f766e" } as CSSProperties} />
                    <button type={"button"} aria-label={"Navy"} aria-pressed={"false"} style={{ "--c": "#1e3a8a" } as CSSProperties} />
                    <button type={"button"} aria-label={"Raspberry"} aria-pressed={"false"} style={{ "--c": "#9d174d" } as CSSProperties} />
                    <button type={"button"} aria-label={"Olive"} aria-pressed={"false"} style={{ "--c": "#4d7c0f" } as CSSProperties} />
                    <button type={"button"} aria-label={"Slate"} aria-pressed={"false"} style={{ "--c": "#475569" } as CSSProperties} />
                    <button type={"button"} aria-label={"Charcoal"} aria-pressed={"false"} style={{ "--c": "#202322" } as CSSProperties} />
                  </div>
                </div>
                <div className={"wl-kit-row"}>
                  <span id={"wl-kit-corners"}>
                    {"Corners"}
                  </span>
                  <div className={"wl-seg"} role={"group"} aria-labelledby={"wl-kit-corners"}>
                    <button type={"button"} aria-pressed={"true"}>
                      {"Rounded"}
                    </button>
                    <button type={"button"} aria-pressed={"false"}>
                      {"Sharp"}
                    </button>
                  </div>
                </div>
              </div>
              <div className={"wl-preview"} aria-hidden={"true"}>
                <div className={"wl-phone"}>
                  <div className={"wl-phone-screen"}>
                    <div className={"wl-status"}>
                      <b>
                        {"9:41"}
                      </b>
                      <span className={"wl-signal"}>
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className={"wl-battery"} />
                    </div>
                    <div className={"wl-app-head"}>
                      <span className={"wl-mark "} aria-hidden={"true"}>
                        {"M"}
                      </span>
                      <strong>
                        {"Maison Laurent"}
                      </strong>
                      <img src={"/accueil-sx/avatar-mm.svg"} alt={""} />
                    </div>
                    <p className={"wl-app-hello"}>
                      <small>
                        {"Thursday, November 19"}
                      </small>
                      <strong>
                        {"Hello Maya"}
                      </strong>
                    </p>
                    <div className={"wl-pay-card"}>
                      <small>
                        {"Next delivery · November 25"}
                      </small>
                      <strong>
                        <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                          <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                            {"€4,218.60"}
                          </span>
                          <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                            {"€4,218.60"}
                          </span>
                          <span className={"sr-only"}>
                            {"€4,218.60"}
                          </span>
                        </span>
                      </strong>
                      <span>
                        {"Balance due on the quote"}
                      </span>
                    </div>
                    <ul className={"wl-app-actions"}>
                      <li>
                        <span>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-document-text-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#document-text-outline"} />
                          </svg>
                        </span>
                        {"Quotes"}
                      </li>
                      <li>
                        <span>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#calendar-outline"} />
                          </svg>
                        </span>
                        {"Orders"}
                      </li>
                      <li>
                        <span>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-wallet-money-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#wallet-money-outline"} />
                          </svg>
                        </span>
                        {"Documents"}
                      </li>
                    </ul>
                    <div className={"wl-app-leave"}>
                      <p>
                        <span>
                          {"Payments"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"19% paid"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"19% paid"}
                            </span>
                            <span className={"sr-only"}>
                              {"19% paid"}
                            </span>
                          </span>
                        </b>
                      </p>
                      <i>
                        <b />
                      </i>
                    </div>
                    <div className={"wl-app-tabs"}>
                      <span className={"is-active"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-home-2-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#home-2-outline"} />
                        </svg>
                        {"Home"}
                      </span>
                      <span>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-wallet-money-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#wallet-money-outline"} />
                        </svg>
                        {"Invoices"}
                      </span>
                      <span>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#calendar-outline"} />
                        </svg>
                        {"Orders"}
                      </span>
                      <span>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-user-rounded-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#user-rounded-outline"} />
                        </svg>
                        {"Me"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={"wl-payslip"}>
                  <div className={"wl-slip-head"}>
                    <span className={"wl-mark "} aria-hidden={"true"}>
                      {"M"}
                    </span>
                    <strong>
                      {"Maison Laurent"}
                    </strong>
                    <p>
                      <b>
                        {"Quotes"}
                      </b>
                      <span>
                        {"November 2026"}
                      </span>
                    </p>
                  </div>
                  <dl className={"wl-slip-meta"}>
                    <div>
                      <dt>
                        {"Customer"}
                      </dt>
                      <dd>
                        {"Maya Martin"}
                      </dd>
                    </div>
                    <div>
                      <dt>
                        {"Quote date"}
                      </dt>
                      <dd>
                        {"Nov 12, 2026"}
                      </dd>
                    </div>
                    <div>
                      <dt>
                        {"Subject"}
                      </dt>
                      <dd>
                        {"Office equipment"}
                      </dd>
                    </div>
                    <div>
                      <dt>
                        {"Valid for"}
                      </dt>
                      <dd>
                        {"30 days"}
                      </dd>
                    </div>
                  </dl>
                  <div className={"wl-slip-lines"}>
                    <div>
                      <h5>
                        {"Services"}
                      </h5>
                      <p>
                        <span>
                          {"Supply and delivery"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"€5,450.00"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"€5,450.00"}
                            </span>
                            <span className={"sr-only"}>
                              {"€5,450.00"}
                            </span>
                          </span>
                        </b>
                      </p>
                      <p>
                        <span>
                          {"Installation, 6 h"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"€186.00"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"€186.00"}
                            </span>
                            <span className={"sr-only"}>
                              {"€186.00"}
                            </span>
                          </span>
                        </b>
                      </p>
                    </div>
                    <div>
                      <h5>
                        {"Deductions"}
                      </h5>
                      <p>
                        <span>
                          {"Deposit paid"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"−€1,021.40"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"−€1,021.40"}
                            </span>
                            <span className={"sr-only"}>
                              {"−€1,021.40"}
                            </span>
                          </span>
                        </b>
                      </p>
                      <p>
                        <span>
                          {"Discount, 5%"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"−€272.50"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"−€272.50"}
                            </span>
                            <span className={"sr-only"}>
                              {"−€272.50"}
                            </span>
                          </span>
                        </b>
                      </p>
                      <p>
                        <span>
                          {"Trade-in of old equipment"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"−€123.50"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"−€123.50"}
                            </span>
                            <span className={"sr-only"}>
                              {"−€123.50"}
                            </span>
                          </span>
                        </b>
                      </p>
                    </div>
                  </div>
                  <div className={"wl-slip-net"}>
                    <span>
                      {"Balance due"}
                    </span>
                    <strong>
                      <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                        <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                          {"€4,218.60"}
                        </span>
                        <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                          {"€4,218.60"}
                        </span>
                        <span className={"sr-only"}>
                          {"€4,218.60"}
                        </span>
                      </span>
                    </strong>
                  </div>
                  <p className={"wl-slip-foot"}>
                    {"Issued with Omega. A question about this quote? Just reply to this email."}
                  </p>
                </div>
              </div>
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Set up your brand once."}
              </h3>
              <p>
                {"Add your logo, colors and legal details, and your quotes, invoices and follow-ups follow straight away."}
              </p>
            </div>
          </article>
          <article className={"wl-card"} style={{ gridColumn: "1 / -1", padding: "40px clamp(16px,4vw,48px) 44px" } as CSSProperties} data-gutter-guide={"bottom"}>
            <InkOrbitFeatures />
          </article>
        </div>
      </div>
    </section>
  );
}
