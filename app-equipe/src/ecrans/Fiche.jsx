// La fiche d'un client, sur une seule page (décision de Teo, 04/12/2026). En haut, le schéma du parcours en 14 étapes
// (6 pour vendre, 8 pour livrer ; réponses et démo vivent dans la R2), l'étape du client en noir. Dessous : ce qu'il faut faire maintenant, le suivi,
// les rendez-vous et le contact. Plus d'onglets : un clic sur une étape ouvre son document (fiche d'audit,
// compte rendu, réponses, proposition, fiches poste) sous le schéma, et « Retour à la fiche » ramène à la page.
// Les règles qui placent le client à une étape sont dans src/lib/parcours.js ; on peut la corriger à la main.
// Un champ sans donnée reste vide : rien n'est inventé.
//
// Demande de Teo du 04/12 au soir : un schéma plus lisible (une flèche entre deux étapes, un cadenas sur celles pas encore
// atteintes) et, au clic sur une étape, tout son détail dessous : un bandeau (ce qu'elle est, ce qui en sort, qui,
// où on en est) puis ses documents en entier. Le R1 montre sa fiche d'audit et son compte rendu, la Synthèse les
// problèmes relevés et les fiches poste ; une étape sans document montre le suivi et les rendez-vous.
//
// Rangée en sections le 05/12/2026 (Teo : « il y a 100 fois trop d'informations… pas de section pour séparer ») :
//   - un seul en-tête : avatar, nom, statut, le rappel du compte rendu en pastille, et à droite les onglets
//     Vue d'ensemble · Suivi · Rendez-vous · Pièces (« Vue d'ensemble » ramène à la fiche, comme « Retour à la fiche ») ;
//   - la vue d'ensemble en cartes : Maintenant et Contact en haut, le Parcours sur toute la largeur, puis Dossier et Notes
//     à gauche, l'activité (rendez-vous, suivi) à droite ;
//   - une étape ouverte : une seule barre (étape précédente, l'étape et où elle en est, étape suivante, « Parcours »
//     qui déplie le schéma, ce qu'est l'étape et le sélecteur d'étape ; les documents de l'étape à droite), puis le document.
import { useMemo, useState } from 'react';
import { Icone } from '../coquille/Icone.jsx';
import { Entete } from '../coquille/Entete.jsx';
import { Bouton, BoutonIcone, Champ, Statut, actionnable, dire, ouRien, tenter, useInterface } from '../coquille/Communs.jsx';
import { useDepot, useEtat, parDebut } from '../donnees/depot.js';
import { aller } from '../lib/route.js';
import { ajouterJours, aujourdHui, champHeure, cleJour, debutSemaine, ecart, echeance, heure, instant, jourBref, jourCourt } from '../lib/dates.js';
import { ORDRE_STATUTS, STATUTS, TYPES_DOCUMENT, TYPES_RDV, TYPES_SUIVI } from '../lib/libelles.js';
import { groupesDuClient } from '../lib/groupes.js';
import { BLOCS, ETAPES_PARCOURS, etapeDuClient, etapeParCle, traceEtape } from '../lib/parcours.js';
import { numeroWhatsApp, ouvrirConversation, useWhatsApp } from '../whatsapp/lien.js';
import { CarteRdv } from './Aujourdhui.jsx';
import { LigneAudit } from './Audit.jsx';
import { LigneCompteRendu, RappelCompteRendu } from './CompteRendu.jsx';
import { LigneProposition } from './Proposition.jsx';
import { LigneReponses } from './Reponses.jsx';
import { LigneSurSite } from './SurSite.jsx';
import { LignePieces } from './Pieces.jsx';
import { LigneTranscriptions } from './Transcription.jsx';
import { BoutonPorteR2, PorteR2 } from './R2.jsx';
import { CadreFiche } from '../v2/efferd/pages/Fiche.tsx'; // 13/12/2026 : la fiche sur les composants de la référence (efferd)
import { SyntheseEfferd as SyntheseEquipe } from '../v2/efferd/livraison/Synthese.tsx'; // 13/12/2026 : la synthèse sur la référence
import { MiseEnPlaceEquipe as MiseEnPlace } from '../v2/efferd/livraison/MiseEnPlace.tsx'; // 13/12/2026 : sur la référence
import { FormationEquipe as Formation } from '../v2/efferd/livraison/Formation.tsx';
import { DemarrageEquipe as Demarrage } from '../v2/efferd/livraison/Demarrage.tsx';
import { SuiviMensuelEquipe as SuiviMensuel } from '../v2/efferd/livraison/SuiviMensuel.tsx';
import { HistoriqueEfferd } from '../v2/efferd/onglets/Historique.tsx'; // 13/12/2026 : l'historique du suivi sur la référence
import { PointEfferd } from '../v2/efferd/onglets/Point.tsx'; // 13/12/2026 : « Le point » sur les composants de la référence
import { RendezVousEfferd } from '../v2/efferd/onglets/RendezVous.tsx'; // 13/12/2026 : les rendez-vous sur la référence
import { CompteRenduEfferd } from '../v2/efferd/onglets/CompteRendu.tsx'; // 13/12/2026 : le compte rendu sur la référence
import { AuditEfferd } from '../v2/efferd/onglets/Audit.tsx'; // 13/12/2026 : la fiche d'audit et sa salle sur la référence
import { ReponsesEfferd } from '../v2/efferd/onglets/Reponses.tsx'; // 13/12/2026 : les réponses sur la référence
import { PropositionEfferd } from '../v2/efferd/onglets/Proposition.tsx'; // 13/12/2026 : la proposition sur la référence
import { PiecesEfferd } from '../v2/efferd/onglets/Pieces.tsx'; // 13/12/2026 : les pièces sur la référence
import { TranscriptionsEfferd } from '../v2/efferd/onglets/Transcription.tsx'; // 13/12/2026 : les transcriptions sur la référence
import { SurSiteEfferd } from '../v2/efferd/onglets/SurSite.tsx'; // 13/12/2026 : l'audit sur site sur la référence
import { RestitutionEfferd } from '../v2/efferd/livraison/Restitution.tsx'; // 13/12/2026 : la restitution sur la référence
import { EtapeClient } from '../v2/efferd/livraison/EtapeClient.tsx'; // 13/12/2026 : la page d'étape sur la référence
import { CLES_SYNTHESE, syntheseDuClient } from '../lib/synthese-audit.js';
import { dossiers, faitsDuDossier } from '../lib/parcours.js';
import { problemesDuCompteRendu } from '../lib/reponses.js';
import { estFicheLancement, estFicheR1, estFicheR2, estFicheRestitution } from '../lib/audit.js';

const quand = (valeur) => `${jourCourt(valeur)}, ${heure(valeur)}`;
/** Les onglets de l'en-tête : les pages de la fiche. Un document d'étape s'ouvre par le parcours, pas par ici. */
const ONGLETS_FICHE = [
  ['ensemble', "Vue d'ensemble"],
  ['suivi', 'Suivi'],
  ['rendez-vous', 'Rendez-vous'],
  ['pieces', 'Pièces'],
];
const SUIVI_VISIBLE = 5;
const RDV_PASSES_VISIBLES = 3;

