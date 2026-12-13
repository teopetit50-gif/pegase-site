// L'onglet « Sur site » d'une fiche client : l'audit sur site, après la signature, une fiche par poste rencontré.
// Avant de descendre, on liste les postes à voir ; sur place, chaque entretien remplit la fiche de son poste
// (tâches, ressaisies, documents, irritants, problèmes codés par pôle) ; tout s'enregistre seul, comme les choix
// de l'onglet Réponses. « Problèmes relevés » rassemble ceux de toutes les fiches : la matière de la synthèse.
// Rien n'est inventé : sans fiche, l'onglet dit comment en préparer. Rien ne part chez le client d'ici.
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Bouton, BoutonIcone, actionnable, copier, dire as direMessage, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { aujourdHui, jourCourt } from '../lib/dates.js';
import {
  COLONNES_TACHE, DIT_STATUT, STATUTS_POSTE, ZONES_APRES, ZONES_AVANT, avancement, codeSuivant, enOrdre, lireContenu, nomPole, parPole,
  problemesEcrits, resume, texteFiche, texteSynthese, titrePoste, tousLesProblemes,
} from '../lib/fiches-poste.js';
// lot 2 (06/12/2026) : le jugement de chaque tâche, hors du périmètre signé, l'heure où la fiche est rangée
import { DIT_JUGEMENT, JUGEMENTS, direRangement, marquerRangee } from '../lib/fiches-poste.js';
import '../v2/daliro/eq-ter.css';
import { typo } from './Audit.jsx';
import { missionDuClient } from '../lib/missions-audit.js';
import { DerouleEntretien, SommaireMission, VUES_MISSION, VueMission, vueParDefaut } from './Mission.jsx';
import { CLES_SYNTHESE, syntheseDuClient } from '../lib/synthese-audit.js';
import { dossiers, faitsDuDossier } from '../lib/parcours.js';
import { problemesDuCompteRendu } from '../lib/reponses.js';
import { SommaireSynthese, VueSynthese } from './SyntheseAudit.jsx';

const ATTENTE = 700; // ms sans frappe avant d'enregistrer
const NOUVEL_ESSAI = 5000;
const SYNTHESE = 'problemes';
const EXEMPLES = { tache: 'Saisir les bons de livraison', frequence: 'Chaque jour', duree: '1 h', volume: '40 bons', outil: 'X3, Excel, papier' };
const chemin = (clientId, poste) => `clients/${clientId}?onglet=sur-site${poste ? `&poste=${poste}` : ''}`;
const court = (texte, n = 30) => (texte.length > n ? `${texte.slice(0, n - 1).trimEnd()}…` : texte);
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;

/** La ligne qui mène à l'audit sur site, dans la vue d'ensemble du client. */
export function LigneSurSite({ client, fiches }) {
  return (
    <a className="sb-doc" {...actionnable(() => aller(chemin(client.id)), 'link')}>
      <span className="eq-tuile eq-audit-tuile" aria-hidden="true">
        <Icone nom="clipboard-check-outline" taille={15} />
      </span>
      <div>
        <strong>Audit sur site</strong>
        <p>{resume(fiches)}</p>
      </div>
      <Icone nom="alt-arrow-right-outline" taille={14} />
    </a>
  );
}

/** L'entrée « → Pièces » du sommaire : les documents récoltés pendant l'audit (src/ecrans/Pieces.jsx). */
function VersPieces({ client }) {
  const n = useEtat().pieces.filter((p) => p.client_id === client.id).length;
  return (
    <span className="eq-site-vers eq-site-vers-pieces" {...actionnable(() => aller(`clients/${client.id}?onglet=pieces`), 'link')}>
      <b aria-hidden="true">→</b>
      Pièces
      {n > 0 && <em>{n}</em>}
    </span>
  );
}

