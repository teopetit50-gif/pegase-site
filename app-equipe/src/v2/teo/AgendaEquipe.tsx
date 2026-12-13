/* ══════════════════════════════════════════════════════════════════════
   L'agenda de l'app sur l'Agenda de Mon espace (05/12/2026).

   Règle de Teo : « tu ne dois jamais inventer une page, tu dois
   automatiquement récupérer une page déjà existante du dashboard espace 2 ».
   La page reprend donc l'Agenda de Mon espace d'espace2
   (components/espace2/teo/Agenda.tsx sur origin/main de pegase-site),
   lui-même la copie 1:1 des Équipes de DALIRO (« Bookings » de Cal.com,
   ../daliro/Equipes.tsx) déjà posée sur des rendez-vous : son DOM, ses
   classes, sa feuille (../daliro/dal-bookings.css, préfixe dal-bk-, police
   Cal Sans) et la note de ./teo.css. Seules les données changent :
     une réservation      → un rendez-vous de l'app (etat.rdv : « Mon
                            agenda » ou « Toute l'équipe », comme l'écran
                            Agenda) et, quand Google est relié, les
                            événements de Google Agenda qui n'y sont pas
                            déjà (src/google/agenda.js, lecture seule)
     À venir · Passés · Annulés, et Plusieurs jours (les journées entières
                            de Google sur plusieurs jours)
     Filtrer              → le genre (rendez-vous, appel ou visio, rappel,
                            Google Agenda) et le client (?genre=, ?client=)
     liste / calendrier   → ?vue=calendrier : jour, semaine, mois
     détail (?rdv=)       → le panneau flottant ; « Modifier le rendez-vous »
                            ouvre la fenêtre de l'app (ui.ouvrirRdv), comme
                            un clic dans l'ancien agenda ; un clic dans une
                            case vide de la semaine en crée un à cette heure
     « Agenda affiché »   → Mon agenda · Toute l'équipe, relire ou relier
                            Google Agenda, nouveau rendez-vous
   Retirés faute de données dans l'app : l'onglet « Non confirmés » (pas
   d'événement provisoire ni de réponse d'invité), « Écrire aux invités »
   (Google ne donne ici que leur nom), la réponse de chaque invité.
   ══════════════════════════════════════════════════════════════════════ */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link, { naviguer } from "../lien";
import { Bell, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, ChevronsUpDown, Copy, Ellipsis, ExternalLink, FileText, Info, Link2, ListFilter, Mail, MapPin, Menu, Mic, Pencil, Play, Plus, Search, Tag, UserPlus, Video, X } from "lucide-react";
import { useEtat, estDansMonAgenda } from "../../donnees/depot.js";
import { useRoute } from "../../lib/route.js";
import { ajouterJours, cleJour, finRdv, heure, jourCourt } from "../../lib/dates.js";
import { TYPES_RDV } from "../../lib/libelles.js";
import { copier, dire, tenter, useInterface } from "../../coquille/Communs.jsx";
import { assurer, relire, useAgendaGoogle } from "../../google/agenda.js";
import { relier, useGoogle } from "../../google/lien.js";
import { aujourdhuiIso, heureLocale, initiales, jourLocal } from "./navigateur";
import { ETATS_FICHE, suiviDesRdv } from "../../lib/agenda.js";
import PlanningEquipe, { useMaintenant, type RdvPlanning } from "../daliro/PlanningEquipe";
import { relancesAffichees } from "../../lib/relances.js";
import "../daliro/dal-bookings.css";
import "./teo.css";

const BASE = "";

/* Les lignes de la base (client, rendez-vous), les événements de Google Agenda et ce que la coquille prête aux écrans
   arrivent de src/donnees, de src/google et de src/coquille, écrits en JavaScript : rien n'y décrit leurs champs. Ces
   types nomment ceux que l'Agenda lit, pas plus. */
type LigneClient = { id: string; nom: string };
type LigneRdv = {
  id: string; titre: string; debut: string; type?: string | null; client_id?: string | null; lieu?: string | null; notes?: string | null;
  lien_visio?: string | null; annule_le?: string | null; supprime_le?: string | null; fait?: boolean | null; associe?: string | null; avec_teo?: boolean | null;
};
type EvenementGoogle = {
  id: string; titre: string; debut: string; fin: string; journee?: boolean | null; lieu?: string | null; notes?: string | null; lien_visio?: string | null;
  invites?: string[] | null; lien_google?: string | null; organisateur?: string | null;
};
type Interface = { ouvrirRdv: (rdv: LigneRdv | EvenementGoogle) => void; nouveauRdv: (brouillon: { client_id?: string }) => void };

/* le rendez-vous de Mon espace (lib/teo/types.ts), plus ce que l'app y ajoute : son genre, son client, « fait »,
   qui le porte, et la ligne d'origine (pour la fenêtre de l'app) */
type InviteRdv = { email: string; nom: string | null; reponse: "oui" | "non" | "peut-etre" | "attente" | null };
type RendezVous = {
  id: string;
  titre: string;
  debut: string;
  fin: string;
  journee: boolean;
  lieu: string | null;
  description: string | null;
  visio: string | null;
  invites: InviteRdv[];
  statut: "confirme" | "provisoire" | "annule";
  lien: string | null;
  agenda: string;
  origine: "app" | "google";
  genre: Genre;
  client: { id: string; nom: string } | null;
  fait: boolean;
  qui: string | null;
  source: LigneRdv | EvenementGoogle;
  /* ce que l'app sait du rendez-vous avant, pendant et après (src/lib/agenda.js) ; null pour Google et sans client */
  suivi: Suivi | null;
};
type Suivi = ReturnType<typeof suiviDesRdv> extends Map<string, infer S> ? S : never;

type Onglet = "planning" | "a-venir" | "a-preparer" | "a-boucler" | "non-confirmes" | "plusieurs-jours" | "passes" | "annules";
type Genre = "rdv" | "call" | "recontact" | "google";
type Filtre = { genre: Genre | null; client: string | null };
const ONGLETS: { cle: Onglet; libelle: string }[] = [
  /* Teo, 07/12/2026 : « je veux que ce soit comme celui que t'avais, le planning de toute la semaine avec les jours » :
     la vue calendrier de la page (jour, semaine, mois) devient la vue d'office ; les autres onglets sont des listes */
  { cle: "planning", libelle: "Planning" },
  { cle: "a-venir", libelle: "À venir" },
  /* l'avant et l'après des rendez-vous (07/12/2026) : la fiche à préparer, le compte rendu et le mail à boucler */
  { cle: "a-preparer", libelle: "À préparer" },
  { cle: "a-boucler", libelle: "À boucler" },
  { cle: "plusieurs-jours", libelle: "Plusieurs jours" },
  { cle: "passes", libelle: "Passés" },
  { cle: "annules", libelle: "Annulés" },
];
const VIDES: Record<Onglet, [string, string]> = {
  planning: ["Aucun rendez-vous", "Aucun rendez-vous cette semaine."],
  "a-venir": ["Aucun rendez-vous à venir", "Vous n'avez aucun rendez-vous à venir. Dès qu'un rendez-vous est posé dans l'agenda, il s'affiche ici."],
  "a-preparer": ["Aucune fiche à préparer", "Les rendez-vous des sept prochains jours ont tous leur fiche. Un R1, une R2, un lancement ou une restitution sans fiche préparée s'affiche ici."],
  "a-boucler": ["Rien à boucler", "Chaque rendez-vous de vente des quinze derniers jours a son compte rendu écrit, relu et son mail de suivi parti."],
  "non-confirmes": ["Aucun rendez-vous non confirmé", "Vous n'avez aucun rendez-vous non confirmé. Les rendez-vous provisoires, ou dont un invité n'a pas répondu, s'afficheront ici."],
  "plusieurs-jours": ["Aucun rendez-vous sur plusieurs jours", "Vous n'avez aucun rendez-vous sur plusieurs jours. Dès qu'une journée entière dure plus d'un jour, elle s'affiche ici."],
  passes: ["Aucun rendez-vous passé", "Vous n'avez aucun rendez-vous passé. Vos rendez-vous passés s'afficheront ici."],
  annules: ["Aucun rendez-vous annulé", "Vous n'avez aucun rendez-vous annulé. Vos rendez-vous annulés s'afficheront ici."],
};
const GENRES: { cle: Genre; libelle: string }[] = [
  { cle: "rdv", libelle: TYPES_RDV.rdv.nom },
  { cle: "call", libelle: TYPES_RDV.call.nom },
  { cle: "recontact", libelle: TYPES_RDV.recontact.nom },
  { cle: "google", libelle: "Google Agenda" },
];
const genreDe = (r: RendezVous): Genre => r.genre;
const libGenre = (g: Genre) => GENRES.find((x) => x.cle === g)?.libelle ?? "Autres";

