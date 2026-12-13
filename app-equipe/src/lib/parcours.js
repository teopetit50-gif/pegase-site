// Le parcours d'un client en 15 étapes : 6 pour vendre, 9 pour livrer (décision de Teo, 04/12/2026 ; la 14e, « Jalon de
// direction », ajoutée le 06/12 par le lot 4, point 64 des vidéos : six à huit semaines après la bascule).
// Ailleurs, on lit ETAPES_PARCOURS.length : jamais 15 en dur.
// C'est le schéma du document « Omega : grandir et auditer sur site, de A à Z ».
// Réponses et Démo ne sont plus des étapes à part : elles préparent la R2 et vivent dans son étape (Teo, 04/12 au soir :
// « la partie réponse et démo, c'est censé être dans le R2 »). Les anciennes clés reponses et demo mènent à r2.
//
// Une étape s'appuie sur une preuve rangée dans l'app, jamais sur le statut importé de l'ancien tableau
// (corrigé par Teo le 04/12 : « LB Dev Outremer, on n'a jamais eu ça »). Les preuves :
//   R1 fait       un compte rendu existe (ou l'étape est choisie à la main) ; un rendez-vous passé ne suffit pas
//   R1 à venir    un rendez-vous à venir titré « R1 », ou une fiche d'audit R1 préparée
//   R2            le compte rendu relu, les réponses proposées, la démo, un rendez-vous titré « R2 » (ou relié à une fiche d'audit R2)
//   le reste      le document de l'étape : proposition, fiches poste
// Un client jamais contacté (statut « nouveau », aucun rendez-vous) n'est dans aucune étape : il est dans Clients.
// Une personne peut choisir l'étape à la main (colonne equipe_clients.etape_parcours) : son choix l'emporte.
//
// Chaque écran d'étape montre deux listes : « En cours » (les clients dont c'est l'étape du moment) et « Fait »
// (ceux qui l'ont passée, avec ce qui le prouve : la date du R1, le compte rendu, la R2…).
import { aDesChoix, avancement, choixDe, problemesDuCompteRendu, retenue } from './reponses.js';
import { ajouterJours, cleJour, ecartJours, jourCourt, versDate } from './dates.js';
import { etatSynthese, lireSynthese, syntheseDuClient } from './synthese-audit.js';
import { estFicheR1, estFicheR2 } from './audit.js';
import { avantAudit, etatLancement } from './lancement.js';
import { etatRestitution } from './restitution.js';
import { etatMiseEnPlace } from './mise-en-place.js';
import { etatFormation } from './formation.js';
import { etatDemarrage } from './demarrage.js';
import { etatSuiviMensuel } from './suivi-mensuel.js';

/**
 * Les 15 étapes, dans l'ordre. `onglet` : le document de la fiche que l'étape ouvre, quand il y en a un.
 * `quoi`, `sort` et `qui` expliquent l'étape en une phrase chacun, en tête de son écran (repris du document).
 * `delai` et `regles` : le délai de l'étape et ses règles, version 2 du document (10/12/2026, méthode terrain, points 114 à 134) ;
 * Tout y est décidé par Teo (10/12/2026) ; un « (proposé) » marquerait ce qui attend encore sa décision.
 */
