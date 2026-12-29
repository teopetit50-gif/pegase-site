import { EXEMPLE } from "@/lib/questionnaire-exemple";
import { pageQuestionnaire } from "@/lib/questionnaire-page";
import { EN_TETES_PAGE } from "@/lib/proposition-suivie";

/* GET /questions/exemple — la page de questions d'un client inventé, pour la
   montrer (29/12/2026). Elle n'envoie rien : les réponses restent dans
   l'appareil de celui qui l'ouvre. Pas de lien vers elle sur le site, noindex. */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return new Response(pageQuestionnaire("exemple", { contenu: EXEMPLE, reponses: {}, envoye: false, exemple: true }), {
    status: 200,
    headers: EN_TETES_PAGE,
  });
}
