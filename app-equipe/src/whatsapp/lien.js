// Le lien avec WhatsApp (page « WhatsApp » de l'app).
//
// WhatsApp Web, le client officiel, vit dans une vue à part de la fenêtre Mac (mac/OmegaEquipe.swift, classe WhatsApp).
// La page dit à la fenêtre où poser cette vue et reçoit d'elle son état : relié ou non, le nombre de non-lus, une panne.
// Depuis le 03/12/2026 (demande de Teo : « Chercher, lire et envoyer »), elle peut aussi lui demander un geste dans
// WhatsApp : lister les discussions, chercher un contact, ouvrir une discussion, la lire, écrire, envoyer
// (gesteWhatsApp). Ces gestes ne servent qu'aux outils de Claude (src/pont/pont.js) : aucun ne part tout seul.
// Dans un navigateur, il n'y a pas de fenêtre Mac : WhatsApp reste « indisponible » et rien n'est tenté.
import { useSyncExternalStore } from 'react';
import { dire } from '../coquille/Communs.jsx';

const relais = () => window.webkit?.messageHandlers?.omegaWhatsApp;
const PHASES = ['attente', 'qr', 'relie'];

/**
 * En recette dans un navigateur seulement (node build.mjs --recette …, instantané avec une clé « whatsapp ») :
 * une fausse fenêtre qui note ce qu'on lui demande, pour vérifier l'écran. Elle n'existe pas dans l'app livrée.
 */
function creerFaux(depart) {
  const etat = { charge: false, visible: false, phase: PHASES.includes(depart.phase) ? depart.phase : 'qr', non_lus: Number(depart.non_lus) || 0, erreur: null };
  const appels = [];
  // Les discussions du faux WhatsApp : [{ nom, numero, non_lus, messages: [{ de, heure, texte, sortant }] }].
  const discussions = structuredClone(depart.discussions || []);
  let ouverte = null;
  let saisie = '';
  const cle = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const gestes = {
    discussions: ({ limite = 20, non_lues }) => ({ en_tout: discussions.length, discussions: discussions.filter((d) => !non_lues || d.non_lus).slice(0, limite).map((d) => ({ nom: d.nom, heure: d.messages.at(-1)?.heure || '', apercu: d.messages.at(-1)?.texte || '', non_lus: d.non_lus || 0 })) }),
    chercher: ({ texte }) => ({ resultats: discussions.filter((d) => cle(d.nom).includes(cle(texte))).map((d) => ({ nom: d.nom, genre: 'discussion' })) }),
    ouvrir({ nom }) {
      const exactes = discussions.filter((d) => cle(d.nom) === cle(nom));
      const proches = exactes.length ? exactes : discussions.filter((d) => cle(d.nom).includes(cle(nom)));
      if (!proches.length) return { erreur: 'whatsapp_introuvable', message: `Aucune discussion ni contact ne s'appelle « ${nom} » dans WhatsApp.` };
      if (proches.length > 1) return { erreur: 'whatsapp_plusieurs', message: 'Plusieurs discussions correspondent.', choix: proches.map((d) => d.nom) };
      [ouverte] = proches;
      saisie = '';
      return { ouverte: true, nom: ouverte.nom, exact: exactes.length === 1 };
    },
    discussion: () => (ouverte ? { ouverte: true, nom: ouverte.nom, saisie } : { ouverte: false }),
    lire: ({ limite = 20 }) => (ouverte ? { nom: ouverte.nom, messages: ouverte.messages.slice(-limite) } : { erreur: 'whatsapp_fermee', message: "Aucune discussion n'est ouverte." }),
    ecrire({ nom, texte }) {
      if (!ouverte || (nom && cle(ouverte.nom) !== cle(nom))) return { erreur: 'whatsapp_autre', message: "La discussion ouverte n'est pas la bonne." };
      saisie = texte;
      return { nom: ouverte.nom, saisie };
    },
    envoyer({ nom, texte }) {
      if (!ouverte || (nom && cle(ouverte.nom) !== cle(nom))) return { erreur: 'whatsapp_autre', message: "La discussion ouverte n'est pas la bonne." };
      if (saisie !== texte) return { erreur: 'whatsapp_saisie', message: "Le texte tapé n'est pas celui demandé." };
      ouverte.messages.push({ de: 'Vous', heure: '12:00', texte, sortant: true });
      saisie = '';
      return { envoye: true, nom: ouverte.nom, heure: '12:00' };
    },
  };
  window.__fauxWhatsApp = {
    appels,
    /** Joue ce que la fenêtre dirait : un changement d'état, avec ou sans message. */
    changer(suite, message = null, erreur = false) {
      Object.assign(etat, suite);
      window.omegaWhatsAppChange?.({ ...etat }, message, erreur);
    },
  };
  return async (message) => {
    appels.push(message);
    if (message.action === 'montrer') Object.assign(etat, { charge: true, visible: true });
    if (message.action === 'cacher') etat.visible = false;
    if (message.action === 'ouvrir') {
      if (!/^\d{8,15}$/.test(message.telephone || '')) return { erreur: 'whatsapp_numero', message: "Ce numéro n'est pas lisible." };
      etat.charge = true;
      // Comme le vrai lien : la discussion de ce numéro s'ouvre, le texte déjà tapé.
      ouverte = discussions.find((d) => d.numero === message.telephone) || null;
      if (!ouverte) discussions.push((ouverte = { nom: `+${message.telephone}`, numero: message.telephone, non_lus: 0, messages: [] }));
      saisie = message.texte || '';
    }
    if (message.action === 'robot') {
      if (etat.phase !== 'relie') return { ...etat, resultat: { erreur: 'whatsapp_non_relie', message: "WhatsApp n'est pas relié dans l'app." } };
      return { ...etat, resultat: gestes[message.geste] ? gestes[message.geste](message.arguments || {}) : { erreur: 'whatsapp_refuse', message: 'Geste inconnu.' } };
    }
    if (message.action === 'oublier') Object.assign(etat, { charge: false, visible: false, phase: 'attente', non_lus: 0 });
    return { ...etat };
  };
}
const faux = __RECETTE__ && !relais() && window.__INSTANTANE__?.whatsapp ? creerFaux(window.__INSTANTANE__.whatsapp) : null;