export const ETAPES_PARCOURS = [
  {
    cle: 'mise-en-relation', nom: 'Mise en relation', bloc: 'vendre', icone: 'hand-shake-bold',
    quoi: "On nous a présenté l'entreprise ou on l'a rencontrée, on a parlé au dirigeant : il reste à caler le premier rendez-vous.",
    sort: 'Une date de R1.', qui: 'Timothée',
    delai: "R1 calée dans la semaine.",
    regles: [],
  },
  {
    cle: 'r1', nom: 'R1', libelle: 'R1 · rendez-vous', bloc: 'vendre', onglet: 'audit', icone: 'chat-round-dots-bold',
    quoi: "Le premier rendez-vous ou le premier appel : on écoute le dirigeant, sans écran, et on remplit la fiche d'audit pendant. On lui demande ce qu'il a déjà essayé.",
    sort: "La fiche d'audit remplie.", qui: 'Timothée',
    delai: "La date de R2 se fixe avant de se quitter.",
    regles: ["Sans écran ni démo : le dirigeant parle en premier. On n'enregistre qu'avec son accord, demandé en début de rendez-vous ; sinon on note.", "On l'interroge sur ce qu'il a déjà fait : « Qu'avez-vous déjà essayé pour régler ça ? Combien ça a coûté ? Pourquoi ça n'a pas tenu ? », puis « Qu'est-ce qui doit changer l'an prochain, et pourquoi maintenant ? ». Jamais « est-ce que ça vous plairait ? ».", "Si rien n'est réel : « J'ai l'impression que ce n'est pas le bon moment, je me trompe ? », et une date pour en reparler.", "Face à « on a déjà Sage » : ne jamais contredire. « Pour ce problème, vous avez raison ; nous, on vous emmène plus loin. »"],
  },
  {
    cle: 'compte-rendu', nom: 'Compte rendu', libelle: 'Compte rendu du R1', bloc: 'vendre', onglet: 'compte-rendu', icone: 'document-text-bold',
    quoi: "Écrit dans l'heure après le R1 : ce qu'il a dit, avec ses mots, et tous ses problèmes numérotés et chiffrés (P1, P2…). Ce qu'il a fait est séparé de ce qu'il dit qu'il ferait.",
    sort: 'Le compte rendu, relu.', qui: 'Timothée, Teo relit',
    delai: "Le jour même si le rendez-vous finit avant 15 h, sinon le lendemain ouvré à 10 h.",
    regles: ["Ce qu'il a fait (essayé, payé, envoyé) se sépare de ce qu'il dit qu'il ferait : « c'est génial » ne compte pas.", "Le verdict se donne après avoir relu les notes. « Pas le moment » s'écrit franchement, avec la date pour en reparler."],
  },
  {
    cle: 'r2', nom: 'R2', libelle: 'R2 · réponses, démo, visio', bloc: 'vendre', onglet: 'reponses', icone: 'videocamera-record-bold',
    quoi: "Pour chaque problème du compte rendu, deux ou trois réponses d'Omega ; l'équipe retient celles qu'on construit, sa démo se monte avec ses cas, puis on la lui montre en visio, problème par problème. Un appel de quinze minutes avant, le débrief le soir même.",
    sort: 'Ce qu’il veut vraiment.', qui: "L'équipe choisit les réponses (Teo tranche), Yacer construit la démo, Yacer et Timothée la montrent",
    delai: "Export demandé cinq jours avant, avec l'accord de confidentialité ; appel de quinze minutes deux à trois jours avant.",
    regles: ["Deux à trois jours avant : quinze minutes avec celui qui porte le projet (qui vient, ce que chacun veut voir, qui signera).", "Elle s'ouvre sur ses chiffres et sur ce qu'il pourra faire demain ; on demande à chaque présent ce qu'il veut voir.", "On dit franchement ce qu'Omega ne fait pas aussi bien qu'un autre : un défaut avoué rend crédible tout le reste.", "Le soir même, le débrief avec celui qui porte le projet : qui a décroché, qui peut bloquer, qui revoir."],
  },
  {
    cle: 'proposition', nom: 'Proposition', bloc: 'vendre', onglet: 'proposition', icone: 'document-add-bold',
    quoi: "Ce qu'il reçoit, le prix, ce qu'il y gagne avec ses chiffres à lui, le plan des premières semaines et ce qu'il fournit pour démarrer. Teo décide quand elle part.",
    sort: 'La proposition envoyée, avec le mail récapitulatif.', qui: 'Timothée, Teo valide',
    delai: "Présentée en visio dans la semaine qui suit la R2.",
    regles: ["Le gain se chiffre sur ce qu'on tient à coup sûr ; le plan des premières semaines et ce que le client fournit (export, accès, mandat, référent) y sont écrits.", "Une seule option recommandée. Le prix se discute seul à seul avec le dirigeant ; on ne propose jamais de remise ; une concession pilote est bornée et datée.", "Elle part avec un mail récapitulatif (ce qui est convenu, la date de démarrage visée, qui signe) et un contrat modifiable.", "Garantie conditionnelle (60 jours, 90 en BTP) : dans la proposition seulement, jamais sur le site ; ses conditions sont l'export, les accès, le référent et la présence aux formations (décision de Teo, 10/12)."],
  },
  {
    cle: 'signature', nom: 'Signature', bloc: 'vendre', onglet: 'proposition', icone: 'pen-new-square-bold',
    quoi: 'On l’aide à décider : on nomme son inquiétude, on recommande une option, on retire le risque. Puis on relance jusqu’à la réponse. Le jour de la signature, on demande l’export, les accès, le mail de mandat et le référent.',
    sort: 'Le projet signé, les accès demandés.', qui: 'Teo',
    delai: "Relances à J+3, J+7 et J+14 ; à J+30, l'équipe tranche.",
    regles: ["D'abord aider à décider : indifférent ou indécis ? Nommer l'inquiétude probable sans l'accuser, recommander une option, ne plus en ajouter, retirer le risque.", "La question franche : « honnêtement, on démarre à la date prévue ? ». Jamais le coût de l'inaction, une remise limitée dans le temps ni une urgence fabriquée.", "Le jour de la signature : l'export réel, les accès, le mail de mandat que le dirigeant envoie lui-même, le nom du référent."],
  },
  {
    cle: 'lancement', nom: 'Lancement', bloc: 'livrer', icone: 'rocket-bold',
    quoi: "Dans les cinq jours ouvrés après la signature, une heure en visio : l'objectif écrit en trois lignes (quoi, pour quand, pourquoi), ce que le client fait lui-même, qui on voit à l'audit et quand.",
    sort: "L'objectif signé par le dirigeant et le planning de l'audit sur site.", qui: 'Timothée',
    delai: "Dans les cinq jours ouvrés après la signature.",
    regles: ["L'objectif en trois lignes, signé du dirigeant : quoi (chiffré), pour quand, pourquoi (ce que ça change pour lui).", "Ce que le client fait lui-même : données, accès, référent, temps de son équipe, présence aux formations.", "La date de démarrage ne se fixe qu'une fois l'export réel reçu."],
  },
  {
    cle: 'audit-sur-site', nom: 'Audit sur site', bloc: 'livrer', onglet: 'sur-site', icone: 'map-point-bold',
    quoi: 'Deux jours sur place, en binôme : un entretien et une fiche par poste rencontré, et la mesure de départ relevée sur l’export.',
    sort: 'Les fiches poste et la mesure de départ.', qui: "Le binôme d'auditeurs, Timothée pilote",
    delai: "Trois à quatre semaines après la signature.",
    regles: ["La mesure de départ se relève sur l'export et auprès des postes : délai de paiement, encours, heures par poste, volumes.", "Un client qui prend un pack : audit d'une demi-journée sur le poste concerné, jamais supprimé ; sa synthèse et sa restitution tiennent en une page validée par écrit (décision de Teo, 10/12)."],
  },
  {
    cle: 'synthese', nom: 'Synthèse et plan', bloc: 'livrer', onglet: 'sur-site', icone: 'clipboard-list-bold',
    quoi: 'De J+1 à J+5 : les problèmes par pôle, chacun chiffré, et le plan de mise en place.',
    sort: "Le compte rendu d'audit et le plan.", qui: 'Timothée et Yacer',
    delai: "De J+1 à J+5 après l'audit.",
    regles: [],
  },
  {
    cle: 'restitution', nom: 'Restitution', bloc: 'livrer', icone: 'presentation-graph-bold',
    quoi: "Sur place, une heure et demie : on présente les circuits, les problèmes, le plan et la mesure de départ.",
    sort: "Le plan et la mesure de départ validés par écrit, et l'avenant si le périmètre change.", qui: 'Timothée ; Yacer présente le plan',
    delai: "De J+7 à J+10 après l'audit.",
    regles: ["Elle se termine par le plan et la mesure de départ validés par écrit.", "Si l'audit change le périmètre : un avenant chiffré, signé avant la mise en place. La signature couvre l'audit sur site et le premier module (décision de Teo, 10/12)."],
  },
  {
    cle: 'mise-en-place', nom: 'Mise en place', bloc: 'livrer', icone: 'settings-bold',
    quoi: "La reprise de ses données et le paramétrage d'Omega. Le dirigeant tranche les choix ; à la fin, le client valide une liste de cas réels.",
    sort: 'Omega prêt et testé sur ses cas.', qui: 'Yacer',
    delai: "Selon le plan validé à la restitution.",
    regles: ["Yacer propose les choix de paramétrage ; le dirigeant ou son référent les tranche.", "Avant le démarrage, le client valide une liste de cas réels écrite à l'avance (par exemple vingt relances, dix factures fournisseurs).", "Deux dossiers en construction à la fois au plus ; au-delà, un constructeur freelance sous la relecture de Yacer."],
  },
  {
    cle: 'formation', nom: 'Formation', bloc: 'livrer', icone: 'square-academic-cap-bold',
    quoi: 'Chacun est formé par métier, sur ses vrais cas. Ce temps ne se coupe jamais.',
    sort: 'Des utilisateurs autonomes.', qui: 'Les consultants, Timothée',
    delai: "Avant le démarrage.",
    regles: ["La première séance est faite par le meilleur d'entre nous.", "Le temps de formation ne se coupe jamais, même quand le projet prend du retard : c'est ce qui fait échouer les mises en place."],
  },
  {
    cle: 'demarrage', nom: 'Démarrage', bloc: 'livrer', icone: 'play-circle-bold',
    quoi: 'Omega tourne pour de vrai, une à deux semaines en parallèle de l’ancien logiciel, avec un retour arrière prévu ; on suit de près les trente premiers jours.',
    sort: 'Un client qui travaille sur Omega.', qui: 'Yacer',
    delai: "Premier résultat sous sept jours ; trente jours suivis de près.",
    regles: ["Une à deux semaines en parallèle de l'ancien logiciel, avec un retour arrière prévu."],
  },
  // lot 4 : le jalon de direction (src/lib/jalon-direction.js, la vue « Le jalon » du suivi mensuel)
  {
    cle: 'jalon-direction', nom: 'Jalon de direction', bloc: 'livrer', icone: 'check-circle-bold',
    quoi: 'Six à huit semaines après la bascule, une heure avec le dirigeant : l’objectif et la mesure de départ face au gain mesuré, la demande du module suivant, puis deux recommandations nommées.',
    sort: 'Le module suivant demandé, ou la date pour en reparler, et deux noms.', qui: 'Timothée et Teo',
    delai: "Six à huit semaines après le démarrage.",
    regles: ["Il part de l'objectif signé au lancement et de la mesure de départ, face au gain mesuré.", "Il se termine par deux recommandations nommées et l'accord pour citer le résultat mesuré."],
  },
  {
    cle: 'suivi-mensuel', nom: 'Suivi mensuel', bloc: 'livrer', icone: 'refresh-circle-bold',
    quoi: 'Un point par mois : le gain mesuré face à l’objectif, et ses nouvelles demandes. Entre deux points, on lui écrit sur un écart, jamais pour faire le point.',
    sort: 'Les demandes suivantes.', qui: 'Timothée',
    delai: "Chaque mois.",
    regles: ["Entre deux points, on écrit au client pour un écart à son objectif ou une nouveauté utile à cet objectif, jamais « pour faire le point ».", "L'accompagnement suit ce dont il a besoin, pas ce qu'il paie."],
  },
].map((e, i) => ({ ...e, libelle: e.libelle || e.nom, n: i + 1 }));

