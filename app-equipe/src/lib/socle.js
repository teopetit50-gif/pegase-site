// Le registre du socle (lot 3 du 06/12/2026, méthode terrain, points 13, 52, 53, 54, 55 et 59).
//
// Sur le terrain, on construit vite et sans finition ; au socle, quelqu'un regarde ce qui revient d'un client à l'autre et
// en fait une brique pour les suivants. Chaque demande revenue du terrain a sa ligne : les clients chez qui on l'a vue,
// bricolage ou brique, la décision et qui l'a tranchée, « avec les modèles » (se renforce ou devient banal), posée sans
// Yacer, refusée par le terrain, qui l'installe. Rien n'entre au socle avant deux clients : au deuxième, la demande passe
// à la revue du lundi. Chaque mission laisse une brique, ou aucune : c'est la rubrique du compte rendu d'audit et plan.
//
// Les lignes vivent dans equipe_socle et equipe_socle_missions (base/033_socle.sql, pas encore appliqué : sans les tables,
// etat.socle et etat.socleMissions valent [] et le registre est vide). Les remontées du terrain viennent du lot 2
// (remonteesAuSocle, src/lib/socle-remontees.js) : le registre ne les modifie jamais, il garde leurs identifiants.
// briqueParMission et partDuSocle sont le contrat lu par la page des huit chiffres (lot 5).

import { remonteesAuSocle } from './socle-remontees.js';
import { choixDe, retenue, SORTES_REPONSE } from './reponses.js';
import { ajouterJours, cleJour, debutSemaine, versDate } from './dates.js';

export const CLE_SOCLE = 'socle';
export const CLE_SOCLE_MISSIONS = 'socleMissions';
export const SORTES = [
  ['bricolage', 'Bricolage'],
  ['brique', 'Brique'],
];
export const DECISIONS = [
  ['entre', 'Entre au socle'],
  ['attend', 'Attend un deuxième client'],
  ['reste', 'Reste chez le client'],
];
export const MODELES = [
  ['renforce', 'Se renforce'],
  ['banal', 'Devient banal'],
];
export const DIT_SORTE = Object.fromEntries(SORTES);
export const DIT_DECISION = Object.fromEntries(DECISIONS);
export const DIT_MODELES = Object.fromEntries(MODELES);
/** Rien n'entre au socle avant d'avoir été vu chez deux clients (point 53). */
export const DEUX_CLIENTS = 2;
const PLAFONDS = { nom: 300, detail: 2000, refus_note: 1000, installe_par: 80, tranchee_par: 80, note: 1000, par: 80 };

const chaine = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
const propre = (v) => chaine(v).replace(/\s+/g, ' ').trim();
const liste = (v) => (Array.isArray(v) ? v : []);
const estJour = (v) => /^\d{4}-\d{2}-\d{2}$/.test(chaine(v));
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const ouiNon = (v) => (v === true || v === false ? v : null);

export const soclePose = (etat) => Boolean(etat?.tablesPosees?.[CLE_SOCLE]);
export const missionsPosees = (etat) => Boolean(etat?.tablesPosees?.[CLE_SOCLE_MISSIONS]);
/** « 2026-11-30 » : le lundi de la semaine d'un jour (point 52 : chaque bricolage entre avec le client et la semaine). */
export const semaineDe = (jour) => (estJour(jour) ? cleJour(debutSemaine(versDate(jour))) : null);
/** « 30/11 ». */
export const jjmm = (jour) => (estJour(jour) ? `${jour.slice(8, 10)}/${jour.slice(5, 7)}` : '');