let etat = { disponible: Boolean(faux || relais()), connu: false, charge: false, visible: false, phase: 'attente', nonLus: 0, erreur: null };
const abonnes = new Set();
function publier(suite) {
  const prochain = { ...etat, ...suite };
  if (Object.keys(prochain).every((cle) => prochain[cle] === etat[cle])) return;
  etat = prochain;
  // Les messages brefs s'affichent en bas de la fenêtre, là où la vue WhatsApp est posée : tant qu'elle est devant, ils montent.
  document.documentElement.classList.toggle('eq-wa-devant', etat.visible);
  abonnes.forEach((f) => f());
}
/** Ce que la fenêtre dit de WhatsApp, ramené à ce que la page en garde. */
function recevoir(suite) {
  if (!suite) return;
  publier({
    connu: true,
    charge: Boolean(suite.charge),
    visible: Boolean(suite.visible),
    phase: PHASES.includes(suite.phase) ? suite.phase : 'attente',
    nonLus: Math.max(0, Math.floor(Number(suite.non_lus)) || 0),
    erreur: typeof suite.erreur === 'string' && suite.erreur ? suite.erreur : null,
  });
}

export class RefusWhatsApp extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

async function demander(message) {
  let reponse;
  if (faux) reponse = await faux(message);
  else {
    const fenetre = relais();
    if (!fenetre) throw new RefusWhatsApp('whatsapp_absent', "WhatsApp s'utilise dans l'app installée sur le Mac.");
    try {
      reponse = JSON.parse(await fenetre.postMessage(message));
    } catch (e) {
      throw new RefusWhatsApp('whatsapp_refuse', e.message);
    }
  }
  // Une réponse de refus porte « erreur » (un code) et « message » ; un état porte « erreur » (une panne en clair, ou rien) et « phase ».
  if (reponse?.erreur && !reponse.phase) throw new RefusWhatsApp(reponse.erreur, reponse.message || 'WhatsApp a refusé la demande.');
  recevoir(reponse);
  return reponse;
}
const sansBruit = (promesse) => promesse.catch(() => {});

