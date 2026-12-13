/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* ══════════════════════════════════════════════════════════════════════
   Omega Équipe › une étape du parcours pour UN client (06/12/2026).

   Teo, 06/12/2026, depuis la page Vendre : « chacune de ces sous-pages a
   le même design, j'adore. Je veux que, quand je clique sur un client, on
   ait exactement ces mêmes pages-là, mais par client, remplies. »

   C'est donc la page d'une étape (./EtapeEquipe.tsx, la première page de
   FILED, « Projects » de Linear), avec les mêmes balises et les mêmes
   feuilles (../lin/lin.css, ./tableau-filed.css) : seules les données
   changent. Sur la page Vendre, l'étape est le projet et chaque client un
   document ; ici, le client est fixé et la page dit ce qui s'est passé
   chez lui à cette étape.

     tête          le client · le bloc (On vend, On livre)
     onglets       Aperçu · le document de l'étape (fiche d'audit, compte
                   rendu…) ; plus de lien vers la même étape pour tous les
                   clients (Teo, 07/12/2026 : « enlève, on s'en fout »)
     texte         tuile, étape, résumé (fait le…, en cours depuis…, pas
                   encore) ; Propriétés (état, date, qui) ; « Ce qui
                   s'est passé » (ou « À faire », « Ce qui l'attend ») :
                   ce qu'on y fait, puis les faits du client ; la liste
                   propre à l'étape (ses problèmes P1…, les réponses
                   retenues, le chiffrage…) ; les documents de l'étape
     à droite      Propriétés, le parcours du client (ses 15 étapes, un
                   clic ouvre la sienne), son activité (le suivi)

   Adresse : #/clients/<id>?etape=<clé> (l'onglet « etape » de la route).
   Rien ne s'écrit ici : on lit et on ouvre, comme la page de l'étape.
   ══════════════════════════════════════════════════════════════════════ */

import Link from "../../lien";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import { CarteDroite, MenuActions, MenuOptions, type Option } from "./pont";
import { IconeCalendrier, IconeDiese, IconeDocument, IconeGroupe, IconeStatutProjet } from "../../lin/icones";
import { IconeSante, Losange, SANTES } from "../../pages/EtapeEquipe";
import { Icone } from "../../../coquille/Icone.jsx";
import { useEtat } from "../../../donnees/depot.js";
import { ecartJours, heure, jourBref, jourCourt } from "../../../lib/dates.js";
import { BLOCS, ETAPES_PARCOURS, etapeParCle, faitsDuDossier, traceEtape, type etapeDuClient } from "../../../lib/parcours.js";
import { avancement as avancementFiche, lireFiche, sansGras } from "../../../lib/audit.js";
import { plat } from "../../../lib/compte-rendu.js";
import { avancement as avancementReponses, choixDe, problemesDuCompteRendu, retenue } from "../../../lib/reponses.js";
import { optionsChiffrage, resumeChiffrage } from "../../../lib/proposition.js";
import { pagesDuClient } from "../../navigation";
import { CLE, PREUVE, etatSalle, lireTri, preuveSalle } from "../../../lib/salle.js";
import { CLE_R2, DECISION, PREUVE_R2, libelleAvis } from "../../../lib/r2.js";

/* Les lignes de la base (client, rendez-vous, fiche, compte rendu, suivi, transcription) arrivent de src/lib et de
   src/donnees, écrits en JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que cette page lit, pas plus.
   Le dossier, l'étape du moment et une étape du parcours gardent la forme que src/lib/parcours.js leur donne ; ce fichier
   décrit les listes du dossier vides (never[]) : là où cette page y lit une ligne, elle dit laquelle. */
type Reponses = Record<string, unknown>; // ce qu'une fiche a enregistré : un texte, une liste ou un objet, selon la clé
type Marque = { texte: string; minute?: number | null; par?: string | null }; // un chiffre, une promesse, une correction notés en salle
type LigneClient = {
  id: string; nom: string; statut?: string | null; contact?: string | null; porteur?: string | null; telephone?: string | null;
  email?: string | null; secteur?: string | null; territoire?: string | null; source?: string | null; probleme?: string | null;
  probleme_chiffre?: string | null; suivi_par?: string | null; cree_le: string; maj_le: string;
};
type LigneRdv = { id: string; debut: string; titre?: string | null; annule_le?: string | null; lieu?: string | null; lien_visio?: string | null; duree_min?: number | null; invite_nom?: string | null; associe?: string | null; avec_teo?: boolean | null };
type LigneFiche = { id: string; contenu: string; version?: string | null; reponses?: Reponses | null; reponses_par?: string | null };
type LigneCr = { id: string; contenu: string; cree_le: string };
type LigneSuivi = { id: string; type: string; contenu?: string | null; auteur?: string | null; date_le: string; cree_le: string; nouveau_statut?: string | null };
type LigneTranscription = { id: string; client_id: string; rdv_id?: string | null; source?: string | null; cree_le: string; supprime_le?: string | null };
type Dossier = NonNullable<Parameters<typeof faitsDuDossier>[1]>;
type Ici = ReturnType<typeof etapeDuClient>;
type Etape = (typeof ETAPES_PARCOURS)[number];
type Probleme = { numero: string; probleme: string; cout?: string | null; reponses?: unknown[] }; // une ligne du tableau des problèmes
type OptionChiffrage = { id: string; nom: string; recommandee: boolean; lignes: Fait[] };

type Etat = 'fait' | 'encours' | 'avenir';
type Fait = [string, string];
type Item = { cle: string; libelle: string; meta?: string; href?: string; fait?: boolean };
type Doc = { cle: string; libelle: string; href: string; existe: boolean };
/* 07/12/2026, Teo devant l'aperçu du R1 : « le contenu à l'intérieur est mal affiché, on voit pas vraiment à quoi ça
   sert ». Il a choisi « le résumé du rendez-vous » : en haut quand et avec qui, puis sa phrase, ses chiffres, ses
   réponses ; ce qui manque en une ligne, avec un bouton ; les infos pratiques en bas. Vaut pour le R1 et la R2. */
type QR = { cle: string; question: string; reponse: string };
type Bouton = { cle: string; libelle: string; href: string };
type Rdv = {
  ligne: string;
  phrase: string | null;
  phraseDe?: string;
  chiffres: string[];
  reponses: QR[];
  promesses: string[];
  fiche: { libelle: string; href: string };
  source?: string;
  manque: Bouton[];
  infos: Fait[];
};
type Contenu = { faits: Fait[]; titreListe?: string; liste: Item[]; documents: Doc[]; trace?: { texte: string; quand: string | null } | null; rdv?: Rdv };

const pluriel = (n: number, mot: string, pl = `${mot}s`) => `${n} ${n > 1 ? pl : mot}`;
const le = (v: string | null | undefined) => (v ? jourCourt(v).toLowerCase() : '');
const leA = (v: string | null | undefined) => (v ? `${le(v)}, ${heure(v)}` : '');
/* src/lib/proposition.js rend des paires [libellé, valeur] ; il retire les lignes vides, ce que le compilateur ne voit pas */
const pairesChiffrage = (chiffrage: unknown) => resumeChiffrage(chiffrage) as Fait[];
const optionsDe = (chiffrage: unknown) => optionsChiffrage(chiffrage) as OptionChiffrage[];
const VERDICTS: Record<string, string> = { chaud: 'Chaud', tiede: 'Tiède', froid: 'Froid' };
const TYPES_SUIVI: Record<string, string> = { note: 'Note', appel: 'Appel', action: 'Action', statut: 'Statut' };
const enUneLigne = (t: string, max = 90) => {
  const s = sansGras(String(t || '')).replace(/\s+/g, ' ').trim();
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
};
function depuis(valeur: string | null | undefined) {
  if (!valeur) return '';
  const j = -ecartJours(valeur);
  if (j === 0) return "aujourd'hui";
  return j > 0 ? `depuis ${j} j` : `dans ${-j} j`;
}

