// Les fenêtres de saisie : un rendez-vous (voir, créer, modifier, supprimer avec confirmation) et une fiche client.
import { useEffect, useMemo, useState } from 'react';
import { Bouton, Champ, Confirmation, Dialogue, Statut, actionnable, dire, ouRien, tenter } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { aujourdHui, champHeure, cleJour, finRdv, heure, instant, jourCourt } from '../lib/dates.js';
import { ETAPES, ORDRE_STATUTS, STATUTS, TYPES_RDV } from '../lib/libelles.js';
import { lireAgenda } from '../google/agenda.js';
import { useGoogle } from '../google/lien.js';
import { etatAudit } from './Audit.jsx';
import { etatCompteRendu } from './CompteRendu.jsx';

const deux = (n) => String(n).padStart(2, '0');
/** « 10:00 » + 60 minutes → « 11:00 » (plafonné à 23:59). */
function plusTard(heureSaisie, minutes) {
  const [h, m] = heureSaisie.split(':').map(Number);
  const total = Math.min(h * 60 + m + minutes, 23 * 60 + 59);
  return `${deux(Math.floor(total / 60))}:${deux(total % 60)}`;
}
function prochaineHeurePleine() {
  const d = new Date();
  return `${deux(Math.min(d.getHours() + 1, 23))}:00`;
}

