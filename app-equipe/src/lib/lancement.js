// L'étape Lancement du parcours (J-10 à J-5 avant l'audit sur site), validée par Teo le 05/12/2026 (« Oui, construis »).
// Version 2 du parcours (10/12/2026) : la visio a lieu dans les cinq jours ouvrés après la signature, et elle commence par
// l'objectif du client en trois lignes (quoi, pour quand, pourquoi) et ce qu'il fait lui-même (méthode terrain, point 128).
//
// Le plan « Omega : grandir et auditer sur site, de A à Z » (03/12/2026) : J-10 une heure en visio avec le dirigeant,
// J-7 on envoie le planning, la liste des documents et la confidentialité, J-5 on reçoit les documents.
// Trois choses, ouvertes depuis l'étape Lancement de la fiche du client :
//   1. la fiche de la visio : une fiche d'audit de version LANCEMENT (equipe_audits, même page que la fiche du R1),
//      partie de TRAME_LANCEMENT, remplie pendant l'appel. Ensuite, Claude reporte dans la mission les dates, le lieu,
//      le référent et le coût d'une heure (ranger_mission_audit), et crée une fiche par personne à voir
//      (preparer_audit_sur_site). L'équipe peut tout faire à la main dans « Dates et équipe ».
//   2. les documents à recevoir (equipe_pieces_attendues, base/020) : « demandé », puis « reçu » quand la pièce arrive.
//   3. le mail d'après la visio, préparé dans la page Mail (mail?lan=<client>) : Teo le relit et l'envoie de sa boîte.
// L'écran des documents (src/v2/daliro/DocumentsAttendus.tsx), le parcours (src/lib/parcours.js), la page Mail et le pont
// (lire_pieces, ranger_documents_attendus) lisent ce fichier.

import { cleJour, versDate } from './dates.js';
import { estFicheLancement } from './audit.js';
import { dateDuJour, dateEtape, direHeure, finMission, lireMission, missionDuClient } from './missions-audit.js';

/** La trame de la visio de lancement, dans le format des fiches d'audit (src/lib/audit.js). La skill /fiche-audit la complète. */
export const TRAME_LANCEMENT = `## Ce qui commande tout
- **Le but** : sortir de l'appel avec les dates sur place, le référent, la liste des personnes à voir, la liste des documents à préparer, et les accès : le mail de mandat parti, l'échange avec son informatique et son intégrateur calé.
- **Qui** : le dirigeant, une heure en visio. Le référent peut rejoindre la fin de l'appel.
- **Ce qu'on sait déjà** : le compte rendu du R1, les notes de la R2 et la proposition. On ne refait pas l'audit : on l'organise.
- **La règle** : on n'arrive jamais sur place sans un planning confirmé par son référent.

## La trame de la visio
Visio, 1 h, dans les cinq jours ouvrés qui suivent la signature.

### L'objectif (10 min)
1. **« Qu'est-ce que vous voulez avoir obtenu, en chiffres, et pour quand ? »** Un but chiffré et une date : « gagner du temps » est une direction, pas un objectif.
2. **« Et pourquoi ça compte pour vous ? Qu'est-ce qui se passe si on y arrive, et si on n'y arrive pas ? »** Sa phrase exacte : c'est l'enjeu, qui servira à trancher chaque demande en cours de route.
3. **« Ce que vous faites de votre côté : les données, les accès, le référent, le temps de votre équipe, la présence aux formations. On l'écrit ensemble ? »** La réussite se partage.
- Ces trois lignes lui reviennent par écrit le jour même, et il les signe.

### Le périmètre (5 min)
1. **« Quelles sociétés et quels sites couvre l'audit ? »** L'adresse de chaque site et combien de personnes y travaillent.
2. **« Quels pôles voit-on ? »** Vente, achats, stock, atelier, comptabilité, direction…

### Les dates et le lieu (10 min)
1. **« Quels jours sur place vous conviennent ? »** Deux jours d'affilée, de préférence.
2. **« Quels moments faut-il éviter ? »** Fin de mois, clôture, inventaire, saison, congés et absences prévues.
3. **« Où peut-on s'installer pour les entretiens ? »** Une salle au calme, le wifi, l'accès et le parking.

### Le référent (5 min)
1. **« Qui tient le planning de votre côté ? »** Son nom, son téléphone et son mail. Il confirme les créneaux la veille.

### Les personnes à voir (10 min)
1. **« Qui fait quoi, poste par poste ? »** Une personne par poste, deux si plus de cinq personnes tiennent le même poste, plus chaque responsable de pôle et la direction.
- Les personnes à voir (nom, poste, pôle) :

### Les outils et les accès (10 min)
1. **« Quels logiciels utilisez-vous, et combien coûtent-ils par an ? »** ERP, comptabilité, paie, tableurs, outils métier.
2. **« Qui vous les a installés, avec quel contrat, et qui s'occupe de votre informatique ? »** Leur nom et leur mail : on cale avec eux un échange de 30 minutes avant l'audit, sur les exports, le serveur et les comptes.
3. **« Le message qui leur demande de nous ouvrir l'accès est-il parti ? »** C'est le mail de mandat, envoyé le jour de la signature : il vient de lui, nous en copie. S'il n'est pas parti, il l'envoie aujourd'hui.
4. **« Pendant les entretiens, pourra-t-on voir les écrans ? »** Un poste ouvert sur le logiciel, des exports.
- Son informatique et son intégrateur (nom, mail) :

### Le coût d'une heure (5 min)
1. **« Combien vous coûte une heure de travail, charges comprises ? »** Une moyenne suffit. Elle sert à chiffrer ce que chaque problème coûte par an ; sans elle, tout se dit en heures.

### La suite (5 min)
> Nous vous envoyons d'ici deux jours le planning des entretiens et la liste des documents à préparer, avec un court message que vous pourrez transmettre à vos équipes.
- Il prévient ses équipes avant notre venue
- La date à laquelle il nous envoie les documents :
- L'échange avec son informatique et son intégrateur, le :
- L'export réel de ses données, attendu le (pas de date de démarrage sans lui) :

## Notes du rendez-vous
- Ce qui a changé depuis la proposition :
- Ce qui l'inquiète pour l'audit :
- Autre :
`;

