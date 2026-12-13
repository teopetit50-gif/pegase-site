// Un faux Google en mémoire, pour la recette des écrans (node build.mjs --recette …). Il n'existe pas dans l'app livrée.
// Il répond comme la fenêtre Mac : mêmes messages, mêmes formes que l'agenda et la boîte de Google.
// Données attendues : { compte, relie, agenda, mail, evenements: [événements Google], fils: [fils Gmail complets] }.
export function creerFauxGoogle(depart) {
  const base = structuredClone(depart);
  const evenements = (base.evenements ||= []);
  const fils = (base.fils ||= []);
  let relie = base.relie !== false;
  const envois = [];
  const etat = () => ({ configure: true, relie, agenda: relie && base.agenda !== false, mail: relie && base.mail !== false, envoi: relie && base.envoi !== false, ...(relie && base.compte ? { compte: base.compte } : {}) });
  const ok = (corps, statut = 200) => ({ statut, corps });
  const absent = () => ({ statut: 404, corps: { error: { code: 404, message: 'Not Found' } } });
  const debut = (e) => new Date(e.start.dateTime || `${e.start.date}T00:00:00`).getTime();
  const fin = (e) => new Date(e.end.dateTime || `${e.end.date}T00:00:00`).getTime();

  function agenda(methode, chemin, requete, corps) {
    const id = chemin.split('/')[3];
    if (chemin === 'calendars/primary') return ok({ id: base.compte, summary: base.compte });
    if (methode === 'GET' && !id) {
      const min = requete.timeMin ? new Date(requete.timeMin).getTime() : -Infinity;
      const max = requete.timeMax ? new Date(requete.timeMax).getTime() : Infinity;
      const items = evenements.filter((e) => fin(e) > min && debut(e) < max && (requete.showDeleted === 'true' || e.status !== 'cancelled')).sort((a, b) => debut(a) - debut(b));
      return ok({ items: structuredClone(items) });
    }
    if (methode === 'POST') {
      const cree = { id: crypto.randomUUID().replaceAll('-', ''), status: 'confirmed', htmlLink: 'https://calendar.google.com/calendar/', ...corps, updated: new Date().toISOString() };
      evenements.push(cree);
      return ok(structuredClone(cree));
    }
    const evenement = evenements.find((e) => e.id === id);
    if (!evenement) return absent();
    if (methode === 'PATCH') Object.assign(evenement, corps, { updated: new Date().toISOString() });
    if (methode === 'DELETE') {
      Object.assign(evenement, { status: 'cancelled', updated: new Date().toISOString() });
      return { statut: 204, texte: '' };
    }
    return ok(structuredClone(evenement));
  }

  /** Un envoi : le message brut est relu, rangé dans son fil (ou un fil neuf) et gardé pour la recette (window.__fauxGoogle.envois). */
  function envoyer(corps) {
    if (base.envoi === false) return { statut: 403, corps: { error: { code: 403, message: 'Request had insufficient authentication scopes.', status: 'PERMISSION_DENIED' } } };
    const brut = new TextDecoder().decode(Uint8Array.from(atob(String(corps?.raw || '').replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));
    const [tete, ...reste] = brut.split('\r\n\r\n');
    const headers = tete.replace(/\r\n[ \t]+/g, ' ').split('\r\n').map((l) => ({ name: l.slice(0, l.indexOf(':')), value: l.slice(l.indexOf(':') + 1).trim() }));
    const decode = (v) => v.replace(/=\?UTF-8\?B\?([^?]*)\?=\s*/g, (_, b) => new TextDecoder().decode(Uint8Array.from(atob(b), (c) => c.charCodeAt(0))));
    headers.forEach((h) => { h.value = decode(h.value); });
    headers.push({ name: 'From', value: base.compte }, { name: 'Date', value: new Date().toUTCString() });
    const texte = new TextDecoder().decode(Uint8Array.from(atob(reste.join('').replace(/\s+/g, '')), (c) => c.charCodeAt(0)));
    const id = crypto.randomUUID().replaceAll('-', '').slice(0, 16);
    let fil = fils.find((f) => f.id === corps.threadId);
    if (!fil) fils.unshift((fil = { id: corps.threadId || id, messages: [] }));
    const message = { id, threadId: fil.id, labelIds: ['SENT'], snippet: texte.slice(0, 120), internalDate: String(Date.now()), payload: { mimeType: 'text/plain', headers, body: { data: btoa(String.fromCharCode(...new TextEncoder().encode(texte))).replace(/\+/g, '-').replace(/\//g, '_') } } };
    fil.messages.push(message);
    envois.push({ fil: fil.id, entetes: Object.fromEntries(headers.map((h) => [h.name, h.value])), texte, brut });
    return ok({ id, threadId: fil.id, labelIds: ['SENT'] });
  }

  function mail(chemin, requete, methode, corps) {
    if (methode === 'POST') return chemin === 'messages/send' ? envoyer(corps) : absent();
    const [sorte, id] = chemin.split('/');
    if (sorte === 'profile') return ok({ emailAddress: base.compte });
    if (sorte === 'labels') return ok({ labels: [{ id: 'INBOX', name: 'INBOX', type: 'system' }] });
    if (sorte === 'threads' && !id) {
      const mots = (requete.q || '').toLowerCase().split(/\s+/).filter(Boolean);
      const libelles = [requete.labelIds].flat().filter(Boolean);
      const trouves = fils.filter((f) => {
        const texte = JSON.stringify(f.messages.map((m) => [m.snippet, m.payload?.headers])).toLowerCase();
        return f.messages.some((m) => libelles.every((l) => m.labelIds?.includes(l))) && mots.every((mot) => texte.includes(mot));
      });
      return ok({ threads: trouves.map((f) => ({ id: f.id, snippet: f.messages.at(-1)?.snippet || '', historyId: '1' })), resultSizeEstimate: trouves.length });
    }
    const source = sorte === 'threads' ? fils.find((f) => f.id === id) : fils.flatMap((f) => f.messages).find((m) => m.id === id);
    return source ? ok(structuredClone(source)) : absent();
  }

  async function faux(message) {
    if (message.action === 'etat') return etat();
    if (message.action === 'relier') {
      relie = true;
      setTimeout(() => window.omegaGoogleChange?.(null), 0);
      return { parti: true };
    }
    if (message.action === 'delier') {
      relie = false;
      return etat();
    }
    if (!relie) return { erreur: 'google_non_relie', message: "Google n'est pas relié à cette app." };
    return message.api === 'agenda' ? agenda(message.methode, message.chemin, message.requete || {}, message.corps) : mail(message.chemin, message.requete || {}, message.methode, message.corps);
  }
  faux.envois = envois;
  return faux;
}
