/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* ═════════════════════════════════════════════════════════════════════
   Le suivi mensuel du client, une fois Omega en service (étape 14 du parcours, la dernière ; 06/12/2026, après la
   recherche des étapes suivantes que Teo a demandée : « lance la construction sans me redemander »).

   Ses réglages (REGLAGES_SUIVI) : un point par mois de 30 minutes avec le dirigeant, un bilan tous les trois mois, trois
   états de santé. La valeur se prouve contre la base de la synthèse d'audit (les heures par mois de chaque problème,
   le coût d'une heure) ; les heures réelles se notent au point, avec leur source. Rien ne se devine.

   Quatre vues, quatre pages d'espace2 différentes (origin/main, components/espace2 ; Teo, 06/12 : ne pas reprendre
   toujours les mêmes) ; rien de dessiné à la main :
     Le mois                    la page d'un cycle de Linear (Utilisation.tsx, ../lin/linear-cycle.css) : le cycle est
                                le mois ; la liste groupée à gauche, la carte du cycle à droite.
     La santé (interne)         la page d'un projet de Linear, telle qu'Offload la reprend pour un compte à risque
                                (offload/ComptesRisque.tsx, ../lin/lin.css, ../offload/offload.css) ; l'interlocuteur
                                et l'abonnement s'y changent.
     L'historique               les rapports de Plain dans le gabarit Linear (lin/Rapports.tsx, ../lin/Rapports.tsx).
     Améliorations et demandes  My issues de Linear, tel que Lorani le reprend (lorani/AViser.tsx, ../lorani/lor-viser.css).
   Le point du mois et chaque élément s'ouvrent dans la carte au milieu (../lin/CarteCentrale.tsx).

   Tout s'écrit dans la ligne du client de equipe_suivis_mensuels (base/026), 0,7 s après la dernière frappe. Le calcul
   est dans src/lib/suivi-mensuel.js. La santé reste interne : elle ne part dans aucun mail. Claude prépare
   (ranger_suivi_mensuel) mais ne note ni une mesure, ni une note, ni un montant, ni un point tenu, ni un envoi, ni un
   accord, et n'envoie rien.
   ═════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { naviguer } from "../../lien";
import { CarteCentrale, type NavCarte } from "./pont";
import { JalonDirection, ResultatsDuMois } from "./JalonDirection"; // lot 4
import { Note } from "./pont";
import { ArrowRight, Bot, Building2, Check, ChevronDown, ChevronRight, Clock, Euro, ExternalLink, Layers, ListFilter, Mail, MessageSquare, PanelRight, PenLine, Sparkles, TriangleAlert, UserRound } from "lucide-react";
import { CarteDroite, IconePriorite, Menu, MenuActions, MenuOptions, type Option } from "./pont";
import { IconeCalendrier, IconeSante as IconeSanteLin, IconeStatutProjet, type EtatProjet } from "../../lin/icones";
import { AvisRapport, CarteRapport, CourbeRapport, Rapport, SectionRapport, TableauRapport } from "./Rapports";
import { IconeAffichage, IconeCalendrierLor, IconeLin, IconePlus, IconePrioriteLor, IconeStatutTicket, type StatutTicket } from "../../lorani/lor-icones";
import { DalIcone, type NomDalIcone } from "./pont";
import { useDepot, useEtat } from "../../../donnees/depot.js";
import { dire } from "../../../coquille/Communs.jsx";
import { cleJour, jourCourt } from "../../../lib/dates.js";
import { heuresLisibles } from "../../../lib/synthese-audit.js";
import {
  ETATS_DEMANDE,
  ETATS_SANTE,
  ORIGINES,
  QUESTION_SATISFACTION,
  REGLAGES_SUIVI,
  completerEntree,
  deMois,
  entreeVide,
  estBilan,
  etatDemande,
  etatPourLeMois,
  etatSuiviMensuel,
  leJour,
  moisSuivant,
  nomSeul,
  nombre,
  nouvelId,
  preparerSuiviMensuel,
  volumesDe,
} from "../../../lib/suivi-mensuel.js";

/* les aides de src/lib/suivi-mensuel.js sont du JavaScript : leurs résultats se lisent sans type */
const etatS = etatSuiviMensuel as (client: any, d: any, maintenant?: Date) => any;
const etatMois = etatPourLeMois as (client: any, d: any, cle: string, maintenant?: Date) => any;
const nombreS = nombre as (v: any) => number | null;
const leJ = leJour as (v: any) => string;
const heures = heuresLisibles as (h: number | null) => string;
const deM = deMois as (cle: string) => string;
const nomM = nomSeul as (cle: string) => string;
const moisApres = moisSuivant as (cle: string, n?: number) => string;
const volumesM = volumesDe as (entree: any) => { lignes: any[]; traites: number | null; taux: number | null };

const le = (v: string | null | undefined) => (v ? jourCourt(v).toLowerCase() : "");
/* la colonne des dates d'un cycle de Linear fait 60 px : « 25 nov. », sans le jour de la semaine */
const leCourt = (v: string | null | undefined) => (v ? new Date(v).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : "");
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const tableau = (v: any): any[] => (Array.isArray(v) ? v : []);
const objet = (v: any) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const majuscule = (t: string) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
const iso = () => new Date().toISOString();
const eur = (n: number | null) => (n == null ? "—" : `${Math.round(n).toLocaleString("fr-FR")} €`);
const eurHT = (n: number | null) => (n == null ? "" : `${n.toLocaleString("fr-FR")} € HT`);
const ATTENTE = 700;
const NOUVEL_ESSAI = 4000;
const COLONNES = ["mois", "ameliorations", "demandes", "incidents", "interlocuteur", "abonnement"];
const VERT = "var(--ef-emerald)";
const AMBRE = "var(--ef-amber)";
const ROUGE = "var(--ef-red)";
const lienPoste = (client: any, poste: string) => `/clients/${client.id}?onglet=suivi-mensuel&poste=${poste}&etape=suivi-mensuel`;
/* le mois demandé par un lien de l'historique (&mois=AAAA-MM), lu dans l'ancre */
const moisDuLien = () => {
  const m = new URLSearchParams(window.location.hash.split("?")[1] || "").get("mois");
  return m && /^\d{4}-(0[1-9]|1[0-2])$/.test(m) ? m : null;
};

export function SuiviMensuelEquipe({ client, poste }: { client: any; poste: string | null }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const [occupe, setOccupe] = useState(false);
  const dossier = { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], demarrages: etat.demarrages || [], suivis: etat.suivis || [] };
  const e = etatS(client, dossier);
  const brute = e.sm ? tableau(etat.suivis).find((s: any) => s.id === e.sm.id) : null;
  if (!brute && poste === "jalon") return <JalonDirection o={{ client, e, brute: null }} Champ={Champ} />; // lot 4
  if (!brute) {
    const avant = e.demarrage ? `/clients/${client.id}?onglet=demarrage&poste=bascule&etape=demarrage` : `/clients/${client.id}?onglet=mise-en-place&poste=tableau&etape=mise-en-place`;
    const preparer = async () => {
      setOccupe(true);
      try {
        await depot.creerSuiviMensuel({ client_id: client.id, ...preparerSuiviMensuel({ client, e }) });
        dire("Suivi mensuel préparé : le premier point se tient ce mois-ci");
      } catch (err: any) {
        dire(`Le suivi mensuel n'a pas pu être préparé : ${err.message}`, { erreur: true });
      } finally {
        setOccupe(false);
      }
    };
    const chiffres = e.perimetre.problemes.filter((p: any) => p.base != null).length;
    return (
      <div className="flex flex-col gap-4">
        <div className="cn-card flex min-w-0 flex-col px-4">
          <div className="flex flex-col gap-1 py-2 text-pretty text-muted-foreground text-sm">
            <strong className="font-medium">{!e.enService ? "Omega n'est pas encore en service" : "Le suivi mensuel n'est pas encore préparé"}</strong>
            <span>
              {!e.enService
                ? e.demarrage
                  ? "Le suivi mensuel commence le jour de la bascule, une fois le go donné dans le démarrage. "
                  : "Le suivi mensuel commence au feu vert du lot 1, dans la mise en place. "
                : `En service depuis le ${leJ(e.enService)}. Chaque mois, un point de ${REGLAGES_SUIVI.dureePoint} minutes avec le dirigeant : les heures de ${pluriel(chiffres, "problème chiffré", "problèmes chiffrés")} à l'audit, ce que les agents ont préparé, ce qui coince, les améliorations du mois ; tous les ${REGLAGES_SUIVI.bilanTousLes} mois, le bilan du trimestre. `}
              {!e.enService ? (
                <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => naviguer(avant)}>
                  {e.demarrage ? "Ouvrir le démarrage" : "Ouvrir la mise en place"}
                </button>
              ) : (
                <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" disabled={occupe} onClick={() => void preparer()}>
                  Préparer le suivi mensuel
                </button>
              )}
            </span>
          </div>
        </div>
      </div>
    );
  }
  return <Contenu key={brute.id} client={client} sm={brute} poste={poste} etat={etat} />;
}

/* ═════════ l'enregistrement, comme la mise en place : 0,7 s après la dernière frappe, colonne par colonne ═════════ */
function useSm(sm: any) {
  const depot = useDepot() as any;
  const [ligne, setLigne] = useState<any>(sm);
  const [etat, setEtat] = useState<"repos" | "attente" | "ecrit" | "erreur">("repos");
  const derniere = useRef<any>(sm);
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
          await depot.modifierSuiviMensuel(sm.id, champs);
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
    const differente = COLONNES.some((c) => JSON.stringify(sm[c] ?? null) !== JSON.stringify(derniere.current[c] ?? null));
    if (!differente) return;
    derniere.current = sm;
    setLigne(sm);
  }, [sm]);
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
type Outils = { client: any; e: any; brute: any; dossier: any; changer: Changer; membre: string | null; dit: string };

const majListe = (o: Outils, colonne: string, id: string, f: (x: any) => any, aussitot = false) =>
  o.changer(colonne, (v: any) => tableau(v).map((x: any) => (x.id === id ? f(x) : x)), { aussitot });
const ajouterListe = (o: Outils, colonne: string, x: any) => o.changer(colonne, (v: any) => [...tableau(v), x], { aussitot: true });
/* l'entrée d'un mois, telle qu'elle est écrite (les saisies gardent leur virgule) : créée au premier geste */
const entreeBrute = (o: Outils, cle: string) => completerEntree(tableau(o.brute.mois).find((x: any) => x.mois === cle) || entreeVide(cle, o.e), o.e);
const majMois = (o: Outils, cle: string, f: (x: any) => any, aussitot = false) =>
  o.changer(
    "mois",
    (v: any) => {
      const liste = tableau(v);
      const i = liste.findIndex((x: any) => x.mois === cle);
      const suite = f(completerEntree(i >= 0 ? liste[i] : entreeVide(cle, o.e), o.e));
      return i >= 0 ? liste.map((x: any, j: number) => (j === i ? suite : x)) : [...liste, suite].sort((a: any, b: any) => String(a.mois).localeCompare(String(b.mois)));
    },
    { aussitot },
  );

function Contenu({ client, sm, poste, etat }: { client: any; sm: any; poste: string | null; etat: any }) {
  const { ligne, changer, etat: ecrit } = useSm(sm);
  const dossier = { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], demarrages: etat.demarrages || [], suivis: [ligne] };
  const e = etatS(client, dossier);
  const DIT = { repos: "", attente: "Enregistrement…", ecrit: "Enregistré", erreur: "Non enregistré, nouvel essai…" };
  const o: Outils = { client, e, brute: ligne, dossier, changer, membre: etat.membre?.nom || null, dit: DIT[ecrit] };
  if (poste === "historique") return <Historique o={o} />;
  if (poste === "ameliorations") return <Ameliorations o={o} />;
  if (poste === "sante") return <Sante o={o} />;
  if (poste === "jalon") return <JalonDirection o={o} Champ={Champ} />; // lot 4
  return <LeMois o={o} />;
}

/* ═════════ briques communes ═════════ */
/* un champ de la carte d'une tâche d'« À faire » (dal-mi-carte-champ) */
function Champ({ libelle, valeur, changer, aide, type = "text", largeur, min, max }: { libelle: string; valeur: any; changer: (v: string) => void; aide?: string; type?: string; largeur?: "court"; min?: number; max?: number }) {
  return (
    <label className="flex flex-col gap-2 text-sm" data-largeur={largeur}>
      <span>{libelle}</span>
      <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" type={type} value={valeur ?? ""} placeholder={aide} min={min} max={max} onChange={(ev) => changer(ev.target.value)} />
    </label>
  );
}

