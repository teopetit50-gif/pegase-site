// L'étape Formation du parcours : du feu vert du lot 1 (fin de la Mise en place) au démarrage (06/12/2026, Teo :
// « pas besoin de confirmer, lance le build »). Sans réseau ni écran : qui apprend quoi, les séances, ce que chacun sait
// refaire seul, les fiches au poste et les critères de « Prêt à démarrer ». Les écrans sont dans
// src/v2/daliro/FormationEquipe.tsx ; la table est base/024_formation.sql.
//
// Conçue d'après les méthodes relevées le 06/12/2026 :
//   former par métier, sur ses gestes de bout en bout, exceptions comprises, jamais sur les écrans ;
//   former le référent d'abord : il a déjà joué la recette, puis il co-anime ;
//   former au plus près du démarrage, sur ses vraies données, déjà chargées pendant la mise en place ;
//   vérifier que chaque personne sait refaire ses gestes seule, et non qu'elle était présente ;
//   donner des aides au poste : une fiche d'une page par métier.
// Les réglages retenus : les séances dans les 10 jours ouvrés avant le démarrage, une heure et demie au plus par
// séance, un groupe par métier ; Omega anime, le référent co-anime et devient le premier recours de ses collègues ;
// avant le démarrage, chacun refait ses gestes seul, et un absent a une séance de rattrapage sans bloquer les autres.
//
// Claude prépare (ranger_formation) ; l'équipe seule note « fait seul », une fiche relue ou remise, la date de
// démarrage fixée avec le client et « Prêt à démarrer ». Jamais de compte à rebours ni de « retard ».
// Les étapes Démarrage et Suivi mensuel lisent `pret` et `demarrageLe` d'etatFormation.

import { ajouterJours, cleJour, ecartJours, versDate } from './dates.js';
import { insecables } from './lancement.js';
import { etatMiseEnPlace, leJour, nouvelId } from './mise-en-place.js';
import { lireSynthese, syntheseDuClient } from './synthese-audit.js';

export const REGLAGES_FORMATION = { fenetreOuvres: 10, dureeMax: 90, parMetier: true, rattrapage: true };

export const LIEUX = [
  { cle: 'sur_place', libelle: 'Sur place' },
  { cle: 'visio', libelle: 'En visio' },
];

const tableau = (v) => (Array.isArray(v) ? v : []);
const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const plein = (v) => typeof v === 'string' && v.trim() !== '';
const minuscule = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const majuscule = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
/** Un mot comparable : sans accents, sans casse, sans ponctuation. */
export const plat = (t) =>
  String(t || '')
    .replace(/’/g, "'")
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Avance ou recule de n jours ouvrés (lundi à vendredi). */
export function ajouterOuvres(date, n) {
  let d = versDate(date);
  let reste = Math.abs(n);
  const pas = n < 0 ? -1 : 1;
  while (reste > 0) {
    d = ajouterJours(d, pas);
    if (d.getDay() !== 0 && d.getDay() !== 6) reste -= 1;
  }
  return d;
}

export const formationDuClient = (formations, clientId) =>
  tableau(formations)
    .filter((f) => f.client_id === clientId && !f.supprime_le)
    .sort((a, b) => String(b.cree_le || '').localeCompare(String(a.cree_le || '')))[0] || null;

/** La ligne de la table, ses colonnes toujours présentes. */
export function lireFormation(f) {
  if (!f) return null;
  return {
    ...f,
    personnes: tableau(f.personnes).map((p) => ({ ...p, gestes: tableau(p.gestes).filter(plein), faits: objet(p.faits) })),
    seances: tableau(f.seances).map((s) => ({ ...s, personnes: tableau(s.personnes) })),
    fiches: tableau(f.fiches),
    planning: objet(f.planning),
    pret: objet(f.pret),
    demarrage_le: plein(f.demarrage_le) ? f.demarrage_le : null,
  };
}

