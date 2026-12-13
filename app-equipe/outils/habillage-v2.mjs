// L'habit d'espace2 pour les écrans de l'app (05/12/2026).
//
// espace2 a repris les écrans de l'ancien espace client tels quels et n'a changé que leur habit, en rebranchant les
// jetons de l'ancien monde sur les siens (components/espace2/habillage.css). Les feuilles de l'app écrivent leurs
// couleurs en dur (#737373, #e5e5e5… environ mille valeurs) : ce greffon d'esbuild fait le même rebranchement au
// moment de la construction. Chaque couleur de styles/*.css devient le jeton d'espace2 de même rôle
// (--v2-bg-100 pour un fond blanc, --v2-a-400 pour un filet, --v2-gray-700 pour un texte discret, --v2-red-700…),
// ce qui donne aussi le thème sombre. Les feuilles elles-mêmes ne sont pas modifiées (omega.css reste intouchée) :
// seule la copie qui part dans le bundle change. Les feuilles d'espace2 (src/v2/espace2) ne passent pas par ici.
import { readFile } from 'node:fs/promises';

const BORD = /border|outline|shadow|rule/;

function lireHex(hex) {
  let h = hex.slice(1);
  if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let t = 0;
  if (d) {
    if (max === r) t = ((g - b) / d) % 6;
    else if (max === g) t = (b - r) / d + 2;
    else t = (r - g) / d + 4;
    t = (t * 60 + 360) % 360;
  }
  return { l, s, t, a };
}

function gris(l, bord) {
  if (l >= 0.995) return 'bg-100';
  if (l >= 0.975) return 'gray-100';
  if (l >= 0.94) return 'gray-200';
  if (l >= 0.92) return 'gray-300';
  if (l >= 0.88) return bord ? 'a-400' : 'gray-400';
  if (l >= 0.8) return bord ? 'a-500' : 'gray-500';
  if (l >= 0.55) return 'gray-600';
  if (l >= 0.42) return 'gray-700';
  if (l >= 0.25) return 'gray-900';
  return 'gray-1000';
}

function famille(t) {
  if (t < 15 || t >= 330) return 'red';
  if (t < 60) return 'amber';
  if (t < 170) return 'green';
  return 'blue';
}

function niveau(l, texte) {
  if (l >= 0.95) return '100';
  if (l >= 0.88) return '200';
  if (l >= 0.72) return '400';
  if (l >= 0.4) return texte ? '900' : '700';
  if (l >= 0.28) return '900';
  return '1000';
}

/** Le jeton d'espace2 pour une couleur, selon la propriété qui la porte. */
export function jeton(hex, propriete) {
  const { l, s, t, a } = lireHex(hex);
  if (a === 0) return hex; // transparent
  const bord = BORD.test(propriete) || /line/.test(propriete);
  const texte = propriete === 'color' || propriete === 'fill' || propriete === 'stroke' || propriete === 'caret-color';
  let nom;
  if (s < 0.12) {
    if (a < 1) {
      // un voile : noir translucide → les voiles d'espace2 (noirs en clair, blancs en sombre) ; blanc translucide : sur fond coloré, gardé
      if (l > 0.5) return hex;
      nom = a <= 0.04 ? 'a-100' : a <= 0.06 ? 'a-200' : a <= 0.08 ? 'a-300' : a <= 0.12 ? 'a-400' : a <= 0.2 ? 'a-500' : 'a-600';
      return `var(--v2-${nom})`;
    }
    nom = gris(l, bord);
  } else {
    nom = `${famille(t)}-${niveau(l, texte)}`;
  }
  const v = `var(--v2-${nom})`;
  return a < 1 ? `color-mix(in srgb, ${v} ${Math.round(a * 100)}%, transparent)` : v;
}

/** Rebranche les couleurs et la police d'une feuille de l'app sur les jetons d'espace2. */
export function habiller(css) {
  return css.replace(/([a-z-]+)(\s*:\s*)([^;{}]+)/gi, (tout, propriete, deux, valeur) => {
    if (propriete.startsWith('--') && !/^--(illustration|ui)-/.test(propriete)) return tout;
    let v = valeur.replace(/#[0-9a-fA-F]{3,8}\b/g, (hex) => ([4, 5, 7, 9].includes(hex.length) ? jeton(hex, propriete.toLowerCase()) : hex));
    if (/^font-family$/i.test(propriete) && /Google Sans|font-google-sans|default-font-family/.test(v)) v = 'var(--v2-sans)';
    return propriete + deux + v;
  });
}

// Les écrans de l'app posés dans une page d'espace2 (les zones « habillées » de la fiche client, d'un groupe, de la vue
// d'ensemble, de l'activité, d'une étape et des validations) gardent leurs boutons et leurs liens. La remise à zéro
// sans poids des briques recopiées (`.v2 .lin :where(button)`, `.v2 .dal :where(button)`…) a la même force que
// `.sx .eq-bouton` et se charge après : elle effaçait la marge et le cadre des boutons de l'app (signalé par la
// session Proposition le 05/12/2026 : « Valider », « Copier », gestes du compte rendu). Dans la copie qui part dans le
// bundle seulement, cette remise à zéro s'arrête au bord de ces zones ; les feuilles recopiées ne changent pas.
export const ZONES_APP = ['.eq-dal-habille', '.eq-dal-habille-accueil', '.eq-lpu-habille', '.eq-lin-habille', '.eq-val-ecran'];
const REMISES = /(\.v2 \.(?:lin|dal|dat|dal-bk) ):where\((button|a)\)/g;

/** Arrête la remise à zéro des boutons et des liens d'une brique d'espace2 au bord des zones de l'app. */
export function epargnerZones(css, fichier) {
  let n = 0;
  const sortie = css.replace(REMISES, (_tout, avant, balise) => {
    n += 1;
    return `${avant}:where(${balise}:not(:is(${ZONES_APP.join(', ')}) *))`;
  });
  if (!n) throw new Error(`habillage-v2 : remise à zéro introuvable dans ${fichier}`);
  return sortie;
}

/** Le greffon : les feuilles de styles/ passent par l'habillage ; quatre briques d'espace2 épargnent les zones de l'app. */
export function habillageV2() {
  return {
    name: 'habillage-v2',
    setup(b) {
      b.onLoad({ filter: /[\\/]styles[\\/][^\\/]+\.css$/ }, async (args) => ({ contents: habiller(await readFile(args.path, 'utf8')), loader: 'css' }));
      b.onLoad({ filter: /[\\/]src[\\/]v2[\\/](lin[\\/]lin|daliro[\\/]dal|daliro[\\/]dal-attio|daliro[\\/]dal-bookings)\.css$/ }, async (args) => ({
        contents: epargnerZones(await readFile(args.path, 'utf8'), args.path),
        loader: 'css',
      }));
    },
  };
}