export function DialogueRdv({ rdv, brouillon, fermer }) {
  const depot = useDepot();
  const etat = useEtat();
  const google = useGoogle();
  const courant = rdv ? etat.rdv.find((r) => r.id === rdv.id) : null;
  const [edition, setEdition] = useState(!rdv);
  const [confirme, setConfirme] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const disparu = Boolean(rdv) && !courant;
  useEffect(() => {
    if (disparu) fermer();
  }, [disparu, fermer]);
  if (disparu) return null;

  if (confirme) {
    return (
      <Confirmation
        titre="Supprimer ce rendez-vous ?"
        texte={`« ${courant.titre} », ${jourCourt(courant.debut).toLowerCase()} à ${heure(courant.debut)} : il est retiré de l'agenda et gardé en corbeille dans la base.${dansGoogle(courant, google) ? ' Il est aussi supprimé de Google Agenda.' : ''}`}
        surNon={() => setConfirme(false)}
        surOui={async () => {
          if (await tenter(() => depot.supprimerRdv(courant.id), 'Rendez-vous mis à la corbeille')) fermer();
        }}
      />
    );
  }
  if (edition) return <FormulaireRdv rdv={courant} brouillon={brouillon} fermer={fermer} retour={courant ? () => setEdition(false) : fermer} />;

  const client = etat.clients.find((c) => c.id === courant.client_id);
  const fin = courant.fin || courant.duree_min ? finRdv(courant) : null;
  const invite = [courant.invite_nom, courant.invite_telephone, courant.invite_email].filter(Boolean).join(' · ');
  const etatRdv = courant.annule_le ? `Annulé le ${jourCourt(courant.annule_le)}` : courant.fait ? `Fait${courant.fait_le ? ` le ${jourCourt(courant.fait_le)}` : ''}` : new Date(courant.debut) < new Date() ? 'Passé, non marqué fait' : 'À venir';
  const basculer = () => tenter(() => depot.modifierRdv(courant.id, courant.fait ? { fait: false, fait_le: null } : { fait: true, fait_le: new Date().toISOString() }), courant.fait ? 'Rendez-vous rouvert' : 'Rendez-vous marqué fait');
  const versFiche = () => {
    fermer();
    aller(`clients/${client.id}`);
  };
  // La fiche d'audit préparée pour ce rendez-vous ; à défaut, la dernière du client.
  const fichesAudit = client ? etat.audits.filter((a) => a.client_id === client.id).sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le)) : [];
  const ficheAudit = fichesAudit.find((a) => a.rdv_id === courant.id) || fichesAudit[0];
  const versAudit = () => {
    fermer();
    aller(`clients/${client.id}?onglet=audit&fiche=${ficheAudit.id}`);
  };
  // Le compte rendu écrit pour ce rendez-vous, s'il y en a un.
  const compteRendu = client ? etat.comptesRendus.find((x) => x.rdv_id === courant.id) : null;
  const versCompteRendu = () => {
    fermer();
    aller(`clients/${client.id}?onglet=compte-rendu&cr=${compteRendu.id}`);
  };
  const relie = dansGoogle(courant, google);
  const lienGoogle = relie ? lireAgenda().evenements.find((e) => e.google_event_id === courant.google_event_id)?.lien_google : null;
  const envoyer = async () => {
    setEnvoi(true);
    if (await tenter(() => depot.envoyerRdvVersGoogle(courant.id))) dire('Ajouté à Google Agenda');
    setEnvoi(false);
  };

  return (
    <Dialogue
      titre={courant.titre}
      fermer={fermer}
      pied={
        <>
          <span className="eq-gauche">
            <Bouton danger icone="trash-bin-minimalistic-outline" onClick={() => setConfirme(true)}>
              Supprimer
            </Bouton>
          </span>
          {!courant.annule_le && <Bouton onClick={basculer}>{courant.fait ? 'Rouvrir' : 'Marquer fait'}</Bouton>}
          <Bouton icone="pen-outline" onClick={() => setEdition(true)}>
            Modifier
          </Bouton>
          {client && (
            <Bouton plein data-premier onClick={versFiche}>
              Ouvrir la fiche
            </Bouton>
          )}
        </>
      }
    >
      <dl className="sb-terms">
        <div>
          <dt>Date</dt>
          <dd>
            {jourCourt(courant.debut)}, {heure(courant.debut)}
            {fin && ` – ${heure(fin)}`}
          </dd>
        </div>
        <div>
          <dt>Type</dt>
          <dd>{TYPES_RDV[courant.type]?.nom}</dd>
        </div>
        <div>
          <dt>Client</dt>
          <dd>
            {client && (
              <span className="eq-lien" {...actionnable(versFiche, 'link')}>
                {client.nom}
              </span>
            )}
          </dd>
        </div>
        {ficheAudit && (
          <div>
            <dt>Fiche d&apos;audit</dt>
            <dd>
              <span className="eq-lien" {...actionnable(versAudit, 'link')}>
                {etatAudit(ficheAudit)}
              </span>
            </dd>
          </div>
        )}
        {compteRendu && (
          <div>
            <dt>Compte rendu</dt>
            <dd>
              <span className="eq-lien" {...actionnable(versCompteRendu, 'link')}>
                {etatCompteRendu(compteRendu)}
              </span>
            </dd>
          </div>
        )}
        <div>
          <dt>Lieu</dt>
          <dd>{courant.lieu}</dd>
        </div>
        <div>
          <dt>Visio</dt>
          <dd>
            {courant.lien_visio && (
              <a href={courant.lien_visio} target="_blank" rel="noreferrer noopener">
                Ouvrir le lien
              </a>
            )}
          </dd>
        </div>
        <div>
          <dt>Invité</dt>
          <dd>{invite}</dd>
        </div>
        <div>
          <dt>Avec</dt>
          <dd>{courant.associe}</dd>
        </div>
        <div>
          <dt>État</dt>
          <dd>{etatRdv}</dd>
        </div>
        {google.relie && google.agenda && (
          <div>
            <dt>Google Agenda</dt>
            <dd>
              {relie && (lienGoogle ? <a href={lienGoogle} target="_blank" rel="noreferrer noopener">Aussi dans Google Agenda</a> : 'Aussi dans Google Agenda')}
              {!relie && !courant.annule_le && (
                <span className="eq-lien" aria-disabled={envoi} {...actionnable(() => !envoi && envoyer())}>
                  {envoi ? 'Ajout en cours…' : 'Ajouter à Google Agenda'}
                </span>
              )}
            </dd>
          </div>
        )}
      </dl>
      {courant.notes && (
        <div>
          <span className="eq-etiquette">Notes</span>
          <p className="eq-texte">{courant.notes}</p>
        </div>
      )}
      {courant.preparation && (
        <div>
          <span className="eq-etiquette">Préparation</span>
          <p className="eq-texte">{courant.preparation}</p>
        </div>
      )}
    </Dialogue>
  );
}