/* la navigation ‹ › de la carte au milieu, sur une liste */
function navSur(position: number, total: number, aller: (i: number) => void): NavCarte | null {
  if (position < 0) return null;
  return { position: position + 1, total, precedente: position > 0 ? () => aller(position - 1) : undefined, suivante: position < total - 1 ? () => aller(position + 1) : undefined };
}

/* les mois du suivi, du premier au mois courant, le plus récent d'abord */
function lesMois(e: any): string[] {
  const liste: string[] = [];
  for (let m = e.premier; m && m <= e.moisCourant && liste.length < 36; m = moisApres(m)) liste.push(m);
  for (const x of e.serie) if (!liste.includes(x.mois)) liste.push(x.mois);
  return liste.sort().reverse();
}

/* « Le point de novembre », « Le bilan du trimestre de décembre » */
const titreDuMois = (cle: string, bilan: boolean) => `${bilan ? "Le bilan du trimestre" : "Le point"} ${deM(cle)}`;
const lienMail = (o: Outils, cle: string, bilan: boolean) => `/mail?sm=${o.brute.id}&doc=${bilan ? "trimestre" : "mois"}&mois=${cle}`;

/* ═════════ 1. Le mois : la page d'un cycle de Linear (components/espace2/Utilisation.tsx, gabarit ../lin/linear-cycle.css) ═════════
   Le cycle est le mois. La barre du titre porte le fil « Suivi mensuel › Mois › Novembre ▾ » (le sélecteur de cycle de Linear) ;
   la liste à gauche est groupée comme les tickets d'un cycle : contre la base de l'audit, ce que les agents ont préparé, ce qui
   coince, les améliorations du mois, les demandes en plus, la suite du plan ; le panneau de droite est la carte du cycle :
   pastilles, titre, résumé, « Progress » (trois chiffres, courbes cumulées depuis le premier point, axe) et ses onglets de
   répartition. Une ligne de la base ou des agents ouvre la carte du point ; les autres mènent à leur page. Seul changement :
   un point par mois au lieu d'un par jour (les bandes des week-ends n'ont plus d'objet). */
function IconeCycle() {
  return (
    <svg className="" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6.6 5.6v4.8L10.4 8z" fill="currentColor" />
    </svg>
  );
}

function useLargeur<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [l, setL] = useState(403);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const lire = () => setL(Math.max(120, Math.round(el.getBoundingClientRect().width)));
    lire();
    const ro = new ResizeObserver(lire);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, l];
}

type SerieCycle = { libelle: string; valeurs: number[] };
/* le graphique du cycle : la base (gris, aire), le passé (jaune), le rendu (bleu), le repère du dernier mois */
function GraphiqueCycle({ scope, jaune, bleu, libelle }: { scope: SerieCycle; jaune: SerieCycle; bleu: SerieCycle; libelle: string }) {
  const [ref, L] = useLargeur<HTMLDivElement>();
  const H = 169;
  const n = scope.valeurs.length;
  const max = Math.max(1, ...scope.valeurs, ...jaune.valeurs, ...bleu.valeurs);
  const x = (i: number) => (n > 1 ? (i / (n - 1)) * L : L);
  const y = (v: number) => H - 0.5 - (Math.max(0, v) / max) * (H - 1);
  const trace = (s: number[]) => s.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const aire = (s: number[]) => `${trace(s)} L${L},${H} L0,${H} Z`;
  const dernier = n - 1;
  return (
    <figure className="flex flex-col gap-2" ref={ref}>
      <svg viewBox={`0 0 ${L} ${H}`} width={L} height={H} role="img" aria-label={libelle}>
        <path d={aire(scope.valeurs)} fill="var(--lin-survol)" />
        <path d={trace(scope.valeurs)} fill="none" stroke="var(--lin-graph-gris)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={aire(bleu.valeurs)} fill="var(--lin-graph-bleu)" fillOpacity="0.12" />
        <path d={trace(jaune.valeurs)} fill="none" stroke="var(--lin-graph-jaune)" strokeWidth="1.5" strokeLinejoin="round" />
        <path d={trace(bleu.valeurs)} fill="none" stroke="var(--lin-graph-bleu)" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1={x(dernier)} x2={x(dernier)} y1={0} y2={H} stroke="var(--lin-graph-gris)" strokeWidth="1" strokeOpacity="0.5" />
        <line x1={0} x2={L} y1={H - 0.5} y2={H - 0.5} stroke="var(--lin-trait)" strokeWidth="1" />
        <circle cx={x(dernier)} cy={y(jaune.valeurs[dernier] ?? 0)} r="4" fill="var(--lin-graph-jaune)" />
        <circle cx={x(dernier)} cy={y(bleu.valeurs[dernier] ?? 0)} r="4" fill="var(--lin-graph-bleu)" />
      </svg>
    </figure>
  );
}

/* l'axe : le début, le dernier mois, et les mois entre les deux */
function AxeCycle({ etiquettes }: { etiquettes: string[] }) {
  const n = etiquettes.length;
  return (
    <div className="" aria-hidden="true">
      <span data-pos="debut">{etiquettes[0]}</span>
      {etiquettes.slice(1, -1).map((t, i) => {
        const p = (i + 1) / (n - 1);
        return p > 0.08 && p < 0.92 ? (
          <span key={i} data-pos="milieu" style={{ left: `${p * 100}%` }}>
            {t}
          </span>
        ) : null;
      })}
      {n > 1 ? <span data-pos="fin">{etiquettes[n - 1]}</span> : null}
    </div>
  );
}

/* l'anneau de part d'une ligne de répartition (16 px, comme sur Linear) */
function AnneauPart({ part }: { part: number }) {
  const r = 6;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r={r} fill="none" stroke="var(--lin-trait)" strokeWidth="1.6" />
      {part > 0 ? (
        <circle cx="8" cy="8" r={r} fill="none" stroke="var(--lin-graph-bleu)" strokeWidth="1.6" strokeDasharray={`${(Math.min(100, part) / 100) * c} ${c}`} strokeLinecap="round" transform="rotate(-90 8 8)" />
      ) : null}
    </svg>
  );
}

const icone16 = (I: typeof Clock) => <I width={16} height={16} strokeWidth={1.8} aria-hidden="true" />;
const pctTexte = (p: number | null) => (p == null ? "—" : `${Math.round(p)} %`);
const pctDe = (a: number | null | undefined, b: number | null | undefined) => (a != null && b ? (a / b) * 100 : null);
const dernierJour = (cle: string) => {
  const [a, m] = cle.split("-").map(Number);
  return `${cle}-${String(new Date(a, m, 0).getDate()).padStart(2, "0")}`;
};

type LigneCycle = { id: string; ref: string; etat: EtatProjet; etatLibelle: string; titre: string; pilule?: string | null; montant?: string; date?: string; passe?: boolean; aTraiter?: boolean; ouvrir: () => void };
type GroupeCycle = { cle: string; titre: string; icone: React.ReactNode; teinte?: string; badge?: string | null; lignes: LigneCycle[]; ouvrir: () => void; ouvrirLibelle: string; vide: string };
type MesureCycle = "heures" | "euros" | "dossiers";