export function SurSite({ client, fiches, choisi }) {
  const depot = useDepot();
  const ui = useInterface();
  const etatApp = useEtat();
  const mission = missionDuClient(etatApp.missions, client.id);
  // La synthèse et le plan (J+1 à J+5), et les problèmes du R1 qu'elle relie à ceux de l'audit.
  const syntheseAudit = syntheseDuClient(etatApp.syntheses, client.id);
  const crR1 = faitsDuDossier(client, dossiers(etatApp).get(client.id)).cr;
  const r1 = crR1 ? problemesDuCompteRendu(crR1.contenu) : [];
  // L'état d'enregistrement de la fiche ouverte ; celui d'une fiche qu'on vient de quitter ne s'affiche plus.
  const [enregistrement, setEnregistrement] = useState({ id: null, valeur: 'repos' });
  const creer = async (pole) => {
    const fiche = await tenter(() => depot.creerFichePoste({ client_id: client.id, pole: pole || null }));
    if (fiche?.id) aller(chemin(client.id, fiche.id));
  };

  if (!fiches.length && !mission) {
    return (
      <div className="eq-defile">
        <div className="eq-vide eq-vide-action">
          <p>
            Aucun entretien prévu pour {client.nom}. L&apos;audit sur site se fait après la signature : une fiche par personne rencontrée. Créez les fiches avant
            de descendre, ou demandez à Claude : «&nbsp;prépare les fiches poste de {client.nom}&nbsp;».
          </p>
          <span className="eq-mis-actions">
            <Bouton icone="users-group-rounded-outline" onClick={() => tenter(() => depot.creerMission({ client_id: client.id, jours: 2 }), 'Mission créée')}>
              Préparer la mission
            </Bouton>
            <Bouton icone="add-circle-outline" onClick={() => creer(null)}>
              Nouvelle fiche poste
            </Bouton>
          </span>
        </div>
      </div>
    );
  }

  const groupes = parPole(fiches);
  const synthese = choisi === SYNTHESE;
  // Sans fiche choisie, l'onglet s'ouvre sur la mission (Ma journée les jours sur place) ; une fiche inconnue mène à la première.
  const vue = VUES_MISSION.includes(choisi) ? choisi : !choisi || !fiches.length ? vueParDefaut(mission) : null;
  const vueSyn = CLES_SYNTHESE.includes(choisi) ? choisi : null;
  const fiche = synthese || vue || vueSyn ? null : enOrdre(fiches).find((f) => f.id === choisi) || enOrdre(fiches)[0];
  const ou = avancement(fiches);
  const etat = fiche && enregistrement.id === fiche.id ? enregistrement.valeur : 'repos';
  const DIT = {
    repos: fiche?.contenu_maj_le ? `Noté le ${jourCourt(fiche.contenu_maj_le).toLowerCase()}${fiche.contenu_par ? ` par ${fiche.contenu_par}` : ''}` : 'Rien de noté',
    attente: 'Enregistrement…',
    ecrit: 'Enregistré',
    erreur: 'Non enregistré : gardé sur ce Mac, nouvel essai…',
  };
  const supprimer = () =>
    ui.confirmer({
      titre: 'Supprimer cette fiche poste ?',
      texte: `« ${titrePoste(fiche)} » (${nomPole(fiche)}) : elle est retirée de l'audit, avec ce qui y est noté, et gardée en corbeille dans la base.`,
      faire: () => depot.supprimerFichePoste(fiche.id),
      fait: 'Fiche poste mise à la corbeille',
    });

  return (
    <div className="eq-audit eq-site">
      <div className="eq-audit-barre">
        <div className="eq-audit-titre">
          <strong>Audit sur site · {client.nom}</strong>
          <p>{typo(resume(fiches))}</p>
        </div>
        <span className="eq-audit-avance" title="Entretiens faits">
          <i>
            <b style={{ width: `${ou.postes ? (ou.faites / ou.postes) * 100 : 0}%` }} />
          </i>
          {ou.faites}/{ou.postes} faits
        </span>
        {fiche && (etat !== 'repos' || fiche.contenu_maj_le) && (
          <span className={`eq-audit-etat is-${etat}`} role="status">
            {DIT[etat]}
          </span>
        )}
        <Bouton icone="add-circle-outline" onClick={() => creer(fiche?.pole)}>
          Nouvelle fiche poste
        </Bouton>
        {fiche && <BoutonIcone icone="trash-bin-minimalistic-outline" libelle="Supprimer cette fiche poste" onClick={supprimer} />}
      </div>

      <div className="eq-audit-plan">
        <nav className="eq-audit-sommaire eq-site-sommaire" aria-label="Postes de l'audit">
          <SommaireMission client={client} mission={mission} vue={vue} />
          <SommaireSynthese client={client} synthese={syntheseAudit} fiches={fiches} r1={r1} vue={vueSyn} />
          {groupes.map((g, i) => (
            <div key={`${i}-${g.pole}`} className="eq-site-pole">
              <p>{g.pole}</p>
              {g.fiches.map((f) => {
                const n = problemesEcrits(f.contenu).length;
                const actif = fiche?.id === f.id;
                return (
                  <span
                    key={f.id}
                    className={`is-${f.statut}${actif ? ' is-actif' : ''}`}
                    aria-current={actif ? 'page' : undefined}
                    aria-label={[titrePoste(f), DIT_STATUT[f.statut]?.toLowerCase(), n ? pluriel(n, 'problème', 'problèmes') : null].filter(Boolean).join(', ')}
                    {...actionnable(() => aller(chemin(client.id, f.id)), 'link')}
                  >
                    <b aria-hidden="true" title={DIT_STATUT[f.statut]} />
                    {court(titrePoste(f))}
                    {n > 0 && <em title={pluriel(n, 'problème relevé', 'problèmes relevés')}>{n}</em>}
                  </span>
                );
              })}
            </div>
          ))}
          <p className="eq-site-legende" aria-hidden="true">
            <i /> prévu <i className="is-en_cours" /> en cours <i className="is-faite" /> fait
          </p>
          <span className={`eq-site-vers${synthese ? ' is-actif' : ''}`} aria-current={synthese ? 'page' : undefined} {...actionnable(() => aller(chemin(client.id, SYNTHESE)), 'link')}>
            <b aria-hidden="true">→</b>
            Problèmes relevés
            {ou.problemes > 0 && <em>{ou.problemes}</em>}
          </span>
          <VersPieces client={client} />
        </nav>

        {/* La clé remet le défilement en haut quand on passe d'une fiche à l'autre. */}
        <div className="eq-audit-corps" key={vue || vueSyn || (synthese ? SYNTHESE : fiche.id)}>
          {vue ? (
            <VueMission client={client} fiches={fiches} mission={mission} vue={vue} />
          ) : vueSyn ? (
            <VueSynthese client={client} fiches={fiches} synthese={syntheseAudit} r1={r1} vue={vueSyn} />
          ) : synthese ? (
            <Synthese client={client} fiches={fiches} />
          ) : (
            // La clé remet l'écran à neuf quand on passe d'une fiche à l'autre : chacune a son enregistrement.
            <EditeurPoste key={fiche.id} client={client} fiche={fiche} fiches={fiches} dire={(valeur) => setEnregistrement({ id: fiche.id, valeur })} />
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * L'enregistrement d'une fiche : 0,7 s après la dernière frappe, une écriture à la fois, la dernière version gagne.
 * Rien n'est perdu si l'écriture échoue : elle repart seule. Même mécanique que les choix de l'onglet Réponses.
 */
function creerEnregistreur(ecrireEnBase, dire, depart, cleLocale) {
  let derniere = depart;
  // Une copie sur ce Mac tant que la base n'a pas reçu la dernière version : si le réseau coupe chez le client et
  // que l'app se ferme, la saisie revient à la réouverture de la fiche (voir repriseLocale).
  const garder = (v) => {
    try {
      if (cleLocale) localStorage.setItem(cleLocale, JSON.stringify({ a: Date.now(), v }));
    } catch {
      /* stockage refusé : la saisie reste en mémoire et repart seule, comme avant */
    }
  };
  const oublier = () => {
    try {
      if (cleLocale) localStorage.removeItem(cleLocale);
    } catch {
      /* rien à faire */
    }
  };
  let aEcrire = false;
  const abonnes = new Set();
  const prevenir = () => abonnes.forEach((f) => f());
  let minuterie = null;
  let file = Promise.resolve();
  const partir = () => {
    clearTimeout(minuterie);
    minuterie = null;
    if (!aEcrire) return file;
    aEcrire = false;
    const instantane = derniere;
    file = file.then(async () => {
      try {
        await ecrireEnBase(instantane);
        if (!aEcrire) {
          dire('ecrit');
          oublier();
        }
      } catch {
        aEcrire = true;
        dire('erreur');
        clearTimeout(minuterie);
        minuterie = setTimeout(partir, NOUVEL_ESSAI);
      }
    });
    return file;
  };
  return {
    lire: () => derniere,
    abonner(f) {
      abonnes.add(f);
      return () => abonnes.delete(f);
    },
    partir,
    noter(suite) {
      derniere = suite;
      aEcrire = true;
      garder(suite);
      dire('attente');
      clearTimeout(minuterie);
      minuterie = setTimeout(partir, ATTENTE);
      prevenir();
    },
    /** La fiche relue depuis la base remplace celle de l'écran, sauf si une frappe d'ici attend encore de partir. */
    recevoir(recue) {
      if (aEcrire || JSON.stringify(recue) === JSON.stringify(derniere)) return;
      derniere = recue;
      prevenir();
    },
  };
}

/** La copie gardée sur ce Mac, si elle est plus récente que la dernière note en base et différente d'elle ; sinon elle s'efface. */
function repriseLocale(cle, fiche) {
  try {
    const garde = JSON.parse(localStorage.getItem(cle) || 'null');
    if (!garde?.v) return null;
    const enBase = fiche.contenu_maj_le ? Date.parse(fiche.contenu_maj_le) : 0;
    if (garde.a > enBase && JSON.stringify(garde.v) !== JSON.stringify(depuisBase(fiche))) return garde.v;
    localStorage.removeItem(cle);
  } catch {
    /* copie illisible : on garde la base */
  }
  return null;
}

/** Ce que l'écran édite d'une fiche : des textes pour les champs, jamais rien. */
const depuisBase = (f) => ({
  pole: f.pole ?? '', poste: f.poste ?? '', effectif: f.effectif ?? null, personne: f.personne ?? '', auditeur: f.auditeur ?? '', vu_le: f.vu_le ?? '',
  statut: f.statut || 'a_voir', contenu: lireContenu(f.contenu),
});
// Les textes partent tels qu'on les tape (une espace finale comprise) : la base rend la même chose, et la frappe n'est pas coupée.
const ouNul = (texte) => (texte.trim() ? texte : null);
const versBase = (v) => ({
  pole: ouNul(v.pole), poste: ouNul(v.poste), effectif: v.effectif, personne: ouNul(v.personne), auditeur: ouNul(v.auditeur), vu_le: v.vu_le || null,
  statut: v.statut, contenu: v.contenu,
});

/** Une zone de saisie qui grandit avec ce qu'on y écrit. */
function Zone({ valeur, surChange, ...reste }) {
  const zone = useRef(null);
  const mesurer = () => {
    const z = zone.current;
    if (!z) return;
    z.style.height = 'auto';
    z.style.height = `${z.scrollHeight + 2}px`;
  };
  useLayoutEffect(mesurer, [valeur]);
  useEffect(() => {
    window.addEventListener('resize', mesurer);
    return () => window.removeEventListener('resize', mesurer);
  }, []);
  return <textarea ref={zone} rows={1} className="eq-champ eq-audit-zone" value={valeur} onChange={(e) => surChange(e.target.value)} {...reste} />;
}

function EditeurPoste({ client, fiche, fiches, dire }) {
  const depot = useDepot();
  const ui = useInterface();
  const membre = useEtat().membre;
  const cleLocale = `omega-fiche-poste:${fiche.id}`;
  const [enregistreur] = useState(() => creerEnregistreur((v) => depot.noterFichePoste(fiche.id, versBase(v)), dire, depuisBase(fiche), cleLocale));
  const v = useSyncExternalStore(enregistreur.abonner, enregistreur.lire);

  // Une saisie gardée sur ce Mac et jamais arrivée en base (réseau coupé, app fermée) repart, sauf si la fiche a été notée depuis.
  useEffect(() => {
    const reprise = repriseLocale(cleLocale, fiche);
    if (!reprise) return;
    enregistreur.noter(reprise);
    direMessage('Notes reprises de ce Mac : elles n’étaient pas encore enregistrées.');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une seule fois, à l'ouverture de la fiche
  }, []);

  // Un autre membre a noté, puis « Actualiser », ou Claude a complété la fiche : sa version arrive par la base.
  useEffect(() => {
    enregistreur.recevoir(depuisBase(fiche));
  }, [fiche, enregistreur]);
  // On quitte la fiche, l'onglet ou l'app : ce qui n'est pas encore parti part tout de suite.
  useEffect(() => {
    const partir = () => enregistreur.partir();
    window.addEventListener('pagehide', partir);
    document.addEventListener('visibilitychange', partir);
    return () => {
      window.removeEventListener('pagehide', partir);
      document.removeEventListener('visibilitychange', partir);
      partir();
    };
  }, [enregistreur]);

  const changer = (champs) => enregistreur.noter({ ...enregistreur.lire(), ...champs });
  /**
   * Change le contenu de l'entretien. La première note écrite fait passer la fiche « En cours » et la signe :
   * l'auditeur est la personne connectée, la date est aujourd'hui, sauf s'ils sont déjà remplis.
   * Ajouter ou retirer une ligne vide n'est pas une note.
   */
  const changerContenu = (modifier, note = true) => {
    const courant = enregistreur.lire();
    const contenu = modifier({ ...courant.contenu });
    if (!note || courant.statut !== 'a_voir') return changer({ contenu });
    changer({ contenu, statut: 'en_cours', auditeur: courant.auditeur.trim() ? courant.auditeur : membre?.nom || '', vu_le: courant.vu_le || aujourdHui() });
  };
  const changerTexte = (cle, texte) => changerContenu((c) => ({ ...c, [cle]: texte }));
  const changerLigne = (liste, i, cle, texte) => changerContenu((c) => ({ ...c, [liste]: c[liste].map((x, j) => (j === i ? { ...x, [cle]: texte } : x)) }));
  const retirerLigne = (liste, i) => changerContenu((c) => ({ ...c, [liste]: c[liste].filter((_, j) => j !== i) }), false);
  const ajouterTache = () => changerContenu((c) => ({ ...c, taches: [...c.taches, Object.fromEntries(COLONNES_TACHE.map(([cle]) => [cle, '']))] }), false);
  const ajouterProbleme = () =>
    changerContenu((c) => {
      // Le code se calcule sur toutes les fiches du client, celle-ci telle qu'elle est à l'écran.
      const toutes = fiches.map((f) => (f.id === fiche.id ? { ...f, pole: v.pole, contenu: c } : f));
      return { ...c, problemes: [...c.problemes, { code: codeSuivant(toutes, v.pole), texte: '', temps: '' }] };
    }, false);
  const retirerProbleme = (i) => {
    const p = v.contenu.problemes[i];
    if (!p.texte.trim()) return retirerLigne('problemes', i);
    ui.confirmer({
      titre: `Retirer ${p.code || 'ce problème'} ?`,
      texte: `« ${court(p.texte.trim(), 120)} » est retiré de cette fiche poste.`,
      libelle: 'Retirer',
      faire: () => retirerLigne('problemes', i),
      fait: 'Problème retiré',
    });
  };

  const c = v.contenu;
  const poles = [...new Set(fiches.map((f) => (f.pole || '').trim()).filter(Boolean))];
  const idListe = `eq-site-poles-${client.id}`;
  const champ = (cle, libelle, autres = {}) => (
    <label>
      <span className="eq-etiquette">{libelle}</span>
      <input className="eq-champ" value={v[cle]} onChange={(e) => changer({ [cle]: e.target.value })} {...autres} />
    </label>
  );
  const zone = ([cle, titre, aide]) => (
    <label key={cle} className="eq-site-zone">
      <strong>{typo(titre)}</strong>
      <small>{typo(aide)}</small>
      <Zone valeur={c[cle]} surChange={(texte) => changerTexte(cle, texte)} />
    </label>
  );
  const nbTaches = c.taches.filter((t) => t.tache.trim()).length;
  const nbProblemes = c.problemes.filter((p) => p.texte.trim()).length;

  return (
    <>
      <header className="eq-site-entete">
        <div>
          <span>{nomPole({ pole: v.pole })}</span>
          <h2>{typo(titrePoste({ poste: v.poste }))}</h2>
          <p>Un entretien d&apos;environ 45 minutes avec une personne à ce poste. Remplissez les cinq parties dans l&apos;ordre : tout s&apos;enregistre seul.</p>
        </div>
        <div className="eq-site-entete-actions">
          <span className="eq-groupe" role="group" aria-label="Où en est l'entretien">
            {STATUTS_POSTE.map(([cle, libelle]) => (
              <button key={cle} type="button" className={`eq-filtre${v.statut === cle ? ' is-active' : ''}`} aria-pressed={v.statut === cle} onClick={() => changer(cle === 'faite' ? { statut: cle, contenu: marquerRangee(v.contenu, membre?.nom) } : { statut: cle })}>
                {libelle}
              </button>
            ))}
          </span>
          <Bouton icone="copy-outline" onClick={() => copier(texteFiche({ ...fiche, ...versBase(v) }, client))}>
            Copier la fiche
          </Bouton>
          <small className="eq-cr-note eq-ter-rangee">{direRangement({ ...fiche, ...versBase(v) })}</small>
        </div>
      </header>

      <DerouleEntretien fiche={fiche} />

      <Etape n={1} titre="Qui on rencontre" aide="Le poste, la personne interrogée, qui mène l’entretien.">
        <div className="eq-site-champs">
          {champ('pole', 'Pôle', { list: idListe, placeholder: 'Atelier, Comptabilité…' })}
          {champ('poste', 'Poste', { placeholder: 'Chef d’atelier' })}
          {champ('personne', 'Personne rencontrée', { placeholder: 'Prénom, nom' })}
          <label>
            <span className="eq-etiquette">Personnes à ce poste</span>
            <input
              className="eq-champ"
              type="number"
              min="1"
              inputMode="numeric"
              placeholder="Combien ?"
              value={v.effectif ?? ''}
              onChange={(e) => {
                const n = Number.parseInt(e.target.value, 10);
                changer({ effectif: Number.isFinite(n) && n > 0 ? n : null });
              }}
            />
          </label>
          {champ('auditeur', 'Auditeur', { placeholder: membre?.nom || 'Qui mène l’entretien' })}
          {champ('vu_le', 'Date de l’entretien', { type: 'date' })}
        </div>
        <datalist id={idListe}>
          {poles.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
      </Etape>

      <Etape n={2} titre="Ce qu’il fait" aide="Une ligne par tâche : à quelle fréquence, combien de temps, en quel volume, avec quel outil." compte={nbTaches ? pluriel(nbTaches, 'tâche', 'tâches') : null}>
        {c.taches.length > 0 && (
          <div className="eq-site-taches" role="table" aria-label="Tâches du poste">
            <div className="eq-site-tache eq-site-tete eq-ter-tache" role="row">
              {COLONNES_TACHE.map(([cle, libelle]) => (
                <span key={cle} role="columnheader">
                  {libelle}
                </span>
              ))}
              <span role="columnheader" title="Demande-t-elle le jugement d’une personne ? Oui : la validation humaine se posera là. Non : le logiciel peut la faire.">
                Jugement
              </span>
              <span />
            </div>
            {c.taches.map((t, i) => (
              <div key={i} className="eq-site-tache eq-ter-tache" role="row">
                {COLONNES_TACHE.map(([cle, libelle]) => (
                  <input key={cle} className="eq-champ" value={t[cle]} placeholder={i === 0 ? EXEMPLES[cle] : undefined} aria-label={`${libelle}, tâche ${i + 1}`} onChange={(e) => changerLigne('taches', i, cle, e.target.value)} />
                ))}
                <span className="eq-groupe" role="group" aria-label={`Demande du jugement d’une personne, tâche ${i + 1}`}>
                  {JUGEMENTS.map(([cle, libelle]) => (
                    <button key={cle} type="button" className={`eq-filtre${t.jugement === cle ? ' is-active' : ''}`} aria-pressed={t.jugement === cle} title={DIT_JUGEMENT[cle]} onClick={() => changerLigne('taches', i, 'jugement', t.jugement === cle ? '' : cle)}>
                      {libelle}
                    </button>
                  ))}
                </span>
                <BoutonIcone icone="close-circle-outline" libelle={`Retirer la tâche ${i + 1}`} onClick={() => retirerLigne('taches', i)} />
              </div>
            ))}
          </div>
        )}
        <div className="eq-site-ajout">
          <Bouton icone="add-circle-outline" onClick={ajouterTache}>
            Ajouter une tâche
          </Bouton>
        </div>
      </Etape>

      <Etape n={3} titre="Ce qui coince" aide="Ce qu’il voit tous les jours, avec ses mots.">
        {ZONES_AVANT.map(zone)}
      </Etape>

      <Etape n={4} titre="Ses problèmes" aide="Un problème par ligne, avec le temps qu’il fait perdre chaque mois. Le code (ATE-1, COM-2…) suit le pôle et ne change plus." compte={nbProblemes ? pluriel(nbProblemes, 'problème', 'problèmes') : null}>
        {c.problemes.length > 0 && (
          <div className="eq-site-problemes">
            {c.problemes.map((p, i) => (
              <div key={p.code || i} className="eq-site-probleme">
                <b>{p.code || '—'}</b>
                <Zone valeur={p.texte} surChange={(texte) => changerLigne('problemes', i, 'texte', texte)} placeholder="Ce qui ne va pas, avec ses mots" aria-label={`Problème ${p.code}`} />
                <input className="eq-champ" value={p.temps} placeholder="Temps perdu par mois" aria-label={`Temps perdu par mois, ${p.code}`} onChange={(e) => changerLigne('problemes', i, 'temps', e.target.value)} />
                <BoutonIcone icone="close-circle-outline" libelle={`Retirer ${p.code || 'ce problème'}`} onClick={() => retirerProbleme(i)} />
              </div>
            ))}
          </div>
        )}
        <div className="eq-site-ajout">
          <Bouton icone="add-circle-outline" onClick={ajouterProbleme} disabled={!v.pole.trim()}>
            Ajouter un problème
          </Bouton>
          {!v.pole.trim() && <span className="eq-cr-note">Remplissez d&apos;abord le pôle, en 1 : il donne le code du problème.</span>}
        </div>
        {/* lot 2 : ce qui sort du périmètre signé, avec le temps perdu par mois ; ce sont les prochains modules à vendre */}
        <div className="eq-site-zone eq-ter-hors">
          <strong>Hors du périmètre signé</strong>
          <small>Ce qu’on a vu qui sort de ce que le client a signé, avec le temps que ça lui fait perdre chaque mois : les prochains modules.</small>
        </div>
        {c.hors_perimetre.length > 0 && (
          <div className="eq-site-problemes">
            {c.hors_perimetre.map((h, i) => (
              <div key={h.id || i} className="eq-site-probleme">
                <b>{`H${i + 1}`}</b>
                <Zone valeur={h.texte} surChange={(texte) => changerLigne('hors_perimetre', i, 'texte', texte)} placeholder="Ce qui sort du périmètre, avec ses mots" aria-label={`Hors du périmètre ${i + 1}`} />
                <input className="eq-champ" inputMode="decimal" value={h.heures_mois ?? ''} placeholder="Heures / mois" aria-label={`Heures perdues par mois, hors du périmètre ${i + 1}`} onChange={(e) => changerLigne('hors_perimetre', i, 'heures_mois', e.target.value)} />
                <BoutonIcone icone="close-circle-outline" libelle={`Retirer le hors périmètre ${i + 1}`} onClick={() => retirerLigne('hors_perimetre', i)} />
              </div>
            ))}
          </div>
        )}
        <div className="eq-site-ajout">
          <Bouton icone="add-circle-outline" onClick={() => changerContenu((x) => ({ ...x, hors_perimetre: [...x.hors_perimetre, { id: crypto.randomUUID(), texte: '', heures_mois: null }] }), false)}>
            Ajouter un hors périmètre
          </Bouton>
        </div>
      </Etape>

      <Etape n={5} titre="Pour la suite" aide="Ce qui ne doit pas sortir, ses idées, ce qu’il faut lui redemander.">
        {ZONES_APRES.map(zone)}
      </Etape>

      <p className="eq-cr-note eq-cr-sources">
        {typo(
          [
            [fiche.source === 'claude' ? 'Préparée par Claude' : fiche.auteur ? `Créée par ${fiche.auteur}` : 'Créée', fiche.cree_le && `le ${jourCourt(fiche.cree_le).toLowerCase()}`].filter(Boolean).join(' '),
            fiche.sources && `d’après : ${fiche.sources.replace(/\.\s*$/, '')}`,
          ]
            .filter(Boolean)
            .join(', ')
            .replace(/\.?$/, '.'),
        )}
      </p>
    </>
  );
}

/** Une partie de la fiche : son numéro, son titre, ce qu'on y note. */
function Etape({ n, titre, aide, compte, children }) {
  return (
    <section className="eq-audit-carte eq-site-etape">
      <header>
        <b aria-hidden="true">{n}</b>
        <div>
          <h3>{typo(titre)}</h3>
          {aide && <p>{typo(aide)}</p>}
        </div>
        {compte && <em>{compte}</em>}
      </header>
      {children}
    </section>
  );
}

/** Tous les problèmes relevés, pôle par pôle : ce que l'audit a trouvé, et ce qui reste à voir. */
function Synthese({ client, fiches }) {
  return (
    <>
      <header className="eq-site-entete">
        <div>
          <span>Synthèse</span>
          <h2>Problèmes relevés</h2>
          <p>Tous les problèmes notés dans les fiches, pôle par pôle : la matière du compte rendu d&apos;audit. Cliquez sur un poste pour ouvrir sa fiche.</p>
        </div>
        <div className="eq-site-entete-actions">
          <Bouton icone="copy-outline" onClick={() => copier(texteSynthese(fiches, client))}>
            Copier la synthèse
          </Bouton>
        </div>
      </header>
      {parPole(fiches).map((g, i) => {
        const problemes = tousLesProblemes(g.fiches);
        const faites = g.fiches.filter((f) => f.statut === 'faite').length;
        return (
          <section key={`${i}-${g.pole}`} className="eq-audit-carte">
            <header>
              <h3>{g.pole}</h3>
              <em>
                {pluriel(g.fiches.length, 'entretien', 'entretiens')} · {faites ? pluriel(faites, 'fait', 'faits') : 'aucun fait'}
              </em>
            </header>
            <ul className="eq-site-postes">
              {g.fiches.map((f) => (
                <li key={f.id} className={`is-${f.statut}`}>
                  <b aria-hidden="true" />
                  <span className="eq-lien" {...actionnable(() => aller(chemin(client.id, f.id)), 'link')}>
                    {titrePoste(f)}
                  </span>
                  <small>{[f.effectif && `${f.effectif} pers.`, f.personne, DIT_STATUT[f.statut]].filter(Boolean).join(' · ')}</small>
                </li>
              ))}
            </ul>
            {problemes.length > 0 ? (
              <div className="eq-tableau-defile">
                <table className="eq-audit-table">
                  <thead>
                    <tr>
                      <th>Code</th>
                      <th>Problème</th>
                      <th>Temps perdu</th>
                      <th>Poste</th>
                    </tr>
                  </thead>
                  <tbody>
                    {problemes.map((p, j) => (
                      <tr key={j}>
                        <td className="eq-site-code">{p.code}</td>
                        <td>{typo(p.texte.trim())}</td>
                        <td>{p.temps.trim()}</td>
                        <td>{p.poste}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="eq-vide-ligne">Aucun problème relevé dans ce pôle pour l&apos;instant.</p>
            )}
          </section>
        );
      })}
    </>
  );
}