export const BLOCS = [
  ['vendre', 'On vend'],
  ['livrer', 'On livre'],
];
const PAR_CLE = new Map(ETAPES_PARCOURS.map((e) => [e.cle, e]));
/** Les clés d'avant la fusion dans la R2 (04/12 au soir) : un choix à la main déjà rangé, une ancienne adresse. */
const ANCIENNES = { reponses: 'r2', demo: 'r2' };
export const etapeParCle = (cle) => PAR_CLE.get(ANCIENNES[cle] || cle) || null;

/** Ce qu'il y a à faire à une étape quand rien de plus précis n'est connu (étapes choisies à la main). */
const A_FAIRE = {
  'mise-en-relation': 'Caler le R1',
  r1: 'Mener le R1, remplir la fiche d’audit',
  'compte-rendu': 'Ranger le compte rendu du R1',
  r2: 'Choisir les réponses, construire la démo, fixer la R2',
  proposition: 'Écrire la proposition',
  signature: 'Obtenir la signature',
  lancement: 'Caler le lancement (J-10)',
  'audit-sur-site': "Mener l'audit sur site",
  synthese: 'Écrire la synthèse et le plan',
  restitution: 'Présenter le plan au client',
  'mise-en-place': 'Reprendre les données, paramétrer',
  formation: 'Former les utilisateurs',
  demarrage: 'Suivre les 30 premiers jours',
  'jalon-direction': 'Caler le jalon de direction, six à huit semaines après la bascule',
  'suivi-mensuel': 'Point du mois, nouvelles demandes',
};

