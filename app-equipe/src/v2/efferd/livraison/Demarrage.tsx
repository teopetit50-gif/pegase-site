/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* ═════════════════════════════════════════════════════════════════════
   Le démarrage chez le client : de la veille de la bascule à la fin de l'accompagnement serré (06/12/2026, Teo :
   « fais la recherche des étapes suivantes et lance la construction sans me demander »).

   Ses réglages (REGLAGES_DEMARRAGE) : trente jours d'accompagnement serré, un point quotidien de quinze minutes la
   première semaine puis deux par semaine, la sortie sur critères (jamais sur une date), l'ancien logiciel en lecture
   quatre-vingt-dix jours.

   Quatre vues, chacune sur une page d'espace2 que les autres étapes ne prennent pas (Teo, 06/12 : « aller chercher, sur
   espace 2 […] pour pas utiliser tout le temps les mêmes designs ») ; rien n'est dessiné à la main :
     La veille et le jour J  « Garde-fous » d'OFFLOAD (offload/ReglesGardeFous.tsx), la liste des workflows de Plain
                             (../lin/ListeRegles.tsx) : la ligne de l'arrêt automatique devient le go de la veille, celle
                             de l'envoi automatique le mail de la veille, chaque règle un contrôle chiffré du jour J ;
                             les onglets par statut, la carte au milieu avec sa feuille, la carte « Nouvelle règle ».
     Les agents en réel      « Opérations » de Varelo (varelo/VueOperations.tsx), le tableau en colonnes de Linear : une
                             colonne par état (valideur à nommer, à blanc, en réel), une carte par agent, un onglet par lot.
     Les questions et        « Incidents » de Tavaro (tavaro/Incidents.tsx), la page Tasks de Plain : le contrôle segmenté
     incidents               par gravité, la ligne « ajouter », la liste, le détail à droite.
     Les 30 jours            « Ce matin » de Varelo (varelo/VueCeMatin.tsx), l'accueil d'une équipe de Linear : la
                             description, les raccourcis, une section par sujet, les personnes à droite.
   Les feuilles de ces pages sont recopiées telles quelles (../varelo, ../tavaro, ../lin/plain-workflows.css) ; ./eq-dem.css
   ne fait que poser ces pages dans la zone de l'onglet.

   Tout s'écrit dans la ligne du client de equipe_demarrages (base/025), 0,7 s après la dernière frappe. Le calcul est dans
   src/lib/demarrage.js. Les gestes sont ceux de l'équipe : Claude prépare (ranger_demarrage) mais ne note ni le go, ni un
   contrôle juste, ni un passage au réel, ni une résolution, ni un envoi, ni la fin confirmée, et n'envoie rien.
   ═════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, ListFilter } from "lucide-react";
import Link, { naviguer } from "../../lien";
import { CarteCentrale, Feuille, type NavCarte } from "./pont";
import { PremierResultat } from "./JalonDirection"; // lot 4
import { BoutonPrimaire, ListeRegles, couleurDe, trierRegles, type Qui, type Regle, type TriRegles } from "./ListeRegles";
import { Note } from "./pont";
import { VarCarte } from "./pont";
import { VarIcone, type NomVarIcone } from "../../varelo/VarIcone";
import { TavIcone } from "../../tavaro/TavIcone";
import { TavMenu } from "./pont";
import { useDepot, useEtat } from "../../../donnees/depot.js";
import { dire, useInterface } from "../../../coquille/Communs.jsx";
import { cleJour, jourCourt } from "../../../lib/dates.js";
import { GRAVITES, REGLAGES_DEMARRAGE, TYPES_ENTREE, comparaison, etatDemarrage, leJour, nouvelId, ouverte, preparerDemarrage } from "../../../lib/demarrage.js";

/* les aides de src/lib/demarrage.js sont du JavaScript : leurs résultats se lisent sans type */
const etatD = etatDemarrage as (client: any, d: any, maintenant?: Date) => any;
const comparer = comparaison as (c: any) => "egaux" | "differents" | null;
const leJ = leJour as (v: any) => string;
const R = REGLAGES_DEMARRAGE;

const le = (v: string | null | undefined) => (v ? jourCourt(v).toLowerCase() : "");
const jj = (v: string | null | undefined) => (v ? `${String(v).slice(8, 10)}/${String(v).slice(5, 7)}` : "–");
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const tableau = (v: any): any[] => (Array.isArray(v) ? v : []);
const objet = (v: any) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const minuscule = (t: string) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const plein = (v: any) => typeof v === "string" && v.trim() !== "";
const sansAccents = (x: string) => x.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const iso = () => new Date().toISOString();
const ATTENTE = 700;
const NOUVEL_ESSAI = 4000;
const COLONNES = ["le", "go", "controles", "agents", "journal", "points", "utilisateurs", "cloture", "mails", "fin"];
const NOUVEAU = "nouveau";
const lienPoste = (client: any, poste: string) => `/clients/${client.id}?onglet=demarrage&poste=${poste}&etape=demarrage`;
const donneesDe = (etat: any) => ({ audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions, mises: etat.mises || [], demarrages: etat.demarrages || [], formations: etat.formations || [] });
const initiales = (nom: string) =>
  String(nom || "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? "")
    .join("");

export function DemarrageEquipe({ client, poste }: { client: any; poste: string | null }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const [occupe, setOccupe] = useState(false);
  const e = etatD(client, donneesDe(etat));
  const brute = e.dem ? tableau(etat.demarrages).find((d: any) => d.id === e.dem.id) : null;
  if (!e.feuVert || !brute) {
    const mep = `/clients/${client.id}?onglet=mise-en-place&poste=tableau&etape=mise-en-place`;
    const preparer = async () => {
      setOccupe(true);
      try {
        await depot.creerDemarrage({ client_id: client.id, ...preparerDemarrage({ mep: e.mep, formation: e.formation }) });
        dire("Démarrage préparé : les contrôles de la bascule et les agents de la mise en place sont posés");
      } catch (err: any) {
        dire(`Le démarrage n'a pas pu être préparé : ${err.message}`, { erreur: true });
      } finally {
        setOccupe(false);
      }
    };
    const nAgents = tableau(e.mep?.agents).length;
    /* l'état vide de la liste des workflows de Plain, comme « Garde-fous » sans règle */
    return (
      <div className="flex min-w-0 flex-col gap-4">
        <ListeRegles
          titre="La veille et le jour J"
          onglets={[]}
          ongletActif=""
          regles={[]}
          tri={{ cle: "ordre", sens: "asc" }}
          idOuvert={null}
          vide={
            !e.feuVert
              ? {
                  titre: "La mise en place n'a pas encore son feu vert",
                  texte: "Le démarrage se prépare quand le lot 1 de la mise en place a son feu vert.",
                  geste: (
                    <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => naviguer(mep)}>
                      Ouvrir la mise en place
                    </button>
                  ),
                }
              : {
                  titre: "Le démarrage n'est pas encore préparé",
                  texte: `Feu vert du lot 1 le ${leJ(e.feuVert.le)}. L'app pose les contrôles chiffrés du jour J${nAgents ? ` et ${pluriel(nAgents, "agent", "agents")} de la mise en place, à passer en réel` : ""}${e.formation?.demarrageLe ? `, avec la date de démarrage de la formation (${leJ(e.formation.demarrageLe)})` : ""}.`,
                  geste: (
                    <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" disabled={occupe} onClick={() => void preparer()}>
                      Préparer le démarrage
                    </button>
                  ),
                }
          }
        />
      </div>
    );
  }
  return <Contenu key={brute.id} client={client} dem={brute} poste={poste} etat={etat} />;
}

/* ═════════ l'enregistrement, comme la mise en place : 0,7 s après la dernière frappe, colonne par colonne ═════════ */
function useDem(dem: any) {
  const depot = useDepot() as any;
  const [ligne, setLigne] = useState<any>(dem);
  const [etat, setEtat] = useState<"repos" | "attente" | "ecrit" | "erreur">("repos");
  const derniere = useRef<any>(dem);
  const enAttente = useRef<Set<string>>(new Set());
  const minuterie = useRef<any>(null);
  const file = useRef<Promise<any>>(Promise.resolve());
  const enErreur = useRef(false);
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
          await depot.modifierDemarrage(dem.id, champs);
          if (enErreur.current) dire("Démarrage enregistré");
          enErreur.current = false;
          if (!enAttente.current.size) setEtat("ecrit");
        } catch {
          colonnes.forEach((c) => enAttente.current.add(c));
          /* les pages reprises n'ont pas de place pour l'état d'enregistrement : l'échec se dit par le message de l'app, une fois */
          if (!enErreur.current) dire("Le démarrage n'a pas pu être enregistré : nouvel essai dans quelques secondes", { erreur: true });
          enErreur.current = true;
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
    const differente = COLONNES.some((c) => JSON.stringify(dem[c] ?? null) !== JSON.stringify(derniere.current[c] ?? null));
    if (!differente) return;
    derniere.current = dem;
    setLigne(dem);
  }, [dem]);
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
type Outils = { client: any; e: any; d: any; changer: Changer; membre: string | null };

const majListe = (o: Outils, colonne: string, id: string, f: (x: any) => any, aussitot = false) =>
  o.changer(colonne, (v: any) => tableau(v).map((x: any) => (x.id === id ? f(x) : x)), { aussitot });
const ajouterListe = (o: Outils, colonne: string, x: any) => o.changer(colonne, (v: any) => [...tableau(v), x], { aussitot: true });

function Contenu({ client, dem, poste, etat }: { client: any; dem: any; poste: string | null; etat: any }) {
  const { ligne, changer } = useDem(dem);
  const e = etatD(client, { ...donneesDe(etat), demarrages: [ligne] });
  const o: Outils = { client, e, d: e.dem, changer, membre: etat.membre?.nom || null };
  const vue = poste || (["a_dater", "avant", "veille", "jour_j"].includes(e.phase) ? "bascule" : "trente-jours");
  return (
    <div className="flex min-w-0 flex-col gap-4" data-vue={vue}>
      {vue === "agents" ? <Agents o={o} /> : vue === "journal" ? <Journal o={o} /> : vue === "trente-jours" ? <TrenteJours o={o} /> : <Bascule o={o} />}
    </div>
  );
}

