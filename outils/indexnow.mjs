#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════════
   PRÉVENIR BING QU'UNE PAGE A CHANGÉ — IndexNow (24/12/2026)

   ChatGPT, Copilot et DuckDuckGo s'appuient en partie sur Bing, et Bing
   ne repasse que rarement sur un site jeune. Ce signal lui dit quelles
   adresses relire. Google ne le lit pas : pour lui, c'est la Search Console.

       node outils/indexnow.mjs               # pages modifiées depuis 2 jours
       node outils/indexnow.mjs --tout        # tout le plan du site
       node outils/indexnow.mjs /erx /audit   # ces adresses-là, même retirées
       ajouter --essai pour voir la liste sans rien envoyer

   « Modifiée » = la date portée par le plan du site (app/sitemap.ts,
   MODIFIEES, et `iso` pour les articles) : la tenir à jour suffit.
   Lancé après chaque mise en ligne par .github/workflows/prevenir-bing.yml.

   La clé n'est pas un secret : le protocole demande de la publier à la
   racine du site (public/<clé>.txt), c'est ce qui prouve qu'il est à nous.
   ══════════════════════════════════════════════════════════════════════ */
const SITE = "https://omegaai.fr";
const CLE = "bfeda1d00d85681a0fbce5a5c2054d53";
const SERVICE = "https://api.indexnow.org/indexnow";
const JOURS_RECENTS = 2;
const DELAI_MS = 30_000;

async function lire(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(DELAI_MS) });
  if (!r.ok) throw new Error(`${url} répond ${r.status}`);
  return r.text();
}

/** Les pages du plan du site : [{ url, maj }], maj = "2026-12-23" ou null. */
function pagesDuPlan(xml) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, bloc]) => ({
    url: /<loc>([^<]+)<\/loc>/.exec(bloc)[1].trim(),
    maj: /<lastmod>(\d{4}-\d{2}-\d{2})/.exec(bloc)?.[1] ?? null,
  }));
}

async function adresses(options) {
  const chemins = options.filter((o) => !o.startsWith("--"));
  if (chemins.length) return chemins.map((c) => new URL(c, SITE).href);
  const pages = pagesDuPlan(await lire(`${SITE}/sitemap.xml`));
  if (!pages.length) throw new Error("le plan du site est vide");
  if (options.includes("--tout")) return pages.map((p) => p.url);
  const depuis = new Date(Date.now() - JOURS_RECENTS * 86_400_000).toISOString().slice(0, 10);
  return pages.filter((p) => p.maj && p.maj >= depuis).map((p) => p.url);
}

async function main() {
  const options = process.argv.slice(2);
  const inconnue = options.find((o) => o.startsWith("--") && !["--tout", "--essai"].includes(o));
  if (inconnue) throw new Error(`option inconnue : ${inconnue}`);

  const urls = await adresses(options);
  const ailleurs = urls.find((u) => new URL(u).origin !== SITE);
  if (ailleurs) throw new Error(`adresse hors du site : ${ailleurs}`);
  if (!urls.length) return console.log(`Aucune page modifiée depuis ${JOURS_RECENTS} jours : rien à envoyer.`);

  console.log(urls.join("\n"));
  if (options.includes("--essai")) return console.log(`\nEssai : ${urls.length} adresses, rien d'envoyé.`);

  const cleServie = (await lire(`${SITE}/${CLE}.txt`)).trim();
  if (cleServie !== CLE) throw new Error("la clé servie par le site n'est pas la bonne");

  const r = await fetch(SERVICE, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: CLE, keyLocation: `${SITE}/${CLE}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(DELAI_MS),
  });
  /* 200 : reçu ; 202 : reçu, clé en cours de vérification. Le reste est un refus. */
  if (r.status !== 200 && r.status !== 202) throw new Error(`refus ${r.status} : ${(await r.text()).slice(0, 300)}`);
  console.log(`\n${urls.length} adresses envoyées (réponse ${r.status}).`);
}

main().catch((e) => {
  console.error(`indexnow : ${e.message}`);
  process.exitCode = 1;
});
