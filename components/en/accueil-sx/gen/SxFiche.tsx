/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxFiche.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxFiche ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import RubanFibre from "@/components/accueil-sx/RubanFibre";
import SxBarres from "@/components/en/accueil-sx/SxBarres";
import { Reduit } from "@/components/ui/Reduit";

export default function SxFiche() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px] py-0"}>
      <div id={"self-building"} className={"platform-section sb-section"} data-gutter-guide={"top"}>
        <header className={"platform-intro platform-intro-split sb-intro"} data-gutter-guide={"bottom"}>
          <div>
            <span className={"platform-eyebrow"}>
              {"Configured by AI"}
            </span>
            <h2>
              {"Set up for the way you work."}
              {" "}
              <br className="br-titre" />
              <span>
                {"We install it with your files and your rules."}
              </span>
            </h2>
          </div>
          <div>
            <p className={"platform-lede"}>
              {"Your customers, your items, your VAT rates and your chart of accounts are migrated."}
            </p>
            <div className={"sb-ctas"}>
              <Button asChild variant={"link"}>
                <Link href={"/en/gestion"}>
                  {"See the software"}
                  <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
                </Link>
              </Button>
            </div>
          </div>
        </header>
        <Reduit ecran={1296} marges={0} tablette>
        <div className={"platform-illustration sb-stage"}>
          <span className={"sb-stage-guide is-top"} data-gutter-guide={"top"} aria-hidden={"true"} />
          <span className={"sb-stage-guide is-bottom"} data-gutter-guide={"top"} aria-hidden={"true"} />
          <div className={"sb-visual"}>
            <div className={"platform-glass sb-glass"}>
              <div className={"platform-app sb-app"}>
                <div className={"sb-topbar"}>
                  <div className={"sb-window-controls"}>
                    <span className={"sb-traffic"} aria-hidden={"true"}>
                      <i />
                      <i />
                      <i />
                    </span>
                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-panel-right-outline sb-topbar-toggle"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                      <use href={"/icones/accueil.svg#panel-right-outline"} />
                    </svg>
                    <span className={"sb-history"} aria-hidden={"true"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-left-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#alt-arrow-left-outline"} />
                      </svg>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-right-outline is-disabled"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#alt-arrow-right-outline"} />
                      </svg>
                    </span>
                  </div>
                </div>
                <aside className={"sb-sidebar"} aria-label={"Software navigation"}>
                  <div className={"sb-workspace"}>
                    <span className={"sb-workspace-mark"}>
                      {"L"}
                    </span>
                    <strong>
                      {"Holding Laurent"}
                    </strong>
                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-sort-vertical-bold"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                      <use href={"/icones/accueil.svg#sort-vertical-bold"} />
                    </svg>
                  </div>
                  <div className={"sb-search"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-magnifier-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                      <use href={"/icones/accueil.svg#magnifier-outline"} />
                    </svg>
                    <span>
                      {"Search"}
                    </span>
                    <kbd>
                      {"⌘K"}
                    </kbd>
                  </div>
                  <ul className={"sb-nav"}>
                    <li>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-home-smile-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#home-smile-bold"} />
                      </svg>
                      <span>
                        {"Home"}
                      </span>
                    </li>
                    <li>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-inbox-line-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#inbox-line-bold"} />
                      </svg>
                      <span>
                        {"To approve"}
                      </span>
                      <em className={"is-badge"}>
                        {"3"}
                      </em>
                    </li>
                    <li className={"sb-nav-ai"}>
                      <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                        <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                      </svg>
                      <span>
                        {"Ask Omega"}
                      </span>
                    </li>
                  </ul>
                  <p className={"sb-nav-label"}>
                    {"Operations"}
                  </p>
                  <ul className={"sb-nav"}>
                    <li className={"is-active"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-users-group-rounded-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#users-group-rounded-bold"} />
                      </svg>
                      <span>
                        {"Sales"}
                      </span>
                      <em>
                        {"42"}
                      </em>
                    </li>
                    <li>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-wallet-money-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#wallet-money-bold"} />
                      </svg>
                      <span>
                        {"Purchasing"}
                      </span>
                    </li>
                    <li>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-date-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#calendar-date-bold"} />
                      </svg>
                      <span>
                        {"Inventory"}
                      </span>
                    </li>
                    <li>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-shield-check-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#shield-check-bold"} />
                      </svg>
                      <span>
                        {"Banking"}
                      </span>
                    </li>
                    <li>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-chart-2-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#chart-2-bold"} />
                      </svg>
                      <span>
                        {"Accounting"}
                      </span>
                    </li>
                    <li>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-document-text-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#document-text-bold"} />
                      </svg>
                      <span>
                        {"Documents"}
                      </span>
                    </li>
                  </ul>
                  <p className={"sb-nav-label"}>
                    {"Companies"}
                  </p>
                  <ul className={"sb-nav"}>
                    <li>
                      <i className={"sb-entity-dot"} style={{ "background": "#16a34a" } as CSSProperties} />
                      <span>
                        {"Maison Laurent SAS"}
                      </span>
                    </li>
                    <li>
                      <i className={"sb-entity-dot"} style={{ "background": "#2d00f7" } as CSSProperties} />
                      <span>
                        {"Alpes Distribution"}
                      </span>
                    </li>
                    <li>
                      <i className={"sb-entity-dot"} style={{ "background": "#f06a00" } as CSSProperties} />
                      <span>
                        {"Jura Services"}
                      </span>
                    </li>
                  </ul>
                  <div className={"sb-sidebar-foot"}>
                    <ul className={"sb-nav"}>
                      <li>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-settings-minimalistic-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#settings-minimalistic-bold"} />
                        </svg>
                        <span>
                          {"Settings"}
                        </span>
                      </li>
                    </ul>
                    <div className={"sb-user"}>
                      <span data-slot={"avatar"} className={"sb-user-avatar"}>
                        <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-am.svg"} alt={""} />
                        <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                          {"A"}
                        </span>
                      </span>
                      <div>
                        <strong>
                          {"Alice Morel"}
                        </strong>
                        <small>
                          {"Administration"}
                        </small>
                      </div>
                    </div>
                  </div>
                </aside>
                <div className={"sb-app-main"}>
                  <div className={"sb-record"}>
                    <div className={"platform-panel-header sb-record-header"}>
                      <ol className={"sb-breadcrumb"} aria-label={"Breadcrumb"}>
                        <li>
                          {"Sales"}
                        </li>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-alt-arrow-right-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#alt-arrow-right-outline"} />
                        </svg>
                        <li>
                          {"Customers"}
                        </li>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-alt-arrow-right-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#alt-arrow-right-outline"} />
                        </svg>
                        <li aria-current={"page"}>
                          {"Anne-Marie Roux"}
                        </li>
                      </ol>
                      <div className={"platform-payroll-tools"}>
                        <div role={"group"} data-slot={"avatar-group"} data-size={"xs"} className={"platform-header-avatars"} aria-label={"4 teammates"}>
                          <span data-slot={"avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-ab.svg"} alt={"Adam Benali"} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"A"}
                            </span>
                          </span>
                          <span data-slot={"avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-am.svg"} alt={"Alice Morel"} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"A"}
                            </span>
                          </span>
                          <span data-slot={"avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-ar.svg"} alt={"Anne-Marie Roux"} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"A"}
                            </span>
                          </span>
                          <span data-slot={"avatar-group-count"}>
                            {"+1"}
                            <span className={"sr-only"}>
                              {" more teammate"}
                            </span>
                          </span>
                        </div>
                        <button type={"button"} aria-label={"Share"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-square-share-line-outline"} style={{ "width": "17px", "height": "17px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#square-share-line-outline"} />
                          </svg>
                          {"Share"}
                        </button>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <button type={"button"} aria-label={"Comments"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-dialog-2-outline"} style={{ "width": "18px", "height": "18px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#dialog-2-outline"} />
                          </svg>
                        </button>
                        <button type={"button"} aria-label={"Help"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-question-circle-outline"} style={{ "width": "18px", "height": "18px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#question-circle-outline"} />
                          </svg>
                        </button>
                        <button type={"button"} aria-label={"More options"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={""}>
                            <use href={"/icones/accueil.svg#i-94a921"} />
                          </svg>
                        </button>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <button type={"button"} className={"platform-ask-ai"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={""}>
                            <use href={"/icones/accueil.svg#i-3fba3a"} />
                          </svg>
                          {"Ask AI"}
                        </button>
                      </div>
                    </div>
                    <div className={"sb-record-bar"}>
                      <div className={"sb-record-identity"}>
                        <span data-slot={"avatar"} className={"sb-record-avatar"}>
                          <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-ar.svg"} alt={""} />
                          <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                            {"A"}
                          </span>
                        </span>
                        <div>
                          <div className={"sb-record-name"}>
                            <strong>
                              {"Anne-Marie Roux"}
                            </strong>
                            <span className={"platform-status  "}>
                              <i />
                              {"Up to date"}
                            </span>
                          </div>
                          <p>
                            {"Roux Conseil · Bordeaux · Maison Laurent SAS"}
                          </p>
                        </div>
                      </div>
                      <nav className={"sb-record-tabs"} aria-label={"Record sections"}>
                        <span className={"is-active"}>
                          {"Overview"}
                        </span>
                        <span>
                          {"Quotes"}
                        </span>
                        <span>
                          {"Invoices"}
                        </span>
                        <span>
                          {"Documents"}
                        </span>
                        <span>
                          {"Inventory"}
                        </span>
                        <span>
                          {"Activity"}
                        </span>
                      </nav>
                    </div>
                    <div className={"sb-record-body"}>
                      <div className={"sb-record-main"}>
                        <div className={"platform-agent platform-payroll-review platform-shared-review sb-record-summary"}>
                          <div className={"pointer-events-none absolute inset-0"} aria-hidden={"true"}>
                            <RubanFibre variante="droit" photo="/accueil-sx/bandeau-fiche.webp" />
                          </div>
                          <div className={"platform-shared-review-content"}>
                            <div className={"platform-agent-label"}>
                              <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                                <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                              </svg>
                              {" AI summary"}
                            </div>
                            <p>
                              {"Anne-Marie Roux signed her quote on Oct 28. The deposit is in, the equipment is ordered and delivery is scheduled. The invoice goes out on Nov 27, and the project wrap-up follows on Feb 3."}
                            </p>
                          </div>
                        </div>
                        <section className={"sb-block"} aria-label={"Upcoming"}>
                          <h3>
                            {"Upcoming"}
                          </h3>
                          <ul className={"sb-upcoming"}>
                            <li>
                              <div>
                                <strong>
                                  {"To invoice"}
                                </strong>
                                <p>
                                  {"Fri, Nov 27 · €5,450 excl. VAT"}
                                </p>
                              </div>
                              <span className={"sb-when"}>
                                {"In 13 days"}
                              </span>
                            </li>
                            <li>
                              <div>
                                <strong>
                                  {"Project wrap-up"}
                                </strong>
                                <p>
                                  {"Wed, Feb 3 · with Rémi Lambert"}
                                </p>
                              </div>
                              <span className={"sb-when"}>
                                {"In 81 days"}
                              </span>
                            </li>
                          </ul>
                        </section>
                        <div className={"sb-cards"}>
                          <section className={"sb-card"} aria-label={"Quotes"}>
                            <h3>
                              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-document-text-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                <use href={"/icones/accueil.svg#document-text-outline"} />
                              </svg>
                              {"Quotes"}
                            </h3>
                            <div className={"sb-doc"}>
                              <span className={"sb-doc-thumb"} aria-hidden={"true"}>
                                <i />
                                <i />
                                <i />
                                <i />
                              </span>
                              <div>
                                <strong>
                                  {"Signed quote.pdf"}
                                </strong>
                                <p>
                                  {"Signed Oct 28 · 6 pages"}
                                </p>
                              </div>
                            </div>
                            <dl className={"sb-terms"}>
                              <div>
                                <dt>
                                  {"Start"}
                                </dt>
                                <dd>
                                  {"Nov 3, 2026"}
                                </dd>
                              </div>
                              <div>
                                <dt>
                                  {"Duration"}
                                </dt>
                                <dd>
                                  {"3 months"}
                                </dd>
                              </div>
                              <div>
                                <dt>
                                  {"Deposit"}
                                </dt>
                                <dd>
                                  {"30%"}
                                </dd>
                              </div>
                              <div>
                                <dt>
                                  {"Payment"}
                                </dt>
                                <dd>
                                  {"Net 30"}
                                </dd>
                              </div>
                            </dl>
                          </section>
                          <section className={"sb-card"} aria-label={"November indicators"}>
                            <h3>
                              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-target-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                <use href={"/icones/accueil.svg#target-outline"} />
                              </svg>
                              {"November indicators"}
                            </h3>
                            <dl className={"sb-terms sb-kpis"}>
                              <div>
                                <dt>
                                  {"Steps done"}
                                </dt>
                                <dd>
                                  <span className={"sb-kpi-bar"}>
                                    <i style={{ "width": "75%" } as CSSProperties} />
                                  </span>
                                  <span className={"sb-kpi-count"}>
                                    {"9/12"}
                                  </span>
                                </dd>
                              </div>
                              <div>
                                <dt>
                                  {"Invoices issued"}
                                </dt>
                                <dd>
                                  <span className={"sb-kpi-bar"}>
                                    <i style={{ "width": "80%" } as CSSProperties} />
                                  </span>
                                  <span className={"sb-kpi-count"}>
                                    {"4/5"}
                                  </span>
                                </dd>
                              </div>
                              <div>
                                <dt>
                                  {"Deliveries made"}
                                </dt>
                                <dd>
                                  <span className={"sb-kpi-bar"}>
                                    <i style={{ "width": "75%" } as CSSProperties} />
                                  </span>
                                  <span className={"sb-kpi-count"}>
                                    {"3/4"}
                                  </span>
                                </dd>
                              </div>
                              <div>
                                <dt>
                                  {"Payments received"}
                                </dt>
                                <dd>
                                  <span className={"sb-kpi-bar"}>
                                    <i style={{ "width": "73.33333333333333%" } as CSSProperties} />
                                  </span>
                                  <span className={"sb-kpi-count"}>
                                    {"11/15"}
                                  </span>
                                </dd>
                              </div>
                            </dl>
                            <div className={"sb-total"}>
                              <span>
                                {"This month "}
                                <span className={"platform-status  "}>
                                  <i />
                                  {"On schedule"}
                                </span>
                              </span>
                              <strong>
                                {"76%"}
                              </strong>
                            </div>
                          </section>
                        </div>
                        <Reduit facteur={0.72} tablette>
                        <div data-slot={"chart-card"} data-charts={""} className={"relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-surface-white p-5 font-rounded text-fg-loud antialiased w-full sb-earnings"} role={"group"} aria-label={"Invoiced to date"}>
                          <div className={"flex flex-wrap items-center gap-x-6 gap-y-4"}>
                            <div data-slot={"pay-breakdown-chart-figure"} className={"flex min-w-[200px] flex-1 flex-col gap-2.5"}>
                              <p className={"typo-label-03-medium -my-0.5 truncate py-0.5 text-fg-soft"}>
                                {"Invoiced to date"}
                              </p>
                              <p data-slot={"pay-breakdown-chart-revenue"} className={"typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud"}>
                                {"€3,019.50"}
                              </p>
                            </div>
                            <div data-slot={"pay-breakdown-chart-figure"} className={"flex min-w-[200px] flex-1 flex-col gap-2.5"}>
                              <p className={"typo-label-03-medium -my-0.5 truncate py-0.5 text-fg-soft"}>
                                {"Collected to date"}
                              </p>
                              <p data-slot={"pay-breakdown-chart-expenses"} className={"typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud"}>
                                {"€2,066.95"}
                              </p>
                            </div>
                            <span data-slot={"pay-breakdown-chart-manage"} className={"flex shrink-0"}>
                              <button type={"button"} data-slot={"chart-button"} data-variant={"secondary"} className={"relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 typo-label-03-medium whitespace-nowrap outline-none select-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-surface-white p-2.5 [&_svg]:text-icon-soft shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_#ececec] hover:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] data-[state=open]:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] rounded-full text-fg-normal"}>
                                <svg width={"16"} height={"16"} viewBox={"0 0 16 16"} fill={"currentColor"} aria-hidden={"true"} data-slot={"icon"}>
                                  <use href={"/icones/accueil.svg#i-ebbdc8"} />
                                </svg>
                                <span data-slot={"chart-button-label"} className={"hug-w px-0.5"}>
                                  {"View invoice"}
                                </span>
                              </button>
                            </span>
                          </div>
                          <div aria-hidden={"true"} data-slot={"pay-breakdown-chart-divider"} className={"h-px origin-left bg-border-soft"} />
                          <div role={"slider"} tabIndex={0} aria-label={"Collected to date, by category"} aria-orientation={"horizontal"} aria-valuemin={1} aria-valuemax={10} aria-valuenow={1} aria-valuetext={"Services, Nov 3–6 · 32 h: €1,006.08"} data-slot={"pay-breakdown-chart-meter"} className={"relative shrink-0 cursor-pointer desktop-sm:touch-pan-y rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"} style={{ "height": "124px" } as CSSProperties}>
                            <SxBarres
                              categories={[
                                { cle: "normal-hours", etiquette: "Services", part: "75%", couleur: "purple", montants: [1006.08, 1257.6] },
                                { cle: "overtime", etiquette: "Supplies", part: "10%", couleur: "blue", montants: [188.64, 125.76] },
                                { cle: "benefits", etiquette: "Travel", part: "9%", couleur: "orange", montants: [150, 64.29, 51.42] },
                                { cle: "employer-contributions", etiquette: "Options", part: "6%", couleur: "green", montants: [128.57, 22.64, 24.5] },
                              ]}
                            />
                          </div>
                        </div>
                        </Reduit>
                      </div>
                      <div className={"sb-record-side"}>
                        <Reduit facteur={0.72} tablette>
                        <div data-slot={"chart-card"} data-charts={""} className={"relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-surface-white p-5 font-rounded text-fg-loud antialiased w-full sb-spend"} role={"group"} aria-label={"Project expenses"}>
                          <div className={"flex items-center justify-between gap-4"}>
                            <div className={"flex min-w-0 items-center gap-3"}>
                              <div className={"flex min-w-0 flex-col gap-1.5"}>
                                <p className={"typo-heading-01-semibold -my-0.5 truncate py-0.5 text-fg-loud"}>
                                  {"Project expenses"}
                                </p>
                                <p className={"typo-label-03-medium -my-0.5 truncate py-0.5 text-fg-soft"}>
                                  {"€7,048.50 since the quote · Oct 28"}
                                </p>
                              </div>
                            </div>
                            <button type={"button"} data-slot={"chart-button"} data-variant={"secondary"} className={"relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 typo-label-03-medium whitespace-nowrap outline-none select-none transition-colors duration-200 focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-surface-white text-fg-loud [&_svg]:text-icon-soft shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_#ececec] hover:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] data-[state=open]:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] rounded-full size-9 p-0 focus-visible:ring-primary-orange-500/40"} aria-label={"More options"}>
                              <svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} data-slot={"icon"}>
                                <use href={"/icones/accueil.svg#i-9df32f"} />
                              </svg>
                            </button>
                          </div>
                          <div data-slot={"spend-column-chart-born"} className={"flex flex-col items-start gap-2.5"}>
                            <p className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-soft"}>
                              {"Services"}
                            </p>
                            <p className={"typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud"}>
                              {"€2,578.08 · 37%"}
                            </p>
                          </div>
                          <div className={"flex flex-col gap-2"}>
                            <div role={"group"} aria-label={"Project expenses, by category"} data-slot={"spend-column-chart-plot"} className={"relative isolate flex gap-2"} style={{ "height": "208.921px" } as CSSProperties}>
                              <svg aria-hidden={"true"} className={"pointer-events-none absolute size-0 overflow-hidden"}>
                                <defs>
                                  <linearGradient id={"_R_ruhtavb_-grey-right"} gradientUnits={"userSpaceOnUse"} x1={"35.8613"} y1={"8.0502"} x2={"35.8613"} y2={"188.448"}>
                                    <stop style={{ "stopColor": "var(--surface-disable)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--surface-subdued)" } as CSSProperties} />
                                  </linearGradient>
                                  <linearGradient id={"_R_ruhtavb_-grey-left"} gradientUnits={"userSpaceOnUse"} x1={"23.9673"} y1={"0"} x2={"0.181152"} y2={"0"}>
                                    <stop style={{ "stopColor": "var(--surface-disable)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--surface-subdued)" } as CSSProperties} />
                                  </linearGradient>
                                  <linearGradient id={"_R_ruhtavb_-lit-right"} gradientUnits={"userSpaceOnUse"} x1={"23.9683"} y1={"0"} x2={"47.7538"} y2={"0"}>
                                    <stop style={{ "stopColor": "var(--primary-orange-100)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--primary-orange-300)" } as CSSProperties} />
                                  </linearGradient>
                                  <linearGradient id={"_R_ruhtavb_-lit-left"} gradientUnits={"userSpaceOnUse"} x1={"23.9672"} y1={"0"} x2={"0.181641"} y2={"0"}>
                                    <stop style={{ "stopColor": "var(--primary-orange-100)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--primary-orange-300)" } as CSSProperties} />
                                  </linearGradient>
                                </defs>
                              </svg>
                              <button type={"button"} data-slot={"spend-column-chart-column"} aria-label={"Services: €2.6k"} aria-pressed={"true"} tabIndex={0} className={"group/column relative min-w-0 flex-1 cursor-pointer outline-none"}>
                                <svg aria-hidden={"true"} data-slot={"spend-column-chart-bar"} viewBox={"0 0 48 188.921"} preserveAspectRatio={"none"} className={"pointer-events-none absolute bottom-0"} style={{ "left": "calc(50% - 24px)", "width": "48px", "height": "188.921px" } as CSSProperties}>
                                  <g data-slot={"spend-column-chart-bar-grey"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-0"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-grey-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-surface-subdued"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-grey-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                  <g data-slot={"spend-column-chart-bar-lit"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-100"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-lit-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-primary-orange-100"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-lit-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                </svg>
                                <span aria-hidden={"true"} data-slot={"spend-column-chart-value"} className={"pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2"} style={{ "bottom": "192.921px" } as CSSProperties}>
                                  <span data-slot={"spend-column-chart-value-text"} data-value={"2578.08"} className={"hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-semibold text-primary-orange-500"}>
                                    {"€2.6k"}
                                  </span>
                                </span>
                                <span aria-hidden={"true"} className={"pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100"} />
                              </button>
                              <button type={"button"} data-slot={"spend-column-chart-column"} aria-label={"Shipping: €65"} aria-pressed={"false"} tabIndex={-1} className={"group/column relative min-w-0 flex-1 cursor-pointer outline-none"}>
                                <svg aria-hidden={"true"} data-slot={"spend-column-chart-bar"} viewBox={"0 0 48 188.921"} preserveAspectRatio={"none"} className={"pointer-events-none absolute bottom-0"} style={{ "left": "calc(50% - 24px)", "width": "48px", "height": "4.773px" } as CSSProperties}>
                                  <g data-slot={"spend-column-chart-bar-grey"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-[0.32]"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-grey-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-surface-subdued"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-grey-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                  <g data-slot={"spend-column-chart-bar-lit"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-0"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-lit-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-primary-orange-100"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-lit-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                </svg>
                                <span aria-hidden={"true"} data-slot={"spend-column-chart-value"} className={"pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2"} style={{ "bottom": "8.773px" } as CSSProperties}>
                                  <span data-slot={"spend-column-chart-value-text"} data-value={"65.14"} className={"hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft"}>
                                    {"€65"}
                                  </span>
                                </span>
                                <span aria-hidden={"true"} className={"pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100"} />
                              </button>
                              <button type={"button"} data-slot={"spend-column-chart-column"} aria-label={"Equipment: €394"} aria-pressed={"false"} tabIndex={-1} className={"group/column relative min-w-0 flex-1 cursor-pointer outline-none"}>
                                <svg aria-hidden={"true"} data-slot={"spend-column-chart-bar"} viewBox={"0 0 48 188.921"} preserveAspectRatio={"none"} className={"pointer-events-none absolute bottom-0"} style={{ "left": "calc(50% - 24px)", "width": "48px", "height": "28.893px" } as CSSProperties}>
                                  <g data-slot={"spend-column-chart-bar-grey"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-[0.32]"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-grey-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-surface-subdued"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-grey-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                  <g data-slot={"spend-column-chart-bar-lit"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-0"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-lit-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-primary-orange-100"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-lit-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                </svg>
                                <span aria-hidden={"true"} data-slot={"spend-column-chart-value"} className={"pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2"} style={{ "bottom": "32.893px" } as CSSProperties}>
                                  <span data-slot={"spend-column-chart-value-text"} data-value={"394.28"} className={"hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft"}>
                                    {"€394"}
                                  </span>
                                </span>
                                <span aria-hidden={"true"} className={"pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100"} />
                              </button>
                              <button type={"button"} data-slot={"spend-column-chart-column"} aria-label={"Licenses: €450"} aria-pressed={"false"} tabIndex={-1} className={"group/column relative min-w-0 flex-1 cursor-pointer outline-none"}>
                                <svg aria-hidden={"true"} data-slot={"spend-column-chart-bar"} viewBox={"0 0 48 188.921"} preserveAspectRatio={"none"} className={"pointer-events-none absolute bottom-0"} style={{ "left": "calc(50% - 24px)", "width": "48px", "height": "32.976px" } as CSSProperties}>
                                  <g data-slot={"spend-column-chart-bar-grey"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-[0.32]"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-grey-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-surface-subdued"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-grey-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                  <g data-slot={"spend-column-chart-bar-lit"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-0"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-lit-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-primary-orange-100"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-lit-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                </svg>
                                <span aria-hidden={"true"} data-slot={"spend-column-chart-value"} className={"pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2"} style={{ "bottom": "36.976px" } as CSSProperties}>
                                  <span data-slot={"spend-column-chart-value-text"} data-value={"450"} className={"hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft"}>
                                    {"€450"}
                                  </span>
                                </span>
                                <span aria-hidden={"true"} className={"pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100"} />
                              </button>
                              <button type={"button"} data-slot={"spend-column-chart-column"} aria-label={"Temp staff: €2.2k"} aria-pressed={"false"} tabIndex={-1} className={"group/column relative min-w-0 flex-1 cursor-pointer outline-none"}>
                                <svg aria-hidden={"true"} data-slot={"spend-column-chart-bar"} viewBox={"0 0 48 188.921"} preserveAspectRatio={"none"} className={"pointer-events-none absolute bottom-0"} style={{ "left": "calc(50% - 24px)", "width": "48px", "height": "163.047px" } as CSSProperties}>
                                  <g data-slot={"spend-column-chart-bar-grey"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-[0.32]"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-grey-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-surface-subdued"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-grey-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                  <g data-slot={"spend-column-chart-bar-lit"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-0"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-lit-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-primary-orange-100"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-lit-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                </svg>
                                <span aria-hidden={"true"} data-slot={"spend-column-chart-value"} className={"pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2"} style={{ "bottom": "167.047px" } as CSSProperties}>
                                  <span data-slot={"spend-column-chart-value-text"} data-value={"2225"} className={"hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft"}>
                                    {"€2.2k"}
                                  </span>
                                </span>
                                <span aria-hidden={"true"} className={"pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100"} />
                              </button>
                              <button type={"button"} data-slot={"spend-column-chart-column"} aria-label={"Rental: €1.2k"} aria-pressed={"false"} tabIndex={-1} className={"group/column relative min-w-0 flex-1 cursor-pointer outline-none"}>
                                <svg aria-hidden={"true"} data-slot={"spend-column-chart-bar"} viewBox={"0 0 48 188.921"} preserveAspectRatio={"none"} className={"pointer-events-none absolute bottom-0"} style={{ "left": "calc(50% - 24px)", "width": "48px", "height": "97.902px" } as CSSProperties}>
                                  <g data-slot={"spend-column-chart-bar-grey"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-[0.32]"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-grey-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-surface-subdued"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-grey-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                  <g data-slot={"spend-column-chart-bar-lit"} className={"transition-opacity duration-300 motion-reduce:transition-none opacity-0"}>
                                    <path d={"M23.9683 15.685L47.0527 8.2763V181.04L23.9683 188.449Z"} fill={"url(#_R_ruhtavb_-lit-right)"} />
                                    <path d={"M23.9672 0.0161L47.7527 8.05164L23.9672 15.6854L0.181641 8.05164Z"} className={"fill-primary-orange-100"} />
                                    <path d={"M0.881216 8.2758L23.9672 15.6849V188.449L0.881216 180.6494Z"} fill={"url(#_R_ruhtavb_-lit-left)"} />
                                    <path d={"M23.6187 15.6855h0.699575v172.764h-0.699575ZM23.9683 16.4893L23.9684 15.6856L47.7527 8.05167L47.7527 8.8553ZM24.1562 16.4884L24.1561 15.6847L0.181752 8.05066L0.181702 8.85444ZM23.9683 0.0161L23.9684 0.81981L47.7527 8.4537L47.7527 7.65007ZM24.1562 0.016L24.1561 0.81974L0.181752 8.45374L0.181702 7.64996ZM24.1994 188.618C23.8191 188.744 23.4483 188.47 23.4484 188.063L47.7536 180.011L47.7536 180.815ZM23.5824 188.628C23.966 188.749 24.3359 188.472 24.3359 188.063L0.180678 180.413L0.18066 181.217Z"} className={"fill-surface-white"} />
                                  </g>
                                </svg>
                                <span aria-hidden={"true"} data-slot={"spend-column-chart-value"} className={"pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2"} style={{ "bottom": "101.902px" } as CSSProperties}>
                                  <span data-slot={"spend-column-chart-value-text"} data-value={"1336"} className={"hug-w block whitespace-nowrap transition-colors duration-200 typo-label-03-medium text-fg-soft"}>
                                    {"€1.2k"}
                                  </span>
                                </span>
                                <span aria-hidden={"true"} className={"pointer-events-none absolute -inset-1 z-[1] rounded-xl opacity-0 ring-2 ring-primary-orange-500/40 transition-opacity duration-150 group-focus-visible/column:opacity-100"} />
                              </button>
                              <span aria-hidden={"true"} className={"pointer-events-none absolute inset-x-0 bg-linear-to-b/srgb from-surface-white/0 to-surface-white to-[83.58%]"} style={{ "top": "151px", "height": "58px" } as CSSProperties} />
                            </div>
                            <div aria-hidden={"true"} className={"relative flex gap-2"}>
                              <span data-slot={"spend-column-chart-pill"} className={"absolute inset-y-0 rounded-lg bg-surface-muted"} style={{ "left": "calc(0 * ((100% - 40px) / 6 + 8px))", "width": "calc((100% - 40px) / 6)" } as CSSProperties} />
                              <span data-slot={"spend-column-chart-axis-label"} className={"relative flex min-w-0 flex-1 justify-center p-1.5"}>
                                <span className={"-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-semibold text-fg-white"}>
                                  {"Services"}
                                </span>
                              </span>
                              <span data-slot={"spend-column-chart-axis-label"} className={"relative flex min-w-0 flex-1 justify-center p-1.5"}>
                                <span className={"-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft"}>
                                  {"Shipping"}
                                </span>
                              </span>
                              <span data-slot={"spend-column-chart-axis-label"} className={"relative flex min-w-0 flex-1 justify-center p-1.5"}>
                                <span className={"-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft"}>
                                  {"Equipment"}
                                </span>
                              </span>
                              <span data-slot={"spend-column-chart-axis-label"} className={"relative flex min-w-0 flex-1 justify-center p-1.5"}>
                                <span className={"-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft"}>
                                  {"Licenses"}
                                </span>
                              </span>
                              <span data-slot={"spend-column-chart-axis-label"} className={"relative flex min-w-0 flex-1 justify-center p-1.5"}>
                                <span className={"-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft"}>
                                  {"Temp staff"}
                                </span>
                              </span>
                              <span data-slot={"spend-column-chart-axis-label"} className={"relative flex min-w-0 flex-1 justify-center p-1.5"}>
                                <span className={"-my-0.5 truncate py-0.5 text-center transition-colors duration-200 typo-label-02-regular text-fg-soft"}>
                                  {"Rental"}
                                </span>
                              </span>
                            </div>
                          </div>
                        </div>
                        </Reduit>
                        <section className={"sb-block"} aria-label={"Activity"}>
                          <div className={"sb-activity-head"}>
                            <h3>
                              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-history-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                <use href={"/icones/accueil.svg#history-outline"} />
                              </svg>
                              {"Activity"}
                            </h3>
                          </div>
                          <ol className={"sb-timeline"}>
                            <li>
                              <span className={"sb-timeline-dot"}>
                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-file-check-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                  <use href={"/icones/accueil.svg#file-check-outline"} />
                                </svg>
                              </span>
                              <div>
                                <p>
                                  <strong>
                                    {"Quote signed"}
                                  </strong>
                                  {" by Anne-Marie Roux and Rémi"}
                                </p>
                                <small>
                                  {"E-signature · Oct 28"}
                                </small>
                              </div>
                            </li>
                            <li>
                              <span className={"sb-timeline-dot"}>
                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-passport-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                  <use href={"/icones/accueil.svg#passport-outline"} />
                                </svg>
                              </span>
                              <div>
                                <p>
                                  <strong>
                                    {"Deposit matched"}
                                  </strong>
                                  {" to the quote"}
                                </p>
                                <small>
                                  {"Banking · Oct 30"}
                                </small>
                              </div>
                            </li>
                            <li>
                              <span className={"sb-timeline-dot"}>
                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-users-group-rounded-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                  <use href={"/icones/accueil.svg#users-group-rounded-outline"} />
                                </svg>
                              </span>
                              <div>
                                <p>
                                  <strong>
                                    {"Project opened"}
                                  </strong>
                                  {", managed by Rémi Lambert"}
                                </p>
                                <small>
                                  {"Sales · Oct 31"}
                                </small>
                              </div>
                            </li>
                            <li>
                              <span className={"sb-timeline-dot"}>
                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-transfer-horizontal-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                  <use href={"/icones/accueil.svg#transfer-horizontal-outline"} />
                                </svg>
                              </span>
                              <div>
                                <p>
                                  <strong>
                                    {"Equipment order"}
                                  </strong>
                                  {" placed with Papeteries Dumas"}
                                </p>
                                <small>
                                  {"Purchasing · Nov 2"}
                                </small>
                              </div>
                            </li>
                            <li>
                              <span className={"sb-timeline-dot"}>
                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-clipboard-check-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                  <use href={"/icones/accueil.svg#clipboard-check-outline"} />
                                </svg>
                              </span>
                              <div>
                                <p>
                                  <strong>
                                    {"Stock reserved"}
                                  </strong>
                                  {" for 18 items, per the quote"}
                                </p>
                                <small>
                                  {"Inventory · Nov 3"}
                                </small>
                              </div>
                            </li>
                            <li>
                              <span className={"sb-timeline-dot"}>
                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-bill-list-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                  <use href={"/icones/accueil.svg#bill-list-outline"} />
                                </svg>
                              </span>
                              <div>
                                <p>
                                  <strong>
                                    {"Rental invoice"}
                                  </strong>
                                  {" for €1,240 approved and posted"}
                                </p>
                                <small>
                                  {"Accounting · Nov 5"}
                                </small>
                              </div>
                            </li>
                            <li>
                              <span className={"sb-timeline-dot"}>
                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-mark-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                  <use href={"/icones/accueil.svg#calendar-mark-outline"} />
                                </svg>
                              </span>
                              <div>
                                <p>
                                  <strong>
                                    {"Project wrap-up"}
                                  </strong>
                                  {" scheduled for Feb 3"}
                                </p>
                                <small>
                                  {"Calendar · Nov 6"}
                                </small>
                              </div>
                            </li>
                          </ol>
                        </section>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reduit>
        <ul className={"sb-benefits"} data-gutter-guide={"top"}>
          <li data-gutter-guide={"top"}>
            <span className={"sb-benefit-icon"} aria-hidden={"true"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-notebook-outline"} style={{ "width": "20px", "height": "20px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                <use href={"/icones/accueil.svg#notebook-outline"} />
              </svg>
            </span>
            <p>
              <strong>
                {"Everything records itself."}
              </strong>
              {" Quotes, invoices, purchases and stock are recorded automatically."}
            </p>
          </li>
          <li data-gutter-guide={"top"}>
            <span className={"sb-benefit-icon"} aria-hidden={"true"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-transfer-horizontal-outline"} style={{ "width": "20px", "height": "20px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                <use href={"/icones/accueil.svg#transfer-horizontal-outline"} />
              </svg>
            </span>
            <p>
              <strong>
                {"Your tools work together."}
              </strong>
              {" Banking, accounting and email stay in sync."}
            </p>
          </li>
          <li data-gutter-guide={"top"}>
            <span className={"sb-benefit-icon"} aria-hidden={"true"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-book-bookmark-outline"} style={{ "width": "20px", "height": "20px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                <use href={"/icones/accueil.svg#book-bookmark-outline"} />
              </svg>
            </span>
            <p>
              <strong>
                {"Omega learns your rules."}
              </strong>
              {" It reads your VAT rates, your chart of accounts and your history."}
            </p>
          </li>
          <li data-gutter-guide={"top"}>
            <span className={"sb-benefit-icon"} aria-hidden={"true"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-chat-round-line-outline"} style={{ "width": "20px", "height": "20px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                <use href={"/icones/accueil.svg#chat-round-line-outline"} />
              </svg>
            </span>
            <p>
              <strong>
                {"Ask, and it's there."}
              </strong>
              {" A record or a figure in seconds."}
            </p>
          </li>
        </ul>
        <span className={"sb-guide-end"} data-gutter-guide={"bottom"} aria-hidden={"true"} />
      </div>
    </section>
  );
}
