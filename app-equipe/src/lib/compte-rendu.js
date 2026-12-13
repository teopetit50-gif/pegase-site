// Le compte rendu suivi jusqu'au bout : étape « Compte rendu » du parcours (Teo, 04/12/2026).
// Cinq choses, toutes calculées ici, sans réseau, pour l'écran (src/ecrans/CompteRendu.jsx), la page Aujourd'hui et le pont :
//   1. le compte à rebours : le compte rendu est dû le jour même si le rendez-vous finit avant 15 h, sinon le lendemain ouvré à 10 h ;
//   2. les preuves : chaque citation et chaque chiffre porte un repère [12:34] ; on vérifie qu'il se trouve dans la transcription ;
//   3. le contrôle avant « Relu » : promesses reprises, inconnus listés, chiffres sourcés, mail propre, plan daté.
//      Il alerte sans bloquer, sauf trois choses qui empêchent de marquer « Relu » : une promesse oubliée et, après une R1
//      (charte terrain du 06/12/2026, règles 1 et 4), un problème sans « patron ou facile » ni chiffre « par an »,
//      ou « Qui décide » sans les trois noms et le budget ;
//   4. le mail de suivi tiré de sa carte (objet et texte), pour la page Mail de l'app ;
//   5. le plan d'action tiré de « La suite » : une ligne par action, qui, quoi, pour quand, chez nous ou chez lui.
// La vérification est volontairement simple et lisible (mots en commun, nombres identiques) : elle signale, une personne tranche.
import { ligneDeCarte, lireFiche, sansGras } from './audit.js';
import { finRdv } from './dates.js';
import { AXES, CLE, liste } from './salle.js';
import { secondes as versSecondes } from './transcriptions.js';
import { pointScenesR2 } from './r2.js';
import { tableauDesProblemes } from './reponses.js';

export const HEURE_LIMITE = 15;
export const HEURE_SOIR = 19;
export const HEURE_LENDEMAIN = 10;
/** Les rendez-vous plus anciens ne réclament plus de compte rendu sur la page Aujourd'hui. */
export const FENETRE_JOURS = 14;
/** Un repère [12:34] est juste si la phrase se trouve à 90 secondes près. */
export const ECART_PREUVE = 90;
const SEUIL = 0.7;
const MOTS_MAIL = 160;

// ——— le texte à plat : sans accents, sans majuscules, apostrophes droites ———
export const plat = (t) => String(t || '').replace(/[’‘]/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();

const MOTS_VIDES = new Set(
  ('les des une un le la de du et en au aux pour par sur dans avec que qui quoi est sont pas plus nous vous ils elle elles lui leur leurs son ses sa mon ma mes ton ta tes '
    + 'notre nos votre vos ce cet cette ces tout tous toute toutes mais donc car comme on ont etre avoir fait faire bien tres cela ca sont etait ete aussi alors oui non '
    + 'peu meme deja encore quand ici the and').split(' '),
);
/** Les mots qui portent le sens d'une phrase (les nombres comptent, quelle que soit leur longueur). */
export function mots(texte, min = 3) {
  return plat(texte)
    .replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1')
    .replace(/[^a-z0-9%€]+/g, ' ')
    .split(' ')
    .filter((m) => m && (/\d/.test(m) || (m.length >= min && !MOTS_VIDES.has(m))));
}

const REPERE = /\[((?:\d{1,2}:)?\d{1,2}:\d{2})\]/g;
const CITATION = /[«“"]\s*([^«»“”"]{3,}?)\s*[»”"]/g;
const NOMBRE = /\d{1,3}(?:[\s  .]\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?/g;

/** Les nombres d'un texte, écrits d'une seule façon : « 3 000 » → 3000, « 1,5 » → 1.5. Les repères et les P1, P2 ne comptent pas. */
export function nombres(texte) {
  const propre = String(texte || '').replace(REPERE, ' ').replace(/\bP\d+\b/g, ' ');
  return [...propre.matchAll(NOMBRE)].map(([n]) => {
    const sansMilliers = /^\d{1,3}(?:[\s  .]\d{3})+/.test(n) ? n.replace(/[\s  .]/g, '') : n;
    return String(Number(sansMilliers.replace(',', '.')));
  });
}
const jeuNombres = (texte) => new Set(nombres(texte));

// ——— 1. le compte à rebours ———

/** L'heure de fin réelle notée dans la salle du rendez-vous, sinon rien. */
function finSalle(audit) {
  const v = audit?.reponses?.[CLE.fin];
  const d = v ? new Date(v) : null;
  return d && !Number.isNaN(d.getTime()) ? d : null;
}

/** Fini avant 15 h : dû le jour même à 19 h. Sinon le lendemain ouvré à 10 h. */
export function echeanceCompteRendu(fin) {
  const f = new Date(fin);
  if (f.getHours() < HEURE_LIMITE) return new Date(f.getFullYear(), f.getMonth(), f.getDate(), HEURE_SOIR, 0);
  let d = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 1, HEURE_LENDEMAIN, 0);
  while (d.getDay() === 0 || d.getDay() === 6) d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, HEURE_LENDEMAIN, 0);
  return d;
}

/** « reste 3 h 20 », « en retard de 2 j ». */
export function rebours(echeance, maintenant = new Date()) {
  const ecart = new Date(echeance) - maintenant;
  const retard = ecart < 0;
  const min = Math.round(Math.abs(ecart) / 60000);
  const duree = min < 60 ? `${min} min` : min < 1440 ? `${Math.floor(min / 60)} h${min % 60 ? ` ${String(min % 60).padStart(2, '0')}` : ''}` : `${Math.round(min / 1440)} j`;
  return { retard, texte: retard ? `en retard de ${duree}` : `reste ${duree}` };
}

export const aUnMail = (cr) => /^##\s*mail\b/im.test(cr?.contenu || '');

