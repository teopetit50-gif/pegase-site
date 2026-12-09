import { TABLEAU_CLE, TABLEAU_URL } from "@/lib/teo/tableau-config";
import { COURRIEL } from "@/lib/reservation";

/* ══ LA PAGE SUIVIE D'UNE PROPOSITION — 05/12/2026 ═══════════════════════
   omegaai.fr/proposition/<jeton> remplace les propositions-xxx.vercel.app.

   La page n'est pas dans ce dépôt (aucune donnée client dans Git) : Claude
   la fabrique (skill proposition, mettre-en-page.py), la range dans l'app
   Omega Équipe, et Teo la publie d'un clic. Elle vit dans la base de l'app
   (projet Supabase du tableau, table equipe_propositions, colonne
   page_en_ligne) et se lit ici par la fonction proposition_en_ligne(jeton),
   avec la clé publique : la fonction ne rend rien d'autre que la page.

   Ce que ce fichier ajoute à la page rangée :
   · la police Google Sans, servie par omegaai.fr (la page la demandait à
     Google Fonts, que la CSP du site refuse et qui donnerait l'adresse IP
     du lecteur à Google) ;
   · noindex et no-referrer (le lien porte le jeton : il ne doit fuir nulle
     part) ;
   · la mesure de lecture : ouvertures, temps de lecture, parties lues, sans
     cookie ni stockage sur l'appareil (sauf le refus, si le lecteur le
     demande), et la mention qui l'explique, avec le refus en un clic. Le
     signal « Global Privacy Control » et « Do Not Track » coupent la mesure.
   Source de la base : app-equipe/base/018_page_suivie.sql.
   ══════════════════════════════════════════════════════════════════════ */

export const JETON = /^[0-9a-f]{32}$/;

/* 09/12/2026 — le même habillage sert le récapitulatif d'un rendez-vous,
   sur omegaai.fr/echange/<jeton> (app/echange/[jeton]/route.ts). La page vit
   dans la table equipe_recapitulatifs de la base de l'app (source :
   app-equipe/base/036_recapitulatifs.sql), se lit par recapitulatif_en_ligne,
   et noter_lecture compte ses lectures comme celles d'une proposition. */
export type Genre = "proposition" | "recapitulatif";

const FONCTION_EN_LIGNE: Record<Genre, string> = {
  proposition: "proposition_en_ligne",
  recapitulatif: "recapitulatif_en_ligne",
};

