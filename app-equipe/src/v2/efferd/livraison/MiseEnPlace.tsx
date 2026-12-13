/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* ═════════════════════════════════════════════════════════════════════
   La mise en place chez le client : du plan validé par écrit à « Omega prêt » (06/12/2026, Teo : « go »).

   Ses réglages : le lot 1 visé à 30 jours au plus après « Plan validé », deux semaines à blanc pour les agents, deux
   heures par semaine du référent, sur un créneau fixe. Le feu vert d'un lot se donne sur des critères, pas sur une date.

   Cinq vues, chacune sur une page d'espace2 déjà reprise dans l'app (rien de dessiné à la main) :
     Le tableau          Daliro › fiche d'un chantier, onglet Lots (LotsProjets.tsx, ./dal-ini.css) : un lot par ligne,
                         sa santé, son référent, son échéance, ses critères et son avancement (la courbe de Linear). Un
                         clic ouvre la carte au milieu (../lin/CarteCentrale.tsx) : le créneau, les séances, les critères
                         du feu vert dans la jauge et le fil des approbations d'« À valider » (DetailDemande.tsx).
                         Dessous, ce qu'on attend de lui (« À faire » de Daliro, ./dal-mes.css).
     La reprise          « À faire » de Daliro : un groupe par état, une ligne par donnée ; la carte au milieu porte les
                         essais, ses totaux contre ceux d'Omega, et la validation par son responsable.
     Les agents à blanc  l'onglet Lots, une ligne par agent (jours à blanc, taux d'accord, seuil) ; la carte porte les
                         types de cas, accords contre écarts.
     La recette          « À valider » d'espace2 (Validations.tsx) : la file des scénarios à gauche, une carte par lot ;
                         à droite le scénario comme le circuit d'approbation (ses étapes, ce qu'il doit voir, réussi,
                         réserve ou échec), puis les procès-verbaux rangés comme les délégations, qui s'ouvrent dans Mail.
     La semaine          l'encart d'envoi pour le point de la semaine, puis le journal dans « À faire » (risques,
                         actions, problèmes, décisions, demandes en plus chiffrées par Teo).

   Tout s'écrit dans la ligne du client de equipe_mises_en_place (base/023), 0,7 s après la dernière frappe. Le calcul
   est dans src/lib/mise-en-place.js. Les gestes sont ceux de l'équipe : Claude prépare (ranger_mise_en_place) mais ne
   note ni un fichier reçu, ni une validation, ni un PV signé, ni un montant, ni le feu vert, et n'envoie rien.
   ═════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight, CircleCheck, CircleDashed, CircleX, FileText } from "lucide-react";
import { naviguer } from "../../lien";
import { CarteCentrale, type NavCarte } from "./pont";
import { Interrupteur, Note } from "./pont";
import { DalIcone, type NomDalIcone } from "./pont";
import { IconeSante, IconeStatut } from "./pont";
import { useDepot, useEtat } from "../../../donnees/depot.js";
import { dire, useInterface } from "../../../coquille/Communs.jsx";
import { cleJour, jourCourt } from "../../../lib/dates.js";
import {
  ETATS_DONNEE,
  ETATS_PARAMETRAGE,
  REGLAGES_MEP,
  RESULTATS_SCENARIO,
  TYPES_JOURNAL,
  dernierEssai,
  essaiJuste,
  etatAgent,
  etatDonnee,
  etatMiseEnPlace,
  etatRecette,
  faitCetteSemaine,
  leJour,
  lundi,
  mailPointSemaine,
  nombre,
  nouvelId,
  preparerMiseEnPlace,
} from "../../../lib/mise-en-place.js";

/* les aides de src/lib/mise-en-place.js sont du JavaScript : leurs résultats se lisent sans type */
const etatM = etatMiseEnPlace as (client: any, d: any, maintenant?: Date) => any;
const agentM = etatAgent as (a: any, maintenant?: Date) => any;
const recetteM = etatRecette as (m: any, n: number) => any;
const mailSemaineM = mailPointSemaine as (o: any) => { objet: string; texte: string };
const faitSemaineM = faitCetteSemaine as (m: any, lots: any[], maintenant?: Date) => string[];
const etatDonneeM = etatDonnee as (d: any) => string;
const nombreM = nombre as (v: any) => number | null;

const le = (v: string | null | undefined) => (v ? jourCourt(v).toLowerCase() : "");
const leJ = leJour as (v: any) => string;
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const tableau = (v: any): any[] => (Array.isArray(v) ? v : []);
const objet = (v: any) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const minuscule = (t: string) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const iso = () => new Date().toISOString();
const euros = (n: number | null) => (n == null ? "" : `${n.toLocaleString("fr-FR")} € HT`);
const ATTENTE = 700;
const NOUVEL_ESSAI = 4000;
const COLONNES = ["lots", "donnees", "agents", "scenarios", "pv", "journal", "points", "facture_electronique", "retour"];
const lienPoste = (client: any, poste: string) => `/clients/${client.id}?onglet=mise-en-place&poste=${poste}&etape=mise-en-place`;

export function MiseEnPlaceEquipe({ client, poste }: { client: any; poste: string | null }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const [occupe, setOccupe] = useState(false);
  const e = etatM(client, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [] });
  const brute = e.mep ? tableau(etat.mises).find((m: any) => m.id === e.mep.id) : null;
  if (!e.validation?.le || !brute) {
    const reunion = `/clients/${client.id}?onglet=restitution&poste=reunion&etape=restitution`;
    const nScenarios = e.lots.reduce((s: number, l: any) => s + tableau(l.problemes).length, 0);
    const preparer = async () => {
      setOccupe(true);
      try {
        await depot.creerMiseEnPlace({ client_id: client.id, ...preparerMiseEnPlace({ synthese: e.synthese, plan: e.lots }) });
        dire("Mise en place préparée : les données à reprendre et les scénarios de recette sont posés");
      } catch (err: any) {
        dire(`La mise en place n'a pas pu être préparée : ${err.message}`, { erreur: true });
      } finally {
        setOccupe(false);
      }
    };
    return (
      <div className="flex flex-col gap-4">
        <div className="cn-card flex min-w-0 flex-col px-4">
          <div className="flex flex-col gap-1 py-2 text-pretty text-muted-foreground text-sm">
            <strong className="font-medium">{!e.validation?.le ? "Le plan n'est pas encore validé par écrit" : "La mise en place n'est pas encore préparée"}</strong>
            <span>
              {!e.validation?.le
                ? "La mise en place commence quand le client a confirmé le plan par écrit, en réponse au récapitulatif de la restitution. "
                : `Plan validé le ${leJ(e.validation.le)}. L'app pose la liste des données à reprendre, ${pluriel(nScenarios, "scénario", "scénarios")} de recette tirés des problèmes du plan et le suivi de chaque lot. Le lot 1 est visé le ${leJ(e.vise)}. `}
              {!e.validation?.le ? (
                <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => naviguer(reunion)}>
                  Ouvrir la réunion de restitution
                </button>
              ) : (
                <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" disabled={occupe || !e.lots.length} onClick={() => void preparer()}>
                  Préparer la mise en place
                </button>
              )}
            </span>
          </div>
        </div>
      </div>
    );
  }
  return <Contenu key={brute.id} client={client} mep={brute} poste={poste} etat={etat} />;
}

/* ═════════ l'enregistrement, comme les notes de la restitution : 0,7 s après la dernière frappe, colonne par colonne ═════════ */
function useMep(mep: any) {
  const depot = useDepot() as any;
  const [ligne, setLigne] = useState<any>(mep);
  const [etat, setEtat] = useState<"repos" | "attente" | "ecrit" | "erreur">("repos");
  const derniere = useRef<any>(mep);
  const enAttente = useRef<Set<string>>(new Set());
  const minuterie = useRef<any>(null);
  const file = useRef<Promise<any>>(Promise.resolve());
  const ecrire = useRef<() => Promise<any>>(() => Promise.resolve());
  useLayoutEffect(() => {
    ecrire.current = () => {
      clearTimeout(minuterie.current);
      minuterie.current = null;
      if (!enAttente.current.size) return file.current;
      const colonnes = [...enAttente.current];
      enAttente.current = new Set();
      const champs = Object.fromEntries(colonnes.map((c) => [c, derniere.current[c]]));
      file.current = file.current.then(async () => {
        try {
          await depot.modifierMiseEnPlace(mep.id, champs);
          if (!enAttente.current.size) setEtat("ecrit");
        } catch {
          colonnes.forEach((c) => enAttente.current.add(c));
          setEtat("erreur");
          clearTimeout(minuterie.current);
          minuterie.current = setTimeout(() => ecrire.current(), NOUVEL_ESSAI);
        }
      });
      return file.current;
    };
  });
  /* la valeur, ou une fonction de la valeur du moment (pour les listes) */
  const changer = (colonne: string, valeur: any, { aussitot = false }: { aussitot?: boolean } = {}) => {
    const suite = typeof valeur === "function" ? valeur(derniere.current[colonne]) : valeur;
    derniere.current = { ...derniere.current, [colonne]: suite };
    setLigne(derniere.current);
    enAttente.current.add(colonne);
    setEtat("attente");
    clearTimeout(minuterie.current);
    if (aussitot) return ecrire.current();
    minuterie.current = setTimeout(() => ecrire.current(), ATTENTE);
    return file.current;
  };
  /* relue depuis la base (un envoi noté depuis Mail, Claude, un autre membre) : elle remplace l'écran, sauf saisie en attente */
  useEffect(() => {
    if (enAttente.current.size) return;
    const differente = COLONNES.some((c) => JSON.stringify(mep[c] ?? null) !== JSON.stringify(derniere.current[c] ?? null));
    if (!differente) return;
    derniere.current = mep;
    setLigne(mep);
  }, [mep]);
  useEffect(() => {
    const partir = () => void ecrire.current();
    window.addEventListener("pagehide", partir);
    document.addEventListener("visibilitychange", partir);
    return () => {
      window.removeEventListener("pagehide", partir);
      document.removeEventListener("visibilitychange", partir);
      partir();
    };
  }, []);
  return { ligne, changer, etat };
}