export function Fiche({ route }) {
  const etat = useEtat();
  const client = etat.clients.find((c) => c.id === route.id);
  const rdv = useMemo(() => etat.rdv.filter((r) => r.client_id === route.id).sort(parDebut), [etat.rdv, route.id]);
  // Du plus récent au plus ancien ; à date égale, la dernière entrée saisie d'abord.
  const suivi = useMemo(
    () => etat.suivi.filter((s) => s.client_id === route.id).sort((a, b) => new Date(b.date_le) - new Date(a.date_le) || new Date(b.cree_le) - new Date(a.cree_le)),
    [etat.suivi, route.id],
  );
  const documents = useMemo(() => etat.documents.filter((d) => d.client_id === route.id), [etat.documents, route.id]);
  // La plus récente d'abord : c'est elle que l'étape ouvre.
  const audits = useMemo(
    () => etat.audits.filter((a) => a.client_id === route.id).sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le)),
    [etat.audits, route.id],
  );
  const comptesRendus = useMemo(
    () => etat.comptesRendus.filter((x) => x.client_id === route.id).sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le)),
    [etat.comptesRendus, route.id],
  );
  const propositions = useMemo(
    () => etat.propositions.filter((x) => x.client_id === route.id).sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le)),
    [etat.propositions, route.id],
  );
  const reponses = useMemo(
    () => etat.reponses.filter((x) => x.client_id === route.id).sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le)),
    [etat.reponses, route.id],
  );
  // L'audit sur site, après la signature : une fiche par poste, dans l'ordre où l'équipe les a listés.
  const fichesPoste = useMemo(() => etat.fichesPoste.filter((x) => x.client_id === route.id), [etat.fichesPoste, route.id]);
  // Le lancement (src/lib/lancement.js) : la mission et les documents attendus ; la synthèse, pour l'étape d'après l'audit.
  const missions = useMemo(() => etat.missions.filter((x) => x.client_id === route.id), [etat.missions, route.id]);
  const attendus = useMemo(() => (etat.attendus || []).filter((x) => x.client_id === route.id), [etat.attendus, route.id]);
  const syntheses = useMemo(() => etat.syntheses.filter((x) => x.client_id === route.id), [etat.syntheses, route.id]);
  // La mise en place (src/lib/mise-en-place.js) : son feu vert du lot 1 fait passer le client à la Formation.
  const mises = useMemo(() => (etat.mises || []).filter((x) => x.client_id === route.id), [etat.mises, route.id]);
  // La formation (src/lib/formation.js) : du feu vert du lot 1 à « Prêt à démarrer ».
  const formations = useMemo(() => (etat.formations || []).filter((x) => x.client_id === route.id), [etat.formations, route.id]);
  // Le démarrage (src/lib/demarrage.js) : la veille, le jour J et les trente jours d'accompagnement.
  const demarrages = useMemo(() => (etat.demarrages || []).filter((x) => x.client_id === route.id), [etat.demarrages, route.id]);
  // Le suivi mensuel (src/lib/suivi-mensuel.js) : le point du mois contre la base de l'audit, le bilan du trimestre.
  const suivis = useMemo(() => (etat.suivis || []).filter((x) => x.client_id === route.id), [etat.suivis, route.id]);

  if (!client) {
    return (
      <div className="eq-vide">
        Cette fiche n&apos;existe pas ou a été retirée.{' '}
        <span className="eq-lien" {...actionnable(() => aller('clients'), 'link')}>
          Revenir aux clients
        </span>
      </div>
    );
  }
  const ouvrir = (onglet) => aller(onglet === 'ensemble' ? `clients/${client.id}` : `clients/${client.id}?onglet=${onglet}`);
  const dossier = { rdv, audits, comptesRendus, reponses, propositions, fichesPoste, missions, attendus, syntheses, mises, formations, demarrages, suivis };
  const ici = etapeDuClient(client, dossier);
  // Les anciens onglets Suivi et Rendez-vous restent ouvrables (« Tout l'historique », « Tous les rendez-vous ») ;
  // la page de la fiche les résume.
  const page = route.onglet === 'ensemble';
  // Ouverte depuis l'étape R1, R2 ou Lancement, la fiche d'audit ne propose que les fiches de cette version.
  const PAR_ETAPE = { r1: estFicheR1, r2: estFicheR2, lancement: estFicheLancement, restitution: estFicheRestitution };
  const auditsVus = PAR_ETAPE[route.etape] ? audits.filter(PAR_ETAPE[route.etape]) : audits;
  // La synthèse et le plan de l'audit (05/12/2026, Teo : « copie les pages présentes sur le dashboard espace 2 ») :
  // ses cinq vues reprennent des pages d'espace2 (src/v2/daliro/SyntheseEquipe.tsx) ; les circuits sont en pleine page,
  // comme le circuit de validation de FILED, hors du cadre de la fiche.
  const vueSynthese = route.onglet === 'sur-site' && CLES_SYNTHESE.includes(route.poste) ? route.poste : null;
  const pageSynthese = vueSynthese ? (
    <SyntheseEquipe
      key={vueSynthese}
      client={client}
      fiches={fichesPoste}
      synthese={syntheseDuClient(etat.syntheses, client.id)}
      r1={(() => {
        const cr = faitsDuDossier(client, dossiers(etat).get(client.id)).cr;
        return cr ? problemesDuCompteRendu(cr.contenu) : [];
      })()}
      vue={vueSynthese}
    />
  ) : null;
  // 06/12/2026 (Teo, depuis la page Vendre : « je veux exactement ces mêmes pages-là, mais par client ») : une étape du
  // client (#/clients/<id>?etape=<clé>) prend la page d'une étape (src/v2/pages/EtapeClient.tsx), en pleine page comme elle.
  // CorpsEtape reste défini plus bas, inutilisé.
  if (route.onglet === 'etape' && etapeParCle(route.etape))
    return (
      <div className="efd flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
        <EtapeClient client={client} dossier={dossier} ici={ici} cle={route.etape} suivi={suivi} />
      </div>
    );

  // 05/12/2026 (Teo : « pour la page client je veux que tu reprennes les pages de Daliro ») : la fiche est posée dans la
  // fiche d'un chantier de Daliro (src/v2/daliro/FicheClient.tsx) : fil d'Ariane, onglets en pilules, aperçu de l'Initiative
  // de Linear, volet de détails. L'aperçu y est dessiné ; les autres onglets gardent les écrans ci-dessous, posés dans sa zone.
  // Entete, VueEnsemble, ONGLETS_FICHE et BarreEtape restent définis dans ce fichier, inutilisés.
  // 13/12/2026 : les onglets refaits sur les composants de la référence (src/v2/efferd/onglets) ; les autres restent
  // dans leur ancien cadre, le temps d'être refaits.
  const neuf =
    route.onglet === 'suivi' ? (
      route.vue === 'historique' ? <HistoriqueEfferd client={client} suivi={suivi} /> : <PointEfferd client={client} dossier={dossier} suivi={suivi} />
    ) : route.onglet === 'rendez-vous' ? (
      <RendezVousEfferd client={client} rdv={rdv} />
    ) : route.onglet === 'compte-rendu' ? (
      <CompteRenduEfferd client={client} comptesRendus={comptesRendus} audits={audits} choisi={route.cr} />
    ) : route.onglet === 'sur-site' && pageSynthese ? (
      pageSynthese
    ) : route.onglet === 'sur-site' ? (
      <SurSiteEfferd client={client} fiches={fichesPoste} choisi={route.poste} />
    ) : route.onglet === 'restitution' ? (
      <RestitutionEfferd client={client} poste={route.poste} />
    ) : route.onglet === 'mise-en-place' ? (
      <MiseEnPlace client={client} poste={route.poste} />
    ) : route.onglet === 'formation' ? (
      <Formation client={client} poste={route.poste} />
    ) : route.onglet === 'demarrage' ? (
      <Demarrage client={client} poste={route.poste} />
    ) : route.onglet === 'suivi-mensuel' ? (
      <SuiviMensuel client={client} poste={route.poste} />
    ) : route.onglet === 'transcription' ? (
      <TranscriptionsEfferd client={client} rdv={rdv} choisie={route.tr} rdvVoulu={route.rdv} replique={route.replique} />
    ) : route.onglet === 'pieces' ? (
      <PiecesEfferd client={client} choisi={route.poste} />
    ) : route.onglet === 'proposition' ? (
      <PropositionEfferd client={client} propositions={propositions} comptesRendus={comptesRendus} choisie={route.prop} />
    ) : route.onglet === 'reponses' ? (
      <ReponsesEfferd client={client} jeux={reponses} comptesRendus={comptesRendus} choisi={route.rep} />
    ) : route.onglet === 'audit' ? (
      <AuditEfferd client={client} audits={auditsVus} choisie={route.fiche} lancement={route.etape === 'lancement'} restitution={route.etape === 'restitution'} r2={route.etape === 'r2'} />
    ) : null;
  return (
    <CadreFiche client={client} route={route} dossier={dossier} ici={ici} rdv={rdv} suivi={suivi} documents={documents} neuf={neuf}>
      {route.onglet === 'etape' && <CorpsEtape client={client} ici={ici} dossier={dossier} cle={route.etape} rdv={rdv} suivi={suivi} ouvrir={ouvrir} />}
      {/* 06/12/2026 (Teo : « cette page-là, tu dois la changer… la page À payer, choisis ») : l'onglet Activité reprend
          « À payer » d'espace2 (src/v2/pages/BoiteSuivi.tsx). Suivi, Echanges, ProchaineAction et Redaction restent définis ici, inutilisés. */}
      {/* 07/12/2026 (Teo : « ce qui est affiché, ça me sert à rien ») : l'onglet montre le point sur l'affaire, sur le
          « Point du matin » d'espace2 (src/v2/pages/PointAffaire.tsx) ; la boîte du suivi reste entière à ?vue=historique. */}
      {route.onglet === 'reponses' && ici && etapeParCle(ici.cle).n >= etapeParCle('r2').n && (
        <PlacePorteR2 key={client.id} client={client} dossier={dossier} ouverte={route.porte} />
      )}
    </CadreFiche>
  );
}