/** La page en ligne, `null` si elle n'existe pas ou n'est plus en ligne, `undefined` si la base ne répond pas. */
export async function lirePageEnLigne(jeton: string, genre: Genre = "proposition"): Promise<string | null | undefined> {
  try {
    const r = await fetch(`${TABLEAU_URL}/rest/v1/rpc/${FONCTION_EN_LIGNE[genre]}`, {
      method: "POST",
      headers: { apikey: TABLEAU_CLE, "Content-Type": "application/json" },
      body: JSON.stringify({ p_jeton: jeton }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return undefined;
    const html = (await r.json()) as unknown;
    return typeof html === "string" && html.length > 0 ? html : null;
  } catch {
    return undefined;
  }
}

/** Note une lecture. L'empreinte (sha256 de « IP|navigateur ») est salée par la base, qui n'en garde que 24 signes. */
export async function noterLecture(champs: {
  jeton: string;
  visite: string;
  empreinte: string;
  appareil: string | null;
  secondes: number;
  parties: string[];
}): Promise<boolean> {
  try {
    const r = await fetch(`${TABLEAU_URL}/rest/v1/rpc/noter_lecture`, {
      method: "POST",
      headers: { apikey: TABLEAU_CLE, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_jeton: champs.jeton,
        p_visite: champs.visite,
        p_empreinte: champs.empreinte,
        p_appareil: champs.appareil,
        p_secondes: champs.secondes,
        p_parties: champs.parties,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return r.ok && (await r.json()) === true;
  } catch {
    return false;
  }
}

/* Les mêmes fichiers et les mêmes plages que l'app Omega Équipe (styles/base.css). */
const POLICE = `<style>
@font-face{font-family:"Google Sans";font-style:normal;font-weight:400 700;font-display:swap;src:url("/polices/google-sans/GoogleSans-latin-ext.woff2") format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Google Sans";font-style:normal;font-weight:400 700;font-display:swap;src:url("/polices/google-sans/GoogleSans-latin.woff2") format("woff2");unicode-range:U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
</style>`;

const STYLE_MENTION = `<style>
.omega-lecture{max-width:760px;margin:0 auto;padding:28px 24px 40px;font:400 12.5px/1.55 "Google Sans",Arial,sans-serif;color:#6b6f76;text-align:center}
.omega-lecture p{margin:0}
.omega-lecture button{all:unset;cursor:pointer;color:#3b3f46;text-decoration:underline;text-underline-offset:2px}
.omega-lecture button:focus-visible{outline:2px solid #3b3f46;outline-offset:2px;border-radius:2px}
.omega-lecture a{color:inherit}
.omega-apercu{position:sticky;top:0;z-index:50;padding:8px 16px;background:#fff7e0;color:#5c4a12;font:500 13px/1.4 "Google Sans",Arial,sans-serif;text-align:center;border-bottom:1px solid #f0e2b6}
@media print{.omega-lecture,.omega-apercu{display:none}}
</style>`;

const NBSP = " ";

function mention(apercu: boolean, genre: Genre): string {
  const quoi = genre === "recapitulatif" ? "ce récapitulatif a été lu" : "cette proposition a été lue";
  const texte =
    `Mesure de lecture${NBSP}: pour savoir si ${quoi}, Omega compte les ouvertures de cette page, le temps passé et les parties parcourues. ` +
    `Aucun cookie n’est déposé et votre adresse IP n’est pas conservée${NBSP}; ces chiffres ne servent qu’à Omega, ne sont transmis à personne et sont effacés au bout de treize mois au plus.`;
  return `<footer class="omega-lecture" id="omega-lecture" role="contentinfo">
<p><span data-etat="mesure">${texte} <button type="button" data-geste="refuser">Ne pas mesurer ma lecture</button></span><span data-etat="refus" hidden>Votre lecture n’est pas mesurée sur ce navigateur. <button type="button" data-geste="retablir">La mesurer de nouveau</button></span><span data-etat="signal" hidden>Votre navigateur demande à ne pas être suivi${NBSP}: votre lecture n’est pas mesurée.</span>${apercu ? `<span data-etat="apercu"> Aperçu de l’équipe${NBSP}: cette ouverture n’est pas comptée.</span>` : ""}</p>
<p>Vos droits (accès, effacement, opposition)${NBSP}: <a href="mailto:${COURRIEL}">${COURRIEL}</a> · <a href="/mentions-legales">Mentions légales</a></p>
</footer>`;
}

/* La mesure, dans la page. Rien ne part avant trois secondes de lecture
   (un aperçu de lien ou un robot de messagerie ne compte pas), puis toutes
   les trente secondes et au départ. Le temps ne court que page visible et
   lecteur actif (une minute sans geste l'arrête). Une partie compte comme
   lue après cinq secondes à l'écran. Le numéro de visite reste en mémoire :
   rien n'est écrit sur l'appareil, sauf le refus. */
function script(jeton: string, apercu: boolean): string {
  return `<script>
(function () {
  var CLE = "omega-lecture", J = "${jeton}", APERCU = ${apercu ? "true" : "false"};
  var bloc = document.getElementById("omega-lecture");
  // Dans la colonne de lecture, sous la partie affichée (la page n'en montre qu'une à la fois), pas sous le sommaire.
  var colonne = document.querySelector(".sb-app-main");
  if (bloc && colonne) colonne.appendChild(bloc);
  function etat(nom) {
    if (!bloc) return;
    var s = bloc.querySelectorAll("[data-etat]");
    for (var i = 0; i < s.length; i++) if (s[i].getAttribute("data-etat") !== "apercu") s[i].hidden = s[i].getAttribute("data-etat") !== nom;
  }
  var signal = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  var refus = false;
  try { refus = localStorage.getItem(CLE) === "non"; } catch (e) {}
  etat(signal ? "signal" : refus ? "refus" : "mesure");
  var actif = !refus;
  if (bloc) bloc.addEventListener("click", function (e) {
    var g = e.target && e.target.getAttribute && e.target.getAttribute("data-geste");
    if (g === "refuser") { try { localStorage.setItem(CLE, "non"); } catch (x) {} actif = false; etat("refus"); }
    if (g === "retablir") { try { localStorage.removeItem(CLE); } catch (x) {} actif = true; etat("mesure"); }
  });
  if (signal || APERCU) return;

  var o = new Uint8Array(16), visite = "";
  (window.crypto || window.msCrypto).getRandomValues(o);
  for (var i = 0; i < o.length; i++) visite += (o[i] % 36).toString(36);
  var ua = navigator.userAgent || "";
  var appareil = /iPad|Tablet/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "tablette" : /Mobi|Android|iPhone/i.test(ua) ? "mobile" : "ordinateur";
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[data-titre]"));
  var vues = {}, lues = {}, secondes = 0, envoye = -1, finActivite = Date.now() + 60000;
  ["scroll", "wheel", "mousemove", "keydown", "touchstart", "click"].forEach(function (n) {
    window.addEventListener(n, function () { finActivite = Date.now() + 60000; }, { passive: true });
  });
  function envoyer() {
    if (!actif || secondes < 3 || secondes === envoye) return;
    envoye = secondes;
    var corps = JSON.stringify({ j: J, v: visite, a: appareil, s: secondes, p: Object.keys(lues) });
    try {
      if (!(navigator.sendBeacon && navigator.sendBeacon("/api/lecture", corps)))
        fetch("/api/lecture", { method: "POST", body: corps, keepalive: true, headers: { "Content-Type": "text/plain" } });
    } catch (e) {}
  }
  var minuteur = setInterval(function () {
    if (!actif || document.visibilityState !== "visible" || Date.now() > finActivite) return;
    if (secondes >= 14400) return clearInterval(minuteur);
    secondes++;
    var h = window.innerHeight || 1;
    sections.forEach(function (s) {
      var r = s.getBoundingClientRect(), vu = Math.min(r.bottom, h) - Math.max(r.top, 0);
      if (vu > 0 && (vu >= h * 0.5 || vu >= r.height * 0.6)) {
        var t = s.getAttribute("data-titre");
        vues[t] = (vues[t] || 0) + 1;
        if (vues[t] >= 5) lues[t] = 1;
      }
    });
    if (secondes === 3 || secondes % 30 === 0) envoyer();
  }, 1000);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") envoyer(); });
  window.addEventListener("pagehide", envoyer);
})();
</script>`;
}

/* Le récapitulatif (09/12) : sa police sans empattements passe à Google Sans,
   servie par le site, au lieu de Hanken Grotesk chez Google Fonts ; les titres
   gardent leur repli à empattements. Ses onglets sont des <section id="…"> :
   on leur donne un data-titre pour que la mesure sache quelles parties ont été lues. */
const STYLE_RECAPITULATIF = `<style>:root{--sans:"Google Sans",-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}</style>`;

/** La page rangée, habillée pour omegaai.fr. */
export function habillerPage(html: string, jeton: string, apercu: boolean, genre: Genre = "proposition"): string {
  let page = html
    // Plus rien chez Google Fonts : la police est servie par le site.
    .replace(/<link\b[^>]*\bhref=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']referrer["'][^>]*>\s*/gi, "");
  if (genre === "recapitulatif") {
    page = page.replace(/<section\s+id="([a-z0-9-]{1,40})"(?![^>]*data-titre)/gi, '<section id="$1" data-titre="$1"');
  }
  const tete = `<meta name="referrer" content="no-referrer">\n${/<meta\s+name=["']robots["']/i.test(page) ? "" : `<meta name="robots" content="noindex,nofollow">\n`}${POLICE}\n${STYLE_MENTION}\n${genre === "recapitulatif" ? `${STYLE_RECAPITULATIF}\n` : ""}`;
  page = /<\/head>/i.test(page) ? page.replace(/<\/head>/i, `${tete}</head>`) : tete + page;
  const bandeau = apercu ? `<div class="omega-apercu" role="status">Aperçu de l’équipe${NBSP}: cette ouverture n’est pas comptée.</div>\n` : "";
  if (bandeau) page = page.replace(/<body([^>]*)>/i, `<body$1>\n${bandeau}`);
  const pied = `${mention(apercu, genre)}\n${script(jeton, apercu)}\n`;
  return /<\/body>/i.test(page) ? page.replace(/<\/body>(?![\s\S]*<\/body>)/i, `${pied}</body>`) : page + pied;
}

/** La page retirée ou inconnue : la même pour les deux, rien ne s'y devine. */
export function pageAbsente(genre: Genre = "proposition"): string {
  const recap = genre === "recapitulatif";
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">
<title>${recap ? "Récapitulatif" : "Proposition"} Omega</title>
${POLICE}
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff;color:#1f2328;font:400 16px/1.55 "Google Sans",Arial,sans-serif}main{max-width:460px;padding:32px 24px;text-align:center}h1{font-size:22px;font-weight:600;margin:0 0 10px}p{margin:0;color:#5b6068}a{color:inherit}</style>
</head><body><main>
<h1>Cette page n’est plus en ligne</h1>
<p>Pour recevoir de nouveau ${recap ? "le récapitulatif" : "la proposition"}, écrivez-nous à <a href="mailto:${COURRIEL}">${COURRIEL}</a>.</p>
</main></body></html>`;
}

export const EN_TETES_PAGE = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
} as const;
