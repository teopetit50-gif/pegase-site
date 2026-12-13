// Instantané neutre pour la recette de la mise en place : celui de la restitution, plus la fiche RESTITUTION de
// « Maison Test » tenue et le plan validé par écrit il y a trois jours (un nom chez lui pour le lot 1). Pas de mise en
// place : la recette la prépare d'un clic. Aucune donnée réelle.
import { readFileSync, writeFileSync } from 'node:fs';
const base = process.argv[2];
const R = await import(base + '/src/lib/restitution.js');
const A = await import(base + '/src/lib/audit.js');
const ici = new URL('.', import.meta.url).pathname;
const d = JSON.parse(readFileSync(ici + 'instantane-restitution.json', 'utf8'));
const ilya = (h) => new Date(Date.now() - h * 3600e3).toISOString();
const id = '77777777-7777-4777-8777-777777777777';
const reponses = {
  'c2.q1': 'ok',
  [R.CLE_RST.lot(1)]: { qui_client: 'Camille Test' },
  [R.CLE_RST.decision]: { reponse: 'oui', remarques: 'Partant pour le lot 1' },
  [R.CLE_RST.recap]: { envoye_le: ilya(80), par: 'Personne Test', objet: 'Récapitulatif' },
  [R.CLE_RST.validation]: { le: ilya(72), par: 'Personne Test' },
};
d.equipe_audits.push({ id: '77777777-0004-4777-8777-777777777777', client_id: id, version: A.RESTITUTION || 'RESTITUTION', contenu: R.TRAME_RESTITUTION, reponses, cree_le: ilya(120), auteur: 'Personne Test', source: 'app' });
writeFileSync(ici + 'instantane-mep.json', JSON.stringify(d, null, 1));
console.log('ok, version', A.RESTITUTION);
