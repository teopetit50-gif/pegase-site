// Dates : tout est affiché à l'heure du Mac (la Guadeloupe pour Teo), la base garde l'UTC.

const JOUR = 86400000;
const fmt = (options) => new Intl.DateTimeFormat('fr-FR', options);
const F_COURT = fmt({ weekday: 'short', day: 'numeric', month: 'short' });
const F_COURT_ANNEE = fmt({ day: 'numeric', month: 'short', year: 'numeric' });
const F_JOUR_MOIS = fmt({ day: 'numeric', month: 'short' });
const F_LONG = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const F_JOUR_LONG = fmt({ day: 'numeric', month: 'long' });
const F_SEMAINE = fmt({ weekday: 'short' });

const deux = (n) => String(n).padStart(2, '0');
export const capitale = (texte) => (texte ? texte.charAt(0).toUpperCase() + texte.slice(1) : texte);

/** « 2026-12-02 » pour une date, à l'heure locale. */
export const cleJour = (date) => `${date.getFullYear()}-${deux(date.getMonth() + 1)}-${deux(date.getDate())}`;
export const aujourdHui = () => cleJour(new Date());
/** Une clé de jour (« 2026-12-02 ») ou une date ISO complète → Date locale. */
export function versDate(valeur) {
  if (valeur instanceof Date) return valeur;
  if (typeof valeur === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(valeur)) {
    const [a, m, j] = valeur.split('-').map(Number);
    return new Date(a, m - 1, j);
  }
  return new Date(valeur);
}
export const minuit = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
export const ajouterJours = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
/** Le lundi de la semaine d'une date. */
export const debutSemaine = (date) => ajouterJours(date, -((date.getDay() + 6) % 7));
export const ecartJours = (valeur, reference = new Date()) => Math.round((minuit(versDate(valeur)) - minuit(reference)) / JOUR);

/** « Mer. 2 déc. », l'année ajoutée quand ce n'est pas l'année en cours. */
export function jourCourt(valeur) {
  const date = versDate(valeur);
  const texte = capitale(F_COURT.format(date));
  return date.getFullYear() === new Date().getFullYear() ? texte : `${texte} ${date.getFullYear()}`;
}
/** « 2 déc. » ou « 2 déc. 2025 ». */
export function jourBref(valeur) {
  const date = versDate(valeur);
  return date.getFullYear() === new Date().getFullYear() ? F_JOUR_MOIS.format(date) : F_COURT_ANNEE.format(date);
}
export const jourLong = (valeur) => F_LONG.format(versDate(valeur));
export const jourMois = (valeur) => F_JOUR_LONG.format(versDate(valeur));
export const jourSemaine = (valeur) => F_SEMAINE.format(versDate(valeur)).replace('.', '');
/** « 10 h », « 15 h 30 ». */
export function heure(valeur) {
  const date = versDate(valeur);
  return date.getMinutes() ? `${date.getHours()} h ${deux(date.getMinutes())}` : `${date.getHours()} h`;
}
/** « Aujourd'hui », « Demain », « Dans 13 jours », « Il y a 5 jours ». */
export function ecart(valeur) {
  const n = ecartJours(valeur);
  if (n === 0) return "Aujourd'hui";
  if (n === 1) return 'Demain';
  if (n === -1) return 'Hier';
  return n > 0 ? `Dans ${n} jours` : `Il y a ${-n} jours`;
}
/** Pour une échéance : « Aujourd'hui », « Demain », « Dans 3 jours », « En retard de 5 j ». */
export function echeance(valeur) {
  const n = ecartJours(valeur);
  return n < 0 ? `En retard de ${-n} j` : ecart(valeur);
}
/** Valeur d'un champ <input type="time"> pour une date. */
export const champHeure = (date) => `${deux(date.getHours())}:${deux(date.getMinutes())}`;
/** Jour (« 2026-12-02 ») et heure (« 10:30 ») saisis → instant ISO. */
export function instant(jour, heureSaisie) {
  const [a, m, j] = jour.split('-').map(Number);
  const [h, min] = (heureSaisie || '00:00').split(':').map(Number);
  return new Date(a, m - 1, j, h, min).toISOString();
}
/** Fin d'un rendez-vous : la fin notée, sinon la durée, sinon 30 minutes pour le dessin. */
export function finRdv(rdv) {
  if (rdv.fin) return new Date(rdv.fin);
  return new Date(new Date(rdv.debut).getTime() + (rdv.duree_min || 30) * 60000);
}
