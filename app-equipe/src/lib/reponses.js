// Les réponses : l'étape 3 de la méthode (Teo, 03/12/2026).
//
//   1. R1, l'audit                 2. le compte rendu numérote tous les problèmes (P1, P2…)
//   3. ICI : deux ou trois réponses possibles par problème ; l'équipe coche les problèmes qu'on construit
//      pour la R2 et retient une réponse par problème coché
//   4. la démo du client est construite d'après ces choix      5. R2      6. la proposition, quand Teo le décide
//
// Un jeu de réponses (table equipe_reponses) porte deux choses, lues pareil par l'écran et par le pont :
//   « problemes »  ce que Claude propose : [{ numero, probleme, cout, patron, par_an, reponses: [{ lettre, titre, recoit, montre, construit, fournit,
//                  sorte, vue_chez, gain, jours }] }]. Les quatre derniers (charte terrain du 06/12/2026, point 3) disent si la
//                  réponse s'appuie sur une brique qui existe, une brique à créer (vue chez deux clients au moins) ou un réglage
//                  pour lui, le gain estimé face à ce qu'il fait aujourd'hui et les jours pour la montrer. Un jeu plus ancien les
//                  porte au début de « construit » (« Brique qui existe · gain ×8 estimé · moins d'un jour : … ») : reperes() les y lit.
//                  « numero », « probleme », « cout », « patron » (patron | facile | a_verifier) et « par_an » viennent du
//                  compte rendu, jamais de Claude (les deux derniers depuis la charte terrain du 06/12/2026).
//   « choix »      ce que l'équipe choisit, par numéro : { P1: { coche, reponse, par, construit, construit_par, construit_le } }
//                  Claude ne l'écrit jamais.
// La liste de construction de la démo se déduit des deux : une ligne par problème coché.
import { lireFiche, sansGras } from './audit.js';
import { jourCourt } from './dates.js';

export const LETTRES = ['A', 'B', 'C'];
/** Les quatre choses que dit une réponse, dans l'ordre des colonnes de l'écran. */
export const CHAMPS = [
  ['recoit', 'Ce qu’il reçoit'],
  ['montre', 'En R2, on lui montre'],
  ['construit', 'À construire dans sa démo'],
  ['fournit', 'Il nous fournit'],
];
const PLAFONDS = { titre: 90, recoit: 320, montre: 320, construit: 320, fournit: 240 };

/** Les trois sortes de réponse, le gain et les jours (charte terrain du 06/12/2026, règles 2, 8 et 13 à 16). */
export const SORTES_REPONSE = { existe: 'Brique qui existe', a_creer: 'Brique à créer', reglage: 'Réglage pour lui' };
export const JOURS_REPONSE = { moins_un: 'moins d’un jour', un_trois: '1 à 3 jours', a_chiffrer: 'à chiffrer par Yacer' };
const GAIN_MINIMUM = 3; // en dessous de trois fois mieux, le gain est faible et la réponse n'est pas conseillée

const plat = (texte) => String(texte).replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
const propre = (valeur) => (typeof valeur === 'string' ? sansGras(valeur).replace(/\s+/g, ' ').trim() : '');
/** « p1 », « P 1 », « P01 » → « P1 ». Autre chose → rien. */
export function lireNumero(valeur) {
  const m = /^\s*P\s*(\d{1,3})\s*$/i.exec(String(valeur ?? ''));
  return m ? `P${Number(m[1])}` : null;
}

/** « Patron », « facile », « à vérifier » (colonne du compte rendu, charte terrain du 06/12/2026, règle 1) → patron | facile | a_verifier. */
export function sorteProbleme(valeur) {
  const t = plat(propre(valeur));
  if (/^patron\b/.test(t)) return 'patron';
  if (/^facile\b/.test(t)) return 'facile';
  if (/^a verifier\b/.test(t)) return 'a_verifier';
  return null;
}
export const SORTES_PROBLEME = { patron: 'patron', facile: 'facile', a_verifier: 'à vérifier' };
/** Un chiffre « par an » écrit pour de vrai : ni vide, ni resté entre crochets. « à chiffrer » compte : c'est une réponse. */
const chiffreEcrit = (texte) => Boolean(texte) && !/^\[.*\]$/.test(texte) && !/^[-–—…]+$/.test(texte);

