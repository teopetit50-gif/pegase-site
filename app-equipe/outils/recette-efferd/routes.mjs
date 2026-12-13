// Les 56 routes de la recette de la refonte efferd (12/12/2026) : les écrans montés par la coquille, la fiche d'un
// client de l'instantané de recette (« Maison Test », étape 11) et ses 14 onglets, une deuxième fiche (« Négoce
// Fictif », client signé) et les 15 pages d'étape du parcours.
export const FICHE = 'clients/77777777-7777-4777-8777-777777777777';
export const ONGLETS = ['suivi', 'rendez-vous', 'audit', 'compte-rendu', 'reponses', 'proposition', 'sur-site', 'pieces', 'transcription', 'restitution', 'mise-en-place', 'formation', 'demarrage', 'suivi-mensuel'];
export const ETAPES = ['mise-en-relation', 'r1', 'compte-rendu', 'r2', 'proposition', 'signature', 'lancement', 'audit-sur-site', 'synthese', 'restitution', 'mise-en-place', 'formation', 'demarrage', 'jalon-direction', 'suivi-mensuel'];
// Les 30 sous-vues des onglets (« &poste=… », menu de la fiche) : synthèse de l'audit, réunion et support de la
// restitution, postes de la mise en place, de la formation, du démarrage et du suivi mensuel. Une seconde passe les
// parcourt avec SOUS_VUES=1, sur les mêmes contrôles, avec six variantes d'adresse (36 routes).
export const POSTES = {
  pieces: ['a-recevoir'],
  'sur-site': ['avant', 'problemes', 'mission', 'mise-en-commun', 'circuits', 'reponses-audit', 'plan', 'document'],
  restitution: ['reunion', 'support'],
  'mise-en-place': ['tableau', 'donnees', 'agents', 'recette', 'semaine'],
  formation: ['qui', 'seances', 'sait-faire', 'fiches', 'pret'],
  demarrage: ['bascule', 'agents', 'journal', 'trente-jours'],
  'suivi-mensuel': ['mois', 'sante', 'historique', 'ameliorations', 'jalon'],
};
// Les variantes d'adresse de l'inventaire qui s'affichent avec l'instantané : la vue « clients » d'une étape (toutes,
// en cours, faites), l'historique du suivi, la fiche ouverte depuis une étape, la fiche d'audit d'une version.
export const VARIANTES = ['etapes/r1?vue=clients', 'etapes/r1?vue=clients&etat=encours', 'etapes/mise-en-place?vue=clients&etat=fait',
  `${FICHE}?onglet=suivi&vue=historique`, `${FICHE}?etape=r2`, `${FICHE}?onglet=audit&etape=r1`];
export const SOUS_VUES = [...Object.entries(POSTES).flatMap(([o, ps]) => ps.map((p) => `${FICHE}?onglet=${o}&poste=${p}`)), ...VARIANTES];
const BASE = ['', 'clients', 'groupes', 'mail', 'whatsapp', 'relances', 'activite', 'audits', 'equipe', 'equipe/planning', 'equipe/membres',
  'socle', 'socle?vue=revue', 'chiffres', 'chiffres?vue=couts', 'terrain', 'terrain/choisir', 'terrain/signer', 'terrain/resultats',
  'terrain/ventes-suivantes', 'reglages', 'reglages/skills', 'documents', 'agenda', 'agenda?vue=jour', FICHE, 'clients/88888888-8888-4888-8888-888888888888',
  ...ONGLETS.map((o) => `${FICHE}?onglet=${o}`), ...ETAPES.map((e) => `etapes/${e}`)];
// Les pages de détail que l'instantané laisse vides (12/12/2026) : un groupe et ses deux onglets, un renfort, un document
// d'Omega et une de ses parties, un skill, la boîte mail et WhatsApp reliés, l'agenda avec Google. Elles se chargent
// avec PLUS=1 sur un instantané enrichi de données fictives (identifiants ci-dessous, « Groupe Exemple »…).
const GROUPE = 'groupes/aaaaaaaa-0000-4000-8000-000000000001';
export const PLUS = [GROUPE, `${GROUPE}?onglet=schema`, `${GROUPE}?onglet=societes`, 'equipe/renforts/aaaaaaaa-0000-4000-8000-000000000010',
  'documents/document-exemple', 'documents/document-exemple?partie=1', 'reglages/skills/livrer', 'mail', 'mail/filrecette1',
  'mail?boite=nonlus', 'mail?boite=envoyes', 'whatsapp', 'agenda', 'agenda?vue=jour', 'groupes', 'equipe', 'documents'];
export const ROUTES = process.env.SOUS_VUES === '1' ? SOUS_VUES : process.env.PLUS === '1' ? PLUS : BASE;
