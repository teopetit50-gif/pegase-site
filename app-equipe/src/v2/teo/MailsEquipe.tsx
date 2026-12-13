/* ══════════════════════════════════════════════════════════════════════
   Le mail de l'app sur les Mails de Mon espace (05/12/2026).

   Règle de Teo : « tu ne dois jamais inventer une page, tu dois
   automatiquement récupérer une page déjà existante du dashboard espace 2 ».
   La page reprend donc les Mails de Mon espace d'espace2
   (components/espace2/teo/Mails.tsx sur origin/main de pegase-site), la
   copie des Mails de DALIRO (la Boîte de réception de FILED) déjà posée sur
   une boîte Gmail : la liste des fils de Plain (../lin/ListeFils.tsx), la
   carte au milieu (../lin/CarteCentrale.tsx), les feuilles
   ../daliro/dal-mails.css et ./teo.css. Seules les données changent, c'est
   la boîte Google que l'écran Mail lit déjà (src/google/mail.js) :
     · les onglets sont ses trois boîtes (réception, non lus, envoyés) ; le
       menu Filtres cherche dans la boîte (Gmail, ?q=) et trie les fils lus
       ou non ; le menu Affichage : liste ou par statut, tri ;
     · le fil ouvert (mail/<id>) au milieu : chaque message, puis le
       composeur de la réponse (à qui elle part, « Répondre à tous ») ;
     · « Nouveau message », une relance ou le mail de suivi d'un compte
       rendu à relire : la carte « Nouveau mail » des Mails de DALIRO.
   Rien ne part sans un clic sur « Envoyer » (ni Entrée, ni raccourci),
   comme dans l'écran Mail. Sans Google relié, la page le dit en tête et
   propose de le relier. Aucun mail d'exemple : la page ne montre que la
   boîte lue.
   Retirés faute de données ou de geste dans l'app : « Marquer comme lu /
   non lu » (l'app ne marque rien), le statut « Répondus » et le filtre
   « Avec pièces jointes » (la liste ne les donne pas), « Important ».
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Copy, ExternalLink, File, FileText, Image as IconeImage, Link2, Loader2, Mail as IconeMail, Paperclip, PenLine, Reply, RotateCcw, Send, UserPlus, X } from "lucide-react";
import { naviguer } from "../lien";
import { MenuActions, type Option } from "../lin/Lin";
import { CarteCentrale, Feuille } from "../lin/CarteCentrale";
import { BoutonPlain, ChampPlain, IconeAffichage, IconeAnneau, IconeCoche, IconeFiltres, IconeHorloge, ListeFils, MenuPlain, OptionPlain, couleurDe, initialesDe, type Fil, type FiltrePose, type SectionFils } from "../lin/ListeFils";
import { Badge, Note } from "../espace2/ui";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { aller as allerApp } from "../../lib/route.js";
import { copier as copierTexte, dire, tenter } from "../../coquille/Communs.jsx";
import { relier, useGoogle } from "../../google/lien.js";
import { BOITES, adresseValide, envoyerMessage, lireFil, listerFils, planReponse, repondreAuFil } from "../../google/mail.js";
import { brouillonDeRelance } from "../../lib/relances.js";
import { mailDuCompteRendu } from "../../lib/compte-rendu.js";
import { mailRappel } from "../../lib/agenda.js";
import "../daliro/dal-mails.css";
import "./teo.css";
import { lireSynthese, syntheseDuClient, texteClientDocument } from "../../lib/synthese-audit.js";
import { sansGras } from "../../lib/audit.js";
import { attendusDuClient, mailLancement, mailMandat } from "../../lib/lancement.js";
import { missionDuClient } from "../../lib/missions-audit.js";
import { CLE_RST, ficheRestitution, mailRecapitulatif } from "../../lib/restitution.js";
import { etatMiseEnPlace, lundi, mailPV, mailPointSemaine } from "../../lib/mise-en-place.js";
import { etatDemarrage, mailFin, mailVeille } from "../../lib/demarrage.js";
import { etatFormation, mailPlanning } from "../../lib/formation.js";
import { etatPourLeMois, etatSuiviMensuel, leMoisDuMail, mailBilanTrimestre, mailPointDuMois } from "../../lib/suivi-mensuel.js";

const CHEMIN = "/mail";
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const taille = (o: number) => (o >= 1024 * 1024 ? `${(o / 1024 / 1024).toFixed(1).replace(".", ",")} Mo` : `${Math.max(1, Math.round(o / 1024))} Ko`);
/* « dans 3 heures », « hier » (components/espace/format.ts d'espace2) */
function relatif(iso: string | null | undefined, maintenant = new Date()): string {
  if (!iso) return "sans échéance";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  const ms = d.getTime() - maintenant.getTime();
  const heures = Math.round(ms / 3_600_000);
  const jours = Math.round(ms / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat("fr-FR", { numeric: "auto" });
  if (Math.abs(heures) < 24) return rtf.format(heures, "hour");
  if (Math.abs(jours) < 31) return rtf.format(jours, "day");
  return rtf.format(Math.round(jours / 30), "month");
}

/* Ce que la page lit dans les lignes que lui rendent src/donnees, src/lib et src/google (du JavaScript : elles
   arrivent sans type). Les types ne disent que les champs lus ici, comme dans ../pages/EtapeClient.tsx. */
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
/* le lien avec Google (src/google/lien.js) et ce que src/google/mail.js rend d'une boîte, d'un fil, d'un envoi */
type LienGoogle = { connu: boolean; disponible: boolean; configure: boolean; relie: boolean; compte: string | null; mail: boolean; envoi: boolean };
type Personne = { nom: string; email: string };
type FilGoogle = { id: string; sujet: string; de: Personne; a: Personne[]; date: string | null; extrait: string; nonLu: boolean; nombre: number };
type MessageGoogle = { id: string; de: Personne; a: Personne[]; cc: Personne[]; date: string | null; texte: string; pieces: PieceMailTeo[]; envoye: boolean };
type FilLu = FilGoogle & { messages: MessageGoogle[]; lien: string };
type ListeGoogle = { fils: FilGoogle[]; suite?: string | null };
type Parti = { fil?: string | null; a?: string[]; objet?: string; texte?: string };
/* Les fonctions de src/lib que la page appelle : l'état d'une étape (la fiche, puis les listes de son dossier) et le
   mail qui en sort (la fiche, le signataire, et ce que chaque mail demande en plus). */
type Dossier = Record<string, unknown[]>;
type EtatDe = (client: LigneClient | null | undefined, dossier: Dossier | null) => unknown;
type Mail = { objet: string; texte: string };
type Ecrit<D> = (donnees: { client: LigneClient | null | undefined; signataire: string | null | undefined } & D) => Mail;
/* ce que l'adresse porte pour le mail (#/mail/<fil>?boite=…&relance=…, src/lib/route.js) */
export type RouteMail = {
  fil: string | null;
  boite: Boite;
  relance: string | null;
  cr: string | null;
  syn: string | null;
  lan: string | null;
  man: string | null;
  rst: string | null;
  mep: string | null;
  fo: string | null;
  dem: string | null;
  sm: string | null;
  rappel: string | null;
  mois: string | null;
  doc: string | null;
  lot: string | null;
};

/* la forme des messages de Mon espace (lib/teo/types.ts), remplie avec ceux que l'app lit (src/google/mail.js) */
type PieceMailTeo = { nom: string; taille: number };
type MessageMailTeo = { id: string; de_nom: string; de_adresse: string; a: string; cc: string; quand: string; texte: string; pieces: PieceMailTeo[]; moi: boolean };
const versMessageTeo = (m: MessageGoogle): MessageMailTeo => ({
  id: m.id,
  de_nom: m.de?.nom && m.de.nom !== m.de.email ? m.de.nom : "",
  de_adresse: m.de?.email ?? "",
  a: (m.a ?? []).map((p) => p.nom || p.email).join(", "),
  cc: (m.cc ?? []).map((p) => p.nom || p.email).join(", "),
  quand: m.date ?? "",
  texte: m.texte ?? "",
  pieces: m.pieces ?? [],
  moi: !!m.envoye,
});

type Statut = "nouveau" | "lu";
const statutDe = (f: { nonLu: boolean }): Statut => (f.nonLu ? "nouveau" : "lu");
const STATUTS: { cle: Statut; libelle: string; sous: string; icone: React.ReactNode; teinte?: "bleu" | "orange" }[] = [
  { cle: "nouveau", libelle: "Non lus", sous: "arrivés, pas encore ouverts", icone: <IconeAnneau />, teinte: "bleu" },
  { cle: "lu", libelle: "Lus", sous: "lus, une suite reste à donner", icone: <IconeHorloge /> },
];
const LIB_STATUT: Record<Statut, string> = { nouveau: "Non lu", lu: "Lu" };
const infoStatut = (s: Statut) => STATUTS.find((x) => x.cle === s)!;
type Boite = "recus" | "nonlus" | "envoyes";
const ICONES_BOITE: Record<Boite, { icone?: React.ReactNode; teinte?: "bleu" }> = { recus: {}, nonlus: { icone: <IconeAnneau />, teinte: "bleu" }, envoyes: { icone: <IconeCoche /> } };
type Tri = "recent" | "ancien" | "expediteur";
const TRIS: { cle: Tri; libelle: string }[] = [
  { cle: "recent", libelle: "Reçu, le plus récent d'abord" },
  { cle: "ancien", libelle: "Reçu, le plus ancien d'abord" },
  { cle: "expediteur", libelle: "Expéditeur" },
];
type Groupe = "liste" | "statut";


/* ——— un message du fil, dessiné comme dans Gmail (le dessin de ../daliro/ComposeurMail) ——— */
const genre = (nom: string): "image" | "pdf" | "autre" => (/\.(jpe?g|png|gif|webp|heic)$/i.test(nom) ? "image" : /\.pdf$/i.test(nom) ? "pdf" : "autre");
function quandGmail(iso: string): string {
  const x = new Date(iso);
  if (Number.isNaN(x.getTime())) return "";
  return `${x.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}, ${x.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`;
}
function Vignette({ piece, i }: { piece: PieceMailTeo; i: number }) {
  const g = genre(piece.nom);
  return (
    <li className="dal-ml-piece" data-genre={g} title="La pièce se télécharge depuis Gmail.">
      <span className="dal-ml-piece-apercu" aria-hidden="true" data-teinte={i % 3}>
        {g === "image" ? <IconeImage width={22} height={22} /> : g === "pdf" ? <FileText width={26} height={26} /> : <File width={24} height={24} />}
      </span>
      <span className="dal-ml-piece-pied">
        <span className="dal-ml-piece-icone" aria-hidden="true">
          {g === "image" ? <IconeImage width={14} height={14} /> : g === "pdf" ? <FileText width={14} height={14} /> : <Paperclip width={14} height={14} />}
        </span>
        <span className="dal-ml-piece-nom">{piece.nom}</span>
        <span className="dal-ml-piece-taille">{taille(piece.taille)}</span>
      </span>
    </li>
  );
}
function Message({ m, moi }: { m: MessageMailTeo; moi: string | null }) {
  const nom = m.moi ? "Vous" : m.de_nom || m.de_adresse || "Expéditeur inconnu";
  const a = m.moi ? m.a : moi && m.a.toLowerCase().includes(moi) ? "moi" : m.a || "moi";
  return (
    <article className="dal-ml-msg" data-vous={m.moi || undefined}>
      <span className="dal-ml-msg-avatar" style={m.moi ? undefined : { background: couleurDe(m.de_adresse || nom) }} aria-hidden="true">
        {m.moi ? "V" : initialesDe(nom)}
      </span>
      <div className="dal-ml-msg-qui">
        <div className="dal-ml-msg-tete">
          <strong>{nom}</strong>
          {!m.moi && m.de_nom && m.de_adresse ? <span className="dal-ml-msg-adresse">&lt;{m.de_adresse}&gt;</span> : null}
          <time dateTime={m.quand}>{quandGmail(m.quand)}</time>
        </div>
        <button type="button" className="dal-ml-msg-a" title={`à ${m.a}${m.cc ? `, cc ${m.cc}` : ""}`}>
          à {a}
          <ChevronDown width={12} height={12} aria-hidden="true" />
        </button>
      </div>
      <div className="dal-ml-msg-corps">{m.texte.trim() || "Message sans texte."}</div>
      {m.pieces.length ? (
        <div className="dal-ml-msg-pieces">
          <div className="dal-ml-msg-pieces-titre">
            <Paperclip width={14} height={14} aria-hidden="true" />
            {pluriel(m.pieces.length, "pièce")} jointe{m.pieces.length > 1 ? "s" : ""}
          </div>
          <ul className="dal-ml-vignettes" aria-label="Pièces jointes">
            {m.pieces.map((p, i) => (
              <Vignette key={`${p.nom}-${i}`} piece={p} i={i} />
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}


/* ——— le composeur : une réponse dans le fil (à qui elle part : planReponse de l'écran Mail) ——— */
function Composeur({ fil, compte, envoiAccorde, envoye }: { fil: FilLu; compte: string; envoiAccorde: boolean; envoye: () => void }) {
  const [texte, setTexte] = useState("");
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
      dire("Réponse envoyée");
      setTexte("");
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
    <form
      className="teo-cmp"
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <div className="teo-cmp-tete">
        <Reply width={14} height={14} aria-hidden="true" />
        Répondre à {plan?.a.join(", ") || "—"}
        {plan?.cc.length ? ` · copie ${plan.cc.join(", ")}` : ""} · {plan?.objet ?? fil.sujet}
      </div>
      <textarea value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Votre réponse" aria-label="Votre réponse" />
      <div className="teo-cmp-pied">
        <span className="teo-cmp-aide" data-teinte={erreur ? "rouge" : undefined}>
          {erreur ?? (envoiAccorde ? "Part de votre adresse, dans ce fil, quand vous cliquez sur Envoyer." : "Pour répondre d'ici, Google doit vous demander votre accord pour l'envoi.")}
        </span>
        {plan?.plusieurs ? (
          <label className="teo-cmp-aide">
            <input type="checkbox" checked={aTous} onChange={(e) => setATous(e.target.checked)} /> Répondre à tous
          </label>
        ) : null}
        <span className="teo-pousse" />
        {!envoiAccorde ? (
          <button type="button" className="teo-bouton" onClick={() => void tenter(() => relier(compte))}>
            <Link2 width={14} height={14} aria-hidden="true" /> Autoriser l&apos;envoi
          </button>
        ) : null}
        <a className="teo-bouton" href={`mailto:${(plan?.a ?? []).join(",")}?subject=${encodeURIComponent(plan?.objet ?? fil.sujet)}&body=${encodeURIComponent(texte)}`}>
          <ExternalLink width={14} height={14} aria-hidden="true" /> Ouvrir dans votre messagerie
        </a>
        <button type="button" className="teo-bouton teo-bouton--plein" disabled={!texte.trim() || envoi || !envoiAccorde || !plan?.a.length} onClick={() => void partir()}>
          {envoi ? <Loader2 width={14} height={14} className="animate-spin" aria-hidden="true" /> : <Send width={14} height={14} aria-hidden="true" />}
          Envoyer
        </button>
      </div>
    </form>
  );
}

/* ——— « Nouveau mail » : la carte des Mails de DALIRO. `depart` : le brouillon d'une relance ou le mail de suivi d'un
   compte rendu, à relire. Rien ne part sans le clic sur « Envoyer ». ——— */
function Redaction({ depart, fini }: { depart: { titre?: string; a?: string; objet?: string; texte?: string } | null; fini: (parti: Parti | null) => void }) {
  const [envoi, setEnvoi] = useState({ a: depart?.a || "", cc: "", objet: depart?.objet || "", corps: depart?.texte || "" });
  const [enCours, setEnCours] = useState(false);
  const majEnvoi = (m: Partial<typeof envoi>) => setEnvoi((x) => ({ ...x, ...m }));
  const adresseFausse = envoi.a.split(/[,;]/).some((x) => x.trim() && !adresseValide(/<([^>]+)>/.exec(x)?.[1] ?? x));
  const titre = depart ? depart.titre || "Relance à relire" : "Nouveau message";
  const envoyer = async () => {
    if (enCours || !envoi.a.trim() || !envoi.objet.trim() || !envoi.corps.trim()) return;
    setEnCours(true);
    try {
      const parti = await envoyerMessage({ a: envoi.a, cc: envoi.cc, objet: envoi.objet, texte: envoi.corps });
      dire("Message envoyé");
      fini(parti ?? true);
    } catch (e) {
      dire(`Le message n'est pas parti : ${e instanceof Error ? e.message : String(e)}`, { erreur: true });
    } finally {
      setEnCours(false);
    }
  };
  return (
    <CarteCentrale
      ouverte
      fermer={() => fini(null)}
      libelle={titre}
      sur="MAIL · Nouveau mail"
      statut={<>Brouillon</>}
      gauche={<Feuille titre="MAIL" sous={titre} texte={envoi.corps.trim() || "Le texte du mail."} />}
      titre={titre}
      notes={<Note teinte="gris">Il part de votre adresse, en texte seul, sans pièce jointe, quand vous cliquez sur Envoyer.</Note>}
      actions={
        <>
          <button type="button" className="v2-btn v2-btn--primaire" disabled={enCours || !envoi.a.trim() || !envoi.objet.trim() || !envoi.corps.trim()} onClick={() => void envoyer()}>
            <Send width={14} height={14} aria-hidden="true" /> {enCours ? "Envoi…" : "Envoyer"}
          </button>
          {envoi.a.trim() && !adresseFausse ? (
            <a className="v2-btn v2-btn--fantome" href={`mailto:${envoi.a.trim()}?subject=${encodeURIComponent(envoi.objet)}&body=${encodeURIComponent(envoi.corps)}`}>
              <ExternalLink width={14} height={14} aria-hidden="true" /> Ouvrir dans votre messagerie
            </a>
          ) : null}
          <button type="button" className="v2-btn v2-btn--fantome" onClick={() => fini(null)}>
            <X width={14} height={14} aria-hidden="true" /> Annuler
          </button>
        </>
      }
    >
      <div className="dal-ml-form">
        <label className="v2-libelle">
          À
          <span className="v2-champ">
            <input type="email" inputMode="email" autoComplete="email" autoFocus value={envoi.a} onChange={(e) => majEnvoi({ a: e.target.value })} placeholder="adresse@exemple.fr, séparées par des virgules" aria-invalid={adresseFausse || undefined} aria-describedby="dal-ml-a-aide" />
          </span>
          {adresseFausse ? (
            <span id="dal-ml-a-aide" className="v2-aide v2-aide--erreur">
              Cette adresse ne ressemble pas à une adresse mail : vérifiez-la (nom@domaine.fr).
            </span>
          ) : null}
        </label>
        <label className="v2-libelle">
          Copie
          <span className="v2-champ">
            <input type="email" value={envoi.cc} onChange={(e) => majEnvoi({ cc: e.target.value })} placeholder="Aucune" />
          </span>
        </label>
        <label className="v2-libelle">
          Objet
          <span className="v2-champ">
            <input value={envoi.objet} onChange={(e) => majEnvoi({ objet: e.target.value })} />
          </span>
        </label>
        <label className="v2-libelle">
          Message
          <span className="v2-champ dal-ml-zone">
            <textarea rows={12} value={envoi.corps} onChange={(e) => majEnvoi({ corps: e.target.value })} />
          </span>
        </label>
      </div>
    </CarteCentrale>
  );
}

/* ce que la page dit tant que la boîte n'est pas lisible (les états de l'écran Mail) */
function seuil(lien: LienGoogle): { texte: string; bouton: string | null } | null {
  if (!lien.connu) return null;
  if (!lien.disponible) return { texte: "La boîte mail se lit dans l'app installée sur le Mac.", bouton: null };
  if (!lien.configure) return { texte: "Cette version de l'app n'est pas encore déclarée chez Google : la boîte mail n'est pas lisible pour l'instant.", bouton: null };
  if (!lien.relie) return { texte: "Reliez votre compte Google pour lire votre boîte mail ici et y répondre. L'app ne peut ni supprimer un message, ni le marquer comme lu.", bouton: "Relier Google" };
  return { texte: "L'accès à la boîte mail n'a pas été accordé sur la page de Google. Reliez de nouveau le compte en cochant la lecture de Gmail.", bouton: "Relier de nouveau" };
}

export default function MailsEquipe({ route }: { route: RouteMail }) {
  const etat: Etat = useEtat();
  const depot: Depot = useDepot()!;
  const lien: LienGoogle = useGoogle();
  const actif = !!(lien.relie && lien.mail);
  const compte = etat.compte?.email ?? "";
  const params = new URLSearchParams(location.hash.split("?")[1] ?? "");
  const boite: Boite = route.boite;
  const recherche = (params.get("q") ?? "").trim();
  const [saisie, setSaisie] = useState(recherche);
  const [lues, setLues] = useState<Record<string, { liste?: ListeGoogle; erreur?: string }>>({});
  const [travail, setTravail] = useState(false);
  const [redaction, setRedaction] = useState(false);
  /* une relance ouverte depuis l'accueil (mail?relance=…) ou le mail de suivi d'un compte rendu (mail?cr=…) : leur brouillon, à relire */
  const relance = route.relance ? etat.relances.find((r) => r.id === route.relance && r.statut === "a_valider") : null;
  const suivi = route.cr ? etat.comptesRendus.find((x) => x.id === route.cr && !x.mail_envoye_le) : null;
  /* le compte rendu d'audit et le plan, validés (mail?syn=…, depuis la synthèse d'un audit) : le texte client, sans la carte interne */
  const syn = route.syn ? etat.syntheses.find((x) => x.id === route.syn && x.validee_le && x.document) : null;
  /* le mail d'après la visio de lancement (mail?lan=<client>, depuis « À recevoir » des Pièces) : planning, documents, confidentialité */
  const lan = route.lan ? etat.clients.find((c) => c.id === route.lan) : null;
  /* le mail de mandat (mail?man=<client>, depuis « À recevoir » des Pièces, le jour de la signature) : le message que le dirigeant transfère à son informatique et à son intégrateur */
  const man = route.man ? etat.clients.find((c) => c.id === route.man) : null;
  /* le récapitulatif de la restitution (mail?rst=<client>, depuis la salle de la réunion) : le plan arrêté, un mot pour ses équipes */
  const rst = route.rst ? etat.clients.find((c) => c.id === route.rst) : null;
  const ficheRst = rst ? (ficheRestitution as (audits: LigneAudit[], clientId: string) => LigneAudit | null)(etat.audits, rst.id) : null;
  /* la mise en place (mail?mep=<id>&doc=semaine, ou doc=pv&lot=<n>, depuis la fiche du client) : le point de la semaine, le PV d'un lot */
  const mepLigne = route.mep ? (etat.mises || []).find((m) => m.id === route.mep && !m.supprime_le) : null;
  const mepClient = mepLigne ? etat.clients.find((c) => c.id === mepLigne.client_id) : null;
  const mepDoc: "semaine" | "pv" | null = mepLigne && mepClient ? (route.doc === "semaine" ? "semaine" : route.doc === "pv" && route.lot ? "pv" : null) : null;
  /* la formation (mail?fo=<id>&doc=planning, depuis la fiche du client) : le planning des séances, facultatif */
  const foLigne = route.fo ? (etat.formations || []).find((f) => f.id === route.fo && !f.supprime_le) : null;
  const foClient = foLigne ? etat.clients.find((c) => c.id === foLigne.client_id) : null;
  const foDoc: "planning" | null = foLigne && foClient && route.doc === "planning" ? "planning" : null;
  /* le démarrage (mail?dem=<id>&doc=veille, ou doc=fin, depuis la fiche du client) : le mail de la veille à son équipe, le bilan de fin */
  const demLigne = route.dem ? (etat.demarrages || []).find((d) => d.id === route.dem && !d.supprime_le) : null;
  const demClient = demLigne ? etat.clients.find((c) => c.id === demLigne.client_id) : null;
  const demDoc: "veille" | "fin" | null = demLigne && demClient ? (route.doc === "veille" ? "veille" : route.doc === "fin" ? "fin" : null) : null;
  /* le suivi mensuel (mail?sm=<id>&doc=mois, ou doc=trimestre, &mois=AAAA-MM, depuis la fiche du client) : le point du mois, le bilan du trimestre */
  const smLigne = route.sm ? (etat.suivis || []).find((x) => x.id === route.sm && !x.supprime_le) : null;
  const smClient = smLigne ? etat.clients.find((c) => c.id === smLigne.client_id) : null;
  const smDoc: "mois" | "trimestre" | null = smLigne && smClient ? (route.doc === "trimestre" ? "trimestre" : route.doc === "mois" ? "mois" : null) : null;
  const smDossier = smDoc ? { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], demarrages: etat.demarrages || [], suivis: etat.suivis || [] } : null;
  /* le rappel d'un rendez-vous (mail?rappel=<rdv>, depuis l'Agenda, 07/12/2026) : la date, l'heure, le lieu ou la visio */
  const rappelRdv = route.rappel ? etat.rdv.find((r) => r.id === route.rappel && !r.annule_le && !r.supprime_le && r.client_id) : null;
  const rappelClient = rappelRdv ? etat.clients.find((c) => c.id === rappelRdv.client_id) : null;
  const smMois: string | null = smDoc ? (leMoisDuMail as (e: unknown, mois: string | null) => string)((etatSuiviMensuel as EtatDe)(smClient, smDossier), route.mois) : null;
  const depart = useMemo(() => {
    if (relance) return brouillonDeRelance(relance, etat.clients.find((c) => c.id === relance.client_id));
    if (rappelRdv && rappelClient) {
      const mail = (mailRappel as Ecrit<{ rdv: LigneRdv }>)({ rdv: rappelRdv, client: rappelClient, signataire: etat.membre?.nom });
      return { titre: "Rappel du rendez-vous à relire", a: rappelClient.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (rst && ficheRst) {
      const mail = (mailRecapitulatif as Ecrit<{ synthese: unknown; fiche: LigneAudit }>)({ client: rst, synthese: lireSynthese(syntheseDuClient(etat.syntheses, rst.id)), fiche: ficheRst, signataire: etat.membre?.nom });
      return { titre: "Récapitulatif de restitution à relire", a: rst.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (mepDoc) {
      const e = (etatMiseEnPlace as EtatDe)(mepClient, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [] });
      const mail =
        mepDoc === "pv"
          ? (mailPV as Ecrit<{ e: unknown; numero: number }>)({ client: mepClient, e, numero: Number(route.lot), signataire: etat.membre?.nom })
          : (mailPointSemaine as Ecrit<{ e: unknown; maintenant: Date }>)({ client: mepClient, e, signataire: etat.membre?.nom, maintenant: new Date() });
      return { titre: mepDoc === "pv" ? `PV de recette du lot ${route.lot} à relire` : "Point de la semaine à relire", a: mepClient!.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (foDoc) {
      const e = (etatFormation as EtatDe)(foClient, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], formations: etat.formations || [], fichesPoste: etat.fichesPoste || [] });
      const mail = (mailPlanning as Ecrit<{ e: unknown }>)({ client: foClient, e, signataire: etat.membre?.nom });
      return { titre: "Planning de la formation à relire", a: foClient!.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (demDoc) {
      const e = (etatDemarrage as EtatDe)(demClient, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], demarrages: etat.demarrages || [], formations: etat.formations || [] });
      const mail = ((demDoc === "fin" ? mailFin : mailVeille) as Ecrit<{ e: unknown }>)({ client: demClient, e, signataire: etat.membre?.nom });
      /* la veille part à toute son équipe : l'adresse de la fiche, puis celles de l'équipe, tapées dans Mail */
      return { titre: demDoc === "fin" ? "Bilan de fin d'accompagnement à relire" : "Mail de la veille à relire, pour toute son équipe", a: demClient!.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (smDoc && smMois) {
      const e = (etatPourLeMois as (client: LigneClient | null | undefined, dossier: Dossier | null, mois: string) => unknown)(smClient, smDossier, smMois);
      const mail = ((smDoc === "trimestre" ? mailBilanTrimestre : mailPointDuMois) as Ecrit<{ e: unknown }>)({ client: smClient, e, signataire: etat.membre?.nom });
      return { titre: smDoc === "trimestre" ? "Bilan du trimestre à relire" : "Point du mois à relire", a: smClient!.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (man) {
      const mail = (mailMandat as Ecrit<{ mission: unknown }>)({ client: man, mission: missionDuClient(etat.missions, man.id), signataire: etat.membre?.nom });
      return { titre: "Mail de mandat à relire", a: man.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (lan) {
      const mail = (mailLancement as Ecrit<{ mission: unknown; attendus: unknown }>)({ client: lan, mission: missionDuClient(etat.missions, lan.id), attendus: attendusDuClient(etat.attendus, lan.id), signataire: etat.membre?.nom });
      return { titre: "Mail de lancement à relire", a: lan.email || "", objet: mail.objet, texte: mail.texte };
    }
    if (syn) {
      const fiche = etat.clients.find((c) => c.id === syn.client_id);
      return { titre: "Compte rendu d'audit à relire", a: fiche?.email || "", objet: `Compte rendu d'audit et plan de mise en place — ${fiche?.nom ?? ""}`.trim(), texte: sansGras(texteClientDocument(syn.document)) };
    }
    if (!suivi) return null;
    const mail = mailDuCompteRendu(suivi.contenu);
    const fiche = etat.clients.find((c) => c.id === suivi.client_id);
    return mail ? { titre: "Mail de suivi à relire", a: fiche?.email || "", objet: mail.objet, texte: mail.texte } : null;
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
    return `${CHEMIN}${fil ? `/${fil}` : ""}${qs ? `?${qs}` : ""}`;
  };
  const aller = (href: string) => naviguer(href);
  const lienId = (x: string | null) => adresse(() => {}, x);
  const statut = (STATUTS.find((s) => s.cle === params.get("statut"))?.cle ?? null) as Statut | null;
  const tri = (TRIS.find((t) => t.cle === params.get("tri"))?.cle ?? "recent") as Tri;
  const groupe: Groupe = params.get("grouper") === "statut" ? "statut" : "liste";
  const id: string | null = route.fil;

  const base: FilGoogle[] = liste?.fils ?? [];
  const nomDe = (f: FilGoogle) => (boite === "envoyes" ? `À : ${f.a.map((p) => p.nom).join(", ") || "—"}` : f.de.nom || f.de.email || "Expéditeur inconnu");
  const visibles = base.filter((f) => !statut || statutDe(f) === statut);
  const tries = [...visibles].sort((x, y) => (tri === "expediteur" ? nomDe(x).localeCompare(nomDe(y), "fr") : tri === "ancien" ? (x.date ?? "").localeCompare(y.date ?? "") : (y.date ?? "").localeCompare(x.date ?? "")));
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
      .then((fil) => courant && setLu({ id, fil }))
      .catch((e: Error) => courant && setLu({ id, erreur: e.message }));
    return () => {
      courant = false;
    };
  }, [id, actif, relu]);
  const ouvert = lu && lu.id === id ? lu : null;
  const resume = id ? (base.find((f) => f.id === id) ?? ouvert?.fil ?? null) : null;
  const rang = resume ? tries.findIndex((f) => f.id === resume.id) : -1;
  const lienGmail = ouvert?.fil ? (lien.compte ? ouvert.fil.lien.replace("/u/0/", `/u/${encodeURIComponent(lien.compte)}/`) : ouvert.fil.lien) : null;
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
      if (relance) void tenter(() => depot.faireRelance(relance.id), "Relance faite : notée dans le suivi de la fiche");
      /* le mail de lancement est parti : une ligne dans le suivi de la fiche, avec son objet */
      /* le rappel est parti : une ligne dans le suivi de la fiche */
      if (rappelRdv && rappelClient && !redaction) void tenter(() => depot.ajouterSuivi(rappelClient.id, { type: "note", contenu: `Rappel du rendez-vous envoyé : ${parti.objet || rappelRdv.titre}` }), "Rappel parti : noté dans le suivi de la fiche");
      if (man && !redaction) void tenter(() => depot.ajouterSuivi(man.id, { type: "note", contenu: `Mail de mandat envoyé : ${parti.objet || "le message pour son informatique et son intégrateur"}` }), "Mail de mandat parti : noté dans le suivi de la fiche");
      if (lan && !redaction) void tenter(() => depot.ajouterSuivi(lan.id, { type: "note", contenu: `Mail de lancement envoyé : ${parti.objet || "planning et documents à préparer"}` }), "Mail de lancement parti : noté dans le suivi de la fiche");
      /* le récapitulatif est parti : la fiche de la restitution le note (on attend sa confirmation), et le suivi aussi */
      if (rst && ficheRst && !redaction) {
        const actuelle = etat.audits.find((a) => a.id === ficheRst.id) || ficheRst;
        void tenter(async () => {
          await depot.noterAudit(actuelle.id, { ...(actuelle.reponses || {}), [CLE_RST.recap]: { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || "" } });
          await depot.ajouterSuivi(rst.id, { type: "note", contenu: `Récapitulatif de restitution envoyé : ${parti.objet || "le plan arrêté ensemble"}` });
        }, "Récapitulatif parti : noté dans la restitution et le suivi");
      }
      /* le point de la semaine ou le PV est parti : la mise en place le note (la semaine, ou l'envoi du PV du lot), et le suivi aussi */
      if (mepDoc && mepLigne && mepClient && !redaction) {
        const actuelle = (etat.mises || []).find((m) => m.id === mepLigne.id) || mepLigne;
        const le = new Date().toISOString();
        const par = etat.membre?.nom || null;
        void tenter(async () => {
          if (mepDoc === "semaine") {
            const semaine = (lundi as () => string)();
            await depot.modifierMiseEnPlace(actuelle.id, { points: [...(actuelle.points || []).filter((p) => p.semaine !== semaine), { semaine, envoye_le: le, par, objet: parti.objet || "" }] });
          } else {
            const n = String(route.lot);
            const pv: Record<string, Record<string, unknown>> = actuelle.pv || {};
            await depot.modifierMiseEnPlace(actuelle.id, { pv: { ...pv, [n]: { ...(pv[n] || {}), envoye_le: le, envoye_par: par, objet: parti.objet || "" } } });
          }
          await depot.ajouterSuivi(mepClient.id, { type: "note", contenu: `${mepDoc === "pv" ? `PV de recette du lot ${route.lot} envoyé` : "Point de la semaine envoyé"} : ${parti.objet || ""}` });
        }, mepDoc === "pv" ? "PV parti : noté dans la recette et le suivi" : "Point de la semaine parti : noté dans la mise en place et le suivi");
      }
      /* le planning de la formation est parti : la formation note l'envoi (planning), et le suivi aussi */
      if (foDoc && foLigne && foClient && !redaction) {
        const actuelle = (etat.formations || []).find((f) => f.id === foLigne.id) || foLigne;
        void tenter(async () => {
          await depot.modifierFormation(actuelle.id, { planning: { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || "" } });
          await depot.ajouterSuivi(foClient.id, { type: "note", contenu: `Planning de la formation envoyé : ${parti.objet || ""}` });
        }, "Planning parti : noté dans la formation et le suivi");
      }
      /* le mail de la veille ou le bilan de fin est parti : le démarrage note l'envoi (mails.veille ou mails.fin), et le suivi aussi */
      if (demDoc && demLigne && demClient && !redaction) {
        const actuelle = (etat.demarrages || []).find((d) => d.id === demLigne.id) || demLigne;
        void tenter(async () => {
          await depot.modifierDemarrage(actuelle.id, { mails: { ...(actuelle.mails || {}), [demDoc]: { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || "" } } });
          await depot.ajouterSuivi(demClient.id, { type: "note", contenu: `${demDoc === "fin" ? "Bilan de fin d'accompagnement envoyé" : "Mail de la veille envoyé"} : ${parti.objet || ""}` });
        }, demDoc === "fin" ? "Bilan parti : noté dans le démarrage et le suivi" : "Mail de la veille parti : noté dans le démarrage et le suivi");
      }
      /* le point du mois ou le bilan du trimestre est parti : le suivi mensuel note l'envoi dans le mois, et le suivi aussi */
      if (smDoc && smLigne && smClient && smMois && !redaction) {
        const actuelle = (etat.suivis || []).find((x) => x.id === smLigne.id) || smLigne;
        const envoi = { envoye_le: new Date().toISOString(), par: etat.membre?.nom || null, objet: parti.objet || "", doc: smDoc };
        const mois: MoisSuivi[] = Array.isArray(actuelle.mois) ? actuelle.mois : [];
        const suite = mois.some((x) => x.mois === smMois)
          ? mois.map((x) => (x.mois === smMois ? { ...x, ...envoi } : x))
          : [...mois, { mois: smMois, ...envoi }].sort((a, b) => String(a.mois).localeCompare(String(b.mois)));
        void tenter(async () => {
          await depot.modifierSuiviMensuel(actuelle.id, { mois: suite });
          await depot.ajouterSuivi(smClient.id, { type: "note", contenu: `${smDoc === "trimestre" ? "Bilan du trimestre envoyé" : "Point du mois envoyé"} : ${parti.objet || ""}` });
        }, smDoc === "trimestre" ? "Bilan du trimestre parti : noté dans le suivi mensuel et le suivi" : "Point du mois parti : noté dans le suivi mensuel et le suivi");
      }
    }
    if (brouillonDuSuivi) {
      /* le mail de suivi est parti : le compte rendu garde le texte tel qu'il est parti, sa date, son auteur et son fil */
      if (parti) {
        await tenter(() => depot.marquerMailEnvoye(suivi!.id, { objet: parti.objet, a: ([] as string[]).concat(parti.a || []).join(", "), texte: parti.texte, via: "app", fil: parti.fil }), "Mail de suivi parti : gardé dans le compte rendu");
      }
      allerApp(`clients/${suivi!.client_id}?onglet=compte-rendu&cr=${suivi!.id}`);
      return;
    }
    if (parti?.fil) allerApp(`mail/${parti.fil}?boite=envoyes`);
    else if (route.relance || route.rappel || route.cr || route.lan || route.man || route.rst || route.mep || route.fo || route.dem || route.sm) allerApp(`mail?boite=${boite}`);
  };

  /* ——— les lignes ——— */
  const fil = (f: FilGoogle): Fil => {
    const s = infoStatut(statutDe(f));
    const nom = nomDe(f);
    const qui = boite === "envoyes" ? (f.a[0] ?? { nom: "—", email: "" }) : f.de;
    return {
      id: f.id,
      href: lienId(f.id),
      etat: s.icone,
      etatTeinte: s.teinte,
      avatar: { lettre: initialesDe(qui.nom || qui.email || "?"), couleur: couleurDe(qui.email || nom), titre: nom },
      client: nom,
      contact: boite !== "envoyes" && f.de.nom && f.de.email && f.de.nom !== f.de.email ? f.de.email : null,
      badge: f.nombre > 1 ? { texte: pluriel(f.nombre, "message") } : null,
      ref: "",
      titre: f.sujet,
      apercu: f.extrait || null,
      priorite: 0,
      etiquettes: null,
      heure: { texte: relatif(f.date, maintenant), iso: f.date ?? undefined, icone: "bulle" },
      qui: null,
    };
  };
  const description = lien.compte ? `Boîte : ${lien.compte} · Gmail` : "Gmail";
  const droite = (
    <>
      {lien.compte ? (
        <button type="button" className="pf-lien" onClick={() => copier(lien.compte!, "Adresse copiée")}>
          <Copy aria-hidden="true" /> Copier l&apos;adresse
        </button>
      ) : null}
      {liste?.suite ? (
        <button type="button" className="pf-lien" disabled={travail} onClick={() => void lire({ suite: true })}>
          <ChevronDown aria-hidden="true" /> Conversations plus anciennes
        </button>
      ) : null}
    </>
  );
  const sections: SectionFils[] =
    groupe === "statut"
      ? STATUTS.map((s, i) => ({ cle: s.cle, titre: s.libelle, icone: s.icone, description: s.sous, droite: i === 0 ? droite : undefined, fils: tries.filter((f) => statutDe(f) === s.cle).map(fil) }))
      : [{ cle: "tous", titre: BOITES[boite].nom, description, droite, fils: tries.map(fil) }];
  const filtresPoses: FiltrePose[] = [
    ...(statut ? [{ cle: "statut", libelle: infoStatut(statut).libelle, icone: infoStatut(statut).icone, href: adresse((p) => p.delete("statut")) }] : []),
    ...(recherche ? [{ cle: "q", libelle: `« ${recherche} »`, href: adresse((p) => p.delete("q")) }] : []),
  ];
  const sansBoite = !actif ? seuil(lien) : null;
  const note = sansBoite ? (
    <span className="teo-note" style={{ margin: 0 }}>
      <IconeMail width={16} height={16} aria-hidden="true" />
      <span>
        <b>La boîte mail n&apos;est pas lisible.</b> {sansBoite.texte}
      </span>
    </span>
  ) : erreur ? (
    <span className="teo-note" data-teinte="rouge" style={{ margin: 0 }}>
      <IconeMail width={16} height={16} aria-hidden="true" />
      <span>
        <b>Gmail n&apos;a pas répondu.</b> {erreur}
      </span>
    </span>
  ) : undefined;

  return (
    <ListeFils
      titre="Mails"
      icone={<IconeMail width={18} height={18} aria-hidden="true" />}
      note={note}
      actions={
        actif ? (
          <>
            <BoutonPlain icone={<RotateCcw />} onClick={() => void lire({ force: true })}>
              {travail ? "Lecture…" : "Relire la boîte"}
            </BoutonPlain>
            <MenuPlain icone={<IconeFiltres />} libelle="Filtres" raccourci="F" n={filtresPoses.length || undefined}>
              {(fermer) => (
                <>
                  <div className="pf-menu-groupe">
                    <input
                      className="pf-menu-champ"
                      autoFocus
                      placeholder="Chercher dans la boîte, puis Entrée"
                      aria-label="Chercher un mail"
                      value={saisie}
                      onChange={(e) => setSaisie(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key !== "Enter") return;
                        fermer();
                        aller(adresse((p) => (saisie.trim() ? p.set("q", saisie.trim()) : p.delete("q")), null));
                      }}
                    />
                  </div>
                  <div className="pf-menu-groupe" role="group" aria-label="Statut">
                    <p className="pf-menu-titre">Statut</p>
                    {STATUTS.map((s) => (
                      <OptionPlain
                        key={s.cle}
                        icone={s.icone}
                        n={compteurs[s.cle]}
                        actif={statut === s.cle}
                        onClick={() => {
                          fermer();
                          aller(adresse((p) => (statut === s.cle ? p.delete("statut") : p.set("statut", s.cle))));
                        }}
                      >
                        {s.libelle}
                      </OptionPlain>
                    ))}
                  </div>
                </>
              )}
            </MenuPlain>
            <MenuPlain icone={<IconeAffichage />} libelle="Affichage" raccourci="V" large>
              {() => (
                <div className="pf-menu-corps">
                  <div className="pf-segment" role="group" aria-label="Regroupement">
                    <button type="button" aria-pressed={groupe === "liste"} onClick={() => aller(adresse((p) => p.delete("grouper")))}>
                      Liste
                    </button>
                    <button type="button" aria-pressed={groupe === "statut"} onClick={() => aller(adresse((p) => p.set("grouper", "statut")))}>
                      Par statut
                    </button>
                  </div>
                  <p className="pf-etiquette">Trier par</p>
                  <ChampPlain<Tri> libelle="Trier par" valeur={tri} options={TRIS} onChange={(v) => aller(adresse((p) => (v === "recent" ? p.delete("tri") : p.set("tri", v))))} />
                </div>
              )}
            </MenuPlain>
            <BoutonPlain icone={<PenLine />} onClick={() => (lien.envoi ? setRedaction(true) : dire("L'envoi n'est pas encore autorisé : ouvrez une conversation et cliquez sur « Autoriser l'envoi ».", { erreur: true }))}>
              Nouveau message
            </BoutonPlain>
          </>
        ) : undefined
      }
      onglets={
        actif
          ? (Object.keys(BOITES) as Boite[]).map((b) => ({
              cle: b,
              libelle: BOITES[b].nom,
              icone: ICONES_BOITE[b].icone,
              teinte: ICONES_BOITE[b].teinte,
              href: adresse((p) => {
                if (b === "recus") p.delete("boite");
                else p.set("boite", b);
                p.delete("statut");
              }, null),
            }))
          : []
      }
      ongletActif={boite}
      filtresPoses={filtresPoses}
      sections={sections}
      idOuvert={ecrit ? null : id}
      chargement={!lien.connu || (actif && !erreur && !liste)}
      vide={
        sansBoite
          ? {
              titre: "Aucun mail",
              texte: "La boîte apparaît ici dès qu'elle est lisible (note en tête de page).",
              geste: sansBoite.bouton ? (
                <button type="button" className="pf-lien" onClick={() => void tenter(() => relier(compte))}>
                  <Link2 aria-hidden="true" /> {sansBoite.bouton}
                </button>
              ) : undefined,
            }
          : recherche || statut
            ? { titre: "Aucun mail ne correspond", texte: "Essayez un autre mot ou retirez le filtre." }
            : { titre: "Aucun mail", texte: erreur ? "La boîte n'a pas pu être lue (note en tête de page)." : "Aucune conversation ici." }
      }
    >
      <CarteCentrale
        ouverte={id !== null && !ecrit && actif}
        fermer={() => aller(lienId(null))}
        classe="dal-ml-carte"
        libelle={resume ? `Mail ${resume.sujet}` : "Mail introuvable"}
        sur={fiche ? `MAIL · ${fiche.nom}` : boite === "envoyes" ? "MAIL · Mail envoyé" : "MAIL · Mail reçu"}
        statut={resume ? <>{LIB_STATUT[statutDe(resume)]}</> : undefined}
        nav={
          resume && rang >= 0
            ? {
                position: rang + 1,
                total: tries.length,
                precedente: rang > 0 ? () => aller(lienId(tries[rang - 1].id)) : undefined,
                suivante: rang < tries.length - 1 ? () => aller(lienId(tries[rang + 1].id)) : undefined,
              }
            : null
        }
        titre={resume ? resume.sujet : ouvert?.erreur ? "Mail introuvable" : "Lecture…"}
        actions={
          resume ? (
            <>
              {lienGmail ? (
                <a className="v2-btn v2-btn--fantome" href={lienGmail} target="_blank" rel="noreferrer">
                  <ExternalLink width={14} height={14} aria-hidden="true" /> Ouvrir dans Gmail
                </a>
              ) : null}
              <span className="v2 pf-plus">
                <span className="lin">
                  <MenuActions
                    rond
                    titre="Plus d'actions"
                    options={
                      [
                        ...(resume.de?.email ? [{ cle: "exp", libelle: "Copier l'adresse de l'expéditeur", meta: resume.de.email, icone: <Copy width={16} height={16} />, action: () => copier(resume.de.email, "Adresse copiée") }] : []),
                        { cle: "copier", libelle: "Copier le mail", icone: <Copy width={16} height={16} />, action: () => copier(`De : ${resume.de?.nom ?? ""} <${resume.de?.email ?? ""}>\nObjet : ${resume.sujet}\n\n${(ouvert?.fil?.messages ?? []).map((m) => m.texte).join("\n\n———\n\n") || resume.extrait || ""}`, "Mail copié") },
                        ...(fiche ? [{ cle: "fiche", libelle: "Ouvrir la fiche client", meta: fiche.nom, icone: <UserPlus width={16} height={16} />, href: `/clients/${fiche.id}` }] : []),
                      ] satisfies Option[]
                    }
                  />
                </span>
              </span>
            </>
          ) : undefined
        }
      >
        {ouvert?.fil ? (
          <>
            <div className="dal-ml-meta" aria-label="Le mail en bref">
              <Badge teinte={statutDe(ouvert.fil) === "nouveau" ? "bleu" : "gris"} title={infoStatut(statutDe(ouvert.fil)).sous}>
                {LIB_STATUT[statutDe(ouvert.fil)]}
              </Badge>
              <Badge>{pluriel(ouvert.fil.messages.length, "message")}</Badge>
              {pieces ? <Badge>{pluriel(pieces, "pièce jointe")}</Badge> : null}
            </div>
            <div className="dal-ml-fil">
              {ouvert.fil.messages.map((m) => (
                <Message key={m.id} m={versMessageTeo(m)} moi={lien.compte || null} />
              ))}
            </div>
            <Composeur key={ouvert.fil.id} fil={ouvert.fil} compte={lien.compte ?? ""} envoiAccorde={!!lien.envoi} envoye={() => setRelu((n) => n + 1)} />
          </>
        ) : ouvert?.erreur ? (
          <p className="v2-det-vide">{ouvert.erreur}</p>
        ) : (
          <p className="v2-det-vide">
            <Loader2 width={14} height={14} className="animate-spin" aria-hidden="true" /> Lecture du fil dans Gmail…
          </p>
        )}
      </CarteCentrale>
      {ecrit ? <Redaction key={depart && !redaction ? (relance || rappelRdv || man || lan || rst || mepLigne || foLigne || demLigne || smLigne || suivi || syn)!.id : "neuf"} depart={!redaction ? depart : null} fini={(parti) => void finiRedaction(parti)} /> : null}
    </ListeFils>
  );
}
