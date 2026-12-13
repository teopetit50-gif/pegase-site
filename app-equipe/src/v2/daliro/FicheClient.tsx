/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › la fiche d'un client sur la fiche d'un chantier de DALIRO
   (05/12/2026, Teo : « pour la page client je veux que tu reprennes les
   pages de Daliro »).

   Le dessin est celui de components/espace2/daliro/FicheChantier.tsx et
   ApercuChantier.tsx (branche principale de pegase-site, 30/11) : la page
   d'une Initiative de Linear. Leurs feuilles sont recopiées telles quelles
   (./dal.css, ./dal-ini.css, ./dal-initiative.css, ./dal-projet.css,
   ../lin/lin.css, ../lin/linear-initiative.css), comme leurs briques
   (./DalCadre.tsx, ./DalIcone.tsx, ./IconesProjet.tsx). Ici, seul le
   contenu change : le chantier devient le client.

     tête        « Clients › nom » (› le document ouvert), le menu « … »
                 de la fiche, et à droite appeler, WhatsApp, e-mail,
                 nouveau rendez-vous
     onglets     Aperçu · Activité · Rendez-vous · Pièces en pilules, le
                 document ouvert en plus ; le bouton des documents ; le
                 bouton du volet de détails (⌘ I)
     Aperçu      tuile, nom, résumé ; Propriétés (statut, priorité tirée de
                 la prochaine action, contact, prochain rendez-vous, « … ») ;
                 Ressources (les documents rangés) ; Étapes, le fil des 14
                 étapes dans l'ordre (la liste « Parcours » de FILED, les
                 jalons de Linear : faites cochées, l'étape en cours en
                 couleur avec sa tâche, les suivantes en gris ; un clic
                 ouvre le document de l'étape) ; Dernière nouvelle (la
                 dernière entrée du suivi) ; Description (ce que l'étape
                 demande, la prochaine action, les notes) ; Parcours au
                 format du tableau « Projects » (les 15 étapes par n°,
                 groupées On vend / On livre)
     volet       Propriétés, Avancement, Rendez-vous, Activité
   Les autres onglets (suivi, rendez-vous, pièces, documents d'étape)
   gardent les écrans de l'app, posés dans la zone de la page comme
   FicheChantier pose ChantierVue habillé. Rien n'est inventé : un champ
   sans donnée reste vide.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from '../lien';
import { DalCarte, DalMenu, type OptionMenu } from './DalCadre';
import { CLES_SYNTHESE, VUES_SYNTHESE } from '../../lib/synthese-audit.js';
import { DalIcone, type NomDalIcone } from './DalIcone';
import { IconePriorite, IconeSante, IconeStatut, NOM_PRIORITE } from './IconesProjet';
import '../lin/lin.css';
import '../lin/linear-initiative.css';
import './dal-initiative.css';
import './dal-ini.css';
import { useDepot, useEtat } from '../../donnees/depot.js';
import { dire, tenter, useInterface } from '../../coquille/Communs.jsx';
import { aller } from '../../lib/route.js';
import { aujourdHui, ecart, echeance, heure, jourCourt } from '../../lib/dates.js';
import { STATUTS, TYPES_DOCUMENT, TYPES_SUIVI } from '../../lib/libelles.js';
import { BLOCS, ETAPES_PARCOURS, etapeParCle } from '../../lib/parcours.js';
import { groupesDuClient } from '../../lib/groupes.js';
import { porteR2 } from '../../lib/r2.js';
import { estFicheLancement, estFicheR1, estFicheR2, estFicheRestitution } from '../../lib/audit.js';
import { court, quiDecide } from '../../lib/dirigeant.js';
import { ChoixClient } from './ChoixClient'; // lot 1
import { ceQuiSestDit, problemesDuClient } from '../../lib/apercu-client.js'; // 11/12/2026 : l'aperçu relu
import { PAGES_FICHE, pagesDuClient } from '../navigation';
import { SignalAssocie } from './JalonDirection'; // lot 4
import { CLE_CODE, DIT_CODE, NOM_PHASE, REPERE_DONNEES, codeDuClient, delaiDuClient, estSigne, margesParClient } from '../../lib/mesures-clients.js'; // points 135 à 137
import { CLE_JOURS } from '../../lib/jours-client.js';
import { FenetreCode, FenetreJours } from '../tamila/ChiffresEquipe';
import { noterGrille, suivantGrille } from '../../lib/salle.js';
import { numeroWhatsApp, ouvrirConversation, useWhatsApp } from '../../whatsapp/lien.js';
import { cheminEtape, documentsEtape, etatEtape } from '../../ecrans/Fiche.jsx';

type StatutDal = 'preparation' | 'ouvert' | 'suspendu' | 'receptionne' | 'clos' | 'annule';
type Sante = 'on' | 'risk' | 'off' | null;

/* le statut du client sur l'hexagone de Linear (statut de projet) ; ces petites briques servent aussi à la page d'un groupe (./FicheGroupe.tsx) */
export const STATUT_DAL: Record<string, StatutDal> = { nouveau: 'preparation', contacte: 'ouvert', rdv: 'ouvert', pilote: 'ouvert', client: 'receptionne', perdu: 'annule' };
/* l'icône du fil d'Ariane, couleur du statut (couleurs d'icônes relevées chez Linear, celles de FicheChantier) */
export const COULEUR_FIL: Record<string, string> = { nouveau: 'var(--ef-amber)', contacte: 'var(--ef-foreground)', rdv: 'var(--ef-foreground)', pilote: 'var(--ef-foreground)', client: 'var(--ef-emerald)', perdu: 'var(--ef-muted-foreground)' };
/* l'icône d'une étape du parcours, couleur de son état (celles des lots : à venir, en cours, terminé) */
const COULEUR_ETAPE: Record<string, string> = { verrou: 'var(--ef-amber)', ici: 'var(--ef-emerald)', fait: 'var(--ef-foreground)' };
export const SANTE_LIBELLE: Record<Exclude<Sante, null>, string> = { on: 'En bonne voie', risk: 'Sans prochaine action', off: 'Action en retard' };
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/* « 31 mars 2027 », la date de Linear en français (ApercuChantier) */
export const dateLinear = (iso: string) => {
  const [a, m, j] = iso.slice(0, 10).split('-').map(Number);
  return `${j} ${MOIS[m - 1]} ${a}`;
};
export const initiales = (nom: string) =>
  nom
    .replace(/[^\p{L}\s-]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter((m) => m.length > 1 || /\p{Lu}/u.test(m))
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? '')
    .join('');
export const quand = (v: string) => `${jourCourt(v)}, ${heure(v)}`;

/* les onglets de la fiche, en pilules (les pages de la section Fiche du volet) ; sur une page d'étape, ils laissent la place au
   sélecteur de la page (07/12/2026, voir pagesDuClient dans ../navigation.tsx) */
/* 07/12/2026, Teo : « enlève pour tous les clients Rendez-vous et Pièces, pas Transcriptions » : les deux pilules sont
   retirées ; ouvertes autrement (volet de droite, « Documents du client »), ces pages gardent leur pilule, comme un document. */
/* 07/12/2026, Teo : « et transcription enlève » : la pilule Transcriptions est retirée à son tour ; la page reste ouvrable par
   « Documents du client » et garde alors sa pilule, comme un document. */
const ONGLETS: [string, string][] = [
  ['ensemble', 'Aperçu'],
  /* 07/12/2026, Teo : l'onglet Activité devient le point sur l'affaire (src/v2/pages/PointAffaire.tsx) */
  ['suivi', 'Le point'],
];
function nomDocument(route: any): string | null {
  switch (route.onglet) {
    case 'audit':
      return route.etape === 'r2' ? 'Fiche de la R2' : route.etape === 'lancement' ? 'Visio de lancement' : route.etape === 'restitution' ? 'Préparer la restitution' : "Fiche d'audit";
    case 'compte-rendu':
      return 'Compte rendu';
    case 'transcription':
      return 'Transcription';
    case 'reponses':
      return 'Réponses et démo';
    case 'proposition':
      return 'Proposition';
    case 'sur-site':
      return route.poste === 'problemes' ? 'Problèmes relevés' : CLES_SYNTHESE.includes(route.poste) ? 'Synthèse et plan' : 'Audit sur site';
    case 'pieces':
      return route.poste === 'a-recevoir' ? 'Documents à recevoir' : 'Pièces';
    case 'rendez-vous':
      return 'Rendez-vous';
    case 'restitution':
      return route.poste === 'support' ? 'Support de la restitution' : 'Réunion de restitution';
    case 'mise-en-place':
      return (
        { donnees: 'Reprise des données', agents: 'Agents à blanc', recette: 'Recette de la mise en place', semaine: 'Point de la semaine' } as Record<string, string>
      )[route.poste] || 'Mise en place';
    case 'formation':
      return ({ seances: 'Les séances', 'sait-faire': 'Il sait faire', fiches: 'Les fiches au poste', pret: 'Prêt à démarrer' } as Record<string, string>)[route.poste] || 'Qui apprend quoi';
    case 'demarrage':
      return ({ bascule: 'Veille et jour J', agents: 'Agents en réel', journal: 'Questions et incidents', 'trente-jours': 'Les 30 jours' } as Record<string, string>)[route.poste] || 'Démarrage';
    case 'suivi-mensuel':
      return ({ sante: 'La santé', historique: "L'historique", ameliorations: 'Améliorations et demandes', jalon: 'Jalon de direction' } as Record<string, string>)[route.poste] || 'Le mois';
    case 'etape':
      return etapeParCle(route.etape)?.libelle || 'Étape';
    default:
      return null;
  }
}

/* la priorité de Linear, tirée de la prochaine action : en retard = urgent, aujourd'hui = haute, plus tard = moyenne */
export function priorite(client: any): { n: 0 | 1 | 2 | 3 | 4; texte: string } {
  if (!client.prochaine_action) return { n: 0, texte: 'Aucune prochaine action' };
  if (!client.prochaine_action_le) return { n: 4, texte: `${client.prochaine_action}, sans échéance` };
  const auj = aujourdHui();
  if (client.prochaine_action_le < auj) return { n: 1, texte: `${client.prochaine_action} : ${echeance(client.prochaine_action_le).toLowerCase()}` };
  if (client.prochaine_action_le === auj) return { n: 2, texte: `${client.prochaine_action} : aujourd'hui` };
  return { n: 3, texte: `${client.prochaine_action} : ${echeance(client.prochaine_action_le).toLowerCase()}` };
}
export function sante(client: any): Sante {
  if (client.statut === 'perdu') return null;
  if (!client.prochaine_action) return 'risk';
  return client.prochaine_action_le && client.prochaine_action_le < aujourdHui() ? 'off' : 'on';
}

/* au-dessous de 1 200 px, le volet passe au-dessus du contenu (FicheChantier) ; au-dessus, il est ouvert d'office */
const LARGE = '(min-width: 1200px)';
const abonner = (cb: () => void) => {
  const m = window.matchMedia(LARGE);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};
export const useLarge = () => useSyncExternalStore(abonner, () => window.matchMedia(LARGE).matches, () => false);

type Props = { client: any; route: any; dossier: any; ici: any; rdv: any[]; suivi: any[]; documents: any[]; children?: React.ReactNode };

export function CadreFiche({ client, route, dossier, ici, rdv, suivi, documents, children }: Props) {
  const etat: any = useEtat();
  const ui: any = useInterface();
  const wa: any = useWhatsApp();
  const large = useLarge();
  const [voletChoisi, setVoletChoisi] = useState<boolean | null>(null);
  /* 06/12/2026 : l'onglet Activité est la boîte « À payer » (src/v2/pages/BoiteSuivi.tsx), qui a sa propre colonne de
     propriétés ; le volet y reste fermé tant qu'on ne l'ouvre pas (bouton ou ⌘ I).
     07/12/2026 : l'onglet montre le point sur l'affaire (trois colonnes de cartes, src/v2/pages/PointAffaire.tsx) et la
     boîte passe à ?vue=historique ; le volet y reste fermé de même, pour laisser la largeur aux cartes. */
  const volet = voletChoisi ?? (large && route.onglet !== 'suivi');
  const base = `/clients/${client.id}`;
  const lienOnglet = (cle: string) => (cle === 'ensemble' ? base : `${base}?onglet=${cle}`);
  const doc = nomDocument(route);
  const synthese = route.onglet === 'sur-site' && CLES_SYNTHESE.includes(route.poste);
  const avecVolet = route.onglet === 'ensemble' || route.onglet === 'suivi';
  /* 07/12/2026 : la page du volet où l'on est ; hors de la section Fiche, ses vues font le sélecteur en tête de page
     (R1 : Aperçu du R1 · Fiche d'audit · Aperçu du compte rendu · Compte rendu…) */
  const ouJeSuis = pagesDuClient(
    client,
    route,
    dossier,
    ici,
    (etat.transcriptions || []).filter((t: any) => t.client_id === client.id && !t.supprime_le).length,
    (etat.missions || []).some((m: any) => m.client_id === client.id && !m.supprime_le),
  )
    .flatMap((g) => g.pages)
    .find((p) => p.vues.some((v) => v.actif));
  const selecteur = ouJeSuis && !PAGES_FICHE.includes(ouJeSuis.cle) && ouJeSuis.vues.length > 1 ? ouJeSuis.vues : null;
  const numero = numeroWhatsApp(client.telephone);
  const groupes = groupesDuClient(client.id, etat.groupes, etat.societes);
  const ecrire = async () => {
    try {
      await ouvrirConversation(numero);
      aller('whatsapp');
    } catch (e: any) {
      dire(e.message, { erreur: true });
    }
  };
  /* ⌘ I ouvre ou ferme le volet de détails (raccourci de Linear) */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'i') return;
      e.preventDefault();
      setVoletChoisi(!volet);
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [volet]);

  /* les documents du client, pour le bouton des documents (la vue personnalisée de FicheChantier) */
  const r1 = dossier.audits.find(estFicheR1);
  const r2 = dossier.audits.find(estFicheR2);
  const lan = dossier.audits.find(estFicheLancement);
  const rst = dossier.audits.find(estFicheRestitution);
  const documentsMenu: OptionMenu[] = [
    { libelle: r1 ? "Fiche d'audit" : "Fiche d'audit (à préparer)", icone: 'Page', href: r1 ? `${base}?onglet=audit&fiche=${r1.id}&etape=r1` : `${base}?onglet=audit&etape=r1` },
    { libelle: 'Transcription', icone: 'Mic', href: `${base}?onglet=transcription` },
    { libelle: dossier.comptesRendus.length ? 'Compte rendu' : 'Compte rendu (à écrire)', icone: 'Report', href: `${base}?onglet=compte-rendu` },
    { libelle: 'Réponses et démo', icone: 'Checklist', href: `${base}?onglet=reponses` },
    { libelle: r2 ? 'Fiche de la R2' : 'Fiche de la R2 (à préparer)', icone: 'Page', href: r2 ? `${base}?onglet=audit&fiche=${r2.id}&etape=r2` : `${base}?onglet=audit&etape=r2` },
    { libelle: 'Proposition', icone: 'Signature', href: `${base}?onglet=proposition` },
    { libelle: lan ? 'Visio de lancement' : 'Visio de lancement (à préparer)', icone: 'Page', href: lan ? `${base}?onglet=audit&fiche=${lan.id}&etape=lancement` : `${base}?onglet=audit&etape=lancement` },
    { libelle: 'Audit sur site', icone: 'Briefcase', href: `${base}?onglet=sur-site` },
    { libelle: rst ? 'Restitution' : 'Restitution (à préparer)', icone: 'Page', href: rst ? `${base}?onglet=restitution&poste=reunion&etape=restitution` : `${base}?onglet=audit&etape=restitution` },
    { libelle: (dossier.mises || []).length ? 'Mise en place' : 'Mise en place (à préparer)', icone: 'Wrench', href: `${base}?onglet=mise-en-place&poste=tableau&etape=mise-en-place` },
    { libelle: (dossier.formations || []).length ? 'Formation' : 'Formation (à préparer)', icone: 'Users', href: `${base}?onglet=formation&poste=qui&etape=formation` },
    { libelle: (dossier.demarrages || []).length ? 'Démarrage' : 'Démarrage (à préparer)', icone: 'Flag', href: `${base}?onglet=demarrage&poste=bascule&etape=demarrage` },
    { libelle: (dossier.suivis || []).length ? 'Suivi mensuel' : 'Suivi mensuel (à préparer)', icone: 'Calendar', href: `${base}?onglet=suivi-mensuel&poste=mois&etape=suivi-mensuel` },
    'sep',
    { libelle: 'Pièces', icone: 'Attachment', href: `${base}?onglet=pieces` },
  ];

  return (
    <DalCarte className="dal-fc eq-dal-fiche">
      <div className="lin lit">
        <h1 className="v2-sr">{client.nom}</h1>
        <header className="dal-tete">
          <div className="dal-ligne1">
            <nav className="dal-fc-fil" aria-label="Fil d'Ariane">
              <Link href="/clients" className="dal-fc-fil-lien">
                Clients
              </Link>
              <span className="dal-fc-fil-sep" aria-hidden="true">
                ›
              </span>
              {doc ? (
                <>
                  <Link href={base} className="dal-fc-fil-lien">
                    {client.nom}
                  </Link>
                  <span className="dal-fc-fil-sep" aria-hidden="true">
                    ›
                  </span>
                  <span className="dal-fc-fil-ici" aria-current="page">
                    <DalIcone nom="Page" style={{ color: COULEUR_FIL[client.statut] }} />
                    <span>{doc}</span>
                  </span>
                </>
              ) : (
                <span className="dal-fc-fil-ici" aria-current="page">
                  <DalIcone nom="Briefcase" style={{ color: COULEUR_FIL[client.statut] }} />
                  <span>{client.nom}</span>
                </span>
              )}
            </nav>
            <DalMenu
              libelle="Actions sur la fiche"
              options={[
                { libelle: 'Modifier la fiche…', icone: 'Write', action: () => ui.modifierClient(client) },
                { libelle: 'Nouveau rendez-vous…', icone: 'Calendar', action: () => ui.nouveauRdv({ client_id: client.id }) },
                { libelle: 'Noter dans le suivi', icone: 'Comment', href: `${base}?onglet=suivi` },
                { libelle: 'Ranger une pièce', icone: 'Attachment', href: `${base}?onglet=pieces` },
                'sep',
                { libelle: 'Détails du client', icone: 'Volet', action: () => setVoletChoisi(true) },
                ...groupes.map(({ groupe }: any) => ({ libelle: `Groupe : ${groupe.nom}`, icone: 'Members' as NomDalIcone, href: `/groupes/${groupe.id}` })),
              ]}
            />
            <span className="dal-pousse" />
            {client.telephone ? (
              <a className="dal-rond dal-fc-24" href={`tel:${String(client.telephone).replace(/[^\d+]/g, '')}`} aria-label={`Appeler le ${client.telephone}`} title={`Appeler le ${client.telephone}`}>
                <DalIcone nom="Phone" />
              </a>
            ) : null}
            {wa.disponible && numero ? (
              <button type="button" className="dal-rond" aria-label="Ouvrir la conversation WhatsApp" title={`Ouvrir la conversation WhatsApp du +${numero} (rien n'est envoyé)`} onClick={ecrire}>
                <DalIcone nom="Chat" taille={14} />
              </button>
            ) : null}
            {client.email ? (
              <a className="dal-rond" href={`mailto:${client.email}`} aria-label={`Écrire à ${client.email}`} title={`Écrire à ${client.email}`}>
                <DalIcone nom="Email" taille={14} />
              </a>
            ) : null}
            <button type="button" className="dal-rond" aria-label="Nouveau rendez-vous" title="Nouveau rendez-vous" onClick={() => ui.nouveauRdv({ client_id: client.id })}>
              <DalIcone nom="Plus" />
            </button>
          </div>
          <div className="dal-ligne2 dal-fc-ligne2">
            <span className="dal-fc-onglets">
              {selecteur ? (
                /* le sélecteur de la page : ses vues ; une vue pas encore rangée reste là, en gris */
                selecteur.flatMap((v) =>
                  /* la synthèse et le plan d'un audit, quand on y est : ses cinq vues en pilules, comme les vues d'un chantier de Daliro */
                  v.cle === 'synthese' && synthese
                    ? VUES_SYNTHESE.map((s: any) => (
                        <Link key={s.cle} href={`${base}?onglet=sur-site&poste=${s.cle}`} className="dal-onglet" aria-current={route.poste === s.cle ? 'page' : undefined}>
                          {s.titre}
                        </Link>
                      ))
                    : [
                        <Link
                          key={v.cle}
                          href={v.href}
                          className="dal-onglet"
                          aria-current={v.actif ? 'page' : undefined}
                          data-vide={v.vide ? '' : undefined}
                          title={v.vide ? 'Rien de rangé pour l’instant' : undefined}
                        >
                          {v.libelle}
                        </Link>,
                      ],
                )
              ) : (
                <>
                  {ONGLETS.map(([cle, libelle]) => (
                    <Link key={cle} href={lienOnglet(cle)} className="dal-onglet" aria-current={route.onglet === cle ? 'page' : undefined}>
                      {libelle}
                    </Link>
                  ))}
                  {doc ? (
                    <span className="dal-onglet" aria-current="page">
                      {doc}
                    </span>
                  ) : null}
                </>
              )}
              <DalMenu libelle="Documents du client" icone="CustomView" options={documentsMenu} />
            </span>
            <span className="dal-pousse" />
            {avecVolet ? (
              <button
                type="button"
                className="dal-rond dal-rond--plein"
                aria-label={volet ? 'Fermer les détails du client' : 'Ouvrir les détails du client'}
                title={volet ? 'Fermer les détails du client (⌘ I)' : 'Ouvrir les détails du client (⌘ I)'}
                aria-expanded={volet}
                aria-controls={volet ? 'dal-ini-volet' : undefined}
                onClick={() => setVoletChoisi(!volet)}
              >
                <DalIcone nom="Volet" />
              </button>
            ) : null}
          </div>
        </header>
        <div className="dal-ini-corps">
          <div key={`${route.onglet}-${route.etape || ""}`} className={`dal-ini-zone${route.onglet === "ensemble" ? " eq-dal-apercu" : synthese ? " eq-dal-syn" : " eq-dal-habille"}`}>
            {route.onglet === 'ensemble' ? <ApercuClient client={client} dossier={dossier} ici={ici} rdv={rdv} suivi={suivi} documents={documents} ouvrirVolet={() => setVoletChoisi(true)} /> : children}
          </div>
          {avecVolet && volet ? <VoletClient client={client} dossier={dossier} ici={ici} rdv={rdv} suivi={suivi} /> : null}
        </div>
      </div>
    </DalCarte>
  );
}

