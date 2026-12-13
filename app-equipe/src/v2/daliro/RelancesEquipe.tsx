/* ══════════════════════════════════════════════════════════════════════
   Les relances de l'app sur « À faire » de Daliro (05/12/2026).

   Règle de Teo : « tu ne dois jamais inventer une page, tu dois
   automatiquement récupérer une page déjà existante du dashboard espace 2 ».
   La page des relances reprend donc « À faire » de Daliro
   (components/espace2/daliro/AFaire.tsx sur origin/main de pegase-site,
   la liste My issues de Linear) : son DOM, ses classes et ses feuilles
   (./dal.css, ./dal-mes.css), et sa carte au milieu de l'écran
   (../lin/CarteCentrale.tsx). Seules les données changent : les tâches
   sont les relances que Claude prépare chaque matin (src/lib/relances.js),
   et les gestes de la carte sont ceux de l'écran Relances de l'app
   (src/ecrans/Relances.jsx) : ouvrir le message prêt dans WhatsApp ou dans
   Mail, appeler, ouvrir la fiche, « Fait », « Écarter », « Remettre ».
   Rien ne part d'ici : le message s'ouvre, la personne l'envoie elle-même.

   Retirés faute de données dans l'app : « Nouvelle tâche » et les « + » de
   groupe (ouvrir une situation de chantier), « Plus tard (demain) » et
   « Reporter… » (une relance ne se reporte pas), « Afficher les reportées »,
   « Exporter en CSV », l'onglet « En attente ».
   ══════════════════════════════════════════════════════════════════════ */

import { useCallback, useEffect, useRef, useState } from "react";
import { Button, Dialog, Heading, Modal, ModalOverlay } from "react-aria-components";
import Link, { versAncre } from "../lien";
import { CarteCentrale, type NavCarte } from "../lin/CarteCentrale";
import { Note } from "../espace2/ui";
import { DalCarte } from "./DalCadre";
import { DalIcone, type NomDalIcone } from "./DalIcone";
import "./dal-mes.css";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { aller, useRoute } from "../../lib/route.js";
import { aujourdHui, cleJour, ecartJours, jourCourt, versDate } from "../../lib/dates.js";
import { MOTIFS, commentRelance, relancesAffichees } from "../../lib/relances.js";
import { copier, dire, tenter } from "../../coquille/Communs.jsx";
import { useGoogle } from "../../google/lien.js";
import { numeroWhatsApp, ouvrirConversation, useWhatsApp } from "../../whatsapp/lien.js";

const CHEMIN = "/relances";

type Vue = "a_faire" | "tous";
type Groupement = "semaine" | "client";
type Relance = any;
type Tache = {
  cle: string;
  relance: Relance;
  fiche: any | null;
  statut: "a_valider" | "faite" | "ecartee";
  aFaire: boolean;
  client: { id: string; nom: string };
  ref: string;
  titre: string;
  /* AAAA-MM-JJ, pour le tri */
  quand: string;
  enRetard: boolean;
  retard: number;
  qui: string | null;
  dateLigne: string;
};

/* les couleurs d'étiquettes de Linear (relevé, « Couleurs d'étiquettes relevées »), comme dans AFaire.tsx */
const ROUGE = "var(--ef-red)";
const BLEU = "var(--ef-foreground)";
const VIOLET = "var(--ef-foreground)";

const isoLocal = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const jourMois = (iso: string) => `${Number(iso.slice(8, 10))} ${MOIS_COURTS[Number(iso.slice(5, 7)) - 1]}`;
const decaler = (iso: string, n: number) => isoLocal(Date.parse(`${iso}T12:00:00`) + n * 86_400_000);
const lundiDe = (iso: string) => decaler(iso, -((new Date(`${iso}T12:00:00`).getDay() + 6) % 7));
function numeroSemaine(iso: string): number {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const premier = new Date(d.getFullYear(), 0, 4, 12);
  return 1 + Math.round(((d.getTime() - premier.getTime()) / 86_400_000 - 3 + ((premier.getDay() + 6) % 7)) / 7);
}

/* la priorité de Linear (sprite Priority0…4) : le retard d'abord, puis le palier de la relance
   (J+14, J+7, J+3 : les tons danger, attention, info de l'écran Relances, TON_PALIER) */
