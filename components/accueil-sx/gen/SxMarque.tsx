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
import InkOrbitFeatures from "@/components/ui/ink-orbit-features";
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
              {"Votre nom sur chaque document."}
              {" "}
              <br className="br-titre" />
              <span>
                {"Votre marque sur chaque devis, facture et relance."}
              </span>
            </h2>
          </div>
          <p className={"platform-lede"}>
            {"Chaque société garde son nom, sa numérotation et ses mentions. Ses documents partent sous son en-tête."}
          </p>
        </header>
        <div className={"wl-grid"} style={{ "--wl-brand": "#0f766e", "--wl-radius": "12px" } as CSSProperties}>
          <article className={"wl-card is-kit"} data-gutter-guide={"bottom"}>
            <Reduit ecran={1272} tablette>
            <div className={"ft-stage"}>
              <div className={"wl-kit"}>
                <div className={"wl-kit-head"}>
                  <strong>
                    {"Votre société"}
                  </strong>
                  <span className={"wl-live"}>
                    <i />
                    {"Aperçu"}
                  </span>
                </div>
                <p className={"wl-kit-label"} id={"wl-kit-brands"}>
                  {"Choisir une société"}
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
                        {"Société principale"}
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
                        {"Filiale"}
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
                        {"Filiale"}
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
                        {"Holding"}
                      </small>
                    </span>
                  </button>
                </div>
                <div className={"wl-kit-row"}>
                  <span id={"wl-kit-colour"}>
                    {"Couleur"}
                  </span>
                  <div className={"wl-swatches"} role={"group"} aria-labelledby={"wl-kit-colour"}>
                    <button type={"button"} aria-label={"Sarcelle"} aria-pressed={"true"} style={{ "--c": "#0f766e" } as CSSProperties} />
                    <button type={"button"} aria-label={"Marine"} aria-pressed={"false"} style={{ "--c": "#1e3a8a" } as CSSProperties} />
                    <button type={"button"} aria-label={"Framboise"} aria-pressed={"false"} style={{ "--c": "#9d174d" } as CSSProperties} />
                    <button type={"button"} aria-label={"Olive"} aria-pressed={"false"} style={{ "--c": "#4d7c0f" } as CSSProperties} />
                    <button type={"button"} aria-label={"Ardoise"} aria-pressed={"false"} style={{ "--c": "#475569" } as CSSProperties} />
                    <button type={"button"} aria-label={"Anthracite"} aria-pressed={"false"} style={{ "--c": "#202322" } as CSSProperties} />
                  </div>
                </div>
                <div className={"wl-kit-row"}>
                  <span id={"wl-kit-corners"}>
                    {"Angles"}
                  </span>
                  <div className={"wl-seg"} role={"group"} aria-labelledby={"wl-kit-corners"}>
                    <button type={"button"} aria-pressed={"true"}>
                      {"Doux"}
                    </button>
                    <button type={"button"} aria-pressed={"false"}>
                      {"Vifs"}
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
                        {"Jeudi 19 novembre"}
                      </small>
                      <strong>
                        {"Bonjour Maya"}
                      </strong>
                    </p>
                    <div className={"wl-pay-card"}>
                      <small>
                        {"Prochaine livraison · 25 novembre"}
                      </small>
                      <strong>
                        <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                          <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                            {"4 218,60 €"}
                          </span>
                          <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                            {"4 218,60 €"}
                          </span>
                          <span className={"sr-only"}>
                            {"4 218,60 €"}
                          </span>
                        </span>
                      </strong>
                      <span>
                        {"Reste à payer sur le devis"}
                      </span>
                    </div>
                    <ul className={"wl-app-actions"}>
                      <li>
                        <span>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-document-text-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#document-text-outline"} />
                          </svg>
                        </span>
                        {"Devis"}
                      </li>
                      <li>
                        <span>
                          <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-outline"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                            <use href={"/icones/accueil.svg#calendar-outline"} />
                          </svg>
                        </span>
                        {"Commandes"}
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
                          {"Paiements"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"19 % réglé"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"19 % réglé"}
                            </span>
                            <span className={"sr-only"}>
                              {"19 % réglé"}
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
                        {"Accueil"}
                      </span>
                      <span>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-wallet-money-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#wallet-money-outline"} />
                        </svg>
                        {"Factures"}
                      </span>
                      <span>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#calendar-outline"} />
                        </svg>
                        {"Commandes"}
                      </span>
                      <span>
                        <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-user-rounded-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                          <use href={"/icones/accueil.svg#user-rounded-outline"} />
                        </svg>
                        {"Moi"}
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
                        {"Devis"}
                      </b>
                      <span>
                        {"Novembre 2026"}
                      </span>
                    </p>
                  </div>
                  <dl className={"wl-slip-meta"}>
                    <div>
                      <dt>
                        {"Client"}
                      </dt>
                      <dd>
                        {"Maya Martin"}
                      </dd>
                    </div>
                    <div>
                      <dt>
                        {"Date du devis"}
                      </dt>
                      <dd>
                        {"12 nov. 2026"}
                      </dd>
                    </div>
                    <div>
                      <dt>
                        {"Objet"}
                      </dt>
                      <dd>
                        {"Équipement des bureaux"}
                      </dd>
                    </div>
                    <div>
                      <dt>
                        {"Validité"}
                      </dt>
                      <dd>
                        {"30 jours"}
                      </dd>
                    </div>
                  </dl>
                  <div className={"wl-slip-lines"}>
                    <div>
                      <h5>
                        {"Prestations"}
                      </h5>
                      <p>
                        <span>
                          {"Fourniture et livraison"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"5 450,00 €"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"5 450,00 €"}
                            </span>
                            <span className={"sr-only"}>
                              {"5 450,00 €"}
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
                              {"186,00 €"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"186,00 €"}
                            </span>
                            <span className={"sr-only"}>
                              {"186,00 €"}
                            </span>
                          </span>
                        </b>
                      </p>
                    </div>
                    <div>
                      <h5>
                        {"Déductions"}
                      </h5>
                      <p>
                        <span>
                          {"Acompte versé"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"−1 021,40 €"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"−1 021,40 €"}
                            </span>
                            <span className={"sr-only"}>
                              {"−1 021,40 €"}
                            </span>
                          </span>
                        </b>
                      </p>
                      <p>
                        <span>
                          {"Remise, 5 %"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"−272,50 €"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"−272,50 €"}
                            </span>
                            <span className={"sr-only"}>
                              {"−272,50 €"}
                            </span>
                          </span>
                        </b>
                      </p>
                      <p>
                        <span>
                          {"Reprise de l'ancien matériel"}
                        </span>
                        <b>
                          <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                              {"−123,50 €"}
                            </span>
                            <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                              {"−123,50 €"}
                            </span>
                            <span className={"sr-only"}>
                              {"−123,50 €"}
                            </span>
                          </span>
                        </b>
                      </p>
                    </div>
                  </div>
                  <div className={"wl-slip-net"}>
                    <span>
                      {"Reste à payer"}
                    </span>
                    <strong>
                      <span style={{ "display": "inline-grid", "fontVariantNumeric": "tabular-nums" } as CSSProperties}>
                        <span aria-hidden={"true"} style={{ "gridArea": "1 / 1", "visibility": "hidden" } as CSSProperties}>
                          {"4 218,60 €"}
                        </span>
                        <span aria-hidden={"true"} style={{ "gridArea": "1 / 1" } as CSSProperties}>
                          {"4 218,60 €"}
                        </span>
                        <span className={"sr-only"}>
                          {"4 218,60 €"}
                        </span>
                      </span>
                    </strong>
                  </div>
                  <p className={"wl-slip-foot"}>
                    {"Émis avec Omega. Une question sur ce devis ? Répondez simplement à ce mail."}
                  </p>
                </div>
              </div>
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Réglez votre marque une fois."}
              </h3>
              <p>
                {"Ajoutez votre logo, vos couleurs et vos mentions légales, et vos devis, factures et relances suivent aussitôt."}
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
