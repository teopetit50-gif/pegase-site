// L'étape Restitution du parcours, de J+7 à J+10 après l'audit sur site (06/12/2026, Teo : « oui construit »).
// Sans réseau ni écran : la trame de la fiche, la grille gain et effort, le plan arrêté en réunion, l'état de l'étape
// et le récapitulatif à envoyer. Les écrans sont dans src/v2/daliro/RestitutionEquipe.tsx.
//
// Conçue d'après les méthodes relevées le 06/12/2026 (cabinets de conseil, intégrateurs d'ERP, vente B2B) :
//   pas de surprise : le dirigeant voit les constats seul, deux jours avant (pré-câblage) ;
//   la réponse d'abord : la réunion s'ouvre sur l'essentiel, lu ensemble ;
//   ce qui marche, puis ce qui coince ; ses circuits tels qu'ils sont, qu'il corrige ;
//   le coût de ne rien faire, avec ses chiffres ; la grille gain et effort, où il choisit le premier lot ;
//   un nom et une date par lot ; le récapitulatif sous 24 heures, qu'il confirme par retour de mail ;
//   un mot pour les équipes rencontrées ; et rien ne démarre sans plan validé.
//
// La fiche est une fiche d'audit de version RESTITUTION (base/021_restitution.sql) : son texte porte la préparation et
// l'appel « pas de surprise » ; la salle de la réunion vit dans ses réponses, sous les clés « rst.* ».

import { RESTITUTION, estFicheRestitution, lireFiche, sansGras } from './audit.js';
import { versDate } from './dates.js';
import { dateEtape, lireMission, missionDuClient } from './missions-audit.js';
import { chiffrage, eurosLisibles, heuresLisibles, heuresMois, lireSynthese, retenueDe, syntheseDuClient } from './synthese-audit.js';
import { insecables } from './lancement.js';

export { RESTITUTION };
export const titreRestitution = (client) => `Restitution · ${client?.nom ?? ''}`.trim();

/** La trame de la fiche : la préparation, l'appel « pas de surprise », ce qui marche, le déroulé (lu), les notes. */
export const TRAME_RESTITUTION = `## Ce qui commande tout
- **Le but** : sortir de la réunion avec le plan validé, le premier lot choisi par lui, un nom et une date pour chaque lot.
- **Qui** : le dirigeant et celui qui décide avec lui, une heure et demie chez lui.
- **La règle** : pas de surprise. Le dirigeant a tout vu seul deux jours avant ; sans le décideur, on décale la réunion.
- **Ce qu'on lui demande** : valider le plan, choisir par quoi commencer, donner la date de démarrage du premier lot.
- **Le prix de la mise en place** : fixé par Teo avant la réunion ; on ne l'invente jamais sur place.

## L'appel « pas de surprise »
Vingt minutes au téléphone avec le dirigeant seul, deux jours avant la réunion.

### Ce qu'on lui montre (10 min)
1. **« Voici les trois plus gros constats : est-ce que quelque chose vous surprend ? »** Le temps perdu par mois, dit avec les mots de son équipe.
2. **« Voici le plan, lot par lot : qu'est-ce qui vous gêne ? »**

### Ce qu'on lui demande (10 min)
1. **« Y a-t-il quelque chose que vous ne voulez pas entendre devant votre équipe ? »**
2. **« Qui sera là ? Celui qui décide avec vous sera-t-il présent ? »** Sans lui, on décale la réunion.
- Ce qu'on change avant la réunion :

## Ce qui marche chez lui
Trois choses qui marchent bien, dites avec les mots de son équipe (fiches poste). Elles ouvrent la réunion, avant les problèmes.
- Ce qui marche (1) :
- Ce qui marche (2) :
- Ce qui marche (3) :

## Le déroulé de la réunion
Une heure et demie, chez lui. La réunion se note dans sa salle (étape Restitution, « La réunion ») ; le support se projette depuis « Le support ».
- 10 min · L'essentiel, lu ensemble : le temps perdu, ce qu'il coûte, les trois causes, le plan, ce qu'on lui demande.
- 5 min · Ce qui marche chez lui.
- 20 min · Ses circuits, avec ses vrais documents : il dit « c'est ça » ou il corrige.
- 20 min · Les problèmes, du plus coûteux au moins coûteux, chaque chiffre avec sa source.
- 15 min · La grille gain et effort : il choisit par quoi commencer.
- 10 min · Le plan : un nom chez lui et une date pour chaque lot.
- 10 min · Sa décision, et la date de démarrage du premier lot.

## Notes du rendez-vous
- Ce qu'il a dit, mot pour mot :
- Ce qu'on a promis :
- Autre :
`;

