/* ══════════════════════════════════════════════════════════════════════
   /studio — quand notre réponse arrive (26/12/2026)

   Teo : « nous, on le répondrait sous une heure ». La page le promet, et le
   message affiché après l'envoi donne l'heure exacte. Il ne doit jamais
   annoncer 3 h 20 du matin : il suit les horaires déjà écrits sur la page
   de réservation (du lundi au vendredi, 9 h à 17 h), à l'heure de la
   Guadeloupe (UTC−4 toute l'année). En dehors, la réponse est promise pour
   la première heure du prochain jour ouvré.
   Pour changer les horaires : les trois constantes ci-dessous.
   ══════════════════════════════════════════════════════════════════════ */

const DECALAGE = -4;
const OUVRE = 9;
const FERME = 17;

const HEURE = 3_600_000;

/** L'instant avant lequel nous répondons à une demande envoyée à `t`. */
export function reponseAvant(t: Date): { fin: Date; ouvert: boolean } {
  /* l'horloge de la Guadeloupe, lue comme si c'était de l'UTC */
  const ici = new Date(t.getTime() + DECALAGE * HEURE);
  const ouvre = (d: Date) => d.getUTCDay() >= 1 && d.getUTCDay() <= 5;
  if (ouvre(ici) && ici.getUTCHours() >= OUVRE && ici.getUTCHours() < FERME) {
    return { fin: new Date(t.getTime() + HEURE), ouvert: true };
  }
  const jour = new Date(ici);
  if (ici.getUTCHours() >= OUVRE) jour.setUTCDate(jour.getUTCDate() + 1);
  while (!ouvre(jour)) jour.setUTCDate(jour.getUTCDate() + 1);
  jour.setUTCHours(OUVRE + 1, 0, 0, 0);
  return { fin: new Date(jour.getTime() - DECALAGE * HEURE), ouvert: false };
}

/** « avant 14 h 32 », « demain avant 10 h », « lundi avant 15 h », à l'heure du visiteur. */
export function direEcheance(fin: Date, maintenant: Date): string {
  const minuit = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const jours = Math.round((minuit(fin) - minuit(maintenant)) / (24 * HEURE));
  const min = fin.getMinutes();
  // en:retirer-debut
  const heure = `avant ${fin.getHours()} h${min ? ` ${String(min).padStart(2, "0")}` : ""}`;
  if (jours <= 0) return heure;
  if (jours === 1) return `demain ${heure}`;
  const nom = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"][fin.getDay()];
  return `${nom} ${heure}`;
  // en:retirer-fin
  // en:ajouter const h = fin.getHours();
  // en:ajouter const heure = `before ${h % 12 || 12}${min ? `:${String(min).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
  // en:ajouter if (jours <= 0) return heure;
  // en:ajouter if (jours === 1) return `tomorrow ${heure}`;
  // en:ajouter const nom = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][fin.getDay()];
  // en:ajouter return `${nom} ${heure}`;
}
