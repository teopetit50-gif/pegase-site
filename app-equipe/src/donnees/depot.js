// Le dépôt : tout ce que l'app sait, en mémoire, chargé une fois à l'ouverture.
// Quelques centaines de lignes : les écrans filtrent et trient ici, sans requête de plus.
// Rien ne s'efface : « supprimer » remplit supprime_le (corbeille), la base n'accorde aucun DELETE.
import { createContext, useContext, useSyncExternalStore } from 'react';
import { texteDuSuivi } from '../lib/relances.js';
import { PLAFOND, cheminPiece, titreDuFichier, typeDuFichier } from '../lib/pieces.js';

const VIDE = { phase: 'attente', erreur: null, compte: null, membre: null, clients: [], suivi: [], rdv: [], documents: [], audits: [], comptesRendus: [], propositions: [], groupes: [], societes: [], reponses: [], fichesPoste: [], relances: [], taches: [], pieces: [], acces: [], transcriptions: [], missions: [], renforts: [], lectures: [], syntheses: [], attendus: [], absences: [], mises: [], formations: [], demarrages: [], suivis: [] };
const TABLES = { clients: 'equipe_clients', suivi: 'equipe_suivi', rdv: 'equipe_rendez_vous', documents: 'equipe_documents', audits: 'equipe_audits', comptesRendus: 'equipe_comptes_rendus', propositions: 'equipe_propositions', groupes: 'equipe_groupes', societes: 'equipe_groupe_societes', reponses: 'equipe_reponses', fichesPoste: 'equipe_fiches_poste', relances: 'equipe_relances', taches: 'equipe_taches', pieces: 'equipe_pieces', acces: 'equipe_acces', transcriptions: 'equipe_transcriptions', missions: 'equipe_missions_audit', renforts: 'equipe_renforts', lectures: 'equipe_propositions_lectures', syntheses: 'equipe_syntheses_audit', attendus: 'equipe_pieces_attendues' };
/** Les absences de l'équipe (base/022_absences.sql), hors de TABLES : leur lecture ne doit pas bloquer l'ouverture de l'app. */
const TABLE_ABSENCES = 'equipe_absences';
/** La mise en place chez le client (base/023_mise_en_place.sql), lue à part pour la même raison. */
const TABLE_MISES = 'equipe_mises_en_place';
/** La formation, le démarrage et le suivi mensuel (base/024, 025, 026, 06/12/2026), lus à part pour la même raison. */
const TABLE_FORMATIONS = 'equipe_formations';
const TABLE_DEMARRAGES = 'equipe_demarrages';
const TABLE_SUIVIS = 'equipe_suivis_mensuels';
/**
 * Les tables des six lots du 06/12/2026 (base/031 à 036), lues à part comme les précédentes : clé de l'état → table.
 * Chaque lot ajoute sa ligne sous son numéro et écrit par creerDansLot, modifierDansLot et retirerDansLot (plus bas) :
 * aucune autre ligne de ce fichier à toucher. Une base sans la table ouvre l'app avec une liste vide.
 */
const TABLES_LOTS = {
  // lot 1
  profilsClients: 'equipe_profils_clients',
  // lot 2
  auditJournal: 'equipe_audit_journal',
  // lot 3
  socle: 'equipe_socle',
  socleMissions: 'equipe_socle_missions',
  // lot 4
  jalonsClients: 'equipe_jalons_clients',
  // lot 5
  jours: 'equipe_jours',
  montants: 'equipe_montants',
  personnesSuivi: 'equipe_personnes_suivi',
  // lot 6
  // points 135 à 137 (10/12/2026) : sur quel code tourne chaque client (src/lib/mesures-clients.js, base/038)
  codeClients: 'equipe_code_clients',
  // 10/12/2026 : les documents d'Omega au dessin Bleu nuit, page Documents (src/v2/pages/DocumentsOmega.tsx, base/039) ;
  // lecture seule, Claude les range par la base
  documentsOmega: 'equipe_documents_omega',
};
// `tablesPosees` : clé → vrai si la table a répondu à l'ouverture. Faux : la migration n'est pas appliquée, ne rien y écrire
// et ne pas proposer ce qui en dépend (exemple : l'étape « Jalon de direction » dans le menu Étape, lot 4).
const videsLots = () => ({ ...Object.fromEntries(Object.keys(TABLES_LOTS).map((cle) => [cle, []])), tablesPosees: {} });
const tableDuLot = (cle) => {
  if (!Object.hasOwn(TABLES_LOTS, cle)) throw new Error(`Table inconnue : ${cle}.`);
  return TABLES_LOTS[cle];
};

/**
 * Une relance encore à faire qui n'a plus d'objet (07/12/2026, Teo : « je veux que ça se mette à jour automatiquement ») :
 * sa fiche est passée en perdu, ou l'action qu'elle relançait n'est plus celle de la fiche (remplacée, terminée, ou posée
 * sur une fiche qui n'en avait pas). Une relance de proposition ne tombe qu'avec la fiche perdue. Fiche absente : on ne touche à rien.
 */
function relancePerimee(r, fiche) {
  if (!fiche) return false;
  if (fiche.statut === 'perdu') return true;
  if (r.motif === 'proposition_sans_reponse') return false;
  return (fiche.prochaine_action || null) !== (r.action || null);
}

