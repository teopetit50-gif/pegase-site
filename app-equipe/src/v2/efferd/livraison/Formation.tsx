/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* ═════════════════════════════════════════════════════════════════════
   La formation chez le client : du feu vert du lot 1 à « Prêt à démarrer » (06/12/2026, Teo : « pas besoin de
   confirmer, lance le build »).

   Ses réglages (REGLAGES_FORMATION) : les séances dans les 10 jours ouvrés avant le démarrage, une heure et demie au
   plus, un groupe par métier ; Omega anime, le référent co-anime et devient le premier recours de ses collègues ; avant
   le démarrage, chacun refait ses gestes seul, et un absent a une séance de rattrapage sans bloquer les autres.

   Cinq vues, chacune sur une page d'espace2, à peine modifiée (rien de dessiné à la main) :
     Qui apprend quoi     la liste des membres de Linear (lin/Equipe.tsx, ../lin/linear-reglages.css, comme
                          ../lin/MembresEquipe.tsx) : une ligne par personne, son métier, ses gestes du lot 1, sa séance ;
                          un groupe par métier, le référent d'abord. La carte au milieu (../lin/CarteCentrale.tsx) porte
                          ses gestes.
     Les séances          la liste de rendez-vous façon Cal.com (daliro/Equipes.tsx, ./dal-bookings.css, comme
                          ../teo/AgendaEquipe.tsx) : date, durée, métier, qui vient, sur place ou en visio ; une séance
                          se met à l'agenda de l'app comme les autres rendez-vous.
     Il sait faire        les « Tasks » de Plain, comme la Conformité de Tamila (tamila/Conformite.tsx, ../tamila/
                          tamp-taches.css) : une tâche par geste et par personne, une case pour sélectionner, le volet
                          de 360 où l'équipe note « fait seul », présent ou absent, le rattrapage.
     Les fiches au poste  une page de la Formation d'espace2 telle qu'elle tourne en ligne (formation/vues/Vues.tsx,
                          PageModule, ./formation-vues-espace2.css) : une page par métier, ses sections séparées
                          d'un filet, « Suivant » vers le métier d'après.
     Prêt à démarrer      le gabarit « Advisors » de Supabase (sb/Conseiller.tsx, ../sb/sb.css), comme Urgences et
                          escalade de REPUT : les critères par onglet, leur détail à droite ; le pied porte la date de
                          démarrage et le mail du planning, la barre d'outils « Prêt à démarrer ».
   (06/12, Teo : varier les pages d'espace2 d'une étape à l'autre ; « À valider » et « Point du matin » restent à la
   mise en place.)

   Tout s'écrit dans la ligne du client de equipe_formations (base/024), 0,7 s après la dernière frappe. Le calcul est
   dans src/lib/formation.js. Claude prépare (ranger_formation) mais ne note ni « fait seul », ni une fiche remise, ni
   la date de démarrage, ni « Prêt à démarrer », et n'envoie rien.
   ═════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Check, MapPin, MoreHorizontal, Search, Users, Video, X } from "lucide-react";
import { naviguer } from "../../lien";
import { CarteCentrale, type NavCarte } from "./pont";
import { Menu } from "./pont";
import { Badge, Interrupteur, Note } from "./pont";
import { PlainCarte, useOuvert } from "./pont";
import { PlainIcone, TamIcone } from "../../tamila/TamIcone";
import { SbConseiller, type SbProbleme } from "./Conseiller";
import { DalIcone, type NomDalIcone } from "./pont";
import { useDepot, useEtat } from "../../../donnees/depot.js";
import { dire, useInterface } from "../../../coquille/Communs.jsx";
import { jourCourt } from "../../../lib/dates.js";
import { leJour, nouvelId } from "../../../lib/mise-en-place.js";
import { REGLAGES_FORMATION, champInstant, etatFormation, ficheDe, finSeance, lireMarkdown, metierDe, nomDe, plat, preparerFormation, sourcesFormation, volontairesParMetier } from "../../../lib/formation.js";

/* les aides de src/lib/formation.js sont du JavaScript : leurs résultats se lisent sans type */
const etatF = etatFormation as (client: any, d: any, maintenant?: Date) => any;
const leJ = leJour as (v: any) => string;
const nomD = nomDe as (p: any) => string;
const metierD = metierDe as (p: any) => string;
const platD = plat as (t: any) => string;
const ficheD = ficheDe as (fo: any, metier: string) => any;

const le = (v: string | null | undefined) => (v ? jourCourt(v).toLowerCase() : "");
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const tableau = (v: any): any[] => (Array.isArray(v) ? v : []);
const objet = (v: any) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const minuscule = (t: string) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const iso = () => new Date().toISOString();
const ATTENTE = 700;
const NOUVEL_ESSAI = 4000;
const COLONNES = ["personnes", "seances", "fiches", "demarrage_le", "pret", "planning"];
const lienPoste = (client: any, poste: string) => `/clients/${client.id}?onglet=formation&poste=${poste}&etape=formation`;
const dossierDe = (etat: any) => ({ audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], formations: etat.formations || [], fichesPoste: etat.fichesPoste || [] });
const heureCourte = (v: string) => {
  const d = new Date(v);
  return d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}` : `${d.getHours()} h`;
};
const initiales = (nom: string) =>
  String(nom || "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? "")
    .join("");

export function FormationEquipe({ client, poste }: { client: any; poste: string | null }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const [occupe, setOccupe] = useState(false);
  const e = etatF(client, dossierDe(etat));
  const brute = e.fo ? tableau(etat.formations).find((f: any) => f.id === e.fo.id) : null;
  if (!e.feuVert || !brute) {
    const mep = `/clients/${client.id}?onglet=mise-en-place&poste=tableau&etape=mise-en-place`;
    const preparer = async () => {
      setOccupe(true);
      try {
        await depot.creerFormation({ client_id: client.id, ...(preparerFormation as (x: any) => any)(sourcesFormation(client, e, etat.syntheses)) });
        dire("Formation préparée : qui apprend quoi, une séance par métier et les fiches au poste sont posés");
      } catch (err: any) {
        dire(`La formation n'a pas pu être préparée : ${err.message}`, { erreur: true });
      } finally {
        setOccupe(false);
      }
    };
    return (
      <div className="flex min-w-0 flex-col gap-4">
        <main className="flex min-w-0 flex-col gap-4">
          <h1 className="sr-only">La formation</h1>
          <div className="cn-card flex min-w-0 flex-col items-start gap-2 px-4 text-sm">
            <span className="flex text-muted-foreground">
              <Users width={16} height={16} aria-hidden="true" />
            </span>
            <p className="font-medium">{!e.feuVert ? "Le lot 1 n'a pas encore son feu vert" : "La formation n'est pas encore préparée"}</p>
            <p className="text-pretty text-muted-foreground">
              {!e.feuVert
                ? "La formation commence au feu vert du lot 1, à la fin de la mise en place. "
                : `Feu vert du lot 1 le ${leJ(e.feuVert.le)}. L'app pose qui apprend quoi d'après les fiches poste de l'audit, ses gestes tirés des circuits et des scénarios de recette, une séance par métier (le référent d'abord) et une fiche au poste par métier. `}
              {!e.feuVert ? (
                <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" onClick={() => naviguer(mep)}>
                  Ouvrir la mise en place
                </button>
              ) : (
                <button type="button" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline" disabled={occupe} onClick={() => void preparer()}>
                  Préparer la formation
                </button>
              )}
            </p>
          </div>
        </main>
      </div>
    );
  }
  return <Contenu key={brute.id} client={client} fo={brute} poste={poste} etat={etat} />;
}

/* ═════════ l'enregistrement, comme la mise en place : 0,7 s après la dernière frappe, colonne par colonne ═════════ */
function useFo(fo: any) {
  const depot = useDepot() as any;
  const [ligne, setLigne] = useState<any>(fo);
  const [etat, setEtat] = useState<"repos" | "attente" | "ecrit" | "erreur">("repos");
  const derniere = useRef<any>(fo);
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
          await depot.modifierFormation(fo.id, champs);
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
    const differente = COLONNES.some((c) => JSON.stringify(fo[c] ?? null) !== JSON.stringify(derniere.current[c] ?? null));
    if (!differente) return;
    derniere.current = fo;
    setLigne(fo);
  }, [fo]);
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
type Outils = { client: any; e: any; f: any; changer: Changer; membre: string | null; signataire: string; dit: string; etat: any };

const majListe = (o: Outils, colonne: string, id: string, fn: (x: any) => any, aussitot = false) =>
  o.changer(colonne, (v: any) => tableau(v).map((x: any) => (x.id === id ? fn(x) : x)), { aussitot });
const ajouterListe = (o: Outils, colonne: string, x: any) => o.changer(colonne, (v: any) => [...tableau(v), x], { aussitot: true });
const majPersonne = (o: Outils, id: string, fn: (x: any) => any, aussitot = false) => majListe(o, "personnes", id, fn, aussitot);
const majSeance = (o: Outils, id: string, fn: (x: any) => any, aussitot = false) => majListe(o, "seances", id, fn, aussitot);
/* les fiches se reconnaissent à leur métier ; une fiche qui manque est créée à la première frappe */
const majFiche = (o: Outils, metier: string, fn: (x: any) => any, aussitot = false) =>
  o.changer(
    "fiches",
    (v: any) => {
      const liste = tableau(v);
      const i = liste.findIndex((x: any) => platD(x.metier) === platD(metier));
      if (i < 0) return [...liste, fn({ metier, texte: "", relue_le: null, remise_le: null })];
      return liste.map((x: any, j: number) => (j === i ? fn(x) : x));
    },
    { aussitot },
  );

