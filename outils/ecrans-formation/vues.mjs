/* Photographie les vrais panneaux de l'accueil : ils servent de vignettes aux
   cours et d'image à la leçon. À relancer si l'accueil change.

     npx next dev -p 3111          (dans un autre terminal)
     node outils/ecrans-formation/vues.mjs [nom…]

   Écrit vues/<nom>.webp. Les panneaux sont empilés sur l'accueil : on cache
   les autres avant chaque photo. Dans « Relances », les clients qui portent le
   nom d'un membre de l'équipe changent de nom et gardent leurs initiales. */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const ICI = dirname(fileURLToPath(import.meta.url));
const VUES = join(ICI, "vues");
const NOMS = { "Adam Benali": "Anna Brun", "Alice Morel": "Alain Masson", "Maya Martin": "Marc Meunier", "Paul Girard": "Pauline Gros", "Rémi Lambert": "Régis Leroy" };
const TITRES = { relances: "Relances de novembre", facture: "Facture Papeteries Dumas", demande: "Demande client", tresorerie: "Affecté", tableau: "Holding Laurent" };

const voulues = Object.keys(TITRES).filter((n) => !process.argv[2] || process.argv.slice(2).includes(n));

mkdirSync(VUES, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "vues-formation-"));
const navigateur = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
try {
  const page = await (await navigateur.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 })).newPage();
  await page.goto(process.env.ADRESSE || "http://localhost:3111/", { waitUntil: "load" });
  await page.evaluate(async (titres) => {
    document.querySelectorAll("nextjs-portal").forEach((e) => e.remove());
    for (let y = 0; y < 9000; y += 800) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); }
    for (const [nom, titre] of Object.entries(titres)) {
      let e = [...document.querySelectorAll("main *, body *")].find((x) => !x.children.length && x.textContent.trim().startsWith(titre))
        || [...document.querySelectorAll("h3, h4, strong, p")].find((x) => x.textContent.trim().startsWith(titre));
      while (e.offsetWidth < 780) e = e.parentElement;
      e = e.closest(".platform-glass") || e;
      if (nom === "tresorerie") while (!e.textContent.includes("Trésorerie de novembre")) e = e.parentElement;
      e.dataset.vue = nom;
      const bloc = e.closest(".platform-panel") || e;
      bloc.dataset.bloc = nom;
    }
    document.querySelectorAll("header, nav").forEach((e) => { if (["fixed", "sticky"].includes(getComputedStyle(e).position)) e.style.visibility = "hidden"; });
  }, TITRES);
  for (const nom of voulues) {
    await page.evaluate(([nom, noms]) => {
      document.querySelectorAll("[data-bloc], .platform-panel").forEach((e) => (e.style.visibility = e.dataset.bloc === nom ? "visible" : "hidden"));
      const v = document.querySelector(`[data-vue="${nom}"]`);
      if (nom === "relances") {
        const w = document.createTreeWalker(v, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) for (const k in noms) if (w.currentNode.data.includes(k)) w.currentNode.data = w.currentNode.data.replace(k, noms[k]);
      }
      v.scrollIntoView({ block: "center" });
    }, [nom, NOMS]);
    await page.waitForTimeout(1000); /* le ruban de couleur est un shader : il lui faut un instant */
    await page.locator(`[data-vue="${nom}"]`).screenshot({ path: join(tmp, nom + ".png") });
  }
} finally {
  await navigateur.close();
}
/* la banque vient de la capture d'Omega déjà dans le dépôt, sans son menu */
execFileSync("python3", ["-I", "-c", `
import sys
from PIL import Image
t, v, banque = sys.argv[1:4]
for n in sys.argv[4:]:
    Image.open(f"{t}/{n}.png").convert("RGB").save(f"{v}/{n}.webp", "WEBP", quality=86, method=6)
im = Image.open(banque).convert("RGB").crop((474, 70, 2880, 1500))
# « semaine creuse » est encore ocre dans la capture du site : au bleu, comme sa barre
z = (880, 680, 1180, 760)
m = im.crop(z)
m.putdata([(36, 72, 160) if r - b > 60 else (r, g, b) if r - b < 12 else (min(255, b), min(255, g), max(r, b)) for r, g, b in m.getdata()])
im.paste(m, z)
im.save(f"{v}/banque.webp", "WEBP", quality=86, method=6)
`, tmp, VUES, join(ICI, "../../public/produit/banque.webp"), ...voulues]);
rmSync(tmp, { recursive: true, force: true });