/** Pose la vue WhatsApp sur le cadre réservé par la page (en points, depuis le haut à gauche de la fenêtre). */
export const poserWhatsApp = (cadre) => sansBruit(demander({ action: 'montrer', ...cadre }));
export const cacherWhatsApp = () => sansBruit(demander({ action: 'cacher' }));
export const rechargerWhatsApp = () => sansBruit(demander({ action: 'recharger' }));
export const rafraichirWhatsApp = () => sansBruit(demander({ action: 'etat' }));
/** Efface de ce Mac la session WhatsApp de l'app. À n'appeler qu'après le oui de la personne. */
export const oublierWhatsApp = () => demander({ action: 'oublier' });

/**
 * Ouvre la conversation d'un numéro (rendu par numeroWhatsApp), avec un message déjà tapé s'il y en a un.
 * Rien n'est envoyé : c'est le lien officiel de WhatsApp, la personne relit et clique sur Envoyer.
 */
export async function ouvrirConversation(numero, texte = '') {
  if (!/^\d{8,15}$/.test(numero || '')) throw new RefusWhatsApp('whatsapp_numero', "Ce numéro n'est pas lisible : il faut 8 à 15 chiffres, indicatif du pays compris.");
  await demander({ action: 'ouvrir', telephone: numero, texte: String(texte || '').slice(0, 2000) });
}

/**
 * Fait faire à la fenêtre un geste dans WhatsApp (lister, chercher, ouvrir, lire, écrire, envoyer) et rend ce qu'il a
 * trouvé ou fait. Les gestes sont ceux de mac/whatsapp-robot.js ; un refus du geste arrive ici comme une erreur.
 */
export async function gesteWhatsApp(geste, args = {}) {
  const reponse = await demander({ action: 'robot', geste, arguments: args });
  const resultat = reponse?.resultat;
  if (!resultat) throw new RefusWhatsApp('whatsapp_robot', "WhatsApp n'a rien rendu.");
  if (resultat.erreur) throw Object.assign(new RefusWhatsApp(resultat.erreur, resultat.message || 'Le geste a échoué dans WhatsApp.'), { detail: resultat });
  return resultat;
}
/** Copie d'essai seulement (la fenêtre de l'app livrée refuse cette demande) : mettre un geste au point. */
export const essayerDansWhatsApp = (code, monde) => demander({ action: 'js', code, monde });

// Les numéros à dix chiffres des départements d'outre-mer ont leur propre indicatif.
const OUTRE_MER = {
  '0590': '590', '0690': '590', '0691': '590', // Guadeloupe, Saint-Martin, Saint-Barthélemy
  '0596': '596', '0696': '596', '0697': '596', // Martinique
  '0594': '594', '0694': '594', // Guyane
  '0262': '262', '0692': '262', '0693': '262', '0269': '262', '0639': '262', // La Réunion, Mayotte
};
/**
 * Le numéro tel que WhatsApp l'attend : des chiffres seuls, indicatif du pays compris.
 * « +590 690 00 00 00 » et « 0690 00 00 00 » → « 590690000000 » ; « 06 00 00 00 00 » → « 33600000000 ».
 * Un numéro écrit sans indicatif qui n'a pas la forme française (dix chiffres, un 0 devant) n'est pas deviné : null.
 */
export function numeroWhatsApp(telephone) {
  const brut = String(telephone || '').trim();
  const international = brut.startsWith('+') || brut.replace(/\D/g, '').startsWith('00');
  let chiffres = (international ? brut.replace(/\(\s*0\s*\)/, '') : brut).replace(/\D/g, '');
  if (international) chiffres = chiffres.replace(/^00/, '');
  else if (chiffres.length === 10 && chiffres[0] === '0') chiffres = (OUTRE_MER[chiffres.slice(0, 4)] || '33') + chiffres.slice(1);
  else return null;
  return /^\d{8,15}$/.test(chiffres) ? chiffres : null;
}

export const lireWhatsApp = () => etat;
export function abonnerWhatsApp(f) {
  abonnes.add(f);
  return () => abonnes.delete(f);
}
export const useWhatsApp = () => useSyncExternalStore(abonnerWhatsApp, lireWhatsApp);

/** À l'ouverture de l'app : lire l'état, et écouter la fenêtre quand il change (relié, non-lus, fichier enregistré). */
export function installerWhatsApp() {
  if (!etat.disponible) return publier({ connu: true });
  window.omegaWhatsAppChange = (suite, message, erreur) => {
    recevoir(suite);
    if (typeof message === 'string' && message) dire(message, { erreur: Boolean(erreur) });
  };
  rafraichirWhatsApp();
}
