// L'aperçu d'un client, relu le 11/12/2026 (Teo : « il y a plein de trucs et on s'y retrouve pas assez… je veux pouvoir
// voir vraiment tous les axes d'amélioration, tout ce qu'on avait dit »). La page montre d'abord trois choses, dans
// cet ordre : où on en est, ses problèmes chiffrés, ce qui s'est dit à chaque rendez-vous. Ce fichier les lit dans ce
// que l'équipe a déjà rangé (compte rendu, réponses, synthèse de l'audit, transcriptions) ; il n'écrit rien et
// n'invente rien : ce qui n'est pas rangé reste vide.
import { lireFiche, sansGras } from './audit.js';
import { compteRenduDuRdv, plat } from './compte-rendu.js';
import { choixDe, retenue, tableauDesProblemes } from './reponses.js';
import { chiffrage, eurosLisibles, heuresLisibles, lireSynthese, retenueDe, syntheseDuClient } from './synthese-audit.js';

const vivants = (liste) => (liste || []).filter((x) => x && !x.supprime_le);
const duPlusRecent = (a, b) => new Date(b.cree_le || 0) - new Date(a.cree_le || 0);
/** « non chiffré », « à chiffrer », un tiret : la case ne porte pas de chiffre. */
const sansChiffre = (texte) => !texte || /non chiffr|a chiffrer|^[-–—…\s]*$/.test(plat(texte));

/**
 * Les problèmes du client, du plus coûteux au moins coûteux, avec la réponse retenue pour chacun.
 * Après l'audit sur site, ce sont les problèmes de la synthèse (un code par problème, des heures par mois) ; avant,
 * ceux du compte rendu du R1 (P1, P2…), complétés par le jeu de réponses de la R2.
 * Rend { source: 'audit' | 'r1' | null, lignes, chiffres, retenues, total, requete, requeteReponses }.
 * Une ligne : { cle, numero, titre, ou, cout, par_an, sorte, reponse, construit }.
 */
export function problemesDuClient(client, dossier = {}) {
  const synthese = lireSynthese(syntheseDuClient(dossier.syntheses, client.id));
  if (synthese?.problemes.length) {
    const ch = chiffrage(synthese);
    const lignes = [...ch.lignes]
      .sort((a, b) => (b.heures ?? -1) - (a.heures ?? -1))
      .map((p) => ({
        cle: p.code,
        numero: p.code,
        titre: p.titre,
        ou: p.pole || null,
        cout: p.heures != null ? `${heuresLisibles(p.heures)} par mois` : null,
        par_an: p.euros != null ? eurosLisibles(p.euros) : p.heures != null ? heuresLisibles(p.heures * 12) : null,
        sorte: null,
        reponse: retenueDe(synthese, p.code)?.titre || null,
        construit: false,
      }));
    return {
      source: 'audit',
      lignes,
      chiffres: lignes.filter((l) => l.cout).length,
      retenues: lignes.filter((l) => l.reponse).length,
      total: ch.total ? `${heuresLisibles(ch.total)} par mois${ch.euros != null ? `, soit ${eurosLisibles(ch.euros)} par an` : ''}` : null,
      requete: 'onglet=sur-site&poste=problemes',
      requeteReponses: null,
    };
  }
  const jeux = vivants(dossier.reponses).sort(duPlusRecent);
  for (const cr of vivants(dossier.comptesRendus).sort(duPlusRecent)) {
    const tableau = tableauDesProblemes(cr.contenu || '');
    if (!tableau.problemes.length) continue;
    const jeu = jeux.find((j) => j.compte_rendu_id === cr.id) || jeux[0] || null;
    const lignes = tableau.problemes.map((p) => {
      const duJeu = (jeu?.problemes || []).find((x) => x.numero === p.numero);
      const r = duJeu && Array.isArray(duJeu.reponses) ? retenue(duJeu, jeu.choix) : null;
      return {
        cle: p.numero,
        numero: p.numero,
        titre: p.probleme,
        ou: null,
        cout: sansChiffre(p.cout) ? null : p.cout,
        par_an: sansChiffre(p.par_an) ? null : p.par_an,
        sorte: p.patron || duJeu?.patron || null,
        reponse: r?.titre || null,
        construit: Boolean(r) && choixDe(jeu.choix, p.numero).construit === true,
      };
    });
    return {
      source: 'r1',
      lignes,
      // Chiffré : la case porte un nombre, comme pour « confirmé par lui » (« encours non donné » n'en est pas un).
      chiffres: lignes.filter((l) => /\d/.test(l.cout || '')).length,
      retenues: lignes.filter((l) => l.reponse).length,
      total: null,
      requete: `onglet=compte-rendu&cr=${cr.id}`,
      requeteReponses: jeu ? `onglet=reponses&rep=${jeu.id}` : null,
    };
  }
  return { source: null, lignes: [], chiffres: 0, retenues: 0, total: null, requete: null, requeteReponses: null };
}

