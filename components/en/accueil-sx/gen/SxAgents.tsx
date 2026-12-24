/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxAgents.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxAgents ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import Link from "next/link";
import { Reduit } from "@/components/ui/Reduit";

export default function SxAgents() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px] py-0"}>
      <div id={"agents"} className={"platform-section ft-section"}>
        <header className={"platform-intro ft-intro"} data-gutter-guide={"bottom"}>
          <div className={"ft-intro-copy"}>
            <span className={"ft-eyebrow"}>
              <b>
                {"New"}
              </b>
              <span>
                {"Agents"}
              </span>
            </span>
            <h2>
              {"One agent per task. It follows your rules."}
            </h2>
            <p>
              {"Follow-ups, supplier invoices, inactive customers, customer requests: each agent takes on a recurring task."}
            </p>
          </div>
          <div className={"ft-finder"}>
            <div className={"ft-search"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-magnifier-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                <use href={"/icones/accueil.svg#magnifier-outline"} />
              </svg>
              <span>
                {"Search for an agent…"}
              </span>
              <button type={"button"}>
                {"Search"}
              </button>
            </div>
            <ul className={"ft-tags"}>
              <li>
                {"Follow-ups"}
              </li>
              <li>
                {"Invoices"}
              </li>
              <li>
                {"Requests"}
              </li>
              <li>
                {"Customers"}
              </li>
              <li>
                {"Custom"}
              </li>
              <li className={"ft-more-item"}>
                <button type={"button"} className={"ft-more"} aria-label={"More tags"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-alt-arrow-down-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#alt-arrow-down-outline"} />
                  </svg>
                </button>
              </li>
            </ul>
          </div>
        </header>
        <div className={"ft-grid"}>
          <article className={"ft-card"} data-gutter-guide={"bottom"}>
            <Reduit ecran={624} marges={68}>
            <div className={"ft-stage"} aria-hidden={"true"}>
              <ul className={"ft-approvals"}>
                <li>
                  <span data-slot={"avatar"} className={"ft-avatar"}>
                    <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-pg.svg"} alt={""} />
                    <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                      {"P"}
                    </span>
                  </span>
                  <div>
                    <strong>
                      {"Paul Girard"}
                    </strong>
                    <p>
                      {"Unanswered quote · D+7"}
                    </p>
                  </div>
                  <span className={"ft-meta"}>
                    {"2 h"}
                    <i />
                  </span>
                </li>
                <li className={"is-active"}>
                  <span data-slot={"avatar"} className={"ft-avatar"}>
                    <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-mm.svg"} alt={""} />
                    <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                      {"M"}
                    </span>
                  </span>
                  <div>
                    <strong>
                      {"Maya Martin"}
                    </strong>
                    <p>
                      {"Overdue invoice · D+3"}
                    </p>
                  </div>
                  <span className={"ft-meta"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-check-read-outline ft-check"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                      <use href={"/icones/accueil.svg#check-read-outline"} />
                    </svg>
                    <i className={"is-done"} />
                  </span>
                  <span className={"ft-cursor ft-cursor-approvals"} aria-hidden={"true"}>
                    <svg viewBox={"0 0 16 16"}>
                      <path d={"M2.2 1.6 13.6 7.1 8.6 8.5 6.3 13.4Z"} fill={"#111"} stroke={"#fff"} strokeWidth={"1.2"} strokeLinejoin={"round"} />
                    </svg>
                    <b>
                      {"You"}
                    </b>
                  </span>
                </li>
                <li>
                  <span data-slot={"avatar"} className={"ft-avatar"}>
                    <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-ab.svg"} alt={""} />
                    <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                      {"A"}
                    </span>
                  </span>
                  <div>
                    <strong>
                      {"Adam Benali"}
                    </strong>
                    <p>
                      {"Overdue invoice · €860"}
                    </p>
                  </div>
                  <span className={"ft-meta"}>
                    {"3 h"}
                    <i />
                  </span>
                </li>
              </ul>
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Follow-up agent"}
              </h3>
              <p>
                {"Unanswered quotes and late invoices arrive already sorted by your rules. You decide the special cases; the agent prepares the rest."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/en/offres/relances-impayes"} className={"ft-chip text-center"}>
                {"Explore"}
              </Link>
              <Link href={"/en/offres/relances-impayes"} className={"ft-link"} aria-label={"Details"}>
                <span aria-hidden={"true"}>
                  {"Details"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Set up the follow-up agent"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Add the follow-up agent"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-bookmark-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#bookmark-outline"} />
                  </svg>
                </button>
              </span>
            </div>
          </article>
          <article className={"ft-card"} data-gutter-guide={"bottom"}>
            <Reduit ecran={624} marges={68}>
            <div className={"ft-stage"} aria-hidden={"true"}>
              <div className={"ft-docs"}>
                <div className={"ft-docs-rail"}>
                  <span className={"ft-ring"}>
                    <span className={"ft-pdf"}>
                      {"PDF"}
                    </span>
                  </span>
                  <span className={"ft-ring"}>
                    <span data-slot={"avatar"} className={"ft-avatar"}>
                      <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-fe.svg"} alt={""} />
                      <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                        {"F"}
                      </span>
                    </span>
                  </span>
                  <span className={"ft-ring"}>
                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-folder-with-files-outline ft-folder"} style={{ "width": "18px", "height": "18px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                      <use href={"/icones/accueil.svg#folder-with-files-outline"} />
                    </svg>
                  </span>
                </div>
                <div className={"ft-docs-fields"}>
                  <div>
                    <span className={"ft-ring is-small"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-user-id-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#user-id-outline"} />
                      </svg>
                    </span>
                    <div>
                      <p>
                        {"VAT number captured"}
                      </p>
                      <i className={"ft-skeleton"} style={{ "width": "62%" } as CSSProperties} />
                    </div>
                  </div>
                  <div className={"is-active"}>
                    <span className={"ft-ring is-small"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-card-2-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#card-2-outline"} />
                      </svg>
                    </span>
                    <div>
                      <p>
                        {"Bank details verified"}
                      </p>
                      <i className={"ft-skeleton"} style={{ "width": "74%" } as CSSProperties} />
                    </div>
                    <span className={"ft-cursor ft-cursor-docs"} aria-hidden={"true"}>
                      <svg viewBox={"0 0 16 16"}>
                        <path d={"M2.2 1.6 13.6 7.1 8.6 8.5 6.3 13.4Z"} fill={"#111"} stroke={"#fff"} strokeWidth={"1.2"} strokeLinejoin={"round"} />
                      </svg>
                      <b>
                        {"You"}
                      </b>
                    </span>
                  </div>
                  <div>
                    <span className={"ft-ring is-small"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-calendar-mark-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#calendar-mark-outline"} />
                      </svg>
                    </span>
                    <div>
                      <i className={"ft-skeleton"} style={{ "width": "82%" } as CSSProperties} />
                      <i className={"ft-skeleton"} style={{ "width": "48%" } as CSSProperties} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Supplier invoices"}
              </h3>
              <p>
                {"Drop in invoices, delivery notes and certificates. Omega pulls out the fields that matter and files them in the right place."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/en/offres/factures-fournisseurs"} className={"ft-chip text-center"}>
                {"Explore"}
              </Link>
              <Link href={"/en/offres/factures-fournisseurs"} className={"ft-link"} aria-label={"Details"}>
                <span aria-hidden={"true"}>
                  {"Details"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Set up the invoice agent"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Add the invoice agent"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-bookmark-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#bookmark-outline"} />
                  </svg>
                </button>
              </span>
            </div>
          </article>
          <article className={"ft-card"} data-gutter-guide={"bottom"}>
            <Reduit ecran={624} marges={68}>
            <div className={"ft-stage"} aria-hidden={"true"}>
              <div className={"ft-ask"}>
                <div className={"ft-ask-input"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-magnifier-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#magnifier-outline"} />
                  </svg>
                  <span>
                    {"Which customers should we get back in touch with?"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-microphone-2-outline ft-mic"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#microphone-2-outline"} />
                  </svg>
                </div>
                <ul>
                  <li className={"is-active"}>
                    <span>
                      {"Customers with no order in 90 days"}
                    </span>
                    <span className={"ft-ask-go"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                      </svg>
                    </span>
                    <span className={"ft-cursor ft-cursor-ask"} aria-hidden={"true"}>
                      <svg viewBox={"0 0 16 16"}>
                        <path d={"M2.2 1.6 13.6 7.1 8.6 8.5 6.3 13.4Z"} fill={"#111"} stroke={"#fff"} strokeWidth={"1.2"} strokeLinejoin={"round"} />
                      </svg>
                      <b>
                        {"You"}
                      </b>
                    </span>
                  </li>
                  <li>
                    <span>
                      {"Contracts up for renewal this month"}
                    </span>
                    <span className={"ft-ask-go"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                      </svg>
                    </span>
                  </li>
                  <li>
                    <span>
                      {"Orders left hanging"}
                    </span>
                    <span className={"ft-ask-go"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                      </svg>
                    </span>
                  </li>
                  <li>
                    <span>
                      {"This week's due dates"}
                    </span>
                    <span className={"ft-ask-go"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                      </svg>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Inactive customers"}
              </h3>
              <p>
                {"Ask in plain language who to contact, and get the list of customers who have stopped ordering and contracts up for renewal, with a message ready for each."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/en/offres/nouvelles-affaires"} className={"ft-chip text-center"}>
                {"Explore"}
              </Link>
              <Link href={"/en/offres/nouvelles-affaires"} className={"ft-link"} aria-label={"Details"}>
                <span aria-hidden={"true"}>
                  {"Details"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Set up the inactive-customer agent"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Add the inactive-customer agent"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-bookmark-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#bookmark-outline"} />
                  </svg>
                </button>
              </span>
            </div>
          </article>
          <article className={"ft-card"} data-gutter-guide={"bottom"}>
            <Reduit ecran={624} marges={68}>
            <div className={"ft-stage"} aria-hidden={"true"}>
              <div className={"ft-window"}>
                <div className={"ft-window-bar"}>
                  <span className={"ft-traffic"}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <i className={"ft-skeleton"} style={{ "width": "100%" } as CSSProperties} />
                </div>
                <div className={"ft-window-tabs"}>
                  <span className={"is-active"} />
                  <span />
                  <span />
                  <span className={"ft-cursor ft-cursor-tabs"} aria-hidden={"true"}>
                    <svg viewBox={"0 0 16 16"}>
                      <path d={"M2.2 1.6 13.6 7.1 8.6 8.5 6.3 13.4Z"} fill={"#111"} stroke={"#fff"} strokeWidth={"1.2"} strokeLinejoin={"round"} />
                    </svg>
                    <b>
                      {"You"}
                    </b>
                  </span>
                </div>
                <div className={"ft-message"}>
                  <span data-slot={"avatar"} className={"ft-avatar"}>
                    <img data-slot={"avatar-image"} src={"/accueil-sx/avatar-gm.svg"} alt={""} />
                    <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                      {"G"}
                    </span>
                  </span>
                  <div>
                    <strong>
                      {"Gabriel Meyer"}
                    </strong>
                    <p>
                      {"Could you call me back this week?"}
                    </p>
                    <div className={"ft-reply"}>
                      <i className={"ft-skeleton"} style={{ "width": "92%" } as CSSProperties} />
                      <i className={"ft-skeleton"} style={{ "width": "76%" } as CSSProperties} />
                      <i className={"ft-skeleton"} style={{ "width": "76%" } as CSSProperties} />
                      <i className={"ft-skeleton"} style={{ "width": "44%" } as CSSProperties} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Customer requests"}
              </h3>
              <p>
                {"An assistant on WhatsApp and email that drafts replies to your customers' requests from your prices and opening hours, so your team only has to approve them."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/en/offres/demandes-clients"} className={"ft-chip text-center"}>
                {"Explore"}
              </Link>
              <Link href={"/en/offres/demandes-clients"} className={"ft-link"} aria-label={"Details"}>
                <span aria-hidden={"true"}>
                  {"Details"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Set up the request agent"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Add the request agent"}>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-bookmark-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#bookmark-outline"} />
                  </svg>
                </button>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
