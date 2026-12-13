/* Le mail, refait sur les composants de la référence (efferd dashboard-12, shadcn « nova »), 13/12/2026.

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là que je voulais ». La page prend la
   composition de la référence : les chiffres clés de la boîte, les onglets « line » des trois boîtes, puis une carte qui
   porte la liste des conversations au gabarit du tableau « At-risk deals ». Le fil ouvert se lit dans la Sheet de droite,
   avec le composeur de la réponse ; « Nouveau message » et les brouillons à relire s'écrivent dans la Dialog.
   Le fonctionnement est celui de src/v2/teo/MailsEquipe.tsx, recopié sans rien retirer : la boîte Google que l'app lit
   (src/google/mail.js), ses trois boîtes, la recherche dans Gmail (?q=), le statut lu ou non lu, le tri, le
   regroupement, la page suivante, le fil (mail/<id>) avec ses pièces, la réponse (« Répondre à tous »), et chaque
   brouillon qu'une autre page prépare (relance, rappel, compte rendu, lancement, mandat, restitution, mise en place,
   formation, démarrage, suivi mensuel), avec ce que leur envoi note ensuite dans la fiche. Rien ne part sans un clic sur
   « Envoyer ». L'app ne marque rien comme lu. */
import { useEffect, useMemo, useState, type MouseEvent as SourisReact } from 'react';
import { ChevronDown, Copy, EllipsisVertical, ExternalLink, File, FileText, Image as IconeImage, Link2, ListFilter, Loader2, Mail as IconeMail, Paperclip, PenLine, Reply, RotateCcw, Send, SlidersHorizontal, UserPlus } from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { useDepot, useEtat } from '../../../donnees/depot.js';
import { aller as allerApp } from '../../../lib/route.js';
import { copier as copierTexte, dire, tenter } from '../../../coquille/Communs.jsx';
import { relier, useGoogle } from '../../../google/lien.js';
import { BOITES, adresseValide, envoyerMessage, lireFil, listerFils, planReponse, repondreAuFil } from '../../../google/mail.js';
import { brouillonDeRelance } from '../../../lib/relances.js';
import { mailDuCompteRendu } from '../../../lib/compte-rendu.js';
import { mailRappel } from '../../../lib/agenda.js';
import { lireSynthese, syntheseDuClient, texteClientDocument } from '../../../lib/synthese-audit.js';
import { sansGras } from '../../../lib/audit.js';
import { attendusDuClient, mailLancement, mailMandat } from '../../../lib/lancement.js';
import { missionDuClient } from '../../../lib/missions-audit.js';
import { CLE_RST, ficheRestitution, mailRecapitulatif } from '../../../lib/restitution.js';
import { etatMiseEnPlace, lundi, mailPV, mailPointSemaine } from '../../../lib/mise-en-place.js';
import { etatDemarrage, mailFin, mailVeille } from '../../../lib/demarrage.js';
import { etatFormation, mailPlanning } from '../../../lib/formation.js';
import { etatPourLeMois, etatSuiviMensuel, leMoisDuMail, mailBilanTrimestre, mailPointDuMois } from '../../../lib/suivi-mensuel.js';
import { Deroulant } from '../menus';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Case, Indice, Recherche, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, classesBouton, cx, useLg } from '../ui';
import { Alerte, ChiffreCle, Champ, ENTREE, Fenetre, Feuille, I, OngletsLigne, Page, Puce, Section, Tableau, TitreGroupe, Vide, ZONE } from '../blocs';
import type { RouteMail } from '../../teo/MailsEquipe';

