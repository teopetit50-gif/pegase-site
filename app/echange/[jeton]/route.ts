import { EN_TETES_PAGE, JETON, habillerPage, lirePageEnLigne, pageAbsente } from "@/lib/proposition-suivie";

/* GET /echange/<jeton> — le récapitulatif suivi d'un rendez-vous (09/12/2026).
   La page interactive envoyée en lien dans le mail de suivi d'une R1 : un mail
   ne fait rien tourner d'interactif, un PDF non plus. Comme /proposition/<jeton>,
   elle se lit dans la base de l'app Omega Équipe à chaque ouverture (table
   equipe_recapitulatifs) : la retirer la coupe aussitôt, et sa lecture est
   mesurée de la même façon. Détail : lib/proposition-suivie.ts.
   ?apercu : l'ouverture de l'équipe n'est pas comptée. */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params;
  const absente = pageAbsente("recapitulatif");
  if (!JETON.test(jeton)) return new Response(absente, { status: 404, headers: EN_TETES_PAGE });
  const html = await lirePageEnLigne(jeton, "recapitulatif");
  if (html === undefined) {
    return new Response(absente.replace("Cette page n’est plus en ligne", "La page ne répond pas, réessayez dans un instant"), {
      status: 503,
      headers: { ...EN_TETES_PAGE, "Retry-After": "30" },
    });
  }
  if (html === null) return new Response(absente, { status: 404, headers: EN_TETES_PAGE });
  const apercu = new URL(req.url).searchParams.has("apercu");
  return new Response(habillerPage(html, jeton, apercu, "recapitulatif"), { status: 200, headers: EN_TETES_PAGE });
}