/**
 * Le tableau « Tous ses problèmes… » d'un compte rendu, lu colonne par colonne.
 * Rend { trouve, colonnes: { patron, parAn }, problemes: [{ numero, probleme, cout, patron, par_an }], sources }.
 * « sources » range à part, par numéro, la case « D'où vient le chiffre » (méthode, point 100) : les problèmes gardent leur forme.
 * « patron » vaut patron | facile | a_verifier, ou rien si la case est vide ou mal écrite ; « par_an » est le texte de la case.
 */
export function tableauDesProblemes(contenu) {
  const sortie = { trouve: false, colonnes: { patron: false, parAn: false }, problemes: [], sources: {} };
  for (const carte of lireFiche(contenu, { lecture: true })) {
    if (!/probleme/.test(plat(carte.titre))) continue;
    for (const element of carte.elements) {
      if (element.type !== 'tableau' || element.lignes.length < 2) continue;
      const [tete, ...lignes] = element.lignes;
      const colonne = (motif, defaut) => {
        const i = tete.findIndex((titre) => motif.test(plat(titre)));
        return i >= 0 ? i : defaut;
      };
      const iProbleme = colonne(/probleme/, 1);
      const iCout = colonne(/cout/, 2);
      const iPatron = colonne(/patron|facile/, -1);
      const iParAn = colonne(/par an|sur un an|\/ ?an\b/, -1);
      const iSource = colonne(/d'ou vient|source du chiffre|^source/, -1);
      sortie.trouve = true;
      sortie.colonnes.patron ||= iPatron >= 0;
      sortie.colonnes.parAn ||= iParAn >= 0;
      for (const ligne of lignes) {
        const numero = lireNumero(ligne[0]);
        if (!numero || sortie.problemes.some((p) => p.numero === numero)) continue;
        const parAn = iParAn >= 0 ? propre(ligne[iParAn]) : '';
        sortie.problemes.push({
          numero,
          probleme: propre(ligne[iProbleme]),
          cout: propre(ligne[iCout]) || null,
          patron: iPatron >= 0 ? sorteProbleme(ligne[iPatron]) : null,
          par_an: chiffreEcrit(parAn) ? parAn : null,
        });
        if (iSource >= 0) sortie.sources[numero] = propre(ligne[iSource]);
      }
    }
  }
  return sortie;
}

/**
 * Les problèmes numérotés d'un compte rendu : les lignes « | P1 | … | » de sa carte « Tous ses problèmes… ».
 * Rend [{ numero, probleme, cout, patron, par_an }], dans l'ordre du compte rendu. Sans carte ni numéro : une liste vide.
 */
export function problemesDuCompteRendu(contenu) {
  return tableauDesProblemes(contenu).problemes;
}

/**
 * Ce que Claude donne à ranger_reponses, vérifié et mis en forme. Rend { problemes } ou { code, refus }.
 * Chaque problème du compte rendu reçoit deux ou trois réponses ; son texte et son coût sont recopiés du compte rendu.
 */
/** « brique_qui_existe », « Brique à créer », « réglage » → existe | a_creer | reglage. Autre chose → rien. */
export function lireSorteReponse(valeur) {
  const t = plat(valeur || '').replace(/[_-]/g, ' ');
  if (/\bexist/.test(t)) return 'existe';
  if (/\bcreer\b|\ba creer\b|\bnouvelle brique\b/.test(t)) return 'a_creer';
  if (/\breglage\b/.test(t)) return 'reglage';
  return null;
}
/** 8, « ×8 », « x8 estimé » → 8 ; « faible » ; « à chiffrer » → a_chiffrer. Autre chose → rien. */
export function lireGain(valeur) {
  if (typeof valeur === 'number') return Number.isFinite(valeur) && valeur > 0 ? valeur : null;
  const t = plat(valeur || '');
  if (/faible/.test(t)) return 'faible';
  if (/chiffr/.test(t)) return 'a_chiffrer';
  const m = t.match(/(\d+(?:[.,]\d+)?)/);
  const n = m ? Number(m[1].replace(',', '.')) : NaN;
  return n > 0 ? n : null;
}
/** « moins d'un jour », « un à trois jours », « à chiffrer par Yacer », ou un nombre de jours (celui de Yacer). */
export function lireJours(valeur) {
  if (typeof valeur === 'number') return Number.isFinite(valeur) && valeur > 0 && valeur <= 60 ? valeur : null;
  const t = plat(valeur || '').replace(/_/g, ' ');
  if (/moins/.test(t)) return 'moins_un';
  if (/\b(un|1) a (trois|3)\b/.test(t)) return 'un_trois';
  if (/chiffr/.test(t)) return 'a_chiffrer';
  const m = t.match(/^(\d+(?:[.,]\d+)?)\s*(j|jours?)?$/);
  const n = m ? Number(m[1].replace(',', '.')) : NaN;
  return n > 0 && n <= 60 ? n : null;
}
/** « Sodimat et DIGEQ », « Sodimat, DIGEQ » ou une liste → les noms, sans doublon. */
const lireVueChez = (valeur) =>
  [...new Set((Array.isArray(valeur) ? valeur : String(valeur || '').split(/,|;| et /)).map((x) => propre(String(x))).filter(Boolean))];

const PREFIXE = /^(brique qui existe|brique a creer(?: \(vue chez ([^)]*)\))?|reglage pour lui)\s*·\s*(gain (?:x|×)\s?(\d+(?:[.,]\d+)?) estime|gain faible|gain a chiffrer)\s*·\s*(moins d.un jour|un a trois jours|jours a chiffrer(?: par yacer)?)\s*:\s*/;
/**
 * La sorte, le gain et les jours d'une réponse, et son texte « construit » sans eux : de ses champs, ou, pour un jeu
 * rangé avant le point 3 de la charte (06/12/2026), du début de « construit ». Rien de lisible : null partout.
 */
