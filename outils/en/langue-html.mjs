#!/usr/bin/env node
/* 23/12/2026 — après `next build` (script « postbuild » de package.json) :
   les pages anglaises déjà fabriquées déclarent <html lang="en">.
   Le gabarit racine est commun aux deux langues et ne peut pas connaître
   l'adresse sans rendre tout le site dynamique. Ne touche que
   .next/server/app/en.html et .next/server/app/en/. N'échoue jamais : une
   langue mal déclarée ne doit pas empêcher une mise en ligne. */
import fs from "node:fs";
import path from "node:path";

const APP = path.join(process.cwd(), ".next/server/app");
let faits = 0;

function corriger(f) {
  const html = fs.readFileSync(f, "utf8");
  const neuf = html.replace(/<html lang="fr"/, '<html lang="en"');
  if (neuf === html) return;
  fs.writeFileSync(f, neuf);
  faits++;
}
function parcourir(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) parcourir(p);
    else if (e.name.endsWith(".html")) corriger(p);
  }
}
try {
  if (fs.existsSync(path.join(APP, "en.html"))) corriger(path.join(APP, "en.html"));
  if (fs.existsSync(path.join(APP, "en"))) parcourir(path.join(APP, "en"));
  console.log(`[langue] ${faits} pages anglaises déclarées en anglais`);
} catch (e) {
  console.warn("[langue] pages anglaises non corrigées :", e instanceof Error ? e.message : e);
}
