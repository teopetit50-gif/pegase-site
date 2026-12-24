/* ══════════════════════════════════════════════════════════════════════
   Les images des cinq bandeaux colorés de l'accueil (24/12/2026).

   L'accueil n'affiche plus les bandeaux « résumé de l'IA » en WebGL : il
   montre l'image de leur toile (prop `photo` de
   components/accueil-sx/RubanFibre.tsx). À refaire si le dessin du bandeau,
   ou la taille d'une maquette, change :

     1. ôter `photo="…"` des cinq <RubanFibre> de gen/SxPlateforme.tsx et
        gen/SxFiche.tsx : les toiles reviennent ;
     2. npm run build && npx next start -p 3103
     3. node outils/sx/photographier-bandeaux.mjs http://localhost:3103/
     4. remettre les cinq `photo`.

   Les images vont dans public/accueil-sx/bandeau-*.webp, à la définition de
   la toile (une fois et demie sa taille, son maximum).
   ══════════════════════════════════════════════════════════════════════ */

import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const [url = "http://localhost:3103/", dossier] = process.argv.slice(2);
const SORTIE = dossier || path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/accueil-sx");
/* dans l'ordre de la page */
const NOMS = ["relances", "factures", "demande", "paiements", "fiche"];

const navigateur = await chromium.launch();
const page = await navigateur.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await page.addInitScript(() => {
  const ouvrir = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, options) {
    return ouvrir.call(this, type, { ...options, preserveDrawingBuffer: true });
  };
});
await page.goto(url, { waitUntil: "load" });

const toiles = await page.locator(".reduit canvas").all();
if (toiles.length !== NOMS.length) {
  await navigateur.close();
  throw new Error(`${toiles.length} toile(s) trouvée(s) au lieu de ${NOMS.length} : les \`photo\` sont-elles ôtées ?`);
}
for (const [i, toile] of toiles.entries()) {
  await toile.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(1200);
  const { taille, image } = await toile.evaluate((e) => ({
    taille: `${e.width} × ${e.height}`,
    image: e.toDataURL("image/webp", 0.92),
  }));
  const nom = `bandeau-${NOMS[i]}.webp`;
  writeFileSync(path.join(SORTIE, nom), Buffer.from(image.split(",")[1], "base64"));
  console.log(nom, taille);
}
await navigateur.close();
