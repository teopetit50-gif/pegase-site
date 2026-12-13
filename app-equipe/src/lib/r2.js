// La R2 : le deuxième rendez-vous, où l'on montre au client ce qu'il reçoit, sur ses cas, problème par problème.
// Module validé par Teo le 05/12/2026 (« ok go ») :
//   avant    la porte « Prêts pour la R2 » : huit points lus dans le dossier. Ils alertent, rien ne bloque.
//            Le huitième (lot 6, point 24) : l'export réel du client, reçu cinq jours avant (src/lib/export-r2.js).
//   pendant  la salle en mode R2 : sa situation à faire confirmer, ses chiffres mis sur un an puis « Qu'en pensez-vous ? »
//            (lot 6, point 22 : la R2 s'ouvre sur ses chiffres, la démo vient après), trois scènes au plus avec son avis en un clic,
//            le prix, puis la décision (ce qui l'empêcherait de démarrer, qui d'autre dit oui, la date de sa réponse).
//   après    le compte rendu de la R2 (module compte rendu : délai, contrôle, mail tracé, plan jusqu'à la signature),
//            puis la proposition, qui ne reprend que ce qu'il a validé. Aucun compte à rebours sur la proposition :
//            Teo décide quand elle part.
//
// Ce que disent les méthodes retenues : commencer par sa situation et la lui faire confirmer (Cohan, « situation slide ») ;
// montrer dans l'ordre de ses priorités du R1, peu de choses, et le faire parler (Gong) ; finir sur un plan court et daté.
//
// Tout ce qui se note vit dans les réponses de la fiche d'audit R2 (equipe_audits.reponses), sans table nouvelle :
//   r2.decideur        avant : le décideur sera là ('oui') ou non ('non')
//   r2.repetition      avant : la répétition de la veille est faite { par, le }
//   salle.scenes       au démarrage : les numéros des scènes prévues, figés (['P1', 'P3', 'P2'])
//   salle.situation    il a confirmé sa situation { minute, par, le }
//   salle.gain         son gain sur un an a été dit, puis « Qu'en pensez-vous ? » { minute, par, le } (lot 6)
//   salle.gain.reaction sa réaction, avec ses mots (lot 6)
//   salle.corrections  ce qu'il corrige, liste datée [{ id, texte, minute, par, le }]
//   salle.scene.P1     une scène { debut, avis: 'oui' | 'ajuster' | 'non', note, minute, par, le }
//   salle.prix.reaction sa réaction s'il parle du prix, avec ses mots. Aucun prix ne se dit en rendez-vous (méthode, point 27)
//   salle.prix         l'ancienne case « Prix par utilisateur dit », retirée de la salle le 08/12/2026 : une R2 d'avant
//                      où elle était cochée garde sa valeur (vrai), qu'on lit sans jamais la réécrire
//   salle.decision.non / .qui / .date (AAAA-MM-JJ) / .demarrage
//   salle.decision.preuve la preuve qu'il demande avant de signer, avec ses mots (méthode, point 103, 07/12/2026)
//   salle.attendu.<nom> le résultat qu'une personne présente vient voir, quand la fiche ne le dit pas (point 105)
//   salle.envie.<signe> le test de l'envie : un signe vu pendant la démo { minute, par, le } (charte terrain du 06/12/2026)
// Les clés communes avec la salle du R1 (salle.debut, salle.fin, salle.enregistrement, salle.participants,
// salle.chiffres, salle.promesses) gardent leur sens : le contrôle du compte rendu les lit de la même façon.
import { faitsDuDossier, dossiers } from './parcours.js';
import { avancement, choixDe, retenue } from './reponses.js';
import { CLE, liste, minuteDe } from './salle.js';
import { ligneDeCarte } from './audit.js';
import { capitale, ecartJours, heure, jourCourt, jourLong } from './dates.js';
import { exportR2, pointExportR2 } from './export-r2.js'; // lot 6

/** Trois scènes au plus : au-delà, c'est un catalogue. Le reste va dans la proposition. */
export const SCENES_MAX = 3;
/** Une scène se montre en cinq minutes environ ; passé ce temps, son chrono le signale. */
export const MINUTES_SCENE = 5;
/** Passé ce temps, les points de sortie encore vides se signalent. */
export const ALERTE_R2_MIN = 40;
/** La démo est construite deux jours avant ; la répétition se fait la veille. */
export const JOURS_DEMO = 2;
export const JOURS_REPETITION = 1;

export const AVIS = [
  { cle: 'oui', libelle: 'C’est ça' },
  { cle: 'ajuster', libelle: 'À ajuster' },
  { cle: 'non', libelle: 'Pas prioritaire' },
];
const CLES_AVIS = new Set(AVIS.map((a) => a.cle));
export const libelleAvis = (cle) => AVIS.find((a) => a.cle === cle)?.libelle || null;

export const CLE_R2 = {
  decideur: 'r2.decideur',
  repetition: 'r2.repetition',
  scenes: 'salle.scenes',
  situation: 'salle.situation',
  gain: 'salle.gain', // lot 6 : son gain sur un an dit, puis « Qu'en pensez-vous ? »
  gainReaction: 'salle.gain.reaction', // lot 6
  corrections: 'salle.corrections',
  scene: (numero) => `salle.scene.${numero}`,
  prix: 'salle.prix', // ancienne case, lue seulement (prixDitAvant) : plus rien ne l'écrit depuis le 08/12/2026
  prixReaction: 'salle.prix.reaction',
  decision: (cle) => `salle.decision.${cle}`,
  attendu: (cle) => `salle.attendu.${cle}`,
  envie: (cle) => `salle.envie.${cle}`,
};

