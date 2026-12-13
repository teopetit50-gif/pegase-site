// La transcription d'un rendez-vous : le texte complet de Fathom, rangé tel quel pour la traçabilité.
//
// Le texte ne se réécrit jamais (la base le refuse, base/014_transcriptions.sql) ; la base calcule son
// empreinte SHA-256. Ici : le découper en répliques pour l'afficher et y chercher, sans rien changer au texte.
//
// Formats reconnus, et leurs mélanges :
//   « 0:15 - Teo Petit » puis le texte sur les lignes suivantes (copie de Fathom)
//   « [00:12:34] Teo : bonjour »   « 12:34 Teo: bonjour »   « Teo : bonjour »
//   WebVTT et SRT : « 00:00:12.000 --> 00:00:15.000 », puis « <v Teo>bonjour » ou « Teo: bonjour »

export const LONGUEUR_MIN = 200;
export const LONGUEUR_MAX = 600000;
export const SOURCES = { fathom: 'Fathom', autre: 'Autre' };

const HEURE = /^\s*\[?((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?\]?\s*(?:[-–—|]\s*)?(.*)$/;
const REPERE_VTT = /^\s*((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?\s*-->/;
const VOIX_VTT = /^<v\s+([^>]+)>(.*)$/;
// « Prénom Nom : texte » ou « Prénom: texte » : un nom court, avec une majuscule, avant les deux-points.
const QUI = /^([A-ZÀ-ÖØ-Þ][\p{L}'’.\- ()]{0,38}?)\s?:\s+(.+)$/u;

/** « 1:02:03 » ou « 12:34 » → secondes. */
export function secondes(heure) {
  const parts = String(heure).split(':').map(Number);
  return parts.reduce((total, n) => total * 60 + n, 0);
}

/** 3723 → « 1:02:03 », 754 → « 12:34 ». */
export function heureLisible(s) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(Math.floor(s % 60)).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
}

const nomProbable = (texte) => texte.length <= 60 && !/[.?!…]$/.test(texte) && /^[A-ZÀ-ÖØ-Þ]/.test(texte) && texte.split(/\s+/).length <= 6;

/**
 * Les répliques d'une transcription : [{ i, t, heure, qui, texte }].
 * t en secondes (null si le texte n'a pas d'heures), qui peut être null. Le texte d'origine n'est pas modifié.
 */
export function lireTranscription(texte) {
  const repliques = [];
  let courante = null;
  let heureEnAttente = null;
  const lignesBrutes = String(texte || '').replace(/\r\n?/g, '\n').split('\n');
  // Dans un texte qui a des heures, une ligne sans heure est la suite d'une réplique, jamais une nouvelle voix.
  const avecHeures = lignesBrutes.some((l) => HEURE.test(l.trim()) || REPERE_VTT.test(l));
  const ouvrir = (t, qui, debut = '') => {
    courante = { i: repliques.length, t, heure: t == null ? null : heureLisible(t), qui: qui ? qui.trim() : null, lignes: debut ? [debut] : [] };
    repliques.push(courante);
  };
  for (const brute of lignesBrutes) {
    const ligne = brute.trim();
    // Lignes sans parole : vides, en-tête WebVTT, numéros SRT, séparateurs, adresse seule (le lien de l'enregistrement).
    if (!ligne || ligne === 'WEBVTT' || /^\d+$/.test(ligne) || /^-{3,}$/.test(ligne) || /^https?:\/\/\S+$/.test(ligne)) continue;
    const vtt = ligne.match(REPERE_VTT);
    if (vtt) {
      heureEnAttente = secondes(vtt[1]);
      continue;
    }
    if (heureEnAttente != null) {
      // La ligne qui suit un repère WebVTT ou SRT : une voix, ou « Nom : texte », ou du texte.
      const voix = ligne.match(VOIX_VTT) || ligne.match(QUI);
      if (voix) ouvrir(heureEnAttente, voix[1], voix[2].replace(/<\/v>$/, '').trim());
      else ouvrir(heureEnAttente, null, ligne);
      heureEnAttente = null;
      continue;
    }
    const h = ligne.match(HEURE);
    if (h) {
      const t = secondes(h[1]);
      const reste = h[2].trim();
      const qui = reste.match(QUI);
      if (qui) ouvrir(t, qui[1], qui[2]);
      else if (reste && nomProbable(reste)) ouvrir(t, reste);
      else ouvrir(t, null, reste);
      continue;
    }
    const qui = ligne.match(QUI);
    if (qui && !avecHeures && (!courante || courante.lignes.length)) {
      ouvrir(courante?.t ?? null, qui[1], qui[2]);
      continue;
    }
    if (!courante) ouvrir(null, null);
    courante.lignes.push(ligne);
  }
  return repliques.filter((r) => r.lignes.length).map(({ lignes, ...r }) => ({ ...r, texte: lignes.join(' ') }));
}

/** La durée (dernière heure lue), les personnes qui parlent et la longueur. */
export function resumeTexte(texte) {
  const repliques = lireTranscription(texte);
  const heures = repliques.map((r) => r.t).filter((t) => t != null);
  const qui = [...new Set(repliques.map((r) => r.qui).filter(Boolean))];
  return {
    repliques: repliques.length,
    duree: heures.length ? Math.max(...heures) : null,
    intervenants: qui,
    caracteres: String(texte || '').length,
  };
}

/** « 72 min · 3 personnes · 48 000 signes ». */
export function resumeLisible(texte) {
  const r = resumeTexte(texte);
  return [
    r.duree != null && `${Math.max(1, Math.round(r.duree / 60))} min`,
    r.intervenants.length && `${r.intervenants.length} ${r.intervenants.length > 1 ? 'personnes' : 'personne'}`,
    `${r.caracteres.toLocaleString('fr-FR')} signes`,
  ]
    .filter(Boolean)
    .join(' · ');
}

/** L'adresse de l'enregistrement Fathom écrite dans le texte, s'il y en a une. */
export function lienDansLeTexte(texte) {
  const m = String(texte || '').match(/https:\/\/(?:[\w-]+\.)?fathom\.video\/[^\s)>\]]+/i);
  return m ? m[0] : null;
}

/** Ce qui empêche de ranger ce texte, ou null. */
export function refusTexte(texte) {
  const t = String(texte || '').trim();
  if (t.length < LONGUEUR_MIN) return `Le texte fait moins de ${LONGUEUR_MIN} signes : ce n'est pas une transcription.`;
  if (t.length > LONGUEUR_MAX) return 'Le texte dépasse 600 000 signes : coupez-le ou rangez-le en deux transcriptions.';
  return null;
}

const plat = (texte) => String(texte || '').replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();

/** Les répliques qui contiennent tous les mots cherchés (sans accents ni majuscules). */
export function chercher(repliques, recherche) {
  const mots = plat(recherche).split(/\s+/).filter(Boolean);
  if (!mots.length) return repliques;
  return repliques.filter((r) => {
    const t = plat(`${r.qui || ''} ${r.texte}`);
    return mots.every((m) => t.includes(m));
  });
}

/** Les transcriptions vivantes d'un client, la plus récente d'abord. */
export const transcriptionsDe = (toutes, clientId) =>
  (toutes || []).filter((t) => t.client_id === clientId && !t.supprime_le).sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le));

/** Le titre proposé pour un rendez-vous : « Transcription · R1 · 1 déc. ». */
export function titreParDefaut(rdv, jour) {
  return ['Transcription', rdv?.titre, jour].filter(Boolean).join(' · ').slice(0, 200);
}