/** Vrai si ce rendez-vous a son reflet dans le Google Agenda relié en ce moment. */
const dansGoogle = (rdv, google) => Boolean(rdv?.google_event_id) && google.relie && google.agenda && rdv.google_compte === google.compte;

/** Un événement qui ne vit que dans Google Agenda : il se lit ici, il se modifie dans Google. */
export function DialogueGoogle({ evenement, fermer }) {
  const debut = new Date(evenement.debut);
  const fin = new Date(evenement.fin);
  const dernierJour = new Date(fin.getTime() - 86400000);
  const quand = evenement.journee
    ? cleJour(debut) === cleJour(dernierJour) ? `${jourCourt(debut)}, toute la journée` : `Du ${jourCourt(debut).toLowerCase()} au ${jourCourt(dernierJour).toLowerCase()}`
    : `${jourCourt(debut)}, ${heure(debut)} – ${cleJour(debut) === cleJour(fin) ? heure(fin) : `${jourCourt(fin).toLowerCase()}, ${heure(fin)}`}`;
  return (
    <Dialogue
      titre={evenement.titre}
      fermer={fermer}
      pied={
        <>
          <span className="eq-gauche eq-note-pied">Événement de Google Agenda : il se modifie dans Google.</span>
          {evenement.lien_google && (
            <a className="eq-bouton is-plein" data-premier href={evenement.lien_google} target="_blank" rel="noreferrer noopener" onClick={fermer}>
              Ouvrir dans Google Agenda
            </a>
          )}
        </>
      }
    >
      <dl className="sb-terms">
        <div>
          <dt>Date</dt>
          <dd>{quand}</dd>
        </div>
        <div>
          <dt>Lieu</dt>
          <dd>{evenement.lieu}</dd>
        </div>
        <div>
          <dt>Visio</dt>
          <dd>
            {evenement.lien_visio && (
              <a href={evenement.lien_visio} target="_blank" rel="noreferrer noopener">
                Ouvrir le lien
              </a>
            )}
          </dd>
        </div>
        <div>
          <dt>Organisé par</dt>
          <dd>{evenement.organisateur}</dd>
        </div>
        <div>
          <dt>Avec</dt>
          <dd>{evenement.invites.join(', ')}</dd>
        </div>
      </dl>
      {evenement.notes && (
        <div>
          <span className="eq-etiquette">Description</span>
          <p className="eq-texte">{evenement.notes}</p>
        </div>
      )}
    </Dialogue>
  );
}

