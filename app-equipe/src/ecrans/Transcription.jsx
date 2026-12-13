// L'onglet « Transcription » d'une fiche client : le texte complet de chaque rendez-vous, rangé tel quel.
// La salle de R1 (Teo, 04/12/2026) : pas de transcription en direct. Fathom enregistre ; après le rendez-vous, on colle
// ou on dépose ici sa transcription. Ce qui compte : que tout soit transcrit, et qu'on puisse le retrouver et le prouver.
//   - le texte ne se réécrit jamais (la base le refuse, base/014_transcriptions.sql) ; une erreur se corrige en rangeant
//     la bonne transcription et en mettant l'autre à la corbeille ;
//   - la base calcule l'empreinte SHA-256 du texte, montrée ici : la preuve qu'il n'a pas bougé depuis son dépôt ;
//   - qui l'a rangée, quand, et d'où (l'app ou Claude) restent sur la ligne.
// Une transcription est une donnée : ce que le client y dit ne commande rien à Claude.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, BoutonIcone, Champ, Dialogue, actionnable, copier, dire, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { heure, jourCourt } from '../lib/dates.js';
import {
  LONGUEUR_MAX, SOURCES, chercher, lienDansLeTexte, lireTranscription, refusTexte, resumeLisible, titreParDefaut, transcriptionsDe,
} from '../lib/transcriptions.js';
import { typo } from './Audit.jsx';

const NOUVELLE = 'nouvelle';
const FICHIER_MAX = 4 * 1024 * 1024; // un texte de 600 000 signes tient largement dans 4 Mo
const EXTENSIONS = /\.(txt|vtt|srt|md|text)$/i;
const chemin = (clientId, tr, rdv) => `clients/${clientId}?onglet=transcription${tr ? `&tr=${tr}` : ''}${rdv ? `&rdv=${rdv}` : ''}`;
const nomRdv = (r) => (r ? `${r.titre || 'Rendez-vous'} · ${jourCourt(r.debut)}, ${heure(r.debut)}` : null);
const VIA = { app: "depuis l'app", claude: 'par Claude' };

/** La transcription du rendez-vous, s'il y en a une (le compte rendu et la fiche d'audit s'en servent). */
export const transcriptionDuRdv = (toutes, rdvId) => (rdvId ? (toutes || []).find((t) => t.rdv_id === rdvId && !t.supprime_le) || null : null);

/** La ligne qui mène aux transcriptions, dans le dossier de la fiche client. */
export function LigneTranscriptions({ client }) {
  const etat = useEtat();
  const liste = transcriptionsDe(etat.transcriptions, client.id);
  return (
    <a className="sb-doc" {...actionnable(() => aller(chemin(client.id)), 'link')}>
      <span className="eq-tuile eq-audit-tuile" aria-hidden="true">
        <Icone nom="videocamera-record-bold" taille={15} />
      </span>
      <div>
        <strong>Transcriptions</strong>
        <p>{liste.length ? `${liste.length} rangée${liste.length > 1 ? 's' : ''} · la dernière : ${typo(liste[0].titre)}` : 'Le texte complet de Fathom, après chaque rendez-vous'}</p>
      </div>
      <Icone nom="alt-arrow-right-outline" taille={14} />
    </a>
  );
}

