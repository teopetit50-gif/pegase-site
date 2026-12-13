/* ═════════════════════════════════════════════════════════════════════
   Omega Équipe › l'Agenda, sur la DA de la référence
   (efferd.com/view/dashboard-12, deuxième passe du 13/12/2026).

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là
   que je voulais ». La page reprend les pièces de la référence :
     les trois chiffres clés      → la semaine en tête d'avant : combien de
                                    rendez-vous, le prochain, ce qui reste à
                                    préparer et à boucler (« ⋮ » : y aller)
     les onglets « line »         → Planning · À venir · À préparer ·
                                    À boucler · Plusieurs jours · Passés ·
                                    Annulés
     le planning                  → ./Planning.tsx (vue d'office)
     la carte « At-risk deals »   → la liste : en-tête sur fond de carte,
                                    rangées séparées d'un filet, une pile
                                    par rendez-vous sous 1024 px ; pied de
                                    pagination (lignes par page, pages)
     menus, boutons, badges,      → ceux de la référence ; le filtre est la
     case, avatar, alerte           Command de shadcn (recherche + liste)
     le Sheet (barre latérale     → le détail d'un rendez-vous (?rdv=), à
     mobile de la référence)        droite, sans voile, comme le panneau
                                    flottant d'avant
   Tout ce que faisait l'Agenda d'avant (../../teo/AgendaEquipe.tsx) reste,
   avec la même logique, recopiée : Mon agenda / Toute l'équipe, Google
   Agenda (relier, relire, ouvrir, réessayer), le filtre par genre et par
   client (?genre=, ?client=) et ses puces, la sélection (copier, .ics), le
   menu de chaque rendez-vous, le geste de la ligne (salle, fiche, compte
   rendu, mail de suivi), la pagination (?page=, ?n=), le détail avec
   l'avant, le pendant et l'après, précédente/suivante, Échap.
   ═════════════════════════════════════════════════════════════════════ */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent as SourisReact, type ReactNode } from 'react';
import { Button as BoutonAria, Dialog, DialogTrigger, Popover } from 'react-aria-components';
import { Bell, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, ChevronsUpDown, Copy, EllipsisVertical, ExternalLink, FileText, Info, Link2, List, ListFilter, Mail, MapPin, Mic, Pencil, Play, Plus, Search, Tag, UserPlus, Video, X } from 'lucide-react';
import Link, { naviguer } from '../../lien';
import { useEtat, estDansMonAgenda } from '../../../donnees/depot.js';
import { useRoute } from '../../../lib/route.js';
import { ajouterJours, cleJour, finRdv, heure, jourCourt } from '../../../lib/dates.js';
import { TYPES_RDV } from '../../../lib/libelles.js';
import { copier, dire, tenter, useInterface } from '../../../coquille/Communs.jsx';
import { assurer, relire, useAgendaGoogle } from '../../../google/agenda.js';
import { relier, useGoogle } from '../../../google/lien.js';
import { aujourdhuiIso, heureLocale, jourLocal } from '../../teo/navigateur';
import { ETATS_FICHE, suiviDesRdv } from '../../../lib/agenda.js';
import { useMaintenant, type RdvPlanning } from '../../daliro/PlanningEquipe';
import { relancesAffichees } from '../../../lib/relances.js';
import { Deroulant, type ElementMenu, type SectionMenu } from '../menus';
import { Avatar, Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, Case, Chiffre, Indice, ONGLETS, ONGLET_LIGNE, TABLEAU, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, TABLEAU_TETE, classesBouton, cx, useLg, type TeinteBadge } from '../ui';
import { PlanningEfferd } from './Planning';

/* Les lignes de la base, les événements de Google Agenda et ce que la coquille prête aux écrans arrivent de src/donnees,
   de src/google et de src/coquille, écrits en JavaScript : ces types nomment les champs que l'Agenda lit, pas plus. */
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

/* le rendez-vous tel que la page le montre : celui de l'app ou de Google, son genre, son client, « fait », qui le porte,
   la ligne d'origine (pour la fenêtre de l'app) et ce que l'app en sait avant, pendant et après (src/lib/agenda.js) */
type InviteRdv = { email: string; nom: string | null; reponse: 'oui' | 'non' | 'peut-etre' | 'attente' | null };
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
  statut: 'confirme' | 'provisoire' | 'annule';
  lien: string | null;
  agenda: string;
  origine: 'app' | 'google';
  genre: Genre;
  client: { id: string; nom: string } | null;
  fait: boolean;
  qui: string | null;
  source: LigneRdv | EvenementGoogle;
  suivi: Suivi | null;
};
type Suivi = ReturnType<typeof suiviDesRdv> extends Map<string, infer S> ? S : never;

type Onglet = 'planning' | 'a-venir' | 'a-preparer' | 'a-boucler' | 'non-confirmes' | 'plusieurs-jours' | 'passes' | 'annules';
type Genre = 'rdv' | 'call' | 'recontact' | 'google';
type Filtre = { genre: Genre | null; client: string | null };
type Aller = (m: Record<string, string | null>) => void;
const ONGLETS_RDV: { cle: Onglet; libelle: string }[] = [
  /* Teo, 07/12/2026 : le planning de toute la semaine en vue d'office ; les autres onglets sont des listes */
  { cle: 'planning', libelle: 'Planning' },
  { cle: 'a-venir', libelle: 'À venir' },
  { cle: 'a-preparer', libelle: 'À préparer' },
  { cle: 'a-boucler', libelle: 'À boucler' },
  { cle: 'plusieurs-jours', libelle: 'Plusieurs jours' },
  { cle: 'passes', libelle: 'Passés' },
  { cle: 'annules', libelle: 'Annulés' },
];
const VIDES: Record<Onglet, [string, string]> = {
  planning: ['Aucun rendez-vous', 'Aucun rendez-vous cette semaine.'],
  'a-venir': ['Aucun rendez-vous à venir', "Vous n'avez aucun rendez-vous à venir. Dès qu'un rendez-vous est posé dans l'agenda, il s'affiche ici."],
  'a-preparer': ['Aucune fiche à préparer', 'Les rendez-vous des sept prochains jours ont tous leur fiche. Un R1, une R2, un lancement ou une restitution sans fiche préparée s’affiche ici.'],
  'a-boucler': ['Rien à boucler', 'Chaque rendez-vous de vente des quinze derniers jours a son compte rendu écrit, relu et son mail de suivi parti.'],
  'non-confirmes': ['Aucun rendez-vous non confirmé', "Vous n'avez aucun rendez-vous non confirmé. Les rendez-vous provisoires, ou dont un invité n'a pas répondu, s'afficheront ici."],
  'plusieurs-jours': ['Aucun rendez-vous sur plusieurs jours', "Vous n'avez aucun rendez-vous sur plusieurs jours. Dès qu'une journée entière dure plus d'un jour, elle s'affiche ici."],
  passes: ['Aucun rendez-vous passé', "Vous n'avez aucun rendez-vous passé. Vos rendez-vous passés s'afficheront ici."],
  annules: ['Aucun rendez-vous annulé', "Vous n'avez aucun rendez-vous annulé. Vos rendez-vous annulés s'afficheront ici."],
};
const GENRES: { cle: Genre; libelle: string }[] = [
  { cle: 'rdv', libelle: TYPES_RDV.rdv.nom },
  { cle: 'call', libelle: TYPES_RDV.call.nom },
  { cle: 'recontact', libelle: TYPES_RDV.recontact.nom },
  { cle: 'google', libelle: 'Google Agenda' },
];
const libGenre = (g: Genre) => GENRES.find((x) => x.cle === g)?.libelle ?? 'Autres';