/** Le nom qu'on lit : la personne si on la connaît, sinon son poste (jamais un nom inventé). */
export const nomDe = (p) => (plein(p?.nom) ? p.nom.trim() : plein(p?.poste) ? p.poste.trim() : 'Personne à nommer');
/** Le métier d'une personne : le groupe de sa séance et de sa fiche au poste. */
export const metierDe = (p) => (plein(p?.metier) ? p.metier.trim() : p?.referent ? 'Référent' : 'Métier à préciser');

/* ——— d'où viennent les gestes : les circuits de la synthèse et les scénarios de recette du lot 1 ——— */

/** « qui » d'une étape de circuit (« Comptable », « Vendeur », « Camille ») désigne-t-il cette personne ? */
export function designe(qui, p) {
  const q = plat(qui);
  if (q.length < 3) return false;
  return [p?.nom, p?.poste, p?.metier].some((x) => {
    const v = plat(x);
    return v.length >= 3 && (v === q || v.startsWith(`${q} `) || v.startsWith(q) || q.startsWith(v) || ` ${v} `.includes(` ${q} `));
  });
}

/** Les étapes « étape · qui » d'un scénario (« Réception · compta → Contrôle · Camille »). */
export const etapesScenario = (s) =>
  String(s?.etapes || '')
    .split('→')
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => {
      const [etape, ...qui] = t.split('·').map((x) => x.trim());
      return { etape, qui: qui.join(' · ') };
    })
    .filter((x) => x.etape);

/** Toutes les étapes du lot : celles des circuits qui touchent ses problèmes, puis celles de ses scénarios. */
export function etapesDuLot({ synthese, lot, scenarios = [] }) {
  const codes = new Set(tableau(lot?.problemes).map((p) => (typeof p === 'string' ? p : p.code)));
  const liste = [];
  for (const c of tableau(synthese?.circuits)) {
    for (const e of tableau(c.etapes)) if (plein(e.etape) && tableau(e.problemes).some((code) => codes.has(code))) liste.push({ etape: e.etape.trim(), qui: e.qui || '' });
  }
  for (const s of tableau(scenarios).filter((x) => Number(x.lot) === Number(lot?.numero || 1))) liste.push(...etapesScenario(s));
  return liste;
}

const unique = (liste) => {
  const vus = new Set();
  return liste.filter((x) => {
    const k = plat(x);
    if (!k || vus.has(k)) return false;
    vus.add(k);
    return true;
  });
};

/** Les gestes d'une personne pour le lot : les étapes dont elle est le « qui ». Le référent les a tous (il a joué la recette). */
export const gestesDe = (p, etapes) => unique(p?.referent ? etapes.map((e) => e.etape) : etapes.filter((e) => designe(e.qui, p)).map((e) => e.etape));

/** Le référent tel que la restitution l'a noté (« Camille Test » ou « Dominique Test, comptable ») : { nom, poste }. */
export function lireReferent(texte) {
  if (!plein(texte)) return null;
  const [nom, ...reste] = texte.split(',').map((x) => x.trim());
  return nom ? { nom, poste: reste.join(', ') } : null;
}

/* ——— l'état d'une personne et d'une séance ——— */

export function etatPersonne(p, fo) {
  const gestes = tableau(p?.gestes);
  const faits = objet(p?.faits);
  const fait = gestes.filter((g) => faits[g]?.le);
  const concerne = gestes.length > 0 && !p?.hors;
  const seances = tableau(fo?.seances).filter((s) => tableau(s.personnes).includes(p.id));
  return {
    concerne,
    fait: fait.length,
    reste: gestes.filter((g) => !faits[g]?.le),
    autonome: concerne && fait.length === gestes.length,
    seance: seances.find((s) => !s.rattrapage) || null,
    rattrapage: seances.find((s) => s.rattrapage) || null,
  };
}

/** La fin d'une séance, en instant ISO. */
export const finSeance = (s) => (s?.quand ? new Date(versDate(s.quand).getTime() + (Number(s.duree) || REGLAGES_FORMATION.dureeMax) * 60000).toISOString() : null);