/**
 * « Prêts pour la R2 » (src/ecrans/R2.jsx), depuis la coquille d'espace2 (05/12) : en tête de la page « Réponses et démo »,
 * dès que le client a atteint la R2. Repliée, sauf si l'adresse porte `porte=1` (le lien de la carte « R2 à préparer »).
 */
function PlacePorteR2({ client, dossier, ouverte }) {
  const [deplie, setDeplie] = useState(!!ouverte);
  return (
    <section className="eq-porte-r2-place" aria-label="Prêts pour la R2">
      <div className="eq-porte-r2-tete">
        <BoutonPorteR2 client={client} dossier={dossier} deplie={deplie} basculer={() => setDeplie(!deplie)} />
      </div>
      {deplie && (
        <div id="fil-porte-r2" className="eq-fil-pli eq-r2-pli">
          <PorteR2 client={client} dossier={dossier} />
        </div>
      )}
    </section>
  );
}

/** Un document de l'étape existe-t-il déjà dans le dossier du client ? (la fiche d'audit de sa version, le compte rendu…) */
function cible(e, dossier) {
  // La R2 a deux documents : les réponses (et la démo qui en sort), puis la fiche de la R2.
  if (e.cle === 'r2') return dossier.reponses.length > 0 || dossier.audits.some(estFicheR2);
  if (e.cle === 'lancement') return dossier.audits.some(estFicheLancement) || (dossier.attendus || []).length > 0;
  if (e.cle === 'restitution') return dossier.audits.some(estFicheRestitution);
  if (e.cle === 'mise-en-place') return (dossier.mises || []).some((m) => !m.supprime_le);
  if (e.cle === 'formation') return (dossier.formations || []).some((f) => !f.supprime_le);
  if (e.cle === 'demarrage') return (dossier.demarrages || []).some((d) => !d.supprime_le);
  if (e.cle === 'suivi-mensuel') return (dossier.suivis || []).some((s) => !s.supprime_le);
  if (e.onglet === 'audit') return dossier.audits.some(estFicheR1);
  const table = { 'compte-rendu': 'comptesRendus', reponses: 'reponses', proposition: 'propositions', 'sur-site': 'fichesPoste' }[e.onglet];
  return Boolean(table && dossier[table].length);
}

/**
 * Où en est une étape pour ce client : « fait » (passée), « ici » (celle du moment) ou « verrou » (pas encore atteinte).
 * Hors parcours (client perdu, jamais contacté), une étape qui a déjà un document compte comme faite : un client perdu
 * après son R1 garde sa fiche d'audit ouvrable. Dans le parcours, tout ce qui suit l'étape du moment est sous cadenas,
 * même quand le document est partagé (Signature après Proposition).
 */
export function etatEtape(e, n, dossier) {
  if (e.n < n) return 'fait';
  if (e.n === n) return 'ici';
  return !n && cible(e, dossier) ? 'fait' : 'verrou';
}
const ETATS = { fait: 'Faite', ici: 'En cours', verrou: 'Pas encore' };

/**
 * Les documents montrés à une étape, dans l'ordre (le premier s'ouvre au clic sur l'étape) : { nom, onglet, requete, poste }.
 * Une étape qui a un type de document en montre toujours au moins un : vide, son écran dit comment le demander.
 */
export function documentsEtape(e, dossier) {
  const audit = (r2) => dossier.audits.find(r2 ? estFicheR2 : estFicheR1);
  const fiche = (r2, nom) => {
    const a = audit(r2);
    return { nom, onglet: 'audit', requete: a ? `onglet=audit&fiche=${a.id}` : 'onglet=audit' };
  };
  const cr = { nom: 'Compte rendu', onglet: 'compte-rendu', requete: 'onglet=compte-rendu' };
  // La transcription Fathom du rendez-vous (salle de R1, 04/12) : toujours montrée au R1 et au compte rendu, d'où on la range.
  const tr = { nom: 'Transcription', onglet: 'transcription', requete: 'onglet=transcription' };
  switch (e.cle) {
    case 'r1':
      return [fiche(false, "Fiche d'audit"), tr, ...(dossier.comptesRendus.length ? [cr] : [])];
    case 'compte-rendu':
      return [cr, tr, ...(audit(false) ? [fiche(false, "Fiche d'audit du R1")] : [])];
    case 'r2':
      // Dans l'ordre du travail : les réponses (choisies, puis construites dans la démo), puis la fiche de la R2.
      return [{ nom: 'Réponses et démo', onglet: 'reponses', requete: 'onglet=reponses' }, fiche(true, 'Fiche de la R2')];
    case 'proposition':
    case 'signature':
      return [{ nom: 'Proposition', onglet: 'proposition', requete: 'onglet=proposition' }];
    case 'lancement': {
      // La visio de lancement (une fiche d'audit LANCEMENT), les documents à recevoir, puis le J-10 à J-1 de la mission.
      const l = dossier.audits.find(estFicheLancement);
      return [
        { nom: 'Visio de lancement', onglet: 'audit', requete: l ? `onglet=audit&fiche=${l.id}` : 'onglet=audit' },
        { nom: 'Documents à recevoir', onglet: 'pieces', poste: 'a-recevoir', requete: 'onglet=pieces&poste=a-recevoir' },
        { nom: 'Avant l’audit', onglet: 'sur-site', poste: 'avant', requete: 'onglet=sur-site&poste=avant' },
      ];
    }
    case 'audit-sur-site':
      return [{ nom: 'Fiches poste', onglet: 'sur-site', requete: 'onglet=sur-site' }];
    case 'restitution': {
      // La préparation et l'appel « pas de surprise » (une fiche d'audit RESTITUTION), la salle de la réunion, le support.
      const r = dossier.audits.find(estFicheRestitution);
      return [
        { nom: 'Préparer la restitution', onglet: 'audit', requete: r ? `onglet=audit&fiche=${r.id}` : 'onglet=audit' },
        { nom: 'La réunion', onglet: 'restitution', poste: 'reunion', requete: 'onglet=restitution&poste=reunion' },
        { nom: 'Le support', onglet: 'restitution', poste: 'support', requete: 'onglet=restitution&poste=support' },
      ];
    }
    case 'mise-en-place':
      // Du plan validé à « Omega prêt » (src/v2/daliro/MiseEnPlaceEquipe.tsx) : le tableau des lots et leur feu vert, la
      // reprise des données, les agents à blanc, la recette et son PV, le point de la semaine et le journal.
      return [
        { nom: 'Le tableau', onglet: 'mise-en-place', poste: 'tableau', requete: 'onglet=mise-en-place&poste=tableau' },
        { nom: 'La reprise des données', onglet: 'mise-en-place', poste: 'donnees', requete: 'onglet=mise-en-place&poste=donnees' },
        { nom: 'Les agents à blanc', onglet: 'mise-en-place', poste: 'agents', requete: 'onglet=mise-en-place&poste=agents' },
        { nom: 'La recette', onglet: 'mise-en-place', poste: 'recette', requete: 'onglet=mise-en-place&poste=recette' },
        { nom: 'Le point de la semaine', onglet: 'mise-en-place', poste: 'semaine', requete: 'onglet=mise-en-place&poste=semaine' },
      ];
    case 'formation':
      // Du feu vert du lot 1 à « Prêt à démarrer » (src/v2/daliro/FormationEquipe.tsx) : qui apprend quoi, les séances par
      // métier, les gestes refaits seul, les fiches au poste et les critères du démarrage.
      return [
        { nom: 'Qui apprend quoi', onglet: 'formation', poste: 'qui', requete: 'onglet=formation&poste=qui' },
        { nom: 'Les séances', onglet: 'formation', poste: 'seances', requete: 'onglet=formation&poste=seances' },
        { nom: 'Il sait faire', onglet: 'formation', poste: 'sait-faire', requete: 'onglet=formation&poste=sait-faire' },
        { nom: 'Les fiches au poste', onglet: 'formation', poste: 'fiches', requete: 'onglet=formation&poste=fiches' },
        { nom: 'Prêt à démarrer', onglet: 'formation', poste: 'pret', requete: 'onglet=formation&poste=pret' },
      ];
    case 'demarrage':
      // De la veille à la fin de l'accompagnement (src/v2/daliro/DemarrageEquipe.tsx) : le go et les contrôles de la bascule,
      // les agents passés en réel, le journal des questions et incidents, les trente jours et leurs critères de sortie.
      return [
        { nom: 'La veille et le jour J', onglet: 'demarrage', poste: 'bascule', requete: 'onglet=demarrage&poste=bascule' },
        { nom: 'Les agents en réel', onglet: 'demarrage', poste: 'agents', requete: 'onglet=demarrage&poste=agents' },
        { nom: 'Les questions et incidents', onglet: 'demarrage', poste: 'journal', requete: 'onglet=demarrage&poste=journal' },
        { nom: 'Les 30 jours', onglet: 'demarrage', poste: 'trente-jours', requete: 'onglet=demarrage&poste=trente-jours' },
      ];
    case 'suivi-mensuel':
      // Une fois Omega en service (src/v2/daliro/SuiviMensuelEquipe.tsx) : le point du mois contre la base de l'audit, ce
      // qui tourne et ce qui coince ; la santé (interne), l'interlocuteur et l'abonnement ; l'historique mois après mois ;
      // une seule liste d'améliorations et les demandes en plus, chiffrées par Teo et construites après l'accord écrit du
      // client.
      return [
        { nom: 'Le mois', onglet: 'suivi-mensuel', poste: 'mois', requete: 'onglet=suivi-mensuel&poste=mois' },
        { nom: 'La santé', onglet: 'suivi-mensuel', poste: 'sante', requete: 'onglet=suivi-mensuel&poste=sante' },
        { nom: "L'historique", onglet: 'suivi-mensuel', poste: 'historique', requete: 'onglet=suivi-mensuel&poste=historique' },
        { nom: 'Améliorations et demandes', onglet: 'suivi-mensuel', poste: 'ameliorations', requete: 'onglet=suivi-mensuel&poste=ameliorations' },
      ];
    case 'synthese':
      return [
        { nom: 'Problèmes relevés', onglet: 'sur-site', poste: 'problemes', requete: 'onglet=sur-site&poste=problemes' },
        { nom: 'Fiches poste', onglet: 'sur-site', requete: 'onglet=sur-site' },
      ];
    default:
      return [];
  }
}