const CHEMIN = '/mail';
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;
const taille = (o: number) => (o >= 1024 * 1024 ? `${(o / 1024 / 1024).toFixed(1).replace('.', ',')} Mo` : `${Math.max(1, Math.round(o / 1024))} Ko`);
/* « dans 3 heures », « hier » */
function relatif(iso: string | null | undefined, maintenant = new Date()): string {
  if (!iso) return 'sans échéance';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const ms = d.getTime() - maintenant.getTime();
  const heures = Math.round(ms / 3_600_000);
  const jours = Math.round(ms / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat('fr-FR', { numeric: 'auto' });
  if (Math.abs(heures) < 24) return rtf.format(heures, 'hour');
  if (Math.abs(jours) < 31) return rtf.format(jours, 'day');
  return rtf.format(Math.round(jours / 30), 'month');
}

/* Ce que la page lit dans les lignes que lui rendent src/donnees, src/lib et src/google (du JavaScript : elles arrivent
   sans type). Les types ne disent que les champs lus ici, comme dans ../../teo/MailsEquipe.tsx. */
type LigneClient = { id: string; nom: string; email?: string | null };
type LigneRelance = { id: string; client_id: string; statut: string };
type LigneCompteRendu = { id: string; client_id: string; contenu: string; mail_envoye_le?: string | null };
type LigneSynthese = { id: string; client_id: string; validee_le?: string | null; document?: string | null };
type LigneAudit = { id: string; reponses?: Record<string, unknown> | null };
type LigneRdv = { id: string; client_id?: string | null; titre?: string | null; annule_le?: string | null; supprime_le?: string | null };
type LigneMise = { id: string; client_id: string; supprime_le?: string | null; points?: { semaine: string }[] | null; pv?: Record<string, Record<string, unknown>> | null };
type LigneFormation = { id: string; client_id: string; supprime_le?: string | null };
type LigneDemarrage = { id: string; client_id: string; supprime_le?: string | null; mails?: Record<string, unknown> | null };
type MoisSuivi = { mois: string };
type LigneSuivi = { id: string; client_id: string; supprime_le?: string | null; mois?: MoisSuivi[] | null };
type Etat = {
  compte?: { email?: string | null } | null;
  membre?: { nom?: string | null } | null;
  clients: LigneClient[];
  relances: LigneRelance[];
  comptesRendus: LigneCompteRendu[];
  syntheses: LigneSynthese[];
  audits: LigneAudit[];
  rdv: LigneRdv[];
  missions: unknown[];
  attendus: unknown[];
  mises?: LigneMise[] | null;
  formations?: LigneFormation[] | null;
  demarrages?: LigneDemarrage[] | null;
  suivis?: LigneSuivi[] | null;
  fichesPoste?: unknown[] | null;
};
type Champs = Record<string, unknown>;
type Depot = {
  faireRelance: (id: string) => Promise<unknown>;
  ajouterSuivi: (clientId: string, ligne: { type: string; contenu: string }) => Promise<unknown>;
  noterAudit: (id: string, reponses: Champs) => Promise<unknown>;
  modifierMiseEnPlace: (id: string, champs: Champs) => Promise<unknown>;
  modifierFormation: (id: string, champs: Champs) => Promise<unknown>;
  modifierDemarrage: (id: string, champs: Champs) => Promise<unknown>;
  modifierSuiviMensuel: (id: string, champs: Champs) => Promise<unknown>;
  marquerMailEnvoye: (id: string, mail: { objet?: string; a: string; texte?: string; via: string; fil?: string | null }) => Promise<unknown>;
};
type LienGoogle = { connu: boolean; disponible: boolean; configure: boolean; relie: boolean; compte: string | null; mail: boolean; envoi: boolean };
type Personne = { nom: string; email: string };
type Piece = { nom: string; taille: number };
type FilGoogle = { id: string; sujet: string; de: Personne; a: Personne[]; date: string | null; extrait: string; nonLu: boolean; nombre: number };
type MessageGoogle = { id: string; de: Personne; a: Personne[]; cc: Personne[]; date: string | null; texte: string; pieces: Piece[]; envoye: boolean };
type FilLu = FilGoogle & { messages: MessageGoogle[]; lien: string };
type ListeGoogle = { fils: FilGoogle[]; suite?: string | null };
type Parti = { fil?: string | null; a?: string[]; objet?: string; texte?: string };
type Dossier = Record<string, unknown[]>;
type EtatDe = (client: LigneClient | null | undefined, dossier: Dossier | null) => unknown;
type Mail = { objet: string; texte: string };
type Ecrit<D> = (donnees: { client: LigneClient | null | undefined; signataire: string | null | undefined } & D) => Mail;

type Statut = 'nouveau' | 'lu';
const statutDe = (f: { nonLu: boolean }): Statut => (f.nonLu ? 'nouveau' : 'lu');
const STATUTS: { cle: Statut; libelle: string; sous: string }[] = [
  { cle: 'nouveau', libelle: 'Non lus', sous: 'arrivés, pas encore ouverts' },
  { cle: 'lu', libelle: 'Lus', sous: 'lus, une suite reste à donner' },
];
const LIB_STATUT: Record<Statut, string> = { nouveau: 'Non lu', lu: 'Lu' };
const infoStatut = (s: Statut) => STATUTS.find((x) => x.cle === s)!;
type Boite = 'recus' | 'nonlus' | 'envoyes';
type Tri = 'recent' | 'ancien' | 'expediteur';
const TRIS: { cle: Tri; libelle: string }[] = [
  { cle: 'recent', libelle: "Reçu, le plus récent d'abord" },
  { cle: 'ancien', libelle: "Reçu, le plus ancien d'abord" },
  { cle: 'expediteur', libelle: 'Expéditeur' },
];
type Groupe = 'liste' | 'statut';

/* ——— un message du fil ——— */
const genre = (nom: string): 'image' | 'pdf' | 'autre' => (/\.(jpe?g|png|gif|webp|heic)$/i.test(nom) ? 'image' : /\.pdf$/i.test(nom) ? 'pdf' : 'autre');
function quandGmail(iso: string | null): string {
  if (!iso) return '';
  const x = new Date(iso);
  if (Number.isNaN(x.getTime())) return '';
  return `${x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}, ${x.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
}
function MessageVue({ m, moi }: { m: MessageGoogle; moi: string | null }) {
  const deNom = m.de?.nom && m.de.nom !== m.de.email ? m.de.nom : '';
  const deAdresse = m.de?.email ?? '';
  const aTexte = (m.a ?? []).map((p) => p.nom || p.email).join(', ');
  const ccTexte = (m.cc ?? []).map((p) => p.nom || p.email).join(', ');
  const nom = m.envoye ? 'Vous' : deNom || deAdresse || 'Expéditeur inconnu';
  const a = m.envoye ? aTexte : moi && aTexte.toLowerCase().includes(moi) ? 'moi' : aTexte || 'moi';
  return (
    <article className="flex flex-col gap-3 border-b py-4 text-sm last:border-b-0" aria-label={`Message de ${nom}`}>
      <div className="flex items-start gap-3">
        <Avatar nom={nom} taille="default" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="flex min-w-0 flex-wrap items-baseline gap-x-2">
            <span className="font-medium">{nom}</span>
            {!m.envoye && deNom && deAdresse ? <span className="truncate text-muted-foreground text-xs">&lt;{deAdresse}&gt;</span> : null}
          </p>
          <p className="truncate text-muted-foreground text-xs" title={`à ${aTexte}${ccTexte ? `, cc ${ccTexte}` : ''}`}>
            à {a}
            {ccTexte ? ` · cc ${ccTexte}` : ''}
          </p>
        </div>
        <time className="shrink-0 text-muted-foreground text-xs tabular-nums" dateTime={m.date ?? undefined}>
          {quandGmail(m.date)}
        </time>
      </div>
      <div style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{(m.texte ?? '').trim() || 'Message sans texte.'}</div>
      {m.pieces?.length ? (
        <div className="flex flex-col gap-2">
          <p className="flex items-center gap-1 text-muted-foreground text-xs">
            <Paperclip {...I} width={14} height={14} />
            {pluriel(m.pieces.length, 'pièce')} jointe{m.pieces.length > 1 ? 's' : ''}
          </p>
          <ul className="flex flex-col gap-2" aria-label="Pièces jointes">
            {m.pieces.map((p, i) => {
              const g = genre(p.nom);
              return (
                <li key={`${p.nom}-${i}`} className="flex items-center gap-3 rounded-lg border p-2" title="La pièce se télécharge depuis Gmail.">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    {g === 'image' ? <IconeImage {...I} width={16} height={16} /> : g === 'pdf' ? <FileText {...I} width={16} height={16} /> : <File {...I} width={16} height={16} />}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{p.nom}</span>
                  <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{taille(p.taille)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </article>
  );
}

/* ——— le composeur : une réponse dans le fil (à qui elle part : planReponse de l'écran Mail) ——— */
function Composeur({ fil, compte, envoiAccorde, envoye }: { fil: FilLu; compte: string; envoiAccorde: boolean; envoye: () => void }) {
  const [texte, setTexte] = useState('');
  const [aTous, setATous] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const plan = useMemo(() => {
    try {
      return planReponse(fil, { aTous, compte });
    } catch {
      return null;
    }
  }, [fil, aTous, compte]);
  /* seul le clic sur « Envoyer » fait partir la réponse */
  const partir = async () => {
    if (!texte.trim() || envoi || !envoiAccorde || !plan?.a.length) return;
    setEnvoi(true);
    setErreur(null);
    try {
      await repondreAuFil(fil.id, { texte, aTous, compte });
      dire('Réponse envoyée');
      setTexte('');
      envoye();
    } catch (e) {
      const motif = `Le message n'est pas parti : ${e instanceof Error ? e.message : String(e)}`;
      setErreur(motif);
      dire(motif, { erreur: true });
    } finally {
      setEnvoi(false);
    }
  };
  return (
    <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
      <p className="flex items-center gap-2 text-muted-foreground text-xs">
        <Reply {...I} width={14} height={14} className="shrink-0" />
        <span className="min-w-0">
          Répondre à {plan?.a.join(', ') || '—'}
          {plan?.cc.length ? ` · copie ${plan.cc.join(', ')}` : ''} · {plan?.objet ?? fil.sujet}
        </span>
      </p>
      <textarea className={ZONE} rows={5} value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Votre réponse" aria-label="Votre réponse" />
      <p className={cx('text-xs', erreur ? 'text-destructive' : 'text-muted-foreground')} role={erreur ? 'alert' : undefined}>
        {erreur ?? (envoiAccorde ? 'Part de votre adresse, dans ce fil, quand vous cliquez sur Envoyer.' : "Pour répondre d'ici, Google doit vous demander votre accord pour l'envoi.")}
      </p>
      {plan?.plusieurs ? (
        <span className="flex items-center gap-2 text-sm">
          <Case coche={aTous} basculer={() => setATous((x) => !x)} libelle="Répondre à tous" />
          <span aria-hidden="true">Répondre à tous</span>
        </span>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        {!envoiAccorde ? (
          <Bouton variante="outline" taille="sm" onClick={() => void tenter(() => relier(compte))}>
            <Link2 {...I} data-icon="inline-start" />
            Autoriser l&apos;envoi
          </Bouton>
        ) : null}
        <a data-slot="button" className={classesBouton('outline', 'sm')} href={`mailto:${(plan?.a ?? []).join(',')}?subject=${encodeURIComponent(plan?.objet ?? fil.sujet)}&body=${encodeURIComponent(texte)}`}>
          <ExternalLink {...I} data-icon="inline-start" />
          Ouvrir dans votre messagerie
        </a>
        <Bouton taille="sm" className="ms-auto" disabled={!texte.trim() || envoi || !envoiAccorde || !plan?.a.length} onClick={() => void partir()}>
          {envoi ? <Loader2 {...I} data-icon="inline-start" className="animate-spin" /> : <Send {...I} data-icon="inline-start" />}
          Envoyer
        </Bouton>
      </div>
    </form>
  );
}

/* ——— « Nouveau message » et les brouillons à relire, dans la Dialog. Rien ne part sans le clic sur « Envoyer ». ——— */
function Redaction({ depart, fini }: { depart: { titre?: string; a?: string; objet?: string; texte?: string } | null; fini: (parti: Parti | null) => void }) {
  const [envoi, setEnvoi] = useState({ a: depart?.a || '', cc: '', objet: depart?.objet || '', corps: depart?.texte || '' });
  const [enCours, setEnCours] = useState(false);
  const majEnvoi = (m: Partial<typeof envoi>) => setEnvoi((x) => ({ ...x, ...m }));
  const adresseFausse = envoi.a.split(/[,;]/).some((x) => x.trim() && !adresseValide(/<([^>]+)>/.exec(x)?.[1] ?? x));
  const titre = depart ? depart.titre || 'Relance à relire' : 'Nouveau message';
  const pret = !enCours && !!envoi.a.trim() && !!envoi.objet.trim() && !!envoi.corps.trim();
  const envoyer = async () => {
    if (!pret) return;
    setEnCours(true);
    try {
      const parti = await envoyerMessage({ a: envoi.a, cc: envoi.cc, objet: envoi.objet, texte: envoi.corps });
      dire('Message envoyé');
      fini(parti ?? true);
    } catch (e) {
      dire(`Le message n'est pas parti : ${e instanceof Error ? e.message : String(e)}`, { erreur: true });
    } finally {
      setEnCours(false);
    }
  };
  return (
    <Fenetre
      ouverte
      large
      fermer={() => fini(null)}
      fermable={!enCours}
      titre={titre}
      description="Il part de votre adresse, en texte seul, sans pièce jointe, quand vous cliquez sur Envoyer."
      pied={
        <>
          <Bouton variante="outline" onClick={() => fini(null)}>
            Annuler
          </Bouton>
          {envoi.a.trim() && !adresseFausse ? (
            <a data-slot="button" className={classesBouton('outline')} href={`mailto:${envoi.a.trim()}?subject=${encodeURIComponent(envoi.objet)}&body=${encodeURIComponent(envoi.corps)}`}>
              <ExternalLink {...I} data-icon="inline-start" />
              Ouvrir dans votre messagerie
            </a>
          ) : null}
          <Bouton disabled={!pret} onClick={() => void envoyer()}>
            <Send {...I} data-icon="inline-start" />
            {enCours ? 'Envoi…' : 'Envoyer'}
          </Bouton>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Champ libelle="À" pour="mail-a" erreur={adresseFausse ? 'Cette adresse ne ressemble pas à une adresse mail : vérifiez-la (nom@domaine.fr).' : undefined}>
          <input id="mail-a" className={ENTREE} type="email" inputMode="email" autoComplete="email" autoFocus value={envoi.a} onChange={(e) => majEnvoi({ a: e.target.value })} placeholder="adresse@exemple.fr, séparées par des virgules" aria-invalid={adresseFausse || undefined} />
        </Champ>
        <Champ libelle="Copie" pour="mail-cc">
          <input id="mail-cc" className={ENTREE} type="email" value={envoi.cc} onChange={(e) => majEnvoi({ cc: e.target.value })} placeholder="Aucune" />
        </Champ>
        <Champ libelle="Objet" pour="mail-objet">
          <input id="mail-objet" className={ENTREE} value={envoi.objet} onChange={(e) => majEnvoi({ objet: e.target.value })} />
        </Champ>
        <Champ libelle="Message" pour="mail-corps">
          <textarea id="mail-corps" className={ZONE} rows={12} value={envoi.corps} onChange={(e) => majEnvoi({ corps: e.target.value })} />
        </Champ>
      </div>
    </Fenetre>
  );
}

/* ce que la page dit tant que la boîte n'est pas lisible (les états de l'écran Mail) */
function seuil(lien: LienGoogle): { texte: string; bouton: string | null } | null {
  if (!lien.connu) return null;
  if (!lien.disponible) return { texte: "La boîte mail se lit dans l'app installée sur le Mac.", bouton: null };
  if (!lien.configure) return { texte: "Cette version de l'app n'est pas encore déclarée chez Google : la boîte mail n'est pas lisible pour l'instant.", bouton: null };
  if (!lien.relie) return { texte: "Reliez votre compte Google pour lire votre boîte mail ici et y répondre. L'app ne peut ni supprimer un message, ni le marquer comme lu.", bouton: 'Relier Google' };
  return { texte: "L'accès à la boîte mail n'a pas été accordé sur la page de Google. Reliez de nouveau le compte en cochant la lecture de Gmail.", bouton: 'Relier de nouveau' };
}

/* la grille de la liste : qui, sujet, messages, quand, menu */
const GRILLE = { gridTemplateColumns: 'minmax(11rem,.8fr) minmax(0,2fr) 6.5rem 7.5rem 2rem' };

export function MailEfferd({ route }: { route: RouteMail }) {
  const etat: Etat = useEtat();
  const depot: Depot = useDepot()!;
  const lien: LienGoogle = useGoogle();
  const lg = useLg();
  const actif = !!(lien.relie && lien.mail);
  const compte = etat.compte?.email ?? '';
  const params = new URLSearchParams(location.hash.split('?')[1] ?? '');
  const boite: Boite = route.boite as Boite;
  const recherche = (params.get('q') ?? '').trim();
  const [saisie, setSaisie] = useState(recherche);
  const [lues, setLues] = useState<Record<string, { liste?: ListeGoogle; erreur?: string }>>({});
  const [travail, setTravail] = useState(false);
  const [redaction, setRedaction] = useState(false);
  /* une relance ouverte depuis l'accueil (mail?relance=…) ou le mail de suivi d'un compte rendu (mail?cr=…) : leur brouillon, à relire */
  const relance = route.relance ? etat.relances.find((r) => r.id === route.relance && r.statut === 'a_valider') : null;
  const suivi = route.cr ? etat.comptesRendus.find((x) => x.id === route.cr && !x.mail_envoye_le) : null;
  /* le compte rendu d'audit et le plan, validés (mail?syn=…) : le texte client, sans la carte interne */
  const syn = route.syn ? etat.syntheses.find((x) => x.id === route.syn && x.validee_le && x.document) : null;
  /* le mail d'après la visio de lancement (mail?lan=<client>) */
  const lan = route.lan ? etat.clients.find((c) => c.id === route.lan) : null;
  /* le mail de mandat (mail?man=<client>) */
  const man = route.man ? etat.clients.find((c) => c.id === route.man) : null;
  /* le récapitulatif de la restitution (mail?rst=<client>) */
  const rst = route.rst ? etat.clients.find((c) => c.id === route.rst) : null;
  const ficheRst = rst ? (ficheRestitution as (audits: LigneAudit[], clientId: string) => LigneAudit | null)(etat.audits, rst.id) : null;
  /* la mise en place (mail?mep=<id>&doc=semaine, ou doc=pv&lot=<n>) */
  const mepLigne = route.mep ? (etat.mises || []).find((m) => m.id === route.mep && !m.supprime_le) : null;
  const mepClient = mepLigne ? etat.clients.find((c) => c.id === mepLigne.client_id) : null;
  const mepDoc: 'semaine' | 'pv' | null = mepLigne && mepClient ? (route.doc === 'semaine' ? 'semaine' : route.doc === 'pv' && route.lot ? 'pv' : null) : null;
  /* la formation (mail?fo=<id>&doc=planning) */
  const foLigne = route.fo ? (etat.formations || []).find((f) => f.id === route.fo && !f.supprime_le) : null;
  const foClient = foLigne ? etat.clients.find((c) => c.id === foLigne.client_id) : null;
  const foDoc: 'planning' | null = foLigne && foClient && route.doc === 'planning' ? 'planning' : null;
  /* le démarrage (mail?dem=<id>&doc=veille, ou doc=fin) */
  const demLigne = route.dem ? (etat.demarrages || []).find((d) => d.id === route.dem && !d.supprime_le) : null;
  const demClient = demLigne ? etat.clients.find((c) => c.id === demLigne.client_id) : null;
  const demDoc: 'veille' | 'fin' | null = demLigne && demClient ? (route.doc === 'veille' ? 'veille' : route.doc === 'fin' ? 'fin' : null) : null;
  /* le suivi mensuel (mail?sm=<id>&doc=mois, ou doc=trimestre, &mois=AAAA-MM) */
  const smLigne = route.sm ? (etat.suivis || []).find((x) => x.id === route.sm && !x.supprime_le) : null;
  const smClient = smLigne ? etat.clients.find((c) => c.id === smLigne.client_id) : null;
  const smDoc: 'mois' | 'trimestre' | null = smLigne && smClient ? (route.doc === 'trimestre' ? 'trimestre' : route.doc === 'mois' ? 'mois' : null) : null;
  const smDossier = smDoc ? { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], demarrages: etat.demarrages || [], suivis: etat.suivis || [] } : null;
  /* le rappel d'un rendez-vous (mail?rappel=<rdv>) */
  const rappelRdv = route.rappel ? etat.rdv.find((r) => r.id === route.rappel && !r.annule_le && !r.supprime_le && r.client_id) : null;
  const rappelClient = rappelRdv ? etat.clients.find((c) => c.id === rappelRdv.client_id) : null;
  const smMois: string | null = smDoc ? (leMoisDuMail as (e: unknown, mois: string | null) => string)((etatSuiviMensuel as EtatDe)(smClient, smDossier), route.mois) : null;
  const depart = useMemo(() => {
    if (relance) return brouillonDeRelance(relance, etat.clients.find((c) => c.id === relance.client_id));
    if (rappelRdv && rappelClient) {
      const mail = (mailRappel as Ecrit<{ rdv: LigneRdv }>)({ rdv: rappelRdv, client: rappelClient, signataire: etat.membre?.nom });
      return { titre: 'Rappel du rendez-vous à relire', a: rappelClient.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (rst && ficheRst) {
      const mail = (mailRecapitulatif as Ecrit<{ synthese: unknown; fiche: LigneAudit }>)({ client: rst, synthese: lireSynthese(syntheseDuClient(etat.syntheses, rst.id)), fiche: ficheRst, signataire: etat.membre?.nom });
      return { titre: 'Récapitulatif de restitution à relire', a: rst.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (mepDoc) {
      const e = (etatMiseEnPlace as EtatDe)(mepClient, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [] });
      const mail =
        mepDoc === 'pv'
          ? (mailPV as Ecrit<{ e: unknown; numero: number }>)({ client: mepClient, e, numero: Number(route.lot), signataire: etat.membre?.nom })
          : (mailPointSemaine as Ecrit<{ e: unknown; maintenant: Date }>)({ client: mepClient, e, signataire: etat.membre?.nom, maintenant: new Date() });
      return { titre: mepDoc === 'pv' ? `PV de recette du lot ${route.lot} à relire` : 'Point de la semaine à relire', a: mepClient!.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (foDoc) {
      const e = (etatFormation as EtatDe)(foClient, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], formations: etat.formations || [], fichesPoste: etat.fichesPoste || [] });
      const mail = (mailPlanning as Ecrit<{ e: unknown }>)({ client: foClient, e, signataire: etat.membre?.nom });
      return { titre: 'Planning de la formation à relire', a: foClient!.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (demDoc) {
      const e = (etatDemarrage as EtatDe)(demClient, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], demarrages: etat.demarrages || [], formations: etat.formations || [] });
      const mail = ((demDoc === 'fin' ? mailFin : mailVeille) as Ecrit<{ e: unknown }>)({ client: demClient, e, signataire: etat.membre?.nom });
      /* la veille part à toute son équipe : l'adresse de la fiche, puis celles de l'équipe, tapées dans Mail */
      return { titre: demDoc === 'fin' ? "Bilan de fin d'accompagnement à relire" : 'Mail de la veille à relire, pour toute son équipe', a: demClient!.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (smDoc && smMois) {
      const e = (etatPourLeMois as (client: LigneClient | null | undefined, dossier: Dossier | null, mois: string) => unknown)(smClient, smDossier, smMois);
      const mail = ((smDoc === 'trimestre' ? mailBilanTrimestre : mailPointDuMois) as Ecrit<{ e: unknown }>)({ client: smClient, e, signataire: etat.membre?.nom });
      return { titre: smDoc === 'trimestre' ? 'Bilan du trimestre à relire' : 'Point du mois à relire', a: smClient!.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (man) {
      const mail = (mailMandat as Ecrit<{ mission: unknown }>)({ client: man, mission: missionDuClient(etat.missions, man.id), signataire: etat.membre?.nom });
      return { titre: 'Mail de mandat à relire', a: man.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (lan) {
      const mail = (mailLancement as Ecrit<{ mission: unknown; attendus: unknown }>)({ client: lan, mission: missionDuClient(etat.missions, lan.id), attendus: attendusDuClient(etat.attendus, lan.id), signataire: etat.membre?.nom });
      return { titre: 'Mail de lancement à relire', a: lan.email || '', objet: mail.objet, texte: mail.texte };
    }
    if (syn) {
      const fiche = etat.clients.find((c) => c.id === syn.client_id);
      return { titre: "Compte rendu d'audit à relire", a: fiche?.email || '', objet: `Compte rendu d'audit et plan de mise en place — ${fiche?.nom ?? ''}`.trim(), texte: sansGras(texteClientDocument(syn.document)) };
    }
    if (!suivi) return null;
    const mail = mailDuCompteRendu(suivi.contenu);
    const fiche = etat.clients.find((c) => c.id === suivi.client_id);
    return mail ? { titre: 'Mail de suivi à relire', a: fiche?.email || '', objet: mail.objet, texte: mail.texte } : null;
    // ficheRst?.id seulement : le brouillon ne se réécrit pas pendant qu'on le relit si la salle bouge ailleurs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [relance, rappelRdv?.id, rappelClient?.id, suivi, syn, lan, man, rst, ficheRst?.id, mepLigne?.id, mepDoc, route.lot, foLigne?.id, foDoc, demLigne?.id, demDoc, smLigne?.id, smDoc, smMois, etat.clients, etat.missions, etat.attendus, etat.membre]);
  const ecrit = redaction || Boolean(depart && lien.envoi);
  const cle = `${lien.compte}|${boite}|${recherche}`;
  const { liste = null, erreur = null } = lues[cle] || {};

  useEffect(() => {
    if (!actif) return undefined;
    let courant = true;
    listerFils({ boite, recherche })
      .then((lue) => courant && setLues((avant) => ({ ...avant, [cle]: { liste: lue } })))
      .catch((e: Error) => courant && setLues((avant) => ({ ...avant, [cle]: { erreur: e.message } })));
    return () => {
      courant = false;
    };
  }, [actif, cle, boite, recherche]);
  /* à la demande : relire la boîte, ou lire la page suivante ; un échec est dit, la liste affichée reste */
  const lire = async (options: { force?: boolean; suite?: boolean }) => {
    setTravail(true);
    await tenter(async () => {
      const lue = await listerFils({ boite, recherche, ...options });
      setLues((avant) => ({ ...avant, [cle]: { liste: lue } }));
    });
    setTravail(false);
  };

  /* ——— l'adresse : la boîte, la recherche, le statut, le tri, le regroupement, le fil ouvert (mail/<id>) ——— */
  const adresse = (modif: (p: URLSearchParams) => void, fil: string | null = route.fil) => {
    const p = new URLSearchParams(params.toString());
    modif(p);
    const qs = p.toString();
    return `${CHEMIN}${fil ? `/${fil}` : ''}${qs ? `?${qs}` : ''}`;
  };
  const aller = (href: string) => naviguer(href);
  const lienId = (x: string | null) => adresse(() => {}, x);
  const statut = (STATUTS.find((s) => s.cle === params.get('statut'))?.cle ?? null) as Statut | null;
  const tri = (TRIS.find((t) => t.cle === params.get('tri'))?.cle ?? 'recent') as Tri;
  const groupe: Groupe = params.get('grouper') === 'statut' ? 'statut' : 'liste';
  const id: string | null = route.fil;

  const base: FilGoogle[] = liste?.fils ?? [];
  const nomDe = (f: FilGoogle) => (boite === 'envoyes' ? `À : ${f.a.map((p) => p.nom).join(', ') || '—'}` : f.de.nom || f.de.email || 'Expéditeur inconnu');
  const visibles = base.filter((f) => !statut || statutDe(f) === statut);
  const tries = [...visibles].sort((x, y) => (tri === 'expediteur' ? nomDe(x).localeCompare(nomDe(y), 'fr') : tri === 'ancien' ? (x.date ?? '').localeCompare(y.date ?? '') : (y.date ?? '').localeCompare(x.date ?? '')));
  const compteurs: Record<Statut, number> = { nouveau: 0, lu: 0 };
  for (const f of base) compteurs[statutDe(f)]++;
  const maintenant = new Date();

  /* ——— le fil ouvert : ses messages se lisent à l'ouverture (l'app ne le marque pas comme lu) ——— */
  const [lu, setLu] = useState<{ id: string; fil?: FilLu; erreur?: string } | null>(null);
  const [relu, setRelu] = useState(0);
  useEffect(() => {
    if (!id || !actif) return undefined;
    let courant = true;
    lireFil(id, { force: relu > 0 })
      .then((fil: FilLu) => courant && setLu({ id, fil }))
      .catch((e: Error) => courant && setLu({ id, erreur: e.message }));
    return () => {
      courant = false;
    };
  }, [id, actif, relu]);
  const ouvert = lu && lu.id === id ? lu : null;
  const resume = id ? (base.find((f) => f.id === id) ?? ouvert?.fil ?? null) : null;
  const rang = resume ? tries.findIndex((f) => f.id === resume.id) : -1;
  const lienGmail = ouvert?.fil ? (lien.compte ? ouvert.fil.lien.replace('/u/0/', `/u/${encodeURIComponent(lien.compte)}/`) : ouvert.fil.lien) : null;
  const fiche = ouvert?.fil
    ? etat.clients.find((c) => c.email && ouvert.fil!.messages.some((m) => m.de.email === c.email!.trim().toLowerCase() || m.a.some((p) => p.email === c.email!.trim().toLowerCase())))
    : null;
  const pieces = ouvert?.fil ? ouvert.fil.messages.reduce((n, m) => n + m.pieces.length, 0) : 0;

  /* ——— les gestes ——— */
  const copier = (texte: string, quoi: string) => void copierTexte(texte).then(() => dire(quoi));
  const finiRedaction = async (parti: Parti | null) => {
    const brouillonDuSuivi = Boolean(suivi) && !redaction; /* « Nouveau message » ouvert par-dessus : ce n'est pas le mail de suivi */
    setRedaction(false);
    if (parti) {
      void lire({ force: true });
      /* le mail de relance est parti : la relance est faite, comme si la personne avait cliqué sur « Fait » */
      if (relance) void tenter(() => depot.faireRelance(relance.id), 'Relance faite : notée dans le suivi de la fiche');
      /* le rappel est parti : une ligne dans le suivi de la fiche */
      if (rappelRdv && rappelClient && !redaction) void tenter(() => depot.ajouterSuivi(rappelClient.id, { type: 'note', contenu: `Rappel du rendez-vous envoyé : ${parti.objet || rappelRdv.titre}` }), 'Rappel parti : noté dans le suivi de la fiche');
      if (man && !redaction) void tenter(() => depot.ajouterSuivi(man.id, { type: 'note', contenu: `Mail de mandat envoyé : ${parti.objet || 'le message pour son informatique et son intégrateur'}` }), 'Mail de mandat parti : noté dans le suivi de la fiche');
      if (lan && !redaction) void tenter(() => depot.ajouterSuivi(lan.id, { type: 'note', contenu: `Mail de lancement envoyé : ${parti.objet || 'planning et documents à préparer'}` }), 'Mail de lancement parti : noté dans le suivi de la fiche');
      /* le récapitulatif est parti : la fiche de la restitution le note (on attend sa confirmation), et le suivi aussi */
      if (rst && ficheRst && !redaction) {
        const actuelle = etat.audits.find((a) => a.id === ficheRst.id) || ficheRst;
        void tenter(async () => {
          await depot.noterAudit(actuelle.id, { ...(actuelle.reponses || {}), [CLE_RST.recap]: { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || '' } });
          await depot.ajouterSuivi(rst.id, { type: 'note', contenu: `Récapitulatif de restitution envoyé : ${parti.objet || 'le plan arrêté ensemble'}` });
        }, 'Récapitulatif parti : noté dans la restitution et le suivi');
      }
      /* le point de la semaine ou le PV est parti : la mise en place le note, et le suivi aussi */
      if (mepDoc && mepLigne && mepClient && !redaction) {
        const actuelle = (etat.mises || []).find((m) => m.id === mepLigne.id) || mepLigne;
        const le = new Date().toISOString();
        const par = etat.membre?.nom || null;
        void tenter(async () => {
          if (mepDoc === 'semaine') {
            const semaine = (lundi as () => string)();
            await depot.modifierMiseEnPlace(actuelle.id, { points: [...(actuelle.points || []).filter((p) => p.semaine !== semaine), { semaine, envoye_le: le, par, objet: parti.objet || '' }] });
          } else {
            const n = String(route.lot);
            const pv: Record<string, Record<string, unknown>> = actuelle.pv || {};
            await depot.modifierMiseEnPlace(actuelle.id, { pv: { ...pv, [n]: { ...(pv[n] || {}), envoye_le: le, envoye_par: par, objet: parti.objet || '' } } });
          }
          await depot.ajouterSuivi(mepClient.id, { type: 'note', contenu: `${mepDoc === 'pv' ? `PV de recette du lot ${route.lot} envoyé` : 'Point de la semaine envoyé'} : ${parti.objet || ''}` });
        }, mepDoc === 'pv' ? 'PV parti : noté dans la recette et le suivi' : 'Point de la semaine parti : noté dans la mise en place et le suivi');
      }
      /* le planning de la formation est parti : la formation note l'envoi (planning), et le suivi aussi */
      if (foDoc && foLigne && foClient && !redaction) {
        const actuelle = (etat.formations || []).find((f) => f.id === foLigne.id) || foLigne;
        void tenter(async () => {
          await depot.modifierFormation(actuelle.id, { planning: { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || '' } });
          await depot.ajouterSuivi(foClient.id, { type: 'note', contenu: `Planning de la formation envoyé : ${parti.objet || ''}` });
        }, 'Planning parti : noté dans la formation et le suivi');
      }
      /* le mail de la veille ou le bilan de fin est parti : le démarrage note l'envoi, et le suivi aussi */
      if (demDoc && demLigne && demClient && !redaction) {
        const actuelle = (etat.demarrages || []).find((d) => d.id === demLigne.id) || demLigne;
        void tenter(async () => {
          await depot.modifierDemarrage(actuelle.id, { mails: { ...(actuelle.mails || {}), [demDoc]: { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || '' } } });
          await depot.ajouterSuivi(demClient.id, { type: 'note', contenu: `${demDoc === 'fin' ? "Bilan de fin d'accompagnement envoyé" : 'Mail de la veille envoyé'} : ${parti.objet || ''}` });
        }, demDoc === 'fin' ? 'Bilan parti : noté dans le démarrage et le suivi' : 'Mail de la veille parti : noté dans le démarrage et le suivi');
      }
      /* le point du mois ou le bilan du trimestre est parti : le suivi mensuel note l'envoi dans le mois, et le suivi aussi */
      if (smDoc && smLigne && smClient && smMois && !redaction) {
        const actuelle = (etat.suivis || []).find((x) => x.id === smLigne.id) || smLigne;
        const envoi = { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || '', doc: smDoc };
        const mois: MoisSuivi[] = Array.isArray(actuelle.mois) ? actuelle.mois : [];
        const suite = mois.some((x) => x.mois === smMois)
          ? mois.map((x) => (x.mois === smMois ? { ...x, ...envoi } : x))
          : [...mois, { mois: smMois, ...envoi }].sort((a, b) => String(a.mois).localeCompare(String(b.mois)));
        void tenter(async () => {
          await depot.modifierSuiviMensuel(actuelle.id, { mois: suite });
          await depot.ajouterSuivi(smClient.id, { type: 'note', contenu: `${smDoc === 'trimestre' ? 'Bilan du trimestre envoyé' : 'Point du mois envoyé'} : ${parti.objet || ''}` });
        }, smDoc === 'trimestre' ? 'Bilan du trimestre parti : noté dans le suivi mensuel et le suivi' : 'Point du mois parti : noté dans le suivi mensuel et le suivi');
      }
    }
    if (brouillonDuSuivi) {
      /* le mail de suivi est parti : le compte rendu garde le texte tel qu'il est parti, sa date, son auteur et son fil */
      if (parti) {
        await tenter(() => depot.marquerMailEnvoye(suivi!.id, { objet: parti.objet, a: ([] as string[]).concat(parti.a || []).join(', '), texte: parti.texte, via: 'app', fil: parti.fil }), 'Mail de suivi parti : gardé dans le compte rendu');
      }
      allerApp(`clients/${suivi!.client_id}?onglet=compte-rendu&cr=${suivi!.id}`);
      return;
    }
    if (parti?.fil) allerApp(`mail/${parti.fil}?boite=envoyes`);
    else if (route.relance || route.rappel || route.cr || route.lan || route.man || route.rst || route.mep || route.fo || route.dem || route.sm) allerApp(`mail?boite=${boite}`);
  };
  const nouveauMessage = () => (lien.envoi ? setRedaction(true) : dire("L'envoi n'est pas encore autorisé : ouvrez une conversation et cliquez sur « Autoriser l'envoi ».", { erreur: true }));

  const sansBoite = !actif ? seuil(lien) : null;
  const chargement = !lien.connu || (actif && !erreur && !liste);
  const groupes: { cle: string; titre: string | null; sous?: string; fils: FilGoogle[] }[] =
    groupe === 'statut' ? STATUTS.map((s) => ({ cle: s.cle, titre: s.libelle, sous: s.sous, fils: tries.filter((f) => statutDe(f) === s.cle) })).filter((g) => g.fils.length) : [{ cle: 'tous', titre: null, fils: tries }];
  const messages = base.reduce((n, f) => n + (f.nombre || 1), 0);
  const nomTri = TRIS.find((t) => t.cle === tri)!.libelle;

  /* le menu « ⋮ » d'une conversation (le même dans la liste et dans la feuille) */
  const sectionsFil = (f: FilGoogle, ficheLiee: LigneClient | null | undefined, texteFil?: string) => [
    {
      id: 'actions',
      elements: [
        ...(f.de?.email ? [{ id: 'exp', texte: "Copier l'adresse de l'expéditeur", icone: <Copy {...I} />, faire: () => copier(f.de.email, 'Adresse copiée') }] : []),
        { id: 'copier', texte: 'Copier le mail', icone: <Copy {...I} />, faire: () => copier(`De : ${f.de?.nom ?? ''} <${f.de?.email ?? ''}>\nObjet : ${f.sujet}\n\n${texteFil || f.extrait || ''}`, 'Mail copié') },
        ...(ficheLiee ? [{ id: 'fiche', texte: 'Ouvrir la fiche client', icone: <UserPlus {...I} />, faire: () => naviguer(`/clients/${ficheLiee.id}`) }] : []),
      ],
    },
  ];

  const ligne = (f: FilGoogle) => {
    const nom = nomDe(f);
    const qui = boite === 'envoyes' ? (f.a[0] ?? { nom: '—', email: '' }) : f.de;
    const contact = boite !== 'envoyes' && f.de.nom && f.de.email && f.de.nom !== f.de.email ? f.de.email : null;
    const courant = id === f.id && !ecrit;
    const ouvrir = () => aller(lienId(f.id));
    const surClic = (e: SourisReact) => {
      if ((e.target as HTMLElement).closest('a,button,input,select,[role=menu]')) return;
      ouvrir();
    };
    const non = f.nonLu;
    const quand = (
      <time className="text-muted-foreground text-xs tabular-nums" dateTime={f.date ?? undefined} title={quandGmail(f.date)}>
        {relatif(f.date, maintenant)}
      </time>
    );
    const menu = <Deroulant libelle={`Actions : ${f.sujet}`} titre={`Actions : ${f.sujet}`} variante="ghost" taille="icon-sm" className="text-muted-foreground" placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={sectionsFil(f, null)} />;
    const titre = (
      <Link href={lienId(f.id)} className={cx('min-w-0 truncate hover:underline', non && 'font-medium')} aria-current={courant ? 'true' : undefined}>
        {f.sujet || '(sans objet)'}
      </Link>
    );
    return (
      <div key={f.id} role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer', courant ? 'bg-muted/50' : 'hover:bg-muted/50')} onClick={surClic}>
        {lg ? (
          <div className={TABLEAU_LIGNE} style={GRILLE}>
            <div role="rowheader" className="flex min-w-0 items-center gap-3">
              <Avatar nom={qui.nom || qui.email || '?'} titre={nom} />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="flex min-w-0 items-baseline gap-1.5">
                  <span className={cx('min-w-0 truncate', non && 'font-medium')}>{nom}</span>
                  {f.nombre > 1 ? <span className="shrink-0 text-muted-foreground text-xs tabular-nums" title={pluriel(f.nombre, 'message')}>{f.nombre}</span> : null}
                </span>
                {contact ? <span className="min-w-0 truncate text-muted-foreground text-xs">{contact}</span> : null}
              </div>
            </div>
            <div role="cell" className="flex min-w-0 flex-col gap-0.5">
              <span className="flex min-w-0 items-center gap-2">
                {non ? <span className="size-2 shrink-0 rounded-full bg-foreground" title="Non lu" aria-label="Non lu" /> : null}
                {titre}
              </span>
              {f.extrait ? <span className="min-w-0 truncate text-muted-foreground text-xs">{f.extrait}</span> : null}
            </div>
            <span role="cell">
              <Badge couleur={non ? 'neutre' : 'contour'} titre={infoStatut(statutDe(f)).sous}>
                {LIB_STATUT[statutDe(f)]}
              </Badge>
            </span>
            <span role="cell">{quand}</span>
            <span role="cell" className="flex justify-end">
              {menu}
            </span>
          </div>
        ) : (
          <div className={TABLEAU_PILE}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar nom={qui.nom || qui.email || '?'} titre={nom} />
                <span className={cx('min-w-0 truncate', non && 'font-medium')}>{nom}</span>
              </div>
              <span className="flex shrink-0 items-center gap-1">
                {quand}
                {menu}
              </span>
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              {titre}
              {f.extrait ? <span className="line-clamp-2 text-muted-foreground text-xs">{f.extrait}</span> : null}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Page titre="Mails">
      {sansBoite ? (
        <Alerte
          titre="La boîte mail n'est pas lisible."
          icone={<IconeMail {...I} />}
          action={
            sansBoite.bouton ? (
              <Bouton variante="outline" taille="xs" onClick={() => void tenter(() => relier(compte))}>
                <Link2 {...I} data-icon="inline-start" />
                {sansBoite.bouton}
              </Bouton>
            ) : undefined
          }
        >
          {sansBoite.texte}
        </Alerte>
      ) : erreur ? (
        <Alerte rouge titre="Gmail n'a pas répondu." icone={<IconeMail {...I} />}>
          {erreur}
        </Alerte>
      ) : null}

      {actif ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <ChiffreCle titre="Non lus" indice="Les conversations de cette boîte que personne n'a encore ouvertes dans Gmail." valeur={liste ? compteurs.nouveau : '—'} sous={infoStatut('nouveau').sous} />
          <ChiffreCle titre="Conversations" indice="Les conversations lues dans cette boîte ; « Conversations plus anciennes » lit la page suivante." valeur={liste ? base.length : '—'} sous={liste?.suite ? "d'autres plus anciennes" : BOITES[boite].nom.toLowerCase()} />
          <ChiffreCle
            titre="Messages"
            indice="Tous les messages des conversations affichées, réponses comprises."
            valeur={liste ? messages : '—'}
            sous={lien.compte ?? 'Gmail'}
            action={
              lien.compte ? (
                <Bouton variante="ghost" taille="icon-sm" className="-my-2 text-muted-foreground" aria-label="Copier l'adresse" title="Copier l'adresse" onClick={() => copier(lien.compte!, 'Adresse copiée')}>
                  <Copy {...I} />
                </Bouton>
              ) : undefined
            }
          />
        </div>
      ) : null}

      {actif ? (
        <OngletsLigne
          libelle="Boîtes"
          actif={boite}
          onglets={(Object.keys(BOITES) as Boite[]).map((b) => ({
            cle: b,
            libelle: BOITES[b].nom,
            compte: b === 'nonlus' && boite === 'recus' && liste ? compteurs.nouveau : null,
            href: adresse((p) => {
              if (b === 'recus') p.delete('boite');
              else p.set('boite', b);
              p.delete('statut');
            }, null),
          }))}
        />
      ) : null}

      <Carte className="min-w-0 shrink-0">
        <CarteEntete className="flex-wrap gap-2">
          <CarteTitre>
            {actif ? BOITES[boite].nom : 'Mails'}
            <Indice libelle="À propos : Mails" texte={lien.compte ? `Boîte : ${lien.compte} · Gmail. Rien ne part sans un clic sur « Envoyer » ; l'app ne marque rien comme lu.` : "La boîte Gmail de l'équipe. Rien ne part sans un clic sur « Envoyer »."} />
          </CarteTitre>
          {actif ? (
            <div className="flex flex-wrap items-center gap-2">
              {statut ? <Puce libelle={infoStatut(statut).libelle} retirer={() => aller(adresse((p) => p.delete('statut')))} /> : null}
              {recherche ? <Puce libelle={`« ${recherche} »`} retirer={() => aller(adresse((p) => p.delete('q')))} /> : null}
              <form
                className="w-56"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  aller(adresse((p) => (saisie.trim() ? p.set('q', saisie.trim()) : p.delete('q')), null));
                }}
              >
                <Recherche valeur={saisie} changer={setSaisie} libelle="Chercher un mail" indication="Chercher, puis Entrée" />
              </form>
              <Deroulant
                libelle="Filtres"
                raccourci="F"
                declencheur={
                  <>
                    <ListFilter {...I} data-icon="inline-start" />
                    Filtrer
                  </>
                }
                placement="bottom end"
                sections={[
                  {
                    id: 'statut',
                    titre: 'Statut',
                    choix: 'unique',
                    coches: statut ? [statut] : [],
                    elements: STATUTS.map((s) => ({ id: s.cle, texte: `${s.libelle} · ${compteurs[s.cle]}`, mots: s.libelle, faire: () => aller(adresse((p) => (statut === s.cle ? p.delete('statut') : p.set('statut', s.cle)))) })),
                  },
                ]}
              />
              <Deroulant
                libelle="Affichage"
                raccourci="V"
                declencheur={
                  <>
                    <SlidersHorizontal {...I} data-icon="inline-start" />
                    Affichage
                  </>
                }
                placement="bottom end"
                sections={[
                  {
                    id: 'grouper',
                    titre: 'Regroupement',
                    choix: 'unique',
                    coches: [groupe],
                    elements: [
                      { id: 'liste', texte: 'Liste', faire: () => aller(adresse((p) => p.delete('grouper'))) },
                      { id: 'statut', texte: 'Par statut', faire: () => aller(adresse((p) => p.set('grouper', 'statut'))) },
                    ],
                  },
                  { id: 'tri', titre: 'Trier par', choix: 'unique', coches: [tri], elements: TRIS.map((t) => ({ id: t.cle, texte: t.libelle, faire: () => aller(adresse((p) => (t.cle === 'recent' ? p.delete('tri') : p.set('tri', t.cle)))) })) },
                ]}
              />
              <Bouton variante="outline" taille="sm" disabled={travail} onClick={() => void lire({ force: true })} title="Relire la boîte">
                <RotateCcw {...I} data-icon="inline-start" className={travail ? 'animate-spin' : undefined} />
                {travail ? 'Lecture…' : 'Relire la boîte'}
              </Bouton>
              <Bouton taille="sm" onClick={nouveauMessage}>
                <PenLine {...I} data-icon="inline-start" />
                Nouveau message
              </Bouton>
            </div>
          ) : null}
        </CarteEntete>
        <CarteContenu>
          {chargement ? (
            <Vide icone={<Loader2 {...I} className="animate-spin" />} titre="Lecture de la boîte…">
              Gmail répond en quelques secondes.
            </Vide>
          ) : !tries.length ? (
            sansBoite ? (
              <Vide
                icone={<IconeMail {...I} />}
                titre="Aucun mail"
                action={
                  sansBoite.bouton ? (
                    <Bouton variante="outline" taille="sm" onClick={() => void tenter(() => relier(compte))}>
                      <Link2 {...I} data-icon="inline-start" />
                      {sansBoite.bouton}
                    </Bouton>
                  ) : undefined
                }
              >
                La boîte apparaît ici dès qu&apos;elle est lisible (note en tête de page).
              </Vide>
            ) : recherche || statut ? (
              <Vide icone={<IconeMail {...I} />} titre="Aucun mail ne correspond">
                Essayez un autre mot ou retirez le filtre.
              </Vide>
            ) : (
              <Vide icone={<IconeMail {...I} />} titre="Aucun mail">
                {erreur ? "La boîte n'a pas pu être lue (note en tête de page)." : 'Aucune conversation ici.'}
              </Vide>
            )
          ) : (
            <div className="flex flex-col gap-4">
              {groupes.map((g) => (
                <section key={g.cle} className="flex flex-col gap-2" aria-label={g.titre ?? BOITES[boite].nom}>
                  {g.titre ? <TitreGroupe libelle={g.titre} compte={g.fils.length} apres={<span>{g.sous}</span>} /> : null}
                  <Tableau libelle={g.titre ?? BOITES[boite].nom} grille={GRILLE} colonnes={[boite === 'envoyes' ? 'Destinataires' : 'Expéditeur', 'Objet', 'Statut', boite === 'envoyes' ? 'Envoyé' : 'Reçu', <span key="a" className="sr-only">Actions</span>]}>
                    {g.fils.map(ligne)}
                  </Tableau>
                </section>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-2 text-muted-foreground text-sm">
                <span className="tabular-nums">
                  {pluriel(tries.length, 'conversation')} · {nomTri.toLowerCase()}
                </span>
                {liste?.suite ? (
                  <Bouton variante="outline" taille="sm" disabled={travail} onClick={() => void lire({ suite: true })}>
                    <ChevronDown {...I} data-icon="inline-start" />
                    Conversations plus anciennes
                  </Bouton>
                ) : null}
              </div>
            </div>
          )}
        </CarteContenu>
      </Carte>

      {id !== null && !ecrit && actif ? (
        <Feuille
          large
          libelle={resume ? `Mail ${resume.sujet}` : 'Mail introuvable'}
          marque={
            ouvert?.fil ? (
              <span className="flex flex-wrap items-center gap-1">
                <Badge couleur={statutDe(ouvert.fil) === 'nouveau' ? 'ambre' : 'neutre'} titre={infoStatut(statutDe(ouvert.fil)).sous}>
                  {LIB_STATUT[statutDe(ouvert.fil)]}
                </Badge>
                <Badge couleur="contour">{pluriel(ouvert.fil.messages.length, 'message')}</Badge>
                {pieces ? <Badge couleur="contour">{`${pieces} pièce${pieces > 1 ? 's' : ''} jointe${pieces > 1 ? 's' : ''}`}</Badge> : null}
              </span>
            ) : resume ? (
              <Badge couleur="neutre">{LIB_STATUT[statutDe(resume)]}</Badge>
            ) : undefined
          }
          titre={resume ? resume.sujet || '(sans objet)' : ouvert?.erreur ? 'Mail introuvable' : 'Lecture…'}
          description={fiche ? `Mail · ${fiche.nom}` : boite === 'envoyes' ? 'Mail envoyé' : 'Mail reçu'}
          position={resume && rang >= 0 ? `${rang + 1} sur ${tries.length}` : null}
          precedente={resume && rang > 0 ? () => aller(lienId(tries[rang - 1].id)) : null}
          suivante={resume && rang >= 0 && rang < tries.length - 1 ? () => aller(lienId(tries[rang + 1].id)) : null}
          fermer={() => aller(lienId(null))}
          pied={
            resume ? (
              <>
                {lienGmail ? (
                  <a data-slot="button" className={classesBouton('outline', 'sm')} href={lienGmail} target="_blank" rel="noreferrer">
                    <ExternalLink {...I} data-icon="inline-start" />
                    Ouvrir dans Gmail
                  </a>
                ) : null}
                <span className="ms-auto">
                  <Deroulant
                    libelle="Plus d'actions"
                    titre="Plus d'actions"
                    variante="ghost"
                    taille="icon-sm"
                    className="text-muted-foreground"
                    placement="bottom end"
                    declencheur={<EllipsisVertical {...I} />}
                    sections={sectionsFil(resume, fiche, (ouvert?.fil?.messages ?? []).map((m) => m.texte).join('\n\n———\n\n'))}
                  />
                </span>
              </>
            ) : undefined
          }
        >
          {ouvert?.fil ? (
            <>
              <div className="flex flex-col">
                {ouvert.fil.messages.map((m) => (
                  <MessageVue key={m.id} m={m} moi={lien.compte || null} />
                ))}
              </div>
              <Section titre="Répondre">
                <Composeur key={ouvert.fil.id} fil={ouvert.fil} compte={lien.compte ?? ''} envoiAccorde={!!lien.envoi} envoye={() => setRelu((n) => n + 1)} />
              </Section>
            </>
          ) : ouvert?.erreur ? (
            <p className="py-4 text-muted-foreground text-sm">{ouvert.erreur}</p>
          ) : (
            <p className="flex items-center gap-2 py-4 text-muted-foreground text-sm">
              <Loader2 {...I} width={14} height={14} className="animate-spin" /> Lecture du fil dans Gmail…
            </p>
          )}
        </Feuille>
      ) : null}

      {ecrit ? (
        <Redaction
          key={depart && !redaction ? (relance || rappelRdv || man || lan || rst || mepLigne || foLigne || demLigne || smLigne || suivi || syn)!.id : 'neuf'}
          depart={!redaction ? depart : null}
          fini={(parti) => void finiRedaction(parti)}
        />
      ) : null}
    </Page>
  );
}
