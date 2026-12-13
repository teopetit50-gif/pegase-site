import fs from 'node:fs';
globalThis.window = globalThis; globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.document = { addEventListener() {}, removeEventListener() {}, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), body: { appendChild() {} }, head: { appendChild() {} }, documentElement: { style: {}, dataset: {} }, querySelector: () => null, visibilityState: 'visible' };
globalThis.history = { state: null, replaceState(s) { this.state = s; }, pushState(s) { this.state = s; } };
globalThis.location = { hash: '#/', href: 'http://x/#/', search: '' };
globalThis.addEventListener = () => {}; globalThis.removeEventListener = () => {};
globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.sessionStorage = globalThis.localStorage;
const { installerPont } = await import('./pont-test.mjs');
const d = JSON.parse(fs.readFileSync(new URL('./instantane-mep.json', import.meta.url)));
const etat = { phase: 'pret', membre: { nom: 'Teo' }, clients: d.equipe_clients, rdv: d.equipe_rendez_vous, audits: d.equipe_audits, transcriptions: d.equipe_transcriptions,
  comptesRendus: d.equipe_comptes_rendus, reponses: d.equipe_reponses, fichesPoste: d.equipe_fiches_poste, missions: d.equipe_missions_audit, renforts: [], syntheses: d.equipe_syntheses_audit,
  mises: [], propositions: [], attendus: [], groupes: [], pieces: [], suivis: [], taches: [], relances: [] };
const depot = {
  lire: () => etat,
  async creerMiseEnPlace(c) { const l = { id: 'mep-1', cree_le: new Date().toISOString(), ...c }; etat.mises = [l]; return l; },
  async modifierMiseEnPlace(id, c) { const l = { ...etat.mises.find((m) => m.id === id), ...c }; etat.mises = [l]; return l; },
};
installerPont(depot);
const x = async (a, p) => JSON.parse(await window.omegaPont.executer(a, p));
const K = '77777777-7777-4777-8777-777777777777';
console.log('1', await x('lire_mise_en_place', { client_id: K }));
console.log('2', await x('ranger_mise_en_place', { client_id: K, journal: [{ type: 'risque', texte: 'Export du stock pas encore reçu', qui: 'Camille Test' }], agents: [{ nom: "L'agent des factures fournisseurs", lot: 1, cas: ['Facture avec bon de commande', 'Facture sans commande'] }] }));
console.log('3 refus décision', await x('ranger_mise_en_place', { client_id: K, journal: [{ type: 'decision', texte: 'x' }] }));
console.log('4 refus montant', await x('ranger_mise_en_place', { client_id: K, journal: [{ type: 'demande', texte: 'Un export compta', montant: 500 }] }));
console.log('5 refus lot', await x('ranger_mise_en_place', { client_id: K, scenarios: [{ lot: 9, titre: 'x' }] }));
console.log('6', await x('ranger_mise_en_place', { client_id: K, donnees: [{ quoi: 'Les clients', qui: 'Camille Test' }, { quoi: 'Les contrats de maintenance', fichier: 'Liste des contrats en cours' }], scenarios: [{ lot: 1, titre: 'Une facture fournisseur sans commande', etapes: 'Réception · compta → Contrôle · Camille', attendu: 'La facture attend la validation de Camille' }] }));
const l = await x('lire_mise_en_place', { client_id: K });
console.log('7', JSON.stringify({ prochaine: l.prochaine_etape, lots: l.lots, donnees: l.donnees.slice(0, 1).concat(l.donnees.slice(-1)), agents: l.agents, recette: l.recette.map((r) => ({ lot: r.lot, n: r.scenarios.length, dernier: r.scenarios.slice(-1) })), journal: l.journal, attentes: l.ce_qu_on_attend_du_client, point: l.point_de_la_semaine }, null, 1));