/** Une ligne de equipe_socle, propre : des listes toujours présentes, des valeurs connues ou rien. */
export function lireBrique(l) {
  return {
    id: l.id,
    nom: propre(l.nom),
    detail: chaine(l.detail).trim() || null,
    sorte: Object.hasOwn(DIT_SORTE, l.sorte) ? l.sorte : 'bricolage',
    decision: Object.hasOwn(DIT_DECISION, l.decision) ? l.decision : null,
    tranchee_par: propre(l.tranchee_par) || null,
    tranchee_le: estJour(l.tranchee_le) ? l.tranchee_le : null,
    modeles: Object.hasOwn(DIT_MODELES, l.modeles) ? l.modeles : null,
    sans_yacer: ouiNon(l.sans_yacer),
    refusee_terrain: l.refusee_terrain === true,
    refus_note: chaine(l.refus_note).trim() || null,
    installe_par: propre(l.installe_par) || null,
    reglage_client: l.reglage_client === true,
    remontees: [...new Set(liste(l.remontees).filter((x) => typeof x === 'string' && x))],
    vus_chez: liste(l.vus_chez)
      .filter((v) => v && typeof v === 'object' && (v.client_id || propre(v.nom)))
      .map((v) => ({ client_id: v.client_id || null, nom: propre(v.nom) || null, le: estJour(v.le) ? v.le : null })),
    reponses: [...new Set(liste(l.reponses).filter((x) => typeof x === 'string' && /:P\d+$/.test(x)))],
    auteur: l.auteur || null,
    source: l.source || 'app',
    cree_le: l.cree_le || null,
    maj_le: l.maj_le || null,
  };
}

/** Les remontées du lot 2 qu'aucune ligne du registre ne rattache encore : elles attendent d'être rangées. */
export function remonteesLibres(etat) {
  const prises = new Set(liste(etat?.[CLE_SOCLE]).filter((l) => !l.supprime_le).flatMap((l) => liste(l.remontees)));
  return remonteesAuSocle(etat).filter((r) => !prises.has(r.id));
}

/**
 * Le registre : une ligne par demande, avec les clients chez qui on l'a vue (par les remontées rattachées, puis par une
 * note à la main), leur nombre, et la place de la ligne dans la revue du lundi.
 */
export function registre(etat, maintenant = new Date()) {
  const remontees = new Map(remonteesAuSocle(etat).map((r) => [r.id, r]));
  const noms = new Map(liste(etat?.clients).map((c) => [c.id, c.nom]));
  const semaine = semaineDeRevue(maintenant);
  return liste(etat?.[CLE_SOCLE])
    .filter((l) => !l.supprime_le && propre(l.nom))
    .sort((a, b) => String(a.cree_le || '').localeCompare(String(b.cree_le || '')))
    .map((brut, i) => {
      const l = lireBrique(brut);
      const vues = [];
      for (const id of l.remontees) {
        const r = remontees.get(id);
        if (r) vues.push({ cle: `r:${r.id}`, client_id: r.client_id, nom: noms.get(r.client_id) || 'Client retiré', le: r.le, par: r.par, demande: r.demande, sorte: r.sorte, detail: r.detail, remontee: r.id });
      }
      for (const [k, v] of l.vus_chez.entries()) vues.push({ cle: `v:${k}`, client_id: v.client_id, nom: (v.client_id && noms.get(v.client_id)) || v.nom || 'Client', le: v.le, par: null, demande: null, sorte: null, detail: null, remontee: null, note: k });
      vues.sort((a, b) => chaine(a.le).localeCompare(chaine(b.le)));
      const clients = [];
      for (const v of vues) {
        const cle = v.client_id || `nom:${v.nom.toLowerCase()}`;
        if (!clients.some((c) => c.cle === cle)) clients.push({ cle, client_id: v.client_id, nom: v.nom, le: v.le, semaine: semaineDe(v.le) });
      }
      const jours = vues.map((v) => v.le).filter(estJour);
      const vueCetteSemaine = jours.some((j) => j >= semaine.du && j <= semaine.au);
      const deux = clients.length >= DEUX_CLIENTS;
      // À la revue : une demande vue chez deux clients, pas encore tranchée ou qui attendait son deuxième client ; un
      // bricolage de la semaine pas encore tranché.
      const revue = deux && (!l.decision || l.decision === 'attend') ? 'deux' : !l.decision && l.sorte === 'bricolage' && vueCetteSemaine ? 'semaine' : null;
      return { ...l, ordre: i + 1, vues, clients, nbClients: clients.length, premiere: jours[0] || null, derniere: jours[jours.length - 1] || null, revue };
    });
}

/** La semaine que couvre la prochaine revue du lundi (aujourd'hui si c'est lundi) : les sept jours qui la précèdent. */
export function semaineDeRevue(maintenant = new Date()) {
  const d = versDate(maintenant);
  const lundi = d.getDay() === 1 ? d : ajouterJours(debutSemaine(d), 7);
  return { lundi: cleJour(lundi), du: cleJour(ajouterJours(lundi, -7)), au: cleJour(ajouterJours(lundi, -1)) };
}