const JOUR = 86_400_000;
const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const JOURS_COURTS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const num = (iso: string) => {
  const [a, m, j] = iso.slice(0, 10).split("-").map(Number);
  return Math.floor(Date.UTC(a, (m || 1) - 1, j || 1) / JOUR);
};
const iso = (n: number) => new Date(n * JOUR).toISOString().slice(0, 10);
const plusJours = (jour: string, n: number) => iso(num(jour) + n);
const rangJour = (jour: string) => (num(jour) + 3) % 7;
const lundiDe = (jour: string) => iso(num(jour) - rangJour(jour));
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const morceaux = (jour: string) => {
  const [a, m, j] = jour.split("-").map(Number);
  return { a, j, m: m - 1, r: rangJour(jour) };
};
function jours(debut: string, fin: string): string {
  const a = morceaux(debut);
  const b = morceaux(fin);
  if (debut === fin) return `${JOURS_COURTS[a.r]} ${a.j} ${MOIS_COURTS[a.m]}`;
  if (a.m === b.m) return `${JOURS_COURTS[a.r]} ${a.j} - ${JOURS_COURTS[b.r]} ${b.j} ${MOIS_COURTS[b.m]}`;
  return `${JOURS_COURTS[a.r]} ${a.j} ${MOIS_COURTS[a.m]} - ${JOURS_COURTS[b.r]} ${b.j} ${MOIS_COURTS[b.m]}`;
}
const dateLongue = (jour: string) => {
  const a = morceaux(jour);
  return `${a.j} ${MOIS[a.m]} ${a.a}`;
};
const dateEntiere = (jour: string) => {
  const a = morceaux(jour);
  return `${JOURS[a.r].charAt(0).toUpperCase()}${JOURS[a.r].slice(1)} ${a.j} ${MOIS[a.m]} ${a.a}`;
};
function plage(r: RendezVous): string {
  if (r.journee) return "Toute la journée";
  const hd = heureLocale(r.debut);
  const hf = heureLocale(r.fin);
  if (hf <= "13:00") return `Matin, ${hd} - ${hf}`;
  if (hd >= "12:00") return `Après-midi, ${hd} - ${hf}`;
  return `${hd} - ${hf}`;
}
const debutDe = (r: RendezVous) => jourLocal(r.debut);
const finDe = (r: RendezVous) => jourLocal(r.fin);
const nonConfirme = (r: RendezVous) => r.statut === "provisoire" || r.invites.some((i) => i.reponse === "attente" || i.reponse === "peut-etre");
const PASTILLE: Record<string, { texte: string; teinte: "vert" | "ambre" | "rouge" | "gris" }> = {
  confirme: { texte: "Confirmé", teinte: "vert" },
  provisoire: { texte: "Provisoire", teinte: "ambre" },
  attente: { texte: "Sans réponse", teinte: "ambre" },
  annule: { texte: "Annulé", teinte: "rouge" },
};
const pastilleDe = (r: RendezVous) => (r.statut === "annule" ? PASTILLE.annule : r.statut === "provisoire" ? PASTILLE.provisoire : r.invites.some((i) => i.reponse === "attente" || i.reponse === "peut-etre") ? PASTILLE.attente : PASTILLE.confirme);
const REPONSE: Record<NonNullable<RendezVous["invites"][number]["reponse"]>, string> = { oui: "a accepté", non: "a décliné", "peut-etre": "peut-être", attente: "n'a pas répondu" };
const nomInvite = (i: RendezVous["invites"][number]) => i.nom ?? i.email;

