// Navigation par l'ancre de l'adresse (#/clients/…) : marche aussi bien dans un navigateur
// que dans la fenêtre de l'app Mac, sans serveur. L'historique sert aux deux flèches en haut à gauche.
import { useSyncExternalStore } from 'react';
import { etapeParCle } from './parcours.js';

// Les liens du guide ouvrent « le dernier client ouvert » (#/clients/dernier…) : on met son identifiant à la place.
// Sans client ouvert jusque-là, le lien mène à la liste des clients.
const CLE_DERNIER = 'omega-equipe-dernier-client';
function resoudreDernier() {
  if (!/^#\/clients\/dernier(?=$|[/?])/.test(location.hash)) return;
  let id = null;
  try { id = localStorage.getItem(CLE_DERNIER); } catch {}
  history.replaceState(history.state, '', id ? location.hash.replace('/clients/dernier', '/clients/' + id) : '#/clients');
}
function memoriserDernier(id) {
  try { if (id && id !== 'dernier') localStorage.setItem(CLE_DERNIER, id); } catch {}
}
resoudreDernier();
if (history.state == null || typeof history.state.i !== 'number') history.replaceState({ i: 0 }, '');
let sommet = history.state.i;
const abonnes = new Set();
const prevenir = () => abonnes.forEach((f) => f());
window.addEventListener('popstate', prevenir);
window.addEventListener('hashchange', () => {
  resoudreDernier();
  // Une ancre changée à la main (ou par un lien) n'a pas d'indice : on la numérote.
  if (history.state == null || typeof history.state.i !== 'number') {
    sommet += 1;
    history.replaceState({ i: sommet }, '');
  }
  prevenir();
});

export function aller(chemin) {
  const cible = '#/' + chemin;
  if (cible === location.hash) return;
  const i = history.state.i + 1;
  history.pushState({ i }, '', cible);
  sommet = i;
  prevenir();
}
export const reculer = () => history.back();
export const avancer = () => history.forward();

function lire() {
  const [chemin, requete = ''] = location.hash.replace(/^#\/?/, '').split('?');
  const morceaux = chemin.split('/').filter(Boolean);
  const q = Object.fromEntries(new URLSearchParams(requete));
  const position = history.state?.i ?? 0;
  const commun = { peutReculer: position > 0, peutAvancer: position < sommet };
  if (morceaux[0] === 'clients' && morceaux[1]) {
    // `etape` : l'étape du parcours ouverte sous le schéma (04/12). Seule, elle ouvre la page de l'étape (onglet « etape ») ;
    // avec un document (onglet=audit…), elle dit à quelle étape ce document est montré. Les anciennes clés
    // (reponses, demo, fondues dans la R2 le 04/12 au soir) se lisent comme la R2.
    const etape = etapeParCle(q.etape)?.cle || null;
    // `section` : la section de l'Aperçu ouverte (13/12, « des boutons qui changent de section ») ; sans elle, l'Essentiel.
    const onglet = ['suivi', 'rendez-vous', 'audit', 'compte-rendu', 'reponses', 'proposition', 'sur-site', 'pieces', 'transcription', 'restitution', 'mise-en-place', 'formation', 'demarrage', 'suivi-mensuel'].includes(q.onglet) ? q.onglet : etape ? 'etape' : 'ensemble';
    return { ...commun, ecran: 'fiche', id: morceaux[1], onglet, etape, fiche: q.fiche || null, cr: q.cr || null, prop: q.prop || null, rep: q.rep || null, poste: q.poste || null, tr: q.tr || null, rdv: q.rdv || null, replique: q.replique ?? null, porte: q.porte === '1', vue: q.vue === 'historique' ? 'historique' : null, section: q.section || null };
  }
  if (morceaux[0] === 'clients') return { ...commun, ecran: 'clients', statut: q.statut || 'tous' };
  // La page d'un groupe sur la fiche d'un chantier de Daliro (05/12) : Aperçu d'office, puis le schéma et les sociétés.
  if (morceaux[0] === 'groupes' && morceaux[1]) return { ...commun, ecran: 'groupe', id: morceaux[1], onglet: ['schema', 'societes'].includes(q.onglet) ? q.onglet : 'apercu' };
  if (morceaux[0] === 'groupes') return { ...commun, ecran: 'groupes' };
  if (morceaux[0] === 'mail') return { ...commun, ecran: 'mail', fil: morceaux[1] || null, boite: ['recus', 'nonlus', 'envoyes'].includes(q.boite) ? q.boite : 'recus', relance: q.relance || null, cr: q.cr || null, syn: q.syn || null, lan: q.lan || null, man: q.man || null, rst: q.rst || null, mep: q.mep || null, fo: q.fo || null, dem: q.dem || null, sm: q.sm || null, rappel: q.rappel || null, mois: q.mois || null, doc: q.doc || null, lot: q.lot || null };
  if (morceaux[0] === 'whatsapp') return { ...commun, ecran: 'whatsapp' };
  // Les relances, et une page par étape du parcours en 14 étapes (src/ecrans/Parcours.jsx, src/lib/parcours.js).
  if (morceaux[0] === 'relances') return { ...commun, ecran: 'relances' };
  // « Activité » reprend des blocs d'Aujourd'hui (05/12). « À valider » a disparu le 07/12/2026 (Teo) : sa file est dans
  // « Actions à faire » de la Vue d'ensemble, où mène désormais une ancienne adresse #/a-valider.
  if (morceaux[0] === 'a-valider') return { ...commun, ecran: 'aujourdhui' };
  if (morceaux[0] === 'activite') return { ...commun, ecran: 'activite' };
  // L'audit sur site : les missions sur la frise (qui va où, et quand), et l'équipe avec ses renforts.
  if (morceaux[0] === 'audits') return { ...commun, ecran: 'audits' };
  // La section Équipe (06/12/2026) : le planning (Float), les membres (Linear), et les renforts sous #/equipe, comme avant.
  if (morceaux[0] === 'equipe' && morceaux[1] === 'planning')
    return { ...commun, ecran: 'equipe-planning', lundi: q.lundi || null, densite: q.densite === 'mois' || q.densite === 'semaines' ? q.densite : null, type: ['associes', 'renforts'].includes(q.type) ? q.type : null };
  if (morceaux[0] === 'equipe' && morceaux[1] === 'membres') return { ...commun, ecran: 'equipe-membres' };
  if (morceaux[0] === 'equipe' && morceaux[1] === 'renforts' && morceaux[2]) return { ...commun, ecran: 'equipe-renfort', id: morceaux[2] }; // lot 5 : la fiche d'un renfort
  if (morceaux[0] === 'equipe') return { ...commun, ecran: 'equipe' };
  // La page d'une étape sur la première page de FILED (05/12) : le tableau de bord, ou la liste de ses clients (vue=clients,
  // etat=encours ou fait pour n'en garder qu'une part).
  if (morceaux[0] === 'etapes' && etapeParCle(morceaux[1])) return { ...commun, ecran: 'etape', cle: etapeParCle(morceaux[1]).cle, vue: q.vue === 'clients' ? 'clients' : null, etat: ['encours', 'fait'].includes(q.etat) ? q.etat : null };
  if (morceaux[0] === 'socle') return { ...commun, ecran: 'socle', vue: q.vue === 'revue' ? 'revue' : null, onglet: q.onglet || null, id: q.id || null }; // lot 3 : le registre du socle, ?vue=revue pour la revue du lundi
  if (morceaux[0] === 'chiffres') return { ...commun, ecran: 'chiffres', vue: q.vue || null }; // lot 5 : les huit chiffres ; ?vue=couts, les coûts et la marge (07/12/2026)
  // Terrain (07/12/2026) : tous les clients côte à côte, une page par décision de la méthode (src/lib/terrain.js).
  if (morceaux[0] === 'terrain') return { ...commun, ecran: 'terrain', page: ['choisir', 'signer', 'resultats', 'ventes-suivantes'].includes(morceaux[1]) ? morceaux[1] : 'choisir' };
  // Réglages › Skills de Claude (06/12/2026) : le catalogue, ou la page d'un skill (#/reglages/skills/<dossier>).
  if (morceaux[0] === 'reglages' && morceaux[1] === 'skills') return { ...commun, ecran: 'skills', nom: morceaux[2] || null };
  // Documents (10/12/2026) : un document d'Omega par partie de l'entreprise, au dessin Bleu nuit (#/documents/<cle>) ;
  // sans clé, le premier rangé. La partie ouverte se garde dans ?partie=N.
  // Un document rangé en dossier (13/12/2026) : ?vue=K, la sous-page de la partie ; ?groupe=G, la carte choisie ; ?ligne=T.R, la ligne ouverte dans la feuille.
  if (morceaux[0] === 'documents') return { ...commun, ecran: 'documents', cle: morceaux[1] || null, partie: /^\d{1,2}$/.test(q.partie || '') ? Number(q.partie) : null, vue: q.vue || null, groupe: q.groupe || null, ligne: q.ligne || null };
  if (morceaux[0] === 'agenda') return { ...commun, ecran: 'agenda', vue: q.vue === 'jour' ? 'jour' : 'semaine', jour: /^\d{4}-\d{2}-\d{2}$/.test(q.jour || '') ? q.jour : null };
  return { ...commun, ecran: 'aujourdhui' };
}

let memo = { cle: null, route: null };
function instantane() {
  const cle = location.hash + '|' + (history.state?.i ?? 0) + '|' + sommet;
  if (memo.cle !== cle) {
    memo = { cle, route: lire() };
    if (memo.route.ecran === 'fiche') memoriserDernier(memo.route.id);
  }
  return memo.route;
}
export function useRoute() {
  return useSyncExternalStore((f) => { abonnes.add(f); return () => abonnes.delete(f); }, instantane);
}
