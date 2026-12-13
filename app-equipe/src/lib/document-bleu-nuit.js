// Les documents d'Omega au dessin « Bleu nuit » (10/12/2026) : celui des comptes rendus envoyés aux clients (skill
// compte-rendu, assets/page-client/modele.html), déjà repris pour le PDF de « Notre manière de travailler : le parcours
// d'un client ». Ce fichier est la copie fidèle de fabriquer.py (OMEGA/veille/methode-terrain-v2/parcours-bleu-nuit) :
// mêmes règles de lecture du Markdown, mêmes balises, mêmes classes. Seul ce qui était écrit en dur pour le parcours
// (la couverture, le schéma de la boucle) vient maintenant de la ligne du document en base, pour qu'un autre document
// (« La carte d'Omega », « L'argent »…) se range de la même façon.
//
// Le texte ne vit jamais ici : il est dans equipe_documents_omega (base/039_documents_omega.sql), car il cite des
// prospects et leurs chiffres. Une ligne = l'export Markdown du Doc (contenu), sa couverture et ses schémas.
// Tout le texte du Doc passe, dans l'ordre : rien ne se résume, rien ne se coupe.

const ECHAPPE = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
/** html.escape(t, quote=False) de Python. */
const echapper = (t) => String(t).replace(/[&<>]/g, (c) => ECHAPPE[c]);
/** html.escape(t) de Python : les guillemets aussi. */
const echapperAttribut = (t) => echapper(t).replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
/** Un lien ne mène qu'au web ou à une adresse : le reste s'écrit en texte. */
const LIEN_SUR = /^(https?:|mailto:)/i;

/** Le texte en ligne : liens, code, gras, italique (inline() de fabriquer.py). */
export function enLigne(texte) {
  let t = String(texte ?? '').replaceAll('&#91;', '[').replaceAll('\\]', ']').replaceAll('\\[', '[').replaceAll('\\*', '*').replaceAll('\\_', '_');
  const liens = [];
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) => {
    liens.push([txt, url]);
    return `\x00${liens.length - 1}\x00`;
  });
  t = echapper(t);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // \w de Python lit les lettres accentuées : ici, \p{L}\p{N}_
  t = t.replace(/(?<![\p{L}\p{N}_*])\*(?!\s)(.+?)(?<!\s)\*(?![\p{L}\p{N}_*])/gu, '<em>$1</em>');
  return t.replace(/\x00(\d+)\x00/g, (_, k) => {
    const [txt, url] = liens[Number(k)];
    if (!LIEN_SUR.test(url)) return echapper(txt);
    return `<a href="${echapperAttribut(url)}" target="_blank" rel="noopener noreferrer">${echapper(txt)}</a>`;
  });
}

function cellules(ligne) {
  let l = ligne.trim();
  if (l.startsWith('|')) l = l.slice(1);
  if (l.endsWith('|')) l = l.slice(0, -1);
  return l.split('|').map((c) => c.trim());
}

/**
 * Le Markdown du Doc en blocs : le titre (#), la ligne de date sous le titre, les parties (##), leurs groupes (###), et dans
 * chaque groupe les paragraphes, listes, tableaux et schémas (« embedded content »), dans l'ordre.
 */
