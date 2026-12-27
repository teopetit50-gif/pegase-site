#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════════
   LA VERSION ANGLAISE DU SITE — omegaai.fr/en (14/12/2026)

   Demande de Teo : « fais la version anglaise [du site] pour les pays
   anglophones ». Le site français reste la source : cet outil FABRIQUE
   les pages anglaises à partir des pages françaises, même dessin, mêmes
   composants, seuls les textes changent.

   Comment :
     1. on part des pages listées dans outils/en/pages.json (app/<x>/page.tsx) ;
     2. on suit leurs imports locaux (components/, app/, lib/) ;
     3. chaque chaîne de texte trouvée est cherchée dans le dictionnaire
        outils/en/fr-en.json (français → anglais) ;
     4. un fichier dont au moins un texte change (ou qui importe un tel
        fichier) est recopié sous en/ (components/en/…, app/en/…, lib/en/…)
        avec ses textes traduits, ses imports raccordés aux copies, et les
        liens internes vers une page traduite menés vers /en/… ;
     5. les textes rencontrés et absents du dictionnaire sont écrits dans
        outils/en/a-traduire.json (avec le fichier où ils sont) : on les
        traduit dans le dictionnaire, puis on relance.

   Quand une page française change, relancer :
       node outils/en/traduire.mjs           # régénère tout ce qui est sous en/
       node outils/en/traduire.mjs --verifier # sort en erreur s'il manque des textes
   Ne jamais éditer à la main un fichier sous components/en, app/en, lib/en :
   il serait écrasé.

   Marques dans un fichier source :
     // en:retirer-debut … // en:retirer-fin  → ces lignes sautent dans la copie
     // en:ajouter <code>                       → la ligne devient <code> dans la copie
   ══════════════════════════════════════════════════════════════════════ */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const ts = require(path.join(RACINE, "node_modules/typescript"));

const DOSSIER = path.join(RACINE, "outils/en");
const PAGES = JSON.parse(fs.readFileSync(path.join(DOSSIER, "pages.json"), "utf8"));
const DICO = JSON.parse(fs.readFileSync(path.join(DOSSIER, "fr-en.json"), "utf8"));
const VERIFIER = process.argv.includes("--verifier");
/* textes gardés tels quels en anglais (noms propres, identifiants) */
for (const t of JSON.parse(fs.readFileSync(path.join(DOSSIER, "identiques.json"), "utf8"))) if (DICO[t] === undefined) DICO[t] = t;

/** Un montant seul, écrit à la française : « 3 019,50 € » → « €3,019.50 »,
    « 2,6 k€ » → « €2.6k », « −1 021,40 € » → « −€1,021.40 ». */
