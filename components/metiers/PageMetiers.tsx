/* ══════════════════════════════════════════════════════════════════════
   /metiers — la page (19/12/2026)
   Une seule page « Métiers », un sélecteur qui change le contenu
   (décision de Teo du 19/12). Le dessin est celui de la page Nivara
   (/secteurs/architectes-nivara, jamais mise au menu), habillé aux
   couleurs et à la police du site (app/metiers/metiers.css).
   ══════════════════════════════════════════════════════════════════════ */
import PageShell from "@/components/PageShell";
import { googleSansAccueil } from "@/app/_polices/google-sans-accueil";
import Heros from "./Heros";
import Selecteur from "./Selecteur";
import Couche from "./Couche";
import Journee from "./Journee";
import Demarrer from "./Demarrer";
import Appel from "./Appel";
import type { Metier } from "./textes";

export default function PageMetiers({ metier }: { metier: Metier }) {
  return (
    <PageShell>
      <div className={`p-metiers ${googleSansAccueil.variable}`}>
        <Heros />
        <Selecteur actif={metier.slug} />
        <Couche metier={metier} />
        <Journee metier={metier} />
        <Demarrer />
        <Appel />
      </div>
    </PageShell>
  );
}