/* ═════════ briques communes ═════════ */
function navSur(position: number, total: number, aller: (i: number) => void): NavCarte | null {
  if (position < 0) return null;
  return { position: position + 1, total, precedente: position > 0 ? () => aller(position - 1) : undefined, suivante: position < total - 1 ? () => aller(position + 1) : undefined };
}

/* un champ de la carte au milieu, comme la carte « Nouvelle règle » de Garde-fous (offload/ReglesGardeFous.tsx) : un bloc,
   son titre, le champ de Plain (pw-det-champ) */
function Champ({ libelle, valeur, changer, aide, type = "text", desactive }: { libelle: string; valeur: any; changer: (v: string) => void; aide?: string; type?: string; desactive?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">{libelle}</h3>
      <span className="flex flex-col gap-1.5 text-sm">
        <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" type={type} value={valeur ?? ""} placeholder={aide} aria-label={libelle} disabled={desactive} onChange={(ev) => changer(ev.target.value)} />
      </span>
    </div>
  );
}
/* une liste courte : le libellé et la liste de DetailDemande (v2-libelle, v2-det-champ), deux par rangée (v2-det-form-ligne) */
function Choix({ libelle, valeur, options, changer }: { libelle: string; valeur: string; options: { cle: string; libelle: string }[]; changer: (v: string) => void }) {
  return (
    <label className="flex flex-col gap-1.5 font-medium text-sm">
      {libelle}
      <select className="flex flex-col gap-1.5 text-sm" value={valeur} onChange={(ev) => changer(ev.target.value)}>
        {options.map((x) => (
          <option key={x.cle} value={x.cle}>
            {x.libelle}
          </option>
        ))}
      </select>
    </label>
  );
}

/* la carte « Nouvelle règle » de Garde-fous : une ligne suffit, Entrée ajoute */
function CarteNouvelle({
  ouverte: estOuverte,
  fermer,
  sur,
  titre,
  feuille,
  section,
  aide,
  bouton,
  quand,
  ajouter,
}: {
  ouverte: boolean;
  fermer: () => void;
  sur: string;
  titre: string;
  feuille: string;
  section: string;
  aide: string;
  bouton: string;
  quand: string;
  ajouter: (t: string) => void;
}) {
  const [texte, setTexte] = useState("");
  const pret = texte.trim().length >= 2;
  const faire = () => {
    if (!pret) return;
    ajouter(texte.trim());
    setTexte("");
  };
  return (
    <CarteCentrale
      ouverte={estOuverte}
      fermer={() => {
        setTexte("");
        fermer();
      }}
      libelle={titre}
      sur={sur}
      statut={<>Brouillon</>}
      gauche={<Feuille titre={feuille} sous="Une ligne suffit" nom={texte.trim() ? `« ${texte.trim()} »` : null} texte={aide} />}
      titre={titre}
      actions={
        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" disabled={!pret} onClick={faire}>
          <Check width={14} height={14} aria-hidden="true" /> {bouton}
        </button>
      }
    >
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">Quand</dt>
        <dd className="min-w-0">{quand}</dd>
      </dl>
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">{section}</h3>
        <span className="flex flex-col gap-1.5 text-sm">
          <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={texte} onChange={(ev) => setTexte(ev.target.value)} placeholder={aide} aria-label={section} autoFocus onKeyDown={(ev) => ev.key === "Enter" && faire()} />
        </span>
      </div>
    </CarteCentrale>
  );
}

const quandBascule = (e: any) => (e.le ? `Bascule le ${leJ(e.le)} (${e.jourTexte === "J0" ? "aujourd'hui" : e.jourTexte})` : "Date de bascule à fixer");
const quiDe = (nom: string | null | undefined, quand?: string | null): Qui | null => (plein(nom) ? { nom: String(nom), lettre: initiales(String(nom)).slice(0, 1), couleur: couleurDe(String(nom)), quand: quand ? le(quand) : null, iso: quand || null } : null);
const OMEGA: Qui = { nom: "Omega", lettre: "O", couleur: "var(--ef-chart-2)" };

/* ═════════ 1. La veille et le jour J : « Garde-fous » d'OFFLOAD, la liste des workflows de Plain ═════════ */
const GO = "go";
const MAIL = "veille";
type OngletB = "a_faire" | "justes" | "pas_justes" | "tous";
const ONGLETS_B: { cle: OngletB; libelle: string }[] = [
  { cle: "a_faire", libelle: "À faire" },
  { cle: "justes", libelle: "Faits" },
  { cle: "pas_justes", libelle: "Pas justes" },
  { cle: "tous", libelle: "Tout" },
];
const statutControle = (c: any): OngletB => (c.juste === true ? "justes" : c.juste === false ? "pas_justes" : "a_faire");

function Bascule({ o }: { o: Outils }) {
  const { e, d } = o;
  const ui = useInterface() as any;
  const controles: any[] = d.controles;
  const veille = objet(objet(d.mails).veille);
  const [onglet, setOnglet] = useState<OngletB>("tous");
  const [recherche, setRecherche] = useState("");
  const [tri, setTri] = useState<TriRegles>({ cle: "ordre", sens: "asc" });
  const [id, setId] = useState<string | null>(null);
  const q = sansAccents(recherche.trim());
  const nCriteres = e.criteresGo.filter((x: any) => !x.sans_objet).length;
  const nPrets = e.criteresGo.filter((x: any) => x.ok && !x.sans_objet).length;

  /* toutes les lignes, avec leur statut et ce qu'on y cherche */
  const toutes: (Regle & { statut: OngletB; cherche: string })[] = [
    {
      id: GO,
      href: "",
      ouvrir: () => setId(GO),
      ordre: 1,
      nom: "Le go de la veille",
      etat: e.go ? null : { libelle: e.goPret ? "Prêt pour le go" : `${nPrets} sur ${nCriteres} prêts`, cle: "attente" },
      declencheur: "La veille",
      creee: OMEGA,
      modifiee: e.go ? quiDe(e.go.par, e.go.le) : null,
      dernier: e.go ? { texte: `Go le ${le(e.go.le)}`, iso: e.go.le } : e.le ? { texte: `Bascule le ${le(e.le)}`, iso: e.le } : null,
      options: [{ cle: "ouvrir", libelle: "Ouvrir le go", icone: <ListFilter width={18} height={18} />, action: () => setId(GO) }],
      statut: e.go ? "justes" : "a_faire",
      cherche: "go veille date bascule liste",
    },
    {
      id: MAIL,
      href: "",
      ouvrir: () => setId(MAIL),
      ordre: 2,
      nom: "Le mail de la veille",
      etat: veille.envoye_le ? null : { libelle: e.go ? "Prêt à relire" : "Après le go", cle: "attente" },
      declencheur: "Son équipe",
      creee: OMEGA,
      modifiee: veille.envoye_le ? quiDe(veille.par, veille.envoye_le) : null,
      dernier: veille.envoye_le ? { texte: `Envoyé le ${le(veille.envoye_le)}`, iso: veille.envoye_le } : null,
      options: [
        { cle: "ouvrir", libelle: "Ouvrir", icone: <ListFilter width={18} height={18} />, action: () => setId(MAIL) },
        ...(e.go || veille.envoye_le ? [{ cle: "mail", libelle: veille.envoye_le ? "Renvoyer depuis Mail" : "Ouvrir le mail prêt", action: () => naviguer(`/mail?dem=${d.id}&doc=veille`) }] : []),
      ],
      statut: veille.envoye_le ? "justes" : "a_faire",
      cherche: "mail veille equipe referent question",
    },
    ...controles.map((c: any, i: number) => ({
      id: c.id,
      href: "",
      ouvrir: () => setId(c.id),
      ordre: i + 3,
      nom: c.quoi || "Contrôle sans titre",
      etat: c.juste === true ? null : c.juste === false ? { libelle: "Pas juste", teinte: "orange" as const, cle: "desactivee" as const } : { libelle: plein(String(c.attendu ?? "")) ? "À contrôler" : "Attendu à écrire", cle: "attente" as const },
      declencheur: "Le jour J",
      creee: c.cle && c.cle !== "autre" ? OMEGA : quiDe(c.ajoute_par, c.ajoute_le),
      modifiee: c.juste === true || c.juste === false ? quiDe(c.par, c.le) : null,
      dernier:
        c.juste === true
          ? { texte: plein(String(c.constate ?? "")) ? `Juste · ${c.constate}` : "Juste", iso: c.le }
          : c.juste === false
            ? { texte: plein(String(c.constate ?? "")) ? `Constaté ${c.constate}` : "Pas juste", iso: c.le, urgence: true }
            : plein(String(c.attendu ?? ""))
              ? { texte: `Attendu ${c.attendu}` }
              : null,
      options: [{ cle: "ouvrir", libelle: "Ouvrir le contrôle", icone: <ListFilter width={18} height={18} />, action: () => setId(c.id) }],
      statut: statutControle(c),
      cherche: `${c.quoi || ""} ${c.attendu || ""} ${c.constate || ""}`,
    })),
  ];
  const regles = toutes.filter((r) => (onglet === "tous" || r.statut === onglet) && (!q || sansAccents(`${r.nom} ${r.cherche}`).includes(q)));
  const triees = trierRegles(regles, tri);
  const rang = id ? triees.findIndex((r) => r.id === id) : -1;
  const nav = rang >= 0 ? navSur(rang, triees.length, (i) => setId(triees[i].id)) : null;
  const fermer = () => setId(null);
  const faux = controles.filter((c) => c.juste === false);

  return (
    <ListeRegles
      titre="La veille et le jour J"
      principal={<BoutonPrimaire onClick={() => setId(NOUVEAU)}>Ajouter un contrôle</BoutonPrimaire>}
      onglets={ONGLETS_B.map((x) => ({ cle: x.cle, libelle: x.libelle, n: x.cle === "tous" ? undefined : toutes.filter((r) => r.statut === x.cle).length, href: "", choisir: () => setOnglet(x.cle) }))}
      ongletActif={onglet}
      recherche={{ valeur: recherche, onChange: setRecherche, placeholder: "Chercher un contrôle", libelle: "Chercher un contrôle" }}
      note={faux.length ? `${pluriel(faux.length, "contrôle n'est pas juste", "contrôles ne sont pas justes")} : on corrige, puis on contrôle de nouveau. ${quandBascule(e)}.` : null}
      regles={triees}
      tri={tri}
      trier={(cle) => setTri((t) => ({ cle, sens: t.cle === cle && t.sens === "asc" ? "desc" : "asc" }))}
      colonnes={{ nom: "Contrôle", declencheur: "Quand", creee: "Préparé", modifiee: "Noté par", dernier: "Résultat" }}
      idOuvert={id}
      vide={recherche ? { titre: "Aucun contrôle ne correspond", texte: "Essayez un autre mot." } : { titre: "Rien dans cet onglet", texte: "Les contrôles de cet état apparaissent ici." }}
    >
      <CarteGo o={o} ouverte={id === GO} fermer={fermer} nav={nav} ui={ui} />
      <CarteMailVeille o={o} ouverte={id === MAIL} fermer={fermer} nav={nav} />
      {(() => {
        const c = id && id !== GO && id !== MAIL && id !== NOUVEAU ? controles.find((x) => x.id === id) ?? null : null;
        return c ? <CarteControle key={c.id} o={o} c={c} fermer={fermer} nav={nav} /> : null;
      })()}
      <CarteNouvelle
        ouverte={id === NOUVEAU}
        fermer={fermer}
        sur="DÉMARRAGE · Nouveau contrôle"
        titre="Ajouter un contrôle du jour J"
        feuille="CONTRÔLE"
        section="Ce qu'on contrôle"
        aide="Le stock reprend la quantité de la veille"
        bouton="Ajouter le contrôle"
        quand="Le jour J, après la bascule : l'attendu s'écrit avant le go"
        ajouter={(t) => {
          const nid = nouvelId();
          void ajouterListe(o, "controles", { id: nid, cle: "autre", quoi: t, attendu: "", constate: "", repere: "", juste: null, le: null, ajoute_par: o.membre, ajoute_le: iso() }).then(() => setId(nid));
        }}
      />
    </ListeRegles>
  );
}

