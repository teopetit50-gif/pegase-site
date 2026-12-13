// Mail : la boîte Google de la personne, lue en direct. L'image de référence n'a pas d'écran Mail :
// il est composé avec ses filets, ses tailles de texte et ses couleurs, comme l'agenda (DESIGN.md § 15).
// À gauche les conversations, à droite la conversation ouverte, ou le message qu'on écrit.
// On peut répondre et écrire d'ici (texte seul) ; rien n'est supprimé ni marqué comme lu.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Entete } from '../coquille/Entete.jsx';
import { Icone } from '../coquille/Icone.jsx';
import { Avatar, Bouton, BoutonIcone, Champ, actionnable, dire, tenter } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { relier, useGoogle } from '../google/lien.js';
import { BOITES, envoyerMessage, lireFil, listerFils, planReponse, repondreAuFil } from '../google/mail.js';
import { aujourdHui, cleJour, heure, jourBref, jourCourt } from '../lib/dates.js';
import { aller } from '../lib/route.js';
import { brouillonDeRelance } from '../lib/relances.js';
import { mailDuCompteRendu } from '../lib/compte-rendu.js';

const memoire = { recherche: '' };
const quand = (date) => (date ? (cleJour(new Date(date)) === aujourdHui() ? heure(date) : jourBref(date)) : '');
const taille = (octets) => (octets > 1048576 ? `${(octets / 1048576).toFixed(1).replace('.', ',')} Mo` : `${Math.max(1, Math.round(octets / 1024))} Ko`);

// Le cadre qui montre un message : ni script, ni formulaire, ni ressource distante (voir src/google/mail.js).
const STYLE_CADRE = 'html{overflow-x:auto;overflow-y:hidden}body{margin:0;font:13px/1.55 -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;color:#202020;overflow-wrap:anywhere}img{max-width:100%;height:auto}table{max-width:100%}a{color:#171717}blockquote{margin:8px 0;padding-left:10px;border-left:2px solid #e5e5e5;color:#737373}pre{white-space:pre-wrap}';
function CorpsHtml({ html }) {
  const cadre = useRef(null);
  const [hauteur, setHauteur] = useState(80);
  const source = useMemo(() => `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>${STYLE_CADRE}</style></head><body>${html}</body></html>`, [html]);
  const mesurer = () => {
    const doc = cadre.current?.contentDocument;
    if (doc) setHauteur(Math.min(Math.max(doc.documentElement.scrollHeight, 40), 30000));
  };
  return <iframe ref={cadre} className="eq-mail-cadre" title="Contenu du message" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox" srcDoc={source} style={{ height: hauteur }} onLoad={mesurer} />;
}