type Changer = (colonne: string, valeur: any, o?: { aussitot?: boolean }) => Promise<any>;
type Outils = { client: any; e: any; m: any; changer: Changer; membre: string | null; signataire: string; dit: string };

const majListe = (o: Outils, colonne: string, id: string, f: (x: any) => any, aussitot = false) =>
  o.changer(colonne, (v: any) => tableau(v).map((x: any) => (x.id === id ? f(x) : x)), { aussitot });
const ajouterListe = (o: Outils, colonne: string, x: any) => o.changer(colonne, (v: any) => [...tableau(v), x], { aussitot: true });
const majLot = (o: Outils, n: number, f: (x: any) => any, aussitot = false) =>
  o.changer(
    "lots",
    (v: any) => {
      const lots = objet(v);
      return { ...lots, [n]: f({ parametrage: "a_faire", seances: [], ...objet(lots[n]) }) };
    },
    { aussitot },
  );

function Contenu({ client, mep, poste, etat }: { client: any; mep: any; poste: string | null; etat: any }) {
  const { ligne, changer, etat: ecrit } = useMep(mep);
  const e = etatM(client, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: [ligne] });
  const DIT = { repos: "", attente: "Enregistrement…", ecrit: "Enregistré", erreur: "Non enregistré, nouvel essai…" };
  const o: Outils = { client, e, m: e.mep, changer, membre: etat.membre?.nom || null, signataire: etat.membre?.nom || "", dit: DIT[ecrit] };
  if (poste === "donnees") return <Donnees o={o} />;
  if (poste === "agents") return <Agents o={o} />;
  if (poste === "recette") return <Recette o={o} />;
  if (poste === "semaine") return <Semaine o={o} />;
  return <Tableau o={o} />;
}

/* ═════════ les groupes d'« À faire » de Daliro (./dal-mes.css), repliables ═════════ */
type Groupe = { cle: string; libelle: string; icone?: NomDalIcone; compte: number; dates?: string; lignes: React.ReactNode };
function Groupes({ groupes, pied, replies: replies0 = [] }: { groupes: Groupe[]; pied?: React.ReactNode; replies?: string[] }) {
  const [replies, setReplies] = useState<Set<string>>(() => new Set(replies0));
  return (
    <div className="flex flex-col gap-4">
      <div className="cn-card flex min-w-0 flex-col px-4">
        {groupes.map((g) => {
          const replie = replies.has(g.cle);
          return (
            <section key={g.cle} className="flex flex-col" aria-label={`${g.libelle}, ${g.compte}`}>
              <div className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
                <button
                  type="button"
                  className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-xs"
                  aria-expanded={!replie}
                  aria-label={replie ? `Déplier ${g.libelle}` : `Replier ${g.libelle}`}
                  onClick={() =>
                    setReplies((r) => {
                      const n = new Set(r);
                      if (n.has(g.cle)) n.delete(g.cle);
                      else n.add(g.cle);
                      return n;
                    })
                  }
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style={replie ? { transform: "rotate(-90deg)" } : undefined}>
                    <path d="M5.2 6.4h5.6L8 9.6z" />
                  </svg>
                </button>
                {g.icone ? <DalIcone nom={g.icone} className="flex text-muted-foreground" /> : null}
                <span className="">{g.libelle}</span>
                <span className="text-muted-foreground tabular-nums">{g.compte}</span>
                {g.dates ? <span className="ms-auto font-normal text-muted-foreground text-xs">{g.dates}</span> : null}
                <span className="flex-1" />
              </div>
              {replie ? null : g.lignes}
            </section>
          );
        })}
        {pied}
      </div>
    </div>
  );
}

/* la ligne d'ajout des documents attendus (./eq-lan.css) */
function Ajout({ texte, ajouter }: { texte: string; ajouter: (t: string) => void }) {
  const [valeur, setValeur] = useState("");
  return (
    <form
      className="flex w-full items-center py-2"
      onSubmit={(ev) => {
        ev.preventDefault();
        const t = valeur.trim();
        if (!t) return;
        ajouter(t);
        setValeur("");
      }}
    >
      <label className="flex w-full items-center gap-2 text-muted-foreground">
        <DalIcone nom="Plus" taille={14} />
        <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={valeur} maxLength={200} placeholder={`${texte}…`} aria-label={texte} onChange={(ev) => setValeur(ev.target.value)} />
      </label>
    </form>
  );
}

/* la navigation ‹ › de la carte au milieu, sur une liste */
function navSur(position: number, total: number, aller: (i: number) => void): NavCarte | null {
  if (position < 0) return null;
  return { position: position + 1, total, precedente: position > 0 ? () => aller(position - 1) : undefined, suivante: position < total - 1 ? () => aller(position + 1) : undefined };
}

/* un champ de la carte d'une tâche d'« À faire » (dal-mi-carte-champ) */
function Champ({ libelle, valeur, changer, aide, type = "text", largeur }: { libelle: string; valeur: any; changer: (v: string) => void; aide?: string; type?: string; largeur?: "court" }) {
  return (
    <label className="flex flex-col gap-2 text-sm" data-largeur={largeur}>
      <span>{libelle}</span>
      <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" type={type} value={valeur ?? ""} placeholder={aide} onChange={(ev) => changer(ev.target.value)} />
    </label>
  );
}