// ——— la salle de la réunion : les clés des réponses de la fiche ———
export const CLE_RST = {
  circuit: (i) => `rst.circuit.${i}`, // { avis: 'oui' | 'corriger', correction }
  probleme: (code) => `rst.probleme.${code}`, // { avis: 'oui' | 'revoir', note }
  lot1: 'rst.lot1', // [codes] : ce qu'il a choisi pour commencer
  lot: (n) => `rst.lot.${n}`, // { qui_client, debut } : le nom chez lui et la date, lot par lot (plan arrêté)
  decision: 'rst.decision', // { reponse: 'oui' | 'reflechit' | 'revoir', date_reponse, demarrage, remarques }
  recap: 'rst.recap', // { envoye_le, par, objet } : le récapitulatif est parti
  validation: 'rst.validation', // { le, par, note } : il a confirmé le plan par écrit
};
export const AVIS_CIRCUIT = [
  { cle: 'oui', libelle: 'C’est ça' },
  { cle: 'corriger', libelle: 'À corriger' },
];
export const AVIS_PROBLEME = [
  { cle: 'oui', libelle: 'Confirmé' },
  { cle: 'revoir', libelle: 'À revoir' },
];
export const REPONSES_DECISION = [
  { cle: 'oui', libelle: 'Le plan lui va' },
  { cle: 'reflechit', libelle: 'Il réfléchit' },
  { cle: 'revoir', libelle: 'À revoir' },
];
export const libelleDecision = (cle) => REPONSES_DECISION.find((x) => x.cle === cle)?.libelle || null;

const objet = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const plein = (v) => typeof v === 'string' && v.trim() !== '';
const norme = (t) => String(t || '').replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
const aPlat = (elements) => elements.flatMap((e) => (e.type === 'memo' ? aPlat(e.contenu) : [e]));
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const sansPoint = (t) => String(t || '').trim().replace(/\.$/, '');
// La première lettre en minuscule après un deux-points, sauf un sigle (« ERP », « TVA ») ou une majuscule voulue.
const minuscule = (t) => (t && /^\p{Lu}\p{Ll}/u.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);

// ——— la fiche ———
/** La fiche de restitution du client : la plus récente qui n'est pas à la corbeille. */
export const ficheRestitution = (audits, clientId) =>
  (audits || []).filter((a) => a.client_id === clientId && !a.supprime_le && estFicheRestitution(a)).sort((a, b) => new Date(b.cree_le || 0) - new Date(a.cree_le || 0))[0] || null;

const carteDe = (fiche, morceau) => (fiche ? lireFiche(fiche.contenu || '').find((c) => norme(c.titre).includes(morceau)) || null : null);

/** L'appel « pas de surprise » est fait dès qu'une réponse de sa carte est notée. */
export function appelFait(fiche) {
  const c = carteDe(fiche, 'pas de surprise');
  if (!c) return false;
  return Object.entries(fiche.reponses || {}).some(([k, v]) => k.startsWith(`${c.id}.`) && (v === true || plein(v)));
}

/**
 * « Ce qui marche chez lui » : ce que Claude a écrit dans la carte (une citation par chose, d'après les fiches poste),
 * puis ce que l'équipe a noté dans ses champs.
 */
export function ceQuiMarche(fiche) {
  const c = carteDe(fiche, 'ce qui marche');
  if (!c) return [];
  const r = fiche.reponses || {};
  const ecrits = aPlat(c.elements).filter((e) => e.type === 'citation' || e.type === 'info').map((e) => sansGras(e.texte).trim());
  const notes = aPlat(c.elements).filter((e) => e.type === 'champ').map((e) => (plein(r[e.id]) ? r[e.id].trim() : ''));
  return [...ecrits, ...notes].filter(Boolean);
}