/* lot 4 : le jalon de direction, d'après les rendez-vous seulement (la table 034 n'est pas dans le dossier, et
   src/lib/jalon-direction.js ne s'importe pas ici : equipe.js, qu'il lit, importe ce fichier). Même règle que lui :
   un rendez-vous titré « Jalon », pas annulé ; la fenêtre de six à huit semaines après la bascule. */
const estRdvJalon = (r) => !r.annule_le && r.type !== 'recontact' && /\bjalon\b/i.test(r.titre || '');
function jalonDuDossier(dossier, bascule, maintenant) {
  const rdv = (dossier.rdv || []).filter(estRdvJalon).sort((a, b) => new Date(a.debut) - new Date(b.debut));
  const passe = rdv.filter((r) => new Date(r.fin || r.debut) < maintenant).pop() || null;
  if (passe) return { tenu: true, rdv: passe };
  const prevu = rdv.find((r) => new Date(r.fin || r.debut) >= maintenant) || null;
  if (prevu) return { tenu: false, faire: `Jalon de direction le ${le(prevu.debut)}` };
  if (!bascule) return { tenu: false, faire: A_FAIRE['jalon-direction'] };
  const d = versDate(bascule);
  const du = cleJour(ajouterJours(d, 42));
  const au = cleJour(ajouterJours(d, 56));
  return { tenu: false, faire: cleJour(maintenant) > au ? `Caler le jalon de direction (la fenêtre s’est fermée le ${le(au)})` : `Caler le jalon de direction entre le ${le(du)} et le ${le(au)}` };
}

const parDate = (champ) => (a, b) => new Date(b[champ] || 0) - new Date(a[champ] || 0);
const parDebut = (a, b) => new Date(a.debut) - new Date(b.debut);
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const le = (valeur) => jourCourt(valeur).toLowerCase();

/** Tout ce qui est rangé pour chaque client, en un passage sur les tables : Map client_id → dossier. */
export function dossiers(etat) {
  const m = new Map();
  const de = (id) => {
    if (!m.has(id)) m.set(id, { rdv: [], audits: [], comptesRendus: [], reponses: [], propositions: [], fichesPoste: [], syntheses: [], missions: [], attendus: [], mises: [], formations: [], demarrages: [], suivis: [] });
    return m.get(id);
  };
  for (const cle of ['rdv', 'audits', 'comptesRendus', 'reponses', 'propositions', 'fichesPoste', 'syntheses', 'missions', 'attendus', 'mises', 'formations', 'demarrages', 'suivis']) {
    for (const x of etat[cle] || []) if (x.client_id) de(x.client_id)[cle].push(x);
  }
  return m;
}
const VIDE = { rdv: [], audits: [], comptesRendus: [], reponses: [], propositions: [], fichesPoste: [], syntheses: [], missions: [], attendus: [], mises: [], formations: [], demarrages: [], suivis: [] };

