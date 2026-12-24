/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxSecurite ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
/* 26/11/2026 — ÉDITÉ À LA MAIN : les pastilles et les barres des deux
   premières cartes sont remplacées par <SecuriteEngagements /> et
   <SecuriteJournal />, le bouclier de la troisième par <SecuriteAcces /> (Teo). Régénérer ce bloc les ferait revenir.
   22/12/2026 — la deuxième carte mène à /cybersecurite. */
import type { CSSProperties } from "react";
import SecuriteEngagements from "../SecuriteEngagements";
import SecuriteJournal from "../SecuriteJournal";
import SecuriteAcces from "../SecuriteAcces";
import Link from "next/link";
import { Reduit } from "@/components/ui/Reduit";

export default function SxSecurite() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px] py-0"}>
      <div id={"security"} className={"platform-section sec-section"}>
        <header className={"platform-intro platform-intro-split sec-intro"} data-gutter-guide={"bottom"}>
          <div>
            <span className={"platform-eyebrow"}>
              {"Sécurité et conformité"}
            </span>
            <h2>
              {"Vous gardez la main."}
              {" "}
              <br className="br-titre" />
              <span>
                {"Vos données restent à Paris."}
              </span>
            </h2>
          </div>
          <p className={"platform-lede"}>
            {"Sous le seuil que vous fixez, l'envoi part seul. Au-dessus, une personne valide. Tout est chiffré et inscrit au journal."}
          </p>
        </header>
        <div className={"sec-grid"}>
          <article className={"sec-card"} data-gutter-guide={"bottom"}>
            <Reduit ecran={408} marges={68}>
            <div className={"ft-stage"} aria-hidden={"true"}>
              <SecuriteEngagements />
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Quatre engagements écrits"}
              </h3>
              <p>
                {"Stockées à Paris, en France, sans réplication hors de l'Union européenne. Jamais utilisées pour entraîner un modèle d'IA."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/vos-donnees"} className={"ft-link sec-link"} aria-label={"Où vont vos données"}>
                <span aria-hidden={"true"}>
                  {"Où vont vos données"}
                </span>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-arrow-right-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                  <use href={"/icones/accueil.svg#arrow-right-outline"} />
                </svg>
              </Link>
            </div>
          </article>
          <article className={"sec-card"} data-gutter-guide={"bottom"}>
            <Reduit ecran={408} marges={68}>
            <div className={"ft-stage"} aria-hidden={"true"}>
              <SecuriteJournal />
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Chaque action est tracée"}
              </h3>
              <p>
                {"Sauvegardes automatiques et supervision comprises. Le journal indique qui a validé quoi, et quand."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/cybersecurite"} className={"ft-link sec-link"} aria-label={"Voir la cybersécurité"}>
                <span aria-hidden={"true"}>
                  {"Voir la cybersécurité"}
                </span>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-arrow-right-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                  <use href={"/icones/accueil.svg#arrow-right-outline"} />
                </svg>
              </Link>
            </div>
          </article>
          <article className={"sec-card"} data-gutter-guide={"bottom"}>
            <Reduit ecran={408} marges={68}>
            <div className={"ft-stage"} aria-hidden={"true"}>
              <SecuriteAcces />
            </div>
            </Reduit>
            <div className={"ft-copy"}>
              <h3>
                {"Des accès contrôlés à chaque niveau"}
              </h3>
              <p>
                {"Un compte par utilisateur, des droits par rôle, et une personne nommée pour valider ce qui dépasse votre seuil."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/offres"} className={"ft-link sec-link"} aria-label={"Voir les agents"}>
                <span aria-hidden={"true"}>
                  {"Voir les agents"}
                </span>
                <svg xmlns={"http://www.w3.org/2000/svg"} fill={"none"} viewBox={"0 0 24 24"} aria-hidden={"true"} className={"solar solar-arrow-right-outline"} style={{ "width": "14px", "height": "14px" } as CSSProperties} color={"var(--solar-color, currentColor)"} strokeWidth={"var(--solar-stroke-width, 1.5)"}>
                  <use href={"/icones/accueil.svg#arrow-right-outline"} />
                </svg>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