const JOUR = 86_400_000;
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const JOURS_COURTS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const num = (iso: string) => {
  const [a, m, j] = iso.slice(0, 10).split('-').map(Number);
  return Math.floor(Date.UTC(a, (m || 1) - 1, j || 1) / JOUR);
};
const iso = (n: number) => new Date(n * JOUR).toISOString().slice(0, 10);
const plusJours = (jour: string, n: number) => iso(num(jour) + n);
const rangJour = (jour: string) => (num(jour) + 3) % 7;
const lundiDe = (jour: string) => iso(num(jour) - rangJour(jour));
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;
const morceaux = (jour: string) => {
  const [a, m, j] = jour.split('-').map(Number);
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
  if (r.journee) return 'Toute la journée';
  const hd = heureLocale(r.debut);
  const hf = heureLocale(r.fin);
  if (hf <= '13:00') return `Matin, ${hd} - ${hf}`;
  if (hd >= '12:00') return `Après-midi, ${hd} - ${hf}`;
  return `${hd} - ${hf}`;
}
const debutDe = (r: RendezVous) => jourLocal(r.debut);
const finDe = (r: RendezVous) => jourLocal(r.fin);
const nonConfirme = (r: RendezVous) => r.statut === 'provisoire' || r.invites.some((i) => i.reponse === 'attente' || i.reponse === 'peut-etre');
/* les teintes de src/lib (vert, ambre, rouge, gris) sur les badges de la référence */
type Marque = { texte: string; teinte: string };
const COULEUR: Record<string, TeinteBadge> = { vert: 'emeraude', ambre: 'ambre', rouge: 'rouge', gris: 'neutre' };
const couleur = (teinte: string): TeinteBadge => COULEUR[teinte] ?? 'neutre';
const PASTILLE: Record<string, Marque> = {
  confirme: { texte: 'Confirmé', teinte: 'vert' },
  provisoire: { texte: 'Provisoire', teinte: 'ambre' },
  attente: { texte: 'Sans réponse', teinte: 'ambre' },
  annule: { texte: 'Annulé', teinte: 'rouge' },
};
const pastilleDe = (r: RendezVous) => (r.statut === 'annule' ? PASTILLE.annule : r.statut === 'provisoire' ? PASTILLE.provisoire : r.invites.some((i) => i.reponse === 'attente' || i.reponse === 'peut-etre') ? PASTILLE.attente : PASTILLE.confirme);
const REPONSE: Record<NonNullable<InviteRdv['reponse']>, string> = { oui: 'a accepté', non: 'a décliné', 'peut-etre': 'peut-être', attente: "n'a pas répondu" };
const nomInvite = (i: InviteRdv) => i.nom ?? i.email;
const carte = (lieu: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lieu)}`;

/* ——— en clair, et en .ics ——— */
const enClair = (r: RendezVous) => `- ${jours(debutDe(r), finDe(r))}, ${plage(r).toLowerCase()} : ${r.titre}${r.lieu ? ` (${r.lieu})` : ''}${r.visio ? ` · ${r.visio}` : ''}`;
function ics(lignes: RendezVous[]): string {
  const echap = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
  const d = (j: string) => j.replace(/-/g, '');
  const t = (x: string) => new Date(x).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const ev = lignes.map((r) =>
    [
      'BEGIN:VEVENT',
      `UID:${r.id}@omega-teo`,
      `DTSTAMP:${t(new Date().toISOString())}`,
      ...(r.journee ? [`DTSTART;VALUE=DATE:${d(r.debut)}`, `DTEND;VALUE=DATE:${d(plusJours(r.fin, 1))}`] : [`DTSTART:${t(r.debut)}`, `DTEND:${t(r.fin)}`]),
      `SUMMARY:${echap(r.titre)}`,
      ...(r.lieu ? [`LOCATION:${echap(r.lieu)}`] : []),
      ...(r.description || r.visio ? [`DESCRIPTION:${echap([r.description, r.visio].filter(Boolean).join('\n'))}`] : []),
      'END:VEVENT',
    ].join('\r\n'),
  );
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Omega//Mon espace//FR', ...ev, 'END:VCALENDAR'].join('\r\n');
}
function telecharger(nom: string, texte: string) {
  const url = URL.createObjectURL(new Blob([texte], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nom;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* le choix « Mon agenda » / « Toute l'équipe » tient quand on quitte l'agenda puis qu'on y revient */
const memoire = { equipe: false };
const retenirEquipe = (oui: boolean) => {
  memoire.equipe = oui;
};
/* l'adresse de la page (« #/agenda?onglet=…&vue=… ») */
const lireParams = () => new URLSearchParams(location.hash.split('?')[1] ?? '');

/* l'étape du rendez-vous et où il en est (src/lib/agenda.js) : « R2 · Fiche à préparer », « R1 · CR à écrire », « En cours » */
function marqueSuivi(s: Suivi | null): string | null {
  if (!s) return null;
  const etat = s.moment === 'pendant' ? 'En cours' : s.aPreparer ? 'Fiche à préparer' : s.aBoucler ? `CR ${(s.libelleCr ?? '').toLowerCase()}` : s.moment === 'avant' && s.etatFiche === 'prete' ? 'Fiche prête' : null;
  return [s.libelleEtape, etat].filter(Boolean).join(' · ') || null;
}

const I = { 'aria-hidden': true } as const;

export function AgendaEfferd() {
  useRoute(); /* relit la page quand l'ancre change */
  const etat = useEtat();
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans (FournisseurInterface)
  const maintenant = useMaintenant();
  const lienGoogle = useGoogle();
  const google = useAgendaGoogle(etat.rdv);
  const params = lireParams();
  const chemin = '/agenda';
  const toast = (texte: string, teinte?: 'vert' | 'rouge') => dire(texte, { erreur: teinte === 'rouge' });
  const du = useMemo(() => aujourdhuiIso(), []);
  const [equipe, setEquipeVue] = useState(memoire.equipe);
  const setEquipe = (oui: boolean) => {
    retenirEquipe(oui);
    setEquipeVue(oui);
  };
  const googleActif = !!(lienGoogle.relie && lienGoogle.agenda);
  const ongletParam = params.get('onglet');
  /* sans onglet, le planning ; l'ancienne adresse « ?vue=liste » garde la liste */
  const onglet: Onglet = ONGLETS_RDV.some((o) => o.cle === ongletParam) ? (ongletParam as Onglet) : params.get('vue') === 'liste' ? 'a-venir' : 'planning';
  /* le planning montre toute l'équipe, une ligne par personne : le détail d'un rendez-vous s'ouvre quel qu'il soit */
  const voirTout = equipe || onglet === 'planning';
  const parId = useMemo(() => new Map<string, LigneClient>(etat.clients.map((c: LigneClient) => [c.id, c])), [etat.clients]);
  const suivis = useMemo(() => suiviDesRdv(etat), [etat]);
  /* les rendez-vous de l'app puis, Google relié, les événements de Google Agenda qui n'y sont pas */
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
          statut: r.annule_le ? 'annule' : 'confirme',
          lien: null,
          agenda: "Agenda de l'app",
          origine: 'app',
          genre: r.type === 'call' || r.type === 'recontact' ? r.type : 'rdv',
          client: client ? { id: client.id, nom: client.nom } : null,
          fait: !!r.fait,
          qui: r.associe || (r.avec_teo ? 'Teo' : null),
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
        statut: 'confirme',
        lien: e.lien_google || null,
        agenda: 'Google Agenda',
        origine: 'google',
        genre: 'google',
        client: null,
        fait: false,
        qui: e.organisateur || 'Vous',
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
    return `${chemin}${s ? `?${s}` : ''}`;
  };
  const aller: Aller = (modif) => naviguer(lien(modif));
  const genreParam = params.get('genre');
  const filtre: Filtre = { genre: GENRES.some((g) => g.cle === genreParam) ? (genreParam as Genre) : null, client: params.get('client') };
  const filtreActif = !!(filtre.genre || filtre.client);
  const vue = onglet === 'planning' ? 'calendrier' : 'liste';

  /* Google : un mois en arrière et quatre en avant (src/google/agenda.js) */
  useEffect(() => {
    if (googleActif) void assurer();
  }, [googleActif]);
  /* le planning en vue d'office : un clic sur un rendez-vous ouvre son détail ici, sa troisième ligne dit son étape */
  const ouvrirSource = useCallback((r: RdvPlanning) => {
    const p = lireParams();
    p.set('rdv', r.id);
    naviguer(`/agenda?${p.toString()}`);
  }, []);
  const marqueSource = useCallback((r: RdvPlanning) => (r.annule_le ? null : marqueSuivi(suivis.get(r.id) ?? null)), [suivis]);

  const clients = useMemo(() => {
    const m = new Map<string, string>();
    for (const r of toutes) if (r.client && !m.has(r.client.id)) m.set(r.client.id, r.client.nom);
    return [...m.entries()].map(([id, nom]) => ({ id, nom })).sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  }, [toutes]);
  const garde = (r: RendezVous) => (!filtre.genre || r.genre === filtre.genre) && (!filtre.client || r.client?.id === filtre.client);
  const filtrees = toutes.filter(garde);
  const parDate = (a: RendezVous, b: RendezVous) => a.debut.localeCompare(b.debut) || a.titre.localeCompare(b.titre, 'fr');
  const dansOnglet = (o: Onglet) =>
    filtrees
      .filter((r) => {
        if (o === 'annules') return r.statut === 'annule';
        if (r.statut === 'annule') return false;
        if (o === 'a-preparer') return !!r.suivi?.aPreparer;
        if (o === 'a-boucler') return !!r.suivi?.aBoucler;
        if (o === 'passes') return finDe(r) < du || (!r.journee && Date.parse(r.fin) < Date.now() && finDe(r) <= du);
        if (finDe(r) < du) return false;
        if (o === 'non-confirmes') return nonConfirme(r);
        if (o === 'plusieurs-jours') return debutDe(r) < finDe(r);
        return true;
      })
      .sort((a, b) =>
        o === 'a-boucler' ? (a.suivi?.echeance?.getTime() ?? 0) - (b.suivi?.echeance?.getTime() ?? 0) || parDate(a, b) : o === 'passes' || o === 'annules' ? -parDate(a, b) : parDate(a, b),
      );
  const lignes = dansOnglet(onglet === 'planning' ? 'a-venir' : onglet);
  const nbNonConfirmes = toutes.filter((r) => r.statut !== 'annule' && nonConfirme(r) && finDe(r) >= du).length;
  const ouverte = toutes.find((r) => params.get('rdv') === r.id) ?? null;
  const ouvrir = (r: RendezVous | null) => aller({ rdv: r?.id ?? null });

  const [choisis, setChoisis] = useState<string[]>([]);
  const vusChoisis = lignes.filter((r) => choisis.includes(r.id));

  const copierLignes = async (ls: RendezVous[], titre: string) => {
    await copier([titre, ...ls.map(enClair)].join('\n'));
    toast(`${pluriel(ls.length, 'ligne')} copiée${ls.length > 1 ? 's' : ''}.`, 'vert');
  };
  const agenda = (ls: RendezVous[], nom: string) => {
    telecharger(`${nom}.ics`, ics(ls));
    toast(`${pluriel(ls.length, 'rendez-vous')} au format agenda (.ics).`, 'vert');
  };
  const nomFiltre = (f: Filtre) => [f.genre ? libGenre(f.genre) : null, f.client ? (clients.find((c) => c.id === f.client)?.nom ?? 'Client') : null].filter(Boolean).join(' · ');

  /* le menu d'un rendez-vous : le rendez-vous, l'ajouter à un calendrier, ce que l'app en fait */
  const sectionsRdv = (r: RendezVous): SectionMenu[] => {
    const leRdv: ElementMenu[] = [];
    if (r.origine === 'app') leRdv.push({ id: 'modifier', texte: 'Modifier le rendez-vous', icone: <Pencil {...I} />, faire: () => ui.ouvrirRdv(r.source) });
    if (r.lien) leRdv.push({ id: 'google', texte: 'Ouvrir dans Google Agenda', icone: <ExternalLink {...I} />, href: r.lien });
    if (r.visio) leRdv.push({ id: 'visio', texte: 'Rejoindre la visio', icone: <Video {...I} />, href: r.visio });
    if (r.lieu) leRdv.push({ id: 'carte', texte: 'Voir le lieu sur une carte', icone: <MapPin {...I} />, href: carte(r.lieu) });
    const calendrier: ElementMenu[] = [
      { id: 'ics', texte: 'Télécharger (.ics)', icone: <Calendar {...I} />, faire: () => agenda([r], `rdv-${debutDe(r)}`) },
      { id: 'texte', texte: 'Copier en texte', icone: <Copy {...I} />, faire: () => void copierLignes([r], r.titre) },
    ];
    const app: ElementMenu[] = [];
    if (r.client) app.push({ id: 'fiche-client', texte: 'Ouvrir la fiche du client', icone: <UserPlus {...I} />, href: `/clients/${r.client.id}` });
    if (r.suivi?.ficheHref && r.statut !== 'annule')
      app.push({ id: 'fiche-rdv', texte: r.suivi.etatFiche === 'a-preparer' && r.suivi.moment === 'avant' ? 'Préparer la fiche du rendez-vous' : 'Ouvrir la fiche du rendez-vous', icone: <FileText {...I} />, href: r.suivi.ficheHref });
    if (r.suivi && r.statut !== 'annule' && r.suivi.moment === 'avant' && r.genre !== 'recontact' && r.suivi.client?.email) app.push({ id: 'rappel', texte: 'Préparer le mail de rappel', icone: <Bell {...I} />, href: `/mail?rappel=${r.id}` });
    app.push({ id: 'nouveau', texte: r.client ? 'Nouveau rendez-vous avec ce client' : 'Nouveau rendez-vous', icone: <Plus {...I} />, faire: () => ui.nouveauRdv(r.client ? { client_id: r.client.id } : {}) });
    return [
      { id: 'rdv', titre: 'Le rendez-vous', elements: leRdv },
      { id: 'calendrier', titre: 'Ajouter au calendrier', elements: calendrier },
      { id: 'app', titre: "Dans l'app", elements: app },
    ];
  };

  /* ce que la page dit de Google : une alerte seulement s'il manque quelque chose */
  const note =
    lienGoogle.configure && !lienGoogle.relie ? (
      <Alerte titre="Google Agenda n'est pas relié." action={<Bouton variante="outline" taille="xs" onClick={() => void tenter(() => relier(etat.compte?.email))}>Relier Google Agenda</Bouton>}>
        L&apos;agenda montre les rendez-vous de l&apos;app ; relié, il y ajoute ceux de Google Agenda.
      </Alerte>
    ) : googleActif && google.erreur ? (
      <Alerte rouge titre="Google injoignable." action={<Bouton variante="outline" taille="xs" onClick={() => void tenter(relire, 'Agenda Google relu')}>Réessayer</Bouton>}>
        {google.erreur}
      </Alerte>
    ) : null;
  const clFiltre = filtre.client ? (clients.find((c) => c.id === filtre.client) ?? null) : null;

  /* la semaine en tête : combien de rendez-vous, le prochain, ce qui reste à préparer et à boucler */
  const lundi = lundiDe(du);
  const dimanche = plusJours(lundi, 6);
  const vivants = toutes.filter((r) => r.statut !== 'annule');
  const deLaSemaine = vivants.filter((r) => !r.journee && debutDe(r) >= lundi && debutDe(r) <= dimanche);
  const duJour = deLaSemaine.filter((r) => debutDe(r) === du).length;
  const avecClients = deLaSemaine.filter((r) => r.client && r.genre !== 'recontact').length;
  const prochain = vivants.filter((r) => !r.journee && r.client && r.genre !== 'recontact' && Date.parse(r.debut) > maintenant).sort(parDate)[0] ?? null;
  const nbPreparer = vivants.filter((r) => r.suivi?.aPreparer).length;
  const nbBoucler = vivants.filter((r) => r.suivi?.aBoucler).length;
  const nbRelances = relancesAffichees(etat.relances || [], du).aFaire.length;
  const quandProchain = prochain ? (debutDe(prochain) === du ? "Aujourd'hui" : debutDe(prochain) === plusJours(du, 1) ? 'Demain' : jourCourt(prochain.debut)) : null;
  const aFaire = [
    nbPreparer ? (nbPreparer > 1 ? `${nbPreparer} fiches à préparer` : '1 fiche à préparer') : null,
    nbBoucler ? (nbBoucler > 1 ? `${nbBoucler} comptes rendus à boucler` : '1 compte rendu à boucler') : null,
    nbRelances ? (nbRelances > 1 ? `${nbRelances} relances à valider` : '1 relance à valider') : null,
  ].filter(Boolean) as string[];

  const precedente = (() => {
    const i = ouverte ? lignes.findIndex((x) => x.id === ouverte.id) : -1;
    return i > 0 ? () => ouvrir(lignes[i - 1]) : null;
  })();
  const suivante = (() => {
    const i = ouverte ? lignes.findIndex((x) => x.id === ouverte.id) : -1;
    return i >= 0 && i < lignes.length - 1 ? () => ouvrir(lignes[i + 1]) : null;
  })();

  return (
    <div className="efd flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto p-4">
      <h1 className="sr-only">Agenda</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Cette semaine
              <Indice libelle="À propos : Cette semaine" texte="Les rendez-vous du lundi au dimanche, journées entières exclues ; « avec des clients » : ceux qui ont une fiche client et ne sont pas un rappel." />
            </CarteTitre>
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            <Chiffre>{deLaSemaine.length}</Chiffre>
            <span className="min-w-0 truncate text-muted-foreground text-xs tabular-nums">
              rendez-vous{duJour ? `, dont ${duJour} aujourd'hui` : ''}
              {avecClients ? ` · ${avecClients} avec des clients` : ''}
            </span>
          </CarteContenu>
        </Carte>
        <Carte>
          <CarteEntete>
            <CarteTitre>
              Prochain rendez-vous
              <Indice libelle="À propos : Prochain rendez-vous" texte="Le prochain rendez-vous avec un client, hors rappels : un clic l'ouvre." />
            </CarteTitre>
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            {prochain ? (
              <>
                <button type="button" className="shrink-0 cursor-pointer whitespace-nowrap text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" title={`Ouvrir : ${prochain.titre}`} onClick={() => ouvrir(prochain)}>
                  <Chiffre>{quandProchain}</Chiffre>
                </button>
                <span className="min-w-0 truncate text-muted-foreground text-xs tabular-nums">{[heure(prochain.debut), prochain.client?.nom, prochain.suivi?.libelleEtape].filter(Boolean).join(' · ')}</span>
              </>
            ) : (
              <>
                <Chiffre>—</Chiffre>
                <span className="min-w-0 truncate text-muted-foreground text-xs">Aucun rendez-vous client à venir</span>
              </>
            )}
          </CarteContenu>
        </Carte>
        <Carte>
          <CarteEntete>
            <CarteTitre>
              À préparer et à boucler
              <Indice libelle="À propos : À préparer et à boucler" texte="Les fiches des rendez-vous qui viennent, les comptes rendus et les mails de suivi des rendez-vous passés, et les relances à valider." />
            </CarteTitre>
            <Deroulant
              libelle="Ce qui reste à faire"
              titre="Ce qui reste à faire"
              variante="ghost"
              taille="icon-sm"
              className="-my-2 text-muted-foreground"
              placement="bottom end"
              declencheur={<EllipsisVertical {...I} />}
              sections={[
                {
                  id: 'faire',
                  elements: [
                    { id: 'preparer', texte: `Fiches à préparer (${nbPreparer})`, icone: <FileText {...I} />, href: lien({ onglet: 'a-preparer', page: null, rdv: null }) },
                    { id: 'boucler', texte: `Comptes rendus à boucler (${nbBoucler})`, icone: <Mic {...I} />, href: lien({ onglet: 'a-boucler', page: null, rdv: null }) },
                    { id: 'relances', texte: `Relances à valider (${nbRelances})`, icone: <Bell {...I} />, href: '/relances' },
                  ],
                },
              ]}
            />
          </CarteEntete>
          <CarteContenu className="flex flex-row items-baseline gap-2">
            <Chiffre>{nbPreparer + nbBoucler}</Chiffre>
            <span className="min-w-0 truncate text-muted-foreground text-xs" title={aFaire.join(' · ')}>
              {aFaire.length ? aFaire.join(' · ') : 'Rien à préparer ni à boucler.'}
            </span>
          </CarteContenu>
        </Carte>
      </div>

      <div className="flex min-w-0 items-center gap-2 border-b">
        <div data-slot="tabs" data-orientation="horizontal" className="cn-tabs group/tabs flex min-w-0 data-horizontal:flex-col">
          <nav aria-label="Rendez-vous" data-slot="tabs-list" data-variant="line" data-orientation="horizontal" className={cx(ONGLETS, 'h-10 w-fit max-w-full gap-1 overflow-x-auto bg-transparent')} style={{ justifyContent: 'flex-start' }}>
            {ONGLETS_RDV.map((o) => (
              <Link key={o.cle} href={lien({ onglet: o.cle === 'planning' ? null : o.cle, page: null, vue: null, rdv: null })} data-slot="tabs-trigger" data-state={onglet === o.cle ? 'active' : 'inactive'} aria-current={onglet === o.cle ? 'page' : undefined} className={ONGLET_LIGNE}>
                {o.libelle}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {note}

      {vue === 'calendrier' ? (
        <PlanningEfferd route={{ lundi: params.get('lundi'), densite: params.get('densite'), type: params.get('type') }} chemin="/agenda" ouvrirRdv={ouvrirSource} marque={marqueSource} />
      ) : (
        <Carte className="min-w-0 shrink-0">
          <CarteEntete className="flex-wrap gap-2">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <FiltreRdv filtre={filtre} clients={clients} aller={aller} />
              {filtre.genre ? <Puce libelle={libGenre(filtre.genre)} retirer={() => aller({ genre: null })} /> : null}
              {filtre.client ? <Puce libelle={`Client : ${clFiltre?.nom ?? 'inconnu'}`} retirer={() => aller({ client: null })} /> : null}
            </div>
            <div data-slot="card-action" className="flex items-center gap-2">
              <Deroulant
                libelle="Agenda affiché"
                placement="bottom end"
                declencheur={
                  <>
                    {equipe ? "Toute l'équipe" : 'Mon agenda'}
                    <ChevronsUpDown {...I} data-icon="inline-end" />
                  </>
                }
                sections={[
                  {
                    id: 'affiche',
                    titre: 'Agenda affiché',
                    choix: 'unique',
                    coches: [equipe ? 'equipe' : 'moi'],
                    elements: [
                      { id: 'moi', texte: 'Mon agenda', faire: () => setEquipe(false) },
                      { id: 'equipe', texte: "Toute l'équipe", faire: () => setEquipe(true) },
                    ],
                  },
                  {
                    id: 'export',
                    elements: lignes.length
                      ? [
                          { id: 'copier', texte: "Copier l'agenda affiché", icone: <Copy {...I} />, faire: () => void copierLignes(lignes, `Agenda — ${ONGLETS_RDV.find((o) => o.cle === onglet)?.libelle}${filtreActif ? ` (${nomFiltre(filtre)})` : ''}`) },
                          { id: 'ics', texte: 'Télécharger (.ics)', icone: <Calendar {...I} />, faire: () => agenda(lignes, 'agenda') },
                        ]
                      : [{ id: 'rien', texte: "Rien d'affiché.", desactive: true }],
                  },
                  {
                    id: 'google',
                    elements: [
                      ...(googleActif
                        ? [
                            { id: 'ouvrir-google', texte: 'Ouvrir Google Agenda', icone: <ExternalLink {...I} />, href: 'https://calendar.google.com/' },
                            { id: 'relire', texte: "Relire l'agenda", icone: <Check {...I} />, faire: () => void tenter(relire, 'Agenda Google relu') },
                          ]
                        : lienGoogle.configure && !lienGoogle.relie
                          ? [{ id: 'relier', texte: 'Relier Google Agenda', icone: <Link2 {...I} />, faire: () => void tenter(() => relier(etat.compte?.email)) }]
                          : []),
                      { id: 'nouveau', texte: 'Nouveau rendez-vous', icone: <Plus {...I} />, faire: () => ui.nouveauRdv({}) },
                    ],
                  },
                ]}
              />
              <div role="radiogroup" aria-label="Affichage" data-slot="toggle-group" data-variant="outline" data-size="sm" data-spacing="0" className="cn-toggle-group group/toggle-group flex w-fit items-center">
                <BoutonVue actif={vue === 'liste'} libelle="Liste" onClick={() => aller({ onglet: onglet, vue: null, page: null })}>
                  <List {...I} />
                </BoutonVue>
                <BoutonVue actif={false} libelle="Calendrier" onClick={() => aller({ onglet: null, vue: null, page: null })}>
                  <Calendar {...I} />
                </BoutonVue>
              </div>
            </div>
          </CarteEntete>
          <CarteContenu>
            {!lignes.length ? (
              <div data-slot="empty" className="cn-empty flex min-w-0 flex-1 flex-col items-center justify-center border text-center">
                <div data-slot="empty-header" className="cn-empty-header flex max-w-sm flex-col items-center">
                  <div data-slot="empty-icon" data-variant="icon" className="cn-empty-media cn-empty-media-icon flex shrink-0 items-center justify-center">
                    <Calendar {...I} />
                  </div>
                  <div data-slot="empty-title" className="cn-empty-title">
                    {VIDES[onglet][0]}
                  </div>
                  <div data-slot="empty-description" className="cn-empty-description text-muted-foreground">
                    {filtreActif ? `Rien pour ce filtre (${nomFiltre(filtre)}). ` : VIDES[onglet][1]}
                  </div>
                </div>
              </div>
            ) : (
              <Liste
                onglet={onglet}
                lignes={lignes}
                du={du}
                ouverte={ouverte}
                ouvrir={ouvrir}
                choisis={choisis}
                setChoisis={setChoisis}
                page={Math.max(1, Number(params.get('page')) || 1)}
                parPage={[10, 25, 50].includes(Number(params.get('n'))) ? Number(params.get('n')) : 10}
                aller={aller}
                filtrer={(id) => aller({ client: id, page: null })}
                sectionsRdv={sectionsRdv}
              />
            )}
          </CarteContenu>
        </Carte>
      )}

      {vusChoisis.length ? (
        <div className="fixed inset-x-0 z-50 flex justify-center" style={{ bottom: 16 }}>
          <div role="toolbar" aria-label="Sélection" className="efd flex items-center gap-2 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
            <span className="px-2 text-sm tabular-nums">
              {pluriel(vusChoisis.length, 'ligne')} sélectionnée{vusChoisis.length > 1 ? 's' : ''}
            </span>
            <Bouton variante="ghost" taille="sm" onClick={() => void copierLignes(vusChoisis, 'Agenda — sélection')}>
              <Copy {...I} data-icon="inline-start" />
              Copier
            </Bouton>
            <Bouton variante="ghost" taille="sm" onClick={() => agenda(vusChoisis, 'rendez-vous')}>
              <Calendar {...I} data-icon="inline-start" />
              Ajouter au calendrier
            </Bouton>
            <Bouton variante="ghost" taille="icon-sm" aria-label="Tout désélectionner" title="Tout désélectionner" onClick={() => setChoisis([])}>
              <X {...I} />
            </Bouton>
          </div>
        </div>
      ) : null}

      {ouverte ? (
        <Detail
          r={ouverte}
          du={du}
          fermer={() => ouvrir(null)}
          precedente={precedente}
          suivante={suivante}
          sections={sectionsRdv(ouverte)}
          copierLigne={() => void copierLignes([ouverte], ouverte.titre)}
          filtrer={(id) => aller({ client: id, page: null })}
          modifier={() => ui.ouvrirRdv(ouverte.source)}
          caler={() => ui.nouveauRdv(ouverte.client ? { client_id: ouverte.client.id } : {})}
        />
      ) : null}
      {nbNonConfirmes ? (
        <span className="sr-only">
          {pluriel(nbNonConfirmes, 'rendez-vous')} non confirmé{nbNonConfirmes > 1 ? 's' : ''}
        </span>
      ) : null}
    </div>
  );
}

/* ——— petits morceaux ——— */

/** L'Alert de la référence (nova) : une icône, un titre, une phrase, et son bouton à droite. */
function Alerte({ titre, children, action, rouge = false }: { titre: string; children: ReactNode; action?: ReactNode; rouge?: boolean }) {
  return (
    <div role="status" data-slot="alert" className={cx('cn-alert group/alert relative grid w-full', rouge ? 'cn-alert-variant-destructive' : 'cn-alert-variant-default')}>
      <Info {...I} />
      <div data-slot="alert-title" className="cn-alert-title">
        {titre}
      </div>
      <div data-slot="alert-description" className="cn-alert-description">
        {children}
      </div>
      {action ? (
        <div data-slot="alert-action" className="cn-alert-action">
          {action}
        </div>
      ) : null}
    </div>
  );
}

/** Un élément du groupe de bascules (ToggleGroup « outline » de la référence). */
function BoutonVue({ actif, libelle, onClick, children }: { actif: boolean; libelle: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={actif}
      aria-label={libelle}
      title={libelle}
      data-slot="toggle-group-item"
      data-state={actif ? 'on' : 'off'}
      data-variant="outline"
      data-size="sm"
      data-spacing="0"
      className="cn-toggle cn-toggle-variant-outline cn-toggle-size-sm cn-toggle-group-item group/toggle inline-flex shrink-0 items-center justify-center whitespace-nowrap outline-none focus:z-10 focus-visible:z-10 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/** Une puce de filtre : son nom, et la croix qui le retire. */
function Puce({ libelle, retirer }: { libelle: string; retirer: () => void }) {
  return (
    <Bouton variante="secondary" taille="xs" aria-label={`Retirer le filtre ${libelle}`} title="Retirer ce filtre" onClick={retirer}>
      {libelle}
      <X {...I} data-icon="inline-end" />
    </Bouton>
  );
}

/* Le filtre : la Command de la référence dans un Popover. D'abord la famille (genre, client), puis ses valeurs ; un
   choix déjà fait se retire d'un clic, comme dans le filtre d'avant. La flèche du bas et du haut, puis Entrée, choisissent. */
function FiltreRdv({ filtre, clients, aller }: { filtre: Filtre; clients: { id: string; nom: string }[]; aller: Aller }) {
  const [ouvert, setOuvert] = useState(false);
  const [etape, setEtape] = useState<'genre' | 'client' | null>(null);
  const [cherche, setCherche] = useState('');
  const [actif, setActif] = useState(0);
  const fermer = () => {
    setOuvert(false);
    setEtape(null);
    setCherche('');
    setActif(0);
  };
  const aEtape = (e: 'genre' | 'client' | null) => {
    setEtape(e);
    setCherche('');
    setActif(0);
  };
  const q = cherche.trim().toLocaleLowerCase('fr');
  const familles = [
    { cle: 'genre' as const, libelle: 'Genre de rendez-vous', icone: <Tag {...I} /> },
    { cle: 'client' as const, libelle: 'Client', icone: <UserPlus {...I} /> },
  ];
  type Choix = { cle: string; libelle: string; icone?: ReactNode; coche?: boolean; faire: () => void };
  const valeurs = etape === 'genre' ? GENRES.map((g) => ({ id: g.cle as string, nom: g.libelle, actif: filtre.genre === g.cle })) : etape === 'client' ? clients.map((c) => ({ id: c.id, nom: c.nom, actif: filtre.client === c.id })) : [];
  const choix: Choix[] = etape
    ? [
        { cle: 'retour', libelle: familles.find((f) => f.cle === etape)!.libelle, icone: <ChevronLeft {...I} />, faire: () => aEtape(null) },
        ...valeurs
          .filter((v) => !q || v.nom.toLocaleLowerCase('fr').includes(q))
          .map((v) => ({
            cle: v.id,
            libelle: v.nom,
            coche: v.actif,
            faire: () => {
              aller({ [etape]: v.actif ? null : v.id, page: null });
              fermer();
            },
          })),
      ]
    : familles.filter((f) => !q || f.libelle.toLocaleLowerCase('fr').includes(q)).map((f) => ({ cle: f.cle, libelle: f.libelle, icone: f.icone, faire: () => aEtape(f.cle) }));
  const i = Math.min(actif, Math.max(0, choix.length - 1));
  return (
    <DialogTrigger isOpen={ouvert} onOpenChange={(o) => (o ? setOuvert(true) : fermer())}>
      <BoutonAria data-slot="button" data-variant="outline" data-size="sm" className={classesBouton('outline', 'sm')}>
        <ListFilter {...I} data-icon="inline-start" />
        Filtrer
      </BoutonAria>
      <Popover placement="bottom start" offset={4} className="efd cn-popover-content z-50 flex w-72 flex-col p-0 outline-none">
        <Dialog aria-label="Filtrer" className="outline-none">
          <div data-slot="command" className="cn-command flex size-full flex-col overflow-hidden">
            <div data-slot="command-input-wrapper" className="cn-command-input-wrapper">
              <div data-slot="input-group" role="group" className="cn-input-group cn-command-input-group group/input-group relative flex w-full min-w-0 items-center outline-none">
                <input
                  autoFocus
                  data-slot="command-input"
                  className="cn-command-input cn-input-group-input w-full min-w-0 flex-1 outline-none placeholder:text-muted-foreground"
                  value={cherche}
                  placeholder={etape ? 'Chercher…' : 'Chercher un filtre…'}
                  aria-label="Chercher"
                  onChange={(e) => {
                    setCherche(e.target.value);
                    setActif(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                      e.preventDefault();
                      if (choix.length) setActif((i + (e.key === 'ArrowDown' ? 1 : -1) + choix.length) % choix.length);
                    } else if (e.key === 'Enter' && choix[i]) {
                      e.preventDefault();
                      choix[i].faire();
                    }
                  }}
                />
                <div data-slot="input-group-addon" data-align="inline-start" className="cn-input-group-addon cn-input-group-addon-align-inline-start order-first flex items-center justify-center select-none" aria-hidden="true">
                  <Search />
                </div>
              </div>
            </div>
            <div data-slot="command-list" className="cn-command-list overflow-x-hidden overflow-y-auto">
              {choix.length ? (
                <div data-slot="command-group" className="cn-command-group">
                  {choix.map((c, k) => (
                    <button
                      key={c.cle}
                      type="button"
                      data-slot="command-item"
                      data-selected={k === i}
                      aria-pressed={c.coche}
                      className="cn-command-item relative flex w-full select-none text-left outline-none"
                      onMouseMove={() => setActif(k)}
                      onClick={c.faire}
                    >
                      {c.icone}
                      <span className="min-w-0 flex-1 truncate">{c.libelle}</span>
                      {c.coche !== undefined ? <Check {...I} className={cx('ms-auto', !c.coche && 'opacity-0')} /> : null}
                    </button>
                  ))}
                </div>
              ) : (
                <div data-slot="command-empty" className="cn-command-empty">
                  Aucun résultat.
                </div>
              )}
            </div>
          </div>
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}

/* ——— la liste : groupes (À venir), le tableau de la référence, le pied de pagination ——— */
type PropsListe = {
  onglet: Onglet;
  lignes: RendezVous[];
  du: string;
  ouverte: RendezVous | null;
  ouvrir: (r: RendezVous) => void;
  choisis: string[];
  setChoisis: (f: (c: string[]) => string[]) => void;
  page: number;
  parPage: number;
  aller: Aller;
  filtrer: (client: string) => void;
  sectionsRdv: (r: RendezVous) => SectionMenu[];
};
const GRILLE = { gridTemplateColumns: '1rem minmax(11rem,.9fr) minmax(0,1.1fr) minmax(0,1.5fr) auto' };

function Liste(props: PropsListe) {
  const { onglet, lignes, du, page, parPage } = props;
  const lg = useLg();
  const pagine = !['a-venir', 'a-preparer', 'a-boucler'].includes(onglet);
  const nbPages = Math.max(1, Math.ceil(lignes.length / parPage));
  const p = Math.min(page, nbPages);
  const vues = pagine ? lignes.slice((p - 1) * parPage, p * parPage) : lignes;
  const groupes: { titre: string | null; lignes: RendezVous[] }[] =
    onglet === 'a-venir'
      ? [
          { titre: "Aujourd'hui", lignes: vues.filter((r) => debutDe(r) <= du) },
          { titre: 'À suivre', lignes: vues.filter((r) => debutDe(r) > du) },
        ].filter((g) => g.lignes.length)
      : [{ titre: null, lignes: vues }];
  return (
    <div className="flex flex-col gap-4">
      {groupes.map((g) => (
        <div key={g.titre ?? 'tout'} className="flex flex-col gap-2">
          {g.titre ? <h3 className="px-3 text-muted-foreground text-xs">{g.titre}</h3> : null}
          <div className={TABLEAU} role="table" aria-label={g.titre ?? ONGLETS_RDV.find((o) => o.cle === onglet)?.libelle}>
            {lg ? (
              <div role="row" className={TABLEAU_TETE} style={GRILLE}>
                <span role="columnheader">
                  <span className="sr-only">Sélection</span>
                </span>
                <span role="columnheader">Quand</span>
                <span role="columnheader">Rendez-vous</span>
                <span role="columnheader">Où en est</span>
                <span role="columnheader">
                  <span className="sr-only">Actions</span>
                </span>
              </div>
            ) : null}
            {g.lignes.map((r) => (
              <LigneVue key={r.id} {...props} r={r} lg={lg} />
            ))}
          </div>
        </div>
      ))}
      {pagine ? (
        <div className="flex flex-wrap items-center justify-between gap-2 text-muted-foreground text-sm">
          <div className="flex items-center gap-2">
            <Deroulant
              libelle="Lignes par page"
              titre="Lignes par page"
              declencheur={
                <>
                  <span className="tabular-nums">{parPage}</span>
                  <ChevronsUpDown {...I} data-icon="inline-end" />
                </>
              }
              sections={[{ id: 'n', choix: 'unique', coches: [String(parPage)], elements: [10, 25, 50].map((k) => ({ id: String(k), texte: String(k), faire: () => props.aller({ n: k === 10 ? null : String(k), page: null }) })) }]}
            />
            <span>lignes par page</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="tabular-nums">
              {(p - 1) * parPage + 1}-{Math.min(p * parPage, lignes.length)} sur {lignes.length}
            </span>
            <Bouton variante="outline" taille="icon-sm" aria-label="Page précédente" title="Page précédente" disabled={p <= 1} onClick={() => props.aller({ page: p - 1 > 1 ? String(p - 1) : null })}>
              <ChevronLeft {...I} />
            </Bouton>
            <Bouton variante="outline" taille="icon-sm" aria-label="Page suivante" title="Page suivante" disabled={p >= nbPages} onClick={() => props.aller({ page: String(p + 1) })}>
              <ChevronRight {...I} />
            </Bouton>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function LigneVue({ r, onglet, du, ouverte, ouvrir, choisis, setChoisis, filtrer, sectionsRdv, lg }: PropsListe & { r: RendezVous; lg: boolean }) {
  const passe = onglet === 'passes';
  const debut = debutDe(r);
  const fin = finDe(r);
  const date = passe ? (fin === debut ? dateLongue(debut) : `${jours(debut, fin)} ${morceaux(fin).a}`) : jours(debut, fin);
  const choisi = choisis.includes(r.id);
  const surClic = (e: SourisReact) => {
    if ((e.target as HTMLElement).closest('a,button,input,select,[role=menu]')) return;
    ouvrir(r);
  };
  const restant = num(fin) - Math.max(num(debut), num(du)) + 1;
  const mention = r.statut === 'annule' || fin < du ? null : debut <= du ? (fin > du ? `En cours, jusqu'au ${jours(fin, fin)}` : "Aujourd'hui") : debut === plusJours(du, 1) ? 'Demain' : null;
  const pastille = nonConfirme(r) && r.statut !== 'annule' ? pastilleDe(r) : null;
  const premier = r.invites[0];
  /* l'étape du rendez-vous et où il en est : la fiche avant, « en cours » pendant, le compte rendu après */
  const s = r.statut === 'annule' ? null : r.suivi;
  const marques = [
    mention ? { texte: mention, teinte: mention === 'Demain' ? 'gris' : 'vert' } : null,
    pastille,
    s?.libelleEtape ? { texte: s.libelleEtape, teinte: 'gris' } : null,
    s?.etatFiche && s.moment === 'avant' ? ETATS_FICHE[s.etatFiche as keyof typeof ETATS_FICHE] : null,
    s?.moment === 'pendant' ? { texte: 'En cours', teinte: 'vert' } : null,
    s?.aBoucler ? { texte: `Compte rendu : ${(s.libelleCr ?? '').toLowerCase()}${s.rebours ? ` · ${s.rebours}` : ''}`, teinte: s.retard ? 'rouge' : 'ambre' } : null,
  ].filter((x): x is Marque => !!x);
  const geste = !s
    ? null
    : s.moment === 'pendant' && s.ficheHref
      ? { libelle: 'Ouvrir la salle', href: s.ficheHref }
      : onglet === 'a-boucler' && s.aBoucler
        ? s.mailHref
          ? { libelle: 'Envoyer le mail de suivi', href: s.mailHref }
          : { libelle: s.etapeCr === 'a_relire' ? 'Relire le compte rendu' : 'Écrire le compte rendu', href: s.crHref }
        : onglet === 'a-preparer' && s.aPreparer && s.ficheHref
          ? { libelle: 'Préparer la fiche', href: s.ficheHref }
          : null;

  const caseRdv = <Case coche={choisi} libelle={`Sélectionner : ${r.titre}`} basculer={() => setChoisis((c) => (choisi ? c.filter((x) => x !== r.id) : [...c, r.id]))} />;
  const ou = r.visio ? (
    <a href={r.visio} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-1 text-muted-foreground text-xs hover:text-foreground" title="Rejoindre la visio">
      <Video {...I} width={14} height={14} className="shrink-0" />
      <span className="truncate">{/meet\.google\./.test(r.visio) ? 'Google Meet' : 'Visio'}</span>
    </a>
  ) : r.lieu ? (
    <a href={carte(r.lieu)} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-1 text-muted-foreground text-xs hover:text-foreground" title={r.lieu}>
      <MapPin {...I} width={14} height={14} className="shrink-0" />
      <span className="truncate">{r.lieu}</span>
    </a>
  ) : null;
  const titre = (
    <button type="button" className={cx('min-w-0 truncate text-left font-medium text-sm hover:underline', r.statut === 'annule' && 'line-through')} onClick={() => ouvrir(r)}>
      {r.titre}
    </button>
  );
  const sous = (
    <span className="min-w-0 truncate text-muted-foreground text-xs">
      {libGenre(r.genre)}
      {r.client ? (
        <>
          {' · '}
          <button type="button" className="hover:text-foreground hover:underline" title={`Filtrer sur ${r.client.nom}`} onClick={() => filtrer(r.client!.id)}>
            {r.client.nom}
          </button>
        </>
      ) : premier ? (
        <>
          {' · '}
          {nomInvite(premier)}
          {r.invites.length > 1 ? ` et ${pluriel(r.invites.length - 1, 'autre')}` : ''}
        </>
      ) : null}
    </span>
  );
  const plus = (
    <>
      {r.description ? <span className="min-w-0 truncate text-muted-foreground text-xs">&quot;{r.description.length > 120 ? `${r.description.slice(0, 120)}…` : r.description}&quot;</span> : null}
      {onglet === 'plusieurs-jours' ? (
        <span className="inline-flex items-center gap-1 text-muted-foreground text-xs">
          <Calendar {...I} width={14} height={14} />
          {pluriel(restant, 'jour')} restant{restant > 1 ? 's' : ''}
        </span>
      ) : null}
    </>
  );
  const badges = marques.length ? (
    <span className="flex min-w-0 flex-wrap items-center gap-1.5">
      {marques.map((m) => (
        <Badge key={m.texte} couleur={couleur(m.teinte)}>
          {m.texte}
        </Badge>
      ))}
    </span>
  ) : null;
  const actions = (
    <span className="flex shrink-0 items-center justify-end gap-1">
      {geste ? (
        <Bouton href={geste.href} variante="outline" taille="xs">
          {geste.libelle}
        </Bouton>
      ) : null}
      {onglet === 'non-confirmes' && r.lien ? (
        <a className={classesBouton('outline', 'xs')} href={r.lien} target="_blank" rel="noreferrer">
          Dans Google Agenda
        </a>
      ) : null}
      <Deroulant libelle={`Actions : ${r.titre}`} titre={`Actions : ${r.titre}`} variante="ghost" taille="icon-sm" className="text-muted-foreground" placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={sectionsRdv(r)} />
    </span>
  );
  const ouverteIci = ouverte?.id === r.id;

  if (lg)
    return (
      <div role="row" className={cx(TABLEAU_RANGEE, 'cursor-pointer', ouverteIci && 'bg-muted/50')} onClick={surClic}>
        <div className={TABLEAU_LIGNE} style={GRILLE}>
          <span role="cell">{caseRdv}</span>
          <span role="cell" className="flex min-w-0 flex-col gap-0.5">
            <span className="font-medium text-sm">{date}</span>
            <span className="flex min-w-0 items-center gap-2">
              <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{plage(r)}</span>
              {ou}
            </span>
          </span>
          <span role="cell" className="flex min-w-0 flex-col items-start gap-0.5">
            {titre}
            {sous}
            {plus}
          </span>
          <span role="cell" className="min-w-0">
            {badges}
          </span>
          <span role="cell">{actions}</span>
        </div>
      </div>
    );
  return (
    <div role="row" className={cx(TABLEAU_RANGEE, ouverteIci && 'bg-muted/50')} onClick={surClic}>
      <div role="cell" className={TABLEAU_PILE}>
        <div className="flex items-start gap-3">
          {caseRdv}
          <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
            {titre}
            {sous}
          </span>
          <Deroulant libelle={`Actions : ${r.titre}`} titre={`Actions : ${r.titre}`} variante="ghost" taille="icon-sm" className="text-muted-foreground" placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={sectionsRdv(r)} />
        </div>
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-sm">
            {date} · <span className="text-muted-foreground tabular-nums">{plage(r)}</span>
          </span>
          {ou}
          {plus}
        </span>
        {badges}
        {geste || (onglet === 'non-confirmes' && r.lien) ? (
          <span className="flex flex-wrap gap-2">
            {geste ? (
              <Bouton href={geste.href} variante="outline" taille="xs">
                {geste.libelle}
              </Bouton>
            ) : null}
            {onglet === 'non-confirmes' && r.lien ? (
              <a className={classesBouton('outline', 'xs')} href={r.lien} target="_blank" rel="noreferrer">
                Dans Google Agenda
              </a>
            ) : null}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/* ——— le détail d'un rendez-vous (?rdv=) ———
   13/12/2026 (Teo : « j'aime pas la manière d'afficher quand on clique sur une tâche dans l'agenda ») : plus le grand
   volet sur toute la hauteur, mais le Popover de la référence, posé à côté du rendez-vous cliqué (à droite s'il y a la
   place, sinon à gauche), à la hauteur de son contenu. Ouvert sans clic (lien ?rdv=), il se centre. */
const LARGEUR_DETAIL = 360;
let ancreDetail: { r: DOMRect; t: number } | null = null;
/* une ancre plus large que deux fenêtres (une ligne de la liste) : on se pose au point cliqué, pas au bord de la ligne */
const ancreAuPoint = (r: DOMRect, x: number, y: number) => (r.width > 2 * LARGEUR_DETAIL ? new DOMRect(x, y, 0, 0) : r);
if (typeof document !== 'undefined') {
  document.addEventListener(
    'pointerdown',
    (e) => {
      const el = (e.target as Element | null)?.closest?.('button, a, [role=button], [tabindex]');
      if (el && !el.closest('[data-detail-rdv]')) ancreDetail = { r: ancreAuPoint(el.getBoundingClientRect(), e.clientX, e.clientY), t: Date.now() };
    },
    true,
  );
}
function Section({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2 border-b py-4 text-sm last:border-b-0">
      <h3 className="text-muted-foreground text-xs">{titre}</h3>
      {children}
    </section>
  );
}
function LigneIcone({ icone, children }: { icone: ReactNode; children: ReactNode }) {
  return (
    <p className="flex min-w-0 items-center gap-2">
      <span className="flex shrink-0 text-muted-foreground">{icone}</span>
      {children}
    </p>
  );
}
const LIEN = 'underline-offset-4 hover:underline';

function Detail({
  r,
  du,
  fermer,
  precedente,
  suivante,
  sections,
  copierLigne,
  filtrer,
  modifier,
  caler,
}: {
  r: RendezVous;
  du: string;
  fermer: () => void;
  precedente: (() => void) | null;
  suivante: (() => void) | null;
  sections: SectionMenu[];
  copierLigne: () => void;
  filtrer: (client: string) => void;
  modifier: () => void;
  caler: () => void;
}) {
  useEffect(() => {
    const echap = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[role=dialog], [aria-modal=true], [role=menu]')) fermer();
    };
    /* un clic ailleurs referme la fenêtre (sauf dans un menu ou une fenêtre ouverts depuis elle) */
    const dehors = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || boite.current?.contains(t) || t.closest('[role=dialog], [aria-modal=true], [role=menu], [role=listbox], [data-slot=popover-content], .ef-popover')) return;
      fermer();
    };
    document.addEventListener('keydown', echap);
    document.addEventListener('pointerdown', dehors);
    return () => {
      document.removeEventListener('keydown', echap);
      document.removeEventListener('pointerdown', dehors);
    };
  }, [fermer]);
  const boite = useRef<HTMLElement>(null);
  const ancre = useRef<DOMRect | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  /* l'ancre : le rendez-vous qu'on vient de cliquer ; en passant au précédent ou au suivant, la fenêtre reste en place */
  useLayoutEffect(() => {
    if (ancreDetail && Date.now() - ancreDetail.t < 1500) ancre.current = ancreDetail.r;
  }, [r.id]);
  useLayoutEffect(() => {
    const el = boite.current;
    if (!el) return;
    const h = el.offsetHeight;
    const L = Math.min(LARGEUR_DETAIL, innerWidth - 16);
    const a = ancre.current;
    let left: number;
    let top: number;
    if (a) {
      left = a.right + 12 + L <= innerWidth - 8 ? a.right + 12 : a.left - 12 - L;
      top = a.top;
    } else {
      left = (innerWidth - L) / 2;
      top = (innerHeight - h) / 2;
    }
    left = Math.max(8, Math.min(left, innerWidth - L - 8));
    top = Math.max(8, Math.min(top, innerHeight - h - 8));
    if (!pos || pos.left !== left || pos.top !== top) setPos({ left, top });
  });
  const maintenant = useMaintenant();
  const debut = debutDe(r);
  const fin = finDe(r);
  /* un rendez-vous de l'app passé : « Fait » ou « À noter fait » */
  const passe = fin < du || (!r.journee && Date.parse(r.fin) < maintenant);
  const pastille: Marque =
    r.statut === 'annule'
      ? pastilleDe(r)
      : r.fait
        ? { texte: 'Fait', teinte: 'vert' }
        : r.suivi?.moment === 'pendant'
          ? { texte: 'En cours', teinte: 'vert' }
          : passe
            ? r.origine === 'app' && r.genre !== 'recontact'
              ? { texte: 'À noter fait', teinte: 'ambre' }
              : { texte: 'Passé', teinte: 'gris' }
            : r.origine === 'app'
              ? { texte: 'À venir', teinte: 'vert' }
              : pastilleDe(r);
  return (
    <aside
      ref={boite}
      aria-label={r.titre}
      data-detail-rdv=""
      data-slot="popover-content"
      className="efd cn-popover-content fixed z-50 flex flex-col gap-0 p-0 shadow-lg"
      style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, width: LARGEUR_DETAIL, maxWidth: 'calc(100vw - 16px)', maxHeight: 'calc(100vh - 16px)', visibility: pos ? 'visible' : 'hidden' }}
    >
      <div data-slot="sheet-header" className="cn-sheet-header flex flex-col">
        <div className="flex items-center gap-1">
          <Badge couleur={couleur(pastille.teinte)}>{pastille.texte}</Badge>
          <span className="ms-auto flex items-center gap-1">
            <Bouton variante="ghost" taille="icon-sm" aria-label="Ligne précédente" title="Ligne précédente" disabled={!precedente} onClick={() => precedente?.()}>
              <ChevronUp {...I} />
            </Bouton>
            <Bouton variante="ghost" taille="icon-sm" aria-label="Ligne suivante" title="Ligne suivante" disabled={!suivante} onClick={() => suivante?.()}>
              <ChevronDown {...I} />
            </Bouton>
            <Bouton variante="ghost" taille="icon-sm" aria-label="Fermer" title="Fermer" onClick={fermer}>
              <X {...I} />
            </Bouton>
          </span>
        </div>
        <h2 data-slot="sheet-title" className="cn-sheet-title">
          {r.titre}
        </h2>
        <p data-slot="sheet-description" className="cn-sheet-description">
          {libGenre(r.genre)} · {r.agenda}
        </p>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto px-4">
        <Section titre="Quand">
          <p className="font-medium">{debut === fin ? dateEntiere(debut) : `${dateEntiere(debut)} - ${dateEntiere(fin).toLowerCase()}`}</p>
          <p className="text-muted-foreground">{r.journee ? (debut !== fin ? `Toute la journée, ${num(fin) - num(debut) + 1} jours` : 'Toute la journée') : plage(r)}</p>
        </Section>
        {r.qui ? (
          <Section titre="Qui">
            <div className="flex items-center gap-3">
              <Avatar nom={r.qui} taille="default" />
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-medium">
                  {r.qui}
                  <Badge couleur="contour">Organisateur</Badge>
                </p>
                <p className="text-muted-foreground text-xs">{r.agenda}</p>
              </div>
            </div>
          </Section>
        ) : null}
        {r.client ? (
          <Section titre="Client">
            <div className="flex items-center gap-3">
              <Avatar nom={r.client.nom} taille="default" />
              <div className="flex min-w-0 flex-col items-start">
                <button type="button" className={cx('font-medium', LIEN)} title={`Filtrer sur ${r.client.nom}`} onClick={() => filtrer(r.client!.id)}>
                  {r.client.nom}
                </button>
                <Link className={cx('text-muted-foreground text-xs hover:text-foreground', LIEN)} href={`/clients/${r.client.id}`}>
                  Ouvrir la fiche
                </Link>
              </div>
            </div>
          </Section>
        ) : null}
        {r.suivi && r.statut !== 'annule' ? <AvantPendantApres r={r} s={r.suivi} caler={caler} /> : null}
        {r.invites.length ? (
          <Section titre="Invités">
            {r.invites.map((i) => (
              <div key={i.email} className="flex items-center gap-3">
                <Avatar nom={nomInvite(i)} taille="default" />
                <div className="min-w-0">
                  <p className="truncate font-medium">{nomInvite(i)}</p>
                  {i.nom ? <p className="truncate text-muted-foreground text-xs">{i.email}</p> : null}
                  {i.reponse ? <p className="text-muted-foreground text-xs">{REPONSE[i.reponse]}</p> : null}
                </div>
              </div>
            ))}
          </Section>
        ) : null}
        <Section titre="Où">
          {r.visio ? (
            <LigneIcone icone={<Video {...I} width={16} height={16} />}>
              <a className={LIEN} href={r.visio} target="_blank" rel="noreferrer">
                Rejoindre la visio
              </a>
            </LigneIcone>
          ) : null}
          {r.lieu ? (
            <LigneIcone icone={<MapPin {...I} width={16} height={16} />}>
              <a className={cx('truncate', LIEN)} href={carte(r.lieu)} target="_blank" rel="noreferrer">
                {r.lieu}
              </a>
            </LigneIcone>
          ) : null}
          {!r.visio && !r.lieu ? <p className="text-muted-foreground">Aucun lieu noté.</p> : null}
        </Section>
        <Section titre="Notes">
          <p className={cx(!r.description && 'text-muted-foreground')} style={{ whiteSpace: 'pre-wrap' }}>
            {r.description ?? (r.origine === 'app' ? 'Aucune note.' : "Aucune note dans l'événement.")}
          </p>
        </Section>
      </div>
      <div data-slot="sheet-footer" className="cn-sheet-footer flex items-center">
        {r.origine === 'app' ? (
          <Bouton variante="outline" taille="sm" onClick={modifier}>
            <Pencil {...I} data-icon="inline-start" />
            Modifier le rendez-vous
          </Bouton>
        ) : r.lien ? (
          <a href={r.lien} target="_blank" rel="noreferrer" className={classesBouton('outline', 'sm')}>
            <Calendar {...I} data-icon="inline-start" />
            Ouvrir dans Google Agenda
          </a>
        ) : null}
        <Bouton variante="outline" taille="icon-sm" aria-label="Copier" title="Copier en texte" onClick={copierLigne}>
          <Copy {...I} />
        </Bouton>
        <span className="ms-auto">
          <Deroulant libelle={`Actions : ${r.titre}`} titre={`Actions : ${r.titre}`} variante="ghost" taille="icon-sm" className="text-muted-foreground" placement="bottom end" declencheur={<EllipsisVertical {...I} />} sections={sections} />
        </span>
      </div>
    </aside>
  );
}

/* ——— l'avant, le pendant et l'après d'un rendez-vous avec un client, dans le détail ———
   Chaque ligne mène à la page de l'app où la chose se fait ; rien ne part d'ici. */
function AvantPendantApres({ r, s, caler }: { r: RendezVous; s: Suivi; caler: () => void }) {
  /* après coup, une fiche jamais préparée n'est plus « à préparer » : rien n'y a été noté */
  const aPreparer = s.etatFiche === 'a-preparer' && s.moment === 'avant';
  const etat: Marque | null = !s.etatFiche ? null : s.etatFiche === 'a-preparer' && !aPreparer ? { texte: 'Rien de noté', teinte: 'gris' } : ETATS_FICHE[s.etatFiche as keyof typeof ETATS_FICHE];
  const p = s.pendant;
  const rappel = r.genre !== 'recontact' && s.moment === 'avant' && s.client?.email ? `/mail?rappel=${r.id}` : null;
  const vente = r.genre !== 'recontact';
  const ic = (C: typeof FileText) => <C {...I} width={16} height={16} />;
  return (
    <>
      {s.etape || rappel ? (
        <Section titre="Avant">
          {s.etape && s.ficheHref ? (
            <LigneIcone icone={ic(FileText)}>
              <Link className={cx('truncate', LIEN)} href={s.ficheHref}>
                {aPreparer ? `Préparer la ${(s.nomFiche ?? 'fiche').replace(/^Fiche/, 'fiche')}` : s.nomFiche}
              </Link>
              {etat ? <Badge couleur={couleur(etat.teinte)}>{etat.texte}</Badge> : null}
            </LigneIcone>
          ) : null}
          {s.etape === 'r2' ? (
            <LigneIcone icone={ic(FileText)}>
              <Link className={LIEN} href={`/clients/${s.client.id}?onglet=reponses`}>
                Réponses et démo
              </Link>
            </LigneIcone>
          ) : null}
          {rappel ? (
            <LigneIcone icone={ic(Bell)}>
              <Link className={LIEN} href={rappel}>
                Préparer le mail de rappel
              </Link>
            </LigneIcone>
          ) : null}
        </Section>
      ) : null}
      {s.moment === 'pendant' || p ? (
        <Section titre="Pendant">
          {s.moment === 'pendant' && s.ficheHref ? (
            <LigneIcone icone={ic(Play)}>
              <Link className={LIEN} href={s.ficheHref}>
                Ouvrir la salle
              </Link>
            </LigneIcone>
          ) : null}
          <p className="text-muted-foreground">
            {p
              ? [`${p.faits} point${p.faits > 1 ? 's' : ''} sur ${p.total} noté${p.faits > 1 ? 's' : ''}`, p.minutes ? `${p.minutes} min` : null, p.promesses ? pluriel(p.promesses, 'promesse') : null, p.termine ? 'terminé' : p.demarre ? 'en cours' : null].filter(Boolean).join(' · ')
              : "Rien de noté pour l'instant."}
          </p>
        </Section>
      ) : null}
      {s.moment !== 'avant' && vente ? (
        <Section titre="Après">
          <LigneIcone icone={ic(Mic)}>
            <span>
              Transcription :{' '}
              <Link className={LIEN} href={s.trHref}>
                {s.transcription ? 'rangée' : 'à ranger'}
              </Link>
            </span>
          </LigneIcone>
          {s.cr || s.aBoucler || s.etape === 'r1' || s.etape === 'r2' ? (
            <LigneIcone icone={ic(FileText)}>
              <span>
                Compte rendu :{' '}
                <Link className={LIEN} href={s.crHref}>
                  {(s.libelleCr ?? 'à écrire').toLowerCase()}
                </Link>
                {s.rebours ? <span className={s.retard ? 'text-red-500' : 'text-muted-foreground'}> · {s.rebours}</span> : null}
              </span>
            </LigneIcone>
          ) : null}
          {s.mailHref ? (
            <LigneIcone icone={ic(Mail)}>
              <Link className={LIEN} href={s.mailHref}>
                Relire et envoyer le mail de suivi
              </Link>
            </LigneIcone>
          ) : null}
          {s.relances ? (
            <LigneIcone icone={ic(Bell)}>
              <Link className={LIEN} href={s.relancesHref}>
                {s.relances > 1 ? `${s.relances} relances à valider` : '1 relance à valider'}
              </Link>
            </LigneIcone>
          ) : null}
          <LigneIcone icone={ic(Calendar)}>
            {s.prochain ? (
              <span>
                Prochain rendez-vous : {jourCourt(s.prochain.debut).toLowerCase()} à {heure(s.prochain.debut)}
              </span>
            ) : (
              <button type="button" className={LIEN} onClick={caler}>
                Caler le prochain rendez-vous
              </button>
            )}
          </LigneIcone>
        </Section>
      ) : null}
    </>
  );
}