/**
 * La revue du lundi (points 52 à 54, 141) : ce qui se tranche chaque lundi à trois, à la majorité, dans les dix minutes du socle (Teo, 10/12/2026).
 * aRanger : les remontées du terrain qu'aucune ligne ne rattache ; deuxClients : les demandes vues chez deux clients ;
 * semaine : les bricolages de la semaine ; tranchees : ce qui a été tranché depuis le début de la semaine couverte.
 */
export function revueDuLundi(etat, maintenant = new Date()) {
  const semaine = semaineDeRevue(maintenant);
  const lignes = registre(etat, maintenant);
  const aRanger = remonteesLibres(etat).map((r) => ({ ...r, cetteSemaine: r.le >= semaine.du && r.le <= semaine.au }));
  const deuxClients = lignes.filter((l) => l.revue === 'deux');
  const semaineSeule = lignes.filter((l) => l.revue === 'semaine');
  const tranchees = lignes.filter((l) => l.decision && l.tranchee_le && l.tranchee_le >= semaine.du);
  return { ...semaine, aRanger, deuxClients, semaine: semaineSeule, tranchees, total: aRanger.length + deuxClients.length + semaineSeule.length };
}

/** Le décompte affiché en tête du registre. */
export function compteRegistre(lignes) {
  return {
    total: lignes.length,
    aTrancher: lignes.filter((l) => !l.decision).length,
    revue: lignes.filter((l) => l.revue).length,
    entre: lignes.filter((l) => l.decision === 'entre').length,
    attend: lignes.filter((l) => l.decision === 'attend').length,
    reste: lignes.filter((l) => l.decision === 'reste').length,
    refusees: lignes.filter((l) => l.refusee_terrain).length,
  };
}

/**
 * Les champs d'une ligne à écrire, vérifiés : { champs } ou { refus }. `actuelle` : la ligne telle qu'elle est (pour une
 * modification). Une décision porte toujours un nom et une date (point 54) ; la retirer efface les deux.
 */
export function champsBrique(brut, { actuelle = null, par = '', aujourdhui = cleJour(new Date()) } = {}) {
  const avant = actuelle ? lireBrique(actuelle) : null;
  const champs = {};
  const texte = (cle, requis = false) => {
    if (!Object.hasOwn(brut, cle)) return null;
    const v = cle === 'detail' || cle === 'refus_note' ? chaine(brut[cle]).trim() : propre(brut[cle]);
    if (requis && !v) return `« ${cle} » ne peut pas être vide.`;
    if (v.length > PLAFONDS[cle]) return `« ${cle} » dépasse ${PLAFONDS[cle]} caractères.`;
    champs[cle] = v || null;
    return null;
  };
  const erreur = texte('nom', !avant) || texte('detail') || texte('refus_note') || texte('installe_par');
  if (erreur) return { refus: erreur };
  if (!avant && !champs.nom) return { refus: 'Une ligne du registre commence par la demande, en une phrase.' };
  if (Object.hasOwn(brut, 'sorte')) {
    if (!Object.hasOwn(DIT_SORTE, brut.sorte)) return { refus: '« sorte » vaut bricolage ou brique.' };
    champs.sorte = brut.sorte;
  }
  if (Object.hasOwn(brut, 'modeles')) {
    if (brut.modeles !== null && brut.modeles !== '' && !Object.hasOwn(DIT_MODELES, brut.modeles)) return { refus: '« modeles » vaut renforce, banal ou rien.' };
    champs.modeles = brut.modeles || null;
  }
  if (Object.hasOwn(brut, 'sans_yacer')) champs.sans_yacer = ouiNon(brut.sans_yacer);
  if (Object.hasOwn(brut, 'refusee_terrain')) champs.refusee_terrain = brut.refusee_terrain === true;
  if (Object.hasOwn(brut, 'reglage_client')) champs.reglage_client = brut.reglage_client === true;
  if (Object.hasOwn(brut, 'decision')) {
    const d = brut.decision || null;
    if (d !== null && !Object.hasOwn(DIT_DECISION, d)) return { refus: '« decision » vaut entre, attend, reste ou rien.' };
    if (d) {
      const qui = propre(brut.tranchee_par) || propre(par);
      if (!qui) return { refus: 'Une décision porte le nom de qui l’a tranchée.' };
      if (qui.length > PLAFONDS.tranchee_par) return { refus: '« tranchee_par » est trop long.' };
      champs.decision = d;
      champs.tranchee_par = qui;
      champs.tranchee_le = estJour(brut.tranchee_le) ? brut.tranchee_le : aujourdhui;
    } else Object.assign(champs, { decision: null, tranchee_par: null, tranchee_le: null });
  }
  if (Object.hasOwn(brut, 'remontees')) champs.remontees = [...new Set(liste(brut.remontees).filter((x) => typeof x === 'string' && x))];
  if (Object.hasOwn(brut, 'vus_chez')) {
    champs.vus_chez = liste(brut.vus_chez)
      .filter((v) => v && typeof v === 'object' && (v.client_id || propre(v.nom)))
      .map((v) => ({ client_id: v.client_id || null, nom: propre(v.nom).slice(0, 120) || null, le: estJour(v.le) ? v.le : aujourdhui }));
  }
  if (Object.hasOwn(brut, 'reponses')) champs.reponses = [...new Set(liste(brut.reponses).filter((x) => typeof x === 'string' && /:P\d+$/.test(x)))];
  return { champs };
}