/** La fenêtre de la réunion : de J+7 à J+10 (jours ouvrés après le dernier jour sur place), ou null sans dates. */
export function fenetreRestitution(mission) {
  const m = lireMission(mission || {});
  return m.debut ? { du: dateEtape(m, { decalage: 7 }), au: dateEtape(m, { decalage: 10 }) } : null;
}

// ——— la grille gain et effort ———
export const CASES_GRILLE = [
  { cle: 'dabord', titre: 'Gain élevé, effort faible', aide: 'À lancer en premier' },
  { cle: 'projets', titre: 'Gain élevé, effort important', aide: 'Les chantiers de fond' },
  { cle: 'petits', titre: 'Gain modeste, effort faible', aide: 'À intégrer au fil du plan' },
  { cle: 'plus-tard', titre: 'Gain modeste, effort important', aide: 'À reprendre plus tard' },
  { cle: 'a-preciser', titre: 'À préciser', aide: 'Sans temps mesuré ou sans réponse retenue' },
];

/**
 * Chaque problème de la synthèse dans sa case : le gain est gros quand ses heures par mois atteignent la moyenne des
 * problèmes chiffrés ; l'effort est celui de la réponse que l'équipe a retenue (peu d'effort = « faible »).
 */
export function grille(s) {
  const ch = chiffrage(s);
  const chiffres = ch.lignes.filter((p) => p.heures != null);
  const moyenne = chiffres.length ? chiffres.reduce((n, p) => n + p.heures, 0) / chiffres.length : 0;
  return ch.lignes
    .map((p) => {
      const retenue = retenueDe(s, p.code);
      const effort = retenue?.effort || null;
      const gros = p.heures != null && p.heures >= moyenne;
      const place = p.heures == null || !effort ? 'a-preciser' : gros ? (effort === 'faible' ? 'dabord' : 'projets') : effort === 'faible' ? 'petits' : 'plus-tard';
      return { ...p, retenue, effort, case: place };
    })
    .sort((a, b) => (b.heures ?? -1) - (a.heures ?? -1));
}

// ——— le plan arrêté en réunion ———
/**
 * Le plan tel qu'il sort de la réunion : s'il a choisi par quoi commencer (rst.lot1), ces problèmes font le lot 1 (avec
 * les dates du lot 1 de la synthèse) et sortent des autres lots ; puis le nom chez lui et la date notés lot par lot.
 * Chaque lot : { numero, nom, problemes: [{ code, titre, recoit, heures }], debut, qui_client, qui_omega, heures }.
 */
export function planArrete(s, reponses = {}) {
  if (!s) return [];
  const connus = new Set(s.problemes.map((p) => p.code));
  const choisis = Array.isArray(reponses[CLE_RST.lot1]) ? reponses[CLE_RST.lot1].filter((c) => connus.has(c)) : null;
  let lots = s.lots.map((l) => ({ ...l, problemes: [...l.problemes] }));
  if (choisis && choisis.length) {
    // Le lot 1 prend le nom du lot d'où vient le plus de ce qu'il a choisi (ce qui en reste devient « (suite) »)
    // et la date du lot 1 de la synthèse.
    const compte = lots.map((l) => l.problemes.filter((c) => choisis.includes(c)).length);
    const iSource = compte.some((n) => n > 0) ? compte.indexOf(Math.max(...compte)) : -1;
    const source = lots[iSource] || { nom: '', qui_client: '', qui_omega: '' };
    const premier = { ...source, nom: source.nom || 'Premier lot', debut: lots[0]?.debut || null, fin: lots[0]?.fin || null, problemes: choisis };
    const reste = lots
      .map((l, i) => ({ ...l, nom: i === iSource && l.nom ? `${l.nom} (suite)` : l.nom, problemes: l.problemes.filter((c) => !choisis.includes(c)) }))
      .filter((l) => l.problemes.length);
    lots = [premier, ...reste];
  }
  const demarrage = objet(reponses[CLE_RST.decision]).demarrage;
  return lots.map((l, i) => {
    const numero = i + 1;
    const ici = objet(reponses[CLE_RST.lot(numero)]);
    // La date de démarrage qu'il a donnée vaut pour le lot 1, sauf si une date y est notée.
    if (numero === 1 && !plein(ici.debut) && plein(demarrage)) l = { ...l, debut: demarrage };
    const problemes = l.problemes
      .map((code) => s.problemes.find((p) => p.code === code))
      .filter(Boolean)
      .map((p) => ({ code: p.code, titre: p.titre, recoit: retenueDe(s, p.code)?.recoit || '', heures: heuresMois(p) }));
    const h = problemes.map((p) => p.heures).filter((x) => x != null);
    return {
      numero,
      nom: l.nom || `Lot ${numero}`,
      problemes,
      debut: plein(ici.debut) ? ici.debut : l.debut,
      qui_client: plein(ici.qui_client) ? ici.qui_client.trim() : l.qui_client,
      qui_omega: l.qui_omega,
      heures: h.length ? h.reduce((n, x) => n + x, 0) : null,
    };
  });
}