/* ce qu'une fiche de rendez-vous a noté, dans la salle (src/lib/salle.js : les douze points, les chiffres cités, nos
   promesses, qui était là, la durée) puis dans les cartes (questions répondues, champs remplis, notes de carte). Les
   champs « ce qu'on sait de lui » / « où on en est » sont la préparation, pas ce qu'il a dit : ils restent dans la fiche. */
const plein = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
type Notee = { phrase: string | null; chiffres: string[]; reponses: QR[]; promesses: string[]; participants: string[]; minutes: number | null };
function lectureFiche(fiche: LigneFiche | null | undefined): Notee {
  const sortie: Notee = { phrase: null, chiffres: [], reponses: [], promesses: [], participants: [], minutes: null };
  if (!fiche) return sortie;
  const r: Reponses = fiche.reponses || {};
  const salle = etatSalle(r);
  const minute = (x: Marque) => (x.minute != null ? ` (${x.minute} min)` : '');
  for (const a of salle.faits) sortie.reponses.push({ cle: CLE.axe(a.cle), question: a.titre, reponse: (r[CLE.axe(a.cle)] as string).trim() });
  /* à côté des douze points : le tri du problème et la preuve qu'il demande (méthode, points 101 et 103). Une fiche
     écrite avant le 07/12/2026 n'a pas ces clés : rien ne s'ajoute. */
  for (const t of lireTri(r)) {
    if (t.fait) sortie.reponses.push({ cle: CLE.tri(t.cle), question: t.titre, reponse: [t.choisi?.texte, t.note].filter(Boolean).join(' — ') });
  }
  if (preuveSalle(r)) sortie.reponses.push({ cle: CLE.preuve, question: PREUVE.titre, reponse: preuveSalle(r) });
  sortie.chiffres = salle.chiffres.map((x: Marque) => `${x.texte.trim()}${minute(x)}`);
  sortie.promesses = salle.promesses.map((x: Marque) => `${x.texte.trim()}${minute(x)}${x.par ? ` · ${x.par}` : ''}`);
  const presents = r[CLE.participants];
  sortie.participants = plein(presents) ? presents.split('\n').map((l) => l.trim()).filter(Boolean) : [];
  sortie.minutes = salle.termine ? salle.minutes : null;
  /* la salle de la R2 (src/lib/r2.js) : ce qu'il corrige, sa réaction à ses chiffres sur un an, son avis scène par scène,
     sa réaction au prix, la décision. Ces clés n'existent que dans une fiche R2. */
  const objet = (v: unknown): Reponses => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Reponses) : {});
  const ajouter = (cle: string, question: string, reponse: unknown) => {
    if (plein(reponse)) sortie.reponses.push({ cle, question, reponse: reponse.trim() });
  };
  const corrigees = r[CLE_R2.corrections];
  const corrections: Marque[] = Array.isArray(corrigees) ? corrigees.filter((x) => x && plein(x.texte)) : [];
  ajouter(CLE_R2.corrections, 'Ce qu’il a corrigé de sa situation', corrections.map((x) => `${x.texte.trim()}${minute(x)}`).join('\n'));
  ajouter(CLE_R2.gainReaction, 'Sa réaction à ses chiffres sur un an', r[CLE_R2.gainReaction]);
  const rangees = r[CLE_R2.scenes];
  const ordre: string[] = Array.isArray(rangees) ? rangees : [];
  const scenes = Object.keys(r)
    .filter((k) => /^salle\.scene\.P\d+$/.test(k))
    .map((k) => k.slice('salle.scene.'.length))
    .sort((x, y) => (ordre.indexOf(x) + 1 || 99) - (ordre.indexOf(y) + 1 || 99) || x.localeCompare(y, 'fr', { numeric: true }));
  for (const n of scenes) {
    const sc = objet(r[CLE_R2.scene(n)]);
    const avis = libelleAvis(sc.avis);
    ajouter(CLE_R2.scene(n), `${n} · son avis sur la scène`, [avis, plein(sc.note) ? `« ${sc.note.trim()} »` : ''].filter(Boolean).join(' — '));
  }
  ajouter(CLE_R2.prixReaction, 'Sa réaction au prix', r[CLE_R2.prixReaction]);
  for (const d of DECISION) {
    const v = r[CLE_R2.decision(d.cle)];
    ajouter(CLE_R2.decision(d.cle), d.titre, d.date && plein(v) && /^\d{4}-\d{2}-\d{2}$/.test(v) ? jourCourt(`${v}T12:00:00`) : v);
  }
  ajouter(CLE_R2.decision(PREUVE_R2.cle), PREUVE_R2.titre, r[CLE_R2.decision(PREUVE_R2.cle)]);
  let mots: string | null = null;
  for (const c of lireFiche(fiche.contenu)) {
    if (c.lecture) continue;
    const preparation = /ce qu.on sait|o[uù] on en est/i.test(c.titre);
    for (const x of c.elements.flatMap((e) => (e.type === 'memo' ? e.contenu : [e]))) {
      const brut = x.type === 'question' || x.type === 'champ' ? r[x.id] : null;
      if (!plein(brut)) continue;
      const libelle = sansGras(x.texte).replace(/[«»]/g, '').replace(/\s+/g, ' ').trim();
      const valeur = brut.trim();
      if (x.type === 'champ' && /phrase/i.test(libelle)) sortie.phrase = valeur;
      else if (x.type === 'champ' && preparation && /avec ses mots/i.test(libelle)) mots = valeur;
      else if (x.type === 'champ' && /chiffres/i.test(libelle) && !/calcul/i.test(libelle)) sortie.chiffres.push(valeur);
      else if (x.type === 'question' || !preparation) sortie.reponses.push({ cle: x.id, question: libelle, reponse: valeur });
    }
    const notes = r[`${c.id}.notes`];
    if (plein(notes)) sortie.reponses.push({ cle: `${c.id}.notes`, question: `Notes · ${sansGras(c.titre)}`, reponse: notes.trim() });
  }
  /* pas de phrase notée pendant le rendez-vous : celle qu'il avait dite avant, notée à la préparation */
  if (!sortie.phrase) sortie.phrase = mots;
  return sortie;
}
const rienDeNote = (n: Notee) => !n.phrase && !n.chiffres.length && !n.reponses.length;

/* 07/12/2026, Teo devant le R1 de QEGS : « on a eu une transcription Fathom complète et Claude a fait une rédaction
   complète. Comment on peut afficher que ça dans le R1 ? ». Un R1 tenu avant la salle n'a rien de noté dans sa fiche
   d'audit : le résumé lit alors le compte rendu du R1, carte par carte. Sa phrase est la première citation de « Ce qu'il
   a dit », ses chiffres « Les chiffres cités » ; ses réponses reprennent l'essentiel, ce qu'il a dit, qui décide, ce
   qu'il a demandé et ses réserves, dans les mots du compte rendu. Rien n'est réécrit. */