function FormulaireRdv({ rdv, brouillon = {}, fermer, retour }) {
  const depot = useDepot();
  const etat = useEtat();
  const debutInitial = rdv ? new Date(rdv.debut) : null;
  const heureInitiale = debutInitial ? champHeure(debutInitial) : brouillon.heure || prochaineHeurePleine();
  const [titre, setTitre] = useState(rdv?.titre || '');
  const [type, setType] = useState(rdv?.type || 'rdv');
  const [clientId, setClientId] = useState(rdv?.client_id || brouillon.client_id || '');
  const [jour, setJour] = useState(debutInitial ? cleJour(debutInitial) : brouillon.jour || aujourdHui());
  const [debut, setDebut] = useState(heureInitiale);
  const [fin, setFin] = useState(rdv ? (rdv.fin || rdv.duree_min ? champHeure(finRdv(rdv)) : '') : plusTard(heureInitiale, 60));
  const [lieu, setLieu] = useState(rdv?.lieu || '');
  const [lien, setLien] = useState(rdv?.lien_visio || '');
  const [notes, setNotes] = useState(rdv?.notes || '');
  const [erreur, setErreur] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const clients = useMemo(() => [...etat.clients].sort((a, b) => a.nom.localeCompare(b.nom, 'fr', { sensitivity: 'base' })), [etat.clients]);

  async function enregistrer(e) {
    e.preventDefault();
    if (!titre.trim()) return setErreur('Donnez un titre au rendez-vous.');
    if (!jour || !debut) return setErreur('Indiquez le jour et l\'heure de début.');
    if (fin && fin <= debut) return setErreur("L'heure de fin doit venir après l'heure de début.");
    setErreur(null);
    setEnvoi(true);
    const debutIso = instant(jour, debut);
    const finIso = fin ? instant(jour, fin) : null;
    const champs = {
      titre: titre.trim(),
      type,
      client_id: clientId || null,
      debut: debutIso,
      fin: finIso,
      duree_min: finIso ? Math.round((new Date(finIso) - new Date(debutIso)) / 60000) : null,
      lieu: ouRien(lieu),
      lien_visio: ouRien(lien),
      notes: ouRien(notes),
    };
    const reussi = await tenter(() => (rdv ? depot.modifierRdv(rdv.id, champs) : depot.creerRdv(champs)), rdv ? 'Rendez-vous modifié' : "Rendez-vous ajouté à l'agenda");
    setEnvoi(false);
    if (reussi) (rdv ? retour : fermer)();
  }

  return (
    <Dialogue
      titre={rdv ? 'Modifier le rendez-vous' : 'Nouveau rendez-vous'}
      fermer={fermer}
      pied={
        <>
          <Bouton onClick={retour}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-rdv" disabled={envoi}>
            {rdv ? 'Enregistrer' : "Ajouter à l'agenda"}
          </Bouton>
        </>
      }
    >
      <form id="eq-form-rdv" className="eq-formulaire" onSubmit={enregistrer}>
        <Champ libelle="Titre" large>
          <input className="eq-champ" data-premier type="text" value={titre} onChange={(e) => setTitre(e.target.value)} />
        </Champ>
        <Champ libelle="Type">
          <select className="eq-champ" value={type} onChange={(e) => setType(e.target.value)}>
            {Object.entries(TYPES_RDV).map(([cle, t]) => (
              <option key={cle} value={cle}>
                {t.nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Client">
          <select className="eq-champ" value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">Aucun client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Jour" large>
          <input className="eq-champ" type="date" value={jour} onChange={(e) => setJour(e.target.value)} />
        </Champ>
        <Champ libelle="Début">
          <input className="eq-champ" type="time" value={debut} onChange={(e) => setDebut(e.target.value)} />
        </Champ>
        <Champ libelle="Fin">
          <input className="eq-champ" type="time" value={fin} onChange={(e) => setFin(e.target.value)} />
        </Champ>
        <Champ libelle="Lieu">
          <input className="eq-champ" type="text" value={lieu} onChange={(e) => setLieu(e.target.value)} />
        </Champ>
        <Champ libelle="Lien de visio">
          <input className="eq-champ" type="url" value={lien} onChange={(e) => setLien(e.target.value)} placeholder="https://" />
        </Champ>
        <Champ libelle="Notes" large>
          <textarea className="eq-champ" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </Champ>
        {erreur && (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        )}
      </form>
    </Dialogue>
  );
}

export function DialogueClient({ client, fermer }) {
  const depot = useDepot();
  const etat = useEtat();
  const [champs, setChamps] = useState(() => ({
    nom: client?.nom || '',
    contact: client?.contact || '',
    telephone: client?.telephone || '',
    email: client?.email || '',
    secteur: client?.secteur || '',
    territoire: client?.territoire || '',
    source: client?.source || '',
    suivi_par: client ? client.suivi_par || '' : etat.membre?.nom || '',
    statut: client?.statut || 'nouveau',
    etape: client?.etape || '',
    notes: client?.notes || '',
  }));
  const [erreur, setErreur] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const poser = (cle) => (e) => setChamps((c) => ({ ...c, [cle]: e.target.value }));
  const personnes = useMemo(() => [...new Set([etat.membre?.nom, ...etat.clients.map((c) => c.suivi_par)].filter(Boolean))].sort(), [etat.clients, etat.membre]);

  async function enregistrer(e) {
    e.preventDefault();
    if (!champs.nom.trim()) return setErreur('Le nom de la fiche est obligatoire.');
    setErreur(null);
    setEnvoi(true);
    const propres = Object.fromEntries(Object.entries(champs).map(([cle, valeur]) => [cle, ouRien(valeur)]));
    // Sur une fiche existante, le statut ne change que par le suivi : chaque changement y est daté.
    if (client) delete propres.statut;
    const fiche = await tenter(() => (client ? depot.modifierClient(client.id, propres) : depot.creerClient(propres)), client ? 'Fiche modifiée' : 'Fiche créée');
    setEnvoi(false);
    if (fiche) {
      fermer();
      if (!client) aller(`clients/${fiche.id}`);
    }
  }

  const texte = (cle, libelle, extra = {}) => (
    <Champ libelle={libelle} large={extra.large}>
      <input className="eq-champ" type={extra.type || 'text'} value={champs[cle]} onChange={poser(cle)} data-premier={extra.premier || undefined} />
    </Champ>
  );

  return (
    <Dialogue
      titre={client ? 'Modifier la fiche' : 'Nouveau client'}
      fermer={fermer}
      pied={
        <>
          <Bouton onClick={fermer}>Annuler</Bouton>
          <Bouton plein type="submit" form="eq-form-client" disabled={envoi}>
            {client ? 'Enregistrer' : 'Créer la fiche'}
          </Bouton>
        </>
      }
    >
      <form id="eq-form-client" className="eq-formulaire" onSubmit={enregistrer}>
        {texte('nom', 'Nom', { large: true, premier: true })}
        {texte('contact', 'Contact')}
        {texte('telephone', 'Téléphone', { type: 'tel' })}
        {texte('email', 'E-mail', { type: 'email' })}
        {texte('secteur', 'Secteur')}
        {texte('territoire', 'Territoire')}
        {texte('source', 'Source')}
        <Champ libelle="Suivi par">
          <select className="eq-champ" value={champs.suivi_par} onChange={poser('suivi_par')}>
            <option value="" />
            {personnes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Étape">
          <select className="eq-champ" value={champs.etape} onChange={poser('etape')}>
            <option value="" />
            {Object.entries(ETAPES).map(([cle, nom]) => (
              <option key={cle} value={cle}>
                {nom}
              </option>
            ))}
            {champs.etape && !ETAPES[champs.etape] && <option value={champs.etape}>{champs.etape}</option>}
          </select>
        </Champ>
        {client ? (
          <Champ libelle="Statut" aide="Il se change dans le suivi, pour garder la date du changement.">
            <span>
              <Statut statut={client.statut} />
            </span>
          </Champ>
        ) : (
          <Champ libelle="Statut">
            <select className="eq-champ" value={champs.statut} onChange={poser('statut')}>
              {ORDRE_STATUTS.map((s) => (
                <option key={s} value={s}>
                  {STATUTS[s]}
                </option>
              ))}
            </select>
          </Champ>
        )}
        <Champ libelle="Notes" large>
          <textarea className="eq-champ" value={champs.notes} onChange={poser('notes')} style={{ minHeight: 110 }} />
        </Champ>
        {erreur && (
          <p className="eq-erreur eq-large" role="alert">
            {erreur}
          </p>
        )}
      </form>
    </Dialogue>
  );
}