function CarteGo({ o, ouverte: estOuverte, fermer, nav, ui }: { o: Outils; ouverte: boolean; fermer: () => void; nav: NavCarte | null; ui: any }) {
  const { e, d, client } = o;
  /* la confirmation de l'app s'ouvre sous la carte d'espace2 : la carte se ferme d'abord */
  const donnerGo = () => {
    fermer();
    ui.confirmer({
      titre: "Go pour la bascule ?",
      libelle: "Noter le go",
      texte: `Chaque point de la liste est rempli. ${client.nom} bascule le ${leJ(e.le)} ; le mail de la veille part ensuite à son équipe.`,
      faire: () => o.changer("go", (v: any) => ({ ...objet(v), le: iso(), par: o.membre }), { aussitot: true }),
      fait: "Go noté : la bascule est confirmée",
    });
  };
  const retirerGo = () => void o.changer("go", (v: any) => ({ ...objet(v), le: null, par: null }), { aussitot: true }).then(() => dire("Go retiré"));
  const n = e.criteresGo.filter((x: any) => !x.sans_objet).length;
  const prets = e.criteresGo.filter((x: any) => x.ok && !x.sans_objet).length;
  return (
    <CarteCentrale
      ouverte={estOuverte}
      fermer={fermer}
      libelle="Le go de la veille"
      sur="DÉMARRAGE · La veille"
      statut={<>{e.go ? "Go donné" : e.goPret ? "Prêt pour le go" : "Pas encore prêt"}</>}
      nav={nav}
      gauche={
        <Feuille
          titre="LE GO DE LA VEILLE"
          sous={quandBascule(e)}
          nom={client.nom}
          lignes={e.criteresGo.map((x: any) => [x.libelle, x.sans_objet ? "Dans la Formation" : x.ok ? "Fait" : x.detail] as [string, string])}
          total={["Prêts", `${prets} sur ${n}`]}
        />
      }
      titre={e.go ? `Go donné le ${leJ(e.go.le)}${e.go.par ? ` par ${e.go.par}` : ""}` : "Go ou report, la veille"}
      echeance={e.le ? { texte: `Bascule le ${leJ(e.le)}` } : null}
      notes={<Note teinte="gris">{e.go ? "Pour reporter, retirez le go puis changez la date." : "On n'y découvre rien : pas prêt la veille, on reporte la date, sans rien découvrir le jour même."}</Note>}
      actions={
        e.go ? (
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={retirerGo}>
            Retirer le go
          </button>
        ) : (
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" disabled={!e.goPret} onClick={donnerGo}>
            <Check width={14} height={14} aria-hidden="true" /> Go
          </button>
        )
      }
    >
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">Statut</dt>
        <dd className="min-w-0">{e.go ? `Go donné le ${leJ(e.go.le)}${e.go.par ? ` par ${e.go.par}` : ""}` : e.goPret ? "Prêt pour le go" : "Pas encore prêt"}</dd>
        <dt className="text-muted-foreground">L&apos;ancien logiciel</dt>
        <dd className="min-w-0">{e.lectureJusquau ? `En lecture jusqu'au ${leJ(e.lectureJusquau)}` : `En lecture ${R.lectureAncienJours} jours après la bascule`}</dd>
        <dt className="text-muted-foreground">À suivre</dt>
        <dd className="min-w-0">{e.prochaine}</dd>
      </dl>
      <Champ libelle="Date de bascule" type="date" valeur={d.le || ""} desactive={Boolean(e.go)} changer={(v) => void o.changer("le", v || null, { aussitot: true })} />
      <Champ libelle="Note du go" valeur={objet(d.go).note} aide="Ce qu'on s'est dit, en une phrase" changer={(v) => void o.changer("go", (x: any) => ({ ...objet(x), note: v }))} />
    </CarteCentrale>
  );
}

function CarteMailVeille({ o, ouverte: estOuverte, fermer, nav }: { o: Outils; ouverte: boolean; fermer: () => void; nav: NavCarte | null }) {
  const { e, d } = o;
  const veille = objet(objet(d.mails).veille);
  return (
    <CarteCentrale
      ouverte={estOuverte}
      fermer={fermer}
      libelle="Le mail de la veille"
      sur="DÉMARRAGE · Mail de la veille"
      statut={<>{veille.envoye_le ? "Envoyé" : e.go ? "Prêt à relire" : "Après le go"}</>}
      nav={nav}
      gauche={<Feuille titre="LE MAIL DE LA VEILLE" sous="À toute l'équipe du client" nom={veille.objet || null} texte="Ce qui change demain, qui est leur référent, comment poser une question. Teo le relit et l'envoie lui-même depuis Mail." />}
      titre="Le mail de la veille"
      echeance={veille.envoye_le ? { texte: `Envoyé le ${leJ(veille.envoye_le)}` } : null}
      actions={
        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" disabled={!e.go && !veille.envoye_le} onClick={() => naviguer(`/mail?dem=${d.id}&doc=veille`)}>
          {veille.envoye_le ? "Renvoyer depuis Mail" : "Ouvrir le mail prêt"}
        </button>
      }
    >
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">Destinataires</dt>
        <dd className="min-w-0">Toute l&apos;équipe du client</dd>
        <dt className="text-muted-foreground">Quand</dt>
        <dd className="min-w-0">Après le go, la veille de la bascule</dd>
        <dt className="text-muted-foreground">Envoi</dt>
        <dd className="min-w-0">{veille.envoye_le ? `Envoyé le ${leJ(veille.envoye_le)}${veille.par ? ` par ${veille.par}` : ""}` : "Il part de la page Mail ; l'envoi se note ici et au suivi."}</dd>
      </dl>
    </CarteCentrale>
  );
}

function CarteControle({ o, c, fermer, nav }: { o: Outils; c: any; fermer: () => void; nav: NavCarte | null }) {
  const peutControler = Boolean(o.e.go);
  const maj = (f: (x: any) => any, aussitot = false) => majListe(o, "controles", c.id, f, aussitot);
  const noter = (v: boolean) => void maj((x) => (x.juste === v ? { ...x, juste: null, le: null, par: null } : { ...x, juste: v, le: iso(), par: o.membre }), true);
  const comp = comparer(c);
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Contrôle : ${c.quoi}`}
      sur="DÉMARRAGE · Le jour J"
      statut={<>{c.juste === true ? "Juste" : c.juste === false ? "Pas juste" : "À contrôler"}</>}
      nav={nav}
      gauche={
        <Feuille
          titre="CONTRÔLE DU JOUR J"
          sous={plein(String(c.repere ?? "")) ? `Repère : ${c.repere}` : null}
          nom={c.quoi || null}
          lignes={[
            ["Attendu", plein(String(c.attendu ?? "")) ? String(c.attendu) : "à écrire avant le go"],
            ["Constaté dans Omega", plein(String(c.constate ?? "")) ? String(c.constate) : "le jour J"],
          ]}
          total={comp ? ["Écart", comp === "egaux" ? "aucun" : "à expliquer"] : null}
        />
      }
      titre={c.quoi || "Contrôle sans titre"}
      echeance={c.le ? { texte: `Noté le ${leJ(c.le)}${c.par ? ` par ${c.par}` : ""}` } : null}
      notes={
        !peutControler ? (
          <Note teinte="gris">Les contrôles se notent après le go.</Note>
        ) : comp === "differents" && c.juste !== false ? (
          <Note teinte="ambre">Les deux chiffres diffèrent.</Note>
        ) : undefined
      }
      actions={
        <>
          <button type="button" className={c.juste === true ? "v2-btn v2-btn--fantome" : "v2-btn v2-btn--primaire"} disabled={!peutControler} aria-pressed={c.juste === true} onClick={() => noter(true)}>
            <Check width={14} height={14} aria-hidden="true" /> {c.juste === true ? "Juste, retirer" : "Juste"}
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" disabled={!peutControler} aria-pressed={c.juste === false} onClick={() => noter(false)}>
            {c.juste === false ? "Pas juste, retirer" : "Pas juste"}
          </button>
        </>
      }
    >
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">Statut</dt>
        <dd className="min-w-0">{c.juste === true ? `Juste, noté le ${leJ(c.le)}${c.par ? ` par ${c.par}` : ""}` : c.juste === false ? `Pas juste, noté le ${leJ(c.le)}${c.par ? ` par ${c.par}` : ""}` : "À contrôler le jour J, après le go"}</dd>
        <dt className="text-muted-foreground">Repère</dt>
        <dd className="min-w-0">{plein(String(c.repere ?? "")) ? `${c.repere} (un repère, pas l'attendu)` : "Aucun"}</dd>
      </dl>
      <Champ libelle="Ce qu'on contrôle" valeur={c.quoi} changer={(v) => void maj((x) => ({ ...x, quoi: v }))} />
      <Champ libelle="Attendu" valeur={c.attendu} aide={c.aide || "Le chiffre ou le résultat attendu"} changer={(v) => void maj((x) => ({ ...x, attendu: v }))} />
      <Champ libelle="Constaté dans Omega" valeur={c.constate} aide="Ce qu'Omega affiche" changer={(v) => void maj((x) => ({ ...x, constate: v }))} />
      {c.juste === false ? <Champ libelle="Ce qu'on corrige" valeur={c.note} aide="La correction, avant de contrôler de nouveau" changer={(v) => void maj((x) => ({ ...x, note: v }))} /> : null}
    </CarteCentrale>
  );
}