function Message({ message, ouvert, basculer }) {
  const destinataires = [...message.a, ...message.cc].map((p) => p.nom).join(', ');
  return (
    <article className={`eq-mail-message${ouvert ? ' is-ouvert' : ''}`}>
      <header {...actionnable(basculer)} aria-expanded={ouvert}>
        <Avatar nom={message.de.nom} />
        <div>
          <strong>{message.de.nom}</strong>
          <small>{ouvert ? `${message.de.email}${destinataires ? ` · à ${destinataires}` : ''}` : message.texte.slice(0, 140)}</small>
        </div>
        <time>{message.date && `${jourCourt(message.date)}, ${heure(message.date)}`}</time>
      </header>
      {ouvert && (
        <div className="eq-mail-corps">
          {message.html ? <CorpsHtml html={message.html} /> : <p className="eq-mail-texte">{message.texte}</p>}
          {message.images > 0 && <p className="eq-mail-note">{message.images > 1 ? `${message.images} images distantes ne sont pas chargées` : 'Une image distante n\'est pas chargée'} (elles servent souvent à savoir si le message a été ouvert).</p>}
          {message.pieces.length > 0 && (
            <ul className="eq-mail-pieces" aria-label="Pièces jointes">
              {message.pieces.map((p, i) => (
                <li key={i}>
                  <Icone nom="document-text-outline" taille={14} />
                  {p.nom} <small>{taille(p.taille)}</small>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}

/** Un envoi : on dit s'il est parti, et pourquoi s'il ne l'est pas. */
async function envoyerEtDire(faire, reussite) {
  try {
    const parti = await faire();
    dire(reussite);
    return parti ?? true;
  } catch (e) {
    dire(`Le message n'est pas parti : ${e.message}`, { erreur: true });
    return false;
  }
}

/** Le droit d'envoyer se donne sur la page de Google : tant qu'il manque, on dit comment le donner. */
function SansEnvoi({ compte }) {
  return (
    <p className="eq-mail-note eq-mail-accord">
      Pour répondre et écrire d&apos;ici, Google doit vous demander votre accord pour l&apos;envoi.{' '}
      <Bouton icone="link-outline" onClick={() => tenter(() => relier(compte))}>
        Autoriser l&apos;envoi
      </Bouton>
    </p>
  );
}

/** Répondre dans la conversation ouverte : on voit à qui la réponse part avant d'écrire. */
function Reponse({ fil, compte, fini }) {
  const [aTous, setATous] = useState(false);
  const [texte, setTexte] = useState('');
  const [envoi, setEnvoi] = useState(false);
  const zone = useRef(null);
  const plan = useMemo(() => planReponse(fil, { aTous, compte }), [fil, aTous, compte]);
  useEffect(() => zone.current?.focus(), []);
  const envoyer = async () => {
    setEnvoi(true);
    const parti = await envoyerEtDire(() => repondreAuFil(fil.id, { texte, aTous, compte }), 'Réponse envoyée');
    setEnvoi(false);
    if (parti) fini(true);
  };
  return (
    <div className="eq-mail-ecrire" aria-label="Répondre">
      <p className="eq-mail-pour">
        <strong>À</strong> {plan.a.join(', ') || '—'}
        {plan.cc.length > 0 && (
          <>
            {' · '}
            <strong>Copie</strong> {plan.cc.join(', ')}
          </>
        )}
      </p>
      {plan.plusieurs && (
        <label className="eq-mail-tous">
          <input type="checkbox" checked={aTous} onChange={(e) => setATous(e.target.checked)} /> Répondre à tous
        </label>
      )}
      <textarea ref={zone} className="eq-champ" value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Votre réponse" aria-label="Votre réponse" />
      <div className="eq-mail-pied">
        <Bouton onClick={() => fini(false)}>Annuler</Bouton>
        <Bouton plein icone="arrow-right-up-outline" disabled={envoi || !texte.trim() || !plan.a.length} onClick={envoyer}>
          {envoi ? 'Envoi…' : 'Envoyer'}
        </Bouton>
      </div>
    </div>
  );
}

/**
 * Un message neuf, écrit dans le volet de droite. `depart` : le brouillon d'une relance (écran Aujourd'hui) ou le mail de suivi
 * d'un compte rendu, à relire ; `depart.titre` nomme ce qu'on relit. Rien ne part sans le clic sur Envoyer.
 */
function Redaction({ fini, depart }) {
  const [a, setA] = useState(depart?.a || '');
  const [cc, setCc] = useState('');
  const [objet, setObjet] = useState(depart?.objet || '');
  const [texte, setTexte] = useState(depart?.texte || '');
  const [envoi, setEnvoi] = useState(false);
  const premier = useRef(null);
  useEffect(() => premier.current?.focus(), []);
  const envoyer = async () => {
    setEnvoi(true);
    const parti = await envoyerEtDire(() => envoyerMessage({ a, cc, objet, texte }), 'Message envoyé');
    setEnvoi(false);
    if (parti) fini(parti);
  };
  return (
    <>
      <div className="eq-mail-titre">
        <div>
          <h2>{depart ? depart.titre || 'Relance à relire' : 'Nouveau message'}</h2>
          <p>Il part de votre adresse, en texte seul, sans pièce jointe{depart ? ', quand vous cliquez sur Envoyer' : ''}.</p>
        </div>
      </div>
      <div className="eq-mail-ecrire" aria-label="Nouveau message">
        <div className="eq-formulaire">
          <Champ libelle="À" large>
            <input ref={premier} className="eq-champ" type="text" value={a} onChange={(e) => setA(e.target.value)} placeholder="adresse@exemple.fr, séparées par des virgules" />
          </Champ>
          <Champ libelle="Copie" large>
            <input className="eq-champ" type="text" value={cc} onChange={(e) => setCc(e.target.value)} />
          </Champ>
          <Champ libelle="Objet" large>
            <input className="eq-champ" type="text" value={objet} onChange={(e) => setObjet(e.target.value)} />
          </Champ>
          <Champ libelle="Message" large>
            <textarea className="eq-champ eq-mail-zone" value={texte} onChange={(e) => setTexte(e.target.value)} />
          </Champ>
        </div>
        <div className="eq-mail-pied">
          <Bouton onClick={() => fini(null)}>Annuler</Bouton>
          <Bouton plein icone="arrow-right-up-outline" disabled={envoi || !a.trim() || !objet.trim() || !texte.trim()} onClick={envoyer}>
            {envoi ? 'Envoi…' : 'Envoyer'}
          </Bouton>
        </div>
      </div>
    </>
  );
}

function Lecture({ id, compte, envoiAccorde }) {
  const etat = useEtat();
  const [fil, setFil] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [ouverts, setOuverts] = useState(new Set());
  const [reponse, setReponse] = useState(false);
  const [relu, setRelu] = useState(0);
  useEffect(() => {
    let courant = true; // l'écran est recréé à chaque conversation (key) : rien à remettre à zéro ici
    lireFil(id, { force: relu > 0 })
      .then((lu) => {
        if (!courant) return;
        setFil(lu);
        // Ouverts d'emblée : le dernier message, et ceux qui ne sont pas encore lus.
        setOuverts(new Set(lu.messages.filter((m, i) => m.nonLu || i === lu.messages.length - 1).map((m) => m.id)));
      })
      .catch((e) => courant && setErreur(e.message));
    return () => {
      courant = false;
    };
  }, [id, relu]);

  if (erreur) return <div className="eq-vide">{erreur}</div>;
  if (!fil) return <div className="eq-vide">Lecture de la conversation…</div>;
  const fiche = etat.clients.find((c) => c.email && fil.messages.some((m) => m.de.email === c.email.trim().toLowerCase() || m.a.some((p) => p.email === c.email.trim().toLowerCase())));
  const lien = compte ? fil.lien.replace('/u/0/', `/u/${encodeURIComponent(compte)}/`) : fil.lien;
  const basculer = (idMessage) => setOuverts((avant) => {
    const suite = new Set(avant);
    if (!suite.delete(idMessage)) suite.add(idMessage);
    return suite;
  });
  return (
    <>
      <div className="eq-mail-titre">
        <div>
          <h2>{fil.sujet}</h2>
          <p>
            {fil.nombre > 1 ? `${fil.nombre} messages` : '1 message'}
            {fiche && (
              <>
                {' · Fiche client : '}
                <span className="eq-lien" {...actionnable(() => aller(`clients/${fiche.id}`), 'link')}>{fiche.nom}</span>
              </>
            )}
          </p>
        </div>
        <a className="eq-bouton" href={lien} target="_blank" rel="noreferrer noopener">
          <Icone nom="arrow-right-up-outline" taille={14} />
          Ouvrir dans Gmail
        </a>
      </div>
      {fil.messages.map((m) => (
        <Message key={m.id} message={m} ouvert={ouverts.has(m.id)} basculer={() => basculer(m.id)} />
      ))}
      {reponse ? (
        <Reponse fil={fil} compte={compte} fini={(parti) => { setReponse(false); if (parti) setRelu((n) => n + 1); }} />
      ) : (
        <div className="eq-mail-actions">
          {envoiAccorde ? (
            <Bouton icone="pen-outline" onClick={() => setReponse(true)}>
              Répondre
            </Bouton>
          ) : (
            <SansEnvoi compte={compte} />
          )}
          <p className="eq-mail-note">Lire un message ici ne le marque pas comme lu.</p>
        </div>
      )}
    </>
  );
}

/** Ce qu'on montre tant que la boîte n'est pas lisible : pourquoi, et quoi faire. */
function Seuil({ lien, compte }) {
  const bouton = (libelle) => (
    <Bouton plein icone="link-outline" onClick={() => tenter(() => relier(compte))}>
      {libelle}
    </Bouton>
  );
  if (!lien.connu) return <div className="eq-vide">Lecture du lien avec Google…</div>;
  if (!lien.disponible) return <div className="eq-vide">La boîte mail se lit dans l&apos;app installée sur le Mac.</div>;
  if (!lien.configure) return <div className="eq-vide">Cette version de l&apos;app n&apos;est pas encore déclarée chez Google : la boîte mail n&apos;est pas lisible pour l&apos;instant.</div>;
  if (!lien.relie) {
    return (
      <div className="eq-vide eq-vide-action">
        <p>Reliez votre compte Google pour lire votre boîte mail ici et y répondre. L&apos;app ne peut ni supprimer un message, ni le marquer comme lu.</p>
        {bouton('Relier Google')}
      </div>
    );
  }
  return (
    <div className="eq-vide eq-vide-action">
      <p>L&apos;accès à la boîte mail n&apos;a pas été accordé sur la page de Google. Reliez de nouveau le compte en cochant la lecture de Gmail.</p>
      {bouton('Relier de nouveau')}
    </div>
  );
}

export function Mail({ route }) {
  const etat = useEtat();
  const lien = useGoogle();
  const actif = lien.relie && lien.mail;
  const [texte, setTexte] = useState(memoire.recherche);
  const [recherche, setRecherche] = useState(memoire.recherche);
  const [lues, setLues] = useState({}); // « compte|boîte|recherche » → { liste, erreur }
  const [travail, setTravail] = useState(false);
  const [redaction, setRedaction] = useState(false);
  const depot = useDepot();
  // Une relance ouverte depuis l'écran Aujourd'hui (mail?relance=…) : son brouillon s'écrit à droite, à relire.
  const relance = route.relance ? etat.relances.find((r) => r.id === route.relance && r.statut === 'a_valider') : null;
  // Le mail de suivi d'un compte rendu (mail?cr=…) : son brouillon s'écrit à droite ; une fois parti, le compte rendu garde le texte.
  const suivi = route.cr ? etat.comptesRendus.find((x) => x.id === route.cr && !x.mail_envoye_le) : null;
  const depart = useMemo(() => {
    if (relance) return brouillonDeRelance(relance, etat.clients.find((c) => c.id === relance.client_id));
    if (!suivi) return null;
    const mail = mailDuCompteRendu(suivi.contenu);
    const fiche = etat.clients.find((c) => c.id === suivi.client_id);
    return mail ? { titre: 'Mail de suivi à relire', a: fiche?.email || '', objet: mail.objet, texte: mail.texte } : null;
  }, [relance, suivi, etat.clients]);
  const ecrit = redaction || Boolean(depart && lien.envoi);
  const cle = `${lien.compte}|${route.boite}|${recherche}`;
  const { liste = null, erreur = null } = lues[cle] || {};

  useEffect(() => {
    memoire.recherche = recherche;
    if (!actif) return undefined;
    let courant = true;
    listerFils({ boite: route.boite, recherche })
      .then((lue) => courant && setLues((avant) => ({ ...avant, [cle]: { liste: lue } })))
      .catch((e) => courant && setLues((avant) => ({ ...avant, [cle]: { erreur: e.message } })));
    return () => {
      courant = false;
    };
  }, [actif, cle, route.boite, recherche]);
  /** À la demande : relire la boîte, ou lire la page suivante. Un échec est dit, la liste affichée reste. */
  const lire = async (options) => {
    setTravail(true);
    await tenter(async () => {
      const lue = await listerFils({ boite: route.boite, recherche, ...options });
      setLues((avant) => ({ ...avant, [cle]: { liste: lue } }));
    });
    setTravail(false);
  };

  const versFil = (id) => aller(`mail${id ? `/${id}` : ''}?boite=${route.boite}`);
  const finiRedaction = async (parti) => {
    const brouillonDuSuivi = Boolean(suivi) && !redaction; // « Nouveau message » ouvert par-dessus : ce n'est pas le mail de suivi
    setRedaction(false);
    if (parti) {
      lire({ force: true });
      // Le mail de relance est parti : la relance est faite, comme si la personne avait cliqué sur « Fait ».
      if (relance) tenter(() => depot.faireRelance(relance.id), 'Relance faite : notée dans le suivi de la fiche');
    }
    if (brouillonDuSuivi) {
      // Le mail de suivi est parti : le compte rendu garde le texte tel qu'il est parti, sa date, son auteur et son fil.
      if (parti) {
        await tenter(
          () => depot.marquerMailEnvoye(suivi.id, { objet: parti.objet, a: [].concat(parti.a || []).join(', '), texte: parti.texte, via: 'app', fil: parti.fil }),
          'Mail de suivi parti : gardé dans le compte rendu',
        );
      }
      aller(`clients/${suivi.client_id}?onglet=compte-rendu&cr=${suivi.id}`);
      return;
    }
    if (parti?.fil) aller(`mail/${parti.fil}?boite=envoyes`);
    else if (route.relance || route.cr) aller(`mail?boite=${route.boite}`);
  };
  const nonLus = liste?.fils.filter((f) => f.nonLu).length || 0;
  const ligne = !actif ? 'Votre boîte Google' : [lien.compte, liste ? (nonLus ? `${nonLus} non lu${nonLus > 1 ? 's' : ''} dans cette page` : 'tout est lu dans cette page') : null].filter(Boolean).join(' · ');

  return (
    <>
      <Entete
        icone="inbox-line-bold"
        titre="Mail"
        ligne={ligne}
        onglets={actif ? Object.entries(BOITES).map(([cle, b]) => [cle, b.nom]) : undefined}
        courant={route.boite}
        surOnglet={(boite) => aller(`mail?boite=${boite}`)}
        libelleOnglets="Boîte affichée"
      />
      {!actif ? (
        <Seuil lien={lien} compte={etat.compte?.email} />
      ) : (
        <>
          <div className="eq-outils">
            <label className="eq-recherche">
              <Icone nom="magnifier-outline" taille={14} />
              <input type="text" value={texte} onChange={(e) => setTexte(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && setRecherche(texte.trim())} placeholder="Chercher dans la boîte, puis Entrée" aria-label="Chercher dans la boîte mail" spellCheck={false} />
            </label>
            {recherche && (
              <Bouton onClick={() => { setTexte(''); setRecherche(''); }}>
                Effacer la recherche
              </Bouton>
            )}
            <BoutonIcone icone="refresh-outline" libelle="Relire la boîte" onClick={() => lire({ force: true })} />
            {travail && <span className="eq-mail-travail">Lecture…</span>}
            <span className="eq-pousse" />
            <Bouton plein icone="pen-outline" onClick={() => (lien.envoi ? setRedaction(true) : dire("L'envoi n'est pas encore autorisé : ouvrez une conversation et cliquez sur « Autoriser l'envoi ».", { erreur: true }))}>
              Nouveau message
            </Bouton>
          </div>
          <div className="eq-mail">
            <div className="eq-mail-liste" aria-label="Conversations">
              {erreur && <div className="eq-vide">{erreur}</div>}
              {!erreur && liste && !liste.fils.length && <div className="eq-vide">{recherche ? 'Aucune conversation ne correspond.' : 'Aucune conversation ici.'}</div>}
              {!erreur && !liste && <div className="eq-vide">Lecture de la boîte…</div>}
              {liste?.fils.map((f) => (
                <div key={f.id} className={`eq-mail-fil${f.nonLu ? ' is-nonlu' : ''}${f.id === route.fil && !ecrit ? ' is-actif' : ''}`} {...actionnable(() => { setRedaction(false); versFil(f.id); }, 'link')} aria-current={f.id === route.fil && !ecrit ? 'true' : undefined}>
                  <div>
                    <strong>{route.boite === 'envoyes' ? `À : ${f.a.map((p) => p.nom).join(', ') || '—'}` : f.de.nom || '—'}</strong>
                    {f.nombre > 1 && <em>{f.nombre}</em>}
                    <time>{quand(f.date)}</time>
                  </div>
                  <p>{f.sujet}</p>
                  <small>{f.extrait}</small>
                </div>
              ))}
              {liste?.suite && (
                <div className="eq-mail-suite">
                  <Bouton onClick={() => lire({ suite: true })}>Conversations plus anciennes</Bouton>
                </div>
              )}
            </div>
            <div className="eq-mail-lecture">
              {ecrit ? (
                <Redaction key={depart && !redaction ? (relance || suivi).id : 'neuf'} depart={!redaction ? depart : null} fini={finiRedaction} />
              ) : route.fil ? (
                <Lecture key={route.fil} id={route.fil} compte={lien.compte} envoiAccorde={lien.envoi} />
              ) : (
                <div className="eq-vide">Choisissez une conversation à gauche pour la lire ici.</div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
