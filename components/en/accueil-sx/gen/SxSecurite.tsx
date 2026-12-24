/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxSecurite.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxSecurite ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs. */
/* 26/11/2026 — ÉDITÉ À LA MAIN : les pastilles et les barres des deux
   premières cartes sont remplacées par <SecuriteEngagements /> et
   <SecuriteJournal />, le bouclier de la troisième par <SecuriteAcces /> (Teo). Régénérer ce bloc les ferait revenir.
   22/12/2026 — la deuxième carte mène à /cybersecurite. */
import type { CSSProperties } from "react";
import SecuriteEngagements from "@/components/en/accueil-sx/SecuriteEngagements";
import SecuriteJournal from "@/components/en/accueil-sx/SecuriteJournal";
import SecuriteAcces from "@/components/en/accueil-sx/SecuriteAcces";
import Link from "next/link";
import { Reduit } from "@/components/ui/Reduit";

export default function SxSecurite() {
  return (
    <section className={"relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px] py-0"}>
      <div id={"security"} className={"platform-section sec-section"}>
        <header className={"platform-intro platform-intro-split sec-intro"} data-gutter-guide={"bottom"}>
          <div>
            <span className={"platform-eyebrow"}>
              {"Security and compliance"}
            </span>
            <h2>
              {"You stay in control."}
              {" "}
              <br className="br-titre" />
              <span>
                {"Your data stays in Paris."}
              </span>
            </h2>
          </div>
          <p className={"platform-lede"}>
            {"Below the threshold you set, the send goes out on its own. Above it, a person approves. Everything is encrypted and logged."}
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
                {"Four written commitments"}
              </h3>
              <p>
                {"Stored in Paris, France, with no replication outside the European Union. Never used to train an AI model."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/en/vos-donnees"} className={"ft-link sec-link"} aria-label={"Where your data goes"}>
                <span aria-hidden={"true"}>
                  {"Where your data goes"}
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
                {"Every action is traced"}
              </h3>
              <p>
                {"Automatic backups and monitoring included. The log shows who approved what, and when."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/en/cybersecurite"} className={"ft-link sec-link"} aria-label={"See cybersecurity"}>
                <span aria-hidden={"true"}>
                  {"See cybersecurity"}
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
                {"Controlled access at every level"}
              </h3>
              <p>
                {"One account per user, permissions by role, and a named person to approve whatever goes over your threshold."}
              </p>
            </div>
            <div className={"ft-actions"}>
              <Link href={"/en/offres"} className={"ft-link sec-link"} aria-label={"See the agents"}>
                <span aria-hidden={"true"}>
                  {"See the agents"}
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