const puces = (brut: string | undefined) =>
  String(brut || '')
    .split('\n')
    .map((l) => /^\s*(?:[-*]|\d+\.)\s+(.*)$/.exec(l)?.[1] || '')
    .filter(plein)
    .map((t) => sansGras(t).trim());
const citations = (brut: string | undefined) =>
  String(brut || '')
    .split('\n')
    .filter((l) => /^\s*>/.test(l))
    .map((l) => l.replace(/^\s*>\s*/, '').trim().replace(/^«\s*/, '').replace(/\s*»$/, '').trim())
    .filter(plein);
function lectureCompteRendu(cr: LigneCr | null | undefined): Notee {
  const sortie: Notee = { phrase: null, chiffres: [], reponses: [], promesses: [], participants: [], minutes: null };
  if (!cr || !plein(cr.contenu)) return sortie;
  const cartes = lireFiche(cr.contenu, { lecture: true });
  const carte = (motif: RegExp) => cartes.find((c) => motif.test(plat(c.titre)));
  const ajouter = (cle: string, question: string, lignes: string[]) => {
    if (lignes.length) sortie.reponses.push({ cle: `cr.${cle}`, question, reponse: lignes.length > 1 ? lignes.map((l) => `· ${l}`).join('\n') : lignes[0] });
  };
  /* « **Libellé** : texte » → une réponse par libellé (L'essentiel, Qui décide) */
  const parLibelle = (cle: string, brut: string | undefined, garder: RegExp | null = null) => {
    for (const p of puces(brut)) {
      const [etiquette, ...reste] = p.split(/\s*:\s*/);
      if (!reste.length || (garder && !garder.test(plat(etiquette)))) continue;
      ajouter(`${cle}.${plat(etiquette).replace(/[^a-z0-9]+/g, '-')}`, etiquette.trim(), [reste.join(' : ').trim()]);
    }
  };
  const dit = carte(/^ce qu.il a dit/);
  const phrases = citations(dit?.brut);
  sortie.phrase = phrases[0] || null;
  sortie.chiffres = puces(carte(/chiffres cites/)?.brut);
  parLibelle('essentiel', carte(/essentiel/)?.brut, /verdict|probleme|decision/);
  ajouter('dit', 'Ce qu’il a dit', [...phrases.slice(1).map((x) => `« ${x} »`), ...puces(dit?.brut)]);
  parLibelle('decide', carte(/qui decide/)?.brut);
  ajouter('demande', 'Ce qu’il a demandé', puces(carte(/^ce qu.il a demande/)?.brut));
  ajouter('reserves', 'Ses réserves', puces(carte(/objections|reserves/)?.brut));
  return sortie;
}
/* « Ven. 4 déc., 10 h, avec Camille Martin · il y a 3 j. » ; un rendez-vous pas encore calé le dit */
function ligneRdv(rdv: LigneRdv | null | undefined, pasCale: string, invite: string | null) {
  if (!rdv) return pasCale;
  const j = -ecartJours(rdv.debut);
  const quand = j === 0 ? "aujourd'hui" : j > 0 ? `il y a ${j} j` : `dans ${-j} j`;
  return `${jourCourt(rdv.debut)}, ${heure(rdv.debut)}${invite ? `, avec ${invite}` : ''} · ${quand}.`;
}
function infosRdv(rdv: LigneRdv | null | undefined, notee: Notee, invite: string | null): Fait[] {
  const omega = rdv?.associe ? `${rdv.associe} pour Omega` : rdv?.avec_teo ? 'Teo pour Omega' : '';
  const avec = notee.participants.length ? notee.participants.join(' · ') : [invite, omega].filter(Boolean).join(' et ');
  return [
    ['Où', rdv ? rdv.lieu || (rdv.lien_visio ? 'En visio' : 'Non noté') : '—'],
    ['Avec', avec || '—'],
    ['Durée', notee.minutes != null ? `${notee.minutes} min` : rdv?.duree_min ? `${rdv.duree_min} min prévues` : '—'],
  ];
}

function resumeRdv(client: LigneClient, pasCale: string, rdv: LigneRdv | null | undefined, fiche: LigneFiche | null | undefined, lienFiche: string, nomFiche: string, manque: Bouton[], plus: Fait[], phraseAvant: string | null = null, secours: { cr: LigneCr; href: string } | null = null): Rdv {
  /* la fiche d'abord ; vide, le compte rendu du rendez-vous (lectureCompteRendu) */
  const deLaFiche = lectureFiche(fiche);
  const duCr = secours?.cr && rienDeNote(deLaFiche) ? lectureCompteRendu(secours.cr) : null;
  const parCr = !!duCr && !rienDeNote(duCr);
  const notee = parCr ? duCr! : deLaFiche;
  /* avec qui : l'invité du rendez-vous, sinon la première personne notée dans la salle, sinon le contact de la fiche client */
  const invite = rdv?.invite_nom || notee.participants.find((p) => !/omega/i.test(p))?.split(',')[0] || client.contact || null;
  return {
    ligne: ligneRdv(rdv, pasCale, invite),
    phrase: notee.phrase || phraseAvant,
    phraseDe: parCr && notee.phrase ? 'compte rendu' : !notee.phrase && phraseAvant ? 'dite au R1' : undefined,
    chiffres: notee.chiffres,
    reponses: notee.reponses,
    promesses: notee.promesses,
    fiche: parCr ? { libelle: 'Compte rendu', href: secours!.href } : { libelle: nomFiche, href: lienFiche },
    source: parCr ? `d’après le compte rendu du ${le(secours!.cr.cree_le)}` : undefined,
    /* le compte rendu dit ce que la fiche aurait dit : elle ne « manque » plus */
    manque: parCr ? manque.filter((b) => b.cle !== 'audit' && b.cle !== 'fiche-r2') : manque,
    infos: [...infosRdv(rdv, notee, invite), ...plus.filter(([, v]) => v !== '—')],
  };
}

/* l'état d'une étape pour ce client : passée, celle du moment, ou à venir */
function etatDe(x: Etape, ici: Ici): Etat {
  if (!ici) return 'avenir';
  if (x.cle === ici.cle) return 'encours';
  const la = etapeParCle(ici.cle);
  return la && x.n < la.n ? 'fait' : 'avenir';
}
const LIBELLE_ETAT: Record<Etat, string> = { fait: 'Fait', encours: 'En cours', avenir: 'À venir' };
function IconeEtat({ etat }: { etat: Etat }) {
  return <IconeStatutProjet etat={etat === 'fait' ? 'fait' : etat === 'encours' ? 'en-cours' : 'planifie'} titre={LIBELLE_ETAT[etat]} />;
}

