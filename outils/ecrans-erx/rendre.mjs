/* Photographie les écrans de ecrans.html, un par un, à la densité 2 (3 pour
   les versions téléphone, `data-densite`).

     node outils/ecrans-erx/rendre.mjs [nom…]

   Chaque plan de travail `[data-ecran="nom"]` est isolé (?seul=nom), la
   fenêtre prend sa taille CSS exacte, et la capture sort en WebP :
     secteur-<page>-<vue>  public/secteurs-<page>/ecrans/omega-<vue>.webp
     produit-<vue>         public/produit/<vue>.webp
     logiciel-<vue>        public/offres/ecrans/<vue>.webp
     le reste              public/erx/ecrans/<nom>.webp
   Fond transparent pour les plans `data-transparent`. Sans argument : tous.

   Chrome est piloté comme dans outils/ecrans-varelo/rendre.mjs (aucune
   installation de Playwright) ; Pillow écrit le WebP. */
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ouvrirSession } from "../ecrans-varelo/chrome.mjs";

const ICI = dirname(fileURLToPath(import.meta.url));
const RACINE = join(ICI, "../..");
const PAGE = pathToFileURL(join(ICI, "ecrans.html")).href;
const QUALITE = 86;

const html = readFileSync(join(ICI, "ecrans.html"), "utf8");
const tous = [...html.matchAll(/data-ecran="([a-z0-9-]+)"/g)].map((m) => m[1]);
const voulus = process.argv.slice(2).length ? process.argv.slice(2) : tous;

function sortie(nom) {
  const metier = nom.match(/^secteur-([a-z]+)-(.+)$/);
  if (metier) return join(RACINE, `public/secteurs-${metier[1]}/ecrans`, `omega-${metier[2]}.webp`);
  if (nom.startsWith("produit-")) return join(RACINE, "public/produit", `${nom.slice(8)}.webp`);
  if (nom.startsWith("logiciel-")) return join(RACINE, "public/offres/ecrans", `${nom.slice(9)}.webp`);
  return join(RACINE, "public/erx/ecrans", `${nom}.webp`);
}

const tmp = mkdtempSync(join(tmpdir(), "ecrans-erx-"));
const s = await ouvrirSession({ largeur: 1600, hauteur: 1000, marque: "ecrans-erx", screencast: false });
let echecs = 0;
try {
  for (const nom of voulus) {
    if (!tous.includes(nom)) {
      console.error("✗", nom, ": aucun plan de ce nom dans ecrans.html");
      echecs++;
      continue;
    }
    await s.envoyer("Emulation.setDeviceMetricsOverride", { width: 1600, height: 1000, deviceScaleFactor: 2, mobile: false });
    await s.envoyer("Page.navigate", { url: `${PAGE}?seul=${nom}` });
    let dim = null;
    for (let i = 0; i < 80 && !dim; i++) {
      await s.dormir(250);
      dim = await s.evaluer(`(async () => {
        const e = document.querySelector('[data-ecran="${nom}"]');
        if (!e || document.readyState !== 'complete' || !location.search.endsWith('seul=${nom}')) return null;
        await document.fonts.ready;
        const imgs = [...e.querySelectorAll('img')];
        if (imgs.some(i => !i.complete)) return null;
        const r = e.getBoundingClientRect();
        /* un contenu coupé par le bas de la fenêtre se signale */
        const coupes = [...e.querySelectorAll('.contenu')].filter(c => c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1).map(c => (c.scrollHeight - c.clientHeight) + ' px');
        return { l: Math.round(r.width), h: Math.round(r.height), t: e.hasAttribute('data-transparent'), d: +(e.dataset.densite || 2), coupes, cassees: imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src')) };
      })()`);
    }
    if (!dim || dim.cassees.length) {
      console.error("✗", nom, ":", dim ? `image introuvable ${dim.cassees.join(", ")}` : "page non chargée");
      echecs++;
      continue;
    }
    if (dim.coupes.length) console.warn("  contenu coupé :", dim.coupes.join(", "));
    await s.envoyer("Emulation.setDeviceMetricsOverride", { width: dim.l, height: dim.h, deviceScaleFactor: dim.d, mobile: false });
    await s.envoyer("Emulation.setDefaultBackgroundColorOverride", { color: dim.t ? { r: 0, g: 0, b: 0, a: 0 } : { r: 255, g: 255, b: 255, a: 1 } });
    await s.dormir(250);
    const c = await s.envoyer("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: dim.l, height: dim.h, scale: 1 } });
    const png = join(tmp, `${nom}.png`);
    writeFileSync(png, Buffer.from(c.result.data, "base64"));
    const webp = sortie(nom);
    mkdirSync(dirname(webp), { recursive: true });
    const taille = execFileSync(
      "python3",
      ["-c", "import sys\nfrom PIL import Image\nim = Image.open(sys.argv[1])\nim.save(sys.argv[2], 'WEBP', quality=int(sys.argv[3]), method=6)\nprint(f'{im.size[0]} × {im.size[1]}', im.mode)", png, webp, String(QUALITE)],
      { encoding: "utf8" },
    ).trim();
    console.log("✓", relative(RACINE, webp), taille);
  }
} finally {
  s.fermer();
  rmSync(tmp, { recursive: true, force: true });
}
process.exit(echecs ? 1 : 0);
