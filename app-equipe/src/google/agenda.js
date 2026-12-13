// L'agenda Google de la personne, lu en direct : rien n'est recopié en base.
// Les événements sont gardés en mémoire pour une fenêtre de dates, relus quand l'app revient au premier plan.
import { useMemo, useSyncExternalStore } from 'react';
import { ajouterJours, finRdv, minuit } from '../lib/dates.js';
import { normaliser } from '../lib/libelles.js';
import { abonnerLien, appeler, lireLien } from './lien.js';

const EVENEMENTS = 'calendars/primary/events';
const FRAICHEUR = 2 * 60000; // en dessous, une relecture demandée par l'écran est inutile
const fuseau = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

let etat = { evenements: [], lu: null, charge: false, erreur: null };
let fenetre = null; // { du, au } : les dates couvertes
let lecture = null; // la lecture en cours, partagée par ceux qui l'attendent
const abonnes = new Set();
const ecouteurs = new Set(); // prévenus après chaque lecture (le miroir y rapproche les rendez-vous)
function publier(suite) {
  etat = { ...etat, ...suite };
  abonnes.forEach((f) => f());
}

const jourLocal = (texte) => {
  const [a, m, j] = texte.split('-').map(Number);
  return new Date(a, m - 1, j);
};
const lienSur = (adresse) => (/^https?:\/\//i.test(adresse || '') ? adresse : null); // un lien d'invitation peut venir de n'importe qui
const sansBalises = (texte) => (texte ? texte.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim() : null);

/** Un événement Google sous la forme qu'attendent les écrans (celle d'un rendez-vous, marquée « google »). */
export function versApp(e) {
  const journee = !e.start?.dateTime;
  const debut = journee ? jourLocal(e.start.date) : new Date(e.start.dateTime);
  const fin = journee ? jourLocal(e.end?.date || e.start.date) : new Date(e.end?.dateTime || e.start.dateTime);
  const moi = e.attendees?.find((p) => p.self);
  return {
    id: `google:${e.id}`,
    google: true,
    google_event_id: e.id,
    type: 'google',
    titre: e.summary?.trim() || '(Sans titre)',
    debut: debut.toISOString(),
    fin: fin.toISOString(),
    journee,
    lieu: e.location || null,
    notes: sansBalises(e.description),
    lien_visio: lienSur(e.hangoutLink || e.conferenceData?.entryPoints?.find((p) => p.entryPointType === 'video')?.uri),
    lien_google: lienSur(e.htmlLink) && lireLien().compte ? `${e.htmlLink}${e.htmlLink.includes('?') ? '&' : '?'}authuser=${encodeURIComponent(lireLien().compte)}` : lienSur(e.htmlLink),
    organisateur: e.organizer?.self ? null : e.organizer?.displayName || e.organizer?.email || null,
    invites: (e.attendees || []).filter((p) => !p.self && !p.resource).map((p) => p.displayName || p.email),
    refuse: moi?.responseStatus === 'declined',
    annule: e.status === 'cancelled',
    rdv_id: e.extendedProperties?.private?.omegaRdv || null,
    maj: e.updated || null,
  };
}

async function lireTout(du, au) {
  const items = [];
  let page = null;
  do {
    const requete = { timeMin: du.toISOString(), timeMax: au.toISOString(), singleEvents: 'true', showDeleted: 'true', orderBy: 'startTime', maxResults: '250' };
    if (page) requete.pageToken = page;
    const reponse = await appeler('agenda', 'GET', EVENEMENTS, { requete });
    items.push(...(reponse?.items || []));
    page = reponse?.nextPageToken || null;
  } while (page && items.length < 2500);
  // Hors agenda : le lieu de travail du jour, et ce qui n'a pas de date lisible.
  return items.filter((e) => e.eventType !== 'workingLocation' && (e.start?.dateTime || e.start?.date)).map(versApp);
}

function lire() {
  if (lecture) return lecture;
  const lien = lireLien();
  if (!lien.relie || !lien.agenda || !fenetre) return Promise.resolve();
  lecture = lireTout(fenetre.du, fenetre.au)
    .then((evenements) => {
      publier({ evenements, lu: Date.now(), charge: true, erreur: null });
      ecouteurs.forEach((f) => f(evenements));
    })
    .catch((e) => publier({ erreur: e.message }))
    .finally(() => {
      lecture = null;
    });
  return lecture;
}

/** S'assure que l'agenda Google est lu pour ces dates. Sans dates : un mois en arrière, quatre en avant. */
export async function assurer(du, au, { force = false } = {}) {
  const base = minuit(new Date());
  const voulu = { du: minuit(du || ajouterJours(base, -31)), au: ajouterJours(minuit(au || ajouterJours(base, 120)), 1) };
  const couvert = fenetre && fenetre.du <= voulu.du && fenetre.au >= voulu.au;
  if (!couvert) {
    // La fenêtre s'élargit, avec une marge pour ne pas relire à chaque semaine feuilletée.
    const du2 = ajouterJours(voulu.du, -31);
    const au2 = ajouterJours(voulu.au, 62);
    fenetre = { du: fenetre && fenetre.du < du2 ? fenetre.du : du2, au: fenetre && fenetre.au > au2 ? fenetre.au : au2 };
  }
  if (lecture && couvert) return lecture;
  if (lecture) await lecture;
  if (!couvert || force || !etat.lu || Date.now() - etat.lu > FRAICHEUR) await lire();
}
export const relire = () => assurer(undefined, undefined, { force: true });

export const lireAgenda = () => etat;
export function surLecture(f) {
  ecouteurs.add(f);
  return () => ecouteurs.delete(f);
}
function abonner(f) {
  abonnes.add(f);
  return () => abonnes.delete(f);
}

/** Même créneau et titres qui se recoupent : c'est le même rendez-vous, saisi des deux côtés. */
function memeRdv(evenement, rdv) {
  if (Math.abs(new Date(evenement.debut) - new Date(rdv.debut)) > 60000) return false;
  if (Math.abs(new Date(evenement.fin) - finRdv(rdv)) > 60000) return false;
  // Les mots seuls : « Call · Client » et « Call Client » sont le même titre.
  const mots = (texte) => normaliser(texte).replace(/[^a-z0-9]+/g, ' ').trim();
  const a = mots(evenement.titre);
  const b = mots(rdv.titre);
  return Boolean(a && b) && (a.includes(b) || b.includes(a));
}

/**
 * Les événements Google à montrer à côté des rendez-vous de l'app : ceux que l'app ne montre pas déjà.
 * Sont retirés : les annulés, ceux que la personne a refusés, ceux qui sont le reflet d'un rendez-vous de l'app
 * (lien direct, ou même créneau et même titre pour les rendez-vous d'avant le lien).
 */
export function googleSeuls(evenements, rdv) {
  if (!evenements.length) return evenements;
  const lies = new Set(rdv.map((r) => r.google_event_id).filter(Boolean));
  const vivants = rdv.filter((r) => !r.google_event_id && !r.annule_le);
  return evenements.filter((e) => !e.annule && !e.refuse && !lies.has(e.google_event_id) && !vivants.some((r) => memeRdv(e, r)));
}

/** Pour les écrans : l'état de la lecture et les événements à montrer, relus quand la liste ou les rendez-vous changent. */
export function useAgendaGoogle(rdv) {
  const courant = useSyncExternalStore(abonner, lireAgenda);
  const seuls = useMemo(() => googleSeuls(courant.evenements, rdv), [courant.evenements, rdv]);
  return { ...courant, seuls };
}

// ——— écritures : l'app n'écrit dans Google que ses propres rendez-vous (voir miroir.js) ———

/** Un rendez-vous de l'app sous la forme d'un événement Google. `champs` : ne rendre que ce qui a changé. */
export function versGoogle(rdv, client, champs) {
  const tout = !champs;
  const a = (...cles) => tout || cles.some((cle) => cle in champs);
  const corps = {};
  if (a('titre')) corps.summary = rdv.titre;
  if (a('lieu')) corps.location = rdv.lieu || '';
  if (a('notes', 'lien_visio', 'client_id')) corps.description = [rdv.notes, client ? `Client : ${client.nom}` : null, rdv.lien_visio ? `Visio : ${rdv.lien_visio}` : null].filter(Boolean).join('\n\n');
  if (a('debut', 'fin', 'duree_min')) {
    corps.start = { dateTime: new Date(rdv.debut).toISOString(), timeZone: fuseau() };
    corps.end = { dateTime: finRdv(rdv).toISOString(), timeZone: fuseau() };
  }
  if (a('annule_le')) corps.status = rdv.annule_le ? 'cancelled' : 'confirmed';
  if (tout) corps.extendedProperties = { private: { omegaRdv: rdv.id } };
  return corps;
}

const ranger = (evenement) => {
  const propre = versApp(evenement);
  publier({ evenements: [...etat.evenements.filter((e) => e.google_event_id !== propre.google_event_id), propre] });
  return propre;
};
export const creerEvenement = async (corps) => ranger(await appeler('agenda', 'POST', EVENEMENTS, { corps }));
export const modifierEvenement = async (id, corps) => ranger(await appeler('agenda', 'PATCH', `${EVENEMENTS}/${id}`, { corps }));
export async function supprimerEvenement(id) {
  try {
    await appeler('agenda', 'DELETE', `${EVENEMENTS}/${id}`);
  } catch (e) {
    if (e.code !== 'google_introuvable') throw e; // déjà supprimé dans Google : rien à faire
  }
  publier({ evenements: etat.evenements.filter((e) => e.google_event_id !== id) });
}

/** L'agenda suit le lien : lu dès que Google est relié, vidé dès qu'il ne l'est plus, relu quand l'app revient devant. */
export function installerAgendaGoogle() {
  let relie = false;
  const suivre = () => {
    const lien = lireLien();
    const actif = lien.relie && lien.agenda;
    if (actif && !relie) assurer();
    if (!actif && relie) {
      fenetre = null;
      publier({ evenements: [], lu: null, charge: false, erreur: null });
    }
    relie = actif;
  };
  abonnerLien(suivre);
  suivre();
  const retour = () => {
    if (document.visibilityState === 'visible' && relie && fenetre) assurer(fenetre.du, ajouterJours(fenetre.au, -1));
  };
  document.addEventListener('visibilitychange', retour);
  window.addEventListener('focus', retour);
  setInterval(retour, 5 * 60000);
}
