import { createHash } from "node:crypto";
import { COURRIEL } from "@/lib/reservation";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase/config";
import { appelPorte, lireJson, origineRefusee } from "@/lib/securite";

/* ══════════════════════════════════════════════════════════════════════
   POST /api/contact — le formulaire du service client part par e-mail
   (08/09/2026)

   Reçoit les champs de components/contact/FormulaireContact.tsx et envoie
   UN e-mail à contact@omegaai.fr (COURRIEL, lib/reservation.ts) avec
   l'adresse du client en « répondre à » : depuis leur boîte, les associés
   répondent d'un clic et le client reçoit la réponse à son adresse.

   Transport : un appel HTTP au service d'envoi déjà utilisé par le
   cockpit (POST https://api.resend.com/emails, même forme de corps que
   pegase-dashboard/lib/mail/resend.ts), sans dépendance npm.

   Variables d'environnement, à poser dans Vercel sur le projet du SITE
   (pegase-site2) — la même clé que le cockpit peut servir :
   · RESEND_API_KEY — sans elle, la route répond 503 « indisponible » et
     le formulaire propose WhatsApp et l'adresse : rien ne casse ;
   · MAIL_EXPEDITEUR — facultatif, « Omega <bonjour@auth.omegaai.fr> »
     par défaut (le sous-domaine déjà vérifié chez le service d'envoi).

   Garde-fous : tailles bornées, adresse vérifiée, pot de miel (un robot
   reçoit 200 sans envoi — on ne lui apprend rien), délai 10 s, aucune
   clé dans les journaux. Pas de stockage : le message ne vit que dans la
   boîte de l'agence.
   ══════════════════════════════════════════════════════════════════════ */

export const runtime = "nodejs";

const API_ENVOI = "https://api.resend.com/emails";
const EXPEDITEUR_PAR_DEFAUT = "Omega <bonjour@auth.omegaai.fr>";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* 23/12/2026 — demande de Teo : tout ce qui part du site arrive chez lui en
   passant par contact@omegaai.fr, seule adresse écrite dans le code (elle
   remplace l'adresse directe du 24/10 pour les retours de l'espace client).
   Le destinataire est fixé ici : le navigateur ne le choisit jamais. */

/* 23/12/2026 — « avant » manquait depuis que le formulaire le propose : tout
   futur client qui choisissait « Une question avant de commencer » voyait
   son message refusé (400). Toute valeur de SUJETS du formulaire
   (components/contact/FormulaireContact.tsx) doit figurer ici. */
const SUJETS: Record<string, string> = {
  avant: "Une question avant de commencer",
  installation: "Mon installation ou ma réunion",
  abonnement: "Mon abonnement ou une facture",
  poste: "Un poste en service",
  application: "L'application",
  site: "Mon site",
  autre: "Autre chose",
  feedback: "Feedback de l'espace client",
  /* 26/12/2026 — la page /studio : le visiteur y décrit ce qui lui manque et
     demande un devis (components/studio/moteur.ts). */
  studio: "Demande de devis Omega Studio",
};

function texte(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";
}

/* 25/09/2026 — audit sécurité : sans limite, un robot pouvait envoyer ce
   formulaire en boucle, noyer la boîte de l'agence et vider le quota du
   service d'envoi, partagé avec les codes de connexion. Au plus 3 envois
   par heure et par empreinte d'adresse IP, 20 par heure et 60 par jour au
   total — compté en base (public.limiter_contact, migration
   base-de-donnees/2026-09-25-securite-limites.sql) : un compteur en
   mémoire se remettrait à zéro à chaque démarrage à froid.
   L'IP n'est jamais stockée, seulement son empreinte, purgée après 48 h.
   Sans réponse claire de la base (panne, migration annulée), on ENVOIE :
   la limite arrête un robot, elle ne doit jamais faire taire un client
   par accident. Refus → 429 : le formulaire affiche « réessayez dans un
   instant, ou écrivez-nous » avec l'adresse, sans changement d'écran. */