const initiales = (nom: string) =>
  String(nom || "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? "")
    .join("");

/* la courbe de l'onglet Lots de Daliro (LotsProjets.tsx) : l'avancement sur la diagonale attendue */
function Courbe({ pct }: { pct: number }) {
  const y = 16 - (16 * Math.max(0, Math.min(100, pct))) / 100;
  return (
    <svg className="shrink-0" width="32" height="16" viewBox="0 0 32 16" fill="none" aria-hidden="true">
      <path d="M0,16L32,0" className="stroke-muted-foreground" strokeWidth="1.25" />
      <path d={`M0,16L32,${y.toFixed(3)}`} className="stroke-foreground" strokeWidth="1.25" />
    </svg>
  );
}

function Intro({ o, children }: { o: Outils; children: React.ReactNode }) {
  return (
    <p className="text-pretty text-muted-foreground text-sm">
      {children}
      {o.dit ? <span className="text-muted-foreground">{` · ${o.dit}`}</span> : null}
    </p>
  );
}

/* ═════════ 1. Le tableau : l'onglet Lots d'un chantier de Daliro ═════════ */
const santeLot = (l: any): "on" | "risk" | "off" => (l.feuVert || l.pret ? "on" : l.faits ? "risk" : "off");
/* dans la carte au milieu (hors de la page, sans les couleurs de santé) : l'icône d'état de Daliro, comme les relances */
const etatLot = (l: any): NomDalIcone => (l.feuVert ? "IssueStatusDone" : l.pret ? "IssueStatusReview" : l.faits ? "IssueStatusStarted" : "IssueStatusTodo");
const santeTexte = (l: any) => (l.feuVert ? `Feu vert donné le ${leJ(l.feuVert.le)}` : l.pret ? "Prêt pour le feu vert" : `${l.faits} critères sur ${l.total}`);

function Tableau({ o }: { o: Outils }) {
  const { e, client } = o;
  const [ouvert, setOuvert] = useState<number | null>(null);
  const lots: any[] = e.lots;
  const lot = ouvert === null ? null : lots[ouvert];
  return (
    <>
      <Intro o={o}>
        {`Plan validé le ${leJ(e.validation.le)}. Lot 1 visé le ${leJ(e.vise)}. Le référent du client : ${REGLAGES_MEP.referentHeures} h par semaine, sur un créneau fixe. Le feu vert se donne sur les critères, pas sur la date. À suivre : ${minuscule(e.prochaine)}. `}
        <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => naviguer(lienPoste(client, "semaine"))}>
          Le point de la semaine
        </button>
      </Intro>
      <div className="flex flex-col rounded-lg border bg-card text-sm" role="table" aria-label="Lots de la mise en place">
        <div className="flex w-full items-center gap-3 border-b px-3 py-2.5 text-left last:border-b-0 text-muted-foreground text-xs" role="row">
          <span />
          <span className="min-w-0 flex-1">Nom</span>
          <span className="w-20 shrink-0">Santé</span>
          <span className="w-20 shrink-0">Chez nous</span>
          <span className="w-20 shrink-0" data-col="lead">
            Référent
          </span>
          <span className="w-20 shrink-0" data-col="date">
            Échéance
          </span>
          <span className="w-20 shrink-0" data-col="compte">
            Critères
          </span>
          <span className="w-20 shrink-0">Avancement</span>
          <span />
        </div>
        {lots.map((l: any, i: number) => {
          const echeance = l.numero === 1 ? e.vise : l.debut;
          return (
            <button key={l.numero} type="button" className="flex w-full items-center gap-3 border-b px-3 py-2.5 text-left last:border-b-0 hover:bg-muted/50" role="row" onClick={() => setOuvert(i)}>
              <span />
              <span className="flex min-w-0 flex-1 items-center gap-2 font-medium" role="cell">
                <span className="flex shrink-0 text-muted-foreground">
                  <DalIcone nom="Project" />
                </span>
                <span className="truncate">{`Lot ${l.numero} · ${l.nom}`}</span>
              </span>
              <span className="flex w-20 shrink-0 items-center gap-2" role="cell" title={santeTexte(l)} aria-label={santeTexte(l)}>
                <IconeSante etat={santeLot(l)} />
              </span>
              <span className="flex w-20 shrink-0 items-center gap-2" role="cell" title={l.qui_omega ? `Chez nous : ${l.qui_omega}` : "Chez nous : à désigner"}>
                {l.qui_omega ? <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs">{initiales(l.qui_omega) || "?"}</span> : <DalIcone nom="UnassignedCircle" />}
              </span>
              <span className="flex w-20 shrink-0 items-center gap-2" data-col="lead" role="cell" title={l.qui_client ? `Son référent : ${l.qui_client}${l.suivi.creneau ? `, ${l.suivi.creneau}` : ""}` : "Son référent : à nommer"}>
                {l.qui_client ? <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs">{initiales(l.qui_client) || "?"}</span> : <DalIcone nom="UnassignedCircle" />}
              </span>
              <span className="flex w-20 shrink-0 items-center gap-2 text-muted-foreground" data-col="date" role="cell" title={l.numero === 1 ? `Visé le ${leJ(e.vise)}` : l.debut ? `Début prévu le ${leJ(l.debut)}` : "Pas encore daté"}>
                {echeance ? leJ(echeance) : "—"}
              </span>
              <span className="flex w-20 shrink-0 items-center gap-2 text-muted-foreground tabular-nums" data-col="compte" role="cell">
                {`${l.faits}/${l.total}`}
              </span>
              <span className="flex w-20 shrink-0 items-center gap-2" role="cell" title={`Avancement ${l.pct} %`}>
                <IconeStatut statut={l.feuVert ? "receptionne" : l.faits ? "ouvert" : "preparation"} pct={l.pct} />
                <span className="text-muted-foreground">{`${l.pct}%`}</span>
                <Courbe pct={l.pct} />
              </span>
              <span />
            </button>
          );
        })}
      </div>
      {e.attentes.length ? (
        <Groupes
          groupes={[
            {
              cle: "attentes",
              libelle: "Ce qu'on attend du client",
              icone: "Hourglass",
              compte: e.attentes.length,
              dates: "repris dans le point de la semaine",
              lignes: e.attentes.map((a: any, i: number) => (
                <div key={i} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                  <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{`A${i + 1}`}</span>
                  <span className="relative flex shrink-0 text-muted-foreground" title="En attente">
                    <DalIcone nom="IssueStatusTodo" taille={14} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                    <span className="min-w-0 truncate" title={a.texte}>
                      {a.texte}
                    </span>
                    {a.longue ? (
                      <span className="relative flex shrink-0 flex-wrap items-center gap-1">
                        <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                          <DalIcone nom="Clock" taille={14} />
                          plus de deux semaines
                        </span>
                      </span>
                    ) : null}
                  </span>
                  <span className="relative shrink-0 text-muted-foreground text-xs tabular-nums">{a.depuis ? `depuis le ${le(a.depuis)}` : ""}</span>
                </div>
              )),
            },
          ]}
        />
      ) : null}
      {lot ? <CarteLot key={lot.numero} o={o} l={lot} nav={navSur(ouvert as number, lots.length, setOuvert)} fermer={() => setOuvert(null)} /> : null}
    </>
  );
}

const SUITE_PARAMETRAGE: Record<string, { cle: string; libelle: string }> = {
  a_faire: { cle: "en_cours", libelle: "Commencer le paramétrage" },
  en_cours: { cle: "montre", libelle: "Montré sur ses cas" },
  montre: { cle: "pret", libelle: "Paramétrage prêt" },
};

function CarteLot({ o, l, nav, fermer }: { o: Outils; l: any; nav: NavCarte | null; fermer: () => void }) {
  const ui = useInterface() as any;
  const { e, m } = o;
  const s = l.suivi;
  const n = l.numero;
  const suite = SUITE_PARAMETRAGE[s.parametrage];
  const fe = objet(m.facture_electronique);
  const rt = objet(m.retour);
  const donnerFeuVert = () =>
    ui.confirmer({
      titre: `Feu vert pour le lot ${n} ?`,
      libelle: "Donner le feu vert",
      texte: n === 1 ? `Chaque critère est rempli : le lot 1 de ${o.client.nom} est prêt, le client passe à la Formation.` : `Chaque critère est rempli : le lot ${n} est prêt à démarrer.`,
      faire: () => majLot(o, n, (x) => ({ ...x, feu_vert: { le: iso(), par: o.membre } }), true),
      fait: n === 1 ? "Feu vert donné : le client passe à la Formation" : `Feu vert donné au lot ${n}`,
    });
  const retirerFeuVert = () => void majLot(o, n, (x) => ({ ...x, feu_vert: null }), true).then(() => dire("Feu vert retiré"));
  const noterSeance = () => void majLot(o, n, (x) => ({ ...x, seances: [...tableau(x.seances), { le: iso(), remarques: "" }] }), true);
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Lot ${n} : ${l.nom}`}
      sur={`MISE EN PLACE · Lot ${n}`}
      statut={
        <>
          <DalIcone nom={etatLot(l)} taille={14} />
          {santeTexte(l)}
        </>
      }
      nav={nav}
      titre={l.nom}
      chiffre={`${l.pct} %`}
      echeance={n === 1 ? { texte: `Visé le ${leJ(e.vise)}` } : l.debut ? { texte: `Début prévu le ${leJ(l.debut)}` } : null}
      actions={
        <>
          {l.feuVert ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={retirerFeuVert}>
              Retirer le feu vert
            </button>
          ) : l.pret ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={donnerFeuVert}>
              Donner le feu vert
            </button>
          ) : suite ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => void majLot(o, n, (x) => ({ ...x, parametrage: suite.cle, ...(suite.cle === "pret" ? { pret_le: iso() } : {}) }), true)}>
              {suite.libelle}
            </button>
          ) : null}
          {!l.feuVert && s.parametrage === "pret" ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => void majLot(o, n, (x) => ({ ...x, parametrage: "montre", pret_le: null }), true)}>
              Paramétrage à reprendre
            </button>
          ) : null}
          {!l.feuVert ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={noterSeance}>
              Noter une séance
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-2 text-muted-foreground text-xs">
        <span className="font-medium text-sm">{l.feuVert ? "Feu vert" : "Ce qui reste à faire"}</span>
        <p>{l.feuVert ? `Donné le ${leJ(l.feuVert.le)}${l.feuVert.par ? ` par ${l.feuVert.par}` : ""}.${n === 1 ? " Le client est à la Formation." : ""}` : l.suite}</p>
      </div>
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">Son référent</dt>
        <dd className="min-w-0">{l.qui_client || `À nommer (${REGLAGES_MEP.referentHeures} h par semaine)`}</dd>
        <dt className="text-muted-foreground">Chez nous</dt>
        <dd className="min-w-0">{l.qui_omega || "À désigner"}</dd>
        <dt className="text-muted-foreground">Problèmes</dt>
        <dd className="min-w-0">{tableau(l.problemes).map((p: any) => p.code).join(", ") || "—"}</dd>
        <dt className="text-muted-foreground">Paramétrage</dt>
        <dd className="min-w-0">{ETATS_PARAMETRAGE.find((x) => x.cle === s.parametrage)?.libelle || "À faire"}</dd>
      </dl>
      <Champ libelle="Son créneau" valeur={s.creneau} aide="Le mardi, de 9 h à 11 h" changer={(v) => void majLot(o, n, (x) => ({ ...x, creneau: v }))} />
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          Le feu vert
          <small className="font-normal text-muted-foreground text-xs">{`${l.faits} sur ${l.total}`}</small>
        </h3>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Critères remplis" aria-valuemin={0} aria-valuemax={l.total} aria-valuenow={l.faits}>
          <span className="block h-full bg-primary" style={{ width: `${l.pct}%` }} />
        </div>
        <ol className="flex flex-col gap-3">
          {l.criteres.map((c: any) => (
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={c.cle} data-attente={c.ok ? undefined : ""}>
              <span className="flex shrink-0 text-muted-foreground" aria-hidden="true">
                <DalIcone nom={c.sans_objet ? "StatusCanceled" : c.ok ? "IssueStatusDone" : "IssueStatusTodo"} taille={16} />
              </span>
              <div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <strong className="font-medium">{c.libelle}</strong>
                  <span>{c.detail}</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {n === 1 ? (
        <div className="flex flex-col gap-2">
          <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">Avant le démarrage</h3>
          <Interrupteur
            actif={Boolean(fe.verifie_le)}
            onChange={(v) => void o.changer("facture_electronique", (x: any) => ({ ...objet(x), verifie_le: v ? iso() : null, par: v ? o.membre : null }), { aussitot: true })}
          >
            Sa plateforme de facturation électronique est vérifiée
          </Interrupteur>
          <Champ libelle="Laquelle" valeur={fe.plateforme} aide="Le nom de sa plateforme agréée" changer={(v) => void o.changer("facture_electronique", (x: any) => ({ ...objet(x), plateforme: v }))} />
          <Interrupteur actif={Boolean(rt.prevu_le)} onChange={(v) => void o.changer("retour", (x: any) => ({ ...objet(x), prevu_le: v ? iso() : null, par: v ? o.membre : null }), { aussitot: true })}>
            Le retour arrière est prévu : l&apos;ancien logiciel en lecture, le FEC archivé
          </Interrupteur>
        </div>
      ) : null}
      {tableau(s.seances).length ? (
        <div className="flex flex-col gap-2">
          <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
            Les séances avec son référent
            <small className="font-normal text-muted-foreground text-xs">{pluriel(tableau(s.seances).length, "séance", "séances")}</small>
          </h3>
          {tableau(s.seances).map((x: any, i: number) => (
            <Champ
              key={i}
              libelle={le(x.le)}
              valeur={x.remarques}
              aide="Ce qu'on a montré, ce qu'il en a dit"
              changer={(v) => void majLot(o, n, (y) => ({ ...y, seances: tableau(y.seances).map((z: any, j: number) => (j === i ? { ...z, remarques: v } : z)) }))}
            />
          ))}
        </div>
      ) : null}
    </CarteCentrale>
  );
}

/* ═════════ 2. La reprise des données : « À faire » de Daliro ═════════ */
const ICONE_DONNEE: Record<string, NomDalIcone> = {
  a_demander: "IssueStatusTodo",
  demande: "IssueStatusTodo",
  recu: "IssueStatusStarted",
  ecart: "IssueStatusStarted",
  juste: "IssueStatusReview",
  valide: "IssueStatusDone",
  sans_objet: "StatusCanceled",
};
function dateDonnee(d: any) {
  if (d.sans_objet) return "";
  if (d.valide_le) return `validé le ${le(d.valide_le)}`;
  const essai = dernierEssai(d) as any;
  if (essai) return `essai du ${le(essai.le)}`;
  if (d.recu_le) return `reçu le ${le(d.recu_le)}`;
  if (d.demande_le) return `demandé le ${le(d.demande_le)}`;
  return "";
}

function Donnees({ o }: { o: Outils }) {
  const [ouvert, setOuvert] = useState<string | null>(null);
  const ds: any[] = o.m.donnees;
  const groupesEtat = ETATS_DONNEE.map((x) => ({ ...x, lignes: ds.filter((d) => etatDonneeM(d) === x.cle) })).filter((g) => g.lignes.length);
  const ordre = groupesEtat.flatMap((g) => g.lignes);
  const position = ordre.findIndex((d) => d.id === ouvert);
  const d = position >= 0 ? ordre[position] : null;
  const comptees = ds.filter((x) => !x.sans_objet);
  const validees = comptees.filter((x) => x.valide_le).length;
  return (
    <>
      <Intro o={o}>
        {`Seulement ce qui vit : clients, fournisseurs, articles, factures encore ouvertes, stock et soldes de départ ; l'historique reste archivé (le FEC du dernier exercice clos). On part de ses exports standard et on les nettoie nous-mêmes. Chaque donnée se charge en essai, ses totaux comparés à ceux de son logiciel ; son responsable valide quand ils tombent juste. ${validees}/${comptees.length} validées.`}
      </Intro>
      <Groupes
        groupes={groupesEtat.map((g) => ({
          cle: g.cle,
          libelle: g.libelle,
          icone: ICONE_DONNEE[g.cle],
          compte: g.lignes.length,
          lignes: g.lignes.map((x: any) => {
            const essai = dernierEssai(x) as any;
            return (
              <div key={x.id} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                <button type="button" className="absolute inset-0" aria-label={`Ouvrir ${x.quoi}`} onClick={() => setOuvert(x.id)} />
                <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{`D${ds.indexOf(x) + 1}`}</span>
                <span className="relative flex shrink-0 text-muted-foreground" title={g.libelle}>
                  <DalIcone nom={ICONE_DONNEE[g.cle]} taille={14} />
                </span>
                <span className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                  <span className="min-w-0 truncate" title={x.quoi}>
                    {x.quoi}
                  </span>
                  <span className="relative flex shrink-0 flex-wrap items-center gap-1">
                    {x.fichier ? (
                      <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title={x.fichier}>
                        <DalIcone nom="Spreadsheet" taille={14} />
                        <span className="min-w-0 truncate">{x.fichier}</span>
                      </span>
                    ) : null}
                    {x.qui ? (
                      <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                        <DalIcone nom="Users" taille={14} />
                        {x.qui}
                      </span>
                    ) : null}
                    {essai ? (
                      <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                        <DalIcone nom="Refresh" taille={14} />
                        {`essai ${essai.n}`}
                      </span>
                    ) : null}
                  </span>
                </span>
                <span className="relative shrink-0 text-muted-foreground text-xs tabular-nums">{dateDonnee(x)}</span>
              </div>
            );
          }),
        }))}
        pied={
          <Ajout
            texte="Ajouter une donnée à reprendre"
            ajouter={(t) => void ajouterListe(o, "donnees", { id: nouvelId(), cle: "autre", quoi: t, fichier: "", qui: "", essais: [], controles: ["Nombre de lignes"] })}
          />
        }
      />
      {d ? <CarteDonnee key={d.id} o={o} d={d} nav={navSur(position, ordre.length, (i) => setOuvert(ordre[i].id))} fermer={() => setOuvert(null)} /> : null}
    </>
  );
}

function CarteDonnee({ o, d, nav, fermer }: { o: Outils; d: any; nav: NavCarte | null; fermer: () => void }) {
  const et = etatDonneeM(d);
  const libelle = ETATS_DONNEE.find((x) => x.cle === et)?.libelle || "";
  const essai = dernierEssai(d) as any;
  const maj = (f: (x: any) => any, aussitot = false) => majListe(o, "donnees", d.id, f, aussitot);
  const nouvelEssai = () =>
    void maj((x) => {
      const essais = tableau(x.essais);
      const avant = essais[essais.length - 1];
      const controles = tableau(x.controles).map((q: string, k: number) => ({ quoi: q, source: avant?.controles?.[k]?.source ?? "", omega: "" }));
      return { ...x, essais: [...essais, { n: essais.length + 1, le: iso(), controles, note: "" }] };
    }, true);
  const majControle = (k: number, champ: "source" | "omega", v: string) =>
    void maj((x) => {
      const essais = tableau(x.essais);
      const dernier = essais[essais.length - 1];
      const controles = tableau(dernier.controles).map((c: any, j: number) => (j === k ? { ...c, [champ]: v } : c));
      return { ...x, essais: [...essais.slice(0, -1), { ...dernier, controles }] };
    });
  const geste = (texte: string, faire: () => void, desactive = false) => (
    <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" disabled={desactive} onClick={faire}>
      {texte}
    </button>
  );
  const principal =
    et === "a_demander"
      ? geste("Noter demandé", () => void maj((x) => ({ ...x, demande_le: iso() }), true))
      : et === "demande"
        ? geste("Noter reçu", () => void maj((x) => ({ ...x, recu_le: iso() }), true))
        : et === "recu"
          ? geste("Charger un essai", nouvelEssai)
          : et === "ecart"
            ? geste("Nouvel essai", nouvelEssai)
            : et === "juste"
              ? geste("Validé par son responsable", () => void maj((x) => ({ ...x, valide_le: iso(), note_par: o.membre }), true), !String(d.valide_par || "").trim())
              : et === "sans_objet"
                ? geste("Concernée finalement", () => void maj((x) => ({ ...x, sans_objet: false }), true))
                : null;
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={d.quoi}
      sur="MISE EN PLACE · Reprise des données"
      statut={
        <>
          <DalIcone nom={ICONE_DONNEE[et]} taille={14} />
          {libelle}
        </>
      }
      nav={nav}
      titre={d.quoi}
      echeance={d.demande_le && !d.recu_le ? { texte: `Demandé le ${leJ(d.demande_le)}` } : null}
      notes={
        d.valide_le ? (
          <Note teinte="gris">{`Validé le ${leJ(d.valide_le)}${d.valide_par ? ` par ${d.valide_par}` : ""}${d.note_par ? `, noté par ${d.note_par}` : ""}.`}</Note>
        ) : et === "juste" && !String(d.valide_par || "").trim() ? (
          <Note teinte="gris">Les totaux tombent juste : notez le nom de son responsable qui les a comparés, puis la validation.</Note>
        ) : undefined
      }
      actions={
        <>
          {principal}
          {et === "juste" ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={nouvelEssai}>
              Nouvel essai
            </button>
          ) : null}
          {et === "valide" ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => void maj((x) => ({ ...x, valide_le: null, note_par: null }), true)}>
              Retirer la validation
            </button>
          ) : null}
          {et !== "sans_objet" && et !== "valide" ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => void maj((x) => ({ ...x, sans_objet: true }), true)}>
              Pas concernée
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-2 text-muted-foreground text-xs">
        <span className="font-medium text-sm">Ce qu&apos;on compare</span>
        <p>{tableau(d.controles).join(" · ") || "—"}</p>
      </div>
      <Champ libelle="Le fichier" valeur={d.fichier} aide="L'export standard de son logiciel" changer={(v) => void maj((x) => ({ ...x, fichier: v }))} />
      <Champ libelle="Qui le fournit" valeur={d.qui} aide="Le nom, chez lui" changer={(v) => void maj((x) => ({ ...x, qui: v }))} />
      {essai ? (
        <div className="flex flex-col gap-2">
          <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
            {`Essai ${essai.n}`}
            <small className="font-normal text-muted-foreground text-xs">{`du ${le(essai.le)} · ${essaiJuste(essai) ? "les totaux tombent juste" : "totaux à rapprocher"}`}</small>
          </h3>
          {tableau(essai.controles).map((c: any, k: number) => (
            <div key={k} className="flex flex-col gap-2 text-sm grid grid-cols-4 items-center" data-juste={nombreM(c.source) != null && nombreM(c.source) === nombreM(c.omega) ? "" : undefined}>
              <span>{c.quoi}</span>
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={c.source ?? ""} placeholder="Son logiciel" aria-label={`${c.quoi}, dans son logiciel`} inputMode="decimal" onChange={(ev) => majControle(k, "source", ev.target.value)} />
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={c.omega ?? ""} placeholder="Omega" aria-label={`${c.quoi}, dans Omega`} inputMode="decimal" onChange={(ev) => majControle(k, "omega", ev.target.value)} />
            </div>
          ))}
          <Champ
            libelle="Ce qu'on a corrigé"
            valeur={essai.note}
            aide="Doublons, codes, arrondis…"
            changer={(v) =>
              void maj((x) => {
                const essais = tableau(x.essais);
                return { ...x, essais: [...essais.slice(0, -1), { ...essais[essais.length - 1], note: v }] };
              })
            }
          />
        </div>
      ) : null}
      {et === "juste" || et === "valide" ? <Champ libelle="Validé par" valeur={d.valide_par} aide="Son responsable, qui a comparé les totaux" changer={(v) => void maj((x) => ({ ...x, valide_par: v }))} /> : null}
    </CarteCentrale>
  );
}