export const titreLancement = (client) => `Visio de lancement · ${client?.nom ?? ''}`.trim();

/** Le pôle des accès : ce que l'informatique et l'intégrateur du client nous ouvrent (charte terrain du 06/12/2026, règle 11). */
export const POLE_ACCES = 'Informatique';
export const estAcces = (a) => a?.pole === POLE_ACCES;
/** La ligne du mail de mandat : l'équipe la suit, mais le mail de lancement ne la liste pas, il la rappelle en une phrase. */
export const QUOI_MANDAT = 'Le mail de mandat du dirigeant';
export const estMandat = (a) => String(a?.quoi || '').trim().toLowerCase() === QUOI_MANDAT.toLowerCase();

/**
 * La liste type des documents à demander (plan du 03/12, J-5), puis la liste de lancement J-10 de la charte terrain
 * (06/12/2026, règle 11 : « Aucune date ne se donne avant l'export réel et l'accord de l'informatique ») : le mail de
 * mandat du dirigeant, l'export réel, les comptes, le serveur et l'échange avec l'informatique et l'intégrateur. L'équipe
 * retire ce qui ne s'applique pas et ajoute le reste.
 */
export const LISTE_TYPE = [
  { quoi: "L'organigramme", detail: 'Qui fait quoi, par pôle. Un schéma à la main suffit.', pole: 'Direction' },
  { quoi: 'La liste des logiciels et leur coût', detail: 'ERP, comptabilité, paie, tableurs, outils métier : le nom, qui l’a installé, le coût par an.', pole: 'Direction' },
  { quoi: "Le contrat de l'intégrateur", detail: 'La société qui a installé le logiciel principal et qui le maintient.', pole: 'Direction' },
  { quoi: QUOI_MANDAT, detail: 'Il demande à son informatique et à son intégrateur d’ouvrir l’accès à Omega, avec Omega en copie. Reçu quand la copie arrive.', pole: POLE_ACCES },
  { quoi: "L'export réel des données", detail: 'Toutes les données du logiciel (clients, articles, stock, commandes, factures, écritures), en Excel ou en CSV, et non un échantillon.', pole: POLE_ACCES },
  { quoi: 'Un compte sur le logiciel', detail: 'Un accès en lecture seule pour l’équipe d’Omega.', pole: POLE_ACCES },
  { quoi: "L'accès au serveur ou à l'hébergement", detail: 'Qui héberge le logiciel et comment s’y connecter, seulement si les données ne peuvent pas être extraites autrement.', pole: POLE_ACCES },
  { quoi: "L'échange avec l'informatique et l'intégrateur", detail: '30 minutes à réserver avant l’audit, pour voir ensemble les exports, le serveur et les comptes.', pole: POLE_ACCES },
  { quoi: 'Un vrai devis', detail: 'Un exemple récent, tel qu’il part chez le client.', pole: 'Vente' },
  { quoi: 'Un vrai bon de livraison', detail: 'Un exemple récent.', pole: 'Stock' },
  { quoi: 'Une vraie facture', detail: 'Un exemple récent.', pole: 'Comptabilité' },
  { quoi: "Un vrai bon d'intervention", detail: 'Un exemple récent, si l’atelier en fait.', pole: 'Atelier' },
  { quoi: 'Une vraie relance de paiement', detail: 'Un exemple récent, mail ou courrier.', pole: 'Comptabilité' },
];

