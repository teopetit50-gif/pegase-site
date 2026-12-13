// Le lien avec Google (agenda et boîte mail de la personne).
//
// La page ne tient jamais d'autorisation Google. Elle demande à sa fenêtre Mac (mac/OmegaEquipe.swift,
// classe Google), qui garde l'accord sur le Mac, fait l'appel sur une liste fermée et rend la réponse.
// Dans un navigateur, il n'y a pas de fenêtre Mac : Google reste « indisponible » et rien n'est tenté.
import { useSyncExternalStore } from 'react';
import { dire } from '../coquille/Communs.jsx';
import { creerFauxGoogle } from './faux.js';

// En recette seulement (node build.mjs --recette …) : un faux Google en mémoire, pour vérifier les écrans.
const faux = __RECETTE__ && window.__INSTANTANE__?.google ? creerFauxGoogle(window.__INSTANTANE__.google) : null;
const relais = () => window.webkit?.messageHandlers?.omegaGoogle;
if (faux) window.__fauxGoogle = faux; // la recette s'en sert pour jouer une modification faite « dans Google »

let etat = { disponible: Boolean(faux || relais()), connu: false, configure: false, relie: false, compte: null, agenda: false, mail: false, envoi: false };
const abonnes = new Set();
function publier(suite) {
  etat = { ...etat, ...suite };
  abonnes.forEach((f) => f());
}

export class RefusGoogle extends Error {
  constructor(code, message, statut = 0) {
    super(message);
    this.code = code;
    this.statut = statut;
  }
}

async function demander(message) {
  if (faux) return faux(message);
  const fenetre = relais();
  if (!fenetre) return { erreur: 'google_absent', message: "Google se relie depuis l'app installée sur le Mac." };
  try {
    return JSON.parse(await fenetre.postMessage(message));
  } catch (e) {
    return { erreur: 'google_refuse', message: e.message };
  }
}

/** Ce que Google a répondu de travers, dit en français. */
function traduire(statut, corps) {
  const detail = corps?.error || {};
  const raison = `${detail.errors?.[0]?.reason || ''} ${detail.status || ''} ${detail.message || ''}`;
  if (statut === 401) return ['google_non_relie', "Google ne reconnaît plus l'accord donné : reliez de nouveau le compte."];
  if (statut === 403 && /accessNotConfigured|SERVICE_DISABLED|has not been used/i.test(raison)) return ['google_api', "Ce service Google n'est pas activé pour l'app (projet Google à compléter)."];
  if (statut === 403 && /insufficient|scope/i.test(raison)) return ['google_portee', "Cet accès n'a pas été accordé à l'app sur la page de Google. Reliez de nouveau le compte en cochant l'agenda et la boîte mail."];
  if (statut === 404 || statut === 410) return ['google_introuvable', "Google ne trouve plus cet élément."];
  if (statut === 429 || /rateLimit|quota/i.test(raison)) return ['google_limite', 'Google demande de patienter un instant avant de réessayer.'];
  return ['google_echec', `Google a répondu ${statut}${detail.message ? ` : ${detail.message}` : ''}.`];
}

/**
 * Un appel à Google par la fenêtre. `requete` : les paramètres de l'adresse, en texte (« true », pas true).
 * Rend le corps de la réponse ; lève un RefusGoogle sinon.
 */
export async function appeler(api, methode, chemin, { requete = {}, corps } = {}) {
  const reponse = await demander({ action: 'appel', api, methode, chemin, requete, ...(corps === undefined ? {} : { corps }) });
  if (reponse.erreur) {
    if (reponse.erreur === 'google_non_relie') rafraichir();
    throw new RefusGoogle(reponse.erreur, reponse.message);
  }
  if (reponse.statut >= 200 && reponse.statut < 300) return reponse.corps ?? null;
  const [code, message] = traduire(reponse.statut, reponse.corps);
  throw new RefusGoogle(code, message, reponse.statut);
}

export async function rafraichir() {
  const suite = await demander({ action: 'etat' });
  if (suite.erreur) return publier({ connu: true });
  publier({ connu: true, configure: Boolean(suite.configure), relie: Boolean(suite.relie), compte: suite.compte || null, agenda: Boolean(suite.agenda), mail: Boolean(suite.mail), envoi: Boolean(suite.envoi) });
}

/** Ouvre la page d'accord de Google dans le navigateur ; la suite arrive par window.omegaGoogleChange. */
export async function relier(indice) {
  const suite = await demander({ action: 'relier', indice: indice || '' });
  if (suite.erreur || !suite.parti) throw new RefusGoogle(suite.erreur || 'google_refuse', suite.message || "La page de Google n'a pas pu s'ouvrir.");
}

/** Retire l'accord, chez Google puis sur le Mac. */
export async function delier() {
  await demander({ action: 'delier' });
  await rafraichir();
}

export const lireLien = () => etat;
export function abonnerLien(f) {
  abonnes.add(f);
  return () => abonnes.delete(f);
}
export const useGoogle = () => useSyncExternalStore(abonnerLien, lireLien);

/** À l'ouverture de l'app : lire l'état du lien, et écouter la fenêtre quand il change (retour de la page de Google). */
export function installerGoogle() {
  if (!etat.disponible) return publier({ connu: true });
  window.omegaGoogleChange = async (erreur) => {
    const avant = etat.relie;
    await rafraichir();
    if (erreur) dire(erreur, { erreur: true });
    else if (etat.relie && !avant) dire(`Google relié${etat.compte ? ` : ${etat.compte}` : ''}`);
    else if (!etat.relie && avant) dire("Google n'est plus relié à l'app", { erreur: true });
  };
  rafraichir();
}