/** Une ligne nouvelle à partir d'une remontée du lot 2 : la demande, sa sorte, la remontée rattachée. */
export function brouillonDepuisRemontee(r) {
  return { nom: propre(r.demande).slice(0, PLAFONDS.nom), detail: r.detail || null, sorte: r.sorte === 'brique' ? 'brique' : 'bricolage', remontees: [r.id] };
}

/* ——— la brique laissée au socle par une mission (point 55) ——— */

const missionsVivantes = (etat) => liste(etat?.[CLE_SOCLE_MISSIONS]).filter((m) => !m.supprime_le);

/** La réponse « brique laissée au socle » d'une synthèse d'audit, ou rien. */
export function briqueDeSynthese(etat, syntheseId) {
  const m = missionsVivantes(etat).find((x) => x.synthese_id === syntheseId);
  if (!m) return null;
  const b = liste(etat?.[CLE_SOCLE]).find((x) => x.id === m.brique_id);
  return { id: m.id, reponse: m.reponse === 'brique' ? 'brique' : 'aucune', brique: b ? { id: b.id, nom: propre(b.nom) } : null, note: chaine(m.note).trim() || null, par: propre(m.par) || null, le: estJour(m.le) ? m.le : null };
}

/**
 * Les champs d'une réponse à écrire : { champs } ou { refus }.
 * @param {{ synthese: any, reponse: string, brique_id?: string|null, note?: string, par?: string, aujourdhui?: string }} p
 */
export function champsMission({ synthese, reponse, brique_id = null, note = '', par = '', aujourdhui = cleJour(new Date()) }) {
  if (!synthese?.id || !synthese.client_id) return { refus: 'La brique laissée au socle se note sur une synthèse d’audit.' };
  if (reponse !== 'brique' && reponse !== 'aucune') return { refus: '« reponse » vaut brique ou aucune.' };
  if (reponse === 'brique' && !brique_id) return { refus: 'Dites quelle brique du registre la mission laisse.' };
  const qui = propre(par);
  if (!qui) return { refus: 'La réponse porte le nom de qui l’a donnée.' };
  return {
    champs: {
      synthese_id: synthese.id,
      client_id: synthese.client_id,
      mission_id: synthese.mission_id || null,
      reponse,
      brique_id: reponse === 'brique' ? brique_id : null,
      note: chaine(note).trim().slice(0, PLAFONDS.note) || null,
      par: qui.slice(0, PLAFONDS.par),
      le: aujourdhui,
    },
  };
}

/**
 * Contrat lot 3 → lot 5 : une ligne par synthèse d'audit, avec la brique laissée au socle.
 * reponse null = pas encore répondu (pas mesuré).
 * @returns {{ client_id: string, mission_id: string|null, synthese_id: string, reponse: 'brique'|'aucune'|null,
 *   brique: { id: string, nom: string }|null, le: string|null, par: string|null }[]}
 */