/* ═════════ 3. Les agents à blanc : l'onglet Lots, un agent par ligne ═════════ */
const SANTE_AGENT: Record<string, "on" | "risk" | "off" | null> = { pret: "on", sous_seuil: "risk", a_blanc: null, a_lancer: "off" };
const ICONE_AGENT: Record<string, NomDalIcone> = { pret: "IssueStatusDone", sous_seuil: "IssueStatusReview", a_blanc: "IssueStatusStarted", a_lancer: "IssueStatusTodo" };
const ETAT_AGENT = (x: any) =>
  x.etat === "pret"
    ? "Prêt : deux semaines à blanc, au seuil"
    : x.etat === "sous_seuil"
      ? `Sous le seuil : ${x.sous.map((c: any) => c.type || "un type de cas").join(", ")}`
      : x.etat === "a_blanc"
        ? `${x.jours ? `À blanc depuis ${pluriel(x.jours, "jour", "jours")}` : "Lancé à blanc aujourd'hui"}${x.seuil == null ? ", seuil à fixer avec lui" : ""}`
        : "Pas encore lancé";

function Agents({ o }: { o: Outils }) {
  const [ouvert, setOuvert] = useState<string | null>(null);
  const agents: any[] = o.m.agents;
  const position = agents.findIndex((a) => a.id === ouvert);
  const a = position >= 0 ? agents[position] : null;
  const lotDefaut = o.e.enCours?.numero || 1;
  return (
    <>
      <Intro o={o}>
        {`À blanc, l'agent prépare et ne fait rien partir : on compare ce qu'il aurait fait à ce que l'équipe a fait, type de cas par type de cas, pendant ${REGLAGES_MEP.blancJours / 7} semaines au moins. Le seuil d'accord se fixe avec le client. Même prêt, l'agent prépare et une personne valide ce qui part.`}
      </Intro>
      {agents.length ? (
        <div className="flex flex-col rounded-lg border bg-card text-sm" role="table" aria-label="Agents à blanc">
          <div className="flex w-full items-center gap-3 border-b px-3 py-2.5 text-left last:border-b-0 text-muted-foreground text-xs" role="row">
            <span />
            <span className="min-w-0 flex-1">Nom</span>
            <span className="w-20 shrink-0">Santé</span>
            <span className="w-20 shrink-0">Lot</span>
            <span className="w-20 shrink-0" data-col="lead">
              Seuil
            </span>
            <span className="w-20 shrink-0" data-col="date">
              Début
            </span>
            <span className="w-20 shrink-0" data-col="compte">
              Jours
            </span>
            <span className="w-20 shrink-0">Accord</span>
            <span />
          </div>
          {agents.map((x: any) => {
            const et = agentM(x);
            return (
              <button key={x.id} type="button" className="flex w-full items-center gap-3 border-b px-3 py-2.5 text-left last:border-b-0 hover:bg-muted/50" role="row" onClick={() => setOuvert(x.id)}>
                <span />
                <span className="flex min-w-0 flex-1 items-center gap-2 font-medium" role="cell">
                  <span className="flex shrink-0 text-muted-foreground">
                    <DalIcone nom="Agent" />
                  </span>
                  <span className="truncate">{x.nom || "Agent sans nom"}</span>
                </span>
                <span className="flex w-20 shrink-0 items-center gap-2" role="cell" title={ETAT_AGENT(et)} aria-label={ETAT_AGENT(et)}>
                  <IconeSante etat={SANTE_AGENT[et.etat]} />
                </span>
                <span className="flex w-20 shrink-0 items-center gap-2 text-muted-foreground" role="cell">{`Lot ${x.lot || "—"}`}</span>
                <span className="flex w-20 shrink-0 items-center gap-2 text-muted-foreground" data-col="lead" role="cell">
                  {et.seuil == null ? "—" : `${et.seuil}%`}
                </span>
                <span className="flex w-20 shrink-0 items-center gap-2 text-muted-foreground" data-col="date" role="cell">
                  {x.debut ? leJ(x.debut) : "—"}
                </span>
                <span className="flex w-20 shrink-0 items-center gap-2 text-muted-foreground tabular-nums" data-col="compte" role="cell">
                  {et.jours == null ? "—" : `${Math.min(et.jours, REGLAGES_MEP.blancJours)}/${REGLAGES_MEP.blancJours}`}
                </span>
                <span className="flex w-20 shrink-0 items-center gap-2" role="cell" title={et.total ? `${et.taux} % d'accord sur ${et.total} cas` : "Pas encore de cas comparé"}>
                  <span className="text-muted-foreground">{et.taux == null ? "—" : `${et.taux}%`}</span>
                  {et.taux != null ? <Courbe pct={et.taux} /> : null}
                </span>
                <span />
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="flex flex-col gap-4">
        <div className="cn-card flex min-w-0 flex-col px-4">
          {!agents.length ? (
            <div className="flex flex-col gap-1 py-2 text-pretty text-muted-foreground text-sm">
              <strong className="font-medium">Aucun agent dans la mise en place pour l&apos;instant</strong>
              <span>Ajoutez chaque agent du plan (relances, factures fournisseurs, demandes clients…), puis lancez-le à blanc quand son paramétrage est montré sur ses cas.</span>
            </div>
          ) : null}
          <Ajout
            texte="Ajouter un agent"
            ajouter={(t) => {
              const id = nouvelId();
              void ajouterListe(o, "agents", { id, nom: t, lot: lotDefaut, debut: null, seuil: null, cas: [], notes: "" }).then(() => setOuvert(id));
            }}
          />
        </div>
      </div>
      {a ? <CarteAgent key={a.id} o={o} a={a} nav={navSur(position, agents.length, (i) => setOuvert(agents[i].id))} fermer={() => setOuvert(null)} /> : null}
    </>
  );
}

function CarteAgent({ o, a, nav, fermer }: { o: Outils; a: any; nav: NavCarte | null; fermer: () => void }) {
  const et = agentM(a);
  const maj = (f: (x: any) => any, aussitot = false) => majListe(o, "agents", a.id, f, aussitot);
  const majCas = (k: number, champ: string, v: string) => void maj((x) => ({ ...x, cas: tableau(x.cas).map((c: any, j: number) => (j === k ? { ...c, [champ]: v } : c)) }));
  const accords = et.cas.reduce((s: number, c: any) => s + c.accords, 0);
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Agent : ${a.nom}`}
      sur={`MISE EN PLACE · Agent à blanc · Lot ${a.lot || "—"}`}
      statut={
        <>
          <DalIcone nom={ICONE_AGENT[et.etat]} taille={14} />
          {ETAT_AGENT(et)}
        </>
      }
      nav={nav}
      titre={a.nom || "Agent sans nom"}
      chiffre={et.taux != null ? `${et.taux} %` : undefined}
      echeance={a.debut ? { texte: `À blanc depuis le ${leJ(a.debut)}` } : null}
      notes={<Note teinte="gris">À blanc, l&apos;agent ne fait rien partir. Prêt ou non, une personne valide toujours ce qui part.</Note>}
      actions={
        <>
          {!a.debut ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => void maj((x) => ({ ...x, debut: cleJour(new Date()) }), true)}>
              Lancer à blanc aujourd&apos;hui
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => void maj((x) => ({ ...x, cas: [...tableau(x.cas), { type: "", accords: "", ecarts: "" }] }), true)}>
            Ajouter un type de cas
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Nom" valeur={a.nom} aide="L'agent des relances" changer={(v) => void maj((x) => ({ ...x, nom: v }))} />
      <Champ libelle="Lot" type="number" largeur="court" valeur={a.lot ?? ""} changer={(v) => void maj((x) => ({ ...x, lot: v === "" ? null : Number(v) }))} />
      <Champ libelle="À blanc depuis" type="date" valeur={a.debut || ""} changer={(v) => void maj((x) => ({ ...x, debut: v || null }))} />
      <Champ libelle="Seuil fixé avec lui (%)" type="number" largeur="court" aide="90" valeur={a.seuil ?? ""} changer={(v) => void maj((x) => ({ ...x, seuil: v === "" ? null : Number(v) }))} />
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          Par type de cas
          <small className="font-normal text-muted-foreground text-xs">{et.total ? `${accords} accords sur ${et.total}` : "aucun cas comparé"}</small>
        </h3>
        {et.total ? (
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="Accords" aria-valuemin={0} aria-valuemax={et.total} aria-valuenow={accords}>
            <span className="block h-full bg-primary" style={{ width: `${et.taux}%` }} />
          </div>
        ) : null}
        {tableau(a.cas).map((c: any, k: number) => {
          const calc = et.cas[k];
          return (
            <div key={k} className="flex flex-col gap-2 text-sm grid grid-cols-4 items-center" data-cas="">
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={c.type ?? ""} placeholder="Type de cas" aria-label="Type de cas" onChange={(ev) => majCas(k, "type", ev.target.value)} />
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={c.accords ?? ""} placeholder="Accords" aria-label="Accords" inputMode="numeric" onChange={(ev) => majCas(k, "accords", ev.target.value)} />
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={c.ecarts ?? ""} placeholder="Écarts" aria-label="Écarts" inputMode="numeric" onChange={(ev) => majCas(k, "ecarts", ev.target.value)} />
              <span className="text-muted-foreground tabular-nums">{calc?.taux == null ? "—" : `${calc.taux} %`}</span>
            </div>
          );
        })}
      </div>
      <Champ libelle="Notes" valeur={a.notes} aide="Ce qu'on a ajusté, ce qu'il en dit" changer={(v) => void maj((x) => ({ ...x, notes: v }))} />
    </CarteCentrale>
  );
}

/* ═════════ 4. La recette et le PV : « À valider » d'espace2 (Validations.tsx, ../pages/ValidationsEquipe.tsx) ═════════
   Teo, le 06/12, sur la première version en lignes d'« À faire » : « pas assez espacé et épuré, trouve une autre page ».
   À gauche la file des scénarios, une carte par lot ; à droite le scénario choisi comme le circuit d'approbation (ses
   étapes, ce qu'il doit voir, la décision), puis les procès-verbaux rangés comme les délégations. */
const ICONE_SCENARIO: Record<string, NomDalIcone> = { reussi: "IssueStatusDone", reserve: "IssueStatusReview", echec: "StatusCanceled" };
const resultatDit = (s: any) =>
  s.resultat === "reussi" ? "Réussi" : s.resultat === "reserve" ? (s.bloquante ? "Réserve bloquante" : "Réserve") : s.resultat === "echec" ? "Échec" : "À jouer";

function Recette({ o }: { o: Outils }) {
  const { e, m } = o;
  const lots: any[] = e.lots;
  const tous: any[] = m.scenarios;
  const ordre = lots.flatMap((l) => tous.filter((s) => Number(s.lot) === Number(l.numero)));
  const [choix, setChoix] = useState<string | null>(() => (ordre.find((s) => !s.resultat) || ordre[0])?.id ?? null);
  const [carte, setCarte] = useState(false);
  const sc = ordre.find((s) => s.id === choix) ?? null;
  const position = sc ? ordre.indexOf(sc) : -1;
  const maj = (id: string, f: (x: any) => any, aussitot = false) => majListe(o, "scenarios", id, f, aussitot);
  const decider = (v: string) =>
    void maj(sc.id, (x) => (x.resultat === v ? { ...x, resultat: null, joue_le: null, bloquante: false } : { ...x, resultat: v, joue_le: iso(), bloquante: v === "reserve" ? Boolean(x.bloquante) : false }), true);
  const joues = ordre.filter((s) => s.resultat).length;
  const etapes = sc
    ? String(sc.etapes || "")
        .split("→")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];
  const fait = sc && (sc.resultat === "reussi" || sc.resultat === "reserve");
  return (
    <div className="flex flex-col gap-4">
      <Intro o={o}>
        {`${joues} sur ${ordre.length} joués. Les scénarios viennent de ses circuits et de ses vrais cas ; son référent les joue lui-même. Le PV part quand chaque scénario d'un lot est joué, sans échec ni réserve bloquante.`}
      </Intro>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          {lots.map((l) => {
            const liste = tous.filter((s) => Number(s.lot) === Number(l.numero));
            return (
              <section key={l.numero} className="cn-card flex min-w-0 flex-col px-4" aria-label={`Lot ${l.numero}`}>
                <h2 className="cn-card-title cn-font-heading flex items-center gap-1.5 text-muted-foreground text-xs">{`Lot ${l.numero} · ${l.nom}`}</h2>
                <ul className="flex flex-col rounded-lg border">
                  {liste.map((x: any, k: number) => (
                    <li key={x.id} className="flex items-center gap-2 border-b px-3 last:border-b-0 data-[active=true]:bg-accent/50" aria-current={choix === x.id ? "true" : undefined}>
                      <span className="hidden" />
                      <button type="button" className="flex min-w-0 flex-1 items-center gap-2 py-2.5 text-left text-sm" onClick={() => setChoix(x.id)}>
                        <span className="flex min-w-0 flex-1 flex-col truncate">
                          <span title={x.titre}>{`${x.code || `S${k + 1}`} · ${x.titre}`}</span>
                        </span>
                        <span className="shrink-0 text-muted-foreground text-xs">{x.joue_le ? `${resultatDit(x)} · ${le(x.joue_le)}` : resultatDit(x)}</span>
                        <ChevronRight width={16} height={16} aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                      </button>
                    </li>
                  ))}
                </ul>
                <Ajout
                  texte={`Ajouter un scénario au lot ${l.numero}`}
                  ajouter={(t) => {
                    const id = nouvelId();
                    void ajouterListe(o, "scenarios", { id, lot: l.numero, code: "", titre: t, etapes: "", attendu: "", cree_le: iso() }).then(() => setChoix(id));
                  }}
                />
              </section>
            );
          })}
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <section className="cn-card flex min-w-0 flex-col px-4" aria-label="Le scénario">
            <h2 className="cn-card-title cn-font-heading flex items-center gap-1.5 text-muted-foreground text-xs">Le scénario</h2>
            {sc ? (
              <div className="flex flex-col gap-4 text-sm">
                <div>
                  <p className="font-medium">{sc.titre}</p>
                  <p className="text-muted-foreground text-xs">{[`Lot ${sc.lot}`, sc.code, sc.joue_le ? `${resultatDit(sc)} le ${leJ(sc.joue_le)}` : "Pas encore joué"].filter(Boolean).join(" · ")}</p>
                </div>
                <ol className="flex flex-col gap-3">
                  {etapes.map((t, i) => {
                    const [nom, ...qui] = t.split("·").map((x) => x.trim());
                    return (
                      <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={i} data-attente={fait ? undefined : ""}>
                        <span className="flex shrink-0 text-muted-foreground">{fait ? <CircleCheck width={18} height={18} /> : <CircleDashed width={18} height={18} />}</span>
                        <span>
                          <span className="block font-medium">{nom}</span>
                          {qui.length ? <small className="text-muted-foreground text-xs">{qui.join(" · ")}</small> : null}
                        </span>
                      </li>
                    );
                  })}
                  <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" data-attente={fait ? undefined : ""}>
                    <span className="flex shrink-0 text-muted-foreground">
                      {sc.resultat === "echec" ? <CircleX width={18} height={18} /> : fait ? <CircleCheck width={18} height={18} /> : <CircleDashed width={18} height={18} />}
                    </span>
                    <span>
                      <span className="block font-medium">Ce qu&apos;il doit voir</span>
                      <small className="text-muted-foreground text-xs">{sc.attendu || "À écrire : le résultat attendu, avec ses mots"}</small>
                    </span>
                  </li>
                </ol>
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Résultat">
                  {RESULTATS_SCENARIO.map((r) => (
                    <button key={r.cle} type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm aria-pressed:bg-muted" data-actif={sc.resultat === r.cle ? "" : undefined} aria-pressed={sc.resultat === r.cle} onClick={() => decider(r.cle)}>
                      {r.libelle}
                    </button>
                  ))}
                </div>
                {sc.resultat === "reserve" ? (
                  <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Réserve bloquante ou non">
                    {[
                      { cle: false, libelle: "Pas bloquante" },
                      { cle: true, libelle: "Bloquante" },
                    ].map((b) => (
                      <button key={b.libelle} type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm aria-pressed:bg-muted" data-actif={Boolean(sc.bloquante) === b.cle ? "" : undefined} aria-pressed={Boolean(sc.bloquante) === b.cle} onClick={() => void maj(sc.id, (x) => ({ ...x, bloquante: b.cle }), true)}>
                        {b.libelle}
                      </button>
                    ))}
                  </div>
                ) : null}
                {sc.resultat === "reserve" || sc.resultat === "echec" ? (
                  <label className="flex flex-col gap-1.5 font-medium text-sm">
                    {sc.resultat === "echec" ? "Ce qui n'a pas marché" : "La réserve, avec ses mots"}
                    <span className="flex w-full items-center gap-2 text-muted-foreground">
                      <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={sc.note || ""} placeholder={sc.resultat === "echec" ? "Ce qu'on corrige avant de le rejouer" : "Ce qu'il a relevé"} onChange={(ev) => void maj(sc.id, (x) => ({ ...x, note: ev.target.value }))} />
                    </span>
                  </label>
                ) : null}
                <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => setCarte(true)}>
                  Modifier le scénario <ArrowRight width={16} height={16} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <p className="text-muted-foreground text-xs py-2">Choisissez un scénario pour le jouer.</p>
            )}
          </section>

          <section className="cn-card flex min-w-0 flex-col px-4" aria-label="Procès-verbaux">
            <h2 className="cn-card-title cn-font-heading flex items-center gap-1.5 text-muted-foreground text-xs">Procès-verbaux</h2>
            <ul className="flex flex-col">
              {lots.map((l) => (
                <LignePV key={l.numero} o={o} l={l} />
              ))}
            </ul>
          </section>
        </div>
      </div>
      {sc && carte ? <CarteScenario key={sc.id} o={o} s={sc} nav={navSur(position, ordre.length, (i) => setChoix(ordre[i].id))} fermer={() => setCarte(false)} /> : null}
    </div>
  );
}

/* le procès-verbal d'un lot, rangé comme une délégation : il s'ouvre dans Mail, Teo le relit et l'envoie ; « PV signé »
   se note quand le référent l'a validé par écrit */
function LignePV({ o, l }: { o: Outils; l: any }) {
  const ui = useInterface() as any;
  const { m, client } = o;
  const n = l.numero;
  const rec = recetteM(m, n);
  const noterSigne = () =>
    ui.confirmer({
      titre: `PV du lot ${n} signé ?`,
      libelle: "Noter signé",
      texte: `${l.qui_client || client.nom} a validé le procès-verbal de recette par écrit. L'app le note ; le critère du feu vert est rempli.`,
      faire: () => o.changer("pv", (v: any) => ({ ...objet(v), [n]: { ...objet(objet(v)[n]), signe_le: iso(), signe_note_par: o.membre } }), { aussitot: true }),
      fait: `PV du lot ${n} noté signé`,
    });
  const retirer = () => void o.changer("pv", (v: any) => ({ ...objet(v), [n]: { ...objet(objet(v)[n]), signe_le: null, signe_note_par: null } }), { aussitot: true }).then(() => dire("Signature retirée"));
  const etat = rec.signe
    ? `Signé, noté le ${leJ(rec.pv.signe_le)}`
    : rec.pv.envoye_le
      ? `Envoyé le ${leJ(rec.pv.envoye_le)}, en attente de sa réponse`
      : rec.propre
        ? "Prêt à partir"
        : `${rec.joues.length} sur ${rec.scenarios.length} joués${rec.echecs.length ? `, ${pluriel(rec.echecs.length, "échec", "échecs")}` : ""}${rec.bloquantes.length ? `, ${pluriel(rec.bloquantes.length, "réserve bloquante", "réserves bloquantes")}` : ""}`;
  return (
    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
      <FileText width={20} height={20} aria-hidden="true" />
      <span className="flex min-w-0 flex-1 flex-col truncate">
        <span>{`Lot ${n} · ${l.nom}`}</span>
        <small className="font-normal text-muted-foreground text-xs">{etat}</small>
      </span>
      {rec.signe ? (
        <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline text-xs" onClick={retirer}>
          Retirer
        </button>
      ) : rec.pv.envoye_le ? (
        <span className="flex items-center gap-2">
          <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline text-xs" onClick={() => naviguer(`/mail?mep=${m.id}&doc=pv&lot=${n}`)}>
            Renvoyer
          </button>
          <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline text-xs" onClick={noterSigne}>
            PV signé <ArrowRight width={14} height={14} aria-hidden="true" />
          </button>
        </span>
      ) : rec.propre ? (
        <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline text-xs" onClick={() => naviguer(`/mail?mep=${m.id}&doc=pv&lot=${n}`)}>
          Ouvrir le mail prêt <ArrowUpRight width={14} height={14} aria-hidden="true" />
        </button>
      ) : null}
    </li>
  );
}

function CarteScenario({ o, s, nav, fermer }: { o: Outils; s: any; nav: NavCarte | null; fermer: () => void }) {
  const maj = (f: (x: any) => any) => majListe(o, "scenarios", s.id, f);
  const resultat = RESULTATS_SCENARIO.find((x) => x.cle === s.resultat)?.libelle;
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Scénario : ${s.titre}`}
      sur={`MISE EN PLACE · Recette · Lot ${s.lot}`}
      statut={
        <>
          <DalIcone nom={ICONE_SCENARIO[s.resultat] || "IssueStatusTodo"} taille={14} />
          {resultat ? `${resultat}${s.resultat === "reserve" ? (s.bloquante ? ", bloquante" : ", pas bloquante") : ""}` : "Pas encore joué"}
        </>
      }
      nav={nav}
      titre={s.titre}
      echeance={s.joue_le ? { texte: `Joué le ${leJ(s.joue_le)}` } : null}
      actions={
        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
          Fermer
        </button>
      }
    >
      <Champ libelle="Le scénario" valeur={s.titre} changer={(v) => void maj((x) => ({ ...x, titre: v }))} />
      <Champ libelle="Les étapes" valeur={s.etapes} aide="Réception → contrôle → validation" changer={(v) => void maj((x) => ({ ...x, etapes: v }))} />
      <Champ libelle="Ce qu'il doit voir" valeur={s.attendu} aide="Le résultat attendu, avec ses mots" changer={(v) => void maj((x) => ({ ...x, attendu: v }))} />
      {s.resultat === "reserve" || s.resultat === "echec" ? <Champ libelle="Note" valeur={s.note} changer={(v) => void maj((x) => ({ ...x, note: v }))} /> : null}
    </CarteCentrale>
  );
}

/* ═════════ 5. Le point de la semaine et le journal ═════════ */
function iconeEntree(j: any): NomDalIcone {
  if (j.clos_le) return "IssueStatusDone";
  if (j.type === "demande") return j.validee_le ? "IssueStatusDone" : nombreM(j.montant) != null ? "IssueStatusStarted" : "IssueStatusTodo";
  return "IssueStatusTodo";
}

/* la page « Point du matin » d'espace2 (Point.tsx) : la même grille de cartes, un titre, une liste, une action au survol */
function CartePoint({ titre, classe, badge, aller, children }: { titre: string; classe?: string; badge?: string; aller?: () => void; children: React.ReactNode }) {
  return (
    <section className={`cn-card flex min-w-0 flex-col px-4${classe ? ` ${classe}` : ""}`} aria-label={titre}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-medium text-sm">
          {aller ? (
            <button type="button" className="flex items-center gap-1 hover:underline" onClick={aller}>
              {titre} <ChevronRight width={14} height={14} aria-hidden="true" />
            </button>
          ) : (
            titre
          )}
        </h2>
        {badge ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-secondary">{badge}</span> : null}
      </div>
      <div className="flex flex-col gap-2">{children}</div>
    </section>
  );
}

const RIEN_JOURNAL: Record<string, string> = {
  risque: "Aucun risque noté.",
  action: "Aucune action en cours.",
  probleme: "Aucun problème noté.",
  decision: "Aucune décision notée.",
  demande: "Aucune demande en plus.",
};

function Semaine({ o }: { o: Outils }) {
  const { e, m, client } = o;
  const [ouvert, setOuvert] = useState<string | null>(null);
  const maintenant = new Date();
  const semaine = lundi(maintenant);
  const envoye = m.points.find((p: any) => p.semaine === semaine);
  const mail = mailSemaineM({ client, e, signataire: o.signataire, maintenant });
  const fait: string[] = faitSemaineM(m, e.lots, maintenant);
  const journal: any[] = m.journal;
  /* dans chaque carte : les ouverts d'abord, puis les clos */
  const parType = (cle: string) => [...journal.filter((x) => x.type === cle && !x.clos_le), ...journal.filter((x) => x.type === cle && x.clos_le)];
  const ordre = TYPES_JOURNAL.flatMap((t) => parType(t.cle));
  const position = ordre.findIndex((x) => x.id === ouvert);
  const j = position >= 0 ? ordre[position] : null;
  const meta = (x: any) => {
    if (x.clos_le) return `clos le ${le(x.clos_le)}`;
    if (x.type === "demande") {
      const montant = nombreM(x.montant);
      return montant == null ? "à chiffrer" : `${euros(montant)}${x.validee_le ? " · accord écrit" : ""}`;
    }
    return [x.qui, x.pour_le ? `pour le ${le(x.pour_le)}` : ""].filter(Boolean).join(" · ");
  };
  return (
    <div className="flex flex-col gap-4">
      <Intro o={o}>Chaque lundi, le même court mail : ce qui est fait, ce qu&apos;on attend de lui, les décisions.</Intro>
      <div className="grid gap-4 lg:grid-cols-3">
        <CartePoint titre="Ce qui a avancé cette semaine" classe="v2-pm-large" aller={() => naviguer(lienPoste(client, "tableau"))}>
          {fait.length ? (
            <ul className="flex flex-col">
              {fait.map((t, i) => (
                <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={i}>
                  <span className="flex min-w-0 flex-1 flex-col truncate">
                    <span title={t}>{t}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">Rien de noté depuis lundi pour l&apos;instant.</p>
          )}
        </CartePoint>

        <CartePoint titre="Le mail de la semaine" classe="v2-pm-haut eq-mep-pm-mail" badge={envoye ? "Envoyé" : undefined}>
          <ul className="flex flex-col">
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <span className="flex min-w-0 flex-1 flex-col truncate">
                <span title={mail.objet}>{envoye ? `Envoyé le ${leJ(envoye.envoye_le)}${envoye.par ? ` par ${envoye.par}` : ""}` : "Prêt à relire dans Mail"}</span>
                <small className="font-normal text-muted-foreground text-xs">{client.email || "L'adresse du client, à taper dans Mail"}</small>
              </span>
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-xs" data-toujours="" onClick={() => naviguer(`/mail?mep=${m.id}&doc=semaine`)}>
                {envoye ? "Renvoyer" : "Ouvrir le mail"} <ArrowRight width={14} height={14} aria-hidden="true" />
              </button>
            </li>
          </ul>
        </CartePoint>

        <CartePoint titre="Ce qu'on attend du client" badge={e.attentes.length ? String(e.attentes.length) : undefined}>
          {e.attentes.length ? (
            <ul className="flex flex-col">
              {e.attentes.map((a: any, i: number) => (
                <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={i}>
                  <span className="flex min-w-0 flex-1 flex-col truncate">
                    <span title={a.texte}>{a.texte}</span>
                  </span>
                  {a.depuis ? <span className="shrink-0 text-muted-foreground text-xs">{`depuis le ${le(a.depuis)}`}</span> : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">Rien n&apos;attend de son côté.</p>
          )}
        </CartePoint>

        {TYPES_JOURNAL.map((t) => {
          const entrees = parType(t.cle);
          const ouverts = entrees.filter((x) => !x.clos_le).length;
          return (
            <CartePoint key={t.cle} titre={t.cle === "demande" ? "Demandes en plus" : t.libelle} badge={ouverts ? String(ouverts) : undefined}>
              {entrees.length ? (
                <ul className="flex flex-col">
                  {entrees.map((x: any) => (
                    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.id}>
                      <span className="flex min-w-0 flex-1 flex-col truncate">
                        <span title={x.texte}>{x.texte}</span>
                      </span>
                      {meta(x) ? <span className="shrink-0 text-muted-foreground text-xs">{meta(x)}</span> : null}
                      <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-xs" aria-label={`Ouvrir : ${x.texte}`} onClick={() => setOuvert(x.id)}>
                        Ouvrir <ArrowUpRight width={14} height={14} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground text-sm">{RIEN_JOURNAL[t.cle]}</p>
              )}
              <Ajout
                texte={t.cle === "demande" ? "Ajouter une demande" : `Ajouter ${t.cle === "action" || t.cle === "decision" ? "une" : "un"} ${minuscule(t.un)}`}
                ajouter={(texte) => void ajouterListe(o, "journal", { id: nouvelId(), type: t.cle, texte, qui: "", pour_le: null, cree_le: iso() })}
              />
            </CartePoint>
          );
        })}
      </div>
      {j ? <CarteJournal key={j.id} o={o} j={j} nav={navSur(position, ordre.length, (i) => setOuvert(ordre[i].id))} fermer={() => setOuvert(null)} /> : null}
    </div>
  );
}

function CarteJournal({ o, j, nav, fermer }: { o: Outils; j: any; nav: NavCarte | null; fermer: () => void }) {
  const t = TYPES_JOURNAL.find((x) => x.cle === j.type);
  const demande = j.type === "demande";
  const montant = nombreM(j.montant);
  const maj = (f: (x: any) => any, aussitot = false) => majListe(o, "journal", j.id, f, aussitot);
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`${t?.un || "Entrée"} : ${j.texte}`}
      sur={`MISE EN PLACE · Journal · ${t?.un || ""}`}
      statut={
        <>
          <DalIcone nom={iconeEntree(j)} taille={14} />
          {j.clos_le ? `Clos le ${leJ(j.clos_le)}` : demande ? (j.validee_le ? "Accord écrit reçu" : montant != null ? "Chiffrée, en attente de son accord écrit" : "À chiffrer par Teo") : "Ouvert"}
        </>
      }
      nav={nav}
      titre={j.texte}
      chiffre={demande && montant != null ? euros(montant) : undefined}
      echeance={j.pour_le && !j.clos_le ? { texte: `Pour le ${leJ(j.pour_le)}` } : null}
      notes={demande ? <Note teinte="gris">Une demande en plus du plan est chiffrée par Teo, puis validée par écrit par le client avant d&apos;être construite.</Note> : undefined}
      actions={
        <>
          {demande && !j.validee_le && montant != null && !j.clos_le ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => void maj((x) => ({ ...x, validee_le: iso() }), true)}>
              Accord écrit reçu
            </button>
          ) : null}
          {demande && j.validee_le ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => void maj((x) => ({ ...x, validee_le: null }), true)}>
              Retirer l&apos;accord
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => void maj((x) => ({ ...x, clos_le: x.clos_le ? null : iso() }), true)}>
            {j.clos_le ? "Rouvrir" : "Clore"}
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Quoi" valeur={j.texte} changer={(v) => void maj((x) => ({ ...x, texte: v }))} />
      <Champ libelle="Qui s'en occupe" valeur={j.qui} aide="Un nom, chez lui ou chez nous" changer={(v) => void maj((x) => ({ ...x, qui: v }))} />
      <Champ libelle="Pour le" type="date" valeur={j.pour_le || ""} changer={(v) => void maj((x) => ({ ...x, pour_le: v || null }))} />
      {demande ? (
        <Champ
          libelle="Chiffrage (€ HT)"
          largeur="court"
          valeur={j.montant ?? ""}
          aide="Fixé par Teo"
          changer={(v) => void maj((x) => ({ ...x, montant: v, chiffre_le: nombreM(v) != null ? x.chiffre_le || iso() : null }))}
        />
      ) : null}
      {demande && j.validee_le ? <Note teinte="gris">{`Accord écrit reçu le ${leJ(j.validee_le)} : elle peut se construire.`}</Note> : null}
    </CarteCentrale>
  );
}
