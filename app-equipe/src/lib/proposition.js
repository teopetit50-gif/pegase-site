// La proposition : le même texte en cartes que le compte rendu (src/lib/audit.js), tout en lecture.
// Ce qui lui est propre est ici, pour que l'écran et le pont lisent pareil :
//   « ## À régler avant l'envoi »  la carte interne : les notes pour Teo. Elle ne part jamais chez le client.
//   « ## Mail d'envoi »            le brouillon du mail, affiché tel quel, à copier.
//   le chiffrage                   ce que rend le calcul de la skill /proposition (scripts/chiffrer.py) : une offre à plat,
//                                  ou deux ou trois options côte à côte, une seule recommandée (05/12/2026).
//   « À trancher »                 les points que Teo règle d'un clic : deux ou trois choix préparés par Claude, chacun avec
//                                  la réécriture du texte qui va avec (colonnes a_trancher et tranches, 05/12/2026).
//   le contrôle avant « Valider »  ce qu'il a validé en R2, le prix, la page pour sa direction… Ces points alertent.
//                                  Trois points de la charte terrain (06/12/2026, point 4) bloquent « Valider » : notre
//                                  prix au plus un cinquième du gain, « Ce qui disparaît de votre budget » écrit, et la
//                                  relecture par un associé autre que Teo (celui qui n'était pas à la R2, s'il y en a un).
//                                  Une proposition rangée avant le 06/12 n'en reçoit que des alertes.
//                                  Lot 6 (points 19 et 35) : le premier périmètre et l'extension prévue, écrits comme des
//                                  résultats (une alerte) ; une relecture faite par un associé qui était à la R2, alors
//                                  qu'un autre n'y était pas, ne vaut qu'une alerte : il manque le regard neuf.
// Aucun délai : Teo décide seul quand une proposition part (05/12/2026). La colonne a_envoyer_avant reste en base, ignorée.
import { lireFiche } from './audit.js';
import { jourCourt } from './dates.js';
import { DEBUT_CHARTE, promesseReprise } from './compte-rendu.js';
import { ASSOCIES } from './equipe.js';
import { CLE as CLE_SALLE } from './salle.js';
import { CLE_R2, libelleAvis, prixDitAvant, sceneDe, scenesDeLaSalle } from './r2.js';