export function reperes(r) {
  const texte = String(r?.construit || '');
  const m = plat(texte).match(PREFIXE);
  const lu = m
    ? {
        sorte: lireSorteReponse(m[1]),
        vue_chez: m[2] ? lireVueChez(texte.slice(m.index + m[0].indexOf('(') + 10, m.index + m[0].indexOf(')'))) : null,
        gain: lireGain(m[3]),
        jours: lireJours(m[5]),
      }
    : {};
  return {
    sorte: r?.sorte || lu.sorte || null,
    vue_chez: (Array.isArray(r?.vue_chez) && r.vue_chez.length ? r.vue_chez : lu.vue_chez) || null,
    gain: r?.gain ?? lu.gain ?? null,
    jours: r?.jours ?? lu.jours ?? null,
    construit: m ? texte.slice(m[0].length).replace(/^\p{Ll}/u, (l) => l.toUpperCase()) : texte,
  };
}
/** « ×8 », « ×2 · faible », « faible », « à chiffrer ». */
export const libelleGain = (g) => (typeof g === 'number' ? `×${String(g).replace('.', ',')}${g < GAIN_MINIMUM ? ' · faible' : ''}` : g === 'faible' ? 'faible' : g === 'a_chiffrer' ? 'à chiffrer' : null);
/** « moins d'un jour », « 1 à 3 jours », « 4 jours », « à chiffrer par Yacer ». */
export const libelleJours = (j) => (typeof j === 'number' ? `${String(j).replace('.', ',')} jour${j > 1 ? 's' : ''}` : JOURS_REPONSE[j] || null);
/** « Brique à créer (vue chez Sodimat et DIGEQ) ». */
export const libelleSorte = (x) => (x.sorte ? `${SORTES_REPONSE[x.sorte]}${x.sorte === 'a_creer' && x.vue_chez?.length ? ` (vue chez ${x.vue_chez.join(' et ')})` : ''}` : null);

