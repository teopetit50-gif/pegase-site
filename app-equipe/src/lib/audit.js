// La fiche d'audit : un texte simple, écrit avant le rendez-vous, que l'app transforme en fiche à remplir.
//
// Ce que le texte veut dire (les mêmes règles que la skill /fiche-audit, qui l'écrit) :
//   « ## Titre »                      une carte ; son titre contient « commande tout », « vigilance » ou « essentiel » : carte à lire
//   « ## Notes du rendez-vous »       chaque point devient un champ
//   « ### Sous-titre (5 min) »        un sous-titre, la parenthèse finale devient l'étiquette de durée
//   « ### Mémo… », « ### Hypothèses… », « ### Ce qu'on pourra proposer… », « ### La preuve… »   un bloc replié
//   « - un point »                    une case à cocher
//   « 1. **« Une question ? »** aide » une question, avec son champ de réponse (le « ? » est dans le gras)
//   « - Un libellé : »                un champ à remplir
//   « > une phrase »                  ce qu'on dit mot pour mot
//   « | a | b | »                     un tableau figé
// Après la liste qui suit un sous-titre « Phase 2 », la fiche ajoute les six motivations à cocher (ACHATS).
//
// Les clés des réponses (c3.q2, c5.f1, c2.achat4, c4.notes) tiennent au rang des cartes et des points :
// le texte d'une fiche déjà remplie ne se réécrit pas, ses réponses se détacheraient de leurs questions.

const POINT = /^\s*(?:[-*]|\d+\.)\s+/;
const QUESTION = /^(\*\*[^*]*\?[^*]*\*\*)\s*(.*)$/;
const BLOC_REPLIE = /hypothese|ce qu.on pourra proposer|la preuve|memo/;

/** Ce qu'un dirigeant achète vraiment : les six motivations à cocher pendant la phase 2. */
export const ACHATS = [
  ['Moins de pression de l’extérieur', 'fournisseurs, clients, partenaires qui ne relancent plus'],
  ['De la marge récupérée', 'ce qui passe à travers aujourd’hui'],
  ['Des heures rendues à quelqu’un de précis', 'un prénom, pas « l’équipe »'],
  ['Sa crédibilité', 'auprès de ses associés, de son siège, de ses clients'],
  ['Sa propre charge mentale', 'les soirées, les fins de mois'],
  ['La réputation côté clients', 'délais tenus, réponses rapides, avis'],
];

/**
 * Trois sortes de fiches (colonne version) : R1 (premier rendez-vous, la valeur par défaut), R2, et LANCEMENT, la visio
 * de lancement avant l'audit sur site (src/lib/lancement.js, 05/12/2026). Une fiche qui n'est ni R2 ni LANCEMENT est une R1.
 */
export const LANCEMENT = 'LANCEMENT';
export const estFicheR2 = (a) => a?.version === 'R2';
export const estFicheLancement = (a) => a?.version === LANCEMENT;
export const RESTITUTION = 'RESTITUTION';
export const estFicheRestitution = (a) => a?.version === RESTITUTION;
export const estFicheR1 = (a) => Boolean(a) && !estFicheR2(a) && !estFicheLancement(a) && !estFicheRestitution(a);
/** Le nom court d'une version, pour les écrans. */
export const nomVersion = (v) => (v === LANCEMENT ? 'Lancement' : v === RESTITUTION ? 'Restitution' : v || 'R1');

const sansAccents = (texte) => texte.replace(/’/g, "'").normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
export const sansGras = (texte) => String(texte).replace(/\*\*/g, '');

