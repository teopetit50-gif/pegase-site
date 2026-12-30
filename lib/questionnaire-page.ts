/* ══ LES QUESTIONS À UN CLIENT — 29/12/2026 ═══════════════════════════════
   La page que le client remplit avant sa visio : une question à la fois, sur
   son téléphone ou son ordinateur. Dessin validé par Teo le 29/12.

   Le dessin est fixe (public/questions/page.css et page.js) ; seul le contenu
   change, et il est posé ici dans un <script type="application/json">, que le
   navigateur n'exécute pas. Tout y est écrit en texte par page.js, jamais en
   HTML. Ce fichier n'importe rien : il s'essaie avec `node` seul.
   ══════════════════════════════════════════════════════════════════════ */

export type ContenuQuestionnaire = {
  client: string;
  titre: string;
  intro: string;
  duree: string;
  limite: string;
  parties: {
    picto: string;
    titre: string;
    rappel?: string[];
    questions: { q: string; type: string; aide: string | string[]; pourquoi: string }[];
  }[];
};

/* À changer quand page.js, page.css ou une image change : sinon un visiteur garde l'ancienne. */
const VERSION = "2026-12-29-b";

const echapper = (x: string) =>
  x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function pageQuestionnaire(
  jeton: string,
  donnees: { contenu: ContenuQuestionnaire; reponses: Record<string, string>; envoye: boolean; exemple?: boolean },
): string {
  const json = JSON.stringify(donnees).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><meta name="format-detection" content="telephone=no">
<title>Questions pour ${echapper(donnees.contenu.client)}</title>
<link rel="icon" href="/questions/logo.png">
<link rel="preload" href="/polices/google-sans/GoogleSans-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:"Google Sans";font-style:normal;font-weight:400 700;font-display:swap;src:url("/polices/google-sans/GoogleSans-latin-ext.woff2") format("woff2");unicode-range:U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+304,U+308,U+329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Google Sans";font-style:normal;font-weight:400 700;font-display:swap;src:url("/polices/google-sans/GoogleSans-latin.woff2") format("woff2");unicode-range:U+0-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+304,U+308,U+329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
</style>
<link rel="stylesheet" href="/questions/page.css?v=${VERSION}">
</head><body data-jeton="${echapper(jeton)}">
<header><div class="hau"><span class="marque"><img src="/questions/logo.png" alt="">Omega</span><span><span id="etat" role="status"></span>&ensp;<span id="ou"></span></span></div><div class="seg" aria-hidden="true"></div></header>
<main><noscript><p style="padding:24px">Pour répondre, activez JavaScript dans votre navigateur.</p></noscript></main>
<script type="application/json" id="contenu">${json}</script>
<script src="/questions/page.js?v=${VERSION}"></script>
</body></html>`;
}