/** Le chemin d'une étape : son premier document, ou sa page à elle (étape sans document, ou pas encore atteinte). */
export function cheminEtape(clientId, e, n, dossier) {
  const docs = etatEtape(e, n, dossier) === 'verrou' ? [] : documentsEtape(e, dossier);
  return `clients/${clientId}?${docs.length ? `${docs[0].requete}&` : ''}etape=${e.cle}`;
}

/** L'étape montrée sous le schéma : celle de l'adresse, sinon celle du document ouvert ; aucune sur la page de la fiche. */
function etapeOuverte(route, dossier, n) {
  if (route.etape) return route.etape;
  if (route.onglet === 'ensemble' || route.onglet === 'etape') return null;
  // Plusieurs étapes mènent au même document (R1 et R2 à la fiche d'audit, Proposition et Signature à la proposition) :
  // pour la fiche d'audit, sa version décide ; sinon, la plus proche du client.
  if (route.onglet === 'audit') {
    const a = dossier.audits.find((x) => x.id === route.fiche) || dossier.audits[0];
    return a ? (estFicheR2(a) ? 'r2' : estFicheLancement(a) ? 'lancement' : estFicheRestitution(a) ? 'restitution' : 'r1') : null;
  }
  if (route.onglet === 'restitution') return 'restitution';
  if (route.onglet === 'mise-en-place') return 'mise-en-place';
  if (route.onglet === 'formation') return 'formation';
  if (route.onglet === 'demarrage') return 'demarrage';
  if (route.onglet === 'suivi-mensuel') return 'suivi-mensuel';
  // La transcription n'est l'onglet d'aucune étape : elle se montre au R1 et au compte rendu.
  const memes = ETAPES_PARCOURS.filter((e) => (route.onglet === 'transcription' ? e.cle === 'r1' || e.cle === 'compte-rendu' : e.onglet === route.onglet));
  return (memes.filter((e) => e.n <= n).pop() || memes[0])?.cle || null;
}

/** Le cadenas des étapes pas encore atteintes, dessiné ici : le jeu d'icônes de l'app n'en a pas. */
function Cadenas({ taille = 12 }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M7 10V7.5a5 5 0 0 1 10 0V10h.5a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-7A2.5 2.5 0 0 1 6.5 10H7Zm2 0h6V7.5a3 3 0 1 0-6 0V10Z" />
    </svg>
  );
}

/** Ce que porte la puce d'une étape : une coche si elle est faite, un cadenas si elle n'est pas atteinte, son icône sinon. */
function Puce({ e, etat, taille = 12 }) {
  if (etat === 'fait') return '✓';
  if (etat === 'verrou') return <Cadenas taille={taille} />;
  return <Icone nom={e.icone} taille={taille} />;
}

/**
 * Le schéma du parcours : une ligne « On vend », une ligne « On livre », une flèche d'une étape à la suivante (verte sur
 * le chemin déjà fait). Les étapes faites sont cochées, celle du client en noir, les suivantes sous cadenas.
 * Il vit dans la carte « Parcours » de la vue d'ensemble, et se déplie sous la barre d'une étape ouverte (« Parcours »).
 * Un clic ouvre l'étape ; un second clic sur l'étape ouverte referme et ramène à la fiche.
 */
function LignesParcours({ client, n, dossier, ouverte = null, ouvrir, apres }) {
  return (
    <div className="eq-schema">
      {BLOCS.map(([bloc, titre]) => (
        <ol key={bloc} className="eq-schema-ligne" aria-label={titre}>
          <li className="eq-schema-bloc" aria-hidden="true">
            {titre}
          </li>
          {ETAPES_PARCOURS.filter((e) => e.bloc === bloc).map((e) => {
            const etatPas = etatEtape(e, n, dossier);
            const classes = ['eq-schema-pas', `is-${etatPas}`, ouverte === e.cle && 'is-ouvert'].filter(Boolean).join(' ');
            return (
              <li key={e.cle}>
                <button
                  type="button"
                  className={classes}
                  aria-current={e.n === n ? 'step' : undefined}
                  aria-expanded={ouverte ? ouverte === e.cle : undefined}
                  title={`${e.libelle} (${ETATS[etatPas].toLowerCase()}) : ${e.quoi}`}
                  onClick={() => {
                    apres?.();
                    if (ouverte === e.cle) ouvrir('ensemble');
                    else aller(cheminEtape(client.id, e, n, dossier));
                  }}
                >
                  <i>
                    <Puce e={e} etat={etatPas} />
                  </i>
                  <span>{e.nom}</span>
                </button>
              </li>
            );
          })}
        </ol>
      ))}
    </div>
  );
}

/**
 * Le sélecteur d'étape : choisir l'étape à la main quand l'app n'a pas la preuve. « Automatique » rend la main à l'app.
 * Absent pour un client perdu.
 */