/** Le compte rendu d'un rendez-vous : celui qui le nomme, celui de sa fiche d'audit, ou celui écrit après lui sans rendez-vous. */
export function compteRenduDuRdv(comptesRendus, rdv, audit) {
  const vivants = (comptesRendus || []).filter((c) => !c.supprime_le && c.client_id === rdv.client_id);
  return (
    vivants.find((c) => c.rdv_id === rdv.id)
    || (audit && vivants.find((c) => c.audit_id === audit.id))
    || vivants.find((c) => !c.rdv_id && !c.audit_id && new Date(c.cree_le) >= new Date(rdv.debut))
    || null
  );
}

/** Où en est le compte rendu d'un rendez-vous : à écrire, à relire, mail à envoyer, ou fait. */
export function etapeCompteRendu(cr) {
  if (!cr) return 'a_ecrire';
  if (!cr.relu_le) return 'a_relire';
  if (aUnMail(cr) && !cr.mail_envoye_le) return 'a_envoyer';
  return 'fait';
}
export const ETAPES_CR = { a_ecrire: 'À écrire', a_relire: 'À relire', a_envoyer: 'Mail à envoyer', fait: 'Fait' };
const PROSPECTS = ['nouveau', 'contacte', 'rdv'];

/**
 * Les rendez-vous de vente passés depuis moins de quinze jours dont le compte rendu n'est pas bouclé
 * (écrit, relu, mail parti). Un rendez-vous de vente est un rendez-vous ou un appel avec un prospect,
 * ou avec un client dont ce rendez-vous a une fiche d'audit, une transcription ou un compte rendu. Les plus pressés d'abord.
 */
export function comptesRendusAFaire(etat, maintenant = new Date()) {
  const depuis = maintenant.getTime() - FENETRE_JOURS * 86400000;
  const audits = (etat.audits || []).filter((a) => !a.supprime_le);
  const transcriptions = (etat.transcriptions || []).filter((t) => !t.supprime_le);
  const clients = new Map((etat.clients || []).map((c) => [c.id, c]));
  const res = [];
  for (const r of etat.rdv || []) {
    if (!r.client_id || r.annule_le || r.supprime_le || r.type === 'recontact') continue;
    const audit = audits.find((a) => a.rdv_id === r.id) || null;
    const fin = finSalle(audit) || finRdv(r);
    if (fin > maintenant || fin.getTime() < depuis) continue;
    const transcription = transcriptions.find((t) => t.rdv_id === r.id) || null;
    const cr = compteRenduDuRdv(etat.comptesRendus, r, audit);
    // Un rendez-vous de vente : il a une fiche d'audit, une transcription ou un compte rendu, ou le client est encore un prospect.
    if (!audit && !transcription && !cr && !PROSPECTS.includes(clients.get(r.client_id)?.statut)) continue;
    const etape = etapeCompteRendu(cr);
    if (etape === 'fait') continue;
    const echeance = echeanceCompteRendu(fin);
    res.push({ rdv: r, client: clients.get(r.client_id) || null, audit, transcription, cr, etape, fin, echeance, ...rebours(echeance, maintenant) });
  }
  return res.sort((a, b) => a.echeance - b.echeance);
}

// ——— 2. les preuves ———

/** Les repères d'une ligne, avec la citation qui les précède (« … » [12:34]) et le texte d'avant. */
export function reperesDeLigne(ligne) {
  const res = [];
  let debut = 0;
  for (const m of String(ligne || '').matchAll(REPERE)) {
    const avant = ligne.slice(debut, m.index);
    const citations = [...avant.matchAll(CITATION)];
    res.push({ heure: m[1], t: versSecondes(m[1]), citation: citations.length ? citations[citations.length - 1][1].trim() : null, avant: avant.trim() });
    debut = m.index + m[0].length;
  }
  return res;
}

/** Les répliques prêtes à comparer : leurs mots et leurs nombres. */
export function preparer(repliques) {
  return (repliques || []).map((r) => {
    const texte = `${r.qui || ''} ${r.texte}`;
    return { ...r, mots: new Set(mots(texte)), nombres: jeuNombres(r.texte) };
  });
}

function scoreMots(citation, jeu) {
  const cherches = [...new Set(mots(citation))];
  if (!cherches.length) return 0;
  return cherches.filter((m) => jeu.has(m)).length / cherches.length;
}
const union = (liste, cle) => {
  const jeu = new Set();
  for (const r of liste) for (const x of r[cle]) jeu.add(x);
  return jeu;
};

/** La réplique où tombe un instant : la dernière qui commence avant lui (ou la première). */
export function repliqueA(preparees, t) {
  let choisie = null;
  for (const r of preparees) {
    if (r.t == null) continue;
    if (r.t <= t) choisie = r;
    else break;
  }
  return choisie || preparees.find((r) => r.t != null) || preparees[0] || null;
}

/**
 * La réplique qui porte le mieux une citation : seule d'abord, sinon avec la suivante (une phrase coupée en deux).
 * Avec « vers », à score égal, la plus proche de cet instant.
 */
function meilleureReplique(citation, liste, seuil, vers = null) {
  let mieux = null;
  for (let k = 0; k < liste.length; k += 1) {
    const seule = scoreMots(citation, liste[k].mots);
    const paire = k + 1 < liste.length ? scoreMots(citation, union([liste[k], liste[k + 1]], 'mots')) : 0;
    let cand = null;
    if (seule >= seuil && seule > 0) cand = { r: liste[k], s: 1 + seule };
    else if (paire >= seuil && paire > 0) cand = { r: scoreMots(citation, liste[k + 1].mots) > seule ? liste[k + 1] : liste[k], s: paire };
    if (!cand) continue;
    const plusProche = vers != null && mieux && cand.s === mieux.s && Math.abs(cand.r.t - vers) < Math.abs(mieux.r.t - vers);
    if (!mieux || cand.s > mieux.s || plusProche) mieux = cand;
  }
  return mieux;
}

