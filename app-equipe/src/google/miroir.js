// Le miroir : ce qui tient l'agenda de l'app et l'agenda Google d'accord, pour les rendez-vous de l'app.
//
// Règles (docs/app-equipe/README.md, étape 3) :
// - un rendez-vous créé dans l'app ou par Claude, et qui est dans l'agenda de la personne, est écrit dans Google ;
// - les rendez-vous d'avant le lien n'y sont pas recopiés d'office (bouton « Ajouter à Google Agenda » sur chacun) ;
// - une modification ne part vers Google que pour un rendez-vous déjà relié, et seulement les champs changés ;
// - annulé dans l'app → annulé dans Google ; mis à la corbeille dans l'app → supprimé dans Google ;
// - ce qui change dans Google (heure, titre, lieu, annulation) revient dans l'app à la lecture suivante.
// Un échec côté Google ne défait jamais ce qui a été écrit dans l'app : il est dit à l'écran.
import { dire } from '../coquille/Communs.jsx';
import { estDansMonAgenda } from '../donnees/depot.js';
import { finRdv } from '../lib/dates.js';
import { creerEvenement, modifierEvenement, supprimerEvenement, surLecture, versGoogle } from './agenda.js';
import { lireLien } from './lien.js';

const CHAMPS_REFLETES = ['titre', 'lieu', 'notes', 'lien_visio', 'client_id', 'debut', 'fin', 'duree_min', 'annule_le'];
let dernierRefus = null;
/** Pourquoi la dernière écriture vers Google n'a pas eu lieu (pour le dire à Claude). */
export const refusDuMiroir = () => dernierRefus;

const actif = () => {
  const lien = lireLien();
  return lien.relie && lien.agenda ? lien : null;
};
const lien = (evenement, compte) => ({ google_event_id: evenement.google_event_id, google_compte: compte, google_maj: evenement.maj });
const memeInstant = (a, b) => Math.abs(new Date(a) - new Date(b)) < 1000;

export function creerMiroir() {
  return {
    /** Écrit le rendez-vous dans Google. Rend les champs du lien à garder sur la ligne, ou rien. */
    async creer(rdv, client, membre, { force = false } = {}) {
      dernierRefus = null;
      const google = actif();
      if (!google) return null;
      if (!force && (!estDansMonAgenda(rdv, membre) || rdv.annule_le)) return null;
      try {
        return lien(await creerEvenement(versGoogle(rdv, client)), google.compte);
      } catch (e) {
        dernierRefus = e.message;
        dire(`Rendez-vous gardé dans l'app, mais pas écrit dans Google : ${e.message}`, { erreur: true });
        return null;
      }
    },

    /** Reporte dans Google ce qui vient de changer dans l'app. Rend la nouvelle marque de mise à jour, ou rien. */
    async modifier(rdv, client, champs) {
      dernierRefus = null;
      const google = actif();
      if (!google || !rdv.google_event_id || rdv.google_compte !== google.compte) return null;
      if (!CHAMPS_REFLETES.some((cle) => cle in champs)) return null;
      try {
        return { google_maj: (await modifierEvenement(rdv.google_event_id, versGoogle(rdv, client, champs))).maj };
      } catch (e) {
        dernierRefus = e.message;
        dire(`Modifié dans l'app, mais pas dans Google : ${e.message}`, { erreur: true });
        return null;
      }
    },

    async supprimer(rdv) {
      dernierRefus = null;
      const google = actif();
      if (!google || !rdv?.google_event_id || rdv.google_compte !== google.compte) return;
      try {
        await supprimerEvenement(rdv.google_event_id);
      } catch (e) {
        dernierRefus = e.message;
        dire(`Mis à la corbeille dans l'app, mais pas retiré de Google : ${e.message}`, { erreur: true });
      }
    },
  };
}

/**
 * Après chaque lecture de l'agenda Google : ce qui a bougé dans Google pour un rendez-vous relié revient dans l'app.
 * `google_maj` garde la marque de l'événement au dernier accord : si elle a changé, Google a été modifié depuis et il gagne.
 * Si elle n'a pas changé mais que l'app diffère, c'est une écriture de l'app qui n'était pas partie : elle repart.
 */
export function installerMiroir(depot) {
  let enCours = false;
  surLecture(async (evenements) => {
    const google = actif();
    const etat = depot.lire();
    if (!google || etat.phase !== 'pret' || enCours) return;
    enCours = true;
    try {
      const parEvenement = new Map(evenements.map((e) => [e.google_event_id, e]));
      for (const rdv of etat.rdv) {
        const e = rdv.google_event_id && rdv.google_compte === google.compte ? parEvenement.get(rdv.google_event_id) : null;
        if (!e) continue;
        const ecarts = {};
        if (e.annule !== Boolean(rdv.annule_le)) ecarts.annule_le = e.annule ? e.maj || new Date().toISOString() : null;
        if (!e.annule && !e.journee) {
          if (e.titre !== rdv.titre) ecarts.titre = e.titre;
          if ((e.lieu || null) !== (rdv.lieu || null)) ecarts.lieu = e.lieu || null;
          if (!memeInstant(e.debut, rdv.debut) || !memeInstant(e.fin, finRdv(rdv))) {
            Object.assign(ecarts, { debut: e.debut, fin: e.fin, duree_min: Math.round((new Date(e.fin) - new Date(e.debut)) / 60000) });
          }
        }
        // Une lecture partie avant la dernière écriture de l'app rend un événement plus ancien que la marque : on l'ignore.
        if (rdv.google_maj && e.maj && new Date(e.maj) < new Date(rdv.google_maj)) continue;
        try {
          if (e.maj !== rdv.google_maj) {
            await depot.modifierRdv(rdv.id, { ...ecarts, google_maj: e.maj }, { sansMiroir: true });
            if (Object.keys(ecarts).length) dire(`Google Agenda : « ${e.titre} » mis à jour dans l'app`);
          } else if (Object.keys(ecarts).length) {
            await depot.repousserRdv(rdv.id, Object.keys(ecarts));
          }
        } catch {
          // La ligne n'a pas pu être écrite : la prochaine lecture réessaiera.
        }
      }
    } finally {
      enCours = false;
    }
  });
}
