import Link from "next/link";
import { googleSansAccueil } from "@/app/_polices/google-sans-accueil";
import SxRegles from "@/components/accueil-sx/SxRegles";
import "./charte.css";
import LienLangue from "@/components/LienLangue";
import { PHRASE, ZONES } from "@/lib/identite";

/* ══════════════════════════════════════════════════════════════════════
   LE PIED DU SITE — 25/11/2026 (docs/charte-accueil.md, décision 3)

   Le pied sombre de l'accueil, à quatre colonnes de liens, SANS le mot
   géant OMEGA ni son bouton (propres à l'accueil). Balisage repris de
   components/accueil-sx/gen/SxPied.tsx, classes intactes ; ses règles .sgf
   sont recopiées sous .ch-pied dans charte.css.
   Rendu par components/Footer.tsx, donc sur toutes les pages qui passent
   par PageShell.
   Les liens sont ceux de l'accueil : outils/sx/textes.py, LIENS.pied.
   ══════════════════════════════════════════════════════════════════════ */

export default function PiedSite() {
  return (
    <footer className={`charte-pied ch-pied ${googleSansAccueil.variable}`}>
      <div className={"border-t border-current/10 normal-case tracking-normal"}>
        <div className={"relative isolate"}>
          <SxRegles couleur={"rgb(255 255 255 / 10%)"} repereHaut={false} repereBas={false} />
          <div className={"relative mx-auto w-full max-w-[1920px] border-b border-current/10 px-[32px] ipad:px-[52px] desktop-sm:px-[72px]"}>
            <div className={"grid grid-cols-1 divide-y divide-current/10 md:grid-cols-4 md:divide-x md:divide-y-0"}>
              <div className={"relative"}>
                <Link href={"/il-analyse"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"Il analyse"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right size-4 opacity-55 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"} aria-hidden={"true"}>
                    <path d={"M5 12h14"} />
                    <path d={"m12 5 7 7-7 7"} />
                  </svg>
                </Link>
                <div className={"px-3 pt-2 pb-8"}>
                  <h3 className={"mt-2 mb-4 text-xs font-medium tracking-wider uppercase opacity-75"}>
                    {"Le travail répétitif"}
                  </h3>
                  <ul className={"flex flex-col gap-1.5"}>
                    <li>
                      <Link href={"/agents-ia"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Agents IA pour PME"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/offres/relances-impayes"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Relances"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/offres/demandes-clients"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Demandes clients"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/offres/nouvelles-affaires"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Clients inactifs"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/offres/factures-fournisseurs"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Factures fournisseurs"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/sur-mesure"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Sur mesure"}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"relative"}>
                <span data-gutter-guide={"top"} aria-hidden={"true"} className={"absolute inset-x-0 top-0 h-px md:hidden"} />
                <Link href={"/gestion"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"Gestion"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right size-4 opacity-55 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"} aria-hidden={"true"}>
                    <path d={"M5 12h14"} />
                    <path d={"m12 5 7 7-7 7"} />
                  </svg>
                </Link>
                <div className={"px-3 pt-2 pb-8"}>
                  <h3 className={"mt-2 mb-4 text-xs font-medium tracking-wider uppercase opacity-75"}>
                    {"L'ERX"}
                  </h3>
                  <ul className={"flex flex-col gap-1.5"}>
                    <li>
                      <Link href={"/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Ventes"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Achats"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Stock"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Banque"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/gestion#modules"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Comptabilité"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/erx"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Qu'est-ce qu'un ERX ?"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/garder-ou-remplacer"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Garder ou remplacer"}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"relative"}>
                <span data-gutter-guide={"top"} aria-hidden={"true"} className={"absolute inset-x-0 top-0 h-px md:hidden"} />
                <Link href={"/tarifs"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"Tarifs"}
                  </span>
                  <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-right size-4 opacity-55 transition-[opacity,translate] group-hover:translate-x-0.5 group-hover:opacity-100"} aria-hidden={"true"}>
                    <path d={"M5 12h14"} />
                    <path d={"m12 5 7 7-7 7"} />
                  </svg>
                </Link>
                <div className={"px-3 pt-2 pb-8"}>
                  <h3 className={"mt-2 mb-4 text-xs font-medium tracking-wider uppercase opacity-75"}>
                    {"Ressources"}
                  </h3>
                  <ul className={"flex flex-col gap-1.5"}>
                    <li>
                      <Link href={"/offres"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Toute l'offre"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/metiers"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Métiers"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/formation"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Formation"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/modeles"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Modèles de site"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/blog"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Blog"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/tarifs#packs"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Automatisations"}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"relative"}>
                <span data-gutter-guide={"top"} aria-hidden={"true"} className={"absolute inset-x-0 top-0 h-px md:hidden"} />
                <Link href={"/reserver-un-audit"} data-gutter-guide={"bottom"} className={"group flex items-center justify-between border-b border-current/10 px-3 py-2.5 text-sm transition-colors hover:bg-current/5"}>
                  <span className={"font-medium"}>
                    {"Appel offert"}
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
                      <Link href={"/reserver-un-audit"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Réserver un appel"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/contact"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Service client"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/mentions-legales"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Mentions légales"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/conditions-generales"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Conditions générales"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/sous-traitance-donnees"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Sous-traitance des données"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/cybersecurite"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Cybersécurité"}
                      </Link>
                    </li>
                    <li>
                      <Link href={"/vos-donnees"} className={"text-xs opacity-55 transition-opacity hover:opacity-100"}>
                        {"Où vont vos données"}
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
            {"Le logiciel qui fait le travail. © 2026 Omega."}
          </p>
          {/* 14/12/2026 — le lien vers l'autre langue */}
          <LienLangue className={"text-xs opacity-55 transition-opacity hover:opacity-100"} />
        </div>
      </div>
    </footer>
  );
}