function Contenu({ client, fo, poste, etat }: { client: any; fo: any; poste: string | null; etat: any }) {
  const { ligne, changer, etat: ecrit } = useFo(fo);
  const e = etatF(client, { ...dossierDe(etat), formations: [ligne] });
  const DIT = { repos: "", attente: "Enregistrement…", ecrit: "Enregistré", erreur: "Non enregistré, nouvel essai…" };
  const o: Outils = { client, e, f: e.fo, changer, membre: etat.membre?.nom || null, signataire: etat.membre?.nom || "", dit: DIT[ecrit], etat };
  if (poste === "seances") return <Seances o={o} />;
  if (poste === "sait-faire") return <SaitFaire o={o} />;
  if (poste === "fiches") return <Fiches o={o} />;
  if (poste === "pret") return <Pret o={o} />;
  return <Qui o={o} />;
}

/* la navigation ‹ › de la carte au milieu, sur une liste */
function navSur(position: number, total: number, aller: (i: number) => void): NavCarte | null {
  if (position < 0) return null;
  return { position: position + 1, total, precedente: position > 0 ? () => aller(position - 1) : undefined, suivante: position < total - 1 ? () => aller(position + 1) : undefined };
}

/* un champ de la carte d'une tâche d'« À faire » (dal-mi-carte-champ) */
function Champ({ libelle, valeur, changer, aide, type = "text", largeur }: { libelle: string; valeur: any; changer: (v: string) => void; aide?: string; type?: string; largeur?: "court" }) {
  return (
    <label className="flex flex-col gap-2 text-sm gap-1.5" data-largeur={largeur}>
      <span>{libelle}</span>
      <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" type={type} value={valeur ?? ""} placeholder={aide} onChange={(ev) => changer(ev.target.value)} />
    </label>
  );
}