function montantEn(t) {
  const m = /^([+−-]?) ?(\d[\d ]*)(?:,(\d+))? ?(k€|€)$/.exec(t);
  if (!m) return null;
  const entier = m[2].replace(/ /g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${m[1]}€${entier}${m[3] ? "." + m[3] : ""}${m[4] === "k€" ? "k" : ""}`;
}
/** 23/12/2026 — les morceaux sans aucune lettre, que le dictionnaire ne voit
    pas : « Omega ? » gardait son espace, « 62,00 » sa virgule, « … » ses
    chevrons. Rend le morceau à l'anglaise, ou null si rien ne change.
    « 1 284 » → « 1,284 » (un seul groupe : un SIREN garde ses espaces). */
function typographieEn(brut) {
  const nu = (brut ?? "").replace(/&(nbsp|#160|#8239|#x202f);/gi, "\u00a0");
  if (!nu.trim() || /[A-Za-zÀ-ÿ]/.test(nu) || traduction(norm(nu)) !== undefined) return null;
  const t = nu
    .replace(/^\s+(?=[:;?!](\s|$))/, "")
    .replace(/«\s*/g, "“")
    .replace(/\s*»/g, "”")
    .replace(/(\d|^)\s+%/g, "$1%")
    .replace(/^([+−-]?) ?(\d{1,3}(?:\s\d{3})*),(\d{2})$/, (_m, signe, entier, cents) => `${signe}${entier.replace(/\s/g, ",")}.${cents}`)
    .replace(/^(\d{1,3})\s(\d{3})$/, (m, a, b) => (b.endsWith("00") && a.endsWith("00") ? m : `${a},${b}`));
  return t === nu ? null : t;
}
/* 27/12/2026 (/metiers) — un mot peut avoir deux sens : « Dépôt » est l'entrepôt
   d'un grossiste et la caution d'un loueur. outils/en/par-fichier.json donne la
   traduction propre à un fichier source ; elle passe avant le dictionnaire. */
const PAR_FICHIER = JSON.parse(fs.readFileSync(path.join(DOSSIER, "par-fichier.json"), "utf8"));
const traduction = (k, f) => (f && PAR_FICHIER[rel(f)]?.[k]) ?? DICO[k] ?? montantEn(k) ?? undefined;
/* fichiers dont les textes ne servent pas aux pages traduites (données
   importées mais non affichées) : ni lus ni recopiés */
const IGNORES = new Set(JSON.parse(fs.readFileSync(path.join(DOSSIER, "ignorer.json"), "utf8")));

/* ── les routes traduites : « /erx » → « /en/erx » ─────────────────────── */
const routeDe = (p) => {
  const r = "/" + p.replace(/(^|\/)page\.tsx$/, "").replace(/\/$/, "");
  return r === "/" ? "/" : r.replace(/\/$/, "");
};
/* une entrée « components/… » est un composant à traduire en plus des pages
   (l'en-tête du site, que le gabarit racine affiche partout) */
const estPage = (p) => !p.startsWith("components/");
const ROUTES = new Set(PAGES.filter(estPage).map(routeDe));
const enRoute = (r) => (r === "/" ? "/en" : "/en" + r);

/** « /tarifs#packs » → « /en/tarifs#packs » si /tarifs est traduite. */
function lienEn(valeur, autoriserRacine) {
  const m = /^(\/[^#?]*?)(\/?)([#?].*)?$/.exec(valeur);
  if (!m) return null;
  const base = m[1] || "/";
  if (base === "/" && !autoriserRacine && !m[3]) return null;
  if (ROUTES.has(base)) return enRoute(base) + (m[3] || "");
  /* routes dynamiques : /offres/[x] → /en/offres/x si le modèle est traduit */
  for (const r of ROUTES) {
    if (r.includes("[")) {
      const motif = new RegExp("^" + r.replace(/\[\[?\.\.\.[^\]]+\]\]?/g, ".*").replace(/\[[^\]]+\]/g, "[^/]+") + "$");
      if (motif.test(base)) return "/en" + base + (m[3] || "");
    }
  }
  return null;
}

/* ── normalisation : les espaces de mise en page ne comptent pas ───────── */
const norm = (s) => s.replace(/\u2060/g, "").replace(/\s+/g, " ").trim(); // ni le « mot joint » qui soude « au-dessus »

/* ── ce qui n'est pas du texte ─────────────────────────────────────────── */
const ATTRS_NON_TEXTE = new Set([
  "className", "class", "style", "viewBox", "href", "src", "srcSet", "id", "key", "type", "rel", "target",
  "xmlns", "fill", "stroke", "strokeWidth", "strokeLinecap", "strokeLinejoin", "fillRule", "clipRule", "transform",
  "points", "cx", "cy", "r", "x", "y", "x1", "x2", "y1", "y2", "width", "height", "role", "as", "variant", "size",
  "name", "method", "action", "autoComplete", "inputMode", "pattern", "lang", "dir", "media", "sizes", "loading",
  "decoding", "preload", "crossOrigin", "referrerPolicy", "htmlFor", "form", "accept", "mode", "exit", "enter",
  "default", "icon", "icone", "variante", "encre", "couleur", "teinte", "data-arrivee", "gradientTransform",
  "gradientUnits", "offset", "stopColor", "stopOpacity", "mask", "clipPath", "filter", "opacity", "fontFamily",
  "fontWeight", "textAnchor", "dominantBaseline", "preserveAspectRatio", "strokeDasharray", "strokeDashoffset",
  "vectorEffect", "shapeRendering", "colorInterpolationFilters", "in", "in2", "result", "stdDeviation", "values",
  "calcMode", "keyTimes", "keySplines", "dur", "begin", "repeatCount", "attributeName", "patternUnits", "spreadMethod",
]);
const PROPS_NON_TEXTE = new Set([
  "className", "class", "id", "key", "slug", "href", "src", "image", "img", "icon", "icone", "type", "variant",
  "variante", "color", "couleur", "teinte", "fond", "encre", "path", "chemin", "url", "ancre",
  "logo", "fichier", "video", "poster", "canonical", "module", "code", "systeme", "system", "cle", "nom_technique",
  "accent", "gradient", "degrade", "classe", "classes", "font", "police", "easing", "courbe", "tone", "ton",
  "domaine", "domain", "hrefLang", "locale", "kind", "genre", "statut_code", "position", "align", "cote",
]);
const APPELS_NON_TEXTE = new Set(["cn", "clsx", "cva", "twMerge", "require", "import", "querySelector",
  "querySelectorAll", "getElementById", "addEventListener", "removeEventListener", "getItem", "setItem",
  "removeItem", "matchMedia", "getPropertyValue", "setProperty", "closest", "matches", "startsWith", "endsWith",
  "includes", "split", "replace", "replaceAll", "createElement", "setAttribute", "getAttribute", "removeAttribute",
  "hasAttribute", "toggleAttribute", "add", "remove", "toggle", "contains", "fetch", "redirect", "permanentRedirect",
  "localFont", "Error", "notFound", "useState", "postMessage", "dispatchEvent", "CustomEvent", "Event", "animate",
  "supports", "toLocaleString", "toLocaleDateString", "toLocaleTimeString", "Intl", "NumberFormat", "DateTimeFormat",
  "headers", "cookies", "get", "has", "set", "delete", "push", "replaceState", "pushState", "encodeURIComponent",
  "RegExp", "describe", "it", "test", "expect", "log", "warn", "error", "info", "debug"]);

/** 27/12/2026 (/studio) — un morceau de HTML écrit dans un gabarit, sans un mot
    à lire : « </b><small> », « " style="--k: ». Une balise qui porte un texte
    lu à voix haute (aria-label, alt…) n'en est pas. */
function balisageSeul(t) {
  if (!/[<>]|="/.test(t) || /(aria-label|aria-valuetext|alt|title|placeholder)="[^"]*[A-Za-zÀ-ÿ]/.test(t)) return false;
  const lu = t.replace(/^[^<>]*">/, "").replace(/^[^<>]*"\/?>/, "").replace(/<[^<>]*(>|$)/g, "");
  return !/[A-Za-zÀ-ÿ]/.test(lu.replace(/^"[^<>]*="$|^"( [a-z-]+="[^"]*"?)+\/?$/, ""));
}

/** Ressemble à du texte lisible (et pas à un identifiant ou à des classes). */
function ressembleTexte(s) {
  const t = norm(s);
  if (/\d/.test(t) && /€/.test(t) && t.length < 40) return true; // un montant : 860 € → €860
  if (t.length < 2 || !/[A-Za-zÀ-ÿ]/.test(t)) return false;
  if (/^\d{1,2} h( \d{2})?$/.test(t)) return true; // « 9 h » : une heure (9 am) ou une durée (9 h), le dictionnaire tranche
  if (balisageSeul(t)) return false;
  if (/^(%|deg|em|px)?[;)]/.test(t) && /[:(]$/.test(t)) return false; // « %;top: », « deg) translateZ( »
  if (/^(https?:|mailto:|tel:|\/|#|\.\/|\.\.\/|@\/|data:)/.test(t)) return false;
  if (/^[a-z0-9_\-:.\[\]\/#%()!&>+=*~@,]+$/.test(t) && !/[À-ÿ]/.test(t)) return false; // identifiant, classe, clé
  if (/^[a-z][a-zA-Z0-9]*$/.test(t)) return false; // camelCase
  if (/^[A-Z0-9_]+$/.test(t) && t.length <= 4) return false; // sigle court
  if (/^(translate|scale|rotate|skew|matrix|perspective)[XYZ3d]*\(/.test(t) || /^(transform|opacity|filter|clip-path|width|height|top|left) \d/.test(t)) return false;
  if (/(gl_Position|void main|uniform |precision |attribute vec)/.test(t)) return false;
  if (/\d/.test(t) && /^[\d\s,.\-MLHVCSQTAZmlhvcsqtaz]+$/.test(t)) return false; // tracé SVG
  if (/[{};]/.test(t) && /:/.test(t) && /[{}]/.test(t)) return false; // feuille de style
  if (/^[a-z-]+ [\d.]+m?s\b/.test(t)) return false; // transition CSS
  if (/^[\d.]+px,|^1px,/.test(t)) return false;
  if (/^(var|calc|rgba?|hsla?|oklch|linear-gradient|radial-gradient|url|cubic-bezier|translate|rotate|scale)\(/.test(t)) return false;
  if (/^[\d.,\s%pxremvhwdgs:+\-/*()]+$/.test(t)) return false;
  // une phrase sans accent (« et la relance jusqu'au rendez-vous ») n'est pas une liste de classes
  if (t.split(" ").length >= 3 && /(^| )(de|la|le|les|et|du|des|un|une|au|en)( |$)/.test(t)) return true;
  // une liste de classes Tailwind : que des jetons sans majuscule ni accent, avec des - ou :
  if (!/[À-ÿ]/.test(t) && t.split(" ").every((m) => /^[!a-z0-9\-_:.[\]\/#%()&>+=*~@,'"]+$/.test(m)) && /[-:\[]/.test(t)) return false;
  return true;
}

/* ── résolution des imports ────────────────────────────────────────────── */
const EXTS = [".tsx", ".ts", ".jsx", ".js", ".mjs", "/index.tsx", "/index.ts", "/index.js"];
function resoudre(depuis, spec) {
  let base;
  if (spec.startsWith("@/")) base = path.join(RACINE, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(depuis), spec);
  else return null;
  if (fs.existsSync(base) && fs.statSync(base).isFile()) return base;
  for (const e of EXTS) if (fs.existsSync(base + e)) return base + e;
  return null;
}
const rel = (f) => path.relative(RACINE, f);
const estCode = (f) => /\.(tsx?|jsx?|mjs)$/.test(f);
const traitable = (f) => {
  const r = rel(f);
  if (!estCode(f) || r.startsWith("node_modules") || r.startsWith("components/en/") || r.startsWith("app/en/") || r.startsWith("lib/en/")) return false;
  if (IGNORES.has(r)) return false;
  return r.startsWith("components/") || r.startsWith("app/") || r.startsWith("lib/");
};
/** components/x/Y.tsx → components/en/x/Y.tsx ; app/x/page.tsx → app/en/x/page.tsx */
const cheminEn = (f) => {
  const r = rel(f);
  const [tete, ...reste] = r.split("/");
  return path.join(RACINE, tete, "en", ...reste);
};
const specAbsolu = (f) => "@/" + rel(f).replace(/\.(tsx|ts|jsx|js)$/, "").replace(/\/index$/, "");

/* ── analyse d'un fichier ──────────────────────────────────────────────── */
const analyses = new Map();
function analyser(f) {
  if (analyses.has(f)) return analyses.get(f);
  const src = fs.readFileSync(f, "utf8");
  const sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, f.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const imports = []; // { debut, fin, spec, cible }
  const textes = []; // { debut, fin, brut, genre: 'jsx'|'chaine'|'gabarit' }
  const liens = []; // { debut, fin, valeur, racine }

  const attrDe = (n) => {
    let p = n.parent;
    if (p && ts.isJsxExpression(p)) p = p.parent;
    if (p && ts.isJsxAttribute(p)) return p.name.getText(sf);
    return null;
  };
  const propDe = (n) => {
    const p = n.parent;
    if (p && ts.isPropertyAssignment(p) && p.initializer === n) return p.name.getText(sf).replace(/^["']|["']$/g, "");
    return null;
  };
  const dansAppelExclu = (n) => {
    let p = n.parent;
    for (let i = 0; i < 4 && p; i++, p = p.parent) {
      if (ts.isCallExpression(p) || ts.isNewExpression(p)) {
        const e = p.expression;
        const nom = ts.isIdentifier(e) ? e.text : ts.isPropertyAccessExpression(e) ? e.name.text : "";
        if (APPELS_NON_TEXTE.has(nom)) return true;
        return false;
      }
      if (ts.isJsxAttribute(p) || ts.isPropertyAssignment(p) || ts.isVariableDeclaration(p)) return false;
    }
    return false;
  };
  /* une chaîne qui sert de VALEUR (comparée, cas d'un switch, type littéral,
     clé lue) : traduite seulement si le dictionnaire la connaît déjà comme
     texte affiché, pour que la copie reste cohérente (« Paiement » est à la
     fois une famille de connecteurs et l'étiquette qu'on lit) ; jamais
     signalée comme texte manquant */
  const logique = (n) => {
    const p = n.parent;
    if (!p) return false;
    if (ts.isBinaryExpression(p) && [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken, ts.SyntaxKind.EqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsToken, ts.SyntaxKind.InKeyword].includes(p.operatorToken.kind)) return true;
    if (ts.isCaseClause(p)) return true;
    if (ts.isElementAccessExpression(p) && p.argumentExpression === n) return true;
    if (ts.isLiteralTypeNode(p)) return true;
    // clé d'objet écrite en chaîne : { "Aucun entraînement": Icone } se lit avec le titre affiché
    if (ts.isPropertyAssignment(p) && p.name === n) return true;
    return false;
  };
  const structurel = (n) => {
    const p = n.parent;
    if (!p) return false;
    if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isExternalModuleReference(p)) return true;
    if (ts.isExpressionStatement(p)) return true; // "use client"
    return false;
  };
  const comparaison = (n) => logique(n) || structurel(n);

  function visiter(n) {
    if ((ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) && n.moduleSpecifier && ts.isStringLiteral(n.moduleSpecifier)) {
      const spec = n.moduleSpecifier.text;
      imports.push({ debut: n.moduleSpecifier.getStart(sf), fin: n.moduleSpecifier.getEnd(), spec, cible: resoudre(f, spec) });
    }
    if (ts.isCallExpression(n) && n.expression.kind === ts.SyntaxKind.ImportKeyword && n.arguments[0] && ts.isStringLiteral(n.arguments[0])) {
      const a = n.arguments[0];
      imports.push({ debut: a.getStart(sf), fin: a.getEnd(), spec: a.text, cible: resoudre(f, a.text) });
    }
    if (ts.isJsxText(n)) {
      const t = n.getFullText(sf);
      /* un texte qui commence par « : » ou « ? » perd l'espace qui le précède : on reprend depuis le début du nœud */
      const debut = /^[^\S\n]+([:;?!%](\s|$)|»)/.test(n.text) ? n.getFullStart() : n.getStart(sf);
      if (norm(t) && (/[A-Za-zÀ-ÿ]/.test(t) || /\d.*€/.test(t))) textes.push({ debut, fin: n.getEnd(), brut: n.text, genre: "jsx" });
      else if (typographieEn(n.text) !== null) textes.push({ debut, fin: n.getEnd(), brut: debut === n.getFullStart() ? n.text : n.text.trimStart(), genre: "jsx" });
    }
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      const attr = attrDe(n);
      const prop = propDe(n);
      const v = n.text;
      const lienAttr = attr === "href" || prop === "href" || prop === "lien" || prop === "url" || prop === "canonical" || prop === "cible" || prop === "to";
      if (v.startsWith("/") && !structurel(n)) {
        const l = lienEn(v, lienAttr);
        if (l) liens.push({ debut: n.getStart(sf), fin: n.getEnd(), valeur: l, quote: src[n.getStart(sf)] });
      }
      const exclu = (attr && ATTRS_NON_TEXTE.has(attr)) || (prop && PROPS_NON_TEXTE.has(prop)) || comparaison(n) || dansAppelExclu(n)
        || (n.parent && ts.isPropertyAssignment(n.parent) && n.parent.name === n);
      const appel = n.parent && ts.isCallExpression(n.parent) && ts.isPropertyAccessExpression(n.parent.expression) ? n.parent.expression.name.text : "";
      if (v === "fr-FR" && /^toLocale/.test(appel)) textes.push({ debut: n.getStart(sf), fin: n.getEnd(), brut: v, genre: "chaine", quote: src[n.getStart(sf)], en: "en-US" });
      else if (!exclu && typographieEn(v) !== null) textes.push({ debut: n.getStart(sf), fin: n.getEnd(), brut: v, genre: "chaine", quote: src[n.getStart(sf)] });
      else if (!exclu && ressembleTexte(v)) textes.push({ debut: n.getStart(sf), fin: n.getEnd(), brut: v, genre: "chaine", quote: src[n.getStart(sf)] });
      else if ((!exclu || (logique(n) && !structurel(n))) && traduction(norm(v), f) !== undefined && traduction(norm(v), f) !== v) textes.push({ debut: n.getStart(sf), fin: n.getEnd(), brut: v, genre: "chaine", quote: src[n.getStart(sf)] });
    }
    if (ts.isTemplateExpression(n)) {
      /* un lien bâti en gabarit : `/blog/${slug}`, `/contact?sujet=${s}#ecrire`.
         Si la route est traduite, on glisse « /en » devant, sans toucher au reste. */
      const tete = n.head.text;
      /* 23/12/2026 — l'adresse d'un fichier (`/modeles/${slug}.jpg`) n'est pas
         une page : le « /en » devant cassait les 233 images de /en/modeles. */
      const fichier = /\.(jpe?g|png|webp|avif|svg|gif|mp4|webm|vtt|pdf|json)$/i.test(n.templateSpans.at(-1)?.literal.text ?? "");
      if (tete.startsWith("/") && !fichier && !tete.startsWith("/en/") && !tete.startsWith("/_next") && !dansAppelExclu(n)) {
        const l = lienEn(tete, false) || lienEn(tete + "x", false);
        if (l && l.startsWith("/en")) {
          const debut = n.head.getStart(sf) + 1;
          liens.push({ debut, fin: debut, valeur: "/en", brut: true });
        }
      }
      const morceaux = [n.head, ...n.templateSpans.map((s) => s.literal)];
      for (const m of morceaux) {
        const v = m.text;
        const connu = traduction(norm(v), f) !== undefined && traduction(norm(v), f) !== norm(v);
        if ((ressembleTexte(v) || (norm(v) && connu) || typographieEn(v) !== null) && !dansAppelExclu(n) && !(attrDe(n) && ATTRS_NON_TEXTE.has(attrDe(n)))) {
          // le morceau brut entre ` ou } et ${ ou `
          const debut = m.getStart(sf) + 1;
          const fin = m.getEnd() - (ts.isTemplateTail(m) ? 1 : 2);
          textes.push({ debut, fin, brut: v, genre: "gabarit" });
        }
      }
    }
    ts.forEachChild(n, visiter);
  }
  visiter(sf);
  const a = { src, imports, textes, liens, marques: /\/\/ en:(retirer-debut|ajouter )/.test(src) };
  analyses.set(f, a);
  return a;
}