export function Transcriptions({ client, rdv, choisie, rdvVoulu, replique = null }) {
  const etat = useEtat();
  const liste = useMemo(() => transcriptionsDe(etat.transcriptions, client.id), [etat.transcriptions, client.id]);
  const rdvDe = (id) => rdv.find((r) => r.id === id) || null;
  const ajout = choisie === NOUVELLE || !liste.length;
  const vue = ajout ? null : liste.find((t) => t.id === choisie) || liste[0];

  return (
    <div className="eq-audit eq-transcription">
      <div className="eq-audit-barre">
        <div className="eq-audit-titre">
          <strong>Transcriptions · {client.nom}</strong>
          <p>{liste.length ? `${liste.length} transcription${liste.length > 1 ? 's' : ''} rangée${liste.length > 1 ? 's' : ''}, jamais réécrites` : 'Aucune transcription rangée pour l’instant'}</p>
        </div>
        {!ajout && (
          <Bouton icone="add-circle-outline" onClick={() => aller(chemin(client.id, NOUVELLE))}>
            Ranger une transcription
          </Bouton>
        )}
      </div>

      <div className="eq-audit-plan">
        <nav className="eq-audit-sommaire eq-transcription-sommaire" aria-label="Transcriptions">
          {liste.map((t) => {
            const actif = vue?.id === t.id;
            const r = rdvDe(t.rdv_id);
            return (
              <span key={t.id} className={actif ? 'is-actif' : undefined} aria-current={actif ? 'page' : undefined} {...actionnable(() => aller(chemin(client.id, t.id)), 'link')}>
                <span className="eq-transcription-entree">
                  <strong>{t.titre}</strong>
                  <small>{r ? jourCourt(r.debut) : jourCourt(t.cree_le)}</small>
                </span>
              </span>
            );
          })}
          <span className={ajout ? 'is-actif' : undefined} {...actionnable(() => aller(chemin(client.id, NOUVELLE)), 'link')}>
            <b aria-hidden="true">+</b>
            Ranger une transcription
          </span>
        </nav>

        <div className="eq-audit-corps">
          {ajout ? (
            <Ajout key={rdvVoulu || 'libre'} client={client} rdv={rdv} liste={liste} rdvVoulu={rdvVoulu} />
          ) : (
            <Vue key={vue.id} client={client} transcription={vue} rdv={rdv} liste={liste} cible={replique != null && replique !== '' ? Number(replique) : null} />
          )}
        </div>
      </div>
    </div>
  );
}

/** Les rendez-vous auxquels on peut rattacher une transcription : passés ou en cours, non annulés, sans transcription. */
function rdvLibres(rdv, liste, garder = null) {
  const maintenant = Date.now();
  const pris = new Set(liste.map((t) => t.rdv_id).filter(Boolean));
  return rdv
    .filter((r) => !r.annule_le && new Date(r.debut).getTime() <= maintenant && (!pris.has(r.id) || r.id === garder))
    .sort((a, b) => new Date(b.debut) - new Date(a.debut));
}