/**
 * Le test de l'envie (charte terrain d'Omega, 06/12/2026) : six signes que celui qui note coche pendant la démonstration,
 * au moment où ça se passe. Aucun signe coché : revoir le problème du patron avant d'écrire la proposition.
 */
export const ENVIE = [
  { cle: 'quand', libelle: 'Il demande « quand est-ce qu’on peut l’avoir ? »' },
  { cle: 'qui', libelle: 'Il nomme qui l’utiliserait en premier chez lui' },
  { cle: 'prix', libelle: 'Il demande le prix sans qu’on en parle' },
  { cle: 'acces', libelle: 'Il propose d’envoyer un export ou d’ouvrir un accès' },
  { cle: 'securite', libelle: 'Il pose des questions précises sur la sécurité ou le branchement à son logiciel' },
  { cle: 'collegue', libelle: 'Il fait venir un collègue pour lui montrer' },
];
/** Les signes cochés, chacun avec sa minute : [{ cle, libelle, minute, par, le }]. */
export const signesEnvie = (reponses = {}) =>
  ENVIE.map((x) => ({ ...x, ...objet(reponses[CLE_R2.envie(x.cle)]) })).filter((x) => x.le);

/** Ce qu'on dit en ouvrant la R2, avant de reprendre sa situation. */
export const CONTRAT_R2 = [
  'Merci de nous recevoir à nouveau. On a prévu trois quarts d’heure : ça vous va toujours ?',
  'D’abord, on reprend en deux minutes ce que vous nous avez dit, pour vérifier qu’on a bien compris.',
  'Puis on met vos chiffres sur un an, et vous nous dites ce que vous en pensez.',
  'Ensuite, on vous montre sur vos cas ce que vous recevez pour ce qui vous coûte le plus. Arrêtez-nous dès que quelque chose ne colle pas.',
  'À la fin, on regarde ensemble la suite.',
  'Nous enregistrons l’échange, comme la dernière fois. Ça vous convient ?',
];
/** La question après chaque scène, puis se taire (trame de la R2, phase 3). */
export const QUESTION_SCENE = 'C’est comme ça que ça se passe chez vous ? Qu’est-ce qui manque ?';
/** La phrase qui ouvre la situation (trame de la R2, phase 1). */
export const QUESTION_SITUATION = 'La dernière fois, vous nous avez dit ceci. C’est toujours ça ? Il s’est passé quoi depuis ?';
/** Lot 6 (point 22) : après ses chiffres mis sur un an, cette question, puis se taire. La démo ne vient qu'ensuite. */
export const QUESTION_GAIN = 'Qu’en pensez-vous ?';
/** Les questions de la décision, mot pour mot ceux de la trame de la R2 (phase 5), dans l'ordre. */
export const DECISION = [
  { cle: 'non', court: 'Ce qui bloque', titre: 'Ce qui l’empêcherait de démarrer', question: 'Qu’est-ce qui vous empêcherait de démarrer ? (Noter mot pour mot, puis : « Et à part ça ? »)' },
  { cle: 'qui', court: 'Qui décide', titre: 'Qui d’autre doit dire oui', question: 'Qui d’autre doit dire oui ? Quand est-ce qu’on peut le voir ?' },
  { cle: 'date', court: 'Date', titre: 'La date de sa réponse', question: 'On se donne quelle date pour votre réponse ? (Une date, pas « on se rappelle ».)', date: true },
  { cle: 'demarrage', court: 'Démarrage', titre: 'Quand il voudrait démarrer', question: 'Si c’est oui, vous voudriez démarrer quand ?' },
];
/**
 * La preuve qu'il demande avant de signer (méthode, point 103 ; le compte rendu de la R2 l'écrit dans « La décision »).
 * Elle se note à côté des quatre questions de DECISION sans en faire partie : le compte de la ligne ne change pas pour
 * les fiches déjà tenues, et rien ne se signale quand elle est vide. Rangée dans salle.decision.preuve.
 */
export const PREUVE_R2 = {
  cle: 'preuve',
  court: 'Preuve',
  titre: 'La preuve qu’il demande avant de signer',
  question: 'Avant de signer, qu’est-ce qu’il vous faudrait encore voir ?',
  aide: 'Noter ce qu’il demande, pas ce qu’on aimerait lui offrir : rien de plus, parler à un client installé, ou un test. Un test est payé et borné ; on n’offre jamais un essai long.',
};

/**
 * Le prix en R2 : aucun ne se dit en rendez-vous, pas même le prix par utilisateur (méthode, point 27 ; depuis le 07/12/2026,
 * aucun prix d'Omega n'est public). `regle` se rappelle à l'équipe ; `dire` est la phrase à répondre s'il le demande.
 */
export const PRIX_R2 = {
  regle: 'Aucun prix ne se dit en rendez-vous, pas même le prix par utilisateur : tout le chiffrage est dans la proposition écrite.',
  dire: 'Tout est écrit, avec le calcul, dans la proposition que vous recevrez.',
};

/** L'ancienne case « Prix par utilisateur dit » était cochée : un fait d'une R2 d'avant le 08/12/2026, qu'on garde tel quel. */
export const prixDitAvant = (reponses = {}) => reponses?.[CLE_R2.prix] === true;

// ——— lot 6 (point 22) : ses chiffres mis sur un an, avant les scènes ———