const plat = (texte) => String(texte).replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const texteOuRien = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null);
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const slug = (t) => plat(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'point';
const extrait = (t, n = 60) => {
  const s = String(t).replace(/\s+/g, ' ').trim();
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
};
class Refus extends Error {}
const refuser = (texte) => {
  throw new Refus(texte);
};

/** Les cartes d'une proposition. « interne » marque celle qui ne part pas chez le client, « mail » celle du mail d'envoi. */
export function lireProposition(texte) {
  return lireFiche(texte, { lecture: true }).map((c) => ({ ...c, interne: /^(a regler|interne)/.test(plat(c.titre)) }));
}

/** Ce que le client lit : la proposition sans la carte interne ni le mail d'envoi. */
export function texteClient(texte) {
  return lireProposition(texte)
    .filter((c) => !c.interne && !c.mail)
    .map((c) => `## ${c.titre}\n\n${c.brut}`)
    .join('\n\n');
}

/** Les notes de la carte interne (« À régler avant l'envoi ») : une par point de liste. */
export function pointsARegler(cartes) {
  return cartes.filter((c) => c.interne).reduce((n, c) => n + c.elements.filter((e) => e.type === 'info').length, 0);
}

// ——— À trancher : deux ou trois choix préparés par Claude, un clic de Teo, le texte réécrit ———
//
// a_trancher = { base, points: [{ id, titre, question, choix: [{ lettre, titre, detail, modifs: [{ remplacer, par }] }] }] }
//   « base »   le texte tel que Claude l'a rangé. Le texte affiché (contenu) est toujours « base » plus la réécriture
//              de chaque choix fait : changer d'avis ou retirer un choix rend le texte exact, sans rien perdre.
//   « modifs » les passages que le choix réécrit : chaque « remplacer » est dans « base » une fois et une seule, mot pour
//              mot, et les passages de deux points ne se chevauchent pas. Un choix sans modifs se note : Claude le
//              reporte dans le texte au rangement suivant.
// tranches = { <id du point> : { choix: 'A' | 'B' | 'C', par, le, fige_le? } }
//   « fige_le » Claude a rangé un nouveau texte après ce choix : il y est repris, il ne se rejoue plus.

export const POINTS_MAX = 12;
const LETTRES = ['A', 'B', 'C'];
const MODIFS_MAX = 8;

/** Toutes les places d'un passage dans le texte. */
function occurrences(texte, passage) {
  const places = [];
  for (let i = texte.indexOf(passage); i !== -1; i = texte.indexOf(passage, i + 1)) places.push(i);
  return places;
}
const chevauche = (a, b) => a.debut < b.fin && b.debut < a.fin;

/**
 * Contrôle les points à trancher que Claude range avec la proposition, contre le texte de départ.
 * Entrée : [{ id?, titre, question?, choix: [{ titre, detail?, modifs?: [{ remplacer, par }] }] }].
 * Rend { points } nettoyés, ou { refus } avec la raison. `pris` : des identifiants déjà pris (points déjà tranchés).
 */
export function lireATrancher(brut, base, pris = new Set()) {
  if (brut == null) return { points: [] };
  try {
    if (!Array.isArray(brut)) refuser('« a_trancher » est une liste de points : [{ titre, question, choix: [{ titre, detail, modifs: [{ remplacer, par }] }] }].');
    if (brut.length > POINTS_MAX) refuser(`${brut.length} points à trancher : ${POINTS_MAX} au plus. Les autres notes vont dans la carte « À régler avant l'envoi ».`);
    const ids = new Set(pris);
    const places = [];
    const points = brut.map((x, i) => {
      const n = i + 1;
      if (!x || typeof x !== 'object' || Array.isArray(x)) refuser(`Point ${n} : un objet { titre, question, choix }.`);
      const titre = texteOuRien(x.titre);
      if (!titre || titre.length > 140) refuser(`Point ${n} : « titre » dit ce qu'il faut trancher, en une ligne (140 caractères au plus).`);
      const question = texteOuRien(x.question);
      if (question && question.length > 600) refuser(`« ${extrait(titre)} » : « question » tient en quelques phrases (600 caractères au plus).`);
      let id = slug(texteOuRien(x.id) || titre);
      if (ids.has(id)) id = `${id.slice(0, 36)}-${n}`;
      ids.add(id);
      if (!Array.isArray(x.choix) || x.choix.length < 2 || x.choix.length > 3) refuser(`« ${extrait(titre)} » : deux ou trois choix.`);
      const zones = [];
      const choix = x.choix.map((c, j) => {
        const lettre = LETTRES[j];
        const ct = texteOuRien(c?.titre);
        if (!ct || ct.length > 90) refuser(`« ${extrait(titre)} », choix ${lettre} : « titre » le dit en quelques mots (« Offerts », « Pack de 3 »).`);
        const detail = texteOuRien(c.detail);
        if (detail && detail.length > 400) refuser(`« ${extrait(titre)} », choix ${lettre} : « detail » tient en une ou deux phrases.`);
        if (c.modifs != null && !Array.isArray(c.modifs)) refuser(`« ${extrait(titre)} », choix ${lettre} : « modifs » est une liste [{ remplacer, par }].`);
        const liste = c.modifs || [];
        if (liste.length > MODIFS_MAX) refuser(`« ${extrait(titre)} », choix ${lettre} : ${MODIFS_MAX} passages réécrits au plus.`);
        const propres = [];
        const modifs = liste.map((m) => {
          const remplacer = typeof m?.remplacer === 'string' ? m.remplacer.replace(/\r\n/g, '\n') : '';
          const par = typeof m?.par === 'string' ? m.par.replace(/\r\n/g, '\n') : null;
          if (!remplacer.trim() || par == null) refuser(`« ${extrait(titre)} », choix ${lettre} : chaque modification a « remplacer » (un passage du texte, mot pour mot) et « par » (le nouveau passage, vide pour le retirer).`);
          if (par.length > 6000) refuser(`« ${extrait(titre)} », choix ${lettre} : un passage réécrit tient en 6 000 caractères.`);
          if (/\bERX\b/.test(par)) refuser('Le mot « ERX » ne s\'écrit pas à un client : on dit « le logiciel Omega ».');
          const ou = occurrences(base, remplacer);
          if (ou.length !== 1) {
            refuser(`« ${extrait(titre)} », choix ${lettre} : le passage « ${extrait(remplacer)} » ${ou.length ? `est ${ou.length} fois dans le texte : allongez-le pour qu'il n'y soit qu'une fois` : "n'est pas dans le texte, mot pour mot"}.`);
          }
          const zone = { debut: ou[0], fin: ou[0] + remplacer.length };
          if (propres.some((z) => chevauche(z, zone))) refuser(`« ${extrait(titre)} », choix ${lettre} : deux passages réécrits se chevauchent.`);
          propres.push(zone);
          zones.push(zone);
          return { remplacer, par };
        });
        return { lettre, titre: ct, detail, modifs };
      });
      // Les choix d'un même point réécrivent souvent le même passage ; deux points, jamais.
      for (const z of zones) {
        const autre = places.find((y) => chevauche(y, z));
        if (autre) refuser(`« ${extrait(titre)} » et « ${extrait(autre.titre)} » réécrivent le même passage du texte : chaque point touche ses propres phrases.`);
      }
      places.push(...zones.map((z) => ({ ...z, titre })));
      return { id, titre, question, choix };
    });
    return { points };
  } catch (e) {
    if (e instanceof Refus) return { refus: e.message };
    throw e;
  }
}

/** Le texte affiché : le texte de départ, avec la réécriture de chaque choix fait et pas encore repris par Claude. Rien si le départ a changé. */
export function recomposer(base, points, tranches) {
  const coupes = [];
  for (const p of points || []) {
    const t = objet(tranches)[p.id];
    if (!t?.choix || t.fige_le) continue;
    const c = p.choix.find((x) => x.lettre === t.choix);
    for (const m of c?.modifs || []) {
      const ou = occurrences(base, m.remplacer);
      if (ou.length !== 1) return null;
      coupes.push({ debut: ou[0], fin: ou[0] + m.remplacer.length, par: m.par });
    }
  }
  coupes.sort((a, b) => b.debut - a.debut);
  if (coupes.some((c, i) => i > 0 && c.fin > coupes[i - 1].debut)) return null;
  return coupes.reduce((texte, c) => texte.slice(0, c.debut) + c.par + texte.slice(c.fin), base);
}

/** Les points d'une proposition et où ils en sont. tranche.etat : 'reecrit' (le texte a changé), 'a_reporter' (choix sans réécriture : Claude le reportera), 'repris' (Claude l'a repris dans un nouveau texte). */
export function pointsATrancher(p) {
  const at = objet(p?.a_trancher);
  const tranches = objet(p?.tranches);
  return (Array.isArray(at.points) ? at.points : []).map((x) => {
    const t = tranches[x.id];
    const c = t?.choix ? x.choix.find((y) => y.lettre === t.choix) : null;
    return {
      ...x,
      tranche: c ? { choix: c.lettre, titre: c.titre, par: t.par || null, le: t.le || null, fige_le: t.fige_le || null, etat: t.fige_le ? 'repris' : c.modifs.length ? 'reecrit' : 'a_reporter' } : null,
    };
  });
}
export const resteATrancher = (points) => points.filter((x) => !x.tranche).length;

/**
 * Ce qu'écrit un clic de Teo : sur un choix, il le fait (ou remplace le précédent) ; sur le choix déjà fait, il le retire.
 * Rend { contenu, tranches } à écrire ensemble, ou { refus }.
 */
export function trancherPoint(p, pointId, lettre, par, instant = new Date()) {
  const at = objet(p?.a_trancher);
  const points = Array.isArray(at.points) ? at.points : [];
  const point = points.find((x) => x.id === pointId);
  if (!point || typeof at.base !== 'string') return { refus: 'Ce point n’existe plus : actualisez.' };
  const avant = objet(p.tranches);
  if (avant[pointId]?.fige_le) return { refus: 'Ce choix est déjà repris dans le texte par Claude : pour en changer, demandez-le-lui.' };
  if (lettre && !point.choix.some((c) => c.lettre === lettre)) return { refus: 'Ce choix n’existe pas.' };
  // Le texte affiché doit être celui que donnent les choix déjà faits : sinon, quelqu'un l'a changé autrement.
  if (recomposer(at.base, points, avant) !== p.contenu) return { refus: 'Le texte a changé depuis que Claude a préparé ces choix : demandez-lui de les préparer de nouveau.' };
  const tranches = { ...avant };
  if (!lettre || avant[pointId]?.choix === lettre) delete tranches[pointId];
  else tranches[pointId] = { choix: lettre, par: par || null, le: instant.toISOString() };
  const contenu = recomposer(at.base, points, tranches);
  if (contenu == null) return { refus: 'Ce choix ne s’applique plus au texte : demandez à Claude de le préparer de nouveau.' };
  return { contenu, tranches };
}

/**
 * Au rangement d'un texte par Claude : les choix déjà faits sont repris dans ce texte (figés), les points encore ouverts
 * sont gardés (sans `brut`) ou remplacés par `brut`, et contrôlés contre le nouveau texte.
 * Rend { a_trancher, tranches } (null quand il n'y a rien) ou { refus }.
 */
export function pointsAuRangement(ancienne, brut, texte, instant = new Date()) {
  const tranches = {};
  for (const [id, t] of Object.entries(objet(ancienne?.tranches))) tranches[id] = t.fige_le ? t : { ...t, fige_le: instant.toISOString() };
  const anciens = Array.isArray(ancienne?.a_trancher?.points) ? ancienne.a_trancher.points : [];
  const decides = new Set(Object.keys(tranches));
  const faits = anciens.filter((x) => decides.has(x.id));
  const ouverts = brut == null ? anciens.filter((x) => !decides.has(x.id)) : brut;
  const lu = lireATrancher(ouverts, texte, new Set(faits.map((x) => x.id)));
  if (lu.refus) return { refus: brut == null ? `Les points encore à trancher ne s'appliquent plus au nouveau texte (${lu.refus}) Redonnez « a_trancher », préparés sur ce texte.` : lu.refus };
  const points = [...faits, ...lu.points];
  return { a_trancher: points.length ? { base: texte, points } : null, tranches: Object.keys(tranches).length ? tranches : null };
}

// ——— le chiffrage : une offre à plat, ou deux ou trois options côte à côte ———
const MONTANTS = ['mensuel_ht', 'une_fois_ht', 'premiere_annee_ht', 'gain_annuel'];
/** Les packs d'automatisations et leur installation « à partir de », en € HT (omegaai.fr, 03/12/2026). */
export const PACKS = { 3: 1750, 6: 2900, 10: 4000 };
export const OPTIONS_MAX = 3;
const nombre = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const arrondi = (v) => Math.round(v * 100) / 100;
export const euros = (n) => `${new Intl.NumberFormat('fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n)} €`;

// Une option se nomme par ce que le client achète (« autour de l'AS/400 »), jamais « Option A », « Pack de 6 » ou « Premium ».
const NOM_VAGUE = /^(option|offre|formule|forfait|solution|niveau|palier|pack|choix|proposition)(\s+(n°\s*)?(de\s+)?[a-z0-9]+)?$/;
const MOTS_VAGUES = new Set(['bronze', 'argent', 'or', 'gold', 'silver', 'platine', 'premium', 'basique', 'base', 'standard', 'starter', 'essentiel', 'essentielle', 'confort', 'integral', 'integrale', 'pro', 'plus', 'max', 'mini', 'simple', 'complet', 'complete', 'petit', 'moyen', 'grand', 'eco', 'economique', 'avance', 'avancee', 'decouverte', 'initial', 'initiale']);
const MOTS_VIDES = new Set(['l', 'la', 'le', 'les', 'de', 'du', 'des', 'offre', 'option', 'formule', 'pack', 'version']);
function nomVague(nom) {
  const t = plat(nom).replace(/[«»"'().,:;!?-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (NOM_VAGUE.test(t)) return true;
  const mots = t.split(' ').filter((m) => !MOTS_VIDES.has(m));
  return mots.length > 0 && mots.every((m) => MOTS_VAGUES.has(m) || /^[a-c0-9]$|^\d+$/.test(m));
}

function lireOption(o, n) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) refuser(`Option ${n} : un objet { nom, pack, mensuel_ht, une_fois_ht, premiere_annee_ht, gain_annuel, recommandee }.`);
  const nom = texteOuRien(o.nom) || '';
  if (nom.length < 3 || nom.length > 70) refuser(`Option ${n} : « nom » dit ce que le client achète, en quelques mots (« autour de l'AS/400 »).`);
  if (nomVague(nom)) refuser(`Option ${n} : « ${nom} » ne dit pas ce que le client achète. Nommez-la par ce qu'il reçoit (« autour de l'AS/400 », « à la place de l'AS/400 »), jamais « Option A », « Pack de 6 » ni « Premium ».`);
  if (/\bERX\b/.test(nom)) refuser('Le mot « ERX » ne s\'écrit pas à un client : on dit « le logiciel Omega ».');
  if (!PACKS[o.pack]) refuser(`Option « ${nom} » : « pack » vaut 3, 6 ou 10, le pack d'automatisations sur lequel elle s'appuie.`);
  const option = { id: slug(texteOuRien(o.id) || nom), nom, pack: o.pack };
  for (const cle of MONTANTS) {
    if (o[cle] == null) continue;
    if (!nombre(o[cle])) refuser(`Option « ${nom} » : « ${cle} » est un nombre positif, en euros hors taxes.`);
    option[cle] = arrondi(o[cle]);
  }
  if (o.utilisateurs != null) {
    if (!Number.isInteger(o.utilisateurs) || o.utilisateurs < 1) refuser(`Option « ${nom} » : « utilisateurs » est un nombre entier.`);
    option.utilisateurs = o.utilisateurs;
  }
  const { mensuel_ht: mois, une_fois_ht: fois, premiere_annee_ht: annee, gain_annuel: gain } = option;
  if (fois != null && fois < PACKS[o.pack]) refuser(`Option « ${nom} » : l'installation du pack de ${o.pack} commence à ${euros(PACKS[o.pack])} HT ; ${euros(fois)} est en dessous.`);
  if (mois != null && fois != null && annee != null && Math.abs(arrondi(12 * mois + fois) - annee) > 1) {
    refuser(`Option « ${nom} » : la première année vaut 12 × chaque mois + une seule fois, soit ${euros(arrondi(12 * mois + fois))} HT, pas ${euros(annee)}.`);
  }
  if (gain != null && annee != null && gain <= annee) {
    refuser(`Option « ${nom} » : le gain chiffré (${euros(gain)} par an) ne dépasse pas le prix de la première année (${euros(annee)} HT). Réduisez ce que l'option contient, jamais le prix, ou demandez à Teo.`);
  }
  const recoit = texteOuRien(o.recoit);
  if (recoit) {
    if (recoit.length > 240) refuser(`Option « ${nom} » : « recoit » dit en une phrase ce qu'il reçoit (240 caractères au plus).`);
    if (/\bERX\b/.test(recoit)) refuser('Le mot « ERX » ne s\'écrit pas à un client : on dit « le logiciel Omega ».');
    option.recoit = recoit;
  }
  option.recommandee = o.recommandee === true;
  return option;
}

/**
 * Rend le chiffrage nettoyé, ou { refus } avec la raison.
 * À plat : mensuel_ht, une_fois_ht, premiere_annee_ht, gain_annuel, a_fixer.
 * En options : { options: [2 ou 3 × { nom, pack (3, 6 ou 10), utilisateurs, mensuel_ht, une_fois_ht, premiere_annee_ht, gain_annuel, recoit, recommandee }], a_fixer }.
 * Le gain doit dépasser le prix de la première année, pour l'offre comme pour chaque option.
 */
export function lireChiffrage(brut) {
  if (brut == null || brut === '') return { chiffrage: null };
  if (typeof brut !== 'object' || Array.isArray(brut)) return { refus: 'Le chiffrage est un objet : mensuel_ht, une_fois_ht, premiere_annee_ht, gain_annuel (des nombres, hors taxes) et a_fixer (une liste), ou « options » (deux ou trois options côte à côte).' };
  try {
    const chiffrage = {};
    if (brut.options != null) {
      const { options } = brut;
      if (!Array.isArray(options) || options.length < 2 || options.length > OPTIONS_MAX) refuser('Chiffrage : « options » porte deux ou trois options côte à côte. Pour une seule offre, les montants vont à plat (mensuel_ht, une_fois_ht…).');
      const aPlat = MONTANTS.filter((k) => brut[k] != null);
      if (aPlat.length) refuser(`Chiffrage : avec des options, chaque montant va dans son option. Retirez ${aPlat.join(', ')} du niveau du dessus.`);
      chiffrage.options = options.map((o, i) => lireOption(o, i + 1));
      const noms = new Set(chiffrage.options.map((o) => plat(o.nom)));
      if (noms.size !== chiffrage.options.length) refuser('Chiffrage : deux options portent le même nom.');
      const ids = new Set();
      for (const o of chiffrage.options) {
        if (ids.has(o.id)) o.id = `${o.id}-${ids.size + 1}`;
        ids.add(o.id);
      }
      const reco = chiffrage.options.filter((o) => o.recommandee).length;
      if (reco !== 1) refuser(`Chiffrage : une seule option est recommandée (« recommandee »: true) ; ${reco ? `${reco} le sont` : 'aucune ne l\'est'}.`);
    } else {
      for (const cle of MONTANTS) {
        if (brut[cle] == null) continue;
        if (!nombre(brut[cle])) refuser(`Chiffrage : « ${cle} » est un nombre positif, en euros hors taxes.`);
        chiffrage[cle] = arrondi(brut[cle]);
      }
      if (chiffrage.gain_annuel != null && chiffrage.premiere_annee_ht != null && chiffrage.gain_annuel <= chiffrage.premiere_annee_ht) {
        refuser(`Le gain chiffré (${euros(chiffrage.gain_annuel)} par an) ne dépasse pas le prix de la première année (${euros(chiffrage.premiere_annee_ht)} HT). Réduisez ce qui est proposé, jamais le prix, ou demandez à Teo.`);
      }
    }
    if (brut.a_fixer != null) {
      if (!Array.isArray(brut.a_fixer) || brut.a_fixer.some((x) => typeof x !== 'string')) refuser('Chiffrage : « a_fixer » est une liste de textes courts.');
      const liste = brut.a_fixer.map((x) => x.trim()).filter(Boolean).slice(0, 8);
      if (liste.length) chiffrage.a_fixer = liste;
    }
    return { chiffrage: Object.keys(chiffrage).length ? chiffrage : null };
  } catch (e) {
    if (e instanceof Refus) return { refus: e.message };
    throw e;
  }
}

/** Le chiffrage à plat en quelques paires à afficher : [libellé, valeur]. Avec des options, seulement ce qui reste à fixer. */
export function resumeChiffrage(chiffrage) {
  if (!chiffrage) return [];
  const aFixer = chiffrage.a_fixer?.length ? ['Reste à fixer', chiffrage.a_fixer.join(' ; ')] : null;
  if (Array.isArray(chiffrage.options)) return aFixer ? [aFixer] : [];
  return [
    chiffrage.mensuel_ht != null && ['Chaque mois', `${euros(chiffrage.mensuel_ht)} HT`],
    chiffrage.une_fois_ht != null && ['Une seule fois', `${euros(chiffrage.une_fois_ht)} HT`],
    chiffrage.premiere_annee_ht != null && ['Première année', `${euros(chiffrage.premiere_annee_ht)} HT`],
    ['Ce que le client y gagne', chiffrage.gain_annuel != null ? `${euros(chiffrage.gain_annuel)} par an` : 'non chiffré'],
    aFixer,
  ].filter(Boolean);
}

/** Les options côte à côte : [{ id, nom, recommandee, recoit, lignes: [[libellé, valeur]] }] ; rien pour une offre à plat. */
export function optionsChiffrage(chiffrage) {
  if (!Array.isArray(chiffrage?.options)) return [];
  return chiffrage.options.map((o) => ({
    id: o.id,
    nom: o.nom,
    recommandee: o.recommandee === true,
    recoit: o.recoit || null,
    lignes: [
      ['Automatisations', `Pack de ${o.pack}`],
      o.utilisateurs != null && ['Utilisateurs', String(o.utilisateurs)],
      o.mensuel_ht != null && ['Chaque mois', `${euros(o.mensuel_ht)} HT`],
      o.une_fois_ht != null && ['Une seule fois', `${euros(o.une_fois_ht)} HT`],
      o.premiere_annee_ht != null && ['Première année', `${euros(o.premiere_annee_ht)} HT`],
      ['Ce que le client y gagne', o.gain_annuel != null ? `${euros(o.gain_annuel)} par an` : 'non chiffré'],
    ].filter(Boolean),
  }));
}

// ——— le contrôle avant « Valider » : sept points qui alertent (le septième, lot 6), trois qui bloquent (charte terrain, 06/12/2026) ———

/** C'est Teo qui valide ce qui part chez un client ; la relecture revient à un autre associé. */
export const VALIDEUR = 'Teo';
/** Notre prix de la première année ne dépasse pas un cinquième de ce que le client y gagne par an. */
export const PART_MAX = 0.2;
const avantCharte = (p) => Boolean(p?.cree_le) && String(p.cree_le).slice(0, 10) < DEBUT_CHARTE;
/** Depuis ce jour, une proposition à une seule offre dit pourquoi (méthode, point 106). Les propositions d'avant ne sont pas jugées. */
export const DEBUT_OPTIONS = '2026-12-07';
const avantOptions = (p) => Boolean(p?.cree_le) && String(p.cree_le).slice(0, 10) < DEBUT_OPTIONS;
// La raison d'une seule offre, telle que la carte interne « À régler avant l'envoi » l'écrit en une ligne.
const UNE_SEULE_OFFRE = /\b(une )?seule (offre|option|formule)\b|\bun seul perimetre\b|\boffre unique\b|\bpas d'(autre )?options?\b|\bsans options?\b/;
/** L'empreinte du texte relu : s'il change ensuite, la relecture ne vaut plus pour lui. */
export function empreinteTexte(texte) {
  let h = 5381;
  for (const c of String(texte || '')) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
  return h.toString(36);
}
const pourcent = (x) => `${Math.round(x * 100)} %`;
const listeOu = (noms) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} ou ${noms[noms.length - 1]}` : noms[0] || '');
const BUDGET = /disparai\w*\s+(?:de votre |du |de son |de leur )?budget/;
// lot 6 (point 19) : « Le premier périmètre : … » et « Ensuite : … » (ou « L'extension prévue : … »), dans le texte du client.
const PREMIER = /^(?:le )?premier perimetre\b|^d'?abord\s*:/;
const EXTENSION = /^(?:l'?)?extension(?: prevue)?\b|^ensuite\b[^:]{0,40}:/;
// On vend un résultat, pas une installation, des postes ou des jetons (McGrew, YC, ServiceTitan).
const TECHNIQUE = /\b(modules?|installations?|installer|licences?|postes?|jetons?|tokens?|parametrages?|deploiements?|connecteurs?)\b/;

/**
 * Le contrôle d'une proposition, point par point : { points, bloquant, bloques, alertes }.
 * Chaque point : { cle, titre, etat: 'ok' | 'alerte' | 'bloque' | 'neutre', detail, elements? } ; un élément a { id, texte }.
 * r2 : { audit (la fiche d'audit R2 et sa salle), jeu (les réponses), cr (le compte rendu de la R2) }.
 * Ce qu'une personne a confirmé à la main (colonne controle) éteint l'alerte : { scenes: { P1 }, non: { P2 }, demarrer }.
 * Le point « prix » n'alerte plus (08/12/2026) : aucun prix ne se dit en rendez-vous (méthode, point 27), il le lit donc ici
 * pour la première fois. Le point rappelle sa réaction s'il en a parlé en R2. controle.prix (« Le prix a été dit en R2 ») ne
 * se pose plus ; une proposition d'avant le garde, et le point le rappelle comme un fait.
 * Trois points bloquent « Valider » : cinquieme (levé par Teo seul : controle.cinquieme), budget (le texte se corrige),
 * relue ({ par, le, empreinte } posé par l'associé qui relit ; un texte changé depuis ramène une alerte).
 * Le onzième point, « offres » (méthode, point 106, 07/12/2026), alerte sans jamais bloquer : une seule offre sans raison
 * écrite. La raison se lit dans la carte interne, ou se note à la main : controle.offre = { par, le, raison }.
 */
export function controleProposition(p, r2 = {}) {
  const cartes = lireProposition(p?.contenu || '');
  const client = cartes.filter((c) => !c.interne && !c.mail);
  const texteDuClient = client.map((c) => `${c.titre}\n${c.brut}`).join('\n');
  const recoit = client.filter((c) => /ce que vous recevez/.test(plat(c.titre)));
  const cible = recoit.length ? recoit.map((c) => c.brut).join('\n') : texteDuClient;
  const rep = r2.audit?.reponses || {};
  const confirme = objet(p?.controle);
  const points = [];

  // Les scènes de la R2 et son avis sur chacune.
  const { scenes } = scenesDeLaSalle(rep, r2.jeu || null);
  const avis = scenes.map((s) => {
    const a = sceneDe(rep, s.numero);
    return { numero: s.numero, probleme: s.probleme, montre: s.reponse?.titre || null, avis: a.avis, note: texteOuRien(a.note) };
  });
  const reprise = (s) => [s.probleme, s.montre].filter(Boolean).some((t) => promesseReprise(t, cible));
  const ligne = (s) => `${s.numero} · ${libelleAvis(s.avis)}${s.probleme ? ` · ${s.probleme}` : s.montre ? ` · ${s.montre}` : ''}${s.avis === 'ajuster' && s.note ? ` (à ajuster : ${s.note})` : ''}`;
  const ou = recoit.length ? '« Ce que vous recevez »' : 'la proposition';

  // 1. Chaque scène « C'est ça » ou « À ajuster » se retrouve dans « Ce que vous recevez ».
  const validees = avis.filter((s) => s.avis === 'oui' || s.avis === 'ajuster');
  const absentes = validees.filter((s) => !reprise(s) && !confirme.scenes?.[s.numero]);
  points.push({
    cle: 'scenes',
    titre: 'Ce qu’il a validé en R2',
    etat: !validees.length ? 'neutre' : absentes.length ? 'alerte' : 'ok',
    detail: !validees.length
      ? r2.audit ? 'Aucune scène notée « C’est ça » ou « À ajuster » dans la salle de la R2.' : 'Pas de fiche R2 dans l’app : rien à comparer.'
      : absentes.length
        ? `${pluriel(absentes.length, 'scène validée', 'scènes validées')} en R2 ${absentes.length > 1 ? 'ne se retrouvent' : 'ne se retrouve'} pas dans ${ou}.`
        : `${validees.length > 1 ? `Les ${validees.length} scènes validées` : 'La scène validée'} en R2 ${validees.length > 1 ? 'sont reprises' : 'est reprise'} dans ${ou}.`,
    elements: absentes.map((s) => ({ id: s.numero, texte: ligne(s) })),
  });

  // 2. Aucun « Pas prioritaire » ne s'y glisse, sauf si Teo l'a demandé.
  const nonPrio = avis.filter((s) => s.avis === 'non');
  const glisses = nonPrio.filter((s) => reprise(s) && !confirme.non?.[s.numero]);
  points.push({
    cle: 'non',
    titre: '« Pas prioritaire » laissé de côté',
    etat: !nonPrio.length ? 'neutre' : glisses.length ? 'alerte' : 'ok',
    detail: !nonPrio.length
      ? 'Aucune scène notée « Pas prioritaire ».'
      : glisses.length
        ? `${pluriel(glisses.length, 'scène jugée', 'scènes jugées')} « Pas prioritaire » en R2 ${glisses.length > 1 ? 'semblent reprises' : 'semble reprise'} dans ${ou}. À retirer, sauf si Teo l’a demandé.`
        : `${pluriel(nonPrio.length, 'scène', 'scènes')} « Pas prioritaire », hors du périmètre.`,
    elements: glisses.map((s) => ({ id: s.numero, texte: ligne(s) })),
  });

  // 3. Ce qui l'empêcherait de démarrer reçoit une réponse.
  const blocage = texteOuRien(rep[CLE_R2.decision('non')]);
  const repondu = blocage ? promesseReprise(blocage, texteDuClient) : false;
  points.push({
    cle: 'demarrer',
    titre: 'Ce qui l’empêcherait de démarrer',
    etat: !blocage ? 'neutre' : repondu || confirme.demarrer ? 'ok' : 'alerte',
    detail: !blocage
      ? 'Rien de noté dans la salle de la R2.'
      : repondu || confirme.demarrer
        ? `« ${extrait(blocage, 140)} » : la proposition y répond${confirme.demarrer && !repondu ? ` (confirmé par ${confirme.demarrer.par || 'l’équipe'})` : ''}.`
        : `« ${extrait(blocage, 140)} » : la proposition n’y répond pas, ou pas avec ces mots.`,
  });

  // 4. Celui qui doit aussi dire oui a sa page.
  const qui = texteOuRien(rep[CLE_R2.decision('qui')]);
  const page = client.find((c) => /pour (votre |la |sa )?direction/.test(plat(c.titre)));
  points.push({
    cle: 'direction',
    titre: 'La page pour votre direction',
    etat: page ? 'ok' : qui ? 'alerte' : 'neutre',
    detail: page
      ? qui ? `Noté en R2 : ${extrait(qui, 100)}. La carte « ${page.titre} » est là.` : `La carte « ${page.titre} » est là.`
      : qui ? `Noté en R2 : ${extrait(qui, 100)}. Il lui faut la carte « La page pour votre direction ».` : 'Personne d’autre noté en R2 pour dire oui.',
  });

  // 5. Le prix. Aucun ne se dit en rendez-vous (méthode, point 27) : il le lit ici pour la première fois, et ce point ne
  // réclame plus qu'il ait été dit en R2. Il rappelle sa réaction s'il en a parlé, pour que la proposition y réponde. Un
  // dossier d'avant le 08/12/2026 garde ses faits : l'ancienne case de la salle, ou la confirmation à la main (controle.prix).
  const reaction = texteOuRien(rep[CLE_R2.prixReaction]);
  const ditAvant = prixDitAvant(rep);
  points.push({
    cle: 'prix',
    titre: 'Sa réaction au prix, en R2',
    etat: 'neutre',
    detail: reaction
      ? `Il a parlé du prix en R2 : « ${extrait(reaction, 120)} »${ditAvant ? ' (le prix par utilisateur avait été noté comme dit)' : ''}. À garder en tête en relisant le prix : c’est ici qu’il le lit, avec son calcul.`
      : ditAvant
        ? 'Le prix par utilisateur avait été noté comme dit en R2, sans réaction notée.'
        : confirme.prix
          ? `Noté à la main par ${confirme.prix.par || 'l’équipe'} : le prix avait été dit en R2.`
          : 'Rien de noté en R2. Aucun prix ne se dit en rendez-vous : il lit le sien ici pour la première fois, avec son calcul.',
  });

  // 6. « L'essentiel » tient en cinq lignes.
  const essentiel = client.find((c) => /^l'?essentiel/.test(plat(c.titre)));
  const lignes = essentiel ? essentiel.brut.split('\n').filter((l) => l.trim()).length : 0;
  points.push({
    cle: 'essentiel',
    titre: '« L’essentiel » en cinq lignes',
    etat: essentiel && lignes <= 5 ? 'ok' : 'alerte',
    detail: !essentiel ? 'La proposition n’a pas de carte « L’essentiel ».' : lignes > 5 ? `${lignes} lignes : cinq au plus.` : `${pluriel(lignes, 'ligne', 'lignes')}.`,
  });

  // ——— la charte terrain du 06/12/2026 : ces trois points bloquent « Valider » (alertent seulement avant cette date) ———
  const durete = avantCharte(p) ? 'alerte' : 'bloque';
  const le = (valeur) => jourCourt(valeur).toLowerCase();

  // 7. Notre prix : un cinquième au plus de ce qu'il y gagne. Avec des options, chacune est vérifiée.
  const ch = p?.chiffrage || null;
  const offres = Array.isArray(ch?.options)
    ? ch.options.map((o) => ({ nom: o.nom, annee: o.premiere_annee_ht, gain: o.gain_annuel }))
    : ch && (ch.premiere_annee_ht != null || ch.gain_annuel != null)
      ? [{ nom: null, annee: ch.premiere_annee_ht, gain: ch.gain_annuel }]
      : [];
  const parts = offres.map((o) => ({ ...o, part: nombre(o.annee) && nombre(o.gain) && o.gain > 0 ? o.annee / o.gain : null }));
  const trop = parts.filter((o) => o.part != null && o.part > PART_MAX);
  const sansGain = parts.filter((o) => o.part == null);
  const leve = confirme.cinquieme?.par ? confirme.cinquieme : null;
  const dit = (o) => `${o.nom ? `${o.nom} : ` : ''}${euros(o.annee)} HT la première année pour ${euros(o.gain)} de gain par an, soit ${pourcent(o.part)}`;
  points.push({
    cle: 'cinquieme',
    titre: 'Notre prix : un cinquième du gain au plus',
    etat: !offres.length ? 'alerte' : trop.length ? (leve ? 'ok' : durete) : sansGain.length ? 'alerte' : 'ok',
    detail: !offres.length
      ? 'Pas de chiffrage rangé : impossible de dire quelle part de son gain prend notre prix.'
      : trop.length
        ? `${trop.map(dit).join(' ; ')}. ${leve ? `Au-dessus d’un cinquième : règle levée par ${leve.par} le ${le(leve.le)}.` : 'Au-dessus d’un cinquième (20 %) : retirer du contenu, jamais du prix, ou Teo lève la règle pour cette proposition.'}`
        : sansGain.length
          ? `Gain non chiffré${sansGain.some((o) => o.nom) ? ` (${sansGain.map((o) => o.nom).filter(Boolean).join(', ')})` : ''} : la part de notre prix ne se calcule pas. Ses chiffres (temps × fréquence × coût) sont à demander avant l’envoi.`
          : `${parts.map((o) => `${o.nom ? `${o.nom} : ` : ''}${pourcent(o.part)} de son gain`).join(' ; ')}, sous le cinquième.`,
    part: parts.length === 1 ? parts[0].part : null,
    depasse: trop.length > 0,
  });

  // 8. « Ce qui disparaît de votre budget » : les logiciels, les heures ou le prestataire qu'Omega remplace, écrits.
  const carteBudget = client.find((c) => BUDGET.test(plat(c.titre)));
  const propreLigne = (l) => l.replace(/\*\*/g, '').replace(/^\s*[-•]\s*/, '').trim();
  const ligneBudget = carteBudget
    ? carteBudget.brut.split('\n').map(propreLigne).find(Boolean) || null
    : client.flatMap((c) => c.brut.split('\n')).map(propreLigne).find((l) => BUDGET.test(plat(l)) && texteOuRien(l.split(':').slice(1).join(':'))) || null;
  points.push({
    cle: 'budget',
    titre: 'Ce qui disparaît de son budget',
    etat: ligneBudget ? 'ok' : durete,
    detail: ligneBudget
      ? `« ${extrait(ligneBudget, 160)} »`
      : 'La proposition ne dit pas ce qui disparaît de son budget (les logiciels, les heures, le prestataire qu’Omega remplace). Il faut la ligne « Ce qui disparaît de votre budget : … » dans « Ce que vous y gagnez ».',
  });

  // 9. Relue par un associé autre que Teo, de préférence celui qui n'était pas à la R2 : un regard neuf.
  const relecteurs = ASSOCIES.filter((n) => n !== VALIDEUR);
  const presents = plat(rep[CLE_SALLE.participants] || '');
  const absents = presents ? relecteurs.filter((n) => !presents.includes(plat(n))) : [];
  const attendus = absents.length ? absents : relecteurs;
  const relue = confirme.relue?.par ? confirme.relue : null;
  const aJour = relue && relue.empreinte === empreinteTexte(p?.contenu || '');
  // lot 6 (point 35) : relue par quelqu'un qui était à la R2 alors qu'un autre associé n'y était pas : le regard neuf manque.
  const sansRegardNeuf = Boolean(relue && aJour && absents.length && presents.includes(plat(relue.par)) && !absents.includes(relue.par));
  points.push({
    cle: 'relue',
    titre: 'Relue par un associé',
    etat: !relue ? durete : aJour && !sansRegardNeuf ? 'ok' : 'alerte',
    detail: sansRegardNeuf
      ? `Relue par ${relue.par} le ${le(relue.le)}, qui était à la R2. ${listeOu(absents)} n’y était pas : 20 minutes de sa relecture, pour démolir le plan avant que ${VALIDEUR} valide.`
      : !relue
      ? absents.length
        ? `À relire 20 minutes par ${listeOu(absents)}, absent${absents.length > 1 ? 's' : ''} de la R2 : un regard neuf, qui cherche ce qui ne tient pas, avant que ${VALIDEUR} valide.`
        : presents
          ? `À relire par ${listeOu(relecteurs)} avant que ${VALIDEUR} valide (tous étaient à la R2).`
          : `À relire par ${listeOu(relecteurs)} avant que ${VALIDEUR} valide (les participants de la R2 ne sont pas notés).`
      : aJour
        ? `Relue par ${relue.par} le ${le(relue.le)}.`
        : `Relue par ${relue.par} le ${le(relue.le)}, mais le texte a changé depuis : à relire.`,
    attendus,
  });

  // 10. Lot 6 (point 19) : le premier périmètre et l'extension prévue, écrits comme des résultats qu'il verra.
  const lignesClient = client.flatMap((c) => c.brut.split('\n')).map(propreLigne).filter(Boolean);
  const premier = lignesClient.find((l) => PREMIER.test(plat(l))) || null;
  const extension = lignesClient.find((l) => EXTENSION.test(plat(l))) || null;
  const techniques = [premier, extension].filter((l) => l && TECHNIQUE.test(plat(l.split(':').slice(1).join(':'))));
  const manquent = [!premier && '« Le premier périmètre : … »', !extension && '« Ensuite : … » (l’extension prévue)'].filter(Boolean);
  points.push({
    cle: 'perimetre',
    titre: 'Premier périmètre et extension, en résultats',
    etat: !manquent.length && !techniques.length ? 'ok' : 'alerte',
    detail: manquent.length
      ? `Il manque ${manquent.join(' et ')} dans « Pour démarrer » : ce qu’il reçoit d’abord, puis ce qui s’ajoute quand ça tourne, écrits comme ce qu’il verra (« vos devis SAV relancés à J+3 »), jamais comme un module.`
      : techniques.length
        ? `Écrit comme une installation : ${techniques.map((l) => `« ${extrait(l, 110)} »`).join(' ; ')}. Dire le résultat qu’il verra, pas le module, les postes ou les jetons.`
        : `« ${extrait(premier, 110)} » · « ${extrait(extension, 110)} »`,
  });

  // 11. Méthode, point 106 : deux ou trois options chaque fois qu'un choix réel existe. Une seule offre reste juste quand
  // un seul périmètre tient, à condition de l'écrire : sinon il ne discutera que du prix. Alerte, jamais un blocage.
  const nomsOptions = Array.isArray(ch?.options) ? ch.options.map((o) => texteOuRien(o?.nom)).filter(Boolean) : [];
  const nbOptions = Array.isArray(ch?.options) ? ch.options.length : 0;
  // Sans chiffrage rangé, le texte du client fait foi : « Option A », « Option B » dans « Le prix ».
  const cartePrix = client.find((c) => /\bprix\b/.test(plat(c.titre)));
  const optionsEcrites = new Set([...plat(cartePrix ? cartePrix.brut : texteDuClient).matchAll(/\boption\s+([a-c1-3])\b/g)].map((m) => m[1])).size;
  const plusieurs = nbOptions >= 2 || (!ch && optionsEcrites >= 2);
  const interne = cartes.filter((c) => c.interne).flatMap((c) => c.brut.split('\n')).map(propreLigne).filter(Boolean);
  const raisonEcrite = interne.find((l) => UNE_SEULE_OFFRE.test(plat(l))) || null;
  const raisonNotee = texteOuRien(confirme.offre?.raison) ? confirme.offre : null;
  points.push({
    cle: 'offres',
    titre: 'Deux ou trois options, ou la raison d’une seule',
    etat: plusieurs || raisonEcrite || raisonNotee ? 'ok' : avantOptions(p) ? 'neutre' : 'alerte',
    detail: plusieurs
      ? `${pluriel(nbOptions || optionsEcrites, 'option', 'options')} côte à côte${nomsOptions.length ? ` : ${nomsOptions.join(' ; ')}` : ''}.`
      : raisonNotee
        ? `Une seule offre : « ${extrait(raisonNotee.raison, 160)} » (noté par ${raisonNotee.par || 'l’équipe'}${raisonNotee.le ? ` le ${le(raisonNotee.le)}` : ''}).`
        : raisonEcrite
          ? `Une seule offre, et la raison est écrite : « ${extrait(raisonEcrite, 160)} »`
          : avantOptions(p)
            ? 'Une seule offre. Proposition écrite avant le 7 décembre 2026 : la règle des deux ou trois options ne la juge pas.'
            : 'Une seule offre, sans raison écrite : il ne discutera que du prix. Proposer deux ou trois options dès qu’un choix réel existe (garder son logiciel et l’entourer, ou le remplacer ; le premier périmètre seul, ou avec la suite). Si un seul périmètre tient, écrire pourquoi en une ligne.',
    seule: !plusieurs,
  });

  // La date courte finit par un point (« 6 déc. ») : pas de second point derrière.
  for (const x of points) x.detail = x.detail.replace(/\.\.(\s|$)/g, '.$1');
  return { points, bloquant: points.some((x) => x.etat === 'bloque'), bloques: points.filter((x) => x.etat === 'bloque').length, alertes: points.filter((x) => x.etat === 'alerte').length };
}

/** Le contrôle en quelques lignes, pour Claude (pont). */
export function controleLisibleProposition(c) {
  return c.points
    .filter((x) => x.etat === 'alerte' || x.etat === 'bloque')
    .sort((a, b) => (a.etat === 'bloque' ? 0 : 1) - (b.etat === 'bloque' ? 0 : 1))
    .map((x) => `${x.etat === 'bloque' ? 'BLOQUE « Valider »' : 'alerte'} · ${x.titre} : ${x.detail}${x.elements?.length ? ` ${x.elements.map((e) => e.texte).join(' ; ')}` : ''}`);
}

// ——— où en est une proposition ———
/** « a-valider », « validee » ou « envoyee ». */
export const phaseProposition = (p) => (p.envoyee_le ? 'envoyee' : p.validee_le ? 'validee' : 'a-valider');
const le = (valeur) => jourCourt(valeur).toLowerCase();
/** « À valider », « Validée par Teo le mer. 3 déc. », « Envoyée par Teo le jeu. 4 déc. ». */
export function etatProposition(p) {
  if (p.envoyee_le) return `Envoyée${p.envoyee_par ? ` par ${p.envoyee_par}` : ''} le ${le(p.envoyee_le)}`;
  if (p.validee_le) return `Validée${p.validee_par ? ` par ${p.validee_par}` : ''} le ${le(p.validee_le)}, à envoyer`;
  return 'À valider';
}
