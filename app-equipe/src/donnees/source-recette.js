// Source de recette : une copie des données en mémoire, pour vérifier les écrans sans compte.
// Elle n'existe que dans le bundle de recette (node build.mjs --recette …) ; rien n'est écrit en base.
const VALEURS_PAR_DEFAUT = {
  equipe_clients: { statut: 'nouveau' },
  equipe_suivi: { source: 'app' },
  equipe_rendez_vous: { type: 'rdv', avec_teo: true, fait: false, source: 'app' },
  equipe_documents: {},
  equipe_audits: { reponses: {}, source: 'app' },
  equipe_comptes_rendus: { plan: [], controle: {}, source: 'app' },
  equipe_propositions: { source: 'app' },
  equipe_reponses: { choix: {}, source: 'app' },
  equipe_relances: { statut: 'a_valider', source: 'app' },
  equipe_fiches_poste: { statut: 'a_voir', contenu: {}, source: 'app' },
  equipe_taches: { genre: 'decision', source: 'app' },
  equipe_groupes: { source: 'app' },
  equipe_groupe_societes: { genre: 'societe', rang: 0, source: 'app' },
  equipe_pieces: { type: 'document', sensible: false, origine: 'sur_place', etat: 'envoi', source: 'app' },
  equipe_acces: { sensible: false },
  equipe_transcriptions: { source: 'fathom', via: 'app' },
  equipe_missions_audit: { jours: 2, auditeurs: [], etapes: {}, programme: [], source: 'app' },
  equipe_renforts: { niveau: 'nouveau', statut: 'piste', source: 'app' },
  equipe_syntheses_audit: { problemes: [], a_redemander: [], circuits: [], lots: [], volumes: [], choix: {}, recus: {}, source: 'app' },
  equipe_pieces_attendues: { sensible: false, ordre: 0, source: 'app' },
  equipe_mises_en_place: { lots: {}, donnees: [], agents: [], scenarios: [], pv: {}, journal: [], points: [], facture_electronique: {}, retour: {}, source: 'app' },
  // réservés le 06/12 pour les trois chantiers en cours : chacun complète sa ligne
  equipe_formations: { personnes: [], seances: [], fiches: [], pret: {}, planning: {}, source: 'app' },
  equipe_demarrages: { go: {}, controles: [], agents: [], journal: [], points: [], utilisateurs: [], cloture: {}, mails: {}, fin: {}, source: 'app' },
  equipe_suivis_mensuels: { mois: [], ameliorations: [], demandes: [], incidents: [], interlocuteur: {}, source: 'app' },
};

/** L'empreinte SHA-256 d'un texte, comme la base la calcule pour une transcription (colonne générée). */
async function empreinte(texte) {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
  return Array.from(new Uint8Array(octets), (o) => o.toString(16).padStart(2, '0')).join('');
}

export function creerSourceRecette() {
  const base = structuredClone(window.__INSTANTANE__ || {});
  const table = (nom) => (base[nom] ||= []);
  // Les fichiers des pièces, en mémoire. window.__recetteEchecEnvoi = true fait échouer le prochain envoi.
  const fichiers = new Map();
  return {
    mode: 'recette',
    async session() {
      return { id: 'recette', email: 'recette' };
    },
    surSession() {
      return () => {};
    },
    async connexion() {},
    async demanderLien() {},
    async validerLien() {},
    async retourLien() {
      return false;
    },
    async deconnexion() {},
    async membre() {
      return table('equipe_membres')[0] || null;
    },
    async lire(nom) {
      return structuredClone(table(nom).filter((ligne) => !ligne.supprime_le));
    },
    async ajouter(nom, ligne) {
      const maintenant = new Date().toISOString();
      const complete = { id: crypto.randomUUID(), cree_le: maintenant, maj_le: maintenant, supprime_le: null, ...VALEURS_PAR_DEFAUT[nom], ...ligne };
      if (nom === 'equipe_suivi' && !complete.date_le) complete.date_le = maintenant;
      if (nom === 'equipe_transcriptions') {
        if (complete.rdv_id && table(nom).some((l) => l.rdv_id === complete.rdv_id && !l.supprime_le)) throw new Error('duplicate key value violates unique constraint "equipe_transcriptions_un_par_rdv"');
        complete.empreinte = await empreinte(complete.texte);
      }
      table(nom).push(complete);
      return structuredClone(complete);
    },
    async modifier(nom, id, champs) {
      const ligne = table(nom).find((l) => l.id === id);
      if (!ligne) throw new Error('Ligne introuvable');
      // Comme le déclencheur de base/014 : le texte d'une transcription ne se réécrit pas.
      if (nom === 'equipe_transcriptions' && ['texte', 'client_id', 'cree_le'].some((c) => c in champs && champs[c] !== ligne[c])) {
        throw new Error('Une transcription ne se réécrit pas : mettez-la à la corbeille et rangez la bonne.');
      }
      // Comme le déclencheur de base/015 : le mail de suivi parti ne se modifie plus.
      if (nom === 'equipe_comptes_rendus' && ligne.mail_envoye_le) {
        const figes = ['mail_envoye_le', 'mail_texte', 'mail_objet', 'mail_a', 'mail_envoye_par', 'mail_via'];
        if (figes.some((c) => c in champs && champs[c] !== ligne[c]) || (ligne.mail_fil && 'mail_fil' in champs && champs.mail_fil !== ligne.mail_fil)) {
          throw new Error(`Le mail de suivi de ce compte rendu est parti le ${ligne.mail_envoye_le} : son texte ne se modifie plus.`);
        }
      }
      // Comme le déclencheur de base/018 : le jeton et le sel ne viennent que de la base ; une page ne se met en ligne que validée.
      if (nom === 'equipe_propositions') {
        const { page_jeton, page_sel, ...reste } = champs; // eslint-disable-line no-unused-vars
        champs = reste;
        const page = 'page_en_ligne' in champs ? champs.page_en_ligne : ligne.page_en_ligne;
        const validee = 'validee_le' in champs ? champs.validee_le : ligne.validee_le;
        if (page && page !== ligne.page_en_ligne && !validee) throw new Error('La proposition doit être validée par Teo avant que sa page soit mise en ligne.');
        if (page && !ligne.page_jeton) {
          const tirer = () => crypto.randomUUID().replace(/-/g, '');
          Object.assign(champs, { page_jeton: tirer(), page_sel: tirer() });
        }
      }
      Object.assign(ligne, champs, { maj_le: new Date().toISOString() });
      if (nom === 'equipe_comptes_rendus' && 'mail_texte' in champs) ligne.mail_empreinte = ligne.mail_texte ? await empreinte(ligne.mail_texte) : null;
      return structuredClone(ligne);
    },
    async envoyerFichier(chemin, fichier) {
      if (window.__recetteEchecEnvoi) {
        window.__recetteEchecEnvoi = false;
        throw new Error('Envoi refusé (recette)');
      }
      fichiers.set(chemin, fichier);
    },
    async lireFichier(chemin) {
      if (!fichiers.has(chemin)) throw new Error('Object not found');
      return fichiers.get(chemin);
    },
  };
}
