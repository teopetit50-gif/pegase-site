// L'onglet « Pièces » d'une fiche client : les documents, exports, photos, captures et vocaux récoltés pour l'audit
// (étape 1 de la plateforme d'audit, Teo, 04/12/2026). On dépose des fichiers, on range chacun sous un poste de
// l'audit sur site (ou « sans poste »), on coche « sensible » pour la paie et ce qui touche aux personnes.
// Le fichier part dans l'espace privé de l'app ; qui peut le lire se décide sur sa ligne (base/013_pieces.sql).
// Rien n'est vraiment effacé : la corbeille garde la ligne et le fichier. Rien ne part chez le client d'ici.
import { useMemo, useRef, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, BoutonIcone, Champ, Dialogue, actionnable, dire, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { jourCourt } from '../lib/dates.js';
import { ouvrirFichier } from '../lib/natif.js';
import { enOrdre, nomPole, parPole, titrePoste } from '../lib/fiches-poste.js';
import {
  DIT_ORIGINE, DIT_TYPE, ETATS_PIECE, ORIGINES, PLAFOND, droitSensible, pastille, recentes, resumePieces, sensibleProbable, tailleLisible, titreDuFichier,
  typeDuFichier,
} from '../lib/pieces.js';
import { typo } from './Audit.jsx';
// Les documents demandés au lancement (src/lib/lancement.js) : la liste « À recevoir », en tête du sommaire.
import { CLE_A_RECEVOIR, DocumentsAttendus } from '../v2/daliro/DocumentsAttendus.tsx';
import { attendusDuClient, etatAttendus } from '../lib/lancement.js';

const SANS = 'sans';
const INTERROMPU = 10 * 60 * 1000; // une pièce « en envoi » depuis plus de 10 minutes : l'envoi a été coupé
const chemin = (clientId, poste) => `clients/${clientId}?onglet=pieces${poste ? `&poste=${poste}` : ''}`;
const court = (texte, n = 30) => (texte.length > n ? `${texte.slice(0, n - 1).trimEnd()}…` : texte);
const DIT_ETAT = { ...ETATS_PIECE, interrompu: 'Envoi interrompu : remettez le fichier' };

export const piecesDuClient = (pieces, clientId) => pieces.filter((p) => p.client_id === clientId);

/** La ligne qui mène aux pièces, dans le dossier de la fiche client. Toujours là : c'est d'elle qu'on dépose le premier fichier. */
export function LignePieces({ client }) {
  const etat = useEtat();
  const pieces = piecesDuClient(etat.pieces, client.id);
  return (
    <a className="sb-doc" {...actionnable(() => aller(chemin(client.id)), 'link')}>
      <span className="eq-tuile eq-audit-tuile" aria-hidden="true">
        <Icone nom="document-add-bold" taille={15} />
      </span>
      <div>
        <strong>Pièces</strong>
        <p>{pieces.length ? typo(resumePieces(pieces)) : 'Documents, exports, photos et vocaux du client'}</p>
      </div>
      <Icone nom="alt-arrow-right-outline" taille={14} />
    </a>
  );
}

export function Pieces({ client, choisi }) {
  const etat = useEtat();
  const depot = useDepot();
  const ui = useInterface();
  const champ = useRef(null);
  const [brouillons, setBrouillons] = useState([]);
  const [envoi, setEnvoi] = useState(false);
  const [survol, setSurvol] = useState(false);
  const [ouverture, setOuverture] = useState(null);
  const [edition, setEdition] = useState(null);

  const pieces = useMemo(() => recentes(piecesDuClient(etat.pieces, client.id)), [etat.pieces, client.id]);
  const fiches = useMemo(() => enOrdre(etat.fichesPoste.filter((f) => f.client_id === client.id)), [etat.fichesPoste, client.id]);
  const groupes = parPole(fiches);
  const droit = droitSensible(etat.membre, etat.acces, client.id);
  const ficheDe = (id) => fiches.find((f) => f.id === id) || null;
  const ficheChoisie = ficheDe(choisi);
  const filtre = choisi === SANS ? SANS : ficheChoisie ? ficheChoisie.id : null;
  const aRecevoir = choisi === CLE_A_RECEVOIR;
  const attendus = etatAttendus(attendusDuClient(etat.attendus, client.id));
  // Une pièce dont le poste a été mis à la corbeille compte « sans poste ».
  const sansPoste = pieces.filter((p) => !ficheDe(p.fiche_id));
  const vues = filtre === SANS ? sansPoste : filtre ? pieces.filter((p) => p.fiche_id === filtre) : pieces;
  const nomDuPoste = (f) => `${titrePoste(f)} (${nomPole(f)})`;

  const ajouter = (liste) => {
    const fichiers = [...(liste || [])];
    if (!fichiers.length) return;
    const trop = fichiers.filter((f) => f.size > PLAFOND);
    const vides = fichiers.filter((f) => f.size === 0);
    if (trop.length) dire(`${trop.map((f) => `« ${f.name} »`).join(', ')} : plus de 50 Mo, non ajouté${trop.length > 1 ? 's' : ''}.`, { erreur: true });
    else if (vides.length) dire(`${vides.map((f) => `« ${f.name} »`).join(', ')} : fichier vide ou dossier, non ajouté.`, { erreur: true });
    const fiche = ficheChoisie;
    const bons = fichiers.filter((f) => f.size > 0 && f.size <= PLAFOND);
    setBrouillons((avant) => [
      ...avant,
      ...bons.map((f) => {
        const probable = sensibleProbable(f.name, fiche);
        return { cle: crypto.randomUUID(), fichier: f, titre: titreDuFichier(f.name), fiche_id: fiche?.id || '', origine: 'sur_place', sensible: droit && probable, alerte: !droit && probable };
      }),
    ]);
  };
  const changer = (cle, champs) => setBrouillons((avant) => avant.map((b) => (b.cle === cle ? { ...b, ...champs } : b)));
  const changerPoste = (b, ficheId) => {
    const probable = sensibleProbable(b.fichier.name, ficheDe(ficheId));
    changer(b.cle, { fiche_id: ficheId, sensible: b.sensible || (droit && probable), alerte: !droit && probable });
  };

  const envoyer = async () => {
    setEnvoi(true);
    let rangees = 0;
    for (const b of brouillons) {
      try {
        const r = await depot.ajouterPiece(client.id, b.fichier, { titre: b.titre, fiche_id: b.fiche_id || null, sensible: b.sensible, origine: b.origine });
        setBrouillons((avant) => avant.filter((x) => x.cle !== b.cle));
        if (r?.erreur) dire(`« ${b.fichier.name} » n'est pas parti : ${r.erreur}. Il est dans la liste, prêt à renvoyer.`, { erreur: true });
        else rangees += 1;
      } catch (e) {
        dire(`« ${b.fichier.name} » n'a pas été rangé : ${e.message}`, { erreur: true });
      }
    }
    setEnvoi(false);
    if (rangees) dire(rangees > 1 ? `${rangees} pièces rangées` : 'Pièce rangée');
  };

  const ouvrir = async (p) => {
    setOuverture(p.id);
    try {
      const blob = await depot.lireFichierPiece(p);
      if ((await ouvrirFichier(p.nom_fichier, blob)) === 'telecharge') dire(`« ${p.nom_fichier} » est téléchargé`);
    } catch (e) {
      dire(`Impossible d'ouvrir « ${p.titre} » : ${e.message}`, { erreur: true });
    }
    setOuverture(null);
  };
  const jeter = (p) =>
    ui.confirmer({
      titre: 'Mettre cette pièce à la corbeille ?',
      texte: `« ${p.titre} » est retirée du dossier de ${client.nom}. La ligne et le fichier restent gardés dans la base.`,
      libelle: 'Mettre à la corbeille',
      faire: () => depot.supprimerPiece(p.id),
      fait: 'Pièce mise à la corbeille',
    });

  // Glisser des fichiers du Finder sur l'onglet : seuls les fichiers comptent, pas un texte ou un lien glissé.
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
      ajouter(e.dataTransfer.files);
    },
  };
  const choisir = () => champ.current?.click();
  const ici = filtre === SANS ? 'sans poste' : ficheChoisie ? `pour ${nomDuPoste(ficheChoisie)}` : null;

  const entree = (cle, libelle, n, actif) => (
    <span key={cle ?? 'toutes'} className={actif ? 'is-actif' : undefined} aria-current={actif ? 'page' : undefined} {...actionnable(() => aller(chemin(client.id, cle)), 'link')}>
      {libelle}
      {n > 0 && <em>{n}</em>}
    </span>
  );

  return (
    <div className="eq-audit eq-site eq-pieces">
      <div className="eq-audit-barre">
        <div className="eq-audit-titre">
          <strong>Pièces · {client.nom}</strong>
          <p>{typo(resumePieces(pieces))}</p>
        </div>
        <Bouton icone="document-add-bold" onClick={choisir}>
          Ajouter des fichiers
        </Bouton>
        <input
          ref={champ}
          type="file"
          multiple
          hidden
          onChange={(e) => {
            ajouter(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      <div className="eq-audit-plan">
        <nav className="eq-audit-sommaire eq-site-sommaire eq-pieces-sommaire" aria-label="Pièces par poste">
          {entree(CLE_A_RECEVOIR, 'À recevoir', attendus.manque.length, aRecevoir)}
          {entree(null, 'Toutes les pièces', pieces.length, filtre === null && !aRecevoir)}
          {groupes.map((g, i) => (
            <div key={`${i}-${g.pole}`} className="eq-site-pole">
              <p>{g.pole}</p>
              {g.fiches.map((f) => entree(f.id, court(titrePoste(f)), pieces.filter((p) => p.fiche_id === f.id).length, filtre === f.id))}
            </div>
          ))}
          <div className="eq-site-pole">{entree(SANS, 'Sans poste', sansPoste.length, filtre === SANS)}</div>
          {fiches.length > 0 ? (
            <span className="eq-site-vers" {...actionnable(() => aller(`clients/${client.id}?onglet=sur-site`), 'link')}>
              <b aria-hidden="true">→</b>
              Audit sur site
            </span>
          ) : (
            <p className="eq-aide eq-pieces-astuce">Les postes viennent des fiches de l&apos;audit sur site : créez-les pour y ranger les pièces.</p>
          )}
        </nav>

        {aRecevoir ? (
          <div className="eq-audit-corps eq-lan-corps">
            <DocumentsAttendus client={client} />
          </div>
        ) : (
        <div className="eq-audit-corps" {...glisse}>
          <div className={`eq-pieces-depot${survol ? ' is-survol' : ''}`}>
            <Icone nom="document-add-bold" taille={16} />
            <span>
              Glissez des fichiers ici ou{' '}
              <button type="button" className="eq-lien eq-pieces-choisir" onClick={choisir}>
                choisissez-les
              </button>
              {ici ? ` : ils seront rangés ${ici}` : ''}. 50 Mo au plus par fichier.
            </span>
          </div>

          {brouillons.length > 0 && (
            <section className="eq-pieces-envoi" aria-label="Fichiers à envoyer">
              <div className="eq-pieces-envoi-tete">
                <strong>À envoyer · {brouillons.length}</strong>
                <Bouton onClick={() => setBrouillons([])} disabled={envoi}>
                  Tout retirer
                </Bouton>
                <Bouton plein onClick={envoyer} disabled={envoi}>
                  {envoi ? 'Envoi…' : brouillons.length > 1 ? `Envoyer les ${brouillons.length} fichiers` : 'Envoyer le fichier'}
                </Bouton>
              </div>
              {brouillons.map((b) => (
                <div key={b.cle} className="eq-pieces-brouillon">
                  <span className="eq-pieces-tuile" aria-hidden="true">
                    {pastille({ nom_fichier: b.fichier.name, type: typeDuFichier(b.fichier.name, b.fichier.type) })}
                  </span>
                  <div className="eq-pieces-champs">
                    <input className="eq-champ" aria-label="Titre de la pièce" value={b.titre} maxLength={200} disabled={envoi} onChange={(e) => changer(b.cle, { titre: e.target.value })} />
                    <ChoixPoste valeur={b.fiche_id} groupes={groupes} disabled={envoi} changer={(id) => changerPoste(b, id)} />
                    <select className="eq-champ" aria-label="Origine" value={b.origine} disabled={envoi} onChange={(e) => changer(b.cle, { origine: e.target.value })}>
                      {ORIGINES.map(([cle, nom]) => (
                        <option key={cle} value={cle}>
                          {nom}
                        </option>
                      ))}
                    </select>
                    <CaseSensible valeur={b.sensible} droit={droit} disabled={envoi} changer={(v) => changer(b.cle, { sensible: v })} />
                    <p className="eq-aide">
                      {b.fichier.name} · {tailleLisible(b.fichier.size)}
                      {b.alerte && ' · Ce fichier a l’air sensible : seul un compte qui a le droit « sensible » peut le marquer, demandez-le avant de l’envoyer.'}
                    </p>
                  </div>
                  <BoutonIcone icone="close-circle-outline" libelle={`Retirer ${b.fichier.name}`} disabled={envoi} onClick={() => setBrouillons((avant) => avant.filter((x) => x.cle !== b.cle))} />
                </div>
              ))}
            </section>
          )}

          {vues.length ? (
            <div className="eq-pieces-liste" aria-label="Pièces">
              {vues.map((p) => {
                const fiche = ficheDe(p.fiche_id);
                return (
                  <LignePiece
                    key={p.id}
                    piece={p}
                    poste={fiche && fiche.id !== filtre ? nomDuPoste(fiche) : null}
                    ouverture={ouverture === p.id}
                    peutRenvoyer={depot.peutRenvoyer(p.id)}
                    ouvrir={() => ouvrir(p)}
                    renvoyer={() => tenter(() => depot.renvoyerPiece(p.id), 'Pièce envoyée')}
                    modifier={() => setEdition(p.id)}
                    jeter={() => jeter(p)}
                  />
                );
              })}
            </div>
          ) : (
            !brouillons.length && <p className="eq-vide-ligne">{pieces.length ? `Aucune pièce ${ici}.` : `Aucune pièce pour ${client.nom}.`}</p>
          )}
        </div>
        )}
      </div>

      {edition && pieces.some((p) => p.id === edition) && (
        <EditionPiece piece={pieces.find((p) => p.id === edition)} groupes={groupes} droit={droit} fermer={() => setEdition(null)} />
      )}
    </div>
  );
}

function LignePiece({ piece, poste, ouverture, peutRenvoyer, ouvrir, renvoyer, modifier, jeter }) {
  const vu = piece.etat === 'envoi' && !peutRenvoyer && new Date() - new Date(piece.cree_le) > INTERROMPU ? 'interrompu' : piece.etat;
  const quand = `${jourCourt(piece.cree_le)}${piece.auteur ? `, ${piece.auteur}` : ''}`;
  return (
    <div className={`sb-doc eq-piece is-${vu}`}>
      <span className={`eq-pieces-tuile is-${piece.type}`} aria-hidden="true">
        {pastille(piece)}
      </span>
      <div className="eq-piece-texte">
        <strong>{piece.titre}</strong>
        <p>{[DIT_TYPE[piece.type], poste, tailleLisible(piece.taille), DIT_ORIGINE[piece.origine], quand].filter(Boolean).join(' · ')}</p>
        {piece.note && <p className="eq-piece-note">{piece.note}</p>}
      </div>
      {piece.sensible && (
        <span className="eq-pieces-badge is-sensible" title="Visible seulement des comptes qui ont le droit « sensible » pour ce client">
          Sensible
        </span>
      )}
      {vu !== 'recue' && <span className={`eq-pieces-badge is-${vu}`}>{DIT_ETAT[vu]}</span>}
      <span className="eq-piece-actions">
        {piece.etat === 'recue' && <BoutonIcone icone="arrow-right-up-outline" libelle={ouverture ? 'Ouverture…' : 'Ouvrir'} disabled={ouverture} onClick={ouvrir} />}
        {piece.etat === 'echec' && peutRenvoyer && <BoutonIcone icone="refresh-outline" libelle="Renvoyer" onClick={renvoyer} />}
        <BoutonIcone icone="pen-outline" libelle="Modifier" onClick={modifier} />
        <BoutonIcone icone="trash-bin-minimalistic-outline" libelle="Mettre à la corbeille" onClick={jeter} />
      </span>
    </div>
  );
}

function ChoixPoste({ valeur, groupes, disabled, changer }) {
  return (
    <select className="eq-champ" aria-label="Poste" value={valeur || ''} disabled={disabled} onChange={(e) => changer(e.target.value)}>
      <option value="">Sans poste</option>
      {groupes.map((g, i) => (
        <optgroup key={`${i}-${g.pole}`} label={g.pole}>
          {g.fiches.map((f) => (
            <option key={f.id} value={f.id}>
              {titrePoste(f)}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

function CaseSensible({ valeur, droit, disabled, changer }) {
  return (
    <label
      className={`eq-pieces-sensible${droit ? '' : ' is-off'}`}
      title={droit ? 'Paie, salaires, identifiants des personnes : visible seulement des comptes qui ont le droit « sensible »' : 'Votre compte n’a pas le droit « sensible » pour ce client'}
    >
      <input type="checkbox" checked={Boolean(valeur)} disabled={disabled || !droit} onChange={(e) => changer(e.target.checked)} />
      Sensible
    </label>
  );
}

function EditionPiece({ piece, groupes, droit, fermer }) {
  const depot = useDepot();
  const [champs, setChamps] = useState({ titre: piece.titre, fiche_id: piece.fiche_id || '', origine: piece.origine, note: piece.note || '', sensible: piece.sensible });
  const [envoi, setEnvoi] = useState(false);
  const poser = (suite) => setChamps((avant) => ({ ...avant, ...suite }));
  const enregistrer = async () => {
    const titre = champs.titre.trim();
    if (!titre) return dire('Donnez un titre à la pièce.', { erreur: true });
    setEnvoi(true);
    const ok = await tenter(
      () => depot.modifierPiece(piece.id, { titre: titre.slice(0, 200), fiche_id: champs.fiche_id || null, origine: champs.origine, note: champs.note.trim() || null, sensible: Boolean(champs.sensible) }),
      'Pièce modifiée',
    );
    setEnvoi(false);
    if (ok) fermer();
  };
  return (
    <Dialogue
      titre="Modifier la pièce"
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
          <input className="eq-champ" data-premier value={champs.titre} maxLength={200} onChange={(e) => poser({ titre: e.target.value })} />
        </Champ>
        <Champ libelle="Poste">
          <ChoixPoste valeur={champs.fiche_id} groupes={groupes} changer={(id) => poser({ fiche_id: id })} />
        </Champ>
        <Champ libelle="Origine">
          <select className="eq-champ" value={champs.origine} onChange={(e) => poser({ origine: e.target.value })}>
            {ORIGINES.map(([cle, nom]) => (
              <option key={cle} value={cle}>
                {nom}
              </option>
            ))}
          </select>
        </Champ>
        <Champ libelle="Note" large aide={`Fichier : ${piece.nom_fichier}${piece.taille != null ? ` · ${tailleLisible(piece.taille)}` : ''}`}>
          <textarea className="eq-champ" value={champs.note} maxLength={2000} onChange={(e) => poser({ note: e.target.value })} />
        </Champ>
      </div>
      <CaseSensible valeur={champs.sensible} droit={droit} changer={(v) => poser({ sensible: v })} />
    </Dialogue>
  );
}