/** Coupe le texte aux « ## » : [{ titre, lignes }]. Ce qui précède la première carte est ignoré. */
function decouper(texte) {
  const cartes = [];
  let courante = null;
  for (const ligne of String(texte || '').replace(/\r\n/g, '\n').split('\n')) {
    const m = ligne.match(/^##\s+(.+)$/);
    if (m) {
      courante = { titre: m[1].trim(), lignes: [] };
      cartes.push(courante);
    } else if (courante) {
      courante.lignes.push(ligne);
    }
  }
  return cartes;
}

/** Les blocs d'une carte, dans l'ordre : sous-titre, tableau, citation, liste, paragraphe. */
function blocs(lignes) {
  const sortie = [];
  let i = 0;
  while (i < lignes.length) {
    const l = lignes[i];
    if (!l.trim() || /^-{3,}\s*$/.test(l)) {
      i += 1;
    } else if (/^###\s+/.test(l)) {
      sortie.push({ type: 'h3', texte: l.replace(/^###\s+/, '').trim() });
      i += 1;
    } else if (/^\s*\|/.test(l)) {
      const rangees = [];
      while (i < lignes.length && /^\s*\|/.test(lignes[i])) {
        if (!/^\s*\|[\s:|-]+\|\s*$/.test(lignes[i])) rangees.push(lignes[i].trim().replace(/^\|+|\|+$/g, '').split('|').map((c) => c.trim()));
        i += 1;
      }
      sortie.push({ type: 'tableau', lignes: rangees });
    } else if (/^\s*>/.test(l)) {
      const t = [];
      while (i < lignes.length && /^\s*>/.test(lignes[i])) {
        t.push(lignes[i].replace(/^\s*>\s?/, ''));
        i += 1;
      }
      sortie.push({ type: 'citation', texte: t.join(' ') });
    } else if (POINT.test(l)) {
      const points = [];
      while (i < lignes.length && (POINT.test(lignes[i]) || (/^\s{2,}\S/.test(lignes[i]) && points.length))) {
        const x = lignes[i];
        if (POINT.test(x)) {
          const point = x.replace(POINT, '').trim();
          // Un point en retrait rejoint celui du dessus.
          if (x.length - x.trimStart().length >= 2 && points.length) points[points.length - 1] += ' — ' + point;
          else points.push(point);
        } else {
          points[points.length - 1] += ' ' + x.trim();
        }
        i += 1;
      }
      sortie.push({ type: 'liste', points });
    } else {
      const t = [];
      while (i < lignes.length && lignes[i].trim() && !/^(###\s|\s*\||\s*>|-{3,}\s*$)/.test(lignes[i]) && !POINT.test(lignes[i])) {
        t.push(lignes[i].trim());
        i += 1;
      }
      sortie.push({ type: 'p', texte: t.join(' ') });
    }
  }
  return sortie;
}

/** Le titre du sommaire : ce qui précède le tiret long, coupé s'il est long. */
function court(titre) {
  const t = titre.split(/\s+[—–]\s+/)[0];
  return t.length <= 34 ? t : t.slice(0, 33).trimEnd() + '…';
}

/**
 * Le texte de la fiche devient une liste de cartes : { id, titre, court, lecture, elements }.
 * Un élément est p, citation, h3, info, question, case, champ, memo (avec son contenu), tableau ou dore.
 * Avec { lecture: true }, tout se lit et rien ne se remplit : c'est ainsi qu'un compte rendu est affiché
 * (src/ecrans/CompteRendu.jsx). « mail » marque la carte du mail de suivi, « brut » garde son texte tel quel.
 */
export function lireFiche(texte, { lecture: toutLire = false } = {}) {
  return decouper(texte).map(({ titre, lignes }, index) => {
    const rang = index + 1;
    const id = `c${rang}`;
    const t = sansAccents(titre);
    // « Le déroulé de la réunion » (fiche de la restitution, 06/12/2026) se lit : la réunion se note dans sa salle.
    const lecture = toutLire || /commande tout|vigilance|essentiel|deroule de la reunion/.test(t);
    const notes = !toutLire && /notes du rendez-vous|^notes/.test(t);
    const elements = [];
    let memo = null;
    let nq = 0;
    let nk = 0;
    let nf = 0;
    const liste = blocs(lignes);
    liste.forEach((b, bi) => {
      const cible = memo ? memo.contenu : elements;
      if (b.type === 'h3') {
        memo = null;
        if (BLOC_REPLIE.test(sansAccents(b.texte))) {
          memo = { type: 'memo', titre: b.texte, contenu: [] };
          elements.push(memo);
          return;
        }
        const m = b.texte.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
        elements.push({ type: 'h3', texte: m ? m[1] : b.texte, tag: m ? m[2] : null });
      } else if (b.type === 'liste') {
        for (const p of b.points) {
          if (lecture || memo) {
            cible.push({ type: 'info', texte: p });
          } else if (notes || /:\s*$/.test(p)) {
            nf += 1;
            cible.push({ type: 'champ', id: `${id}.f${nf}`, texte: p.replace(/\s*:\s*$/, '') });
          } else {
            const m = p.match(QUESTION);
            if (m) {
              nq += 1;
              cible.push({ type: 'question', id: `${id}.q${nq}`, num: `${rang}.${nq}`, texte: m[1], aide: m[2].trim() || null });
            } else {
              nk += 1;
              cible.push({ type: 'case', id: `${id}.k${nk}`, texte: p });
            }
          }
        }
        const avant = liste.slice(0, bi).reverse().find((x) => x.type === 'h3');
        if (avant && sansAccents(avant.texte).includes('phase 2') && !memo && !toutLire) elements.push({ type: 'dore' });
      } else {
        cible.push(b);
      }
    });
    return { id, titre, court: court(titre), lecture, elements, mail: /^mail\b/.test(t), brut: lignes.join('\n').trim() };
  });
}

/** Tous les éléments d'une carte, ceux des blocs repliés compris. */
function aPlat(elements) {
  return elements.flatMap((e) => (e.type === 'memo' ? aPlat(e.contenu) : [e]));
}
const rempli = (valeur) => typeof valeur === 'string' && valeur.trim() !== '';

/**
 * La suite d'une ligne « - **Libellé** : suite » dans la première carte dont le titre correspond, ou '' si la carte ou
 * la ligne n'y est pas : un texte rangé avant que la ligne existe n'a rien à montrer, ce n'est pas une erreur.
 * Les motifs se testent sur le titre et le libellé sans accents ni majuscules. Une suite restée entre crochets
 * (le gabarit, jamais rempli) compte pour rien. Les points en retrait sont déjà joints par « — ».
 */
export function ligneDeCarte(texte, motifCarte, motifLibelle) {
  const points = (elements) => elements.flatMap((e) => (e.type === 'memo' ? points(e.contenu) : e.type === 'info' ? [e.texte] : []));
  for (const carte of lireFiche(texte || '', { lecture: true })) {
    if (!motifCarte.test(sansAccents(carte.titre))) continue;
    for (const point of points(carte.elements)) {
      const m = /^([^:]{1,90}?)\s*:\s*([\s\S]*)$/.exec(sansGras(point));
      if (!m || !motifLibelle.test(sansAccents(m[1]).trim())) continue;
      const suite = m[2].replace(/^—\s*/, '').trim();
      return /^\[[^\]]*\]\.?$/.test(suite) ? '' : suite;
    }
  }
  return '';
}

/** Où en est la fiche : les questions répondues sur le total, carte par carte. */
export function avancement(cartes, reponses = {}) {
  const parCarte = cartes.map((c) => {
    const questions = aPlat(c.elements).filter((e) => e.type === 'question');
    return { id: c.id, questions: questions.length, repondues: questions.filter((q) => rempli(reponses[q.id])).length };
  });
  return {
    parCarte,
    questions: parCarte.reduce((n, c) => n + c.questions, 0),
    repondues: parCarte.reduce((n, c) => n + c.repondues, 0),
  };
}

/** Vrai dès qu'une réponse, une case ou une note a été saisie. */
export const estRemplie = (reponses) => Object.values(reponses || {}).some((v) => v === true || rempli(v));

/** Les notes prises, en texte lisible : ce que « Copier les notes » rend, et ce que Claude relit pour le compte rendu. */
export function texteReponses(cartes, reponses = {}, entete = []) {
  const sortie = entete.filter(Boolean);
  cartes.forEach((c, i) => {
    const lignes = [];
    for (const e of aPlat(c.elements)) {
      if (e.type === 'question' || e.type === 'champ') {
        if (!rempli(reponses[e.id])) continue;
        lignes.push((e.type === 'question' ? `${e.num} ` : '- ') + sansGras(e.texte) + (e.type === 'champ' ? ' :' : ''));
        lignes.push(reponses[e.id].trim().split('\n').map((x) => '   ' + x).join('\n'));
      } else if (e.type === 'case') {
        if (reponses[e.id] === true) lignes.push(`[x] ${sansGras(e.texte)}`);
      } else if (e.type === 'dore') {
        const pris = ACHATS.filter((_, j) => reponses[`${c.id}.achat${j + 1}`] === true).map((a) => a[0]);
        if (pris.length) lignes.push(`Ce qu’il achèterait vraiment : ${pris.join(' ; ')}`);
      }
    }
    if (rempli(reponses[`${c.id}.notes`])) lignes.push(`Notes : ${reponses[`${c.id}.notes`].trim()}`);
    if (lignes.length) sortie.push('', `${i + 1}. ${c.titre.toUpperCase()}`, ...lignes);
  });
  return sortie.join('\n');
}

/** Vrai quand une question, un champ ou les notes d'une carte ont été écrits à la main : la fiche garde alors ses champs ouverts. */
export function aDesNotesALaMain(cartes, reponses = {}) {
  return cartes.some(
    (c) => rempli(reponses[`${c.id}.notes`]) || aPlat(c.elements).some((e) => (e.type === 'question' || e.type === 'champ') && rempli(reponses[e.id])),
  );
}

// ——— le découpage Fathom (10/12/2026) ———
// Après le rendez-vous, la fonction Supabase « fathom » (supabase/functions/fathom) relie chaque question de la fiche aux
// répliques de la transcription qui y répondent, et le range dans equipe_audits.decoupage :
// { transcription_id, fait_le, questions: { [id]: { statut, resume, extraits: [{ n, debut, qui, texte }] } }, hors_trame: [{ titre, resume, extraits }] }.
export const STATUTS_DECOUPAGE = { repondue: 'Répondue', partielle: 'En partie', non_abordee: 'Non abordée' };
export const estAbordee = (d) => Boolean(d) && d.statut !== 'non_abordee';

/** Le découpage en texte lisible, carte par carte : ce que « Copier les notes » ajoute et ce que lit le connecteur. */
export function texteDecoupage(cartes, decoupage) {
  if (!decoupage?.questions) return '';
  const heures = (d) => (d.extraits || []).map((x) => x.debut).filter(Boolean);
  const sortie = [];
  cartes.forEach((c, i) => {
    const lignes = [];
    for (const e of aPlat(c.elements)) {
      const d = (e.type === 'question' || e.type === 'champ') && decoupage.questions[e.id];
      if (!d) continue;
      const h = heures(d);
      lignes.push(`${e.type === 'question' ? e.num : '-'} ${sansGras(e.texte)} → ${STATUTS_DECOUPAGE[d.statut] || d.statut}${d.resume ? ` : ${d.resume}` : ''}${h.length ? ` [${h.join(', ')}]` : ''}`);
    }
    if (lignes.length) sortie.push('', `${i + 1}. ${c.titre.toUpperCase()}`, ...lignes);
  });
  const hors = (decoupage.hors_trame || []).map((x) => {
    const h = heures(x);
    return `- ${x.titre} : ${x.resume}${h.length ? ` [${h.join(', ')}]` : ''}`;
  });
  if (hors.length) sortie.push('', 'HORS TRAME', ...hors);
  return sortie.join('\n').trim();
}