/** Les faits d'un dossier, lus une fois : rendez-vous R1 et R2, derniers documents. */
function lire(client, dossier, maintenant) {
  const tous = dossier.rdv.filter((r) => !r.annule_le);
  const rdv = tous.filter((r) => r.type !== 'recontact');
  const passe = (r) => new Date(r.fin || r.debut) < maintenant;
  const idsR1 = new Set(dossier.audits.filter(estFicheR1).map((a) => a.rdv_id).filter(Boolean));
  const idsR2 = new Set(dossier.audits.filter(estFicheR2).map((a) => a.rdv_id).filter(Boolean));
  const estR2 = (r) => /\bR[23]\b/i.test(r.titre || '') || idsR2.has(r.id);
  const r2 = rdv.filter(estR2).sort(parDebut);
  const autres = rdv.filter((r) => !estR2(r)).sort(parDebut);
  // Le compte rendu du R1 et celui de la R2 ne se confondent pas : celui de la R2 est relié à sa fiche d'audit R2
  // ou à son rendez-vous (05/12/2026). Les réponses, la démo et la porte de la R2 partent du compte rendu du R1.
  const idsAuditsR2 = new Set(dossier.audits.filter(estFicheR2).map((a) => a.id));
  const idsRdvR2 = new Set(r2.map((r) => r.id));
  const deLaR2 = (x) => (x.audit_id && idsAuditsR2.has(x.audit_id)) || (x.rdv_id && idsRdvR2.has(x.rdv_id));
  const crs = [...dossier.comptesRendus].sort(parDate('cree_le'));
  const cr = crs.find((x) => !deLaR2(x)) || null;
  const crR2 = crs.find(deLaR2) || null;
  const auditR1 = [...dossier.audits].sort(parDate('cree_le')).find(estFicheR1) || null;
  const r2Passee = r2.filter(passe).pop() || null;
  // La date du R1 passé : le rendez-vous relié à la fiche d'audit, sinon le dernier avant la R2 (ou avant le compte rendu).
  const borne = r2Passee ? new Date(r2Passee.debut) : cr ? new Date(cr.cree_le) : maintenant;
  const r1Passe = autres.find((r) => idsR1.has(r.id) && passe(r)) || autres.filter((r) => passe(r) && new Date(r.debut) <= borne).pop() || null;
  return {
    signe: client.statut === 'client' || client.etape === 'signe',
    r2Passee,
    r2Prevue: r2.find((r) => !passe(r)) || null,
    r1Passe,
    r1Prevu: autres.find((r) => !passe(r) && (/\bR1\b/i.test(r.titre || '') || idsR1.has(r.id))) || null,
    prochainRdv: autres.find((r) => !passe(r)) || null,
    rappel: tous.filter((r) => r.type === 'recontact' && !passe(r)).sort(parDebut)[0] || null,
    auditR1,
    auditR2: dossier.audits.find(estFicheR2) || null,
    cr,
    crR2,
    jeu: [...dossier.reponses].sort(parDate('cree_le'))[0] || null,
    prop: [...dossier.propositions].sort(parDate('cree_le'))[0] || null,
    contacte: client.statut !== 'nouveau' || rdv.length > 0,
  };
}

/** Les mêmes faits pour les autres modules (la porte de la R2, src/lib/r2.js). */
export const faitsDuDossier = (client, dossier = VIDE, maintenant = new Date()) => lire(client, dossier, maintenant);

/**
 * L'étape que l'app déduit de ce qui est rangé, la plus avancée qu'on puisse prouver.
 * Rend { cle, faire, depuis } (la tâche du moment, la date de ce qui a fait entrer le client dans l'étape),
 * ou rien pour un client jamais contacté.
 */
