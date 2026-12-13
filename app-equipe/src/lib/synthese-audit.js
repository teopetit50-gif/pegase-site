// La synthèse et le plan d'un audit sur site : l'étape 9 du parcours, de J+1 à J+5 après l'audit (base/019).
// Le plan « Omega : grandir et auditer sur site » (03/12/2026), validé dans l'app par Teo le 05/12/2026 :
//   J+1 mise en commun : tous les problèmes des fiches, les doublons fusionnés, les trous dans « à redemander » ;
//       les problèmes du R1 (P1, P2…) reliés à ceux de l'audit, pour que le client retrouve le fil.
//   J+2 chiffrage : durée d'une fois × nombre de fois par mois = heures par mois ; un chiffre absent reste vide.
//       Les circuits (vente, achats, atelier, compta) : chaque étape, son outil, où l'on retape, les problèmes posés dessus.
//   J+3 réponses : deux ou trois par problème ; l'équipe en retient une, dans l'app.
//   J+5 plan : des lots dans l'ordre (le lot 1 rapporte vite pour peu d'effort), dates, qui côté client, qui chez nous ;
//       les volumes relevés aident Teo à fixer le prix à la pièce (il le décide seul, au cas par cas).
//   Le document client (compte rendu d'audit et plan) : Claude l'écrit, Teo le valide, une personne l'envoie et le note.
// En heures toujours ; en euros seulement si le client a donné le coût d'une heure (au lancement).
// Ce que le client lit ne sépare jamais ce qui existe de ce qui se construit : « type » reste interne.
// L'écran (src/ecrans/SyntheseAudit.jsx), le pont (ranger_synthese_audit, lire_synthese_audit) et le parcours lisent ce fichier.
import { lireFiche } from './audit.js';
import { jourCourt } from './dates.js';
import { lireNumero } from './reponses.js';
import { nomPole, parPole, problemesEcrits, titrePoste } from './fiches-poste.js';

export const EFFORTS = [
  ['faible', 'Peu d’effort'],
  ['moyen', 'Effort moyen'],
  ['fort', 'Gros effort'],
];
/** Interne : d'où vient la réponse. Ne s'écrit jamais au client (« ce que vous recevez », sans distinguer). */
export const TYPES = [
  ['omega', 'Le logiciel Omega'],
  ['pack', 'Un pack d’automatisation'],
  ['sur_mesure', 'Sur mesure'],
];
export const DIT_EFFORT = Object.fromEntries(EFFORTS);
export const DIT_TYPE = Object.fromEntries(TYPES);
export const LETTRES = ['A', 'B', 'C'];

/** Les cinq vues de l'étape, dans l'ordre des jours (les clés servent aussi d'adresse dans l'onglet Sur site). */
export const VUES_SYNTHESE = [
  { cle: 'mise-en-commun', titre: 'Problèmes et chiffrage', jour: 'J+1 et J+2', icone: 'target-outline' },
  { cle: 'circuits', titre: 'Circuits', jour: 'J+2', icone: 'transfer-horizontal-outline' },
  { cle: 'reponses-audit', titre: 'Réponses', jour: 'J+3', icone: 'lightbulb-bold' },
  { cle: 'plan', titre: 'Plan de mise en place', jour: 'J+5', icone: 'calendar-mark-outline' },
  { cle: 'document', titre: 'Compte rendu et plan', jour: 'à valider', icone: 'document-text-outline' },
];
export const CLES_SYNTHESE = VUES_SYNTHESE.map((v) => v.cle);

// Ces tournures séparent ce qui existe de ce qui se construit : elles ne s'écrivent pas au client.
const SEPARE = [
  /exist(e|ent) d[ée]j[àa]/i, /d[ée]j[àa] (disponible|pr[êe]t|en place dans omega|dans omega)/i, /reste[nt]? [àa] (construire|d[ée]velopper)/i,
  /[àa] d[ée]velopper/i, /pas encore (disponible|d[ée]velopp[ée])/i, /en cours de d[ée]veloppement/i, /\bstandard\b.{0,30}\bsur[- ]mesure\b/i,
];

