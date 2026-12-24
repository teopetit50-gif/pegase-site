/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxPlateforme ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import RubanFibre from "../RubanFibre";
import { Reduit } from "@/components/ui/Reduit";

export default function SxPlateforme() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] py-[85px] ipad:px-[52px] desktop-sm:px-[72px] pb-0"}>
      <div id={"platform"} className={"platform-section"}>
        <header className={"platform-intro platform-intro-split"} data-gutter-guide={"bottom"}>
          <div>
            <span className={"platform-eyebrow"}>
              {"ERX"}
            </span>
            <h2>
              {"Votre gestion, prise en charge."}
              {" "}
              <br className="br-titre" />
              <span>
                {"Le travail qui revient est prêt chaque matin."}
              </span>
            </h2>
          </div>
          <p className={"platform-lede"}>
            {"Ventes, achats, stock, banque et comptabilité au même endroit. Les agents relancent, saisissent et vous signalent ce qui demande une décision."}
          </p>
        </header>
        <div className={"platform-layout"}>
          <nav className={"platform-nav"} aria-label={"Ce que fait l'ERX"} data-gutter-guide={"bottom"}>
            <a href={"#platform-payroll"} className={"is-active"} aria-current={"step"}>
              {"Relancer les impayés"}
            </a>
            <a href={"#platform-onboarding"} className={""}>
              {"Traiter les factures"}
            </a>
            <a href={"#platform-time-off"} className={""}>
              {"Répondre aux demandes"}
            </a>
            <a href={"#platform-compliance"} className={""}>
              {"Contrôler les paiements"}
            </a>
            <a href={"#platform-insights"} className={""}>
              {"Suivre la trésorerie"}
            </a>
          </nav>
          <div className={"platform-stack"}>
            <span id={"platform-payroll"} className={"platform-scroll-anchor"} />
            <article data-platform-panel={"true"} data-gutter-guide={"bottom"} className={"platform-panel"} style={{ "zIndex": "1" } as CSSProperties}>
              <div className={"platform-panel-copy"}>
                <p>
                  {"Les devis sans réponse et les factures en retard sont relancés. Il vous reste une "}
                  <mark className={"platform-va"}>
                    {"courte liste"}
                  </mark>
                  {"."}
                </p>
              </div>
              <Reduit ecran={971} marges={0} tablette>
              <div className={"platform-illustration"} data-gutter-guide={"top"}>
                <div className={"platform-glass"}>
                  <div className={"platform-app platform-payroll"}>
                    <div className={"platform-panel-header"}>
                      <div className={"flex items-center gap-2"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-calculator-bold shrink-0 text-[#0a55ff]"} style={{ "width": "20px", "height": "20px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#calculator-bold"} />
                        </svg>
                        <strong>
                          {"Relances de novembre"}
                        </strong>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-info-circle-outline shrink-0 text-[#b8b8b8]"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#info-circle-outline"} />
                        </svg>
                      </div>
                      <div className={"platform-payroll-tools"}>
                        <div role={"group"} data-slot={"avatar-group"} data-size={"xs"} className={"platform-header-avatars"} aria-label={"4 collaborateurs"}>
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
                              {" collaborateur de plus"}
                            </span>
                          </span>
                        </div>
                        <button type={"button"} aria-label={"Partager"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-square-share-line-outline"} style={{ "width": "17px", "height": "17px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#square-share-line-outline"} />
                          </svg>
                          {"Partager"}
                        </button>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <button type={"button"} aria-label={"Discussion"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-dialog-2-outline"} style={{ "width": "18px", "height": "18px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#dialog-2-outline"} />
                          </svg>
                        </button>
                        <button type={"button"} aria-label={"Aide"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-question-circle-outline"} style={{ "width": "18px", "height": "18px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#question-circle-outline"} />
                          </svg>
                        </button>
                        <button type={"button"} aria-label={"Plus d'options"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={""}>
                            <use href={"/icones/accueil.svg#i-94a921"} />
                          </svg>
                        </button>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <button type={"button"} className={"platform-ask-ai"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={""}>
                            <use href={"/icones/accueil.svg#i-3fba3a"} />
                          </svg>
                          {"Demander à l'IA"}
                        </button>
                      </div>
                    </div>
                    <div className={"platform-payroll-filters"}>
                      <span className={"platform-payroll-filter"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-widget-2-bold text-[#3b82f6]"} aria-hidden={"true"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#widget-2-bold"} />
                        </svg>
                        {"Tous les clients"}
                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down"} aria-hidden={"true"}>
                          <path d={"m6 9 6 6 6-6"} />
                        </svg>
                      </span>
                      <span className={"platform-payroll-filter"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-tuning-2-bold text-[#8c8c8c]"} aria-hidden={"true"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#tuning-2-bold"} />
                        </svg>
                        {"Affichage"}
                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down"} aria-hidden={"true"}>
                          <path d={"m6 9 6 6 6-6"} />
                        </svg>
                      </span>
                    </div>
                    <div className={"w-full overflow-hidden border-border bg-background text-sm platform-payroll-table border-0"}>
                      <div className={"overflow-auto"} style={{ "height": "325px" } as CSSProperties}>
                        <table className={"border-collapse"} style={{ "tableLayout": "fixed", "minWidth": "max(100%, 708px)" } as CSSProperties}>
                          <colgroup>
                            <col style={{ "width": "48px" } as CSSProperties} />
                            <col style={{ "width": "calc(26.67% - 12.8016px)" } as CSSProperties} />
                            <col style={{ "width": "calc(21.82% - 10.4736px)" } as CSSProperties} />
                            <col style={{ "width": "calc(16.97% - 8.1456px)" } as CSSProperties} />
                            <col style={{ "width": "calc(15.76% - 7.5648px)" } as CSSProperties} />
                            <col style={{ "width": "calc(18.78% - 9.0144px)" } as CSSProperties} />
                            <col />
                          </colgroup>
                          <thead>
                            <tr style={{ "height": "36px" } as CSSProperties}>
                              <th className={"sticky top-0 z-10 border-border border-b bg-muted"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_R_d5q6hdavb_"} className={"inline-flex gap-3 items-center cursor-pointer size-6"}>
                                    <button id={"_R_d5q6hdavb_"} type={"button"} role={"checkbox"} aria-checked={"mixed"} aria-label={"Tout sélectionner"} data-state={"indeterminate"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-primary bg-primary text-primary-foreground"} tabIndex={0}>
                                      <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} style={{ "opacity": "1", "transform": "none" } as CSSProperties}>
                                        <title>
                                          {"Sélection partielle"}
                                        </title>
                                        <path d={"M6 12h12"} pathLength={"1"} strokeDashoffset={"0"} strokeDasharray={"1 1"} />
                                      </svg>
                                    </button>
                                  </label>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "36px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <button type={"button"} className={"flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"}>
                                    <span className={"truncate"}>
                                      <span className={"platform-employee-heading inline-flex w-full items-center gap-1.5"}>
                                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={"shrink-0"} aria-hidden={"true"}>
                                          <path d={"M11.995 13.5663L11 13.5C10.6446 13.5097 10.3134 13.5226 10.0008 13.5379C6.3 13.7193 3.28417 16.8058 3 20.5002"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />
                                          <circle cx={"11"} cy={"6.5"} r={"4"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />
                                          <path d={"M17.8979 15.0055L18.5578 16.2475C18.6478 16.4204 18.8878 16.5862 19.0902 16.618L20.2863 16.805C21.0513 16.925 21.2312 17.4472 20.6801 17.9624L19.7502 18.8374C19.5927 18.9856 19.5064 19.2715 19.5552 19.4761L19.8214 20.5594C20.0314 21.4168 19.5477 21.7485 18.7415 21.3004L17.6204 20.6758C17.4179 20.5629 17.0842 20.5629 16.878 20.6758L15.7569 21.3004C14.9544 21.7485 14.467 21.4133 14.677 20.5594L14.9432 19.4761C14.9919 19.2715 14.9057 18.9856 14.7482 18.8374L13.8183 17.9624C13.2709 17.4472 13.4471 16.925 14.212 16.805L15.4081 16.618C15.6069 16.5862 15.8468 16.4204 15.9368 16.2475L16.5968 15.0055C16.9567 14.3315 17.5417 14.3315 17.8979 15.0055Z"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"1.5"} />
                                        </svg>
                                        {"Client"}
                                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"16"} height={"16"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={"ml-auto shrink-0"} aria-hidden={"true"}>
                                          <use href={"/icones/accueil.svg#i-a23876"} />
                                        </svg>
                                      </span>
                                    </span>
                                    <span aria-hidden={"true"} className={"inline-flex shrink-0"} style={{ "opacity": "0.35", "transform": "none" } as CSSProperties}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-up h-3.5 w-3.5"} aria-hidden={"true"}>
                                        <path d={"m18 15-6-6-6 6"} />
                                      </svg>
                                    </span>
                                  </button>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "36px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <button type={"button"} className={"flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"}>
                                    <span className={"truncate"}>
                                      <span className={"inline-flex items-center gap-1.5"}>
                                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={"shrink-0"} aria-hidden={"true"}>
                                          <use href={"/icones/accueil.svg#i-376626"} />
                                        </svg>
                                        {"Pièce"}
                                      </span>
                                    </span>
                                    <span aria-hidden={"true"} className={"inline-flex shrink-0"} style={{ "opacity": "0.35", "transform": "none" } as CSSProperties}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-up h-3.5 w-3.5"} aria-hidden={"true"}>
                                        <path d={"m18 15-6-6-6 6"} />
                                      </svg>
                                    </span>
                                  </button>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "36px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <button type={"button"} className={"flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"}>
                                    <span className={"truncate"}>
                                      <span className={"inline-flex items-center gap-1.5"}>
                                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={"shrink-0"} aria-hidden={"true"}>
                                          <use href={"/icones/accueil.svg#i-c79dbc"} />
                                        </svg>
                                        {"Montant"}
                                      </span>
                                    </span>
                                    <span aria-hidden={"true"} className={"inline-flex shrink-0"} style={{ "opacity": "0.35", "transform": "none" } as CSSProperties}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-up h-3.5 w-3.5"} aria-hidden={"true"}>
                                        <path d={"m18 15-6-6-6 6"} />
                                      </svg>
                                    </span>
                                  </button>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "36px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <button type={"button"} className={"flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"}>
                                    <span className={"truncate"}>
                                      <span className={"inline-flex items-center gap-1.5"}>
                                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"14"} height={"14"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={"shrink-0"} aria-hidden={"true"}>
                                          <use href={"/icones/accueil.svg#i-f15cdc"} />
                                        </svg>
                                        {"Reste dû"}
                                      </span>
                                    </span>
                                    <span aria-hidden={"true"} className={"inline-flex shrink-0"} style={{ "opacity": "0.35", "transform": "none" } as CSSProperties}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-up h-3.5 w-3.5"} aria-hidden={"true"}>
                                        <path d={"m18 15-6-6-6 6"} />
                                      </svg>
                                    </span>
                                  </button>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "36px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <span className={"min-w-0 flex-1 truncate px-4 text-left"}>
                                    <span className={"inline-flex items-center gap-1.5"}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-circle-dashed-outline shrink-0"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                        <use href={"/icones/accueil.svg#circle-dashed-outline"} />
                                      </svg>
                                      {"Statut"}
                                    </span>
                                  </span>
                                </div>
                              </th>
                              <th aria-hidden={"true"} className={"sticky top-0 z-10 border-border border-b bg-muted"} />
                            </tr>
                          </thead>
                          <tbody>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_0_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_0_"} type={"button"} role={"checkbox"} aria-checked={"false"} aria-label={"Sélectionner la ligne 1"} data-state={"unchecked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-muted-foreground/50 bg-background hover:border-muted-foreground"} tabIndex={0} />
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-ab.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Adam Benali"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Facture · J+7"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"6 200 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"4 580 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_1_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_1_"} type={"button"} role={"checkbox"} aria-checked={"false"} aria-label={"Sélectionner la ligne 2"} data-state={"unchecked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-muted-foreground/50 bg-background hover:border-muted-foreground"} tabIndex={0} />
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-am.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Alice Morel"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Devis · J+3"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"7 900 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"6 310 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"true"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_2_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_2_"} type={"button"} role={"checkbox"} aria-checked={"true"} aria-label={"Sélectionner la ligne 3"} data-state={"checked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-primary bg-primary text-primary-foreground"} tabIndex={0}>
                                      <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} style={{ "opacity": "1", "transform": "none" } as CSSProperties}>
                                        <title>
                                          {"Sélectionnée"}
                                        </title>
                                        <path d={"M5 13l4 4L19 7"} pathLength={"1"} strokeDashoffset={"0"} strokeDasharray={"1 1"} />
                                      </svg>
                                    </button>
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-ar.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Anne-Marie Roux"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Facture · J+21"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"5 450 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"4 070 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status is-warning "}>
                                  <i />
                                  {"Payée en partie"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"true"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_5_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_5_"} type={"button"} role={"checkbox"} aria-checked={"true"} aria-label={"Sélectionner la ligne 4"} data-state={"checked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-primary bg-primary text-primary-foreground"} tabIndex={0}>
                                      <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} style={{ "opacity": "1", "transform": "none" } as CSSProperties}>
                                        <title>
                                          {"Sélectionnée"}
                                        </title>
                                        <path d={"M5 13l4 4L19 7"} pathLength={"1"} strokeDashoffset={"0"} strokeDasharray={"1 1"} />
                                      </svg>
                                    </button>
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-fe.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Fanny Estève"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Facture · J+3"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"4 800 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"3 620 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status is-warning "}>
                                  <i />
                                  {"Litige ouvert"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_8_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_8_"} type={"button"} role={"checkbox"} aria-checked={"false"} aria-label={"Sélectionner la ligne 5"} data-state={"unchecked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-muted-foreground/50 bg-background hover:border-muted-foreground"} tabIndex={0} />
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-gm.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Gabriel Meyer"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Devis · J+7"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"5 100 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"3 860 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_9_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_9_"} type={"button"} role={"checkbox"} aria-checked={"false"} aria-label={"Sélectionner la ligne 6"} data-state={"unchecked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-muted-foreground/50 bg-background hover:border-muted-foreground"} tabIndex={0} />
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-mm.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Maya Martin"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Devis · J+3"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"6 600 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"4 860 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_a_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_a_"} type={"button"} role={"checkbox"} aria-checked={"false"} aria-label={"Sélectionner la ligne 7"} data-state={"unchecked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-muted-foreground/50 bg-background hover:border-muted-foreground"} tabIndex={0} />
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-pg.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Paul Girard"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Facture · J+7"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"6 200 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"4 580 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "36px" } as CSSProperties}>
                              <td className={"text-center"}>
                                <div className={"flex items-center justify-center"}>
                                  <label htmlFor={"_r_b_"} className={"inline-flex gap-3 items-center cursor-pointer"}>
                                    <button id={"_r_b_"} type={"button"} role={"checkbox"} aria-checked={"false"} aria-label={"Sélectionner la ligne 8"} data-state={"unchecked"} className={"inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-muted-foreground/50 bg-background hover:border-muted-foreground"} tabIndex={0} />
                                  </label>
                                </div>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-rl.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Rémi Lambert"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Facture · J+3"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"5 800 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"tabular-nums"}>
                                  {"4 350 €"}
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className={"platform-agent platform-payroll-review"}>
                      <div className={"pointer-events-none absolute inset-0"} aria-hidden={"true"}>
                        <RubanFibre variante="droit" />
                      </div>
                      <div className={"platform-review-copy"}>
                        <div className={"platform-agent-label"}>
                          <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                            <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                          </svg>
                          {" Résumé de l'IA"}
                        </div>
                        <p>
                          {"2 relances demandent un regard. Anne-Marie a réglé une partie de sa facture, et Fanny a ouvert un litige il y a 2 jours."}
                        </p>
                      </div>
                      <div className={"platform-actions"}>
                        <button type={"button"} aria-expanded={"false"}>
                          {"Voir les 2 cas"}
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                            <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                          </svg>
                        </button>
                        <button type={"button"} className={"is-primary platform-approve"} disabled={true}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-circle-bold"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                            <use href={"/icones/accueil.svg#check-circle-bold"} />
                          </svg>
                          {"Valider les relances"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </Reduit>
            </article>
            <span id={"platform-onboarding"} className={"platform-scroll-anchor"} />
            <article data-platform-panel={"true"} data-gutter-guide={"bottom"} className={"platform-panel"} style={{ "zIndex": "2" } as CSSProperties}>
              <div className={"platform-panel-copy"} data-gutter-guide={"top"}>
                <p>
                  {"Les factures fournisseurs entrent en comptabilité "}
                  <mark className={"platform-va"}>
                    {"sans rien recopier"}
                  </mark>
                  {". Les agents les lisent, les rapprochent de la commande et préparent l'écriture."}
                </p>
              </div>
              <Reduit ecran={971} marges={0} tablette>
              <div className={"platform-illustration"} data-gutter-guide={"top"}>
                <div className={"platform-glass"}>
                  <div className={"platform-onboarding"}>
                    <div className={"platform-app"}>
                      <div className={"sx-onboarding-checklist w-full"}>
                        <div className={"w-full"}>
                          <div className={"w-full rounded-lg bg-white p-4 text-[#202020]"}>
                            <div className={"mr-2 mb-4 flex flex-col justify-between sm:flex-row sm:items-center"}>
                              <h3 className={"ml-2 flex items-center gap-2 text-balance font-semibold text-foreground"}>
                                <span className={"relative inline-flex size-[22px] shrink-0 items-center justify-center text-[#3b82f6]"} aria-hidden={"true"}>
                                  <svg className={"absolute inset-0 size-[22px]"} viewBox={"0 0 22 22"} fill={"none"}>
                                    <circle cx={"11"} cy={"11"} r={"10.25"} stroke={"currentColor"} strokeWidth={"1.5"} strokeDasharray={"4.8 2.36"} />
                                  </svg>
                                  <span className={"inline-flex size-[15px] items-center justify-center rounded-full bg-[#3b82f6] text-white"}>
                                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-user-bold"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                                      <use href={"/icones/accueil.svg#user-bold"} />
                                    </svg>
                                  </span>
                                </span>
                                {"Facture Papeteries Dumas"}
                              </h3>
                              <div className={"mt-2 flex items-center justify-end sm:mt-0"}>
                                <svg className={"-rotate-90"} height={"14"} viewBox={"0 0 14 14"} width={"14"}>
                                  <circle className={"stroke-muted"} cx={"7"} cy={"7"} fill={"none"} pathLength={"100"} r={"6"} strokeWidth={"2"} />
                                  <circle className={"stroke-primary"} cx={"7"} cy={"7"} fill={"none"} pathLength={"100"} r={"6"} strokeDasharray={"100"} strokeLinecap={"round"} strokeWidth={"2"} style={{ "strokeDashoffset": "66.66666666666667" } as CSSProperties} />
                                </svg>
                                <div className={"mr-3 ml-1.5 text-muted-foreground text-sm"}>
                                  <span className={"font-medium text-foreground"}>
                                    {"2"}
                                  </span>
                                  {" / "}
                                  <span className={"font-medium text-foreground"}>
                                    {"6"}
                                  </span>
                                  {" étapes faites"}
                                </div>
                                <button className={"inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground size-6"} type={"button"} id={"radix-_R_3iqahdavb_"} aria-haspopup={"menu"} aria-expanded={"false"} data-state={"closed"}>
                                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"tabler-icon tabler-icon-dots size-4 shrink-0"} aria-hidden={"true"}>
                                    <path d={"M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                                    <path d={"M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                                    <path d={"M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                                  </svg>
                                  <span className={"sr-only"}>
                                    {"Options"}
                                  </span>
                                </button>
                              </div>
                            </div>
                            <div className={"flex flex-col rounded-lg border border-[#e5e5e5]"}>
                              <div className={"group"}>
                                <div className={"block w-full text-left"}>
                                  <div className={"relative overflow-hidden rounded-lg transition-colors"}>
                                    <div className={"relative flex items-center justify-between gap-3 py-3 pr-2 pl-4"}>
                                      <div className={"flex w-full gap-3"}>
                                        <div className={"shrink-0"}>
                                          <span aria-hidden={"true"} className={"mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-[#262626] bg-[#262626] text-white"}>
                                            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                                              <path d={"m5 12 4 4L19 6"} />
                                            </svg>
                                          </span>
                                        </div>
                                        <div className={"mt-0.5 grow"}>
                                          <h4 className={"font-semibold text-primary"}>
                                            {"Lire la facture reçue"}
                                          </h4>
                                          <div data-state={"closed"}>
                                            <div data-state={"closed"} id={"radix-_R_2kcqahdavb_"} hidden />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"group border-border border-t"}>
                                <div className={"block w-full text-left"}>
                                  <div className={"relative overflow-hidden rounded-lg transition-colors"}>
                                    <div className={"relative flex items-center justify-between gap-3 py-3 pr-2 pl-4"}>
                                      <div className={"flex w-full gap-3"}>
                                        <div className={"shrink-0"}>
                                          <span aria-hidden={"true"} className={"mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-[#262626] bg-[#262626] text-white"}>
                                            <svg width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"3"} strokeLinecap={"round"} strokeLinejoin={"round"}>
                                              <path d={"m5 12 4 4L19 6"} />
                                            </svg>
                                          </span>
                                        </div>
                                        <div className={"mt-0.5 grow"}>
                                          <h4 className={"font-semibold text-primary"}>
                                            {"Rapprocher la commande"}
                                          </h4>
                                          <div data-state={"closed"}>
                                            <div data-state={"closed"} id={"radix-_R_2kkqahdavb_"} hidden />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"group rounded-lg"}>
                                <div className={"block w-full text-left rounded-lg"}>
                                  <div className={"relative overflow-hidden rounded-lg transition-colors onboarding-verification-panel mx-4 border border-transparent"}>
                                    <div className={"pointer-events-none absolute inset-0"} aria-hidden={"true"}>
                                      <RubanFibre variante="droit" />
                                    </div>
                                    <div className={"relative flex items-center justify-between gap-3 py-3 pr-2 pl-4"}>
                                      <div className={"flex w-full gap-3"}>
                                        <div className={"shrink-0"}>
                                          <span aria-hidden={"true"} className={"mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-dashed border-[#737373]/50 bg-white"} />
                                        </div>
                                        <div className={"mt-0.5 grow"}>
                                          <h4 className={"font-semibold text-foreground"}>
                                            {"Contrôler le fournisseur"}
                                          </h4>
                                          <div data-state={"open"}>
                                            <div data-state={"open"} id={"radix-_R_2ksqahdavb_"}>
                                              <p className={"mt-2 text-pretty text-muted-foreground text-sm sm:max-w-64 md:max-w-xs"}>
                                                {"L'agent a rapproché la facture de sa commande. Relisez les champs extraits, puis confirmez le contrôle."}
                                              </p>
                                              <button className={"inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 rounded-md px-3 mt-3 gap-2"}>
                                                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-circle-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                                  <use href={"/icones/accueil.svg#check-circle-bold"} />
                                                </svg>
                                                {"Confirmer le contrôle"}
                                              </button>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"group"}>
                                <div className={"block w-full text-left"}>
                                  <div className={"relative overflow-hidden rounded-lg transition-colors"}>
                                    <div className={"relative flex items-center justify-between gap-3 py-3 pr-2 pl-4"}>
                                      <div className={"flex w-full gap-3"}>
                                        <div className={"shrink-0"}>
                                          <span aria-hidden={"true"} className={"mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-dashed border-[#737373]/50 bg-white"} />
                                        </div>
                                        <div className={"mt-0.5 grow"}>
                                          <h4 className={"font-semibold text-foreground"}>
                                            {"Préparer l'écriture"}
                                          </h4>
                                          <div data-state={"closed"}>
                                            <div data-state={"closed"} id={"radix-_R_2l4qahdavb_"} hidden />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"group border-border border-t"}>
                                <div className={"block w-full text-left"}>
                                  <div className={"relative overflow-hidden rounded-lg transition-colors"}>
                                    <div className={"relative flex items-center justify-between gap-3 py-3 pr-2 pl-4"}>
                                      <div className={"flex w-full gap-3"}>
                                        <div className={"shrink-0"}>
                                          <span aria-hidden={"true"} className={"mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-dashed border-[#737373]/50 bg-white"} />
                                        </div>
                                        <div className={"mt-0.5 grow"}>
                                          <h4 className={"font-semibold text-foreground"}>
                                            {"Classer la pièce"}
                                          </h4>
                                          <div data-state={"closed"}>
                                            <div data-state={"closed"} id={"radix-_R_2lcqahdavb_"} hidden />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"group border-border border-t"}>
                                <div className={"block w-full text-left"}>
                                  <div className={"relative overflow-hidden rounded-lg transition-colors"}>
                                    <div className={"relative flex items-center justify-between gap-3 py-3 pr-2 pl-4"}>
                                      <div className={"flex w-full gap-3"}>
                                        <div className={"shrink-0"}>
                                          <span aria-hidden={"true"} className={"mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-dashed border-[#737373]/50 bg-white"} />
                                        </div>
                                        <div className={"mt-0.5 grow"}>
                                          <h4 className={"font-semibold text-foreground"}>
                                            {"Planifier le paiement"}
                                          </h4>
                                          <div data-state={"closed"}>
                                            <div data-state={"closed"} id={"radix-_R_2lkqahdavb_"} hidden />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={"platform-agent platform-passport"}>
                      <div className={"platform-passport-content"}>
                        <div className={"platform-passport-details"}>
                          <div className={"platform-agent-label"}>
                            <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                              <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                            </svg>
                            {" Extrait de la facture"}
                          </div>
                          <p>
                            {"Contrôlé avec la commande. Les montants correspondent."}
                          </p>
                          <dl>
                            <div>
                              <dt>
                                {"Fournisseur"}
                              </dt>
                              <dd>
                                {"Papeteries Dumas"}
                              </dd>
                            </div>
                            <div>
                              <dt>
                                {"Date de facture"}
                              </dt>
                              <dd>
                                {"12 nov. 2026"}
                              </dd>
                            </div>
                            <div>
                              <dt>
                                {"Commande"}
                              </dt>
                              <dd>
                                {"BC-0418"}
                              </dd>
                            </div>
                            <div>
                              <dt>
                                {"Échéance"}
                              </dt>
                              <dd>
                                {"12 déc. 2026"}
                              </dd>
                            </div>
                            <div>
                              <dt>
                                {"Confiance"}
                              </dt>
                              <dd>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Élevée"}
                                </span>
                              </dd>
                            </div>
                          </dl>
                        </div>
                        <button className={"platform-text-button"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-circle-bold"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                            <use href={"/icones/accueil.svg#check-circle-bold"} />
                          </svg>
                          {"Confirmer le contrôle"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </Reduit>
            </article>
            <span id={"platform-time-off"} className={"platform-scroll-anchor"} />
            <article data-platform-panel={"true"} data-gutter-guide={"bottom"} className={"platform-panel"} style={{ "zIndex": "3" } as CSSProperties}>
              <div className={"platform-panel-copy"} data-gutter-guide={"top"}>
                <p>
                  {"Les demandes arrivent par mail ou par WhatsApp et sont rapprochées de l'historique du client et de l'agenda de l'équipe. Vous "}
                  <mark className={"platform-va"}>
                    {"validez la réponse avec tout le contexte sous les yeux"}
                  </mark>
                  {"."}
                </p>
              </div>
              <Reduit ecran={971} marges={0} tablette>
              <div className={"platform-illustration"} data-gutter-guide={"top"}>
                <div className={"platform-glass"}>
                  <div className={"platform-app"}>
                    <div className={"platform-panel-header"}>
                      <div className={"flex items-center gap-2"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-widget-2-bold shrink-0 text-[#0a55ff]"} style={{ "width": "20px", "height": "20px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#widget-2-bold"} />
                        </svg>
                        <div>
                          <strong>
                            {"Demande client"}
                          </strong>
                        </div>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-info-circle-outline shrink-0 text-[#b8b8b8]"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#info-circle-outline"} />
                        </svg>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <span className={"platform-requester"}>
                          <span data-slot={"avatar"} className={"platform-requester-avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-mm.svg"} alt={""} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"MM"}
                            </span>
                          </span>
                          <span>
                            {"Maya Martin"}
                          </span>
                        </span>
                      </div>
                      <div className={"platform-payroll-tools"}>
                        <button type={"button"} className={"platform-ask-ai"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={""}>
                            <use href={"/icones/accueil.svg#i-3fba3a"} />
                          </svg>
                          {"Demander à l'IA"}
                        </button>
                      </div>
                    </div>
                    <div className={"platform-agent platform-payroll-review platform-shared-review platform-leave-summary"}>
                      <div className={"pointer-events-none absolute inset-0"} aria-hidden={"true"}>
                        <RubanFibre variante="droit" />
                      </div>
                      <div className={"platform-shared-review-content"}>
                        <div className={"platform-agent-label"}>
                          <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                            <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                          </svg>
                          {" Résumé de l'IA"}
                        </div>
                        <div className={"platform-leave-note"}>
                          <p>
                            {"Rendez-vous de mardi à jeudi : l'agenda de Maya est libre, et 3 personnes sur 4 restent disponibles."}
                          </p>
                          <div className={"platform-tags"}>
                            <span className={"platform-status  "}>
                              <i />
                              {"Réponse rédigée"}
                            </span>
                            <span className={"platform-status  "}>
                              <i />
                              {"Agenda vérifié"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={"platform-calendar"}>
                      <div />
                      <div>
                        {"Lun"}
                      </div>
                      <div>
                        {"Mar"}
                      </div>
                      <div>
                        {"Mer"}
                      </div>
                      <div>
                        {"Jeu"}
                      </div>
                      <div>
                        {"Ven"}
                      </div>
                      <div className={"platform-calendar-row"}>
                        <strong className={"platform-calendar-person"}>
                          <span data-slot={"avatar"} className={"platform-requester-avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-ab.svg"} alt={""} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"A"}
                            </span>
                          </span>
                          {"Adam"}
                        </strong>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                      </div>
                      <div className={"platform-calendar-row"}>
                        <strong className={"platform-calendar-person"}>
                          <span data-slot={"avatar"} className={"platform-requester-avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-am.svg"} alt={""} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"A"}
                            </span>
                          </span>
                          {"Alice"}
                        </strong>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                      </div>
                      <div className={"platform-calendar-row"}>
                        <strong className={"platform-calendar-person"}>
                          <span data-slot={"avatar"} className={"platform-requester-avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-mm.svg"} alt={""} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"M"}
                            </span>
                          </span>
                          {"Maya"}
                        </strong>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span className={"platform-leave-span"} style={{ "gridColumn": "span 3" } as CSSProperties}>
                          <span className={"platform-leave-bar"}>
                            {"Rendez-vous · 3 jours"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                      </div>
                      <div className={"platform-calendar-row"}>
                        <strong className={"platform-calendar-person"}>
                          <span data-slot={"avatar"} className={"platform-requester-avatar"}>
                            <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-pg.svg"} alt={""} />
                            <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                              {"P"}
                            </span>
                          </span>
                          {"Paul"}
                        </strong>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                        <span>
                          <span className={"platform-available"}>
                            <i aria-hidden={"true"} />
                            {"Libre"}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className={"platform-actions platform-decision"} aria-live={"polite"}>
                      <button className={"platform-suggest"}>
                        <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                          <defs>
                            <linearGradient id={"_R_maehdavb_"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
                              <stop offset={"0"} stopColor={"#2D00F7"} />
                              <stop offset={"0.2"} stopColor={"#F4001D"} />
                              <stop offset={"0.4"} stopColor={"#F21A00"} />
                              <stop offset={"0.6"} stopColor={"#DD3700"} />
                              <stop offset={"0.8"} stopColor={"#F06A00"} />
                              <stop offset={"1"} stopColor={"#F28900"} />
                            </linearGradient>
                          </defs>
                          <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"url(#_R_maehdavb_)"} />
                        </svg>
                        {"Proposer d'autres dates"}
                      </button>
                      <button className={"is-primary platform-approve"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-circle-bold"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#check-circle-bold"} />
                        </svg>
                        {"Valider la réponse"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              </Reduit>
            </article>
            <span id={"platform-compliance"} className={"platform-scroll-anchor"} />
            <article data-platform-panel={"true"} data-gutter-guide={"bottom"} className={"platform-panel"} style={{ "zIndex": "4" } as CSSProperties}>
              <div className={"platform-panel-copy"} data-gutter-guide={"top"}>
                <p>
                  {"Chaque paiement est comparé à la fiche du fournisseur et aux paiements passés avant de partir. Un RIB modifié ou une facture en double "}
                  <mark className={"platform-va"}>
                    {"attend votre accord"}
                  </mark>
                  {"."}
                </p>
              </div>
              <Reduit ecran={971} marges={0} tablette>
              <div className={"platform-illustration"} data-gutter-guide={"top"}>
                <div className={"platform-glass"}>
                  <div className={"platform-app"}>
                    <div className={"platform-panel-header"}>
                      <div className={"flex items-center gap-2"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-shield-check-bold shrink-0 text-[#0a55ff]"} style={{ "width": "20px", "height": "20px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#shield-check-bold"} />
                        </svg>
                        <div>
                          <strong>
                            {"Paiements à venir"}
                          </strong>
                        </div>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-info-circle-outline shrink-0 text-[#b8b8b8]"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#info-circle-outline"} />
                        </svg>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <span className={"platform-header-pill"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-history-outline"} style={{ "width": "13px", "height": "13px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                            <use href={"/icones/accueil.svg#history-outline"} />
                          </svg>
                          {"Contrôles actifs"}
                        </span>
                      </div>
                      <div className={"platform-payroll-tools"}>
                        <div role={"group"} data-slot={"avatar-group"} data-size={"xs"} className={"platform-header-avatars"} aria-label={"4 collaborateurs"}>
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
                              {" collaborateur de plus"}
                            </span>
                          </span>
                        </div>
                        <button type={"button"} aria-label={"Partager"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-square-share-line-outline"} style={{ "width": "17px", "height": "17px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#square-share-line-outline"} />
                          </svg>
                          {"Partager"}
                        </button>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <button type={"button"} aria-label={"Discussion"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-dialog-2-outline"} style={{ "width": "18px", "height": "18px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#dialog-2-outline"} />
                          </svg>
                        </button>
                        <button type={"button"} aria-label={"Aide"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-question-circle-outline"} style={{ "width": "18px", "height": "18px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#question-circle-outline"} />
                          </svg>
                        </button>
                        <button type={"button"} aria-label={"Plus d'options"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={""}>
                            <use href={"/icones/accueil.svg#i-94a921"} />
                          </svg>
                        </button>
                        <span className={"platform-tool-divider"} aria-hidden={"true"} />
                        <button type={"button"} className={"platform-ask-ai"}>
                          <svg xmlns={"http://www.w3.org/2000/svg"} width={"17"} height={"17"} viewBox={"0 0 24 24"} fill={"none"} color={"currentColor"} className={""}>
                            <use href={"/icones/accueil.svg#i-3fba3a"} />
                          </svg>
                          {"Demander à l'IA"}
                        </button>
                      </div>
                    </div>
                    <div className={"platform-payroll-filters"}>
                      <span className={"platform-payroll-filter"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-widget-2-bold text-[#3b82f6]"} aria-hidden={"true"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#widget-2-bold"} />
                        </svg>
                        {"Toutes les sociétés"}
                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down"} aria-hidden={"true"}>
                          <path d={"m6 9 6 6 6-6"} />
                        </svg>
                      </span>
                      <span className={"platform-payroll-filter"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-outline text-[#8c8c8c]"} aria-hidden={"true"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#calendar-outline"} />
                        </svg>
                        {"30 prochains jours"}
                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down"} aria-hidden={"true"}>
                          <path d={"m6 9 6 6 6-6"} />
                        </svg>
                      </span>
                      <span className={"platform-payroll-filter"}>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-tuning-2-bold text-[#8c8c8c]"} aria-hidden={"true"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                          <use href={"/icones/accueil.svg#tuning-2-bold"} />
                        </svg>
                        {"Affichage"}
                        <svg xmlns={"http://www.w3.org/2000/svg"} width={"12"} height={"12"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-chevron-down"} aria-hidden={"true"}>
                          <path d={"m6 9 6 6 6-6"} />
                        </svg>
                      </span>
                    </div>
                    <div className={"w-full overflow-hidden border-border bg-background text-sm platform-data-table border-0"}>
                      <div className={"overflow-auto"} style={{ "height": "265px" } as CSSProperties}>
                        <table className={"border-collapse"} style={{ "tableLayout": "fixed", "minWidth": "max(100%, 256px)" } as CSSProperties}>
                          <colgroup>
                            <col style={{ "width": "40%" } as CSSProperties} />
                            <col style={{ "width": "22%" } as CSSProperties} />
                            <col style={{ "width": "17%" } as CSSProperties} />
                            <col />
                            <col />
                          </colgroup>
                          <thead>
                            <tr style={{ "height": "44px" } as CSSProperties}>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "44px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <span className={"min-w-0 flex-1 truncate px-4 text-left"}>
                                    <span className={"inline-flex items-center gap-1.5"}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-document-text-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                        <use href={"/icones/accueil.svg#document-text-outline"} />
                                      </svg>
                                      {"Facture"}
                                    </span>
                                  </span>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "44px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <span className={"min-w-0 flex-1 truncate px-4 text-left"}>
                                    <span className={"inline-flex items-center gap-1.5"}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-buildings-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                        <use href={"/icones/accueil.svg#buildings-outline"} />
                                      </svg>
                                      {"Nature"}
                                    </span>
                                  </span>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "44px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <span className={"min-w-0 flex-1 truncate px-4 text-left"}>
                                    <span className={"inline-flex items-center gap-1.5"}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-user-rounded-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                        <use href={"/icones/accueil.svg#user-rounded-outline"} />
                                      </svg>
                                      {"Valideur"}
                                    </span>
                                  </span>
                                </div>
                              </th>
                              <th className={"group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"}>
                                <div className={"flex h-full items-center justify-start"} style={{ "height": "44px", "opacity": "1", "transform": "none" } as CSSProperties}>
                                  <span className={"min-w-0 flex-1 truncate px-4 text-left"}>
                                    <span className={"inline-flex items-center gap-1.5"}>
                                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-circle-dashed-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                                        <use href={"/icones/accueil.svg#circle-dashed-outline"} />
                                      </svg>
                                      {"Statut"}
                                    </span>
                                  </span>
                                </div>
                              </th>
                              <th aria-hidden={"true"} className={"sticky top-0 z-10 border-border border-b bg-muted"} />
                            </tr>
                          </thead>
                          <tbody>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "44px" } as CSSProperties}>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2.5"}>
                                  <span className={"platform-date"}>
                                    <small>
                                      {"DÉC"}
                                    </small>
                                    {"07"}
                                  </span>
                                  <span className={"truncate"}>
                                    {"Loyer · SCI des Quais"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Charge fixe"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-am.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Alice"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête à payer"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "44px" } as CSSProperties}>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2.5"}>
                                  <span className={"platform-date"}>
                                    <small>
                                      {"DÉC"}
                                    </small>
                                    {"07"}
                                  </span>
                                  <span className={"truncate"}>
                                    {"Fournitures · Papeteries Dumas"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Achats"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-ab.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Adam"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  "}>
                                  <i />
                                  {"Prête à payer"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "44px" } as CSSProperties}>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2.5"}>
                                  <span className={"platform-date"}>
                                    <small>
                                      {"DÉC"}
                                    </small>
                                    {"15"}
                                  </span>
                                  <span className={"truncate"}>
                                    {"Véhicules · Loca Pro"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Location"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-pg.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Paul"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  is-muted"}>
                                  <i />
                                  {"À valider"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "44px" } as CSSProperties}>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2.5"}>
                                  <span className={"platform-date"}>
                                    <small>
                                      {"DÉC"}
                                    </small>
                                    {"20"}
                                  </span>
                                  <span className={"truncate"}>
                                    {"Assurance · Axelia"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Charge fixe"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-rl.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Rémi"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status  is-muted"}>
                                  <i />
                                  {"À valider"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                            <tr data-selected={"false"} className={"border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"} style={{ "height": "44px" } as CSSProperties}>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2.5"}>
                                  <span className={"platform-date"}>
                                    <small>
                                      {"DÉC"}
                                    </small>
                                    {"31"}
                                  </span>
                                  <span className={"truncate"}>
                                    {"Entretien · Net Service"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                {"Charge fixe"}
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"flex items-center gap-2"}>
                                  <img alt={""} loading={"lazy"} width={"24"} height={"24"} decoding={"async"} data-nimg={"1"} className={"platform-avatar object-cover object-top"} src={"/accueil-sx/avatar-mm.svg"} style={{ "color": "transparent" } as CSSProperties} />
                                  <span className={"truncate"}>
                                    {"Maya"}
                                  </span>
                                </span>
                              </td>
                              <td className={"truncate px-4 text-foreground text-left"}>
                                <span className={"platform-status is-warning "}>
                                  <i />
                                  {"2 pièces manquantes"}
                                </span>
                              </td>
                              <td aria-hidden={"true"} />
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className={"platform-agent platform-payroll-review platform-shared-review "}>
                      <div className={"pointer-events-none absolute inset-0"} aria-hidden={"true"}>
                        <RubanFibre variante="droit" />
                      </div>
                      <div className={"platform-shared-review-content"}>
                        <div className={"platform-agent-label"}>
                          <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                            <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                          </svg>
                          {" RIB modifié détecté"}
                        </div>
                        <div className={"platform-agent-note"}>
                          <p>
                            {"Le RIB de la facture Loca Pro diffère de celui de la fiche. En 12 mois, aucun paiement vers ce compte : "}
                            <strong>
                              {"2 140 € suspendus."}
                            </strong>
                          </p>
                          <div className={"platform-tags"}>
                            <span className={"platform-status  "}>
                              <i />
                              {"Contrôles actifs"}
                            </span>
                            <span className={"platform-status  "}>
                              <i />
                              {"12 mois comparés"}
                            </span>
                          </div>
                        </div>
                        <div className={"platform-actions"}>
                          <button type={"button"} aria-expanded={"false"}>
                            {"Voir le détail"}
                            <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                              <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                            </svg>
                          </button>
                          <button type={"button"} className={"is-primary platform-approve"}>
                            <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-check-circle-bold"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                              <use href={"/icones/accueil.svg#check-circle-bold"} />
                            </svg>
                            {"Vérifier le RIB"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </Reduit>
            </article>
            <span id={"platform-insights"} className={"platform-scroll-anchor"} />
            <article data-platform-panel={"true"} data-gutter-guide={"bottom"} className={"platform-panel"} style={{ "zIndex": "5" } as CSSProperties}>
              <div className={"platform-panel-copy"} data-gutter-guide={"top"}>
                <p>
                  {"Posez vos questions sur la trésorerie, les ventes ou les marges en langage courant. Chaque réponse "}
                  <mark className={"platform-va"}>
                    {"montre les chiffres et le calcul"}
                  </mark>
                  {" sur lesquels elle repose."}
                </p>
              </div>
              <Reduit ecran={971} marges={0} tablette>
              <div className={"platform-illustration"} data-gutter-guide={"top"}>
                <div className={"platform-insights"}>
                  <div className={"platform-question"}>
                    <div className={"platform-question-body"}>
                      <span className={"platform-question-meta"}>
                        <strong>
                          {"Alice"}
                        </strong>
                        {" a demandé à "}
                        <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                          <defs>
                            <linearGradient id={"_R_3aqmhdavb_"} x1={"0"} y1={"0"} x2={"1"} y2={"1"}>
                              <stop offset={"0"} stopColor={"#2D00F7"} />
                              <stop offset={"0.2"} stopColor={"#F4001D"} />
                              <stop offset={"0.4"} stopColor={"#F21A00"} />
                              <stop offset={"0.6"} stopColor={"#DD3700"} />
                              <stop offset={"0.8"} stopColor={"#F06A00"} />
                              <stop offset={"1"} stopColor={"#F28900"} />
                            </linearGradient>
                          </defs>
                          <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"url(#_R_3aqmhdavb_)"} />
                        </svg>
                        {" Omega"}
                        <span aria-hidden={"true"}>
                          {"·"}
                        </span>
                        <time>
                          {"À l'instant"}
                        </time>
                      </span>
                      <p>
                        {"Peut-on payer les charges de novembre sans toucher à la réserve de 532,4 k€ ?"}
                      </p>
                    </div>
                    <span data-slot={"avatar"} className={"platform-requester-avatar"}>
                      <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-am.svg"} alt={""} />
                      <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                        {"A"}
                      </span>
                    </span>
                  </div>
                  <div className={"platform-answer"}>
                    <span className={"platform-answer-avatar"} aria-hidden={"true"}>
                      <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                        <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                      </svg>
                    </span>
                    <div className={"platform-answer-body"}>
                      <span className={"platform-question-meta"}>
                        <strong>
                          {"Omega"}
                        </strong>
                        {" a répondu à "}
                        <strong>
                          {"Alice"}
                        </strong>
                        <span aria-hidden={"true"}>
                          {"·"}
                        </span>
                        <time>
                          {"À l'instant"}
                        </time>
                      </span>
                      <p className={"platform-answer-text"}>
                        {"Oui. Les acomptes reçus, les factures encaissées et les abonnements du mois couvrent les "}
                        <strong>
                          {"68,4 k€ à payer"}
                        </strong>
                        {", et la réserve de 532,4 k€ reste intacte."}
                      </p>
                      <div data-slot={"chart-card"} data-charts={""} className={"relative flex flex-col overflow-hidden font-rounded text-fg-loud antialiased w-full gap-0 rounded-2xl bg-surface-disable p-0.5 shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)] platform-allocation-chart"} role={"group"} aria-label={"Trésorerie de novembre"}>
                        <div className={"flex items-center justify-between gap-20 p-3"}>
                          <div className={"flex min-w-0 flex-1 items-center gap-3"}>
                            <div data-slot={"budget-flow-chart-heading"} className={"flex min-w-0 flex-1 flex-col items-start gap-1.5"}>
                              <p className={"typo-heading-01-semibold -my-0.5 w-full truncate py-0.5 text-fg-loud"}>
                                {"Trésorerie de novembre / "}
                                <span className={"text-fg-soft"}>
                                  {"k€"}
                                </span>
                              </p>
                              <p className={"typo-label-03-medium hug-w -my-0.5 max-w-full truncate py-0.5 text-fg-soft"}>
                                {"Les encaissements du mois, affectés aux paiements à venir"}
                              </p>
                            </div>
                          </div>
                          <button type={"button"} data-slot={"chart-button"} data-variant={"secondary"} className={"relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 typo-label-03-medium whitespace-nowrap outline-none select-none transition-colors duration-200 focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 bg-surface-white text-fg-loud [&_svg]:text-icon-soft shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_#ececec] hover:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] data-[state=open]:bg-[color-mix(in_srgb,var(--surface-white),#000_12%)] rounded-full size-9 p-0 focus-visible:ring-primary-blue-500/40"} aria-label={"Plus d'options"}>
                            <svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} data-slot={"icon"}>
                              <use href={"/icones/accueil.svg#i-9df32f"} />
                            </svg>
                          </button>
                        </div>
                        <div className={"flex flex-wrap items-end gap-6 overflow-hidden rounded-[14px] bg-surface-white p-6 shadow-[0_1px_2px_rgb(40_40_40/0.08),0_0_0_1px_var(--border-soft)]"}>
                          <div className={"flex w-56 shrink-0 flex-col gap-[60px]"}>
                            <div className={"flex flex-col items-start gap-6"}>
                              <div data-slot={"budget-flow-chart-stat"} className={"flex max-w-full flex-col items-start gap-2.5"}>
                                <p className={"typo-label-03-medium hug-w -my-0.5 max-w-full truncate py-0.5 text-fg-normal"}>
                                  {"Affecté"}
                                </p>
                                <span data-count={"68400"} data-kind={"money"} className={"typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud"}>
                                  {"68,40 k€"}
                                </span>
                              </div>
                              <div data-slot={"budget-flow-chart-stat"} className={"flex max-w-full flex-col items-start gap-2.5"}>
                                <p className={"typo-label-03-medium hug-w -my-0.5 max-w-full truncate py-0.5 text-fg-normal"}>
                                  {"Réserve conservée"}
                                </p>
                                <span data-count={"532400"} data-kind={"money"} className={"typo-heading-04-semibold hug-w whitespace-nowrap text-fg-loud"}>
                                  {"532,40 k€"}
                                </span>
                              </div>
                            </div>
                            <div className={"flex flex-col items-start gap-4 py-1"}>
                              <button type={"button"} aria-pressed={"true"} data-slot={"budget-flow-chart-legend-item"} className={"group/legend relative flex max-w-full cursor-pointer items-center gap-1.5 rounded-md outline-none before:absolute before:-inset-x-1.5 before:-inset-y-2 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"}>
                                <span aria-hidden={"true"} data-slot={"chart-legend-dot"} className={"relative inline-block size-3.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-blue-200 [--dot-ring:var(--primary-blue-200)]"}>
                                  <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                    <defs>
                                      <linearGradient id={"chart-legend-dot-_R_16dtamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                        <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                        <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                      </linearGradient>
                                    </defs>
                                    <circle cx={"7"} cy={"7"} r={"6.5"} fill={"none"} stroke={"url(#chart-legend-dot-_R_16dtamhdavb_)"} strokeWidth={"1"} />
                                  </svg>
                                </span>
                                <span className={"typo-label-03-medium hug-w -my-0.5 truncate py-0.5 transition-colors duration-200 text-fg-normal group-hover/legend:text-fg-loud"}>
                                  {"Acomptes reçus"}
                                </span>
                              </button>
                              <button type={"button"} aria-pressed={"true"} data-slot={"budget-flow-chart-legend-item"} className={"group/legend relative flex max-w-full cursor-pointer items-center gap-1.5 rounded-md outline-none before:absolute before:-inset-x-1.5 before:-inset-y-2 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"}>
                                <span aria-hidden={"true"} data-slot={"chart-legend-dot"} className={"relative inline-block size-3.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-orange-200 [--dot-ring:var(--primary-orange-300)]"}>
                                  <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                    <defs>
                                      <linearGradient id={"chart-legend-dot-_R_1adtamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                        <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                        <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                      </linearGradient>
                                    </defs>
                                    <circle cx={"7"} cy={"7"} r={"6.5"} fill={"none"} stroke={"url(#chart-legend-dot-_R_1adtamhdavb_)"} strokeWidth={"1"} />
                                  </svg>
                                </span>
                                <span className={"typo-label-03-medium hug-w -my-0.5 truncate py-0.5 transition-colors duration-200 text-fg-normal group-hover/legend:text-fg-loud"}>
                                  {"Factures encaissées"}
                                </span>
                              </button>
                              <button type={"button"} aria-pressed={"true"} data-slot={"budget-flow-chart-legend-item"} className={"group/legend relative flex max-w-full cursor-pointer items-center gap-1.5 rounded-md outline-none before:absolute before:-inset-x-1.5 before:-inset-y-2 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"}>
                                <span aria-hidden={"true"} data-slot={"chart-legend-dot"} className={"relative inline-block size-3.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-purple-500 [--dot-ring:var(--primary-purple-500)]"}>
                                  <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                    <defs>
                                      <linearGradient id={"chart-legend-dot-_R_1edtamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                        <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                        <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                      </linearGradient>
                                    </defs>
                                    <circle cx={"7"} cy={"7"} r={"6.5"} fill={"none"} stroke={"url(#chart-legend-dot-_R_1edtamhdavb_)"} strokeWidth={"1"} />
                                  </svg>
                                </span>
                                <span className={"typo-label-03-medium hug-w -my-0.5 truncate py-0.5 transition-colors duration-200 text-fg-normal group-hover/legend:text-fg-loud"}>
                                  {"Abonnements"}
                                </span>
                              </button>
                              <button type={"button"} aria-pressed={"true"} data-slot={"budget-flow-chart-legend-item"} className={"group/legend relative flex max-w-full cursor-pointer items-center gap-1.5 rounded-md outline-none before:absolute before:-inset-x-1.5 before:-inset-y-2 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"}>
                                <span aria-hidden={"true"} data-slot={"chart-legend-dot"} className={"relative inline-block size-3.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-yellow-500 [--dot-ring:var(--primary-yellow-500)]"}>
                                  <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                    <defs>
                                      <linearGradient id={"chart-legend-dot-_R_1idtamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                        <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                        <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                      </linearGradient>
                                    </defs>
                                    <circle cx={"7"} cy={"7"} r={"6.5"} fill={"none"} stroke={"url(#chart-legend-dot-_R_1idtamhdavb_)"} strokeWidth={"1"} />
                                  </svg>
                                </span>
                                <span className={"typo-label-03-medium hug-w -my-0.5 truncate py-0.5 transition-colors duration-200 text-fg-normal group-hover/legend:text-fg-loud"}>
                                  {"Loyers"}
                                </span>
                              </button>
                              <button type={"button"} aria-pressed={"true"} data-slot={"budget-flow-chart-legend-item"} className={"group/legend relative flex max-w-full cursor-pointer items-center gap-1.5 rounded-md outline-none before:absolute before:-inset-x-1.5 before:-inset-y-2 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"}>
                                <span aria-hidden={"true"} data-slot={"chart-legend-dot"} className={"relative inline-block size-3.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-orange-500 [--dot-ring:var(--primary-orange-600)]"}>
                                  <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                    <defs>
                                      <linearGradient id={"chart-legend-dot-_R_1mdtamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                        <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                        <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                      </linearGradient>
                                    </defs>
                                    <circle cx={"7"} cy={"7"} r={"6.5"} fill={"none"} stroke={"url(#chart-legend-dot-_R_1mdtamhdavb_)"} strokeWidth={"1"} />
                                  </svg>
                                </span>
                                <span className={"typo-label-03-medium hug-w -my-0.5 truncate py-0.5 transition-colors duration-200 text-fg-normal group-hover/legend:text-fg-loud"}>
                                  {"Fournisseurs"}
                                </span>
                              </button>
                              <button type={"button"} aria-pressed={"true"} data-slot={"budget-flow-chart-legend-item"} className={"group/legend relative flex max-w-full cursor-pointer items-center gap-1.5 rounded-md outline-none before:absolute before:-inset-x-1.5 before:-inset-y-2 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40"}>
                                <span aria-hidden={"true"} data-slot={"chart-legend-dot"} className={"relative inline-block size-3.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-blue-500 [--dot-ring:var(--primary-blue-500)]"}>
                                  <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                    <defs>
                                      <linearGradient id={"chart-legend-dot-_R_1qdtamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                        <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                        <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                      </linearGradient>
                                    </defs>
                                    <circle cx={"7"} cy={"7"} r={"6.5"} fill={"none"} stroke={"url(#chart-legend-dot-_R_1qdtamhdavb_)"} strokeWidth={"1"} />
                                  </svg>
                                </span>
                                <span className={"typo-label-03-medium hug-w -my-0.5 truncate py-0.5 transition-colors duration-200 text-fg-normal group-hover/legend:text-fg-loud"}>
                                  {"Salaires"}
                                </span>
                              </button>
                            </div>
                          </div>
                          <div className={"flex min-w-0 flex-1 basis-[420px]"} style={{ "height": "352px" } as CSSProperties}>
                            <div aria-hidden={"true"} data-side={"from"} className={"relative w-[72px] shrink-0"}>
                              <div className={"pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-100"}>
                                <div data-slot={"budget-flow-chart-bar"} data-bar={"0"} className={"absolute w-15 overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--bar-ring)] left-2.5 pointer-events-auto bg-primary-blue-200 [--bar-ring:var(--primary-blue-200)]"} style={{ "top": "0", "height": "157.193px", "opacity": "1" } as CSSProperties}>
                                  <span data-slot={"budget-flow-chart-badge"} className={"typo-label-03-medium absolute top-2 left-1 w-[52px] rounded bg-surface-loud/24 py-0.5 text-center text-fg-white transition-opacity duration-200 opacity-100"}>
                                    <span data-count={"0.47"} data-kind={"share"}>
                                      {"47 %"}
                                    </span>
                                  </span>
                                  <span aria-hidden={"true"} className={"pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_1.8px_rgb(255_255_255/0.24),inset_0_-1px_1.8px_rgb(0_0_0/0.16)]"} />
                                </div>
                              </div>
                              <div className={"pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-100"}>
                                <div data-slot={"budget-flow-chart-bar"} data-bar={"1"} className={"absolute w-15 overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--bar-ring)] left-2.5 pointer-events-auto bg-primary-orange-200 [--bar-ring:var(--primary-orange-300)]"} style={{ "top": "161.193px", "height": "123.86px", "opacity": "1" } as CSSProperties}>
                                  <span data-slot={"budget-flow-chart-badge"} className={"typo-label-03-medium absolute top-2 left-1 w-[52px] rounded bg-surface-loud/24 py-0.5 text-center text-fg-white transition-opacity duration-200 opacity-100"}>
                                    <span data-count={"0.36"} data-kind={"share"}>
                                      {"36 %"}
                                    </span>
                                  </span>
                                  <span aria-hidden={"true"} className={"pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_1.8px_rgb(255_255_255/0.24),inset_0_-1px_1.8px_rgb(0_0_0/0.16)]"} />
                                </div>
                              </div>
                              <div className={"pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-100"}>
                                <div data-slot={"budget-flow-chart-bar"} data-bar={"2"} className={"absolute w-15 overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--bar-ring)] left-2.5 pointer-events-auto bg-primary-purple-500 [--bar-ring:var(--primary-purple-500)]"} style={{ "top": "289.053px", "height": "62.947px", "opacity": "1" } as CSSProperties}>
                                  <span data-slot={"budget-flow-chart-badge"} className={"typo-label-03-medium absolute top-2 left-1 w-[52px] rounded bg-surface-loud/24 py-0.5 text-center text-fg-white transition-opacity duration-200 opacity-100"}>
                                    <span data-count={"0.17"} data-kind={"share"}>
                                      {"17 %"}
                                    </span>
                                  </span>
                                  <span aria-hidden={"true"} className={"pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_1.8px_rgb(255_255_255/0.24),inset_0_-1px_1.8px_rgb(0_0_0/0.16)]"} />
                                </div>
                              </div>
                            </div>
                            <div data-slot={"budget-flow-chart-plot"} className={"relative min-w-0 flex-1"}>
                              <svg aria-hidden={"true"} className={"absolute inset-0 size-full overflow-visible"}>
                                <defs>
                                  <linearGradient id={"_R_tamhdavb_-band-0"} gradientUnits={"userSpaceOnUse"} x1={"0"} y1={"0"} x2={"436"} y2={"0"}>
                                    <stop offset={"0"} style={{ "stopColor": "var(--primary-purple-50)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--primary-yellow-300)" } as CSSProperties} />
                                  </linearGradient>
                                  <linearGradient id={"_R_tamhdavb_-band-1"} gradientUnits={"userSpaceOnUse"} x1={"0"} y1={"0"} x2={"436"} y2={"0"}>
                                    <stop offset={"0"} style={{ "stopColor": "var(--primary-orange-50)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--primary-orange-300)" } as CSSProperties} />
                                  </linearGradient>
                                  <linearGradient id={"_R_tamhdavb_-band-2"} gradientUnits={"userSpaceOnUse"} x1={"0"} y1={"0"} x2={"436"} y2={"0"}>
                                    <stop offset={"0"} style={{ "stopColor": "var(--primary-purple-50)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--primary-orange-300)" } as CSSProperties} />
                                  </linearGradient>
                                  <linearGradient id={"_R_tamhdavb_-band-3"} gradientUnits={"userSpaceOnUse"} x1={"0"} y1={"0"} x2={"436"} y2={"0"}>
                                    <stop offset={"0"} style={{ "stopColor": "var(--primary-blue-50)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--primary-blue-300)" } as CSSProperties} />
                                  </linearGradient>
                                  <linearGradient id={"_R_tamhdavb_-band-4"} gradientUnits={"userSpaceOnUse"} x1={"0"} y1={"0"} x2={"436"} y2={"0"}>
                                    <stop offset={"0"} style={{ "stopColor": "var(--primary-orange-50)" } as CSSProperties} />
                                    <stop offset={"1"} style={{ "stopColor": "var(--primary-blue-300)" } as CSSProperties} />
                                  </linearGradient>
                                  <filter id={"_R_tamhdavb_-shadow"} filterUnits={"userSpaceOnUse"} x={"-20"} y={"-20"} width={"476"} height={"392"} colorInterpolationFilters={"sRGB"}>
                                    <feDropShadow dx={"0"} dy={"2"} stdDeviation={"1.8"} floodColor={"#000"} floodOpacity={"0.16"} />
                                  </filter>
                                  <linearGradient id={"_R_tamhdavb_-feather"} x1={"0"} y1={"0"} x2={"1"} y2={"0"}>
                                    <stop offset={"0.784"} stopColor={"#fff"} />
                                    <stop offset={"1"} stopColor={"#000"} />
                                  </linearGradient>
                                  <mask id={"_R_tamhdavb_-flow"} maskUnits={"userSpaceOnUse"} x={"-556"} y={"-20"} width={"1112"} height={"392"}>
                                    <rect x={"0"} y={"-20"} width={"556"} height={"392"} fill={"url(#_R_tamhdavb_-feather)"} />
                                  </mask>
                                </defs>
                                <g mask={"url(#_R_tamhdavb_-flow)"}>
                                  <g className={"transition-opacity duration-300 opacity-100"}>
                                    <path data-slot={"budget-flow-chart-band"} data-flow={"1"} d={"M 0 161.193 C 218 161.193 218 42.316 436 42.316 L 436 83.579 C 218 83.579 218 202.456 0 202.456 Z"} fill={"url(#_R_tamhdavb_-band-1)"} className={"cursor-pointer"} style={{ "opacity": "1" } as CSSProperties} />
                                  </g>
                                  <g className={"transition-opacity duration-300 opacity-100"}>
                                    <path data-slot={"budget-flow-chart-band"} data-flow={"4"} d={"M 0 206.456 C 218 206.456 218 273.404 436 273.404 L 436 352 C 218 352 218 285.053 0 285.053 Z"} fill={"url(#_R_tamhdavb_-band-4)"} className={"cursor-pointer"} style={{ "opacity": "1" } as CSSProperties} />
                                  </g>
                                  <g className={"transition-opacity duration-300 opacity-100"}>
                                    <path data-slot={"budget-flow-chart-band"} data-flow={"0"} d={"M 0 289.053 C 218 289.053 218 0 436 0 L 436 38.316 C 218 38.316 218 327.368 0 327.368 Z"} fill={"url(#_R_tamhdavb_-band-0)"} filter={"url(#_R_tamhdavb_-shadow)"} className={"cursor-pointer"} style={{ "opacity": "1" } as CSSProperties} />
                                  </g>
                                  <g className={"transition-opacity duration-300 opacity-100"}>
                                    <path data-slot={"budget-flow-chart-band"} data-flow={"2"} d={"M 0 331.368 C 218 331.368 218 87.579 436 87.579 L 436 108.211 C 218 108.211 218 352 0 352 Z"} fill={"url(#_R_tamhdavb_-band-2)"} filter={"url(#_R_tamhdavb_-shadow)"} className={"cursor-pointer"} style={{ "opacity": "1" } as CSSProperties} />
                                  </g>
                                  <g className={"transition-opacity duration-300 opacity-100"}>
                                    <path data-slot={"budget-flow-chart-band"} data-flow={"3"} d={"M 0 0 C 218 0 218 112.211 436 112.211 L 436 269.404 C 218 269.404 218 157.193 0 157.193 Z"} fill={"url(#_R_tamhdavb_-band-3)"} filter={"url(#_R_tamhdavb_-shadow)"} className={"cursor-pointer"} style={{ "opacity": "1" } as CSSProperties} />
                                  </g>
                                </g>
                              </svg>
                              <div role={"group"} aria-label={"Trésorerie de novembre : flux"}>
                                <button type={"button"} data-slot={"budget-flow-chart-from-label"} data-flow-from={"0"} aria-label={"Abonnements vers Loyers : 7,8 k€, 65 % des abonnements, 100 % des loyers"} aria-pressed={"false"} tabIndex={-1} className={"absolute left-[11px] flex cursor-pointer rounded outline-none transition-opacity duration-300 before:absolute before:-inset-1 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 opacity-100"} style={{ "top": "299.053px" } as CSSProperties}>
                                  <span data-count={"7800"} data-kind={"amount"} className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-normal"}>
                                    {"7,8 k€"}
                                  </span>
                                </button>
                                <button type={"button"} data-slot={"budget-flow-chart-from-label"} data-flow-from={"1"} aria-label={"Factures encaissées vers Fournisseurs : 8,4 k€, 34 % des factures encaissées, 67 % des fournisseurs"} aria-pressed={"false"} tabIndex={-1} className={"absolute left-[11px] flex cursor-pointer rounded outline-none transition-opacity duration-300 before:absolute before:-inset-1 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 opacity-100"} style={{ "top": "171.193px" } as CSSProperties}>
                                  <span data-count={"8400"} data-kind={"amount"} className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-normal"}>
                                    {"8,4 k€"}
                                  </span>
                                </button>
                                <button type={"button"} data-slot={"budget-flow-chart-from-label"} data-flow-from={"2"} aria-label={"Abonnements vers Fournisseurs : 4,2 k€, 35 % des abonnements, 33 % des fournisseurs"} aria-pressed={"false"} tabIndex={-1} className={"absolute left-[11px] flex cursor-pointer rounded outline-none transition-opacity duration-300 before:absolute before:-inset-1 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 opacity-100"} style={{ "top": "333.684px" } as CSSProperties}>
                                  <span data-count={"4200"} data-kind={"amount"} className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-normal"}>
                                    {"4,2 k€"}
                                  </span>
                                </button>
                                <button type={"button"} data-slot={"budget-flow-chart-from-label"} data-flow-from={"3"} aria-label={"Acomptes reçus vers Salaires : 32,0 k€, 100 % des acomptes, 67 % des salaires"} aria-pressed={"true"} tabIndex={0} className={"absolute left-[11px] flex cursor-pointer rounded outline-none transition-opacity duration-300 before:absolute before:-inset-1 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 opacity-100"} style={{ "top": "10px" } as CSSProperties}>
                                  <span data-count={"32000"} data-kind={"amount"} className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-normal"}>
                                    {"32,0 k€"}
                                  </span>
                                </button>
                                <button type={"button"} data-slot={"budget-flow-chart-from-label"} data-flow-from={"4"} aria-label={"Factures encaissées vers Salaires : 16,0 k€, 66 % des factures encaissées, 33 % des salaires"} aria-pressed={"false"} tabIndex={-1} className={"absolute left-[11px] flex cursor-pointer rounded outline-none transition-opacity duration-300 before:absolute before:-inset-1 focus-visible:ring-2 focus-visible:ring-primary-blue-500/40 opacity-100"} style={{ "top": "216.456px" } as CSSProperties}>
                                  <span data-count={"16000"} data-kind={"amount"} className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-normal"}>
                                    {"16,0 k€"}
                                  </span>
                                </button>
                              </div>
                              <span aria-hidden={"true"} data-slot={"budget-flow-chart-to-label"} data-flow-to={"0"} className={"pointer-events-none absolute right-2.5 transition-opacity duration-300 opacity-100"} style={{ "top": "10px" } as CSSProperties}>
                                <span data-count={"1"} data-kind={"share"} className={"typo-label-03-medium hug-w block whitespace-nowrap text-fg-normal"}>
                                  {"100 %"}
                                </span>
                              </span>
                              <span aria-hidden={"true"} data-slot={"budget-flow-chart-to-label"} data-flow-to={"1"} className={"pointer-events-none absolute right-2.5 transition-opacity duration-300 opacity-100"} style={{ "top": "52.316px" } as CSSProperties}>
                                <span data-count={"0.67"} data-kind={"share"} className={"typo-label-03-medium hug-w block whitespace-nowrap text-fg-normal"}>
                                  {"67 %"}
                                </span>
                              </span>
                              <span aria-hidden={"true"} data-slot={"budget-flow-chart-to-label"} data-flow-to={"2"} className={"pointer-events-none absolute right-2.5 transition-opacity duration-300 opacity-100"} style={{ "top": "89.895px" } as CSSProperties}>
                                <span data-count={"0.33"} data-kind={"share"} className={"typo-label-03-medium hug-w block whitespace-nowrap text-fg-normal"}>
                                  {"33 %"}
                                </span>
                              </span>
                              <span aria-hidden={"true"} data-slot={"budget-flow-chart-to-label"} data-flow-to={"3"} className={"pointer-events-none absolute right-2.5 transition-opacity duration-300 opacity-100"} style={{ "top": "122.211px" } as CSSProperties}>
                                <span data-count={"0.67"} data-kind={"share"} className={"typo-label-03-medium hug-w block whitespace-nowrap text-fg-normal"}>
                                  {"67 %"}
                                </span>
                              </span>
                              <span aria-hidden={"true"} data-slot={"budget-flow-chart-to-label"} data-flow-to={"4"} className={"pointer-events-none absolute right-2.5 transition-opacity duration-300 opacity-100"} style={{ "top": "283.404px" } as CSSProperties}>
                                <span data-count={"0.33"} data-kind={"share"} className={"typo-label-03-medium hug-w block whitespace-nowrap text-fg-normal"}>
                                  {"33 %"}
                                </span>
                              </span>
                              <div aria-hidden={"true"} data-slot={"budget-flow-chart-tooltip"} className={"pointer-events-none absolute flex flex-col items-start gap-2 overflow-hidden rounded-2xl bg-surface-loud p-3 whitespace-nowrap transition-opacity duration-200 shadow-[0_4px_3.6px_rgb(0_0_0/0.25),0_0_0_1px_#121212,0_2px_3.6px_rgb(0_0_0/0.06),0_4px_14.4px_rgb(0_0_0/0.08)] opacity-100"} style={{ "left": "124px", "top": "19px" } as CSSProperties}>
                                <span className={"flex items-center gap-1.5 py-0.5"}>
                                  <span aria-hidden={"true"} className={"relative inline-block size-2.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-blue-200 [--dot-ring:var(--primary-blue-200)]"}>
                                    <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                      <defs>
                                        <linearGradient id={"asset-allocation-tip-dot-_R_liltamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                          <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                          <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                        </linearGradient>
                                      </defs>
                                      <circle cx={"5"} cy={"5"} r={"4.5"} fill={"none"} stroke={"url(#asset-allocation-tip-dot-_R_liltamhdavb_)"} strokeWidth={"1"} />
                                    </svg>
                                  </span>
                                  <span className={"typo-label-02-regular -my-0.5 w-[100px] truncate py-0.5 text-fg-soft"}>
                                    {"De la source"}
                                  </span>
                                  <span className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-white"}>
                                    <span data-count={"1"} data-kind={"reductions"} className={"hug-w"}>
                                      {"−100 %"}
                                    </span>
                                  </span>
                                </span>
                                <span className={"flex items-center gap-1.5 py-0.5"}>
                                  <svg width={"16"} height={"16"} viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.33333"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} data-slot={"icon"} className={"size-3.5 shrink-0 text-icon-soft"}>
                                    <path d={"M4 6L8 10L12 6"} />
                                  </svg>
                                  <span className={"typo-label-02-regular min-w-[120px] whitespace-nowrap text-fg-soft"}>
                                    <span data-count={"32000"} data-kind={"amount"} className={"hug-w"}>
                                      {"32,0 k€"}
                                    </span>
                                  </span>
                                </span>
                                <span className={"flex items-center gap-1.5 py-0.5"}>
                                  <span aria-hidden={"true"} className={"relative inline-block size-2.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-blue-500 [--dot-ring:var(--primary-blue-500)]"}>
                                    <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                      <defs>
                                        <linearGradient id={"asset-allocation-tip-dot-_R_tiltamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                          <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                          <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                        </linearGradient>
                                      </defs>
                                      <circle cx={"5"} cy={"5"} r={"4.5"} fill={"none"} stroke={"url(#asset-allocation-tip-dot-_R_tiltamhdavb_)"} strokeWidth={"1"} />
                                    </svg>
                                  </span>
                                  <span className={"typo-label-02-regular -my-0.5 w-[100px] truncate py-0.5 text-fg-soft"}>
                                    {"Du poste"}
                                  </span>
                                  <span className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-white"}>
                                    <span data-count={"0.67"} data-kind={"additions"} className={"hug-w"}>
                                      {"+67 %"}
                                    </span>
                                  </span>
                                </span>
                                <span aria-hidden={"true"} className={"pointer-events-none absolute inset-0 rounded-[inherit] border border-[#242323]"} />
                              </div>
                              <span aria-hidden={"true"} className={"pointer-events-none invisible absolute top-0 left-0 flex flex-col items-start gap-2 whitespace-nowrap"}>
                                <span className={"flex items-center gap-1.5 py-0.5"}>
                                  <span aria-hidden={"true"} className={"relative inline-block size-2.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-blue-200 [--dot-ring:var(--primary-blue-200)]"}>
                                    <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                      <defs>
                                        <linearGradient id={"asset-allocation-tip-dot-_R_5mltamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                          <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                          <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                        </linearGradient>
                                      </defs>
                                      <circle cx={"5"} cy={"5"} r={"4.5"} fill={"none"} stroke={"url(#asset-allocation-tip-dot-_R_5mltamhdavb_)"} strokeWidth={"1"} />
                                    </svg>
                                  </span>
                                  <span className={"typo-label-02-regular -my-0.5 w-[100px] truncate py-0.5 text-fg-soft"}>
                                    {"De la source"}
                                  </span>
                                  <span className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-white"}>
                                    {"−100 %"}
                                  </span>
                                </span>
                                <span className={"flex items-center gap-1.5 py-0.5"}>
                                  <svg width={"16"} height={"16"} viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.33333"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"} data-slot={"icon"} className={"size-3.5 shrink-0 text-icon-soft"}>
                                    <path d={"M4 6L8 10L12 6"} />
                                  </svg>
                                  <span className={"typo-label-02-regular min-w-[120px] whitespace-nowrap text-fg-soft"}>
                                    {"32,0 k€"}
                                  </span>
                                </span>
                                <span className={"flex items-center gap-1.5 py-0.5"}>
                                  <span aria-hidden={"true"} className={"relative inline-block size-2.5 shrink-0 overflow-hidden rounded-full transition-[background-color,box-shadow] duration-200 shadow-[0_7.2px_12.96px_-3.6px_rgb(38_45_58/0.2),0_0_0_1px_var(--dot-ring),inset_0_-3.6px_6.48px_-3.6px_rgb(0_0_0/0.05)] bg-primary-blue-500 [--dot-ring:var(--primary-blue-500)]"}>
                                    <svg className={"pointer-events-none absolute inset-0 size-full overflow-visible"}>
                                      <defs>
                                        <linearGradient id={"asset-allocation-tip-dot-_R_7mltamhdavb_"} x1={"0"} y1={"0"} x2={"0"} y2={"1"}>
                                          <stop offset={"0"} stopColor={"#fff"} stopOpacity={"0.24"} />
                                          <stop offset={"1"} stopColor={"#fff"} stopOpacity={"0"} />
                                        </linearGradient>
                                      </defs>
                                      <circle cx={"5"} cy={"5"} r={"4.5"} fill={"none"} stroke={"url(#asset-allocation-tip-dot-_R_7mltamhdavb_)"} strokeWidth={"1"} />
                                    </svg>
                                  </span>
                                  <span className={"typo-label-02-regular -my-0.5 w-[100px] truncate py-0.5 text-fg-soft"}>
                                    {"Du poste"}
                                  </span>
                                  <span className={"typo-label-03-medium hug-w whitespace-nowrap text-fg-white"}>
                                    {"+67 %"}
                                  </span>
                                </span>
                              </span>
                            </div>
                            <div aria-hidden={"true"} data-side={"to"} className={"relative w-[72px] shrink-0"}>
                              <div className={"pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-100"}>
                                <div data-slot={"budget-flow-chart-bar"} data-bar={"3"} className={"absolute w-15 overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--bar-ring)] left-0.5 pointer-events-auto bg-primary-yellow-500 [--bar-ring:var(--primary-yellow-500)]"} style={{ "top": "0", "height": "38.316px", "opacity": "1" } as CSSProperties}>
                                  <span data-slot={"budget-flow-chart-badge"} className={"typo-label-03-medium absolute top-2 left-1 w-[52px] rounded bg-surface-loud/24 py-0.5 text-center text-fg-white transition-opacity duration-200 opacity-100"}>
                                    <span data-count={"0.11"} data-kind={"share"}>
                                      {"11 %"}
                                    </span>
                                  </span>
                                  <span aria-hidden={"true"} className={"pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_1.8px_rgb(255_255_255/0.24),inset_0_-1px_1.8px_rgb(0_0_0/0.16)]"} />
                                </div>
                              </div>
                              <div className={"pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-100"}>
                                <div data-slot={"budget-flow-chart-bar"} data-bar={"4"} className={"absolute w-15 overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--bar-ring)] left-0.5 pointer-events-auto bg-primary-orange-500 [--bar-ring:var(--primary-orange-500)]"} style={{ "top": "42.316px", "height": "65.895px", "opacity": "1" } as CSSProperties}>
                                  <span data-slot={"budget-flow-chart-badge"} className={"typo-label-03-medium absolute top-2 left-1 w-[52px] rounded bg-surface-loud/24 py-0.5 text-center text-fg-white transition-opacity duration-200 opacity-100"}>
                                    <span data-count={"0.19"} data-kind={"share"}>
                                      {"19 %"}
                                    </span>
                                  </span>
                                  <span aria-hidden={"true"} className={"pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_1.8px_rgb(255_255_255/0.24),inset_0_-1px_1.8px_rgb(0_0_0/0.16)]"} />
                                </div>
                              </div>
                              <div className={"pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-100"}>
                                <div data-slot={"budget-flow-chart-bar"} data-bar={"5"} className={"absolute w-15 overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--bar-ring)] left-0.5 pointer-events-auto bg-primary-blue-500 [--bar-ring:var(--primary-blue-500)]"} style={{ "top": "112.211px", "height": "239.789px", "opacity": "1" } as CSSProperties}>
                                  <span data-slot={"budget-flow-chart-badge"} className={"typo-label-03-medium absolute top-2 left-1 w-[52px] rounded bg-surface-loud/24 py-0.5 text-center text-fg-white transition-opacity duration-200 opacity-100"}>
                                    <span data-count={"0.7"} data-kind={"share"}>
                                      {"70 %"}
                                    </span>
                                  </span>
                                  <span aria-hidden={"true"} className={"pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_1.8px_rgb(255_255_255/0.24),inset_0_-1px_1.8px_rgb(0_0_0/0.16)]"} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </Reduit>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