/** Ce qu'il a choisi pour commencer : son choix s'il l'a fait, sinon le lot 1 de la synthèse. */
export function premierChoix(s, reponses = {}) {
  if (Array.isArray(reponses[CLE_RST.lot1])) return reponses[CLE_RST.lot1];
  return s?.lots[0]?.problemes || [];
}

// ——— l'état de l'étape ———
/**
 * Où en est la restitution : { fiche, synthese, mission, fenetre, appel, decision, recap, validation, corrections, prochaine }.
 * Ordre : préparer la fiche, appeler le dirigeant, tenir la réunion, envoyer le récapitulatif, attendre sa confirmation.
 * Aucun compte de jours pendant l'attente : la date de sa réponse est la sienne, notée en réunion.
 */
export function etatRestitution(client, { audits = [], syntheses = [], missions = [] } = {}) {
  const fiche = ficheRestitution(audits, client.id);
  const synthese = lireSynthese(syntheseDuClient(syntheses, client.id));
  const mission = missionDuClient(missions, client.id);
  const r = fiche?.reponses || {};
  const decision = objet(r[CLE_RST.decision]);
  const recap = objet(r[CLE_RST.recap]);
  const validation = objet(r[CLE_RST.validation]);
  const appel = fiche ? appelFait(fiche) : false;
  const prochaine = !fiche
    ? 'Préparer la restitution'
    : validation.le
      ? 'Plan validé par écrit'
      : decision.reponse
        ? recap.envoye_le
          ? 'En attente de sa confirmation du plan'
          : 'Envoyer le récapitulatif'
        : appel
          ? 'Tenir la réunion de restitution'
          : 'Appeler le dirigeant avant la réunion';
  return { fiche, synthese, mission, fenetre: fenetreRestitution(mission), appel, decision, recap, validation, corrections: corrections(synthese, r), prochaine };
}

/** Ce qu'il a corrigé en réunion : les circuits « à corriger » et les problèmes « à revoir », avec ce qu'il en a dit. */
export function corrections(s, reponses = {}) {
  if (!s) return { circuits: [], problemes: [] };
  const circuits = s.circuits
    .map((c, i) => ({ nom: c.nom, ...objet(reponses[CLE_RST.circuit(i)]) }))
    .filter((c) => c.avis === 'corriger')
    .map((c) => ({ nom: c.nom, correction: plein(c.correction) ? c.correction.trim() : '' }));
  const problemes = s.problemes
    .map((p) => ({ code: p.code, titre: p.titre, ...objet(reponses[CLE_RST.probleme(p.code)]) }))
    .filter((p) => p.avis === 'revoir')
    .map((p) => ({ code: p.code, titre: p.titre, note: plein(p.note) ? p.note.trim() : '' }));
  return { circuits, problemes };
}