/* ═════════ l'aperçu : le corps de la page d'une Initiative (ApercuChantier) ═════════ */
function ApercuClient({ client, dossier, ici, rdv, suivi, documents, ouvrirVolet }: { client: any; dossier: any; ici: any; rdv: any[]; suivi: any[]; documents: any[]; ouvrirVolet: () => void }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const base = `/clients/${client.id}`;
  const maintenant = new Date();
  const sur = ici && etapeParCle(ici.cle);
  const n = sur ? sur.n : 0;
  const pct = Math.round((n / ETAPES_PARCOURS.length) * 100);
  const prochain = rdv.find((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const p = priorite(client);
  const s = sante(client);
  const enRetard = !!client.prochaine_action_le && client.prochaine_action_le < aujourdHui();
  const derniere = suivi[0];
  const typeDerniere = derniere ? (TYPES_SUIVI as any)[derniere.type] || (TYPES_SUIVI as any).note : null;
  const resume = [client.contact, client.secteur, client.territoire].filter(Boolean).join(' · ');
  const vers = sur && cheminEtape(client.id, sur, sur.n, dossier);
  const fait = () => tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique");
  const { audits, comptesRendus, reponses, propositions, fichesPoste } = dossier;
  /* les ressources : chaque document rangé, une pilule (Resources de Linear) */
  const ressources: { cle: string; libelle: string; href: string; icone: NomDalIcone }[] = [
    ...audits.map((a: any) => ({
      cle: a.id,
      libelle: estFicheR2(a) ? 'Fiche de la R2' : estFicheLancement(a) ? 'Visio de lancement' : estFicheRestitution(a) ? 'Restitution' : "Fiche d'audit",
      href: `${base}?onglet=audit&fiche=${a.id}&etape=${estFicheR2(a) ? 'r2' : estFicheLancement(a) ? 'lancement' : estFicheRestitution(a) ? 'restitution' : 'r1'}`,
      icone: 'Page' as NomDalIcone,
    })),
    ...comptesRendus.map((x: any) => ({ cle: x.id, libelle: 'Compte rendu', href: `${base}?onglet=compte-rendu&cr=${x.id}`, icone: 'Report' as NomDalIcone })),
    ...reponses.map((x: any) => ({ cle: x.id, libelle: 'Réponses et démo', href: `${base}?onglet=reponses&rep=${x.id}`, icone: 'Checklist' as NomDalIcone })),
    ...propositions.map((x: any) => ({ cle: x.id, libelle: 'Proposition', href: `${base}?onglet=proposition&prop=${x.id}`, icone: 'Signature' as NomDalIcone })),
    ...(fichesPoste.length ? [{ cle: 'postes', libelle: `${fichesPoste.length} fiche${fichesPoste.length > 1 ? 's' : ''} poste`, href: `${base}?onglet=sur-site`, icone: 'Briefcase' as NomDalIcone }] : []),
  ];
  return (
    <>
      <div className="dal-ini-colonne">
        <span className="dal-ini-tuile" aria-hidden="true">
          <DalIcone nom="Briefcase" taille={24} />
        </span>
        <h2 className="dal-ini-titre">{client.nom}</h2>
        <p className="dal-ini-resume">{resume || 'Aucun contact, aucun secteur sur cette fiche.'}</p>
        {/* 11/12/2026, Teo : « il y a plein de trucs et on s'y retrouve pas assez… j'aime pas la mise en page », le
            dessin restant le même (mêmes polices, mêmes briques). La page se lit de haut en bas, dans l'ordre des
            questions qu'on se pose en ouvrant un client : où on en est et quoi faire (Maintenant), qui décide chez lui,
            ses problèmes chiffrés avec la réponse retenue, ce qui s'est dit à chaque rendez-vous, puis les étapes. Le
            reste (les chiffres, le choix, déjà en place, calendrier, réseau) est replié en bas de page. Le tableau
            « Parcours » et la « Description » sont retirés : ils répétaient les étapes et la prochaine action. */}
        <div className="dal-ini-rangee">
          <h3 className="dal-ini-etiquette">Propriétés</h3>
          <ul className="dal-ini-pilules">
            <li>
              <button type="button" className="dal-ini-pilule" title={`Statut : ${(STATUTS as any)[client.statut] || client.statut}`} onClick={ouvrirVolet}>
                <IconeStatut statut={STATUT_DAL[client.statut] || 'preparation'} pct={pct} />
                {(STATUTS as any)[client.statut] || client.statut}
              </button>
            </li>
            {p.n ? (
              <li>
                <button type="button" className="dal-ini-pilule" title={`Priorité : ${NOM_PRIORITE[p.n]} — ${p.texte}`} onClick={ouvrirVolet}>
                  <IconePriorite n={p.n} />
                  {NOM_PRIORITE[p.n]}
                </button>
              </li>
            ) : null}
            <li>
              <button type="button" className="dal-ini-pilule" data-vide={client.contact ? undefined : ''} title="Contact" onClick={ouvrirVolet}>
                {client.contact ? <span className="dal-ini-avatar">{initiales(client.contact) || '?'}</span> : <DalIcone nom="ProjectLead" />}
                {client.contact || 'Contact'}
              </button>
            </li>
            <li>
              {prochain ? (
                <button type="button" className="dal-ini-pilule" title={`Prochain rendez-vous : ${prochain.titre}, ${quand(prochain.debut)}`} onClick={() => ui.ouvrirRdv?.(prochain)}>
                  <DalIcone nom="Calendar" />
                  {`${dateLinear(prochain.debut)}, ${heure(prochain.debut)}`}
                </button>
              ) : (
                <button type="button" className="dal-ini-pilule" data-vide="" title="Aucun rendez-vous à venir : en ajouter un" onClick={() => ui.nouveauRdv({ client_id: client.id })}>
                  <DalIcone nom="Calendar" />
                  Prochain rendez-vous
                </button>
              )}
            </li>
            <SignalAssocie client={client} />{/* lot 4 : les trois premiers clients, un responsable qui n'est pas un associé */}
            <li>
              <DalMenu
                libelle="Autres propriétés"
                options={[
                  { libelle: sur ? `Étape ${sur.n} sur ${ETAPES_PARCOURS.length} · ${sur.libelle}` : 'Hors parcours', icone: 'Project', action: ouvrirVolet },
                  { libelle: client.suivi_par ? `Suivi par ${client.suivi_par}` : 'Suivi par : personne', icone: 'Members', action: ouvrirVolet },
                  { libelle: client.source ? `Source : ${client.source}` : 'Source inconnue', icone: 'Initiative', action: ouvrirVolet },
                  { libelle: 'Modifier la fiche…', icone: 'Write', action: () => ui.modifierClient(client) },
                ]}
              />
            </li>
          </ul>
        </div>
        <div className="eq-fc-grille eq-fc-lisible">
        <section className="dal-ini-maj eq-fc-maintenant" aria-labelledby="eq-dal-maintenant">
          <div className="dal-ini-tete">
            <h3 id="eq-dal-maintenant">Maintenant</h3>
            {vers ? (
              <Link href={`/${vers}`} className="dal-ini-bouton" title="Ouvrir l'étape en cours">
                <DalIcone nom="Project" taille={14} />
                Ouvrir l&apos;étape
              </Link>
            ) : null}
          </div>
          <div className="dal-ini-maj-corps">
            <div className="dal-ini-meta">
              {s ? (
                <span className="dal-ini-sante" data-sante={s}>
                  <IconeSante etat={s} />
                  {SANTE_LIBELLE[s]}
                </span>
              ) : null}
              <span className="dal-ini-auteur">
                {sur ? `Étape ${sur.n} sur ${ETAPES_PARCOURS.length} · ${sur.libelle}${ici.manuelle ? ' (choisie à la main)' : ''}` : client.statut === 'perdu' ? 'Hors parcours' : 'Pas encore dans le parcours'}
              </span>
            </div>
            <p className="dal-ini-texte">{sur ? ici.faire : client.statut === 'perdu' ? 'Client perdu.' : 'Jamais contacté.'}</p>
            <p className="dal-ini-texte dal-ini-texte--lu">
              {client.prochaine_action ? (
                <>
                  {`Prochaine action : ${client.prochaine_action}${client.prochaine_action_le ? ` (${echeance(client.prochaine_action_le).toLowerCase()})` : ''}. `}
                  <button type="button" className="eq-dal-lien" data-rouge={enRetard ? '' : undefined} onClick={fait}>
                    Marquer comme faite
                  </button>
                </>
              ) : (
                <>
                  Aucune prochaine action :{' '}
                  <Link href={`${base}?onglet=suivi`} className="eq-dal-lien">
                    en noter une dans le suivi
                  </Link>
                  .
                </>
              )}
            </p>
            <p className="dal-ini-texte dal-ini-texte--lu" title={derniere ? `${typeDerniere.nom} · ${quand(derniere.date_le)}` : undefined}>
              {derniere
                ? `Dernière nouvelle, ${ecart(derniere.date_le)}${derniere.auteur ? `, ${derniere.auteur}` : ''} : ${
                    derniere.type === 'statut'
                      ? `${(STATUTS as any)[derniere.ancien_statut] || '—'} → ${(STATUTS as any)[derniere.nouveau_statut] || derniere.nouveau_statut}${derniere.contenu ? `. ${derniere.contenu}` : ''}`
                      : derniere.contenu || typeDerniere.nom
                  }`
                : "Aucune note ni aucun appel dans le suivi pour l'instant."}
            </p>
            <div className="dal-ini-actions">
              <Link href={`${base}?onglet=suivi`} className="dal-ini-commentaires" aria-label="Le point sur l'affaire" title="Le point sur l'affaire">
                <DalIcone nom="Chat" />
              </Link>
              <Link href={`${base}?onglet=rendez-vous`} className="dal-ini-reaction" aria-label="Les rendez-vous" title="Les rendez-vous">
                <DalIcone nom="Calendar" taille={14} />
              </Link>
            </div>
          </div>
        </section>
        <div className="eq-fc-decide">
        <QuiDecideClient client={client} dossier={dossier} base={base} />
        </div>
        <ProblemesClient client={client} dossier={dossier} base={base} />
        <DitClient client={client} dossier={dossier} base={base} />
        <div className="eq-fc-etapes">
        <FilClient client={client} dossier={dossier} ici={ici} n={n} />
        </div>
        <div className="eq-fc-ressources">
        <div className="dal-ini-rangee">
          <h3 className="dal-ini-etiquette">Ressources</h3>
          <ul className="dal-ini-pilules">
            {ressources.map((r) => (
              <li key={r.cle}>
                <Link href={r.href} className="dal-ini-pilule">
                  <DalIcone nom={r.icone} />
                  {r.libelle}
                </Link>
              </li>
            ))}
            {documents.map((d: any) => (
              <li key={d.id}>
                <a href={d.url} target="_blank" rel="noreferrer noopener" className="dal-ini-pilule" title={[(TYPES_DOCUMENT as any)[d.type] || d.type, d.notes].filter(Boolean).join(' · ')}>
                  <DalIcone nom="LienUrl" />
                  {d.titre || d.url}
                </a>
              </li>
            ))}
            {!ressources.length && !documents.length ? (
              <li>
                <span className="dal-ini-pilule" data-vide="">
                  <DalIcone nom="Page" />
                  Aucun document rangé
                </span>
              </li>
            ) : null}
            <li>
              <DalMenu
                libelle="Ajouter une ressource"
                icone="Plus"
                options={[
                  { libelle: 'Ranger une transcription…', icone: 'Mic', href: `${base}?onglet=transcription` },
                  { libelle: 'Ranger une pièce…', icone: 'Attachment', href: `${base}?onglet=pieces` },
                ]}
              />
            </li>
          </ul>
        </div>
        </div>
        {client.probleme || client.notes ? (
          <section className="dal-ini-description eq-fc-notes" aria-labelledby="eq-dal-notes">
            <h3 id="eq-dal-notes">Notes</h3>
            {client.probleme ? <p>{`Problème à résoudre : ${client.probleme}`}</p> : null}
            {client.notes
              ? String(client.notes)
                  .split('\n\n')
                  .filter(Boolean)
                  .map((para: string, i: number) => <p key={i}>{para}</p>)
              : null}
          </section>
        ) : null}
        <ResteClient client={client} dossier={dossier} />
        </div>
      </div>
    </>
  );
}

/* ═════════ « Ses problèmes » : le tableau « Projects » de l'Initiative, un problème par ligne, du plus coûteux au
   moins coûteux, avec ce que ça lui coûte et la réponse retenue (src/lib/apercu-client.js). Avant l'audit sur site,
   ce sont les problèmes du compte rendu du R1 ; après, ceux de la synthèse. Un clic ouvre le document d'où ils viennent. ═════════ */
const SORTE_COURTE: Record<string, string> = { patron: 'patron', facile: 'facile', a_verifier: 'à vérifier' };
function ProblemesClient({ client, dossier, base }: { client: any; dossier: any; base: string }) {
  const p: any = useMemo(() => (problemesDuClient as (c: any, d: any) => any)(client, dossier), [client, dossier]);
  const n = p.lignes.length;
  const compte = n
    ? [
        `${n} problème${n > 1 ? 's' : ''} ${p.source === 'audit' ? `relevé${n > 1 ? 's' : ''} à l'audit sur site` : `dit${n > 1 ? 's' : ''} en R1`}`,
        p.total || `${p.chiffres} chiffré${p.chiffres > 1 ? 's' : ''}`,
        `${p.retenues} réponse${p.retenues > 1 ? 's' : ''} retenue${p.retenues > 1 ? 's' : ''}`,
      ].join(' · ')
    : null;
  return (
    <section className="eq-fc-problemes" aria-labelledby="eq-dal-problemes">
      <div className="dal-ini-tete">
        <h3 id="eq-dal-problemes">Ses problèmes</h3>
        <span className="eq-fc-boutons">
          {p.requeteReponses ? (
            <Link href={`${base}?${p.requeteReponses}`} className="dal-ini-bouton" title="Les réponses proposées et celles que l'équipe a retenues">
              <DalIcone nom="Checklist" taille={14} />
              Réponses
            </Link>
          ) : null}
          {p.requete ? (
            <Link href={`${base}?${p.requete}`} className="dal-ini-bouton" title={p.source === 'audit' ? "Les problèmes relevés à l'audit" : 'Le compte rendu du R1'}>
              <DalIcone nom="Report" taille={14} />
              {p.source === 'audit' ? 'Synthèse' : 'Compte rendu'}
            </Link>
          ) : null}
        </span>
      </div>
      {n ? (
        <>
          <p className="lin-meta eq-fc-compte">{compte}</p>
          <div className="dal-ini-table eq-fc-table-problemes" role="table" aria-label="Les problèmes du client">
            <div className="dal-ini-entete" role="row">
              <span />
              <span />
              <span className="dal-ini-tri dal-ini-tri--simple">N°</span>
              <span className="dal-ini-tri dal-ini-tri--simple">Problème</span>
              <span className="dal-ini-tri dal-ini-tri--simple" data-col="lead">
                Ça lui coûte
              </span>
              <span className="dal-ini-tri dal-ini-tri--simple">Par an</span>
              <span className="dal-ini-tri dal-ini-tri--simple" data-col="date">
                Notre réponse
              </span>
              <span />
            </div>
            {p.lignes.map((l: any) => (
              <Link key={l.cle} href={`${base}?${p.requete}`} className="dal-ini-ligne" role="row" title={[l.titre, l.ou, l.sorte ? `problème ${SORTE_COURTE[l.sorte]}` : null].filter(Boolean).join(' · ')}>
                <span />
                <span />
                <span className="eq-dal-parcours-n">{l.numero}</span>
                <span className="dal-ini-nom">
                  <span>
                    {l.titre}
                    {l.sorte ? <span className="lin-meta eq-fc-sorte">{SORTE_COURTE[l.sorte]}</span> : null}
                  </span>
                </span>
                <span className="dal-ini-cellule" data-col="lead" data-vide={l.cout ? undefined : ''} title={l.cout || 'Pas de chiffre dans le compte rendu'}>
                  <span>{l.cout || 'non chiffré'}</span>
                </span>
                <span className="dal-ini-cellule" data-vide={l.par_an ? undefined : ''} title={l.par_an || 'Pas encore chiffré sur un an'}>
                  <span>{l.par_an || '—'}</span>
                </span>
                <span className="dal-ini-cellule" data-col="date" data-vide={l.reponse ? undefined : ''} title={l.reponse ? `${l.reponse}${l.construit ? ' (construite dans sa démo)' : ''}` : 'Aucune réponse retenue pour l’instant'}>
                  <DalIcone nom={l.reponse ? (l.construit ? 'IssueStatusDone' : 'IssueStatusStarted') : 'IssueStatusTodo'} />
                  <span>{l.reponse || 'Pas encore retenue'}</span>
                </span>
                <span />
              </Link>
            ))}
          </div>
        </>
      ) : (
        <p className="dal-ini-texte" data-vide="">
          Aucun problème rangé pour l&apos;instant : ils apparaissent ici dès que le compte rendu du R1 est rangé, avec ce que chacun lui coûte.
        </p>
      )}
    </section>
  );
}

/* ═════════ « Ce qui s'est dit » : le fil des mises à jour de l'Initiative (la carte de JournalAudit), une carte par
   rendez-vous passé, du plus récent au plus ancien : le verdict, l'essentiel du compte rendu, ses mots, la suite, et
   les documents du rendez-vous (compte rendu, transcription, fiche). Trois cartes, puis « Tous les rendez-vous ». ═════════ */
const VERDICT_DIT: Record<string, { nom: string; sante: Exclude<Sante, null> }> = { chaud: { nom: 'Chaud', sante: 'on' }, tiede: { nom: 'Tiède', sante: 'risk' }, froid: { nom: 'Froid', sante: 'off' } };
const DITS_VISIBLES = 3;
function DitClient({ client, dossier, base }: { client: any; dossier: any; base: string }) {
  const etat: any = useEtat();
  const entrees: any[] = useMemo(() => (ceQuiSestDit as (...a: any[]) => any[])(client, dossier, etat.transcriptions), [client, dossier, etat.transcriptions]);
  const dernierEcrit = entrees.slice(0, DITS_VISIBLES).find((e) => e.essentiel.length || e.mots.length) || null;
  return (
    <section className="eq-fc-dit" aria-labelledby="eq-dal-dit">
      <div className="dal-ini-tete">
        <h3 id="eq-dal-dit">Ce qui s&apos;est dit</h3>
        <Link href={`${base}?onglet=rendez-vous`} className="dal-ini-bouton" title="Tous les rendez-vous du client">
          <DalIcone nom="Calendar" taille={14} />
          {entrees.length > DITS_VISIBLES ? `Les ${entrees.length} rendez-vous` : 'Rendez-vous'}
        </Link>
      </div>
      {entrees.length ? (
        entrees.slice(0, DITS_VISIBLES).map((e) => {
          const v = e.verdict ? VERDICT_DIT[e.verdict] : null;
          // Le dernier rendez-vous qui a son compte rendu se lit en entier ; les autres en deux points (sans « Qui », déjà sur la page),
          // le reste est dans le compte rendu.
          const entier = e === dernierEcrit;
          const essentiel: string[] = entier ? e.essentiel : e.essentiel.filter((l: string) => !/^qui\s*:/i.test(l)).slice(0, 2);
          return (
            <article key={e.cle} className="dal-ini-maj dal-ini-maj--fil" aria-label={`${e.titre}, ${jourCourt(e.quand)}`}>
              <div className="dal-ini-meta">
                {v ? (
                  <span className="dal-ini-sante" data-sante={v.sante} title={`Verdict du compte rendu : ${v.nom.toLowerCase()}`}>
                    <IconeSante etat={v.sante} />
                    {v.nom}
                  </span>
                ) : null}
                <span className="dal-ini-auteur">{e.titre}</span>
                <span className="dal-ini-quand" title={quand(e.quand)}>
                  {jourCourt(e.quand)}
                </span>
              </div>
              {e.cr ? (
                <>
                  {essentiel.length ? (
                    <ul className={`dal-ini-demandes eq-fc-essentiel${entier ? '' : ' eq-fc-essentiel--court'}`} aria-label="L'essentiel">
                      {essentiel.map((ligne) => {
                        const m = ligne.match(/^([^:]{2,28}) : ([\s\S]+)$/);
                        return (
                          <li key={ligne} title={entier ? undefined : ligne}>
                            {m ? (
                              <>
                                <span className="eq-fc-libelle">{m[1]}</span>
                                {` : ${m[2]}`}
                              </>
                            ) : (
                              ligne
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                  {entier
                    ? e.mots.map((mot: string) => (
                        <p key={mot} className="dal-ini-texte dal-ini-texte--lu">
                          {mot}
                        </p>
                      ))
                    : null}
                  {e.suite.length && e.essentiel.length < 3 ? (
                    <ul className="dal-ini-demandes" aria-label="La suite">
                      {e.suite.map((ligne: string) => (
                        <li key={ligne}>{ligne}</li>
                      ))}
                    </ul>
                  ) : null}
                  {!e.essentiel.length && !e.mots.length && !e.suite.length ? (
                    <p className="dal-ini-texte" data-vide="">
                      Le compte rendu est rangé, sans carte « L&apos;essentiel » ni « La suite ».
                    </p>
                  ) : null}
                </>
              ) : (
                <p className="dal-ini-texte" data-vide="">
                  {e.transcription ? 'La transcription est rangée ; le compte rendu reste à écrire.' : 'Aucun compte rendu rangé pour ce rendez-vous.'}
                </p>
              )}
              <div className="dal-ini-actions">
                {e.cr ? (
                  <Link href={`${base}?onglet=compte-rendu&cr=${e.cr.id}`} className="dal-ini-bouton eq-fc-doc" title="Ouvrir le compte rendu">
                    <DalIcone nom="Report" taille={14} />
                    Compte rendu
                  </Link>
                ) : null}
                {e.transcription ? (
                  <Link href={`${base}?onglet=transcription&tr=${e.transcription.id}`} className="dal-ini-bouton eq-fc-doc" title="Ouvrir la transcription du rendez-vous">
                    <DalIcone nom="Mic" taille={14} />
                    Transcription
                  </Link>
                ) : null}
                {e.audit ? (
                  <Link
                    href={`${base}?onglet=audit&fiche=${e.audit.id}&etape=${estFicheR2(e.audit) ? 'r2' : estFicheLancement(e.audit) ? 'lancement' : estFicheRestitution(e.audit) ? 'restitution' : 'r1'}`}
                    className="dal-ini-bouton eq-fc-doc"
                    title="Ouvrir la fiche du rendez-vous"
                  >
                    <DalIcone nom="Page" taille={14} />
                    Fiche
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })
      ) : (
        <p className="dal-ini-texte" data-vide="">
          Aucun rendez-vous passé : ce qui s&apos;y dit apparaît ici dès que le compte rendu est rangé.
        </p>
      )}
    </section>
  );
}

/* ═════════ « Le reste de la fiche » : les rangées ajoutées au fil de la méthode (les chiffres, le choix, déjà en place,
   calendrier, réseau), repliées en bas de page. Elles gardent leurs pilules et leurs gestes ; un clic les déplie. ═════════ */
function ResteClient({ client, dossier }: { client: any; dossier: any }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <section className="eq-fc-reste" aria-labelledby="eq-dal-reste">
      <div className="dal-ini-tete">
        <h3 id="eq-dal-reste">Le reste de la fiche</h3>
        <button type="button" className="dal-ini-bouton" aria-expanded={ouvert} onClick={() => setOuvert((v) => !v)} title="Les chiffres, le choix, ce qui est déjà en place, le calendrier, le réseau">
          <DalIcone nom="Chevron" taille={14} />
          {ouvert ? 'Replier' : 'Les chiffres, le choix, déjà en place, calendrier, réseau'}
        </button>
      </div>
      {ouvert ? (
        <div className="eq-fc-reste-corps">
          <ChiffresDuClient client={client} dossier={dossier} />
          <ChoixClient client={client} dossier={dossier} />
        </div>
      ) : null}
    </section>
  );
}

/* la flèche de tri de Linear (ApercuChantier, FlecheTri), 12×12 */
/* Le haut de la fiche (charte terrain du 06/12/2026, point 6) : qui décide chez lui, puis la grille du dirigeant.
   Les pilules de la rangée Propriétés (espace 2, la page projet de Linear), rien d'autre ; grises quand rien n'est noté.
   Les trois noms et le budget mènent à la salle de la R1, où ils se notent ; la grille se coche ici, d'un clic par
   question (pas jugée, oui, non), et se range dans la fiche de la R1 (src/lib/dirigeant.js, src/lib/salle.js). */
const ICONE_NOM: Record<string, NomDalIcone> = { decideur: 'Signature', porteur: 'ProjectLead', frein: 'BlockedByIssue', budget: 'Euro' };
const VERDICT_COURT: Record<string, string> = { passe: 'Elle passe', non: 'Démo commune', 'a-finir': 'À trancher' };

function QuiDecideClient({ client, dossier, base }: { client: any; dossier: any; base: string }) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const ui: any = useInterface();
  const q: any = (quiDecide as (o: any) => any)({ client, audits: dossier.audits });
  const lienR1 = q.r1 ? `${base}?onglet=audit&fiche=${q.r1.id}&etape=r1` : null;
  const juger = (g: any) => {
    const oui = (suivantGrille as (o: any) => boolean | null)(g.oui);
    const suite = (noterGrille as (...a: any[]) => any)(q.r1.reponses || {}, g.cle, oui, etat.membre?.nom || null);
    void tenter(() => depot.noterAudit(q.r1.id, suite), `${g.titre} : ${oui == null ? 'effacé' : oui ? 'oui' : 'non'}`);
  };
  return (
    <>
      <div className="dal-ini-rangee">
        <h3 className="dal-ini-etiquette">Qui décide</h3>
        <ul className="dal-ini-pilules">
          <li>
            <button
              type="button"
              className="dal-ini-pilule"
              data-vide={q.responsable ? undefined : ''}
              title={q.responsable ? `Responsable du client : ${q.responsable}. Un seul nom chez nous, de la signature à J+30.` : 'Aucun responsable : le choisir dans la fiche (Suivi par). Un seul nom, de la signature à J+30.'}
              onClick={() => ui.modifierClient(client)}
            >
              {q.responsable ? <span className="dal-ini-avatar">{initiales(q.responsable) || '?'}</span> : <DalIcone nom="Members" />}
              {q.responsable ? `Responsable : ${q.responsable}` : 'Responsable'}
            </button>
          </li>
          {q.noms.map((n: any) => {
            const titre = n.valeur
              ? `${n.titre} : ${n.valeur.texte} (${n.valeur.source})`
              : `${n.titre} : pas encore su. « ${n.question} » Se note dans la salle de la R1, ou à l'appel court.`;
            const contenu = (
              <>
                <DalIcone nom={ICONE_NOM[n.cle]} />
                {n.valeur ? `${n.court} : ${court(n.valeur.texte)}` : `${n.court} ?`}
              </>
            );
            return (
              <li key={n.cle}>
                {lienR1 ? (
                  <Link href={lienR1} className="dal-ini-pilule" data-vide={n.valeur ? undefined : ''} title={titre}>
                    {contenu}
                  </Link>
                ) : (
                  <span className="dal-ini-pilule" data-vide="" title={`${titre} Aucune fiche de R1 pour l'instant.`}>
                    {contenu}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="dal-ini-rangee">
        <h3 className="dal-ini-etiquette">Le dirigeant</h3>
        <ul className="dal-ini-pilules">
          {q.grille.map((g: any) => {
            const icone: NomDalIcone = g.oui == null ? 'IssueStatusTodo' : g.oui ? 'IssueStatusDone' : 'StatusCanceled';
            const libelle = g.oui == null ? g.court : `${g.court} : ${g.oui ? 'oui' : 'non'}`;
            const titre = `${g.titre} : ${g.question}${g.oui == null ? '' : ` Noté ${g.oui ? 'oui' : 'non'}${g.par ? ` par ${g.par}` : ''}${g.le ? `, le ${jourCourt(g.le)}` : ''}.`}`;
            return (
              <li key={g.cle}>
                {q.r1 ? (
                  <button type="button" className="dal-ini-pilule" data-vide={g.oui == null ? '' : undefined} aria-pressed={g.oui == null ? undefined : g.oui} title={`${titre} Un clic : oui, puis non, puis effacé.`} onClick={() => juger(g)}>
                    <DalIcone nom={icone} />
                    {libelle}
                  </button>
                ) : (
                  <span className="dal-ini-pilule" data-vide="" title={`${titre} Elle se tranche après la R1 : aucune fiche de R1 pour l'instant.`}>
                    <DalIcone nom={icone} />
                    {libelle}
                  </span>
                )}
              </li>
            );
          })}
          <li>
            <span className="dal-ini-pilule" data-vide={q.verdict.cle === 'passe' ? undefined : ''} title={`La grille du dirigeant (règle 2) : ${q.verdict.texte}`}>
              <DalIcone nom="Flag" />
              {VERDICT_COURT[q.verdict.cle]}
            </span>
          </li>
        </ul>
      </div>
    </>
  );
}

/* Points 135 à 137 (10/12/2026) : la rangée « Les chiffres », en pilules comme « Qui décide ». Les jours passés chez lui
   (un clic les note, la fenêtre de la page des huit chiffres), le délai jusqu'aux données, le code sur lequel il tourne
   (un clic le note) et sa marge avec sa phase (un clic ouvre Les coûts et la marge). Calcul : src/lib/mesures-clients.js. */
const jj = (n: number) => `${String(n).replace('.', ',')} j`;
function ChiffresDuClient({ client, dossier }: { client: any; dossier: any }) {
  const etat: any = useEtat();
  const [fenetre, setFenetre] = useState<'jours' | 'code' | null>(null);
  const d: any = useMemo(() => (delaiDuClient as any)(client, dossier, etat.suivi, new Date()), [client, dossier, etat.suivi]);
  const m: any = useMemo(() => (margesParClient as any)(etat).find((x: any) => x.client_id === client.id) || null, [etat, client.id]);
  const code: any = (codeDuClient as any)(etat, client.id);
  const signe = (estSigne as any)(client);
  const pose = { jours: Boolean(etat.tablesPosees?.[CLE_JOURS]), code: Boolean(etat.tablesPosees?.[CLE_CODE]) };
  const clients = useMemo(() => (etat.clients || []).filter((c: any) => !c.supprime_le && c.statut !== 'perdu').sort((a: any, b: any) => String(a.nom).localeCompare(String(b.nom), 'fr')), [etat.clients]);
  const donnees =
    d.etat === 'mesure' ? `Données : ${jj(d.jours)} après la signature` : d.etat === 'attend' ? `Données attendues depuis ${jj(d.jours)}` : d.etat === 'sans_date' ? 'Signature pas datée' : 'Données : après la signature';
  const marge = m ? (m.part != null ? `Marge ${Math.round(m.part * 100)} % · ${(NOM_PHASE as any)[m.phase]}` : `${(NOM_PHASE as any)[m.phase]} · marge pas mesurée`) : signe ? 'Acquérir · marge pas mesurée' : 'En vente';
  return (
    <div className="dal-ini-rangee">
      <h3 className="dal-ini-etiquette">Les chiffres</h3>
      <ul className="dal-ini-pilules">
        <li>
          <button
            type="button"
            className="dal-ini-pilule"
            data-vide={m?.jours ? undefined : ''}
            aria-disabled={!pose.jours || undefined}
            title={pose.jours ? `Points 86 et 137 : les jours passés chez lui, notés chaque jour (qui, combien, quelle étape).${m?.jours ? ` ${m.texte}.` : ''} Un clic pour en noter.` : 'À installer : base/035_chiffres_equipe.sql'}
            onClick={() => pose.jours && setFenetre('jours')}
          >
            <DalIcone nom="Stopwatch" />
            {m?.jours ? `${jj(m.jours)} passés` : 'Noter des jours'}
          </button>
        </li>
        <li>
          <span className="dal-ini-pilule" data-vide={d.etat === 'mesure' ? undefined : ''} title={`Point 136 : ${d.texte} Repère : ${REPERE_DONNEES} jours.`}>
            <DalIcone nom="Hourglass" />
            {donnees}
          </span>
        </li>
        <li>
          {signe && pose.code ? (
            <button type="button" className="dal-ini-pilule" data-vide={code ? undefined : ''} title={`Point 135 : sur quel code il tourne. ${code ? `${(DIT_CODE as any)[code.code].libelle}${code.note ? ` (${code.note})` : ''}${code.auteur ? `, noté par ${code.auteur}` : ''}.` : 'Pas encore noté : Yacer le confirme avant la première installation.'} Un clic pour le noter.`} onClick={() => setFenetre('code')}>
              <DalIcone nom="Wrench" />
              {code ? `Code : ${(DIT_CODE as any)[code.code].court.toLowerCase()}` : 'Code : pas noté'}
            </button>
          ) : (
            <span className="dal-ini-pilule" data-vide="" title={signe ? 'À installer : base/038_code_clients.sql' : 'Point 135 : le code se note après la signature, avant la première installation.'}>
              <DalIcone nom="Wrench" />
              Code : après la signature
            </span>
          )}
        </li>
        <li>
          <Link href="/chiffres?vue=couts" className="dal-ini-pilule" data-vide={m?.part != null ? undefined : ''} title={`Point 137 : ${m ? m.texte : "aucun jour ni chiffre d'affaires noté"}. Chiffre d'affaires moins le coût des renforts ; les jours des associés se comptent en jours. Un clic ouvre Les coûts et la marge.`}>
            <DalIcone nom="Euro" />
            {marge}
          </Link>
        </li>
      </ul>
      {fenetre === 'jours' ? <FenetreJours clientId={client.id} clients={clients} fermer={() => setFenetre(null)} /> : null}
      {fenetre === 'code' ? <FenetreCode clientId={client.id} clients={clients} fermer={() => setFenetre(null)} /> : null}
    </div>
  );
}

export function FlecheTri() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
      <path d="M8 12.5 3.5 7h9z" />
    </svg>
  );
}

/* ═════════ le fil des étapes : la liste « Parcours » d'une facture de FILED (TableauFiled, lin-jalons : les jalons
   de Linear), posée en haut de la vue d'ensemble (Teo, 05/12 : voir l'enchaînement R1 → Compte rendu → R2 →
   Proposition). Les 15 étapes dans l'ordre ; l'icône d'état de Linear à la place du losange : faite cochée,
   en cours en couleur avec sa tâche du moment, à venir en gris. Un clic ouvre le document de l'étape. ═════════ */
const ICONE_JALON: Record<string, NomDalIcone> = { fait: 'IssueStatusDone', ici: 'IssueStatusStarted', verrou: 'IssueStatusTodo' };
function FilClient({ client, dossier, ici, n }: { client: any; dossier: any; ici: any; n: number }) {
  const r2 = useMemo(() => (ici?.cle === 'r2' ? porteR2(client, dossier) : null), [client, dossier, ici?.cle]);
  return (
    <section className="eq-dal-fil" aria-labelledby="eq-dal-fil">
      <div className="dal-ini-tete">
        <h3 id="eq-dal-fil">Étapes</h3>
        <span className="lin-meta">{n ? `Étape ${n} sur ${ETAPES_PARCOURS.length}` : client.statut === 'perdu' ? 'Hors parcours' : 'Pas encore dans le parcours'}</span>
      </div>
      <ul className="lin-jalons">
        {ETAPES_PARCOURS.map((e: any) => {
          const etat = etatEtape(e, n, dossier) as 'fait' | 'ici' | 'verrou';
          const docs = etat === 'verrou' ? [] : documentsEtape(e, dossier);
          const meta =
            etat === 'ici'
              ? [ici?.faire, r2 && r2.total ? `prêts ${r2.faits}/${r2.total}` : null].filter(Boolean).join(' · ')
              : etat === 'fait'
                ? docs[0]?.nom || 'Faite'
                : 'À venir';
          return (
            <li key={e.cle} data-etat={etat}>
              <Link href={`/${cheminEtape(client.id, e, n, dossier)}`} className="eq-dal-jalon" title={`${e.n}. ${e.libelle} : ${etat === 'ici' ? meta : e.quoi}`}>
                <span className="eq-dal-jalon-icone" style={etat === 'verrou' ? undefined : { color: COULEUR_ETAPE[etat] }}>
                  <DalIcone nom={ICONE_JALON[etat]} />
                </span>
                <span className="lin-jalon-nom">{`${e.n} · ${e.libelle}`}</span>
                <span className="lin-meta">{meta}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ═════════ le parcours : le tableau « Projects » de l'Initiative (LotsChantier), une étape par ligne.
   Rangé le 07/12/2026 (Teo : « range mieux ses sections ») : le numéro devant le nom, plus de colonne Bloc (le groupe
   On vend / On livre le dit déjà), Qui écrit en toutes lettres (Teo et Timothée faisaient deux « T »), et des colonnes
   qui se partagent la largeur au lieu de tout serrer au bord droit (grille .eq-dal-parcours de ../habillage.css). ═════════ */
/* 11/12/2026 : l'aperçu ne pose plus ce tableau (il répétait le fil « Étapes ») ; il reste défini ici, inutilisé. */
type Tri = 'ordre' | 'nom';
function ParcoursClient({ client, dossier, n }: { client: any; dossier: any; n: number }) {
  const [replies, setReplies] = useState<Set<string>>(new Set());
  const [tri, setTri] = useState<Tri>('ordre');
  const [faites, setFaites] = useState(true);
  const lignes = useMemo(
    () =>
      ETAPES_PARCOURS.map((e: any) => {
        const etatPas = etatEtape(e, n, dossier);
        const docs = etatPas === 'verrou' ? [] : documentsEtape(e, dossier);
        return { e, etat: etatPas as 'fait' | 'ici' | 'verrou', docs, chemin: cheminEtape(client.id, e, n, dossier) };
      }),
    [client.id, dossier, n],
  );
  const rang = (x: any): number | string => (tri === 'nom' ? x.e.libelle : x.e.n);
  const trier = (a: any, b: any) => {
    const ra = rang(a);
    const rb = rang(b);
    return ra < rb ? -1 : ra > rb ? 1 : a.e.n - b.e.n;
  };
  const basculer = (cle: string) =>
    setReplies((p) => {
      const s = new Set(p);
      if (s.has(cle)) s.delete(cle);
      else s.add(cle);
      return s;
    });
  const entete = (cle: Tri, libelle: string, col?: string) => (
    <button type="button" className="dal-ini-tri" data-col={col} aria-pressed={tri === cle} onClick={() => setTri(cle)} title={`Trier par ${libelle.toLowerCase()}`}>
      {libelle}
      {tri === cle ? <FlecheTri /> : null}
    </button>
  );
  return (
    <section className="dal-ini-lots" aria-labelledby="eq-dal-parcours">
      <div className="dal-ini-lots-tete">
        <h3 id="eq-dal-parcours" className="dal-ini-lots-titre">
          Parcours
        </h3>
        <DalMenu
          libelle="Options d'affichage"
          icone="Affichage"
          alignement="droite"
          options={[
            { libelle: faites ? 'Masquer les étapes faites' : 'Montrer les étapes faites', icone: 'IssueStatusDone', action: () => setFaites((v) => !v) },
            { libelle: "Trier dans l'ordre du parcours", icone: 'Project', action: () => setTri('ordre') },
          ]}
        />
      </div>
      <div className="dal-ini-table eq-dal-parcours" role="table" aria-label="Étapes du parcours">
        <div className="dal-ini-entete" role="row">
          <span />
          <span />
          {entete('ordre', 'N°')}
          {entete('nom', 'Étape')}
          <span className="dal-ini-tri dal-ini-tri--simple" data-col="lead">
            Qui
          </span>
          <span className="dal-ini-tri dal-ini-tri--simple" data-col="date">
            Document
          </span>
          <span className="dal-ini-tri dal-ini-tri--simple" data-col="pct">
            État
          </span>
          <span />
        </div>
        {/* groupé par bloc, dans l'ordre du parcours (Teo, 05/12 : la R1 et le compte rendu ne doivent plus tomber après le suivi mensuel) */}
        {(BLOCS as [string, string][]).map(([cle, libelle]) => {
          const g = { cle, libelle };
          const ls = lignes.filter((x) => x.e.bloc === cle && (faites || x.etat !== 'fait')).sort(trier);
          if (!ls.length) return null;
          const replie = replies.has(g.cle);
          return (
            <div key={g.cle} role="rowgroup" style={{ display: 'contents' }}>
              <div className="dal-ini-groupe" role="row">
                <span />
                <div className="dal-ini-groupe-tete">
                  <button type="button" className="dal-ini-chevron" aria-expanded={!replie} aria-label={replie ? `Déplier ${g.libelle}` : `Replier ${g.libelle}`} onClick={() => basculer(g.cle)}>
                    <DalIcone nom="Chevron" />
                  </button>
                  <h4 className="dal-ini-groupe-nom">{g.libelle}</h4>
                  <span className="dal-ini-groupe-filet" aria-hidden="true" />
                </div>
              </div>
              {replie
                ? null
                : ls.map((x) => (
                    <Link key={x.e.cle} href={`/${x.chemin}`} className="dal-ini-ligne" role="row" title={`${x.e.libelle} : ${x.e.quoi}`}>
                      <span />
                      <span className="dal-ini-coche" aria-hidden="true" />
                      <span className="eq-dal-parcours-n">{x.e.n}</span>
                      <span className="dal-ini-nom">
                        <span className="dal-ini-nom-icone" style={{ color: COULEUR_ETAPE[x.etat] }}>
                          <DalIcone nom={x.etat === 'verrou' ? 'Lock' : 'Project'} />
                        </span>
                        <span>{x.e.libelle}</span>
                      </span>
                      <span className="dal-ini-cellule" data-col="lead" title={x.e.qui || 'À désigner'}>
                        {x.e.qui ? <span className="dal-ini-avatar dal-ini-avatar--16">{initiales(x.e.qui.split(/[ ,(]/)[0]) || '?'}</span> : <DalIcone nom="UnassignedCircle" />}
                        <span>{x.e.qui || 'À désigner'}</span>
                      </span>
                      <span className="dal-ini-cellule" data-col="date" data-vide={x.docs[0] ? undefined : ''} title={x.docs.map((d: any) => d.nom).join(', ') || 'Pas encore de document'}>
                        <DalIcone nom="Page" />
                        <span>{x.docs[0] ? x.docs[0].nom : '—'}</span>
                      </span>
                      <span className="dal-ini-cellule" title={x.etat === 'fait' ? 'Faite' : x.etat === 'ici' ? 'En cours' : 'À venir'}>
                        <IconeStatut statut={x.etat === 'fait' ? 'receptionne' : x.etat === 'ici' ? 'ouvert' : 'preparation'} pct={x.etat === 'ici' ? 50 : 0} />
                        <span data-col="pct">{x.etat === 'fait' ? 'Faite' : x.etat === 'ici' ? 'En cours' : 'À venir'}</span>
                      </span>
                      <span />
                    </Link>
                  ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ═════════ le volet de détails (⌘ I) : VoletChantier ═════════ */
type Vue = 'etapes' | 'documents' | 'rdv';
function VoletClient({ client, dossier, ici, rdv, suivi }: { client: any; dossier: any; ici: any; rdv: any[]; suivi: any[] }) {
  const etat: any = useEtat();
  const ui: any = useInterface();
  const [ouvertes, setOuvertes] = useState({ proprietes: true, progres: true, rdv: true, activite: true });
  const [vue, setVue] = useState<Vue>('etapes');
  const base = `/clients/${client.id}`;
  const sur = ici && etapeParCle(ici.cle);
  const n = sur ? sur.n : 0;
  const p = priorite(client);
  const groupes = groupesDuClient(client.id, etat.groupes, etat.societes);
  const maintenant = new Date();
  const aVenir = rdv.filter((r) => !r.annule_le && new Date(r.debut) >= maintenant);
  const passes = rdv.filter((r) => new Date(r.debut) < maintenant).slice(-3).reverse();
  const etats = ETAPES_PARCOURS.map((e: any) => etatEtape(e, n, dossier));
  const comptes: { cle: string; icone: React.ReactNode; libelle: string; n: number }[] =
    vue === 'etapes'
      ? [
          { cle: 'fait', icone: <IconeStatut statut="receptionne" pct={100} />, libelle: 'Faites', n: etats.filter((x: string) => x === 'fait').length },
          { cle: 'ici', icone: <IconeStatut statut="ouvert" pct={50} />, libelle: 'En cours', n: etats.filter((x: string) => x === 'ici').length },
          { cle: 'verrou', icone: <IconeStatut statut="preparation" pct={0} />, libelle: 'À venir', n: etats.filter((x: string) => x === 'verrou').length },
        ]
      : vue === 'documents'
        ? [
            { cle: 'audits', icone: <DalIcone nom="Page" />, libelle: "Fiches d'audit", n: dossier.audits.length },
            { cle: 'cr', icone: <DalIcone nom="Report" />, libelle: 'Comptes rendus', n: dossier.comptesRendus.length },
            { cle: 'rep', icone: <DalIcone nom="Checklist" />, libelle: 'Réponses', n: dossier.reponses.length },
            { cle: 'prop', icone: <DalIcone nom="Signature" />, libelle: 'Propositions', n: dossier.propositions.length },
            { cle: 'postes', icone: <DalIcone nom="Briefcase" />, libelle: 'Fiches poste', n: dossier.fichesPoste.length },
          ]
        : [
            { cle: 'avenir', icone: <DalIcone nom="Calendar" />, libelle: 'À venir', n: aVenir.length },
            { cle: 'passes', icone: <DalIcone nom="CompletedDate" />, libelle: 'Passés', n: rdv.filter((r) => new Date(r.debut) < maintenant).length },
            { cle: 'annules', icone: <DalIcone nom="CrossedOutCalendar" />, libelle: 'Annulés', n: rdv.filter((r) => r.annule_le).length },
          ];
  const tete = (cle: keyof typeof ouvertes, titre: string) => (
    <button type="button" className="dal-ini-carte-tete" aria-expanded={ouvertes[cle]} onClick={() => setOuvertes((o) => ({ ...o, [cle]: !o[cle] }))}>
      {titre}
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
        <path d="M5.2 6.4h5.6L8 9.6z" />
      </svg>
    </button>
  );
  const prop = (libelle: string, icone: React.ReactNode, valeur: React.ReactNode, vide: boolean) => (
    <div className="dal-ini-prop">
      <dt>{libelle}</dt>
      <dd>
        <span className="dal-ini-valeur" data-vide={vide ? '' : undefined}>
          {icone}
          {valeur}
        </span>
      </dd>
    </div>
  );
  return (
    <aside id="dal-ini-volet" className="dal-ini-volet" aria-label="Détails du client">
      <section className="dal-ini-carte" aria-label="Propriétés">
        {tete('proprietes', 'Propriétés')}
        {ouvertes.proprietes ? (
          <dl className="dal-ini-props">
            {prop('Statut', <IconeStatut statut={STATUT_DAL[client.statut] || 'preparation'} pct={Math.round((n / ETAPES_PARCOURS.length) * 100)} />, (STATUTS as any)[client.statut] || client.statut, false)}
            {prop('Priorité', <IconePriorite n={p.n} />, <span title={p.texte}>{p.n ? NOM_PRIORITE[p.n] : 'Aucune urgence'}</span>, false)}
            {prop('Étape', <DalIcone nom="Project" />, sur ? `${sur.n} sur ${ETAPES_PARCOURS.length} · ${sur.libelle}` : 'Hors parcours', !sur)}
            {prop('Contact', client.contact ? <span className="dal-ini-avatar">{initiales(client.contact) || '?'}</span> : <DalIcone nom="ProjectLead" />, client.contact || 'À renseigner', !client.contact)}
            {prop('Téléphone', <DalIcone nom="Phone" />, client.telephone ? <a href={`tel:${String(client.telephone).replace(/[^\d+]/g, '')}`}>{client.telephone}</a> : '—', !client.telephone)}
            {prop('E-mail', <DalIcone nom="Email" />, client.email ? <a href={`mailto:${client.email}`}>{client.email}</a> : '—', !client.email)}
            {prop('Suivi par', <DalIcone nom="Members" />, client.suivi_par || '—', !client.suivi_par)}
            {prop('Secteur', <DalIcone nom="Factory" />, client.secteur || '—', !client.secteur)}
            {prop('Territoire', <DalIcone nom="Home" />, client.territoire || '—', !client.territoire)}
            {prop('Porteur', <DalIcone nom="CurrentUser" />, client.porteur || '—', !client.porteur)}
            {prop('Source', <DalIcone nom="Initiative" />, client.source || '—', !client.source)}
            {groupes.length
              ? prop(
                  'Groupe',
                  <DalIcone nom="Team" />,
                  groupes.map(({ groupe }: any, i: number) => (
                    <span key={groupe.id}>
                      {i > 0 ? ' · ' : ''}
                      <Link href={`/groupes/${groupe.id}`}>{groupe.nom}</Link>
                    </span>
                  )),
                  false,
                )
              : null}
            {prop('Créée le', <DalIcone nom="Created" />, client.cree_le ? jourCourt(client.cree_le) : '—', !client.cree_le)}
          </dl>
        ) : null}
        {ouvertes.proprietes ? (
          <button type="button" className="dal-ini-carte-lien eq-dal-modifier" onClick={() => ui.modifierClient(client)}>
            Modifier la fiche
          </button>
        ) : null}
      </section>
      <section className="dal-ini-carte" aria-label="Avancement">
        {tete('progres', 'Avancement')}
        {ouvertes.progres ? (
          <>
            <div className="dal-ini-segments" role="group" aria-label="Compter par">
              {(
                [
                  ['etapes', 'Étapes'],
                  ['documents', 'Documents'],
                  ['rdv', 'Rendez-vous'],
                ] as const
              ).map(([cle, libelle]) => (
                <button key={cle} type="button" className="dal-ini-segment" aria-pressed={vue === cle} onClick={() => setVue(cle)}>
                  {libelle}
                </button>
              ))}
            </div>
            {comptes.map((x) => (
              <div key={x.cle} className="dal-ini-compte">
                {x.icone}
                <span>{x.libelle}</span>
                <span>{x.n}</span>
              </div>
            ))}
          </>
        ) : null}
      </section>
      <section className="dal-ini-carte" aria-label="Rendez-vous">
        <div className="dal-ini-carte-titre">
          {tete('rdv', 'Rendez-vous')}
          <Link href={`${base}?onglet=rendez-vous`} className="dal-ini-carte-lien">
            Tout voir
          </Link>
        </div>
        {ouvertes.rdv ? (
          [...aVenir, ...passes].length ? (
            <ul className="dal-ini-evenements">
              {[...aVenir, ...passes].map((r: any) => (
                <li key={r.id} className="dal-ini-evenement">
                  <DalIcone nom={r.annule_le ? 'CrossedOutCalendar' : new Date(r.debut) >= maintenant ? 'Calendar' : 'CompletedDate'} />
                  <span>
                    <strong>{r.titre}</strong>
                    <span title={quand(r.debut)}>{` · ${quand(r.debut)}`}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="dal-ini-aide">Aucun rendez-vous pour l&apos;instant.</p>
          )
        ) : null}
      </section>
      <section className="dal-ini-carte" aria-label="Activité">
        <div className="dal-ini-carte-titre">
          {tete('activite', 'Activité')}
          <Link href={`${base}?onglet=suivi`} className="dal-ini-carte-lien">
            Tout voir
          </Link>
        </div>
        {ouvertes.activite ? (
          suivi.length ? (
            <ul className="dal-ini-evenements">
              {suivi.slice(0, 5).map((f: any) => {
                const type = (TYPES_SUIVI as any)[f.type] || (TYPES_SUIVI as any).note;
                return (
                  <li key={f.id} className="dal-ini-evenement">
                    <DalIcone nom={f.type === 'appel' ? 'Phone' : f.type === 'action' ? 'IssueStatusTodo' : f.type === 'statut' ? 'Refresh' : 'Comment'} />
                    <span>
                      {f.auteur ? <strong>{f.auteur}</strong> : <strong>{type.nom}</strong>}{' '}
                      {f.type === 'statut' ? `${(STATUTS as any)[f.ancien_statut] || '—'} → ${(STATUTS as any)[f.nouveau_statut] || f.nouveau_statut}` : f.contenu || type.nom}
                      <span title={quand(f.date_le)}>{` · ${ecart(f.date_le)}`}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="dal-ini-aide">Aucune note ni aucun appel pour l&apos;instant.</p>
          )
        ) : null}
      </section>
    </aside>
  );
}