/* ce qui s'est passé chez ce client à cette étape : les faits, la liste propre à l'étape, ses documents */
function contenuEtape(cle: string, client: LigneClient, dossier: Dossier, ici: Ici, suivi: LigneSuivi[], transcriptions: LigneTranscription[]): Contenu {
  const base = `/clients/${client.id}`;
  const f = faitsDuDossier(client, dossier);
  const trace = traceEtape(cle, client, dossier, ici);
  const parDate = (a: LigneSuivi, b: LigneSuivi) => +new Date(a.date_le || a.cree_le) - +new Date(b.date_le || b.cree_le);
  const entre = (de: string | null, a: string | null) =>
    [...suivi].sort(parDate).filter((s) => (!de || new Date(s.date_le) >= new Date(de)) && (!a || new Date(s.date_le) <= new Date(a)));
  const itemSuivi = (s: LigneSuivi): Item => ({ cle: s.id, libelle: enUneLigne(s.contenu || TYPES_SUIVI[s.type] || 'Suivi', 72), meta: [TYPES_SUIVI[s.type], s.auteur, jourBref(s.date_le)].filter(Boolean).join(' · ') });

  switch (cle) {
    case 'mise-en-relation': {
      const r1 = f.r1Passe || f.r1Prevu;
      return {
        faits: [
          ['Source', client.source || 'Non notée'],
          ['Dirigeant', [client.contact, client.porteur && client.porteur !== client.contact ? `porté par ${client.porteur}` : ''].filter(Boolean).join(', ') || 'Non noté'],
          ['Joignable', [client.telephone, client.email].filter(Boolean).join(' · ') || 'Non noté'],
          ['Secteur', [client.secteur, client.territoire].filter(Boolean).join(' · ') || 'Non noté'],
          ['Ce qui coince', client.probleme || 'Pas encore dit'],
          ['Ce que ça coûte', client.probleme_chiffre || 'Pas encore chiffré'],
          ['Premier contact', le(client.cree_le)],
          ['R1 calé', r1 ? `le ${le(r1.cree_le || r1.debut)}, pour le ${le(r1.debut)}` : 'Pas encore'],
        ],
        titreListe: 'Les échanges avant le R1',
        liste: entre(null, r1?.debut || null).map(itemSuivi),
        documents: [{ cle: 'suivi', libelle: 'Tout le suivi', href: `${base}?onglet=suivi`, existe: suivi.length > 0 }],
        trace: r1 ? { texte: `R1 calé pour le ${le(r1.debut)}`, quand: r1.cree_le || r1.debut } : null,
      };
    }
    case 'r1': {
      const rdv = f.r1Passe || f.r1Prevu;
      const fiche = f.auditR1;
      const cartes = fiche ? lireFiche(fiche.contenu) : [];
      const ou = fiche ? avancementFiche(cartes, fiche.reponses || {}) : null;
      const tr = transcriptions.find((t) => rdv && t.rdv_id === rdv.id) || transcriptions[0] || null;
      const lienFiche = fiche ? `${base}?onglet=audit&fiche=${fiche.id}&etape=r1` : `${base}?onglet=audit&etape=r1`;
      const rdvPasse = !!f.r1Passe;
      const notee = lectureFiche(fiche);
      return {
        faits: [
          ['Quand', rdv ? `${leA(rdv.debut)}${rdv.duree_min ? ` · ${rdv.duree_min} min` : ''}` : 'Pas encore calé'],
          ['Où', rdv ? rdv.lieu || (rdv.lien_visio ? 'En visio' : 'Non noté') : '—'],
          ['Avec', rdv ? [rdv.invite_nom, rdv.associe ? `et ${rdv.associe} pour Omega` : rdv.avec_teo ? 'et Teo pour Omega' : ''].filter(Boolean).join(' ') || '—' : '—'],
          ['Fiche d’audit', fiche ? `${ou!.repondues} questions répondues sur ${ou!.questions}` : 'Pas encore préparée'],
          ['Remplie par', fiche?.reponses_par || (fiche ? 'Non noté' : '—')],
          ['Transcription', tr ? `Rangée${tr.source === 'fathom' ? ' depuis Fathom' : ''}, ${le(tr.cree_le)}` : 'Aucune'],
        ],
        /* ses réponses, en entier, sont dans le résumé du rendez-vous (rdv, plus bas) */
        liste: [],
        documents: [
          { cle: 'audit', libelle: 'Fiche d’audit', href: fiche ? `${base}?onglet=audit&fiche=${fiche.id}&etape=r1` : `${base}?onglet=audit&etape=r1`, existe: !!fiche },
          { cle: 'transcription', libelle: 'Transcription', href: `${base}?onglet=transcription`, existe: !!tr },
          { cle: 'cr', libelle: 'Compte rendu', href: f.cr ? `${base}?onglet=compte-rendu&cr=${f.cr.id}` : `${base}?onglet=compte-rendu`, existe: !!f.cr },
          { cle: 'rdv', libelle: 'Rendez-vous', href: `${base}?onglet=rendez-vous`, existe: !!rdv },
        ],
        trace,
        rdv: resumeRdv(client, 'Le R1 n’est pas encore calé.', rdv, fiche, lienFiche, 'Fiche d’audit', [
          ...(!rdv ? [{ cle: 'rdv', libelle: 'Caler le R1', href: `${base}?onglet=rendez-vous` }] : []),
          ...(notee.reponses.length === 0 && !notee.phrase && !notee.chiffres.length ? [{ cle: 'audit', libelle: 'Fiche d’audit', href: lienFiche }] : []),
          ...(rdvPasse && !tr ? [{ cle: 'transcription', libelle: 'Transcription', href: `${base}?onglet=transcription` }] : []),
          ...(rdvPasse && !f.cr ? [{ cle: 'cr', libelle: 'Compte rendu', href: `${base}?onglet=compte-rendu` }] : []),
        ], [
          ['Fiche remplie par', fiche?.reponses_par || '—'],
          ['Transcription', tr ? `rangée${tr.source === 'fathom' ? ' depuis Fathom' : ''}, ${le(tr.cree_le)}` : 'aucune'],
        ], null, f.cr ? { cr: f.cr, href: `${base}?onglet=compte-rendu&cr=${f.cr.id}` } : null),
      };
    }
    case 'compte-rendu': {
      const cr = f.cr;
      const problemes: Probleme[] = cr ? problemesDuCompteRendu(cr.contenu) : [];
      return {
        faits: [
          ['Écrit le', cr ? `${le(cr.cree_le)}${cr.auteur ? ` par ${cr.auteur}` : ''}` : 'Pas encore'],
          ['Verdict', cr?.verdict ? VERDICTS[cr.verdict] : '—'],
          ['Relu', cr ? (cr.relu_le ? `le ${le(cr.relu_le)}${cr.relu_par ? ` par ${cr.relu_par}` : ''}` : 'À relire') : '—'],
          ['Problèmes', cr ? pluriel(problemes.length, 'problème numéroté', 'problèmes numérotés') : '—'],
          ['Mail de suivi', cr ? (cr.mail_envoye_le ? `parti le ${le(cr.mail_envoye_le)}${cr.mail_envoye_par ? ` par ${cr.mail_envoye_par}` : ''}` : 'Pas encore parti') : '—'],
        ],
        titreListe: 'Ses problèmes, numérotés et chiffrés',
        liste: problemes.map((p) => ({ cle: p.numero, libelle: `${p.numero} · ${enUneLigne(p.probleme, 50)}`, meta: p.cout || 'non chiffré' })),
        documents: [{ cle: 'cr', libelle: 'Compte rendu', href: `${base}?onglet=compte-rendu`, existe: !!cr }],
        trace,
      };
    }
    case 'r2': {
      const jeu = f.jeu;
      const problemes: Probleme[] = Array.isArray(jeu?.problemes) ? jeu.problemes : [];
      const ou = jeu ? avancementReponses(problemes, jeu.choix) : null;
      const rdv = f.r2Passee || f.r2Prevue;
      const nReponses = problemes.reduce((n, p) => n + (p.reponses?.length || 0), 0);
      const lienFiche = f.auditR2 ? `${base}?onglet=audit&fiche=${f.auditR2.id}&etape=r2` : `${base}?onglet=audit&etape=r2`;
      const trR2 = rdv ? transcriptions.find((t) => t.rdv_id === rdv.id) || null : null;
      const notee = lectureFiche(f.auditR2);
      const rdvPasse = !!f.r2Passee;
      return {
        faits: [
          ['Réponses proposées', jeu ? `${nReponses} pour ${pluriel(problemes.length, 'problème')}` : 'Pas encore'],
          ['Retenues', ou ? `${ou.retenues} sur ${pluriel(ou.coches, 'problème coché', 'problèmes cochés')}${jeu.choix_par ? `, par ${jeu.choix_par}` : ''}` : '—'],
          ['Démo', jeu ? (jeu.demo_url ? `prête · ${ou!.construits}/${ou!.retenues} construites` : `${ou!.construits}/${ou!.retenues} construites`) : '—'],
          ['Visio R2', rdv ? `${leA(rdv.debut)}${rdv.invite_nom ? ` avec ${rdv.invite_nom}` : ''}` : 'Pas encore calée'],
          ['Fiche R2', f.auditR2 ? `préparée le ${le(f.auditR2.cree_le)}` : '—'],
          ['Compte rendu R2', f.crR2 ? `le ${le(f.crR2.cree_le)}${f.crR2.verdict ? ` · ${VERDICTS[f.crR2.verdict]}` : ''}` : '—'],
        ],
        titreListe: 'Ce qu’on lui montre, problème par problème',
        liste: problemes
          .filter((p) => choixDe(jeu.choix, p.numero).coche === true)
          .map((p) => {
            const r = retenue(p, jeu.choix);
            return { cle: p.numero, libelle: `${p.numero} · ${r ? enUneLigne(r.titre, 50) : 'réponse à choisir'}`, meta: choixDe(jeu.choix, p.numero).construit ? 'construite' : 'à construire', fait: choixDe(jeu.choix, p.numero).construit === true };
          }),
        documents: [
          { cle: 'reponses', libelle: 'Réponses et démo', href: `${base}?onglet=reponses`, existe: !!jeu },
          { cle: 'fiche-r2', libelle: 'Fiche R2', href: f.auditR2 ? `${base}?onglet=audit&fiche=${f.auditR2.id}&etape=r2` : `${base}?onglet=audit&etape=r2`, existe: !!f.auditR2 },
          ...(jeu?.demo_url ? [{ cle: 'demo', libelle: 'Sa démo', href: jeu.demo_url, existe: true }] : []),
        ],
        trace,
        rdv: resumeRdv(client, 'La visio R2 n’est pas encore calée.', rdv, f.auditR2, lienFiche, 'Fiche R2', [
          ...(!jeu ? [{ cle: 'reponses', libelle: 'Réponses et démo', href: `${base}?onglet=reponses` }] : []),
          ...(!rdv ? [{ cle: 'rdv', libelle: 'Caler la visio R2', href: `${base}?onglet=rendez-vous` }] : []),
          ...(notee.reponses.length === 0 && !notee.phrase && !notee.chiffres.length ? [{ cle: 'fiche-r2', libelle: 'Fiche R2', href: lienFiche }] : []),
          ...(rdvPasse && !trR2 ? [{ cle: 'transcription', libelle: 'Transcription', href: `${base}?onglet=transcription` }] : []),
          ...(rdvPasse && !f.crR2 ? [{ cle: 'cr', libelle: 'Compte rendu de la R2', href: `${base}?onglet=compte-rendu` }] : []),
        ], [
          ['Démo', jeu ? (jeu.demo_url ? `prête · ${ou!.construits}/${ou!.retenues} construites` : `${ou!.construits}/${ou!.retenues} construites`) : '—'],
          ['Fiche remplie par', f.auditR2?.reponses_par || '—'],
        ], lectureFiche(f.auditR1).phrase || lectureCompteRendu(f.cr).phrase, f.crR2 ? { cr: f.crR2, href: `${base}?onglet=compte-rendu&cr=${f.crR2.id}` } : null),
      };
    }
    case 'proposition': {
      const p = f.prop;
      const lignes = p ? pairesChiffrage(p.chiffrage) : [];
      const options = p ? optionsDe(p.chiffrage) : [];
      return {
        faits: [
          ['Titre', p ? enUneLigne(p.titre, 70) : 'Pas encore écrite'],
          ['Pour', p?.pour || (p ? client.contact || '—' : '—')],
          ...lignes.map(([a, b]) => [a, b] as Fait),
          ['Validée', p ? (p.validee_le ? `le ${le(p.validee_le)}${p.validee_par ? ` par ${p.validee_par}` : ''}` : 'Pas encore (Teo valide)') : '—'],
          ['Envoyée', p ? (p.envoyee_le ? `le ${le(p.envoyee_le)}${p.envoyee_par ? ` par ${p.envoyee_par}` : ''}` : 'Pas encore') : '—'],
          ['Sa page', p ? (p.page_en_ligne ? 'en ligne, suivie' : 'pas en ligne') : '—'],
        ],
        titreListe: options.length ? 'Les options proposées' : undefined,
        liste: options.map((o) => ({ cle: o.id, libelle: `${o.nom}${o.recommandee ? ' · recommandée' : ''}`, meta: o.lignes.filter(([a]) => a === 'Chaque mois' || a === 'Une seule fois').map(([a, b]) => `${b} ${a === 'Chaque mois' ? '/ mois' : 'une fois'}`).join(' + ') })),
        documents: [{ cle: 'proposition', libelle: 'Proposition', href: `${base}?onglet=proposition`, existe: !!p }],
        trace,
      };
    }
    case 'signature': {
      const p = f.prop;
      const apres = p?.envoyee_le ? entre(p.envoyee_le, null) : [];
      const passage = [...suivi].reverse().find((s) => s.type === 'statut' && s.nouveau_statut === 'client');
      const quand = f.signe ? passage?.date_le || client.maj_le : null;
      /* une relance : un appel ou une action notés après l'envoi, avant le jour de la signature */
      const relances = apres.filter(
        (s) => (s.type === 'appel' || s.type === 'action') && new Date(s.date_le) > new Date(p.envoyee_le) && (!quand || ecartJours(s.date_le, new Date(quand)) < 0),
      ).length;
      const recommandee = p ? optionsDe(p.chiffrage).find((o) => o.recommandee) : null;
      const montant = p ? (recommandee ? recommandee.nom : pairesChiffrage(p.chiffrage).map(([a, b]) => `${a.toLowerCase()} ${b}`)[0]) : null;
      return {
        faits: [
          ['Proposition envoyée', p?.envoyee_le ? `le ${le(p.envoyee_le)}` : 'Pas encore'],
          ['Relances', p?.envoyee_le ? (relances ? pluriel(relances, 'relance') : 'Aucune pour l’instant') : '—'],
          ['Signé', quand ? `le ${le(quand)}` : 'Pas encore'],
          ['Ce qu’il a signé', f.signe && montant ? montant : '—'],
          ['La suite', f.signe ? 'Lancement : la visio dix jours avant l’audit sur site' : 'Relancer jusqu’à la réponse'],
        ],
        titreListe: 'Depuis l’envoi de la proposition',
        liste: apres.map(itemSuivi),
        documents: [{ cle: 'proposition', libelle: 'Proposition', href: `${base}?onglet=proposition`, existe: !!p }],
        trace: quand ? { texte: `Signé le ${le(quand)}`, quand } : trace,
      };
    }
    default: {
      /* On livre : l'étape, ce qui en sort, et son document quand il existe */
      const e = etapeParCle(cle)!; // contenuEtape reçoit la clé d'une étape déjà trouvée (EtapeClient, plus bas)
      const DOCS: Record<string, [string, string, boolean]> = {
        lancement: ['Visio de lancement', `${base}?onglet=audit&etape=lancement`, dossier.audits.some((a: LigneFiche) => a.version === 'LANCEMENT')],
        'audit-sur-site': ['Audit sur site', `${base}?onglet=sur-site`, dossier.fichesPoste.length > 0 || dossier.missions.length > 0],
        synthese: ['Synthèse et plan', `${base}?onglet=sur-site&poste=document`, (dossier.syntheses || []).length > 0],
        restitution: ['Restitution', `${base}?onglet=restitution&poste=reunion`, dossier.audits.some((a: LigneFiche) => a.version === 'RESTITUTION')],
        'mise-en-place': ['Mise en place', `${base}?onglet=mise-en-place&poste=tableau`, (dossier.mises || []).length > 0],
        formation: ['Formation', `${base}?onglet=formation&poste=qui`, (dossier.formations || []).length > 0],
        demarrage: ['Démarrage', `${base}?onglet=demarrage&poste=bascule`, (dossier.demarrages || []).length > 0],
        'jalon-direction': ['Jalon de direction', `${base}?onglet=suivi-mensuel&poste=jalon`, (dossier.rdv || []).some((r: LigneRdv) => !r.annule_le && /\bjalon\b/i.test(r.titre || ''))], // lot 4
        'suivi-mensuel': ['Suivi mensuel', `${base}?onglet=suivi-mensuel&poste=mois`, (dossier.suivis || []).length > 0],
      };
      const d = DOCS[cle];
      return {
        faits: [
          ['Ce qui en sort', e.sort],
          ['Qui', e.qui || 'L’équipe'],
          ...(cle === ici?.cle ? ([['À faire', ici.faire]] as Fait[]) : []),
          ...(trace ? ([['Ce qui le prouve', trace.texte]] as Fait[]) : []),
        ],
        liste: [],
        documents: d ? [{ cle, libelle: d[0], href: d[1], existe: d[2] }] : [],
        trace,
      };
    }
  }
}