/** Ce qui reste à noter dans la salle : { circuits, problemes, lots, decision } en « vus / total ». */
export function avancementSalle(s, reponses = {}) {
  if (!s) return { circuits: [0, 0], problemes: [0, 0], lots: [0, 0], decision: false };
  const plan = planArrete(s, reponses);
  const decision = objet(reponses[CLE_RST.decision]);
  return {
    circuits: [s.circuits.filter((_, i) => objet(reponses[CLE_RST.circuit(i)]).avis).length, s.circuits.length],
    problemes: [s.problemes.filter((p) => objet(reponses[CLE_RST.probleme(p.code)]).avis).length, s.problemes.length],
    lots: [plan.filter((l) => plein(l.qui_client) && l.debut).length, plan.length],
    decision: Boolean(decision.reponse),
  };
}

// ——— les textes ———
const F_MAIL = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const jourDit = (iso) => F_MAIL.format(versDate(iso));
const parMois = (h) => (h == null ? null : `${heuresLisibles(h)} par mois`);

/** L'essentiel, en quatre lignes : le temps perdu, son coût, les trois causes, le plan. Pour le support et Claude. */
export function essentiel(s, reponses = {}) {
  if (!s) return null;
  const ch = chiffrage(s);
  const plan = planArrete(s, reponses);
  return {
    heures: ch.total || null,
    euros: ch.euros || null,
    causes: ch.tete.slice(0, 3).map((p) => ({ code: p.code, titre: p.titre, heures: p.heures, source: p.source })),
    lots: plan.length,
    premier: plan[0] || null,
    problemes: s.problemes.length,
    sans: ch.sans,
  };
}

/**
 * Le récapitulatif sous 24 heures : { objet, texte }. Il reprend ce qui a été arrêté en réunion (les corrections, le plan
 * lot par lot avec le nom chez lui et la date), un mot pour ses équipes, et lui demande de confirmer par retour de mail.
 * Rien n'est inventé : un lot sans date ni nom le dit sans le combler. Teo le relit et l'envoie lui-même.
 */
