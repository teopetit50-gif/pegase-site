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
                {"Nouveau"}
              </b>
              <span>
                {"Agents"}
              </span>
            </span>
            <h2>
              {"Un agent par tâche. Il suit vos règles."}
            </h2>
            <p>
              {"Relances, factures fournisseurs, clients inactifs, demandes clients : chaque agent prend une tâche qui revient."}
            </p>
          </div>
          <div className={"ft-finder"}>
            <div className={"ft-search"}>
              <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-magnifier-outline"} style={{ "width": "16px", "height": "16px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                <use href={"/icones/accueil.svg#magnifier-outline"} />
              </svg>
              <span>
                {"Chercher un agent…"}
              </span>
              <button type={"button"}>
                {"Chercher"}
              </button>
            </div>
            <ul className={"ft-tags"}>
              <li>
                {"Relances"}
              </li>
              <li>
                {"Factures"}
              </li>
              <li>
                {"Demandes"}
              </li>
              <li>
                {"Clients"}
              </li>
              <li>
                {"Sur mesure"}
              </li>
              <li className={"ft-more-item"}>
                <button type={"button"} className={"ft-more"} aria-label={"Plus d'étiquettes"}>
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
                      {"Devis sans réponse · J+7"}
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
                      {"Facture échue · J+3"}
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
                      {"Vous"}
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
                      {"Facture échue · 860 €"}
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
                {"Agent de relance"}
              </h3>
              <p>
                {"Les devis sans réponse et les factures en retard arrivent déjà triés selon vos règles. Vous tranchez les cas particuliers ; l'agent prépare le reste."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/offres/relances-impayes"} className={"ft-chip text-center"}>
                {"Découvrir"}
              </Link>
              <Link href={"/offres/relances-impayes"} className={"ft-link"} aria-label={"Détails"}>
                <span aria-hidden={"true"}>
                  {"Détails"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Régler l'agent de relance"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Ajouter l'agent de relance"}>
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
                        {"Numéro de TVA relevé"}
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
                        {"RIB vérifié"}
                      </p>
                      <i className={"ft-skeleton"} style={{ "width": "74%" } as CSSProperties} />
                    </div>
                    <span className={"ft-cursor ft-cursor-docs"} aria-hidden={"true"}>
                      <svg viewBox={"0 0 16 16"}>
                        <path d={"M2.2 1.6 13.6 7.1 8.6 8.5 6.3 13.4Z"} fill={"#111"} stroke={"#fff"} strokeWidth={"1.2"} strokeLinejoin={"round"} />
                      </svg>
                      <b>
                        {"Vous"}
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
                {"Factures fournisseurs"}
              </h3>
              <p>
                {"Déposez factures, bons de livraison et attestations. Omega en extrait les champs utiles et les classe dans le bon dossier."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/offres/factures-fournisseurs"} className={"ft-chip text-center"}>
                {"Découvrir"}
              </Link>
              <Link href={"/offres/factures-fournisseurs"} className={"ft-link"} aria-label={"Détails"}>
                <span aria-hidden={"true"}>
                  {"Détails"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Régler l'agent des factures"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Ajouter l'agent des factures"}>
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
                    {"Quels clients faut-il recontacter ?"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-microphone-2-outline ft-mic"} style={{ "width": "15px", "height": "15px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                    <use href={"/icones/accueil.svg#microphone-2-outline"} />
                  </svg>
                </div>
                <ul>
                  <li className={"is-active"}>
                    <span>
                      {"Clients sans commande depuis 90 jours"}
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
                        {"Vous"}
                      </b>
                    </span>
                  </li>
                  <li>
                    <span>
                      {"Contrats à renouveler ce mois-ci"}
                    </span>
                    <span className={"ft-ask-go"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                      </svg>
                    </span>
                  </li>
                  <li>
                    <span>
                      {"Commandes restées en plan"}
                    </span>
                    <span className={"ft-ask-go"}>
                      <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} className={"solar solar-arrow-right-up-outline"} style={{ "width": "12px", "height": "12px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"} aria-hidden={"true"}>
                        <use href={"/icones/accueil.svg#arrow-right-up-outline"} />
                      </svg>
                    </span>
                  </li>
                  <li>
                    <span>
                      {"Échéances de la semaine"}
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
                {"Clients inactifs"}
              </h3>
              <p>
                {"Demandez en langage courant qui recontacter, et recevez la liste des clients qui ne commandent plus et des contrats à renouveler, avec un message prêt pour chacun."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/offres/nouvelles-affaires"} className={"ft-chip text-center"}>
                {"Découvrir"}
              </Link>
              <Link href={"/offres/nouvelles-affaires"} className={"ft-link"} aria-label={"Détails"}>
                <span aria-hidden={"true"}>
                  {"Détails"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Régler l'agent des clients inactifs"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Ajouter l'agent des clients inactifs"}>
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
                      {"Vous"}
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
                      {"Pouvez-vous me rappeler cette semaine ?"}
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
                {"Demandes clients"}
              </h3>
              <p>
                {"Un assistant sur WhatsApp et par mail qui prépare les réponses aux demandes de vos clients à partir de vos tarifs et de vos horaires, pour que votre équipe n'ait plus qu'à les valider."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/offres/demandes-clients"} className={"ft-chip text-center"}>
                {"Découvrir"}
              </Link>
              <Link href={"/offres/demandes-clients"} className={"ft-link"} aria-label={"Détails"}>
                <span aria-hidden={"true"}>
                  {"Détails"}
                </span>
              </Link>
              <span className={"ft-tools"}>
                <button type={"button"} aria-label={"Régler l'agent des demandes"}>
                  <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                    <path d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"} fill={"currentColor"} />
                  </svg>
                </button>
                <button type={"button"} aria-label={"Ajouter l'agent des demandes"}>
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