/** Les documents attendus d'un client, dans l'ordre où ils ont été demandés. */
export const attendusDuClient = (attendus, clientId) =>
  (attendus || []).filter((a) => a.client_id === clientId && !a.supprime_le).sort((a, b) => (a.ordre || 0) - (b.ordre || 0) || String(a.cree_le).localeCompare(String(b.cree_le)));

export const estRecu = (a) => Boolean(a?.recu_le);

/** Où en sont les documents : { total, recus, manque: [lignes pas reçues] }. */
export function etatAttendus(liste) {
  const recus = liste.filter(estRecu).length;
  return { total: liste.length, recus, manque: liste.filter((a) => !estRecu(a)) };
}

/** La fiche de la visio de lancement d'un client : la plus récente de version LANCEMENT, ou null. */
export const ficheLancement = (audits, clientId) =>
  (audits || []).filter((a) => a.client_id === clientId && !a.supprime_le && estFicheLancement(a)).sort((a, b) => String(b.cree_le).localeCompare(String(a.cree_le)))[0] || null;

/**
 * Le lancement d'un client, lu une fois pour le parcours et les écrans :
 * { fiche, mission (lue), attendus, docs: etatAttendus, prochaine } — prochaine est ce qu'il reste à faire, dans l'ordre.
 */
export function etatLancement(client, { audits = [], missions = [], attendus = [] } = {}) {
  const fiche = ficheLancement(audits, client.id);
  const brute = missionDuClient(missions, client.id);
  const mission = brute ? lireMission(brute) : null;
  const liste = attendusDuClient(attendus, client.id);
  const docs = etatAttendus(liste);
  let prochaine;
  if (!fiche) prochaine = 'Préparer la visio de lancement';
  else if (!mission?.debut) prochaine = 'Fixer les dates sur place';
  else if (!docs.total) prochaine = 'Lister les documents à recevoir';
  else if (docs.manque.length) prochaine = `Documents reçus : ${docs.recus} sur ${docs.total}`;
  else prochaine = 'Documents reçus : tout est là';
  return { fiche, mission, attendus: liste, docs, prochaine };
}

/** Vrai tant que l'audit n'a pas commencé : aucun jour sur place atteint (ou pas de date) et aucune fiche poste entamée. */
export function avantAudit(mission, fiches, maintenant = new Date()) {
  if ((fiches || []).some((f) => f.statut && f.statut !== 'a_voir')) return false;
  return !mission?.debut || cleJour(maintenant) < mission.debut;
}

// ——— le mail d'après la visio ———

/** La première lettre en minuscule, sauf pour un sigle (« ERP, comptabilité… » reste tel quel). */
const minuscule = (texte) => (texte && !/^[A-ZÀ-Ý]{2}/.test(texte) ? texte.charAt(0).toLowerCase() + texte.slice(1) : texte);
const F_MAIL = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const F_SANS_MOIS = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric' });
/** « lundi 26 janvier », pour un mail. */
const jourDit = (iso) => F_MAIL.format(versDate(iso));

/** « le mardi 27 janvier », « du lundi 26 au mardi 27 janvier » : les dates sur place, ou null sans date. */
export function datesSurPlace(mission) {
  const m = lireMission(mission);
  if (!m.debut) return null;
  const fin = finMission(m);
  if (m.jours <= 1) return `le ${jourDit(m.debut)}`;
  const memeMois = m.debut.slice(0, 7) === fin.slice(0, 7);
  return `du ${memeMois ? F_SANS_MOIS.format(versDate(m.debut)) : jourDit(m.debut)} au ${jourDit(fin)}`;
}

/** Le planning, jour par jour : [{ titre, lignes }], depuis le programme de la mission. */
export function planningDuMail(mission) {
  const m = lireMission(mission);
  const jours = [...new Set(m.programme.map((c) => c.jour))].sort((a, b) => a - b);
  return jours.map((j) => {
    const date = dateDuJour(m, j);
    const vus = new Set();
    const lignes = m.programme
      .filter((c) => c.jour === j && c.quoi)
      .filter((c) => {
        const cle = `${c.debut}|${c.quoi}`;
        if (vus.has(cle)) return false;
        vus.add(cle);
        return true;
      })
      .map((c) => `${direHeure(c.debut)} – ${direHeure(c.fin)} · ${c.quoi}`);
    return { titre: `Jour ${j}${date ? ` · ${jourDit(date)}` : ''}`, lignes };
  }).filter((j) => j.lignes.length);
}

