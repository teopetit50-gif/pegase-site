/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxPied.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxPied ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs.
   Retouche à la main : le lien « Formation » vers /formation (21/12/2026)
   et « Cybersécurité » vers /cybersecurite (22/12/2026), à reposer après toute régénération. */
import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SxMotSymbole from "@/components/accueil-sx/SxMotSymbole";
import SxRegles from "@/components/accueil-sx/SxRegles";
import LienLangue from "@/components/LienLangue";
import { PHRASE, ZONES } from "@/lib/en/identite";

export default function SxPied() {
  return (
    <footer className={"sgf "} style={{ "--sgf-bg": "#0a0a0a", "--sgf-top": "#2a2a2a", "--sgf-ink": "#ffffff", "--sgf-mono": "var(--font-google-sans), Arial, sans-serif" } as CSSProperties} data-in={"false"}>
      <div className={"border-t border-current/10 normal-case tracking-normal"}>
        <div className={"relative isolate"}>
          <SxRegles couleur={"rgb(255 255 255 / 10%)"} repereHaut={false} repereBas={false} />
          <div className={"relative mx-auto w-full max-w-[1920px] border-b border-current/10 px-[32px] ipad:px-[52px] desktop-sm:px-[72px]"}>
            <div className={"grid grid-cols-1 divide-y divide-current/10 md:grid-cols-4 md:divide-x md:divide-y-0"}>
              <div className={"relative"}>
                <Link href={"/il-analyse"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"It analyzes"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right size-4 opacity-55 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"} aria-hidden={"true"}>
                    <path d={"M5 12h14"} />
                    <path d={"m12 5 7 7-7 7"} />
                  </svg>
                </Link>
                <div className={"px-3 pt-2 pb-8"}>
                  <h3 className={"mt-2 mb-4 text-xs font-medium tracking-wider uppercase opacity-75"}>
                    {"Repetitive work"}
                  </h3>
                  <ul className={"flex flex-col gap-1.5"}>
                    <li>
                      <Link href={"/en/agents-ia"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"AI agents for small business"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/offres/relances-impayes"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Follow-ups"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/offres/demandes-clients"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Customer requests"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/offres/nouvelles-affaires"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Inactive customers"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/offres/factures-fournisseurs"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Supplier invoices"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/sur-mesure"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Custom"}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"relative"}>
                <span data-gutter-guide={"top"} aria-hidden={"true"} className={"absolute inset-x-0 top-0 h-px md:hidden"} />
                <Link href={"/en/gestion"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"Operations"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right size-4 opacity-55 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"} aria-hidden={"true"}>
                    <path d={"M5 12h14"} />
                    <path d={"m12 5 7 7-7 7"} />
                  </svg>
                </Link>
                <div className={"px-3 pt-2 pb-8"}>
                  <h3 className={"mt-2 mb-4 text-xs font-medium tracking-wider uppercase opacity-75"}>
                    {"The ERX"}
                  </h3>
                  <ul className={"flex flex-col gap-1.5"}>
                    <li>
                      <Link href={"/en/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Sales"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Purchasing"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Inventory"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Banking"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Accounting"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/erx"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"What is an ERX?"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/garder-ou-remplacer"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Keep or replace"}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"relative"}>
                <span data-gutter-guide={"top"} aria-hidden={"true"} className={"absolute inset-x-0 top-0 h-px md:hidden"} />
                <Link href={"/en/tarifs"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"Pricing"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right size-4 opacity-55 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"} aria-hidden={"true"}>
                    <path d={"M5 12h14"} />
                    <path d={"m12 5 7 7-7 7"} />
                  </svg>
                </Link>
                <div className={"px-3 pt-2 pb-8"}>
                  <h3 className={"mt-2 mb-4 text-xs font-medium tracking-wider uppercase opacity-75"}>
                    {"Resources"}
                  </h3>
                  <ul className={"flex flex-col gap-1.5"}>
                    <li>
                      <Link href={"/en/offres"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Everything we offer"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/metiers"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Industries"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/formation"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Training"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/modeles"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Website templates"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/blog"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Blog"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/tarifs#packs"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Automations"}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"relative"}>
                <span data-gutter-guide={"top"} aria-hidden={"true"} className={"absolute inset-x-0 top-0 h-px md:hidden"} />
                <Link href={"/en/reserver-un-audit"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"Free call"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right size-4 opacity-55 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"} aria-hidden={"true"}>
                    <path d={"M5 12h14"} />
                    <path d={"m12 5 7 7-7 7"} />
                  </svg>
                </Link>
                <div className={"px-3 pt-2 pb-8"}>
                  <h3 className={"mt-2 mb-4 text-xs font-medium tracking-wider uppercase opacity-75"}>
                    {"Omega"}
                  </h3>
                  <ul className={"flex flex-col gap-1.5"}>
                    <li>
                      <Link href={"/en/reserver-un-audit"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Book a call"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/contact"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Customer service"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/mentions-legales"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Legal notice"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/conditions-generales"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Terms and conditions"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/sous-traitance-donnees"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Data processing agreement"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/cybersecurite"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Cybersecurity"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/en/vos-donnees"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Where your data goes"}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* 23/12/2026 — ce qu'est Omega, la même phrase au pied de chaque page */}
        <p className={"mx-auto max-w-[760px] px-[32px] pt-6 text-center text-xs leading-relaxed text-pretty opacity-75"}>
          {`${PHRASE} ${ZONES}`}
        </p>
        <div className={"flex items-center justify-center gap-4 p-3"}>
          <p className={"text-xs opacity-55"}>
            {"The software that does the work. © 2026 Omega."}
          </p>
          {/* 14/12/2026 — le lien vers l'autre langue */}
          <LienLangue className={"text-xs opacity-55 transition-opacity hover:opacity-100"} />
        </div>
      </div>
      <div className={"sgf-mark"}>
        <p className={"sr-only"}>
          {"OMEGA"}
        </p>
        <div className={"sgf-art"}>
          <SxMotSymbole texte={"OMEGA"} largeur={604} />
          <div className={"sgf-action"}>
            <Button asChild variant={"link"}>
              <Link href={"/en/reserver-un-audit"}>
                {"Book a call"}
                <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