/* ——— en clair, et en .ics ——— */
const enClair = (r: RendezVous) => `- ${jours(debutDe(r), finDe(r))}, ${plage(r).toLowerCase()} : ${r.titre}${r.lieu ? ` (${r.lieu})` : ""}${r.visio ? ` · ${r.visio}` : ""}`;
function ics(lignes: RendezVous[]): string {
  const echap = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const d = (j: string) => j.replace(/-/g, "");
  const t = (x: string) => new Date(x).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const ev = lignes.map((r) =>
    [
      "BEGIN:VEVENT",
      `UID:${r.id}@omega-teo`,
      `DTSTAMP:${t(new Date().toISOString())}`,
      ...(r.journee ? [`DTSTART;VALUE=DATE:${d(r.debut)}`, `DTEND;VALUE=DATE:${d(plusJours(r.fin, 1))}`] : [`DTSTART:${t(r.debut)}`, `DTEND:${t(r.fin)}`]),
      `SUMMARY:${echap(r.titre)}`,
      ...(r.lieu ? [`LOCATION:${echap(r.lieu)}`] : []),
      ...(r.description || r.visio ? [`DESCRIPTION:${echap([r.description, r.visio].filter(Boolean).join("\n"))}`] : []),
      "END:VEVENT",
    ].join("\r\n"),
  );
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Omega//Mon espace//FR", ...ev, "END:VCALENDAR"].join("\r\n");
}
function telecharger(nom: string, texte: string) {
  const url = URL.createObjectURL(new Blob([texte], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = nom;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* le choix « Mon agenda » / « Toute l'équipe » tient quand on quitte l'agenda puis qu'on y revient (comme l'écran Agenda) */
const memoire = { equipe: false };
/* l'adresse de la page (« #/agenda?onglet=…&vue=… ») : src/lib/route.js ne garde que la vue et le jour de l'ancien agenda */
const lireParams = () => new URLSearchParams(location.hash.split("?")[1] ?? "");

export default function AgendaEquipe() {
  useRoute(); /* relit la page quand l'ancre change */
  const etat = useEtat();
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans (FournisseurInterface)
  const maintenant = useMaintenant();
  const lienGoogle = useGoogle();
  const google = useAgendaGoogle(etat.rdv);
  const params = lireParams();
  const chemin = "/agenda";
  const toast = (texte: string, teinte?: "vert" | "rouge") => dire(texte, { erreur: teinte === "rouge" });
  const du = useMemo(() => aujourdhuiIso(), []);
  const [equipe, setEquipeVue] = useState(memoire.equipe);
  const setEquipe = (oui: boolean) => {
    memoire.equipe = oui;
    setEquipeVue(oui);
  };
  const googleActif = !!(lienGoogle.relie && lienGoogle.agenda);
  const ongletParam = params.get("onglet");
  /* sans onglet, le planning ; l'ancienne adresse « ?vue=liste » garde la liste */
  const onglet: Onglet = ONGLETS.some((o) => o.cle === ongletParam) ? (ongletParam as Onglet) : params.get("vue") === "liste" ? "a-venir" : "planning";
  /* le planning montre toute l'équipe, une ligne par personne : le détail d'un rendez-vous s'ouvre quel qu'il soit */
  const voirTout = equipe || onglet === "planning";
  const parId = useMemo(() => new Map<string, LigneClient>(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  /* pour chaque rendez-vous avec un client : son étape, sa fiche, sa salle, sa transcription, son compte rendu, ses relances */
  const suivis = useMemo(() => suiviDesRdv(etat), [etat]);
  /* les rendez-vous de l'app (ceux de l'écran Agenda) puis, Google relié, les événements de Google Agenda qui n'y sont pas */
  const toutes = useMemo<RendezVous[]>(() => {
    const deLApp = etat.rdv
      .filter((r: LigneRdv) => !r.supprime_le && (voirTout || estDansMonAgenda(r, etat.membre)))
      .map((r: LigneRdv): RendezVous => {
        const client = r.client_id ? parId.get(r.client_id) : null;
        return {
          id: r.id,
          titre: r.titre,
          debut: new Date(r.debut).toISOString(),
          fin: finRdv(r).toISOString(),
          journee: false,
          lieu: r.lieu || null,
          description: r.notes || null,
          visio: r.lien_visio || null,
          invites: [],
          statut: r.annule_le ? "annule" : "confirme",
          lien: null,
          agenda: "Agenda de l'app",
          origine: "app",
          genre: r.type === "call" || r.type === "recontact" ? r.type : "rdv",
          client: client ? { id: client.id, nom: client.nom } : null,
          fait: !!r.fait,
          qui: r.associe || (r.avec_teo ? "Teo" : null),
          source: r,
          suivi: suivis.get(r.id) ?? null,
        };
      });
    const deGoogle = google.seuls.map((e: EvenementGoogle): RendezVous => {
      /* une journée entière : le premier et le dernier jour (Google donne le lendemain du dernier) */
      const debut = cleJour(new Date(e.debut));
      const dernier = cleJour(ajouterJours(new Date(e.fin), -1));
      return {
        id: e.id,
        titre: e.titre,
        debut: e.journee ? debut : e.debut,
        fin: e.journee ? (dernier > debut ? dernier : debut) : e.fin,
        journee: !!e.journee,
        lieu: e.lieu || null,
        description: e.notes || null,
        visio: e.lien_visio || null,
        invites: (e.invites || []).map((n: string) => ({ email: n, nom: null, reponse: null })),
        statut: "confirme",
        lien: e.lien_google || null,
        agenda: "Google Agenda",
        origine: "google",
        genre: "google",
        client: null,
        fait: false,
        qui: e.organisateur || "Vous",
        source: e,
        suivi: null,
      };
    });
    return [...deLApp, ...deGoogle];
  }, [etat.rdv, etat.membre, voirTout, parId, google.seuls, suivis]);

  const lien = (modif: Record<string, string | null>) => {
    const p = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(modif)) {
      if (v === null) p.delete(k);
      else p.set(k, v);
    }
    const s = p.toString();
    return `${chemin}${s ? `?${s}` : ""}`;
  };
  const aller = (modif: Record<string, string | null>) => naviguer(lien(modif));
  const genreParam = params.get("genre");
  const filtre: Filtre = { genre: GENRES.some((g) => g.cle === genreParam) ? (genreParam as Genre) : null, client: params.get("client") };
  const filtreActif = !!(filtre.genre || filtre.client);
  const vue = onglet === "planning" ? "calendrier" : "liste";

  /* Google : un mois en arrière et quatre en avant (src/google/agenda.js), et les semaines feuilletées du calendrier */
  useEffect(() => {
    if (googleActif) void assurer();
  }, [googleActif]);
  /* le planning de l'équipe (Équipe › Planning) en vue d'office : un clic sur un rendez-vous ouvre son détail ici,
     sa troisième ligne dit son étape et où il en est */
  const ouvrirSource = useCallback((r: RdvPlanning) => {
    const p = lireParams();
    p.set("rdv", r.id);
    naviguer(`/agenda?${p.toString()}`);
  }, []);
  const marqueSource = useCallback((r: RdvPlanning) => (r.annule_le ? null : marqueSuivi(suivis.get(r.id) ?? null)), [suivis]);

  const clients = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of toutes) if (r.client && !m.has(r.client.id)) m.set(r.client.id, r.client.nom);
    return [...m.entries()].map(([id, nom]) => ({ id, nom })).sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  }, [toutes]);
  const garde = (r: RendezVous) => (!filtre.genre || genreDe(r) === filtre.genre) && (!filtre.client || r.client?.id === filtre.client);
  const filtrees = toutes.filter(garde);
  const parDate = (a: RendezVous, b: RendezVous) => a.debut.localeCompare(b.debut) || a.titre.localeCompare(b.titre, "fr");
  const dansOnglet = (o: Onglet) =>
    filtrees
      .filter((r) => {
        if (o === "annules") return r.statut === "annule";
        if (r.statut === "annule") return false;
        if (o === "a-preparer") return !!r.suivi?.aPreparer;
        if (o === "a-boucler") return !!r.suivi?.aBoucler;
        if (o === "passes") return finDe(r) < du || (!r.journee && Date.parse(r.fin) < Date.now() && finDe(r) <= du);
        if (finDe(r) < du) return false;
        if (o === "non-confirmes") return nonConfirme(r);
        if (o === "plusieurs-jours") return debutDe(r) < finDe(r);
        return true;
      })
      .sort((a, b) =>
        o === "a-boucler" ? (a.suivi?.echeance?.getTime() ?? 0) - (b.suivi?.echeance?.getTime() ?? 0) || parDate(a, b) : o === "passes" || o === "annules" ? -parDate(a, b) : parDate(a, b),
      );
  const lignes = dansOnglet(onglet === "planning" ? "a-venir" : onglet);
  const nbNonConfirmes = toutes.filter((r) => r.statut !== "annule" && nonConfirme(r) && finDe(r) >= du).length;
  const ouverte = toutes.find((r) => params.get("rdv") === r.id) ?? null;
  const ouvrir = (r: RendezVous | null) => aller({ rdv: r?.id ?? null });

  const [choisis, setChoisis] = useState<string[]>([]);
  const vusChoisis = lignes.filter((r) => choisis.includes(r.id));

  const copierLignes = async (ls: RendezVous[], titre: string) => {
    await copier([titre, ...ls.map(enClair)].join("\n"));
    toast(`${pluriel(ls.length, "ligne")} copiée${ls.length > 1 ? "s" : ""}.`, "vert");
  };
  const agenda = (ls: RendezVous[], nom: string) => {
    telecharger(`${nom}.ics`, ics(ls));
    toast(`${pluriel(ls.length, "rendez-vous")} au format agenda (.ics).`, "vert");
  };
  const nomFiltre = (f: Filtre) => [f.genre ? libGenre(f.genre) : null, f.client ? (clients.find((c) => c.id === f.client)?.nom ?? "Client") : null].filter(Boolean).join(" · ");

  const optionsRdv = (r: RendezVous): Option[] => {
    const o: Option[] = [{ titre: "Le rendez-vous" }];
    if (r.origine === "app") o.push({ libelle: "Modifier le rendez-vous", icone: ico(Pencil), action: () => ui.ouvrirRdv(r.source) });
    if (r.lien) o.push({ libelle: "Ouvrir dans Google Agenda", icone: ico(ExternalLink), href: r.lien });
    if (r.visio) o.push({ libelle: "Rejoindre la visio", icone: ico(Video), href: r.visio });
    if (r.lieu) o.push({ libelle: "Voir le lieu sur une carte", icone: ico(MapPin), href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.lieu)}` });
    o.push("sep", { libelle: "Ajouter au calendrier", icone: ico(Calendar), sous: [{ libelle: "Télécharger (.ics)", action: () => agenda([r], `rdv-${debutDe(r)}`) }, { libelle: "Copier en texte", action: () => void copierLignes([r], r.titre) }] }, "sep");
    o.push({ titre: "Dans l'app" });
    if (r.client) o.push({ libelle: "Ouvrir la fiche du client", icone: ico(UserPlus), href: `${BASE}/clients/${r.client.id}` });
    if (r.suivi?.ficheHref && r.statut !== "annule") o.push({ libelle: r.suivi.etatFiche === "a-preparer" && r.suivi.moment === "avant" ? "Préparer la fiche du rendez-vous" : "Ouvrir la fiche du rendez-vous", icone: ico(FileText), href: r.suivi.ficheHref });
    if (r.suivi && r.statut !== "annule" && r.suivi.moment === "avant" && r.genre !== "recontact" && r.suivi.client?.email) o.push({ libelle: "Préparer le mail de rappel", icone: ico(Bell), href: `/mail?rappel=${r.id}` });
    o.push({ libelle: r.client ? "Nouveau rendez-vous avec ce client" : "Nouveau rendez-vous", icone: ico(Plus), action: () => ui.nouveauRdv(r.client ? { client_id: r.client.id } : {}) });
    return o;
  };

  /* ce que la page dit de Google : un mot seulement s'il manque quelque chose (l'état et les gestes de l'écran Agenda) */
  const note =
    lienGoogle.configure && !lienGoogle.relie ? (
      <p className="teo-note" role="status">
        <Info width={16} height={16} aria-hidden="true" />
        <span>
          <b>Google Agenda n&apos;est pas relié.</b>{" "}
          <button type="button" className="dal-bk-lien" onClick={() => void tenter(() => relier(etat.compte?.email))}>
            Relier Google Agenda
          </button>
        </span>
      </p>
    ) : googleActif && google.erreur ? (
      <p className="teo-note" data-teinte="rouge" role="status">
        <Info width={16} height={16} aria-hidden="true" />
        <span>
          <b>Google injoignable.</b> {google.erreur}{" "}
          <button type="button" className="dal-bk-lien" onClick={() => void tenter(relire, "Agenda Google relu")}>
            Réessayer
          </button>
        </span>
      </p>
    ) : null;
  const clFiltre = filtre.client ? (clients.find((c) => c.id === filtre.client) ?? null) : null;

  /* la semaine en tête (07/12/2026) : combien de rendez-vous, le prochain, ce qui reste à préparer et à boucler */
  const lundi = lundiDe(du);
  const dimanche = plusJours(lundi, 6);
  const vivants = toutes.filter((r) => r.statut !== "annule");
  const deLaSemaine = vivants.filter((r) => !r.journee && debutDe(r) >= lundi && debutDe(r) <= dimanche);
  const duJour = deLaSemaine.filter((r) => debutDe(r) === du).length;
  const avecClients = deLaSemaine.filter((r) => r.client && r.genre !== "recontact").length;
  const prochain = vivants.filter((r) => !r.journee && r.client && r.genre !== "recontact" && Date.parse(r.debut) > maintenant).sort(parDate)[0] ?? null;
  const nbPreparer = vivants.filter((r) => r.suivi?.aPreparer).length;
  const nbBoucler = vivants.filter((r) => r.suivi?.aBoucler).length;
  const nbRelances = relancesAffichees(etat.relances || [], du).aFaire.length;
  const aFaire = [
    nbPreparer ? <Link key="p" className="dal-bk-lien" href={lien({ onglet: "a-preparer", page: null, rdv: null })}>{nbPreparer > 1 ? `${nbPreparer} fiches à préparer` : "1 fiche à préparer"}</Link> : null,
    nbBoucler ? <Link key="b" className="dal-bk-lien" href={lien({ onglet: "a-boucler", page: null, rdv: null })}>{nbBoucler > 1 ? `${nbBoucler} comptes rendus à boucler` : "1 compte rendu à boucler"}</Link> : null,
    nbRelances ? <Link key="r" className="dal-bk-lien" href="/relances">{nbRelances > 1 ? `${nbRelances} relances à valider` : "1 relance à valider"}</Link> : null,
  ].filter(Boolean);
  const semaine = (
    <div className="teo-note teo-semaine" role="status">
      <Calendar width={16} height={16} aria-hidden="true" />
      <div>
        <p>
          <b>Cette semaine</b> · {deLaSemaine.length} rendez-vous
          {duJour ? `, dont ${duJour} aujourd'hui` : ""}
          {avecClients ? ` · ${avecClients} avec des clients` : ""}
          {prochain ? (
            <>
              {" · Prochain : "}
              <button type="button" className="dal-bk-lien" onClick={() => ouvrir(prochain)}>
                {[prochain.client?.nom, prochain.suivi?.libelleEtape].filter(Boolean).join(" · ")}, {debutDe(prochain) === du ? "aujourd'hui" : debutDe(prochain) === plusJours(du, 1) ? "demain" : jourCourt(prochain.debut).toLowerCase()} à {heure(prochain.debut)}
              </button>
            </>
          ) : null}
        </p>
        <p className="teo-semaine-faire">
          {aFaire.length
            ? aFaire.map((x, i) => (
                <span key={i}>
                  {i ? " · " : ""}
                  {x}
                </span>
              ))
            : "Rien à préparer ni à boucler."}
        </p>
      </div>
    </div>
  );

  return (
    <div className="dal-bk">
      <main className="dal-bk-main">
        <h1 className="v2-sr">Agenda</h1>
        {semaine}
        <div className="dal-bk-barre">
          <nav className="dal-bk-segment" aria-label="Rendez-vous">
            {ONGLETS.map((o) => (
              <Link key={o.cle} href={lien({ onglet: o.cle === "planning" ? null : o.cle, page: null, vue: null, rdv: null })} aria-current={onglet === o.cle ? "page" : undefined}>
                {o.libelle}
              </Link>
            ))}
          </nav>
          {/* le planning a sa barre à lui (semaine, échelle, personnes) : le filtre et l'agenda affiché ne valent que pour les listes */}
          {onglet !== "planning" ? (
          <>
          <div className="dal-bk-filtres">
            <MenuFiltre filtre={filtre} clients={clients} aller={aller} />
            {filtre.genre ? <Puce libelle={libGenre(filtre.genre)} retirer={() => aller({ genre: null })} /> : null}
            {filtre.client ? <Puce libelle={`Client : ${clFiltre?.nom ?? "inconnu"}`} retirer={() => aller({ client: null })} /> : null}
          </div>
          <div className="dal-bk-droite">
            <MenuPlus
              actif={filtreActif}
              equipe={equipe}
              setEquipe={setEquipe}
              copierAffiche={() => void copierLignes(lignes, `Agenda — ${ONGLETS.find((o) => o.cle === onglet)?.libelle}${filtreActif ? ` (${nomFiltre(filtre)})` : ""}`)}
              agendaAffiche={() => agenda(lignes, "agenda")}
              nbAffiches={lignes.length}
              googleActif={googleActif}
              relire={() => void tenter(relire, "Agenda Google relu")}
              relier={lienGoogle.configure && !lienGoogle.relie ? () => void tenter(() => relier(etat.compte?.email)) : null}
              nouveau={() => ui.nouveauRdv({})}
            />
            <div className="dal-bk-vues" role="radiogroup" aria-label="Affichage">
              <button type="button" role="radio" aria-checked={vue === "liste"} aria-label="Liste" title="Liste" onClick={() => aller({ onglet: vue === "liste" ? onglet : "a-venir", vue: null, page: null })}>
                <Menu width={16} height={16} aria-hidden="true" />
              </button>
              <button type="button" role="radio" aria-checked={vue === "calendrier"} aria-label="Calendrier" title="Calendrier" onClick={() => aller({ onglet: null, vue: null, page: null })}>
                <Calendar width={16} height={16} aria-hidden="true" />
              </button>
            </div>
          </div>
          </>
          ) : null}
        </div>
        {note}

        {vue === "calendrier" ? (
          <PlanningEquipe route={{ lundi: params.get("lundi"), densite: params.get("densite"), type: params.get("type") }} chemin="/agenda" ouvrirRdv={ouvrirSource} marque={marqueSource} />
        ) : !lignes.length ? (
          <div className="dal-bk-vide">
            <span className="dal-bk-vide-icone">
              <Calendar width={16} height={16} aria-hidden="true" />
            </span>
            <p className="dal-bk-vide-titre">{VIDES[onglet][0]}</p>
            <p className="dal-bk-vide-texte">{filtreActif ? `Rien pour ce filtre (${nomFiltre(filtre)}). ` : VIDES[onglet][1]}</p>
          </div>
        ) : (
          <Liste onglet={onglet} lignes={lignes} du={du} ouverte={ouverte} ouvrir={ouvrir} choisis={choisis} setChoisis={setChoisis} page={Math.max(1, Number(params.get("page")) || 1)} parPage={[10, 25, 50].includes(Number(params.get("n"))) ? Number(params.get("n")) : 10} aller={aller} filtrer={(id) => aller({ client: id, page: null })} optionsRdv={optionsRdv} />
        )}

        {vusChoisis.length ? (
          <div className="dal-bk-selection" role="region" aria-label="Sélection">
            <span>{pluriel(vusChoisis.length, "ligne")} sélectionnée{vusChoisis.length > 1 ? "s" : ""}</span>
            <button type="button" className="dal-bk-bouton" onClick={() => void copierLignes(vusChoisis, "Agenda — sélection")}>
              <Copy width={16} height={16} aria-hidden="true" />
              Copier
            </button>
            <button type="button" className="dal-bk-bouton" onClick={() => agenda(vusChoisis, "rendez-vous")}>
              <Calendar width={16} height={16} aria-hidden="true" />
              Ajouter au calendrier
            </button>
            <button type="button" className="dal-bk-carre dal-bk-carre--28" aria-label="Tout désélectionner" title="Tout désélectionner" onClick={() => setChoisis([])}>
              <X width={16} height={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        {ouverte ? (
          <Detail
            r={ouverte}
            du={du}
            fermer={() => ouvrir(null)}
            precedente={(() => {
              const i = lignes.findIndex((x) => x.id === ouverte.id);
              return i > 0 ? () => ouvrir(lignes[i - 1]) : null;
            })()}
            suivante={(() => {
              const i = lignes.findIndex((x) => x.id === ouverte.id);
              return i >= 0 && i < lignes.length - 1 ? () => ouvrir(lignes[i + 1]) : null;
            })()}
            options={optionsRdv(ouverte)}
            copierLigne={() => void copierLignes([ouverte], ouverte.titre)}
            filtrer={(id) => aller({ client: id, page: null })}
            modifier={() => ui.ouvrirRdv(ouverte.source)}
            caler={() => ui.nouveauRdv(ouverte.client ? { client_id: ouverte.client.id } : {})}
          />
        ) : null}
        {nbNonConfirmes ? <span className="v2-sr">{pluriel(nbNonConfirmes, "rendez-vous")} non confirmé{nbNonConfirmes > 1 ? "s" : ""}</span> : null}
      </main>
    </div>
  );
}

/* l'étape du rendez-vous et où il en est (src/lib/agenda.js) : « R2 · Fiche à préparer », « R1 · CR à écrire », « En cours » */
function marqueSuivi(s: Suivi | null): string | null {
  if (!s) return null;
  const etat = s.moment === "pendant" ? "En cours" : s.aPreparer ? "Fiche à préparer" : s.aBoucler ? `CR ${(s.libelleCr ?? "").toLowerCase()}` : s.moment === "avant" && s.etatFiche === "prete" ? "Fiche prête" : null;
  return [s.libelleEtape, etat].filter(Boolean).join(" · ") || null;
}

/* ——— petits morceaux ——— */
const ico = (I: typeof Calendar) => <I width={16} height={16} aria-hidden="true" />;
type Option = { libelle: string; icone: React.ReactNode; action?: () => void; href?: string; rouge?: boolean; sous?: { libelle: string; action: () => void }[] } | { titre: string } | "sep";

function useFermeture(ouvert: boolean, fermer: () => void) {
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: MouseEvent) => {
      if (!boite.current?.contains(e.target as Node)) fermer();
    };
    const echap = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
    };
    document.addEventListener("mousedown", dehors);
    document.addEventListener("keydown", echap);
    return () => {
      document.removeEventListener("mousedown", dehors);
      document.removeEventListener("keydown", echap);
    };
  }, [ouvert, fermer]);
  return boite;
}

