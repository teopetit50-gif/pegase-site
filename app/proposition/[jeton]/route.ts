import { EN_TETES_PAGE, JETON, habillerPage, lirePageEnLigne, pageAbsente } from "@/lib/proposition-suivie";

/* GET /proposition/<jeton> — la page suivie d'une proposition (05/12/2026).
   Elle se lit dans la base de l'app Omega Équipe à chaque ouverture : un
   « Retirer » dans l'app la coupe aussitôt. Détail : lib/proposition-suivie.ts.
   ?apercu : l'ouverture de l'équipe, depuis l'app, n'est pas comptée. */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params;
  if (!JETON.test(jeton)) return new Response(pageAbsente(), { status: 404, headers: EN_TETES_PAGE });
  const html = await lirePageEnLigne(jeton);
  if (html === undefined) {
    return new Response(pageAbsente().replace("Cette page n’est plus en ligne", "La page ne répond pas, réessayez dans un instant"), {
      status: 503,
      headers: { ...EN_TETES_PAGE, "Retry-After": "30" },
    });
  }
  if (html === null) return new Response(pageAbsente(), { status: 404, headers: EN_TETES_PAGE });
  const apercu = new URL(req.url).searchParams.has("apercu");
  return new Response(habillerPage(html, jeton, apercu), { status: 200, headers: EN_TETES_PAGE });
}