/* la ligne d'ajout d'un geste : le champ d'espace2 (.v2-champ, espace2.css), son icône à gauche */
function Ajout({ texte, ajouter }: { texte: string; ajouter: (t: string) => void }) {
  const [valeur, setValeur] = useState("");
  return (
    <form
      className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm"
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

/* où en est une personne, en quelques mots */
function direPersonne(p: any): string {
  if (!p.concerne) return p.hors ? "Pas concerné par le lot 1" : "Aucun geste dans le lot 1";
  if (p.autonome) return "Ses gestes faits seul";
  if (p.absent) return p.rattrapage ? `Absent, rattrapage ${p.rattrapage.quand ? `le ${le(p.rattrapage.quand)}` : "à dater"}` : "Absent, rattrapage à planifier";
  return `${p.fait} geste${p.fait > 1 ? "s" : ""} sur ${p.gestes.length} fait${p.fait > 1 ? "s" : ""} seul`;
}
const iconePersonne = (p: any): NomDalIcone => (!p.concerne ? "StatusCanceled" : p.autonome ? "IssueStatusDone" : p.fait ? "IssueStatusStarted" : "IssueStatusTodo");
/* les groupes de la formation : le référent d'abord, puis un par métier, puis ceux que le lot 1 ne touche pas */
function groupesDe(personnes: any[], metiers: string[], avecHors: boolean) {
  return [
    { cle: "referent", nom: "Le référent", liste: personnes.filter((p) => p.referent) },
    /* lot 4 : dans chaque métier, les volontaires d'abord (formés en premier) */
    ...metiers.filter((m) => m !== "Référent").map((m) => ({ cle: m, nom: m, liste: personnes.filter((p) => !p.referent && p.concerne && metierD(p) === m).sort((a, b) => Number(Boolean(b.volontaire)) - Number(Boolean(a.volontaire))) })),
    ...(avecHors ? [{ cle: "hors", nom: "Pas concernés par le lot 1", liste: personnes.filter((p) => !p.referent && !p.concerne) }] : []),
  ].filter((g) => g.liste.length);
}

/* ═════════ 1. Qui apprend quoi : la liste des membres de Linear (lin/Equipe.tsx) ═════════ */
function Qui({ o }: { o: Outils }) {
  const { e, client } = o;
  const [filtre, setFiltre] = useState("");
  const [metier, setMetier] = useState("");
  const [ouvert, setOuvert] = useState<string | null>(null);
  const q = platD(filtre);
  const vus = e.personnes.filter((p: any) => (!metier || metierD(p) === metier) && (!q || [p.nom, p.poste, p.metier, ...p.gestes].some((x: string) => platD(x).includes(q))));
  const groupes = groupesDe(vus, e.metiers, true);
  const ordre = groupes.flatMap((g) => g.liste);
  const position = ordre.findIndex((p: any) => p.id === ouvert);
  const p = position >= 0 ? ordre[position] : e.personnes.find((x: any) => x.id === ouvert) || null;
  const filtres = [{ cle: "", libelle: "Tous" }, ...e.metiers.filter((m: string) => m !== "Référent").map((m: string) => ({ cle: m, libelle: m }))];
  const libelleFiltre = filtres.find((x) => x.cle === metier)?.libelle ?? "Tous";
  const ajouter = () => {
    const id = nouvelId();
    void ajouterListe(o, "personnes", { id, fiche_id: null, nom: "", poste: "", metier: "", gestes: [], faits: {}, absent: false }).then(() => setOuvert(id));
  };
  const seanceDe = (x: any) => {
    if (!x.concerne) return { texte: "—", vide: false };
    if (x.absent) return { texte: x.rattrapage ? `Rattrapage ${x.rattrapage.quand ? le(x.rattrapage.quand) : "à dater"}` : "Absent, rattrapage à planifier", vide: !x.rattrapage };
    if (!x.seance) return { texte: "Sans séance", vide: true };
    return { texte: x.seance.quand ? `${jourCourt(x.seance.quand)}, ${heureCourte(x.seance.quand)}` : "Séance à dater", vide: !x.seance.quand };
  };
  return (
    <>
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
          <h1 className="font-semibold text-lg">Qui apprend quoi</h1>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex min-w-0 flex-col gap-4">
              <form className="flex flex-col gap-1.5 text-sm" role="search" onSubmit={(ev) => ev.preventDefault()}>
                <Search aria-hidden="true" />
                <input className="flex flex-col gap-1.5 text-sm" type="search" placeholder="Chercher par nom, métier ou geste" aria-label="Chercher une personne" value={filtre} onChange={(ev) => setFiltre(ev.target.value)} />
                {filtre ? (
                  <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" aria-label="Effacer la recherche" onClick={() => setFiltre("")}>
                    <X aria-hidden="true" />
                  </button>
                ) : null}
              </form>
              <Menu
                bouton={(ouvre: boolean, basculer: () => void) => (
                  <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" aria-haspopup="menu" aria-expanded={ouvre} aria-label={`Filtrer : ${libelleFiltre}`} onClick={basculer}>
                    {libelleFiltre}
                    <svg className="flex shrink-0 text-muted-foreground" viewBox="0 0 9 5" aria-hidden="true">
                      <path fill="currentColor" d="M1.915.557a.667.667 0 0 0-.943.943l2.862 2.862a.942.942 0 0 0 1.333 0L8.028 1.5a.667.667 0 0 0-.943-.943L4.5 3.14 1.915.557Z" />
                    </svg>
                  </button>
                )}
              >
                {(fermer: () => void) => (
                  <div className="flex min-w-0 flex-col gap-4" role="menu" aria-label="Filtrer par métier">
                    <ul>
                      {filtres.map((x) => (
                        <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.cle || "tous"}>
                          <button
                            type="button"
                            role="menuitemradio"
                            aria-checked={metier === x.cle}
                            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                            onClick={() => {
                              setMetier(x.cle);
                              fermer();
                            }}
                          >
                            {x.libelle}
                            {metier === x.cle ? <Check className="flex shrink-0 text-muted-foreground" aria-hidden="true" /> : null}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Menu>
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => naviguer(lienPoste(client, "seances"))}>
                <CalendarDays aria-hidden="true" /> Les séances
              </button>
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm cn-button-variant-default" onClick={ajouter}>
                Ajouter une personne
              </button>
            </div>
          </div>
          {o.dit ? (
            <div className="text-pretty text-muted-foreground text-sm">
              <Note teinte="gris" role="status">
                {o.dit}
              </Note>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col rounded-lg border bg-card text-sm" role="table" aria-label="Qui apprend quoi">
          <div className="flex flex-wrap items-center justify-between gap-2" role="row">
            <span />
            <span className="min-w-0 truncate" role="columnheader">
              <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm">Nom</span>
            </span>
            <span role="columnheader">
              <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm">Métier</span>
            </span>
            <span role="columnheader">
              <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm">Gestes du lot 1</span>
            </span>
            <span role="columnheader">
              <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm">Séance</span>
            </span>
            <span />
            <span />
          </div>
          {!groupes.length ? (
            <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" role="row">
              <div className="py-3 text-muted-foreground text-sm" role="cell">
                <strong className="font-medium">Personne de trouvé</strong>
                {e.personnes.length ? "Aucune personne ne correspond à ce filtre." : "« Ajouter une personne » ouvre sa fiche ; Claude peut aussi les ranger d'après les fiches poste."}
              </div>
            </div>
          ) : null}
          {groupes.map((g, gi) => (
            <div key={g.cle} role="rowgroup">
              <div className="flex flex-col" role="row" style={gi ? { marginTop: 8 } : undefined}>
                <span className="min-w-0 truncate" role="cell">
                  {g.nom}
                </span>
                <span className="text-muted-foreground text-xs" role="cell">
                  {g.liste.length}
                </span>
              </div>
              {g.liste.map((x: any) => {
                const sea = seanceDe(x);
                return (
                  <div key={x.id} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" role="row">
                    <div className="flex min-w-0 flex-1 items-center gap-2" role="cell">
                      <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs" aria-hidden="true">
                        {initiales(nomD(x)) || "?"}
                      </span>
                      <span className="min-w-0 truncate">
                        <button type="button" className="font-medium text-sm min-w-0 truncate" onClick={() => setOuvert(x.id)}>
                          {nomD(x)}
                        </button>
                        <span className="text-muted-foreground text-xs" title={direPersonne(x)}>
                          {x.referent ? (
                            <>
                              <span className="flex shrink-0 text-muted-foreground" aria-hidden="true" style={{ display: "inline-block", marginRight: 4, verticalAlign: "-1px" }} />
                              référent, co-anime
                            </>
                          ) : x.volontaire && x.concerne ? (
                            <>
                              <span className="flex shrink-0 text-muted-foreground" aria-hidden="true" style={{ display: "inline-block", marginRight: 4, verticalAlign: "-1px" }} />
                              volontaire, sa séance d&apos;abord
                            </>
                          ) : x.nom ? (
                            x.poste || direPersonne(x)
                          ) : (
                            "nom à noter"
                          )}
                        </span>
                      </span>
                    </div>
                    <div className="" role="cell" title={metierD(x)}>
                      {metierD(x)}
                    </div>
                    <div className="" role="cell" title={x.gestes.join(", ") || "Aucun geste"}>
                      {x.referent ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">{pluriel(x.gestes.length, "geste", "gestes")}</span> : x.gestes.length ? pluriel(x.gestes.length, "geste", "gestes") : "Aucun"}
                    </div>
                    <div className="" role="cell" title={sea.texte} data-vide={sea.vide ? "" : undefined}>
                      {sea.texte}
                    </div>
                    <div className="cn-popover-content absolute z-50 mt-1 flex flex-col gap-1" role="cell">
                      <Menu
                        bouton={(ouvre: boolean, basculer: () => void) => (
                          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-haspopup="menu" aria-expanded={ouvre} aria-label={`Gestes pour ${nomD(x)}`} onClick={basculer}>
                            <MoreHorizontal width={16} height={16} aria-hidden="true" />
                          </button>
                        )}
                      >
                        {(fermer: () => void) => (
                          <div className="flex min-w-0 flex-col gap-4" role="menu" aria-label={`Gestes pour ${nomD(x)}`}>
                            <ul>
                              <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
                                <button
                                  type="button"
                                  role="menuitem"
                                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                                  onClick={() => {
                                    fermer();
                                    setOuvert(x.id);
                                  }}
                                >
                                  <Users aria-hidden="true" /> Ses gestes…
                                </button>
                              </li>
                              <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
                                <button
                                  type="button"
                                  role="menuitem"
                                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                                  onClick={() => {
                                    fermer();
                                    naviguer(lienPoste(client, "sait-faire"));
                                  }}
                                >
                                  <Check aria-hidden="true" /> Il sait faire
                                </button>
                              </li>
                              {!x.referent ? (
                                <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
                                  <button
                                    type="button"
                                    role="menuitem"
                                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                                    onClick={() => {
                                      fermer();
                                      void majPersonne(o, x.id, (y) => ({ ...y, hors: !y.hors }), true);
                                    }}
                                  >
                                    <X aria-hidden="true" /> {x.hors ? "Concerné par le lot 1" : "Pas concerné par le lot 1"}
                                  </button>
                                </li>
                              ) : null}
                            </ul>
                          </div>
                        )}
                      </Menu>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {p ? <CartePersonne key={p.id} o={o} p={p} nav={navSur(position, ordre.length, (i) => setOuvert(ordre[i].id))} fermer={() => setOuvert(null)} /> : null}
    </>
  );
}

function CartePersonne({ o, p, nav, fermer }: { o: Outils; p: any; nav: NavCarte | null; fermer: () => void }) {
  const maj = (fn: (x: any) => any, aussitot = false) => majPersonne(o, p.id, fn, aussitot);
  /* renommer un geste garde ce qui est noté dessus */
  const renommer = (i: number, v: string) =>
    void maj((x) => {
      const gestes = [...tableau(x.gestes)];
      const ancien = gestes[i];
      gestes[i] = v;
      const faits = { ...objet(x.faits) };
      if (faits[ancien]) {
        faits[v] = faits[ancien];
        delete faits[ancien];
      }
      return { ...x, gestes, faits };
    });
  const retirerGeste = (i: number) =>
    void maj((x) => {
      const gestes = tableau(x.gestes).filter((_: any, j: number) => j !== i);
      const faits = { ...objet(x.faits) };
      delete faits[tableau(x.gestes)[i]];
      return { ...x, gestes, faits };
    }, true);
  /* un seul référent : le nommer ôte le titre aux autres */
  const nommerReferent = (v: boolean) => void o.changer("personnes", (liste: any) => tableau(liste).map((x: any) => (x.id === p.id ? { ...x, referent: v } : v ? { ...x, referent: false } : x)), { aussitot: true });
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Formation : ${nomD(p)}`}
      sur="FORMATION · Qui apprend quoi"
      statut={
        <>
          <DalIcone nom={iconePersonne(p)} taille={14} />
          {direPersonne(p)}
        </>
      }
      nav={nav}
      titre={nomD(p)}
      chiffre={p.concerne ? `${p.fait}/${p.gestes.length}` : undefined}
      notes={<Note teinte="gris">Ses gestes de bout en bout, cas inhabituels compris : ce qu&apos;il fera dans Omega dès le démarrage, sur ses vraies données.</Note>}
      actions={
        <>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => naviguer(lienPoste(o.client, "sait-faire"))}>
            Il sait faire
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Nom" valeur={p.nom} aide="Tel qu'il est noté chez le client" changer={(v) => void maj((x) => ({ ...x, nom: v }))} />
      <Champ libelle="Poste" valeur={p.poste} aide="Comptable, acheteur…" changer={(v) => void maj((x) => ({ ...x, poste: v }))} />
      <Champ libelle="Métier" valeur={p.metier} aide="Le groupe de sa séance" changer={(v) => void maj((x) => ({ ...x, metier: v }))} />
      <div className="flex flex-col gap-2 flex-wrap items-center">
        <Interrupteur actif={Boolean(p.referent)} onChange={nommerReferent}>
          Le référent : formé d&apos;abord, il co-anime
        </Interrupteur>
        {!p.referent ? (
          <Interrupteur actif={Boolean(p.hors)} onChange={(v) => void maj((x) => ({ ...x, hors: v }), true)}>
            Pas concerné par le lot 1
          </Interrupteur>
        ) : null}
        {/* lot 4 (point 50) : repéré à l'audit, formé avant les autres de son métier, dans une séance à lui */}
        {!p.referent && !p.hors ? (
          <Interrupteur actif={Boolean(p.volontaire)} onChange={(v) => void maj((x) => ({ ...x, volontaire: v }), true)}>
            Volontaire : sa séance passe avant celle des autres de son métier
          </Interrupteur>
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          Ses gestes du lot 1
          <small className="font-normal text-muted-foreground text-xs">{pluriel(p.gestes.length, "geste", "gestes")}</small>
        </h3>
        {p.gestes.map((g: string, i: number) => (
          <div key={i} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
            <Champ libelle={`Geste ${i + 1}`} valeur={g} changer={(v) => renommer(i, v)} />
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline cn-button-variant-ghost cn-button-size-xs" aria-label={`Retirer le geste ${i + 1}`} onClick={() => retirerGeste(i)}>
              Retirer
            </button>
          </div>
        ))}
        <Ajout texte="Ajouter un geste" ajouter={(t) => void maj((x) => ({ ...x, gestes: [...tableau(x.gestes).filter((y: string) => platD(y) !== platD(t)), t] }), true)} />
      </div>
    </CarteCentrale>
  );
}

/* ═════════ 2. Les séances : la liste de rendez-vous façon Cal.com (daliro/Equipes.tsx) ═════════ */
function Seances({ o }: { o: Outils }) {
  const { e, f } = o;
  const ui = useInterface() as any;
  const depot = useDepot() as any;
  const [onglet, setOnglet] = useState<"a-venir" | "passees">("a-venir");
  const [ouvert, setOuvert] = useState<string | null>(null);
  const aujourd = new Date().toDateString();
  const demain = new Date(new Date().getTime() + 864e5).toDateString();
  const liste = e.seances.filter((s: any) => (onglet === "passees" ? s.passee : !s.passee));
  const groupes =
    onglet === "a-venir"
      ? [
          { titre: "Aujourd'hui", lignes: liste.filter((s: any) => s.quand && new Date(s.quand).toDateString() === aujourd) },
          { titre: "À suivre", lignes: liste.filter((s: any) => s.quand && new Date(s.quand).toDateString() !== aujourd) },
          { titre: "À dater avec le client", lignes: liste.filter((s: any) => !s.quand) },
        ].filter((g) => g.lignes.length)
      : [{ titre: null as string | null, lignes: liste }];
  const ordre = groupes.flatMap((g) => g.lignes);
  const position = ordre.findIndex((s: any) => s.id === ouvert);
  const s = position >= 0 ? ordre[position] : e.seances.find((x: any) => x.id === ouvert) || null;
  const parId = new Map(e.personnes.map((p: any) => [p.id, p]));
  const nouvelle = () => {
    const pris = new Set(e.seances.filter((x: any) => !x.rattrapage).map((x: any) => platD(x.metier)));
    const metier = e.metiers.find((m: string) => m !== "Référent" && !pris.has(platD(m))) || "";
    const id = nouvelId();
    const personnes = e.personnes.filter((p: any) => p.concerne && !p.referent && metier && metierD(p) === metier).map((p: any) => p.id);
    void ajouterListe(o, "seances", { id, quand: null, duree: REGLAGES_FORMATION.dureeMax, metier, personnes, lieu: "sur_place", rdv_id: null, notes: "" }).then(() => setOuvert(id));
  };
  const fen = e.fenetre;
  return (
    <>
      <div className="flex min-w-0 flex-col gap-4">
      <main className="flex min-w-0 flex-col gap-4">
      <h1 className="sr-only">Les séances</h1>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <nav className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted" aria-label="Séances">
          <button type="button" aria-current={onglet === "a-venir" ? "page" : undefined} onClick={() => setOnglet("a-venir")}>
            À venir
          </button>
          <button type="button" aria-current={onglet === "passees" ? "page" : undefined} onClick={() => setOnglet("passees")}>
            Passées
          </button>
        </nav>
        <div className="flex min-w-0 flex-col gap-4">
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => naviguer(`/mail?fo=${f.id}&doc=planning`)}>
            Le mail du planning
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={nouvelle}>
            Nouvelle séance
          </button>
        </div>
      </div>
      {o.dit ? (
        <p className="text-pretty text-muted-foreground text-sm" role="status">
          {o.dit}
        </p>
      ) : null}
      {ordre.length ? (
        <div className="cn-card flex min-w-0 flex-col gap-3 px-4">
          {groupes.map((g) => (
            <div key={g.titre ?? "tout"} className="flex flex-col">
              {g.titre ? <div className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">{g.titre}</div> : null}
              <ul className="cn-card flex min-w-0 flex-col gap-3 px-4">
                {g.lignes.map((x: any) => {
                  const noms = x.personnes.map((id: string) => parId.get(id)).filter(Boolean).map((p: any) => nomD(p));
                  const rdv = x.rdv_id ? tableau(o.etat.rdv).find((r: any) => r.id === x.rdv_id && !r.supprime_le) : null;
                  const mention = x.quand && !x.passee ? (new Date(x.quand).toDateString() === aujourd ? "Aujourd'hui" : new Date(x.quand).toDateString() === demain ? "Demain" : null) : null;
                  return (
                    <li
                      key={x.id}
                      className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50"
                      data-ouverte={ouvert === x.id ? "" : undefined}
                      onClick={(ev) => {
                        if ((ev.target as HTMLElement).closest("a,button,input")) return;
                        setOuvert(x.id);
                      }}
                    >
                      <div className="text-muted-foreground text-xs">
                        <p className="text-muted-foreground text-xs">{x.quand ? jourCourt(x.quand) : "À dater"}</p>
                        <p className="text-muted-foreground text-xs">{x.quand ? `${heureCourte(x.quand)} - ${heureCourte(x.fin)}` : `${x.duree} min`}</p>
                        <span className="" title={x.lieu === "visio" ? "En visio" : "Sur place"}>
                          <span className="flex shrink-0 text-muted-foreground" aria-hidden="true">
                            {x.lieu === "visio" ? <Video width={10} height={10} /> : <MapPin width={10} height={10} />}
                          </span>
                          <span className="min-w-0 truncate">{x.lieu === "visio" ? "En visio" : "Sur place"}</span>
                        </span>
                      </div>
                      <div className="">
                        <button type="button" className="font-medium text-sm" onClick={() => setOuvert(x.id)}>
                          {x.referent ? "Séance du référent" : `${x.rattrapage ? "Rattrapage" : "Séance"} · ${x.metier || "métier à préciser"}`}
                        </button>
                        <p className="text-muted-foreground text-xs">
                          {noms.length ? noms.join(", ") : "Personne d'inscrit"}
                          {!x.referent && e.referent ? ` · co-animée par ${nomD(e.referent)}` : ""}
                        </p>
                        {mention ? <p className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">{mention}</p> : null}
                        {x.notes ? <p className="text-muted-foreground text-xs">&quot;{x.notes.length > 120 ? `${x.notes.slice(0, 120)}…` : x.notes}&quot;</p> : null}
                        {x.rattrapage ? (
                          <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-teinte="gris">
                            Rattrapage
                          </span>
                        ) : null}
                        {x.horsFenetre ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">{`Hors des ${REGLAGES_FORMATION.fenetreOuvres} jours ouvrés avant le démarrage`}</span> : null}
                        {x.tropLongue ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">Plus d&apos;une heure et demie</span> : null}
                        {rdv ? (
                          <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-teinte="vert">
                            À l&apos;agenda
                          </span>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {rdv ? (
                          <button type="button" className="text-muted-foreground text-xs" onClick={() => ui.ouvrirRdv(rdv)}>
                            Ouvrir le rendez-vous
                          </button>
                        ) : x.quand ? (
                          <button type="button" className="text-muted-foreground text-xs cn-button-variant-default" onClick={() => void mettreAgenda(o, depot, x, noms)}>
                            Mettre à l&apos;agenda
                          </button>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="cn-card flex min-w-0 flex-col items-start gap-2 px-4 text-sm">
          <span className="flex text-muted-foreground">
            <CalendarDays width={20} height={20} aria-hidden="true" />
          </span>
          <p className="font-medium">{onglet === "passees" ? "Aucune séance passée" : "Aucune séance à venir"}</p>
          <p className="text-pretty text-muted-foreground">{onglet === "passees" ? "Les séances faites s'afficheront ici." : "« Nouvelle séance » en pose une pour le prochain métier, à dater avec le client."}</p>
        </div>
      )}
      </main>
      </div>
      {s ? <CarteSeance key={s.id} o={o} s={s} nav={navSur(position, ordre.length, (i) => setOuvert(ordre[i].id))} fermer={() => setOuvert(null)} /> : null}
    </>
  );
}

/* une séance va dans l'agenda de l'app comme les autres rendez-vous (et dans Google Agenda quand il est relié) */
async function mettreAgenda(o: Outils, depot: any, s: any, noms: string[]) {
  try {
    const rdv = await depot.creerRdv({
      titre: `Formation Omega · ${s.referent ? "référent" : minuscule(s.metier || "séance")} · ${o.client.nom}`,
      type: s.lieu === "visio" ? "call" : "rdv",
      client_id: o.client.id,
      debut: new Date(s.quand).toISOString(),
      fin: finSeance(s),
      duree_min: Number(s.duree) || REGLAGES_FORMATION.dureeMax,
      lieu: s.lieu === "visio" ? null : o.client.adresse || null,
      notes: `Formation Omega${noms.length ? ` : ${noms.join(", ")}` : ""}${s.notes ? `\n\n${s.notes}` : ""}`,
      source: "app",
    });
    await majSeance(o, s.id, (x) => ({ ...x, rdv_id: rdv.id }), true);
    dire(rdv.google_event_id ? "Séance mise à l'agenda, et dans Google Agenda" : "Séance mise à l'agenda");
  } catch (err: any) {
    dire(`La séance n'a pas pu être mise à l'agenda : ${err.message}`, { erreur: true });
  }
}

function CarteSeance({ o, s, nav, fermer }: { o: Outils; s: any; nav: NavCarte | null; fermer: () => void }) {
  const ui = useInterface() as any;
  const depot = useDepot() as any;
  const { e } = o;
  const maj = (fn: (x: any) => any, aussitot = false) => majSeance(o, s.id, fn, aussitot);
  const rdv = s.rdv_id ? tableau(o.etat.rdv).find((r: any) => r.id === s.rdv_id && !r.supprime_le) : null;
  const decale = rdv && s.quand && (new Date(rdv.debut).getTime() !== new Date(s.quand).getTime() || (rdv.fin && new Date(rdv.fin).getTime() !== new Date(finSeance(s) as string).getTime()));
  const noms = s.personnes.map((id: string) => e.personnes.find((p: any) => p.id === id)).filter(Boolean).map((p: any) => nomD(p));
  const candidats = e.personnes.filter((p: any) => p.concerne || s.personnes.includes(p.id));
  const reporter = () =>
    void depot
      .modifierRdv(rdv.id, { debut: new Date(s.quand).toISOString(), fin: finSeance(s), duree_min: Number(s.duree) || REGLAGES_FORMATION.dureeMax })
      .then(() => dire("Rendez-vous déplacé dans l'agenda"))
      .catch((err: any) => dire(`Le rendez-vous n'a pas pu être déplacé : ${err.message}`, { erreur: true }));
  const fen = e.fenetre;
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Séance : ${s.referent ? "le référent" : s.metier}`}
      sur={`FORMATION · Séance${s.rattrapage ? " de rattrapage" : ""}`}
      statut={
        <>
          <DalIcone nom={s.passee ? "IssueStatusDone" : s.quand ? "IssueStatusStarted" : "IssueStatusTodo"} taille={14} />
          {s.passee ? "Passée" : s.quand ? (rdv ? "Datée, à l'agenda" : "Datée") : "À dater avec le client"}
        </>
      }
      nav={nav}
      titre={s.referent ? "Séance du référent" : `${s.rattrapage ? "Rattrapage" : "Séance"} · ${s.metier || "métier à préciser"}`}
      chiffre={`${s.duree} min`}
      echeance={s.quand ? { texte: `${jourCourt(s.quand)}, ${heureCourte(s.quand)}` } : null}
      notes={
        <Note teinte="gris">{`Une heure et demie au plus, un métier par séance, sur ses vrais cas${fen ? `, entre le ${leJ(fen.du)} et le ${leJ(fen.au)}` : ""}. Un absent a une séance de rattrapage, sans bloquer les autres.`}</Note>
      }
      actions={
        <>
          {rdv ? (
            <>
              {decale ? (
                <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={reporter}>
                  Reporter dans l&apos;agenda
                </button>
              ) : null}
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => ui.ouvrirRdv(rdv)}>
                Ouvrir le rendez-vous
              </button>
            </>
          ) : s.quand ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={() => void mettreAgenda(o, depot, s, noms)}>
              Mettre à l&apos;agenda
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Quand" type="datetime-local" valeur={champInstant(s.quand)} changer={(v) => void maj((x) => ({ ...x, quand: v ? new Date(v).toISOString() : null }))} />
      <Champ libelle="Durée (minutes)" largeur="court" type="number" valeur={s.duree} changer={(v) => void maj((x) => ({ ...x, duree: Math.max(15, Math.min(Number(v) || REGLAGES_FORMATION.dureeMax, 240)) }))} />
      {!s.referent ? <Champ libelle="Métier" valeur={s.metier} aide="Comptabilité, achats…" changer={(v) => void maj((x) => ({ ...x, metier: v }))} /> : null}
      <div className="flex flex-col gap-2 flex-wrap items-center">
        <Interrupteur actif={s.lieu === "visio"} onChange={(v) => void maj((x) => ({ ...x, lieu: v ? "visio" : "sur_place" }), true)}>
          En visio (sinon sur place)
        </Interrupteur>
        <Interrupteur actif={Boolean(s.rattrapage)} onChange={(v) => void maj((x) => ({ ...x, rattrapage: v }), true)}>
          Séance de rattrapage
        </Interrupteur>
      </div>
      <div className="flex flex-col gap-2 flex-wrap items-center">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          Qui vient
          <small className="font-normal text-muted-foreground text-xs">{pluriel(s.personnes.length, "personne", "personnes")}</small>
        </h3>
        {candidats.map((p: any) => (
          <Interrupteur key={p.id} actif={s.personnes.includes(p.id)} onChange={(v) => void maj((x) => ({ ...x, personnes: v ? [...tableau(x.personnes), p.id] : tableau(x.personnes).filter((y: string) => y !== p.id) }), true)}>
            {`${nomD(p)} · ${p.referent ? "référent" : metierD(p)}`}
          </Interrupteur>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">Le déroulé</h3>
        <label className="flex w-full items-center gap-2 text-muted-foreground min-w-0 flex-col gap-4">
          <span className="sr-only">Le déroulé de la séance</span>
          <textarea className="cn-textarea flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50" value={s.notes || ""} rows={6} placeholder="Ses gestes de bout en bout, un cas inhabituel, puis chacun refait seul" onChange={(ev) => void maj((x) => ({ ...x, notes: ev.target.value }))} />
        </label>
      </div>
    </CarteCentrale>
  );
}

/* ═════════ 3. Il sait faire : les « Tasks » de Plain, comme la Conformité de Tamila (tamila/Conformite.tsx) ═════════
   Une tâche par geste et par personne. La case de Plain sélectionne (puis la barre des actions groupées) ; les onglets
   À noter · Absents · Faits seul, le tri Par séance · Par personne ; une tâche ouverte, le volet de 360 avec « Noter fait
   seul » à la place de « Traiter dans le dossier ». Styles : ../tamila/tamp.css, tamp-comptes.css, tamp-taches.css et
   tam.css (la barre), aux couleurs de Daliro (.tamp.dal-ap, ./dal-initiative.css) ; le placement seul dans ./eq-fo.css. */
type OngletSait = "noter" | "absents" | "faits";
type GesteSait = { cle: string; p: any; g: string; faite: boolean };
const seanceDe = (p: any) => (p.seance?.quand ? `séance du ${le(p.seance.quand)}` : p.seance ? "séance à dater" : "sans séance");

function SaitFaire({ o }: { o: Outils }) {
  const { e, client } = o;
  const [onglet, setOnglet] = useState<OngletSait>("noter");
  const [tri, setTri] = useState<"seance" | "personne">("seance");
  const [ouverte, setOuverte] = useState<string | null>(null);
  /* la case de Plain : sélection multiple, puis la barre des actions groupées */
  const [selection, setSelection] = useState<Set<string>>(() => new Set());
  const [message, setMessage] = useState<string | null>(null);
  const { ouvert: triOuvert, setOuvert: ouvrirTri, boite: boiteTri } = useOuvert<HTMLDivElement>();
  const { ouvert: segOuvert, setOuvert: ouvrirSeg, boite: boiteSeg } = useOuvert<HTMLDivElement>();
  const { ouvert: plusOuvert, setOuvert: ouvrirPlus, boite: boitePlus } = useOuvert<HTMLSpanElement>();

  const gestes: GesteSait[] = e.personnes
    .filter((p: any) => p.concerne)
    .flatMap((p: any) => p.gestes.map((g: string) => ({ cle: `${p.id}:${g}`, p, g, faite: Boolean(p.faits[g]?.le) })));
  const aNoter = gestes.filter((x) => !x.faite && !x.p.absent);
  const absents = gestes.filter((x) => !x.faite && x.p.absent);
  const faits = gestes.filter((x) => x.faite);
  const ONGLETS: { cle: OngletSait; libelle: string; nb: number; faite?: boolean }[] = [
    { cle: "noter", libelle: "À noter", nb: aNoter.length },
    { cle: "absents", libelle: "Absents", nb: absents.length },
    { cle: "faits", libelle: "Faits seul", nb: faits.length, faite: true },
  ];
  const courant = ONGLETS.find((x) => x.cle === onglet)!;
  const rang = (x: GesteSait) => x.p.gestes.indexOf(x.g);
  const date = (x: GesteSait) => x.p.seance?.quand || "9999";
  const parNom = (a: GesteSait, b: GesteSait) => nomD(a.p).localeCompare(nomD(b.p), "fr") || rang(a) - rang(b);
  const liste = (onglet === "faits" ? faits : onglet === "absents" ? absents : aNoter)
    .slice()
    .sort((a, b) => (tri === "personne" ? parNom(a, b) : String(date(a)).localeCompare(String(date(b))) || parNom(a, b)));
  const t = gestes.find((x) => x.cle === ouverte) ?? null;
  const choisis = gestes.filter((x) => selection.has(x.cle));

  /* « fait seul » : un geste de l'équipe, noté pendant la séance (le, par) ; retiré, il redevient à noter */
  const noter = (lot: GesteSait[], fait: boolean) => {
    const par = new Map<string, string[]>();
    for (const x of lot) par.set(x.p.id, [...(par.get(x.p.id) || []), x.g]);
    return o.changer(
      "personnes",
      (v: any) =>
        tableau(v).map((x: any) => {
          const gs = par.get(x.id);
          if (!gs) return x;
          const f = { ...objet(x.faits) };
          for (const g of gs) {
            if (!fait) delete f[g];
            else if (!f[g]?.le) f[g] = { le: iso(), par: o.membre };
          }
          return { ...x, faits: f };
        }),
      { aussitot: true },
    );
  };
  const grouper = (fait: boolean) => {
    const lot = choisis.filter((x) => x.faite !== fait);
    void noter(lot, fait).then(() => {
      setSelection(new Set());
      setMessage(fait ? `${pluriel(lot.length, "geste noté", "gestes notés")} « fait seul »` : `« Fait seul » retiré de ${pluriel(lot.length, "geste", "gestes")}`);
    });
  };
  const presence = (p: any, absent: boolean) => void majPersonne(o, p.id, (x) => ({ ...x, absent }), true);
  const rattrapage = (p: any) => {
    const id = nouvelId();
    void ajouterListe(o, "seances", { id, quand: null, duree: REGLAGES_FORMATION.dureeMax, metier: metierD(p), personnes: [p.id], lieu: "sur_place", rdv_id: null, notes: "", rattrapage: true }).then(() => {
      dire(`Rattrapage posé pour ${nomD(p)} : à dater avec le client`);
      naviguer(lienPoste(client, "seances"));
    });
  };
  /* Échap referme la tâche ouverte, comme le volet de Plain */
  useEffect(() => {
    if (!ouverte) return;
    const touche = (ev: KeyboardEvent) => {
      if (ev.key !== "Escape" || ev.defaultPrevented) return;
      if ((ev.target as HTMLElement).closest("input, textarea, select") || document.querySelector('[role="menu"], [role="dialog"][aria-modal="true"]')) return;
      ev.preventDefault();
      setOuverte(null);
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, [ouverte]);

  const avatar = (p: any) => (
    <span className="flex shrink-0 text-muted-foreground" style={{ background: "var(--ef-chart-2)" }} title={nomD(p)}>
      {initiales(nomD(p))}
    </span>
  );
  const vide =
    !gestes.length
      ? "Personne n'a encore de geste du lot 1 : ils se donnent dans « Qui apprend quoi »."
      : onglet === "faits"
        ? "Aucun geste noté « fait seul » pour l'instant."
        : onglet === "absents"
          ? "Aucune absence notée. Une personne absente a sa séance de rattrapage, sans bloquer les autres."
          : "Rien à noter : chaque personne présente refait ses gestes seule.";
  const aller = (poste: string) => naviguer(lienPoste(client, poste));

  return (
    <PlainCarte className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col" data-ouvert={!!t}>
        <div className="flex flex-col">
          <header className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
            <h1 className="font-medium text-sm">Il sait faire</h1>
            <span className="flex flex-wrap items-center gap-2">
              {o.dit ? <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{o.dit}</span> : null}
              {t ? (
                <button type="button" className="flex shrink-0 text-muted-foreground" aria-label="Masquer le volet" onClick={() => setOuverte(null)}>
                  <PlainIcone nom="Ecran" />
                </button>
              ) : null}
            </span>
          </header>
          <section aria-label="Les gestes à refaire seul">
            <div className="flex w-fit items-center gap-1 rounded-lg border p-0.5">
              {t ? null : (
                <div className="flex w-fit items-center gap-1 rounded-lg border p-0.5" role="tablist">
                  {ONGLETS.map((x) => (
                    <button key={x.cle} type="button" role="tab" aria-selected={onglet === x.cle} className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted" onClick={() => setOnglet(x.cle)}>
                      <PlainIcone nom={x.faite ? "Faite" : "AFaire"} className={x.faite ? "tamp-faite" : "tamp-afaire"} />
                      {x.libelle} <small className="font-normal text-muted-foreground text-xs">{x.nb}</small>
                    </button>
                  ))}
                </div>
              )}
              <div ref={boiteSeg} className={t ? undefined : "tamp-menu-segments"} style={{ position: "relative" }}>
                <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-sm" style={{ marginLeft: 0 }} aria-haspopup="menu" aria-expanded={segOuvert} onClick={() => ouvrirSeg((v) => !v)}>
                  <PlainIcone nom={courant.faite ? "Faite" : "AFaire"} className={courant.faite ? "tamp-faite" : "tamp-afaire"} />
                  {courant.libelle} <small className="font-normal text-muted-foreground text-xs">{courant.nb}</small>
                  <TamIcone nom="Chevron" taille={14} style={{ transform: "rotate(90deg)" }} />
                </button>
                {segOuvert ? (
                  <div className="cn-popover-content absolute z-50 mt-1 flex flex-col gap-1" role="menu" style={{ top: 38, left: 0, width: 180 }}>
                    {ONGLETS.map((x) => (
                      <button key={x.cle} type="button" role="menuitemradio" aria-checked={onglet === x.cle} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => (setOnglet(x.cle), ouvrirSeg(false))}>
                        <PlainIcone nom={x.faite ? "Faite" : "AFaire"} taille={14} />
                        <span style={{ flex: 1 }}>{x.libelle}</span>
                        <small className="font-normal text-muted-foreground text-xs">{x.nb}</small>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
              <div ref={boiteTri} style={{ position: "relative", marginLeft: "auto" }}>
                <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-sm" aria-haspopup="menu" aria-expanded={triOuvert} onClick={() => ouvrirTri((v) => !v)}>
                  <PlainIcone nom="Tri" />
                  {tri === "seance" ? "Par séance" : "Par personne"}
                  <TamIcone nom="Chevron" taille={14} style={{ transform: "rotate(90deg)" }} />
                </button>
                {triOuvert ? (
                  <div className="cn-popover-content absolute z-50 mt-1 flex flex-col gap-1" role="menu" style={{ top: 38, right: 0, width: 160 }}>
                    {(
                      [
                        ["seance", "Par séance"],
                        ["personne", "Par personne"],
                      ] as ["seance" | "personne", string][]
                    ).map(([k, l]) => (
                      <button key={k} type="button" role="menuitemradio" aria-checked={tri === k} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => (setTri(k), ouvrirTri(false))}>
                        <span style={{ flex: 1 }}>{l}</span>
                        {tri === k ? "✓" : ""}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => aller("qui")}>
              <PlainIcone nom="Plus" />
              <span>Donner un geste (Qui apprend quoi)</span>
            </button>
            <ul>
              {liste.map((x) => (
                <li key={x.cle} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" aria-current={x.cle === ouverte} data-faite={x.faite ? "" : undefined}>
                  <div
                    className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50"
                    role="button"
                    tabIndex={0}
                    aria-label={`${nomD(x.p)} : ${x.g}`}
                    onClick={() => setOuverte(x.cle)}
                    onKeyDown={(ev) => {
                      if (ev.target !== ev.currentTarget || (ev.key !== "Enter" && ev.key !== " ")) return;
                      ev.preventDefault();
                      setOuverte(x.cle);
                    }}
                  >
                    <button
                      type="button"
                      className="flex shrink-0 text-muted-foreground"
                      aria-pressed={selection.has(x.cle)}
                      aria-label={`Sélectionner : ${nomD(x.p)}, ${x.g}`}
                      onClick={(ev) => {
                        ev.stopPropagation();
                        setMessage(null);
                        setSelection((v) => {
                          const n = new Set(v);
                          if (n.has(x.cle)) n.delete(x.cle);
                          else n.add(x.cle);
                          return n;
                        });
                      }}
                    >
                      <PlainIcone nom={x.faite || selection.has(x.cle) ? "Faite" : "AFaire"} className={x.faite ? "tamp-faite" : "tamp-afaire"} />
                    </button>
                    <span className="font-medium text-sm">
                      <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{x.p.referent && metierD(x.p) !== "Référent" ? `${nomD(x.p)} · référent` : nomD(x.p)}</span>
                      <b>{x.g}</b>
                    </span>
                    <span className="text-muted-foreground text-xs">
                      <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                        <span className="flex shrink-0 text-muted-foreground">
                          <TamIcone nom="Users" taille={12} />
                        </span>
                        {`${metierD(x.p)} · ${seanceDe(x.p)}`}
                      </span>
                    </span>
                    <span className="" data-absent={x.p.absent ? "" : undefined} title={x.p.absent ? `${nomD(x.p)} n'a pas suivi sa séance` : nomD(x.p)}>
                      {avatar(x.p)}
                    </span>
                  </div>
                </li>
              ))}
              {!liste.length ? <li className="py-3 text-muted-foreground text-sm">{vide}</li> : null}
            </ul>
          </section>
        </div>

        {t ? (
          <aside className="cn-card flex min-w-0 flex-col gap-3 px-4" aria-label={`${nomD(t.p)} : ${t.g}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{nomD(t.p)}</span>
              <span style={{ display: "flex" }}>
                <span ref={boitePlus} style={{ position: "relative", display: "inline-flex" }}>
                  <button type="button" className="flex shrink-0 text-muted-foreground" aria-label="Plus" aria-haspopup="menu" aria-expanded={plusOuvert} onClick={() => ouvrirPlus((v) => !v)}>
                    <PlainIcone nom="Points" />
                  </button>
                  {plusOuvert ? (
                    <span className="cn-popover-content absolute z-50 mt-1 flex flex-col gap-1" role="menu" style={{ top: 36, right: 0, width: 230 }}>
                      <button type="button" role="menuitem" className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => (ouvrirPlus(false), aller("seances"))}>
                        Ouvrir les séances
                      </button>
                      <button type="button" role="menuitem" className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => (ouvrirPlus(false), aller("qui"))}>
                        Ses gestes dans « Qui apprend quoi »
                      </button>
                      <button type="button" role="menuitem" className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => (ouvrirPlus(false), aller("fiches"))}>
                        Sa fiche au poste
                      </button>
                    </span>
                  ) : null}
                </span>
                <button type="button" className="flex shrink-0 text-muted-foreground" aria-label="Fermer" onClick={() => setOuverte(null)}>
                  <PlainIcone nom="Croix" />
                </button>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                <PlainIcone nom={t.faite ? "Faite" : "AFaire"} className={t.faite ? "tamp-faite" : "tamp-afaire"} />
                {t.faite ? "Fait seul" : t.p.absent ? "À rattraper" : "À noter"}
              </span>
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => aller("qui")} title="Ses gestes se changent dans « Qui apprend quoi »">
                {avatar(t.p)}
                {t.p.referent ? `${nomD(t.p)}, référent` : nomD(t.p)}
              </button>
              <button
                type="button"
                className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm"
                onClick={() => void noter([t], !t.faite).then(() => dire(t.faite ? `« Fait seul » retiré : ${t.g}` : `Noté « fait seul » : ${t.g}, ${nomD(t.p)}`))}
              >
                <TamIcone nom="Resolved" taille={18} />
                {t.faite ? "Retirer « fait seul »" : "Noter fait seul"}
              </button>
            </div>
            <h2 className="">{t.g}</h2>
            <p className="text-muted-foreground text-xs">
              {t.faite ? `Fait seul le ${le(t.p.faits[t.g].le)}${t.p.faits[t.g].par ? `, noté par ${t.p.faits[t.g].par}` : ""}` : `${metierD(t.p)}, ${seanceDe(t.p)}`}
            </p>
            <p className="text-pretty text-muted-foreground text-sm">
              {t.faite
                ? "Noté pendant la séance ou juste après : ce geste a été refait seul, sur un vrai cas."
                : t.p.absent
                  ? `${nomD(t.p)} n'a pas suivi sa séance : ce geste se refait seul à la séance de rattrapage, sans bloquer les autres.`
                  : "On vérifie que ce geste est refait seul, sur un vrai cas, pas seulement la présence à la séance : l'équipe le note pendant la séance."}
            </p>
            <hr />
            <dl className="">
              <dt className="text-muted-foreground">Personne</dt>
              <dd className="min-w-0">
                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title={nomD(t.p)}>
                  <span className="flex shrink-0 text-muted-foreground">
                    <TamIcone nom="Users" taille={12} />
                  </span>
                  <span className="min-w-0 truncate">{nomD(t.p)}</span>
                </span>
              </dd>
              <dt className="text-muted-foreground">Métier</dt>
              <dd className="min-w-0">{!t.p.referent ? metierD(t.p) : metierD(t.p) === "Référent" ? "Référent, co-anime" : `${metierD(t.p)} · référent, co-anime`}</dd>
              <dt className="text-muted-foreground">Séance</dt>
              <dd className="min-w-0">{t.p.seance?.quand ? `Le ${leJ(t.p.seance.quand)}, à ${heureCourte(t.p.seance.quand)}` : t.p.seance ? "À dater avec le client" : "Pas encore de séance"}</dd>
              <dt className="text-muted-foreground">Présence</dt>
              <dd className="">
                <span>{t.p.absent ? "N'a pas suivi sa séance" : "A suivi sa séance"}</span>
                <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-sm" onClick={() => presence(t.p, !t.p.absent)}>
                  {t.p.absent ? "Noter présent" : "Noter absent"}
                </button>
              </dd>
              {t.p.absent && !t.p.autonome ? (
                <>
                  <dt className="text-muted-foreground">Rattrapage</dt>
                  <dd className="">
                    {t.p.rattrapage ? (
                      <span>{t.p.rattrapage.quand ? `Le ${leJ(t.p.rattrapage.quand)}, à ${heureCourte(t.p.rattrapage.quand)}` : "Posé, à dater avec le client"}</span>
                    ) : (
                      <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-sm" onClick={() => rattrapage(t.p)}>
                        Planifier son rattrapage
                      </button>
                    )}
                  </dd>
                </>
              ) : null}
              <dt className="text-muted-foreground">Ses gestes</dt>
              <dd className="min-w-0">{`${t.p.fait} sur ${pluriel(t.p.gestes.length, "geste fait", "gestes faits")} seul`}</dd>
            </dl>
          </aside>
        ) : null}
      </div>
      {choisis.length || message ? (
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-card px-3 py-2" role="toolbar" aria-label="Actions sur la sélection">
            {message ? <span role="status">{message}</span> : <span>{pluriel(choisis.length, "geste sélectionné", "gestes sélectionnés")}</span>}
            {choisis.some((x) => !x.faite) ? (
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => grouper(true)}>
                Noter fait seul
              </button>
            ) : null}
            {choisis.some((x) => x.faite) ? (
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => grouper(false)}>
                Retirer « fait seul »
              </button>
            ) : null}
            <button
              type="button"
              className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm"
              aria-label="Fermer"
              onClick={() => {
                setSelection(new Set());
                setMessage(null);
              }}
            >
              <TamIcone nom="StatusCanceled" />
            </button>
          </div>
        </div>
      ) : null}
    </PlainCarte>
  );
}

/* ═════════ 4. Les fiches au poste : une page de la Formation d'espace2 (formation/Article.tsx) ═════════ */
function blocs(liste: any[]) {
  return liste.map((b, i) => {
    if (b.liste)
      return (
        <ul key={i}>
          {b.liste.map((l: string, j: number) => (
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={j}>{l}</li>
          ))}
        </ul>
      );
    return <p key={i}>{b.p}</p>;
  });
}

function Fiches({ o }: { o: Outils }) {
  const { e, f } = o;
  const ui = useInterface() as any;
  const metiers: string[] = [];
  for (const m of [...e.personnes.filter((p: any) => p.concerne && (p.metier || "").trim()).map((p: any) => p.metier.trim()), ...f.fiches.map((x: any) => x.metier)]) if (m && !metiers.some((y) => platD(y) === platD(m))) metiers.push(m);
  const [choix, setChoix] = useState<string | null>(() => metiers.find((m) => !ficheD(f, m)?.remise_le) || metiers[0] || null);
  const [edition, setEdition] = useState(false);
  /* changer de fiche remonte au titre de la page (le « Suivant » est en bas) */
  const haut = useRef<HTMLDivElement | null>(null);
  const premier = useRef(true);
  useEffect(() => {
    if (premier.current) {
      premier.current = false;
      return;
    }
    haut.current?.scrollIntoView({ block: "start" });
  }, [choix]);
  if (!metiers.length || !choix) {
    return (
      <div className="flex min-w-0 flex-col gap-4">
        <header>
          <p className="text-muted-foreground text-xs">Formation</p>
          <h1 className="font-semibold text-lg">Les fiches au poste</h1>
          <p className="text-pretty text-muted-foreground text-sm">Aucun métier pour l&apos;instant. Une fiche d&apos;une page par métier, à garder au poste : elles suivent les métiers de « Qui apprend quoi ». Donnez un métier et des gestes aux personnes du lot 1.</p>
        </header>
      </div>
    );
  }
  const fiche = ficheD(f, choix) || { metier: choix, texte: "", relue_le: null, remise_le: null };
  const sections = lireMarkdown(fiche.texte) as any[];
  const i = metiers.findIndex((m) => platD(m) === platD(choix));
  const suivant = metiers[i + 1] || null;
  const pour = e.personnes.filter((p: any) => p.concerne && platD(p.metier) === platD(choix)).map((p: any) => nomD(p));
  const autres = metiers.filter((m) => platD(m) !== platD(choix));
  const etatFiche = !String(fiche.texte || "").trim()
    ? "Pas encore écrite : Claude la prépare, ou l'équipe l'écrit ici."
    : fiche.remise_le
      ? `Remise le ${leJ(fiche.remise_le)}${fiche.remise_par ? `, notée par ${fiche.remise_par}` : ""}.`
      : fiche.relue_le
        ? `Relue le ${leJ(fiche.relue_le)}${fiche.relue_par ? ` par ${fiche.relue_par}` : ""} : à remettre à chaque personne du métier.`
        : "À relire par l'équipe avant de la remettre.";
  const noterRemise = () =>
    ui.confirmer({
      titre: `Fiche « ${choix} » remise ?`,
      texte: `Chaque personne du métier a reçu sa fiche au poste${pour.length ? ` (${pour.join(", ")})` : ""}. L'app le note ; le critère de « Prêt à démarrer » avance.`,
      faire: () => majFiche(o, choix, (x) => ({ ...x, remise_le: iso(), remise_par: o.membre }), true),
      libelle: "Noter remise",
      fait: "Fiche notée remise",
    });
  const ecrite = Boolean(String(fiche.texte || "").trim());
  return (
    <>
      <div className="flex min-w-0 flex-col gap-4" ref={haut}>
        <header>
          <p className="text-muted-foreground text-xs">Formation · Fiches au poste</p>
          <h1 className="font-semibold text-lg">{`Fiche au poste : ${choix}`}</h1>
          <p className="text-pretty text-muted-foreground text-sm">
            {`Une page par métier, à garder au poste : ses gestes, l'inhabituel, à qui demander.${pour.length ? ` Pour ${pour.join(", ")}.` : ""}`}
            {autres.length ? " Les autres fiches : " : ""}
            {autres.map((m, k) => (
              <span key={m}>
                {k ? ", " : ""}
                <a
                  href="#"
                  onClick={(ev) => {
                    ev.preventDefault();
                    setEdition(false);
                    setChoix(m);
                  }}
                >
                  {m}
                </a>
              </span>
            ))}
            {autres.length ? "." : ""}
          </p>
          <p className="grid gap-4 sm:grid-cols-2">{etatFiche}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" onClick={() => setEdition(true)}>
              {ecrite ? "Modifier la fiche" : "Écrire la fiche"}
            </button>
            {ecrite && !fiche.remise_le ? (
              <button
                type="button"
                className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm"
                onClick={() => void majFiche(o, choix, (x) => ({ ...x, relue_le: x.relue_le ? null : iso(), relue_par: x.relue_le ? null : o.membre }), true)}
              >
                {fiche.relue_le ? "Pas encore relue" : "Noter relue"}
              </button>
            ) : null}
            {fiche.relue_le && !fiche.remise_le ? (
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={noterRemise}>
                Noter remise
              </button>
            ) : null}
            {fiche.remise_le ? (
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" onClick={() => void majFiche(o, choix, (x) => ({ ...x, remise_le: null, remise_par: null }), true).then(() => dire("Remise retirée"))}>
                Retirer la remise
              </button>
            ) : null}
          </div>
        </header>
        <div className="">
          {sections.map((s: any) => (
            <section key={s.id} id={s.id} className="cn-card flex min-w-0 flex-col gap-3 px-4" data-niveau={s.titre ? (s.niveau === 3 ? 3 : 2) : 3}>
              {s.titre ? s.niveau === 3 ? <h3 className="font-medium text-sm">{s.titre}</h3> : <h2 className="font-medium text-sm">{s.titre}</h2> : null}
              {blocs(s.blocs)}
            </section>
          ))}
        </div>
        {suivant ? (
          <a
            href="#"
            className=""
            onClick={(ev) => {
              ev.preventDefault();
              setEdition(false);
              setChoix(suivant);
            }}
          >
            <span className="text-muted-foreground text-xs">Suivant</span>
            <span className="font-medium text-sm">{`Fiche au poste : ${suivant}`}</span>
          </a>
        ) : null}
      </div>
      {/* l'écriture de la fiche, dans la carte au milieu (../lin/CarteCentrale.tsx) : la page se met à jour derrière */}
      {edition ? (
        <CarteCentrale
          ouverte
          fermer={() => setEdition(false)}
          libelle={`Fiche au poste : ${choix}`}
          sur="FORMATION · Fiches au poste"
          statut={
            <>
              <DalIcone nom={fiche.remise_le ? "IssueStatusDone" : fiche.relue_le ? "IssueStatusStarted" : "IssueStatusTodo"} taille={14} />
              {fiche.remise_le ? "Remise" : fiche.relue_le ? "Relue, à remettre" : "À relire"}
            </>
          }
          titre={`Fiche au poste : ${choix}`}
          notes={<Note teinte="gris">Titres avec ## ou ###, listes avec un tiret, un paragraphe par ligne. La page se met à jour derrière la carte.</Note>}
          actions={
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => setEdition(false)}>
              Fermer
            </button>
          }
        >
          <div className="flex flex-col gap-2">
            <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
              Le texte de la fiche
              {o.dit ? <small className="font-normal text-muted-foreground text-xs">{o.dit}</small> : null}
            </h3>
            <label className="flex w-full items-center gap-2 text-muted-foreground min-w-0 flex-col gap-4">
              <span className="sr-only">Le texte de la fiche, en markdown simple</span>
              <textarea className="cn-textarea flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50" value={fiche.texte || ""} rows={18} placeholder={"## Vos tâches dans Omega\n- …\n\n## Un cas inhabituel\n…"} onChange={(ev) => void majFiche(o, choix, (x) => ({ ...x, texte: ev.target.value }))} />
            </label>
          </div>
        </CarteCentrale>
      ) : null}
    </>
  );
}

/* ═════════ 5. Prêt à démarrer : le gabarit « Advisors » de Supabase (sb/Conseiller.tsx), comme Urgences et escalade de REPUT ═════════
   Les critères par onglet (À remplir, Remplis) et les absences à rattraper ; un clic sur une ligne ouvre son détail à
   droite, d'où l'on va à la page qui le remplit. La barre d'outils porte « Prêt à démarrer », noté d'un geste confirmé ;
   le pied à trois colonnes porte la date de démarrage, le mail du planning et la règle. Styles : ../sb/sb.css. */
const TYPE_CRITERE: Record<string, string> = { gestes: "Gestes", fiches: "Fiches au poste", demarrage: "Démarrage", referent: "Référent" };

function Pret({ o }: { o: Outils }) {
  const { e, f, client } = o;
  const ui = useInterface() as any;
  const envoye = f.planning?.envoye_le ? f.planning : null;
  const aRefaire = e.personnes.filter((p: any) => p.concerne && !p.absent && !p.autonome);
  const absents = e.personnes.filter((p: any) => p.concerne && p.absent && !p.autonome);
  const auPlan = e.mep?.vise || null;
  const noterPret = () =>
    ui.confirmer({
      titre: "Prêt à démarrer ?",
      texte: `Chaque critère est rempli : ${client.nom} peut démarrer le ${leJ(e.demarrageLe)}. L'app le note ; l'étape Démarrage peut commencer.`,
      faire: () => o.changer("pret", { le: iso(), par: o.membre }, { aussitot: true }),
      libelle: "Noter « Prêt à démarrer »",
      fait: "Prêt à démarrer : noté",
    });
  const retirerPret = () => void o.changer("pret", {}, { aussitot: true }).then(() => dire("« Prêt à démarrer » retiré"));
  const ouvrir = (poste: string, libelle: string) => (
    <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" style={{ width: "fit-content" }} onClick={() => naviguer(lienPoste(client, poste))}>
      {libelle} <ArrowRight width={14} height={14} aria-hidden="true" />
    </button>
  );
  const etat = (ok: boolean) => <Badge teinte={ok ? "vert" : "ambre"}>{ok ? "Rempli" : "À remplir"}</Badge>;
  const critere = (c: any) => (
    <>
      <h3 className="font-medium text-sm">Le critère</h3>
      <p className="font-medium">{c.libelle}</p>
      <h3 className="font-medium text-sm">Où on en est</h3>
      <p>{c.detail}</p>
      {etat(c.ok)}
    </>
  );
  const detail = (c: any) => {
    if (c.cle === "gestes")
      return (
        <>
          {critere(c)}
          <h3 className="font-medium text-sm">À refaire seul</h3>
          {aRefaire.length ? (
            <div className="flex flex-col">
              {aRefaire.map((p: any) => (
                <div key={p.id} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                  <span>{`${nomD(p)} · ${metierD(p)}`}</span>
                  <strong className="font-medium">{`${p.fait} sur ${p.gestes.length}`}</strong>
                </div>
              ))}
            </div>
          ) : (
            <p>Chaque personne présente refait ses gestes seule.</p>
          )}
          {ouvrir("sait-faire", "Ouvrir « Il sait faire »")}
        </>
      );
    if (c.cle === "fiches")
      return (
        <>
          {critere(c)}
          <h3 className="font-medium text-sm">Une fiche par métier</h3>
          <div className="flex flex-col">
            {e.metiers.map((m: string) => {
              const fi = ficheD(f, m);
              return (
                <div key={m} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                  <span>{m}</span>
                  <strong className="font-medium">{fi?.remise_le ? `Remise le ${le(fi.remise_le)}` : fi?.relue_le ? "Relue, à remettre" : "À relire"}</strong>
                </div>
              );
            })}
          </div>
          {ouvrir("fiches", "Ouvrir les fiches au poste")}
        </>
      );
    if (c.cle === "demarrage")
      return (
        <>
          {critere(c)}
          <h3 className="font-medium text-sm">La date</h3>
          <p>{`Elle se note en bas de la page, une fois convenue avec le client.${auPlan ? ` Le lot 1 était visé au plus tard le ${leJ(auPlan)}, au plan validé.` : ""}`}</p>
          {e.fenetre ? (
            <>
              <h3 className="font-medium text-sm">Les séances</h3>
              <p>{`Du ${leJ(e.fenetre.du)} au ${leJ(e.fenetre.au)}, les ${REGLAGES_FORMATION.fenetreOuvres} jours ouvrés d'avant.`}</p>
            </>
          ) : null}
        </>
      );
    const r = e.referent;
    return (
      <>
        {critere(c)}
        {r ? (
          <>
            <h3 className="font-medium text-sm">Sa séance</h3>
            <p>{r.seance?.quand ? `Le ${leJ(r.seance.quand)}, à ${heureCourte(r.seance.quand)}` : r.seance ? "À dater avec le client" : "Pas encore de séance"}</p>
          </>
        ) : null}
        <p>Le référent co-anime les séances et devient le premier recours de ses collègues : sa séance passe en premier.</p>
        {ouvrir(r ? "sait-faire" : "qui", r ? "Ouvrir « Il sait faire »" : "Nommer le référent")}
      </>
    );
  };
  const problemes: SbProbleme[] = [
    ...e.criteres.map((c: any) => ({ cle: c.cle, gravite: c.ok ? "remplis" : "a-remplir", type: TYPE_CRITERE[c.cle] || c.libelle, element: c.libelle, description: c.detail, detail: detail(c) })),
    /* lot 4 (point 50) : les volontaires de chaque métier, formés en premier ; indicatif, « Prêt à démarrer » n'en dépend pas */
    ...(volontairesParMetier(e.personnes) as any[]).map((v: any) => ({
      cle: `volontaires:${v.metier}`,
      gravite: v.enPremier ? "remplis" : "a-remplir",
      type: "Volontaires",
      element: `${v.metier} : le volontaire d'abord`,
      description: v.texte,
      detail: (
        <>
          <h3 className="font-medium text-sm">Le métier</h3>
          <p className="font-medium">{v.metier}</p>
          <p>{v.volontaires.length ? `${v.volontaires.map((p: any) => nomD(p)).join(", ")}${v.autres ? `, puis ${pluriel(v.autres, "autre personne", "autres personnes")}` : ""}.` : `${pluriel(v.autres, "personne", "personnes")}, aucun volontaire nommé.`}</p>
          <h3 className="font-medium text-sm">Pourquoi</h3>
          <p>On forme d&apos;abord les volontaires de chaque service, repérés à l&apos;audit : leurs résultats entraînent les autres. On leur montre le geste du quotidien, pas tout le logiciel.</p>
          {ouvrir("qui", v.volontaires.length ? "Ouvrir « Qui apprend quoi »" : "Nommer le volontaire")}
        </>
      ),
    })),
    ...absents.map((p: any) => ({
      cle: `absence:${p.id}`,
      gravite: "absences",
      type: "Rattrapage",
      element: nomD(p),
      description: p.rattrapage ? (p.rattrapage.quand ? `Rattrapage le ${le(p.rattrapage.quand)}` : "Rattrapage à dater") : "Rattrapage à planifier",
      detail: (
        <>
          <h3 className="font-medium text-sm">La personne</h3>
          <p className="font-medium">{nomD(p)}</p>
          <p>{`${metierD(p)} · ${p.fait} sur ${pluriel(p.gestes.length, "geste fait", "gestes faits")} seul. N'a pas suivi sa séance : son rattrapage ne bloque pas les autres.`}</p>
          <h3 className="font-medium text-sm">Le rattrapage</h3>
          <p>{p.rattrapage ? (p.rattrapage.quand ? `Le ${leJ(p.rattrapage.quand)}, à ${heureCourte(p.rattrapage.quand)}` : "Posé, à dater avec le client") : "Pas encore planifié"}</p>
          {ouvrir(p.rattrapage ? "seances" : "sait-faire", p.rattrapage ? "Ouvrir les séances" : "Le planifier dans « Il sait faire »")}
        </>
      ),
    })),
  ];
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <SbConseiller
        titre="Prêt à démarrer"
        gravites={[
          { cle: "a-remplir", libelle: "À remplir", teinte: "ambre", unite: ["critère", "critères"] },
          { cle: "remplis", libelle: "Remplis", teinte: "vert", unite: ["critère", "critères"] },
          { cle: "absences", libelle: "Absences", teinte: "bleu", unite: ["personne", "personnes"] },
        ]}
        problemes={problemes}
        colonnes={["Sujet", "Ce qu'on regarde", "Où on en est"]}
        vide={(g) =>
          g.cle === "a-remplir"
            ? { titre: "Chaque critère est rempli", texte: e.pret ? "« Prêt à démarrer » est noté." : "« Prêt à démarrer » se note dans la barre au-dessus, d'un geste confirmé." }
            : g.cle === "remplis"
              ? { titre: "Aucun critère rempli pour l'instant", texte: "Ils se remplissent dans les autres pages de la formation." }
              : { titre: "Aucune absence", texte: "Une personne absente a sa séance de rattrapage, sans bloquer les autres." }
        }
        actions={
          <>
            {o.dit ? <span className="text-muted-foreground text-xs">{o.dit}</span> : null}
            {e.pret ? (
              <>
                <span className="text-muted-foreground text-xs">{`Prêt à démarrer, noté le ${le(e.pret.le)}${e.pret.par ? ` par ${e.pret.par}` : ""}`}</span>
                <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" onClick={retirerPret}>
                  Retirer
                </button>
              </>
            ) : e.prete ? (
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={noterPret}>
                <Check width={14} height={14} aria-hidden="true" /> Prêt à démarrer
              </button>
            ) : (
              <span className="text-muted-foreground text-xs">« Prêt à démarrer » se note quand chaque critère est rempli</span>
            )}
          </>
        }
        pied={[
          {
            titre: "La date de démarrage",
            texte: `${e.demarrageLe ? `Le ${leJ(e.demarrageLe)}. ` : "À fixer avec le client. "}${e.fenetre ? `Les séances : du ${leJ(e.fenetre.du)} au ${leJ(e.fenetre.au)}.` : `Les séances se tiennent dans les ${REGLAGES_FORMATION.fenetreOuvres} jours ouvrés d'avant.`}`,
            action: (
              <label className="flex w-full items-center gap-2 text-muted-foreground text-xs">
                <CalendarDays width={14} height={14} aria-hidden="true" />
                <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" type="date" value={e.demarrageLe || ""} aria-label="La date de démarrage, fixée avec le client" onChange={(ev) => void o.changer("demarrage_le", ev.target.value || null, { aussitot: true })} />
              </label>
            ),
          },
          {
            titre: "Le mail du planning",
            texte: envoye ? `Envoyé le ${leJ(envoye.envoye_le)}${envoye.par ? ` par ${envoye.par}` : ""}, à ${client.email || "l'adresse tapée dans Mail"}.` : `Facultatif : les séances par métier, prêtes à relire dans Mail${client.email ? `, pour ${client.email}` : ""}.`,
            action: (
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" onClick={() => naviguer(`/mail?fo=${f.id}&doc=planning`)}>
                {envoye ? "Renvoyer" : "Ouvrir le mail"} <ArrowRight width={14} height={14} aria-hidden="true" />
              </button>
            ),
          },
          { titre: "Un geste de l'équipe", texte: "« Prêt à démarrer » se note quand chaque critère est rempli, d'un geste confirmé : l'app ne le note jamais seule." },
        ]}
      />
    </div>
  );
}