export function creerDepot(source, { miroir } = {}) {
  let etat = { ...VIDE, ...videsLots() };
  const abonnes = new Set();
  const publier = (suite) => {
    etat = { ...etat, ...suite };
    abonnes.forEach((f) => f());
  };
  const poser = (cle, ligne) => {
    const liste = etat[cle];
    publier({ [cle]: liste.some((l) => l.id === ligne.id) ? liste.map((l) => (l.id === ligne.id ? ligne : l)) : [...liste, ligne] });
    return ligne;
  };
  const oter = (cle, id) => publier({ [cle]: etat[cle].filter((l) => l.id !== id) });
  const maintenant = () => new Date().toISOString();
  const auteur = () => etat.membre?.nom ?? null;
  const client = (id) => etat.clients.find((c) => c.id === id);
  /** Reporte dans Google Agenda (voir src/google/miroir.js) ce qui vient de changer, puis garde la marque rendue. */
  async function refleter(ligne, champs) {
    const marque = await miroir?.modifier(ligne, client(ligne.client_id), champs);
    return marque ? poser('rdv', await source.modifier(TABLES.rdv, ligne.id, marque)) : ligne;
  }
  /**
   * Écarte d'elles-mêmes les relances à faire devenues sans objet (voir relancePerimee) : celles d'une fiche (clientId),
   * ou toutes à l'ouverture de l'app. `sauf` : la relance qu'on est en train de faire, qui ne s'écarte pas elle-même.
   */
  async function ecarterRelancesPerimees(clientId = null, sauf = null) {
    const perimees = etat.relances.filter((r) => r.statut === 'a_valider' && r.id !== sauf && (!clientId || r.client_id === clientId) && relancePerimee(r, client(r.client_id)));
    for (const r of perimees) {
      poser('relances', await source.modifier(TABLES.relances, r.id, { statut: 'ecartee', ecartee_le: maintenant(), ecartee_par: "l'app (fiche mise à jour)" }));
    }
  }

  // Les fichiers dont l'envoi n'est pas fini, gardés le temps de la session pour un nouvel essai.
  const enAttente = new Map();
  /** Envoie le fichier d'une pièce dont la ligne existe (état « envoi »), puis la marque reçue ou échouée. */
  async function envoyerFichier(ligne) {
    const fichier = enAttente.get(ligne.id);
    if (!fichier) throw new Error("Le fichier n'est plus en mémoire : remettez-le dans l'app.");
    try {
      await source.envoyerFichier(ligne.chemin, fichier);
    } catch (e) {
      poser('pieces', await source.modifier(TABLES.pieces, ligne.id, { etat: 'echec' }));
      throw e;
    }
    enAttente.delete(ligne.id);
    return poser('pieces', await source.modifier(TABLES.pieces, ligne.id, { etat: 'recue' }));
  }

  async function charger() {
    // Un rechargement depuis l'app garde l'écran en place ; seule la première lecture montre l'attente.
    publier({ phase: etat.phase === 'pret' ? 'pret' : 'chargement', erreur: null });
    try {
      const membre = await source.membre();
      if (!membre) return publier({ phase: 'refuse', membre: null });
      // Les absences (base/022, 06/12/2026) se lisent à part : une base où la table manque laisse le reste de l'app s'ouvrir.
      const absences = source.lire(TABLE_ABSENCES).catch(() => []);
      const mises = source.lire(TABLE_MISES).catch(() => []);
      const formations = source.lire(TABLE_FORMATIONS).catch(() => []);
      const demarrages = source.lire(TABLE_DEMARRAGES).catch(() => []);
      const suivis = source.lire(TABLE_SUIVIS).catch(() => []);
      const lots = Promise.all(Object.entries(TABLES_LOTS).map(async ([cle, t]) => source.lire(t).then((l) => [cle, l, true], () => [cle, [], false])));
      const [clients, suivi, rdv, documents, audits, comptesRendus, propositions, groupes, societes, reponses, fichesPoste, relances, taches, pieces, acces, transcriptions, missions, renforts, lectures, syntheses, attendus] = await Promise.all(Object.values(TABLES).map((t) => source.lire(t)));
      publier({ phase: 'pret', membre, clients, suivi, rdv, documents, audits, comptesRendus, propositions, groupes, societes, reponses, fichesPoste, relances, taches, pieces, acces, transcriptions, missions, renforts, lectures, syntheses, attendus, absences: await absences, mises: await mises, formations: await formations, demarrages: await demarrages, suivis: await suivis, ...Object.fromEntries((await lots).map(([cle, l]) => [cle, l])), tablesPosees: Object.fromEntries((await lots).map(([cle, , posee]) => [cle, posee])) });
      // Le ménage des relances devenues sans objet, y compris celles laissées par une fiche modifiée ailleurs (sans bloquer l'ouverture).
      ecarterRelancesPerimees().catch(() => {});
    } catch (e) {
      publier({ phase: 'erreur', erreur: e.message });
    }
  }
  async function ouvrir(compte) {
    if (!compte) return publier({ ...VIDE, ...videsLots(), phase: 'deconnecte' });
    if (etat.compte?.id === compte.id && (etat.phase === 'pret' || etat.phase === 'chargement')) return;
    publier({ compte });
    await charger();
  }

  return {
    mode: source.mode,
    lire: () => etat,
    abonner(f) {
      abonnes.add(f);
      return () => abonnes.delete(f);
    },
    async demarrer() {
      source.surSession(ouvrir);
      try {
        await ouvrir(await source.session());
      } catch (e) {
        publier({ phase: 'erreur', erreur: e.message });
      }
    },
    recharger: charger,
    async connexion(email, motDePasse) {
      await source.connexion(email, motDePasse);
      await ouvrir(await source.session());
    },
    /** Connexion sans mot de passe : un e-mail part, la personne colle ici le lien ou le code reçu. */
    async demanderLien(email) {
      await source.demanderLien(email);
    },
    async validerLien(email, saisie) {
      await source.validerLien(email, saisie);
      await ouvrir(await source.session());
    },
    /** Dans l'app Mac : le lien cliqué dans l'e-mail revient par la fenêtre. Sans effet si quelqu'un est déjà connecté. */
    async retourLien(lien) {
      if (await source.retourLien(lien)) await ouvrir(await source.session());
    },
    async deconnexion() {
      await source.deconnexion();
      publier({ ...VIDE, ...videsLots(), phase: 'deconnecte' });
    },

    // ——— clients ———
    async creerClient(champs) {
      return poser('clients', await source.ajouter(TABLES.clients, { ...champs, suivi_par: champs.suivi_par ?? auteur() }));
    },
    async modifierClient(id, champs) {
      return poser('clients', await source.modifier(TABLES.clients, id, champs));
    },

    // ——— suivi : une entrée datée par note, appel, prochaine action ou changement de statut ———
    /** `relance` : la relance en train d'être faite (faireRelance), que le ménage des relances laisse en place. */
    async ajouterSuivi(clientId, { type, contenu, date_le, echeance, nouveau_statut, origine = 'app', relance = null }) {
      const fiche = client(clientId);
      const ligne = { client_id: clientId, type, contenu: contenu || null, date_le: date_le || maintenant(), auteur: auteur(), source: origine };
      if (type === 'action') ligne.echeance = echeance || null;
      if (type === 'statut') Object.assign(ligne, { ancien_statut: fiche?.statut ?? null, nouveau_statut });
      const entree = poser('suivi', await source.ajouter(TABLES.suivi, ligne));
      // La fiche garde la prochaine action en cours et le statut courant.
      if (type === 'action') poser('clients', await source.modifier(TABLES.clients, clientId, { prochaine_action: contenu, prochaine_action_le: echeance || null }));
      if (type === 'statut') poser('clients', await source.modifier(TABLES.clients, clientId, { statut: nouveau_statut }));
      // Une fiche perdue n'a plus d'action en cours : elle quitte « Actions à faire » (07/12/2026, Teo).
      if (type === 'statut' && nouveau_statut === 'perdu') await this.terminerProchaineAction(clientId, origine, relance);
      if (type === 'action' || type === 'statut') await ecarterRelancesPerimees(clientId, relance);
      return entree;
    },
    /** La prochaine action d'une fiche est faite : elle entre dans l'historique, la fiche est libérée. */
    async terminerProchaineAction(clientId, origine = 'app', relance = null) {
      const fiche = client(clientId);
      if (!fiche?.prochaine_action) return;
      const ouverte = etat.suivi.find((s) => s.client_id === clientId && s.type === 'action' && !s.fait_le && s.contenu === fiche.prochaine_action);
      if (ouverte) poser('suivi', await source.modifier(TABLES.suivi, ouverte.id, { fait_le: maintenant() }));
      else {
        poser('suivi', await source.ajouter(TABLES.suivi, {
          client_id: clientId, type: 'action', contenu: fiche.prochaine_action, echeance: fiche.prochaine_action_le,
          date_le: maintenant(), fait_le: maintenant(), auteur: auteur(), source: origine,
        }));
      }
      poser('clients', await source.modifier(TABLES.clients, clientId, { prochaine_action: null, prochaine_action_le: null }));
      await ecarterRelancesPerimees(clientId, relance);
    },
    async supprimerSuivi(id) {
      await source.modifier(TABLES.suivi, id, { supprime_le: maintenant() });
      oter('suivi', id);
    },

    // ——— rendez-vous ———
    // Un rendez-vous de l'agenda de la personne est aussi écrit dans son Google Agenda quand il est relié (le miroir).
    async creerRdv(champs) {
      const ligne = poser('rdv', await source.ajouter(TABLES.rdv, { associe: auteur(), avec_teo: true, source: 'app', ...champs }));
      const lien = await miroir?.creer(ligne, client(ligne.client_id), etat.membre);
      return lien ? poser('rdv', await source.modifier(TABLES.rdv, ligne.id, lien)) : ligne;
    },
    /** `sansMiroir` : la modification vient de Google, elle n'y repart pas. */
    async modifierRdv(id, champs, { sansMiroir = false } = {}) {
      const ligne = poser('rdv', await source.modifier(TABLES.rdv, id, champs));
      return sansMiroir ? ligne : refleter(ligne, champs);
    },
    /** Renvoie vers Google des champs d'un rendez-vous relié : une écriture de l'app qui n'était pas partie. */
    async repousserRdv(id, cles) {
      const ligne = etat.rdv.find((r) => r.id === id);
      return ligne ? refleter(ligne, Object.fromEntries(cles.map((cle) => [cle, true]))) : null;
    },
    /** À la demande, depuis sa fenêtre : écrit dans Google un rendez-vous qui n'y est pas encore. Rend vrai si c'est fait. */
    async envoyerRdvVersGoogle(id) {
      const ligne = etat.rdv.find((r) => r.id === id);
      const lien = ligne && !ligne.google_event_id ? await miroir?.creer(ligne, client(ligne.client_id), etat.membre, { force: true }) : null;
      if (lien) poser('rdv', await source.modifier(TABLES.rdv, id, lien));
      return Boolean(lien);
    },
    async supprimerRdv(id) {
      const ligne = etat.rdv.find((r) => r.id === id);
      await source.modifier(TABLES.rdv, id, { supprime_le: maintenant() });
      oter('rdv', id);
      await miroir?.supprimer(ligne);
    },

    // ——— fiches d'audit : le texte préparé avant un rendez-vous, et ce qui y est noté pendant ———
    async creerAudit(champs) {
      return poser('audits', await source.ajouter(TABLES.audits, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierAudit(id, champs) {
      return poser('audits', await source.modifier(TABLES.audits, id, champs));
    },
    /** Ce qui est noté pendant le rendez-vous : toutes les réponses de la fiche, d'un bloc. */
    async noterAudit(id, reponses) {
      return poser('audits', await source.modifier(TABLES.audits, id, { reponses, reponses_maj_le: maintenant(), reponses_par: auteur() }));
    },
    async supprimerAudit(id) {
      await source.modifier(TABLES.audits, id, { supprime_le: maintenant() });
      oter('audits', id);
    },

    // ——— transcriptions : le texte complet d'un rendez-vous (Fathom), jamais réécrit (voir src/lib/transcriptions.js, base/014) ———
    async ajouterTranscription(clientId, { titre, texte, lien = null, rdv_id = null, origine = 'fathom', via = 'app' }) {
      return poser('transcriptions', await source.ajouter(TABLES.transcriptions, {
        client_id: clientId, rdv_id: rdv_id || null, titre: String(titre || '').trim().slice(0, 200), texte: String(texte).trim(),
        lien: lien || null, source: origine, via, auteur: auteur(),
      }));
    },
    /** Seuls le titre, le lien et le rendez-vous changent : le texte est figé par la base. */
    async modifierTranscription(id, { titre, lien, rdv_id }) {
      const champs = {};
      if (titre !== undefined) champs.titre = String(titre).trim().slice(0, 200);
      if (lien !== undefined) champs.lien = lien || null;
      if (rdv_id !== undefined) champs.rdv_id = rdv_id || null;
      return poser('transcriptions', await source.modifier(TABLES.transcriptions, id, champs));
    },
    async supprimerTranscription(id) {
      await source.modifier(TABLES.transcriptions, id, { supprime_le: maintenant() });
      oter('transcriptions', id);
    },

    // ——— comptes rendus : écrits après un rendez-vous, relus par une personne ———
    async creerCompteRendu(champs) {
      return poser('comptesRendus', await source.ajouter(TABLES.comptesRendus, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierCompteRendu(id, champs) {
      return poser('comptesRendus', await source.modifier(TABLES.comptesRendus, id, champs));
    },
    /** « Relu » : la personne connectée l'a relu. « Rouvrir » retire la marque, et Claude peut de nouveau le corriger. */
    async relireCompteRendu(id, relu) {
      return poser('comptesRendus', await source.modifier(TABLES.comptesRendus, id, relu ? { relu_le: maintenant(), relu_par: auteur() } : { relu_le: null, relu_par: null }));
    },
    async supprimerCompteRendu(id) {
      await source.modifier(TABLES.comptesRendus, id, { supprime_le: maintenant() });
      oter('comptesRendus', id);
    },
    /** Le plan d'action tiré de « La suite » : la liste entière, réécrite à chaque changement (cocher, dater, ajouter). */
    async modifierPlan(id, plan) {
      return poser('comptesRendus', await source.modifier(TABLES.comptesRendus, id, { plan: Array.isArray(plan) ? plan.slice(0, 40) : [] }));
    },
    /** Ce que la personne confirme à la main pendant le contrôle (une promesse reprise sous d'autres mots…). */
    async noterControle(id, controle) {
      return poser('comptesRendus', await source.modifier(TABLES.comptesRendus, id, { controle: controle && typeof controle === 'object' ? controle : {} }));
    },
    /**
     * Le mail de suivi est parti : depuis la page Mail de l'app (via « app », avec son fil Gmail) ou d'ailleurs (marqué à la main).
     * La base fige ensuite l'objet, les destinataires et le texte, et calcule leur empreinte.
     */
    async marquerMailEnvoye(id, { objet, a, texte, via = 'app', fil = null }) {
      return poser('comptesRendus', await source.modifier(TABLES.comptesRendus, id, {
        mail_objet: objet || null, mail_a: a || null, mail_texte: String(texte || '').trim(), mail_envoye_le: maintenant(), mail_envoye_par: auteur() || 'Équipe', mail_via: via, mail_fil: fil || null,
      }));
    },
    /** La réponse du client trouvée dans le fil du mail de suivi. */
    async noterReponseMail(id, reponse) {
      return poser('comptesRendus', await source.modifier(TABLES.comptesRendus, id, { mail_reponse: reponse || null }));
    },

    // ——— propositions : écrites après un rendez-vous, validées par Teo, envoyées par une personne ———
    async creerProposition(champs) {
      return poser('propositions', await source.ajouter(TABLES.propositions, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierProposition(id, champs) {
      return poser('propositions', await source.modifier(TABLES.propositions, id, champs));
    },
    /** « Validée » : la personne connectée l'a validée. « Rouvrir » retire la marque, et Claude peut de nouveau la corriger. */
    async validerProposition(id, validee) {
      return poser('propositions', await source.modifier(TABLES.propositions, id, validee ? { validee_le: maintenant(), validee_par: auteur() } : { validee_le: null, validee_par: null }));
    },
    /** « Envoyée » : la personne l'a envoyée elle-même, hors de l'app, et le note. Rien ne part d'ici. */
    async noterEnvoiProposition(id, envoyee) {
      return poser('propositions', await source.modifier(TABLES.propositions, id, envoyee ? { envoyee_le: maintenant(), envoyee_par: auteur() } : { envoyee_le: null, envoyee_par: null }));
    },
    async supprimerProposition(id) {
      await source.modifier(TABLES.propositions, id, { supprime_le: maintenant() });
      oter('propositions', id);
    },
    /** La page suivie (base/018) : « Publier » met en ligne la dernière page faite par Claude, au même lien qu'avant. La base refuse si la proposition n'est pas validée. */
    async publierPage(id) {
      const p = etat.propositions.find((x) => x.id === id);
      if (!p?.page_html) throw new Error("Cette proposition n'a pas encore de page : demandez-la à Claude.");
      return poser('propositions', await source.modifier(TABLES.propositions, id, { page_en_ligne: p.page_html, page_publiee_le: maintenant(), page_publiee_par: auteur(), page_retiree_le: null }));
    },
    /** « Retirer » : le lien ne mène plus qu'à « Cette page n'est plus en ligne ». Rien n'est effacé ; « Publier » la remet au même lien. */
    async retirerPage(id) {
      return poser('propositions', await source.modifier(TABLES.propositions, id, { page_retiree_le: maintenant() }));
    },
    /** Les lectures de la page, relues à la demande (elles arrivent pendant que l'app est ouverte). */
    async relireLectures() {
      publier({ lectures: await source.lire(TABLES.lectures) });
    },

    // ——— réponses : ce que Claude propose pour chaque problème du compte rendu, et ce que l'équipe en retient ———
    async creerReponses(champs) {
      return poser('reponses', await source.ajouter(TABLES.reponses, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierReponses(id, champs) {
      return poser('reponses', await source.modifier(TABLES.reponses, id, champs));
    },
    /** Ce que l'équipe choisit : problèmes cochés pour la R2, réponse retenue, réponse construite. D'un bloc. */
    async noterChoixReponses(id, choix) {
      return poser('reponses', await source.modifier(TABLES.reponses, id, { choix, choix_maj_le: maintenant(), choix_par: auteur() }));
    },
    async supprimerReponses(id) {
      await source.modifier(TABLES.reponses, id, { supprime_le: maintenant() });
      oter('reponses', id);
    },

    // ——— audit sur site : une fiche par poste rencontré chez un client signé (voir src/lib/fiches-poste.js) ———
    async creerFichePoste(champs) {
      return poser('fichesPoste', await source.ajouter(TABLES.fichesPoste, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierFichePoste(id, champs) {
      return poser('fichesPoste', await source.modifier(TABLES.fichesPoste, id, champs));
    },
    /** Ce qui est noté pendant l'entretien, d'un bloc. Une fiche mise à la corbeille entre-temps ne revient pas à l'écran. */
    async noterFichePoste(id, champs) {
      const ligne = await source.modifier(TABLES.fichesPoste, id, { ...champs, contenu_maj_le: maintenant(), contenu_par: auteur() });
      return ligne.supprime_le ? ligne : poser('fichesPoste', ligne);
    },
    async supprimerFichePoste(id) {
      await source.modifier(TABLES.fichesPoste, id, { supprime_le: maintenant() });
      oter('fichesPoste', id);
    },

    // ——— mission d'audit sur site : qui part, quand, comment (voir src/lib/missions-audit.js) ———
    async creerMission(champs) {
      return poser('missions', await source.ajouter(TABLES.missions, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierMission(id, champs) {
      const ligne = await source.modifier(TABLES.missions, id, champs);
      return ligne.supprime_le ? ligne : poser('missions', ligne);
    },
    /** Coche ou décoche une étape (J-10, J+2, « fini quand »…). Relit la ligne en mémoire pour ne rien écraser d'une autre case. */
    async cocherEtapeMission(id, cle, coche, note) {
      const avant = etat.missions.find((m) => m.id === id);
      if (!avant) throw new Error('Mission introuvable.');
      const etapes = { ...(avant.etapes || {}) };
      if (coche) etapes[cle] = { le: maintenant(), par: auteur(), ...(note ? { note } : {}) };
      else delete etapes[cle];
      return poser('missions', await source.modifier(TABLES.missions, id, { etapes }));
    },
    async supprimerMission(id) {
      await source.modifier(TABLES.missions, id, { supprime_le: maintenant() });
      oter('missions', id);
    },

    // ——— synthèse et plan d'un audit sur site (voir src/lib/synthese-audit.js, base/019) : Claude écrit, l'équipe retient et valide ———
    async creerSynthese(champs) {
      return poser('syntheses', await source.ajouter(TABLES.syntheses, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierSynthese(id, champs) {
      const ligne = await source.modifier(TABLES.syntheses, id, champs);
      return ligne.supprime_le ? ligne : poser('syntheses', ligne);
    },
    /** La réponse retenue pour un problème (lettre), ou rien. Relit la ligne en mémoire pour ne rien écraser d'un autre choix. */
    async choisirReponseSynthese(id, code, lettre) {
      const avant = etat.syntheses.find((s) => s.id === id);
      if (!avant) throw new Error('Synthèse introuvable.');
      if (avant.validee_le) throw new Error('Le compte rendu d’audit est validé : « Rouvrir » pour changer une réponse.');
      const choix = { ...(avant.choix || {}) };
      if (lettre) choix[code] = { reponse: lettre, le: maintenant(), par: auteur() };
      else delete choix[code];
      return poser('syntheses', await source.modifier(TABLES.syntheses, id, { choix }));
    },
    /** Un point de la liste « à redemander » est revenu (ou ne l'est plus). */
    async cocherRecuSynthese(id, cle, coche) {
      const avant = etat.syntheses.find((s) => s.id === id);
      if (!avant) throw new Error('Synthèse introuvable.');
      const recus = { ...(avant.recus || {}) };
      if (coche) recus[cle] = { le: maintenant(), par: auteur() };
      else delete recus[cle];
      return poser('syntheses', await source.modifier(TABLES.syntheses, id, { recus }));
    },
    /** « Valider » : la personne connectée l'a validé ; « Rouvrir » retire la marque, et Claude peut de nouveau le corriger. */
    async validerSynthese(id, validee) {
      return poser('syntheses', await source.modifier(TABLES.syntheses, id, validee ? { validee_le: maintenant(), validee_par: auteur() } : { validee_le: null, validee_par: null }));
    },
    /** « Envoyé » : la personne l'a envoyé elle-même, hors de l'app, et le note. Rien ne part d'ici. */
    async noterEnvoiSynthese(id, envoyee) {
      return poser('syntheses', await source.modifier(TABLES.syntheses, id, envoyee ? { envoyee_le: maintenant(), envoyee_par: auteur() } : { envoyee_le: null, envoyee_par: null }));
    },
    async supprimerSynthese(id) {
      await source.modifier(TABLES.syntheses, id, { supprime_le: maintenant() });
      oter('syntheses', id);
    },

    // ——— renforts : les freelances à la journée ———
    async creerRenfort(champs) {
      return poser('renforts', await source.ajouter(TABLES.renforts, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierRenfort(id, champs) {
      return poser('renforts', await source.modifier(TABLES.renforts, id, champs));
    },
    async supprimerRenfort(id) {
      await source.modifier(TABLES.renforts, id, { supprime_le: maintenant() });
      oter('renforts', id);
    },

    // ——— la mise en place chez le client (base/023, src/lib/mise-en-place.js) : l'écran écrit les colonnes qu'il change ———
    async creerMiseEnPlace(champs) {
      return poser('mises', await source.ajouter(TABLE_MISES, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierMiseEnPlace(id, champs) {
      const ligne = await source.modifier(TABLE_MISES, id, champs);
      return ligne.supprime_le ? ligne : poser('mises', ligne);
    },

    // ——— la formation (base/024, src/lib/formation.js) ———
    async creerFormation(champs) {
      return poser('formations', await source.ajouter(TABLE_FORMATIONS, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierFormation(id, champs) {
      const ligne = await source.modifier(TABLE_FORMATIONS, id, champs);
      return ligne.supprime_le ? ligne : poser('formations', ligne);
    },

    // ——— le démarrage et ses trente premiers jours (base/025, src/lib/demarrage.js) ———
    async creerDemarrage(champs) {
      return poser('demarrages', await source.ajouter(TABLE_DEMARRAGES, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierDemarrage(id, champs) {
      const ligne = await source.modifier(TABLE_DEMARRAGES, id, champs);
      return ligne.supprime_le ? ligne : poser('demarrages', ligne);
    },

    // ——— le suivi mensuel (base/026, src/lib/suivi-mensuel.js) ———
    async creerSuiviMensuel(champs) {
      return poser('suivis', await source.ajouter(TABLE_SUIVIS, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierSuiviMensuel(id, champs) {
      const ligne = await source.modifier(TABLE_SUIVIS, id, champs);
      return ligne.supprime_le ? ligne : poser('suivis', ligne);
    },

    // ——— absences de l'équipe, sur le planning (base/022, src/lib/equipe.js) ———
    async creerAbsence(champs) {
      return poser('absences', await source.ajouter(TABLE_ABSENCES, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierAbsence(id, champs) {
      return poser('absences', await source.modifier(TABLE_ABSENCES, id, champs));
    },
    async supprimerAbsence(id) {
      await source.modifier(TABLE_ABSENCES, id, { supprime_le: maintenant() });
      oter('absences', id);
    },

    // ——— les tables des six lots du 06/12/2026 (TABLES_LOTS) : une seule porte, la clé de l'état dit la table ———
    async creerDansLot(cle, champs) {
      return poser(cle, await source.ajouter(tableDuLot(cle), { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierDansLot(cle, id, champs) {
      return poser(cle, await source.modifier(tableDuLot(cle), id, champs));
    },
    /** La corbeille, jamais un effacement ; depuis Claude, seulement après demander_suppression. */
    async retirerDansLot(cle, id) {
      await source.modifier(tableDuLot(cle), id, { supprime_le: maintenant() });
      oter(cle, id);
    },

    // ——— pièces : les fichiers d'un client, dans l'espace privé « audit-pieces » (voir src/lib/pieces.js, base/013) ———
    /** Range un fichier : la ligne d'abord (elle déclare le chemin, que la base vérifie), puis le fichier, puis « reçue ». */
    async ajouterPiece(clientId, fichier, { titre, fiche_id = null, sensible = false, origine = 'sur_place', note = null } = {}) {
      if (fichier.size > PLAFOND) throw new Error(`« ${fichier.name} » dépasse 50 Mo.`);
      const id = crypto.randomUUID();
      const ligne = poser('pieces', await source.ajouter(TABLES.pieces, {
        id, client_id: clientId, fiche_id: fiche_id || null, titre: (String(titre || '').trim() || titreDuFichier(fichier.name)).slice(0, 200),
        type: typeDuFichier(fichier.name, fichier.type), nom_fichier: fichier.name.slice(0, 200), chemin: cheminPiece(clientId, id, fichier.name),
        mime: fichier.type || null, taille: fichier.size, sensible: Boolean(sensible), origine, note: note || null, etat: 'envoi', auteur: auteur(), source: 'app',
      }));
      enAttente.set(id, fichier);
      // La ligne existe : si le fichier ne part pas, elle reste « échouée » dans la liste, prête à renvoyer.
      try {
        return await envoyerFichier(ligne);
      } catch (e) {
        return { ...(etat.pieces.find((p) => p.id === id) || ligne), erreur: e.message };
      }
    },
    /** Vrai si le fichier d'une pièce échouée est encore en mémoire : on peut le renvoyer sans le remettre. */
    peutRenvoyer: (id) => enAttente.has(id),
    async renvoyerPiece(id) {
      const ligne = etat.pieces.find((p) => p.id === id);
      if (!ligne) throw new Error('Pièce introuvable.');
      return envoyerFichier(ligne.etat === 'envoi' ? ligne : poser('pieces', await source.modifier(TABLES.pieces, id, { etat: 'envoi' })));
    },
    async modifierPiece(id, champs) {
      return poser('pieces', await source.modifier(TABLES.pieces, id, champs));
    },
    async supprimerPiece(id) {
      await source.modifier(TABLES.pieces, id, { supprime_le: maintenant() });
      enAttente.delete(id);
      oter('pieces', id);
    },
    /** Le fichier d'une pièce (un Blob), lu avec les droits du compte connecté. */
    lireFichierPiece: (piece) => source.lireFichier(piece.chemin),

    // ——— documents attendus : demandés au client au lancement, « reçu » quand la pièce arrive (src/lib/lancement.js, base/020) ———
    /** Ajoute des lignes « demandé » à la suite de celles qui existent : [{ quoi, detail, pole, sensible }]. */
    async ajouterAttendus(clientId, lignes) {
      const deja = etat.attendus.filter((a) => a.client_id === clientId);
      let ordre = deja.reduce((m, a) => Math.max(m, a.ordre || 0), 0);
      const faites = [];
      for (const l of lignes) {
        ordre += 1;
        faites.push(poser('attendus', await source.ajouter(TABLES.attendus, {
          client_id: clientId, quoi: String(l.quoi || '').trim().slice(0, 200), detail: l.detail ? String(l.detail).slice(0, 500) : null,
          pole: l.pole ? String(l.pole).slice(0, 80) : null, sensible: Boolean(l.sensible), ordre, auteur: auteur(), source: 'app',
        })));
      }
      return faites;
    },
    async modifierAttendu(id, champs) {
      return poser('attendus', await source.modifier(TABLES.attendus, id, champs));
    },
    /** « Reçu » (avec la pièce déposée, ou sans : reçu sur papier) ; recu = false le remet à « demandé ». */
    async noterAttenduRecu(id, recu, pieceId = null) {
      return poser('attendus', await source.modifier(TABLES.attendus, id, recu
        ? { recu_le: maintenant(), recu_par: auteur(), ...(pieceId ? { piece_id: pieceId } : {}) }
        : { recu_le: null, recu_par: null, piece_id: null }));
    },
    async supprimerAttendu(id) {
      await source.modifier(TABLES.attendus, id, { supprime_le: maintenant() });
      oter('attendus', id);
    },

    // ——— relances : préparées chaque matin par Claude, faites une à une par l'équipe (voir src/lib/relances.js) ———
    async creerRelance(champs) {
      return poser('relances', await source.ajouter(TABLES.relances, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierRelance(id, champs) {
      return poser('relances', await source.modifier(TABLES.relances, id, champs));
    },
    /**
     * « Fait » : la personne a envoyé le message (ou appelé, ou est passée). La relance entre dans le suivi de la fiche ;
     * l'action relancée est terminée si elle est toujours celle de la fiche ; la suite prévue devient la prochaine action,
     * sauf si quelqu'un en a posé une autre entre-temps.
     */
    async faireRelance(id) {
      const r = etat.relances.find((x) => x.id === id);
      if (!r || r.statut !== 'a_valider') return null;
      const fiche = client(r.client_id);
      const libre = !fiche?.prochaine_action || fiche.prochaine_action === r.action;
      await this.ajouterSuivi(r.client_id, { type: r.geste === 'appel' ? 'appel' : 'note', contenu: texteDuSuivi(r), relance: id });
      if (fiche?.prochaine_action && fiche.prochaine_action === r.action) await this.terminerProchaineAction(r.client_id, 'app', id);
      if (r.suite && libre) await this.ajouterSuivi(r.client_id, { type: 'action', contenu: r.suite, echeance: r.suite_le, relance: id });
      return poser('relances', await source.modifier(TABLES.relances, id, { statut: 'faite', faite_le: maintenant(), faite_par: auteur() }));
    },
    /** « Écarter » : on ne la fait pas. « Remettre » la rend de nouveau à faire. Rien n'est effacé. */
    async ecarterRelance(id, ecartee = true) {
      return poser('relances', await source.modifier(TABLES.relances, id, ecartee
        ? { statut: 'ecartee', ecartee_le: maintenant(), ecartee_par: auteur() }
        : { statut: 'a_valider', ecartee_le: null, ecartee_par: null }));
    },

    // ——— tâches d'équipe : décisions à trancher et tâches sans client (« À trancher en équipe » sur Aujourd'hui, base/012) ———
    async ajouterTache(champs) {
      return poser('taches', await source.ajouter(TABLES.taches, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierTache(id, champs) {
      return poser('taches', await source.modifier(TABLES.taches, id, champs));
    },
    /** « Tranché » : la décision prise, si elle est dite, reste avec la tâche. « Rouvrir » la remet à trancher. Rien n'est effacé. */
    async trancherTache(id, decision) {
      const champs = { fait_le: maintenant(), fait_par: auteur() };
      if (decision !== undefined) champs.decision = decision;
      return poser('taches', await source.modifier(TABLES.taches, id, champs));
    },
    async rouvrirTache(id) {
      return poser('taches', await source.modifier(TABLES.taches, id, { fait_le: null, fait_par: null }));
    },
    async supprimerTache(id) {
      await source.modifier(TABLES.taches, id, { supprime_le: maintenant() });
      oter('taches', id);
    },

    // ——— groupes : un groupe de sociétés et son schéma, case par case (voir src/lib/groupes.js) ———
    async creerGroupe(champs) {
      return poser('groupes', await source.ajouter(TABLES.groupes, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierGroupe(id, champs) {
      return poser('groupes', await source.modifier(TABLES.groupes, id, champs));
    },
    /** Le groupe part à la corbeille ; ses cases restent en base et ne s'affichent plus sans lui. */
    async supprimerGroupe(id) {
      await source.modifier(TABLES.groupes, id, { supprime_le: maintenant() });
      oter('groupes', id);
    },
    async creerSociete(champs) {
      return poser('societes', await source.ajouter(TABLES.societes, { auteur: auteur(), source: 'app', ...champs }));
    },
    async modifierSociete(id, champs) {
      return poser('societes', await source.modifier(TABLES.societes, id, champs));
    },
    /** Une case retirée du schéma : ses cases filles remontent sous le groupe (src/lib/groupes.js). */
    async supprimerSociete(id) {
      await source.modifier(TABLES.societes, id, { supprime_le: maintenant() });
      oter('societes', id);
    },
  };
}

const Contexte = createContext(null);
export const FournisseurDepot = Contexte.Provider;
export const useDepot = () => useContext(Contexte);
/** L'état courant du dépôt ; l'écran se redessine quand il change. */
export function useEtat() {
  const depot = useDepot();
  return useSyncExternalStore(depot.abonner, depot.lire);
}

// ——— lectures partagées par les écrans ———
/** Un rendez-vous de l'agenda de la personne connectée (le sien, ou un où elle est attendue). */
export const estDansMonAgenda = (rdv, membre) => rdv.associe === membre?.nom || (membre?.nom === 'Teo' && rdv.avec_teo);
export const parDebut = (a, b) => new Date(a.debut) - new Date(b.debut);