export function etapeAuto(client, dossier = VIDE, maintenant = new Date()) {
  const f = lire(client, dossier, maintenant);
  const fiches = dossier.fichesPoste;
  const fichesFaites = fiches.filter((x) => x.statut === 'faite').length;

  // Après la signature : le lancement (src/lib/lancement.js) tient jusqu'au premier jour sur place, tant qu'aucune fiche
  // poste n'est entamée : la visio, les dates, les documents à recevoir. Les fiches créées au lancement n'y changent rien.
  if (f.signe) {
    const l = etatLancement(client, dossier);
    if (avantAudit(l.mission, fiches, maintenant)) return { cle: 'lancement', faire: l.prochaine, depuis: l.fiche?.cree_le || client.maj_le };
  }
  // Puis on livre. Les fiches poste ne comptent qu'une fois l'audit commencé (signé, ou une fiche entamée).
  if (fiches.length && (f.signe || fiches.some((x) => x.statut !== 'a_voir'))) {
    if (fichesFaites === fiches.length) {
      // Après les fiches : la synthèse et le plan (src/lib/synthese-audit.js) ; envoyés au client, on passe à la restitution.
      const s = lireSynthese(syntheseDuClient(dossier.syntheses || [], client.id));
      // La restitution (src/lib/restitution.js) tient jusqu'au plan validé par écrit ; validé, on passe à la mise en place.
      if (s?.envoyee_le) {
        const r = etatRestitution(client, dossier);
        // La mise en place (src/lib/mise-en-place.js) tient jusqu'au feu vert du lot 1 ; donné, on passe à la formation.
        if (r.validation.le) {
          const m = etatMiseEnPlace(client, { ...dossier, mises: dossier.mises || [] }, maintenant);
          if (m.lots[0]?.feuVert) {
            // La formation (src/lib/formation.js) tient jusqu'à « Prêt à démarrer » ; le démarrage (src/lib/demarrage.js)
            // jusqu'à la fin de l'accompagnement confirmée par le client ; puis le suivi mensuel (src/lib/suivi-mensuel.js).
            const fo = etatFormation(client, dossier, maintenant);
            if (fo.pret) {
              const d = etatDemarrage(client, dossier, maintenant);
              // lot 4 : après le démarrage, le jalon de direction tient jusqu'à son rendez-vous passé (titré « Jalon »).
              const jalon = d.fini ? jalonDuDossier(dossier, d.le, maintenant) : null;
              if (jalon && !jalon.tenu) return { cle: 'jalon-direction', faire: jalon.faire, depuis: d.fin.confirme_le };
              if (d.fini) {
                const sm = etatSuiviMensuel(client, dossier, maintenant);
                return { cle: 'suivi-mensuel', faire: sm.prochaine || A_FAIRE['suivi-mensuel'], depuis: sm.depuis || d.fin.confirme_le };
              }
              return { cle: 'demarrage', faire: d.prochaine || A_FAIRE.demarrage, depuis: d.depuis || fo.pret.le };
            }
            return { cle: 'formation', faire: fo.prochaine || A_FAIRE.formation, depuis: fo.depuis || m.lots[0].feuVert.le };
          }
          return { cle: 'mise-en-place', faire: m.prochaine, depuis: m.mep?.cree_le || r.validation.le };
        }
        return { cle: 'restitution', faire: r.prochaine, depuis: r.fiche?.cree_le || s.envoyee_le };
      }
      const faire = s ? etatSynthese(s, { fiches, r1: f.cr ? problemesDuCompteRendu(f.cr.contenu) : [] }).prochaine : A_FAIRE.synthese;
      return { cle: 'synthese', faire, depuis: s?.cree_le || fiches.reduce((d, x) => (x.maj_le > d ? x.maj_le : d), '') };
    }
    return { cle: 'audit-sur-site', faire: `Fiches poste : ${fichesFaites} faite${fichesFaites > 1 ? 's' : ''} sur ${fiches.length}`, depuis: fiches[0].cree_le };
  }
  if (f.signe) return { cle: 'lancement', faire: A_FAIRE.lancement, depuis: client.maj_le };

  // La proposition : envoyée, on attend la signature ; sinon on la valide puis on l'envoie.
  if (f.prop?.envoyee_le) {
    const j = -ecartJours(f.prop.envoyee_le, maintenant);
    return { cle: 'signature', faire: `Relancer : proposition envoyée ${j > 0 ? `il y a ${pluriel(j, 'jour', 'jours')}` : "aujourd'hui"}`, depuis: f.prop.envoyee_le };
  }
  if (f.prop) {
    // Aucun délai sur une proposition (Teo, 05/12/2026) : il décide seul quand elle part.
    return { cle: 'proposition', faire: f.prop.validee_le ? 'Envoyer la proposition' : 'Valider la proposition', depuis: f.prop.cree_le };
  }
  if (f.r2Passee) return { cle: 'proposition', faire: `Écrire la proposition (R2 du ${le(f.r2Passee.debut)})`, depuis: f.r2Passee.debut };
  if (f.r2Prevue) return { cle: 'r2', faire: `R2 le ${le(f.r2Prevue.debut)}${f.auditR2 ? '' : ' : préparer la fiche R2'}`, depuis: f.r2Prevue.cree_le || f.r2Prevue.debut };
  if (f.auditR2) return { cle: 'r2', faire: 'Fixer la date de la R2', depuis: f.auditR2.cree_le };

  // Ce qui prépare la R2, dans la même étape : les réponses à choisir, puis à construire dans la démo.
  if (f.jeu) {
    const ou = avancement(Array.isArray(f.jeu.problemes) ? f.jeu.problemes : [], f.jeu.choix);
    if (f.jeu.demo_url || (ou.retenues > 0 && ou.construits === ou.retenues && !ou.aChoisir.length)) return { cle: 'r2', faire: 'Démo prête : fixer la date de la R2', depuis: f.jeu.choix_maj_le || f.jeu.maj_le };
    if (aDesChoix(f.jeu.choix) && ou.retenues > 0) return { cle: 'r2', faire: `Construire la démo : ${ou.construits} sur ${pluriel(ou.retenues, 'réponse', 'réponses')}`, depuis: f.jeu.choix_maj_le || f.jeu.maj_le };
    return { cle: 'r2', faire: `Choisir les réponses : ${pluriel(ou.problemes, 'problème', 'problèmes')}`, depuis: f.jeu.cree_le };
  }
  // Le compte rendu prouve que le R1 a eu lieu ; relu, on passe aux réponses de la R2.
  if (f.cr?.relu_le) return { cle: 'r2', faire: 'Faire proposer les réponses', depuis: f.cr.relu_le };
  if (f.cr) return { cle: 'compte-rendu', faire: 'Relire le compte rendu', depuis: f.cr.cree_le };

  // Le R1 à venir : un rendez-vous titré « R1 », ou une fiche d'audit préparée.
  if (f.r1Prevu) return { cle: 'r1', faire: `R1 le ${le(f.r1Prevu.debut)}${f.auditR1 ? '' : " : préparer la fiche d'audit"}`, depuis: f.r1Prevu.cree_le || f.r1Prevu.debut };
  if (f.auditR1) return { cle: 'r1', faire: "Fiche d'audit prête : fixer la date du R1", depuis: f.auditR1.cree_le };

  // Avant le R1 : seulement les entreprises avec qui on a déjà parlé.
  if (!f.contacte) return null;
  const faire = f.prochainRdv
    ? `Rendez-vous le ${le(f.prochainRdv.debut)}`
    : f.rappel
      ? `À rappeler le ${le(f.rappel.debut)}`
      : /^rc\d/.test(client.etape || '')
        ? `À recontacter dans ${client.etape.slice(2)} mois`
        : /^appel/.test(client.etape || '')
          ? 'Rappeler pour caler le R1'
          : A_FAIRE['mise-en-relation'];
  return { cle: 'mise-en-relation', faire, depuis: client.cree_le };
}