function prioriteDe(x: Tache): { icone: NomDalIcone; libelle: string; urgente?: boolean } {
  if (x.enRetard) return { icone: "Priority1", libelle: "Urgente", urgente: true };
  if (x.relance.palier === "J+14") return { icone: "Priority2", libelle: "Haute" };
  if (x.relance.palier === "J+7") return { icone: "Priority3", libelle: "Moyenne" };
  if (x.relance.palier === "J+3") return { icone: "Priority4", libelle: "Basse" };
  return { icone: "Priority0", libelle: "Sans priorité" };
}
const RANG_PRIORITE: Record<string, number> = { Priority1: 0, Priority2: 1, Priority3: 2, Priority4: 3, Priority0: 4 };
/* l'état de Linear : à faire = « Todo », faite = « Done », écartée = « Canceled » */
const etatDe = (x: Tache): { icone: NomDalIcone; libelle: string; classe: string } =>
  x.statut === "faite" ? { icone: "IssueStatusDone", libelle: "Faite", classe: "" } : x.statut === "ecartee" ? { icone: "StatusCanceled", libelle: "Écartée", classe: "" } : { icone: "IssueStatusTodo", libelle: "À faire", classe: "" };
/* la puce de nature, une étiquette de Linear (pastille de couleur + nom) : le motif de la relance */
const NATURE: Record<string, { libelle: string; couleur: string }> = {
  action_en_retard: { libelle: MOTIFS.action_en_retard, couleur: ROUGE },
  proposition_sans_reponse: { libelle: MOTIFS.proposition_sans_reponse, couleur: VIOLET },
  sans_action: { libelle: MOTIFS.sans_action, couleur: BLEU },
};
const natureDe = (x: Tache) => NATURE[x.relance.motif] ?? { libelle: x.relance.motif, couleur: BLEU };
/* l'icône du canal, dans le sprite de Linear */
const ICONE_CANAL: Record<string, NomDalIcone> = { whatsapp: "Chat", mail: "Email", telephone: "Phone", sur_place: "Flag" };

/* une relance de l'app → une tâche de la liste */
function tacheDe(r: Relance, fiche: any | null, jour: string): Tache {
  const nom = fiche?.nom || "Fiche introuvable";
  /* comme l'écran Relances : les jours de retard de l'action relancée */
  const retard = r.motif === "action_en_retard" && r.action_le ? -ecartJours(r.action_le, versDate(jour)) : 0;
  const statut = r.statut === "faite" ? "faite" : r.statut === "ecartee" ? "ecartee" : "a_valider";
  const quand = statut === "faite" && r.faite_le ? cleJour(new Date(r.faite_le)) : statut === "ecartee" && r.ecartee_le ? cleJour(new Date(r.ecartee_le)) : r.motif === "action_en_retard" && r.action_le ? r.action_le : r.jour;
  const dateLigne =
    statut === "faite"
      ? `Faite ${jourCourt(new Date(r.faite_le)).toLowerCase()}${r.faite_par ? ` par ${r.faite_par}` : ""}`
      : statut === "ecartee"
        ? `Écartée ${jourCourt(new Date(r.ecartee_le)).toLowerCase()}${r.ecartee_par ? ` par ${r.ecartee_par}` : ""}`
        : retard > 0
          ? `Action prévue ${jourCourt(r.action_le).toLowerCase()} · ${retard} j de retard`
          : `Préparée ${jourCourt(r.jour).toLowerCase()}`;
  return {
    cle: r.id,
    relance: r,
    fiche,
    statut,
    aFaire: statut === "a_valider",
    client: { id: r.client_id, nom },
    ref: r.palier || "",
    titre: nom,
    quand,
    enRetard: statut === "a_valider" && retard > 0,
    retard,
    qui: r.pour || null,
    dateLigne,
  };
}