async function envoiAutorise(req: Request): Promise<boolean> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnue";
  const empreinte = createHash("sha256").update(ip).digest("hex").slice(0, 32);
  const appel = (fonction: string, corps: Record<string, string>) =>
    fetch(`${SUPABASE_URL}/rest/v1/rpc/${fonction}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(corps),
      signal: AbortSignal.timeout(5_000),
    });
  try {
    /* 27/09/2026 — la limite passe par la porte « routes-site »
       (appelPorte, lib/securite.ts) : la base refuse limiter_contact en
       direct, qu'un script appelait pour remplir le compteur global et
       fermer le formulaire à tout le monde. Porte injoignable : l'appel
       d'avant, tant que la base l'accepte, sinon on envoie (règle
       ci-dessus). */
    const porte = await appelPorte(req, "limiter_contact", { ip: empreinte });
    if (porte?.ok) return (await porte.json()) !== false;
    if (porte) console.error(`[securite] porte routes-site, contact : HTTP ${porte.status}`);
    const r = await appel("limiter_contact", { p_cle: empreinte });
    if (!r.ok) return true;
    return (await r.json()) !== false;
  } catch {
    return true;
  }
}

function echapper(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  /* 25/09 — gardes de lib/securite.ts : une page tierce ne fait pas poster
     ce formulaire par le navigateur de ses visiteurs, et le corps est lu
     borné (16 Ko). La limite d'envoi, elle, est comptée en base juste avant
     l'envoi (envoiAutorise, plus haut) — pas de second compteur en mémoire. */
  if (origineRefusee(req)) {
    return Response.json({ ok: false, motif: "origine" }, { status: 403 });
  }
  const corps = (await lireJson(req, 16_000)) as Record<string, unknown> | undefined;
  if (corps === undefined) {
    return Response.json({ ok: false, motif: "requete" }, { status: 400 });
  }

  /* 15/09 — le corps « null » passait au travers et cassait juste en
     dessous. `JSON.parse("null")` réussit : ce n'est pas une erreur de
     syntaxe, donc le catch ne voyait rien, et c'est `corps.x7` qui levait
     un TypeError — une 500 au lieu d'une 400, pour la seule charge sur
     les treize essayées en recette. Un tableau ou un nombre tombaient
     déjà correctement en 400 plus bas, faute de champs requis. */
  if (!corps || typeof corps !== "object" || Array.isArray(corps)) {
    return Response.json({ ok: false, motif: "requete" }, { status: 400 });
  }

  /* robot pris au pot de miel : on fait comme si tout allait bien */
  if (texte(corps.x7, 10)) return Response.json({ ok: true });

  const prenom = texte(corps.prenom, 80);
  const nom = texte(corps.nom, 80);
  const entreprise = texte(corps.entreprise, 120);
  const email = texte(corps.email, 160).toLowerCase();
  const telephone = texte(corps.telephone, 40);
  const sujetCle = texte(corps.sujet, 20);
  const message = typeof corps.message === "string" ? corps.message.trim().slice(0, 4000) : "";
  const sujet = SUJETS[sujetCle] ?? "Autre chose";

  if (!prenom || !nom || !EMAIL.test(email) || !SUJETS[sujetCle] || message.length < 10) {
    return Response.json({ ok: false, motif: "champs" }, { status: 400 });
  }

  const cle = process.env.RESEND_API_KEY;
  if (!cle) {
    console.error("[contact] RESEND_API_KEY absente : message non transmis (", sujet, ")");
    return Response.json({ ok: false, motif: "indisponible" }, { status: 503 });
  }

  if (!(await envoiAutorise(req))) {
    console.warn("[contact] limite d'envoi atteinte : message refusé (", sujet, ")");
    return Response.json({ ok: false, motif: "limite" }, { status: 429 });
  }

  const qui =`${prenom} ${nom}${entreprise ? ` (${entreprise})` : ""}`;
  const provenance =
    sujetCle === "feedback"
      ? "le panneau Feedback de l'espace client, omegaai.fr/espace2"
      : sujetCle === "studio"
        ? "la page Omega Studio, omegaai.fr/studio"
        : "le formulaire du service client, omegaai.fr/contact";
  /* une demande de devis se reconnaît d'un coup d'œil dans la boîte : la page
     promet une réponse sous une heure */
  const objet = sujetCle === "studio" ? `${sujet} — ${qui}` : `Service client — ${sujet} — ${qui}`;
  const lignes = [
    `De : ${qui}`,
    `E-mail : ${email}`,
    telephone ? `Téléphone / WhatsApp : ${telephone}` : null,
    `Demande : ${sujet}`,
    "",
    message,
    "",
    `— Envoyé depuis ${provenance}. Répondre à ce message répond au client.`,
  ].filter((l): l is string => l !== null);

  const html =
    `<div style="font-family:-apple-system,Segoe UI,Inter,Roboto,sans-serif;font-size:15px;line-height:1.6;color:#050505">` +
    `<p><strong>De :</strong> ${echapper(qui)}<br><strong>E-mail :</strong> <a href="mailto:${echapper(email)}">${echapper(email)}</a>` +
    (telephone ? `<br><strong>Téléphone / WhatsApp :</strong> ${echapper(telephone)}` : "") +
    `<br><strong>Demande :</strong> ${echapper(sujet)}</p>` +
    `<p style="white-space:pre-wrap;border-left:3px solid #e9cd91;padding-left:12px">${echapper(message)}</p>` +
    `<p style="color:#616161;font-size:13px">Envoyé depuis ${echapper(provenance)}. Répondre à ce message répond au client.</p></div>`;

  try {
    const r = await fetch(API_ENVOI, {
      method: "POST",
      headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.MAIL_EXPEDITEUR?.trim() || EXPEDITEUR_PAR_DEFAUT,
        to: [COURRIEL],
        reply_to: email,
        subject: objet,
        text: lignes.join("\n"),
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) {
      const j = (await r.json().catch(() => null)) as { message?: string } | null;
      console.error("[contact] envoi refusé :", r.status, j?.message ?? "");
      return Response.json({ ok: false, motif: "envoi" }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[contact] envoi :", e instanceof Error ? e.message : "injoignable");
    return Response.json({ ok: false, motif: "envoi" }, { status: 502 });
  }
}