export function EtapeClient({ client, dossier, ici, cle, suivi }: { client: LigneClient; dossier: Dossier; ici: Ici; cle: string; suivi: LigneSuivi[] }) {
  const etatApp = useEtat();
  const e = etapeParCle(cle)!; // la fiche n'ouvre cette page que pour une étape du parcours (Fiche.jsx)
  const base = `/clients/${client.id}`;
  const transcriptions: LigneTranscription[] = (etatApp.transcriptions || []).filter((t: LigneTranscription) => t.client_id === client.id && !t.supprime_le);
  const etat = etatDe(e, ici);
  const c = contenuEtape(e.cle, client, dossier, ici, suivi, transcriptions);
  /* 07/12/2026 : la page du volet qui accueille cette étape (R1 accueille le compte rendu, Proposition la signature…) ; ses vues
     font le sélecteur en tête de page, comme dans l'en-tête de la fiche (voir pagesDuClient dans ../navigation.tsx) */
  const vues =
    pagesDuClient(client, { onglet: 'etape', etape: e.cle }, dossier, ici, transcriptions.length, (etatApp.missions || []).some((m: { client_id: string; supprime_le?: string | null }) => m.client_id === client.id && !m.supprime_le))
      .flatMap((g) => g.pages)
      .find((p) => p.vues.some((v) => v.actif))?.vues || [];
  const blocNom = (BLOCS.find(([b]) => b === e.bloc) || [e.bloc, e.bloc])[1];
  const ici_ = ici ? etapeParCle(ici.cle) : null;
  const quand = etat === 'fait' ? c.trace?.quand || null : etat === 'encours' ? ici!.depuis || null : null; // « en cours » : l'étape du moment existe (etatDe)
  /* « nov. » finit déjà par un point : pas de second point derrière une date */
  const phrase = (t: string) => (t.endsWith('.') ? t : `${t}.`);
  const sort = `${e.sort.charAt(0).toLowerCase()}${e.sort.slice(1)}`;
  const resume =
    etat === 'fait'
      ? `Fait : ${phrase(c.trace?.texte || (ici?.manuelle ? 'étape passée, choisie à la main' : 'étape passée'))} Ce qui en est sorti : ${sort}`
      : etat === 'encours'
        ? `En cours${quand ? ` ${depuis(quand)}` : ''} : ${phrase(ici!.faire)} Ce qui doit en sortir : ${sort}`
        : client.statut === 'perdu'
          ? "Client perdu : le parcours s'est arrêté avant cette étape."
          : ici_
            ? `Pas encore : ${client.nom} est à l'étape « ${ici_.libelle} ». Cette étape donnera : ${sort}`
            : "Pas encore : le parcours de ce client n'a pas commencé.";
  const sante = etat === 'fait' ? 'fait' : 'encours';
  const titreMaj = etat === 'fait' ? 'Ce qui s’est passé' : etat === 'encours' ? 'À faire à cette étape' : 'Ce qui l’attend';
  const docs = c.documents;
  const docPrincipal = docs.find((d) => d.existe && !/^https?:/.test(d.href)) || null;
  const optionsDocs: Option[] = [
    ...docs.map(
      (d): Option => ({
        cle: d.cle,
        libelle: d.libelle,
        meta: d.existe ? 'rangé' : 'pas encore',
        icone: d.existe ? <IconeDocument /> : <FileText width={16} height={16} />,
        href: d.href,
      }),
    ),
  ];
  const optionsQui: Option[] = [
    ...(client.suivi_par ? [{ cle: 'suivi', libelle: `Suivi par ${client.suivi_par}`, icone: <IconeGroupe />, href: base }] : []),
    { cle: 'fiche', libelle: 'Ouvrir la fiche du client', icone: <ArrowRight width={16} height={16} />, href: base },
  ];
  const optionsEtapes = (bloc: string): Option[] =>
    ETAPES_PARCOURS.filter((x) => x.bloc === bloc).map((x) => {
      const ex = etatDe(x, ici);
      return { cle: x.cle, libelle: x.libelle, meta: LIBELLE_ETAT[ex], icone: <IconeEtat etat={ex} />, coche: x.cle === e.cle, href: `${base}?etape=${x.cle}` };
    });
  const derniers = [...suivi].sort((a, b) => +new Date(b.date_le) - +new Date(a.date_le)).slice(0, 5);

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <h1 className="sr-only">{`${client.nom} · ${e.libelle}`}</h1>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium text-sm">
          <Link href={base}>{client.nom}</Link> · {blocNom}
        </span>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        <nav className="flex w-fit items-center gap-1 rounded-lg border p-0.5" aria-label="Vues de l'étape">
          {vues.length > 1 ? (
            /* le sélecteur de la page : ses vues ; une vue pas encore rangée reste là, en gris */
            vues.map((v) =>
              v.actif ? (
                <span key={v.cle} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" data-actif="" aria-current="page">
                  {v.libelle}
                </span>
              ) : (
                <Link key={v.cle} href={v.href} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" data-vide={v.vide ? '' : undefined} title={v.vide ? 'Rien de rangé pour l’instant' : undefined}>
                  {v.libelle}
                </Link>
              ),
            )
          ) : (
            <>
              <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" data-actif="" aria-current="page">
                Aperçu
              </span>
              {docPrincipal ? (
                <Link href={docPrincipal.href} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm">
                  {docPrincipal.libelle}
                </Link>
              ) : null}
            </>
          )}
        </nav>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <article className="min-w-0 truncate">
          <span className="flex size-8 items-center justify-center rounded-lg border text-muted-foreground" style={{ background: 'color-mix(in srgb, var(--ef-foreground) 18%, transparent)', color: 'var(--ef-foreground)' }}>
            <Icone nom={e.icone} taille={24} />
          </span>
          <h2 className="font-semibold text-lg">{e.libelle}</h2>
          <p className="text-pretty text-muted-foreground text-sm">{c.rdv ? c.rdv.ligne : resume}</p>
          <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
            <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">Propriétés</span>
            <MenuOptions
              raccourci="s"
              titre="Les étapes de ce bloc…"
              teinte={etat === 'fait' ? 'vert' : 'gris'}
              declencheur={
                <>
                  <IconeEtat etat={etat} />
                  {LIBELLE_ETAT[etat]}
                </>
              }
              options={optionsEtapes(e.bloc)}
              largeur={320}
            />
            <MenuOptions
              raccourci="v"
              titre="Les documents de l'étape…"
              declencheur={
                <>
                  <IconeCalendrier passe={etat === 'fait'} />
                  {quand ? jourBref(quand) : 'Pas de date'}
                </>
              }
              options={optionsDocs}
              largeur={320}
            />
            <MenuOptions
              raccourci="e"
              titre="Qui s'en charge…"
              declencheur={
                <>
                  <IconeGroupe />
                  <span className="min-w-0 truncate" title={e.qui}>
                    {e.qui || 'L’équipe'}
                  </span>
                </>
              }
              options={optionsQui}
              largeur={300}
            />
          </div>

          {/* 07/12/2026, Teo : « ça doit être étalé sur tout le truc », pour toutes les sous-pages du client. Au large
              (habillage.css), ce qui s'est passé à gauche et la liste propre à l'étape à droite, côte à côte. */}
          <div className="flex min-w-0 flex-col gap-4" data-deux={c.titreListe ? '' : undefined}>
          <div className="flex min-w-0 flex-col gap-4">
          {c.rdv ? (
            <>
              {/* 07/12/2026, Teo : « pour réduire la longueur, tu peux en mettre à droite aussi, là où c'est vide » :
                  sa phrase et ses chiffres côte à côte, ses réponses sur deux ou trois colonnes selon la largeur */}
              <div className="grid gap-4 lg:grid-cols-2">
                <section>
                  <h3 className="font-medium text-sm">Sa phrase</h3>
                  {c.rdv.phrase ? (
                    <blockquote className="text-sm">
                      « {c.rdv.phrase} »{c.rdv.phraseDe ? <span className="text-muted-foreground text-xs"> ({c.rdv.phraseDe})</span> : null}
                    </blockquote>
                  ) : (
                    <blockquote className="text-sm" data-vide="">
                      « … » <span className="text-muted-foreground text-xs">rien de noté</span>
                    </blockquote>
                  )}
                </section>
                {c.rdv.chiffres.length ? (
                  <section>
                    <h3 className="font-medium text-sm">Ses chiffres</h3>
                    <ul className="flex flex-wrap items-center gap-2">
                      {c.rdv.chiffres.map((x, i) => (
                        <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={i}>{x}</li>
                      ))}
                    </ul>
                  </section>
                ) : null}
              </div>
              <h3 className="font-medium text-sm">
                Ses réponses{c.rdv.source ? <span className="text-muted-foreground text-xs"> · {c.rdv.source}</span> : null}
              </h3>
              {c.rdv.reponses.length ? (
                <>
                  <dl className="flex flex-col gap-2">
                    {c.rdv.reponses.map((x) => (
                      <div key={x.cle}>
                        <dt className="text-muted-foreground">{x.question}</dt>
                        <dd className="min-w-0">{x.reponse}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link href={c.rdv.fiche.href} className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline">
                    Ouvrir {/^compte/i.test(c.rdv.fiche.libelle) ? 'le' : 'la'} {c.rdv.fiche.libelle.charAt(0).toLowerCase()}{c.rdv.fiche.libelle.slice(1)} <ArrowRight width={14} height={14} aria-hidden="true" />
                  </Link>
                </>
              ) : c.rdv.source ? null : (
                <p className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                  <span className="text-muted-foreground text-xs">
                    Rien de noté : la {c.rdv.fiche.libelle.charAt(0).toLowerCase()}{c.rdv.fiche.libelle.slice(1)} est vide.
                  </span>
                  <Link href={c.rdv.fiche.href} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm">
                    Remplir <ArrowRight width={14} height={14} aria-hidden="true" />
                  </Link>
                </p>
              )}
              {c.rdv.promesses.length ? (
                <>
                  <h3 className="font-medium text-sm">Ce qu’on lui a promis</h3>
                  <ul className="flex flex-wrap items-center gap-2">
                    {c.rdv.promesses.map((x, i) => (
                      <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={i}>{x}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </>
          ) : (
          <details className="cn-card flex min-w-0 flex-col gap-3 px-4" open aria-label={titreMaj}>
            <summary className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium text-sm">
                {titreMaj}
                <svg className="flex shrink-0 text-muted-foreground" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M5.2 6.4h5.6L8 9.6z" fill="currentColor" />
                </svg>
              </span>
              {docPrincipal ? (
                <Link href={docPrincipal.href} className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline">
                  <ExternalLink width={14} height={14} aria-hidden="true" /> {docPrincipal.libelle}
                </Link>
              ) : null}
            </summary>
            <p className="text-muted-foreground text-xs">
              <IconeSante sante={sante} />
              <span data-teinte={SANTES[sante].teinte}>{LIBELLE_ETAT[etat]}</span>
              <span className="text-muted-foreground text-xs" aria-hidden="true">
                <Icone nom={e.icone} taille={11} />
              </span>
              <span className="text-muted-foreground text-xs">{blocNom}</span>
              <span className="text-muted-foreground text-xs">{`étape ${e.n} sur ${ETAPES_PARCOURS.length}`}</span>
            </p>
            <p className="min-w-0 truncate">{e.quoi}</p>
            {/* Version 2 du parcours (10/12/2026) : le délai de l'étape et ses règles, tirés de src/lib/parcours.js */}
            {e.delai || e.regles?.length ? (
              <div className="flex flex-col gap-2">
                {e.delai ? (
                  <p className="min-w-0 truncate">
                    <strong className="font-medium">Délai</strong> : {e.delai}
                  </p>
                ) : null}
                {e.regles?.length ? (
                  <ul className="flex flex-col">
                    {e.regles.map((r: string) => (
                      <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={r}>{r}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
            {c.faits.length ? (
              <dl className="text-pretty text-muted-foreground text-sm">
                {c.faits.map(([dt, dd]) => (
                  <div key={dt}>
                    <dt className="text-muted-foreground">{dt}</dt>
                    <dd className="min-w-0">{dd}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </details>
          )}
          </div>

          {c.titreListe ? (
            <div className="flex min-w-0 flex-col gap-4">
              <h3 className="font-medium text-sm">{c.titreListe}</h3>
              {c.liste.length ? (
                <ul className="flex flex-col">
                  {c.liste.map((x) => (
                    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.cle}>
                      <IconeStatutProjet etat={x.fait === false ? 'planifie' : 'fait'} />
                      <span title={x.libelle}>{x.libelle}</span>
                      {x.meta ? (
                        <span className="text-muted-foreground text-xs" title={x.meta}>
                          {x.meta}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="min-w-0 truncate text-muted-foreground text-xs">Rien de rangé pour l’instant.</p>
              )}
            </div>
          ) : null}
          </div>

          {c.rdv ? (
            <>
              <p className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50 text-muted-foreground">
                {c.rdv.manque.length ? <span>Il manque :</span> : <span className="text-muted-foreground text-xs">Rien ne manque.</span>}
                {c.rdv.manque.map((b) => (
                  <Link key={b.cle} href={b.href} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm">
                    {b.libelle}
                  </Link>
                ))}
              </p>
              {docs.some((d) => d.existe && !c.rdv!.manque.some((m) => m.cle === d.cle)) ? (
                <p className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                  <span className="text-muted-foreground text-xs">Rangé :</span>
                  {docs
                    .filter((d) => d.existe && !c.rdv!.manque.some((m) => m.cle === d.cle))
                    .map((d) =>
                      /^https?:/.test(d.href) ? (
                        <a key={d.cle} href={d.href} target="_blank" rel="noreferrer" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm">
                          {d.libelle} <ExternalLink width={12} height={12} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link key={d.cle} href={d.href} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm">
                          {d.libelle}
                        </Link>
                      ),
                    )}
                </p>
              ) : null}
              <p className="flex flex-col gap-2">
                <span>Infos</span>
                {c.rdv.infos.map(([a, b]) => (
                  <span key={a}>
                    {a} : <span className="font-medium">{b}</span>
                  </span>
                ))}
              </p>
            </>
          ) : docs.length ? (
            <>
              <h3 className="font-medium text-sm">Les documents de l’étape</h3>
              <ul className="flex flex-col">
                {docs.map((d) => (
                  <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={d.cle}>
                    {/^https?:/.test(d.href) ? (
                      <a href={d.href} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline">
                        <ExternalLink width={16} height={16} aria-hidden="true" />
                        <span>{d.libelle}</span>
                        <span className="text-muted-foreground text-xs">s’ouvre dans le navigateur</span>
                      </a>
                    ) : (
                      <Link href={d.href} className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline">
                        <IconeStatutProjet etat={d.existe ? 'fait' : 'planifie'} />
                        <span>{d.libelle}</span>
                        <span className="text-muted-foreground text-xs">{d.existe ? 'rangé' : 'pas encore rangé'}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </article>

        <aside className="flex min-w-0 flex-col gap-4" aria-label="Le client à cette étape">
          {/* l'ordre des cartes de Linear : Properties, Milestones, Activity */}
          <CarteDroite titre="Propriétés">
            <dl className="grid gap-x-4 gap-y-2 text-sm" style={{ gridTemplateColumns: "minmax(7rem, auto) 1fr" }}>
              <div>
                <dt className="text-muted-foreground">Client</dt>
                <dd className="min-w-0">
                  <MenuOptions plat titre="La fiche…" declencheur={<>{client.nom}</>} options={optionsQui} largeur={300} />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Bloc</dt>
                <dd className="min-w-0">
                  <MenuOptions
                    plat
                    titre="Les étapes de ce bloc…"
                    declencheur={
                      <>
                        <IconeDiese />
                        {blocNom}
                      </>
                    }
                    options={optionsEtapes(e.bloc)}
                    largeur={320}
                  />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">État</dt>
                <dd className="min-w-0">
                  <MenuOptions
                    plat
                    titre="Les documents de l'étape…"
                    declencheur={
                      <>
                        <IconeEtat etat={etat} />
                        {LIBELLE_ETAT[etat]}
                      </>
                    }
                    options={optionsDocs}
                    largeur={320}
                  />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Date</dt>
                <dd className={quand ? undefined : 'lin-props-vide'}>
                  <MenuOptions
                    plat
                    titre="Les documents de l'étape…"
                    declencheur={
                      <>
                        <IconeCalendrier passe={etat === 'fait'} />
                        {quand ? jourBref(quand) : 'Aucune'}
                      </>
                    }
                    options={optionsDocs}
                    largeur={320}
                  />
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Qui</dt>
                <dd className="min-w-0">
                  <MenuOptions
                    plat
                    titre="Qui s'en charge…"
                    declencheur={
                      <>
                        <IconeGroupe />
                        <span className="min-w-0 truncate" title={e.qui}>
                          {e.qui || 'L’équipe'}
                        </span>
                      </>
                    }
                    options={optionsQui}
                    largeur={300}
                  />
                </dd>
              </div>
            </dl>
          </CarteDroite>

          <CarteDroite titre={`Parcours de ${client.nom}`}>
            <ul className="flex flex-col gap-2">
              {ETAPES_PARCOURS.map((x) => {
                const ex = etatDe(x, ici);
                const t = ex === 'fait' ? (x.cle === e.cle ? c.trace : traceEtape(x.cle, client, dossier, ici)) : null;
                return (
                  <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={x.cle} data-ici={x.cle === e.cle ? '' : undefined}>
                    <Losange atteint={ex !== 'avenir'} />
                    <Link href={`${base}?etape=${x.cle}`} className="min-w-0 truncate" aria-current={x.cle === e.cle ? 'page' : undefined}>
                      {x.libelle}
                    </Link>
                    <span className="text-muted-foreground text-xs">{ex === 'fait' ? (t?.quand ? jourBref(t.quand) : 'Fait') : ex === 'encours' ? 'En cours' : '—'}</span>
                    <MenuActions
                      titre={`${x.libelle}…`}
                      options={[
                        { cle: 'etape', libelle: 'Ouvrir son étape', icone: <ArrowRight width={16} height={16} />, href: `${base}?etape=${x.cle}` },
                      ]}
                    />
                  </li>
                );
              })}
            </ul>
          </CarteDroite>

          <CarteDroite
            titre="Activité"
            action={
              <Link href={`${base}?onglet=suivi`} className="inline-flex w-fit items-center gap-1 font-medium text-sm underline-offset-4 hover:underline">
                Tout voir
              </Link>
            }
          >
            {derniers.length ? (
              <ul className="flex flex-col gap-3">
                {derniers.map((s) => (
                  <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0" key={s.id}>
                    <Losange atteint />
                    <span>
                      <b>{s.auteur || TYPES_SUIVI[s.type] || 'Suivi'}</b> · {enUneLigne(s.contenu || TYPES_SUIVI[s.type], 80)} · {jourBref(s.date_le)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-3 text-muted-foreground text-sm">Aucune note ni aucun appel pour l&apos;instant.</p>
            )}
          </CarteDroite>
        </aside>
      </div>
    </div>
  );
}