/* l'adresse de la page, l'ancre de l'app (#/relances?…) : les paramètres se lisent comme ceux de Next */
function useParams() {
  useRoute();
  return new URLSearchParams(location.hash.split("?")[1] || "");
}
/* routeur.replace : la même ancre sans nouvelle entrée d'historique (src/lib/route.js écoute hashchange) */
function remplacer(href: string) {
  history.replaceState(history.state, "", versAncre(href));
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

/* un menu de la carte (briques de ./dal.css) sous un rond quelconque */
type OptionMi = { cle: string; libelle: string; icone: NomDalIcone; coche?: boolean; href: string };
function MenuMi({ libelle, icone, options }: { libelle: string; icone: NomDalIcone; options: OptionMi[] }) {
  const [ouvert, setOuvert] = useState(false);
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: MouseEvent) => {
      if (!boite.current?.contains(e.target as Node)) setOuvert(false);
    };
    const echap = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOuvert(false);
      }
    };
    document.addEventListener("mousedown", dehors);
    document.addEventListener("keydown", echap);
    return () => {
      document.removeEventListener("mousedown", dehors);
      document.removeEventListener("keydown", echap);
    };
  }, [ouvert]);
  return (
    <div ref={boite} className="dal-mi-menu-boite">
      <button type="button" className="dal-rond dal-rond--plein" aria-label={libelle} title={libelle} aria-haspopup="menu" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)}>
        <DalIcone nom={icone} />
      </button>
      {ouvert ? (
        <div className="dal-menu" role="menu" aria-label={libelle} style={{ top: 32, right: 0, minWidth: 220 }}>
          {options.map((o) => (
            <Link key={o.cle} href={o.href} role="menuitemradio" aria-checked={!!o.coche} className="dal-menu-option" onClick={() => setOuvert(false)}>
              <DalIcone nom={o.icone} />
              <span className="dal-mi-menu-libelle">{o.libelle}</span>
              {o.coche ? <span className="dal-mi-menu-coche">✓</span> : null}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* ——— la carte d'une relance, au milieu de l'écran (CarteTache d'AFaire.tsx) : ce qu'il faut faire, le
   message prêt, les repères, puis les gestes de l'écran Relances de l'app (GestePrincipal, Fait, Écarter) ——— */
function CarteRelance({
  tache: x,
  nav,
  occupe,
  faire,
  fermer,
}: {
  tache: Tache;
  nav: NavCarte | null;
  occupe: boolean;
  faire: (ecrire: () => Promise<unknown>, reussite: string, suivante: boolean) => void;
  fermer: () => void;
}) {
  const depot: any = useDepot();
  const google: any = useGoogle();
  const wa: any = useWhatsApp();
  const r = x.relance;
  const fiche = x.fiche;
  const et = etatDe(x);
  const copie = async (pourquoi: string) => {
    await copier(r.texte || "");
    dire(`${pourquoi} Le texte est copié : collez-le où vous voulez l'envoyer.`);
  };
  /* le geste principal, celui de l'écran Relances (GestePrincipal) : ouvrir le message prêt, appeler, ou ouvrir la fiche */
  const principal = (() => {
    if (r.geste === "message" && r.canal === "whatsapp") {
      const numero = numeroWhatsApp(fiche?.telephone);
      const ouvrir = async () => {
        if (!wa.disponible || !numero) return copie(!numero ? "La fiche n'a plus de numéro lisible." : "WhatsApp s'ouvre dans l'app Mac.");
        try {
          await ouvrirConversation(numero, r.texte || "");
          aller("whatsapp");
        } catch (e: any) {
          dire(e.message, { erreur: true });
        }
      };
      return (
        <button key="principal" type="button" className="v2-btn v2-btn--primaire" disabled={occupe} onClick={() => void ouvrir()}>
          Ouvrir dans WhatsApp
        </button>
      );
    }
    if (r.geste === "message" && r.canal === "mail") {
      const ecrire = () => {
        if (!fiche?.email) return void copie("La fiche n'a plus d'adresse e-mail.");
        if (!google.relie || !google.mail || !google.envoi) return void copie("L'envoi de mails depuis l'app n'est pas autorisé (page Mail).");
        aller(`mail?boite=recus&relance=${r.id}`);
      };
      return (
        <button key="principal" type="button" className="v2-btn v2-btn--primaire" disabled={occupe} onClick={ecrire}>
          Écrire le mail
        </button>
      );
    }
    if (r.geste === "appel" && fiche?.telephone) {
      return (
        <a key="principal" className="v2-btn v2-btn--primaire" href={`tel:${fiche.telephone.replace(/[^\d+]/g, "")}`}>
          Appeler · {fiche.telephone}
        </a>
      );
    }
    return null;
  })();
  const ouvrirFiche = (
    <button key="fiche" type="button" className={principal ? "v2-btn v2-btn--fantome" : "v2-btn v2-btn--primaire"} onClick={() => aller(`clients/${r.client_id}`)}>
      Ouvrir la fiche
    </button>
  );
  const gestes: React.ReactNode[] =
    x.statut === "a_valider"
      ? [
          principal,
          !principal ? ouvrirFiche : null,
          <button key="fait" type="button" className="v2-btn v2-btn--fantome" disabled={occupe} onClick={() => faire(() => depot.faireRelance(r.id), "Relance faite : notée dans le suivi de la fiche", true)}>
            Fait
          </button>,
          principal ? ouvrirFiche : null,
          <button key="ecarter" type="button" className="v2-btn v2-btn--fantome" disabled={occupe} onClick={() => faire(() => depot.ecarterRelance(r.id), "Relance écartée", true)}>
            Écarter
          </button>,
        ]
      : x.statut === "ecartee"
        ? [
            <button key="remettre" type="button" className="v2-btn v2-btn--primaire" disabled={occupe} onClick={() => faire(() => depot.ecarterRelance(r.id, false), "Relance remise à faire", false)}>
              Remettre à faire
            </button>,
            ouvrirFiche,
          ]
        : [ouvrirFiche];
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Relance : ${x.titre}`}
      sur={`RELANCE · ${natureDe(x).libelle}${r.palier ? ` · ${r.palier}` : ""}`}
      statut={
        <>
          <DalIcone nom={et.icone} taille={14} />
          {et.libelle}
        </>
      }
      nav={nav}
      titre={x.titre}
      echeance={{ texte: x.dateLigne, urgence: x.enRetard ? "retard" : undefined }}
      notes={x.statut === "faite" ? <Note teinte="gris">Relance faite : elle est notée dans le suivi de la fiche.</Note> : undefined}
      actions={
        <>
          {gestes}
          <button type="button" className="v2-btn v2-btn--fantome" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <div className="v2-det-bloc dal-mi-carte-aide">
        <span className="dal-mi-carte-titre">Pourquoi relancer</span>
        <p>{r.pourquoi}</p>
      </div>
      {r.texte ? (
        <div className="v2-det-bloc dal-mi-carte-aide eq-relance-message">
          <span className="dal-mi-carte-titre">{r.canal === "mail" ? "Le mail prêt" : "Le message prêt"}</span>
          {r.objet ? (
            <p>
              <strong>{r.objet}</strong>
            </p>
          ) : null}
          <p>{r.texte}</p>
        </div>
      ) : null}
      <dl className="v2-det-fiche">
        <dt>Client</dt>
        <dd>{x.client.nom}</dd>
        {x.qui ? (
          <>
            <dt>Pour</dt>
            <dd>{x.qui}</dd>
          </>
        ) : null}
        <dt>Geste</dt>
        <dd>{commentRelance(r)}</dd>
        {r.action ? (
          <>
            <dt>Action relancée</dt>
            <dd>{r.action_le ? `${r.action} · ${jourCourt(r.action_le)}` : r.action}</dd>
          </>
        ) : null}
        {r.suite ? (
          <>
            <dt>Ensuite</dt>
            <dd>{r.suite_le ? `${r.suite} · ${jourCourt(r.suite_le)}` : r.suite}</dd>
          </>
        ) : null}
        <dt>Priorité</dt>
        <dd>{prioriteDe(x).libelle}</dd>
      </dl>
    </CarteCentrale>
  );
}

const VUES: { cle: Vue; libelle: string }[] = [
  { cle: "a_faire", libelle: "À faire" },
  { cle: "tous", libelle: "Tous" },
];

type Groupe = { cle: string; libelle: string; dates?: string; icone?: NomDalIcone; taches: Tache[] };

export function RelancesEquipe() {
  const etat: any = useEtat();
  const depot: any = useDepot();
  /* la sélection (cases à cocher) et la barre d'actions groupées */
  const [choisies, setChoisies] = useState<Set<string>>(() => new Set());
  const [confirmerFaits, setConfirmerFaits] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreurFenetre, setErreurFenetre] = useState<string | null>(null);
  const [gesteEnCours, setGesteEnCours] = useState(false);
  const params = useParams();
  const jour = aujourdHui();
  const listeRef = useRef<HTMLDivElement>(null);
  const [replies, setReplies] = useState<Set<string>>(() => new Set());

  const vue: Vue = params.get("vue") === "tous" ? "tous" : "a_faire";
  const groupement: Groupement = params.get("tri") === "client" ? "client" : "semaine";
  const filtreClient = params.get("client");
  const cleParam = params.get("tache");
  const semaineFiltre = params.get("semaine");

  /* les relances de l'app : celles à faire du dernier jour préparé, et ce qui a été fait ou écarté aujourd'hui */
  const parId = new Map<string, any>((etat.clients || []).map((c: any) => [c.id, c]));
  const { jour: prepareLe, aFaire, faites, ecartees } = relancesAffichees(etat.relances || [], jour);
  const toutes: Tache[] = [...aFaire, ...faites, ...ecartees].map((r: Relance) => tacheDe(r, parId.get(r.client_id) || null, jour));
  const visibles = toutes
    .filter((x) => (vue === "tous" ? true : x.aFaire))
    .filter((x) => !filtreClient || x.client.id === filtreClient)
    .filter((x) => !semaineFiltre || lundiDe(x.quand) === semaineFiltre)
    .sort((a, b) => Number(b.aFaire) - Number(a.aFaire) || RANG_PRIORITE[prioriteDe(a).icone] - RANG_PRIORITE[prioriteDe(b).icone] || a.quand.localeCompare(b.quand) || a.titre.localeCompare(b.titre, "fr"));

  /* les groupes : en retard, puis les semaines (les cycles de Linear), ou un groupe par client */
  const groupes: Groupe[] = (() => {
    if (groupement === "client") {
      const parClient = new Map<string, Tache[]>();
      for (const x of visibles) parClient.set(x.client.id, [...(parClient.get(x.client.id) ?? []), x]);
      return [...parClient.values()].sort((a, b) => a[0].client.nom.localeCompare(b[0].client.nom, "fr")).map((ts) => ({ cle: ts[0].client.id, libelle: ts[0].client.nom, icone: "Briefcase" as NomDalIcone, taches: ts }));
    }
    const lundi = lundiDe(jour);
    const dimanche = decaler(lundi, 6);
    const dimancheSuivant = decaler(lundi, 13);
    const g: Groupe[] = [
      { cle: "retard", libelle: "En retard", taches: visibles.filter((x) => x.enRetard) },
      { cle: "semaine", libelle: "Cette semaine", dates: `${jourMois(lundi)} → ${jourMois(dimanche)}`, icone: "Cycle", taches: visibles.filter((x) => !x.enRetard && x.quand <= dimanche) },
      { cle: "suivante", libelle: "Semaine prochaine", dates: `${jourMois(decaler(lundi, 7))} → ${jourMois(dimancheSuivant)}`, icone: "Cycle", taches: visibles.filter((x) => !x.enRetard && x.quand > dimanche && x.quand <= dimancheSuivant) },
      { cle: "plus_tard", libelle: "Plus tard", icone: "Cycle", taches: visibles.filter((x) => !x.enRetard && x.quand > dimancheSuivant) },
    ];
    return g.filter((x) => x.taches.length);
  })();
  const ordre = groupes.flatMap((g) => (replies.has(g.cle) ? [] : g.taches));

  const ouverte = cleParam ? (toutes.find((x) => x.cle === cleParam) ?? null) : null;
  const rangOuverte = ouverte ? ordre.findIndex((o) => o.cle === ouverte.cle) : -1;

  const adresse = useCallback(
    (modifier: (p: URLSearchParams) => void) => {
      const p = new URLSearchParams(params.toString());
      modifier(p);
      const qs = p.toString();
      return qs ? `${CHEMIN}?${qs}` : CHEMIN;
    },
    [params],
  );
  const lienTache = useCallback(
    (cle: string | null) =>
      adresse((p) => {
        if (cle) p.set("tache", cle);
        else p.delete("tache");
      }),
    [adresse],
  );
  const lienVue = (v: Vue) => adresse((p) => (v === "a_faire" ? p.delete("vue") : p.set("vue", v)));
  const lienGroupement = (g: Groupement) => adresse((p) => (g === "semaine" ? p.delete("tri") : p.set("tri", g)));
  const lienClient = (c: string | null) => adresse((p) => (c ? p.set("client", c) : p.delete("client")));
  const lienSemaine = (l: string | null) => adresse((p) => (l ? p.set("semaine", l) : p.delete("semaine")));

  /* ——— la sélection : cases à cocher, puis la barre d'actions groupées ——— */
  const selection = ordre.filter((x) => choisies.has(x.cle));
  const basculerChoix = (cle: string) =>
    setChoisies((c) => {
      const n = new Set(c);
      if (n.has(cle)) n.delete(cle);
      else n.add(cle);
      return n;
    });
  const faitsPossibles = selection.filter((x) => x.aFaire);
  /* Noter faites : « Fait » de l'écran Relances, relance par relance (le suivi de chaque fiche, depot.faireRelance) */
  const noterFaits = async () => {
    if (envoi) return;
    setEnvoi(true);
    setErreurFenetre(null);
    let n = 0;
    try {
      for (const x of faitsPossibles) {
        await depot.faireRelance(x.cle);
        n += 1;
      }
      setConfirmerFaits(false);
      setChoisies(new Set());
      dire(n > 1 ? `${n} relances faites : notées dans le suivi des fiches` : "Relance faite : notée dans le suivi de la fiche");
    } catch (e: any) {
      setErreurFenetre(`${n ? `${n} notée${n > 1 ? "s" : ""}, puis : ` : ""}${e?.message ?? String(e)}`);
    } finally {
      setEnvoi(false);
    }
  };
  const copierSelection = async () => {
    await copier(selection.map((x) => [x.titre, commentRelance(x.relance), x.relance.pourquoi, x.relance.texte].filter(Boolean).join(" — ")).join("\n"));
    dire(selection.length > 1 ? `${selection.length} relances copiées` : "Relance copiée");
  };
  /* un geste de la carte : enregistré par l'app (tenter), puis la relance suivante s'ouvre */
  const faire = async (ecrire: () => Promise<unknown>, reussite: string, suivante: boolean) => {
    if (!ouverte || gesteEnCours) return;
    const apres = suivante ? (ordre[rangOuverte + 1] ?? null) : ouverte;
    setGesteEnCours(true);
    const ok = await tenter(ecrire, reussite);
    setGesteEnCours(false);
    if (ok && suivante) remplacer(lienTache(apres?.cle ?? null));
  };

  /* le clavier de Linear : ↑ ↓ passent d'une tâche à l'autre (la carte suit), Échap ferme */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey) return;
      const c = e.target as HTMLElement | null;
      if (c && (c.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(c.tagName))) return;
      if (document.querySelector(".dal-mi .dal-menu")) return;
      if (e.metaKey || e.ctrlKey) return;
      if (e.key === "Escape" && choisies.size) {
        e.preventDefault();
        setChoisies(new Set());
      } else if (e.key === "Escape" && cleParam) {
        e.preventDefault();
        remplacer(lienTache(null));
      } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && ordre.length) {
        e.preventDefault();
        const i = ouverte ? ordre.findIndex((x) => x.cle === ouverte.cle) : -1;
        const j = e.key === "ArrowDown" ? (i < 0 ? 0 : Math.min(ordre.length - 1, i + 1)) : i < 0 ? ordre.length - 1 : Math.max(0, i - 1);
        remplacer(lienTache(ordre[j].cle));
      }
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, [cleParam, ouverte, ordre, lienTache, choisies.size]);
  useEffect(() => {
    listeRef.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" });
  }, [ouverte?.cle]);

  const clientsAvecTaches = [...new Map(toutes.map((x) => [x.client.id, x.client])).values()].sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  const bilan = [faites.length && `${faites.length} faite${faites.length > 1 ? "s" : ""}`, ecartees.length && `${ecartees.length} écartée${ecartees.length > 1 ? "s" : ""}`].filter(Boolean).join(" · ");

  return (
    <DalCarte className="dal-mi-page">
      <h1 className="v2-sr">Relances</h1>
      <header className="dal-tete">
        <div className="dal-ligne1">
          <h2 className="dal-mi-titre">Relances</h2>
          <span className="dal-pousse" />
        </div>
        <div className="dal-ligne2">
          <nav className="dal-mi-onglets" aria-label="Vues">
            {VUES.map((v) => (
              <Link key={v.cle} href={lienVue(v.cle)} className="dal-onglet" aria-current={v.cle === vue ? "page" : undefined}>
                {v.libelle}
              </Link>
            ))}
          </nav>
          <span className="dal-pousse" />
          <div className="dal-mi-ronds">
            <MenuMi
              libelle="Filtrer"
              icone="Filtre"
              options={[
                { cle: "tous", libelle: "Tous les clients", icone: "Briefcase", coche: !filtreClient, href: lienClient(null) },
                ...clientsAvecTaches.map((c) => ({ cle: c.id, libelle: c.nom, icone: "Briefcase" as NomDalIcone, coche: filtreClient === c.id, href: lienClient(c.id) })),
              ]}
            />
            <MenuMi
              libelle="Options d'affichage"
              icone="Affichage"
              options={[
                { cle: "semaine", libelle: "Grouper par semaine", icone: "Cycle", coche: groupement === "semaine", href: lienGroupement("semaine") },
                { cle: "client", libelle: "Grouper par client", icone: "Briefcase", coche: groupement === "client", href: lienGroupement("client") },
              ]}
            />
          </div>
        </div>
      </header>

      <p className="dal-mi-intro">
        Les relances que Claude prépare chaque matin. Rien ne part tout seul : le message s&apos;ouvre dans WhatsApp ou dans Mail, vous l&apos;envoyez vous-même, puis vous notez « Fait ». Cliquez une relance : sa carte s&apos;ouvre au milieu de l&apos;écran, et le geste se fait dedans.
        {aFaire.length > 0 && prepareLe && prepareLe !== jour ? ` Préparées le ${jourCourt(prepareLe).toLowerCase()}.` : ""}
        {bilan ? ` Aujourd'hui : ${bilan}.` : ""}
      </p>
      <div className="dal-mi">
        <div className="dal-mi-liste" ref={listeRef}>
          {groupes.length ? (
            groupes.map((g) => {
              const replie = replies.has(g.cle);
              return (
                <section key={g.cle} className="dal-mi-groupe" aria-label={`${g.libelle}, ${g.taches.length}`}>
                  <div className="dal-mi-groupe-tete">
                    <button
                      type="button"
                      className="dal-mi-replier"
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
                    {g.icone ? <DalIcone nom={g.icone} className="dal-mi-groupe-icone" /> : null}
                    <span className="dal-mi-groupe-nom">{g.libelle}</span>
                    <span className="dal-mi-groupe-compte">{g.taches.length}</span>
                    {g.dates ? <span className="dal-mi-groupe-dates">{g.dates}</span> : null}
                    <span className="dal-pousse" />
                  </div>
                  {replie
                    ? null
                    : g.taches.map((x) => {
                        const pr = prioriteDe(x);
                        const et = etatDe(x);
                        const nat = natureDe(x);
                        return (
                          <div key={x.cle} className="dal-mi-ligne" data-courant={ouverte?.cle === x.cle ? "" : undefined} data-choisie={choisies.has(x.cle) ? "" : undefined}>
                            <Link href={lienTache(x.cle)} className="dal-mi-lien" aria-current={ouverte?.cle === x.cle ? "true" : undefined} aria-label={x.titre} />
                            <button type="button" role="checkbox" className="dal-mi-case" aria-checked={choisies.has(x.cle)} aria-label={`Choisir : ${x.titre}`} onClick={() => basculerChoix(x.cle)}>
                              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                <path d="M13.53 3.97a.75.75 0 0 1 0 1.06l-7 7a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06L6 10.44l6.47-6.47a.75.75 0 0 1 1.06 0" />
                              </svg>
                            </button>
                            <span className="dal-mi-prio" title={pr.libelle} data-urgente={pr.urgente ? "" : undefined}>
                              <DalIcone nom={pr.icone} />
                            </span>
                            <span className="dal-mi-id" title={x.ref ? `Palier ${x.ref}` : undefined}>
                              {x.ref}
                            </span>
                            <span className={`dal-mi-etat ${et.classe}`} title={et.libelle}>
                              <DalIcone nom={et.icone} taille={14} />
                            </span>
                            <span className="dal-mi-titre-cellule">
                              <span className="dal-mi-nom">{x.titre}</span>
                              <span className="dal-mi-puces">
                                {x.qui ? (
                                  <span className="dal-mi-puce" title={`La personne qui fait la relance : ${x.qui}`}>
                                    <DalIcone nom="Users" taille={14} />
                                    {`pour ${x.qui}`}
                                  </span>
                                ) : null}
                                <span className="dal-mi-puce">
                                  <span className="dal-mi-pastille" aria-hidden="true">
                                    <span style={{ background: nat.couleur }} />
                                  </span>
                                  {nat.libelle}
                                </span>
                                <span className="dal-mi-puce">
                                  <DalIcone nom={ICONE_CANAL[x.relance.canal] ?? "Chat"} taille={14} />
                                  {commentRelance(x.relance)}
                                </span>
                                <Link
                                  href={lienSemaine(semaineFiltre === lundiDe(x.quand) ? null : lundiDe(x.quand))}
                                  className="dal-mi-puce dal-mi-puce--lien"
                                  title={semaineFiltre === lundiDe(x.quand) ? "Retirer le filtre de semaine" : `Ne montrer que la semaine du ${jourMois(lundiDe(x.quand))}`}
                                  aria-pressed={semaineFiltre === lundiDe(x.quand)}
                                >
                                  <DalIcone nom="Cycle" taille={14} />
                                  {`S${numeroSemaine(x.quand)}`}
                                </Link>
                                {x.enRetard ? (
                                  <span className="dal-mi-puce dal-mi-puce--retard" title={`Action prévue le ${jourMois(x.quand)} : ${x.retard} j de retard`}>
                                    <DalIcone nom="CrossedOutCalendar" taille={14} className="dal-mi-retard" />
                                    {jourMois(x.quand)}
                                  </span>
                                ) : null}
                              </span>
                            </span>
                            <span className="dal-mi-date">{jourMois(x.quand)}</span>
                          </div>
                        );
                      })}
                </section>
              );
            })
          ) : (
            <div className="dal-mi-vide">
              {vue === "a_faire" && bilan ? (
                <>
                  <strong>Rien à faire</strong>
                  <span>Toutes les relances du jour sont traitées.</span>
                </>
              ) : (
                <>
                  <strong>Rien à faire</strong>
                  <span>Aucune relance préparée aujourd&apos;hui. Claude les prépare chaque matin ; elles s&apos;affichent ici.</span>
                </>
              )}
            </div>
          )}
        </div>

        {selection.length ? (
          <div className="dal-mi-barre" role="toolbar" aria-label="Actions sur la sélection">
            <span className="dal-mi-barre-compte">
              {selection.length} choisie{selection.length > 1 ? "s" : ""}
            </span>
            <button type="button" className="dal-mi-barre-bouton" onClick={() => setChoisies(new Set(ordre.map((x) => x.cle)))}>
              Tout choisir
            </button>
            <span className="dal-mi-barre-sep" />
            {faitsPossibles.length ? (
              <button
                type="button"
                className="dal-mi-barre-bouton"
                onClick={() => {
                  setErreurFenetre(null);
                  setConfirmerFaits(true);
                }}
              >
                <DalIcone nom="IssueStatusDone" taille={14} />
                Noter faite{faitsPossibles.length > 1 ? "s" : ""} ({faitsPossibles.length})
              </button>
            ) : null}
            <button type="button" className="dal-mi-barre-bouton" onClick={() => void copierSelection()}>
              <DalIcone nom="Page" taille={14} />
              Copier
            </button>
            <button type="button" className="dal-rond" aria-label="Tout désélectionner (Échap)" title="Tout désélectionner (Échap)" onClick={() => setChoisies(new Set())}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4.03 3.97a.75.75 0 0 0-1.06 1.06L6.94 8l-3.97 3.97a.75.75 0 1 0 1.06 1.06L8 9.06l3.97 3.97a.75.75 0 1 0 1.06-1.06L9.06 8l3.97-3.97a.75.75 0 0 0-1.06-1.06L8 6.94z" />
              </svg>
            </button>
          </div>
        ) : null}
      </div>
      {ouverte ? (
        <CarteRelance
          key={ouverte.cle}
          tache={ouverte}
          nav={
            rangOuverte < 0
              ? null
              : {
                  position: rangOuverte + 1,
                  total: ordre.length,
                  precedente: rangOuverte > 0 ? () => remplacer(lienTache(ordre[rangOuverte - 1].cle)) : undefined,
                  suivante: rangOuverte < ordre.length - 1 ? () => remplacer(lienTache(ordre[rangOuverte + 1].cle)) : undefined,
                }
          }
          occupe={gesteEnCours}
          faire={(ecrire, reussite, suivante) => void faire(ecrire, reussite, suivante)}
          fermer={() => remplacer(lienTache(null))}
        />
      ) : null}
      {/* Noter faites : la confirmation, relance par relance */}
      <ModalOverlay isOpen={confirmerFaits} onOpenChange={(o) => !o && !envoi && setConfirmerFaits(false)} isDismissable={!envoi} className="v2-jetons v2-voile">
        <Modal className="v2-modale">
          <Dialog className="v2-modale-dialogue">
            <div className="v2-modale-corps">
              <Heading slot="title">
                Noter {faitsPossibles.length} relance{faitsPossibles.length > 1 ? "s" : ""} faite{faitsPossibles.length > 1 ? "s" : ""} ?
              </Heading>
              <p>Chaque relance entre dans le suivi de sa fiche, comme avec « Fait ». Rien n&apos;est envoyé d&apos;ici : notez-les faites une fois les messages partis.</p>
              <ul className="dal-mi-liste-confirmer">
                {faitsPossibles.map((x) => (
                  <li key={x.cle}>
                    {x.titre} — {commentRelance(x.relance)}
                  </li>
                ))}
              </ul>
              {erreurFenetre ? (
                <Note teinte="rouge" role="alert">
                  <strong>Refusé par la base.</strong> {erreurFenetre}
                </Note>
              ) : null}
            </div>
            <div className="v2-modale-pied">
              <Button className="v2-btn v2-btn--petit" slot="close" isDisabled={envoi}>
                Annuler
              </Button>
              <button type="button" className="v2-btn v2-btn--petit v2-btn--primaire" disabled={envoi} onClick={() => void noterFaits()}>
                {envoi ? "Enregistrement…" : "Noter faites"}
              </button>
            </div>
          </Dialog>
        </Modal>
      </ModalOverlay>
    </DalCarte>
  );
}