export function mailRecapitulatif({ client, synthese, fiche, signataire = '' }) {
  const s = synthese;
  const r = fiche?.reponses || {};
  const prenom = String(client?.contact || '').trim().split(/\s+/)[0] || '';
  const e = essentiel(s, r);
  const plan = planArrete(s, r);
  const corr = corrections(s, r);
  const premier = plan[0] || null;

  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push('Merci pour le temps que vous nous avez accordé lors de la réunion de restitution. Comme convenu, voici le récapitulatif de ce que nous avons décidé ensemble.');

  if (e) {
    const lignes = ['Ce que nous avons constaté'];
    const un = e.problemes === 1;
    if (e.heures) {
      lignes.push(
        `L'audit a relevé ${pluriel(e.problemes, 'problème', 'problèmes')}, qui ${un ? 'représente' : 'représentent'} environ ${heuresLisibles(e.heures)} de travail par mois${e.euros ? `, soit ${eurosLisibles(e.euros)} par an au coût horaire que vous nous avez indiqué` : ''}.`,
      );
    } else {
      lignes.push(`L'audit a relevé ${pluriel(e.problemes, 'problème', 'problèmes')}.`);
    }
    if (e.causes.length) {
      lignes.push(e.causes.length > 1 ? 'Voici ceux qui coûtent le plus :' : 'Voici celui qui coûte le plus :');
      for (const c of e.causes) lignes.push(`- ${c.titre}${c.heures != null ? ` : ${parMois(c.heures)}` : ''}`);
    }
    blocs.push(lignes.join('\n'));
  }

  if (corr.circuits.length || corr.problemes.length) {
    const lignes = ['Ce que nous corrigeons à la suite de vos remarques'];
    for (const c of corr.circuits) lignes.push(`- ${c.nom}${c.correction ? ` : ${minuscule(sansPoint(c.correction))}` : ''}`);
    for (const p of corr.problemes) lignes.push(`- ${p.titre}${p.note ? ` : ${minuscule(sansPoint(p.note))}` : ''}`);
    blocs.push(lignes.join('\n'));
  }

  if (plan.length) {
    const lignes = ['Le plan'];
    for (const l of plan) {
      const quand = l.debut ? `à partir du ${jourDit(l.debut)}` : 'date à fixer ensemble';
      lignes.push('');
      lignes.push(`Lot ${l.numero} · ${l.nom} (${quand}${l.qui_client ? `, suivi chez vous par ${l.qui_client}` : ''})`);
      for (const p of l.problemes) lignes.push(`- ${p.titre}${p.recoit ? ` : ${minuscule(sansPoint(p.recoit))}` : ''}`);
    }
    blocs.push(lignes.join('\n'));
  }

  // Le mot pour ses équipes : les tâches, jamais les personnes, et ce qui se passe ensuite.
  const suite = premier
    ? `Nous avons retenu un plan pour les simplifier étape par étape, et nous commencerons par ${minuscule(premier.nom)}${premier.debut ? ` à partir du ${jourDit(premier.debut)}` : ', à une date que nous vous communiquerons'}.`
    : 'Nous avons retenu un plan pour les simplifier étape par étape.';
  blocs.push(
    [
      'Un mot pour vos équipes',
      'Voici un message que vous pouvez transmettre aux personnes que nous avons rencontrées :',
      `« Merci d'avoir pris le temps de recevoir l'équipe d'Omega pendant l'audit. Vos explications ont permis de repérer les tâches qui prennent le plus de temps au quotidien, notamment les informations saisies plusieurs fois. L'audit portait sur ces tâches et sur la façon dont elles s'enchaînent, et non sur le travail de chacun. ${suite} Chaque changement sera préparé et mis en place avec les personnes concernées. »`,
    ].join('\n'),
  );

  blocs.push("Si ce plan vous convient, une simple réponse à ce message suffit pour le confirmer ; s'il faut en corriger un point, dites-le-nous et nous l'ajusterons.");
  blocs.push(['Bien à vous,', signataire].filter(Boolean).join('\n'));

  const objetMail = `Restitution de l'audit${client?.nom ? ` chez ${client.nom}` : ''} : le plan arrêté ensemble`;
  return { objet: insecables(objetMail), texte: insecables(blocs.join('\n\n')) };
}

/** La salle en texte, pour Claude (lire_restitution) et « Copier les notes ». */
export function texteSalleRestitution(s, reponses = {}) {
  if (!s) return 'Pas de synthèse : la restitution part du compte rendu d’audit et du plan.';
  const lignes = ['Salle de la restitution'];
  s.circuits.forEach((c, i) => {
    const a = objet(reponses[CLE_RST.circuit(i)]);
    lignes.push(`- Circuit ${c.nom} : ${a.avis === 'oui' ? 'c’est ça' : a.avis === 'corriger' ? `à corriger${plein(a.correction) ? ` (${a.correction.trim()})` : ''}` : 'pas encore vu'}`);
  });
  for (const p of s.problemes) {
    const a = objet(reponses[CLE_RST.probleme(p.code)]);
    lignes.push(`- ${p.code} ${p.titre} : ${a.avis === 'oui' ? 'confirmé' : a.avis === 'revoir' ? `à revoir${plein(a.note) ? ` (${a.note.trim()})` : ''}` : 'pas encore vu'}`);
  }
  for (const l of planArrete(s, reponses)) {
    lignes.push(`- Lot ${l.numero} · ${l.nom} : ${l.problemes.map((p) => p.code).join(', ') || 'vide'} ; ${l.debut ? `à partir du ${jourDit(l.debut)}` : 'sans date'} ; ${l.qui_client || 'personne côté client'}`);
  }
  const d = objet(reponses[CLE_RST.decision]);
  lignes.push(`- Sa décision : ${libelleDecision(d.reponse) || 'pas encore notée'}${plein(d.date_reponse) ? ` ; sa réponse le ${jourDit(d.date_reponse)}` : ''}${plein(d.demarrage) ? ` ; démarrage le ${jourDit(d.demarrage)}` : ''}${plein(d.remarques) ? ` ; « ${d.remarques.trim()} »` : ''}`);
  return lignes.join('\n');
}
