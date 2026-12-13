// La boîte mail Google de la personne, lue en direct par la fenêtre du Mac. Rien n'est recopié en base ; les listes
// sont gardées en mémoire. Depuis le 03/12/2026 (demande de Teo : « Oui, envoyer et répondre »), l'app envoie aussi
// un message ou une réponse, écrits dans la page Mail ou dictés à Claude. Elle ne peut toujours ni supprimer,
// ni modifier, ni marquer un message comme lu : Google ne lui en donne pas le droit.
import { appeler } from './lien.js';

export const BOITES = {
  recus: { nom: 'Boîte de réception', requete: { labelIds: 'INBOX' } },
  nonlus: { nom: 'Non lus', requete: { labelIds: ['INBOX', 'UNREAD'] } },
  envoyes: { nom: 'Envoyés', requete: { labelIds: 'SENT' } },
};
const PAR_PAGE = 25;
const EN_TETES = ['From', 'To', 'Cc', 'Subject', 'Date'];

const listes = new Map(); // « boîte|recherche » → { fils, suite, lu }
const filsLus = new Map(); // id → { fil, lu }

const entete = (message, nom) => message.payload?.headers?.find((h) => h.name.toLowerCase() === nom.toLowerCase())?.value || '';
/** « Prénom Nom <adresse> » → { nom, email }. */
export function personne(texte) {
  const m = /^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/.exec(texte || '');
  const email = (m ? m[2] : texte || '').trim().toLowerCase();
  return { nom: (m && m[1].trim()) || email, email };
}
const personnes = (texte) => (texte ? texte.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(personne).filter((p) => p.email) : []);

/** Le résumé d'un fil pour la liste : qui, quoi, quand, lu ou non. */
function resumer(fil, extrait) {
  const messages = fil.messages || [];
  const dernier = messages.at(-1) || {};
  const recu = [...messages].reverse().find((m) => !m.labelIds?.includes('SENT')) || dernier;
  return {
    id: fil.id,
    sujet: entete(messages[0] || dernier, 'Subject') || '(Sans objet)',
    de: personne(entete(recu, 'From')),
    a: personnes(entete(dernier, 'To')),
    date: dernier.internalDate ? new Date(Number(dernier.internalDate)).toISOString() : null,
    extrait: decoderEntites(dernier.snippet || extrait || ''),
    nonLu: messages.some((m) => m.labelIds?.includes('UNREAD')),
    nombre: messages.length,
  };
}
// Les extraits de Gmail gardent les caractères invisibles dont les lettres d'information bourrent leur début.
const decoderEntites = (texte) => texte.replace(/&zwnj;|&shy;|[\u00ad\u034f\u200b-\u200f\u2060\ufeff]/g, '').replace(/\s{2,}/g, ' ').trim().replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');

/** Fait tourner `faire` sur chaque élément, six à la fois au plus. */
async function enParallele(elements, faire, largeur = 6) {
  const resultats = new Array(elements.length);
  let suivant = 0;
  await Promise.all(Array.from({ length: Math.min(largeur, elements.length) }, async () => {
    while (suivant < elements.length) {
      const i = suivant++;
      resultats[i] = await faire(elements[i]);
    }
  }));
  return resultats;
}

/** La liste des fils d'une boîte, la plus récente d'abord. `suite` : la page suivante d'une liste déjà lue. */
export async function listerFils({ boite = 'recus', recherche = '', suite = false, force = false } = {}) {
  const cle = `${boite}|${recherche}`;
  const connu = listes.get(cle);
  if (connu && !suite && !force && Date.now() - connu.lu < 60000) return connu;
  const requete = { ...BOITES[boite].requete, maxResults: String(PAR_PAGE) };
  if (recherche) requete.q = recherche;
  if (suite && connu?.suite) requete.pageToken = connu.suite;
  const page = await appeler('mail', 'GET', 'threads', { requete });
  const fils = await enParallele(page?.threads || [], async (t) => {
    try {
      return resumer(await appeler('mail', 'GET', `threads/${t.id}`, { requete: { format: 'metadata', metadataHeaders: EN_TETES } }), t.snippet);
    } catch {
      return { id: t.id, sujet: '(Illisible pour l\'instant)', de: { nom: '', email: '' }, a: [], date: null, extrait: decoderEntites(t.snippet || ''), nonLu: false, nombre: 0 };
    }
  });
  const liste = { fils: suite && connu ? [...connu.fils, ...fils.filter((f) => !connu.fils.some((c) => c.id === f.id))] : fils, suite: page?.nextPageToken || null, lu: Date.now() };
  listes.set(cle, liste);
  return liste;
}