export function lireDocument(markdown) {
  const lignes = String(markdown ?? '').replace(/\r\n/g, '\n').split('\n');
  let titre = '';
  let meta = '';
  const parties = [];
  let cur = null;
  let grp = null;
  const nouveauGroupe = (t) => {
    grp = { titre: t, blocs: [] };
    cur.groupes.push(grp);
  };
  let i = 0;
  while (i < lignes.length) {
    const l = lignes[i];
    if (!l.trim()) { i += 1; continue; }
    if (l.startsWith('# ')) { titre = l.slice(2).trim(); i += 1; continue; }
    if (l.startsWith('## ')) { cur = { titre: l.slice(3).trim(), groupes: [] }; parties.push(cur); grp = null; i += 1; continue; }
    if (cur && l.startsWith('### ')) { nouveauGroupe(l.slice(4).trim()); i += 1; continue; }
    if (cur === null) { meta = l.trim(); i += 1; continue; }
    if (grp === null) nouveauGroupe(null);
    if (l.startsWith('|')) {
      const rangs = [];
      while (i < lignes.length && lignes[i].startsWith('|')) { rangs.push(cellules(lignes[i])); i += 1; }
      if (rangs.length > 1 && rangs[1].every((c) => /^:?-{3,}:?$/.test(c))) rangs.splice(1, 1);
      grp.blocs.push({ sorte: 'table', rangs });
      continue;
    }
    if (l.startsWith('- ')) {
      const items = [];
      while (i < lignes.length && lignes[i].startsWith('- ')) { items.push(lignes[i].slice(2)); i += 1; }
      grp.blocs.push({ sorte: 'liste', items });
      continue;
    }
    if (l.includes('embedded content')) {
      // « &#91;embedded content: la boucle terrain et socle · 5 étapes\] » : le nom du schéma suit les deux-points
      const nom = enClair(l).replace(/^.*embedded content:?\s*/, '').replace(/\]\s*$/, '').trim();
      grp.blocs.push({ sorte: 'schema', nom });
      i += 1;
      continue;
    }
    const par = [l];
    i += 1;
    while (i < lignes.length && lignes[i].trim() && !/^(#|\||- )/.test(lignes[i])) { par.push(lignes[i]); i += 1; }
    grp.blocs.push({ sorte: 'par', texte: par.map((x) => x.trim()).join(' ') });
  }
  return { titre, meta, parties };
}

/** Le texte d'une ligne sans ses échappements Markdown. */
const enClair = (t) => String(t).replaceAll('&#91;', '[').replaceAll('\\]', ']').replaceAll('\\[', '[');

function rendreTable(rangs, etapes = false) {
  const [tete, ...corps] = rangs;
  const h = [`<table class="${etapes ? 'tbl etapes' : 'tbl'}"><thead><tr>`];
  for (const c of tete) h.push(`<th>${enLigne(c)}</th>`);
  h.push('</tr></thead><tbody>');
  for (const r of corps) {
    h.push('<tr>');
    r.forEach((c, k) => h.push(etapes && k === 0 ? `<td><span class="num">${enLigne(c)}</span></td>` : `<td>${enLigne(c)}</td>`));
    h.push('</tr>');
  }
  h.push('</tbody></table>');
  return h.join('');
}

/**
 * Un schéma du Doc, redessiné en HTML. Le Doc l'exporte en « embedded content » : son contenu vient de la ligne en base
 * (schemas[nom]). Une seule sorte pour l'instant, la boucle : des étapes en ligne, l'une au centre, et une flèche de retour.
 *   { sorte: 'boucle', titre, sous_titre, etapes: [{ titre, lignes: [a, b], centre }], retour }
 * Un schéma sans contenu en base garde sa place et son nom : rien ne disparaît en silence.
 */
function rendreSchema(nom, schemas) {
  const s = schemas?.[nom];
  if (!s || s.sorte !== 'boucle' || !Array.isArray(s.etapes)) {
    return `<figure class="fig"><p class="ft">Schéma <span>· ${echapper(nom)}</span></p><div class="fig-frame"><p class="fig-vide">Ce schéma n'est pas encore redessiné pour l'app : il est dans le Doc.</p></div></figure>`;
  }
  const noeud = (e) =>
    `<div class="node${e.centre ? ' hub' : ''}"><span class="nt">${echapper(e.titre)}</span>${(e.lignes || []).map((x) => `<span class="ns">${echapper(x)}</span>`).join('')}</div>`;
  const fil = '<div class="hw"></div>';
  // Le PDF compte cinq étapes : 1fr 34px 1fr … et une flèche de retour qui part du milieu de la première étape.
  const n = s.etapes.length;
  const colonnes = Array(n).fill('1fr').join(' 34px ');
  const retrait = `calc((100% - ${(n - 1) * 34}px) / ${2 * n})`;
  return (
    `<figure class="fig boucle"><p class="ft">${echapper(s.titre || nom)}${s.sous_titre ? ` <span>· ${echapper(s.sous_titre)}</span>` : ''}</p>` +
    `<div class="fig-frame"><div class="loop" style="grid-template-columns:${colonnes}">${s.etapes.map(noeud).join(fil)}</div>` +
    (s.retour ? `<div class="back" style="margin:0 ${retrait}"><span>${echapper(s.retour)}</span></div>` : '') +
    '</div></figure>'
  );
}

function rendreBloc(b, schemas) {
  if (b.sorte === 'par') {
    if (b.texte.startsWith('*Pourquoi.*')) return `<p class="why"><strong>Pourquoi.</strong>${enLigne(b.texte.slice('*Pourquoi.*'.length))}</p>`;
    // « v2 » dans fabriquer.py : renommé « version », la coquille de l'app porte déjà la classe v2
    if (/^\*\*Version \d/.test(b.texte)) return `<p class="version">${enLigne(b.texte)}</p>`;
    return `<p>${enLigne(b.texte)}</p>`;
  }
  if (b.sorte === 'liste') return `<ul class="pl">${b.items.map((x) => `<li>${enLigne(x)}</li>`).join('')}</ul>`;
  if (b.sorte === 'schema') return rendreSchema(b.nom, schemas);
  if (b.sorte === 'table') return `<div class="large">${rendreTable(b.rangs, b.rangs[0]?.[0] === 'N°')}</div>`;
  return '';
}

/** Le titre du groupe à gauche, son texte à droite ; un tableau ou le schéma prend toute la largeur (rendre_groupe). */
function rendreGroupe(g, schemas) {
  const h = [];
  const texte = [];
  let premier = true;
  const vider = () => {
    if (texte.length || (premier && g.titre)) {
      const gauche = premier && g.titre ? `<h3>${enLigne(g.titre)}</h3>` : '';
      h.push(`<div class="grp${gauche ? '' : ' suite'}"><div class="gl">${gauche}</div><div class="gr">${texte.join('')}</div></div>`);
      premier = false;
      texte.length = 0;
    }
  };
  for (const b of g.blocs) {
    if (b.sorte === 'table' || b.sorte === 'schema') {
      if (premier && g.titre && !texte.length) {
        h.push(`<div class="grp seul"><div class="gl"><h3>${enLigne(g.titre)}</h3></div><div class="gr"></div></div>`);
        premier = false;
      }
      vider();
      h.push(b.sorte === 'table' ? rendreBloc(b, schemas) : `<div class="large">${rendreSchema(b.nom, schemas)}</div>`);
    } else {
      texte.push(rendreBloc(b, schemas));
    }
  }
  vider();
  return h.join('');
}

const NOMBRES = ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'];
/** « Les dix parties », « Les trois parties »… */
const lesParties = (n) => (n === 1 ? 'La partie' : `Les ${NOMBRES[n] || n} parties`);

/**
 * La page entière : la couverture (le panneau bleu nuit et ses tuiles, la première partie du Doc, le sommaire), puis
 * chaque partie sous son bandeau. `doc` est une ligne d'equipe_documents_omega :
 *   contenu      l'export Markdown du Doc ;
 *   couverture   { puces: ['8 décembre 2026', 'Version 2 · 10 décembre 2026', 'Teo'], marque: 'Omega',
 *                  surtitre, accroche, tuiles: [{ chiffre, texte }] } ;
 *   schemas      { '<nom du schéma dans le Doc>': { sorte: 'boucle', … } }.
 * Rend du HTML : le texte en est échappé (enLigne), seules nos balises passent.
 */
export function pageBleuNuit(doc) {
  const lu = lireDocument(doc?.contenu);
  const couv = doc?.couverture || {};
  const schemas = doc?.schemas || {};
  const [bref, ...corps] = lu.parties;
  const parsBref = bref ? bref.groupes.flatMap((g) => g.blocs.map((b) => rendreBloc(b, schemas))) : [];
  const sommaire = corps.map((p, k) => `<li><span class="num">${k + 1}</span>${enLigne(p.titre)}</li>`).join('');
  const puces = [...(couv.puces || []).map((x) => `<span class="chip">${echapper(x)}</span>`), `<span class="chip omega">${echapper(couv.marque || 'Omega')}</span>`].join('');
  const tuiles = (couv.tuiles || []).map((t) => `<li><b>${echapper(t.chiffre)}</b><span>${echapper(t.texte)}</span></li>`).join('');
  const couverture =
    '<section class="cover">' +
    `<header class="head"><h1>${enLigne(lu.titre || doc?.titre || '')}</h1><div class="by">${puces}</div></header>` +
    '<div class="sp">' +
    '<div class="pan">' +
    (couv.surtitre ? `<p class="eb">${echapper(couv.surtitre)}</p>` : '') +
    (couv.accroche ? `<p class="pan-q">${echapper(couv.accroche)}</p>` : '') +
    (tuiles ? `<ul class="tiles">${tuiles}</ul>` : '') +
    '</div>' +
    '<div class="rows">' +
    (bref ? `<p class="eb">${enLigne(bref.titre)}</p><div class="bref">${parsBref.join('')}</div>` : '') +
    (corps.length ? `<p class="eb som-t">${lesParties(corps.length)}</p><ol class="som">${sommaire}</ol>` : '') +
    '</div></div></section>';
  const sections = corps.map((p, k) => {
    const titres = p.groupes.filter((g) => g.titre).map((g) => `<li>${enLigne(g.titre)}</li>`).join('');
    const bande = `<div class="band"><p class="eb">Partie ${k + 1} sur ${corps.length}</p><h2>${enLigne(p.titre)}</h2>${titres ? `<ul class="inpart">${titres}</ul>` : ''}</div>`;
    return `<section class="part" id="partie-${k + 1}">${bande}${p.groupes.map((g) => rendreGroupe(g, schemas)).join('')}</section>`;
  });
  return { titre: lu.titre || doc?.titre || '', parties: corps.map((p) => p.titre), html: couverture + sections.join('') };
}

/**
 * Les mots du Doc, pour vérifier que la page n'en perd aucun : chaque paragraphe, élément de liste et cellule de
 * tableau, en texte clair (sans Markdown). La ligne de date sous le titre n'y est pas : la couverture la récrit en puces.
 */
export function textesDuDocument(markdown) {
  const lu = lireDocument(markdown);
  const clair = (t) => enLigne(t).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const textes = [lu.titre];
  for (const p of lu.parties) {
    textes.push(p.titre);
    for (const g of p.groupes) {
      if (g.titre) textes.push(g.titre);
      for (const b of g.blocs) {
        if (b.sorte === 'par') textes.push(b.texte.startsWith('*Pourquoi.*') ? `Pourquoi.${b.texte.slice('*Pourquoi.*'.length)}` : b.texte);
        if (b.sorte === 'liste') textes.push(...b.items);
        if (b.sorte === 'table') for (const r of b.rangs) textes.push(...r);
      }
    }
  }
  return textes.map(clair).filter((t) => t.trim());
}

/** Les documents rangés, dans l'ordre du volet : la colonne ordre, puis le titre. */
export function documentsRanges(lignes) {
  return [...(lignes || [])].filter((d) => d && !d.supprime_le && d.cle).sort((x, y) => (x.ordre ?? 100) - (y.ordre ?? 100) || String(x.titre).localeCompare(String(y.titre), 'fr'));
}

/** Les titres des parties qui suivent la couverture (la première partie du Doc est sur la couverture), en texte clair. */
export function partiesDuDocument(markdown) {
  return lireDocument(markdown).parties.slice(1).map((p) => enLigne(p.titre).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
}