/**
 * L'étape retenue, la plus avancée des deux : celle choisie à la main fait avancer un client dont l'app n'a pas
 * la preuve (un R1 sans compte rendu rangé, par exemple) ; dès que les documents vont plus loin, l'app reprend la main.
 * Rien pour un client perdu ou jamais contacté (sauf choix à la main).
 */
export function etapeDuClient(client, dossier = VIDE, maintenant = new Date()) {
  if (client.statut === 'perdu') return null;
  const auto = etapeAuto(client, dossier, maintenant);
  const main = etapeParCle(client.etape_parcours);
  if (main && (!auto || main.n >= etapeParCle(auto.cle).n)) {
    // Même étape que l'app : on garde sa tâche, plus précise.
    if (auto && main.cle === auto.cle) return { ...auto, manuelle: true, auto: auto.cle };
    return { cle: main.cle, faire: A_FAIRE[main.cle], depuis: client.etape_parcours_le || client.maj_le, manuelle: true, auto: auto?.cle || null };
  }
  return auto && { ...auto, manuelle: false, auto: auto.cle };
}

/**
 * Ce qui prouve qu'une étape passée est faite, pour la liste « Fait » de son écran : { texte, quand, vers }, ou rien.
 * `ici` est l'étape du moment du client ; `vers` le document à ouvrir (le paramètre onglet de la fiche).
 */
export function traceEtape(cle, client, dossier = VIDE, ici, maintenant = new Date()) {
  const e = etapeParCle(cle);
  const n = ici ? etapeParCle(ici.cle).n : 0;
  if (!e || e.n >= n) return null;
  const f = lire(client, dossier, maintenant);
  switch (cle) {
    case 'r1': {
      const quand = f.r1Passe?.debut || f.cr?.cree_le || null;
      if (!quand && !f.auditR1) return { texte: 'R1 fait', quand: null, vers: null };
      return { texte: [quand ? `R1 le ${le(quand)}` : 'R1 fait', f.auditR1 && "fiche d'audit"].filter(Boolean).join(' · '), quand, vers: f.auditR1 ? `audit&fiche=${f.auditR1.id}` : null };
    }
    case 'compte-rendu':
      return f.cr && { texte: `Compte rendu du ${le(f.cr.cree_le)}${f.cr.relu_le ? ', relu' : ''}`, quand: f.cr.cree_le, vers: 'compte-rendu' };
    case 'r2': {
      if (!f.r2Passee) return null;
      const ou = f.jeu && avancement(Array.isArray(f.jeu.problemes) ? f.jeu.problemes : [], f.jeu.choix);
      const montre = ou?.retenues ? pluriel(ou.retenues, 'réponse montrée', 'réponses montrées') : null;
      return { texte: [`R2 le ${le(f.r2Passee.debut)}`, montre].filter(Boolean).join(' · '), quand: f.r2Passee.debut, vers: f.auditR2 ? `audit&fiche=${f.auditR2.id}` : f.jeu ? 'reponses' : null };
    }
    case 'proposition':
      return f.prop?.envoyee_le ? { texte: `Proposition envoyée le ${le(f.prop.envoyee_le)}`, quand: f.prop.envoyee_le, vers: 'proposition' } : null;
    case 'signature':
      return f.signe ? { texte: 'Signé', quand: client.maj_le, vers: null } : null;
    case 'lancement': {
      const l = etatLancement(client, dossier);
      if (!l.fiche && !l.docs.total) return null;
      const texte = [l.fiche && `Visio de lancement du ${le(l.fiche.cree_le)}`, l.docs.total && `documents reçus ${l.docs.recus}/${l.docs.total}`].filter(Boolean).join(' · ');
      return { texte: texte.charAt(0).toUpperCase() + texte.slice(1), quand: l.fiche?.cree_le || l.attendus[0]?.cree_le, vers: l.fiche ? `audit&fiche=${l.fiche.id}` : 'pieces&poste=a-recevoir' };
    }
    case 'synthese': {
      const s = lireSynthese(syntheseDuClient(dossier.syntheses || [], client.id));
      return s?.envoyee_le ? { texte: `Synthèse et plan envoyés le ${le(s.envoyee_le)}`, quand: s.envoyee_le, vers: 'sur-site&poste=document' } : null;
    }
    case 'restitution': {
      const r = etatRestitution(client, dossier);
      if (!r.validation.le) return null;
      return { texte: `Plan validé le ${le(r.validation.le)}`, quand: r.validation.le, vers: 'restitution&poste=reunion' };
    }
    case 'mise-en-place': {
      const m = etatMiseEnPlace(client, { ...dossier, mises: dossier.mises || [] }, maintenant);
      const fv = m.lots[0]?.feuVert;
      return fv ? { texte: `Feu vert du lot 1 le ${le(fv.le)}`, quand: fv.le, vers: 'mise-en-place&poste=tableau' } : null;
    }
    case 'formation': {
      const p = etatFormation(client, dossier, maintenant).pret;
      return p ? { texte: `Prêt à démarrer le ${le(p.le)}`, quand: p.le, vers: 'formation' } : null;
    }
    case 'demarrage': {
      const fin = etatDemarrage(client, dossier, maintenant).fin;
      return fin ? { texte: `Fin de l'accompagnement confirmée le ${le(fin.confirme_le)}`, quand: fin.confirme_le, vers: 'demarrage' } : null;
    }
    case 'jalon-direction': { // lot 4
      const j = jalonDuDossier(dossier, etatDemarrage(client, dossier, maintenant).le, maintenant);
      return j.tenu ? { texte: `Jalon tenu le ${le(j.rdv.debut)}`, quand: j.rdv.debut, vers: 'suivi-mensuel&poste=jalon' } : null;
    }
    case 'audit-sur-site':
      return dossier.fichesPoste.length ? { texte: `${pluriel(dossier.fichesPoste.length, 'fiche poste', 'fiches poste')}`, quand: dossier.fichesPoste[0].cree_le, vers: 'sur-site' } : null;
    default:
      return null;
  }
}

