/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/metiers/TableauMetier.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /metiers — TableauMetier.tsx (19/12/2026)
   Teo, le 19/12 : « le dashboard doit être le même que la page d'accueil,
   tu retravailles juste le contenu ». C'est donc le panneau « Relances de
   novembre » de l'accueil (components/accueil-sx/gen/SxPlateforme.tsx,
   lignes 62 à 659), recopié classe pour classe par un script ; seuls les
   textes viennent du métier (textes.ts, champ `tableau`). Les avatars
   d'image deviennent des pastilles d'initiales de la même taille.
   ══════════════════════════════════════════════════════════════════════ */
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import RubanFibre from "@/components/accueil-sx/RubanFibre";
import type { Tableau } from "@/components/en/metiers/textes";

export default function TableauMetier({ t }: { t: Tableau }) {
  return (
    <div className={"platform-glass"}>
      <div className={"platform-app platform-payroll"}>
        <div className={"platform-panel-header"}>
          <div className={"flex items-center gap-2"}>
            <svg
              xmlns={"http://www.w3.org/2000/svg"}
              fill={"none"}
              viewBox={"0 0 24 24"}
              aria-hidden={"true"}
              className={"solar solar-calculator-bold shrink-0 text-[#f06a00]"}
              style={{ width: "20px", height: "20px" } as CSSProperties}
              color={"var(--solar-color, currentColor)"}
              strokeWidth={"var(--solar-stroke-width, 1.5)"}
            >
              <path
                d={
                  "M12 22C7.75736 22 5.63604 22 4.31802 20.5355C3 19.0711 3 16.714 3 12C3 7.28595 3 4.92893 4.31802 3.46447C5.63604 2 7.75736 2 12 2C16.2426 2 18.364 2 19.682 3.46447C21 4.92893 21 7.28595 21 12C21 16.714 21 19.0711 19.682 20.5355C18.364 22 16.2426 22 12 22ZM15 6H9C8.53501 6 8.30252 6 8.11177 6.05111C7.59413 6.18981 7.18981 6.59413 7.05111 7.11177C7 7.30252 7 7.53501 7 8C7 8.46499 7 8.69748 7.05111 8.88823C7.18981 9.40587 7.59413 9.81019 8.11177 9.94889C8.30252 10 8.53501 10 9 10H15C15.465 10 15.6975 10 15.8882 9.94889C16.4059 9.81019 16.8102 9.40587 16.9489 8.88823C17 8.69748 17 8.46499 17 8C17 7.53501 17 7.30252 16.9489 7.11177C16.8102 6.59413 16.4059 6.18981 15.8882 6.05111C15.6975 6 15.465 6 15 6ZM9 13C9 13.5523 8.55228 14 8 14C7.44772 14 7 13.5523 7 13C7 12.4477 7.44772 12 8 12C8.55228 12 9 12.4477 9 13ZM12 14C12.5523 14 13 13.5523 13 13C13 12.4477 12.5523 12 12 12C11.4477 12 11 12.4477 11 13C11 13.5523 11.4477 14 12 14ZM17 13C17 13.5523 16.5523 14 16 14C15.4477 14 15 13.5523 15 13C15 12.4477 15.4477 12 16 12C16.5523 12 17 12.4477 17 13ZM16 18C16.5523 18 17 17.5523 17 17C17 16.4477 16.5523 16 16 16C15.4477 16 15 16.4477 15 17C15 17.5523 15.4477 18 16 18ZM13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17ZM8 18C8.55228 18 9 17.5523 9 17C9 16.4477 8.55228 16 8 16C7.44772 16 7 16.4477 7 17C7 17.5523 7.44772 18 8 18Z"
                }
                fillRule={"evenodd"}
                clipRule={"evenodd"}
                fill={"currentColor"}
              />
            </svg>
            <strong>{t.titre}</strong>
            <svg
              xmlns={"http://www.w3.org/2000/svg"}
              fill={"none"}
              viewBox={"0 0 24 24"}
              aria-hidden={"true"}
              className={
                "solar solar-info-circle-outline shrink-0 text-[#b8b8b8]"
              }
              style={{ width: "16px", height: "16px" } as CSSProperties}
              color={"var(--solar-color, currentColor)"}
              strokeWidth={"var(--solar-stroke-width, 1.5)"}
            >
              <path
                d={
                  "M12 17.75C12.4142 17.75 12.75 17.4142 12.75 17V11C12.75 10.5858 12.4142 10.25 12 10.25C11.5858 10.25 11.25 10.5858 11.25 11V17C11.25 17.4142 11.5858 17.75 12 17.75Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M12 7C12.5523 7 13 7.44772 13 8C13 8.55228 12.5523 9 12 9C11.4477 9 11 8.55228 11 8C11 7.44772 11.4477 7 12 7Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M1.25 12C1.25 6.06294 6.06294 1.25 12 1.25C17.9371 1.25 22.75 6.06294 22.75 12C22.75 17.9371 17.9371 22.75 12 22.75C6.06294 22.75 1.25 17.9371 1.25 12ZM12 2.75C6.89137 2.75 2.75 6.89137 2.75 12C2.75 17.1086 6.89137 21.25 12 21.25C17.1086 21.25 21.25 17.1086 21.25 12C21.25 6.89137 17.1086 2.75 12 2.75Z"
                }
                fillRule={"evenodd"}
                clipRule={"evenodd"}
                fill={"currentColor"}
              />
            </svg>
          </div>
          <div className={"platform-payroll-tools"}>
            <div
              role={"group"}
              data-slot={"avatar-group"}
              data-size={"xs"}
              className={"platform-header-avatars"}
              aria-label={"4 teammates"}
            >
              <span data-slot={"avatar"}>
                <img
                  data-slot={"avatar-image"}
                  src={"/accueil-sx/avatar-ab.svg"}
                  alt={""}
                />
                <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                  {"A"}
                </span>
              </span>
              <span data-slot={"avatar"}>
                <img
                  data-slot={"avatar-image"}
                  src={"/accueil-sx/avatar-am.svg"}
                  alt={""}
                />
                <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                  {"A"}
                </span>
              </span>
              <span data-slot={"avatar"}>
                <img
                  data-slot={"avatar-image"}
                  src={"/accueil-sx/avatar-ar.svg"}
                  alt={""}
                />
                <span data-slot={"avatar-fallback"} aria-hidden={"true"}>
                  {"A"}
                </span>
              </span>
              <span data-slot={"avatar-group-count"}>
                {"+1"}
                <span className={"sr-only"}>{" more teammate"}</span>
              </span>
            </div>
            <button type={"button"} aria-label={"Share"}>
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                fill={"none"}
                viewBox={"0 0 24 24"}
                className={"solar solar-square-share-line-outline"}
                style={{ width: "17px", height: "17px" } as CSSProperties}
                color={"var(--solar-color, currentColor)"}
                strokeWidth={"var(--solar-stroke-width, 1.5)"}
                aria-hidden={"true"}
              >
                <path
                  d={
                    "M10.7521 1.99364C10.7556 2.40784 10.4226 2.74646 10.0084 2.74997C8.29884 2.76447 7.03889 2.82006 6.06281 3.01125C5.10767 3.19835 4.47982 3.50532 3.99518 3.98996C3.42533 4.55981 3.09834 5.33078 2.92642 6.60954C2.75159 7.90987 2.75 9.61855 2.75 11.9974C2.75 14.3762 2.75159 16.0849 2.92642 17.3852C3.09834 18.664 3.42533 19.435 3.99518 20.0048C4.56503 20.5747 5.336 20.9017 6.61476 21.0736C7.91509 21.2484 9.62377 21.25 12.0026 21.25C14.3814 21.25 16.0901 21.2484 17.3905 21.0736C18.6692 20.9017 19.4402 20.5747 20.01 20.0048C20.4947 19.5202 20.8017 18.8923 20.9887 17.9372C21.1799 16.9611 21.2355 15.7012 21.25 13.9916C21.2535 13.5774 21.5922 13.2444 22.0064 13.2479C22.4206 13.2515 22.7535 13.5901 22.75 14.0043C22.7355 15.7087 22.6819 17.0968 22.4608 18.2255C22.2356 19.3752 21.8272 20.309 21.0707 21.0655C20.1757 21.9605 19.0354 22.3659 17.5903 22.5602C16.1785 22.75 14.369 22.75 12.06 22.75H11.9452C9.63623 22.75 7.82673 22.75 6.41488 22.5602C4.96979 22.3659 3.82952 21.9605 2.93452 21.0655C2.03952 20.1705 1.63408 19.0302 1.43979 17.5851C1.24998 16.1733 1.24999 14.3638 1.25 12.0548V11.94C1.24999 9.63101 1.24998 7.82151 1.43979 6.40967C1.63408 4.96458 2.03952 3.8243 2.93452 2.9293C3.69102 2.1728 4.62478 1.76443 5.77447 1.53923C6.90322 1.31813 8.29131 1.26448 9.99573 1.25003C10.4099 1.24652 10.7485 1.57944 10.7521 1.99364ZM16.4697 1.46967C16.7626 1.17678 17.2374 1.17678 17.5303 1.46967L22.5303 6.46967C22.8232 6.76256 22.8232 7.23744 22.5303 7.53033L17.5303 12.5303C17.2374 12.8232 16.7626 12.8232 16.4697 12.5303C16.1768 12.2374 16.1768 11.7626 16.4697 11.4697L20.1893 7.75H14C12.4485 7.75 11.5328 8.50701 11.212 8.82933L11.0199 9.02244L10.8293 9.21204C10.507 9.53279 9.75 10.4485 9.75 12V15C9.75 15.4142 9.41421 15.75 9 15.75C8.58579 15.75 8.25 15.4142 8.25 15V12C8.25 9.91622 9.27703 8.64063 9.77125 8.14881C9.77125 8.14881 9.77125 8.14881 9.77125 8.14881L9.96178 7.9592L10.1488 7.77125C10.6406 7.27703 11.9162 6.25 14 6.25H20.1893L16.4697 2.53033C16.1768 2.23744 16.1768 1.76256 16.4697 1.46967Z"
                  }
                  fillRule={"evenodd"}
                  clipRule={"evenodd"}
                  fill={"currentColor"}
                />
              </svg>
              {"Share"}
            </button>
            <span className={"platform-tool-divider"} aria-hidden={"true"} />
            <button type={"button"} aria-label={"Comments"}>
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                fill={"none"}
                viewBox={"0 0 24 24"}
                className={"solar solar-dialog-2-outline"}
                style={{ width: "18px", height: "18px" } as CSSProperties}
                color={"var(--solar-color, currentColor)"}
                strokeWidth={"var(--solar-stroke-width, 1.5)"}
                aria-hidden={"true"}
              >
                <path
                  d={
                    "M13.3365 1.25H15.6634C16.8583 1.24999 17.8086 1.24999 18.5706 1.32244C19.352 1.39674 20.0127 1.55247 20.6012 1.91312C21.2067 2.28418 21.7158 2.79326 22.0868 3.39876C22.4475 3.9873 22.6032 4.64796 22.6775 5.42935C22.75 6.19141 22.75 7.14162 22.7499 8.33653V9.15226C22.75 10.0028 22.75 10.6794 22.7125 11.2279C22.6742 11.7891 22.5943 12.2709 22.4074 12.7221C21.9507 13.8247 21.0746 14.7008 19.972 15.1575C19.5929 15.3146 19.1887 15.397 18.7308 15.4419C18.7255 15.5812 18.7188 15.7137 18.7102 15.8397C18.6695 16.4357 18.5848 16.9436 18.3884 17.4178C17.9063 18.5817 16.9816 19.5064 15.8177 19.9885C15.2209 20.2357 14.5625 20.3081 13.7346 20.3346C13.2892 20.3489 13.0044 20.3587 12.7881 20.385C12.5837 20.41 12.5069 20.4433 12.4654 20.4679C12.4193 20.4951 12.3557 20.5451 12.2447 20.6979C12.1249 20.863 11.9891 21.0907 11.7742 21.4539L11.5147 21.8922C10.8378 23.0359 9.16217 23.0359 8.48523 21.8922L8.2258 21.4539C8.01082 21.0907 7.87511 20.863 7.75524 20.6979C7.64427 20.5451 7.58064 20.4951 7.53453 20.4679C7.49305 20.4433 7.41631 20.41 7.21182 20.3851C6.99552 20.3587 6.71078 20.3489 6.26533 20.3346C5.43745 20.3081 4.77912 20.2357 4.18225 19.9885C3.01837 19.5064 2.09367 18.5817 1.61157 17.4178C1.41517 16.9436 1.33047 16.4357 1.2898 15.8397C1.24999 15.2563 1.25 14.5361 1.25 13.6274V12.7613C1.24999 11.4848 1.24999 10.4732 1.32705 9.6627C1.40595 8.83288 1.57089 8.13673 1.94996 7.51814C2.34162 6.879 2.87899 6.34163 3.51813 5.94996C4.13672 5.57089 4.83287 5.40595 5.66269 5.32705C5.87363 5.30699 6.0982 5.29216 6.33751 5.28118C6.41754 4.56134 6.57708 3.94704 6.91307 3.39877C7.28412 2.79326 7.7932 2.28418 8.3987 1.91312C8.98723 1.55247 9.64789 1.39674 10.4293 1.32244C11.1913 1.24999 12.1416 1.24999 13.3365 1.25ZM7.85331 5.2512C8.1401 5.25 8.44243 5.25 8.7613 5.25H11.2387C12.5153 5.24999 13.5268 5.24999 14.3373 5.32705C15.1671 5.40595 15.8633 5.57089 16.4819 5.94996C17.121 6.34163 17.6584 6.879 18.05 7.51814C18.4291 8.13673 18.5941 8.83288 18.673 9.6627C18.75 10.4732 18.75 11.4847 18.75 12.7613V13.6274C18.75 13.7307 18.75 13.8316 18.7499 13.9301C19.0253 13.8944 19.2262 13.8428 19.398 13.7717C20.1331 13.4672 20.7171 12.8832 21.0216 12.1481C21.1201 11.9101 21.1829 11.6106 21.216 11.1258C21.2495 10.6343 21.2499 10.0089 21.2499 9.12503V8.37503C21.2499 7.13296 21.2492 6.25408 21.1842 5.57133C21.1204 4.89973 20.9998 4.49574 20.8079 4.18251C20.5605 3.77884 20.2211 3.43945 19.8174 3.19208C19.5042 3.00013 19.1002 2.87956 18.4286 2.81571C17.7459 2.75079 16.867 2.75 15.6249 2.75H13.3749C12.1329 2.75 11.254 2.75079 10.5713 2.81571C9.89967 2.87956 9.49568 3.00013 9.18245 3.19208C8.77879 3.43945 8.4394 3.77884 8.19203 4.18251C8.03147 4.44453 7.92229 4.76687 7.85331 5.2512ZM5.80467 6.82031C5.08465 6.88877 4.64517 7.01855 4.30188 7.22892C3.86458 7.4969 3.4969 7.86458 3.22892 8.30189C3.01855 8.64518 2.88877 9.08466 2.82031 9.80468C2.75079 10.5359 2.75 11.4761 2.75 12.8V13.6C2.75 14.5422 2.75041 15.2112 2.78632 15.7376C2.82178 16.2573 2.88931 16.5828 2.99739 16.8438C3.32725 17.6401 3.95994 18.2728 4.75628 18.6027C5.09046 18.7411 5.52102 18.81 6.31328 18.8354L6.34438 18.8364C6.74979 18.8493 7.1024 18.8606 7.39344 18.8961C7.70371 18.9339 8.00853 19.0055 8.29822 19.1768C8.58327 19.3454 8.78917 19.569 8.96888 19.8164C9.13514 20.0453 9.30644 20.3347 9.50062 20.6629L9.77606 21.1282C9.82147 21.2049 9.90074 21.25 9.99998 21.25C10.0992 21.25 10.1785 21.2049 10.2239 21.1282L10.4994 20.6628C10.6935 20.3347 10.8648 20.0453 11.0311 19.8164C11.2108 19.569 11.4167 19.3454 11.7018 19.1768C11.9914 19.0055 12.2963 18.9339 12.6065 18.8961C12.8976 18.8606 13.2502 18.8493 13.6556 18.8364L13.6867 18.8354C14.479 18.81 14.9095 18.7411 15.2437 18.6027C16.0401 18.2728 16.6728 17.6401 17.0026 16.8438C17.1107 16.5828 17.1782 16.2573 17.2137 15.7376C17.2496 15.2112 17.25 14.5422 17.25 13.6V12.8C17.25 11.4761 17.2492 10.5359 17.1797 9.80468C17.1112 9.08466 16.9814 8.64518 16.7711 8.30189C16.5031 7.86458 16.1354 7.4969 15.6981 7.22892C15.3548 7.01855 14.9154 6.88877 14.1953 6.82031C13.4641 6.75079 12.5239 6.75 11.2 6.75H8.8C7.47611 6.75 6.53585 6.75079 5.80467 6.82031Z"
                  }
                  fillRule={"evenodd"}
                  clipRule={"evenodd"}
                  fill={"currentColor"}
                />
                <path
                  d={
                    "M7.5 13C7.5 13.5523 7.05229 14 6.5 14C5.94772 14 5.5 13.5523 5.5 13C5.5 12.4477 5.94772 12 6.5 12C7.05229 12 7.5 12.4477 7.5 13Z"
                  }
                  fill={"currentColor"}
                />
                <path
                  d={
                    "M11 13C11 13.5523 10.5523 14 10 14C9.44772 14 9 13.5523 9 13C9 12.4477 9.44772 12 10 12C10.5523 12 11 12.4477 11 13Z"
                  }
                  fill={"currentColor"}
                />
                <path
                  d={
                    "M14.5 13C14.5 13.5523 14.0523 14 13.5 14C12.9477 14 12.5 13.5523 12.5 13C12.5 12.4477 12.9477 12 13.5 12C14.0523 12 14.5 12.4477 14.5 13Z"
                  }
                  fill={"currentColor"}
                />
              </svg>
            </button>
            <button type={"button"} aria-label={"Help"}>
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                fill={"none"}
                viewBox={"0 0 24 24"}
                className={"solar solar-question-circle-outline"}
                style={{ width: "18px", height: "18px" } as CSSProperties}
                color={"var(--solar-color, currentColor)"}
                strokeWidth={"var(--solar-stroke-width, 1.5)"}
                aria-hidden={"true"}
              >
                <path
                  d={
                    "M12 15C12.5523 15 13 15.4477 13 16C13 16.5523 12.5523 17 12 17C11.4477 17 11 16.5523 11 16C11 15.4477 11.4477 15 12 15Z"
                  }
                  fill={"currentColor"}
                />
                <path
                  d={
                    "M12 6.25C13.4497 6.25 14.625 7.42525 14.625 8.875C14.625 9.83834 14.1054 10.68 13.335 11.1357C13.1384 11.2521 12.9759 11.3793 12.8701 11.5039C12.7676 11.6248 12.75 11.7036 12.75 11.75V13C12.75 13.4142 12.4142 13.75 12 13.75C11.5858 13.75 11.25 13.4142 11.25 13V11.75C11.25 11.2442 11.4715 10.8338 11.7266 10.5332C11.9785 10.2363 12.2928 10.0095 12.5713 9.84473C12.9043 9.64773 13.125 9.28655 13.125 8.875C13.125 8.25368 12.6213 7.75 12 7.75C11.3787 7.75 10.875 8.25368 10.875 8.875C10.875 9.28921 10.5392 9.625 10.125 9.625C9.71079 9.625 9.375 9.28921 9.375 8.875C9.375 7.42525 10.5503 6.25 12 6.25Z"
                  }
                  fill={"currentColor"}
                />
                <path
                  d={
                    "M12 1.25C17.9371 1.25 22.75 6.06294 22.75 12C22.75 17.9371 17.9371 22.75 12 22.75C6.06294 22.75 1.25 17.9371 1.25 12C1.25 6.06294 6.06294 1.25 12 1.25ZM12 2.75C6.89137 2.75 2.75 6.89137 2.75 12C2.75 17.1086 6.89137 21.25 12 21.25C17.1086 21.25 21.25 17.1086 21.25 12C21.25 6.89137 17.1086 2.75 12 2.75Z"
                  }
                  fillRule={"evenodd"}
                  clipRule={"evenodd"}
                  fill={"currentColor"}
                />
              </svg>
            </button>
            <button type={"button"} aria-label={"More options"}>
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"18"}
                height={"18"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                color={"currentColor"}
                className={""}
              >
                <path
                  d={
                    "M12 12V11.5M12 5V4.5M12 19V18.5M13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13C12.5523 13 13 12.5523 13 12ZM13 5C13 4.44772 12.5523 4 12 4C11.4477 4 11 4.44772 11 5C11 5.55228 11.4477 6 12 6C12.5523 6 13 5.55228 13 5ZM13 19C13 18.4477 12.5523 18 12 18C11.4477 18 11 18.4477 11 19C11 19.5523 11.4477 20 12 20C12.5523 20 13 19.5523 13 19Z"
                  }
                  stroke={"currentColor"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  strokeWidth={"1.5"}
                />
              </svg>
            </button>
            <span className={"platform-tool-divider"} aria-hidden={"true"} />
            <button type={"button"} className={"platform-ask-ai"}>
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"17"}
                height={"17"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                color={"currentColor"}
                className={""}
              >
                <path
                  d={
                    "M12 21.5C17.2467 21.5 21.5 17.2467 21.5 12C21.5 6.75329 17.2467 2.5 12 2.5C6.75329 2.5 2.5 6.75329 2.5 12C2.5 13.3377 2.66372 14.5604 3.1189 15.6954C3.81756 17.4374 3.68195 18.9241 2.5 20.5C3.86146 21.1644 6 21 7 20.0725C8.45323 20.9748 10.1636 21.5 12 21.5Z"
                  }
                  stroke={"currentColor"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  strokeWidth={"1.5"}
                />
                <path
                  d={
                    "M12 10.125V12M12 12V13.875M12 12H10.5M12 12H13.5M15 12L13.6987 11.5662C13.1015 11.3672 12.6328 10.8985 12.4338 10.3013L12 9L11.5662 10.3013C11.3672 10.8985 10.8985 11.3672 10.3013 11.5662L9 12L10.3013 12.4338C10.8985 12.6328 11.3672 13.1015 11.5662 13.6987L12 15L12.4338 13.6987C12.6328 13.1015 13.1015 12.6328 13.6987 12.4338L15 12Z"
                  }
                  stroke={"currentColor"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  strokeWidth={"1.5"}
                />
              </svg>
              {"Ask AI"}
            </button>
          </div>
        </div>
        <div className={"platform-payroll-filters"}>
          <span className={"platform-payroll-filter"}>
            <svg
              xmlns={"http://www.w3.org/2000/svg"}
              fill={"none"}
              viewBox={"0 0 24 24"}
              className={"solar solar-widget-2-bold text-[#3b82f6]"}
              aria-hidden={"true"}
              style={{ width: "16px", height: "16px" } as CSSProperties}
              color={"var(--solar-color, currentColor)"}
              strokeWidth={"var(--solar-stroke-width, 1.5)"}
            >
              <path
                d={
                  "M2 6.63415C2 4.07478 4.07478 2 6.63415 2C9.19351 2 11.2683 4.07478 11.2683 6.63415C11.2683 9.19351 9.19351 11.2683 6.63415 11.2683C4.07478 11.2683 2 9.19351 2 6.63415Z"
                }
                fillRule={"evenodd"}
                clipRule={"evenodd"}
                fill={"currentColor"}
              />
              <path
                d={
                  "M12.7317 17.3659C12.7317 14.8065 14.8065 12.7317 17.3659 12.7317C19.9252 12.7317 22 14.8065 22 17.3659C22 19.9252 19.9252 22 17.3659 22C14.8065 22 12.7317 19.9252 12.7317 17.3659Z"
                }
                fillRule={"evenodd"}
                clipRule={"evenodd"}
                fill={"currentColor"}
              />
              <path
                d={
                  "M2 17.5C2 15.3787 2 14.318 2.65901 13.659C3.31802 13 4.37868 13 6.5 13C8.62132 13 9.68198 13 10.341 13.659C11 14.318 11 15.3787 11 17.5C11 19.6213 11 20.682 10.341 21.341C9.68198 22 8.62132 22 6.5 22C4.37868 22 3.31802 22 2.65901 21.341C2 20.682 2 19.6213 2 17.5Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M13 6.5C13 4.37868 13 3.31802 13.659 2.65901C14.318 2 15.3787 2 17.5 2C19.6213 2 20.682 2 21.341 2.65901C22 3.31802 22 4.37868 22 6.5C22 8.62132 22 9.68198 21.341 10.341C20.682 11 19.6213 11 17.5 11C15.3787 11 14.318 11 13.659 10.341C13 9.68198 13 8.62132 13 6.5Z"
                }
                fill={"currentColor"}
              />
            </svg>
            {t.filtre}
            <svg
              xmlns={"http://www.w3.org/2000/svg"}
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              className={"lucide lucide-chevron-down"}
              aria-hidden={"true"}
            >
              <path d={"m6 9 6 6 6-6"} />
            </svg>
          </span>
          <span className={"platform-payroll-filter"}>
            <svg
              xmlns={"http://www.w3.org/2000/svg"}
              fill={"none"}
              viewBox={"0 0 24 24"}
              className={"solar solar-tuning-2-bold text-[#8c8c8c]"}
              aria-hidden={"true"}
              style={{ width: "16px", height: "16px" } as CSSProperties}
              color={"var(--solar-color, currentColor)"}
              strokeWidth={"var(--solar-stroke-width, 1.5)"}
            >
              <path
                d={
                  "M9.25 14C10.9069 14 12.25 15.3431 12.25 17C12.25 18.6569 10.9069 20 9.25 20C7.59315 20 6.25 18.6569 6.25 17C6.25 15.3431 7.59315 14 9.25 14Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M14.25 4C12.5931 4 11.25 5.34315 11.25 7C11.25 8.65685 12.5931 10 14.25 10C15.9069 10 17.25 8.65685 17.25 7C17.25 5.34315 15.9069 4 14.25 4Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M8.75 6.20852C9.16421 6.20852 9.5 6.54431 9.5 6.95852C9.5 7.37273 9.16421 7.70852 8.75 7.70852L1.75 7.70852C1.33579 7.70852 1 7.37273 1 6.95852C1 6.54431 1.33579 6.20852 1.75 6.20852H8.75Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M14.75 16.2085C14.3358 16.2085 14 16.5443 14 16.9585C14 17.3727 14.3358 17.7085 14.75 17.7085H21.75C22.1642 17.7085 22.5 17.3727 22.5 16.9585C22.5 16.5443 22.1642 16.2085 21.75 16.2085H14.75Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M1 16.9585C1 16.5443 1.33579 16.2085 1.75 16.2085H3.75C4.16421 16.2085 4.5 16.5443 4.5 16.9585C4.5 17.3727 4.16421 17.7085 3.75 17.7085H1.75C1.33579 17.7085 1 17.3727 1 16.9585Z"
                }
                fill={"currentColor"}
              />
              <path
                d={
                  "M21.75 6.20852C22.1642 6.20852 22.5 6.54431 22.5 6.95852C22.5 7.37273 22.1642 7.70852 21.75 7.70852L19.75 7.70852C19.3358 7.70852 19 7.37273 19 6.95852C19 6.54431 19.3358 6.20852 19.75 6.20852H21.75Z"
                }
                fill={"currentColor"}
              />
            </svg>
            {"View"}
            <svg
              xmlns={"http://www.w3.org/2000/svg"}
              width={"12"}
              height={"12"}
              viewBox={"0 0 24 24"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"2"}
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              className={"lucide lucide-chevron-down"}
              aria-hidden={"true"}
            >
              <path d={"m6 9 6 6 6-6"} />
            </svg>
          </span>
        </div>
        <div
          className={
            "w-full overflow-hidden border-border bg-background text-sm platform-payroll-table border-0"
          }
        >
          <div
            className={"overflow-auto"}
            style={{ height: "325px" } as CSSProperties}
          >
            <table
              className={"border-collapse"}
              style={
                {
                  tableLayout: "fixed",
                  minWidth: "max(100%, 708px)",
                } as CSSProperties
              }
            >
              <colgroup>
                <col style={{ width: "48px" } as CSSProperties} />
                <col
                  style={{ width: "calc(26.67% - 12.8016px)" } as CSSProperties}
                />
                <col
                  style={{ width: "calc(21.82% - 10.4736px)" } as CSSProperties}
                />
                <col
                  style={{ width: "calc(16.97% - 8.1456px)" } as CSSProperties}
                />
                <col
                  style={{ width: "calc(15.76% - 7.5648px)" } as CSSProperties}
                />
                <col
                  style={{ width: "calc(18.78% - 9.0144px)" } as CSSProperties}
                />
                <col />
              </colgroup>
              <thead>
                <tr style={{ height: "36px" } as CSSProperties}>
                  <th
                    className={
                      "sticky top-0 z-10 border-border border-b bg-muted"
                    }
                  >
                    <div className={"flex items-center justify-center"}>
                      <label
                        htmlFor={"_R_d5q6hdavb_"}
                        className={
                          "inline-flex gap-3 items-center cursor-pointer size-6"
                        }
                      >
                        <button
                          id={"_R_d5q6hdavb_"}
                          type={"button"}
                          role={"checkbox"}
                          aria-checked={"mixed"}
                          aria-label={"Select all"}
                          data-state={"indeterminate"}
                          className={
                            "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-primary bg-primary text-primary-foreground"
                          }
                          tabIndex={0}
                        >
                          <svg
                            width={"12"}
                            height={"12"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"3"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            aria-hidden={"true"}
                            style={
                              {
                                opacity: "1",
                                transform: "none",
                              } as CSSProperties
                            }
                          >
                            <title>{"Partial selection"}</title>
                            <path
                              d={"M6 12h12"}
                              pathLength={"1"}
                              strokeDashoffset={"0"}
                              strokeDasharray={"1 1"}
                            />
                          </svg>
                        </button>
                      </label>
                    </div>
                  </th>
                  <th
                    className={
                      "group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"
                    }
                  >
                    <div
                      className={"flex h-full items-center justify-start"}
                      style={
                        {
                          height: "36px",
                          opacity: "1",
                          transform: "none",
                        } as CSSProperties
                      }
                    >
                      <button
                        type={"button"}
                        className={
                          "flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"
                        }
                      >
                        <span className={"truncate"}>
                          <span
                            className={
                              "platform-employee-heading inline-flex w-full items-center gap-1.5"
                            }
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"14"}
                              height={"14"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              color={"currentColor"}
                              className={"shrink-0"}
                              aria-hidden={"true"}
                            >
                              <path
                                d={
                                  "M11.995 13.5663L11 13.5C10.6446 13.5097 10.3134 13.5226 10.0008 13.5379C6.3 13.7193 3.28417 16.8058 3 20.5002"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <circle
                                cx={"11"}
                                cy={"6.5"}
                                r={"4"}
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M17.8979 15.0055L18.5578 16.2475C18.6478 16.4204 18.8878 16.5862 19.0902 16.618L20.2863 16.805C21.0513 16.925 21.2312 17.4472 20.6801 17.9624L19.7502 18.8374C19.5927 18.9856 19.5064 19.2715 19.5552 19.4761L19.8214 20.5594C20.0314 21.4168 19.5477 21.7485 18.7415 21.3004L17.6204 20.6758C17.4179 20.5629 17.0842 20.5629 16.878 20.6758L15.7569 21.3004C14.9544 21.7485 14.467 21.4133 14.677 20.5594L14.9432 19.4761C14.9919 19.2715 14.9057 18.9856 14.7482 18.8374L13.8183 17.9624C13.2709 17.4472 13.4471 16.925 14.212 16.805L15.4081 16.618C15.6069 16.5862 15.8468 16.4204 15.9368 16.2475L16.5968 15.0055C16.9567 14.3315 17.5417 14.3315 17.8979 15.0055Z"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                            </svg>
                            {t.colonnes[0]}
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"16"}
                              height={"16"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              color={"currentColor"}
                              className={"ml-auto shrink-0"}
                              aria-hidden={"true"}
                            >
                              <path
                                d={
                                  "M18.5618 19.5496C17.4511 20.5162 16.1087 21.2512 14.5904 21.6576C13.7249 21.8893 12.8554 22 12 22M2.3439 14.5847C2.06477 13.5441 1.96053 12.4978 2.01316 11.4771M3.08975 7.46053C3.301 7.04586 3.5409 6.64615 3.80765 6.26456M7.53022 3.05251C8.12024 2.7588 8.74825 2.51942 9.40963 2.34238C14.7425 0.914877 20.2255 4.08152 21.6561 9.41528C22.2166 11.5051 22.0719 13.6176 21.3677 15.5M7.46257 20.906C6.30344 20.3145 5.26113 19.4992 4.40468 18.5"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M11.9991 8V11.995M11.9991 11.995V16M11.9991 11.995L7.99414 11.995M11.9991 11.995H15.9941"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                            </svg>
                          </span>
                        </span>
                        <span
                          aria-hidden={"true"}
                          className={"inline-flex shrink-0"}
                          style={
                            {
                              opacity: "0.35",
                              transform: "none",
                            } as CSSProperties
                          }
                        >
                          <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            width={"24"}
                            height={"24"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            className={"lucide lucide-chevron-up h-3.5 w-3.5"}
                            aria-hidden={"true"}
                          >
                            <path d={"m18 15-6-6-6 6"} />
                          </svg>
                        </span>
                      </button>
                    </div>
                  </th>
                  <th
                    className={
                      "group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"
                    }
                  >
                    <div
                      className={"flex h-full items-center justify-start"}
                      style={
                        {
                          height: "36px",
                          opacity: "1",
                          transform: "none",
                        } as CSSProperties
                      }
                    >
                      <button
                        type={"button"}
                        className={
                          "flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"
                        }
                      >
                        <span className={"truncate"}>
                          <span className={"inline-flex items-center gap-1.5"}>
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"14"}
                              height={"14"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              color={"currentColor"}
                              className={"shrink-0"}
                              aria-hidden={"true"}
                            >
                              <path
                                d={
                                  "M8.5 18C10.3135 16.0463 13.667 15.9543 15.5 18M13.9406 12C13.9406 13.1046 13.0688 14 11.9934 14C10.918 14 10.0462 13.1046 10.0462 12C10.0462 10.8954 10.918 10 11.9934 10C13.0688 10 13.9406 10.8954 13.9406 12Z"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M9.5 4.00195C6.85561 4.01181 5.44101 4.10427 4.52513 4.97195C3.5 5.94312 3.5 7.5062 3.5 10.6324V15.3692C3.5 18.4954 3.5 20.0584 4.52513 21.0296C5.55025 22.0008 7.20017 22.0008 10.5 22.0008H13.5C16.7998 22.0008 18.4497 22.0008 19.4749 21.0296C20.5 20.0584 20.5 18.4954 20.5 15.3692V10.6324C20.5 7.5062 20.5 5.94312 19.4749 4.97195C18.559 4.10427 17.1444 4.01181 14.5 4.00195"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M9.77216 3.63163C9.8681 3.21682 9.91608 3.00942 10.0082 2.84004C10.2229 2.44546 10.6188 2.15548 11.0914 2.0467C11.2943 2 11.5296 2 12 2C12.4704 2 12.7057 2 12.9086 2.0467C13.3812 2.15548 13.7771 2.44545 13.9918 2.84004C14.0839 3.00942 14.1319 3.21682 14.2278 3.63163L14.3111 3.99176C14.4813 4.72744 14.5664 5.09528 14.438 5.37824C14.3549 5.5615 14.2132 5.71842 14.031 5.82911C13.7496 6 13.3324 6 12.4981 6H11.5019C10.6676 6 10.2504 6 9.96901 5.82911C9.78677 5.71842 9.6451 5.5615 9.56197 5.37824C9.43361 5.09528 9.51869 4.72744 9.68886 3.99176L9.77216 3.63163Z"
                                }
                                stroke={"currentColor"}
                                strokeWidth={"1.5"}
                              />
                            </svg>
                            {t.colonnes[1]}
                          </span>
                        </span>
                        <span
                          aria-hidden={"true"}
                          className={"inline-flex shrink-0"}
                          style={
                            {
                              opacity: "0.35",
                              transform: "none",
                            } as CSSProperties
                          }
                        >
                          <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            width={"24"}
                            height={"24"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            className={"lucide lucide-chevron-up h-3.5 w-3.5"}
                            aria-hidden={"true"}
                          >
                            <path d={"m18 15-6-6-6 6"} />
                          </svg>
                        </span>
                      </button>
                    </div>
                  </th>
                  <th
                    className={
                      "group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"
                    }
                  >
                    <div
                      className={"flex h-full items-center justify-start"}
                      style={
                        {
                          height: "36px",
                          opacity: "1",
                          transform: "none",
                        } as CSSProperties
                      }
                    >
                      <button
                        type={"button"}
                        className={
                          "flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"
                        }
                      >
                        <span className={"truncate"}>
                          <span className={"inline-flex items-center gap-1.5"}>
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"14"}
                              height={"14"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              color={"currentColor"}
                              className={"shrink-0"}
                              aria-hidden={"true"}
                            >
                              <path
                                d={
                                  "M2.01709 17C4.21666 17 5.99977 18.7831 5.99977 20.9827"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M18 20.9827V20.8908C18 18.742 19.742 17 21.8908 17"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M2.01738 10.981C4.21681 10.9808 6 9.19947 6 6.99999C4.44655 7.04679 3.51998 7.22004 2.87868 7.86135C2.23761 8.50242 2.06425 9.42854 2.01738 10.981ZM2.01738 10.981C2.01728 10.981 2.01719 10.981 2.01709 10.981M2.01738 10.981C2 11.5564 2 12.2178 2 12.9827V15C2 17.8284 2 19.2426 2.87868 20.1213C3.75736 21 5.17157 21 8 21H16C18.8284 21 20.2426 21 21.1213 20.1213C22 19.2426 22 17.8284 22 15V12.9827C22 10.1542 22 8.74003 21.1213 7.86135C20.48 7.22004 19.5534 7.04509 18 6.99829C18 9.17861 19.769 10.9497 21.9423 10.9806"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={"M12 7V3"}
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={"M15 7V5"}
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={"M9 7V5"}
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M15 14C15 15.6569 13.6569 17 12 17C10.3431 17 9 15.6569 9 14C9 12.3431 10.3431 11 12 11C13.6569 11 15 12.3431 15 14Z"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                            </svg>
                            {t.colonnes[2]}
                          </span>
                        </span>
                        <span
                          aria-hidden={"true"}
                          className={"inline-flex shrink-0"}
                          style={
                            {
                              opacity: "0.35",
                              transform: "none",
                            } as CSSProperties
                          }
                        >
                          <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            width={"24"}
                            height={"24"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            className={"lucide lucide-chevron-up h-3.5 w-3.5"}
                            aria-hidden={"true"}
                          >
                            <path d={"m18 15-6-6-6 6"} />
                          </svg>
                        </span>
                      </button>
                    </div>
                  </th>
                  <th
                    className={
                      "group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"
                    }
                  >
                    <div
                      className={"flex h-full items-center justify-start"}
                      style={
                        {
                          height: "36px",
                          opacity: "1",
                          transform: "none",
                        } as CSSProperties
                      }
                    >
                      <button
                        type={"button"}
                        className={
                          "flex h-full min-w-0 flex-1 select-none items-center gap-1 px-4 transition-colors hover:text-foreground justify-start"
                        }
                      >
                        <span className={"truncate"}>
                          <span className={"inline-flex items-center gap-1.5"}>
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"14"}
                              height={"14"}
                              viewBox={"0 0 24 24"}
                              fill={"none"}
                              color={"currentColor"}
                              className={"shrink-0"}
                              aria-hidden={"true"}
                            >
                              <path
                                d={
                                  "M14.4998 13.501C14.4998 14.8817 13.3805 16.001 11.9998 16.001C10.619 16.001 9.49976 14.8817 9.49976 13.501C9.49976 12.1203 10.619 11.001 11.9998 11.001C13.3805 11.001 14.4998 12.1203 14.4998 13.501Z"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M17.5 6.5498C19.1831 6.66255 20.3941 6.94811 21.1329 7.17709C21.6756 7.34528 22 7.85966 22 8.42782V18.1831C22 19.2982 20.7719 20.1372 19.6762 19.9303C18.7361 19.7528 17.5107 19.6101 16 19.6101C11.2491 19.6101 10.1096 21.4158 3.1448 19.88C2.47265 19.7318 2 19.1273 2 18.439V8.42193C2 7.44607 2.92079 6.73443 3.87798 6.92437C4.86572 7.12037 5.72897 7.24475 6.5 7.3151"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M2.00049 15.9971C4.20963 15.9971 6.00049 17.7879 6.00049 19.9971M22 10.97C20.2655 10.97 18.5005 9.04062 18.5005 7.00098M5.92901 7.25514C5.70483 8.90605 3.95133 10.501 2 10.501M18.102 19.5993C18.2601 17.8112 20.1009 16.501 22 16.501"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                              <path
                                d={
                                  "M12 7.50098V3.50098M15 7.50098V5.50098M9 7.50098V5.50098"
                                }
                                stroke={"currentColor"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                strokeWidth={"1.5"}
                              />
                            </svg>
                            {t.colonnes[3]}
                          </span>
                        </span>
                        <span
                          aria-hidden={"true"}
                          className={"inline-flex shrink-0"}
                          style={
                            {
                              opacity: "0.35",
                              transform: "none",
                            } as CSSProperties
                          }
                        >
                          <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            width={"24"}
                            height={"24"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            className={"lucide lucide-chevron-up h-3.5 w-3.5"}
                            aria-hidden={"true"}
                          >
                            <path d={"m18 15-6-6-6 6"} />
                          </svg>
                        </span>
                      </button>
                    </div>
                  </th>
                  <th
                    className={
                      "group sticky top-0 z-10 border-border border-b bg-muted p-0 font-medium text-muted-foreground data-[drop=true]:before:absolute data-[drop=true]:before:inset-y-0 data-[drop=true]:before:left-0 data-[drop=true]:before:w-0.5 data-[drop=true]:before:bg-primary data-[dropend=true]:after:absolute data-[dropend=true]:after:inset-y-0 data-[dropend=true]:after:right-0 data-[dropend=true]:after:w-0.5 data-[dropend=true]:after:bg-primary"
                    }
                  >
                    <div
                      className={"flex h-full items-center justify-start"}
                      style={
                        {
                          height: "36px",
                          opacity: "1",
                          transform: "none",
                        } as CSSProperties
                      }
                    >
                      <span
                        className={"min-w-0 flex-1 truncate px-4 text-left"}
                      >
                        <span className={"inline-flex items-center gap-1.5"}>
                          <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            fill={"none"}
                            viewBox={"0 0 24 24"}
                            aria-hidden={"true"}
                            className={
                              "solar solar-circle-dashed-outline shrink-0"
                            }
                            style={
                              { width: "14px", height: "14px" } as CSSProperties
                            }
                            color={"var(--solar-color, currentColor)"}
                            strokeWidth={"var(--solar-stroke-width, 1.5)"}
                          >
                            <path
                              d={
                                "M19.6019 4.39914C20.1041 4.90138 20.5465 5.44177 20.9291 6.01085C21.1601 6.35456 21.069 6.82039 20.7254 7.05148C20.3818 7.28249 19.9159 7.19121 19.6848 6.84777C19.3559 6.35864 18.9746 5.8932 18.5412 5.4598C18.1078 5.0264 17.6424 4.64515 17.1533 4.31628C16.8095 4.08518 16.7178 3.61871 16.9489 3.27495C17.1799 2.93139 17.6458 2.84041 17.9895 3.07124C18.5587 3.45389 19.0996 3.89683 19.6019 4.39914Z"
                              }
                              fill={"currentColor"}
                            />
                            <path
                              d={
                                "M22.75 12.0005C22.75 12.7107 22.6807 13.4057 22.5488 14.0786C22.4691 14.485 22.0753 14.75 21.6689 14.6704C21.2626 14.5908 20.9978 14.1968 21.0771 13.7905C21.1905 13.2121 21.25 12.6134 21.25 12.0005C21.25 11.3876 21.1905 10.7889 21.0771 10.2104C20.9975 9.80397 21.2625 9.40925 21.6689 9.32959C22.0753 9.25004 22.469 9.51514 22.5488 9.92139C22.6807 10.5944 22.75 11.2901 22.75 12.0005Z"
                              }
                              fill={"currentColor"}
                            />
                            <path
                              d={
                                "M19.6009 19.6019C19.0986 20.1041 18.5582 20.5465 17.9892 20.9291C17.6454 21.1601 17.1796 21.069 16.9485 20.7254C16.7175 20.3818 16.8088 19.9159 17.1522 19.6848C17.6414 19.3559 18.1068 18.9746 18.5402 18.5412C18.9736 18.1078 19.3549 17.6424 19.6837 17.1533C19.9148 16.8095 20.3813 16.7178 20.725 16.9489C21.0686 17.1799 21.1596 17.6458 20.9288 17.9895C20.5461 18.5587 20.1032 19.0996 19.6009 19.6019Z"
                              }
                              fill={"currentColor"}
                            />
                            <path
                              d={
                                "M11.9995 22.75C11.2893 22.75 10.5943 22.6807 9.92139 22.5488C9.51502 22.4691 9.25001 22.0753 9.32959 21.6689C9.40922 21.2626 9.80315 20.9978 10.2095 21.0771C10.7879 21.1905 11.3866 21.25 11.9995 21.25C12.6124 21.25 13.2111 21.1905 13.7896 21.0771C14.196 20.9975 14.5908 21.2625 14.6704 21.6689C14.75 22.0753 14.4849 22.469 14.0786 22.5488C13.4056 22.6807 12.7099 22.75 11.9995 22.75Z"
                              }
                              fill={"currentColor"}
                            />
                            <path
                              d={
                                "M4.39811 19.6009C3.89591 19.0986 3.45348 18.5582 3.0709 17.9892C2.83993 17.6454 2.93097 17.1796 3.27461 16.9485C3.61823 16.7175 4.08406 16.8088 4.31524 17.1522C4.64408 17.6414 5.02541 18.1068 5.45877 18.5402C5.89217 18.9736 6.35759 19.3549 6.84674 19.6837C7.1905 19.9148 7.28224 20.3813 7.05114 20.725C6.82008 21.0686 6.35419 21.1596 6.01051 20.9288C5.44133 20.5461 4.90042 20.1032 4.39811 19.6009Z"
                              }
                              fill={"currentColor"}
                            />
                            <path
                              d={
                                "M1.25 11.9995C1.25003 11.2893 1.3193 10.5943 1.45117 9.92139C1.53089 9.51503 1.92466 9.25001 2.33105 9.32959C2.73738 9.40922 3.00222 9.80315 2.92285 10.2095C2.8095 10.7879 2.75003 11.3866 2.75 11.9995C2.75 12.6124 2.80951 13.2111 2.92285 13.7896C3.00251 14.196 2.73754 14.5908 2.33105 14.6704C1.92474 14.75 1.53097 14.4849 1.45117 14.0786C1.31927 13.4056 1.25 12.7099 1.25 11.9995Z"
                              }
                              fill={"currentColor"}
                            />
                            <path
                              d={
                                "M4.39914 4.39811C4.90138 3.89591 5.44177 3.45348 6.01085 3.0709C6.35456 2.83993 6.82039 2.93097 7.05148 3.27461C7.28249 3.61823 7.19121 4.08406 6.84777 4.31525C6.35864 4.64408 5.8932 5.02541 5.4598 5.45877C5.0264 5.89217 4.64515 6.35759 4.31628 6.84674C4.08518 7.1905 3.61871 7.28224 3.27495 7.05114C2.93139 6.82008 2.84041 6.35419 3.07124 6.01051C3.45389 5.44133 3.89683 4.90042 4.39914 4.39811Z"
                              }
                              fill={"currentColor"}
                            />
                            <path
                              d={
                                "M12.0005 1.25C12.7107 1.25003 13.4057 1.3193 14.0786 1.45117C14.485 1.53089 14.75 1.92466 14.6704 2.33105C14.5908 2.73738 14.1968 3.00222 13.7905 2.92285C13.2121 2.8095 12.6134 2.75003 12.0005 2.75C11.3876 2.75 10.7889 2.80951 10.2104 2.92285C9.80397 3.00251 9.40925 2.73754 9.32959 2.33105C9.25004 1.92474 9.51514 1.53097 9.92139 1.45117C10.5944 1.31927 11.2901 1.25 12.0005 1.25Z"
                              }
                              fill={"currentColor"}
                            />
                          </svg>
                          {t.colonnes[4]}
                        </span>
                      </span>
                    </div>
                  </th>
                  <th
                    aria-hidden={"true"}
                    className={
                      "sticky top-0 z-10 border-border border-b bg-muted"
                    }
                  />
                </tr>
              </thead>
              <tbody>
                {t.lignes.map((l, i) =>
                  l.coche ? (
                    <tr
                      key={l.nom}
                      data-selected={"true"}
                      className={
                        "border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"
                      }
                      style={{ height: "36px" } as CSSProperties}
                    >
                      <td className={"text-center"}>
                        <div className={"flex items-center justify-center"}>
                          <label
                            htmlFor={`m_${i}`}
                            className={
                              "inline-flex gap-3 items-center cursor-pointer"
                            }
                          >
                            <button
                              id={`m_${i}`}
                              type={"button"}
                              role={"checkbox"}
                              aria-checked={"true"}
                              aria-label={`Select the row ${i + 1}`}
                              data-state={"checked"}
                              className={
                                "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-primary bg-primary text-primary-foreground"
                              }
                              tabIndex={0}
                            >
                              <svg
                                width={"12"}
                                height={"12"}
                                viewBox={"0 0 24 24"}
                                fill={"none"}
                                stroke={"currentColor"}
                                strokeWidth={"3"}
                                strokeLinecap={"round"}
                                strokeLinejoin={"round"}
                                aria-hidden={"true"}
                                style={
                                  {
                                    opacity: "1",
                                    transform: "none",
                                  } as CSSProperties
                                }
                              >
                                <title>{"Selected"}</title>
                                <path
                                  d={"M5 13l4 4L19 7"}
                                  pathLength={"1"}
                                  strokeDashoffset={"0"}
                                  strokeDasharray={"1 1"}
                                />
                              </svg>
                            </button>
                          </label>
                        </div>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span className={"flex items-center gap-2"}>
                          <span
                            className={"platform-avatar"}
                            style={{
                              background: l.fond,
                              color: "#fff",
                              fontWeight: 700,
                            }}
                            aria-hidden={"true"}
                          >
                            {l.initiales}
                          </span>
                          <span className={"truncate"}>{l.nom}</span>
                        </span>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        {l.piece}
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span className={"tabular-nums"}>{l.montant}</span>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span className={"tabular-nums"}>{l.reste}</span>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span
                          className={`platform-status ${l.alerte ? "is-warning" : ""}`}
                        >
                          <i />
                          {l.statut}
                        </span>
                      </td>
                      <td aria-hidden={"true"} />
                    </tr>
                  ) : (
                    <tr
                      key={l.nom}
                      data-selected={"false"}
                      className={
                        "border-border/60 border-b transition-colors data-[selected=true]:bg-muted/60 hover:bg-muted/50"
                      }
                      style={{ height: "36px" } as CSSProperties}
                    >
                      <td className={"text-center"}>
                        <div className={"flex items-center justify-center"}>
                          <label
                            htmlFor={`m_${i}`}
                            className={
                              "inline-flex gap-3 items-center cursor-pointer"
                            }
                          >
                            <button
                              id={`m_${i}`}
                              type={"button"}
                              role={"checkbox"}
                              aria-checked={"false"}
                              aria-label={`Select the row ${i + 1}`}
                              data-state={"unchecked"}
                              className={
                                "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60 border-muted-foreground/50 bg-background hover:border-muted-foreground"
                              }
                              tabIndex={0}
                            />
                          </label>
                        </div>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span className={"flex items-center gap-2"}>
                          <span
                            className={"platform-avatar"}
                            style={{
                              background: l.fond,
                              color: "#fff",
                              fontWeight: 700,
                            }}
                            aria-hidden={"true"}
                          >
                            {l.initiales}
                          </span>
                          <span className={"truncate"}>{l.nom}</span>
                        </span>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        {l.piece}
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span className={"tabular-nums"}>{l.montant}</span>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span className={"tabular-nums"}>{l.reste}</span>
                      </td>
                      <td className={"truncate px-4 text-foreground text-left"}>
                        <span
                          className={`platform-status ${l.alerte ? "is-warning" : ""}`}
                        >
                          <i />
                          {l.statut}
                        </span>
                      </td>
                      <td aria-hidden={"true"} />
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className={"platform-agent platform-payroll-review"}>
          <div
            className={"pointer-events-none absolute inset-0"}
            aria-hidden={"true"}
          >
            <RubanFibre variante="droit" />
          </div>
          <div className={"platform-review-copy"}>
            <div className={"platform-agent-label"}>
              <svg viewBox={"0 0 20 20"} fill={"none"} aria-hidden={"true"}>
                <path
                  d={"M10 2c0 5-3 8-8 8 5 0 8 3 8 8 0-5 3-8 8-8-5 0-8-3-8-8Z"}
                  fill={"currentColor"}
                />
              </svg>
              {" AI summary"}
            </div>
            <p>{t.resume}</p>
          </div>
          <div className={"platform-actions"}>
            <button type={"button"} aria-expanded={"false"}>
              {t.voir}
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                fill={"none"}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
                className={"solar solar-arrow-right-up-outline"}
                style={{ width: "16px", height: "16px" } as CSSProperties}
                color={"var(--solar-color, currentColor)"}
                strokeWidth={"var(--solar-stroke-width, 1.5)"}
              >
                <path
                  d={
                    "M9 6.75C8.58579 6.75 8.25 6.41421 8.25 6C8.25 5.58579 8.58579 5.25 9 5.25H18C18.4142 5.25 18.75 5.58579 18.75 6V15C18.75 15.4142 18.4142 15.75 18 15.75C17.5858 15.75 17.25 15.4142 17.25 15V7.81066L6.53033 18.5303C6.23744 18.8232 5.76256 18.8232 5.46967 18.5303C5.17678 18.2374 5.17678 17.7626 5.46967 17.4697L16.1893 6.75H9Z"
                  }
                  fillRule={"evenodd"}
                  clipRule={"evenodd"}
                  fill={"currentColor"}
                />
              </svg>
            </button>
            <button
              type={"button"}
              className={"is-primary platform-approve"}
              disabled={true}
            >
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                fill={"none"}
                viewBox={"0 0 24 24"}
                aria-hidden={"true"}
                className={"solar solar-check-circle-bold"}
                style={{ width: "14px", height: "14px" } as CSSProperties}
                color={"var(--solar-color, currentColor)"}
                strokeWidth={"var(--solar-stroke-width, 1.5)"}
              >
                <path
                  d={
                    "M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM16.0303 8.96967C16.3232 9.26256 16.3232 9.73744 16.0303 10.0303L11.0303 15.0303C10.7374 15.3232 10.2626 15.3232 9.96967 15.0303L7.96967 13.0303C7.67678 12.7374 7.67678 12.2626 7.96967 11.9697C8.26256 11.6768 8.73744 11.6768 9.03033 11.9697L10.5 13.4393L12.7348 11.2045L14.9697 8.96967C15.2626 8.67678 15.7374 8.67678 16.0303 8.96967Z"
                  }
                  fillRule={"evenodd"}
                  clipRule={"evenodd"}
                  fill={"currentColor"}
                />
              </svg>
              {t.valider}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