/**
 * Le mail d'après la visio : { objet, texte }. Il ne dit que ce qui est rangé (dates, lieu, référent, programme, documents
 * attendus) ; ce qui manque se dit sans être inventé (« le planning détaillé suit »). Teo le relit et l'envoie lui-même.
 */
export function mailLancement({ client, mission, attendus = [], signataire = '' }) {
  const m = mission ? lireMission(mission) : lireMission({});
  const dates = datesSurPlace(m);
  const planning = planningDuMail(m);
  const reste = attendus.filter((a) => !estRecu(a));
  const avant = m.debut ? dateEtape(m, { decalage: -5 }) : null;
  const prenom = String(client?.contact || '').trim().split(/\s+/)[0] || '';
  // Le référent : la fiche le note « Prénom Nom, fonction, téléphone » ; le message aux équipes ne reprend que son nom.
  const referent = m.referent ? m.referent.trim() : '';
  const nomReferent = referent.split(',')[0].trim();

  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push("Merci pour notre échange de lancement. Comme convenu, voici l'organisation de l'audit sur site et la liste des documents à préparer.");

  const ou = dates ? `Nous serons chez vous ${dates}${m.lieu ? `, sur le site suivant : ${m.lieu.trim()}` : ''}.` : `Les dates sur place restent à confirmer ensemble${m.lieu ? `, sur le site suivant : ${m.lieu.trim()}` : ''}.`;
  blocs.push(['Les dates et le lieu', `${ou}${referent ? ` Le planning est coordonné de votre côté par ${referent}.` : ''}`].join('\n'));

  const entretien = "Chaque entretien dure 45 minutes et se tient au poste de la personne, afin que nous puissions voir son travail tel qu'il se fait au quotidien.";
  if (planning.length) {
    blocs.push(['Le planning des entretiens', entretien, ...planning.map((j) => [j.titre, ...j.lignes.map((l) => `- ${l}`)].join('\n'))].join('\n'));
  } else {
    blocs.push(['Le planning des entretiens', `${entretien} Le planning détaillé suit dès que les créneaux sont calés${nomReferent ? ` avec ${nomReferent}` : ''}.`].join('\n'));
  }

  const ligne = (a) => `- ${a.quoi}${a.detail ? ` : ${minuscule(a.detail.replace(/\.$/, ''))}.` : '.'}`;
  const documents = reste.filter((a) => !estAcces(a));
  const acces = reste.filter((a) => estAcces(a) && !estMandat(a));
  const mandat = reste.some(estMandat);
  if (documents.length) {
    blocs.push([
      'Les documents à préparer',
      `Pour préparer les entretiens, nous aurions besoin des documents suivants, si possible ${avant ? `avant le ${jourDit(avant)}` : 'quelques jours avant notre venue'} :`,
      ...documents.map(ligne),
      'Vous pouvez nous les envoyer en réponse à ce mail.',
    ].join('\n'));
  }
  // Les accès (charte terrain du 06/12/2026, règle 11) : ce que son informatique et son intégrateur nous ouvrent. On le
  // dit à part, parce que ce n'est pas lui qui les prépare, et que la date de démarrage en dépend.
  if (acces.length || mandat) {
    blocs.push([
      'Les accès à vos données',
      ...(mandat ? ['Si ce n\'est pas encore fait, merci de transmettre à votre informatique et à votre intégrateur le message que nous vous avons envoyé, en nous mettant en copie.'] : []),
      ...(acces.length ? ['Nous attendons encore de leur part :', ...acces.map(ligne)] : []),
      'Nous fixerons la date de démarrage une fois l\'export réel reçu : c\'est ce qui nous permet d\'annoncer une date que nous tiendrons.',
    ].join('\n'));
  }

  blocs.push([
    'La confidentialité',
    "Nous traitons comme confidentiels les documents et les informations que vous nous confiez, et nous ne les utilisons que pour votre projet. Nous les rangeons dans un espace privé ; ceux qui concernent la paie ou les salariés y sont marqués comme sensibles, et seuls les associés d'Omega peuvent alors les ouvrir.",
  ].join('\n'));

  const quand = dates ? `${dates.charAt(0).toUpperCase()}${dates.slice(1)}` : 'Dans les prochains jours';
  blocs.push([
    'Un mot pour vos équipes',
    'Voici un message que vous pouvez leur transmettre tel quel :',
    `« ${quand}, nous accueillons l'équipe d'Omega, l'entreprise avec laquelle nous travaillons à simplifier notre gestion. Elle rencontrera plusieurs d'entre nous en entretien. L'objectif est de comprendre comment chacun travaille au quotidien et de repérer les tâches répétitives qui pourraient être automatisées, notamment les informations que l'on saisit plusieurs fois d'un logiciel à l'autre. Ces entretiens ne sont pas une évaluation : Omega étudie les tâches, pas les personnes. Chaque entretien dure 45 minutes et se tient à votre poste ; le plus utile est de montrer votre travail tel que vous le faites chaque jour.${nomReferent ? ` ${nomReferent} préviendra chaque personne concernée et lui communiquera son créneau.` : ''} »`,
  ].join('\n'));

  blocs.push('Si une date ou un créneau ne convient pas, il suffit de me le signaler et nous ajusterons le planning.');
  blocs.push(['Bien à vous,', signataire].filter(Boolean).join('\n'));

  const objet = `Votre audit sur site${dates ? ` ${dates.replace(/^le /, 'du ')}` : ''} : planning et documents à préparer`;
  return { objet: insecables(objet), texte: insecables(blocs.join('\n\n')) };
}