/* ── le graphe : quels fichiers recopier ───────────────────────────────── */
const manquants = new Map(); // texte → [fichiers]
const aCopier = new Set();
const vus = new Map(); // f → bool (copié ?)
function parcourir(f, pile = new Set()) {
  if (vus.has(f)) return vus.get(f);
  if (pile.has(f)) return false;
  pile.add(f);
  const a = analyser(f);
  let copie = false;
  for (const t of a.textes) {
    const k = norm(t.brut);
    if (t.en || typographieEn(t.brut) !== null) { copie = true; continue; }
    const en = traduction(k, f);
    if (en === undefined) {
      if (!manquants.has(k)) manquants.set(k, new Set());
      manquants.get(k).add(rel(f));
    } else if (en !== k) copie = true;
  }
  if (a.liens.length || a.marques) copie = true;
  for (const i of a.imports) if (i.cible && traitable(i.cible) && parcourir(i.cible, pile)) copie = true;
  pile.delete(f);
  vus.set(f, copie);
  if (copie) aCopier.add(f);
  return copie;
}
for (const p of PAGES) {
  const f = estPage(p) ? path.join(RACINE, "app", p) : path.join(RACINE, p);
  if (!fs.existsSync(f)) { console.error("introuvable : " + p); process.exit(1); }
  parcourir(f);
  aCopier.add(f); // une page est toujours recopiée
}