/** La fenêtre des séances : les 10 jours ouvrés avant le démarrage (le jour du démarrage exclu). */
export function fenetre(demarrageLe) {
  if (!plein(demarrageLe)) return null;
  return { du: cleJour(ajouterOuvres(demarrageLe, -REGLAGES_FORMATION.fenetreOuvres)), au: cleJour(ajouterOuvres(demarrageLe, -1)) };
}

export function etatSeance(s, fo, maintenant = new Date()) {
  const f = fenetre(fo?.demarrage_le);
  const jour = s?.quand ? cleJour(versDate(s.quand)) : null;
  const duree = Number(s?.duree) || REGLAGES_FORMATION.dureeMax;
  return {
    jour,
    fin: finSeance(s),
    passee: Boolean(s?.quand) && new Date(finSeance(s)) < maintenant,
    horsFenetre: Boolean(f && jour) && (jour < f.du || jour > f.au),
    tropLongue: duree > REGLAGES_FORMATION.dureeMax,
    duree,
  };
}

/* ——— les fiches au poste : une page par métier, en markdown simple ——— */
export const ficheDe = (fo, metier) => tableau(fo?.fiches).find((x) => plat(x.metier) === plat(metier)) || null;

/** La fiche de départ d'un métier : ses gestes, l'inhabituel, à qui demander. Claude la réécrit, l'équipe la relit. */
export function ficheType(gestes, referent) {
  // relu par l'agent relecteur le 06/12/2026 : le mot du lecteur (ses tâches), « personne référente », et qui reçoit la question
  const lignes = ['## Vos tâches dans Omega'];
  for (const g of gestes.length ? gestes : ['À compléter avec vos tâches du premier lot']) lignes.push(`- ${g}`);
  lignes.push('', '## Un cas inhabituel');
  lignes.push(`Notez-le avec ses références et montrez-le à ${referent || 'la personne référente'}.`);
  lignes.push('', '## Une question');
  lignes.push(`Adressez-vous d'abord à ${referent ? `${referent}, personne référente pour Omega` : 'la personne référente pour Omega'}. Si votre question ne se règle pas sur place, elle est transmise à l'équipe Omega.`);
  return lignes.join('\n');
}