function ChoixEtape({ client, ici }) {
  const depot = useDepot();
  const etat = useEtat();
  if (client.statut === 'perdu') return null;
  const corriger = (ev) => {
    const v = ev.target.value;
    tenter(
      () => depot.modifierClient(client.id, { etape_parcours: v || null, etape_parcours_le: v ? new Date().toISOString() : null, etape_parcours_par: v ? etat.membre?.nom || null : null }),
      v ? `Étape corrigée : ${etapeParCle(v).nom}` : "L'app choisit de nouveau l'étape",
    );
  };
  return (
    <label className="eq-schema-corriger" title="Choisir l'étape à la main quand l'app n'a pas la preuve (un R1 fait sans compte rendu rangé, par exemple). Dès que les documents vont plus loin, l'app reprend la main.">
      <span>Étape</span>
      <select value={etapeParCle(client.etape_parcours)?.cle || ''} onChange={corriger}>
        <option value="">Automatique ({ici?.auto ? etapeParCle(ici.auto).libelle : 'hors parcours'})</option>
        {BLOCS.map(([bloc, titre]) => (
          <optgroup key={bloc} label={titre}>
            {/* lot 4 (coordination) : « Jalon de direction » seulement si base/034 est appliqué, sinon la base refuse la clé. */}
            {ETAPES_PARCOURS.filter((e) => e.bloc === bloc && (e.cle !== 'jalon-direction' || etat.tablesPosees?.jalonsClients)).map((e) => (
              <option key={e.cle} value={e.cle}>
                {e.libelle}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

/** Ce qu'est une étape, en trois phrases : ce que c'est, ce qui en sort, qui la mène. */
function ExpliqueEtape({ e }) {
  return (
    <dl className="eq-fil-explique">
      <div>
        <dt>Ce que c&apos;est</dt>
        <dd>{e.quoi}</dd>
      </div>
      <div>
        <dt>Ce qui en sort</dt>
        <dd>{e.sort}</dd>
      </div>
      {e.qui && (
        <div>
          <dt>Qui</dt>
          <dd>{e.qui}</dd>
        </div>
      )}
    </dl>
  );
}

/**
 * La barre de l'étape ouverte, une seule ligne au-dessus de son document : l'étape précédente, l'étape (sa puce, son état,
 * la tâche du moment ou ce qui prouve qu'elle est faite), l'étape suivante, « Parcours », et à droite les documents de l'étape.
 * « Parcours » déplie le schéma des 14 étapes, ce qu'est l'étape et le sélecteur d'étape ; choisir une étape le replie.
 */
function BarreEtape({ client, ici, dossier, cle, route, ouvrir }) {
  const [deplie, setDeplie] = useState(false);
  // Étape R2 : « Prêts pour la R2 » se déplie sous la barre, comme « Parcours » (src/ecrans/R2.jsx, 05/12/2026) ;
  // le rappel d'Aujourd'hui l'ouvre déplié (&porte=1).
  const [porte, setPorte] = useState(Boolean(route?.porte));
  const e = etapeParCle(cle);
  const n = ici ? etapeParCle(ici.cle).n : 0;
  const etat = etatEtape(e, n, dossier);
  const precedente = ETAPES_PARCOURS[e.n - 2] || null;
  const suivante = ETAPES_PARCOURS[e.n] || null;
  const docs = etat === 'verrou' ? [] : documentsEtape(e, dossier);
  const montre = (d) => route.onglet === d.onglet && (d.poste ? route.poste === d.poste : route.poste !== 'problemes');
  const ou =
    etat === 'ici'
      ? [ici.faire, ici.manuelle && 'étape choisie à la main'].filter(Boolean).join(' · ')
      : etat === 'fait'
        ? traceEtape(cle, client, dossier, ici)?.texte || 'Étape passée'
        : precedente
          ? `S'ouvre après l'étape « ${precedente.nom} »`
          : '';
  const voisine = (x, sens) => {
    const libelle = `${sens === 'avant' ? 'Étape précédente' : 'Étape suivante'} : ${x.libelle || x.nom}`;
    return (
      <button type="button" className={`eq-bouton eq-fil-voisine is-${sens}`} title={libelle} aria-label={libelle} onClick={() => aller(cheminEtape(client.id, x, n, dossier))}>
        {sens === 'avant' && <Icone nom="alt-arrow-left-outline" taille={14} />}
        <span>{x.nom}</span>
        {sens === 'apres' && <Icone nom="alt-arrow-right-outline" taille={14} />}
      </button>
    );
  };

  return (
    <section className={`eq-fil is-${etat}`} aria-label={`Étape : ${e.libelle || e.nom}`}>
      <div className="eq-fil-barre">
        <nav className="eq-fil-nav" aria-label="Étapes voisines">
          {precedente && voisine(precedente, 'avant')}
          <div className="eq-fil-titre">
            <span className="eq-fil-puce" aria-hidden="true">
              <Puce e={e} etat={etat} taille={13} />
            </span>
            <strong title={`${BLOCS.find(([b]) => b === e.bloc)[1]} · ${e.libelle || e.nom}`}>{e.libelle || e.nom}</strong>
            <span className={`eq-fil-etat is-${etat}`}>{ETATS[etat]}</span>
            {ou && (
              <span className="eq-fil-ou" title={ou}>
                {ou}
              </span>
            )}
          </div>
          {suivante && voisine(suivante, 'apres')}
        </nav>
        <button type="button" className="eq-bouton eq-fil-plier" aria-expanded={deplie} aria-controls="fil-parcours" onClick={() => setDeplie(!deplie)}>
          Parcours
          <Icone nom="alt-arrow-down-outline" taille={14} />
        </button>
        {cle === 'r2' && etat !== 'verrou' && <BoutonPorteR2 client={client} dossier={dossier} deplie={porte} basculer={() => setPorte(!porte)} />}
        {docs.length > 0 && (
          <span className="eq-groupe eq-fil-docs" role="group" aria-label="Documents de l'étape">
            {docs.map((d) => (
              <button key={d.nom} type="button" className={`eq-filtre${montre(d) ? ' is-active' : ''}`} aria-pressed={montre(d)} onClick={() => aller(`clients/${client.id}?${d.requete}&etape=${cle}`)}>
                {d.nom}
              </button>
            ))}
          </span>
        )}
      </div>
      {deplie && (
        <div id="fil-parcours" className="eq-fil-pli">
          <LignesParcours client={client} n={n} dossier={dossier} ouverte={cle} ouvrir={ouvrir} apres={() => setDeplie(false)} />
          <div className="eq-fil-pied">
            <ExpliqueEtape e={e} />
            <ChoixEtape client={client} ici={ici} />
          </div>
        </div>
      )}
      {porte && cle === 'r2' && (
        <div id="fil-porte-r2" className="eq-fil-pli eq-r2-pli">
          <PorteR2 client={client} dossier={dossier} />
        </div>
      )}
    </section>
  );
}

/**
 * La page d'une étape qui n'a pas de document : sous cadenas tant qu'elle n'est pas atteinte ; sinon le suivi et les
 * rendez-vous du client, en entier (avant le R1, tout passe par eux ; après la signature, l'app n'a pas encore de
 * document pour le lancement, la restitution, la mise en place…).
 */
function CorpsEtape({ client, ici, dossier, cle, rdv, suivi, ouvrir }) {
  const ui = useInterface();
  const e = etapeParCle(cle);
  const n = ici ? etapeParCle(ici.cle).n : 0;
  if (etatEtape(e, n, dossier) === 'verrou') {
    const precedente = ETAPES_PARCOURS[e.n - 2];
    const pourquoi =
      client.statut === 'perdu'
        ? "Client perdu : le parcours s'est arrêté avant cette étape."
        : !ici
          ? "Le parcours n'a pas commencé : aucun échange avec ce client pour l'instant."
          : `${client.nom} n'en est pas encore là : cette étape s'ouvre après l'étape « ${precedente.nom} ».`;
    return (
      <div className="eq-defile">
        <div className="eq-vide eq-vide-action eq-verrou">
          <span className="eq-verrou-puce" aria-hidden="true">
            <Cadenas taille={18} />
          </span>
          <p>{pourquoi}</p>
        </div>
      </div>
    );
  }
  const maintenant = new Date();
  const aVenir = rdv.filter((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).reverse();
  const tous = [...aVenir, ...passes];

  return (
    <div className="sb-record-body eq-defile eq-acc">
      <div className="sb-record-main">
        <p className="eq-etape-note">
          {cle === 'mise-en-relation'
            ? "Avant le R1, tout passe par les échanges : les appels et les notes du suivi, les rendez-vous de l'agenda."
            : "Cette étape n'a pas de document dans l'app : ce qui s'y fait se note dans le suivi et l'agenda."}
        </p>
        <section className="sb-card" aria-label="Suivi">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="history-outline" taille={15} />
              Suivi
              {suivi.length > 0 && <em>{suivi.length}</em>}
            </h3>
            <Bouton icone="add-circle-outline" onClick={() => ouvrir('suivi')}>
              Ajouter
            </Bouton>
          </div>
          {suivi.length ? (
            <ol className="sb-timeline eq-entiere">
              {suivi.map((s) => (
                <EntreeSuivi key={s.id} entree={s} />
              ))}
            </ol>
          ) : (
            <p className="eq-vide-ligne">Aucune note ni aucun appel pour l&apos;instant.</p>
          )}
        </section>
      </div>
      <div className="sb-record-side">
        <section className="sb-card" aria-label="Rendez-vous">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="calendar-outline" taille={15} />
              Rendez-vous
              {rdv.length > 0 && <em>{rdv.length}</em>}
            </h3>
            <Bouton icone="add-circle-outline" onClick={() => ui.nouveauRdv({ client_id: client.id })}>
              Ajouter
            </Bouton>
          </div>
          {tous.length ? (
            <ol className="sb-timeline eq-entiere">
              {tous.map((r) => (
                <EntreeRdv key={r.id} rdv={r} />
              ))}
            </ol>
          ) : (
            <p className="eq-vide-ligne">Aucun rendez-vous pour l&apos;instant.</p>
          )}
        </section>
      </div>
    </div>
  );
}

/**
 * La page de la fiche, en cartes (05/12/2026) :
 *   en haut, Maintenant (l'étape et sa tâche, la prochaine action, le prochain rendez-vous) et Contact ;
 *   puis le Parcours sur toute la largeur ;
 *   puis Dossier et Notes à gauche, l'activité (rendez-vous, suivi) à droite.
 */
function VueEnsemble({ client, rdv, suivi, documents, dossier, ici, ouvrir }) {
  const depot = useDepot();
  const etat = useEtat();
  const ui = useInterface();
  const maintenant = new Date();
  // Le ou les groupes dont cette fiche suit une société : la ligne « Groupe » mène à leur schéma.
  const groupes = groupesDuClient(client.id, etat.groupes, etat.societes);
  const aVenir = rdv.filter((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).slice(-RDV_PASSES_VISIBLES).reverse();
  const prochain = aVenir[0];
  const enRetard = client.prochaine_action_le && client.prochaine_action_le < aujourdHui();
  const fait = () => tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique");
  const sur = ici && etapeParCle(ici.cle);
  const n = sur ? sur.n : 0;
  // La carte de l'étape du moment ouvre l'étape : sa barre et ses documents.
  const vers = sur && cheminEtape(client.id, sur, sur.n, dossier);

  // WhatsApp : la conversation du numéro de la fiche s'ouvre dans la page WhatsApp. Rien n'est écrit ni envoyé.
  const wa = useWhatsApp();
  const numero = numeroWhatsApp(client.telephone);
  const ecrire = async () => {
    try {
      await ouvrirConversation(numero);
      aller('whatsapp');
    } catch (e) {
      dire(e.message, { erreur: true });
    }
  };

  // Le contact : l'essentiel visible, le reste replié sous « Plus de détails » (rien n'est retiré).
  const essentiel = [
    ['Contact', client.contact],
    ['Téléphone', client.telephone && (
      <>
        <a href={`tel:${client.telephone.replace(/[^\d+]/g, '')}`}>{client.telephone}</a>
        {wa.disponible && numero && (
          <>
            {' · '}
            <span className="eq-lien" {...actionnable(ecrire, 'link')} title={`Ouvrir la conversation WhatsApp du +${numero}`}>WhatsApp</span>
          </>
        )}
      </>
    )],
    ['E-mail', client.email && <a href={`mailto:${client.email}`}>{client.email}</a>],
    ['Suivi par', client.suivi_par],
    ...(groupes.length ? [['Groupe', groupes.map(({ groupe }, i) => (
      <span key={groupe.id}>
        {i > 0 && ' · '}
        <span className="eq-lien" {...actionnable(() => aller(`groupes/${groupe.id}?onglet=schema`), 'link')} title="Voir le schéma du groupe">{groupe.nom}</span>
      </span>
    ))]] : []),
  ];
  const details = [
    ['Secteur', client.secteur],
    ['Territoire', client.territoire],
    ['Statut', STATUTS[client.statut]],
    ['Porteur', client.porteur],
    ['Source', client.source],
    ['Fiche créée', client.cree_le && jourCourt(client.cree_le)],
    ['Dernière modification', client.maj_le && jourCourt(client.maj_le)],
  ];
  const lignes = (liste) =>
    liste.map(([nom, valeur]) => (
      <div key={nom}>
        <dt>{nom}</dt>
        <dd>{valeur || <span className="eq-sans">—</span>}</dd>
      </div>
    ));
  const rdvVisibles = [...aVenir, ...passes];
  const { audits, comptesRendus, reponses, propositions, fichesPoste } = dossier;
  // + 2 : les lignes « Transcriptions » et « Pièces », toujours là pour ranger le premier fichier.
  const nbDossier = audits.length + comptesRendus.length + reponses.length + propositions.length + (fichesPoste.length ? 1 : 0) + documents.length + 2;

  return (
    <div className="eq-defile">
      <div className="eq-vue eq-acc">
        <section className="sb-block eq-vue-maintenant" aria-label="Maintenant">
          <h3>
            <Icone nom="target-outline" taille={15} />
            Maintenant
          </h3>
          <ul className="sb-upcoming">
            {sur && (
              <li className={vers ? 'eq-carte-lien' : undefined} {...(vers ? actionnable(() => aller(vers), 'link') : {})} title={ici.faire}>
                <span className="sb-icon-tile">
                  <Icone nom="target-outline" taille={16} />
                </span>
                <div>
                  <strong>{ici.faire}</strong>
                  <p>{`${sur.libelle}${ici.manuelle ? ' · choisie à la main' : ''}`}</p>
                </div>
                {vers && <Icone nom="alt-arrow-right-outline" taille={14} />}
              </li>
            )}
            {client.prochaine_action ? (
              <li className="eq-carte-lien" {...actionnable(() => ouvrir('suivi'), 'link')} title={client.prochaine_action}>
                <span className="sb-icon-tile">
                  <Icone nom="clipboard-check-outline" taille={16} />
                </span>
                <div>
                  <strong>{client.prochaine_action}</strong>
                  <p>Prochaine action</p>
                </div>
                {client.prochaine_action_le && <span className={`sb-when${enRetard ? ' is-retard' : ''}`}>{echeance(client.prochaine_action_le)}</span>}
                <BoutonIcone
                  icone="check-outline"
                  libelle="Marquer comme faite"
                  onClick={(e) => {
                    e.stopPropagation();
                    fait();
                  }}
                />
              </li>
            ) : (
              <li className="eq-carte-lien eq-carte-vide" {...actionnable(() => ouvrir('suivi'), 'link')}>
                <span className="sb-icon-tile">
                  <Icone nom="clipboard-check-outline" taille={16} />
                </span>
                <div>
                  <strong>Aucune prochaine action</strong>
                  <p>En noter une dans le suivi</p>
                </div>
              </li>
            )}
            {prochain ? (
              <CarteRdv rdv={prochain} quand={ecart(prochain.debut)} detail={[quand(prochain.debut), prochain.lieu].filter(Boolean).join(' · ')} />
            ) : (
              <li className="eq-carte-lien eq-carte-vide" {...actionnable(() => ui.nouveauRdv({ client_id: client.id }))}>
                <span className="sb-icon-tile">
                  <Icone nom="calendar-mark-outline" taille={16} />
                </span>
                <div>
                  <strong>Aucun rendez-vous à venir</strong>
                  <p>En ajouter un</p>
                </div>
              </li>
            )}
          </ul>
        </section>

        <section className="sb-card eq-vue-contact" aria-label="Contact">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="user-id-outline" taille={15} />
              Contact
            </h3>
            <BoutonIcone icone="pen-outline" libelle="Modifier la fiche" onClick={() => ui.modifierClient(client)} />
          </div>
          <dl className="sb-terms">{lignes(essentiel)}</dl>
          <details className="eq-vue-plus">
            <summary>Plus de détails</summary>
            <dl className="sb-terms">{lignes(details)}</dl>
          </details>
        </section>

        <section className="sb-card eq-vue-parcours" aria-label="Parcours">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="map-point-outline" taille={15} />
              Parcours
              {sur && (
                <em>
                  {sur.n}/{ETAPES_PARCOURS.length}
                </em>
              )}
              <small>
                {sur
                  ? `${BLOCS.find(([b]) => b === sur.bloc)[1]} · ${sur.libelle || sur.nom}`
                  : client.statut === 'perdu'
                    ? 'Hors parcours : client perdu'
                    : 'Pas encore dans le parcours : jamais contacté'}
              </small>
            </h3>
            <ChoixEtape client={client} ici={ici} />
          </div>
          <LignesParcours client={client} n={n} dossier={dossier} ouvrir={ouvrir} />
        </section>

        <div className="eq-vue-principal">
          {/* Le dossier : chaque document du client avec son état (le parcours dit l'étape, la carte dit où en est chaque pièce). */}
          <section className="sb-card eq-dossier" aria-label="Dossier">
            <div className="eq-acc-tete">
              <h3>
                <Icone nom="document-text-outline" taille={15} />
                Dossier
                <em>{nbDossier}</em>
              </h3>
            </div>
            {audits.map((a) => (
              <LigneAudit key={a.id} audit={a} />
            ))}
            {comptesRendus.map((x) => (
              <LigneCompteRendu key={x.id} compteRendu={x} />
            ))}
            {reponses.map((x) => (
              <LigneReponses key={x.id} jeu={x} />
            ))}
            {propositions.map((x) => (
              <LigneProposition key={x.id} proposition={x} />
            ))}
            {fichesPoste.length > 0 && <LigneSurSite client={client} fiches={fichesPoste} />}
            <LigneTranscriptions client={client} />
            <LignePieces client={client} />
            {documents.map((d) => (
              <a key={d.id} className="sb-doc" href={d.url} target="_blank" rel="noreferrer noopener">
                <span className="sb-doc-thumb" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <div>
                  <strong>{d.titre || d.url}</strong>
                  <p>{[TYPES_DOCUMENT[d.type] || d.type, d.notes].filter(Boolean).join(' · ')}</p>
                </div>
                <Icone nom="arrow-right-up-outline" taille={14} />
              </a>
            ))}
          </section>

          <section className="sb-card" aria-label="Notes">
            <div className="eq-acc-tete">
              <h3>
                <Icone nom="notebook-outline" taille={15} />
                Notes
              </h3>
              <BoutonIcone icone="pen-outline" libelle="Modifier les notes" onClick={() => ui.modifierClient(client)} />
            </div>
            {client.probleme && (
              <p className="eq-texte">
                <strong>Problème à résoudre : </strong>
                {client.probleme}
              </p>
            )}
            {client.notes ? <p className="eq-texte">{client.notes}</p> : !client.probleme && <p className="eq-vide-ligne">Aucune note sur cette fiche.</p>}
          </section>
        </div>

        <div className="eq-vue-cote" aria-label="Activité">
          <section className="sb-card" aria-label="Rendez-vous">
            <div className="eq-acc-tete">
              <h3>
                <Icone nom="calendar-outline" taille={15} />
                Rendez-vous
                {rdv.length > 0 && <em>{rdv.length}</em>}
              </h3>
              <Bouton icone="add-circle-outline" onClick={() => ui.nouveauRdv({ client_id: client.id })}>
                Ajouter
              </Bouton>
            </div>
            {rdvVisibles.length ? (
              <ol className="sb-timeline eq-entiere">
                {rdvVisibles.map((r) => (
                  <EntreeRdv key={r.id} rdv={r} />
                ))}
              </ol>
            ) : (
              <p className="eq-vide-ligne">Aucun rendez-vous pour l&apos;instant.</p>
            )}
            {rdv.length > rdvVisibles.length && (
              <p className="eq-carte-pied">
                <span className="eq-lien" {...actionnable(() => ouvrir('rendez-vous'), 'link')}>
                  Tous les rendez-vous ({rdv.length})
                </span>
              </p>
            )}
          </section>

          <section className="sb-card" aria-label="Suivi">
            <div className="eq-acc-tete">
              <h3>
                <Icone nom="history-outline" taille={15} />
                Suivi
                {suivi.length > 0 && <em>{suivi.length}</em>}
              </h3>
              <Bouton icone="add-circle-outline" onClick={() => ouvrir('suivi')}>
                Ajouter
              </Bouton>
            </div>
            {suivi.length ? (
              <ol className="sb-timeline eq-entiere">
                {suivi.slice(0, SUIVI_VISIBLE).map((s) => (
                  <EntreeSuivi key={s.id} entree={s} />
                ))}
              </ol>
            ) : (
              <p className="eq-vide-ligne">Aucune note ni aucun appel pour l&apos;instant.</p>
            )}
            {suivi.length > SUIVI_VISIBLE && (
              <p className="eq-carte-pied">
                <span className="eq-lien" {...actionnable(() => ouvrir('suivi'), 'link')}>
                  Tout l&apos;historique ({suivi.length})
                </span>
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

/** Une entrée de l'historique : note, appel, prochaine action ou changement de statut, toujours datée. */
function EntreeSuivi({ entree, actions }) {
  const type = TYPES_SUIVI[entree.type] || TYPES_SUIVI.note;
  const faite = entree.type === 'action' && entree.fait_le;
  return (
    <li className={faite ? 'is-fait' : undefined}>
      <span className="sb-timeline-dot">
        <Icone nom={faite ? 'check-outline' : type.icone} taille={14} />
      </span>
      <div>
        <p>
          <strong>{type.nom}</strong>{' '}
          {entree.type === 'statut' && `${STATUTS[entree.ancien_statut] || '—'} → ${STATUTS[entree.nouveau_statut] || entree.nouveau_statut}${entree.contenu ? '. ' : ''}`}
          {entree.contenu}
        </p>
        <small>
          {quand(entree.date_le)}
          {entree.auteur && ` · ${entree.auteur}`}
          {entree.source === 'claude' && ' · via Claude'}
          {entree.type === 'action' && entree.echeance && ` · échéance ${jourCourt(entree.echeance)}`}
          {faite && ` · faite ${jourCourt(entree.fait_le)}`}
        </small>
      </div>
      {actions}
    </li>
  );
}

function EntreeRdv({ rdv }) {
  const ui = useInterface();
  return (
    <li className="eq-cliquable" {...actionnable(() => ui.ouvrirRdv(rdv))}>
      <span className="sb-timeline-dot">
        <Icone nom={TYPES_RDV[rdv.type]?.icone || 'calendar-mark-outline'} taille={14} />
      </span>
      <div>
        <p>
          <strong>{rdv.titre}</strong>
        </p>
        <small>
          {quand(rdv.debut)}
          {rdv.annule_le ? ' · annulé' : rdv.fait ? ' · fait' : ''}
        </small>
      </div>
    </li>
  );
}

function Suivi({ client, suivi }) {
  const depot = useDepot();
  const ui = useInterface();
  const supprimer = (entree) =>
    ui.confirmer({
      titre: 'Supprimer cette entrée ?',
      texte: `${TYPES_SUIVI[entree.type]?.nom} du ${jourCourt(entree.date_le).toLowerCase()} : elle est retirée de l'historique et gardée en corbeille dans la base.`,
      faire: () => depot.supprimerSuivi(entree.id),
      fait: 'Entrée mise à la corbeille',
    });
  return (
    <div className="sb-record-body eq-defile eq-acc">
      <div className="sb-record-main">
        <section className="sb-card" aria-label="Ajouter au suivi">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="pen-outline" taille={15} />
              Ajouter au suivi
            </h3>
          </div>
          <Redaction client={client} />
        </section>

        <section className="sb-card" aria-label="Historique">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="history-outline" taille={15} />
              Historique
              {suivi.length > 0 && <em>{suivi.length}</em>}
            </h3>
          </div>
          {suivi.length ? (
            <ol className="sb-timeline eq-entiere">
              {suivi.map((s) => (
                <EntreeSuivi
                  key={s.id}
                  entree={s}
                  actions={
                    <span className="eq-actions">
                      {s.type === 'action' && !s.fait_le && client.prochaine_action === s.contenu && (
                        <BoutonIcone icone="check-outline" libelle="Marquer comme faite" onClick={() => tenter(() => depot.terminerProchaineAction(client.id), 'Action faite')} />
                      )}
                      <BoutonIcone icone="trash-bin-minimalistic-outline" libelle="Supprimer cette entrée" onClick={() => supprimer(s)} />
                    </span>
                  }
                />
              ))}
            </ol>
          ) : (
            <p className="eq-vide-ligne">Aucune entrée de suivi pour l&apos;instant.</p>
          )}
        </section>
      </div>

      <div className="sb-record-side">
        <Echanges suivi={suivi} />
        <ProchaineAction client={client} />
        {client.notes && (
          <section className="sb-card" aria-label="Notes">
            <div className="eq-acc-tete">
              <h3>
                <Icone nom="notebook-outline" taille={15} />
                Notes du tableau des associés
              </h3>
            </div>
            <p className="eq-texte">{client.notes}</p>
          </section>
        )}
      </div>
    </div>
  );
}

const SEMAINES = 6;

/** La carte « Échanges » : la carte à grand chiffre de l'image, une colonne par semaine, la semaine en cours en orange. */
function Echanges({ suivi }) {
  const lundi = debutSemaine(new Date());
  const semaines = Array.from({ length: SEMAINES }, (_, i) => {
    const debut = ajouterJours(lundi, (i - SEMAINES + 1) * 7);
    const fin = ajouterJours(debut, 7);
    const n = suivi.filter((s) => {
      const d = new Date(s.date_le);
      return d >= debut && d < fin;
    }).length;
    // La date sur deux lignes, le jour puis le mois (« 16 » / « nov. ») : « 16 nov. » débordait sur la colonne voisine (06/12/2026).
    return { cle: cleJour(debut), nom: jourBref(debut), jour: debut.getDate(), mois: debut.toLocaleDateString('fr-FR', { month: 'short' }), n };
  });
  const plusHaut = Math.max(1, ...semaines.map((s) => s.n));
  const total = semaines.reduce((somme, s) => somme + s.n, 0);
  const dernier = suivi[0];
  return (
    <section className="eq-semaine" aria-label="Échanges">
      <header>
        <span className="eq-tuile-noire">
          <Icone nom="chat-round-line-bold" taille={20} />
        </span>
        <div>
          <strong>Échanges</strong>
          <p>{dernier ? `Dernier : ${(TYPES_SUIVI[dernier.type]?.nom || 'note').toLowerCase()}, ${ecart(dernier.date_le).toLowerCase()}` : 'Aucun échange noté'}</p>
        </div>
      </header>
      <div className="eq-semaine-chiffre">
        <span>Sur {SEMAINES} semaines</span>
        <strong>
          {total} entrée{total > 1 ? 's' : ''}
        </strong>
      </div>
      <ol className="eq-colonnes eq-marches" aria-label="Entrées de suivi par semaine">
        {semaines.map((s, i) => (
          <li key={s.cle} className={i === SEMAINES - 1 ? 'is-actif' : ''} title={`Semaine du ${s.nom} : ${s.n} entrée${s.n > 1 ? 's' : ''}`}>
            <b>{s.n > 0 ? s.n : ''}</b>
            <span className="eq-barre">
              <i style={{ height: `${Math.max(6, (s.n / plusHaut) * 100)}%` }} />
            </span>
            <em>
              <span>{s.jour}</span>
              <small>{s.mois}</small>
            </em>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** La prochaine action, en carte « À venir » de l'image, avec sa coche. */
function ProchaineAction({ client }) {
  const depot = useDepot();
  const enRetard = client.prochaine_action_le && client.prochaine_action_le < aujourdHui();
  return (
    <section className="sb-block" aria-label="Prochaine action">
      <h3>
        <Icone nom="clipboard-check-outline" taille={15} />
        Prochaine action
      </h3>
      <ul className="sb-upcoming eq-une-colonne">
        {client.prochaine_action ? (
          <li title={client.prochaine_action}>
            <span className="sb-icon-tile">
              <Icone nom="clipboard-check-outline" taille={16} />
            </span>
            <div>
              <strong>{client.prochaine_action}</strong>
              <p>{client.prochaine_action_le ? `Échéance ${jourCourt(client.prochaine_action_le).toLowerCase()}` : 'Sans échéance'}</p>
            </div>
            {client.prochaine_action_le && <span className={`sb-when${enRetard ? ' is-retard' : ''}`}>{echeance(client.prochaine_action_le)}</span>}
            <BoutonIcone icone="check-outline" libelle="Marquer comme faite" onClick={() => tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique")} />
          </li>
        ) : (
          <li className="eq-carte-vide">
            <span className="sb-icon-tile">
              <Icone nom="clipboard-check-outline" taille={16} />
            </span>
            <div>
              <strong>Aucune prochaine action</strong>
              <p>À noter dans « Ajouter au suivi »</p>
            </div>
          </li>
        )}
      </ul>
    </section>
  );
}

/** Rédiger une entrée : son type, son texte, sa date. */
function Redaction({ client }) {
  const depot = useDepot();
  const [type, setType] = useState('note');
  const [contenu, setContenu] = useState('');
  const [jour, setJour] = useState(aujourdHui());
  const [heureSaisie, setHeureSaisie] = useState(champHeure(new Date()));
  const [echeanceLe, setEcheanceLe] = useState('');
  const [statut, setStatut] = useState(client.statut);
  const [envoi, setEnvoi] = useState(false);

  const complet = type === 'statut' ? statut !== client.statut : contenu.trim() !== '';
  const invites = {
    note: 'Ce qui a été dit, vu ou décidé',
    appel: "Le résumé de l'appel",
    action: 'Ce qui reste à faire pour ce client',
    statut: 'La raison du changement (facultatif)',
  };

  async function ajouter(e) {
    e.preventDefault();
    if (!complet || !jour) return;
    setEnvoi(true);
    const reussi = await tenter(
      () => depot.ajouterSuivi(client.id, { type, contenu: ouRien(contenu), date_le: instant(jour, heureSaisie), echeance: ouRien(echeanceLe), nouveau_statut: statut }),
      'Ajouté au suivi',
    );
    setEnvoi(false);
    if (reussi) {
      setContenu('');
      setEcheanceLe('');
      setHeureSaisie(champHeure(new Date()));
    }
  }

  return (
    <form className="eq-redaction" onSubmit={ajouter}>
      <span className="eq-groupe" role="group" aria-label="Type d'entrée">
        {Object.entries(TYPES_SUIVI).map(([cle, t]) => (
          <button key={cle} type="button" className={`eq-filtre${type === cle ? ' is-active' : ''}`} aria-pressed={type === cle} onClick={() => setType(cle)}>
            <Icone nom={t.icone} taille={14} />
            {t.nom}
          </button>
        ))}
      </span>
      <textarea className="eq-champ" value={contenu} onChange={(e) => setContenu(e.target.value)} placeholder={invites[type]} aria-label="Texte de l'entrée" />
      <div className="eq-redaction-pied">
        <Champ libelle="Date">
          <input className="eq-champ" type="date" required value={jour} onChange={(e) => setJour(e.target.value)} />
        </Champ>
        <Champ libelle="Heure">
          <input className="eq-champ" type="time" value={heureSaisie} onChange={(e) => setHeureSaisie(e.target.value)} />
        </Champ>
        {type === 'action' && (
          <Champ libelle="Échéance">
            <input className="eq-champ" type="date" value={echeanceLe} onChange={(e) => setEcheanceLe(e.target.value)} />
          </Champ>
        )}
        {type === 'statut' && (
          <Champ libelle="Nouveau statut">
            <select className="eq-champ" value={statut} onChange={(e) => setStatut(e.target.value)}>
              {ORDRE_STATUTS.map((s) => (
                <option key={s} value={s}>
                  {STATUTS[s]}
                </option>
              ))}
            </select>
          </Champ>
        )}
        <Bouton plein type="submit" className="eq-pousse" disabled={!complet || envoi}>
          Ajouter au suivi
        </Bouton>
      </div>
    </form>
  );
}

function RendezVous({ client, rdv }) {
  const ui = useInterface();
  const maintenant = new Date();
  const aVenir = rdv.filter((r) => new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).reverse();
  const valides = rdv.filter((r) => !r.annule_le);
  const annules = rdv.length - valides.length;
  const parType = Object.entries(TYPES_RDV).map(([cle, t]) => [cle, t.nom, valides.filter((r) => (r.type || 'rdv') === cle).length]);
  return (
    <div className="sb-record-body eq-defile eq-acc">
      <div className="sb-record-main">
        <section className="sb-block" aria-label="À venir">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="calendar-outline" taille={15} />
              À venir
              {aVenir.length > 0 && <em>{aVenir.length}</em>}
            </h3>
            <Bouton icone="add-circle-outline" onClick={() => ui.nouveauRdv({ client_id: client.id })}>
              Rendez-vous
            </Bouton>
          </div>
          <ul className="sb-upcoming">
            {aVenir.map((r) => (
              <CarteRdv key={r.id} rdv={r} quand={ecart(r.debut)} detail={[quand(r.debut), r.lieu].filter(Boolean).join(' · ')} />
            ))}
            {aVenir.length < 2 && (
              <li className="eq-carte-lien eq-carte-vide" {...actionnable(() => ui.nouveauRdv({ client_id: client.id }))}>
                <span className="sb-icon-tile">
                  <Icone nom="add-circle-outline" taille={16} />
                </span>
                <div>
                  <strong>{aVenir.length ? 'Ajouter un rendez-vous' : 'Aucun rendez-vous à venir'}</strong>
                  <p>{aVenir.length ? "Il s'ajoute aussi à l'agenda" : 'En ajouter un'}</p>
                </div>
              </li>
            )}
          </ul>
        </section>

        <section className="sb-card" aria-label="Passés">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="history-outline" taille={15} />
              Passés
              {passes.length > 0 && <em>{passes.length}</em>}
            </h3>
          </div>
          {passes.length ? (
            <ol className="sb-timeline eq-entiere">
              {passes.map((r) => (
                <EntreeRdv key={r.id} rdv={r} />
              ))}
            </ol>
          ) : (
            <p className="eq-vide-ligne">Aucun rendez-vous passé avec ce client.</p>
          )}
        </section>
      </div>

      <div className="sb-record-side">
        <section className="sb-card" aria-label="Rendez-vous par type">
          <div className="eq-acc-tete">
            <h3>
              <Icone nom="calendar-mark-outline" taille={15} />
              Par type
            </h3>
          </div>
          <dl className="sb-terms eq-indicateurs">
            {parType.map(([cle, nom, n]) => (
              <div key={cle}>
                <dt>{nom}</dt>
                <dd>
                  <span className="eq-jauge">
                    <i style={{ width: `${valides.length ? (n / valides.length) * 100 : 0}%` }} />
                  </span>
                  <span>{n}</span>
                </dd>
              </div>
            ))}
            {annules > 0 && (
              <div>
                <dt>Annulés</dt>
                <dd>
                  <span>{annules}</span>
                </dd>
              </div>
            )}
          </dl>
          <div className="sb-total">
            <span>En tout, hors annulés</span>
            <strong>{valides.length}</strong>
          </div>
        </section>
      </div>
    </div>
  );
}
