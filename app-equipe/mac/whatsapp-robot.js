// Omega Équipe — les gestes faits dans la page de WhatsApp (étape 6, 03/12/2026).
// Demande de Teo : « jz veux que lapp puisse tout faire », puis son choix : « Chercher, lire et envoyer ».
//
// La fenêtre (mac/OmegaEquipe.swift, WhatsApp.piloter) relit ce fichier à chaque geste et l'exécute dans la page
// web.whatsapp.com, dans un monde à part de celui de WhatsApp. Il fait ce que Teo ferait à la main : lire la liste
// des discussions, taper dans la recherche, cliquer une discussion, lire ses messages, taper dans la zone de saisie,
// cliquer le bouton d'envoi. Il ne lit ni mot de passe, ni clé, ni rien d'autre que ce qui est affiché.
//
// Il dépend de la structure de la page de WhatsApp, relevée le 03/12/2026 (les REPERES ci-dessous). Si WhatsApp la
// change, un geste refuse (« whatsapp_page ») plutôt que de deviner ; l'action « whatsapp_reperes » du pont dit alors
// quel repère manque, sans rendre aucun nom ni aucun texte.
//
// Garde-fous de l'envoi : rien ne part si le titre de la discussion ouverte ou le texte tapé ne sont pas exactement
// ceux demandés ; un brouillon déjà tapé par Teo n'est jamais effacé ; après le clic, le message est relu dans la
// discussion. Les plafonds (5 par minute, 80 par jour) sont tenus par la fenêtre, pas ici.
const robot = (() => {
  const REPERES = {
    liste: '#pane-side',
    grille: '#pane-side [role="grid"]',
    rangee: '#pane-side [role="row"]',
    recherche: '#side input[role="textbox"], #side input[type="text"], #side [role="textbox"][contenteditable="true"]',
    titre: '#main header [data-testid="conversation-info-header-chat-title"]',
    saisie: '#main footer [data-testid="conversation-compose-box-input"], #main footer [role="textbox"][contenteditable="true"]',
    messages: '#main [data-testid="conversation-panel-messages"]',
    message: '#main [data-testid^="conv-msg-"]',
    envoyer: '[data-testid="compose-btn-send"], [data-testid="wds-ic-send-filled"], button[aria-label="Send"], button[aria-label="Envoyer"], [role="button"][aria-label="Send"], [role="button"][aria-label="Envoyer"]',
  };

  const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const un = (s, dans = document) => dans.querySelector(s);
  const tous = (s, dans = document) => [...dans.querySelectorAll(s)];
  /** Pour comparer deux noms : sans accents, sans casse, espaces réduits. */
  const cle = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').toLowerCase().trim();
  /** Pour comparer deux textes : mêmes fins de ligne, mêmes espaces, même forme Unicode, sans les marques de sens d'écriture que WhatsApp ajoute. */
  const norme = (t) => String(t || '').replace(/\r\n?/g, '\n').replace(/[\u00a0\u202f]/g, ' ').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').normalize('NFC');
  function refus(code, message) {
    const e = new Error(message);
    e.code = code;
    throw e;
  }
  const PAGE = "La page de WhatsApp n'a plus la forme attendue : rien n'a été fait. Teo le signale, les gestes sont à remettre au point.";

  async function attendre(test, { delai = 5000, pas = 150 } = {}) {
    const fin = Date.now() + delai;
    for (;;) {
      const v = test();
      if (v) return v;
      if (Date.now() >= fin) return null;
      await pause(pas);
    }
  }

  /**
   * Une page cachée (fenêtre réduite, app masquée) ne redessine plus ses listes : on y lirait des rangées périmées.
   * La fenêtre garde la page éveillée derrière une autre app ; si elle reste cachée malgré tout, on refuse.
   */
  async function pageVivante() {
    if (await attendre(() => document.visibilityState === 'visible', { delai: 3000 })) return;
    refus('whatsapp_cachee', "La page WhatsApp de l'app n'est plus affichée (une autre page de l'app a été ouverte entre-temps, ou sa fenêtre est réduite ou masquée) : rien n'a été fait. La demande peut être refaite une fois ; si le refus revient, Teo met l'app Omega Équipe à l'écran.");
  }

  /**
   * Le texte d'un nœud tel qu'on le lit : les émojis (des images) par leur texte, les retours à la ligne gardés.
   * Une liste du message (« 1. », « - ») garde ses numéros et ses puces, que la page dessine sans les écrire.
   */
  function texteDe(noeud) {
    let t = '';
    const lire = (n) => {
      if (n.nodeType === 3) t += n.nodeValue;
      else if (n.nodeType === 1) {
        if (n.tagName === 'IMG') t += n.getAttribute('alt') || '';
        else if (n.tagName === 'BR') t += '\n';
        else if (n.tagName === 'LI') {
          const liste = n.parentElement;
          const rang = liste ? [...liste.children].indexOf(n) : 0;
          if (rang > 0) t += '\n';
          t += liste?.tagName === 'OL' ? `${(Number(liste.getAttribute('start')) || 1) + rang}. ` : '• ';
          n.childNodes.forEach(lire);
        } else n.childNodes.forEach(lire);
      }
    };
    if (noeud) lire(noeud);
    return t;
  }

  /** Le clic d'une souris, au milieu de l'élément. */
  function cliquer(e) {
    const r = e.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, view: window, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, button: 0 };
    for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) e.dispatchEvent(new (t.startsWith('pointer') ? PointerEvent : MouseEvent)(t, o));
  }

  // ——— la liste des discussions et la recherche ———

  // Les titres de section de la recherche, en anglais et en français : « Chats », « Contacts », « Groups in common »,
  // « In a group with you » (des personnes hors du carnet, croisées dans un groupe), « Messages ».
  const GENRES = [[/^messages?$/i, 'message'], [/in a group|dans un groupe/i, 'hors_carnet'], [/contact/i, 'contact'], [/group/i, 'groupe']];
  const genreDe = (section) => (GENRES.find(([forme]) => forme.test(section)) || [null, 'discussion'])[1];

  /** Les rangées affichées, de haut en bas. Dans une recherche, les rangées sans nom sont les titres de section. */
  function lireRangees() {
    let section = '';
    const lues = [];
    const rangees = tous(REPERES.rangee).map((r) => ({ r, haut: r.getBoundingClientRect().top })).sort((a, b) => a.haut - b.haut);
    for (const { r } of rangees) {
      const titres = tous('span[title]', r);
      if (!titres.length) {
        section = (r.textContent || '').trim();
        continue;
      }
      const titre = un('[data-testid="cell-frame-title"] span[title]', r) || titres[0];
      const nom = titre.getAttribute('title') || '';
      if (!nom.trim()) continue;
      const apercu = un('[data-testid="cell-frame-secondary"] span[title]', r);
      const heure = un('[data-testid="chat-list-timestamp"], [data-testid="cell-frame-primary-detail"]', r);
      const pastille = un('[data-testid="icon-unread-count"]', r);
      lues.push({
        element: r, titre, nom: norme(nom).trim(), genre: genreDe(section),
        // La liste ne garde à l'écran qu'une vingtaine de rangées, chacune posée à sa hauteur dans la liste entière :
        // cette hauteur dit sa vraie place (le numéro de la rangée, lui, repart de zéro à chaque défilement).
        place: Number((/translateY\((-?[\d.]+)px\)/.exec(r.getAttribute('style') || '') || [])[1] ?? NaN),
        heure: (heure?.textContent || '').trim().slice(0, 30),
        apercu: norme(apercu?.getAttribute('title') || texteDe(apercu)).replace(/\s+/g, ' ').trim().slice(0, 240),
        non_lus: pastille ? Number((pastille.textContent || '').replace(/\D/g, '')) || 1 : 0,
      });
    }
    return lues;
  }

  const champRecherche = () => un(REPERES.recherche) || refus('whatsapp_page', PAGE);
  const valeurDe = (champ) => (champ.tagName === 'INPUT' ? champ.value : texteDe(champ).trim());
  function toutPrendre(champ) {
    champ.focus();
    if (champ.tagName === 'INPUT') champ.select();
    else getSelection().selectAllChildren(champ);
  }

  /** Vide le champ de recherche : la liste normale des discussions revient. */
  async function fermerRecherche() {
    const champ = un(REPERES.recherche);
    if (!champ) return;
    if (valeurDe(champ)) {
      toutPrendre(champ);
      document.execCommand('delete');
      await pause(300);
    }
    champ.blur();
  }

  const empreinte = () => `${un(REPERES.grille)?.getAttribute('aria-label') || 'sans'}|${tous(REPERES.rangee).map((r) => un('span[title]', r)?.getAttribute('title') || '—').join('|')}`;

  /** Tape un texte dans la recherche et rend les rangées trouvées, une fois la liste stable. */
  async function rechercher(texte) {
    const champ = champRecherche();
    const avant = empreinte();
    toutPrendre(champ);
    document.execCommand('insertText', false, texte);
    if (norme(valeurDe(champ)) !== norme(texte)) {
      await fermerRecherche();
      refus('whatsapp_page', PAGE);
    }
    let derniere = null;
    let stable = 0;
    const fin = Date.now() + 6000;
    while (Date.now() < fin) {
      await pause(300);
      const e = empreinte();
      stable = e !== avant && e === derniere ? stable + 1 : 0;
      if (stable >= 2) break;
      derniere = e;
    }
    return lireRangees();
  }

  // ——— la discussion ouverte ———

  const titreOuvert = () => norme(texteDe(un(REPERES.titre))).replace(/\s+/g, ' ').trim();
  const zoneSaisie = () => un(REPERES.saisie);

  /** Ce qui est tapé dans la zone de saisie, ligne par ligne. */
  function saisieDe(zone) {
    if (!zone) return '';
    const paragraphes = tous(':scope > p', zone);
    const lignes = paragraphes.length ? paragraphes.map((p) => (p.childNodes.length === 1 && p.firstChild.nodeName === 'BR' ? '' : texteDe(p))) : [texteDe(zone)];
    return norme(lignes.join('\n')).replace(/\n+$/, '');
  }

  function curseurALaFin(zone) {
    zone.focus();
    const plage = document.createRange();
    plage.selectNodeContents(zone);
    plage.collapse(false);
    getSelection().removeAllRanges();
    getSelection().addRange(plage);
  }

  async function viderSaisie(zone) {
    zone.focus();
    getSelection().selectAllChildren(zone);
    await pause(80);
    document.execCommand('delete');
    await pause(200);
  }

  function boutonEnvoyer() {
    const pied = un('#main footer');
    const trouve = pied && un(REPERES.envoyer, pied);
    return trouve ? trouve.closest('button, [role="button"]') || trouve : null;
  }

  /** Les dates de WhatsApp suivent la langue de sa page : mois d'abord en anglais américain, jour d'abord ailleurs. */
  function dateDe(a, b, c) {
    let [annee, mois, jour] = a.length === 4 ? [a, b, c] : /^en(-us)?$/i.test(document.documentElement.lang || '') ? [c, a, b] : [c, b, a];
    if (Number(mois) > 12 && Number(jour) <= 12) [mois, jour] = [jour, mois];
    if (annee.length !== 4 || Number(mois) < 1 || Number(mois) > 12 || Number(jour) < 1 || Number(jour) > 31) return '';
    return `${annee}-${mois.padStart(2, '0')}-${jour.padStart(2, '0')}`;
  }

  const SORTES = [[/vcard/, 'contact'], [/ptt|audio/, 'vocal'], [/call-log|voip/, 'appel'], [/sticker/, 'autocollant'], [/video|gif/, 'video'], [/image|media-thumb|photo/, 'image'], [/document|doc-/, 'document'], [/poll/, 'sondage'], [/location|map/, 'position']];

  function lireMessage(ligne, cadre) {
    const entete = un('[data-pre-plain-text]', ligne);
    const meta = un('[data-testid="msg-meta"]', ligne);
    const reperes = tous('[data-testid]', ligne).map((e) => e.getAttribute('data-testid'));
    const lu = /^\[(\d{1,2}):(\d{2})(?:\s*([ap])\.?\s*m\.?)?,\s*(\d{1,4})[./-](\d{1,2})[./-](\d{1,4})\]\s*(.*?):\s*$/i.exec(entete?.getAttribute('data-pre-plain-text') || '');
    // Le texte du message est la dernière zone « selectable-text » (un aperçu de lien en a d'autres avant elle). Une liste
    // ou une mention y glisse une zone de plus, dedans : on ne garde que les zones extérieures, sinon un message à liste
    // se lisait réduit à son seul élément de liste (relevé le 04/12/2026 sur un récapitulatif de Timothée).
    const zones = entete ? tous('[data-testid="selectable-text"]', entete).filter((e) => !e.closest('[data-testid="quoted-message"]')) : [];
    const exterieures = zones.filter((z) => !zones.some((o) => o !== z && o.contains(z)));
    const texte = exterieures.length ? norme(texteDe(exterieures[exterieures.length - 1])).trim() : '';
    const bulle = (un('[data-testid="msg-container"]', ligne) || ligne).getBoundingClientRect();
    let sortant = !!(meta && un('[aria-label]', meta));
    if (reperes.includes('tail-out')) sortant = true;
    else if (reperes.includes('tail-in')) sortant = false;
    else if (cadre && cadre.width > 0 && bulle.width > 0) sortant = bulle.left - cadre.left > cadre.right - bulle.right;
    let heure = '';
    if (lu) {
      let h = Number(lu[1]);
      if (lu[3]) h = (h % 12) + (/p/i.test(lu[3]) ? 12 : 0);
      heure = `${String(h).padStart(2, '0')}:${lu[2]}`;
    } else heure = (/\d{1,2}:\d{2}/.exec(meta?.textContent || '') || [''])[0];
    const sorte = SORTES.find(([forme]) => reperes.some((t) => forme.test(t)));
    const citation = un('[data-testid="quoted-message"]', ligne);
    return {
      de: sortant ? 'Vous' : (lu && lu[7]) || norme(texteDe(un('[data-testid="author"]', ligne))).trim(),
      date: lu ? dateDe(lu[4], lu[5], lu[6]) : '', heure, texte, sortant,
      genre: sorte ? sorte[1] : texte ? 'texte' : 'autre',
      en_reponse_a: citation ? norme(texteDe(un('[data-testid="selectable-text"]', citation) || citation)).replace(/\s+/g, ' ').trim().slice(0, 160) : '',
    };
  }

  const lignesMessages = () => tous(REPERES.message).filter((l) => un('[data-testid="msg-container"]', l));
  const cadreMessages = () => un(REPERES.messages)?.getBoundingClientRect() || null;

  /**
   * WhatsApp coupe un long message après quelques lignes, avec un bouton « Read more » (« Lire la suite ») : on le
   * déplie, comme Teo, avant de lire. Le bouton (relevé le 04/12/2026) est à côté du texte, dans la bulle. Les lignes
   * sont relues à chaque tour : WhatsApp redessine la bulle dépliée, et un très long message peut se déplier en plusieurs fois.
   */
  const LIRE_LA_SUITE = '[data-testid="caption-read-more-button"], .read-more-button';
  async function deplier(lignesALire) {
    for (let tour = 0; tour < 6; tour += 1) {
      const boutons = lignesALire().flatMap((l) => tous(LIRE_LA_SUITE, l)).filter((b) => !b.closest('[data-testid="quoted-message"]'));
      if (!boutons.length) return;
      boutons.forEach(cliquer);
      await attendre(() => boutons.every((b) => !b.isConnected), { delai: 1500, pas: 100 });
      await pause(150);
    }
  }
  /**
   * WhatsApp n'affiche que la fin d'une discussion (parfois un seul message) et retire de la page ce qui est loin de
   * l'écran : on remonte comme le ferait Teo, en notant au passage, jusqu'à avoir assez de messages ou jusqu'au début.
   * À petits pas : remonter d'un coup sautait des messages (relevé le 28/12/2026, onze d'un coup dans un groupe).
   * Dix secondes au plus, puis retour en bas.
   */
  async function remonter(limite) {
    const repere = (l) => l.getAttribute('data-id') || l.getAttribute('data-testid');
    const lus = [];
    const connus = new Set();
    const noter = async () => {
      await deplier(lignesMessages);
      const cadre = cadreMessages();
      const lignes = lignesMessages();
      const noues = lignes.findIndex((l) => connus.has(repere(l)));
      if (noues < 0 && lus.length) return false; // rien de connu à l'écran : on est allé trop haut
      const neufs = (L) => L.filter((l) => !connus.has(repere(l))).map((l) => (connus.add(repere(l)), lireMessage(l, cadre)));
      lus.unshift(...neufs(lignes.slice(0, Math.max(0, noues))));
      lus.push(...neufs(lignes.slice(Math.max(0, noues)))); // la première fois, ou arrivés pendant la lecture
      return true;
    };
    await noter();
    const zone = un(REPERES.messages);
    const fin = Date.now() + 10000;
    for (let vide = 0; zone && lus.length < limite && vide < 2 && Date.now() < fin; ) {
      const enHaut = zone.scrollTop <= 0;
      const avant = lus.length;
      zone.scrollTop = Math.max(0, zone.scrollTop - zone.clientHeight / 2);
      zone.dispatchEvent(new Event('scroll', { bubbles: true }));
      await attendre(() => lignesMessages().some((l) => !connus.has(repere(l))), { delai: enHaut ? 1800 : 150, pas: 50 });
      if (!(await noter())) {
        zone.scrollTop += zone.clientHeight * 0.75;
        await pause(200);
        await noter();
      }
      if (enHaut) vide = lus.length > avant ? 0 : vide + 1;
    }
    if (zone) zone.scrollTop = zone.scrollHeight;
    return lus;
  }
  /** Deux textes sont le même message si seuls changent les signes de mise en forme de WhatsApp et les espaces. */
  const fond = (t) => norme(t).replace(/[*_~`]/g, '').replace(/\s+/g, ' ').trim();

  function discussionAttendue(nom) {
    if (!un('#main') || !un(REPERES.titre)) refus('whatsapp_fermee', "Aucune discussion n'est ouverte dans WhatsApp : rien n'est parti.");
    const titre = titreOuvert();
    if (!nom || cle(titre) !== cle(nom)) refus('whatsapp_autre', "La discussion ouverte dans WhatsApp n'est pas celle demandée : rien n'est parti.");
    return titre;
  }

  return {
    /** Les discussions, de la plus récente à la plus ancienne : nom, heure, aperçu du dernier message, non-lus. */
    async discussions({ limite = 15, non_lues = false } = {}) {
      await pageVivante();
      const liste = un(REPERES.liste) || refus('whatsapp_page', PAGE);
      await fermerRecherche();
      liste.scrollTop = 0;
      await pause(200);
      const vues = new Map();
      const reperer = (d) => (Number.isNaN(d.place) ? `${d.nom}|${d.heure}|${d.apercu}` : d.place);
      const noter = () => lireRangees().forEach((d) => vues.has(reperer(d)) || vues.set(reperer(d), d));
      const retenues = () => [...vues.values()].sort((a, b) => (a.place || 0) - (b.place || 0)).filter((d) => !non_lues || d.non_lus);
      noter();
      // La liste n'affiche qu'une vingtaine de rangées à la fois : on la fait défiler comme le ferait Teo.
      for (let tour = 0; retenues().length < limite && tour < (non_lues ? 8 : 4); tour += 1) {
        const avant = liste.scrollTop;
        liste.scrollTop = avant + Math.round(liste.clientHeight * 0.85);
        await pause(300);
        if (liste.scrollTop === avant) break;
        noter();
      }
      liste.scrollTop = 0;
      if (!vues.size && !un(REPERES.grille)) refus('whatsapp_page', PAGE);
      return {
        discussions: retenues().slice(0, limite).map(({ nom, heure, apercu, non_lus }) => ({ nom, heure, apercu, non_lus })),
        en_tout: Number(un(REPERES.grille)?.getAttribute('aria-rowcount')) || null,
      };
    },

    /** Les discussions et les contacts dont le nom répond à la recherche de WhatsApp. Les messages trouvés sont écartés. */
    async chercher({ texte, limite = 12 } = {}) {
      await pageVivante();
      const mots = String(texte || '').trim();
      if (!mots) refus('whatsapp_nom', 'Il manque le nom à chercher.');
      const trouve = (await rechercher(mots)).filter((r) => r.genre !== 'message');
      await fermerRecherche();
      const dits = new Set();
      return { resultats: trouve.filter((r) => !dits.has(`${r.genre}|${r.nom}`) && dits.add(`${r.genre}|${r.nom}`)).slice(0, limite).map(({ nom, genre }) => ({ nom, genre })) };
    },

    /** Ouvre la discussion qui porte ce nom. Plusieurs réponses : on rend les choix, on n'ouvre rien. */
    async ouvrir({ nom } = {}) {
      await pageVivante();
      const voulu = cle(nom);
      if (!voulu) refus('whatsapp_nom', 'Il manque le nom de la discussion.');
      const trouve = (await rechercher(String(nom).trim())).filter((r) => r.genre !== 'message');
      const exactes = trouve.filter((r) => cle(r.nom) === voulu);
      // Sans nom exact : d'abord les discussions, contacts et groupes de Teo ; les personnes hors carnet seulement à défaut.
      const voisines = trouve.filter((r) => cle(r.nom).includes(voulu));
      const connues = voisines.filter((r) => r.genre !== 'hors_carnet');
      const proches = exactes.length ? exactes : connues.length ? connues : voisines;
      if (proches.length !== 1) {
        await fermerRecherche();
        if (!proches.length) return { erreur: 'whatsapp_introuvable', message: `Aucune discussion ni contact ne s'appelle « ${nom} » dans WhatsApp.` };
        return exactes.length
          ? { erreur: 'whatsapp_homonymes', message: `Plusieurs discussions ou contacts s'appellent exactement « ${nom} » dans WhatsApp : passez par le numéro de téléphone, ou Teo ouvre lui-même la bonne.` }
          : { erreur: 'whatsapp_plusieurs', message: 'Plusieurs discussions ou contacts correspondent.', choix: [...new Set(proches.map((r) => r.nom))].slice(0, 8) };
      }
      const [cible] = proches;
      // On clique le nom lui-même : le clic remonte jusqu'à l'élément qui l'écoute, quelle que soit la forme de la rangée
      // (celle d'une discussion, d'un contact ou de la discussion avec soi-même ne sont pas bâties pareil).
      cliquer(cible.titre);
      // La discussion avec soi-même s'affiche « Nom (You) » (« (Vous) » en français) : le titre porte ce suffixe, pas la rangée.
      const attendus = [cle(cible.nom), `${cle(cible.nom)} (you)`, `${cle(cible.nom)} (vous)`];
      const ouverte = await attendre(() => attendus.includes(cle(titreOuvert())), { delai: 6000 });
      await fermerRecherche();
      if (!ouverte) return { erreur: 'whatsapp_lent', message: `La discussion « ${cible.nom} » ne s'est pas ouverte dans WhatsApp. Rien n'est parti.` };
      return { ouverte: true, nom: titreOuvert(), exact: exactes.length === 1 };
    },

    /** Où en est la page : une discussion est-elle ouverte, laquelle, et qu'y a-t-il de tapé ? */
    discussion() {
      if (un('#main') && un(REPERES.titre)) return { ouverte: true, nom: titreOuvert(), saisie: saisieDe(zoneSaisie()) };
      // Un lien « écrire à ce numéro » vers un numéro sans compte WhatsApp finit sur un avis à un seul bouton
      // (relevé le 03/12/2026 : « The number +33… isn't on WhatsApp. », bouton « OK »). On le referme, comme le ferait Teo.
      const avis = un('[role="dialog"]') || un('[data-testid="confirm-popup"]');
      const boutons = avis ? tous('button, [role="button"]', avis) : [];
      const inconnu = boutons.length === 1 && /isn.t on whatsapp|not on whatsapp|pas sur whatsapp|pas de compte whatsapp|invalid|invalide/i.test(avis.textContent || '');
      if (inconnu) cliquer(boutons[0]);
      return inconnu ? { ouverte: false, inconnu: true } : { ouverte: false };
    },

    /** Les derniers messages de la discussion ouverte, en remontant autant qu'il faut (WhatsApp n'en affiche que la fin). */
    async lire({ limite = 20 } = {}) {
      await pageVivante();
      if (!un('#main') || !un(REPERES.titre)) return { erreur: 'whatsapp_fermee', message: "Aucune discussion n'est ouverte dans WhatsApp." };
      await attendre(() => lignesMessages().length, { delai: 2500 });
      await pause(300);
      const lus = await remonter(limite);
      return { nom: titreOuvert(), messages: lus.slice(-limite), affiches: lus.length };
    },

    /** Tape le texte dans la discussion ouverte, sans l'envoyer. Un brouillon de Teo n'est jamais remplacé. */
    async ecrire({ nom, texte } = {}) {
      await pageVivante();
      const titre = discussionAttendue(nom);
      const voulu = norme(texte).trim();
      if (!voulu) refus('whatsapp_saisie', 'Il manque le texte du message.');
      const zone = zoneSaisie() || refus('whatsapp_lecture_seule', `On ne peut pas écrire dans la discussion « ${titre} » (elle n'a pas de zone de saisie). Rien n'est parti.`);
      const deja = saisieDe(zone);
      if (deja === voulu) return { nom: titre, saisie: deja };
      if (deja) refus('whatsapp_brouillon', `Un texte est déjà tapé dans la discussion « ${titre} » : Teo l'envoie ou l'efface lui-même, puis la demande peut être refaite. Rien n'a été modifié.`);
      curseurALaFin(zone);
      await pause(120);
      const lignes = voulu.split('\n');
      for (let i = 0; i < lignes.length; i += 1) {
        if (i) document.execCommand('insertLineBreak');
        if (lignes[i]) document.execCommand('insertText', false, lignes[i]);
        await pause(40);
      }
      await pause(250);
      const tape = saisieDe(zoneSaisie());
      if (tape !== voulu) {
        if (tape) await viderSaisie(zoneSaisie());
        refus('whatsapp_saisie', "WhatsApp n'a pas pris le texte tel quel : rien n'est parti, la zone de saisie a été vidée.");
      }
      return { nom: titre, saisie: tape };
    },

    /** Clique le bouton d'envoi, seulement si la discussion et le texte tapé sont exactement ceux demandés. */
    async envoyer({ nom, texte } = {}) {
      await pageVivante();
      const titre = discussionAttendue(nom);
      const voulu = norme(texte).trim();
      const zone = zoneSaisie() || refus('whatsapp_lecture_seule', `On ne peut pas écrire dans la discussion « ${titre} ». Rien n'est parti.`);
      if (!voulu || saisieDe(zone) !== voulu) refus('whatsapp_saisie', "Le texte tapé dans WhatsApp n'est pas celui demandé : rien n'est parti.");
      const bouton = boutonEnvoyer() || refus('whatsapp_page', "Le bouton d'envoi de WhatsApp est introuvable : rien n'est parti, le texte reste tapé dans la discussion.");
      const repere = (l) => l.getAttribute('data-id') || l.getAttribute('data-testid');
      const avant = new Set(lignesMessages().map(repere));
      cliquer(bouton);
      const parti = await attendre(() => {
        if (saisieDe(zoneSaisie())) return null;
        const cadre = cadreMessages();
        return lignesMessages().filter((l) => !avant.has(repere(l))).map((l) => lireMessage(l, cadre)).find((m) => fond(m.texte) === fond(voulu)) || null;
      }, { delai: 10000, pas: 200 });
      if (parti) return { envoye: true, nom: titre, heure: parti.heure };
      if (saisieDe(zoneSaisie())) return { erreur: 'whatsapp_non_parti', message: "WhatsApp n'a pas envoyé le message : le texte est resté dans la zone de saisie. Ne recommencez pas avant que Teo ait regardé la page WhatsApp." };
      // La zone s'est vidée mais le message n'a pas été relu : on le dit, sans affirmer qu'il est affiché.
      return { envoye: true, nom: titre, heure: '', a_verifier: true };
    },

    /** Diagnostic : la page a-t-elle encore les repères dont les gestes se servent ? Des comptes, aucun nom, aucun texte. */
    reperes() {
      const compte = (s) => document.querySelectorAll(s).length;
      const rangee = un(REPERES.rangee);
      return {
        langue: document.documentElement.lang, visible: document.visibilityState, focus: document.hasFocus(),
        liste: compte(REPERES.liste), grille: compte(REPERES.grille), lignes_annoncees: Number(un(REPERES.grille)?.getAttribute('aria-rowcount')) || null,
        rangees: compte(REPERES.rangee), rangees_lues: lireRangees().length, recherche: compte(REPERES.recherche),
        dans_une_rangee: rangee ? { titre: compte('#pane-side [data-testid="cell-frame-title"] span[title]'), apercu: compte('#pane-side [data-testid="cell-frame-secondary"] span[title]'), heure: compte('#pane-side [data-testid="chat-list-timestamp"], #pane-side [data-testid="cell-frame-primary-detail"]'), a_cliquer: compte('#pane-side [data-testid="cell-frame-container"]'), non_lus: compte('#pane-side [data-testid="icon-unread-count"]') } : null,
        discussion_ouverte: compte('#main'), titre: compte(REPERES.titre), saisie: compte(REPERES.saisie), bouton_envoyer: boutonEnvoyer() ? 1 : 0,
        messages: compte(REPERES.message), messages_lus: lignesMessages().length, entetes: compte('#main [data-pre-plain-text]'), textes: compte('#main [data-testid="selectable-text"]'),
        boutons_du_pied: tous('#main footer button, #main footer [role="button"]').map((b) => b.getAttribute('data-testid') || (b.getAttribute('aria-label') ? 'aria' : b.tagName.toLowerCase())),
      };
    },

    /** Pour la mise au point seulement : la fenêtre n'appelle que les gestes de sa liste, jamais ceci. */
    interne: { rechercher, fermerRecherche, lireRangees, titreOuvert, zoneSaisie, saisieDe, viderSaisie, boutonEnvoyer, cle },
  };
})();
