import { createHash } from "node:crypto";
import { JETON, noterLecture } from "@/lib/proposition-suivie";
import { adresseIp, limiteDepassee, lireJson, origineRefusee } from "@/lib/securite";

/* POST /api/lecture — la mesure de lecture d'une page de proposition
   (05/12/2026). Reçoit le battement envoyé par la page (lib/proposition-suivie.ts)
   et le note dans la base de l'app Omega Équipe (noter_lecture).

   Ni l'adresse IP ni le navigateur ne sont gardés : on en fait ici une
   empreinte sha256, que la base sale avec le sel de la proposition et
   tronque. Le signal « Global Privacy Control » (Sec-GPC) et « Do Not
   Track » coupent la mesure, comme les robots déclarés. Réponse 204 dans
   tous les cas : la page n'attend rien et on n'apprend rien à un robot. */

export const runtime = "nodejs";

const VISITE = /^[a-z0-9]{12,40}$/;
const APPAREILS = new Set(["ordinateur", "mobile", "tablette"]);
const ROBOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|python|curl|wget/i;
const RIEN = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (origineRefusee(req)) return RIEN();
  if (req.headers.get("sec-gpc") === "1" || req.headers.get("dnt") === "1") return RIEN();
  const navigateur = req.headers.get("user-agent") || "";
  if (!navigateur || ROBOT.test(navigateur)) return RIEN();
  if (limiteDepassee("lecture", req, 240, 10 * 60_000, 20_000)) return RIEN();

  const corps = (await lireJson(req, 4096)) as Record<string, unknown> | undefined;
  if (!corps || typeof corps !== "object") return RIEN();
  const { j, v, a, s, p } = corps;
  if (typeof j !== "string" || !JETON.test(j) || typeof v !== "string" || !VISITE.test(v)) return RIEN();
  const secondes = typeof s === "number" && Number.isFinite(s) ? Math.min(Math.max(Math.round(s), 0), 14_400) : 0;
  const parties = Array.isArray(p)
    ? p.filter((x): x is string => typeof x === "string").map((x) => x.trim().slice(0, 80)).filter(Boolean).slice(0, 40)
    : [];

  const empreinte = createHash("sha256").update(`${adresseIp(req)}|${navigateur}`).digest("hex");
  await noterLecture({
    jeton: j,
    visite: v,
    empreinte,
    appareil: typeof a === "string" && APPAREILS.has(a) ? a : null,
    secondes,
    parties,
  });
  return RIEN();
}
