/* Photographie les écrans de la page Formation de l'app.

     node outils/ecrans-formation/rendre.mjs [nom…]

   Reconstruit d'abord ecrans.html (construire.py), contrôle qu'aucun texte
   ne déborde ni ne se coupe, puis écrit public/formation/ecrans/<nom>.webp.
   La page du site apporte son propre fond : on n'écrit que la fenêtre d'Omega
   (catalogue, cours, attestation, équipe) ou, pour une leçon, que sa vidéo.
   ENTIER=1 écrit le plan complet (2560 × 1600), pour regarder un écran seul :
     ENTIER=1 SORTIE=/tmp/x node outils/ecrans-formation/rendre.mjs
   Même principe que ../ecrans-erx/rendre.mjs. Le plan fait 1440 × 900 : la
   fenêtre y garde la taille qu'elle a sur l'accueil. */
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { execFile, execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";

const enWebp = promisify(execFile);

const { chromium } = createRequire(import.meta.url)("playwright");
const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = join(ICI, "../..");
const SORTIE = process.env.SORTIE || join(RACINE, "public/formation/ecrans");

execFileSync("python3", [join(ICI, "construire.py")]);
const html = readFileSync(join(ICI, "ecrans.html"), "utf8");
const tous = [...html.matchAll(/<section data-ecran="([a-z0-9-]+)"/g)].map((m) => m[1]);
const voulus = process.argv.slice(2).length ? process.argv.slice(2) : tous;
mkdirSync(SORTIE, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "ecrans-formation-"));
const navigateur = await chromium.launch();
let echecs = 0;
try {
  const contexte = await navigateur.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2560 / 1440 });
  const file = [...voulus];
  const photographier = async () => { const page = await contexte.newPage(); for (let nom; (nom = file.shift()); ) {
    await page.goto(`${pathToFileURL(join(ICI, "ecrans.html")).href}?seul=${nom}`, { waitUntil: "load" });
    const defauts = await page.locator(`[data-ecran="${nom}"]`).evaluate(async (plan) => {
      await document.fonts.ready;
      const out = [];
      for (const i of plan.querySelectorAll("img")) if (!i.naturalWidth) out.push("image absente " + i.getAttribute("src"));
      const c = plan.querySelector(".contenu"), rc = c.getBoundingClientRect();
      const pb = parseFloat(getComputedStyle(c).paddingBottom);
      for (const e of c.querySelectorAll("*")) {
        if (e.closest("svg, .couv, .video, .bandeau, .fond")) continue;
        const r = e.getBoundingClientRect();
        if (r.bottom > rc.bottom - pb + 1 || r.right > rc.right + 1) out.push(`déborde : ${e.className || e.tagName} (${Math.round(r.bottom - rc.bottom + pb)} px)`);
        if (!e.children.length && e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== "inline") out.push(`trop large : ${e.className || e.tagName} « ${e.textContent.trim().slice(0, 40)} »`);
      }
      return [...new Set(out)].slice(0, 12);
    });
    if (defauts.length) { console.error("✗", nom, "\n   " + defauts.join("\n   ")); echecs++; }
    const png = join(tmp, `${nom}.png`);
    const clip = process.env.ENTIER ? { x: 0, y: 0, width: 1440, height: 900 } : await page.locator(`[data-ecran="${nom}"]`).evaluate((plan) => {
      /* les coins restent droits : c'est la page qui les arrondit */
      const video = plan.querySelector(".video"), e = video || plan.querySelector(".sb-app");
      for (let x = e; x && x !== plan; x = x.parentElement) x.style.borderRadius = "0";
      video?.querySelector(".commandes")?.style.setProperty("visibility", "hidden");
      const r = e.getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    });
    await page.screenshot({ path: png, clip });
    const webp = join(SORTIE, `${nom}.webp`);
    await enWebp("python3", ["-c", "import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert('RGB').save(sys.argv[2], 'WEBP', quality=88, method=6)", png, webp]);
    console.log("→", relative(RACINE, webp));
  } };
  await Promise.all([1, 2, 3, 4].map(photographier));
} finally {
  await navigateur.close();
  rmSync(tmp, { recursive: true, force: true });
  /* ecrans.html est fabriqué : GARDER=1 le laisse, pour l'ouvrir dans un navigateur */
  if (!process.env.GARDER) rmSync(join(ICI, "ecrans.html"), { force: true });
}
if (echecs) process.exit(1);