export function lireProblemes(brut, duCompteRendu) {
  const forme = '[{ numero: "P1", reponses: [{ titre, recoit, montre, construit, fournit, sorte, gain, jours }, …] }, …]';
  if (!Array.isArray(brut) || !brut.length) return { code: 'problemes', refus: `« problemes » est une liste : ${forme}.` };
  const connus = new Map(duCompteRendu.map((p, i) => [p.numero, { ...p, rang: i }]));
  const problemes = [];
  for (const [i, entree] of brut.entries()) {
    if (!entree || typeof entree !== 'object' || Array.isArray(entree)) return { code: 'problemes', refus: `Problème ${i + 1} : il s'écrit { numero, reponses }.` };
    const numero = lireNumero(entree.numero);
    if (!numero) return { code: 'problemes', refus: `Problème ${i + 1} : « numero » s'écrit P1, P2… comme dans le compte rendu.` };
    if (problemes.some((p) => p.numero === numero)) return { code: 'problemes', refus: `${numero} est donné deux fois : un problème, une seule entrée.` };
    const source = connus.get(numero);
    if (!source) return { code: 'probleme_inconnu', refus: `${numero} n'est pas dans le compte rendu, qui liste ${duCompteRendu.map((p) => p.numero).join(', ')}. On ne répond qu'aux problèmes qu'il a listés.` };
    const liste = entree.reponses;
    if (!Array.isArray(liste) || liste.length < 2 || liste.length > 3) return { code: 'reponses', refus: `${numero} : deux ou trois réponses par problème (reçu : ${Array.isArray(liste) ? liste.length : 0}).` };
    const reponses = [];
    for (const [j, r] of liste.entries()) {
      const lettre = LETTRES[j];
      if (!r || typeof r !== 'object' || Array.isArray(r)) return { code: 'reponses', refus: `${numero}, réponse ${lettre} : elle s'écrit { titre, recoit, montre, construit, fournit }.` };
      const reponse = { lettre };
      for (const cle of Object.keys(PLAFONDS)) {
        const texte = propre(r[cle]);
        if (!texte) return { code: 'reponses', refus: `${numero}, réponse ${lettre} : il manque « ${cle} ». Une réponse dit ce qu'il reçoit, ce qu'on lui montre en R2, ce qu'on construit dans sa démo et ce qu'il nous fournit (« Rien de plus » si rien).` };
        if (texte.length > PLAFONDS[cle]) return { code: 'trop_long', refus: `${numero}, réponse ${lettre} : « ${cle} » dépasse ${PLAFONDS[cle]} caractères. Une ligne par réponse : raccourcissez.` };
        if (/\bERX\b/.test(texte)) return { code: 'reponses', refus: `${numero}, réponse ${lettre} : le mot « ERX » ne se dit pas à un client. On dit « le logiciel Omega ».` };
        reponse[cle] = texte;
      }
      // La sorte, le gain et les jours : de vrais champs, exigés (charte terrain du 06/12/2026, point 3).
      const ici = `${numero}, réponse ${lettre}`;
      const sorte = lireSorteReponse(r.sorte);
      if (!sorte) return { code: 'sorte', refus: `${ici} : il manque « sorte » : brique_qui_existe, brique_a_creer ou reglage_pour_lui.` };
      reponse.sorte = sorte;
      if (sorte === 'a_creer') {
        const vus = lireVueChez(r.vue_chez);
        if (vus.length < 2) return { code: 'sorte', refus: `${ici} : une brique à créer nomme, dans « vue_chez », au moins deux clients chez qui on a vu le besoin. Vue chez un seul, c'est un « reglage_pour_lui » : mettre une demande au socle, c'est Teo qui le décide.` };
        reponse.vue_chez = vus;
      }
      const gain = lireGain(r.gain);
      if (gain == null) return { code: 'gain', refus: `${ici} : il manque « gain » : « ×8 » (trois à dix fois mieux que ce qu'il fait aujourd'hui), « faible » (moins de trois fois) ou « à chiffrer ».` };
      reponse.gain = typeof gain === 'number' && gain < GAIN_MINIMUM ? 'faible' : gain;
      const jours = lireJours(r.jours);
      if (jours == null) return { code: 'jours', refus: `${ici} : il manque « jours » : « moins d'un jour », « un à trois jours », « à chiffrer par Yacer », ou un nombre de jours.` };
      reponse.jours = jours;
      if (reponses.some((x) => plat(x.titre) === plat(reponse.titre))) return { code: 'reponses', refus: `${numero} : deux réponses portent le même titre « ${reponse.titre} ».` };
      if (r.conseillee === true) reponse.conseillee = true;
      reponses.push(reponse);
    }
    if (reponses.filter((r) => r.conseillee).length > 1) return { code: 'reponses', refus: `${numero} : une seule réponse conseillée par problème.` };
    problemes.push({ numero, probleme: source.probleme, cout: source.cout, patron: source.patron || null, par_an: source.par_an || null, rang: source.rang, reponses });
  }
  const manquants = duCompteRendu.filter((p) => !problemes.some((x) => x.numero === p.numero)).map((p) => p.numero);
  if (manquants.length) return { code: 'probleme_manquant', refus: `Il manque ${manquants.join(', ')} : chaque problème du compte rendu reçoit deux ou trois réponses, sans en laisser un de côté.` };
  return { problemes: problemes.sort((a, b) => a.rang - b.rang).map((p) => ({ numero: p.numero, probleme: p.probleme, cout: p.cout, patron: p.patron, par_an: p.par_an, reponses: p.reponses })) };
}