/** Les points d'une carte du compte rendu (« L'essentiel », « La suite »…), sans gras ni repère de temps. */
function pointsDeCarte(cartes, motif, max) {
  const carte = cartes.find((c) => motif.test(plat(c.titre)));
  if (!carte) return [];
  return carte.elements
    .filter((e) => (e.type === 'info' || e.type === 'citation') && String(e.texte || '').trim())
    .map((e) => sansGras(e.texte).replace(/\s*\[\d{1,2}:\d{2}(:\d{2})?\]\s*$/, '').trim())
    .filter(Boolean)
    .slice(0, max);
}

/**
 * Ce qui s'est dit : une entrée par rendez-vous passé, du plus récent au plus ancien, avec ce que son compte rendu
 * en a retenu (l'essentiel, ses mots, la suite) et sa transcription quand elle est rangée. Un compte rendu rangé sans
 * rendez-vous dans l'app a sa propre entrée. Les rappels (« recontact ») ne sont pas des rendez-vous.
 * Une entrée : { cle, quand, titre, lieu, rdv, cr, verdict, essentiel, mots, suite, transcription, audit }.
 */
export function ceQuiSestDit(client, dossier = {}, transcriptions = [], maintenant = new Date()) {
  const crs = vivants(dossier.comptesRendus);
  const audits = vivants(dossier.audits);
  const trs = vivants(transcriptions).filter((t) => t.client_id === client.id);
  const pris = new Set();
  const lire = (cr) => {
    const cartes = cr?.contenu ? lireFiche(cr.contenu, { lecture: true }) : [];
    return {
      // « Verdict : tiède. » seul répète la pastille de la carte : la ligne ne reste que si elle en dit plus.
      essentiel: pointsDeCarte(cartes, /essentiel/, 6).filter((l) => !/^verdict\s*:\s*(chaud|tiede|froid)e?\.?$/.test(plat(l))).slice(0, 5),
      mots: pointsDeCarte(cartes, /ce qu'(il|elle|ils) (a|ont) dit/, 2),
      suite: pointsDeCarte(cartes, /^la suite/, 3),
    };
  };
  const entrees = (dossier.rdv || [])
    .filter((r) => !r.supprime_le && !r.annule_le && r.type !== 'recontact' && new Date(r.debut) <= maintenant)
    .sort((a, b) => new Date(b.debut) - new Date(a.debut))
    .map((r) => {
      const audit = audits.find((a) => a.rdv_id === r.id) || null;
      const cr = compteRenduDuRdv(crs.filter((c) => !pris.has(c.id)), r, audit);
      if (cr) pris.add(cr.id);
      return {
        cle: r.id,
        quand: r.debut,
        titre: r.titre || 'Rendez-vous',
        lieu: r.lieu || null,
        rdv: r,
        cr,
        verdict: cr?.verdict || null,
        ...lire(cr),
        transcription: trs.find((t) => t.rdv_id === r.id) || null,
        audit,
      };
    });
  for (const cr of crs.filter((c) => !pris.has(c.id))) {
    entrees.push({
      cle: cr.id,
      quand: cr.quand || cr.cree_le,
      titre: cr.titre || 'Compte rendu',
      lieu: null,
      rdv: null,
      cr,
      verdict: cr.verdict || null,
      ...lire(cr),
      transcription: null,
      audit: null,
    });
  }
  return entrees.sort((a, b) => new Date(b.quand || 0) - new Date(a.quand || 0));
}
