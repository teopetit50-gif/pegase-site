import type { ReactNode } from "react";
import { googleSansAccueil } from "@/app/_polices/google-sans-accueil";
import SxRegles from "@/components/accueil-sx/SxRegles";
import "./charte.css";

/* La racine d'une page de la vitrine (25/11/2026, docs/charte-accueil.md) :
   pose `.charte` (fond, encre, Google Sans, alias de police) et les marges
   hachurées de l'accueil, qui se calent sur chaque `data-gutter-guide` de la
   page. Les sections vont dedans : <Section>, <EnTeteSection>… */
export default function Cadre({
  children,
  gouttieres = true,
  className = "",
}: {
  children: ReactNode;
  gouttieres?: boolean;
  className?: string;
}) {
  return (
    <div className={`charte relative isolate ${googleSansAccueil.variable} ${className}`}>
      {gouttieres && <SxRegles />}
      {children}
    </div>
  );
}