/* ═════════ 2. Les agents en réel : « Opérations » de Varelo, le tableau en colonnes de Linear ═════════ */
type ColA = "a_nommer" | "a_blanc" | "reel";
const COLONNES_A: { cle: ColA; libelle: string; icone: NomVarIcone; couleur: string }[] = [
  { cle: "a_nommer", libelle: "Valideur à nommer", icone: "IssueStatusBacklog", couleur: "var(--var-t3)" },
  { cle: "a_blanc", libelle: "À blanc", icone: "IssueStatusTodo", couleur: "var(--var-t2)" },
  { cle: "reel", libelle: "En réel", icone: "IssueStatusDone", couleur: "var(--ef-foreground)" },
];
const colonneAgent = (a: any): ColA => (a.reel ? "reel" : plein(a.valideur) ? "a_blanc" : "a_nommer");

function Agents({ o }: { o: Outils }) {
  const agents: any[] = o.e.agents;
  const [onglet, setOnglet] = useState<string>("tout");
  const [ouvert, setOuvert] = useState<string | null>(null);
  const lots = [...new Set(agents.map((a) => a.lot).filter((l) => l != null && l !== ""))].sort((a: any, b: any) => Number(a) - Number(b));
  const montres = agents.filter((a) => onglet === "tout" || String(a.lot) === onglet);
  const ordre = COLONNES_A.flatMap((c) => montres.filter((a) => colonneAgent(a) === c.cle));
  const position = ordre.findIndex((a) => a.id === ouvert);
  const a = position >= 0 ? ordre[position] : null;
  /* les menus d'Opérations : un seul ouvert, fermé par un clic dehors ou Échap */
  const [menu, setMenu] = useState<string | null>(null);
  const [masquees, setMasquees] = useState<ColA[]>([]);
  useEffect(() => {
    if (!menu) return;
    const dehors = (ev: MouseEvent) => {
      if (!(ev.target as HTMLElement).closest("[data-var-menu]")) setMenu(null);
    };
    const echap = (ev: KeyboardEvent) => ev.key === "Escape" && setMenu(null);
    document.addEventListener("mousedown", dehors);
    document.addEventListener("keydown", echap);
    return () => {
      document.removeEventListener("mousedown", dehors);
      document.removeEventListener("keydown", echap);
    };
  }, [menu]);
  return (
    <VarCarte className="flex min-w-0 flex-col gap-4">
      <h1 className="sr-only">Les agents en réel</h1>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={lienPoste(o.client, "trente-jours")} className="flex flex-wrap items-center gap-2 text-sm">
            <VarIcone nom="Flag" style={{ color: "var(--var-equipe)" }} />
            <span>Démarrage</span>
          </Link>
          <span className="text-muted-foreground" aria-hidden="true">
            <VarIcone nom="Chevron" taille={14} />
          </span>
          <span className="flex flex-wrap items-center gap-2 text-sm" style={{ paddingLeft: 4 }} aria-current="page">
            Agents en réel
          </span>
          <span className="flex-1" />
          <div style={{ position: "relative" }} data-var-menu="">
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => setOuvert(NOUVEAU)}>
              <VarIcone nom="Plus" />
              <span className="min-w-0 truncate">Nouveau</span>
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div style={{ display: "flex", gap: 8 }} role="tablist" aria-label="Lots">
            {[["tout", "Tout"], ...lots.map((l: any) => [String(l), `Lot ${l}`])].map(([k, l]) => (
              <button key={k} type="button" role="tab" className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted" aria-selected={onglet === k} onClick={() => setOnglet(k)}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div style={{ position: "relative" }} data-var-menu="">
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label="Affichage" title="Affichage" aria-haspopup="menu" aria-expanded={menu === "affichage"} onClick={() => setMenu(menu === "affichage" ? null : "affichage")}>
                <VarIcone nom="Affichage" />
              </button>
              {menu === "affichage" ? (
                <div className="cn-popover-content absolute z-50 mt-1 flex flex-col gap-1" role="menu" aria-label="Colonnes" style={{ top: 32, right: 0 }}>
                  {COLONNES_A.map((c) => (
                    <button key={c.cle} type="button" role="menuitemcheckbox" aria-checked={!masquees.includes(c.cle)} className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => setMasquees((m) => (m.includes(c.cle) ? m.filter((x) => x !== c.cle) : [...m, c.cle]))}>
                      <VarIcone nom={c.icone} style={{ color: c.couleur }} />
                      <span>
                        {c.libelle}
                        {masquees.includes(c.cle) ? "" : " ✓"}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="flex min-w-0 flex-col gap-4" style={{ overflow: "hidden" }}>
        <div className="cn-card flex min-w-0 flex-col gap-3 px-4">
          <div className="flex min-w-0 flex-col gap-4" aria-label="Agents par état">
            {COLONNES_A.filter((c) => !masquees.includes(c.cle)).map((c) => {
              const l = montres.filter((x) => colonneAgent(x) === c.cle);
              return (
                <section key={c.cle} className="flex min-w-0 flex-col gap-4" aria-label={c.libelle}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <VarIcone nom={c.icone} style={{ color: c.couleur }} />
                    <h2 className="">{c.libelle}</h2>
                    <span className="text-muted-foreground text-xs">{l.length}</span>
                    <span className="flex-1" />
                    <span className="flex flex-wrap items-center gap-2">
                      <span style={{ position: "relative" }} data-var-menu="">
                        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label={`Options de la colonne ${c.libelle}`} aria-haspopup="menu" aria-expanded={menu === `col:${c.cle}`} onClick={() => setMenu(menu === `col:${c.cle}` ? null : `col:${c.cle}`)}>
                          <VarIcone nom="Points" />
                        </button>
                        {menu === `col:${c.cle}` ? (
                          <div className="cn-popover-content absolute z-50 mt-1 flex flex-col gap-1" role="menu" aria-label={`Options de la colonne ${c.libelle}`} style={{ top: 32, right: 0 }}>
                            <button type="button" role="menuitem" className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => { setMasquees((m) => [...m, c.cle]); setMenu(null); }}>
                              <VarIcone nom="Archive" />
                              <span>Masquer la colonne</span>
                            </button>
                          </div>
                        ) : null}
                      </span>
                      <span style={{ position: "relative" }} data-var-menu="">
                        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label="Ajouter un agent" onClick={() => setOuvert(NOUVEAU)}>
                          <VarIcone nom="Plus" />
                        </button>
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-col">
                    {l.map((x: any) => (
                      <div key={x.id} id={`var-b-${x.id}`} style={{ position: "relative" }} data-var-menu="">
                        <button type="button" className="cn-card flex min-w-0 flex-col gap-3 px-4" data-choisi={ouvert === x.id ? "" : undefined} onClick={() => setOuvert(x.id)}>
                          <span className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                            <span>{`Agent · Lot ${x.lot || "—"}`}</span>
                            <span className="flex-1" />
                            {plein(x.valideur) ? (
                              <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs" title={`Valide chez le client : ${x.valideur}`} aria-hidden="true">
                                {initiales(x.valideur) || "?"}
                              </span>
                            ) : (
                              <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs" aria-hidden="true">
                                <VarIcone nom="AvatarEmpty" taille={18} />
                              </span>
                            )}
                          </span>
                          <span className="font-medium text-sm">
                            <VarIcone nom={c.icone} style={{ color: c.couleur }} />
                            <span>{x.nom || "Agent sans nom"}</span>
                          </span>
                          <span className="flex flex-wrap items-center gap-2">
                            {plein(x.valideur) ? (
                              <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title="La personne qui valide ce qui part, chez le client">
                                <VarIcone nom="Users" />
                                {x.valideur}
                              </span>
                            ) : null}
                            {x.seuil != null ? (
                              <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title="Le seuil fixé avec le client à la mise en place">
                                {`Seuil ${x.seuil} %`}
                              </span>
                            ) : null}
                            {x.taux != null ? (
                              <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title="L'accord mesuré à blanc, à la mise en place">
                                {`Accord ${x.taux} %`}
                              </span>
                            ) : null}
                            {x.auSeuil === false ? (
                              <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                                <span className="flex shrink-0 text-muted-foreground" style={{ background: "var(--ef-amber)" }} />
                                Sous le seuil
                              </span>
                            ) : null}
                          </span>
                          <span className="flex flex-wrap items-center gap-2">{x.reel ? `En réel le ${jj(x.reel_le)}${x.par ? ` · noté par ${x.par}` : ""}` : "À blanc : il prépare, rien ne part"}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
      {a ? <CarteAgent key={a.id} o={o} a={a} nav={navSur(position, ordre.length, (i) => setOuvert(ordre[i].id))} fermer={() => setOuvert(null)} /> : null}
      <CarteNouvelle
        ouverte={ouvert === NOUVEAU}
        fermer={() => setOuvert(null)}
        sur="DÉMARRAGE · Nouvel agent"
        titre="Ajouter un agent au démarrage"
        feuille="AGENT"
        section="Son nom"
        aide="L'agent des relances"
        bouton="Ajouter l'agent"
        quand="Il commence à blanc ; il passe en réel quand la personne qui valide chez le client est nommée"
        ajouter={(t) => {
          const id = nouvelId();
          void ajouterListe(o, "agents", { id, nom: t, lot: onglet !== "tout" ? Number(onglet) : 1, reel_le: null, par: null, valideur: "" }).then(() => setOuvert(id));
        }}
      />
    </VarCarte>
  );
}

function CarteAgent({ o, a, nav, fermer }: { o: Outils; a: any; nav: NavCarte | null; fermer: () => void }) {
  const ui = useInterface() as any;
  const maj = (f: (x: any) => any, aussitot = false) => majListe(o, "agents", a.id, f, aussitot);
  /* la confirmation de l'app s'ouvre sous la carte d'espace2 : la carte se ferme d'abord */
  const passer = () => {
    fermer();
    ui.confirmer({
      titre: `${a.nom} en réel ?`,
      libelle: "Passer en réel",
      texte: `${a.auSeuil === false ? "À la mise en place, il était sous le seuil fixé avec le client. " : ""}À partir de maintenant, ${a.nom} prépare pour de vrai et ${a.valideur} valide ce qui part.`,
      faire: () => maj((x) => ({ ...x, reel_le: iso(), par: o.membre }), true),
      fait: `${a.nom} passé en réel`,
    });
  };
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Agent : ${a.nom}`}
      sur={`DÉMARRAGE · Agent · Lot ${a.lot || "—"}`}
      statut={
        <>
          <VarIcone nom={COLONNES_A.find((c) => c.cle === colonneAgent(a))!.icone} taille={14} />
          {a.reel ? `En réel depuis le ${leJ(a.reel_le)}` : "À blanc"}
        </>
      }
      nav={nav}
      titre={a.nom || "Agent sans nom"}
      chiffre={a.taux != null ? `${a.taux} %` : undefined}
      echeance={a.reel_le ? { texte: `En réel le ${leJ(a.reel_le)}` } : null}
      notes={
        <Note teinte="gris">
          {a.reel ? `En réel, l'agent prépare et ${a.valideur || "la personne nommée"} valide ce qui part. Noté par ${a.par || "l'équipe"}.` : "Le passage au réel se note par l'équipe, avec le nom de la personne qui valide chez le client."}
        </Note>
      }
      actions={
        <>
          {a.reel ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={() => void maj((x) => ({ ...x, reel_le: null, par: null }), true).then(() => dire(`${a.nom} revenu à blanc`))}>
              Revenir à blanc
            </button>
          ) : (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" disabled={!plein(a.valideur)} onClick={passer}>
              Passer en réel
            </button>
          )}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">À la mise en place</dt>
        <dd className="min-w-0">{a.seuil != null ? `Seuil ${a.seuil} %${a.taux != null ? `, ${a.taux} % d'accord à blanc` : ""}${a.auSeuil === false ? ", sous le seuil" : a.auSeuil ? ", au seuil" : ""}` : "Pas de mesure à blanc"}</dd>
      </dl>
      <Champ libelle="Nom" valeur={a.nom} aide="L'agent des relances" changer={(v) => void maj((x) => ({ ...x, nom: v }))} />
      <Champ libelle="Lot" type="number" valeur={a.lot ?? ""} changer={(v) => void maj((x) => ({ ...x, lot: v === "" ? null : Number(v) }))} />
      <Champ libelle="Qui valide chez lui" valeur={a.valideur} aide="Le nom de la personne qui valide ce qui part" changer={(v) => void maj((x) => ({ ...x, valideur: v }))} />
    </CarteCentrale>
  );
}

/* ═════════ 3. Les questions et incidents : « Incidents » de Tavaro, la page Tasks de Plain ═════════ */
const graviteDe = (j: any) => GRAVITES.find((g) => g.cle === j.gravite) || GRAVITES[2];
const typeDe = (j: any) => TYPES_ENTREE.find((t) => t.cle === j.type) || TYPES_ENTREE[0];
type OngletJ = "bloquant" | "gene" | "question" | "resolus";
const ONGLETS_J: { cle: OngletJ; libelle: string; vide: string }[] = [
  { cle: "bloquant", libelle: "Bloquants", vide: "Aucun incident bloquant ouvert." },
  { cle: "gene", libelle: "Gênes", vide: "Aucune gêne ouverte." },
  { cle: "question", libelle: "Questions", vide: "Aucune question ouverte : tout ce qui remonte, aux points comme entre deux points, se note ici." },
  { cle: "resolus", libelle: "Résolus", vide: "Rien de résolu pour l'instant." },
];

/* les deux cases de Plain : à faire, faite (chemins relevés tels quels, tavaro/Incidents.tsx) */
function Case({ faite }: { faite: boolean }) {
  return faite ? (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="flex shrink-0 text-muted-foreground" data-faite="">
      <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M16.667 2.667a4.667 4.667 0 0 1 4.666 4.666v9.334a4.667 4.667 0 0 1-4.666 4.666H7.333a4.667 4.667 0 0 1-4.666-4.666V7.333a4.667 4.667 0 0 1 4.666-4.666zm.158 5.842a1.167 1.167 0 0 0-1.65 0l-4.508 4.508-1.842-1.842a1.167 1.167 0 0 0-1.65 1.65l2.667 2.667a1.167 1.167 0 0 0 1.65 0l5.333-5.334a1.166 1.166 0 0 0 0-1.65" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="flex shrink-0 text-muted-foreground">
      <path fill="currentColor" d="M18.667 7.333a2 2 0 0 0-2-2H7.333a2 2 0 0 0-2 2v9.334a2 2 0 0 0 2 2h9.334a2 2 0 0 0 2-2zm2.666 9.334a4.667 4.667 0 0 1-4.666 4.666H7.333a4.667 4.667 0 0 1-4.666-4.666V7.333a4.667 4.667 0 0 1 4.666-4.666h9.334a4.667 4.667 0 0 1 4.666 4.666z" />
    </svg>
  );
}

function Journal({ o }: { o: Outils }) {
  const journal: any[] = o.d.journal;
  const dans = (cle: OngletJ) =>
    cle === "resolus" ? journal.filter((j) => !ouverte(j)).sort((a, b) => String(b.resolu_le).localeCompare(String(a.resolu_le))) : journal.filter((j) => ouverte(j) && graviteDe(j).cle === cle);
  const comptes = Object.fromEntries(ONGLETS_J.map((x) => [x.cle, dans(x.cle).length])) as Record<OngletJ, number>;
  const [onglet, setOnglet] = useState<OngletJ>(() => ONGLETS_J.find((x) => x.cle !== "resolus" && comptes[x.cle])?.cle ?? "question");
  const [choix, setChoix] = useState<string | null>(null);
  const [carte, setCarte] = useState<string | null>(null);
  const liste = dans(onglet);
  const ligne = liste.find((j) => j.id === choix) ?? null;
  const posC = carte ? liste.findIndex((j) => j.id === carte) : -1;
  const enCarte = carte && carte !== NOUVEAU ? journal.find((j) => j.id === carte) ?? null : null;
  const resoudre = (j: any) => void majListe(o, "journal", j.id, (x) => (x.resolu_le ? { ...x, resolu_le: null, resolu_par: null } : { ...x, resolu_le: iso(), resolu_par: o.membre }), true).then(() => dire(j.resolu_le ? "Rouvert" : "Résolu"));
  const qN = (j: any) => `Q${journal.indexOf(j) + 1}`;
  const g = ligne ? graviteDe(ligne) : null;
  const corrections = ligne ? tableau(ligne.corrections) : [];
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="cn-card flex min-w-0 flex-col gap-3 px-4" data-detail={ligne ? "" : undefined}>
        <div className="flex min-w-0 flex-col gap-4">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="font-semibold text-lg">Questions et incidents</h1>
            {ligne ? (
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label="Masquer le détail" title="Masquer le détail" onClick={() => setChoix(null)}>
                <TavIcone nom="Volet" taille={18} />
              </button>
            ) : null}
          </header>
          <div className="flex w-fit items-center gap-1 rounded-lg border p-0.5">
            <div className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted" role="tablist" aria-label="Gravité">
              {ONGLETS_J.map((x) => (
                <button
                  key={x.cle}
                  type="button"
                  role="tab"
                  aria-selected={onglet === x.cle}
                  className="rounded-md px-2.5 py-1 text-sm aria-pressed:bg-muted"
                  onClick={() => {
                    setOnglet(x.cle);
                    setChoix(null);
                  }}
                >
                  <Case faite={x.cle === "resolus"} />
                  <span>{x.libelle}</span>
                  <span className="text-muted-foreground text-xs">{comptes[x.cle]}</span>
                </button>
              ))}
            </div>
            <span className="flex-1" />
          </div>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => setCarte(NOUVEAU)}>
            <TavIcone nom="Plus" taille={18} />
            <span>Noter une question ou un incident</span>
          </button>
          {liste.length === 0 ? (
            <p className="text-pretty text-muted-foreground text-sm">{ONGLETS_J.find((x) => x.cle === onglet)!.vide}</p>
          ) : (
            <ul className="flex flex-col">
              {liste.map((l) => (
                <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={l.id} data-ouverte={ligne?.id === l.id ? "" : undefined}>
                  <button type="button" className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" aria-current={ligne?.id === l.id ? "true" : undefined} onClick={() => setChoix(l.id)}>
                    <span className="" data-faite={!ouverte(l) ? "" : undefined}>
                      <Case faite={!ouverte(l)} />
                    </span>
                    <span className="font-medium text-sm">
                      <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{qN(l)}</span>
                      <span className="min-w-0 truncate" data-faite={!ouverte(l) ? "" : undefined}>
                        {l.texte}
                      </span>
                    </span>
                    {plein(l.geste) ? (
                      <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                        <span className="flex shrink-0 text-muted-foreground">
                          <TavIcone nom="Wrench" taille={12} />
                        </span>
                        {l.geste}
                      </span>
                    ) : null}
                    <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs" aria-hidden="true" title={l.qui || undefined}>
                      {initiales(l.qui).slice(0, 1) || "·"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {ligne && g ? (
          <aside className="text-pretty text-muted-foreground text-sm" aria-label="Détail">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{qN(ligne)}</span>
              <span className="flex-1" />
              <TavMenu
                libelle="Plus d'actions"
                alignement="droite"
                options={[
                  { libelle: "Modifier", icone: "Write", action: () => setCarte(ligne.id) },
                  { libelle: ouverte(ligne) ? "Résolu" : "Rouvrir", icone: ouverte(ligne) ? "IssueStatusDone" : "Refresh", action: () => resoudre(ligne) },
                ]}
              />
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label="Fermer" title="Fermer" onClick={() => setChoix(null)}>
                <TavIcone nom="Plus" taille={18} style={{ transform: "rotate(45deg)" }} />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                <Case faite={!ouverte(ligne)} />
                <span>{ouverte(ligne) ? `${g.libelle}, ouvert` : "Résolu"}</span>
              </span>
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => resoudre(ligne)}>
                <TavIcone nom={ouverte(ligne) ? "IssueStatusDone" : "Refresh"} taille={18} />
                <span>{ouverte(ligne) ? "Résolu" : "Rouvrir"}</span>
              </button>
              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => setCarte(ligne.id)}>
                <TavIcone nom="Write" taille={18} />
                <span>Modifier</span>
              </button>
            </div>
            <h2 className="font-medium text-sm">{ligne.texte}</h2>
            <p className="text-muted-foreground text-xs">{ligne.cree_le ? `Noté le ${leJ(ligne.cree_le)}` : "Noté au journal"}</p>
            <div className="text-pretty text-muted-foreground text-sm">{plein(ligne.reponse) ? ligne.reponse : "Pas encore de réponse notée."}</div>
            <hr className="text-muted-foreground" />
            <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
              {(
                [
                  ["Type", typeDe(ligne).libelle],
                  ["Gravité", g.libelle],
                  ["Le geste", plein(ligne.geste) ? ligne.geste : "—"],
                  ["Qui", plein(ligne.qui) ? ligne.qui : "—"],
                  ["Corrections", corrections.length ? corrections.map((k: any) => `${k.texte} (${le(k.le)}${k.par ? `, ${k.par}` : ""})`).join(" ; ") : "aucune"],
                  ["Résolu", ligne.resolu_le ? `le ${leJ(ligne.resolu_le)}${ligne.resolu_par ? ` par ${ligne.resolu_par}` : ""}` : "—"],
                ] as [string, string][]
              ).map(([dt, dd]) => (
                <div key={dt} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                  <dt className="text-muted-foreground">{dt}</dt>
                  <dd className="min-w-0">{dd}</dd>
                </div>
              ))}
            </dl>
          </aside>
        ) : null}
      </div>
      {enCarte ? <CarteEntree key={enCarte.id} o={o} j={enCarte} nav={posC >= 0 ? navSur(posC, liste.length, (i) => setCarte(liste[i].id)) : null} fermer={() => setCarte(null)} /> : null}
      <CarteNouvelle
        ouverte={carte === NOUVEAU}
        fermer={() => setCarte(null)}
        sur="DÉMARRAGE · Journal"
        titre="Noter une question ou un incident"
        feuille="JOURNAL"
        section="Ce qui remonte"
        aide="Le logo sort flou sur la facture imprimée"
        bouton="Noter"
        quand={`Au point du jour ou entre deux points ; la gravité suit l'onglet ouvert (${onglet === "resolus" ? "question" : ONGLETS_J.find((x) => x.cle === onglet)!.libelle.toLowerCase()}), elle se change dans la carte`}
        ajouter={(t) => {
          const id = nouvelId();
          const gravite = onglet === "resolus" ? "question" : onglet;
          void ajouterListe(o, "journal", { id, type: gravite === "question" ? "question" : "incident", gravite, geste: "", qui: "", texte: t, reponse: "", cree_le: iso(), resolu_le: null, corrections: [] }).then(() => {
            if (onglet === "resolus") setOnglet("question");
            setChoix(id);
            setCarte(id);
          });
        }}
      />
    </div>
  );
}

function CarteEntree({ o, j, nav, fermer }: { o: Outils; j: any; nav: NavCarte | null; fermer: () => void }) {
  const maj = (f: (x: any) => any, aussitot = false) => majListe(o, "journal", j.id, f, aussitot);
  const g = graviteDe(j);
  const corrections = tableau(j.corrections);
  const [correction, setCorrection] = useState("");
  const tracer = () => {
    const t = correction.trim();
    if (!t) return;
    void maj((x) => ({ ...x, corrections: [...tableau(x.corrections), { le: iso(), par: o.membre, texte: t }] }), true);
    setCorrection("");
  };
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`${typeDe(j).libelle} : ${j.texte}`}
      sur={`DÉMARRAGE · Journal · ${typeDe(j).libelle}`}
      statut={<>{ouverte(j) ? `${g.libelle}, ouvert` : `Résolu le ${leJ(j.resolu_le)}${j.resolu_par ? ` par ${j.resolu_par}` : ""}`}</>}
      nav={nav}
      titre={j.texte}
      echeance={j.cree_le ? { texte: `Noté le ${leJ(j.cree_le)}` } : null}
      actions={
        <>
          <button
            type="button"
            className={ouverte(j) ? "v2-btn v2-btn--primaire" : "v2-btn v2-btn--fantome"}
            onClick={() => void maj((x) => (x.resolu_le ? { ...x, resolu_le: null, resolu_par: null } : { ...x, resolu_le: iso(), resolu_par: o.membre }), true)}
          >
            {ouverte(j) ? "Résolu" : "Rouvrir"}
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">Statut</dt>
        <dd className="min-w-0">{ouverte(j) ? `${g.libelle}, ouvert` : `Résolu le ${leJ(j.resolu_le)}${j.resolu_par ? ` par ${j.resolu_par}` : ""}`}</dd>
        <dt className="text-muted-foreground">Noté</dt>
        <dd className="min-w-0">{j.cree_le ? `le ${leJ(j.cree_le)}` : "au journal"}</dd>
      </dl>
      <Champ libelle="Ce qui remonte" valeur={j.texte} changer={(v) => void maj((x) => ({ ...x, texte: v }))} />
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">Type et gravité</h3>
        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <Choix libelle="Type" valeur={typeDe(j).cle} options={TYPES_ENTREE} changer={(v) => void maj((x) => ({ ...x, type: v }), true)} />
          <Choix libelle="Gravité" valeur={g.cle} options={GRAVITES} changer={(v) => void maj((x) => ({ ...x, gravite: v }), true)} />
        </div>
      </div>
      <Champ libelle="Le geste" valeur={j.geste} aide="Saisir une facture, valider une relance…" changer={(v) => void maj((x) => ({ ...x, geste: v }))} />
      <Champ libelle="Qui" valeur={j.qui} aide="La personne, chez lui" changer={(v) => void maj((x) => ({ ...x, qui: v }))} />
      <Champ libelle="La réponse" valeur={j.reponse} aide="Ce qu'on lui a répondu ou montré" changer={(v) => void maj((x) => ({ ...x, reponse: v }))} />
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
          Les corrections
          <small className="font-normal text-muted-foreground text-xs">{corrections.length ? pluriel(corrections.length, "correction", "corrections") : "aucune"}</small>
        </h3>
        {corrections.length ? (
          <ol className="flex flex-col gap-3">
            {corrections.map((k: any, i: number) => (
              <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={i}>
                <span className="flex shrink-0 text-muted-foreground" aria-hidden="true">
                  {initiales(k.par || "") || "·"}
                </span>
                <div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <strong className="font-medium">{k.texte}</strong>
                    <span>{`${le(k.le)}${k.par ? ` · ${k.par}` : ""}`}</span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : null}
        <span className="flex flex-col gap-1.5 text-sm">
          <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={correction} onChange={(ev) => setCorrection(ev.target.value)} placeholder="Ce qu'on a corrigé dans le paramétrage, puis Entrée" aria-label="Tracer une correction" onKeyDown={(ev) => ev.key === "Enter" && tracer()} />
        </span>
      </div>
    </CarteCentrale>
  );
}

/* ═════════ 4. Les 30 jours : « Ce matin » de Varelo, l'accueil d'une équipe de Linear ═════════ */
const ICONE_GRAVITE: Record<string, NomVarIcone> = { bloquant: "Priority1", gene: "Priority2", question: "Priority4" };

function Section({ id, titre, plus, ouvrir, vide, children }: { id: string; titre: string; plus?: { libelle: string; faire: () => void } | null; ouvrir?: string; vide?: string; children?: React.ReactNode }) {
  return (
    <section className="cn-card flex min-w-0 flex-col gap-3 px-4" aria-labelledby={`eq-dem-${id}`}>
      <div className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
        <h2 id={`eq-dem-${id}`} className="font-medium text-sm">
          {titre}
        </h2>
        {plus ? (
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label={plus.libelle} title={plus.libelle} onClick={plus.faire}>
            <VarIcone nom="Plus" />
          </button>
        ) : null}
        {ouvrir ? (
          <Link href={ouvrir} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label={`Ouvrir : ${titre}`} title={`Ouvrir : ${titre}`}>
            <VarIcone nom="Section" />
          </Link>
        ) : null}
      </div>
      {children ?? <p className="text-muted-foreground text-xs">{vide}</p>}
    </section>
  );
}

function Rangee({ icone, couleur, texte, genre, faire, href }: { icone: NomVarIcone; couleur?: string; texte: string; genre?: string; faire?: () => void; href?: string }) {
  const corps = (
    <>
      <VarIcone nom={icone} style={couleur ? { color: couleur } : undefined} />
      <span className="min-w-0 truncate">
        {texte}
        {genre ? <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1"> · {genre}</span> : null}
      </span>
    </>
  );
  return (
    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
      {href ? (
        <Link href={href} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" title={texte}>
          {corps}
        </Link>
      ) : faire ? (
        <button type="button" className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" title={texte} onClick={faire}>
          {corps}
        </button>
      ) : (
        <span className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" title={texte}>
          {corps}
        </span>
      )}
    </li>
  );
}

function TrenteJours({ o }: { o: Outils }) {
  const { e, d, client } = o;
  const ui = useInterface() as any;
  const [entree, setEntree] = useState<string | null>(null);
  const [personne, setPersonne] = useState<string | null>(null);
  const [nouveau, setNouveau] = useState<null | "entree" | "point" | "utilisateur" | "cloture">(null);
  const journal: any[] = d.journal;
  const semaine = e.semaines[e.semaines.length - 1] || null;
  const deLaSemaine = semaine ? journal.filter((j) => j.cree_le && String(cleJour(new Date(j.cree_le))) >= semaine.debut) : [];
  const incidents = journal.filter((j) => ouverte(j) && (j.type === "incident" || j.gravite === "bloquant" || j.gravite === "gene"));
  const ordreIncidents = [...incidents.filter((j) => j.gravite === "bloquant"), ...incidents.filter((j) => j.gravite !== "bloquant")];
  const ordreEntrees = [...deLaSemaine, ...ordreIncidents.filter((j) => !deLaSemaine.includes(j))];
  const posE = ordreEntrees.findIndex((j) => j.id === entree);
  const j = entree ? journal.find((x) => x.id === entree) ?? null : null;
  const us: any[] = d.utilisateurs;
  const posU = us.findIndex((u) => u.id === personne);
  const u = posU >= 0 ? us[posU] : null;
  const reels = e.agents.filter((a: any) => a.reel).length;
  const ouverts = journal.filter(ouverte).length;
  const points = [...tableau(d.points)].sort((a, b) => String(b.le).localeCompare(String(a.le)));
  const fin = objet(objet(d.mails).fin);
  const cl = objet(d.cloture);
  const commence = e.jour != null && e.jour >= 0;
  const confirmerFin = () =>
    ui.confirmer({
      titre: "Fin de l'accompagnement confirmée ?",
      libelle: "Noter la fin",
      texte: `${client.nom} a confirmé la fin par écrit, en réponse au bilan. L'app le note ; le client passe au suivi mensuel.`,
      faire: () => o.changer("fin", { confirme_le: iso(), par: o.membre }, { aussitot: true }),
      fait: "Fin confirmée : le client passe au suivi mensuel",
    });
  const retirerCloture = () =>
    ui.confirmer({
      titre: "Retirer la clôture ?",
      libelle: "Retirer la clôture",
      texte: `La clôture${plein(cl.mois) ? ` de ${cl.mois}` : ""} ne compte plus comme faite dans Omega.`,
      faire: () => o.changer("cloture", {}, { aussitot: true }),
      fait: "Clôture retirée",
    });
  const meta = (x: any) => [graviteDe(x).libelle, x.qui].filter(Boolean).join(" · ");
  const description = commence
    ? `${quandBascule(e)}. Accompagnement serré jusqu'au ${leJ(e.finAccompagnement)} au moins ; il se termine sur les critères, jamais sur la date. Les points : ${e.points.rythme}. À suivre : ${minuscule(e.prochaine)}.`
    : `${quandBascule(e)}. L'accompagnement serré commence à la bascule : ${R.accompagnementJours} jours au moins, un point de ${R.pointMinutes} minutes chaque jour la première semaine, puis deux par semaine. À suivre : ${minuscule(e.prochaine)}.`;
  const aller: { cle: string; libelle: string; icone: NomVarIcone; poste: string; compte?: number }[] = [
    { cle: "bascule", libelle: "Veille et jour J", icone: "Flag", poste: "bascule" },
    { cle: "agents", libelle: "Agents en réel", icone: "Agent", poste: "agents", compte: e.agents.length - reels },
    { cle: "journal", libelle: "Questions et incidents", icone: "Chat", poste: "journal", compte: ouverts },
  ];
  const pilules = (avecChevron: boolean) =>
    aller.map((a) => (
      <Link key={a.cle} href={lienPoste(client, a.poste)} className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
        <span className="flex shrink-0 text-muted-foreground">
          <VarIcone nom={a.icone} />
        </span>
        <span>{a.libelle}</span>
        {a.compte ? <span className="text-muted-foreground text-xs">{a.compte}</span> : null}
        {avecChevron ? <VarIcone nom="Chevron" className="flex shrink-0 text-muted-foreground" /> : null}
      </Link>
    ));
  const statutPoint = e.points.fait ? "Noté aujourd'hui" : e.points.aFaire ? `À faire aujourd'hui, ${R.pointMinutes} minutes` : commence ? `${e.points.cetteSemaine} sur ${R.pointsParSemaine} cette semaine` : "Après la bascule";
  return (
    <VarCarte className="flex min-w-0 flex-col gap-4">
      <h1 className="sr-only">Les 30 jours</h1>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={lienPoste(client, "trente-jours")} className="flex flex-wrap items-center gap-2 text-sm" aria-current="page">
            <VarIcone nom="Flag" style={{ color: "var(--var-equipe)" }} />
            <span>{`Démarrage de ${client.nom}`}</span>
          </Link>
          <span className="flex-1" />
        </div>
      </header>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-4">
            <div className="font-medium text-sm">
              <span className="cn-card flex min-w-0 flex-col gap-3 px-4" aria-hidden="true">
                <VarIcone nom="Flag" taille={24} />
              </span>
              <p className="min-w-0 truncate">Les 30 jours</p>
            </div>
            <div className="text-pretty text-muted-foreground text-sm">
              <p>{description}</p>
            </div>
            <nav className="flex flex-col" aria-label="Aller à">
              {o.membre ? (
                <span className="" title={o.membre}>
                  <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs">{initiales(o.membre)}</span>
                </span>
              ) : null}
              {pilules(false)}
            </nav>

            {/* lot 4 (point 43) : le premier résultat vu par le client, attendu dans les sept jours ; au huitième jour sans lui, l'alerte */}
            <PremierResultat client={client} d={d} Section={Section} Rangee={Rangee} Champ={Champ} />

            <Section id="semaine" titre={semaine ? `Cette semaine, la semaine ${semaine.numero}` : "Cette semaine"} plus={{ libelle: "Noter une question ou un incident", faire: () => setNouveau("entree") }} ouvrir={lienPoste(client, "journal")}>
              {deLaSemaine.length ? (
                <ul className="flex flex-col">
                  {deLaSemaine.slice(0, 5).map((x: any) => (
                    <Rangee key={x.id} icone={ouverte(x) ? ICONE_GRAVITE[graviteDe(x).cle] : "IssueStatusDone"} texte={x.texte} genre={ouverte(x) ? meta(x) : `résolu le ${le(x.resolu_le)}`} faire={() => setEntree(x.id)} />
                  ))}
                  {deLaSemaine.length > 5 ? <Rangee icone="Points" texte={`… et ${deLaSemaine.length - 5} de plus`} href={lienPoste(client, "journal")} /> : null}
                  {e.semaines.length > 1 ? <Rangee icone="Calendar" texte="Par semaine" genre={e.semaines.map((s: any) => s.compte).join(" → ")} /> : null}
                </ul>
              ) : (
                <p className="text-muted-foreground text-xs">{commence ? "Rien de noté cette semaine pour l'instant." : "Le journal s'ouvre à la bascule."}</p>
              )}
            </Section>

            <Section id="point" titre="Le point du jour" plus={{ libelle: "Noter le point d'aujourd'hui", faire: () => setNouveau("point") }}>
              <ul className="flex flex-col">
                <Rangee icone={e.points.fait ? "IssueStatusDone" : "Calendar"} texte={statutPoint} genre={`Rythme : ${e.points.rythme}`} />
                {points.slice(0, 4).map((p: any, i: number) => (
                  <Rangee key={i} icone="Comment" texte={p.notes || "Sans note"} genre={le(p.le)} />
                ))}
              </ul>
            </Section>

            <Section id="incidents" titre="Incidents ouverts" ouvrir={lienPoste(client, "journal")} vide="Aucun incident ouvert.">
              {ordreIncidents.length ? (
                <ul className="flex flex-col">
                  {ordreIncidents.slice(0, 5).map((x: any) => (
                    <Rangee key={x.id} icone={ICONE_GRAVITE[graviteDe(x).cle]} couleur={x.gravite === "bloquant" ? "var(--ef-red)" : undefined} texte={x.texte} genre={meta(x)} faire={() => setEntree(x.id)} />
                  ))}
                  {ordreIncidents.length > 5 ? <Rangee icone="Points" texte={`… et ${ordreIncidents.length - 5} de plus`} href={lienPoste(client, "journal")} /> : null}
                </ul>
              ) : undefined}
            </Section>

            <Section id="agents" titre="Les agents en réel" ouvrir={lienPoste(client, "agents")} vide="Aucun agent au démarrage.">
              {e.agents.length ? (
                <ul className="flex flex-col">
                  {e.agents.map((a: any) => (
                    <Rangee key={a.id} icone={a.reel ? "IssueStatusDone" : "IssueStatusTodo"} texte={a.nom} genre={a.reel ? `en réel, ${le(a.reel_le)}${plein(a.valideur) ? ` · ${a.valideur}` : ""}` : "à blanc"} href={lienPoste(client, "agents")} />
                  ))}
                </ul>
              ) : undefined}
            </Section>

            <Section id="autonomie" titre="L'autonomie" plus={{ libelle: "Ajouter un utilisateur", faire: () => setNouveau("utilisateur") }} vide="Aucun utilisateur noté : ajoutez chaque personne formée.">
              {us.length ? (
                <ul className="flex flex-col">
                  {us.map((x: any) => (
                    <Rangee key={x.id} icone={x.autonome_le ? "IssueStatusDone" : "IssueStatusStarted"} texte={x.nom} genre={x.autonome_le ? `autonome, ${le(x.autonome_le)}` : x.gestes || "gestes à noter"} faire={() => setPersonne(x.id)} />
                  ))}
                </ul>
              ) : undefined}
            </Section>

            <Section id="criteres" titre={`Les critères de sortie, ${e.criteres.filter((c: any) => c.ok && !c.sans_objet).length} sur ${e.criteres.filter((c: any) => !c.sans_objet).length}`} plus={!cl.faite_le && commence ? { libelle: "Noter la clôture du mois faite dans Omega", faire: () => setNouveau("cloture") } : null}>
              <ul className="flex flex-col">
                {e.criteres.map((c: any) => (
                  <Rangee
                    key={c.cle}
                    icone={c.sans_objet ? "StatusCanceled" : c.ok ? "IssueStatusDone" : "IssueStatusTodo"}
                    texte={c.libelle}
                    genre={c.detail}
                    faire={c.cle === "cloture" && cl.faite_le ? retirerCloture : undefined}
                  />
                ))}
              </ul>
            </Section>

            <Section id="fin" titre="La fin de l'accompagnement">
              <ul className="flex flex-col">
                <Rangee
                  icone={e.fini ? "IssueStatusDone" : "Signature"}
                  texte={
                    e.fini
                      ? `Confirmée le ${leJ(e.fin.confirme_le)}${e.fin.par ? `, notée par ${e.fin.par}` : ""}`
                      : fin.envoye_le
                        ? `Bilan envoyé le ${leJ(fin.envoye_le)} : on attend sa réponse`
                        : e.pret
                          ? "Les critères sont remplis : le bilan est prêt dans Mail"
                          : "Le bilan se prépare quand les critères sont remplis"
                  }
                  genre={e.fini ? "place au suivi mensuel" : "ce qui a été fait, ce qui reste à suivre, la suite"}
                />
                {!e.fini && (e.pret || fin.envoye_le) ? <Rangee icone="Email" texte={fin.envoye_le ? "Renvoyer le bilan depuis Mail" : "Ouvrir le bilan dans Mail"} faire={() => naviguer(`/mail?dem=${d.id}&doc=fin`)} /> : null}
                {!e.fini && fin.envoye_le ? <Rangee icone="IssueStatusDone" texte="Fin confirmée par écrit" faire={confirmerFin} /> : null}
                {e.fini ? <Rangee icone="Refresh" texte="Retirer la confirmation" faire={() => void o.changer("fin", {}, { aussitot: true }).then(() => dire("Confirmation retirée"))} /> : null}
              </ul>
            </Section>
          </div>

          <aside className="flex min-w-0 flex-col gap-4" aria-label="Personnes et raccourcis">
            <div className="">
              <section className="cn-card flex min-w-0 flex-col gap-3 px-4">
                <h2 className="text-muted-foreground text-xs">Utilisateurs</h2>
                <div className="flex flex-col">
                  {us.map((x: any) => (
                    <button key={x.id} type="button" className="" title={`${x.nom}${x.autonome_le ? ", autonome" : ""}`} onClick={() => setPersonne(x.id)}>
                      <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs">{initiales(x.nom) || "?"}</span>
                    </button>
                  ))}
                  <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label="Ajouter un utilisateur" title="Ajouter un utilisateur" onClick={() => setNouveau("utilisateur")}>
                    <VarIcone nom="Plus" />
                  </button>
                </div>
              </section>
              <section className="cn-card flex min-w-0 flex-col gap-3 px-4">
                <h2 className="text-muted-foreground text-xs">Aller à</h2>
                <nav className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" aria-label="Aller à">
                  {pilules(true)}
                </nav>
              </section>
            </div>
          </aside>
        </div>
      </div>

      {j ? <CarteEntree key={j.id} o={o} j={j} nav={posE >= 0 ? navSur(posE, ordreEntrees.length, (i) => setEntree(ordreEntrees[i].id)) : null} fermer={() => setEntree(null)} /> : null}
      {u ? <CarteUtilisateur key={u.id} o={o} u={u} nav={navSur(posU, us.length, (i) => setPersonne(us[i].id))} fermer={() => setPersonne(null)} /> : null}
      <CarteNouvelle
        ouverte={nouveau === "entree"}
        fermer={() => setNouveau(null)}
        sur="DÉMARRAGE · Journal"
        titre="Noter une question ou un incident"
        feuille="JOURNAL"
        section="Ce qui remonte"
        aide="Le logo sort flou sur la facture imprimée"
        bouton="Noter"
        quand="Au point du jour ou entre deux points ; la gravité se règle dans la carte"
        ajouter={(t) => {
          const id = nouvelId();
          void ajouterListe(o, "journal", { id, type: "question", gravite: "question", geste: "", qui: "", texte: t, reponse: "", cree_le: iso(), resolu_le: null, corrections: [] }).then(() => {
            setNouveau(null);
            setEntree(id);
          });
        }}
      />
      <CarteNouvelle
        ouverte={nouveau === "point"}
        fermer={() => setNouveau(null)}
        sur="DÉMARRAGE · Point du jour"
        titre="Noter le point d'aujourd'hui"
        feuille="POINT DU JOUR"
        section="Les notes du point"
        aide="Questions sur les pièces jointes, banque remontée"
        bouton="Noter le point"
        quand={`Aujourd'hui · ${e.points.rythme}`}
        ajouter={(t) => void ajouterListe(o, "points", { le: iso(), notes: t, par: o.membre }).then(() => setNouveau(null))}
      />
      <CarteNouvelle
        ouverte={nouveau === "utilisateur"}
        fermer={() => setNouveau(null)}
        sur="DÉMARRAGE · Autonomie"
        titre="Ajouter un utilisateur"
        feuille="UTILISATEUR"
        section="Son nom"
        aide="Camille Martin"
        bouton="Ajouter"
        quand="Chaque personne formée ; l'équipe note quand elle fait ses gestes seule"
        ajouter={(t) => {
          const id = nouvelId();
          void ajouterListe(o, "utilisateurs", { id, nom: t, gestes: "", autonome_le: null, par: null }).then(() => {
            setNouveau(null);
            setPersonne(id);
          });
        }}
      />
      <CarteNouvelle
        ouverte={nouveau === "cloture"}
        fermer={() => setNouveau(null)}
        sur="DÉMARRAGE · Critères de sortie"
        titre="Noter la clôture du mois faite dans Omega"
        feuille="CLÔTURE"
        section="Le mois clôturé"
        aide="novembre"
        bouton="Noter la clôture"
        quand="La première clôture du mois faite dans Omega : un critère de sortie"
        ajouter={(t) => void o.changer("cloture", { mois: t, faite_le: iso(), par: o.membre }, { aussitot: true }).then(() => setNouveau(null))}
      />
    </VarCarte>
  );
}

function CarteUtilisateur({ o, u, nav, fermer }: { o: Outils; u: any; nav: NavCarte | null; fermer: () => void }) {
  const maj = (f: (x: any) => any, aussitot = false) => majListe(o, "utilisateurs", u.id, f, aussitot);
  const questions = tableau(o.d.journal).filter((j) => plein(j.qui) && plein(u.nom) && j.qui.trim().toLowerCase() === u.nom.trim().toLowerCase());
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Utilisateur : ${u.nom}`}
      sur="DÉMARRAGE · Autonomie"
      statut={<>{u.autonome_le ? `Autonome, noté le ${leJ(u.autonome_le)}${u.par ? ` par ${u.par}` : ""}` : "Accompagné"}</>}
      nav={nav}
      titre={u.nom || "Sans nom"}
      notes={<Note teinte="gris">Autonome : il fait ses gestes seul, sans nous appeler. L&apos;équipe le note.</Note>}
      actions={
        <>
          <button
            type="button"
            className={u.autonome_le ? "v2-btn v2-btn--fantome" : "v2-btn v2-btn--primaire"}
            onClick={() => void maj((x) => (x.autonome_le ? { ...x, autonome_le: null, par: null } : { ...x, autonome_le: iso(), par: o.membre }), true)}
          >
            {u.autonome_le ? "Pas encore autonome" : "Autonome sur ses gestes"}
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
        <dt className="text-muted-foreground">Statut</dt>
        <dd className="min-w-0">{u.autonome_le ? `Autonome, noté le ${leJ(u.autonome_le)}${u.par ? ` par ${u.par}` : ""}` : "Accompagné"}</dd>
        <dt className="text-muted-foreground">Au journal</dt>
        <dd className="min-w-0">{questions.length ? `${pluriel(questions.length, "question ou incident", "questions et incidents")}, ${(() => {
          const n = questions.filter(ouverte).length;
          return questions.length === 1 ? (n ? "ouvert" : "résolu") : n ? `dont ${pluriel(n, "ouvert", "ouverts")}` : "tous résolus";
        })()}` : "Rien de noté à son nom"}</dd>
      </dl>
      <Champ libelle="Nom" valeur={u.nom} changer={(v) => void maj((x) => ({ ...x, nom: v }))} />
      <Champ libelle="Ses gestes" valeur={u.gestes} aide="Saisir les factures, valider les relances…" changer={(v) => void maj((x) => ({ ...x, gestes: v }))} />
    </CarteCentrale>
  );
}