/** Les problèmes d'un jeu, complétés de « patron » et « par_an » par le compte rendu quand le jeu est d'avant le 06/12. */
export function avecSorteEtParAn(problemes, contenuCompteRendu) {
  const du = contenuCompteRendu ? problemesDuCompteRendu(contenuCompteRendu) : [];
  return problemes.map((p) => {
    const source = du.find((x) => x.numero === p.numero);
    return { ...p, patron: p.patron || source?.patron || null, par_an: p.par_an || source?.par_an || null };
  });
}

// ——— ce que l'équipe a choisi ———
/** Le choix de l'équipe pour un problème : toujours un objet, vide si rien n'est choisi. */
export function choixDe(choix, numero) {
  const c = choix?.[numero];
  return c && typeof c === 'object' && !Array.isArray(c) ? c : {};
}
/** La réponse retenue pour un problème, ou rien. */
export const retenue = (probleme, choix) => probleme.reponses.find((r) => r.lettre === choixDe(choix, probleme.numero).reponse) || null;
/** Vrai dès que l'équipe a coché un problème, retenu une réponse ou noté une construction. */
export const aDesChoix = (choix) => Object.values(choix || {}).some((c) => c && typeof c === 'object' && (c.coche === true || c.reponse || c.construit === true));

/** Où en est un jeu de réponses : problèmes cochés pour la R2, réponses retenues, réponses construites. */
export function avancement(problemes, choix) {
  const coches = problemes.filter((p) => choixDe(choix, p.numero).coche === true);
  const retenues = coches.filter((p) => retenue(p, choix));
  return {
    problemes: problemes.length,
    coches: coches.length,
    retenues: retenues.length,
    construits: retenues.filter((p) => choixDe(choix, p.numero).construit === true).length,
    aChoisir: coches.filter((p) => !retenue(p, choix)).map((p) => p.numero),
  };
}
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
/** La même chose en une ligne : « 7 problèmes · 3 pour la R2 · 2 réponses retenues · 1 construite ». */
export function resume(problemes, choix) {
  const ou = avancement(problemes, choix);
  if (!ou.coches) return `${pluriel(ou.problemes, 'problème', 'problèmes')} · rien de choisi pour la R2`;
  return [
    pluriel(ou.problemes, 'problème', 'problèmes'),
    `${ou.coches} pour la R2`,
    pluriel(ou.retenues, 'réponse retenue', 'réponses retenues'),
    ou.retenues ? pluriel(ou.construits, 'construite', 'construites') : null,
  ].filter(Boolean).join(' · ');
}