/**
 * Un repère vérifié : trouvee (la phrase ou le chiffre est là, à 90 s près), ailleurs (il est dans la transcription,
 * mais pas à cette minute), introuvable, repere (un instant sans citation ni chiffre : rien à vérifier),
 * sans_transcription. « i » est la réplique à ouvrir.
 */
export function verifierRepere(repere, preparees) {
  if (!preparees?.length) return { ...repere, etat: 'sans_transcription', i: null };
  const avecHeures = preparees.some((r) => r.t != null);
  const ici = avecHeures ? repliqueA(preparees, repere.t) : null;
  const fenetre = avecHeures ? preparees.filter((r) => r.t != null && ((r.t >= repere.t - ECART_PREUVE && r.t <= repere.t + ECART_PREUVE) || r === ici)) : [];
  const nums = repere.citation ? [] : nombres(repere.avant);

  if (repere.citation) {
    if (fenetre.length && scoreMots(repere.citation, union(fenetre, 'mots')) >= SEUIL) {
      const meilleure = meilleureReplique(repere.citation, fenetre, 0, repere.t);
      return { ...repere, etat: 'trouvee', i: (meilleure?.r || ici).i };
    }
    const mieux = meilleureReplique(repere.citation, preparees, SEUIL);
    if (mieux) return { ...repere, etat: avecHeures ? 'ailleurs' : 'trouvee', i: mieux.r.i, juste: mieux.r.heure || null };
    return { ...repere, etat: 'introuvable', i: ici?.i ?? null };
  }
  if (nums.length) {
    if (fenetre.length) {
      const jeu = union(fenetre, 'nombres');
      if (nums.every((n) => jeu.has(n))) return { ...repere, etat: 'trouvee', i: (fenetre.find((r) => nums.some((n) => r.nombres.has(n))) || ici).i };
    }
    const tous = union(preparees, 'nombres');
    if (nums.every((n) => tous.has(n))) {
      const r = preparees.find((x) => x.nombres.has(nums[0]));
      return { ...repere, etat: avecHeures ? 'ailleurs' : 'trouvee', i: r?.i ?? null, juste: r?.heure || null };
    }
    return { ...repere, etat: 'introuvable', i: ici?.i ?? null };
  }
  return { ...repere, etat: 'repere', i: ici?.i ?? null };
}