const chaine = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
const plein = (v) => chaine(v).trim() !== '';
const texte = (v, max) => (plein(v) ? chaine(v).trim().slice(0, max) : null);
const liste = (v) => (Array.isArray(v) ? v : []);
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const nombre = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : typeof v === 'string' && v.trim() && Number.isFinite(Number(v.replace(',', '.'))) ? Number(v.replace(',', '.')) : null);
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const plat = (t) => chaine(t).replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
const slug = (t) => plat(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'point';
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const estDate = (v) => typeof v === 'string' && DATE.test(v) && !Number.isNaN(new Date(`${v}T12:00:00`).getTime());
export const lireCodeAudit = (v) => {
  const m = /^\s*([A-Za-z]{2,4})\s*-\s*(\d{1,3})\s*$/.exec(chaine(v));
  return m ? `${m[1].toUpperCase()}-${Number(m[2])}` : null;
};
const enUnMot = (codes) => (codes.length > 6 ? `${codes.slice(0, 6).join(', ')} et ${codes.length - 6} autres` : codes.join(', '));

// ——— lire ———
/** La synthèse d'un client : la dernière qui n'est pas à la corbeille. */
export function syntheseDuClient(syntheses, clientId) {
  return (
    liste(syntheses)
      .filter((s) => s.client_id === clientId && !s.supprime_le)
      .sort((a, b) => new Date(b.cree_le || 0) - new Date(a.cree_le || 0))[0] || null
  );
}

/** La ligne de la base, propre : des listes et des objets toujours présents, des réponses lettrées. */
export function lireSynthese(s) {
  if (!s) return null;
  const problemes = liste(s.problemes).map((p) => ({
    code: lireCodeAudit(p.code) || chaine(p.code),
    fusionnes: liste(p.fusionnes).map(lireCodeAudit).filter(Boolean),
    titre: chaine(p.titre),
    pole: chaine(p.pole),
    r1: lireNumero(p.r1),
    minutes: nombre(p.minutes),
    fois_mois: nombre(p.fois_mois),
    source: chaine(p.source),
    reponses: liste(p.reponses).map((r, i) => ({ lettre: LETTRES[i], titre: chaine(r.titre), recoit: chaine(r.recoit), effort: DIT_EFFORT[r.effort] ? r.effort : null, type: DIT_TYPE[r.type] ? r.type : null })),
  }));
  return {
    ...s,
    problemes,
    a_redemander: liste(s.a_redemander).map((x) => ({ id: chaine(x.id), quoi: chaine(x.quoi), a_qui: chaine(x.a_qui), code: lireCodeAudit(x.code) })),
    circuits: liste(s.circuits).map((c) => ({
      nom: chaine(c.nom),
      etapes: liste(c.etapes).map((e) => ({ etape: chaine(e.etape), qui: chaine(e.qui), outil: chaine(e.outil), ressaisie: e.ressaisie === true, problemes: liste(e.problemes).map(lireCodeAudit).filter(Boolean) })),
    })),
    lots: liste(s.lots).map((l, i) => ({
      numero: i + 1, nom: chaine(l.nom), problemes: liste(l.problemes).map(lireCodeAudit).filter(Boolean), debut: estDate(l.debut) ? l.debut : null, fin: estDate(l.fin) ? l.fin : null,
      qui_client: chaine(l.qui_client), qui_omega: chaine(l.qui_omega), livre: chaine(l.livre), charge_jours: nombre(l.charge_jours),
    })),
    volumes: liste(s.volumes).map((v) => ({ quoi: chaine(v.quoi), par_mois: nombre(v.par_mois), source: chaine(v.source) })),
    document: chaine(s.document),
    cout_horaire: nombre(s.cout_horaire),
    choix: objet(s.choix),
    recus: objet(s.recus),
  };
}

/** Tous les problèmes notés dans les fiches, par code : la matière de la mise en commun. */
export function codesDesFiches(fiches) {
  const m = new Map();
  for (const g of parPole(fiches)) {
    for (const f of g.fiches) {
      for (const p of problemesEcrits(f.contenu)) {
        const code = lireCodeAudit(p.code);
        if (code && !m.has(code)) m.set(code, { code, texte: chaine(p.texte).trim(), temps: chaine(p.temps).trim(), pole: g.pole, poste: titrePoste(f), fiche_id: f.id });
      }
    }
  }
  return m;
}

/** Les codes qu'un problème de la synthèse couvre : le sien, puis ceux qu'on a fusionnés dedans. */
export const codesDe = (p) => [p.code, ...p.fusionnes];

// ——— chiffrer ———
/** Heures perdues par mois : la durée d'une fois (minutes) × le nombre de fois par mois. Rien si un chiffre manque. */
export const heuresMois = (p) => (p.minutes > 0 && p.fois_mois > 0 ? (p.minutes * p.fois_mois) / 60 : null);
/** Le coût d'une année, si le client a donné le coût d'une heure. */
export const eurosAn = (heures, cout) => (heures != null && cout > 0 ? heures * 12 * cout : null);
export const heuresLisibles = (h) => (h == null ? '—' : `${h >= 10 ? Math.round(h) : Math.round(h * 2) / 2} h`.replace('.', ','));
export const eurosLisibles = (e) => (e == null ? null : `${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(e / 10) * 10)} €`);

/** Le chiffrage d'ensemble : chaque problème avec ses heures, le total connu, et les plus coûteux en tête. */
export function chiffrage(s) {
  const lignes = s.problemes.map((p) => ({ ...p, heures: heuresMois(p) })).map((p) => ({ ...p, euros: eurosAn(p.heures, s.cout_horaire) }));
  const chiffres = lignes.filter((p) => p.heures != null).sort((a, b) => b.heures - a.heures);
  const total = chiffres.reduce((n, p) => n + p.heures, 0);
  let cumul = 0;
  const tete = [];
  for (const p of chiffres) {
    if (tete.length >= 5 || (tete.length >= 3 && cumul >= total * 0.8)) break;
    cumul += p.heures;
    tete.push(p);
  }
  return {
    lignes, total, euros: eurosAn(total, s.cout_horaire), sans: lignes.filter((p) => p.heures == null).map((p) => p.code),
    tete, part: total ? Math.round((cumul / total) * 100) : 0,
  };
}

/** La réponse que l'équipe a retenue pour un problème, ou rien. */
export function retenueDe(s, code) {
  const c = objet(s.choix[code]);
  const p = s.problemes.find((x) => x.code === code);
  return (c.reponse && p?.reponses.find((r) => r.lettre === c.reponse)) || null;
}

/** Ce qu'un lot fait gagner : les heures par mois de ses problèmes (celles qu'on connaît). */
export function gainLot(s, lot) {
  const h = lot.problemes.map((code) => s.problemes.find((p) => p.code === code)).filter(Boolean).map(heuresMois).filter((x) => x != null);
  const heures = h.reduce((n, x) => n + x, 0);
  return { heures: h.length ? heures : null, euros: h.length ? eurosAn(heures, s.cout_horaire) : null };
}

/** Le gain rapide : un problème qui coûte (plus que la moyenne) et dont la réponse retenue demande peu d'effort. */
export function gainRapide(s, p) {
  const r = retenueDe(s, p.code);
  if (r?.effort !== 'faible') return false;
  const ch = chiffrage(s).lignes.filter((x) => x.heures != null);
  const moyenne = ch.length ? ch.reduce((n, x) => n + x.heures, 0) / ch.length : 0;
  return (heuresMois(p) ?? 0) >= moyenne;
}

// ——— le document client : le compte rendu d'audit et le plan, en cartes « ## Titre » ———
export function cartesDocument(texteDoc) {
  return lireFiche(texteDoc || '', { lecture: true }).map((c) => ({ ...c, interne: /^(a regler|interne)/.test(plat(c.titre)) }));
}
/** Ce que le client lit : le document sans la carte interne. */
export function texteClientDocument(texteDoc) {
  return cartesDocument(texteDoc)
    .filter((c) => !c.interne)
    .map((c) => `## ${c.titre}\n\n${c.brut}`)
    .join('\n\n');
}
/** Les tournures qui séparent l'existant du sur-mesure, trouvées dans le texte client. */
export function tournuresQuiSeparent(texteDoc) {
  const t = texteClientDocument(texteDoc);
  return SEPARE.map((motif) => motif.exec(t)?.[0]).filter(Boolean);
}

// ——— où en est l'étape ———
/**
 * L'avancement, vue par vue, et la prochaine chose à faire (le parcours l'affiche).
 * r1 : les problèmes du compte rendu du R1 ([{ numero, probleme }]), pour les relier.
 */
export function etatSynthese(s, { fiches = [], r1 = [] } = {}) {
  const duTerrain = codesDesFiches(fiches);
  if (!s) {
    return { existe: false, prochaine: duTerrain.size ? `Faire la synthèse : ${pluriel(duTerrain.size, 'problème relevé', 'problèmes relevés')}` : 'Écrire la synthèse et le plan' };
  }
  const couverts = new Set(s.problemes.flatMap(codesDe));
  const manquants = [...duTerrain.keys()].filter((c) => !couverts.has(c));
  const ch = chiffrage(s);
  const proposes = s.problemes.filter((p) => p.reponses.length);
  const retenus = s.problemes.filter((p) => retenueDe(s, p.code));
  const dansUnLot = new Set(s.lots.flatMap((l) => l.problemes));
  const horsLot = retenus.map((p) => p.code).filter((c) => !dansUnLot.has(c));
  const recus = s.a_redemander.filter((x) => s.recus[x.id]).length;
  const r1Relies = new Set(s.problemes.map((p) => p.r1).filter(Boolean));
  const etat = {
    existe: true,
    miseEnCommun: { problemes: s.problemes.length, fusionnes: s.problemes.reduce((n, p) => n + p.fusionnes.length, 0), manquants, total: duTerrain.size },
    redemander: { total: s.a_redemander.length, recus },
    r1: { total: r1.length, relies: r1.filter((p) => r1Relies.has(p.numero)).length, seuls: r1.filter((p) => !r1Relies.has(p.numero)).map((p) => p.numero) },
    chiffrage: { chiffres: s.problemes.length - ch.sans.length, sans: ch.sans, total: ch.total, euros: ch.euros },
    circuits: s.circuits.length,
    reponses: { proposes: proposes.length, retenus: retenus.length, total: s.problemes.length },
    plan: { lots: s.lots.length, horsLot },
    document: { ecrit: plein(s.document), validee: Boolean(s.validee_le), envoyee: Boolean(s.envoyee_le) },
  };
  etat.prochaine = s.envoyee_le
    ? 'Présenter le plan au client'
    : manquants.length
      ? `Mise en commun : ${pluriel(manquants.length, 'problème à reprendre', 'problèmes à reprendre')}`
      : !s.problemes.length
        ? 'Faire la mise en commun'
        : ch.sans.length
          ? `Chiffrer ${pluriel(ch.sans.length, 'problème', 'problèmes')}`
          : proposes.length < s.problemes.length
            ? 'Faire proposer les réponses'
            : retenus.length < s.problemes.length
              ? `Choisir les réponses : ${s.problemes.length - retenus.length} sur ${s.problemes.length}`
              : !s.lots.length || horsLot.length
                ? 'Écrire le plan de mise en place'
                : !plein(s.document)
                  ? 'Écrire le compte rendu d’audit et le plan'
                  : !s.validee_le
                    ? 'Valider le compte rendu d’audit et le plan'
                    : 'Envoyer le compte rendu d’audit et le plan';
  return etat;
}

// ——— le contrôle avant « Valider » : il alerte, il ne bloque pas ———
/** [{ cle, titre, detail, etat: 'ok' | 'alerte' | 'info' }] et le nombre d'alertes. */
export function controleSynthese(s, { fiches = [], r1 = [] } = {}) {
  const e = etatSynthese(s, { fiches, r1 });
  const points = [];
  const point = (cle, titre, alerte, detailAlerte, detailOk, info = false) => points.push({ cle, titre, etat: alerte ? (info ? 'info' : 'alerte') : 'ok', detail: alerte ? detailAlerte : detailOk });
  const pasFaites = fiches.filter((f) => f.statut !== 'faite');
  point('fiches', 'Les fiches poste sont faites', pasFaites.length > 0, `${pluriel(pasFaites.length, 'fiche n’est pas marquée', 'fiches ne sont pas marquées')} « Fait » : ${enUnMot(pasFaites.map((f) => `${nomPole(f)} · ${titrePoste(f)}`))}.`, `Les ${fiches.length} fiches sont faites.`);
  point('repris', 'Chaque problème des fiches est repris', e.miseEnCommun.manquants.length > 0, `Pas repris ni fusionnés : ${enUnMot(e.miseEnCommun.manquants)}.`, `${pluriel(e.miseEnCommun.total, 'problème relevé', 'problèmes relevés')}, ${pluriel(e.miseEnCommun.problemes, 'gardé', 'gardés')} après fusion.`);
  if (r1.length) point('r1', 'Les problèmes du R1 sont reliés', e.r1.seuls.length > 0, `Reliés à aucun problème de l’audit : ${enUnMot(e.r1.seuls)}. Le document dit ce qu’ils deviennent.`, `Les ${r1.length} problèmes du R1 sont reliés.`);
  point('chiffres', 'Chaque problème est chiffré', e.chiffrage.sans.length > 0, `Sans chiffre : ${enUnMot(e.chiffrage.sans)}. À redemander, jamais à deviner.`, `Tous chiffrés : ${heuresLisibles(e.chiffrage.total)} perdues par mois.`);
  if (e.redemander.total) point('redemander', 'Ce qui était à redemander est revenu', e.redemander.recus < e.redemander.total, `${e.redemander.total - e.redemander.recus} sur ${e.redemander.total} pas encore revenus.`, 'Tout est revenu.', true);
  point('reponses', 'Une réponse est retenue pour chaque problème', e.reponses.retenus < e.reponses.total, `${e.reponses.total - e.reponses.retenus} sur ${e.reponses.total} sans réponse retenue par l’équipe.`, 'Toutes retenues.');
  const sansQui = s ? s.lots.filter((l) => !plein(l.qui_client) || !l.debut).map((l) => `lot ${l.numero}`) : [];
  point('plan', 'Le plan couvre tout, avec des dates et un nom', !s?.lots.length || e.plan.horsLot.length > 0 || sansQui.length > 0, !s?.lots.length ? 'Aucun lot pour l’instant.' : [e.plan.horsLot.length ? `Retenus mais dans aucun lot : ${enUnMot(e.plan.horsLot)}.` : null, sansQui.length ? `Sans date ou sans personne côté client : ${sansQui.join(', ')}.` : null].filter(Boolean).join(' '), `${pluriel(s?.lots.length || 0, 'lot', 'lots')}, chacun daté et confié.`);
  const separe = s ? tournuresQuiSeparent(s.document) : [];
  point('document', 'Le document dit « ce que vous recevez »', !plein(s?.document) || separe.length > 0, !plein(s?.document) ? 'Le compte rendu d’audit et le plan ne sont pas encore écrits.' : `À reformuler, sans séparer ce qui existe de ce qui se construit : « ${separe.join(' », « ')} ».`, 'Rien ne sépare ce qui existe de ce qui se construit.');
  const sensibles = fiches.filter((f) => plein(objet(f.contenu).sensibles));
  if (sensibles.length) point('sensibles', 'Aucune donnée sensible dans le document', true, `${pluriel(sensibles.length, 'fiche note', 'fiches notent')} des données sensibles (${enUnMot(sensibles.map(titrePoste))}) : relisez que le document n’en cite aucune.`, '', true);
  return { points, alertes: points.filter((x) => x.etat === 'alerte').length };
}

// ——— ce que Claude range (ranger_synthese_audit) : vérifié ici ———
class Refus extends Error {}
const refuser = (message) => {
  throw new Refus(message);
};
export const estRefus = (e) => e instanceof Refus;

/**
 * Vérifie et met en forme ce que Claude donne. Seuls les champs donnés changent ; ce que l'équipe a fait (réponse
 * retenue, ce qui est revenu, validation) ne se touche pas. Rend les champs à écrire, ou lève un refus lisible.
 */
export function completerSynthese(ancienne, brut, { fiches = [], r1 = [] } = {}) {
  const a = lireSynthese(ancienne) || lireSynthese({});
  const duTerrain = codesDesFiches(fiches);
  const numerosR1 = new Set(r1.map((p) => p.numero));
  const champs = {};
  const codeConnu = (v, ou) => {
    const code = lireCodeAudit(v);
    if (!code) refuser(`${ou} : « ${chaine(v)} » n'est pas un code de problème (ATE-1, CPT-2…).`);
    if (!duTerrain.has(code)) refuser(`${ou} : ${code} n'existe dans aucune fiche poste. Les codes viennent des fiches (lire_fiches_poste) et ne s'inventent pas.`);
    return code;
  };

  if (brut.problemes !== undefined) {
    if (!Array.isArray(brut.problemes) || brut.problemes.length > 200) refuser('problemes : une liste de 200 problèmes au plus.');
    const vus = new Set();
    champs.problemes = brut.problemes.map((p, i) => {
      const ou = `problemes[${i}]`;
      const code = codeConnu(p?.code, ou);
      const fusionnes = liste(p.fusionnes).map((c) => codeConnu(c, `${ou}.fusionnes`)).filter((c) => c !== code);
      for (const c of [code, ...fusionnes]) {
        if (vus.has(c)) refuser(`${c} apparaît deux fois : un problème fusionné ne se reprend pas ailleurs.`);
        vus.add(c);
      }
      const titre = texte(p.titre, 200) || duTerrain.get(code).texte.slice(0, 200);
      if (!titre) refuser(`${ou} : le problème ${code} n'a pas de titre.`);
      let r1Lie = null;
      if (plein(p.r1)) {
        r1Lie = lireNumero(p.r1);
        if (!r1Lie) refuser(`${ou} : « ${p.r1} » n'est pas un problème du R1 (P1, P2…).`);
        if (!numerosR1.has(r1Lie)) refuser(`${ou} : ${r1Lie} n'existe pas dans le compte rendu du R1${r1.length ? ` (P1 à P${r1.length})` : ' (aucun problème numéroté)'}.`);
      }
      const minutes = p.minutes == null || p.minutes === '' ? null : nombre(p.minutes);
      const fois = p.fois_mois == null || p.fois_mois === '' ? null : nombre(p.fois_mois);
      if (minutes != null && !(minutes > 0 && minutes <= 6000)) refuser(`${ou} : « minutes » est la durée d'une fois, en minutes (entre 1 et 6000).`);
      if (fois != null && !(fois > 0 && fois <= 100000)) refuser(`${ou} : « fois_mois » est le nombre de fois par mois (entre 1 et 100 000).`);
      const source = texte(p.source, 400);
      if ((minutes != null || fois != null) && !source) refuser(`${ou} : chaque chiffre dit d'où il vient (« source » : la fiche, le poste, ce qui y est noté). Sans source, laissez le chiffre vide et mettez-le dans a_redemander.`);
      const reponses = liste(p.reponses);
      if (reponses.length > 3) refuser(`${ou} : trois réponses au plus par problème.`);
      return {
        code, fusionnes, titre, pole: texte(p.pole, 80) || duTerrain.get(code).pole, r1: r1Lie, minutes, fois_mois: fois, source,
        reponses: reponses.map((r, j) => {
          const t = texte(r?.titre, 160);
          if (!t) refuser(`${ou}.reponses[${j}] : chaque réponse a un titre.`);
          if (r.effort != null && !DIT_EFFORT[r.effort]) refuser(`${ou}.reponses[${j}] : « effort » vaut faible, moyen ou fort.`);
          if (r.type != null && !DIT_TYPE[r.type]) refuser(`${ou}.reponses[${j}] : « type » vaut omega, pack ou sur_mesure.`);
          return { lettre: LETTRES[j], titre: t, recoit: texte(r.recoit, 700), effort: r.effort || null, type: r.type || null };
        }),
      };
    });
    // Une réponse retenue par l'équipe ne se réécrit pas, et son problème ne disparaît pas.
    for (const [code, c] of Object.entries(a.choix)) {
      const garde = a.problemes.find((x) => x.code === code)?.reponses.find((r) => r.lettre === objet(c).reponse);
      if (!garde) continue;
      const neuf = champs.problemes.find((x) => x.code === code)?.reponses.find((r) => r.lettre === garde.lettre);
      if (!neuf || plat(neuf.titre) !== plat(garde.titre) || plat(neuf.recoit) !== plat(garde.recoit)) {
        refuser(`La réponse ${garde.lettre} de ${code} (« ${garde.titre} ») est retenue par l'équipe : elle ne se réécrit pas et son problème reste. Redonnez-la telle quelle.`);
      }
    }
  }
  const problemes = champs.problemes || a.problemes;
  const codesGardes = new Set(problemes.map((p) => p.code));
  const codeGarde = (v, ou) => {
    const code = lireCodeAudit(v);
    if (!code || !codesGardes.has(code)) refuser(`${ou} : « ${chaine(v)} » n'est pas un problème de la synthèse. Donnez le code gardé après fusion (${enUnMot([...codesGardes]) || 'aucun pour l’instant'}).`);
    return code;
  };

  if (brut.a_redemander !== undefined) {
    if (!Array.isArray(brut.a_redemander) || brut.a_redemander.length > 100) refuser('a_redemander : une liste de 100 points au plus.');
    const pris = new Set();
    champs.a_redemander = brut.a_redemander.map((x, i) => {
      const quoi = texte(x?.quoi, 300);
      if (!quoi) refuser(`a_redemander[${i}] : « quoi » dit ce qui manque.`);
      const ancien = a.a_redemander.find((y) => plat(y.quoi) === plat(quoi));
      let id = ancien?.id || `r-${slug(quoi)}`;
      for (let n = 2; pris.has(id); n += 1) id = `r-${slug(quoi)}-${n}`;
      pris.add(id);
      return { id, quoi, a_qui: texte(x.a_qui, 120), code: plein(x.code) ? codeConnu(x.code, `a_redemander[${i}].code`) : null };
    });
  }

  if (brut.circuits !== undefined) {
    if (!Array.isArray(brut.circuits) || brut.circuits.length > 8) refuser('circuits : huit circuits au plus (vente, achats, atelier, compta…).');
    champs.circuits = brut.circuits.map((c, i) => {
      const nom = texte(c?.nom, 60);
      if (!nom) refuser(`circuits[${i}] : chaque circuit a un nom.`);
      const etapes = liste(c.etapes);
      if (!etapes.length || etapes.length > 25) refuser(`circuits[${i}] : un circuit a de 1 à 25 étapes.`);
      return {
        nom,
        etapes: etapes.map((e, j) => {
          const etape = texte(e?.etape, 120);
          if (!etape) refuser(`circuits[${i}].etapes[${j}] : chaque étape dit ce qui se passe.`);
          return { etape, qui: texte(e.qui, 80), outil: texte(e.outil, 80), ressaisie: e.ressaisie === true, problemes: liste(e.problemes).map((x) => codeGarde(x, `circuits[${i}].etapes[${j}]`)) };
        }),
      };
    });
  }

  if (brut.lots !== undefined) {
    if (!Array.isArray(brut.lots) || brut.lots.length > 12) refuser('lots : douze lots au plus.');
    const places = new Set();
    champs.lots = brut.lots.map((l, i) => {
      const ou = `lots[${i}]`;
      const nom = texte(l?.nom, 120);
      if (!nom) refuser(`${ou} : chaque lot a un nom.`);
      const codes = liste(l.problemes).map((x) => codeGarde(x, ou));
      for (const c of codes) {
        if (places.has(c)) refuser(`${c} est dans deux lots : un problème se règle dans un seul lot.`);
        places.add(c);
      }
      for (const cle of ['debut', 'fin']) if (l[cle] != null && l[cle] !== '' && !estDate(l[cle])) refuser(`${ou} : « ${cle} » s'écrit AAAA-MM-JJ.`);
      if (l.debut && l.fin && l.fin < l.debut) refuser(`${ou} : la fin vient avant le début.`);
      const charge = l.charge_jours == null || l.charge_jours === '' ? null : nombre(l.charge_jours);
      if (charge != null && !(charge >= 0 && charge <= 500)) refuser(`${ou} : « charge_jours » est un nombre de jours-personne (0 à 500).`);
      return { nom, problemes: codes, debut: l.debut || null, fin: l.fin || null, qui_client: texte(l.qui_client, 120), qui_omega: texte(l.qui_omega, 120), livre: texte(l.livre, 400), charge_jours: charge };
    });
  }

  if (brut.volumes !== undefined) {
    if (!Array.isArray(brut.volumes) || brut.volumes.length > 30) refuser('volumes : trente lignes au plus.');
    champs.volumes = brut.volumes.map((v, i) => {
      const quoi = texte(v?.quoi, 120);
      const n = nombre(v?.par_mois);
      const source = texte(v?.source, 300);
      if (!quoi || !(n > 0) || !source) refuser(`volumes[${i}] : « quoi », « par_mois » (un nombre) et « source » (la fiche où il est noté) sont nécessaires.`);
      return { quoi, par_mois: n, source };
    });
  }

  if (brut.document !== undefined) {
    const t = chaine(brut.document).replace(/\r\n/g, '\n').trim();
    if (!t.startsWith('## ')) refuser('document : le compte rendu d’audit commence par sa première carte, « ## L’essentiel ».');
    if (t.length > 60000) refuser('document : 60 000 caractères au plus ; il se lit en un quart d’heure.');
    if (cartesDocument(t).length < 3) refuser('document : trois cartes au moins (« ## Titre ») : l’essentiel, ce qu’on a vu, le plan.');
    if (/\bERX\b/.test(texteClientDocument(t))) refuser('document : « ERX » ne s’écrit pas à un client ; on dit « le logiciel Omega ».');
    champs.document = t;
  }

  if (brut.cout_horaire !== undefined) {
    const c = brut.cout_horaire == null || brut.cout_horaire === '' ? null : nombre(brut.cout_horaire);
    if (c != null && !(c > 0 && c < 1000)) refuser('cout_horaire : le coût d’une heure chez le client, en euros (entre 1 et 999).');
    champs.cout_horaire = c;
  }
  if (brut.sources !== undefined) champs.sources = texte(brut.sources, 2000);
  if (!Object.keys(champs).length) refuser('Rien à ranger : donnez les problèmes, ce qui est à redemander, les circuits, les lots, les volumes ou le document.');
  return champs;
}

// ——— en texte, pour le pont et la fiche client ———
export function texteSynthese(s, client, { fiches = [], r1 = [] } = {}) {
  const e = etatSynthese(s, { fiches, r1 });
  if (!s) return `${client?.nom || 'Ce client'} : pas encore de synthèse d'audit. ${e.prochaine}.`;
  const ch = chiffrage(s);
  return [
    `Synthèse de l'audit${client ? ` · ${client.nom}` : ''}`,
    `${pluriel(s.problemes.length, 'problème', 'problèmes')} après mise en commun${e.miseEnCommun.fusionnes ? ` (${pluriel(e.miseEnCommun.fusionnes, 'fusionné', 'fusionnés')})` : ''} · ${heuresLisibles(ch.total)} perdues par mois${ch.euros ? `, environ ${eurosLisibles(ch.euros)} par an` : ''}${ch.sans.length ? ` · ${ch.sans.length} sans chiffre` : ''}`,
    `${e.reponses.retenus} sur ${e.reponses.total} réponses retenues · ${pluriel(s.lots.length, 'lot', 'lots')} · ${s.validee_le ? `validé le ${jourCourt(s.validee_le).toLowerCase()}` : 'pas encore validé'}${s.envoyee_le ? `, envoyé le ${jourCourt(s.envoyee_le).toLowerCase()}` : ''}`,
    `Prochaine étape : ${e.prochaine}.`,
  ].join('\n');
}