export function briqueParMission(etat) {
  return liste(etat?.syntheses)
    .filter((s) => !s.supprime_le && s.id && s.client_id)
    .sort((a, b) => String(a.cree_le || '').localeCompare(String(b.cree_le || '')))
    .map((s) => {
      const b = briqueDeSynthese(etat, s.id);
      return { client_id: s.client_id, mission_id: s.mission_id || null, synthese_id: s.id, reponse: b ? b.reponse : null, brique: b?.brique || null, le: b?.le || null, par: b?.par || null };
    });
}

/* ——— la part du socle chez un client ——— */

/** Le dernier jeu de réponses d'un client (celui que montre l'app, comme dossiers() de parcours.js). */
const jeuDe = (etat, clientId) =>
  liste(etat?.reponses)
    .filter((r) => r.client_id === clientId && !r.supprime_le)
    .sort((a, b) => new Date(b.cree_le || 0) - new Date(a.cree_le || 0))[0] || null;

/** Les réponses retenues d'un client : un problème coché pour la R2 et sa réponse choisie. Clé « <id du jeu>:<P1> ». */
export function reponsesRetenues(etat, clientId) {
  const jeu = jeuDe(etat, clientId);
  if (!jeu) return [];
  return liste(jeu.problemes)
    .filter((p) => p && Array.isArray(p.reponses) && choixDe(jeu.choix, p.numero).coche === true)
    .map((p) => ({ p, r: retenue(p, jeu.choix) }))
    .filter((x) => x.r)
    .map(({ p, r }) => ({ cle: `${jeu.id}:${p.numero}`, client_id: clientId, jeu_id: jeu.id, numero: p.numero, probleme: propre(p.probleme), titre: propre(r.titre), sorte: Object.hasOwn(SORTES_REPONSE, r.sorte) ? r.sorte : null }));
}

/**
 * Contrat lot 3 → lot 5 : la part du socle chez un client. part = réponses retenues dont la sorte est « existe » ou
 * rattachées à une brique du registre, sur toutes ses réponses retenues ; null s'il n'en a aucune.
 * @returns {{ part: number|null, socle: number, total: number, base: string }}
 */
export function partDuSocle(etat, clientId) {
  const retenues = reponsesRetenues(etat, clientId);
  if (!retenues.length) return { part: null, socle: 0, total: 0, base: 'Aucune réponse retenue : pas encore mesuré.' };
  const couvertes = new Set(liste(etat?.[CLE_SOCLE]).filter((l) => !l.supprime_le).flatMap((l) => lireBrique(l).reponses));
  const socle = retenues.filter((x) => x.sorte === 'existe' || couvertes.has(x.cle)).length;
  return {
    part: socle / retenues.length,
    socle,
    total: retenues.length,
    base: `${pluriel(socle, 'réponse retenue sur', 'réponses retenues sur')} ${retenues.length} du dernier jeu de réponses viennent du socle (brique qui existe, ou rattachée au registre).`,
  };
}

/** La ligne du registre d'une réponse retenue, s'il y en a une. */
export const briqueDeReponse = (etat, cle) => {
  const l = liste(etat?.[CLE_SOCLE]).find((x) => !x.supprime_le && liste(x.reponses).includes(cle));
  return l ? { id: l.id, nom: propre(l.nom) } : null;
};

/** Le registre en texte, pour Claude ou un export : une ligne par demande. */
export function texteRegistre(etat, maintenant = new Date()) {
  const lignes = registre(etat, maintenant);
  if (!lignes.length) return 'Le registre du socle est vide.';
  return lignes
    .map((l) =>
      [
        `${l.ordre}. ${l.nom}`,
        DIT_SORTE[l.sorte],
        `${pluriel(l.nbClients, 'client', 'clients')}${l.clients.length ? ` (${l.clients.map((c) => c.nom).join(', ')})` : ''}`,
        l.decision ? `${DIT_DECISION[l.decision]}, tranché par ${l.tranchee_par} le ${jjmm(l.tranchee_le)}` : 'à trancher',
        l.modeles ? `avec les modèles : ${DIT_MODELES[l.modeles].toLowerCase()}` : null,
        l.sans_yacer === true ? 'posée sans Yacer' : l.sans_yacer === false ? 'posée avec Yacer' : null,
        l.refusee_terrain ? `refusée par le terrain${l.refus_note ? ` (${l.refus_note})` : ''}` : null,
        l.installe_par ? `installée par ${l.installe_par}` : null,
      ]
        .filter(Boolean)
        .join(' · '),
    )
    .join('\n');
}