/** Tous les repères du compte rendu, carte par carte, vérifiés ; et les citations qui n'en ont pas. */
export function preuvesCompteRendu(contenu, preparees) {
  const liste = [];
  const sansRepere = [];
  const dansLeMail = [];
  let carte = null;
  let mail = false;
  for (const brute of String(contenu || '').split('\n')) {
    const titre = brute.trim().match(/^##\s+(.+)$/);
    // La ligne sans sa puce (« - », « > », « 1. ») ni son gras : c'est elle qu'on montre.
    const ligne = brute.trim().replace(/^(?:[-*>]|\d+\.)\s+/, '').replace(/\*\*/g, '');
    if (titre) {
      carte = titre[1].trim();
      mail = /^mail\b/.test(plat(carte));
      continue;
    }
    if (!ligne) continue;
    const reperes = reperesDeLigne(ligne);
    if (mail) {
      if (reperes.length) dansLeMail.push(ligne);
      continue;
    }
    for (const r of reperes) liste.push({ carte, ligne, ...verifierRepere(r, preparees) });
    if (!reperes.length) {
      const citations = [...ligne.matchAll(CITATION)].map((m) => m[1]).filter((c) => c.split(/\s+/).length >= 4);
      if (citations.length) sansRepere.push({ carte, ligne, citation: citations[0] });
    }
  }
  const compte = { trouvee: 0, ailleurs: 0, introuvable: 0, repere: 0, sans_transcription: 0 };
  for (const p of liste) compte[p.etat] += 1;
  return { liste, compte, sansRepere, dansLeMail };
}

// ——— 4. le mail de suivi ———

/** Le mail de la carte « Mail de suivi » : l'objet (la ligne « Objet : … ») et le texte, sans gras. */
export function mailDuCompteRendu(contenu) {
  const carte = lireFiche(contenu || '', { lecture: true }).find((c) => c.mail);
  if (!carte) return null;
  const lignes = sansGras(carte.brut).replace(/^```\w*$/gm, '').split('\n');
  const premiere = lignes.findIndex((l) => l.trim());
  const m = premiere >= 0 ? lignes[premiere].match(/^\s*objet\s*:\s*(.+)$/i) : null;
  if (m) lignes.splice(premiere, 1);
  return { titre: carte.titre, objet: m ? m[1].trim() : '', texte: lignes.join('\n').replace(/\n{3,}/g, '\n\n').trim() };
}

const DATE_DANS_LE_TEXTE = /\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|demain|apres-demain|semaine prochaine|janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)\b|\b\d{1,2}\/\d{1,2}\b|\b\d{1,2}\s?h(\d{2})?\b/;
const FORMULES_CREUSES = ["n'hesitez pas", 'suite a notre echange', 'je me permets', 'revenir vers nous', 'revenir vers vous'];
const NOMS_INTERDITS = /\b(erx|reput|cashd|filed|offload)\b/;

/** Ce qui cloche dans le mail : trop long, sans date, une formule creuse, un repère oublié, un nom interdit. */
export function defautsDuMail(mail) {
  if (!mail) return [];
  const t = plat(mail.texte);
  const defauts = [];
  const n = mail.texte.split(/\s+/).filter(Boolean).length;
  if (!mail.objet) defauts.push('Il n’a pas de ligne « Objet : ».');
  if (n > MOTS_MAIL) defauts.push(`Il fait ${n} mots : 150 au plus.`);
  if (!DATE_DANS_LE_TEXTE.test(t)) defauts.push('Il ne donne pas de date pour la prochaine étape.');
  const creuses = FORMULES_CREUSES.filter((f) => t.includes(f));
  if (creuses.length) defauts.push(`Formule creuse : « ${creuses[0]} ».`);
  if (NOMS_INTERDITS.test(t)) defauts.push('Il cite un nom qu’on ne dit plus (ERX, REPUT, CASHD, FILED, OFFLOAD).');
  if (new RegExp(REPERE.source).test(mail.texte)) defauts.push('Il garde un repère [mm:ss] : à retirer.');
  return defauts;
}

// ——— 5. le plan d'action ———

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MOIS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];
const cle = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const jourSeul = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** La première date écrite dans un texte (« jeudi 10 décembre », « le 8/12 », « demain », « vendredi »), en AAAA-MM-JJ, ou null. */
export function dateDans(texte, reference = new Date()) {
  const t = plat(texte);
  const ref = jourSeul(new Date(reference));
  const trouvees = [];
  const ajouter = (index, d) => d && !Number.isNaN(d.getTime()) && trouvees.push({ index, d });
  const annee = (j, m, a) => {
    if (a) return new Date(a < 100 ? 2000 + a : a, m, j);
    const d = new Date(ref.getFullYear(), m, j);
    return d < new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() - 30) ? new Date(ref.getFullYear() + 1, m, j) : d;
  };
  for (const m of t.matchAll(new RegExp(`\\b(\\d{1,2})(?:er)?\\s+(${MOIS.join('|')})(?:\\s+(\\d{4}))?`, 'g'))) ajouter(m.index, annee(Number(m[1]), MOIS.indexOf(m[2]), m[3] && Number(m[3])));
  for (const m of t.matchAll(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/g)) {
    if (Number(m[2]) >= 1 && Number(m[2]) <= 12) ajouter(m.index, annee(Number(m[1]), Number(m[2]) - 1, m[3] && Number(m[3])));
  }
  for (const m of t.matchAll(/\b(apres-demain|demain|aujourd'hui|ce soir)\b/g)) {
    ajouter(m.index, new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() + (m[1] === 'demain' ? 1 : m[1] === 'apres-demain' ? 2 : 0)));
  }
  for (const m of t.matchAll(new RegExp(`\\b(${JOURS.join('|')})\\b(?!\\s+\\d)`, 'g'))) {
    let n = (JOURS.indexOf(m[1]) - ref.getDay() + 7) % 7;
    if (n === 0) n = 7;
    ajouter(m.index, new Date(ref.getFullYear(), ref.getMonth(), ref.getDate() + n));
  }
  if (!trouvees.length) return null;
  return cle(trouvees.sort((a, b) => a.index - b.index)[0].d);
}

const CLIENT = /^(lui|elle|eux|le client|la cliente|client|cliente|chez lui|chez eux|de son cote)$/;
const nouvelId = () => Math.random().toString(36).slice(2, 10);

/** Une ligne d'action propre : rien d'autre que les champs connus, des textes courts. */
export function ligneDePlan(x = {}) {
  return {
    id: String(x.id || nouvelId()).slice(0, 40),
    cote: x.cote === 'client' ? 'client' : 'omega',
    qui: String(x.qui || '').trim().slice(0, 80),
    quoi: String(x.quoi || '').trim().slice(0, 500),
    echeance: /^\d{4}-\d{2}-\d{2}$/.test(x.echeance || '') ? x.echeance : null,
    fait_le: x.fait_le || null,
    fait_par: x.fait_par || null,
  };
}

/** Les lignes de « La suite » (« **Qui** : quoi, pour quand ») en plan d'action. Les dates écrites en toutes lettres sont lues. */
export function planDepuisSuite(contenu, { reference = new Date(), contacts = [] } = {}) {
  const carte = lireFiche(contenu || '', { lecture: true }).find((c) => /^(la )?suite\b/.test(plat(c.titre)));
  if (!carte) return [];
  const noms = contacts.map((n) => plat(n).trim()).filter(Boolean);
  return carte.elements
    .filter((e) => e.type === 'info')
    .map((e) => {
      const m = e.texte.match(/^\*\*(.+?)\*\*\s*:?\s*(.*)$/);
      const qui = (m ? m[1] : '').trim();
      const quoi = sansGras(m ? m[2] : e.texte).trim();
      const q = plat(qui);
      const cote = CLIENT.test(q) || noms.some((n) => n && (q === n || n.split(/\s+/).includes(q))) ? 'client' : 'omega';
      return ligneDePlan({ cote, qui: qui || (cote === 'client' ? 'Lui' : ''), quoi, echeance: dateDans(quoi, reference) });
    })
    .filter((l) => l.quoi);
}

// ——— 3. le contrôle avant « Relu » ———

/** Les mots qui disent qu'un point de qualification est listé parmi ce qu'on ne sait pas. */
const MOTS_AXES = {
  priorites: ['priorit', 'objectif', 'cette annee', "l'annee"],
  argent: ['gagne', 'marge', 'rentab', 'argent', 'perd'],
  porteur: ['porte', 'porteur', 'au quotidien', 'chef de projet', 'referent', 'pilote'],
  frein: ['frein', 'bloqu', 'reticen', 'opposition', 'informatique', 'integrateur', 'expert-comptable', 'comptable'],
  douleur: ['cout', 'coute', 'douleur', 'perd', 'heures', 'argent', 'chiffr'],
  impact: ['touche', 'subit', 'impact', 'concerne', 'consequence', 'si rien ne change'],
  decideur: ['signe', 'decide', 'decideur', 'dire oui', 'valid', 'direction', 'associe', 'dirigeant'],
  decision: ['decision', 'etape', 'processus', 'comite', 'circuit'],
  criteres: ['critere', 'choisir', 'choix', 'reussite', 'priorite'],
  calendrier: ['date', 'quand', 'calendrier', 'echeance', 'delai', 'saison', 'cloture', 'renouvellement'],
  budget: ['budget', 'enveloppe', 'prix', 'paie', 'paye', 'combien', 'tarif', 'abonnement'],
  concurrence: ['concurren', 'autre solution', 'autres solutions', 'interne', 'odoo', 'compar', 'autre logiciel', 'autres logiciels', 'prestataire'],
};

const rempli = (v) => typeof v === 'string' && v.trim() !== '';

/** Une promesse est reprise si l'essentiel de ses mots se retrouve dans la suite, le plan ou le mail. */
const MOTS_DE_DATE = new Set([...JOURS, ...MOIS, 'avant', 'demain', 'semaine', 'prochain', 'prochaine', 'apres']);
export function promesseReprise(promesse, cible) {
  // Les dates se reformulent (« avant jeudi » → « d'ici le 10 décembre ») : seuls les mots de l'action comptent.
  const cherches = [...new Set(mots(promesse, 4))].filter((m) => !/^\d+([.,]\d+)?$/.test(m) && !MOTS_DE_DATE.has(m));
  if (!cherches.length) return true;
  const jeu = new Set(mots(cible, 4));
  const trouves = cherches.filter((m) => jeu.has(m) || [...jeu].some((x) => x.length >= 5 && m.length >= 5 && (x.startsWith(m.slice(0, 5)) || m.startsWith(x.slice(0, 5)))));
  return cherches.length <= 2 ? trouves.length === cherches.length : trouves.length / cherches.length >= 0.6;
}

// ——— la charte terrain du 06/12/2026 : ce qu'un compte rendu de R1 doit dire avant « Relu » ———
/** Avant ce jour, les comptes rendus n'avaient ni ces colonnes ni ces lignes : ils sont signalés sans bloquer. */
export const DEBUT_CHARTE = '2026-12-06';
const avantCharte = (cr) => Boolean(cr?.cree_le) && String(cr.cree_le).slice(0, 10) < DEBUT_CHARTE;
/** Les quatre lignes de « Qui décide » (règle 4). « Non abordé » est une réponse : seule une ligne absente ou vide manque. */
export const DECIDEURS = [
  { cle: 'signe', titre: 'Qui signe', dit: 'qui signe', motif: /^qui signe\b/ },
  { cle: 'porte', titre: 'Qui porte le projet', dit: 'qui porte le projet', motif: /^qui porte\b/ },
  { cle: 'freine', titre: 'Qui peut freiner', dit: 'qui peut freiner', motif: /^qui (peut )?frein/ },
  { cle: 'budget', titre: 'Budget', dit: 'le budget', motif: /^(le )?budget\b/ },
];
const NON_ABORDE = /^non (aborde|dit|connu|demande)|^inconnu|^on ne sait pas|^a demander/;

/** « Qui décide » d'un compte rendu : { carte, lignes: [{ cle, titre, valeur, nonAborde }] } (valeur vide si la ligne manque). */
export function quiDecide(cartes) {
  const carte = cartes.find((c) => /qui decide/.test(plat(c.titre)));
  const lignes = DECIDEURS.map((d) => {
    let valeur = '';
    for (const brute of String(carte?.brut || '').split('\n')) {
      const m = /^\s*(?:[-*]|\d+\.)\s+(.*)$/.exec(brute);
      if (!m) continue;
      const [etiquette, ...reste] = sansGras(m[1]).split(/\s*:\s*/);
      if (!d.motif.test(plat(etiquette).trim())) continue;
      valeur = reste.join(' : ').trim();
      break;
    }
    if (/^\[.*\]$/.test(valeur)) valeur = '';
    return { cle: d.cle, titre: d.titre, dit: d.dit, valeur, nonAborde: Boolean(valeur) && NON_ABORDE.test(plat(valeur)) };
  });
  return { carte: Boolean(carte), lignes };
}

/** Le point « Les problèmes » : chaque ligne dit patron ou facile, et son chiffre sur un an (règle 1). */
/**
 * La preuve qu'il demande, telle que le compte rendu l'écrit (méthode, point 103). Après une R1 : la ligne « Ce qu'il lui
 * faut voir pour se décider » de la carte « Qui décide ». Après une R2 : la ligne « La preuve qu'il demande avant de
 * signer » de la carte « La décision ». Elle se lit à part des quatre lignes de `DECIDEURS` : absente (un compte rendu
 * écrit avant le 07/12/2026), elle ne bloque rien et il n'y a rien à montrer.
 * Rend { valeur, nonAborde, source: 'r1' | 'r2' } ou null.
 */
export function preuveDemandee(contenu) {
  const r2 = ligneDeCarte(contenu, /^(la )?decision\b/, /^la preuve qu'il demande|^preuve demandee/);
  const r1 = r2 ? '' : ligneDeCarte(contenu, /qui decide/, /ce qu'il lui faut voir|^la preuve qu'il demande/);
  const valeur = r2 || r1;
  if (!valeur) return null;
  return { valeur, nonAborde: NON_ABORDE.test(plat(valeur)), source: r2 ? 'r2' : 'r1' };
}

const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const NON_CONFIRME = /\b(non|pas|jamais) (encore )?confirme|\ba (faire )?confirmer/;

/**
 * Les chiffres du tableau des problèmes et leur marque « confirmé par lui » (méthode, point 100). Le mail de suivi lui
 * renvoie ses chiffres avec « Ces chiffres sont-ils justes ? » ; quand il a répondu, un associé coche la ligne, et la
 * proposition peut écrire « d'après vos chiffres, confirmés le … ». Un chiffre confirmé ne se rediscute pas au moment du prix.
 * La marque vit dans le contrôle du compte rendu : controle.confirmes[P1] = { par, le, dit_le? } (dit_le : la date de sa
 * réponse au mail, quand l'app l'a trouvée). Le texte peut aussi la porter : « confirmé par mail le 9/12 » dans la
 * colonne « D'où vient le chiffre ». Une ligne sans chiffre (ni coût chiffré ni « par an ») n'a rien à confirmer.
 * Rend { trouve, lignes: [{ numero, probleme, cout, par_an, source, chiffre, confirme }], total, confirmes }.
 */
export function chiffresAConfirmer(cr) {
  const t = tableauDesProblemes(cr?.contenu || '');
  const marques = objet(objet(cr?.controle).confirmes);
  const lignes = t.problemes.map((p) => {
    const source = t.sources?.[p.numero] || '';
    const chiffre = Boolean(p.par_an && nombres(p.par_an).length) || nombres(p.cout).length > 0;
    const m = objet(marques[p.numero]);
    const dansLeTexte = /\bconfirme/.test(plat(source)) && !NON_CONFIRME.test(plat(source));
    const confirme = m.le ? { par: m.par || null, le: m.le, dit_le: m.dit_le || null, ecrit: false } : dansLeTexte ? { par: null, le: null, dit_le: null, ecrit: true } : null;
    return { numero: p.numero, probleme: p.probleme, cout: p.cout, par_an: p.par_an, source, chiffre, confirme };
  });
  const chiffrees = lignes.filter((l) => l.chiffre);
  return { trouve: t.trouve, lignes, total: chiffrees.length, confirmes: chiffrees.filter((l) => l.confirme).length };
}

/** Le contrôle après une coche ou une décoche de « confirmé par lui » sur une ligne du tableau. */
export function marquerChiffre(controle, numero, oui, { par = null, ditLe = null, instant = new Date() } = {}) {
  const avant = objet(controle);
  const confirmes = { ...objet(avant.confirmes) };
  if (oui) confirmes[numero] = { par: par || null, le: new Date(instant).toISOString(), ...(ditLe ? { dit_le: ditLe } : {}) };
  else delete confirmes[numero];
  return { ...avant, confirmes };
}

function pointProblemes(contenu, durete) {
  const t = tableauDesProblemes(contenu);
  const colonnes = [!t.colonnes.patron && '« Patron ou facile »', !t.colonnes.parAn && '« Par an »'].filter(Boolean);
  const incomplets = t.problemes
    .map((p) => ({ p, manque: [t.colonnes.patron && !p.patron && 'patron ou facile', t.colonnes.parAn && !p.par_an && 'par an'].filter(Boolean) }))
    .filter((x) => x.manque.length);
  const patrons = t.problemes.filter((p) => p.patron === 'patron');
  const bloque = !t.trouve || !t.problemes.length || colonnes.length || incomplets.length;
  return {
    cle: 'problemes',
    titre: 'Les problèmes : patron ou facile, et par an',
    etat: bloque ? durete : patrons.length ? 'ok' : 'alerte',
    detail: !t.trouve
      ? 'Le compte rendu n’a pas de tableau « Tous ses problèmes » : la liste numérotée P1, P2… est la base des réponses.'
      : !t.problemes.length
        ? 'Le tableau des problèmes n’a aucune ligne numérotée P1, P2…'
        : colonnes.length
          ? `Le tableau n’a pas de colonne ${colonnes.join(' ni ')} (charte terrain, règle 1).`
          : incomplets.length
            ? `${incomplets.length} problème${incomplets.length > 1 ? 's' : ''} sur ${t.problemes.length} sans ${[...new Set(incomplets.flatMap((x) => x.manque))].join(' ni ')}.`
            : patrons.length
              ? `${t.problemes.length} problème${t.problemes.length > 1 ? 's' : ''}, dont ${patrons.length} du patron ; chacun a son chiffre sur un an.`
              : `Aucun problème du patron parmi les ${t.problemes.length} : un problème facile ne fait jamais la cible à lui seul. À revoir à l’appel court.`,
    elements: incomplets.map(({ p, manque }) => ({ id: p.numero, texte: `${p.numero} · ${p.probleme}`, manque })),
  };
}

/** Le point « Qui décide » : les trois noms et le budget écrits, même « non abordé » (règle 4). */
function pointDecideurs(cartes, suite, durete) {
  const q = quiDecide(cartes);
  const absentes = q.lignes.filter((l) => !l.valeur);
  const nonAbordes = q.lignes.filter((l) => l.nonAborde);
  const appelCourt = /appel court/.test(plat(suite?.brut || ''));
  return {
    cle: 'decideurs',
    titre: 'Qui décide : les trois noms et le budget',
    etat: !q.carte || absentes.length ? durete : nonAbordes.length && !appelCourt ? 'alerte' : 'ok',
    detail: !q.carte
      ? 'Le compte rendu n’a pas de carte « Qui décide ».'
      : absentes.length
        ? `« Qui décide » ne dit rien sur ${absentes.map((l) => l.dit).join(', ')}. « Non abordé » est une réponse honnête : l’écrire.`
        : nonAbordes.length
          ? `Non abordé : ${nonAbordes.map((l) => l.dit).join(', ')}. ${appelCourt ? 'L’appel court est dans « La suite ».' : 'L’appel court doit ouvrir « La suite ».'}`
          : 'Qui signe, qui porte le projet, qui peut freiner et le budget sont écrits.',
    elements: absentes.map((l) => ({ id: l.cle, texte: l.titre })),
  };
}

/**
 * Le contrôle d'un compte rendu, point par point : { points, bloquant, manquantes, alertes }.
 * Chaque point : { cle, titre, etat: ok | alerte | bloque | neutre, detail, elements? }.
 * Bloquent « Relu » : une promesse de la salle ni reprise ni confirmée à la main ; après une R1, un problème sans
 * « patron ou facile » ni « par an », ou « Qui décide » sans ses quatre lignes (signalés sans bloquer avant le 06/12/2026).
 */
export function controleCompteRendu({ cr, audit = null, repliques = null, preparees = null }) {
  const contenu = cr?.contenu || '';
  const cartes = lireFiche(contenu, { lecture: true });
  const carte = (re) => cartes.find((c) => re.test(plat(c.titre)));
  const suite = carte(/^(la )?suite\b/);
  const mailCarte = cartes.find((c) => c.mail);
  const plan = Array.isArray(cr?.plan) ? cr.plan : [];
  const reponses = audit?.reponses || {};
  const confirme = cr?.controle || {};
  const prep = preparees || (repliques ? preparer(repliques) : null);
  const points = [];

  // Les promesses de la salle.
  const promesses = liste(reponses[CLE.promesses]);
  const cible = [suite?.brut, mailCarte?.brut, ...plan.map((l) => `${l.qui} ${l.quoi}`)].filter(Boolean).join('\n');
  const manquantes = promesses.filter((p) => !promesseReprise(p.texte, cible) && !confirme.promesses?.[p.id]);
  points.push({
    cle: 'promesses',
    titre: 'Les promesses du rendez-vous',
    etat: !promesses.length ? 'neutre' : manquantes.length ? 'bloque' : 'ok',
    detail: !promesses.length
      ? 'Aucune promesse notée dans la salle du rendez-vous.'
      : manquantes.length
        ? `${manquantes.length} promesse${manquantes.length > 1 ? 's' : ''} sur ${promesses.length} ne se retrouve${manquantes.length > 1 ? 'nt' : ''} ni dans « La suite », ni dans le plan, ni dans le mail.`
        : `Les ${promesses.length > 1 ? `${promesses.length} promesses sont reprises` : 'promesse est reprise'} par écrit.`,
    elements: promesses.map((p) => ({ ...p, reprise: !manquantes.includes(p), confirmee: confirme.promesses?.[p.id] || null })),
  });

  // Après une R1 : les problèmes (patron ou facile, par an) et qui décide (les trois noms et le budget).
  const estR1 = audit ? audit.version === 'R1' || !audit.version : tableauDesProblemes(contenu).trouve;
  if (estR1) {
    const durete = avantCharte(cr) ? 'alerte' : 'bloque';
    points.push(pointProblemes(contenu, durete), pointDecideurs(cartes, suite, durete));
  }

  // Ce qu'on ne sait toujours pas. Pour une R2, ce sont ses avis sur les scènes et la date de sa réponse (src/lib/r2.js).
  if (audit?.version === 'R2') points.push(pointScenesR2(reponses, cartes.filter((c) => !c.mail).map((c) => c.brut).join('\n')));
  const salleUtilisee = rempli(reponses[CLE.debut]) || AXES.some((a) => rempli(reponses[CLE.axe(a.cle)]));
  const inconnus = AXES.filter((a) => !rempli(reponses[CLE.axe(a.cle)]));
  const neSait = carte(/ne sait/);
  const texteNeSait = plat(neSait?.brut || '');
  const oublies = salleUtilisee ? inconnus.filter((a) => !MOTS_AXES[a.cle].some((m) => texteNeSait.includes(m)) && !confirme.axes?.[a.cle]) : [];
  if (audit?.version !== 'R2') points.push({
    cle: 'inconnus',
    titre: 'Ce qu’on ne sait toujours pas',
    etat: !salleUtilisee ? 'neutre' : oublies.length ? 'alerte' : 'ok',
    detail: !salleUtilisee
      ? 'La salle du rendez-vous n’a pas été remplie : rien à comparer.'
      : oublies.length
        ? `La salle n’a rien noté sur ${oublies.map((a) => a.court.toLowerCase()).join(', ')}, et la carte « Ce qu’on ne sait toujours pas » ${neSait ? 'n’en parle pas' : 'manque'}.`
        : inconnus.length
          ? 'Les points restés vides dans la salle sont listés.'
          : `Les ${AXES.length} points de qualification sont connus.`,
    elements: oublies.map((a) => ({ id: a.cle, texte: a.titre, question: a.question })),
  });

  // Les chiffres.
  const carteChiffres = carte(/chiffres/);
  const lignesChiffres = (carteChiffres?.elements || []).filter((e) => e.type === 'info').map((e) => e.texte);
  // Ce qu'on a noté de sa main : les chiffres et les réponses de la fiche, sans les heures de début et de fin.
  const sourceSalle = [
    ...liste(reponses[CLE.chiffres]).map((x) => x.texte),
    ...Object.entries(reponses).filter(([k, v]) => typeof v === 'string' && k !== CLE.debut && k !== CLE.fin).map(([, v]) => v),
  ].join('\n');
  const nombresSources = new Set([...(prep ? union(prep, 'nombres') : []), ...jeuNombres(sourceSalle)]);
  const sansSource = lignesChiffres.filter((l) => {
    const n = nombres(l);
    return n.length && n.some((x) => !nombresSources.has(x));
  });
  // Les dates de « La suite » et du mail ne comptent pas comme des chiffres repris.
  const nombresCr = jeuNombres(cartes.filter((c) => c !== suite && !c.mail).map((c) => c.brut).join('\n'));
  const nonRepris = liste(reponses[CLE.chiffres]).filter((x) => {
    const n = nombres(x.texte);
    return n.length && n.some((y) => !nombresCr.has(y));
  });
  const sources = prep?.length || rempli(sourceSalle);
  points.push({
    cle: 'chiffres',
    titre: 'Les chiffres',
    etat: !lignesChiffres.length && !nonRepris.length ? 'neutre' : !sources ? 'neutre' : sansSource.length || nonRepris.length ? 'alerte' : 'ok',
    detail: !lignesChiffres.length && !nonRepris.length
      ? 'Aucun chiffre cité.'
      : !sources
        ? 'Ni transcription ni notes de salle : les chiffres ne peuvent pas être comparés.'
        : [
          sansSource.length && `${sansSource.length} chiffre${sansSource.length > 1 ? 's' : ''} du compte rendu ne se retrouve${sansSource.length > 1 ? 'nt' : ''} ni dans la transcription ni dans la salle.`,
          nonRepris.length && `${nonRepris.length} chiffre${nonRepris.length > 1 ? 's notés' : ' noté'} dans la salle manque${nonRepris.length > 1 ? 'nt' : ''} au compte rendu.`,
        ].filter(Boolean).join(' ') || 'Chaque chiffre a sa source.',
    elements: [...sansSource.map((texte) => ({ texte, sorte: 'sans_source' })), ...nonRepris.map((x) => ({ texte: x.texte, sorte: 'non_repris', minute: x.minute }))],
  });

  // Les preuves.
  const preuves = preuvesCompteRendu(contenu, prep);
  const { compte } = preuves;
  const total = preuves.liste.length;
  points.push({
    cle: 'preuves',
    titre: 'Les citations et leurs repères',
    etat: !prep?.length ? 'neutre' : compte.introuvable || compte.ailleurs || preuves.sansRepere.length || (!total && cartes.length) ? 'alerte' : 'ok',
    detail: !prep?.length
      ? 'Pas de transcription rangée : les citations ne peuvent pas être vérifiées.'
      : !total
        ? 'Aucune citation ne porte de repère [mm:ss].'
        : [
          `${compte.trouvee} repère${compte.trouvee > 1 ? 's' : ''} sur ${total} vérifié${compte.trouvee > 1 ? 's' : ''}.`,
          compte.ailleurs && `${compte.ailleurs} à une autre minute.`,
          compte.introuvable && `${compte.introuvable} introuvable${compte.introuvable > 1 ? 's' : ''}.`,
          preuves.sansRepere.length && `${preuves.sansRepere.length} citation${preuves.sansRepere.length > 1 ? 's' : ''} sans repère.`,
        ].filter(Boolean).join(' '),
    elements: [...preuves.liste.filter((p) => p.etat === 'introuvable' || p.etat === 'ailleurs'), ...preuves.sansRepere.map((s) => ({ ...s, etat: 'sans_repere' }))],
  });

  // Le mail.
  const mail = mailDuCompteRendu(contenu);
  const defauts = defautsDuMail(mail);
  points.push({
    cle: 'mail',
    titre: 'Le mail de suivi',
    etat: cr?.mail_envoye_le ? 'ok' : !mail ? 'alerte' : defauts.length ? 'alerte' : 'ok',
    detail: cr?.mail_envoye_le ? 'Parti.' : !mail ? 'Le compte rendu n’a pas de carte « Mail de suivi ».' : defauts.length ? defauts.join(' ') : 'Court, daté, sans formule creuse.',
  });

  // Le plan d'action.
  const ouvertes = plan.filter((l) => !l.fait_le);
  const sansDate = ouvertes.filter((l) => !l.echeance);
  // Ce qu'il doit faire de son côté est demandé dans le mail (le mail parti fait foi s'il existe).
  const texteMail = cr?.mail_envoye_le ? cr.mail_texte || '' : mail?.texte || '';
  const sansDemande = texteMail ? ouvertes.filter((l) => l.cote === 'client' && !promesseReprise(l.quoi, texteMail)) : [];
  points.push({
    cle: 'plan',
    titre: 'Le plan d’action',
    etat: !plan.length || sansDate.length || sansDemande.length ? 'alerte' : 'ok',
    detail: !plan.length
      ? suite ? 'Le plan n’est pas encore tiré de « La suite ».' : 'Le compte rendu n’a pas de carte « La suite ».'
      : [
        sansDate.length && `${sansDate.length} action${sansDate.length > 1 ? 's' : ''} sans date.`,
        sansDemande.length && `Le mail ne lui demande pas : ${sansDemande.map((l) => `« ${l.quoi} »`).join(', ')}.`,
      ].filter(Boolean).join(' ') || `${plan.length} action${plan.length > 1 ? 's' : ''}, toutes datées${plan.some((l) => l.cote === 'client') ? ', sa part demandée dans le mail' : ''}.`,
  });

  return { points, bloquant: points.some((p) => p.etat === 'bloque'), manquantes, alertes: points.filter((p) => p.etat === 'alerte').length, preuves };
}

/** Le contrôle en quelques lignes, pour Claude (pont) : ce qui bloque, ce qui alerte. */
export function controleLisible(c) {
  // Des repères sans transcription rangée : rien n'a pu être vérifié, Claude doit le savoir.
  const sansTranscription = c.preuves?.compte?.sans_transcription ? c.points.filter((p) => p.cle === 'preuves' && p.etat === 'neutre') : [];
  const info = sansTranscription.map((p) => `info · ${p.titre} : ${p.detail} Rangez celle de Fathom (ranger_transcription) pour que les repères [mm:ss] soient vérifiés.`);
  return [...c.points.filter((p) => p.etat === 'bloque' || p.etat === 'alerte').map((p) => {
    const extra = p.cle === 'promesses' ? c.manquantes.map((m) => `« ${m.texte} »`).join(', ')
      : p.cle === 'inconnus' || p.cle === 'chiffres' || p.cle === 'scenes' || p.cle === 'decideurs' ? p.elements.map((e) => e.texte).slice(0, 6).join(' ; ')
        : p.cle === 'problemes' ? p.elements.map((e) => `${e.texte} (il manque : ${e.manque.join(', ')})`).slice(0, 8).join(' ; ')
        : p.cle === 'preuves' ? p.elements.slice(0, 6).map((e) => (e.etat === 'sans_repere' ? `sans repère : « ${e.citation} »` : `[${e.heure}] ${e.etat === 'ailleurs' ? `plutôt à ${e.juste}` : 'introuvable'}${e.citation ? ` : « ${e.citation} »` : ''}`)).join(' ; ')
          : '';
    return `${p.etat === 'bloque' ? 'BLOQUE' : 'alerte'} · ${p.titre} : ${p.detail}${extra ? ` ${extra}` : ''}`;
  }), ...info];
}
