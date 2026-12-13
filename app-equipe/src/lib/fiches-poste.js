// L'audit sur site : une fiche par poste rencontré chez un client signé (Teo, 03/12/2026).
//
// L'audit sur site se fait après la signature, payé, comme phase 1 du projet. Avant de descendre, l'équipe liste
// les postes à voir (pôle, poste, effectif) ; sur place, chaque entretien de 45 minutes remplit la fiche de son
// poste ; après, les problèmes relevés de toutes les fiches font la synthèse de l'audit, pôle par pôle.
//
// Une fiche (table equipe_fiches_poste) : pole, poste, effectif, personne, auditeur, vu_le, statut, et « contenu » :
//   { taches: [{ tache, frequence, duree, volume, outil, jugement }], ressaisies, documents, excel, irritants,
//     problemes: [{ code, texte, temps }], hors_perimetre: [{ id, texte, heures_mois }], sensibles, idees, a_redemander,
//     rangee_le, rangee_par }
// Le code d'un problème se donne à sa création, par pôle et dans l'ordre (ATE-1, ATE-2, COM-1…), puis ne bouge plus.
// Lot 2 du 06/12/2026 (méthode terrain, points 30, 44, 45 et 68) : « excel », le fichier ouvert à côté du logiciel ;
// « hors_perimetre », ce qui sort du périmètre signé avec ses heures perdues par mois (les prochains modules, lus par
// le suivi mensuel avec horsPerimetre) ; « jugement » d'une tâche, 'oui' quand elle demande le jugement d'une personne,
// 'non' quand elle se confie au logiciel ; « rangee_le », l'heure où la fiche a été marquée « Fait » dans l'app.
// L'écran (src/ecrans/SurSite.jsx) et le pont (ranger_fiche_poste, lire_fiches_poste) lisent ce fichier.