// ——— le mail de mandat, le jour de la signature ———

/**
 * Le mail de mandat (charte terrain du 06/12/2026, parcours « Signature, le mandat du dirigeant ») : { objet, texte }.
 * Teo l'envoie au dirigeant le jour de la signature. Il porte le message que le dirigeant transfère à son informatique et à
 * son intégrateur pour qu'ils nous ouvrent l'accès : la demande a plus de poids quand elle vient de lui. Il ne dit que ce
 * qu'on sait : pas de date d'audit tant qu'elle n'est pas fixée. Teo le relit et l'envoie lui-même, de la page Mail.
 */
export function mailMandat({ client, mission = null, signataire = '' }) {
  const m = mission ? lireMission(mission) : lireMission({});
  const dates = datesSurPlace(m);
  const prenom = String(client?.contact || '').trim().split(/\s+/)[0] || '';
  const venue = dates ? `avant sa venue, prévue ${dates.replace(/^le /, 'du ')}` : 'avant sa venue';

  const blocs = [];
  blocs.push(`Bonjour${prenom ? ` ${prenom}` : ''},`);
  blocs.push('Merci pour votre confiance. Pour préparer l\'audit et fixer une date de démarrage que nous pourrons tenir, nous avons besoin d\'accéder dès maintenant à vos données. Ce sont votre informatique et votre intégrateur qui peuvent nous ouvrir cet accès, et la demande a plus de poids si elle vient de vous.');
  blocs.push('Voici un message que vous pouvez leur transférer tel quel, en nous mettant en copie :');
  blocs.push([
    '« Bonjour,',
    'Nous travaillons désormais avec Omega sur notre gestion. Je vous demande d\'ouvrir à l\'équipe d\'Omega les accès dont elle a besoin pour préparer son travail :',
    '- un export complet des données de notre logiciel (clients, articles, stock, commandes, factures, écritures), en Excel ou en CSV ;',
    '- un compte en lecture seule sur le logiciel ;',
    '- si besoin, l\'accès au serveur ou à l\'hébergement.',
    `Merci aussi de lui réserver un échange de 30 minutes ${venue}. Omega traite ces données comme confidentielles et ne les utilise que pour notre projet.`,
    'Merci d\'avance. »',
  ].join('\n'));
  blocs.push('Nous les contacterons ensuite pour organiser cet échange. Si une difficulté se présente de leur côté, prévenez-nous : nous trouverons une solution avec eux.');
  blocs.push(['Bien à vous,', signataire].filter(Boolean).join('\n'));

  const objet = 'Le message à transmettre à votre informatique et à votre intégrateur';
  return { objet: insecables(objet), texte: insecables(blocs.join('\n\n')) };
}

/** Les espaces insécables de la typographie française : avant « : ; ? ! », dans les guillemets, entre un nombre et son unité. */
export function insecables(texte) {
  return String(texte)
    .replace(/ ([:;?!»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\d) (h|minutes|min|jours|€)(?=[\s.,;:)]|$)/g, '$1\u00a0$2')
    .replace(/(\d\u00a0h) (\d)/g, '$1\u00a0$2');
}

/** Le jour J-5 (documents attendus) en date ISO, ou null sans date sur place. */
export const dateDocuments = (mission) => (mission?.debut ? dateEtape(lireMission(mission), { decalage: -5 }) : null);
