// La page suivie d'une proposition (brique 4, 05/12/2026).
// Claude la fait (skill proposition, mettre-en-page.py) et la range (ranger_page_proposition) ; Teo la publie dans
// l'onglet Proposition ; omegaai.fr la sert à omegaai.fr/proposition/<jeton> (pegase-site, lib/proposition-suivie.ts)
// et mesure sa lecture, sans cookie ni adresse IP. Base : base/018_page_suivie.sql.
// Les chiffres de lecture servent à l'équipe pour choisir le bon moment et le bon mot. Ils ne se disent jamais au
// client (« j'ai vu que vous aviez lu… ») et ne fixent aucun délai : Teo décide quand une proposition part et quand on relance.
import { heure, jourCourt } from './dates.js';

export const SITE = 'https://omegaai.fr';
export const lienPage = (jeton) => (jeton ? `${SITE}/proposition/${jeton}` : null);
/** L'ouverture de l'équipe : la page la montre comme un aperçu et ne la compte pas. */
export const lienApercu = (jeton) => (jeton ? `${lienPage(jeton)}?apercu` : null);

/** Où en est la page d'une proposition. */
export function etatPage(p) {
  const faite = Boolean(p?.page_html);
  const enLigne = Boolean(p?.page_en_ligne && p.page_jeton && !p.page_retiree_le);
  return {
    faite,
    // la page suit le texte actuel (un choix tranché, un texte rangé depuis la rendent à refaire)
    aJour: faite && p.page_texte === p.contenu,
    enLigne,
    retiree: Boolean(p?.page_en_ligne && p.page_retiree_le),
    // une page faite depuis la publication attend le clic de Teo
    nouvelle: faite && Boolean(p.page_en_ligne) && p.page_en_ligne !== p.page_html,
    lien: lienPage(p?.page_jeton),
  };
}

const ENTITES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#x27;': "'" };
/** Les titres des parties de la page, dans l'ordre (les sections portent data-titre). */
export function partiesDeLaPage(html) {
  return [...String(html || '').matchAll(/<section\b[^>]*\bdata-titre="([^"]*)"/g)].map((m) => m[1].replace(/&(?:amp|lt|gt|quot|#39|#x27);/g, (e) => ENTITES[e]));
}

/** Les lectures d'une proposition, résumées. null si la page n'a jamais été ouverte. */
export function resumeLectures(lignes, html) {
  const l = (lignes || []).filter((x) => x && !x.supprime_le);
  if (!l.length) return null;
  const secondes = l.reduce((s, x) => s + (Number(x.secondes) || 0), 0);
  const fois = new Map();
  for (const x of l) for (const t of x.parties || []) fois.set(t, (fois.get(t) || 0) + 1);
  const ordre = partiesDeLaPage(html);
  const connues = ordre.filter((t) => fois.has(t));
  const autres = [...fois.keys()].filter((t) => !ordre.includes(t));
  const dates = l.map((x) => new Date(x.cree_le).getTime()).filter(Number.isFinite);
  return {
    ouvertures: l.length,
    lecteurs: new Set(l.map((x) => x.lecteur)).size,
    secondes,
    parties: [...connues, ...autres].map((t) => ({ titre: t, fois: fois.get(t) })),
    partiesEnTout: ordre.length,
    premiere: dates.length ? new Date(Math.min(...dates)).toISOString() : null,
    derniere: dates.length ? new Date(Math.max(...dates)).toISOString() : null,
    appareils: [...new Set(l.map((x) => x.appareil).filter(Boolean))],
  };
}

/** « moins d'une minute », « 12 min », « 1 h 05 ». */
export function duree(secondes) {
  const m = Math.round((Number(secondes) || 0) / 60);
  if (m < 1) return 'moins d’une minute';
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
}

/** « 6 déc. à 14 h 10 ». */
export const moment = (valeur) => `${jourCourt(valeur).toLowerCase()} à ${heure(valeur)}`;

/** La lecture en une phrase neutre, pour l'app et pour Claude. */
export function phraseLecture(r) {
  if (!r) return 'Pas encore ouverte.';
  const qui = r.lecteurs > 1 ? `, par ${r.lecteurs} personnes environ` : '';
  return `Ouverte ${r.ouvertures} fois${qui} · ${duree(r.secondes)} de lecture en tout · dernière ouverture le ${moment(r.derniere)}.`;
}