/** Le parcours de chaque client suivi : Map client_id → { client, dossier, ...étape }. */
export function etapesDeTous(etat, maintenant = new Date()) {
  const parClient = dossiers(etat);
  const m = new Map();
  for (const c of etat.clients) {
    const dossier = parClient.get(c.id) || VIDE;
    const e = etapeDuClient(c, dossier, maintenant);
    if (e) m.set(c.id, { client: c, dossier, ...e });
  }
  return m;
}

/** Les deux listes d'un écran d'étape : les clients dont c'est l'étape du moment, et ceux qui l'ont faite. */
export function listeEtape(tous, cle, maintenant = new Date()) {
  const enCours = [];
  const faits = [];
  for (const x of tous.values()) {
    if (x.cle === cle) enCours.push(x);
    else {
      const trace = traceEtape(cle, x.client, x.dossier, x, maintenant);
      if (trace) faits.push({ ...x, trace });
    }
  }
  return { enCours, faits };
}

/** Combien de clients sur l'écran de chaque étape (en cours et fait) : { cle: n }. */
export function comptesParEtape(tous, maintenant = new Date()) {
  return Object.fromEntries(
    ETAPES_PARCOURS.map((e) => {
      const { enCours, faits } = listeEtape(tous, e.cle, maintenant);
      return [e.cle, enCours.length + faits.length];
    }),
  );
}

/** Les fiches démo des clients à l'étape R2 (réponses, démo, puis la visio) : [{ ...client suivi, demo }]. */
export const fichesDemo = (tous, maintenant = new Date()) => [...tous.values()].map((x) => ({ ...x, demo: ficheDemo(x, maintenant) })).filter((x) => x.demo);

/**
 * La fiche démo d'un client à l'étape R2 : où on en est (réponses, démo, date de la R2), et ce qu'on pourrait lui montrer.
 * Tout vient de son dossier : les problèmes du compte rendu, les réponses proposées et les choix de l'équipe.
 * Rend rien pour un client qui n'en est pas là. Une R2 passée fait passer à la proposition : elle n'arrive pas ici.
 */
export function ficheDemo(x, maintenant = new Date()) {
  if (x.cle !== 'r2') return null;
  const f = lire(x.client, x.dossier, maintenant);
  const problemes = Array.isArray(f.jeu?.problemes) ? f.jeu.problemes : [];
  const ou = f.jeu ? avancement(problemes, f.jeu.choix) : null;
  // Ce qu'on pourrait montrer : les problèmes cochés avec leur réponse retenue ; sinon chaque problème avec sa première piste.
  let idees = [];
  if (f.jeu) {
    const coches = problemes.filter((p) => choixDe(f.jeu.choix, p.numero).coche === true);
    idees = (coches.length ? coches : problemes).map((p) => {
      const r = retenue(p, f.jeu.choix) || (coches.length ? null : p.reponses?.[0]) || null;
      return { numero: p.numero, probleme: p.probleme, cout: p.cout, titre: r?.titre || null, montre: r?.montre || null, retenue: !!retenue(p, f.jeu.choix), construit: choixDe(f.jeu.choix, p.numero).construit === true };
    });
  } else if (f.cr?.contenu) {
    idees = problemesDuCompteRendu(f.cr.contenu).map((p) => ({ ...p, titre: null, montre: null, retenue: false, construit: false }));
  }
  const manque = !f.cr && !f.jeu
    ? "Son compte rendu n'est pas dans l'app : le ranger d'abord, les idées de démo en sortent."
    : !f.jeu
      ? 'Les réponses ne sont pas encore proposées : les faire proposer à partir du compte rendu (/reponses).'
      : !ou.coches
        ? "Rien n'est encore coché : ci-dessous, la première piste de chaque problème. À trancher dans Réponses."
        : ou.aChoisir.length
          ? `Réponse à retenir pour ${ou.aChoisir.join(', ')}.`
          : null;
  return {
    r1: f.r1Passe?.debut || null,
    cr: f.cr ? (f.cr.relu_le ? 'relu' : 'à relire') : null,
    reponses: ou,
    demoUrl: f.jeu?.demo_url || null,
    r2: f.r2Prevue?.debut || null,
    idees,
    manque,
  };
}