// ——— lire un fil : le corps de chaque message ———
function octets(donnees) {
  const brut = atob(donnees.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(brut, (c) => c.charCodeAt(0));
}
function decoder(partie) {
  if (!partie?.body?.data) return '';
  const jeu = /charset="?([^";\s]+)/i.exec(partie.headers?.find((h) => h.name.toLowerCase() === 'content-type')?.value || '')?.[1] || 'utf-8';
  try {
    return new TextDecoder(jeu).decode(octets(partie.body.data));
  } catch {
    return new TextDecoder('utf-8').decode(octets(partie.body.data));
  }
}
function parcourir(partie, trouve = { html: null, texte: null, pieces: [] }) {
  if (!partie) return trouve;
  if (partie.filename) trouve.pieces.push({ nom: partie.filename, taille: partie.body?.size || 0 });
  else if (partie.mimeType === 'text/html' && !trouve.html) trouve.html = decoder(partie);
  else if (partie.mimeType === 'text/plain' && !trouve.texte) trouve.texte = decoder(partie);
  (partie.parts || []).forEach((p) => parcourir(p, trouve));
  return trouve;
}

const RETIRES = 'script, noscript, meta, link, base, iframe, frame, frameset, object, embed, applet, form, input, button, select, textarea, audio, video, source, track, svg, math, template';
/**
 * Le HTML d'un message, rendu inoffensif avant d'être montré dans un cadre fermé : ni script, ni formulaire,
 * ni redirection, ni ressource distante. Les images distantes ne sont pas chargées (elles servent souvent à
 * savoir si le message a été ouvert). Rend aussi le texte seul, pour Claude et pour la recherche.
 */
export function assainir(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll(RETIRES).forEach((e) => e.remove());
  let images = 0;
  doc.querySelectorAll('*').forEach((e) => {
    for (const attribut of [...e.attributes]) {
      const nom = attribut.name.toLowerCase();
      const valeur = attribut.value.trim().toLowerCase();
      if (nom.startsWith('on') || nom === 'srcset' || nom === 'background' || nom === 'ping') e.removeAttribute(attribut.name);
      else if ((nom === 'href' || nom === 'src' || nom === 'action' || nom === 'xlink:href') && /^(javascript|vbscript|data:text)/.test(valeur)) e.removeAttribute(attribut.name);
    }
    if (e.tagName === 'IMG' && !/^data:image\//i.test(e.getAttribute('src') || '')) {
      images += 1;
      e.remove();
    }
    if (e.tagName === 'A') {
      e.setAttribute('target', '_blank');
      e.setAttribute('rel', 'noreferrer noopener');
    }
  });
  // Le texte seul : sans les feuilles de style, avec un saut de ligne à la fin de chaque bloc.
  const copie = doc.body.cloneNode(true);
  copie.querySelectorAll('style, title').forEach((e) => e.remove());
  copie.querySelectorAll('br, p, div, tr, li, h1, h2, h3, h4, h5, h6, blockquote, table').forEach((e) => e.after('\n'));
  const texte = (copie.textContent || '').replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return { html: doc.body.innerHTML, texte, images };
}