const FR = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
/** « 3 600 », « 3.600 », « 1,5 » : un nombre écrit à la française. */
const nombreFr = (s) => {
  const n = Number(String(s).replace(/[\s  ]/g, '').replace(/\.(?=\d{3}(?:\D|$))/g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};
const CHIFFRE = String.raw`\d[\d\s  .]*(?:,\d+)?`;
const lireMesure = (texte, unite) => {
  // Une fourchette (« 15 000 à 20 000 € ») compte pour son bas : on ne promet pas le haut.
  const fourchette = new RegExp(`(${CHIFFRE})\\s*(k?)\\s*(?:à|-|–)\\s*(${CHIFFRE})\\s*(k?)\\s*${unite}`, 'i').exec(texte);
  const seul = fourchette ? null : new RegExp(`(${CHIFFRE})\\s*(k?)\\s*${unite}`, 'i').exec(texte);
  const m = fourchette || seul;
  if (!m) return null;
  const n = nombreFr(m[1]);
  return n == null ? null : n * (m[2] ? 1000 : 1);
};

/**
 * Son chiffre « par an », tel que le compte rendu l'a écrit (« 120 h », « 3 600 € », « 15 000 à 20 000 € par an »,
 * « à chiffrer ») : { heures, euros } en nombres, chacun null s'il n'y est pas.
 */
export function lireParAn(texte) {
  const t = String(texte || '').replace(/[  ]/g, ' ');
  return { heures: lireMesure(t, String.raw`(?:h\b|heures?\b)`), euros: lireMesure(t, String.raw`(?:€|euros?\b)`) };
}

/**
 * Le gain sur un an, d'après ses chiffres, pour les problèmes qu'on lui montre (les scènes puis les autres cochés) :
 * { lignes: [{ numero, probleme, cout, par_an, heures, euros }], heures, euros, chiffres, sans, phrase }.
 * On additionne ses heures d'un côté, ses euros de l'autre, sans convertir : on ne dit que ce qu'il a donné.
 */
export function gainAnnuel(lignes = []) {
  const lues = lignes.map((x) => ({ numero: x.numero, probleme: x.probleme || null, cout: x.cout || null, par_an: x.par_an || null, ...lireParAn(x.par_an) }));
  const avecH = lues.filter((x) => x.heures != null);
  const avecE = lues.filter((x) => x.euros != null);
  const heures = avecH.length ? avecH.reduce((t, x) => t + x.heures, 0) : null;
  const euros = avecE.length ? avecE.reduce((t, x) => t + x.euros, 0) : null;
  const chiffres = lues.filter((x) => x.heures != null || x.euros != null);
  const sans = lues.filter((x) => x.heures == null && x.euros == null).map((x) => x.numero);
  const montants = [heures != null ? `${FR.format(heures)} heures` : null, euros != null ? `${FR.format(euros)} €` : null].filter(Boolean);
  const phrase = montants.length
    ? `Sur un an, d’après vos chiffres : ${montants.join(' et ')}${chiffres.length < lues.length ? ` (${chiffres.map((x) => x.numero).join(', ')})` : ''}.`
    : null;
  return { lignes: lues, heures, euros, chiffres: chiffres.length, sans, phrase };
}

/**
 * Lot 6 : les réponses prêtes propres à la R2, à côté de celles de la salle (src/lib/salle.js). Les phrases des points
 * 29 (on contourne, on ne remplace pas de front), 31 (les mots qui portent), 32 (petit changement pour l'employé, grand
 * pour la direction) et 36 (on reste jusqu'à ce que ça marche), écrites comme ce qu'il reçoit. Relues par l'agent relecteur.
 */
export const REPONSES_PRETES_R2 = [
  {
    titre: 'On a déjà notre logiciel.',
    dire: 'Vous le gardez, et nous travaillons avec lui. Nous commençons par ce qui vous coûte le plus : relancer vos clients, sortir vos chiffres, traiter vos factures fournisseurs. Et si un jour vous changez de logiciel, tout est déjà en place.',
    eviter: 'Parler d’ERP, d’intégration ou de migration : on parle de ses relances, de ses chiffres, de ses factures fournisseurs.',
  },
  {
    titre: 'Mes équipes ne vont pas suivre.',
    dire: 'Pour vos équipes, presque rien ne change : elles valident d’un clic ce qui est préparé. Pour vous, tout le monde travaille sur les mêmes chiffres, et ce que vous avez décidé s’applique sur le terrain.',
    eviter: 'Promettre une formation longue, ou dire que tout le monde devra changer sa façon de travailler.',
  },
  {
    titre: 'Et si ça ne marche pas chez nous ?',
    dire: 'Nous restons avec vous jusqu’à ce que tout fonctionne chez vous : une personne est sur place au démarrage, et nous faisons les réglages sur vos propres cas, pas sur un exemple.',
    eviter: 'Une garantie chiffrée ou un délai lancés à l’oral : ils s’écrivent dans la proposition.',
  },
];

const rempli = (v) => typeof v === 'string' && v.trim() !== '';
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const JOUR_ISO = /^\d{4}-\d{2}-\d{2}$/;
export const dateValide = (v) => typeof v === 'string' && JOUR_ISO.test(v) && !Number.isNaN(new Date(`${v}T12:00:00`).getTime());
const temps = (valeur) => {
  const t = valeur ? new Date(valeur).getTime() : NaN;
  return Number.isFinite(t) ? t : null;
};
const le = (valeur) => jourCourt(valeur).toLowerCase();
// Termine une phrase par un point, sans doubler celui d'une date abrégée (« le mar. 1 déc. »).
const phrase = (texte) => (texte.endsWith('.') ? texte : `${texte}.`);
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const problemesDe = (jeu) => (Array.isArray(jeu?.problemes) ? jeu.problemes : []);

// ——— les scènes ———

/**
 * Les problèmes cochés pour la R2, dans l'ordre du compte rendu (du plus coûteux au moins coûteux), avec la réponse retenue.
 * Rend { scenes (les trois premiers), enPlus (les autres, pour la proposition), toutes }.
 */
export function scenesPrevues(jeu) {
  const lignes = problemesDe(jeu)
    .filter((p) => choixDe(jeu.choix, p.numero).coche === true)
    .map((p) => {
      const r = retenue(p, jeu.choix);
      return {
        numero: p.numero,
        probleme: p.probleme || null,
        cout: p.cout || null,
        par_an: p.par_an || null, // lot 6 : son chiffre ramené à l'année, pour le gain annuel
        reponse: r ? { lettre: r.lettre, titre: r.titre || null, recoit: r.recoit || null, montre: r.montre || null } : null,
        construit: choixDe(jeu.choix, p.numero).construit === true,
      };
    });
  return { scenes: lignes.slice(0, SCENES_MAX), enPlus: lignes.slice(SCENES_MAX), toutes: lignes };
}

/** Les numéros figés au démarrage de la salle, ou rien. */
export const scenesFigees = (reponses) =>
  (Array.isArray(reponses?.[CLE_R2.scenes]) ? reponses[CLE_R2.scenes].filter((n) => typeof n === 'string' && /^P\d{1,3}$/.test(n)) : []);

/** Les scènes de la salle : celles figées au démarrage, sinon celles prévues aujourd'hui. */
export function scenesDeLaSalle(reponses, jeu) {
  const prevues = scenesPrevues(jeu);
  const figees = scenesFigees(reponses);
  if (!figees.length) return { ...prevues, figees: false };
  const parNumero = new Map(prevues.toutes.map((s) => [s.numero, s]));
  const scenes = figees.map((n) => parNumero.get(n) || {
    numero: n, probleme: problemesDe(jeu).find((p) => p.numero === n)?.probleme || null, cout: null, reponse: null, construit: false,
  });
  return { scenes, enPlus: prevues.toutes.filter((s) => !figees.includes(s.numero)), toutes: prevues.toutes, figees: true };
}

/** Ce qui est noté pour une scène : { debut, avis, note, minute, par, le }. */
export const sceneDe = (reponses, numero) => objet(reponses?.[CLE_R2.scene(numero)]);

/** Le temps passé sur une scène, en secondes : depuis « Commencer » jusqu'à son avis (ou maintenant). */
export function tempsScene(scene, instant = Date.now()) {
  const debut = temps(scene.debut);
  if (debut == null) return null;
  const fin = temps(scene.le) ?? temps(instant);
  return Math.max(0, (fin - debut) / 1000);
}

/** Le même objet de scène, avec un avis posé (ou retiré si c'est le même) à la minute du rendez-vous. */
export function avecAvis(reponses, numero, avis, par, instant = new Date()) {
  const avant = sceneDe(reponses, numero);
  if (avant.avis === avis) {
    const reste = Object.fromEntries(Object.entries(avant).filter(([cle]) => !['avis', 'minute', 'par', 'le'].includes(cle)));
    return Object.keys(reste).length ? reste : null;
  }
  return { ...avant, avis, minute: minuteDe(reponses, instant), par: par || null, le: new Date(instant).toISOString() };
}

// ——— la salle ———

/** Les cinq choses à avoir en sortant de la R2. Le prix n'en est plus une depuis le 08/12/2026 : aucun ne se dit en rendez-vous. */
export function etatSalleR2(reponses = {}, instant = Date.now()) {
  const debut = temps(reponses[CLE.debut]);
  const fin = temps(reponses[CLE.fin]);
  const secondes = debut == null ? 0 : Math.max(0, ((fin ?? temps(instant)) - debut) / 1000);
  const numeros = scenesFigees(reponses);
  const avis = numeros.map((n) => ({ numero: n, ...sceneDe(reponses, n) }));
  const points = [
    { cle: 'situation', court: 'Situation', fait: Boolean(reponses[CLE_R2.situation]) },
    { cle: 'gain', court: 'Gain sur un an', fait: Boolean(reponses[CLE_R2.gain]) }, // lot 6
    { cle: 'scenes', court: 'Avis', fait: numeros.length > 0 && avis.every((a) => CLES_AVIS.has(a.avis)) },
    { cle: 'qui', court: 'Qui décide', fait: rempli(reponses[CLE_R2.decision('qui')]) },
    { cle: 'date', court: 'Date de réponse', fait: dateValide(reponses[CLE_R2.decision('date')]) },
  ];
  const faits = points.filter((p) => p.fait);
  const manquants = points.filter((p) => !p.fait);
  return {
    demarre: debut != null,
    termine: fin != null,
    secondes,
    minutes: Math.floor(secondes / 60),
    points,
    faits,
    manquants,
    avis,
    alerte: debut != null && fin == null && secondes >= ALERTE_R2_MIN * 60 && manquants.length > 0,
    // On sort sans date de réponse : la salle le dit.
    sansSuite: fin != null && !dateValide(reponses[CLE_R2.decision('date')]),
    envie: signesEnvie(reponses),
    // Terminé sans un seul signe d'envie : la salle le dit.
    sansEnvie: fin != null && signesEnvie(reponses).length === 0,
    corrections: liste(reponses[CLE_R2.corrections]),
    chiffres: liste(reponses[CLE.chiffres]),
    promesses: liste(reponses[CLE.promesses]),
  };
}

// ——— qui est là, et le résultat que chacun vient voir (méthode, point 105) ———

const cleNom = (nom) => plat(nom).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
/** « Marc Dubois (gérant) », « Marc Dubois, gérant », « Marc Dubois – gérant » → { nom, role }. */
function nomEtRole(tete) {
  const t = String(tete || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  const m = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(t) || /^(.*?)\s*(?:,|\s[–—-]\s)\s*(.+)$/.exec(t);
  return m ? { nom: m[1].trim(), role: m[2].trim() } : { nom: t, role: '' };
}
// Ce qui n'est pas une personne : « Si celui qui décide n'y est pas : … », « Attention : … ».
const PAS_UNE_PERSONNE = /^(si |sinon|celui qui|celle qui|ceux qui|le decideur n|attention|a noter|note|nb\b|but\b|objectif)/;

/**
 * La ligne « Qui sera là » de la fiche de la R2 (carte « Ce qui commande tout »), personne par personne : son nom, son
 * rôle et le résultat qu'elle vient voir. Le texte est libre ; on lit « Nom (rôle) : résultat » ou « Nom, rôle : résultat »,
 * les personnes séparées par un point-virgule, un retrait ou un retour. Ce qui ne se lit pas comme une personne reste en
 * remarque. Une fiche écrite avant le 07/12/2026 n'a souvent que des noms : le résultat est alors vide, et se note en salle.
 * Rend { brut, personnes: [{ cle, nom, role, resultat }], remarques: [texte] }.
 */
export function quiSeraLa(contenu) {
  const brut = ligneDeCarte(contenu, /commande tout/, /^qui sera la/) || ligneDeCarte(contenu, /./, /^qui sera la/);
  const sortie = { brut, personnes: [], remarques: [] };
  if (!brut) return sortie;
  // Les personnes se séparent par un point-virgule, un retrait ou un retour ; à l'intérieur d'un morceau, par phrases :
  // la première phrase nomme la personne, les suivantes aussi si elles portent « Nom : résultat », sinon elles continuent.
  for (const morceau of brut.split(/\s+—\s+|\s*;\s*|\n+/)) {
    const phrases = morceau.split(/(?<=[.!?])\s+(?=\p{Lu})/u).map((b) => b.trim()).filter(Boolean);
    phrases.forEach((bout, rang) => {
      const m = /^(.{1,80}?)\s*(?::|→|->|=>)\s*(.+)$/s.exec(bout);
      const tete = (m ? m[1] : bout).replace(/[.!?]+$/, '');
      const mots = tete.split(/\s+/).length;
      const personne = !PAS_UNE_PERSONNE.test(plat(tete).trim()) && (m ? mots <= 9 : rang === 0 && mots <= 6);
      if (!personne) {
        const avant = sortie.personnes[sortie.personnes.length - 1];
        if (rang > 0 && avant?.resultat && !PAS_UNE_PERSONNE.test(plat(bout).trim())) avant.resultat += `. ${bout.replace(/\.$/, '')}`;
        else sortie.remarques.push(bout);
        return;
      }
      const { nom, role } = nomEtRole(tete);
      const cle = cleNom(nom);
      if (!cle || sortie.personnes.some((x) => x.cle === cle)) return;
      sortie.personnes.push({ cle, nom, role, resultat: m ? m[2].trim().replace(/\.$/, '') : '' });
    });
  }
  // Aucun résultat écrit (une fiche d'avant le 07/12/2026, ou une phrase libre) : on ne devine pas les personnes,
  // la ligne se lit telle quelle et les résultats se notent en salle, en face de « Qui est là ».
  if (!sortie.personnes.some((x) => x.resultat)) return { brut, personnes: [], remarques: [brut] };
  return sortie;
}

/**
 * Chaque personne dans la salle de la R2, avec le résultat qu'elle vient voir : celles que la fiche annonce, puis celles
 * notées dans « Qui est là » qu'elle n'annonçait pas. Le résultat vient de la fiche ; ce qui est noté en salle
 * (salle.attendu.<nom>) le complète ou le corrige. Rend [{ cle, nom, role, resultat, prevu, note, origine: 'fiche' | 'salle' }].
 */
export function attendusR2(reponses = {}, contenu = '') {
  const prevues = quiSeraLa(contenu).personnes;
  const lignes = rempli(reponses[CLE.participants]) ? reponses[CLE.participants].split('\n').map((l) => l.trim()).filter(Boolean) : [];
  const meme = (a, b) => a === b || a.split('-')[0] === b.split('-')[0];
  const venues = lignes
    .map((l) => nomEtRole(l))
    .map((x) => ({ ...x, cle: cleNom(x.nom) }))
    .filter((x) => x.cle && !prevues.some((p) => meme(p.cle, x.cle)));
  const vus = new Set();
  return [...prevues.map((p) => ({ ...p, origine: 'fiche' })), ...venues.map((v) => ({ ...v, resultat: '', origine: 'salle' }))]
    .filter((x) => !vus.has(x.cle) && vus.add(x.cle))
    .map((x) => {
      const note = rempli(reponses[CLE_R2.attendu(x.cle)]) ? reponses[CLE_R2.attendu(x.cle)].trim() : '';
      return { cle: x.cle, nom: x.nom, role: x.role, prevu: x.resultat, note, resultat: note || x.resultat, origine: x.origine };
    });
}

/** Pour la barre et le sommaire de la fiche : { faits, total, libelle }. */
export function resumeSalleR2(reponses = {}) {
  const e = etatSalleR2(reponses);
  return { faits: e.faits.length, total: e.points.length, libelle: 'Salle de la R2' };
}

/** Ce qu'il veut vraiment, d'après ses avis : { oui, ajuster, non, sansAvis }, chaque ligne avec la réponse montrée. */
export function ceQuIlVeut(reponses = {}, jeu = null) {
  const { scenes } = scenesDeLaSalle(reponses, jeu);
  const groupes = { oui: [], ajuster: [], non: [], sansAvis: [] };
  for (const s of scenes) {
    const a = sceneDe(reponses, s.numero);
    groupes[CLES_AVIS.has(a.avis) ? a.avis : 'sansAvis'].push({
      numero: s.numero, probleme: s.probleme, montre: s.reponse?.titre || null, note: rempli(a.note) ? a.note.trim() : null, minute: a.minute ?? null,
    });
  }
  return groupes;
}

const ligneEntree = (e) => `- ${e.minute != null ? `[${e.minute} min] ` : ''}${e.texte}${e.par ? ` (${e.par})` : ''}`;

/** La salle de la R2 en texte clair : pour « Copier les notes » et pour Claude (lire_fiche_audit, lire_r2). */
export function texteSalleR2(reponses = {}, jeu = null, contenu = '') {
  const e = etatSalleR2(reponses);
  const aQuelqueChose = e.demarre || Object.keys(reponses).some((k) => k.startsWith('salle.') || k.startsWith('r2.'));
  if (!aQuelqueChose) return '';
  const sortie = ['## La salle de la R2'];
  if (e.demarre) sortie.push(`Durée notée : ${e.minutes} min${e.termine ? '' : ' (rendez-vous non terminé dans l’app)'}`);
  sortie.push(`Enregistrement accepté par le client : ${reponses[CLE.enregistrement] ? 'oui' : 'non noté'}`);
  if (reponses[CLE_R2.decideur]) sortie.push(`Le décideur devait être là : ${reponses[CLE_R2.decideur] === 'oui' ? 'oui' : 'non'}`);
  if (rempli(reponses[CLE.participants])) sortie.push('', 'Participants :', ...reponses[CLE.participants].trim().split('\n').map((l) => `- ${l.trim()}`));
  // Le résultat que chacun vient voir (point 105) : la fiche l'annonce, la salle le complète.
  const attendus = attendusR2(reponses, contenu).filter((x) => x.resultat);
  if (attendus.length) {
    sortie.push('', 'Le résultat que chacun vient voir :', ...attendus.map((x) => `- ${x.nom}${x.role ? ` (${x.role})` : ''} : ${x.resultat.replace(/\n+/g, ' / ')}${x.note ? ' (noté en salle)' : ' (d’après la fiche)'}`));
  }
  const s = objet(reponses[CLE_R2.situation]);
  sortie.push('', `Sa situation : ${reponses[CLE_R2.situation] ? `confirmée${s.minute != null ? ` à la ${s.minute}e minute` : ''}${s.par ? ` (noté par ${s.par})` : ''}` : 'pas confirmée dans la salle'}`);
  if (e.corrections.length) sortie.push('Ce qu’il a corrigé :', ...e.corrections.map(ligneEntree));
  const { scenes, enPlus } = scenesDeLaSalle(reponses, jeu);
  // lot 6 : ses chiffres sur un an, dits avant les scènes, et sa réaction
  const g = gainAnnuel([...scenes, ...enPlus]);
  const gs = objet(reponses[CLE_R2.gain]);
  sortie.push('', `Ses chiffres mis sur un an, avant les scènes : ${g.phrase ? g.phrase.replace(/^Sur un an, d’après vos chiffres : /, '') : 'pas chiffrés dans le compte rendu.'}${reponses[CLE_R2.gain] ? ` Dits${gs.minute != null ? ` à la ${gs.minute}e minute` : ''}, puis « ${QUESTION_GAIN} »` : ' Pas notés comme dits dans la salle'}${rempli(reponses[CLE_R2.gainReaction]) ? `. Sa réaction : « ${reponses[CLE_R2.gainReaction].trim().replace(/\n+/g, ' / ')} »` : ''}`);
  if (scenes.length) {
    sortie.push('', 'Les scènes, et son avis :');
    for (const sc of scenes) {
      const a = sceneDe(reponses, sc.numero);
      const montre = sc.reponse?.titre ? ` → montré : ${sc.reponse.titre}` : '';
      const avis = CLES_AVIS.has(a.avis) ? `${libelleAvis(a.avis)}${a.minute != null ? ` [${a.minute} min]` : ''}` : 'pas d’avis noté';
      sortie.push(`- ${sc.numero}${sc.probleme ? ` · ${sc.probleme}` : ''}${montre}. Son avis : ${avis}${rempli(a.note) ? `. « ${a.note.trim().replace(/\n+/g, ' / ')} »` : ''}`);
    }
  }
  if (enPlus.length) sortie.push(`Cochés mais pas montrés en R2 : ${enPlus.map((x) => x.numero).join(', ')}`);
  sortie.push('', `Le test de l’envie : ${e.envie.length} sur ${ENVIE.length}`);
  if (e.envie.length) sortie.push(...e.envie.map((x) => `- ${x.minute != null ? `[${x.minute} min] ` : ''}${x.libelle}${x.par ? ` (${x.par})` : ''}`));
  else sortie.push('- Aucun signe coché : revoir le problème du patron avant d’écrire la proposition.');
  // Le prix : aucun ne se dit en rendez-vous (point 27), donc rien à signaler quand il n'en a pas parlé. On reprend sa
  // réaction s'il y en a une ; une R2 d'avant le 08/12/2026 où l'ancienne case était cochée garde ce fait, mot pour mot.
  const reactionPrix = rempli(reponses[CLE_R2.prixReaction]) ? reponses[CLE_R2.prixReaction].trim() : '';
  if (prixDitAvant(reponses)) sortie.push('', `Le prix par utilisateur : dit${reactionPrix ? `. Sa réaction : « ${reactionPrix} »` : ''}`);
  else if (reactionPrix) sortie.push('', `Sa réaction quand il a parlé du prix : « ${reactionPrix} »`);
  sortie.push('', 'La décision :');
  for (const d of DECISION) {
    const v = reponses[CLE_R2.decision(d.cle)];
    sortie.push(`- ${d.titre} : ${rempli(v) ? v.trim().replace(/\n+/g, ' / ') : 'pas noté'}`);
  }
  const preuve = reponses[CLE_R2.decision(PREUVE_R2.cle)];
  if (rempli(preuve)) sortie.push(`- ${PREUVE_R2.titre} : ${preuve.trim().replace(/\n+/g, ' / ')}`);
  if (e.chiffres.length) sortie.push('', 'Chiffres cités :', ...e.chiffres.map(ligneEntree));
  if (e.promesses.length) sortie.push('', 'Ce que nous avons promis (à confirmer ou corriger par écrit) :', ...e.promesses.map(ligneEntree));
  return sortie.join('\n');
}

// ——— la porte « Prêts pour la R2 » ———

/**
 * Les huit points à tenir avant la R2, lus dans le dossier du client. Chaque ligne :
 * { cle, titre, etat: 'ok' | 'a_faire' | 'alerte' | 'retard', detail, vers } ; `vers` est l'onglet de la fiche qui y mène.
 * Rien ne bloque : la porte dit ce qui manque et, passé l'échéance (démo à J-2, répétition la veille), le passe en rouge.
 */
export function porteR2(client, dossier, maintenant = new Date()) {
  const f = faitsDuDossier(client, dossier, maintenant);
  const rdv = f.r2Prevue;
  const jours = rdv ? ecartJours(rdv.debut, maintenant) : null;
  // Une échéance à J-n se tient le jour même (J-n) : en retard seulement après (J-n+1 et au-delà).
  const tard = (n) => jours != null && jours < n;
  const pourAujourdhui = (n) => jours === n;
  const jeu = f.jeu;
  const ou = jeu ? avancement(problemesDe(jeu), jeu.choix) : null;
  const { scenes } = jeu ? scenesPrevues(jeu) : { scenes: [] };
  const audit = f.auditR2;
  const rep = audit?.reponses || {};
  const lignes = [];
  const ligne = (cle, titre, etat, detail, vers = null) => lignes.push({ cle, titre, etat, detail, vers });

  // 1. Le compte rendu du R1, relu : les réponses et la situation en partent.
  const cr = f.cr;
  if (cr?.relu_le) ligne('compte-rendu', 'Compte rendu du R1 relu', 'ok', phrase(`Relu${cr.relu_par ? ` par ${cr.relu_par}` : ''} le ${le(cr.relu_le)}`), `onglet=compte-rendu&cr=${cr.id}`);
  else if (cr) ligne('compte-rendu', 'Compte rendu du R1 relu', tard(JOURS_DEMO) ? 'retard' : 'a_faire', 'Écrit, pas encore relu.', `onglet=compte-rendu&cr=${cr.id}`);
  else ligne('compte-rendu', 'Compte rendu du R1 relu', 'a_faire', 'Pas encore rangé : les réponses en partent.');

  // 2. Les réponses retenues, trois scènes au plus.
  const numeros = scenes.map((s) => s.numero).join(', ');
  if (!jeu) ligne('reponses', 'Réponses et scènes', 'a_faire', 'Les réponses ne sont pas encore proposées (/reponses).');
  else if (!ou.coches) ligne('reponses', 'Réponses et scènes', 'a_faire', `${pluriel(ou.problemes, 'problème', 'problèmes')} : cochez les ${SCENES_MAX} qu’on lui montre.`, 'onglet=reponses');
  else if (ou.aChoisir.length) ligne('reponses', 'Réponses et scènes', 'a_faire', `Réponse à retenir pour ${ou.aChoisir.join(', ')}.`, 'onglet=reponses');
  else if (ou.coches > SCENES_MAX) ligne('reponses', 'Réponses et scènes', 'alerte', `${ou.coches} problèmes cochés : la R2 en montre ${SCENES_MAX} (${numeros}), les autres vont dans la proposition.`, 'onglet=reponses');
  else ligne('reponses', 'Réponses et scènes', 'ok', `${pluriel(ou.coches, 'scène', 'scènes')} : ${numeros}.`, 'onglet=reponses');

  // 3. La démo construite et son adresse, deux jours avant.
  if (!jeu || !ou.retenues) ligne('demo', 'Démo construite', 'a_faire', 'Elle se construit d’après les réponses retenues.');
  else if (ou.construits === ou.retenues && jeu.demo_url) ligne('demo', 'Démo construite', 'ok', `${ou.construits} sur ${ou.retenues}, adresse enregistrée.`, 'onglet=reponses');
  else {
    const manque = [ou.construits < ou.retenues ? `${ou.construits} sur ${ou.retenues} construite${ou.construits > 1 ? 's' : ''}` : null, jeu.demo_url ? null : 'adresse de la démo à enregistrer'].filter(Boolean).join(' · ');
    ligne('demo', 'Démo construite', tard(JOURS_DEMO) ? 'retard' : 'a_faire', `${capitale(manque)}${tard(JOURS_DEMO) ? ' : elle devait être prête deux jours avant.' : pourAujourdhui(JOURS_DEMO) ? ' : à finir aujourd’hui, deux jours avant.' : ', deux jours avant au plus tard.'}`, 'onglet=reponses');
  }

  // 4. La fiche de la R2 (skill fiche-audit) : la trame, les scènes, les vigilances.
  if (audit) ligne('fiche', 'Fiche de la R2', 'ok', 'Rangée.', `onglet=audit&fiche=${audit.id}`);
  else ligne('fiche', 'Fiche de la R2', tard(JOURS_REPETITION) ? 'retard' : 'a_faire', 'À préparer (/fiche-audit, version R2).');

  // 5. La date.
  if (rdv) ligne('date', 'Date de la R2', 'ok', `${capitale(jourLong(rdv.debut))}, ${heure(rdv.debut)}.`);
  else ligne('date', 'Date de la R2', 'a_faire', f.r2Passee ? phrase(`La dernière R2 a eu lieu le ${le(f.r2Passee.debut)}`) : 'À fixer avec lui : un rendez-vous titré « R2 ».');

  // 6. Le décideur : s'il ne vient pas, le but de la R2 change.
  const quiR1 = rempli(f.auditR1?.reponses?.[CLE.axe('decideur')]) ? f.auditR1.reponses[CLE.axe('decideur')].trim() : null;
  const d = rep[CLE_R2.decideur];
  if (d === 'oui') ligne('decideur', 'Le décideur sera là', 'ok', quiR1 ? phrase(`Noté au R1 : ${quiR1}`) : 'Confirmé.');
  else if (d === 'non') ligne('decideur', 'Le décideur sera là', 'alerte', 'Il ne vient pas : le but de la R2 devient de le faire venir au rendez-vous suivant.');
  else ligne('decideur', 'Le décideur sera là', 'a_faire', audit ? `${quiR1 ? `Noté au R1 : ${quiR1}. ` : ''}Sera-t-il là ?` : 'Rangez d’abord la fiche de la R2 pour le noter.');

  // 7. La répétition, la veille.
  const rp = objet(rep[CLE_R2.repetition]);
  if (rp.le) ligne('repetition', 'Répétition faite', 'ok', phrase(`Le ${le(rp.le)}${rp.par ? ` par ${rp.par}` : ''}`));
  else ligne('repetition', 'Répétition faite', tard(JOURS_REPETITION) ? 'retard' : 'a_faire', `${pourAujourdhui(JOURS_REPETITION) ? 'Aujourd’hui, la veille' : 'La veille'}${audit ? ' : dérouler les scènes une fois sur la démo, comme devant lui.' : ', sur la démo. Elle se note dans la fiche de la R2.'}`);

  // 8. Lot 6 (point 24) : l'export réel du client, reçu cinq jours avant. La démo se construit sur ses données.
  const ex = pointExportR2(exportR2(client, dossier, [], maintenant));
  ligne('export', 'L’export réel reçu', ex.etat, ex.detail, 'onglet=pieces&poste=a-recevoir');

  const faits = lignes.filter((l) => l.etat === 'ok').length;
  return { rdv, jours, passee: f.r2Passee, audit, jeu, crR2: f.crR2, lignes, faits, total: lignes.length, pret: faits === lignes.length, retard: lignes.some((l) => l.etat === 'retard') };
}

/**
 * Les R2 des prochains jours qui ne sont pas prêtes, pour la page Aujourd'hui :
 * [{ client, rdv, jours, porte, manque }], la plus proche d'abord. Une R2 prête n'y est pas.
 */
export function r2AVenir(etat, maintenant = new Date(), horizon = JOURS_DEMO) {
  const parClient = dossiers(etat);
  const sortie = [];
  for (const client of etat.clients || []) {
    if (client.supprime_le) continue;
    const dossier = parClient.get(client.id);
    if (!dossier) continue;
    const porte = porteR2(client, dossier, maintenant);
    if (!porte.rdv || porte.jours == null || porte.jours < 0 || porte.jours > horizon || porte.pret) continue;
    sortie.push({ client, rdv: porte.rdv, jours: porte.jours, porte, manque: porte.lignes.filter((l) => l.etat !== 'ok') });
  }
  return sortie.sort((a, b) => new Date(a.rdv.debut) - new Date(b.rdv.debut));
}

// ——— le contrôle du compte rendu de la R2 ———

const MOIS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];
const plat = (texte) => String(texte).replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
/** Vrai si le texte cite ce jour (« 15 décembre », « 15/12 », « 2026-12-15 »). */
export function citeLeJour(texte, iso) {
  if (!dateValide(iso)) return false;
  const [a, m, j] = iso.split('-').map(Number);
  const t = plat(texte);
  if (t.includes(iso)) return true;
  return new RegExp(`\\b${j}(er)?\\s+${MOIS[m - 1]}\\b`).test(t) || new RegExp(`\\b0?${j}/0?${m}(/(${a}|${a % 100}))?\\b`).test(t);
}

/**
 * Le point « Ses avis sur les scènes » du contrôle d'un compte rendu de R2 (il remplace celui des huit points du R1) :
 * chaque scène qui a reçu un avis dans la salle se retrouve dans le compte rendu, et la date de sa réponse aussi.
 */
export function pointScenesR2(reponses = {}, contenu = '') {
  const avecAvis = scenesFigees(reponses).map((n) => ({ numero: n, ...sceneDe(reponses, n) })).filter((a) => CLES_AVIS.has(a.avis));
  const date = reponses[CLE_R2.decision('date')];
  const absents = avecAvis.filter((a) => !new RegExp(`\\b${a.numero}\\b`).test(contenu));
  const dateAbsente = dateValide(date) && !citeLeJour(contenu, date);
  const elements = [
    ...absents.map((a) => ({ id: a.numero, texte: `${a.numero} · ${libelleAvis(a.avis)}${rempli(a.note) ? ` : ${a.note.trim()}` : ''}` })),
    ...(dateAbsente ? [{ id: 'date', texte: `Date de sa réponse : ${le(`${date}T12:00:00`)}` }] : []),
  ];
  return {
    cle: 'scenes',
    titre: 'Ses avis sur les scènes',
    etat: !avecAvis.length && !dateValide(date) ? 'neutre' : elements.length ? 'alerte' : 'ok',
    detail: !avecAvis.length && !dateValide(date)
      ? 'Aucun avis ni date de réponse noté dans la salle de la R2.'
      : elements.length
        ? `${[absents.length ? `${pluriel(absents.length, 'avis noté', 'avis notés')} dans la salle ${absents.length > 1 ? 'ne se retrouvent' : 'ne se retrouve'} pas dans le compte rendu` : null, dateAbsente ? 'la date de sa réponse n’y est pas' : null].filter(Boolean).join(', et ')}.`
        : 'Chaque avis de la salle et la date de sa réponse sont repris.',
    elements,
  };
}