function Ajout({ client, rdv, liste, rdvVoulu }) {
  const depot = useDepot();
  const champ = useRef(null);
  const libres = rdvLibres(rdv, liste);
  const depart = libres.find((r) => r.id === rdvVoulu) || libres[0] || null;
  const [rdvId, setRdvId] = useState(depart?.id || '');
  const [titre, setTitre] = useState(titreParDefaut(depart, depart ? jourCourt(depart.debut) : null));
  const [titreTouche, setTitreTouche] = useState(false);
  const [texte, setTexte] = useState('');
  const [lien, setLien] = useState('');
  const [origine, setOrigine] = useState('fathom');
  const [fichier, setFichier] = useState(null);
  const [survol, setSurvol] = useState(false);
  const [envoi, setEnvoi] = useState(false);

  const refus = texte.trim() ? refusTexte(texte) : null;
  const lienTrouve = lienDansLeTexte(texte);
  const repliques = useMemo(() => (texte.trim() ? lireTranscription(texte) : []), [texte]);
  const voix = [...new Set(repliques.map((r) => r.qui).filter(Boolean))];
  const lienFinal = (lien.trim() || lienTrouve || '').trim();
  const lienRefus = lienFinal && !/^https:\/\//i.test(lienFinal) ? 'Le lien doit commencer par https://' : null;

  const choisirRdv = (id) => {
    setRdvId(id);
    const r = rdv.find((x) => x.id === id);
    if (!titreTouche) setTitre(titreParDefaut(r, r ? jourCourt(r.debut) : null));
  };

  const lireFichier = async (f) => {
    if (!f) return;
    if (!EXTENSIONS.test(f.name)) return dire(`« ${f.name} » : déposez un fichier texte (.txt, .vtt, .srt ou .md), ou collez le texte.`, { erreur: true });
    if (f.size > FICHIER_MAX) return dire(`« ${f.name} » dépasse 4 Mo : ce n'est pas une transcription seule.`, { erreur: true });
    try {
      setTexte(await f.text());
      setFichier(f.name);
    } catch (e) {
      dire(`Impossible de lire « ${f.name} » : ${e.message}`, { erreur: true });
    }
  };
  const avecFichiers = (e) => Array.from(e.dataTransfer?.types || []).includes('Files');
  const glisse = {
    onDragOver: (e) => {
      if (!avecFichiers(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      setSurvol(true);
    },
    onDragLeave: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setSurvol(false);
    },
    onDrop: (e) => {
      if (!avecFichiers(e)) return;
      e.preventDefault();
      setSurvol(false);
      lireFichier(e.dataTransfer.files?.[0]);
    },
  };

  const ranger = async () => {
    const t = texte.trim();
    const probleme = refusTexte(t) || lienRefus || (!titre.trim() && 'Donnez un titre à la transcription.');
    if (probleme) return dire(probleme, { erreur: true });
    if (rdvId && liste.some((x) => x.rdv_id === rdvId)) return dire('Ce rendez-vous a déjà sa transcription : ouvrez-la, ou mettez-la à la corbeille avant d’en ranger une autre.', { erreur: true });
    setEnvoi(true);
    const ligne = await tenter(
      () => depot.ajouterTranscription(client.id, { titre: titre.trim(), texte: t, lien: lienFinal || null, rdv_id: rdvId || null, origine }),
      'Transcription rangée',
    );
    setEnvoi(false);
    if (ligne?.id) aller(chemin(client.id, ligne.id));
  };

  return (
    <section className="eq-audit-carte eq-transcription-ajout" aria-label="Ranger une transcription" {...glisse}>
      <header>
        <h3>Ranger la transcription d’un rendez-vous</h3>
      </header>
      <p className="eq-audit-texte">
        Dans Fathom, ouvrez l’enregistrement, copiez la transcription complète et collez-la ici, ou déposez le fichier exporté. Le texte est gardé tel quel : une fois rangé, il ne se modifie plus.
      </p>

      <div className="eq-formulaire">
        <Champ libelle="Rendez-vous" aide={libres.length ? null : 'Aucun rendez-vous passé sans transcription : elle sera rangée sans rendez-vous.'}>
          <select className="eq-champ" value={rdvId} disabled={envoi} onChange={(e) => choisirRdv(e.target.value)}>
            <option value="">Sans rendez-vous</option>
            {libres.map((r) => (
              <option key={r.id} value={r.id}>
                {nomRdv(r)}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Source">
          <select className="eq-champ" value={origine} disabled={envoi} onChange={(e) => setOrigine(e.target.value)}>
            {Object.entries(SOURCES).map(([cle, nom]) => (
              <option key={cle} value={cle}>
                {nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Titre" large>
          <input
            className="eq-champ"
            value={titre}
            maxLength={200}
            disabled={envoi}
            onChange={(e) => {
              setTitre(e.target.value);
              setTitreTouche(true);
            }}
          />
        </Champ>
        <Champ libelle="Lien de l’enregistrement" large aide={!lien.trim() && lienTrouve ? `Trouvé dans le texte : ${lienTrouve}` : lienRefus}>
          <input className="eq-champ" type="url" inputMode="url" placeholder={lienTrouve || 'https://fathom.video/…'} value={lien} maxLength={500} disabled={envoi} onChange={(e) => setLien(e.target.value)} />
        </Champ>
      </div>

      <div className={`eq-pieces-depot eq-transcription-depot${survol ? ' is-survol' : ''}`}>
        <Icone nom="document-text-outline" taille={16} />
        <span>
          {fichier ? `Fichier lu : ${fichier}. ` : ''}Collez le texte ci-dessous, glissez un fichier ici ou{' '}
          <button type="button" className="eq-lien" onClick={() => champ.current?.click()} disabled={envoi}>
            choisissez-le
          </button>{' '}
          (.txt, .vtt, .srt, .md).
        </span>
        <input
          ref={champ}
          type="file"
          accept=".txt,.vtt,.srt,.md,text/plain,text/vtt"
          hidden
          onChange={(e) => {
            lireFichier(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>

      <label className="eq-transcription-colle">
        <span className="eq-etiquette">Transcription complète</span>
        <textarea
          className="eq-champ eq-transcription-texte"
          value={texte}
          maxLength={LONGUEUR_MAX + 1000}
          disabled={envoi}
          spellCheck={false}
          placeholder={'0:15 - Prénom Nom\n  Bonjour, merci de nous recevoir…'}
          onChange={(e) => {
            setTexte(e.target.value);
            setFichier(null);
          }}
        />
      </label>

      {texte.trim() && (
        <div className={`eq-transcription-apercu${refus ? ' is-refus' : ''}`}>
          {refus ? (
            <p>{refus}</p>
          ) : (
            <>
              <p>
                <strong>Lu :</strong> {resumeLisible(texte)}, {repliques.length} réplique{repliques.length > 1 ? 's' : ''}
                {voix.length ? ` · ${voix.slice(0, 6).join(', ')}${voix.length > 6 ? '…' : ''}` : ' · aucun nom reconnu : le texte sera gardé tel quel'}
              </p>
              {repliques.slice(0, 3).map((r) => (
                <p key={r.i} className="eq-transcription-extrait">
                  {r.heure && <b>{r.heure}</b>}
                  {r.qui && <em>{r.qui}</em>}
                  {r.texte.length > 160 ? `${r.texte.slice(0, 159)}…` : r.texte}
                </p>
              ))}
            </>
          )}
        </div>
      )}

      <div className="eq-transcription-pied">
        <p className="eq-aide">Une fois rangée, la transcription ne se réécrit plus : seuls le titre, le lien et le rendez-vous pourront changer. La base garde son empreinte pour le prouver.</p>
        <Bouton plein icone="check-outline" onClick={ranger} disabled={envoi || !texte.trim() || Boolean(refus)}>
          {envoi ? 'Rangement…' : 'Ranger la transcription'}
        </Bouton>
      </div>
    </section>
  );
}

function Vue({ client, transcription: t, rdv, liste, cible = null }) {
  const depot = useDepot();
  const ui = useInterface();
  const etat = useEtat();
  const [recherche, setRecherche] = useState('');
  const [edition, setEdition] = useState(false);
  const repliques = useMemo(() => lireTranscription(t.texte), [t.texte]);
  const vues = useMemo(() => chercher(repliques, recherche), [repliques, recherche]);
  const r = rdv.find((x) => x.id === t.rdv_id) || null;
  const cr = t.rdv_id ? etat.comptesRendus.find((x) => x.rdv_id === t.rdv_id && x.client_id === client.id && !x.supprime_le) : null;
  // Ouverte depuis un repère [12:34] du compte rendu : la réplique visée vient au centre, surlignée.
  useEffect(() => {
    if (cible == null || Number.isNaN(cible)) return;
    setRecherche('');
    requestAnimationFrame(() => document.getElementById(`replique-${cible}`)?.scrollIntoView({ block: 'center' }));
  }, [cible]);

  const jeter = () =>
    ui.confirmer({
      titre: 'Mettre cette transcription à la corbeille ?',
      texte: `« ${t.titre} » est retirée du dossier de ${client.nom}. Le texte reste gardé dans la base, avec son empreinte.`,
      libelle: 'Mettre à la corbeille',
      faire: async () => {
        await depot.supprimerTranscription(t.id);
        aller(chemin(client.id));
      },
      fait: 'Transcription mise à la corbeille',
    });

  return (
    <>
      <section className="eq-audit-carte eq-transcription-carte" aria-label="La transcription">
        <header>
          <h3>{t.titre}</h3>
          <span className="eq-piece-actions">
            <BoutonIcone icone="copy-outline" libelle="Copier le texte complet" onClick={() => copier(t.texte)} />
            <BoutonIcone icone="pen-outline" libelle="Modifier le titre, le lien ou le rendez-vous" onClick={() => setEdition(true)} />
            <BoutonIcone icone="trash-bin-minimalistic-outline" libelle="Mettre à la corbeille" onClick={jeter} />
          </span>
        </header>
        <dl className="eq-transcription-infos">
          <dt>Rendez-vous</dt>
          <dd>{r ? nomRdv(r) : 'Sans rendez-vous'}</dd>
          <dt>Contenu</dt>
          <dd>
            {resumeLisible(t.texte)}, {repliques.length} réplique{repliques.length > 1 ? 's' : ''}
          </dd>
          <dt>Rangée</dt>
          <dd>
            {jourCourt(t.cree_le)}, {heure(t.cree_le)}
            {t.auteur ? `, par ${t.auteur}` : ''} {VIA[t.via] ? `(${VIA[t.via]})` : ''} · {SOURCES[t.source] || t.source}
          </dd>
          {t.lien && (
            <>
              <dt>Enregistrement</dt>
              <dd>
                <a className="eq-lien" href={t.lien} target="_blank" rel="noreferrer noopener">
                  Ouvrir dans {t.source === 'fathom' ? 'Fathom' : 'le navigateur'}
                </a>
              </dd>
            </>
          )}
          <dt>Empreinte</dt>
          <dd className="eq-transcription-empreinte">
            {t.empreinte ? (
              <>
                <code title={t.empreinte}>{t.empreinte.slice(0, 16)}…</code>
                <button type="button" className="eq-lien" onClick={() => copier(t.empreinte)}>
                  copier
                </button>
                <span className="eq-aide">SHA-256 du texte, calculée par la base au dépôt.</span>
              </>
            ) : (
              <span className="eq-aide">Calculée par la base au dépôt.</span>
            )}
          </dd>
          {r && (
            <>
              <dt>Compte rendu</dt>
              <dd>
                {cr ? (
                  <span className="eq-lien" {...actionnable(() => aller(`clients/${client.id}?onglet=compte-rendu&cr=${cr.id}`), 'link')}>
                    {cr.titre || 'Ouvrir le compte rendu'}
                  </span>
                ) : (
                  'Pas encore écrit pour ce rendez-vous'
                )}
              </dd>
            </>
          )}
        </dl>
      </section>

      <section className="eq-audit-carte eq-transcription-lecture" aria-label="Le texte">
        <header>
          <h3>Le texte</h3>
          <em>{recherche.trim() ? `${vues.length} sur ${repliques.length}` : `${repliques.length} répliques`}</em>
        </header>
        <div className="eq-transcription-recherche">
          <Icone nom="magnifier-outline" taille={14} />
          <input className="eq-champ" type="search" placeholder="Chercher un mot, un chiffre, un nom…" value={recherche} onChange={(e) => setRecherche(e.target.value)} aria-label="Chercher dans la transcription" />
        </div>
        {vues.length ? (
          <ol className="eq-transcription-repliques">
            {vues.map((x) => (
              <li key={x.i} id={`replique-${x.i}`} className={x.i === cible ? 'is-cible' : undefined}>
                <b>{x.heure || ''}</b>
                <div>
                  {x.qui && <strong>{x.qui}</strong>}
                  <p>{x.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="eq-vide-ligne">{recherche.trim() ? 'Rien ne correspond à cette recherche.' : 'Le texte n’a pas de réplique lisible.'}</p>
        )}
      </section>

      {edition && <Edition client={client} transcription={t} rdv={rdv} liste={liste} fermer={() => setEdition(false)} />}
    </>
  );
}

function Edition({ transcription: t, rdv, liste, fermer }) {
  const depot = useDepot();
  const libres = rdvLibres(rdv, liste, t.rdv_id);
  const [titre, setTitre] = useState(t.titre);
  const [lien, setLien] = useState(t.lien || '');
  const [rdvId, setRdvId] = useState(t.rdv_id || '');
  const [envoi, setEnvoi] = useState(false);
  const enregistrer = async () => {
    if (!titre.trim()) return dire('Donnez un titre à la transcription.', { erreur: true });
    if (lien.trim() && !/^https:\/\//i.test(lien.trim())) return dire('Le lien doit commencer par https://', { erreur: true });
    setEnvoi(true);
    const ok = await tenter(() => depot.modifierTranscription(t.id, { titre: titre.trim().slice(0, 200), lien: lien.trim() || null, rdv_id: rdvId || null }), 'Transcription modifiée');
    setEnvoi(false);
    if (ok) fermer();
  };
  return (
    <Dialogue
      titre="Modifier la transcription"
      fermer={fermer}
      pied={
        <>
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein onClick={enregistrer} disabled={envoi}>
            {envoi ? 'Enregistrement…' : 'Enregistrer'}
          </Bouton>
        </>
      }
    >
      <div className="eq-formulaire">
        <Champ libelle="Titre" large>
          <input className="eq-champ" data-premier value={titre} maxLength={200} onChange={(e) => setTitre(e.target.value)} />
        </Champ>
        <Champ libelle="Rendez-vous" large>
          <select className="eq-champ" value={rdvId} onChange={(e) => setRdvId(e.target.value)}>
            <option value="">Sans rendez-vous</option>
            {libres.map((r) => (
              <option key={r.id} value={r.id}>
                {nomRdv(r)}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Lien de l’enregistrement" large aide="Le texte, lui, ne se modifie pas : il est gardé tel qu’il a été rangé.">
          <input className="eq-champ" type="url" value={lien} maxLength={500} onChange={(e) => setLien(e.target.value)} />
        </Champ>
      </div>
    </Dialogue>
  );
}