/* ── écrire les copies ─────────────────────────────────────────────────── */
const echapper = (s, q) => {
  if (q === "`") return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  return s.replace(/\\/g, "\\\\").replace(new RegExp(q, "g"), "\\" + q).replace(/\n/g, "\\n").replace(/\u2060/g, "\\u2060");
};
const echapperJsx = (s) => s.replace(/[{}<>]/g, (c) => `{"${c}"}`).replace(/'/g, "&apos;").replace(/"/g, "&quot;");

function traduireBrut(brut, f) {
  const typo = typographieEn(brut);
  if (typo !== null) return typo;
  const k = norm(brut);
  const en = traduction(k, f);
  if (en === undefined || en === k) return null;
  // garder les espaces de tête et de queue (ils comptent dans « Votre prix se fixe pendant un »)
  // sauf devant « : », « ? » et « % », et au bord des guillemets : l'anglais n'en met pas
  const tete = /^\s+([:;?!](\s|$)|»|%)/.test(brut) ? "" : /^\s*/.exec(brut)[0].replace(/\n\s*/g, " ");
  const queue = /«\s*$/.test(brut) ? "" : /\s*$/.exec(brut)[0].replace(/\n\s*/g, " ");
  return tete + en + queue;
}

function ecrire(f) {
  const a = analyser(f);
  const rem = [];
  for (const i of a.imports) {
    if (!i.cible) continue;
    if (aCopier.has(i.cible)) rem.push({ debut: i.debut, fin: i.fin, txt: JSON.stringify(specAbsolu(cheminEn(i.cible))) });
    else if (i.spec.startsWith(".")) {
      const cible = i.cible;
      const spec = estCode(cible) ? specAbsolu(cible) : "@/" + rel(cible);
      rem.push({ debut: i.debut, fin: i.fin, txt: JSON.stringify(spec) });
    }
  }
  /* imports non résolus mais relatifs (fichiers CSS, json, polices) */
  for (const i of a.imports) {
    if (i.cible || !i.spec.startsWith(".")) continue;
    const abs = path.resolve(path.dirname(f), i.spec);
    rem.push({ debut: i.debut, fin: i.fin, txt: JSON.stringify("@/" + rel(abs)) });
  }
  const pris = new Set(rem.map((r) => r.debut));
  for (const l of a.liens) {
    if (pris.has(l.debut)) continue;
    if (l.brut) { rem.push({ debut: l.debut, fin: l.fin, txt: l.valeur }); pris.add(l.debut); continue; }
    const q = l.quote === "'" ? "'" : l.quote === "`" ? "`" : '"';
    rem.push({ debut: l.debut, fin: l.fin, txt: q + echapper(l.valeur, q) + q });
    pris.add(l.debut);
  }
  for (const t of a.textes) {
    if (pris.has(t.debut)) continue;
    const en = t.en ?? traduireBrut(t.brut, f);
    if (en === null) continue;
    let txt;
    if (t.genre === "jsx") txt = echapperJsx(en);
    else if (t.genre === "gabarit") txt = echapper(en, "`");
    else {
      const q = t.quote === "'" ? "'" : t.quote === "`" ? "`" : '"';
      txt = q + echapper(en, q) + q;
    }
    rem.push({ debut: t.debut, fin: t.fin, txt });
  }
  rem.sort((x, y) => y.debut - x.debut);
  let out = a.src;
  for (const r of rem) out = out.slice(0, r.debut) + r.txt + out.slice(r.fin);
  // marques
  out = out.replace(/^[^\n]*\/\/ en:retirer-debut[\s\S]*?\/\/ en:retirer-fin[^\n]*\n/gm, "");
  out = out.replace(/^(\s*)\/\/ en:ajouter (.*)$/gm, "$1$2");
  const entete = `/* GÉNÉRÉ par outils/en/traduire.mjs depuis ${rel(f)} — ne pas éditer :\n   changer la page française ou outils/en/fr-en.json, puis relancer. */\n`;
  const directive = /^\s*(["'])use (client|server)\1;?\s*\n/.exec(out);
  if (directive) out = directive[0] + entete + out.slice(directive[0].length);
  else out = entete + out;
  const dest = cheminEn(f);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const avant = fs.existsSync(dest) ? fs.readFileSync(dest, "utf8") : null;
  if (avant !== out) fs.writeFileSync(dest, out);
  return dest;
}

/* on repart de zéro sous en/ : un fichier qui n'est plus recopié disparaît */
const ecrits = new Set();
for (const f of aCopier) ecrits.add(ecrire(f));
for (const tete of ["components/en", "app/en", "lib/en"]) {
  const d = path.join(RACINE, tete);
  if (!fs.existsSync(d)) continue;
  const balayer = (x) => {
    for (const e of fs.readdirSync(x, { withFileTypes: true })) {
      const p = path.join(x, e.name);
      if (e.isDirectory()) { balayer(p); if (!fs.readdirSync(p).length) fs.rmdirSync(p); }
      else if (estCode(p) && !ecrits.has(p) && fs.readFileSync(p, "utf8").includes("GÉNÉRÉ par outils/en/traduire.mjs")) fs.unlinkSync(p);
    }
  };
  balayer(d);
}

const liste = [...manquants.entries()].sort((x, y) => [...x[1]][0].localeCompare([...y[1]][0])).map(([texte, fichiers]) => ({ texte, fichiers: [...fichiers] }));
fs.writeFileSync(path.join(DOSSIER, "a-traduire.json"), JSON.stringify(liste, null, 1) + "\n");
console.log(`${PAGES.length} pages, ${aCopier.size} fichiers recopiés sous en/, ${liste.length} textes à traduire (outils/en/a-traduire.json).`);
if (VERIFIER && liste.length) process.exit(1);