function MenuPoints({ libelle, options, haut }: { libelle: string; options: Option[]; haut?: boolean }) {
  const [ouvert, setOuvert] = useState(false);
  const [versHaut, setVersHaut] = useState(false);
  const [sous, setSous] = useState<number | null>(null);
  const fermer = useCallback(() => {
    setOuvert(false);
    setSous(null);
  }, []);
  const boite = useFermeture(ouvert, fermer);
  const propres = options.filter((o, i, t) => {
    if (o === "sep") return i > 0 && i < t.length - 1 && t[i - 1] !== "sep";
    if (typeof o === "object" && "titre" in o) return t[i + 1] !== undefined && t[i + 1] !== "sep" && !(typeof t[i + 1] === "object" && "titre" in (t[i + 1] as object));
    return true;
  });
  const externe = (href: string) => /^https?:/.test(href);
  return (
    <div className="dal-bk-menu-boite" ref={boite}>
      <button
        type="button"
        className="dal-bk-carre"
        aria-label={libelle}
        title={libelle}
        aria-haspopup="menu"
        aria-expanded={ouvert}
        onClick={(e) => {
          e.stopPropagation();
          setVersHaut(!!haut || e.currentTarget.getBoundingClientRect().bottom > window.innerHeight - 420);
          setOuvert((o) => !o);
        }}
      >
        <Ellipsis width={16} height={16} aria-hidden="true" />
      </button>
      {ouvert ? (
        <div className={`dal-bk-menu${versHaut ? " dal-bk-menu--haut" : ""}`} role="menu" aria-label={libelle} onClick={(e) => e.stopPropagation()}>
          {propres.map((o, i) =>
            o === "sep" ? (
              <div key={i} className="dal-bk-menu-sep" role="separator" />
            ) : "titre" in o ? (
              <div key={i} className="dal-bk-menu-titre">
                {o.titre}
              </div>
            ) : o.href ? (
              externe(o.href) || o.href.startsWith("mailto:") ? (
                <a key={i} href={o.href} target={externe(o.href) ? "_blank" : undefined} rel="noreferrer" role="menuitem" className="dal-bk-menu-option" onClick={fermer}>
                  {o.icone}
                  {o.libelle}
                </a>
              ) : (
                <Link key={i} href={o.href} role="menuitem" className="dal-bk-menu-option" onClick={fermer}>
                  {o.icone}
                  {o.libelle}
                </Link>
              )
            ) : (
              <div key={i} className="dal-bk-menu-ligne">
                <button
                  type="button"
                  role="menuitem"
                  aria-haspopup={o.sous ? "menu" : undefined}
                  aria-expanded={o.sous ? sous === i : undefined}
                  className={`dal-bk-menu-option${o.rouge ? " dal-bk-menu-option--rouge" : ""}`}
                  onClick={() => {
                    if (o.sous) return setSous((s) => (s === i ? null : i));
                    fermer();
                    o.action?.();
                  }}
                >
                  {o.icone}
                  {o.libelle}
                  {o.sous ? <ChevronRight className="dal-bk-menu-fleche" width={16} height={16} aria-hidden="true" /> : null}
                </button>
                {o.sous && sous === i ? (
                  <div className="dal-bk-sous-menu" role="menu">
                    {o.sous.map((s) => (
                      <button
                        key={s.libelle}
                        type="button"
                        role="menuitem"
                        className="dal-bk-menu-option"
                        onClick={() => {
                          fermer();
                          s.action();
                        }}
                      >
                        {s.libelle}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ),
          )}
        </div>
      ) : null}
    </div>
  );
}

function Puce({ libelle, retirer }: { libelle: string; retirer: () => void }) {
  return (
    <span className="dal-bk-bouton dal-bk-puce">
      {libelle}
      <button type="button" aria-label={`Retirer le filtre ${libelle}`} title="Retirer ce filtre" onClick={retirer}>
        <X width={14} height={14} aria-hidden="true" />
      </button>
    </span>
  );
}

function MenuFiltre({ filtre, clients, aller }: { filtre: Filtre; clients: { id: string; nom: string }[]; aller: (m: Record<string, string | null>) => void }) {
  const [ouvert, setOuvert] = useState(false);
  const [etape, setEtape] = useState<"genre" | "client" | null>(null);
  const [cherche, setCherche] = useState("");
  const fermer = useCallback(() => {
    setOuvert(false);
    setEtape(null);
    setCherche("");
  }, []);
  const boite = useFermeture(ouvert, fermer);
  const q = cherche.trim().toLocaleLowerCase("fr");
  const familles = [
    { cle: "genre" as const, libelle: "Genre de rendez-vous", icone: Tag },
    { cle: "client" as const, libelle: "Client", icone: UserPlus },
  ];
  const valeurs = etape === "genre" ? GENRES.map((g) => ({ id: g.cle, nom: g.libelle, sous: null as string | null, actif: filtre.genre === g.cle })) : etape === "client" ? clients.map((c) => ({ id: c.id, nom: c.nom, sous: null as string | null, actif: filtre.client === c.id })) : [];
  return (
    <div className="dal-bk-menu-boite" ref={boite}>
      <button type="button" className="dal-bk-bouton" aria-haspopup="dialog" aria-expanded={ouvert} onClick={() => (ouvert ? fermer() : setOuvert(true))}>
        <ListFilter width={16} height={16} aria-hidden="true" />
        Filtrer
      </button>
      {ouvert ? (
        <div className="dal-bk-menu dal-bk-menu--gauche dal-bk-filtre" role="dialog" aria-label="Filtrer">
          <label className="dal-bk-cherche">
            <Search width={16} height={16} aria-hidden="true" />
            <input autoFocus value={cherche} onChange={(e) => setCherche(e.target.value)} placeholder={etape ? "Chercher…" : "Chercher un filtre…"} aria-label="Chercher" />
          </label>
          <div className="dal-bk-menu-sep" role="separator" />
          <div className="dal-bk-filtre-liste">
            {etape ? (
              <>
                <button type="button" className="dal-bk-menu-option" onClick={() => (setEtape(null), setCherche(""))}>
                  <ChevronLeft width={16} height={16} aria-hidden="true" />
                  {familles.find((f) => f.cle === etape)?.libelle}
                </button>
                {valeurs
                  .filter((v) => !q || v.nom.toLocaleLowerCase("fr").includes(q))
                  .map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      className="dal-bk-menu-option"
                      aria-pressed={v.actif}
                      onClick={() => {
                        aller({ [etape]: v.actif ? null : v.id, page: null });
                        fermer();
                      }}
                    >
                      <span className="dal-bk-coche">{v.actif ? <Check width={14} height={14} aria-hidden="true" /> : null}</span>
                      <span className="dal-bk-menu-texte">
                        {v.nom}
                        {v.sous ? <span className="dal-bk-menu-sous"> · {v.sous}</span> : null}
                      </span>
                    </button>
                  ))}
              </>
            ) : (
              familles
                .filter((f) => !q || f.libelle.toLocaleLowerCase("fr").includes(q))
                .map((f) => (
                  <button key={f.cle} type="button" className="dal-bk-menu-option" onClick={() => (setEtape(f.cle), setCherche(""))}>
                    <f.icone width={16} height={16} aria-hidden="true" />
                    {f.libelle}
                  </button>
                ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* « Saved filters » de Cal.com : ici, ce qu'on peut faire de l'agenda affiché */
function MenuPlus(props: { actif: boolean; equipe: boolean; setEquipe: (oui: boolean) => void; copierAffiche: () => void; agendaAffiche: () => void; nbAffiches: number; googleActif: boolean; relire: () => void; relier: (() => void) | null; nouveau: () => void }) {
  const [ouvert, setOuvert] = useState(false);
  const fermer = useCallback(() => setOuvert(false), []);
  const boite = useFermeture(ouvert, fermer);
  const agir = (f: () => void) => () => {
    fermer();
    f();
  };
  return (
    <div className="dal-bk-menu-boite" ref={boite}>
      <button type="button" className="dal-bk-bouton dal-bk-bouton--choix" aria-haspopup="menu" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)}>
        {props.equipe ? "Toute l'équipe" : "Mon agenda"}
        <ChevronsUpDown width={16} height={16} aria-hidden="true" />
      </button>
      {ouvert ? (
        <div className="dal-bk-menu" role="menu" aria-label="Agenda affiché">
          <div className="dal-bk-menu-titre">Agenda affiché</div>
          {([false, true] as const).map((oui) => (
            <button key={String(oui)} type="button" role="menuitemradio" aria-checked={props.equipe === oui} className="dal-bk-menu-option" onClick={agir(() => props.setEquipe(oui))}>
              <span className="dal-bk-coche">{props.equipe === oui ? <Check width={14} height={14} aria-hidden="true" /> : null}</span>
              {oui ? "Toute l'équipe" : "Mon agenda"}
            </button>
          ))}
          <div className="dal-bk-menu-sep" role="separator" />
          {props.nbAffiches ? (
            <>
              <button type="button" role="menuitem" className="dal-bk-menu-option" onClick={agir(props.copierAffiche)}>
                <Copy width={16} height={16} aria-hidden="true" />
                Copier l&apos;agenda affiché
              </button>
              <button type="button" role="menuitem" className="dal-bk-menu-option" onClick={agir(props.agendaAffiche)}>
                <Calendar width={16} height={16} aria-hidden="true" />
                Télécharger (.ics)
              </button>
            </>
          ) : (
            <p className="dal-bk-menu-vide">Rien d&apos;affiché.</p>
          )}
          <div className="dal-bk-menu-sep" role="separator" />
          {props.googleActif ? (
            <>
              <a href="https://calendar.google.com/" target="_blank" rel="noreferrer" role="menuitem" className="dal-bk-menu-option" onClick={fermer}>
                <ExternalLink width={16} height={16} aria-hidden="true" />
                Ouvrir Google Agenda
              </a>
              <button type="button" role="menuitem" className="dal-bk-menu-option" onClick={agir(props.relire)}>
                <Check width={16} height={16} aria-hidden="true" />
                Relire l&apos;agenda
              </button>
            </>
          ) : props.relier ? (
            <button type="button" role="menuitem" className="dal-bk-menu-option" onClick={agir(props.relier)}>
              <Link2 width={16} height={16} aria-hidden="true" />
              Relier Google Agenda
            </button>
          ) : null}
          <button type="button" role="menuitem" className="dal-bk-menu-option" onClick={agir(props.nouveau)}>
            <Plus width={16} height={16} aria-hidden="true" />
            Nouveau rendez-vous
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* ——— la liste : groupes (À venir), lignes, pied de pagination ——— */
function Liste(props: { onglet: Onglet; lignes: RendezVous[]; du: string; ouverte: RendezVous | null; ouvrir: (r: RendezVous) => void; choisis: string[]; setChoisis: (f: (c: string[]) => string[]) => void; page: number; parPage: number; aller: (m: Record<string, string | null>) => void; filtrer: (client: string) => void; optionsRdv: (r: RendezVous) => Option[] }) {
  const { onglet, lignes, du, page, parPage } = props;
  const pagine = !["a-venir", "a-preparer", "a-boucler"].includes(onglet);
  const nbPages = Math.max(1, Math.ceil(lignes.length / parPage));
  const p = Math.min(page, nbPages);
  const vues = pagine ? lignes.slice((p - 1) * parPage, p * parPage) : lignes;
  const groupes: { titre: string | null; lignes: RendezVous[] }[] =
    onglet === "a-venir"
      ? [
          { titre: "Aujourd'hui", lignes: vues.filter((r) => debutDe(r) <= du) },
          { titre: "À suivre", lignes: vues.filter((r) => debutDe(r) > du) },
        ].filter((g) => g.lignes.length)
      : [{ titre: null, lignes: vues }];
  return (
    <div className="dal-bk-carte">
      {groupes.map((g) => (
        <div key={g.titre ?? "tout"} className="dal-bk-groupe">
          {g.titre ? <div className="dal-bk-groupe-tete">{g.titre}</div> : null}
          <ul className="dal-bk-panneau">
            {g.lignes.map((r) => (
              <LigneVue key={r.id} {...props} r={r} />
            ))}
          </ul>
        </div>
      ))}
      {pagine ? (
        <div className="dal-bk-pied">
          <label className="dal-bk-par-page">
            <span className="dal-bk-select">
              <select value={parPage} aria-label="Lignes par page" onChange={(e) => props.aller({ n: e.target.value === "10" ? null : e.target.value, page: null })}>
                {[10, 25, 50].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <ChevronsUpDown width={14} height={14} aria-hidden="true" />
            </span>
            lignes par page
          </label>
          <span className="dal-bk-pages">
            {(p - 1) * parPage + 1}-{Math.min(p * parPage, lignes.length)} sur {lignes.length}
            <button type="button" className="dal-bk-carre dal-bk-carre--28" aria-label="Page précédente" disabled={p <= 1} onClick={() => props.aller({ page: p - 1 > 1 ? String(p - 1) : null })}>
              <ChevronLeft width={16} height={16} aria-hidden="true" />
            </button>
            <button type="button" className="dal-bk-carre dal-bk-carre--28" aria-label="Page suivante" disabled={p >= nbPages} onClick={() => props.aller({ page: String(p + 1) })}>
              <ChevronRight width={16} height={16} aria-hidden="true" />
            </button>
          </span>
        </div>
      ) : null}
    </div>
  );
}

function LigneVue({ r, onglet, du, ouverte, ouvrir, choisis, setChoisis, filtrer, optionsRdv }: Parameters<typeof Liste>[0] & { r: RendezVous }) {
  const passe = onglet === "passes";
  const debut = debutDe(r);
  const fin = finDe(r);
  const date = passe ? (fin === debut ? dateLongue(debut) : `${jours(debut, fin)} ${morceaux(fin).a}`) : jours(debut, fin);
  const choisi = choisis.includes(r.id);
  const surClic = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a,button,input,select,[role=menu]")) return;
    ouvrir(r);
  };
  const restant = num(fin) - Math.max(num(debut), num(du)) + 1;
  const mention = r.statut === "annule" || fin < du ? null : debut <= du ? (fin > du ? `En cours, jusqu'au ${jours(fin, fin)}` : "Aujourd'hui") : debut === plusJours(du, 1) ? "Demain" : null;
  const pastille = nonConfirme(r) && r.statut !== "annule" ? pastilleDe(r) : null;
  const premier = r.invites[0];
  /* l'étape du rendez-vous et où il en est : la fiche avant, « en cours » pendant, le compte rendu après (src/lib/agenda.js) */
  const s = r.statut === "annule" ? null : r.suivi;
  const marques = [
    pastille,
    s?.libelleEtape ? { texte: s.libelleEtape, teinte: "gris" } : null,
    s?.etatFiche && s.moment === "avant" ? ETATS_FICHE[s.etatFiche as keyof typeof ETATS_FICHE] : null,
    s?.moment === "pendant" ? { texte: "En cours", teinte: "vert" } : null,
    s?.aBoucler ? { texte: `Compte rendu : ${(s.libelleCr ?? "").toLowerCase()}${s.rebours ? ` · ${s.rebours}` : ""}`, teinte: s.retard ? "rouge" : "ambre" } : null,
  ].filter((x): x is { texte: string; teinte: string } => !!x);
  const geste = !s
    ? null
    : s.moment === "pendant" && s.ficheHref
      ? { libelle: "Ouvrir la salle", href: s.ficheHref }
      : onglet === "a-boucler" && s.aBoucler
        ? s.mailHref
          ? { libelle: "Envoyer le mail de suivi", href: s.mailHref }
          : { libelle: s.etapeCr === "a_relire" ? "Relire le compte rendu" : "Écrire le compte rendu", href: s.crHref }
        : onglet === "a-preparer" && s.aPreparer && s.ficheHref
          ? { libelle: "Préparer la fiche", href: s.ficheHref }
          : null;
  return (
    <li className="dal-bk-ligne" data-ouverte={ouverte?.id === r.id ? "" : undefined} onClick={surClic}>
      <input type="checkbox" className="dal-bk-case" checked={choisi} aria-label={`Sélectionner : ${r.titre}`} onClick={(e) => e.stopPropagation()} onChange={() => setChoisis((c) => (choisi ? c.filter((x) => x !== r.id) : [...c, r.id]))} />
      <div className="dal-bk-quand">
        <p className="dal-bk-date">{date}</p>
        <p className="dal-bk-heure">{plage(r)}</p>
        {r.visio ? (
          <a href={r.visio} target="_blank" rel="noreferrer" className="dal-bk-video" title="Rejoindre la visio">
            <span className="dal-bk-logo teo-agenda-logo" aria-hidden="true">
              <Video width={10} height={10} />
            </span>
            <span className="dal-bk-video-texte">{/meet\.google\./.test(r.visio) ? "Google Meet" : "Visio"}</span>
          </a>
        ) : r.lieu ? (
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.lieu)}`} target="_blank" rel="noreferrer" className="dal-bk-video" title={r.lieu}>
            <span className="dal-bk-logo" aria-hidden="true">
              <MapPin width={10} height={10} />
            </span>
            <span className="dal-bk-video-texte">{r.lieu}</span>
          </a>
        ) : null}
      </div>
      <div className="dal-bk-quoi">
        <button type="button" className="dal-bk-titre" data-barre={r.statut === "annule" ? "" : undefined} onClick={() => ouvrir(r)}>
          {r.titre}
        </button>
        <p className="dal-bk-gris">
          {libGenre(genreDe(r))}
          {r.client ? (
            <>
              {" · "}
              <button type="button" className="dal-bk-nom" title={`Filtrer sur ${r.client.nom}`} onClick={() => filtrer(r.client!.id)}>
                {r.client.nom}
              </button>
            </>
          ) : premier ? (
            <>
              {" · "}
              {nomInvite(premier)}
              {r.invites.length > 1 ? ` et ${pluriel(r.invites.length - 1, "autre")}` : ""}
            </>
          ) : null}
        </p>
        {mention ? <p className="dal-bk-bientot">{mention}</p> : null}
        {r.description ? <p className="dal-bk-gris">&quot;{r.description.length > 120 ? `${r.description.slice(0, 120)}…` : r.description}&quot;</p> : null}
        {onglet === "plusieurs-jours" ? (
          <p className="dal-bk-recurrent">
            <Calendar width={16} height={16} aria-hidden="true" />
            {pluriel(restant, "jour")} restant{restant > 1 ? "s" : ""}
          </p>
        ) : null}
        {marques.length ? (
          <span className="teo-marques">
            {marques.map((m) => (
              <span key={m.texte} className="dal-bk-pastille" data-teinte={m.teinte}>
                {m.texte}
              </span>
            ))}
          </span>
        ) : null}
      </div>
      <div className="dal-bk-actions">
        {geste ? (
          <Link className="dal-bk-petit dal-bk-petit--plein" href={geste.href}>
            {geste.libelle}
          </Link>
        ) : null}
        {onglet === "non-confirmes" && r.lien ? (
          <a className="dal-bk-petit dal-bk-petit--plein" href={r.lien} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
            Dans Google Agenda
          </a>
        ) : null}
        <MenuPoints libelle={`Actions : ${r.titre}`} options={optionsRdv(r)} />
      </div>
    </li>
  );
}

/* ——— le détail d'un rendez-vous (?rdv=) : panneau flottant, sans voile ——— */
function Detail({ r, du, fermer, precedente, suivante, options, copierLigne, filtrer, modifier, caler }: { caler: () => void; r: RendezVous; du: string; fermer: () => void; precedente: (() => void) | null; suivante: (() => void) | null; options: Option[]; copierLigne: () => void; filtrer: (client: string) => void; modifier: () => void }) {
  useEffect(() => {
    const echap = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("[role=dialog][data-state=open], [aria-modal=true]")) fermer();
    };
    document.addEventListener("keydown", echap);
    return () => document.removeEventListener("keydown", echap);
  }, [fermer]);
  const maintenant = useMaintenant();
  const debut = debutDe(r);
  const fin = finDe(r);
  /* un rendez-vous de l'app passé : « Fait » ou « À noter fait », comme un passage des Équipes de Daliro */
  const passe = fin < du || (!r.journee && Date.parse(r.fin) < maintenant);
  const pastille =
    r.statut === "annule" ? pastilleDe(r) : r.fait ? { texte: "Fait", teinte: "vert" as const } : r.suivi?.moment === "pendant" ? { texte: "En cours", teinte: "vert" as const } : passe ? (r.origine === "app" && r.genre !== "recontact" ? { texte: "À noter fait", teinte: "ambre" as const } : { texte: "Passé", teinte: "gris" as const }) : r.origine === "app" ? { texte: "À venir", teinte: "vert" as const } : pastilleDe(r);
  return (
    <aside className="dal-bk-detail" aria-label={r.titre}>
      <div className="dal-bk-detail-tete">
        <span className="dal-bk-pastille" data-teinte={pastille.teinte}>
          {pastille.texte}
        </span>
        <span className="dal-bk-detail-nav">
          <button type="button" className="dal-bk-carre dal-bk-carre--28 dal-bk-carre--nu" aria-label="Ligne précédente" disabled={!precedente} onClick={() => precedente?.()}>
            <ChevronUp width={16} height={16} aria-hidden="true" />
          </button>
          <button type="button" className="dal-bk-carre dal-bk-carre--28 dal-bk-carre--nu" aria-label="Ligne suivante" disabled={!suivante} onClick={() => suivante?.()}>
            <ChevronDown width={16} height={16} aria-hidden="true" />
          </button>
          <button type="button" className="dal-bk-carre dal-bk-carre--28 dal-bk-carre--nu" aria-label="Fermer" onClick={fermer}>
            <X width={16} height={16} aria-hidden="true" />
          </button>
        </span>
      </div>
      <div className="dal-bk-detail-corps">
        <h2 className="dal-bk-detail-titre">{r.titre}</h2>
        <section>
          <h3>Quand</h3>
          <p className="dal-bk-fort">{debut === fin ? dateEntiere(debut) : `${dateEntiere(debut)} - ${dateEntiere(fin).toLowerCase()}`}</p>
          <p>{r.journee ? (debut !== fin ? `Toute la journée, ${num(fin) - num(debut) + 1} jours` : "Toute la journée") : plage(r)}</p>
        </section>
        {r.qui ? (
          <section>
            <h3>Qui</h3>
            <div className="dal-bk-personne">
              <span className="dal-bk-avatar dal-bk-avatar--plein" aria-hidden="true">
                {initiales(r.qui)}
              </span>
              <div>
                <p className="dal-bk-fort">
                  {r.qui} <span className="dal-bk-hote">Organisateur</span>
                </p>
                <p className="dal-bk-gris">{r.agenda}</p>
              </div>
            </div>
          </section>
        ) : null}
        {r.client ? (
          <section>
            <h3>Client</h3>
            <div className="dal-bk-personne">
              <span className="dal-bk-avatar" aria-hidden="true">
                {initiales(r.client.nom)}
              </span>
              <div>
                <p className="dal-bk-fort">
                  <button type="button" className="dal-bk-nom" title={`Filtrer sur ${r.client.nom}`} onClick={() => filtrer(r.client!.id)}>
                    {r.client.nom}
                  </button>
                </p>
                <p className="dal-bk-gris">
                  <Link className="dal-bk-lien" href={`${BASE}/clients/${r.client.id}`}>
                    Ouvrir la fiche
                  </Link>
                </p>
              </div>
            </div>
          </section>
        ) : null}
        {r.suivi && r.statut !== "annule" ? <AvantPendantApres r={r} s={r.suivi} caler={caler} /> : null}
        {r.invites.length ? (
          <section>
            <h3>Invités</h3>
            {r.invites.map((i) => (
              <div key={i.email} className="dal-bk-personne">
                <span className="dal-bk-avatar" aria-hidden="true">
                  {initiales(nomInvite(i))}
                </span>
                <div>
                  <p className="dal-bk-fort">{nomInvite(i)}</p>
                  {i.nom ? <p className="dal-bk-gris">{i.email}</p> : null}
                  {i.reponse ? <p className="dal-bk-gris">{REPONSE[i.reponse]}</p> : null}
                </div>
              </div>
            ))}
          </section>
        ) : null}
        <section>
          <h3>Où</h3>
          {r.visio ? (
            <p className="dal-bk-ligne-icone">
              <Video width={16} height={16} aria-hidden="true" />
              <a className="dal-bk-lien" href={r.visio} target="_blank" rel="noreferrer">
                Rejoindre la visio
              </a>
            </p>
          ) : null}
          {r.lieu ? (
            <p className="dal-bk-ligne-icone">
              <MapPin width={16} height={16} aria-hidden="true" />
              <a className="dal-bk-lien" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.lieu)}`} target="_blank" rel="noreferrer">
                {r.lieu}
              </a>
            </p>
          ) : null}
          {!r.visio && !r.lieu ? <p className="dal-bk-gris">Aucun lieu noté.</p> : null}
        </section>
        <section>
          <h3>Notes</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{r.description ?? (r.origine === "app" ? "Aucune note." : "Aucune note dans l'événement.")}</p>
        </section>
      </div>
      <div className="dal-bk-detail-pied">
        <span className="dal-bk-groupe-bouton">
          {r.origine === "app" ? (
            <button type="button" className="dal-bk-bouton" onClick={modifier}>
              <Pencil width={16} height={16} aria-hidden="true" />
              Modifier le rendez-vous
            </button>
          ) : r.lien ? (
            <a href={r.lien} target="_blank" rel="noreferrer" className="dal-bk-bouton">
              <span className="dal-bk-logo teo-agenda-logo" aria-hidden="true">
                <Calendar width={10} height={10} />
              </span>
              Ouvrir dans Google Agenda
            </a>
          ) : null}
          <button type="button" className="dal-bk-bouton dal-bk-bouton--icone" aria-label="Copier" title="Copier en texte" onClick={copierLigne}>
            <Copy width={16} height={16} aria-hidden="true" />
          </button>
        </span>
        <MenuPoints libelle={`Actions : ${r.titre}`} options={options} haut />
      </div>
    </aside>
  );
}

/* ——— l'avant, le pendant et l'après d'un rendez-vous avec un client (07/12/2026), dans le détail ———
   Avant : la fiche (à préparer, prête, notes prises) et le brouillon du rappel. Pendant : la salle, et ce qui y est noté.
   Après : la transcription, le compte rendu et son mail de suivi, les relances du client, son prochain rendez-vous.
   Chaque ligne mène à la page de l'app où la chose se fait ; rien ne part d'ici. */
function AvantPendantApres({ r, s, caler }: { r: RendezVous; s: Suivi; caler: () => void }) {
  /* après coup, une fiche jamais préparée n'est plus « à préparer » : rien n'y a été noté */
  const aPreparer = s.etatFiche === "a-preparer" && s.moment === "avant";
  const etat = !s.etatFiche ? null : s.etatFiche === "a-preparer" && !aPreparer ? { texte: "Rien de noté", teinte: "gris" } : ETATS_FICHE[s.etatFiche as keyof typeof ETATS_FICHE];
  const p = s.pendant;
  const rappel = r.genre !== "recontact" && s.moment === "avant" && s.client?.email ? `/mail?rappel=${r.id}` : null;
  const vente = r.genre !== "recontact";
  return (
    <>
      {s.etape || rappel ? (
        <section>
          <h3>Avant</h3>
          {s.etape && s.ficheHref ? (
            <p className="dal-bk-ligne-icone">
              <FileText width={16} height={16} aria-hidden="true" />
              <Link className="dal-bk-lien" href={s.ficheHref}>
                {aPreparer ? `Préparer la ${(s.nomFiche ?? "fiche").replace(/^Fiche/, "fiche")}` : s.nomFiche}
              </Link>
              {etat ? (
                <span className="dal-bk-pastille" data-teinte={etat.teinte}>
                  {etat.texte}
                </span>
              ) : null}
            </p>
          ) : null}
          {s.etape === "r2" ? (
            <p className="dal-bk-ligne-icone">
              <FileText width={16} height={16} aria-hidden="true" />
              <Link className="dal-bk-lien" href={`/clients/${s.client.id}?onglet=reponses`}>
                Réponses et démo
              </Link>
            </p>
          ) : null}
          {rappel ? (
            <p className="dal-bk-ligne-icone">
              <Bell width={16} height={16} aria-hidden="true" />
              <Link className="dal-bk-lien" href={rappel}>
                Préparer le mail de rappel
              </Link>
            </p>
          ) : null}
        </section>
      ) : null}
      {s.moment === "pendant" || p ? (
        <section>
          <h3>Pendant</h3>
          {s.moment === "pendant" && s.ficheHref ? (
            <p className="dal-bk-ligne-icone">
              <Play width={16} height={16} aria-hidden="true" />
              <Link className="dal-bk-lien" href={s.ficheHref}>
                Ouvrir la salle
              </Link>
            </p>
          ) : null}
          <p className="dal-bk-gris">
            {p
              ? [`${p.faits} point${p.faits > 1 ? "s" : ""} sur ${p.total} noté${p.faits > 1 ? "s" : ""}`, p.minutes ? `${p.minutes} min` : null, p.promesses ? pluriel(p.promesses, "promesse") : null, p.termine ? "terminé" : p.demarre ? "en cours" : null].filter(Boolean).join(" · ")
              : "Rien de noté pour l'instant."}
          </p>
        </section>
      ) : null}
      {s.moment !== "avant" && vente ? (
        <section>
          <h3>Après</h3>
          <p className="dal-bk-ligne-icone">
            <Mic width={16} height={16} aria-hidden="true" />
            <span>
              Transcription :{" "}
              <Link className="dal-bk-lien" href={s.trHref}>
                {s.transcription ? "rangée" : "à ranger"}
              </Link>
            </span>
          </p>
          {s.cr || s.aBoucler || s.etape === "r1" || s.etape === "r2" ? (
          <p className="dal-bk-ligne-icone">
            <FileText width={16} height={16} aria-hidden="true" />
            <span>
              Compte rendu :{" "}
              <Link className="dal-bk-lien" href={s.crHref}>
                {(s.libelleCr ?? "à écrire").toLowerCase()}
              </Link>
              {s.rebours ? <span className={s.retard ? "teo-rouge" : "dal-bk-gris"}> · {s.rebours}</span> : null}
            </span>
          </p>
          ) : null}
          {s.mailHref ? (
            <p className="dal-bk-ligne-icone">
              <Mail width={16} height={16} aria-hidden="true" />
              <Link className="dal-bk-lien" href={s.mailHref}>
                Relire et envoyer le mail de suivi
              </Link>
            </p>
          ) : null}
          {s.relances ? (
            <p className="dal-bk-ligne-icone">
              <Bell width={16} height={16} aria-hidden="true" />
              <Link className="dal-bk-lien" href={s.relancesHref}>
                {s.relances > 1 ? `${s.relances} relances à valider` : "1 relance à valider"}
              </Link>
            </p>
          ) : null}
          <p className="dal-bk-ligne-icone">
            <Calendar width={16} height={16} aria-hidden="true" />
            {s.prochain ? (
              <span>
                Prochain rendez-vous : {jourCourt(s.prochain.debut).toLowerCase()} à {heure(s.prochain.debut)}
              </span>
            ) : (
              <button type="button" className="dal-bk-lien" onClick={caler}>
                Caler le prochain rendez-vous
              </button>
            )}
          </p>
        </section>
      ) : null}
    </>
  );
}

