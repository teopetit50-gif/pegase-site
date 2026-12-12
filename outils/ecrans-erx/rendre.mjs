/* Photographie les écrans de ecrans.html, un par un, à la densité 2.

     node outils/ecrans-erx/rendre.mjs [nom…]

   Chaque plan de travail `[data-ecran="nom"]` est isolé (?seul=nom), la
   fenêtre prend sa taille CSS exacte, et la capture sort en PNG (fond
   transparent pour les plans marqués `data-transparent`), puis en WebP
   dans public/erx/ecrans/<nom>.webp (public/produit/<suite>.webp pour les
   plans produit-*). Sans argument : tous les écrans.

   Même principe que outils/ecrans-varelo/rendre.mjs ; celui-ci passe par
   Playwright (`npx playwright install chromium` s'il manque) et par
   Pillow (`python3 -m pip install pillow`) pour le WebP. */
import { mkdtempSync, readFileSync, rmSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = join(ICI, "../..");
const SORTIE = join(RACINE, "public/erx/ecrans");
const PAGE = pathToFileURL(join(ICI, "ecrans.html")).href;
const DENSITE = 2;
const QUALITE = 86;

const html = readFileSync(join(ICI, "ecrans.html"), "utf8");
const tous = [...html.matchAll(/data-ecran="([a-z0-9-]+)"/g)].map((m) => m[1]);
const voulus = process.argv.slice(2).length ? process.argv.slice(2) : tous;

mkdirSync(SORTIE, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "ecrans-erx-"));
const navigateur = await chromium.launch();
let echecs = 0;
try {
  const contexte = await navigateur.newContext({
    viewport: { width: 1600, height: 1000 },
    deviceScaleFactor: DENSITE,
  });
  const page = await contexte.newPage();
  for (const nom of voulus) {
    if (!tous.includes(nom)) {
      console.error("✗", nom, ": aucun plan de ce nom dans ecrans.html");
      echecs++;
      continue;
    }
    await page.goto(`${PAGE}?seul=${nom}`, { waitUntil: "load" });
    const plan = page.locator(`[data-ecran="${nom}"]`);
    const dim = await plan.evaluate(async (e) => {
      await document.fonts.ready;
      await Promise.all([...e.querySelectorAll("img")].map((i) => i.decode().catch(() => null)));
      const r = e.getBoundingClientRect();
      return {
        l: Math.round(r.width),
        h: Math.round(r.height),
        transparent: e.hasAttribute("data-transparent"),
        cassees: [...e.querySelectorAll("img")].filter((i) => !i.naturalWidth).map((i) => i.getAttribute("src")),
      };
    });
    if (dim.cassees.length) {
      console.error("✗", nom, ": image introuvable", dim.cassees.join(", "));
      echecs++;
      continue;
    }
    await page.setViewportSize({ width: dim.l, height: dim.h });
    const png = join(tmp, `${nom}.png`);
    await page.screenshot({
      path: png,
      clip: { x: 0, y: 0, width: dim.l, height: dim.h },
      omitBackground: dim.transparent,
    });
    /* les vues produit-* servent à /offres : public/produit/<nom>.webp */
    const webp = nom.startsWith("produit-")
      ? join(RACINE, "public/produit", `${nom.slice(8)}.webp`)
      : join(SORTIE, `${nom}.webp`);
    mkdirSync(dirname(webp), { recursive: true });
    const taille = execFileSync(
      "python3",
      [
        "-c",
        "import sys\nfrom PIL import Image\nim = Image.open(sys.argv[1])\nim.save(sys.argv[2], 'WEBP', quality=int(sys.argv[3]), method=6)\nprint(f'{im.size[0]} × {im.size[1]}', im.mode)",
        png,
        webp,
        String(QUALITE),
      ],
      { encoding: "utf8" },
    ).trim();
    console.log("✓", nom, "→", relative(RACINE, webp), `(${taille})`);
  }
} finally {
  await navigateur.close();
  rmSync(tmp, { recursive: true, force: true });
}
if (echecs) process.exit(1);