function LeMois({ o }: { o: Outils }) {
  const { e, client } = o;
  const [cle, setCle] = useState<string>(() => moisDuLien() || e.moisCourant);
  const [carte, setCarte] = useState<boolean>(() => Boolean(moisDuLien()));
  /* un lien de l'historique vers un mois (&mois=AAAA-MM) ouvre ce mois et sa carte, même si la page est déjà ouverte */
  useEffect(() => {
    const lire = () => {
      const m = moisDuLien();
      if (m) (setCle(m), setCarte(true));
    };
    window.addEventListener("hashchange", lire);
    return () => window.removeEventListener("hashchange", lire);
  }, []);
  const [replies, setReplies] = useState<Set<string>>(() => new Set());
  const [filtre, setFiltre] = useState<string | null>(null);
  const [sansPanneau, setSansPanneau] = useState(false);
  const [mesure, setMesure] = useState<MesureCycle>("heures");
  const [repartition, setRepartition] = useState<"problemes" | "agents">("problemes");
  const em = cle === e.moisCourant ? e : etatMois(client, o.dossier, cle);
  const v = em.valeurMois;
  const entree = em.entree;
  /* le mois choisi seulement : un mois sans point montre ses lignes « à relever », jamais les chiffres d'un autre mois */
  const vol = volumesM(entree || entreeVide(cle, e));
  const lignesMois: any[] = v?.lignes || e.perimetre.problemes.map((p: any) => ({ ...p, mesure: null, gain: null, source: "" }));
  const mois = lesMois(e);
  const tenu = Boolean(entree?.point_le);
  const ouvrirPoint = () => setCarte(true);
  const versAmeliorations = () => naviguer(lienPoste(client, "ameliorations"));
  const versMep = () => naviguer(`/clients/${client.id}?onglet=mise-en-place&poste=tableau&etape=mise-en-place`);
  const numero = (liste: any[], x: any, l: string) => `${l}${liste.indexOf(x) + 1}`;
  const brAm = tableau(o.brute.ameliorations);
  const brInc = tableau(o.brute.incidents);
  const brDem = tableau(o.brute.demandes);
  const ls = e.lotSuivant;

  /* ce qui manque pour que les chiffres tiennent, sous la barre d'outils (la place de lcy-note) */
  const avis: string[] = [];
  if (v?.sansSource?.length) avis.push(`Heures notées sans leur source : ${v.sansSource.join(", ")}. Chaque heure se note avec la sienne.`);
  if (tenu && v?.manquent?.length) avis.push(`Heures à relever : ${v.manquent.join(", ")}.`);
  if (e.perimetre.provisoire) avis.push("Aucun lot n'a encore son feu vert : la base suivie est celle du lot 1.");
  if (e.cout == null) avis.push("Le coût d'une heure n'est pas posé dans la synthèse de l'audit : les heures rendues ne se disent pas en euros.");

  const groupes: GroupeCycle[] = [
    {
      cle: "base",
      titre: "Contre la base de l'audit",
      icone: icone16(Clock),
      teinte: "bleu",
      badge: v?.gain != null ? `${heures(v.gain)} rendues` : null,
      lignes: lignesMois
        .filter((l: any) => l.base != null)
        .map((l: any) => ({
          id: l.code,
          ref: l.code,
          etat: l.mesure == null ? "planifie" : "fait",
          etatLibelle: l.mesure == null ? "À relever" : "Relevé",
          titre: l.titre,
          pilule: l.mesure != null && !l.source ? "sans source" : l.gain != null && l.gain < 0 ? "plus qu'à l'audit" : null,
          montant: l.mesure != null ? `${heures(l.mesure)} / ${heures(l.base)}` : `à relever / ${heures(l.base)}`,
          date: l.gain != null ? `${l.gain >= 0 ? "−" : "+"}${heures(Math.abs(l.gain))}` : "—",
          passe: l.gain != null && l.gain < 0,
          aTraiter: tenu && l.mesure == null,
          ouvrir: ouvrirPoint,
        })),
      ouvrir: ouvrirPoint,
      ouvrirLibelle: tenu ? "Ouvrir le point" : "Remplir le point",
      vide: "Aucun problème du périmètre n'a d'heures relevées lors de l'audit.",
    },
    {
      cle: "agents",
      titre: "Ce que les agents ont préparé",
      icone: icone16(Bot),
      badge: vol.taux != null ? `${vol.taux} % sans retouche` : null,
      lignes: vol.lignes.map((x: any, i: number) => ({
        id: x.agent,
        ref: `AG${i + 1}`,
        etat: x.traites == null ? "planifie" : "fait",
        etatLibelle: x.traites == null ? "À relever" : "Relevé",
        titre: x.agent,
        montant: x.traites != null ? pluriel(x.traites, "dossier", "dossiers") : "à relever",
        date: x.taux != null ? `${x.taux} %` : "—",
        ouvrir: ouvrirPoint,
      })),
      ouvrir: ouvrirPoint,
      ouvrirLibelle: tenu ? "Ouvrir le point" : "Remplir le point",
      vide: "Les agents de la mise en place s'ajoutent au point du mois.",
    },
    {
      cle: "coince",
      titre: "Ce qui coince",
      icone: icone16(TriangleAlert),
      teinte: "rouge",
      lignes: e.incidents.ouverts.map((x: any) => {
        const jours = x.le ? Math.max(0, Math.round((new Date().getTime() - new Date(x.le).getTime()) / 86400000)) : 0;
        const long = jours > REGLAGES_SUIVI.incidentLong;
        return {
          id: x.id,
          ref: numero(brInc, x, "C"),
          etat: "en-cours" as EtatProjet,
          etatLibelle: "Ouvert",
          titre: x.texte,
          pilule: long ? `plus de ${REGLAGES_SUIVI.incidentLong} jours` : null,
          montant: x.le ? `${jours} j` : "",
          date: x.le ? leCourt(x.le) : "—",
          passe: long,
          aTraiter: long,
          ouvrir: versAmeliorations,
        };
      }),
      ouvrir: versAmeliorations,
      ouvrirLibelle: "Ouvrir les améliorations et demandes",
      vide: "Rien ne coince.",
    },
    {
      cle: "ameliorations",
      titre: `Les améliorations ${deM(cle)}`,
      icone: icone16(Sparkles),
      teinte: "jaune",
      lignes: [
        ...em.ameliorations.duMois.map((a: any) => ({ a, fait: false })),
        ...em.ameliorations.faitesDuMois.map((a: any) => ({ a, fait: true })),
      ].map(({ a, fait }: any) => ({
        id: a.id,
        ref: numero(brAm, a, "A"),
        etat: (fait ? "fait" : "en-cours") as EtatProjet,
        etatLibelle: fait ? "Faite" : "En cours",
        titre: a.texte,
        pilule: ORIGINES.find((y: any) => y.cle === a.origine)?.libelle || null,
        date: fait ? leCourt(a.faite_le) : "—",
        ouvrir: versAmeliorations,
      })),
      ouvrir: versAmeliorations,
      ouvrirLibelle: "Ouvrir les améliorations et demandes",
      vide: `Aucune amélioration prévue ${deM(cle)} : elles se tirent de la liste, une à ${REGLAGES_SUIVI.ameliorationsParMois} par mois.`,
    },
    {
      cle: "demandes",
      titre: "Les demandes en plus du plan",
      icone: icone16(Euro),
      lignes: [...e.demandes.a_chiffrer, ...e.demandes.chiffree, ...e.demandes.validee].map((d: any) => {
        const et = etatDemande(d);
        const montant = nombreS(d.montant);
        return {
          id: d.id,
          ref: numero(brDem, d, "D"),
          etat: (et === "a_chiffrer" ? "planifie" : "en-cours") as EtatProjet,
          etatLibelle: ETATS_DEMANDE.find((x: any) => x.cle === et)?.libelle || "",
          titre: d.texte,
          pilule: et === "chiffree" ? "accord écrit attendu" : et === "validee" ? "en construction" : null,
          montant: montant == null ? "à chiffrer" : eurHT(montant),
          date: d.chiffre_le ? leCourt(d.chiffre_le) : "—",
          ouvrir: versAmeliorations,
        };
      }),
      ouvrir: versAmeliorations,
      ouvrirLibelle: "Ouvrir les améliorations et demandes",
      vide: "Aucune demande en plus du plan.",
    },
    {
      cle: "suite",
      titre: ls ? `La suite du plan · Lot ${ls.numero} · ${ls.nom}` : "La suite du plan",
      icone: icone16(Layers),
      teinte: "gris",
      badge: ls ? "repasse par la mise en place" : null,
      lignes: ls
        ? tableau(ls.problemes).map((p: any) => ({
            id: p.code,
            ref: p.code,
            etat: "planifie" as EtatProjet,
            etatLibelle: "Pas encore en service",
            titre: p.titre,
            montant: p.heures != null ? `${heures(p.heures)} / mois` : "non chiffré",
            date: "",
            ouvrir: versMep,
          }))
        : [],
      ouvrir: versMep,
      ouvrirLibelle: "Ouvrir la mise en place",
      vide: "Tous les lots du plan sont en service.",
    },
  ];
  const visibles = filtre ? groupes.filter((g) => g.cle === filtre) : groupes;
  const nbLignes = visibles.reduce((n, g) => n + g.lignes.length, 0);
  const basculer = (k: string) =>
    setReplies((r) => {
      const n = new Set(r);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
  const optionsGroupes: Option[] = [
    { cle: "tous", libelle: "Tous les groupes", coche: !filtre, action: () => setFiltre(null) },
    ...groupes.map((g) => ({ cle: g.cle, libelle: g.titre, icone: g.icone, meta: String(g.lignes.length), coche: filtre === g.cle, action: () => setFiltre(g.cle) })),
  ];
  const liens: Option[] = [
    { cle: "point", libelle: tenu ? "Ouvrir le point" : "Remplir le point", icone: icone16(PenLine), action: ouvrirPoint },
    { cle: "mail", libelle: entree?.envoye_le ? "Revoir le mail envoyé" : "Ouvrir le mail", icone: icone16(Mail), action: () => naviguer(lienMail(o, cle, em.bilan)) },
    { cle: "sante", libelle: "La santé du client", icone: icone16(UserRound), action: () => naviguer(lienPoste(client, "sante")) },
    { cle: "historique", libelle: "L'historique", icone: <IconeCycle />, action: () => naviguer(lienPoste(client, "historique")) },
  ];

  /* « Progress » : trois chiffres du mois, et leurs courbes cumulées depuis le premier point */
  const moisGraphe = mois.filter((m) => m <= cle).reverse().slice(-12);
  const accordsDe = (lignes: any[]) => lignes.filter((x) => x.traites != null && x.accords != null).reduce((n, x) => n + x.accords, 0);
  const parMois = moisGraphe.map((m) => {
    const x = e.serie.find((s: any) => s.mois === m);
    const val = x?.valeur?.gain != null ? x.valeur : null;
    const vm = volumesM(x?.entree);
    const acc = accordsDe(vm.lignes);
    return { base: val?.base ?? 0, passe: val?.mesure ?? 0, rendu: val?.gain ?? 0, traites: vm.traites ?? 0, accords: acc, retouches: Math.max(0, (vm.traites ?? 0) - acc) };
  });
  const cumul = (k: keyof (typeof parMois)[number], f = 1) => [0, ...parMois.reduce((acc: number[], x) => [...acc, (acc[acc.length - 1] || 0) + x[k] * f], [])];
  const accordsMois = accordsDe(vol.lignes);
  const baseMois = v?.mesurees.length ? v.base : lignesMois.filter((l: any) => l.base != null).reduce((n: number, l: any) => n + l.base, 0);
  const c = e.cout || 0;
  const mesures: { cle: MesureCycle; libelle: string }[] = [
    { cle: "heures", libelle: "Heures" },
    ...(e.cout != null ? [{ cle: "euros" as MesureCycle, libelle: "En euros" }] : []),
    { cle: "dossiers", libelle: "Dossiers des agents" },
  ];
  const fmtH = (n: number | null) => (n == null ? "—" : heures(n));
  const fmtE = (n: number | null) => (n == null ? "—" : eur(n));
  const progres =
    mesure === "dossiers"
      ? {
          chiffres: [
            { libelle: "Préparés", valeur: vol.traites, texte: vol.traites != null ? String(vol.traites) : "—" },
            { libelle: "Retouchés", valeur: vol.traites != null ? vol.traites - accordsMois : null, texte: vol.traites != null ? String(vol.traites - accordsMois) : "—" },
            { libelle: "Sans retouche", valeur: vol.traites != null ? accordsMois : null, texte: vol.traites != null ? String(accordsMois) : "—" },
          ],
          series: [cumul("traites"), cumul("retouches"), cumul("accords")],
        }
      : {
          chiffres: [
            { libelle: "Base de l'audit", valeur: baseMois, texte: mesure === "euros" ? fmtE(baseMois * c) : fmtH(baseMois) },
            { libelle: "Passées", valeur: v?.mesurees.length ? v.mesure : null, texte: v?.mesurees.length ? (mesure === "euros" ? fmtE(v.mesure * c) : fmtH(v.mesure)) : "—" },
            { libelle: "Rendues", valeur: v?.gain ?? null, texte: v?.gain != null ? (mesure === "euros" ? fmtE(v.gain * c) : fmtH(v.gain)) : "—" },
          ],
          series: [cumul("base", mesure === "euros" ? c : 1), cumul("passe", mesure === "euros" ? c : 1), cumul("rendu", mesure === "euros" ? c : 1)],
        };
  const etiquettesGraphe = ["Début", ...moisGraphe.map((m) => majuscule(nomM(m)))];
  const libelleMesure = mesures.find((x) => x.cle === mesure)?.libelle || "Heures";
  const parts =
    repartition === "problemes"
      ? (v?.mesurees || []).map((l: any) => ({ cle: l.code, nom: `${l.code} · ${l.titre}`, icone: icone16(Clock), pct: pctDe(Math.max(0, l.gain), l.base) ?? 0, de: `${heures(l.base)}`, second: l.gain < 0 }))
      : vol.lignes.filter((x: any) => x.traites != null).map((x: any) => ({ cle: x.agent, nom: x.agent, icone: icone16(Bot), pct: x.taux ?? 0, de: String(x.traites), second: x.taux == null }));
  const resume =
    cle === e.moisCourant
      ? `${e.prochaine}.`
      : tenu
        ? `Point ${deM(cle)} tenu le ${leJ(entree.point_le)}${entree.envoye_le ? `, mail envoyé le ${leJ(entree.envoye_le)}` : ""}.`
        : `Aucun point noté ${deM(cle)}.`;
  const bornes = em.bilan ? [majuscule(nomM(em.trimestre.debut)), majuscule(nomM(em.trimestre.fin))] : [le(`${cle}-01`), le(dernierJour(cle))];

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <nav className="flex flex-wrap items-center gap-2 text-sm" aria-label="Fil d'Ariane">
          <button type="button" className="" onClick={() => naviguer(lienPoste(client, "mois"))}>
            <IconeCycle />
            Suivi mensuel
          </button>
          <span className="text-muted-foreground" aria-hidden="true">
            ›
          </span>
          <span className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline">{em.bilan ? "Bilan du trimestre" : "Point du mois"}</span>
          <span className="text-muted-foreground" aria-hidden="true">
            ›
          </span>
          <span className="flex min-w-0 flex-col gap-4">
            <Menu
              largeur={240}
              bouton={(ouvert, basculerMenu) => (
                <button type="button" className="text-muted-foreground text-xs" aria-haspopup="listbox" aria-expanded={ouvert} aria-label={`Mois : ${nomM(cle)}`} onClick={basculerMenu}>
                  <IconeCycle />
                  <span className="min-w-0 truncate">{`${majuscule(nomM(cle))}${cle.slice(0, 4) !== e.moisCourant.slice(0, 4) ? ` ${cle.slice(0, 4)}` : ""}`}</span>
                  <ChevronDown className="flex shrink-0 text-muted-foreground" aria-hidden="true" />
                </button>
              )}
            >
              {(fermer) => (
                <ul className="flex flex-col gap-1" role="listbox" aria-label="Mois">
                  {mois.map((m) => {
                    const x = e.serie.find((s: any) => s.mois === m);
                    const bilan = (estBilan as (p: string, c: string) => boolean)(e.premier, m);
                    return (
                      <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={m} role="option" aria-selected={m === cle}>
                        <button type="button" className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" data-actif={m === cle ? "" : undefined} onClick={() => (fermer(), setCle(m))}>
                          <span className="flex shrink-0 text-muted-foreground">
                            <IconeCycle />
                          </span>
                          <span className="text-muted-foreground text-xs">{`${majuscule(nomM(m))}${m.slice(0, 4) !== e.moisCourant.slice(0, 4) ? ` ${m.slice(0, 4)}` : ""}${bilan ? " · bilan" : ""}`}</span>
                          <span className="text-muted-foreground text-xs">{x?.entree?.point_le ? `tenu le ${le(x.entree.point_le)}` : m === e.moisCourant ? "à tenir" : "aucun point"}</span>
                          {m === cle ? <Check className="flex shrink-0 text-muted-foreground" width={14} height={14} aria-hidden="true" /> : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Menu>
          </span>
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" onClick={ouvrirPoint}>
            <PenLine width={14} height={14} aria-hidden="true" />
            <span>{tenu ? "Le point" : "Remplir le point"}</span>
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" onClick={() => naviguer(lienMail(o, cle, em.bilan))} title={!tenu ? "Le mail se prépare après le point" : undefined}>
            <Mail width={14} height={14} aria-hidden="true" />
            <span>{entree?.envoye_le ? "Mail envoyé" : "Ouvrir le mail"}</span>
          </button>
          <MenuActions titre="Liens de la page" options={liens} rond />
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground text-xs">
          {pluriel(nbLignes, "ligne", "lignes")}
          {o.dit ? <span className="text-muted-foreground text-xs">{` · ${o.dit}`}</span> : null}
        </span>
        <div className="flex min-w-0 flex-col gap-4">
          <MenuOptions rond titre="Filtrer par groupe" libelle="Filtrer par groupe" declencheur={<ListFilter width={14} height={14} aria-hidden="true" />} options={optionsGroupes} aDroite />
          <button
            type="button"
            className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm"
            aria-pressed={!sansPanneau}
            aria-label={sansPanneau ? "Afficher le panneau" : "Masquer le panneau"}
            title={sansPanneau ? "Afficher le panneau" : "Masquer le panneau"}
            onClick={() => setSansPanneau((x) => !x)}
          >
            <PanelRight aria-hidden="true" />
          </button>
        </div>
      </div>

      {avis.length ? (
        <div className="text-pretty text-muted-foreground text-sm">
          <Note teinte="ambre" role="status">
            {avis.join(" ")}
          </Note>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-col gap-4" data-sans-panneau={sansPanneau ? "" : undefined}>
        <div className="flex flex-col">
          {visibles.map((g) => (
            <section key={g.cle} className="flex flex-col" data-replie={replies.has(g.cle) ? "" : undefined} data-teinte={g.teinte}>
              <div className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
                <button type="button" className="flex shrink-0 text-muted-foreground" aria-expanded={!replies.has(g.cle)} aria-label={replies.has(g.cle) ? `Déplier ${g.titre}` : `Replier ${g.titre}`} onClick={() => basculer(g.cle)}>
                  <ChevronDown aria-hidden="true" />
                </button>
                <span className="flex shrink-0 text-muted-foreground" aria-hidden="true">
                  {g.icone}
                </span>
                <div className="font-medium text-sm">
                  <h3 className="font-medium text-sm">{g.titre}</h3>
                  <span className="text-muted-foreground text-xs">{g.lignes.length}</span>
                  {g.badge ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">{g.badge}</span> : null}
                </div>
                <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label={g.ouvrirLibelle} title={g.ouvrirLibelle} onClick={g.ouvrir}>
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
              {replies.has(g.cle) ? null : g.lignes.length ? (
                <ul className="flex flex-col">
                  {g.lignes.map((l) => (
                    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={l.id}>
                      <button type="button" className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" onClick={l.ouvrir}>
                        {l.aTraiter ? <span className="flex shrink-0 text-muted-foreground" role="img" aria-label="À traiter" /> : <span />}
                        <span className="" aria-hidden="true">
                          {g.icone}
                        </span>
                        <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{l.ref}</span>
                        <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                          <IconeStatutProjet etat={l.etat} titre={l.etatLibelle} />
                        </span>
                        <span className="font-medium text-sm">
                          <span>{l.titre}</span>
                          {l.pilule ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">{l.pilule}</span> : null}
                        </span>
                        <span className="">{l.montant ?? ""}</span>
                        <span className="text-muted-foreground text-xs" data-passe={l.passe ? "" : undefined}>
                          {l.date || ""}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-3 text-muted-foreground text-sm">{g.vide}</p>
              )}
            </section>
          ))}
        </div>

        <aside className="cn-card flex min-w-0 flex-col gap-3 px-4" aria-label={`Résumé : ${titreDuMois(cle, em.bilan)}`}>
          <div className="cn-card flex min-w-0 flex-col gap-3 px-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">{tenu ? `Tenu le ${le(entree.point_le)}` : cle === e.moisCourant ? "À tenir" : "Aucun point noté"}</span>
                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                  <span>
                    {bornes[0]}
                    <ArrowRight aria-hidden="true" />
                    {bornes[1]}
                  </span>
                </span>
              </div>
              <div className="font-medium text-sm">
                <div>
                  <IconeCycle />
                  <h2 className="font-medium text-sm">{titreDuMois(cle, em.bilan)}</h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <MenuActions titre="Liens du mois" options={liens} rond />
                </div>
              </div>
              <p className="text-pretty text-muted-foreground text-sm">
                {resume}
                {em.bilan && em.trimestre.heures != null ? ` Sur le trimestre : ${heures(em.trimestre.heures)} rendues${em.trimestre.euros != null ? `, soit ${eur(em.trimestre.euros)}` : ""}.` : ""}
              </p>
            </div>

            <section className="flex flex-col gap-2" aria-label="Progression du mois">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex min-w-0 flex-col gap-4">
                  <Menu
                    largeur={220}
                    bouton={(ouvert, basculerMenu) => (
                      <button type="button" className="flex flex-wrap items-center gap-2" aria-haspopup="listbox" aria-expanded={ouvert} aria-label={`Mesure : ${libelleMesure}`} onClick={basculerMenu}>
                        {libelleMesure}
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M5.2 6.4h5.6L8 9.6z" fill="currentColor" />
                        </svg>
                      </button>
                    )}
                  >
                    {(fermer) => (
                      <ul className="flex flex-col gap-1" role="listbox" aria-label="Mesure">
                        {mesures.map((x) => (
                          <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.cle} role="option" aria-selected={x.cle === mesure}>
                            <button type="button" className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" data-actif={x.cle === mesure ? "" : undefined} onClick={() => (fermer(), setMesure(x.cle))}>
                              <span className="text-muted-foreground text-xs">{x.libelle}</span>
                              {x.cle === mesure ? <Check className="flex shrink-0 text-muted-foreground" width={14} height={14} aria-hidden="true" /> : null}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Menu>
                </span>
              </div>
              <div className="flex min-w-0 flex-col gap-4">
                <dl className="grid gap-4 sm:grid-cols-2">
                  {progres.chiffres.map((k, i) => (
                    <div key={k.libelle} data-teinte={i === 0 ? "gris" : i === 1 ? "jaune" : "bleu"}>
                      <span className="flex shrink-0 text-muted-foreground" aria-hidden="true" />
                      <dt className="text-muted-foreground">{k.libelle}</dt>
                      <dd className="min-w-0">
                        {k.texte}
                        {i > 0 && k.valeur != null ? (
                          <>
                            <span className="flex shrink-0 text-muted-foreground" aria-hidden="true">
                              •
                            </span>
                            <span className="text-muted-foreground text-xs">{pctTexte(pctDe(k.valeur, progres.chiffres[0].valeur))}</span>
                          </>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
                <GraphiqueCycle
                  scope={{ libelle: progres.chiffres[0].libelle, valeurs: progres.series[0] }}
                  jaune={{ libelle: progres.chiffres[1].libelle, valeurs: progres.series[1] }}
                  bleu={{ libelle: progres.chiffres[2].libelle, valeurs: progres.series[2] }}
                  libelle={`${libelleMesure}, cumul depuis le premier point`}
                />
                <AxeCycle etiquettes={etiquettesGraphe} />
                <div className="flex w-fit items-center gap-1 rounded-lg border p-0.5" role="tablist" aria-label="Répartition">
                  {(
                    [
                      ["problemes", "Problèmes"],
                      ["agents", "Agents"],
                    ] as const
                  ).map(([k, lib]) => (
                    <button key={k} type="button" role="tab" className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted" aria-selected={repartition === k} onClick={() => setRepartition(k)}>
                      {lib}
                    </button>
                  ))}
                </div>
                {parts.length ? (
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {parts.map((p: any) => (
                      <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={p.cle}>
                        <span className="min-w-0 truncate" data-second={p.second ? "" : undefined}>
                          <span className="flex shrink-0 text-muted-foreground">{p.icone}</span>
                          <span>{p.nom}</span>
                        </span>
                        <span className="text-muted-foreground text-xs">
                          <AnneauPart part={p.pct} />
                          {repartition === "problemes" ? `${pctTexte(p.pct)} de ${p.de} rendues` : `${pctTexte(p.pct)} de ${p.de} sans retouche`}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="py-3 text-muted-foreground text-sm">{repartition === "problemes" ? "Aucune heure relevée ce mois-là." : "Aucun volume relevé ce mois-là."}</p>
                )}
              </div>
            </section>
          </div>
        </aside>
      </div>
      {carte ? <CartePoint o={o} cle={cle} em={em} fermer={() => setCarte(false)} /> : null}
    </div>
  );
}

/* ═════════ 2. La santé (interne) : la page d'un projet de Linear (components/espace2/offload/ComptesRisque.tsx, la fiche
   d'un compte ; gabarit ../lin/lin.css, retouches ../offload/offload.css) ═════════
   Le client est le projet. Sa santé « On track / At risk / Off track » est bon, à surveiller, à risque. On y retrouve le titre
   et son résumé, la ligne Propriétés (santé, satisfaction, dernier point), l'interlocuteur et ce que paie le client, le
   « Latest update » (l'état du jour, son action, ses chiffres), « Pourquoi il est signalé » (les signaux), « Son rythme » (les
   cinq signaux lus), et à droite les cartes Propriétés, Satisfaction et Activité. Rien de cette page ne part chez le client. */
const SANTE_LIN: Record<string, "bien" | "risque" | "hors" | "neutre"> = { bon: "bien", surveiller: "risque", risque: "hors" };
const TEINTE_SANTE: Record<string, string> = { bon: "vert", surveiller: "jaune", risque: "rouge" };

function ChevronMaj() {
  return (
    <svg className="flex shrink-0 text-muted-foreground" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5.2 6.4h5.6L8 9.6z" fill="currentColor" />
    </svg>
  );
}

/* le losange d'un jalon : contour seul, jaune à 40 % une fois l'étape atteinte */
function Losange({ atteint }: { atteint: boolean }) {
  return (
    <svg className="flex shrink-0 text-muted-foreground" data-atteint={atteint ? "" : undefined} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1.8 12.9 8 8 14.2 3.1 8z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeOpacity={atteint ? 0.4 : 1} />
    </svg>
  );
}

/* un petit formulaire dans un menu de Linear : une ou deux saisies, Enregistrer */
function MenuSaisie({ declencheur, titre, champs, enregistrer }: { declencheur: React.ReactNode; titre: string; champs: { cle: string; libelle: string; aide: string; valeur?: string; decimal?: boolean }[]; enregistrer: (v: Record<string, string>) => void }) {
  const [valeurs, setValeurs] = useState<Record<string, string>>(() => Object.fromEntries(champs.map((c) => [c.cle, c.valeur || ""])));
  return (
    <Menu
      largeur={280}
      bouton={(ouvert, basculer) => (
        <button type="button" className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1 cn-button group/button transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" aria-haspopup="dialog" aria-expanded={ouvert} onClick={basculer}>
          {declencheur}
        </button>
      )}
    >
      {(fermer) => (
        <form
          className=""
          aria-label={titre}
          onSubmit={(ev) => {
            ev.preventDefault();
            enregistrer(valeurs);
            fermer();
          }}
        >
          <p className="cn-card flex min-w-0 flex-col gap-3 px-4 text-muted-foreground text-xs">{titre}</p>
          <div className="cn-card flex min-w-0 flex-col gap-3 px-4 gap-1.5 text-sm">
            {champs.map((c) => (
              <label key={c.cle} className="flex flex-col gap-1.5 font-medium text-sm">
                {c.libelle}
                <span className="flex w-full items-center gap-2 text-muted-foreground">
                  <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={valeurs[c.cle]} placeholder={c.aide} inputMode={c.decimal ? "decimal" : undefined} onChange={(ev) => setValeurs((v) => ({ ...v, [c.cle]: ev.target.value }))} />
                </span>
              </label>
            ))}
            <button type="submit" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm">
              Enregistrer
            </button>
          </div>
        </form>
      )}
    </Menu>
  );
}

function Sante({ o }: { o: Outils }) {
  const { e, client } = o;
  const sante = e.sante;
  const s = sante?.etat || "bon";
  const it = objet(e.sm.interlocuteur);
  const notes = e.serie.filter((x: any) => x.satisfaction != null);
  const derniereNote = notes[notes.length - 1];
  const tenus = e.serie.filter((x: any) => x.entree?.point_le);
  const dernierTenu = tenus[tenus.length - 1];
  const mesures = e.serie.filter((x: any) => x.valeur?.gain != null);
  const [m1, m2] = mesures.slice(-2).length === 2 ? mesures.slice(-2) : [null, mesures[mesures.length - 1] || null];
  const ouverts: any[] = e.incidents.ouverts;
  const versMois = (m?: string) => naviguer(`${lienPoste(client, "mois")}${m ? `&mois=${m}` : ""}`);
  const aujourdhui = cleJour(new Date());

  const changerInterlocuteur = (v: Record<string, string>) => {
    const n = (v.nom || "").trim();
    if (!n) return;
    void o
      .changer(
        "interlocuteur",
        (x: any) => {
          const a = objet(x);
          return a.nom && a.nom !== n ? { nom: n, role: (v.role || "").trim(), depuis: aujourdhui, precedent: { nom: a.nom, jusqu_au: aujourdhui } } : { ...a, nom: n, role: (v.role || "").trim() || a.role || "", depuis: a.depuis || aujourdhui };
        },
        { aussitot: true },
      )
      .then(() => dire("Interlocuteur enregistré"));
  };
  const changerAbonnement = (v: Record<string, string>) => void o.changer("abonnement", nombreS(v.abonnement), { aussitot: true }).then(() => dire("Abonnement enregistré"));

  const optionsSignaux: Option[] = sante?.signaux.length
    ? sante.signaux.map((x: any) => ({ cle: x.cle, libelle: x.court, meta: x.ton === "rouge" ? "à risque" : "à surveiller", icone: <IconePriorite niveau={x.ton === "rouge" ? 1 : 2} titre={x.court} />, action: () => document.getElementById("eq-sm-signaux")?.scrollIntoView({ behavior: "smooth" }) }))
    : [{ cle: "aucun", libelle: "Aucun signal", icone: <IconePriorite niveau={0} titre="Aucun signal" /> }];
  const optionsNotes: Option[] = notes.length
    ? [...notes].reverse().map((x: any) => ({ cle: x.mois, libelle: majuscule(nomM(x.mois)), meta: `${x.satisfaction}/10`, action: () => versMois(x.mois) }))
    : [{ cle: "aucune", libelle: "Aucune note : la question se pose au point" }];
  const optionsPoints: Option[] = lesMois(e).map((m) => {
    const x = e.serie.find((y: any) => y.mois === m);
    return { cle: m, libelle: majuscule(nomM(m)), meta: x?.entree?.point_le ? `tenu le ${le(x.entree.point_le)}` : m === e.moisCourant ? "à tenir" : "aucun point", icone: <IconeCalendrier passe={!x?.entree?.point_le && m !== e.moisCourant} />, action: () => versMois(m) };
  });

  /* les cinq signaux lus, comme « Son rythme » */
  const rythme: [string, string][] = [
    ["Tendance des heures rendues", m1 && m2 ? `${heures(m2.valeur.gain)} en ${nomM(m2.mois)}, ${heures(m1.valeur.gain)} en ${nomM(m1.mois)}` : m2 ? `${heures(m2.valeur.gain)} en ${nomM(m2.mois)}, un seul mois mesuré` : "aucun mois mesuré"],
    ["Ce qui coince", ouverts.length ? `${pluriel(ouverts.length, "incident ouvert", "incidents ouverts")}` : "rien d'ouvert"],
    ["Interlocuteur", it.nom ? `${it.nom}${it.depuis ? `, depuis le ${le(it.depuis)}` : ""}` : "pas encore noté"],
    ["Points tenus", dernierTenu ? `le dernier ${deM(dernierTenu.mois)}, le ${le(dernierTenu.entree.point_le)}` : "aucun point tenu"],
    ["Satisfaction", derniereNote ? `${derniereNote.satisfaction}/10 en ${nomM(derniereNote.mois)}` : "à poser au point"],
  ];

  /* l'activité : les points tenus, les mails envoyés, le changement d'interlocuteur */
  const activite = [
    ...tenus.map((x: any) => ({ cle: `p-${x.mois}`, quoi: `Point ${deM(x.mois)} tenu`, le: x.entree.point_le, fait: true })),
    ...e.serie.filter((x: any) => x.entree?.envoye_le).map((x: any) => ({ cle: `m-${x.mois}`, quoi: `${x.entree.doc === "trimestre" ? "Bilan du trimestre" : "Point du mois"} envoyé`, le: x.entree.envoye_le, fait: true })),
    ...(it.depuis ? [{ cle: "it", quoi: `Interlocuteur : ${it.nom}`, le: it.depuis, fait: false }] : []),
  ].sort((a, b) => String(b.le).localeCompare(String(a.le)));

  const resume = sante
    ? `${sante.libelle} : ${sante.signaux.length ? pluriel(sante.signaux.length, "signal relevé", "signaux relevés") : "aucun signal relevé"}. ${e.enService ? `Omega est en service depuis le ${leJ(e.enService)}.` : ""} Cette page reste interne : la santé ne part dans aucun mail.`
    : "La santé se lit dès le premier point.";

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex min-w-0 flex-col gap-4">
        <article className="min-w-0 truncate">
          <span className="cn-card flex min-w-0 flex-col gap-3 px-4" style={{ background: "color-mix(in srgb, var(--ef-foreground) 18%, transparent)", color: "var(--ef-foreground)" }}>
            <Building2 width={24} height={24} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h1 className="font-semibold text-lg">{client.nom}</h1>
          <p className="text-pretty text-muted-foreground text-sm">{resume}</p>
          <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
            <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">Propriétés</span>
            <MenuOptions
              titre="Pourquoi cet état…"
              teinte={TEINTE_SANTE[s]}
              declencheur={
                <>
                  <IconeSanteLin etat={SANTE_LIN[s]} titre={sante?.libelle} />
                  {sante?.libelle || "—"}
                </>
              }
              options={optionsSignaux}
              largeur={320}
            />
            <MenuOptions
              titre="Satisfaction, mois par mois…"
              declencheur={
                <>
                  <IconePriorite niveau={!derniereNote ? 0 : derniereNote.satisfaction <= 6 ? 1 : derniereNote.satisfaction <= 8 ? 3 : 4} titre="Satisfaction" />
                  {derniereNote ? `Satisfaction ${derniereNote.satisfaction}/10` : "Satisfaction à poser"}
                </>
              }
              options={optionsNotes}
            />
            <MenuOptions
              titre="Les points du mois…"
              declencheur={
                <>
                  <IconeCalendrier passe={!dernierTenu} />
                  {dernierTenu ? `Dernier point le ${le(dernierTenu.entree.point_le)}` : "Aucun point tenu"}
                </>
              }
              options={optionsPoints}
              largeur={300}
            />
          </div>
          <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
            <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">Interlocuteur</span>
            <MenuSaisie
              titre={it.nom ? "Changer d'interlocuteur : l'ancien passe en précédent" : "Noter l'interlocuteur"}
              declencheur={
                <>
                  <UserRound width={16} height={16} aria-hidden="true" />
                  {it.nom ? `${it.nom}${it.role ? ` · ${it.role}` : ""}` : "Noter l'interlocuteur"}
                </>
              }
              champs={[
                { cle: "nom", libelle: "Son nom", aide: "Prénom Nom" },
                { cle: "role", libelle: "Son rôle", aide: "Directrice administrative" },
              ]}
              enregistrer={changerInterlocuteur}
            />
            {it.precedent?.nom ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">{`avant : ${it.precedent.nom}${it.precedent.jusqu_au ? `, jusqu'au ${le(it.precedent.jusqu_au)}` : ""}`}</span> : null}
          </div>
          <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
            <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">Ce qu&apos;il paie</span>
            <MenuSaisie
              titre="Tout ce que le client paie pour Omega par mois, packs compris, en € HT et au centime près. Fixé par Teo."
              declencheur={
                <>
                  <Euro width={16} height={16} aria-hidden="true" />
                  {e.sm.abonnement != null ? `${eurHT(e.sm.abonnement)} / mois` : "À poser par Teo"}
                </>
              }
              champs={[{ cle: "abonnement", libelle: "Par mois, en € HT", aide: "349,00", valeur: e.sm.abonnement == null ? "" : String(e.sm.abonnement), decimal: true }]}
              enregistrer={changerAbonnement}
            />
          </div>

          <details className="cn-card flex min-w-0 flex-col gap-3 px-4" open aria-label="La santé du jour">
            <summary className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium text-sm">
                La santé du jour
                <ChevronMaj />
              </span>
              <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => versMois()}>
                <ExternalLink width={14} height={14} aria-hidden="true" /> Le mois
              </button>
            </summary>
            {sante ? (
              <>
                <p className="text-muted-foreground text-xs">
                  <IconeSanteLin etat={SANTE_LIN[s]} titre={sante.libelle} />
                  <span data-teinte={TEINTE_SANTE[s]}>{sante.libelle}</span>
                  <span className="text-muted-foreground text-xs" aria-hidden="true">
                    <Sparkles width={11} height={11} />
                  </span>
                  <span className="text-muted-foreground text-xs">calculée</span>
                  <span className="text-muted-foreground text-xs">{le(aujourdhui)}</span>
                </p>
                <p className="min-w-0 truncate">{sante.action}</p>
                <dl className="text-pretty text-muted-foreground text-sm">
                  <div>
                    <dt className="text-muted-foreground">Signaux</dt>
                    <dd className="min-w-0">{sante.signaux.length ? sante.signaux.map((x: any) => x.court).join(" · ") : "aucun"}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Heures rendues</dt>
                    <dd className="min-w-0">{e.cumul.heures != null ? `${heures(e.cumul.heures)} depuis le premier point${e.cumul.euros != null ? `, soit ${eur(e.cumul.euros)}` : ""}` : "aucun mois mesuré"}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Prochaine étape</dt>
                    <dd className="min-w-0">{e.prochaine}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="min-w-0 truncate text-muted-foreground text-xs">La santé se lit dès le premier point tenu.</p>
            )}
            <footer className="flex flex-wrap items-center gap-2">
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" aria-label="Ouvrir les améliorations et demandes" title="Ouvrir les améliorations et demandes" onClick={() => naviguer(lienPoste(client, "ameliorations"))}>
                <MessageSquare width={16} height={16} aria-hidden="true" />
              </button>
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label="Ouvrir le point du mois" title="Ouvrir le point du mois" onClick={() => versMois(e.moisCourant)}>
                <PenLine width={16} height={16} aria-hidden="true" />
              </button>
            </footer>
          </details>

          <h2 className="font-medium text-sm" id="eq-sm-signaux">
            Pourquoi cet état{sante?.signaux.length ? ` — ${pluriel(sante.signaux.length, "signal", "signaux")}` : ""}
          </h2>
          {sante?.signaux.length ? (
            <ul className="flex flex-col">
              {sante.signaux.map((x: any) => (
                <li key={x.cle} className="text-muted-foreground text-xs">
                  <IconePriorite niveau={x.ton === "rouge" ? 1 : 2} titre={x.ton === "rouge" ? "À risque" : "À surveiller"} />
                  <span>{x.texte}</span>
                  <span className="text-muted-foreground text-xs">{x.ton === "rouge" ? "à risque" : "à surveiller"}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="min-w-0 truncate text-muted-foreground text-xs">Rien à signaler : les points se tiennent et les heures rendues tiennent.</p>
          )}

          <h2 className="font-medium text-sm">Les cinq signaux</h2>
          <ul className="flex flex-col">
            {rythme.map(([k, val]) => (
              <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={k}>
                <span>{k}</span>
                <span className="text-muted-foreground text-xs">{val}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-medium text-sm">Ce que fait l&apos;équipe selon l&apos;état</h2>
          <ul className="flex flex-col">
            {ETATS_SANTE.map((x: any) => (
              <li key={x.cle} className="text-muted-foreground text-xs">
                <IconeSanteLin etat={SANTE_LIN[x.cle]} titre={x.libelle} />
                <span>{`${x.libelle} : ${x.action}`}</span>
                <span className="text-muted-foreground text-xs">{x.cle === s ? "aujourd'hui" : ""}</span>
              </li>
            ))}
          </ul>
        </article>

        <aside className="flex min-w-0 flex-col gap-4" aria-label="Propriétés du suivi">
          <CarteDroite titre="Propriétés">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Santé</dt>
                <dd data-teinte={TEINTE_SANTE[s]}>
                  <IconeSanteLin etat={SANTE_LIN[s]} titre={sante?.libelle} />
                  {sante?.libelle || "—"}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Satisfaction</dt>
                <dd className="min-w-0">{derniereNote ? `${derniereNote.satisfaction}/10` : "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Interlocuteur</dt>
                <dd className="min-w-0">{it.nom || "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Ce qu&apos;il paie</dt>
                <dd className="min-w-0">{e.sm.abonnement != null ? `${eurHT(e.sm.abonnement)} / mois` : "—"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">En service</dt>
                <dd className="min-w-0">{e.enService ? `depuis le ${le(e.enService)}` : "—"}</dd>
              </div>
            </dl>
          </CarteDroite>
          <CarteDroite titre="Satisfaction">
            {notes.length ? (
              <ul className="flex flex-col gap-3">
                {[...notes]
                  .reverse()
                  .slice(0, 6)
                  .map((x: any) => (
                    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.mois}>
                      <IconePriorite niveau={x.satisfaction <= 6 ? 1 : x.satisfaction <= 8 ? 3 : 4} titre={`${x.satisfaction}/10`} />
                      <span>{`${x.satisfaction}/10 · ${nomM(x.mois)}`}</span>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="py-3 text-muted-foreground text-sm">{`Une seule question au point : « ${QUESTION_SATISFACTION} »`}</p>
            )}
          </CarteDroite>
          <CarteDroite
            titre="Activité"
            action={
              <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => naviguer(lienPoste(client, "historique"))}>
                Tout voir
              </button>
            }
          >
            {activite.length ? (
              <ul className="flex flex-col gap-3">
                {activite.slice(0, 5).map((x) => (
                  <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.cle}>
                    <Losange atteint={x.fait} />
                    <span>{`${x.quoi} · ${le(x.le)}`}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-3 text-muted-foreground text-sm">Aucun point tenu pour l&apos;instant.</p>
            )}
          </CarteDroite>
        </aside>
      </div>
    </div>
  );
}

/* ═════════ le point du mois, dans la carte au milieu ═════════ */
function CartePoint({ o, cle, em, fermer }: { o: Outils; cle: string; em: any; fermer: () => void }) {
  const x = entreeBrute(o, cle);
  const v = em.valeurMois;
  const vol = volumesM(em.entree || entreeVide(cle, o.e));
  const tenu = Boolean(x.point_le);
  const maj = (f: (y: any) => any, aussitot = false) => void majMois(o, cle, f, aussitot);
  const titres = Object.fromEntries(o.e.perimetre.problemes.map((p: any) => [p.code, p]));
  const majMesure = (k: number, champ: string, valeur: string) => maj((y) => ({ ...y, mesures: tableau(y.mesures).map((m: any, j: number) => (j === k ? { ...m, [champ]: valeur } : m)) }));
  const majVolume = (k: number, champ: string, valeur: string) => maj((y) => ({ ...y, volumes: tableau(y.volumes).map((m: any, j: number) => (j === k ? { ...m, [champ]: valeur } : m)) }));
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={titreDuMois(cle, em.bilan)}
      sur={`SUIVI MENSUEL · ${em.bilan ? "Bilan du trimestre" : "Point du mois"}`}
      statut={
        <>
          <DalIcone nom={x.envoye_le ? "IssueStatusDone" : tenu ? "IssueStatusReview" : "IssueStatusTodo"} taille={14} />
          {x.envoye_le ? `Mail envoyé le ${leJ(x.envoye_le)}` : tenu ? `Tenu le ${leJ(x.point_le)}, mail à envoyer` : "À tenir"}
        </>
      }
      nav={null}
      titre={titreDuMois(cle, em.bilan)}
      chiffre={v?.gain != null ? `${heures(v.gain)} rendues` : undefined}
      echeance={{ texte: `${REGLAGES_SUIVI.dureePoint} minutes avec le dirigeant` }}
      actions={
        <>
          {!tenu ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => maj((y) => ({ ...y, point_le: cleJour(new Date()) }), true)}>
              Point tenu aujourd&apos;hui
            </button>
          ) : (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => naviguer(lienMail(o, cle, em.bilan))}>
              {x.envoye_le ? "Revoir le mail" : "Ouvrir le mail"}
            </button>
          )}
          {tenu && !x.envoye_le ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => maj((y) => ({ ...y, point_le: null }), true)}>
              Retirer la date
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Tenu le" type="date" valeur={x.point_le || ""} changer={(val) => maj((y) => ({ ...y, point_le: val || null }))} />
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          Les heures contre la base
          <small className="font-normal text-muted-foreground text-xs">{v?.mesurees.length ? `${heures(v.mesure)} passées, contre ${heures(v.base)} à l'audit` : "à relever avec le dirigeant"}</small>
        </h3>
        <p className="py-3 text-muted-foreground text-sm">Chaque heure se note avec sa source : un relevé, un export, un chronométrage. Rien ne se devine.</p>
        {tableau(x.mesures).length ? (
          tableau(x.mesures).map((m: any, k: number) => (
            <div key={m.code || k} className="flex flex-col gap-2 text-sm grid grid-cols-4 items-center cn-card min-w-0 gap-3 px-4" data-cas="">
              <span title={titres[m.code]?.titre}>{`${m.code} · ${titres[m.code]?.titre || ""}`}</span>
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={m.heures_mois ?? ""} placeholder={`${heures(titres[m.code]?.base ?? null)} à l'audit`} aria-label={`${m.code}, heures ce mois`} inputMode="decimal" onChange={(ev) => majMesure(k, "heures_mois", ev.target.value)} />
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={m.source ?? ""} placeholder="Source" aria-label={`${m.code}, source`} onChange={(ev) => majMesure(k, "source", ev.target.value)} />
            </div>
          ))
        ) : (
          <p className="py-3 text-muted-foreground text-sm">Aucun problème du périmètre n&apos;a d&apos;heures relevées lors de l&apos;audit.</p>
        )}
      </div>
      <ResultatsDuMois valeur={x.resultats} changer={(r) => maj((y) => ({ ...y, resultats: r }))} />{/* lot 4 */}
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          Ce que les agents ont préparé
          <small className="font-normal text-muted-foreground text-xs">{vol.traites != null ? `${vol.traites} dossiers${vol.taux != null ? `, ${vol.taux} % sans retouche` : ""}` : "à relever"}</small>
        </h3>
        {tableau(x.volumes).map((a: any, k: number) => {
          const t = nombreS(a.traites);
          const ac = nombreS(a.accords);
          return (
            <div key={a.agent || k} className="flex flex-col gap-2 text-sm grid grid-cols-4 items-center cn-card min-w-0 gap-3 px-4" data-cas="">
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={a.agent ?? ""} placeholder="L'agent" aria-label="Agent" onChange={(ev) => majVolume(k, "agent", ev.target.value)} />
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={a.traites ?? ""} placeholder="Préparés" aria-label="Dossiers préparés" inputMode="numeric" onChange={(ev) => majVolume(k, "traites", ev.target.value)} />
              <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={a.accords ?? ""} placeholder="Sans retouche" aria-label="Validés sans retouche" inputMode="numeric" onChange={(ev) => majVolume(k, "accords", ev.target.value)} />
              <span className="text-muted-foreground tabular-nums">{t && ac != null ? `${Math.round((ac / t) * 100)} %` : "—"}</span>
            </div>
          );
        })}
        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => maj((y) => ({ ...y, volumes: [...tableau(y.volumes), { agent: "", traites: null, accords: null }] }))}>
          Ajouter un agent
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          La note de satisfaction
          <small className="font-normal text-muted-foreground text-xs">une seule question, de 0 à 10</small>
        </h3>
        <p className="py-3 text-muted-foreground text-sm">{QUESTION_SATISFACTION}</p>
        <Champ libelle="Sa note" type="number" largeur="court" min={0} max={10} valeur={x.satisfaction ?? ""} changer={(val) => maj((y) => ({ ...y, satisfaction: val === "" ? null : Math.max(0, Math.min(10, Math.round(Number(val)))) }))} />
      </div>
      <label className="flex flex-col gap-2 text-sm text-pretty text-muted-foreground">
        <span>Notes du point</span>
        <textarea className="flex flex-col gap-1.5 text-sm" value={x.notes ?? ""} rows={3} placeholder="Ce qu'il a dit, ce qui coince, ce qu'il demande" onChange={(ev) => maj((y) => ({ ...y, notes: ev.target.value }))} />
      </label>
    </CarteCentrale>
  );
}

/* ═════════ 3. L'historique : les rapports de Plain dans le gabarit Linear (components/espace2/lin/Rapports.tsx, ../lin/Rapports.tsx) ═════════
   La tête du rapport (titre, menu Actions), une section « Mois après mois » de cartes à courbe, puis « Les points », le
   tableau des rapports : un mois par ligne, son point, ses heures, ses dossiers, sa note, son mail ; le mois ouvre sa carte. */
function Historique({ o }: { o: Outils }) {
  const { e, client } = o;
  const serie: any[] = e.serie.slice(-12);
  const ets = serie.map((x: any) => majuscule(nomM(x.mois)));
  const mesures = serie.filter((x: any) => x.valeur?.gain != null);
  const total = mesures.reduce((n: number, x: any) => n + x.valeur.gain, 0);
  const cumulE = serie.reduce((acc: number[], x: any) => [...acc, (acc[acc.length - 1] || 0) + (x.valeur?.euros || 0)], []);
  const volumes = serie.map((x: any) => x.traites ?? 0);
  const derTaux = [...serie].reverse().find((x: any) => x.taux != null);
  const notes = serie.filter((x: any) => x.satisfaction != null);
  const derNote = notes[notes.length - 1];
  const tenus = e.serie.filter((x: any) => x.entree?.point_le).length;
  const envoyes = e.serie.filter((x: any) => x.entree?.envoye_le).length;
  const versMois = (m: string) => naviguer(`${lienPoste(client, "mois")}&mois=${m}`);
  const h = (v: number) => `${Math.round(v)} h`;
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Rapport
        titre="L'historique"
        periodes={false}
        granularites={false}
        actions={[
          { cle: "mois", libelle: "Ouvrir le mois", action: () => naviguer(lienPoste(client, "mois")) },
          { cle: "sante", libelle: "Ouvrir la santé", action: () => naviguer(lienPoste(client, "sante")) },
          { cle: "ameliorations", libelle: "Ouvrir les améliorations et demandes", action: () => naviguer(lienPoste(client, "ameliorations")) },
          { cle: "jalon", libelle: "Ouvrir le jalon de direction", action: () => naviguer(`/clients/${client.id}?onglet=suivi-mensuel&poste=jalon&etape=jalon-direction`) }, // lot 4
        ]}
        avis={o.dit ? <AvisRapport role="status">{o.dit}</AvisRapport> : null}
      >
        <SectionRapport titre="Mois après mois" meta={serie.length ? `${majuscule(nomM(serie[0].mois))} à ${nomM(serie[serie.length - 1].mois)}` : undefined}>
          <CarteRapport
            titre="Heures rendues par mois"
            info="Problème par problème : les heures par mois relevées lors de l'audit, moins celles relevées au point du mois."
            chiffre={mesures.length ? heures(total) : "—"}
            legende={mesures.length ? `au total, ${heures(total / mesures.length)} par mois en moyenne` : "aucun mois mesuré"}
            etat={mesures.some((x: any) => x.valeur.gain < 0) ? "orange" : mesures.length ? "vert" : "gris"}
            etatTitre={mesures.some((x: any) => x.valeur.gain < 0) ? "Un mois a pris plus d'heures qu'à l'audit" : undefined}
          >
            <CourbeRapport serie={{ etiquettes: ets, valeurs: serie.map((x: any) => x.valeur?.gain ?? 0) }} libelle="Heures rendues par mois" format={h} vide="Aucun mois mesuré" />
          </CarteRapport>
          <CarteRapport
            titre="En euros, cumulés"
            info={`Les heures rendues au coût d'une heure posé dans la synthèse de l'audit${e.cout != null ? ` (${eur(e.cout)})` : ""}.`}
            chiffre={e.cumul.euros != null ? eur(e.cumul.euros) : "—"}
            legende={e.cout == null ? "coût d'une heure à poser dans la synthèse" : "depuis le premier point"}
            etat={e.cout == null ? "gris" : "vert"}
          >
            <CourbeRapport serie={{ etiquettes: ets, valeurs: e.cout != null ? cumulE : [] }} libelle="Euros cumulés" vide="Coût d'une heure à poser" />
          </CarteRapport>
          <CarteRapport titre="Dossiers préparés par mois" info="Tous les agents ensemble, mois après mois." chiffre={String(volumes.reduce((n: number, x: number) => n + x, 0))} legende="dossiers préparés" etat={volumes.some((x: number) => x > 0) ? "vert" : "gris"}>
            <CourbeRapport serie={{ etiquettes: ets, valeurs: volumes }} libelle="Dossiers préparés par mois" format={(v) => String(Math.round(v))} vide="Aucun volume relevé" />
          </CarteRapport>
          <CarteRapport titre="Taux d'accord" info="La part des dossiers préparés par les agents et validés sans retouche." chiffre={derTaux ? `${derTaux.taux} %` : "—"} legende={derTaux ? `en ${nomM(derTaux.mois)}` : "à relever au point"} etat={derTaux ? "vert" : "gris"}>
            <CourbeRapport serie={{ etiquettes: ets, valeurs: serie.map((x: any) => x.taux ?? 0) }} libelle="Taux d'accord par mois" format={(v) => `${Math.round(v)} %`} vide="Aucun volume relevé" />
          </CarteRapport>
          <CarteRapport
            titre="Satisfaction"
            info={`Une seule question au point : « ${QUESTION_SATISFACTION} »`}
            chiffre={derNote ? `${derNote.satisfaction}/10` : "—"}
            legende={derNote ? `en ${nomM(derNote.mois)}` : "à poser au point"}
            etat={!derNote ? "gris" : derNote.satisfaction <= 6 ? "orange" : "vert"}
            etatTitre={derNote && derNote.satisfaction <= 6 ? "Note basse : elle compte dans la santé" : undefined}
          >
            <CourbeRapport serie={{ etiquettes: ets, valeurs: serie.map((x: any) => x.satisfaction ?? 0) }} libelle="Satisfaction par mois" format={(v) => `${Math.round(v)}`} vide="Aucune note" />
          </CarteRapport>
        </SectionRapport>

        <SectionRapport titre="Les points" meta={`${pluriel(tenus, "point tenu", "points tenus")} · ${pluriel(envoyes, "mail envoyé", "mails envoyés")}`}>
          <CarteRapport titre="Les points du mois" info="Un mois par ligne ; le mois ouvre sa carte dans « Le mois »." chiffre={String(tenus)} legende={tenus > 1 ? "points tenus" : "point tenu"} etat={tenus ? "vert" : "gris"} taille="pleine">
            <TableauRapport
              libelle="Les points du mois"
              colonnes={[{ libelle: "Mois" }, { libelle: "Point" }, { libelle: "Heures rendues", num: true }, { libelle: "En euros", num: true }, { libelle: "Dossiers", num: true }, { libelle: "Satisfaction", num: true }, { libelle: "Mail" }]}
            >
              {lesMois(e).map((m) => {
                const x = e.serie.find((y: any) => y.mois === m);
                const bilan = (estBilan as (p: string, c: string) => boolean)(e.premier, m);
                return (
                  <tr className="hover:bg-muted/50" key={m}>
                    <td className="border-t px-2 py-2.5">
                      <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => versMois(m)}>
                        {`${majuscule(nomM(m))}${m.slice(0, 4) !== e.moisCourant.slice(0, 4) ? ` ${m.slice(0, 4)}` : ""}${bilan ? " · bilan" : ""}`}
                      </button>
                    </td>
                    <td className="border-t px-2 py-2.5">{x?.entree?.point_le ? `tenu le ${le(x.entree.point_le)}` : m === e.moisCourant ? "à tenir" : "aucun point"}</td>
                    <td className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{x?.valeur?.gain != null ? heures(x.valeur.gain) : "—"}</td>
                    <td className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{x?.valeur?.euros != null ? eur(x.valeur.euros) : "—"}</td>
                    <td className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{x?.traites != null ? `${x.traites}${x.taux != null ? ` · ${x.taux} %` : ""}` : "—"}</td>
                    <td className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{x?.satisfaction != null ? `${x.satisfaction}/10` : "—"}</td>
                    <td className="border-t px-2 py-2.5">{x?.entree?.envoye_le ? `${x.entree.doc === "trimestre" ? "bilan" : "point"} envoyé le ${le(x.entree.envoye_le)}` : "—"}</td>
                  </tr>
                );
              })}
            </TableauRapport>
          </CarteRapport>
        </SectionRapport>
      </Rapport>
    </div>
  );
}

/* ═════════ 4. Améliorations et demandes : « À viser » de Lorani, My issues de Linear (components/espace2/lorani/AViser.tsx,
   styles ../lorani/lor-viser.css et ../lorani/lor.css) ═════════
   Une seule liste, groupée comme les tickets de Linear : ce mois-ci (au plus trois), la liste, ce qui coince, les demandes en
   plus par état, le fait (replié). Les onglets trient par nature ; le « + » d'un groupe y ajoute une ligne ; une ligne ouvre sa
   carte au milieu. */
type Element = { genre: "amelioration" | "incident" | "demande"; x: any; groupe: string };
const ICONE_DEMANDE: Record<string, NomDalIcone> = { a_chiffrer: "IssueStatusTodo", chiffree: "IssueStatusReview", validee: "IssueStatusStarted", close: "IssueStatusDone" };
const ONGLETS_AV = [
  { cle: "tout", libelle: "Tout" },
  { cle: "amelioration", libelle: "Améliorations" },
  { cle: "incident", libelle: "Ce qui coince" },
  { cle: "demande", libelle: "Demandes en plus" },
] as const;

/* la ligne d'ajout d'un groupe : une saisie, Entrée pour ajouter, Échap pour refermer */
function AjoutLor({ texte, ajouter, fermer }: { texte: string; ajouter: (t: string) => void; fermer: () => void }) {
  const [valeur, setValeur] = useState("");
  return (
    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
      <form
        className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50 cn-button group/button inline-flex shrink-0 justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm"
        onSubmit={(ev) => {
          ev.preventDefault();
          const t = valeur.trim();
          if (!t) return;
          ajouter(t);
          setValeur("");
        }}
      >
        <span className="flex shrink-0 text-muted-foreground" />
        <span className="flex shrink-0 text-muted-foreground">
          <IconePlus />
        </span>
        <span className="flex flex-col gap-1.5 text-sm">
          <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" autoFocus value={valeur} maxLength={200} placeholder={`${texte}… (Entrée pour ajouter)`} aria-label={texte} onChange={(ev) => setValeur(ev.target.value)} onKeyDown={(ev) => ev.key === "Escape" && fermer()} />
        </span>
      </form>
    </li>
  );
}

function Ameliorations({ o }: { o: Outils }) {
  const { e } = o;
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [onglet, setOnglet] = useState<string>("tout");
  const [replies, setReplies] = useState<string[]>(["faites"]);
  const [ajout, setAjout] = useState<string | null>(null);
  const [voirFaits, setVoirFaits] = useState(true);
  const brute = { ameliorations: tableau(o.brute.ameliorations), incidents: tableau(o.brute.incidents), demandes: tableau(o.brute.demandes) };
  const max = REGLAGES_SUIVI.ameliorationsParMois;
  const duMois = brute.ameliorations.filter((a) => !a.faite_le && a.prevue_pour === e.moisCourant);
  const liste = brute.ameliorations.filter((a) => !a.faite_le && a.prevue_pour !== e.moisCourant);
  const faites = brute.ameliorations.filter((a) => a.faite_le);
  const ouverts = brute.incidents.filter((x) => !x.clos_le);
  const clos = brute.incidents.filter((x) => x.clos_le);
  const parEtat = (cle: string) => brute.demandes.filter((d) => etatDemande(d) === cle);
  const ajouterAm = (prevue: string | null) => (t: string) => void ajouterListe(o, "ameliorations", { id: nouvelId(), texte: t, origine: "equipe", cree_le: iso(), prevue_pour: prevue, faite_le: null });
  const groupes: { cle: string; libelle: string; statut: StatutTicket; part?: number; elements: Element[]; ajout?: { texte: string; ajouter: (t: string) => void } | null; dates?: string }[] = [
    {
      cle: "mois",
      libelle: `Ce mois-ci (${nomM(e.moisCourant)})`,
      statut: "encours",
      elements: duMois.map((x) => ({ genre: "amelioration" as const, x, groupe: "mois" })),
      ajout: duMois.length < max ? { texte: "Ajouter une amélioration pour ce mois-ci", ajouter: ajouterAm(e.moisCourant) } : null,
      dates: `${duMois.length} sur ${max}`,
    },
    { cle: "liste", libelle: "La liste", statut: "backlog", elements: liste.map((x) => ({ genre: "amelioration" as const, x, groupe: "liste" })), ajout: { texte: "Ajouter une amélioration à la liste", ajouter: ajouterAm(null) } },
    {
      cle: "coince",
      libelle: "Ce qui coince",
      statut: "triage",
      elements: ouverts.map((x) => ({ genre: "incident" as const, x, groupe: "coince" })),
      ajout: { texte: "Noter ce qui coince", ajouter: (t) => void ajouterListe(o, "incidents", { id: nouvelId(), texte: t, le: cleJour(new Date()), clos_le: null }) },
    },
    ...ETATS_DEMANDE.filter((d: any) => d.cle !== "close").map((d: any) => ({
      cle: `demande-${d.cle}`,
      libelle: d.cle === "a_chiffrer" ? "Demandes en plus, à chiffrer par Teo" : d.cle === "chiffree" ? "Demandes chiffrées, en attente de son accord écrit" : "Demandes en construction",
      statut: (d.cle === "a_chiffrer" ? "afaire" : "encours") as StatutTicket,
      part: d.cle === "chiffree" ? 0.25 : 0.75,
      elements: parEtat(d.cle).map((x) => ({ genre: "demande" as const, x, groupe: `demande-${d.cle}` })),
      ajout: d.cle === "a_chiffrer" ? { texte: "Ajouter une demande en plus du plan", ajouter: (t: string) => void ajouterListe(o, "demandes", { id: nouvelId(), texte: t, montant: null, chiffre_le: null, validee_le: null, clos_le: null, cree_le: iso() }) } : null,
    })),
    {
      cle: "faites",
      libelle: "Fait",
      statut: "fait",
      elements: [
        ...faites.map((x) => ({ genre: "amelioration" as const, x, groupe: "faites" })),
        ...clos.map((x) => ({ genre: "incident" as const, x, groupe: "faites" })),
        ...parEtat("close").map((x) => ({ genre: "demande" as const, x, groupe: "faites" })),
      ],
    },
  ];
  const dansOnglet = (el: Element) => onglet === "tout" || el.genre === onglet;
  const visibles = groupes
    .filter((g) => voirFaits || g.cle !== "faites")
    .map((g) => ({ ...g, elements: g.elements.filter(dansOnglet), ajout: g.ajout && (onglet === "tout" || g.elements.every(dansOnglet) || (g.cle.startsWith("demande") ? onglet === "demande" : g.cle === "coince" ? onglet === "incident" : onglet === "amelioration")) ? g.ajout : null }))
    .filter((g) => g.elements.length || g.ajout);
  const ordre = visibles.flatMap((g) => (replies.includes(g.cle) ? [] : g.elements));
  const position = ordre.findIndex((el) => el.x.id === ouvert);
  const tous = groupes.flatMap((g) => g.elements);
  const el = tous.find((x) => x.x.id === ouvert) || null;
  const numero = (genre: string, x: any) => {
    const listeG = genre === "amelioration" ? brute.ameliorations : genre === "incident" ? brute.incidents : brute.demandes;
    return `${genre === "amelioration" ? "A" : genre === "incident" ? "C" : "D"}${listeG.indexOf(x) + 1}`;
  };
  /* la priorité de Linear : urgent (ce qui coince depuis longtemps), haute (ce qui coince, une demande qui attend son accord),
     moyenne (ce mois-ci), basse (la liste), aucune (le fait) */
  const priorite = ({ genre, x, groupe }: Element): 0 | 1 | 2 | 3 | 4 => {
    if (groupe === "faites") return 0;
    if (genre === "incident") return x.le && (new Date().getTime() - new Date(x.le).getTime()) / 86400000 > REGLAGES_SUIVI.incidentLong ? 1 : 2;
    if (genre === "demande") return etatDemande(x) === "chiffree" ? 2 : 3;
    return groupe === "mois" ? 3 : 4;
  };
  const LIB_PRIO = ["Aucune priorité", "Urgent", "Haute", "Moyenne", "Basse"];
  const ligne = (g: (typeof visibles)[number], item: Element) => {
    const { genre, x } = item;
    const montant = genre === "demande" ? nombreS(x.montant) : null;
    const origine = genre === "amelioration" ? ORIGINES.find((y: any) => y.cle === x.origine)?.libelle : null;
    const n = priorite(item);
    const quand = x.faite_le || x.clos_le || (genre === "incident" ? x.le : null);
    const long = genre === "incident" && !x.clos_le && n === 1;
    return (
      <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.id}>
        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" role="button" tabIndex={0} onClick={() => setOuvert(x.id)} onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), setOuvert(x.id))} title={`Ouvrir ${x.texte}`}>
          <span className="flex shrink-0 text-muted-foreground" />
          <span className="flex shrink-0 text-muted-foreground">
            <IconePrioriteLor niveau={n} titre={LIB_PRIO[n]} />
          </span>
          <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{numero(genre, x)}</span>
          <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
            <IconeStatutTicket statut={g.cle === "faites" ? (genre === "demande" && !x.validee_le ? "annule" : "fait") : g.statut} part={g.part} titre={g.libelle} />
          </span>
          <span className="">
            <span className="min-w-0 truncate">{x.texte}</span>
            <span className="flex flex-wrap items-center gap-2">
              {origine ? (
                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-second="">
                  <span className="flex shrink-0 text-muted-foreground" style={{ ["--c" as string]: "var(--ef-foreground)" }} />
                  {origine}
                </span>
              ) : null}
              {genre === "amelioration" && x.prevue_pour && x.prevue_pour !== e.moisCourant && !x.faite_le ? (
                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-second="">
                  {`pour ${nomM(x.prevue_pour)}`}
                </span>
              ) : null}
              {genre === "demande" ? (
                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-second={montant == null ? "" : undefined}>
                  {montant == null ? "à chiffrer par Teo" : `${eurHT(montant)}${x.validee_le ? " · accord écrit" : ""}`}
                </span>
              ) : null}
              {quand ? (
                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title={x.faite_le ? "Faite le" : x.clos_le ? "Close le" : "Depuis le"}>
                  <IconeCalendrierLor passe={long} />
                  {leCourt(quand)}
                </span>
              ) : null}
            </span>
          </span>
          <span className="text-muted-foreground text-xs" title={x.cree_le ? `Créé le ${le(x.cree_le)}` : undefined}>
            {x.cree_le ? leCourt(x.cree_le) : ""}
          </span>
        </div>
      </li>
    );
  };
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <header>
        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <h1 className="font-medium text-sm">Améliorations et demandes</h1>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => (setOnglet("tout"), setReplies((r) => r.filter((x) => x !== "liste")), setAjout("liste"))} title="Ajouter une amélioration à la liste">
              <IconePlus />
              <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm">Amélioration</span>
            </button>
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => (setOnglet("tout"), setAjout("demande-a_chiffrer"))} title="Ajouter une demande en plus du plan">
              <IconePlus />
              <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm">Demande en plus</span>
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <nav className="flex w-fit items-center gap-1 rounded-lg border p-0.5" aria-label="Nature">
            {ONGLETS_AV.map((x) => (
              <button key={x.cle} type="button" className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted" data-actif={onglet === x.cle ? "" : undefined} aria-current={onglet === x.cle ? "page" : undefined} onClick={() => setOnglet(x.cle)}>
                {x.libelle}
              </button>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm cn-button-variant-default" aria-label={voirFaits ? "Masquer le fait" : "Afficher le fait"} title={voirFaits ? "Masquer le fait" : "Afficher le fait"} aria-pressed={voirFaits} onClick={() => setVoirFaits((v) => !v)}>
              <IconeAffichage />
            </button>
          </div>
        </div>
      </header>

      {o.dit ? <p className="text-pretty text-muted-foreground text-sm">{o.dit}</p> : null}

      <div className="flex flex-col">
        {!visibles.length ? (
          <p className="py-3 text-muted-foreground text-sm">Rien dans cet onglet.</p>
        ) : (
          visibles.map((g) => {
            const replie = replies.includes(g.cle);
            return (
              <section key={g.cle} className="flex flex-col" aria-label={g.libelle}>
                <h2 className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
                  <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-expanded={!replie} aria-label={replie ? `Déplier ${g.libelle}` : `Replier ${g.libelle}`} onClick={() => setReplies((r) => (replie ? r.filter((x) => x !== g.cle) : [...r, g.cle]))}>
                    <IconeLin nom="chevronBas" />
                  </button>
                  <span className="flex shrink-0 text-muted-foreground">
                    <IconeStatutTicket statut={g.statut} part={g.part} />
                  </span>
                  <span>{g.libelle}</span>
                  <span className="text-muted-foreground text-xs">{g.elements.length}</span>
                  {g.dates ? <span className="text-muted-foreground text-xs">{g.dates}</span> : null}
                  {g.ajout ? (
                    <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label={g.ajout.texte} title={g.ajout.texte} onClick={() => (setReplies((r) => r.filter((x) => x !== g.cle)), setAjout(g.cle))}>
                      <IconePlus />
                    </button>
                  ) : null}
                </h2>
                {replie ? null : (
                  <ul>
                    {g.elements.map((x) => ligne(g, x))}
                    {ajout === g.cle && g.ajout ? <AjoutLor texte={g.ajout.texte} ajouter={g.ajout.ajouter} fermer={() => setAjout(null)} /> : null}
                  </ul>
                )}
              </section>
            );
          })
        )}
      </div>
      {el ? <CarteElement key={el.x.id} o={o} el={el} duMois={duMois.length} nav={navSur(position, ordre.length, (i) => setOuvert(ordre[i].x.id))} fermer={() => setOuvert(null)} /> : null}
    </div>
  );
}

function CarteElement({ o, el, duMois, nav, fermer }: { o: Outils; el: Element; duMois: number; nav: NavCarte | null; fermer: () => void }) {
  const { genre, x } = el;
  const colonne = genre === "amelioration" ? "ameliorations" : genre === "incident" ? "incidents" : "demandes";
  const maj = (f: (y: any) => any, aussitot = false) => void majListe(o, colonne, x.id, f, aussitot);
  const moisCourant = o.e.moisCourant;
  const max = REGLAGES_SUIVI.ameliorationsParMois;
  const montant = genre === "demande" ? nombreS(x.montant) : null;
  const etD = genre === "demande" ? etatDemande(x) : null;
  const statut =
    genre === "amelioration"
      ? x.faite_le
        ? `Faite le ${leJ(x.faite_le)}`
        : x.prevue_pour === moisCourant
          ? `Pour ce mois-ci`
          : x.prevue_pour
            ? `Prévue pour ${nomM(x.prevue_pour)}`
            : "Dans la liste"
      : genre === "incident"
        ? x.clos_le
          ? `Clos le ${leJ(x.clos_le)}`
          : `Ouvert${x.le ? ` depuis le ${leJ(x.le)}` : ""}`
        : x.clos_le
          ? `Close le ${leJ(x.clos_le)}`
          : x.validee_le
            ? "Accord écrit reçu, en construction"
            : montant != null
              ? "Chiffrée, en attente de son accord écrit"
              : "À chiffrer par Teo";
  const icone: NomDalIcone = genre === "demande" ? ICONE_DEMANDE[etD as string] : x.faite_le || x.clos_le ? "IssueStatusDone" : genre === "incident" ? "Alert" : x.prevue_pour === moisCourant ? "IssueStatusStarted" : "IssueStatusTodo";
  const sur = genre === "amelioration" ? "Amélioration" : genre === "incident" ? "Ce qui coince" : "Demande en plus";
  const enAmelioration = () =>
    void ajouterListe(o, "ameliorations", { id: nouvelId(), texte: x.texte, origine: "incident", cree_le: iso(), prevue_pour: null, faite_le: null }).then(() => dire("Ajouté à la liste des améliorations"));
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`${sur} : ${x.texte}`}
      sur={`SUIVI MENSUEL · ${sur}`}
      statut={
        <>
          <DalIcone nom={icone} taille={14} />
          {statut}
        </>
      }
      nav={nav}
      titre={x.texte}
      chiffre={montant != null ? eurHT(montant) : undefined}
      echeance={null}
      notes={genre === "demande" ? <Note teinte="gris">Une demande en plus du plan est chiffrée par Teo, puis construite après l&apos;accord écrit du client.</Note> : undefined}
      actions={
        <>
          {genre === "amelioration" && !x.faite_le && x.prevue_pour !== moisCourant ? (
            <button
              type="button"
              className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default"
              disabled={duMois >= max}
              title={duMois >= max ? `${max} améliorations au plus par mois` : undefined}
              onClick={() => maj((y) => ({ ...y, prevue_pour: moisCourant }), true)}
            >
              Pour ce mois-ci
            </button>
          ) : null}
          {genre === "amelioration" && !x.faite_le && x.prevue_pour === moisCourant ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => maj((y) => ({ ...y, faite_le: iso() }), true)}>
              Faite
            </button>
          ) : null}
          {genre === "amelioration" && !x.faite_le && x.prevue_pour === moisCourant ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => maj((y) => ({ ...y, prevue_pour: null }), true)}>
              Remettre dans la liste
            </button>
          ) : null}
          {genre === "amelioration" && x.faite_le ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => maj((y) => ({ ...y, faite_le: null }), true)}>
              Rouvrir
            </button>
          ) : null}
          {genre === "incident" && !x.clos_le ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={enAmelioration}>
              En faire une amélioration
            </button>
          ) : null}
          {genre === "demande" && !x.validee_le && montant != null && !x.clos_le ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => maj((y) => ({ ...y, validee_le: iso() }), true)}>
              Accord écrit reçu
            </button>
          ) : null}
          {genre === "demande" && x.validee_le && !x.clos_le ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => maj((y) => ({ ...y, validee_le: null }), true)}>
              Retirer l&apos;accord
            </button>
          ) : null}
          {genre !== "amelioration" ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => maj((y) => ({ ...y, clos_le: y.clos_le ? null : iso() }), true)}>
              {x.clos_le ? "Rouvrir" : genre === "demande" && x.validee_le ? "Livrée" : "Clore"}
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Quoi" valeur={x.texte} changer={(val) => maj((y) => ({ ...y, texte: val }))} />
      {genre === "amelioration" ? (
        <>
          <label className="flex flex-col gap-2 text-sm">
            <span>D&apos;où elle vient</span>
            <select className="flex flex-col gap-1.5 text-sm" value={x.origine || "equipe"} onChange={(ev) => maj((y) => ({ ...y, origine: ev.target.value }), true)}>
              {ORIGINES.map((y: any) => (
                <option key={y.cle} value={y.cle}>
                  {y.libelle}
                </option>
              ))}
            </select>
          </label>
          <Champ libelle="Prévue pour" type="month" valeur={x.prevue_pour || ""} changer={(val) => maj((y) => ({ ...y, prevue_pour: val || null }))} />
        </>
      ) : null}
      {genre === "incident" ? <Champ libelle="Depuis le" type="date" valeur={x.le || ""} changer={(val) => maj((y) => ({ ...y, le: val || null }))} /> : null}
      {genre === "demande" ? (
        <Champ
          libelle="Chiffrage (€ HT)"
          largeur="court"
          valeur={x.montant ?? ""}
          aide="Fixé par Teo"
          changer={(val) => maj((y) => ({ ...y, montant: val, chiffre_le: nombreS(val) != null ? y.chiffre_le || iso() : null }))}
        />
      ) : null}
      {genre === "demande" && x.validee_le ? <Note teinte="gris">{`Accord écrit reçu le ${leJ(x.validee_le)} : elle se construit.`}</Note> : null}
    </CarteCentrale>
  );
}