function versMessage(m) {
  const corps = parcourir(m.payload);
  const propre = corps.html ? assainir(corps.html) : null;
  return {
    id: m.id,
    de: personne(entete(m, 'From')),
    a: personnes(entete(m, 'To')),
    cc: personnes(entete(m, 'Cc')),
    date: m.internalDate ? new Date(Number(m.internalDate)).toISOString() : null,
    html: propre?.html || null,
    texte: (corps.texte || propre?.texte || decoderEntites(m.snippet || '')).replace(/\n{3,}/g, '\n\n').trim(),
    images: propre?.images || 0,
    pieces: corps.pieces,
    nonLu: Boolean(m.labelIds?.includes('UNREAD')),
    envoye: Boolean(m.labelIds?.includes('SENT')),
    // De quoi répondre dans le fil : à qui, et à quel message.
    repondreA: personnes(entete(m, 'Reply-To')),
    reference: entete(m, 'Message-ID').trim(),
    references: entete(m, 'References').trim(),
  };
}

/** Un fil entier, messages du plus ancien au plus récent. */
export async function lireFil(id, { force = false } = {}) {
  const connu = filsLus.get(id);
  if (connu && !force && Date.now() - connu.lu < 60000) return connu.fil;
  const brut = await appeler('mail', 'GET', `threads/${id}`, { requete: { format: 'full' } });
  const messages = (brut.messages || []).map(versMessage);
  const fil = { ...resumer(brut), messages, lien: `https://mail.google.com/mail/u/0/#all/${id}` };
  filsLus.set(id, { fil, lu: Date.now() });
  return fil;
}

// ——— écrire : un message neuf, ou une réponse dans un fil ———
const ADRESSE = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\.]{2,}$/;
export const adresseValide = (texte) => ADRESSE.test(String(texte || '').trim()) && String(texte).trim().length <= 254;
/** « a@b.fr, Prénom <c@d.fr> ; e@f.fr » → les adresses seules, sans doublon. Une adresse illisible est rendue telle quelle, pour être refusée. */
export function adresses(texte) {
  const liste = Array.isArray(texte) ? texte : String(texte || '').split(/[,;\n]/);
  const vues = new Set();
  return liste.map((t) => (/<([^>]+)>/.exec(String(t))?.[1] || String(t)).trim().toLowerCase()).filter((a) => a && !vues.has(a) && vues.add(a));
}
export const LIMITES_ENVOI = { destinataires: 20, objet: 250, texte: 50000 };