/**
 * La liste de construction de la démo du client : une ligne par problème coché, dans l'ordre des numéros.
 * « reponse » est la réponse retenue (rien tant que l'équipe n'a pas tranché) ; « construit » ne vaut que pour elle.
 */
export function construction(problemes, choix) {
  return problemes
    .filter((p) => choixDe(choix, p.numero).coche === true)
    .map((p) => {
      const c = choixDe(choix, p.numero);
      const reponse = retenue(p, choix);
      const construit = Boolean(reponse) && c.construit === true;
      return { numero: p.numero, probleme: p.probleme, reponse, construit, construit_par: construit ? c.construit_par || null : null, construit_le: construit ? c.construit_le || null : null };
    });
}

/** La liste de construction en texte, pour la coller à celui qui construit la démo. */
export function texteConstruction(problemes, choix, entete = []) {
  const sortie = entete.filter(Boolean);
  const lignes = construction(problemes, choix);
  if (!lignes.length) return [...sortie, '', 'Aucun problème coché pour la R2.'].join('\n');
  for (const l of lignes) {
    sortie.push('');
    if (!l.reponse) {
      sortie.push(`[ ] ${l.numero} · ${l.probleme}`, '    Réponse à retenir.');
      continue;
    }
    sortie.push(
      `[${l.construit ? 'x' : ' '}] ${l.numero} · ${l.probleme}`,
      `    Réponse ${l.reponse.lettre} : ${l.reponse.titre}`,
      `    À construire : ${l.reponse.construit}`,
      `    Il nous fournit : ${l.reponse.fournit}`,
      `    En R2, on lui montre : ${l.reponse.montre}`,
    );
  }
  return sortie.join('\n');
}

/**
 * Ce que l'équipe a retenu ne se réécrit pas depuis Claude. Rend le premier écart entre l'ancien jeu et le nouveau
 * (un problème choisi qui disparaît, une réponse retenue dont le texte change), ou rien si tout est resté en place.
 */
export function retenuTouche(anciens, choix, nouveaux) {
  for (const p of anciens) {
    const c = choixDe(choix, p.numero);
    if (c.coche !== true && !c.reponse && c.construit !== true) continue;
    const suite = nouveaux.find((x) => x.numero === p.numero);
    if (!suite) return `${p.numero} a été choisi par l'équipe : il ne peut pas disparaître.`;
    const avant = retenue(p, choix);
    if (!avant) continue;
    const apres = suite.reponses.find((r) => r.lettre === avant.lettre);
    if (!apres || Object.keys(PLAFONDS).some((cle) => apres[cle] !== avant[cle])) {
      return `L'équipe a retenu la réponse ${avant.lettre} de ${p.numero} (« ${avant.titre} ») : elle se redonne mot pour mot, à la même place. Les autres réponses peuvent changer.`;
    }
  }
  return null;
}

/** « construit par Yacer le ven. 4 déc. » */
export function ditConstruit(ligne) {
  if (!ligne.construit) return null;
  return ['Construit', ligne.construit_par && `par ${ligne.construit_par}`, ligne.construit_le && `le ${jourCourt(ligne.construit_le).toLowerCase()}`].filter(Boolean).join(' ');
}
