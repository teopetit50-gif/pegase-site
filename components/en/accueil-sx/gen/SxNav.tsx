/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/gen/SxNav.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* GÉNÉRÉ par outils/sx/convertir.py — bloc « SxNav ».
   Balisage porté depuis le relevé de la référence, contenu posé par
   outils/sx/textes-fr.json. Pour changer un TEXTE : le dictionnaire, puis
   régénérer. Ne pas retoucher une classe sans repasser outils/sx/compare.mjs.
   Retouches à la main : le lien « ERX » vers /erx (12/12/2026), absent de
   la référence, le lien de langue English / Français (14/12/2026) et le
   lien « Formation » vers /formation (21/12/2026), puis « Cybersécurité »
   vers /cybersecurite (22/12/2026), « Vos données » vers /vos-donnees,
   « Kratos » vers /kratos (26/12/2026), le
   bouton de la barre et l'icône du menu sur téléphone (23/12/2026). À
   reposer après toute régénération (LISEZ-MOI, écart 20). */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import LienLangue from "@/components/LienLangue";

export default function SxNav() {
  return (
    <div className={"sx-navbar-sticky"} data-compact={"false"}>
      <nav data-gutter-guide={"bottom"} aria-label={"Main navigation"} className={"sx-navbar relative z-30 flex h-[64px] w-full shrink-0 items-center justify-between border-b border-solid border-[#dcdcda] bg-[#ffffff] px-[32px] ipad:px-[48px] desktop-sm:px-[74.5px]"}>
        <Link href={"/en"} aria-label={"Omega home"} className={"flex cursor-pointer items-center gap-[8px] transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-70"}>
          <img src={"/logo-pegase.png"} alt={""} aria-hidden={"true"} className={"block size-[17px] max-w-none"} />
          <span className={"font-sans text-[20px] leading-[25.5px] font-semibold tracking-[-0.4px] whitespace-nowrap text-[#121212]"}>
            {"Omega"}
          </span>
        </Link>
        <div className={"sx-navbar-desktop hidden items-center gap-[52px] desktop-sm:flex"}>
          <ul className={"flex items-center gap-[24px]"}>
            <li>
              <Link href={"/en/erx"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"ERX"}
              </Link>
            </li>
            <li>
              <Link href={"/en/offres"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"Software"}
              </Link>
            </li>
            <li>
              <Link href={"/kratos"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"Kratos"}
              </Link>
            </li>
            <li>
              <Link href={"/il-analyse"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"It analyzes"}
              </Link>
            </li>
            <li>
              <Link href={"/en/formation"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"Training"}
              </Link>
            </li>
            <li>
              <Link href={"/en/cybersecurite"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"Cybersecurity"}
              </Link>
            </li>
            <li>
              <Link href={"/en/vos-donnees"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"Your data"}
              </Link>
            </li>
            <li>
              <Link href={"/metiers"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"Industries"}
              </Link>
            </li>
            <li>
              <Link href={"/en/tarifs"} className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[17px] leading-[25.5px] tracking-[-0.34px] whitespace-nowrap text-black transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-60"}>
                {"Pricing"}
              </Link>
            </li>
          </ul>
          <div className={"flex items-center gap-3"}>
            {/* 14/12/2026 — ajouté à la main : le lien vers la version anglaise */}
            <LienLangue className={"inline-flex min-h-11 cursor-pointer items-center font-tight text-[15px] tracking-[-0.2px] whitespace-nowrap text-black/55 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] [@media(hover:hover)_and_(pointer:fine)]:hover:text-black"} />
            <Button asChild variant={"link"}>
              <Link href={"/en/reserver-un-audit"}>
                {"Book a call"}
                <ChevronRight className={"ms-1 opacity-60"} size={16} strokeWidth={2} aria-hidden={"true"} />
              </Link>
            </Button>
          </div>
        </div>
        {/* 23/12/2026 — ajouté à la main : sous 1280 px, le bouton reste dans la barre (app/telephone.css) */}
        <Link href={"/en/reserver-un-audit"} className={"barre-appel desktop-sm:hidden"}>
          {"Book a call"}
        </Link>
        <button type={"button"} aria-label={"Open menu"} className={"group -mr-[10px] inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center transition-[opacity,transform] duration-200 ease-out [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121212] active:scale-[0.97] motion-reduce:active:scale-100 desktop-sm:hidden [@media(hover:hover)_and_(pointer:fine)]:hover:opacity-70"}>
          {/* 23/12/2026 — les deux barres du menu des autres pages (Header.tsx), qui se croisent à l'ouverture */}
          <span aria-hidden={"true"} className={"relative block h-[10px] w-[20px]"}>
            <span className={"absolute top-0 left-0 block h-[2px] w-full rounded-full bg-[#0f1013] transition-all duration-300 group-aria-expanded:top-1/2 group-aria-expanded:-translate-y-1/2 group-aria-expanded:rotate-45"} />
            <span className={"absolute bottom-0 left-0 block h-[2px] w-[65%] rounded-full bg-[#0f1013] transition-all duration-300 group-aria-expanded:bottom-1/2 group-aria-expanded:w-full group-aria-expanded:translate-y-1/2 group-aria-expanded:-rotate-45"} />
          </span>
        </button>
      </nav>
    </div>
  );
}