const versBase64 = (octets) => {
  let binaire = '';
  for (let i = 0; i < octets.length; i += 0x8000) binaire += String.fromCharCode(...octets.subarray(i, i + 0x8000));
  return btoa(binaire);
};
const utf8 = (texte) => new TextEncoder().encode(texte);
/** Un en-tête qui porte des accents s'écrit en « mots encodés » de 75 signes au plus, coupés entre deux caractères. */
function enTete(texte) {
  const propre = String(texte || '').replace(/[\r\n\t]+/g, ' ').trim();
  if (/^[\x20-\x7e]*$/.test(propre)) return propre;
  const mots = [];
  let courant = '';
  for (const signe of propre) {
    if (utf8(courant + signe).length > 45) {
      mots.push(courant);
      courant = '';
    }
    courant += signe;
  }
  if (courant) mots.push(courant);
  return mots.map((m) => `=?UTF-8?B?${versBase64(utf8(m))}?=`).join('\r\n ');
}
/** Le message tel que Google l'attend : en-têtes, ligne vide, corps en texte seul. */
function composer({ a, cc = [], objet, texte, reference, references }) {
  const corps = versBase64(utf8(String(texte).replace(/\r?\n/g, '\r\n'))).replace(/(.{76})/g, '$1\r\n');
  const lignes = [
    `To: ${a.join(', ')}`,
    cc.length ? `Cc: ${cc.join(', ')}` : null,
    `Subject: ${enTete(objet)}`,
    reference ? `In-Reply-To: ${reference}` : null,
    reference ? `References: ${[references, reference].filter(Boolean).join(' ')}` : null,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    corps,
  ];
  return versBase64(utf8(lignes.filter((l) => l !== null).join('\r\n'))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export class RefusEnvoi extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
/** Vérifie ce qui va partir et rend les valeurs nettes. Rien n'est corrigé en silence : ce qui ne va pas est refusé. */
export function verifierEnvoi({ a, cc, objet, texte }) {
  const pour = adresses(a);
  const copie = adresses(cc).filter((x) => !pour.includes(x));
  const illisible = [...pour, ...copie].find((x) => !adresseValide(x));
  if (!pour.length) throw new RefusEnvoi('destinataire', 'Il manque le destinataire.');
  if (illisible) throw new RefusEnvoi('destinataire', `L'adresse « ${illisible} » n'est pas lisible.`);
  if (pour.length + copie.length > LIMITES_ENVOI.destinataires) throw new RefusEnvoi('destinataire', `Pas plus de ${LIMITES_ENVOI.destinataires} destinataires par message.`);
  const titre = String(objet || '').replace(/\s+/g, ' ').trim();
  if (!titre) throw new RefusEnvoi('objet', "Il manque l'objet du message.");
  if (titre.length > LIMITES_ENVOI.objet) throw new RefusEnvoi('objet', `L'objet dépasse ${LIMITES_ENVOI.objet} caractères.`);
  const corps = String(texte || '').trim();
  if (!corps) throw new RefusEnvoi('texte', 'Le message est vide.');
  if (corps.length > LIMITES_ENVOI.texte) throw new RefusEnvoi('texte', `Le message dépasse ${LIMITES_ENVOI.texte} caractères.`);
  return { a: pour, cc: copie, objet: titre, texte: corps };
}

/** Envoie un message neuf depuis l'adresse reliée. Rend { id, fil, a, cc, objet, texte } : le texte tel qu'il est parti. */
export async function envoyerMessage(brouillon) {
  const net = verifierEnvoi(brouillon);
  const envoye = await appeler('mail', 'POST', 'messages/send', { corps: { raw: composer(net) } });
  listes.clear();
  return { id: envoye?.id || null, fil: envoye?.threadId || null, a: net.a, cc: net.cc, objet: net.objet, texte: net.texte };
}

/**
 * À qui part une réponse dans ce fil, et sous quel objet : au dernier message reçu (à son adresse de réponse s'il en
 * donne une), ou, si la personne a écrit en dernier, aux mêmes destinataires. « À tous » ajoute les autres
 * destinataires du message, sauf la personne elle-même.
 */
export function planReponse(fil, { aTous = false, compte = '' } = {}) {
  const moi = String(compte || '').trim().toLowerCase();
  const cible = [...fil.messages].reverse().find((m) => !m.envoye) || fil.messages.at(-1);
  if (!cible) throw new RefusEnvoi('fil', 'Cette conversation est vide.');
  const premiers = cible.envoye ? cible.a : (cible.repondreA?.length ? cible.repondreA : [cible.de]);
  const a = adresses(premiers.map((p) => p.email)).filter((x) => x !== moi || cible.envoye);
  const autres = adresses([...(cible.envoye ? [] : cible.a), ...cible.cc].map((p) => p.email)).filter((x) => x !== moi && !a.includes(x));
  return {
    a, cc: aTous ? autres : [], objet: /^\s*re\s*:/i.test(fil.sujet) ? fil.sujet : `Re: ${fil.sujet}`,
    reference: cible.reference || '', references: cible.references || '', plusieurs: autres.length > 0,
  };
}

/** Répond dans un fil. Rend { id, fil, a, cc, objet }. */
export async function repondreAuFil(id, { texte, aTous = false, compte = '' }) {
  const fil = await lireFil(id, { force: true });
  const plan = planReponse(fil, { aTous, compte });
  const net = verifierEnvoi({ a: plan.a, cc: plan.cc, objet: plan.objet, texte });
  const envoye = await appeler('mail', 'POST', 'messages/send', { corps: { raw: composer({ ...net, reference: plan.reference, references: plan.references }), threadId: id } });
  listes.clear();
  filsLus.delete(id);
  return { id: envoye?.id || null, fil: envoye?.threadId || id, a: net.a, cc: net.cc, objet: net.objet };
}

/** Quand le lien Google change (délié, autre compte) : tout ce qui était gardé en mémoire est oublié. */
export function oublierMail() {
  listes.clear();
  filsLus.clear();
}