export const STATUTS_POSTE = [
  ['a_voir', 'Prévu'],
  ['en_cours', 'En cours'],
  ['faite', 'Fait'],
];
export const DIT_STATUT = Object.fromEntries(STATUTS_POSTE);
export const COLONNES_TACHE = [
  ['tache', 'Tâche'],
  ['frequence', 'Fréquence'],
  ['duree', 'Durée'],
  ['volume', 'Volume'],
  ['outil', 'Outil'],
];
/** Les zones de texte de la fiche : [clé, titre, aide]. Les trois premières avant les problèmes, les trois autres après. */
export const ZONES_AVANT = [
  ['ressaisies', 'Ce qu’il ressaisit', 'Ce qui est tapé deux fois, d’un outil ou d’un papier à l’autre.'],
  ['documents', 'Les documents qu’il manipule', 'Bons, factures, tableurs, cahiers : lesquels, d’où ils viennent, où ils vont.'],
  ['excel', 'Le fichier Excel ouvert à côté', 'Le tableur qu’il garde ouvert à côté du logiciel : lequel, ce qu’il y suit, qui le tient. Il montre où le logiciel ne colle pas au travail.'],
  ['irritants', 'Ce qui l’agace', 'Avec ses mots.'],
];
export const ZONES_APRES = [
  ['sensibles', 'Données sensibles', 'Ce qui ne doit pas sortir ni passer par un agent : salaires, marges, secrets.'],
  ['idees', 'Ses idées', 'Ce qu’il changerait, lui.'],
  ['a_redemander', 'À redemander', 'Un fichier, un exemple, un chiffre à récupérer après l’entretien.'],
];
export const TEXTES = [...ZONES_AVANT, ...ZONES_APRES].map(([cle]) => cle);
const PLAFONDS = { texte: 2000, tache: 160, colonne: 80, probleme: 300, temps: 80, hors: 300 };
/** Une tâche demande-t-elle le jugement d'une personne ? 'oui' : la validation humaine se posera là ; 'non' : le logiciel peut la faire. */
export const JUGEMENTS = [
  ['oui', 'Oui'],
  ['non', 'Non'],
];
export const DIT_JUGEMENT = { oui: 'Demande du jugement', non: 'Se confie au logiciel' };
const lireJugement = (v) => (v === 'oui' || v === 'non' ? v : '');
/** L'heure limite pour ranger dans l'app les fiches d'un jour d'audit : le soir même, 21 h (plan du 03/12/2026). */
export const HEURE_RANGEMENT = 21;
/** « 12 h par mois » → 12 ; « 1,5 » → 1.5 ; rien de lisible → null. */
export function lireHeures(v) {
  if (typeof v === 'number') return Number.isFinite(v) && v >= 0 && v < 1000 ? v : null;
  const m = /\d+(?:[.,]\d+)?/.exec(chaine(v));
  const n = m ? Number(m[0].replace(',', '.')) : NaN;
  return Number.isFinite(n) && n >= 0 && n < 1000 ? n : null;
}
const nouvelId = () => (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `h-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);

const chaine = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
export const plat = (texte) => chaine(texte).replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
const plein = (v) => chaine(v).trim() !== '';
export const titrePoste = (f) => (plein(f.poste) ? f.poste.trim() : 'Poste à nommer');
export const nomPole = (f) => (plein(f.pole) ? f.pole.trim() : 'Sans pôle');

/** Le contenu d'une fiche, toujours complet : les listes sont des listes, les textes des textes. */
export function lireContenu(contenu) {
  const c = contenu && typeof contenu === 'object' && !Array.isArray(contenu) ? contenu : {};
  const liste = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === 'object' && !Array.isArray(x)) : []);
  const sortie = {
    taches: liste(c.taches).map((t) => ({ ...Object.fromEntries(COLONNES_TACHE.map(([cle]) => [cle, chaine(t[cle])])), jugement: lireJugement(t.jugement) })),
    problemes: liste(c.problemes).map((p) => ({ code: chaine(p.code), texte: chaine(p.texte), temps: chaine(p.temps) })),
    hors_perimetre: liste(c.hors_perimetre).map((h, i) => ({ id: chaine(h.id) || `h${i + 1}`, texte: chaine(h.texte), heures_mois: lireHeures(h.heures_mois) })),
    rangee_le: chaine(c.rangee_le),
    rangee_par: chaine(c.rangee_par),
  };
  for (const cle of TEXTES) sortie[cle] = chaine(c[cle]);
  return sortie;
}
/** Vrai dès qu'une chose est notée dans la fiche. */
export function estEntame(contenu) {
  const c = lireContenu(contenu);
  return TEXTES.some((cle) => plein(c[cle])) || c.taches.some((t) => plein(t.tache)) || c.problemes.some((p) => plein(p.texte)) || c.hors_perimetre.some((h) => plein(h.texte));
}
/** Les problèmes vraiment écrits d'une fiche (une ligne ajoutée puis laissée vide ne compte pas). */
export const problemesEcrits = (contenu) => lireContenu(contenu).problemes.filter((p) => plein(p.texte));
/** Ce qui sort du périmètre signé, vraiment écrit. */
export const horsEcrits = (contenu) => lireContenu(contenu).hors_perimetre.filter((h) => plein(h.texte));

// ——— lot 2 : hors du périmètre signé (point 44), l'heure de rangement (point 68) ———
/**
 * Hors du périmètre signé, toutes les fiches du client : les prochains modules à vendre, lus par le suivi mensuel (lot 4).
 * Le contrat entre lots : [{ id, fiche_id, poste, texte, heures_mois, source }], le plus de temps perdu d'abord.
 * `dossier` vient de dossiers(etat) (parcours.js) ; seul `dossier.fichesPoste` est lu.
 */
export function horsPerimetre(client, dossier) {
  const fiches = (dossier?.fichesPoste || []).filter((f) => !f.supprime_le && (!client?.id || !f.client_id || f.client_id === client.id));
  return enOrdre(fiches)
    .flatMap((f) => horsEcrits(f.contenu).map((h) => ({
      id: h.id,
      fiche_id: f.id,
      poste: titrePoste(f),
      texte: h.texte.trim(),
      heures_mois: h.heures_mois,
      source: `Audit sur site, fiche « ${titrePoste(f)} »${f.vu_le ? ` du ${f.vu_le.split('-').reverse().join('/')}` : ''}`,
    })))
    .sort((a, b) => (b.heures_mois ?? -1) - (a.heures_mois ?? -1));
}
/** Le total des heures perdues par mois hors du périmètre (null si aucune n'est chiffrée). */
export function heuresHorsPerimetre(liste) {
  const chiffrees = liste.filter((h) => h.heures_mois != null);
  return chiffrees.length ? chiffrees.reduce((n, h) => n + h.heures_mois, 0) : null;
}
/** Le contenu d'une fiche qu'on marque « Fait » : l'heure de rangement se pose la première fois, puis ne bouge plus. */
export function marquerRangee(contenu, par, maintenant = new Date()) {
  const c = lireContenu(contenu);
  if (plein(c.rangee_le)) return c;
  return { ...c, rangee_le: maintenant.toISOString(), rangee_par: chaine(par).trim() };
}
const deuxChiffres = (n) => String(n).padStart(2, '0');
const jourLocal = (d) => `${d.getFullYear()}-${deuxChiffres(d.getMonth() + 1)}-${deuxChiffres(d.getDate())}`;
/** Quand la fiche a été rangée : { le: 'AAAA-MM-JJ', heure: '21 h 40', tard: bool } (tard : après 21 h le jour de l'entretien), ou null. */
export function rangement(f) {
  const c = lireContenu(f?.contenu);
  const d = plein(c.rangee_le) ? new Date(c.rangee_le) : null;
  if (!d || Number.isNaN(d.getTime())) return null;
  const le = jourLocal(d);
  const heure = `${d.getHours()} h ${deuxChiffres(d.getMinutes())}`.replace(/ h 00$/, ' h');
  const jourVu = f.vu_le || le;
  const tard = le > jourVu || (le === jourVu && d.getHours() >= HEURE_RANGEMENT);
  return { le, heure, tard, par: c.rangee_par };
}
/** « Rangée le 12/12 à 19 h 40 », « Rangée le 13/12 à 8 h, après 21 h », ou « Pas encore rangée ». */
export function direRangement(f) {
  const r = rangement(f);
  if (!r) return f?.statut === 'faite' ? 'Rangée, heure non notée' : 'Pas encore rangée';
  return `Rangée le ${r.le.split('-').reverse().slice(0, 2).join('/')} à ${r.heure}${r.par ? ` par ${r.par}` : ''}${r.tard ? ', après 21 h' : ''}`;
}
/**
 * Les jours d'audit déjà passés 21 h sans aucune fiche rangée ce jour-là. `jours` : les clés de jour sur place de la mission.
 * Une fiche compte pour un jour si elle a été rangée ce jour-là, ou, sans heure notée, si elle est faite et vue ce jour-là.
 */
export function joursSansFiche(jours, fiches, maintenant = new Date()) {
  const vivantes = (fiches || []).filter((f) => !f.supprime_le);
  const passe = (jour) => {
    const limite = new Date(`${jour}T${deuxChiffres(HEURE_RANGEMENT)}:00:00`);
    return maintenant >= limite;
  };
  return (jours || []).filter(Boolean).filter(passe).filter((jour) => !vivantes.some((f) => {
    const r = rangement(f);
    return r ? r.le === jour : f.statut === 'faite' && f.vu_le === jour;
  }));
}

// ——— les codes des problèmes : un préfixe par pôle, un numéro qui suit ———
const MOTS_VIDES = new Set(['de', 'des', 'du', 'la', 'le', 'les', 'et', 'l', 'd', 'en', 'au', 'aux', 'pole', 'service']);
const lireCode = (code) => {
  const m = /^([A-Z]{2,4}\d?)-(\d{1,3})$/.exec(chaine(code).trim());
  return m ? { prefixe: m[1], n: Number(m[2]) } : null;
};
/** Les préfixes possibles d'un pôle, du plus naturel au moins naturel : « Atelier » → ATE, ATL… */
function prefixes(pole) {
  const mots = plat(pole).toUpperCase().split(/[^A-Z]+/).filter((m) => m.length > 1 && !MOTS_VIDES.has(m.toLowerCase()));
  const premier = mots[0] || 'GEN';
  const consonnes = premier.slice(1).replace(/[AEIOUY]/g, '');
  const sortie = [premier.slice(0, 3), premier[0] + consonnes.slice(0, 2), mots[1] ? premier[0] + mots[1].slice(0, 2) : ''];
  const base = premier.slice(0, 3);
  for (let i = 2; i <= 9; i += 1) sortie.push(`${base}${i}`);
  return [...new Set(sortie.filter((p) => p.length >= 2))];
}
/**
 * Le code du prochain problème d'un pôle, d'après toutes les fiches du client (la fiche en cours d'écriture comprise).
 * Un pôle garde le préfixe de ses premiers problèmes ; un pôle neuf prend le premier préfixe libre.
 */
export function codeSuivant(fiches, pole) {
  const cle = plat(pole);
  const codes = [];
  for (const f of fiches) {
    for (const p of lireContenu(f.contenu).problemes) {
      const lu = lireCode(p.code);
      if (lu) codes.push({ ...lu, pole: plat(f.pole) });
    }
  }
  let prefixe = codes.find((c) => c.pole === cle)?.prefixe;
  if (!prefixe) {
    const pris = new Set(codes.filter((c) => c.pole !== cle).map((c) => c.prefixe));
    prefixe = prefixes(pole).find((p) => !pris.has(p)) || 'GEN';
  }
  const n = codes.filter((c) => c.prefixe === prefixe).reduce((max, c) => Math.max(max, c.n), 0) + 1;
  return `${prefixe}-${n}`;
}
const rangCode = (code) => lireCode(code)?.n ?? 999;

// ——— l'ordre de l'écran : les pôles dans l'ordre où l'équipe les a listés, les postes de même ———
const parCreation = (a, b) => new Date(a.cree_le || 0) - new Date(b.cree_le || 0);
/** [{ pole, fiches }] : un groupe par pôle, « Sans pôle » en dernier. */
export function parPole(fiches) {
  const groupes = new Map();
  for (const f of [...fiches].sort(parCreation)) {
    const cle = plein(f.pole) ? plat(f.pole) : '';
    if (!groupes.has(cle)) groupes.set(cle, { pole: nomPole(f), fiches: [] });
    groupes.get(cle).fiches.push(f);
  }
  const sans = groupes.get('');
  groupes.delete('');
  return [...groupes.values(), ...(sans ? [sans] : [])];
}
export const enOrdre = (fiches) => parPole(fiches).flatMap((g) => g.fiches);

/** Où en est l'audit : entretiens (un par fiche), faits, en cours, prévus, personnes à rencontrer, problèmes relevés. */
export function avancement(fiches) {
  const compte = (statut) => fiches.filter((f) => f.statut === statut).length;
  return {
    postes: fiches.length,
    faites: compte('faite'),
    enCours: compte('en_cours'),
    aVoir: compte('a_voir'),
    personnes: fiches.reduce((n, f) => n + (Number(f.effectif) || 0), 0),
    problemes: fiches.reduce((n, f) => n + problemesEcrits(f.contenu).length, 0),
  };
}
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
/** « 19 entretiens · 7 faits · 4 en cours · 12 problèmes relevés » */
export function resume(fiches) {
  const ou = avancement(fiches);
  return [
    pluriel(ou.postes, 'entretien', 'entretiens'),
    ou.faites ? pluriel(ou.faites, 'fait', 'faits') : 'aucun fait',
    ou.enCours ? `${ou.enCours} en cours` : null,
    ou.problemes ? pluriel(ou.problemes, 'problème relevé', 'problèmes relevés') : null,
  ].filter(Boolean).join(' · ');
}

/** Tous les problèmes relevés, pôle par pôle puis dans l'ordre des codes : la matière de la synthèse. */
export function tousLesProblemes(fiches) {
  return parPole(fiches).flatMap((g) =>
    g.fiches
      .flatMap((f) => problemesEcrits(f.contenu).map((p) => ({ ...p, pole: g.pole, poste: titrePoste(f), fiche_id: f.id })))
      .sort((a, b) => rangCode(a.code) - rangCode(b.code)),
  );
}

// ——— en texte, pour coller ailleurs (compte rendu d'audit, message à l'équipe) ———
const ligneDe = (f) => [titrePoste(f), f.effectif ? `${f.effectif} pers.` : null, DIT_STATUT[f.statut]?.toLowerCase()].filter(Boolean).join(' · ');
/** Une fiche poste en texte, rubrique par rubrique ; ce qui est vide ne s'écrit pas. */
export function texteFiche(f, client) {
  const c = lireContenu(f.contenu);
  const sortie = [`${client ? `${client.nom} · ` : ''}${nomPole(f)} · ${titrePoste(f)}`];
  const qui = [f.personne && `Rencontré : ${f.personne}`, f.auditeur && `Auditeur : ${f.auditeur}`, f.vu_le && `Le ${f.vu_le.split('-').reverse().join('/')}`, f.effectif && `${f.effectif} pers. à ce poste`].filter(Boolean);
  if (qui.length) sortie.push(qui.join(' · '));
  const taches = c.taches.filter((t) => plein(t.tache));
  if (taches.length) {
    sortie.push('', 'Tâches');
    for (const t of taches) sortie.push(`- ${[t.tache, t.frequence, t.duree, t.volume, t.outil, t.jugement ? DIT_JUGEMENT[t.jugement].toLowerCase() : ''].map((x) => x.trim()).filter(Boolean).join(' · ')}`);
  }
  const zone = ([cle, titre]) => plein(c[cle]) && sortie.push('', titre.replace(/’/g, "'"), c[cle].trim());
  ZONES_AVANT.forEach(zone);
  const problemes = c.problemes.filter((p) => plein(p.texte));
  if (problemes.length) {
    sortie.push('', 'Problèmes');
    for (const p of problemes) sortie.push(`- ${p.code ? `${p.code} · ` : ''}${p.texte.trim()}${plein(p.temps) ? ` (${p.temps.trim()})` : ''}`);
  }
  const hors = c.hors_perimetre.filter((h) => plein(h.texte));
  if (hors.length) {
    sortie.push('', 'Hors du périmètre signé');
    for (const h of hors) sortie.push(`- ${h.texte.trim()}${h.heures_mois != null ? ` (${String(h.heures_mois).replace('.', ',')} h par mois)` : ''}`);
  }
  ZONES_APRES.forEach(zone);
  return sortie.join('\n');
}
/** La synthèse de l'audit : pôle par pôle, les postes vus puis les problèmes relevés. */
export function texteSynthese(fiches, client) {
  const sortie = [`Audit sur site${client ? ` · ${client.nom}` : ''}`, resume(fiches)];
  for (const g of parPole(fiches)) {
    sortie.push('', g.pole.toUpperCase());
    for (const f of g.fiches) sortie.push(`  ${ligneDe(f)}`);
    const problemes = tousLesProblemes(g.fiches);
    for (const p of problemes) sortie.push(`  - ${p.code ? `${p.code} · ` : ''}${p.texte.trim()}${plein(p.temps) ? ` (${p.temps.trim()})` : ''} [${p.poste}]`);
  }
  return sortie.join('\n');
}

// ——— ce que Claude ajoute à une fiche (ranger_fiche_poste) : il complète, il ne réécrit pas ———
/**
 * Ajoute au contenu d'une fiche ce que Claude apporte. Rend { contenu, ajouts } ou { code, refus }.
 * Un texte déjà écrit ne se remplace pas : Claude le redonne mot pour mot suivi de son ajout, ou ne le donne pas.
 * Les tâches et les problèmes s'ajoutent à la suite, sans doublon ; chaque problème reçoit son code ici.
 */
export function completerContenu(actuel, brut, { fiches, pole }) {
  const c = lireContenu(actuel);
  const ajouts = [];
  for (const cle of TEXTES) {
    if (brut[cle] == null) continue;
    if (typeof brut[cle] !== 'string') return { code: cle, refus: `« ${cle} » est un texte.` };
    const neuf = brut[cle].trim();
    if (!neuf) continue;
    if (neuf.length > PLAFONDS.texte) return { code: 'trop_long', refus: `« ${cle} » dépasse ${PLAFONDS.texte} caractères.` };
    const ancien = c[cle].trim();
    if (plat(neuf) === plat(ancien)) continue;
    if (ancien && !plat(neuf).startsWith(plat(ancien))) {
      return { code: 'deja_note', refus: `« ${cle} » est déjà rempli dans la fiche. Il ne se réécrit pas : redonnez-le mot pour mot suivi de votre ajout, ou ne le donnez pas. Lisez-le avec lire_fiches_poste.` };
    }
    c[cle] = neuf;
    ajouts.push(cle);
  }
  if (brut.taches != null) {
    if (!Array.isArray(brut.taches)) return { code: 'taches', refus: '« taches » est une liste : [{ tache, frequence, duree, volume, outil, jugement }, …].' };
    for (const [i, t] of brut.taches.entries()) {
      if (!t || typeof t !== 'object' || Array.isArray(t) || !plein(t.tache)) return { code: 'taches', refus: `Tâche ${i + 1} : elle s'écrit { tache, frequence, duree, volume, outil, jugement }, et « tache » ne peut pas être vide.` };
      const ligne = Object.fromEntries(COLONNES_TACHE.map(([cle]) => [cle, chaine(t[cle]).replace(/\s+/g, ' ').trim()]));
      const trop = COLONNES_TACHE.find(([cle]) => ligne[cle].length > (cle === 'tache' ? PLAFONDS.tache : PLAFONDS.colonne));
      if (trop) return { code: 'trop_long', refus: `Tâche ${i + 1} : « ${trop[0]} » est trop long. Une ligne courte par tâche.` };
      if (t.jugement != null && t.jugement !== '' && !lireJugement(t.jugement)) return { code: 'jugement', refus: `Tâche ${i + 1} : « jugement » vaut 'oui' (elle demande le jugement d'une personne) ou 'non' (elle se confie au logiciel), ou s'omet si on ne sait pas.` };
      ligne.jugement = lireJugement(t.jugement);
      const deja = c.taches.find((x) => plat(x.tache) === plat(ligne.tache));
      if (deja) {
        // Une tâche déjà notée reçoit seulement le jugement qui lui manquait ; le reste ne se réécrit pas.
        if (ligne.jugement && !deja.jugement) { deja.jugement = ligne.jugement; ajouts.push('jugement'); }
        continue;
      }
      c.taches.push(ligne);
      ajouts.push('tache');
    }
  }
  if (brut.hors_perimetre != null) {
    if (!Array.isArray(brut.hors_perimetre)) return { code: 'hors_perimetre', refus: '« hors_perimetre » est une liste : [{ texte, heures_mois }, …].' };
    for (const [i, h] of brut.hors_perimetre.entries()) {
      if (!h || typeof h !== 'object' || Array.isArray(h) || !plein(h.texte)) return { code: 'hors_perimetre', refus: `Hors périmètre ${i + 1} : il s'écrit { texte, heures_mois }, et « texte » ne peut pas être vide.` };
      const texte = chaine(h.texte).replace(/\s+/g, ' ').trim();
      if (texte.length > PLAFONDS.hors) return { code: 'trop_long', refus: `Hors périmètre ${i + 1} : trop long. Une phrase : ce qu'on a vu qui sort du périmètre signé.` };
      const heures = h.heures_mois == null || h.heures_mois === '' ? null : lireHeures(h.heures_mois);
      if (h.heures_mois != null && h.heures_mois !== '' && heures == null) return { code: 'heures_mois', refus: `Hors périmètre ${i + 1} : « heures_mois » est un nombre d'heures perdues par mois (par exemple 6), ou s'omet si personne ne l'a dit.` };
      if (c.hors_perimetre.some((x) => plat(x.texte) === plat(texte))) continue;
      c.hors_perimetre.push({ id: nouvelId(), texte, heures_mois: heures });
      ajouts.push('hors_perimetre');
    }
  }
  if (brut.problemes != null) {
    if (!Array.isArray(brut.problemes)) return { code: 'problemes', refus: '« problemes » est une liste : [{ texte, temps }, …]. Les codes sont donnés par l\'app.' };
    if (brut.problemes.length && !plein(pole)) return { code: 'pole', refus: 'Un problème prend son code du pôle : donnez d\'abord le pôle de la fiche.' };
    for (const [i, p] of brut.problemes.entries()) {
      if (!p || typeof p !== 'object' || Array.isArray(p) || !plein(p.texte)) return { code: 'problemes', refus: `Problème ${i + 1} : il s'écrit { texte, temps }, et « texte » ne peut pas être vide.` };
      const texte = chaine(p.texte).replace(/\s+/g, ' ').trim();
      const temps = chaine(p.temps).replace(/\s+/g, ' ').trim();
      if (texte.length > PLAFONDS.probleme || temps.length > PLAFONDS.temps) return { code: 'trop_long', refus: `Problème ${i + 1} : trop long. Une phrase pour le problème, quelques mots pour le temps perdu (« 6 h par mois »).` };
      if (c.problemes.some((x) => plat(x.texte) === plat(texte))) continue;
      // Le code se calcule sur toutes les fiches du client, celle-ci avec ce qu'on vient d'y ajouter.
      const code = codeSuivant([...fiches, { pole, contenu: c }], pole);
      c.problemes.push({ code, texte, temps });
      ajouts.push(code);
    }
  }
  return { contenu: c, ajouts };
}
