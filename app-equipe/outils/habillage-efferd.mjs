// La DA d'efferd (efferd.com/view/dashboard-12, shadcn/ui « nova »), posée sur toutes les feuilles de l'app au moment
// de la construction (refonte du 12/12/2026). Relevé : docs/app-equipe/refonte-efferd/RELEVE-EFFERD-2026-12-12.md.
//
// Les écrans de l'app viennent de plusieurs familles recopiées (Linear, Attio, Plain, Cal.com, Float, Supabase), chacune
// avec ses couleurs écrites en dur, ses tailles (13 px chez Linear), ses rayons (6, 12, 16 px…) et ses ombres. Plutôt
// que de réécrire trente-cinq mille lignes, ce greffon d'esbuild rebranche chaque valeur sur la grammaire d'efferd dans
// la copie qui part dans le bundle (les feuilles elles-mêmes ne changent pas, comme pour habillage-v2.mjs) :
//
// - chaque couleur devient le jeton efferd de même rôle (`--ef-surface`, `--ef-card`, `--ef-border`, `--ef-foreground`,
//   `--ef-muted-foreground`…), selon la propriété qui la porte, le nom de la variable et le thème du bloc où elle est
//   écrite (bloc sombre ou clair, d'après le sélecteur `[data-v2-theme]` ou la requête `prefers-color-scheme`) ; les
//   jetons eux-mêmes sont définis dans src/v2/efferd/efferd.css, en sombre et en clair ;
// - la police devient Geist ; les tailles se calent sur l'échelle d'efferd (12, 14, 16, 18, 20, 24, 30) ; les graisses
//   sur 400, 500, 600, 700 ; l'interlettre fine disparaît (sauf les titres, en `tracking-tight`) ;
// - les rayons se calent sur 6, 8, 10 et 14 px ; les ombres sur `shadow-xs`, l'ombre des menus et `shadow-lg`, les
//   anneaux d'un pixel sur la couleur des bordures, les reflets intérieurs disparaissent.
import { readdirSync, readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { epargnerZones, habiller } from './habillage-v2.mjs';

// ———————————————————————————————————————— couleurs ————————————————————————————————————————

const versLineaire = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** sRGB (0 à 1) → OKLCH. */
function oklch(r, g, b) {
  const R = versLineaire(r);
  const G = versLineaire(g);
  const B = versLineaire(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  let h = (Math.atan2(Bb, A) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { L, C: Math.hypot(A, Bb), h };
}

const nombre = (t, echelle = 1) => (t.endsWith('%') ? (parseFloat(t) / 100) * echelle : parseFloat(t));

function hslVersRgb(h, s, l) {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}

/** Lit une couleur CSS ; rend { L, C, h, a } (OKLCH) ou null si ce n'est pas une couleur fixe. */
export function lireCouleur(jeton) {
  const t = jeton.trim().toLowerCase();
  if (t === 'white') return { ...oklch(1, 1, 1), a: 1 };
  if (t === 'black') return { ...oklch(0, 0, 0), a: 1 };
  if (t.startsWith('#')) {
    let h = t.slice(1);
    if (![3, 4, 6, 8].includes(h.length)) return null;
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const v = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { ...oklch(v(0), v(2), v(4)), a: h.length === 8 ? v(6) : 1 };
  }
  const m = /^([a-z]+)\((.*)\)$/s.exec(t);
  if (!m) return null;
  const [corps, alpha] = m[2].split('/');
  const p = corps.replace(/,/g, ' ').trim().split(/\s+/);
  let a = alpha !== undefined ? nombre(alpha.trim()) : 1;
  if (alpha === undefined && p.length === 4) a = nombre(p[3]);
  if (/var\(|calc\(|from /.test(m[2])) return null;
  switch (m[1]) {
    case 'rgb':
    case 'rgba':
      return { ...oklch(nombre(p[0], 255) / 255, nombre(p[1], 255) / 255, nombre(p[2], 255) / 255), a };
    case 'hsl':
    case 'hsla':
      return { ...oklch(...hslVersRgb(parseFloat(p[0]), nombre(p[1]), nombre(p[2]))), a };
    case 'oklch':
      return { L: nombre(p[0]), C: parseFloat(p[1]) || 0, h: parseFloat(p[2]) || 0, a };
    case 'oklab':
      return { L: nombre(p[0]), C: Math.hypot(parseFloat(p[1]) || 0, parseFloat(p[2]) || 0), h: 0, a };
    case 'lch':
    case 'lab': {
      // CIE L* → clarté OKLab par la luminance (assez juste pour classer) ; chroma ramenée à l'échelle OKLCH.
      const Le = p[0].endsWith('%') ? parseFloat(p[0]) : parseFloat(p[0]);
      const Y = Le > 8 ? ((Le + 16) / 116) ** 3 : Le / 903.3;
      const C = m[1] === 'lch' ? (parseFloat(p[1]) || 0) / 350 : Math.hypot(parseFloat(p[1]) || 0, parseFloat(p[2]) || 0) / 350;
      return { L: Math.cbrt(Y), C, h: m[1] === 'lch' ? parseFloat(p[2]) || 0 : 0, a };
    }
    default:
      return null;
  }
}

const EST_POPOVER = /menu|pop|modal|fenetre|dialog|bulle|tooltip|eleve|palette/;
const EST_REUSSI = /fait|done|succes|reussi|gagne|won|termine|valide|ok\b|positif|hausse/;

/** La famille de teinte d'une couleur vive, sur l'échelle d'efferd (palette Tailwind). */
function famille({ h }, nom) {
  if (EST_REUSSI.test(nom)) return 'emerald';
  if (h >= 345 || h < 45) return 'red';
  if (h < 110) return 'amber';
  if (h < 200) return 'emerald';
  if (h < 330) return 'blue';
  return 'red';
}

/**
 * Le jeton efferd d'une couleur. `genre` : fond, bord, texte ou null (deviné par la clarté) ; `theme` : sombre ou
 * clair, le thème du bloc où la couleur est écrite ; `nom` : la variable qui la porte (ou ''). Rend une valeur CSS,
 * ou null pour garder la couleur telle quelle.
 */
/* un gris d'OKLCH (clarté L) en valeur sRGB, et retour : les navigateurs composent les couleurs translucides en sRGB */
const LVersGris = (L) => {
  const y = L ** 3;
  return y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055;
};
const grisVersL = (g) => Math.cbrt(versLineaire(g));

export function roleEfferd(c, genre, theme, nom = '') {
  const { L, C, a } = c;
  if (a === 0) return null;
  const v = (r) => `var(--ef-${r})`;
  const sombre = theme === 'sombre';
  if (C < 0.04) {
    if (a < 1) {
      if (genre === 'texte') {
        // un texte translucide de sens inverse au thème (blanc à 70 % dans une feuille claire) est écrit sur un bloc
        // plein, sombre en clair : il suit le texte des fonds pleins, au même pourcentage (la deuxième ligne des blocs
        // du jour de l'accueil). Les autres se composent sur le fond du thème, comme le navigateur, et prennent le
        // jeton le plus proche : un gris à 72 % (« oklab(0.522 0 0 / 0.72) ») ou un blanc à 20 % en sombre sont des
        // textes discrets, jamais des voiles (relevé du 12/12 : onglets inactifs à 1,9:1).
        if (sombre ? L <= 0.2 : L >= 0.9) return `color-mix(in oklab, ${v('primary-foreground')} ${Math.round(a * 100)}%, transparent)`;
        const vu = grisVersL(LVersGris(L) * a + LVersGris(sombre ? 0.182 : 1) * (1 - a));
        const [fort, doux] = sombre ? [0.985, 0.708] : [0.145, 0.556];
        return Math.abs(vu - fort) < Math.abs(vu - doux) ? v('foreground') : v('muted-foreground');
      }
      const noir = L < 0.5;
      // un voile de la couleur opposée au fond : survol, filet ou texte atténué ; un voile de même sens (ombre noire
      // en sombre, verre blanc en clair) reste tel quel
      if (sombre === noir) return null;
      if (genre === 'bord') return a > 0.14 ? v('input') : v('border');
      if (a <= 0.035) return v('voile-1');
      if (a <= 0.065) return v('voile-2');
      if (a <= 0.1) return v('voile-3');
      if (a <= 0.2) return v('voile-4');
      return v('voile-5');
    }
    if (genre === null) genre = sombre ? (L >= 0.6 ? 'texte' : 'fond') : L <= 0.5 ? 'texte' : 'fond';
    if (genre === 'texte') {
      if (sombre) return L >= 0.85 ? v('foreground') : L < 0.3 ? v('primary-foreground') : v('muted-foreground');
      return L <= 0.32 ? v('foreground') : L >= 0.95 ? v('primary-foreground') : v('muted-foreground');
    }
    if (genre === 'bord') {
      if (sombre) return L < 0.32 ? v('border') : L < 0.5 ? v('input') : v('ring');
      return L >= 0.85 ? v('border') : L >= 0.6 ? v('ring') : v('foreground');
    }
    // fond
    if (EST_POPOVER.test(nom)) return v('popover');
    if (sombre) {
      if (L >= 0.8) return v('primary');
      if (L >= 0.45) return v('muted-foreground');
      if (L < 0.2) return v('surface');
      if (L < 0.24) return v('card');
      if (L < 0.29) return v('accent');
      return v('secondary-survol');
    }
    if (L >= 0.995) return v('surface');
    if (L >= 0.955) return v('card');
    if (L >= 0.9) return v('hover');
    if (L >= 0.6) return v('input');
    if (L >= 0.35) return v('muted-foreground');
    return v('primary');
  }
  const f = famille(c, nom);
  const leger = a < 0.35 || (sombre ? L < 0.32 : L > 0.9);
  if (genre === null) genre = 'texte';
  if (f === 'blue') {
    // le bleu d'action des familles recopiées devient l'action neutre d'efferd
    if (genre === 'fond') return leger ? v('accent') : v('primary');
    if (genre === 'bord') return v('ring');
    return v('primary');
  }
  if (genre === 'fond') return leger ? `color-mix(in oklab, ${v(f)} 10%, transparent)` : v(f);
  if (genre === 'bord') return `color-mix(in oklab, ${v(f)} ${leger ? 20 : 50}%, transparent)`;
  return v(`${f}-texte`);
}

// ———————————————————————————————————————— lecture des feuilles ————————————————————————————————————————

const COULEUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|lch|oklch|oklab|lab)\([^()]*\)|\b(?:white|black)\b/g;

/** Coupe au premier niveau (hors parenthèses et guillemets). */
function couper(texte, sep) {
  const parts = [];
  let prof = 0;
  let q = '';
  let debut = 0;
  for (let i = 0; i < texte.length; i++) {
    const ch = texte[i];
    if (q) {
      if (ch === q && texte[i - 1] !== '\\') q = '';
    } else if (ch === '"' || ch === "'") q = ch;
    else if (ch === '(') prof++;
    else if (ch === ')') prof--;
    else if (ch === sep && prof === 0) {
      parts.push(texte.slice(debut, i));
      debut = i + 1;
    }
  }
  parts.push(texte.slice(debut));
  return parts;
}

/** Remplace les couleurs d'une valeur, hors url(…). */
function recolorer(valeur, genre, theme, nom) {
  return valeur.replace(/url\([^)]*\)|#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|lch|oklch|oklab|lab)\([^()]*\)|\b(?:white|black)\b/g, (j, decalage, tout) => {
    if (j.startsWith('url(')) return j;
    const c = lireCouleur(j);
    if (!c) return j;
    // le blanc ou le noir mêlé à petite dose à un fond (« color-mix(in lch, var(--lin-fait), white 8%) ») est un
    // survol : chez efferd, un fond plein survolé s'efface vers le fond de la page (`bg-primary/90`), dans les deux
    // thèmes ; pris pour un fond blanc, il devenait `primary` dans une feuille sombre, et le survol ne changeait rien
    if (genre === 'fond' && c.C < 0.04 && c.a === 1 && /color-mix\(/.test(tout.slice(0, decalage))) {
      const dose = /^\s*([\d.]+)%/.exec(tout.slice(decalage + j.length));
      if (dose && parseFloat(dose[1]) <= 20) return 'var(--ef-surface)';
    }
    return roleEfferd(c, genre, theme, nom) ?? j;
  });
}

// ———————————————————————————————————————— ombres, rayons, typographie ————————————————————————————————————————

const OMBRE_XS = '0 1px 2px 0 rgb(0 0 0 / 0.05)';
const OMBRE_MENU = '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)';
const OMBRE_LG = '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)';
const JETON_COULEUR = /var\((?:[^()]|\([^()]*\))*\)|color-mix\((?:[^()]|\([^()]*\))*\)|#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|lch|oklch|oklab|lab)\([^()]*\)|\b(?:white|black|transparent|currentcolor|currentColor)\b/;

/* une couleur écrite en dur à l'intérieur d'un color-mix() (anneau d'avatar, anneau de santé) : rebranchée elle aussi */
const LITTERAL = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|lch|oklch|oklab|lab)\([^()]*\)/g;
const dansMelange = (couleur, role, theme) =>
  couleur.replace(LITTERAL, (j) => {
    const c = lireCouleur(j);
    return (c && roleEfferd(c, role, theme)) || j;
  });

function ombre(valeur, theme) {
  const v = valeur.trim();
  if (/^(none|inherit|initial|unset|revert)$/i.test(v)) return valeur;
  if (/^var\([^,()]*\)$/.test(v)) return valeur; // une variable seule : c'est elle qu'on rebranche
  const anneaux = [];
  let flou = -1;
  for (const part of couper(v, ',')) {
    const couleur = (part.match(JETON_COULEUR) || [''])[0];
    const reste = part.replace(couleur, ' ');
    const interieur = /\binset\b/.test(reste);
    const n = reste.replace(/\binset\b/, ' ').trim().split(/\s+/).filter(Boolean);
    if (n.some((x) => !/^-?[\d.]+(px|rem|em)?$/.test(x))) return valeur; // forme inconnue : on garde
    const px = (x) => parseFloat(x || '0') * (/(r?em)$/.test(x || '') ? 16 : 1);
    const [x, y, f, e] = [px(n[0]), px(n[1]), px(n[2]), px(n[3])];
    if (x === 0 && y === 0 && f === 0) {
      if (e === 0) continue;
      const c = lireCouleur(couleur);
      if (c && e >= 2) {
        // un anneau épais : le focus (vif) ou le détourage d'un avatar (couleur du fond)
        const r = c.C >= 0.04 ? 'focus' : roleEfferd(c, 'fond', theme) || couleur;
        anneaux.push(r === 'focus' ? `${interieur ? 'inset ' : ''}0 0 0 3px color-mix(in oklab, var(--ef-ring) 50%, transparent)` : `${interieur ? 'inset ' : ''}0 0 0 ${e}px ${r}`);
      } else if (!c && /^color-mix\(/.test(couleur)) {
        anneaux.push(`${interieur ? 'inset ' : ''}0 0 0 ${e > 1.5 ? `${e}px` : '1px'} ${dansMelange(couleur, e >= 2 ? 'fond' : 'bord', theme)}`);
      } else {
        const r = c ? roleEfferd(c, 'bord', theme) || couleur : couleur || 'var(--ef-border)';
        anneaux.push(`${interieur ? 'inset ' : ''}0 0 0 ${e > 1.5 ? `${e}px` : '1px'} ${r}`);
      }
      continue;
    }
    if (interieur) continue; // reflets et creux intérieurs : efferd n'en a pas
    flou = Math.max(flou, f + Math.abs(y));
  }
  const portee = flou < 0 ? '' : flou <= 4 ? OMBRE_XS : flou >= 24 ? OMBRE_LG : OMBRE_MENU;
  const sortie = [...anneaux, portee].filter(Boolean).join(', ');
  return sortie || 'none';
}

function rayonSeul(x) {
  const m = /^(-?[\d.]+)(px|rem)$/.exec(x);
  if (!m) return x;
  const px = parseFloat(m[1]) * (m[2] === 'rem' ? 16 : 1);
  if (px <= 3.5 || px >= 40) return x; // détails fins, pilules
  if (px <= 6.5) return '6px';
  if (px <= 9) return '8px';
  if (px <= 12) return '10px';
  return '14px';
}
const rayon = (valeur) => valeur.replace(/-?[\d.]+(px|rem)\b/g, rayonSeul);

function taillePx(px) {
  if (px < 10.5) return px;
  if (px < 13) return 12;
  if (px < 15) return 14;
  if (px < 17) return 16;
  if (px < 19) return 18;
  if (px < 22) return 20;
  if (px < 27) return 24;
  if (px < 33) return 30;
  if (px < 40) return 36;
  return px;
}
function taille(valeur) {
  const m = /^\s*(-?[\d.]+)(px|rem)\s*$/.exec(valeur);
  if (!m) return valeur;
  const px = parseFloat(m[1]) * (m[2] === 'rem' ? 16 : 1);
  return `${taillePx(px)}px`;
}
function graisse(valeur) {
  const n = parseFloat(valeur);
  if (!/^\s*\d+\s*$/.test(valeur)) return valeur;
  if (n < 350) return valeur;
  if (n < 450) return '400';
  if (n < 550) return '500';
  if (n < 650) return '600';
  return '700';
}

// ———————————————————————————————————————— la feuille entière ————————————————————————————————————————

function themeDu(contexte, defaut) {
  const t = contexte.join(' ');
  if (/prefers-color-scheme:\s*dark/.test(t)) return 'sombre';
  if (/prefers-color-scheme:\s*light/.test(t)) return 'clair';
  /* les formes « :not(…) » d'abord : « :not([data-v2-theme="light"]) » contient « [data-v2-theme="light"] » */
  if (/:not\(\[data-v2-theme="?light"?\]\)/.test(t)) return 'sombre';
  if (/:not\(\[data-v2-theme="?dark"?\]\)/.test(t)) return 'clair';
  if (/\[data-v2-theme="?light"?\]/.test(t)) return 'clair';
  if (/\[data-v2-theme="?dark"?\]/.test(t)) return 'sombre';
  return defaut;
}

function genreDe(propriete) {
  const p = propriete.toLowerCase();
  if (p.startsWith('--')) {
    if (/ombre|shadow/.test(p)) return 'ombre';
    if (/trait|bord|border|anneau|ring|sep|filet|contour|outline|grille|grid|divis/.test(p)) return 'bord';
    if (/fond|bg|surface|carte|card|panneau|menu|survol|hover|actif|active|pastille|bouton|champ|groupe|detail|onglet|bandeau|barre|zone|cellule|selection|surlign|piste|track|voile/.test(p)) return 'fond';
    if (/texte|titre|icone|second|compte|text|ink|fg|label|libelle|gris|muet|encre|lien|link|placeholder|valeur|chiffre|tertiaire|discret/.test(p)) return 'texte';
    return null;
  }
  if (/^background(-color|-image)?$/.test(p)) return 'fond';
  if (/shadow/.test(p)) return 'ombre';
  if (/border|outline|column-rule|text-decoration-color/.test(p)) return 'bord';
  if (/^(color|fill|stroke|caret-color|-webkit-text-fill-color|accent-color|stop-color)$/.test(p)) return 'texte';
  return null;
}

// ———————————————————————————————————————— rôles appris de l'usage ————————————————————————————————————————

/*
 * Une variable au nom muet (« --dal-t4 », « --dal-violet ») ne dit pas si elle peint un texte, un fond ou un trait.
 * Son rôle se devinait d'après sa clarté : « --dal-t4 », gris de texte clair, devenait un fond de champ en clair, et les
 * numéros des jours de la frise des audits tombaient à 1,26:1 (relevé du 12/12). Avant la construction, le greffon lit
 * donc toutes les feuilles et retient pour chaque variable le rôle des propriétés qui l'emploient (« color:
 * var(--dal-t4) » : texte), relais compris (« --lin-second: var(--dal-t3) »). Un rôle est retenu s'il fait les trois
 * quarts des emplois, ou six sur dix et le double du suivant (« --dal-t4 » : 21 textes, 3 traits, 2 fonds) ; sinon la
 * clarté décide, comme avant. Une ombre ou un contour de focus ne votent pas. Le nom d'une
 * variable l'emporte sur ses emplois, sauf quand ils le contredisent tous.
 *
 * Il retient aussi les alias de fond : « --dal-violet » devient `var(--ef-primary)`, et la pastille du jour qui le
 * prend pour fond, dans une autre feuille, doit écrire son texte en `--ef-primary-foreground` (voir accorderTextes).
 */
let genresAppris = new Map();
let aliasAppris = new Map();

const ROLES_DE_FOND = /^(primary|emerald|amber|red|blue|foreground|muted-foreground)$/;

/** Apprend les rôles et les alias de fond de toutes les feuilles de l'app (leur texte, avant l'habit d'efferd). */
export function apprendre(feuilles) {
  const direct = new Map();
  const utilisePar = new Map();
  const vide = () => ({ texte: 0, fond: 0, bord: 0 });
  for (const css of feuilles) {
    parcourir(css, (propriete, valeur) => {
      const noms = [...valeur.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1].toLowerCase());
      if (!noms.length) return undefined;
      const p = propriete.toLowerCase();
      // le soulignement suit le texte ; une ombre ou un contour de focus (un état passager) ne disent rien du rôle de
      // leur couleur : « --lin-fait » colore l'icône « fait » et cinq contours de focus, il reste une couleur de texte
      const g = p === 'text-decoration-color' ? 'texte' : genreDe(p);
      if (g === 'ombre' || p.startsWith('outline')) return undefined;
      for (const nom of noms) {
        if (p.startsWith('--') && !g) {
          if (!utilisePar.has(nom)) utilisePar.set(nom, new Set());
          utilisePar.get(nom).add(p);
        } else if (g) {
          const c = direct.get(nom) || vide();
          c[g] += 1;
          direct.set(nom, c);
        }
      }
      return undefined;
    });
  }
  // un relais (« --lin-avatar: var(--dal-t4) ») est un endroit où la variable sert : il vaut une voix, celle du rôle
  // dominant du relais, et non tous les emplois du relais dans les autres familles
  const total = new Map();
  const compter = (nom, vus) => {
    if (total.has(nom)) return total.get(nom);
    const c = { ...(direct.get(nom) || vide()) };
    if (vus.has(nom)) return c;
    vus.add(nom);
    for (const a of utilisePar.get(nom) || []) {
      const [[g, k]] = Object.entries(compter(a, vus)).sort((x, y) => y[1] - x[1]);
      if (k) c[g] += 1;
    }
    total.set(nom, c);
    return c;
  };
  const genres = new Map();
  for (const nom of new Set([...direct.keys(), ...utilisePar.keys()])) {
    const c = compter(nom, new Set());
    const n = c.texte + c.fond + c.bord;
    if (!n) continue;
    const [[g, k], [, k2]] = Object.entries(c).sort((x, y) => y[1] - x[1]);
    const parNom = genreDe(nom);
    if (parNom) {
      // le nom décide, sauf quand tous les emplois le contredisent : « --c-seg-inactif » contient « actif » et
      // « --lor-av-groupe-t » « groupe » (des fonds, d'après le nom), et ils ne servent qu'en `color`. L'usage ne fait
      // jamais d'une variable un fond : un trait dessiné en `background` (« --dal-ini-filet », la ligne du jour du
      // planning) reste un trait
      if (parNom !== 'ombre' && k === n && g !== parNom && g !== 'fond') genres.set(nom, g);
      continue;
    }
    if (k / n >= 0.75 || (k / n >= 0.6 && k >= 2 * k2)) genres.set(nom, g);
  }
  genresAppris = genres;

  // les alias de fond : les variables dont chaque définition, une fois rebranchée, vaut exactement un jeton d'efferd
  const definitions = new Map();
  for (const css of feuilles) {
    parcourir(rebrancher(css), (propriete, valeur) => {
      if (!propriete.startsWith('--')) return undefined;
      const p = propriete.toLowerCase();
      const m = /^\s*var\(--ef-([\w-]+)\)\s*$/.exec(valeur);
      if (!definitions.has(p)) definitions.set(p, new Set());
      definitions.get(p).add(m ? m[1] : '');
      return undefined;
    });
  }
  aliasAppris = new Map();
  for (const [p, roles] of definitions) {
    const [r] = roles;
    if (roles.size === 1 && r && ROLES_DE_FOND.test(r)) aliasAppris.set(p, r);
  }
  return { genres: genresAppris, alias: aliasAppris };
}

/** Le thème par défaut d'une feuille : celui de ses fonds écrits hors de tout bloc de thème. */
function themeParDefaut(css) {
  // une feuille qui n'écrit que des surcharges claires (« [data-v2-theme="light"] », « :not([data-v2-theme="dark"]) »)
  // est sombre par défaut, et l'inverse : linear-reglages.css, prise pour claire d'après ses fonds, faisait d'un
  // « white » de son thème sombre un texte foncé (badge « Associé » à 2,1:1, relevé du 12/12)
  const surchargesClaires = (css.match(/(?<!:not\()\[data-v2-theme="?light"?\]|:not\(\[data-v2-theme="?dark"?\]\)/g) || []).length;
  const surchargesSombres = (css.match(/(?<!:not\()\[data-v2-theme="?dark"?\]|:not\(\[data-v2-theme="?light"?\]\)/g) || []).length;
  if (surchargesClaires && !surchargesSombres) return 'sombre';
  if (surchargesSombres && !surchargesClaires) return 'clair';
  let somme = 0;
  let n = 0;
  parcourir(css, (propriete, valeur, contexte) => {
    if (themeDu(contexte, null)) return;
    const g = genreDe(propriete);
    if (g !== 'fond') return;
    for (const j of valeur.match(COULEUR) || []) {
      const c = lireCouleur(j);
      if (c && c.a === 1 && c.C < 0.04) {
        somme += c.L;
        n += 1;
      }
    }
  });
  return n && somme / n < 0.5 ? 'sombre' : 'clair';
}

/**
 * Parcourt les déclarations d'une feuille et les réécrit : `remplacer(propriete, valeur, contexte)` rend la nouvelle
 * valeur (ou undefined pour garder). `contexte` : les en-têtes des blocs englobants (sélecteurs, @media…).
 */
function parcourir(css, remplacer) {
  let sortie = '';
  const pile = [];
  let i = 0;
  let morceau = 0; // début du texte en attente (en-tête de bloc ou déclaration)
  const n = css.length;
  const pousserTexte = (jusque) => {
    sortie += css.slice(morceau, jusque);
    morceau = jusque;
  };
  while (i < n) {
    const ch = css[i];
    if (ch === '/' && css[i + 1] === '*') {
      const fin = css.indexOf('*/', i + 2);
      i = fin < 0 ? n : fin + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < n && (css[j] !== ch || css[j - 1] === '\\')) j++;
      i = j + 1;
      continue;
    }
    if (ch === '(') {
      // une valeur entre parenthèses (url, var…) : on la saute d'un bloc, accolades et points-virgules compris
      let prof = 1;
      let j = i + 1;
      while (j < n && prof) {
        if (css[j] === '(') prof++;
        else if (css[j] === ')') prof--;
        else if (css[j] === '"' || css[j] === "'") {
          const q = css[j];
          j++;
          while (j < n && (css[j] !== q || css[j - 1] === '\\')) j++;
        }
        j++;
      }
      i = j;
      continue;
    }
    if (ch === '{') {
      const entete = css.slice(morceau, i).replace(/\/\*[\s\S]*?\*\//g, '').trim();
      pile.push(entete);
      pousserTexte(i + 1);
      i += 1;
      continue;
    }
    if (ch === ';' || ch === '}') {
      const haut = pile[pile.length - 1] || '';
      // les déclarations vivent dans une règle (ou une étape de @keyframes), jamais directement dans un @media
      const dansRegle = pile.length > 0 && !/^@(media|supports|layer|container|document|keyframes|-webkit-keyframes)\b/.test(haut);
      const texte = css.slice(morceau, i);
      const m = /^(\s*(?:\/\*[\s\S]*?\*\/\s*)*)([-\w]+)(\s*:\s*)([\s\S]*?)(\s*)$/.exec(texte);
      if (dansRegle && m) {
        let valeur = m[4];
        let important = '';
        const imp = /\s*!important\s*$/i.exec(valeur);
        if (imp) {
          important = imp[0];
          valeur = valeur.slice(0, imp.index);
        }
        const neuve = remplacer(m[2], valeur, pile);
        sortie += neuve === undefined ? texte : `${m[1]}${m[2]}${m[3]}${neuve}${important}${m[5]}`;
      } else {
        sortie += texte;
      }
      sortie += ch;
      morceau = i + 1;
      if (ch === '}') pile.pop();
      i += 1;
      continue;
    }
    i += 1;
  }
  pousserTexte(n);
  return sortie;
}

/**
 * Le texte posé sur un fond plein : dans une même règle, un fond devenu `--ef-primary` (le bleu des familles recopiées,
 * ou un fond blanc en sombre) garde un texte lisible, `--ef-primary-foreground` ; sur un fond vif (émeraude, ambre,
 * rouge), le texte clair reste blanc, comme les flèches des variations d'efferd ; sur un fond gris de texte
 * (`foreground`, `muted-foreground` : une bulle d'initiales, une pastille), le texte prend le fond de la page, en
 * négatif. Le fond est lu directement (`var(--ef-primary)`) ou par un alias appris (`var(--dal-violet)`). Une teinte
 * (`color-mix(… 10%, transparent)`) n'est pas un fond plein : son texte ne change pas.
 */
const TEXTE_SUR = {
  primary: 'var(--ef-primary-foreground)',
  emerald: 'var(--ef-sur-couleur)',
  amber: 'var(--ef-sur-couleur)',
  red: 'var(--ef-sur-couleur)',
  blue: 'var(--ef-sur-couleur)',
  foreground: 'var(--ef-background)',
  'muted-foreground': 'var(--ef-background)',
};

function roleDuFond(valeur) {
  let v = valeur.replace(/\s*!important\s*$/i, '').trim();
  for (let i = 0; i < 4; i++) {
    const m = /^var\((--[\w-]+)\)$/.exec(v);
    if (!m) return null;
    const nom = m[1].toLowerCase();
    if (nom.startsWith('--ef-')) return nom.slice(5);
    const alias = aliasAppris.get(nom);
    if (!alias) return null;
    v = `var(--ef-${alias})`;
  }
  return null;
}

function accorderTextes(css) {
  return css.replace(/\{[^{}]*\}/g, (bloc) => {
    const fond = /(?:^|[;{\s])background(?:-color)?\s*:\s*([^;{}]*)/.exec(bloc);
    const role = fond && roleDuFond(fond[1]);
    if (!role || !TEXTE_SUR[role]) return bloc;
    return bloc.replace(/((?:^|[;{\s])(?:color|fill)\s*:\s*)var\(--ef-(?:foreground|primary-foreground|muted-foreground)\)/g, `$1${TEXTE_SUR[role]}`);
  });
}

/** Rebranche une feuille entière sur la DA d'efferd. */
export function habillerEfferd(css) {
  return accorderTextes(rebrancher(css));
}

function rebrancher(css) {
  const defaut = themeParDefaut(css);
  return parcourir(css, (propriete, valeur, contexte) => {
    if (contexte.some((c) => /^@(font-face|property)/.test(c))) return undefined;
    const p = propriete.toLowerCase();
    const theme = themeDu(contexte, defaut);
    const genre = (p.startsWith('--') ? genresAppris.get(p) : undefined) ?? genreDe(p) ?? null;
    let v = valeur;
    if (genre === 'ombre' && !p.startsWith('--')) v = ombre(v, theme);
    else if (genre === 'ombre') v = /\d/.test(v) && !/^var\([^,()]*\)$/.test(v.trim()) ? ombre(v, theme) : v;
    else if (p.startsWith('--') || genre || /background|gradient|color|fill|stroke/.test(v)) v = recolorer(v, genre, theme, p);
    if (p === 'font-family' && !/mono|menlo|courier|consolas|monaco/i.test(v) && !/^\s*(inherit|initial|unset)\s*$/.test(v)) v = 'var(--ef-sans)';
    else if (p === 'font-size') v = taille(v);
    else if (p === 'font-weight') v = graisse(v);
    else if (/^border(-(top|bottom)-(left|right))?-radius$/.test(p) || /^--.*(rayon|radius)/.test(p)) v = rayon(v);
    else if (p === 'letter-spacing') {
      const m = /^\s*(-?[\d.]+)(px|em|rem)\s*$/.exec(v);
      if (m) {
        const em = m[2] === 'px' ? parseFloat(m[1]) / 14 : parseFloat(m[1]);
        if (em < 0) v = em <= -0.02 ? '-0.025em' : 'normal';
        else if (em < 0.04) v = 'normal';
      }
    }
    return v === valeur ? undefined : v;
  });
}

/** Une feuille telle que l'habit d'efferd la reçoit : celles de styles/ passent d'abord par l'habit d'espace2. */
function preparer(chemin, css) {
  let c = css;
  if (/[\\/]styles[\\/][^\\/]+\.css$/.test(chemin)) c = habiller(c);
  if (/[\\/]src[\\/]v2[\\/](lin[\\/]lin|daliro[\\/]dal|daliro[\\/]dal-attio|daliro[\\/]dal-bookings)\.css$/.test(chemin)) c = epargnerZones(c, chemin);
  return c;
}

// Deux familles de feuilles ne sont pas habillées : celles de l'habillage lui-même (src/v2/efferd/), et le dessin
// « Bleu nuit » des documents (src/v2/pages/bleu-nuit.css). Celui-ci n'est pas l'app : c'est le document tel que le PDF
// le met en pages, recopié valeur pour valeur dans un cadre .bn, montré par la page Documents comme le montre le PDF.
// Habillé, il perdait ses couleurs et la bande « Partie 1 sur 1 » prenait la couleur de son propre fond (relevé du
// 13/12 sur les pages de détail).
const habillee = (chemin) => !/[\\/]src[\\/]v2[\\/]efferd[\\/]/.test(chemin) && !/[\\/]bleu-nuit\.css$/.test(chemin);

/** Les feuilles de l'app (src/ et styles/), lues avant la construction pour apprendre les rôles des variables. */
function feuillesDeLApp() {
  const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const feuilles = [];
  for (const dossier of ['src', 'styles']) {
    for (const f of readdirSync(path.join(racine, dossier), { recursive: true })) {
      const chemin = path.join(racine, dossier, String(f));
      if (!chemin.endsWith('.css') || /[\\/]node_modules[\\/]/.test(chemin) || !habillee(chemin)) continue;
      feuilles.push(preparer(chemin, readFileSync(chemin, 'utf8')));
    }
  }
  return feuilles;
}

// ———————————————————————————————————— isolement des pages refaites ————————————————————————————————————
//
// Deuxième passe du 13/12/2026 : les pages refaites reprennent le balisage de la référence et sa feuille compilée
// (src/v2/efferd/tw.css), dans un cadre `.efd`. Les feuilles de l'app visent souvent des balises ou des attributs
// (`:where(.sx) [data-slot="avatar"]`, `:where(.sx) button`…) et débordaient dans ce cadre : un avatar de la référence y
// prenait le fond vert d'espace2. Chaque sélecteur de ces feuilles reçoit donc `:not(:where(.efd, .efd *))` sur son
// sujet : la règle ne touche plus rien dans le cadre, et sa spécificité ne bouge pas (`:where` compte zéro), si bien
// que les pages qui ne sont pas encore refaites se dessinent exactement comme avant.
const HORS_EFD = ':not(:where(.efd, .efd *))';
const BLOCS_OPAQUES = /^@(-webkit-|-moz-)?(keyframes|font-face|property|page|counter-style|font-feature-values|font-palette-values)\b/i;
const PSEUDO_ELEMENT = /^(::|:(before|after|first-line|first-letter)\b)/i;

/** Découpe un texte au niveau zéro (hors parenthèses, crochets, chaînes et échappements) selon `estCoupure`. */
function niveauZero(texte, visiter) {
  let prof = 0;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (c === '\\') { i++; continue; }
    if (c === '"' || c === "'") {
      i++;
      while (i < texte.length && texte[i] !== c) { if (texte[i] === '\\') i++; i++; }
      continue;
    }
    if (c === '(' || c === '[') prof++;
    else if (c === ')' || c === ']') prof--;
    else if (prof === 0) visiter(i, c);
  }
}

/** Pose HORS_EFD sur le sujet d'un sélecteur complexe : avant son pseudo-élément s'il en a un, sinon à la fin. */
function isolerSelecteur(sel) {
  const s = sel.trim();
  if (!s) return s;
  let debutSujet = 0;
  niveauZero(s, (i, c) => { if (/[\s>+~]/.test(c)) debutSujet = i + 1; });
  let pseudo = -1;
  niveauZero(s, (i, c) => {
    if (pseudo < 0 && i >= debutSujet && c === ':' && PSEUDO_ELEMENT.test(s.slice(i))) pseudo = i;
  });
  return pseudo < 0 ? s + HORS_EFD : s.slice(0, pseudo) + HORS_EFD + s.slice(pseudo);
}

function isolerListe(liste) {
  const morceaux = [];
  let debut = 0;
  niveauZero(liste, (i, c) => { if (c === ',') { morceaux.push(liste.slice(debut, i)); debut = i + 1; } });
  morceaux.push(liste.slice(debut));
  return morceaux.map(isolerSelecteur).filter(Boolean).join(', ');
}

/** Rend une feuille sans effet dans les cadres `.efd` : chaque règle de style y reçoit HORS_EFD. */
export function isoler(css) {
  let sortie = '';
  let debut = 0;
  const pile = [];
  const n = css.length;
  let i = 0;
  while (i < n) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') {
      const fin = css.indexOf('*/', i + 2);
      i = fin < 0 ? n : fin + 2;
      continue;
    }
    if (c === '\\') { i += 2; continue; }
    if (c === '"' || c === "'") {
      i++;
      while (i < n && css[i] !== c) { if (css[i] === '\\') i++; i++; }
      i++;
      continue;
    }
    if (c === '(') {
      let prof = 1;
      i++;
      while (i < n && prof) {
        const d = css[i];
        if (d === '\\') i++;
        else if (d === '"' || d === "'") { i++; while (i < n && css[i] !== d) { if (css[i] === '\\') i++; i++; } }
        else if (d === '(') prof++;
        else if (d === ')') prof--;
        i++;
      }
      continue;
    }
    if (c === '{') {
      const brut = css.slice(debut, i);
      const tete = brut.replace(/\/\*[\s\S]*?\*\//g, '').trim();
      let genre;
      if (tete.startsWith('@')) genre = BLOCS_OPAQUES.test(tete) ? 'opaque' : 'regle-de-groupe';
      else genre = pile.includes('opaque') || pile.at(-1) === 'style' ? 'brut' : 'style';
      sortie += genre === 'style' ? isolerListe(tete) + ' ' : brut;
      sortie += '{';
      pile.push(genre);
      debut = ++i;
      continue;
    }
    if (c === ';' || c === '}') {
      sortie += css.slice(debut, i + 1);
      if (c === '}') pile.pop();
      debut = ++i;
      continue;
    }
    i++;
  }
  return sortie + css.slice(debut);
}

/** Les feuilles qui gardent effet dans les cadres `.efd` : la feuille de la référence, le dessin « Bleu nuit » des
 * documents, que les pages refaites montrent tel que le PDF le met en pages, et (13/12/2026) le dessin d'un Claude Doc
 * (src/v2/efferd/pages/doc-claude.css), montré tel que l'artefact le montre ; tous ses sélecteurs commencent par .dc.
 * 14/12/2026 : aussi le planning au dessin d'avant (src/v2/efferd/pages/planning-float.css, sélecteurs en .fpl). */
const isolee = (chemin) =>
  !/[\\/]node_modules[\\/]/.test(chemin) &&
  !/[\\/]src[\\/]v2[\\/]efferd[\\/]tw\.css$/.test(chemin) &&
  !/[\\/]bleu-nuit\.css$/.test(chemin) &&
  !/[\\/]doc-claude\.css$/.test(chemin) &&
  !/[\\/]planning-float\.css$/.test(chemin) &&
  // 19/12/2026 : le design « verre bleu » (src/v2/efferd/verre.css) habille aussi les cartes et la Vue d'ensemble refaites
  !/[\\/]src[\\/]v2[\\/]efferd[\\/]verre\.css$/.test(chemin);

/** Le greffon : toutes les feuilles passent par la DA d'efferd ; celles de styles/ d'abord par l'habit d'espace2 ;
 * toutes, sauf celle de la référence, restent hors des cadres `.efd` des pages refaites. */
export function habillageEfferd() {
  return {
    name: 'habillage-efferd',
    setup(b) {
      apprendre(feuillesDeLApp());
      b.onLoad({ filter: /\.css$/ }, async (args) => {
        let css = preparer(args.path, await readFile(args.path, 'utf8'));
        if (habillee(args.path)) css = habillerEfferd(css);
        if (isolee(args.path)) css = isoler(css);
        return { contents: css, loader: 'css' };
      });
    },
  };
}