/** Le markdown simple d'une fiche, lu en blocs : titres (## et ###), listes (- ), paragraphes. */
export function lireMarkdown(texte) {
  const sections = [];
  let courante = { id: 'debut', titre: '', niveau: 2, blocs: [] };
  const pousser = () => {
    if (courante.titre || courante.blocs.length) sections.push(courante);
  };
  let liste = null;
  for (const brute of String(texte || '').split('\n')) {
    const ligne = brute.trim();
    const titre = /^(#{2,3})\s+(.+)$/.exec(ligne);
    if (titre) {
      pousser();
      liste = null;
      courante = { id: `s-${sections.length + 1}-${plat(titre[2]).replace(/\s+/g, '-').slice(0, 40)}`, titre: titre[2].trim(), niveau: titre[1].length, blocs: [] };
      continue;
    }
    const puce = /^[-*]\s+(.+)$/.exec(ligne);
    if (puce) {
      if (!liste) {
        liste = { liste: [] };
        courante.blocs.push(liste);
      }
      liste.liste.push(puce[1].trim());
      continue;
    }
    liste = null;
    if (ligne) courante.blocs.push({ p: ligne.replace(/^#\s+/, '') });
  }
  pousser();
  return sections;
}

/* ——— les critères de « Prêt à démarrer » : une courte liste objective ——— */
export function criteresFormation(fo, personnes) {
  const concernes = personnes.filter((p) => p.concerne);
  const presents = concernes.filter((p) => !p.absent);
  const absents = concernes.filter((p) => p.absent && !p.autonome);
  const autonomes = presents.filter((p) => p.autonome);
  const metiers = unique(concernes.filter((p) => plein(p.metier)).map((p) => p.metier.trim()));
  const remises = metiers.filter((m) => ficheDe(fo, m)?.remise_le);
  const referent = personnes.find((p) => p.referent) || null;
  const liste = [];
  liste.push({
    cle: 'gestes',
    libelle: 'Chacun a fait ses gestes seul',
    ok: presents.length > 0 && autonomes.length === presents.length,
    detail: presents.length
      ? `${autonomes.length} sur ${presents.length}${absents.length ? `, ${pluriel(absents.length, 'absent à part', 'absents à part')}` : ''}`
      : 'Personne de concerné pour l’instant',
  });
  liste.push({
    cle: 'fiches',
    libelle: 'Les fiches au poste sont remises',
    ok: metiers.length > 0 && remises.length === metiers.length,
    detail: metiers.length ? `${remises.length} sur ${metiers.length}` : 'Aucun métier concerné',
  });
  liste.push({
    cle: 'demarrage',
    libelle: 'La date de démarrage est fixée avec le client',
    ok: Boolean(fo?.demarrage_le),
    detail: fo?.demarrage_le ? `Le ${leJour(fo.demarrage_le)}` : 'À fixer avec lui',
  });
  liste.push({
    cle: 'referent',
    libelle: 'Le référent est prêt',
    ok: Boolean(referent && referent.autonome && !referent.absent),
    detail: !referent ? 'Pas de référent nommé' : referent.autonome ? `${nomDe(referent)}, ses gestes faits seul` : `${nomDe(referent)} : ${referent.fait} geste${referent.fait > 1 ? 's' : ''} sur ${referent.gestes.length}`,
  });
  return liste;
}

/* ——— lot 4 (point 50 des vidéos, 06/12/2026) : les volontaires de chaque métier, formés en premier ———
   Une personne volontaire porte « volontaire: true » dans personnes (jsonb existant, aucune migration). Repérée à l'audit
   (on y note les prénoms de ceux qui font le travail), elle est formée avant les autres de son métier, dans une séance à
   elle ; ses résultats entraînent les autres. On lui montre le geste du quotidien, pas tout le logiciel.
   Indicatif : « Prêt à démarrer » n'en dépend pas (les critères ci-dessus restent les seuls). */
export function volontairesParMetier(personnes) {
  const concernes = tableau(personnes).filter((p) => p.concerne && !p.referent);
  const quand = (liste) => liste.map((p) => (p.seance?.quand ? String(p.seance.quand) : null)).filter(Boolean).sort()[0] || null;
  return unique(concernes.map((p) => metierDe(p))).map((metier) => {
    const du = concernes.filter((p) => metierDe(p) === metier);
    const vols = du.filter((p) => p.volontaire);
    const autres = du.filter((p) => !p.volontaire);
    const premiere = quand(vols);
    const autresLe = quand(autres);
    const memeSeance = vols.some((v) => v.seance && autres.some((a) => a.seance?.id && a.seance.id === v.seance.id));
    const enPremier = vols.length > 0 && Boolean(premiere) && !memeSeance && (!autresLe || premiere < autresLe);
    const noms = vols.map((p) => nomDe(p)).join(', ');
    const texte = !vols.length
      ? `${metier} : aucun volontaire nommé`
      : !premiere
        ? `${noms} : séance à caler avant celle des autres`
        : memeSeance || (autresLe && premiere >= autresLe)
          ? `${noms} : même séance que les autres, ou après ; lui en donner une à part, avant`
          : `${noms} : sa séance passe en premier, le ${leJour(premiere.slice(0, 10))}`;
    return { metier, volontaires: vols, autres: autres.length, premiere, autresLe, enPremier, texte };
  });
}

/** La phrase de ce qui reste à faire, dans l'ordre du travail : le référent d'abord, puis les métiers. */
function suite(fo, personnes, seances, criteres) {
  if (!personnes.length) return 'Lister qui apprend quoi';
  const sansGestes = personnes.find((p) => !p.hors && !p.gestes.length && p.referent);
  if (sansGestes) return `Donner ses gestes à ${nomDe(sansGestes)}`;
  const referent = personnes.find((p) => p.referent);
  if (!fo.demarrage_le) return 'Fixer avec le client la date de démarrage';
  if (referent && !referent.seance) return 'Planifier la séance du référent';
  const metiers = unique(personnes.filter((p) => p.concerne && !p.referent).map((p) => metierDe(p)));
  const sansSeance = metiers.find((m) => !seances.some((s) => !s.rattrapage && plat(s.metier) === plat(m)));
  if (sansSeance) return `Planifier la séance : ${minuscule(sansSeance)}`;
  const sansDate = seances.find((s) => !s.quand);
  if (sansDate) return `Dater la séance : ${minuscule(sansDate.metier || 'à préciser')}`;
  const aEcrire = metiers.find((m) => !plein(ficheDe(fo, m)?.texte));
  if (aEcrire) return `Préparer la fiche au poste : ${minuscule(aEcrire)}`;
  const aRelire = metiers.find((m) => !ficheDe(fo, m)?.relue_le);
  if (aRelire) return `Relire la fiche au poste : ${minuscule(aRelire)}`;
  const aRemettre = metiers.find((m) => !ficheDe(fo, m)?.remise_le);
  if (aRemettre) return `Remettre la fiche au poste : ${minuscule(aRemettre)}`;
  if (referent && !referent.autonome) return `Faire refaire ses gestes seul au référent, ${nomDe(referent)}`;
  const absent = personnes.find((p) => p.concerne && p.absent && !p.autonome && !p.rattrapage);
  if (absent) return `Planifier le rattrapage de ${nomDe(absent)}`;
  const reste = personnes.find((p) => p.concerne && !p.absent && !p.autonome);
  if (reste) return `Faire refaire ses gestes seul : ${nomDe(reste)}`;
  if (criteres.every((c) => c.ok)) return 'Noter « Prêt à démarrer »';
  return 'Suivre les critères de « Prêt à démarrer »';
}

/**
 * Où en est la formation : { mep, lot, feuVert, fo, personnes, seances, metiers, criteres, prete, pret, demarrageLe,
 * fenetre, prochaine, depuis }. `pret` ({ le, par }) n'existe que quand l'équipe a noté « Prêt à démarrer ».
 */
export function etatFormation(client, { audits = [], syntheses = [], missions = [], mises = [], formations = [], fichesPoste = [] } = {}, maintenant = new Date()) {
  const mep = etatMiseEnPlace(client, { audits, syntheses, missions, mises }, maintenant);
  const lot = mep.lots[0] || null;
  const feuVert = lot?.feuVert || null;
  const fo = lireFormation(formationDuClient(formations, client?.id));
  const personnes = tableau(fo?.personnes).map((p) => ({ ...p, ...etatPersonne(p, fo) }));
  const seances = tableau(fo?.seances)
    .map((s) => ({ ...s, ...etatSeance(s, fo, maintenant) }))
    .sort((a, b) => (a.quand && b.quand ? String(a.quand).localeCompare(String(b.quand)) : a.quand ? -1 : b.quand ? 1 : 0));
  const metiers = unique(personnes.filter((p) => p.concerne).map((p) => metierDe(p)));
  const criteres = fo ? criteresFormation(fo, personnes) : [];
  const pret = fo?.pret?.le ? fo.pret : null;
  const prochaine = !feuVert
    ? 'Le lot 1 doit avoir son feu vert'
    : !fo
      ? 'Préparer la formation'
      : pret
        ? `Prêt à démarrer, noté le ${leJour(pret.le)}`
        : suite(fo, personnes, seances, criteres);
  return {
    mep,
    lot,
    feuVert,
    fo,
    personnes,
    seances,
    metiers,
    referent: personnes.find((p) => p.referent) || null,
    criteres,
    prete: criteres.length > 0 && criteres.every((c) => c.ok),
    pret,
    demarrageLe: fo?.demarrage_le || null,
    fenetre: fenetre(fo?.demarrage_le),
    prochaine,
    depuis: fo?.cree_le || feuVert?.le || null,
    fichesPoste: tableau(fichesPoste).filter((f) => f.client_id === client?.id && !f.supprime_le),
  };
}

/* ——— préparer : ce qu'on pose quand on crée la formation ——— */
/** Qui apprend quoi, d'après les fiches poste de l'audit ; le référent du lot 1 d'abord ; une séance par métier, sans date. */
export function preparerFormation({ synthese, lot, scenarios = [], fichesPoste = [] }) {
  const s = lireSynthese(synthese) || synthese || {};
  const etapes = etapesDuLot({ synthese: s, lot, scenarios });
  const personnes = tableau(fichesPoste)
    .filter((f) => !f.supprime_le)
    .map((f) => {
      const p = { id: nouvelId(), fiche_id: f.id || null, nom: plein(f.personne) ? f.personne.trim() : '', poste: plein(f.poste) ? f.poste.trim() : '', metier: plein(f.pole) ? f.pole.trim() : plein(f.poste) ? f.poste.trim() : '' };
      return { ...p, gestes: gestesDe(p, etapes), faits: {}, absent: false };
    });
  const ref = lireReferent(lot?.qui_client);
  if (ref) {
    const deja = personnes.find((p) => plein(p.nom) && plat(p.nom) === plat(ref.nom));
    if (deja) Object.assign(deja, { referent: true, gestes: gestesDe({ referent: true }, etapes) });
    else {
      const fiche = ref.poste ? personnes.find((p) => designe(ref.poste, p)) : null;
      personnes.unshift({ id: nouvelId(), fiche_id: null, nom: ref.nom, poste: ref.poste || '', metier: fiche?.metier || '', referent: true, gestes: gestesDe({ referent: true }, etapes), faits: {}, absent: false });
    }
  }
  const referent = personnes.find((p) => p.referent) || null;
  const concernes = personnes.filter((p) => p.gestes.length);
  const metiers = unique(concernes.filter((p) => !p.referent).map((p) => metierDe(p)));
  const seance = (metier, ids, plus = {}) => ({ id: nouvelId(), quand: null, duree: REGLAGES_FORMATION.dureeMax, metier, personnes: ids, lieu: 'sur_place', rdv_id: null, notes: '', ...plus });
  const seances = [
    ...(referent ? [seance('Référent', [referent.id], { referent: true })] : []),
    ...metiers.map((m) => seance(m, concernes.filter((p) => !p.referent && metierDe(p) === m).map((p) => p.id))),
  ];
  const metiersFiches = unique(concernes.filter((p) => plein(p.metier)).map((p) => p.metier.trim()));
  const fiches = metiersFiches.map((m) => ({
    metier: m,
    texte: ficheType(unique(concernes.filter((p) => plat(p.metier) === plat(m)).flatMap((p) => p.gestes)), referent ? nomDe(referent) : null),
    relue_le: null,
    remise_le: null,
  }));
  return { synthese_id: s.id || null, personnes, seances, fiches, demarrage_le: null, pret: {}, planning: {} };
}

/** La synthèse et les scénarios dont preparerFormation a besoin, tirés du dossier. */
export function sourcesFormation(client, e, syntheses = []) {
  return {
    synthese: lireSynthese(syntheseDuClient(syntheses, client?.id)),
    lot: e.lot,
    scenarios: tableau(e.mep?.mep?.scenarios),
    fichesPoste: e.fichesPoste,
  };
}

/* ——— le mail du planning, préparé pour Mail, que Teo relit et envoie lui-même ——— */
const prenomDe = (client) => String(client?.contact || '').trim().split(/\s+/)[0] || '';
const heureCourte = (v) => {
  const d = versDate(v);
  return d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, '0')}` : `${d.getHours()} h`;
};
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const jourEcrit = (v) => `${JOURS[versDate(v).getDay()]} ${leJour(v)}`;
const listeNoms = (noms) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}` : noms[0] || '');

export function mailPlanning({ client, e, signataire = '' }) {
  // relu par l'agent relecteur le 06/12/2026 : « personne référente » (le rôle, sans genre), les tâches plutôt que les
  // « gestes », chaque ligne « groupe : date », jamais le poste au masculin à la place d'un nom, et signé Omega
  const fo = e.fo;
  const parId = new Map(e.personnes.map((p) => [p.id, p]));
  const referent = e.referent;
  const nomRef = referent && plein(referent.nom) ? referent.nom.trim() : null;
  const prenom = prenomDe(client);
  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push('Voici le planning de la formation à Omega. Chaque séance réunit les personnes d’un même métier. Elles y apprennent à faire leurs tâches habituelles dans Omega, sur vos propres données déjà chargées.');
  const lignes = e.seances.map((s) => {
    const gens = s.personnes.map((id) => parId.get(id)).filter(Boolean);
    const noms = gens.filter((p) => plein(p.nom)).map((p) => p.nom.trim());
    const qui = s.referent
      ? `Séance de ${nomRef || noms[0] || 'la personne référente'}${nomRef || noms[0] ? ', personne référente' : ''}`
      : `${majuscule(s.metier || 'Un métier')}${noms.length ? ` (${listeNoms(noms)})` : gens.length ? ' (noms à préciser)' : ''}`;
    const rattrapage = s.rattrapage ? ', séance de rattrapage' : '';
    const quand = s.quand ? `${jourEcrit(s.quand)}, de ${heureCourte(s.quand)} à ${heureCourte(s.fin)}, ${s.lieu === 'visio' ? 'en visioconférence' : 'sur place'}` : 'date à convenir ensemble';
    return `- ${qui}${rattrapage} : ${quand}`;
  });
  if (lignes.length) blocs.push(['Les séances', ...lignes].join('\n'));
  if (e.seances.some((s) => s.quand)) blocs.push('Si l’une de ces dates ne vous convient pas, nous la déplaçons volontiers.');
  blocs.push(
    nomRef
      ? `${nomRef} suit sa séance en premier, puis anime les suivantes avec nous. Après la formation, ses collègues pourront se tourner vers ${nomRef} pour leurs questions.`
      : 'La personne référente suit sa séance en premier, puis anime les suivantes avec nous. Après la formation, ses collègues pourront se tourner vers elle pour leurs questions.',
  );
  blocs.push('Avant le démarrage, chaque personne refait ses tâches seule, en notre présence. Cela nous permet de vérifier que tout est clair pour elle.');
  blocs.push('Si une personne ne peut pas venir à sa séance, nous lui proposons une séance de rattrapage. Pour les autres, rien ne change.');
  blocs.push('Chaque personne recevra aussi une fiche d’une page propre à son métier, à garder à son poste.');
  if (fo?.demarrage_le) blocs.push(`Le démarrage est prévu le ${jourEcrit(fo.demarrage_le)}.`);
  blocs.push(['Bien à vous,', signataire, 'Omega'].filter(Boolean).join('\n'));
  const objetMail = `Formation à Omega${client?.nom ? ` chez ${client.nom}` : ''} : le planning`;
  return { objet: insecables(objetMail), texte: insecables(blocs.join('\n\n')) };
}

/** La date d'une séance prête pour un champ <input type="datetime-local">. */
export function champInstant(v) {
  if (!v) return '';
  const d = versDate(v);
  const deux = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}T${deux(d.getHours())}:${deux(d.getMinutes())}`;
}

/** Ce qui est passé depuis une date, en jours (0 aujourd'hui) : pour dire « depuis le », jamais pour presser. */
export const joursDepuis = (v, maintenant = new Date()) => (v ? Math.max(0, -ecartJours(v, maintenant)) : null);
