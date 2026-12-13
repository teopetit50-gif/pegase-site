/* ═════════════════════════════════════════════════════════════════════
   La restitution de l'audit : la salle de la réunion et le support à projeter (06/12/2026, Teo : « oui construit »).

   Deux pages copiées d'espace2, comme la synthèse (./SyntheseEquipe.tsx) :
     La réunion   la liste « À faire » de Daliro (./dal-mes.css, dal-mi-*) : avant la réunion (l'appel « pas de surprise »,
                  ce qui marche), ses circuits (« c'est ça » ou « à corriger »), les problèmes rangés dans la grille gain et
                  effort (confirmé ou à revoir, et ce qu'il choisit pour commencer), le plan (un nom chez lui et une date par
                  lot), sa décision. Sous la liste, l'encart d'envoi (./dal-envoi.css) ouvre le récapitulatif dans Mail, puis
                  « Plan validé » quand il a confirmé par écrit.
     Le support   la page d'un devis de Daliro (./dal-ticket.css, dal-tk-*), à projeter en plein écran : l'essentiel, ce
                  qui marche, ses circuits, les problèmes avec leur source, par quoi commencer, le plan, ce qu'on lui demande.

   Tout se note dans les réponses de la fiche RESTITUTION, sous les clés « rst.* » (src/lib/restitution.js). Les gestes
   sont ceux de l'équipe : Claude ne note ni la décision, ni l'envoi, ni « Plan validé ».
   ═════════════════════════════════════════════════════════════════════ */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { naviguer } from "../lien";
import { DalIcone, type NomDalIcone } from "./DalIcone";
import "./dal-mes.css";
import "./dal-ticket.css";
import "./dal-envoi.css";
import "./dal-bookings.css";
import "../lin/lin.css";
import "../lin/linear-initiative.css";
import "./eq-syn.css";
import "./eq-rst.css";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { dire, useInterface } from "../../coquille/Communs.jsx";
import { jourCourt } from "../../lib/dates.js";
import { eurosLisibles, heuresLisibles } from "../../lib/synthese-audit.js";
import {
  AVIS_CIRCUIT,
  AVIS_PROBLEME,
  CASES_GRILLE,
  CLE_RST,
  REPONSES_DECISION,
  avancementSalle,
  ceQuiMarche,
  essentiel,
  etatRestitution,
  grille,
  mailRecapitulatif,
  planArrete,
  premierChoix,
} from "../../lib/restitution.js";

/* Les lignes de la base (client, fiche de restitution), le dépôt et ce que la coquille prête aux écrans arrivent de
   src/donnees et de src/coquille, écrits en JavaScript : rien n'y décrit leurs champs. Ces types nomment ceux que cette
   page lit, pas plus. */
type LigneClient = { id: string; nom: string; email?: string | null };
type Reponses = Record<string, unknown>; // ce qu'une fiche a enregistré : un texte, une liste ou un objet, selon la clé
type LigneFiche = { id: string; reponses?: Reponses | null };
type Note = Record<string, string | undefined>; // un objet noté en salle (un avis, une décision, une validation) : ses champs sont des textes
type Depot = { noterAudit: (id: string, reponses: Reponses) => Promise<unknown> };
type Interface = { confirmer: (demande: { titre: string; texte: string; libelle?: string; fait?: string; faire: () => unknown }) => void };
/* La synthèse lue, la grille gain/effort et le plan arrêté : ce que src/lib/restitution.js et src/lib/synthese-audit.js
   rendent, pour ce que la salle et le support en affichent. */
type EtapeCircuit = { etape: string; qui?: string | null; outil?: string | null; ressaisie?: boolean | null };
type Circuit = { nom: string; etapes: EtapeCircuit[] };
type Synthese = { circuits: Circuit[]; problemes: unknown[] };
type ProblemeGrille = { code: string; titre: string; heures: number | null; euros?: number | null; source?: string | null; case: string };
type ProblemeLot = { code: string; titre: string; recoit?: string | null };
type Lot = { numero: number; nom: string; qui_client?: string | null; debut?: string | null; heures: number | null; problemes: ProblemeLot[] };
type EtatRestitution = ReturnType<typeof etatRestitution>; // garde la forme que src/lib/restitution.js lui donne

/* les aides de src/lib/restitution.js sont du JavaScript : ce qu'elles rendent est décrit ci-dessus */
const etatR = etatRestitution;
const planR = planArrete as (s: Synthese, r: Reponses) => Lot[];
const grilleR = grille as (s: Synthese) => ProblemeGrille[];
const mailR = mailRecapitulatif as (o: { client: LigneClient; synthese: Synthese; fiche: LigneFiche; signataire: string }) => { objet: string; texte: string };

const le = (v: string | null | undefined) => (v ? jourCourt(v).toLowerCase() : "");
const parMois = (h: number | null) => (h == null ? "—" : `${heuresLisibles(h)}/mois`);
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const objet = (v: unknown): Note => (v && typeof v === "object" && !Array.isArray(v) ? (v as Note) : {});
const ATTENTE = 700;
const NOUVEL_ESSAI = 4000;

export function RestitutionEquipe({ client, poste }: { client: LigneClient; poste: string | null }) {
  const etat = useEtat();
  const e = etatR(client, { audits: etat.audits, syntheses: etat.syntheses, missions: etat.missions });
  const preparer = `/clients/${client.id}?onglet=audit&etape=restitution${e.fiche ? `&fiche=${e.fiche.id}` : ""}`;
  if (!e.synthese || !e.fiche) {
    return (
      <div className="dal-mi">
        <div className="dal-mi-liste">
          <div className="dal-mi-vide">
            <strong>{!e.synthese ? "Pas encore de synthèse" : "Pas encore de fiche de restitution"}</strong>
            <span>
              {!e.synthese
                ? `La restitution part de la synthèse et du plan. Quand l'audit est fait, demandez à Claude : « fais la synthèse de l'audit de ${client.nom} ».`
                : "La salle de la réunion et le support se notent dans la fiche de la restitution. Créez-la d'abord, pour préparer l'appel « pas de surprise » avec le dirigeant."}{" "}
              {e.synthese ? (
                <button type="button" className="v2-lien-souligne eq-syn-lien" onClick={() => naviguer(preparer)}>
                  Préparer la restitution
                </button>
              ) : null}
            </span>
          </div>
        </div>
      </div>
    );
  }
  if (poste === "support") return <Support key={e.fiche.id} client={client} e={e} />;
  return <Salle key={e.fiche.id} client={client} e={e} preparer={preparer} signataire={etat.membre?.nom || ""} membre={etat.membre?.nom || null} />;
}

/* ═════════ l'enregistrement des notes, comme la fiche d'audit (src/ecrans/Audit.jsx) : 0,7 s après la dernière frappe ═════════ */
function useNotes(fiche: LigneFiche) {
  const depot: Depot = useDepot()!; // src/main.jsx pose toujours le dépôt au-dessus des écrans (FournisseurDepot)
  const [reponses, setReponses] = useState<Reponses>(() => fiche.reponses || {});
  const [etat, setEtat] = useState<"repos" | "attente" | "ecrit" | "erreur">("repos");
  const derniere = useRef<Reponses>(reponses);
  const aEcrire = useRef(false);
  const minuterie = useRef<ReturnType<typeof setTimeout> | null>(null); // sans minuterie en attente (null), clearTimeout ne fait rien
  const file = useRef<Promise<unknown>>(Promise.resolve());
  const ecrire = useRef<() => Promise<unknown>>(() => Promise.resolve());
  useLayoutEffect(() => {
    ecrire.current = () => {
      clearTimeout(minuterie.current!);
      minuterie.current = null;
      if (!aEcrire.current) return file.current;
      aEcrire.current = false;
      const instantane = derniere.current;
      file.current = file.current.then(async () => {
        try {
          await depot.noterAudit(fiche.id, instantane);
          if (!aEcrire.current) setEtat("ecrit");
        } catch {
          aEcrire.current = true;
          setEtat("erreur");
          clearTimeout(minuterie.current!);
          minuterie.current = setTimeout(() => ecrire.current(), NOUVEL_ESSAI);
        }
      });
      return file.current;
    };
  });
  const noter = (cle: string, valeur: unknown, { aussitot = false } = {}) => {
    const suite = { ...derniere.current };
    if (valeur === "" || valeur === false || valeur == null) delete suite[cle];
    else suite[cle] = valeur;
    derniere.current = suite;
    setReponses(suite);
    aEcrire.current = true;
    setEtat("attente");
    clearTimeout(minuterie.current!);
    if (aussitot) return ecrire.current();
    minuterie.current = setTimeout(() => ecrire.current(), ATTENTE);
    return file.current;
  };
  /* relues depuis la base (le récapitulatif noté depuis Mail, un autre membre) : elles remplacent l'écran, sauf saisie en attente */
  useEffect(() => {
    const recues = fiche.reponses || {};
    if (aEcrire.current || JSON.stringify(recues) === JSON.stringify(derniere.current)) return;
    derniere.current = recues;
    setReponses(recues);
  }, [fiche.reponses]);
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
  return { reponses, noter, etat };
}

/* ═════════ la réunion : « À faire » de Daliro ═════════ */
const ligneFaite = (fait: boolean, encours = false): NomDalIcone => (fait ? "IssueStatusDone" : encours ? "IssueStatusStarted" : "IssueStatusTodo");
/* deux ou trois choix, un seul à la fois ; un second clic sur le choix l'enlève */
export function Bascule({ options, valeur, changer, nom }: { options: { cle: string; libelle: string }[]; valeur: string | undefined; changer: (v: string | null) => void; nom: string }) {
  return (
    <span className="dal-bk-segment eq-rst-segment" role="group" aria-label={nom}>
      {options.map((o) => (
        <button key={o.cle} type="button" aria-pressed={valeur === o.cle} aria-current={valeur === o.cle ? "page" : undefined} onClick={() => changer(valeur === o.cle ? null : o.cle)}>
          {o.libelle}
        </button>
      ))}
    </span>
  );
}
type Groupe = { cle: string; libelle: string; icone?: NomDalIcone; compte: number; dates?: string; lignes: React.ReactNode };

function Salle({ client, e, preparer, signataire, membre }: { client: LigneClient; e: EtatRestitution; preparer: string; signataire: string; membre: string | null }) {
  const ui: Interface = useInterface()!; // la coquille pose toujours ce contexte au-dessus des écrans (FournisseurInterface)
  const s: Synthese = e.synthese;
  const { reponses, noter, etat } = useNotes(e.fiche);
  const [replies, setReplies] = useState<Set<string>>(new Set());
  const fiche = { ...e.fiche, reponses };
  const plan = planR(s, reponses);
  const lignesGrille = grilleR(s);
  const choisis: string[] = premierChoix(s, reponses);
  const ou = avancementSalle(s, reponses);
  const marche = ceQuiMarche(fiche);
  const decision = objet(reponses[CLE_RST.decision]);
  const recap = objet(reponses[CLE_RST.recap]);
  const validation = objet(reponses[CLE_RST.validation]);
  const noterObjet = (cle: string, champ: string, valeur: string | null) => {
    const suite = { ...objet(reponses[cle]), [champ]: valeur };
    if (valeur === "" || valeur == null) delete suite[champ];
    noter(cle, Object.keys(suite).length ? suite : null);
  };
  const basculerLot1 = (code: string) => {
    const suite = choisis.includes(code) ? choisis.filter((c) => c !== code) : [...choisis, code];
    noter(CLE_RST.lot1, suite, { aussitot: true });
  };

  const groupes: Groupe[] = [];

  /* avant la réunion */
  const appelFait = e.appel;
  groupes.push({
    cle: "avant",
    libelle: "Avant la réunion",
    icone: "Phone",
    compte: 2,
    dates: "deux jours avant",
    lignes: (
      <>
        <div className="dal-mi-ligne eq-rst-ligne">
          <button type="button" className="dal-mi-lien" aria-label="Ouvrir la préparation de l'appel" onClick={() => naviguer(preparer)} />
          <span className="dal-mi-id">Appel</span>
          <span className="dal-mi-etat" title={appelFait ? "Fait" : "À faire"}>
            <DalIcone nom={ligneFaite(appelFait)} taille={14} />
          </span>
          <span className="dal-mi-titre-cellule">
            <span className="dal-mi-nom">L&apos;appel « pas de surprise » avec le dirigeant, seul</span>
            <span className="dal-mi-puces">
              <span className="dal-mi-puce">
                <DalIcone nom="Stopwatch" taille={14} />
                20 min
              </span>
            </span>
          </span>
          <span className="dal-mi-date">{appelFait ? "fait" : "à faire"}</span>
        </div>
        <div className="dal-mi-ligne eq-rst-ligne">
          <button type="button" className="dal-mi-lien" aria-label="Ouvrir ce qui marche chez lui" onClick={() => naviguer(preparer)} />
          <span className="dal-mi-id">Marche</span>
          <span className="dal-mi-etat" title={marche.length ? "Noté" : "À noter"}>
            <DalIcone nom={ligneFaite(marche.length >= 3, marche.length > 0)} taille={14} />
          </span>
          <span className="dal-mi-titre-cellule">
            <span className="dal-mi-nom">Ce qui marche chez lui</span>
            <span className="dal-mi-puces">
              {marche.length ? (
                <span className="dal-mi-puce" title={marche.join(" · ")}>
                  <DalIcone nom="NotePad" taille={14} />
                  <span className="eq-rst-tronque">{marche[0]}</span>
                </span>
              ) : null}
            </span>
          </span>
          <span className="dal-mi-date">{`${Math.min(marche.length, 3)}/3`}</span>
        </div>
      </>
    ),
  });

  /* ses circuits */
  if (s.circuits.length) {
    groupes.push({
      cle: "circuits",
      libelle: "Ses circuits",
      icone: "Refresh",
      compte: s.circuits.length,
      dates: `${ou.circuits[0]}/${ou.circuits[1]} vus`,
      lignes: s.circuits.map((c, i) => {
        const cle = CLE_RST.circuit(i);
        const a = objet(reponses[cle]);
        const ressaisies = c.etapes.filter((x) => x.ressaisie).length;
        return (
          <div key={cle}>
            <div className="dal-mi-ligne eq-rst-ligne">
              <span className="dal-mi-id">{`C${i + 1}`}</span>
              <span className="dal-mi-etat" title={a.avis === "oui" ? "C'est ça" : a.avis === "corriger" ? "À corriger" : "Pas encore vu"}>
                <DalIcone nom={ligneFaite(a.avis === "oui", a.avis === "corriger")} taille={14} />
              </span>
              <span className="dal-mi-titre-cellule">
                <span className="dal-mi-nom">{c.nom}</span>
                <span className="dal-mi-puces">
                  <span className="dal-mi-puce">
                    <DalIcone nom="Subissue" taille={14} />
                    {pluriel(c.etapes.length, "étape", "étapes")}
                  </span>
                  {ressaisies ? (
                    <span className="dal-mi-puce">
                      <DalIcone nom="Alert" taille={14} />
                      {pluriel(ressaisies, "ressaisie", "ressaisies")}
                    </span>
                  ) : null}
                </span>
              </span>
              <span className="dal-mi-date eq-rst-actions">
                <Bascule nom={`Avis sur le circuit ${c.nom}`} options={AVIS_CIRCUIT} valeur={a.avis} changer={(v) => noterObjet(cle, "avis", v)} />
              </span>
            </div>
            {a.avis === "corriger" ? (
              <div className="eq-rst-sous">
                <input className="dal-env-champ" data-ok={a.correction ? "" : undefined} value={a.correction || ""} placeholder="Ce qu'il corrige, avec ses mots" aria-label={`Correction du circuit ${c.nom}`} onChange={(ev) => noterObjet(cle, "correction", ev.target.value)} />
              </div>
            ) : null}
          </div>
        );
      }),
    });
  }

  /* les problèmes, dans la grille gain et effort */
  let premiereCase = true;
  for (const g of CASES_GRILLE) {
    const lignes = lignesGrille.filter((p) => p.case === g.cle);
    if (!lignes.length) continue;
    const vus = lignes.filter((p) => objet(reponses[CLE_RST.probleme(p.code)]).avis).length;
    const aide = premiereCase ? " · cochez ce qu'il lance en premier" : "";
    premiereCase = false;
    groupes.push({
      cle: `grille:${g.cle}`,
      libelle: g.titre,
      icone: g.cle === "dabord" ? "Flag" : g.cle === "a-preciser" ? "Triage" : undefined,
      compte: lignes.length,
      dates: `${g.aide} · ${vus}/${lignes.length} vus${aide}`,
      lignes: lignes.map((p) => {
        const cle = CLE_RST.probleme(p.code);
        const a = objet(reponses[cle]);
        const dansLot1 = choisis.includes(p.code);
        return (
          <div key={cle}>
            <div className="dal-mi-ligne eq-rst-ligne" data-choisie={dansLot1 ? "" : undefined}>
              {/* la case « Choisir » d'« À faire » (AFaire.tsx d'espace2) : cochée, le problème part dans le lot 1 */}
              <button type="button" role="checkbox" className="dal-mi-case" aria-checked={dansLot1} aria-label={`Dans le lot 1 : ${p.titre}`} title="Dans le lot 1 : ce qu'il lance en premier" onClick={() => basculerLot1(p.code)}>
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M13.53 3.97a.75.75 0 0 1 0 1.06l-7 7a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06L6 10.44l6.47-6.47a.75.75 0 0 1 1.06 0" />
                </svg>
              </button>
              <span className="dal-mi-id">{p.code}</span>
              <span className="dal-mi-etat" title={a.avis === "oui" ? "Confirmé" : a.avis === "revoir" ? "À revoir" : "Pas encore vu"}>
                <DalIcone nom={ligneFaite(a.avis === "oui", a.avis === "revoir")} taille={14} />
              </span>
              <span className="dal-mi-titre-cellule">
                <span className="dal-mi-nom" title={p.titre}>
                  {p.titre}
                </span>
                <span className="dal-mi-puces">
                  <span className="dal-mi-puce">
                    <DalIcone nom="Stopwatch" taille={14} />
                    {parMois(p.heures)}
                  </span>
                  {p.source ? (
                    <span className="dal-mi-puce eq-rst-puce-source" title={`Source : ${p.source}`}>
                      <DalIcone nom="Users" taille={14} />
                      <span className="eq-rst-tronque">{p.source}</span>
                    </span>
                  ) : null}
                </span>
              </span>
              <span className="dal-mi-date eq-rst-actions">
                <Bascule nom={`Avis sur ${p.code}`} options={AVIS_PROBLEME} valeur={a.avis} changer={(v) => noterObjet(cle, "avis", v)} />
              </span>
            </div>
            {a.avis === "revoir" ? (
              <div className="eq-rst-sous">
                <input className="dal-env-champ" data-ok={a.note ? "" : undefined} value={a.note || ""} placeholder="Ce qu'il en dit : le chiffre à revoir, ce qui manque" aria-label={`Note sur ${p.code}`} onChange={(ev) => noterObjet(cle, "note", ev.target.value)} />
              </div>
            ) : null}
          </div>
        );
      }),
    });
  }

  /* le plan : un nom chez lui et une date par lot */
  groupes.push({
    cle: "plan",
    libelle: "Le plan",
    icone: "Project",
    compte: plan.length,
    dates: `${ou.lots[0]}/${ou.lots[1]} avec un nom et une date`,
    lignes: plan.map((l) => {
      const cle = CLE_RST.lot(l.numero);
      return (
        <div key={cle} className="dal-mi-ligne eq-rst-ligne">
          <span className="dal-mi-id">{`Lot ${l.numero}`}</span>
          <span className="dal-mi-etat" title={l.qui_client && l.debut ? "Nom et date notés" : "Nom ou date à noter"}>
            <DalIcone nom={ligneFaite(Boolean(l.qui_client && l.debut), Boolean(l.qui_client || l.debut))} taille={14} />
          </span>
          <span className="dal-mi-titre-cellule">
            <span className="dal-mi-nom" title={l.problemes.map((p) => `${p.code} ${p.titre}`).join(" · ")}>
              {l.nom}
            </span>
            <span className="dal-mi-puces">
              <span className="dal-mi-puce">
                <DalIcone nom="Subissue" taille={14} />
                {l.problemes.map((p) => p.code).join(", ") || "vide"}
              </span>
              {l.heures != null ? (
                <span className="dal-mi-puce">
                  <DalIcone nom="Stopwatch" taille={14} />
                  {parMois(l.heures)}
                </span>
              ) : null}
            </span>
          </span>
          <span className="dal-mi-date eq-rst-actions">
            <input className="dal-env-champ eq-rst-qui" data-ok={l.qui_client ? "" : undefined} value={l.qui_client || ""} placeholder="Qui chez lui" aria-label={`Qui chez lui pour le lot ${l.numero}`} onChange={(ev) => noterObjet(cle, "qui_client", ev.target.value)} />
            <input className="dal-env-champ eq-rst-jour" data-ok={l.debut ? "" : undefined} type="date" value={l.debut || ""} aria-label={`Date du lot ${l.numero}`} onChange={(ev) => noterObjet(cle, "debut", ev.target.value)} />
          </span>
        </div>
      );
    }),
  });

  /* sa décision */
  groupes.push({
    cle: "decision",
    libelle: "Sa décision",
    icone: "Signature",
    compte: 1,
    dates: decision.reponse ? REPONSES_DECISION.find((x) => x.cle === decision.reponse)?.libelle : "à noter en fin de réunion",
    lignes: (
      <>
        <div className="dal-mi-ligne eq-rst-ligne">
          <span className="dal-mi-id">Réponse</span>
          <span className="dal-mi-etat">
            <DalIcone nom={ligneFaite(decision.reponse === "oui", Boolean(decision.reponse))} taille={14} />
          </span>
          <span className="dal-mi-titre-cellule">
            <span className="dal-mi-nom">Sa réponse au plan</span>
          </span>
          <span className="dal-mi-date eq-rst-actions">
            <Bascule nom="Sa réponse au plan" options={REPONSES_DECISION} valeur={decision.reponse} changer={(v) => noterObjet(CLE_RST.decision, "reponse", v)} />
          </span>
        </div>
        {decision.reponse === "reflechit" ? (
          <div className="dal-mi-ligne eq-rst-ligne">
            <span className="dal-mi-id">Date</span>
            <span className="dal-mi-etat">
              <DalIcone nom={ligneFaite(Boolean(decision.date_reponse))} taille={14} />
            </span>
            <span className="dal-mi-titre-cellule">
              <span className="dal-mi-nom">La date à laquelle il nous répond</span>
            </span>
            <span className="dal-mi-date eq-rst-actions">
              <input className="dal-env-champ eq-rst-jour" data-ok={decision.date_reponse ? "" : undefined} type="date" value={decision.date_reponse || ""} aria-label="La date de sa réponse" onChange={(ev) => noterObjet(CLE_RST.decision, "date_reponse", ev.target.value)} />
            </span>
          </div>
        ) : null}
        <div className="dal-mi-ligne eq-rst-ligne">
          <span className="dal-mi-id">Départ</span>
          <span className="dal-mi-etat">
            <DalIcone nom={ligneFaite(Boolean(decision.demarrage))} taille={14} />
          </span>
          <span className="dal-mi-titre-cellule">
            <span className="dal-mi-nom">La date de démarrage du premier lot</span>
          </span>
          <span className="dal-mi-date eq-rst-actions">
            <input className="dal-env-champ eq-rst-jour" data-ok={decision.demarrage ? "" : undefined} type="date" value={decision.demarrage || ""} aria-label="La date de démarrage du premier lot" onChange={(ev) => noterObjet(CLE_RST.decision, "demarrage", ev.target.value)} />
          </span>
        </div>
        <div className="eq-rst-sous">
          <input className="dal-env-champ" data-ok={decision.remarques ? "" : undefined} value={decision.remarques || ""} placeholder="Ce qu'il a dit, mot pour mot" aria-label="Ce qu'il a dit" onChange={(ev) => noterObjet(CLE_RST.decision, "remarques", ev.target.value)} />
        </div>
      </>
    ),
  });

  const DIT = { repos: "", attente: "Enregistrement…", ecrit: "Enregistré", erreur: "Non enregistré, nouvel essai…" };
  const fenetre = e.fenetre ? `Réunion à tenir entre le ${le(e.fenetre.du)} et le ${le(e.fenetre.au)} (J+7 à J+10 après l'audit sur site). ` : "";

  const validerPlan = () =>
    ui.confirmer({
      titre: "Plan validé ?",
      libelle: "Noter « Plan validé »",
      texte: `${client.nom} a confirmé le plan par écrit, en réponse au récapitulatif. L'app le note et le client passe à la Mise en place.`,
      faire: () => noter(CLE_RST.validation, { le: new Date().toISOString(), par: membre }, { aussitot: true }),
      fait: "Plan validé : le client passe à la Mise en place",
    });
  const retirerValidation = () => void noter(CLE_RST.validation, null, { aussitot: true }).then(() => dire("Validation retirée"));

  return (
    <>
      <p className="dal-mi-intro">
        {fenetre}
        {`${e.prochaine}. `}
        {`Circuits ${ou.circuits[0]}/${ou.circuits[1]}, problèmes ${ou.problemes[0]}/${ou.problemes[1]}, lots ${ou.lots[0]}/${ou.lots[1]}. `}
        <button type="button" className="v2-lien-souligne eq-syn-lien" onClick={() => naviguer(`/clients/${client.id}?onglet=restitution&poste=support&etape=restitution`)}>
          Ouvrir le support à projeter
        </button>
        {DIT[etat] ? <span>{` · ${DIT[etat]}`}</span> : null}
      </p>
      <div className="dal-mi">
        <div className="dal-mi-liste">
          {groupes.map((g) => {
            const replie = replies.has(g.cle);
            return (
              <section key={g.cle} className="dal-mi-groupe" aria-label={`${g.libelle}, ${g.compte}`}>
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
                  <span className="dal-mi-groupe-compte">{g.compte}</span>
                  {g.dates ? <span className="dal-mi-groupe-dates">{g.dates}</span> : null}
                  <span className="dal-pousse" />
                </div>
                {replie ? null : g.lignes}
              </section>
            );
          })}
        </div>
      </div>
      <EnvoyerRecapitulatif client={client} s={s} fiche={fiche} decision={decision} recap={recap} signataire={signataire} />
      {recap.envoye_le || validation.le ? (
        <section className="dal-env eq-rst-env" aria-labelledby="eq-rst-valide-titre">
          <div className="dal-env-tete">
            <span className="dal-env-pastille" aria-hidden="true">
              <DalIcone nom={validation.le ? "IssueStatusDone" : "Signature"} taille={16} />
            </span>
            <div className="dal-env-entete">
              <h3 id="eq-rst-valide-titre">{validation.le ? "Plan validé par écrit" : "Sa confirmation par écrit"}</h3>
              <p>
                {validation.le
                  ? `Noté le ${le(validation.le)}${validation.par ? ` par ${validation.par}` : ""}. Le client est à la Mise en place.`
                  : "Quand il répond par mail que le plan lui convient, notez-le ici : le client passe à la Mise en place. S'il demande un changement, corrigez la salle et renvoyez le récapitulatif."}
              </p>
            </div>
          </div>
          <div className="dal-env-pied">
            {validation.le ? (
              <button type="button" className="v2-btn" onClick={retirerValidation}>
                <span>Retirer la validation</span>
              </button>
            ) : (
              <button type="button" className="dal-env-bouton" onClick={validerPlan}>
                <DalIcone nom="IssueStatusDone" taille={14} />
                <span>Plan validé</span>
              </button>
            )}
          </div>
        </section>
      ) : null}
    </>
  );
}

/* l'encart d'envoi (./dal-envoi.css), pour le récapitulatif : il s'ouvre dans Mail, Teo le relit et l'envoie */
function EnvoyerRecapitulatif({ client, s, fiche, decision, recap, signataire }: { client: LigneClient; s: Synthese; fiche: LigneFiche; decision: Note; recap: Note; signataire: string }) {
  const mail = mailR({ client, synthese: s, fiche, signataire });
  const extrait = mail.texte.split("\n\n")[1] || "";
  const pret = Boolean(decision.reponse);
  return (
    <section className="dal-env eq-rst-env" aria-labelledby="eq-rst-env-titre">
      <div className="dal-env-tete">
        <span className="dal-env-pastille" aria-hidden="true">
          <DalIcone nom="Email" taille={16} />
        </span>
        <div className="dal-env-entete">
          <h3 id="eq-rst-env-titre">{recap.envoye_le ? "Renvoyer le récapitulatif" : "Envoyer le récapitulatif"}</h3>
          <p>
            {recap.envoye_le
              ? `Envoyé le ${le(recap.envoye_le)}${recap.par ? ` par ${recap.par}` : ""}. S'il a fallu corriger le plan, le mail prêt reprend la salle telle qu'elle est.`
              : pret
                ? "Dans les 24 heures : ce qui a été décidé, le plan lot par lot avec les noms et les dates, un mot pour ses équipes, et la demande de confirmer par retour de mail. Il s'ouvre dans Mail : relisez, puis envoyez-le vous-même."
                : "Notez d'abord sa réponse au plan (« Sa décision ») : le récapitulatif part ensuite, même s'il réfléchit."}
          </p>
        </div>
      </div>
      <div className="dal-env-mail" aria-label="Aperçu du mail">
        <div className="dal-env-ligne">
          <span className="dal-env-cle">À</span>
          <span className="dal-env-valeur">{client.email || "L'adresse mail du client, à taper dans Mail"}</span>
        </div>
        <div className="dal-env-ligne">
          <span className="dal-env-cle">Objet</span>
          <span className="dal-env-valeur">{mail.objet}</span>
        </div>
        <p className="dal-env-extrait">{extrait}</p>
      </div>
      <div className="dal-env-pied">
        <button type="button" className="dal-env-bouton" disabled={!pret} onClick={() => naviguer(`/mail?rst=${client.id}`)}>
          <DalIcone nom="Send" taille={14} />
          <span>Ouvrir le mail prêt</span>
        </button>
        <span className="dal-env-note">S&apos;ouvre dans Mail : relisez et envoyez de votre boîte.</span>
      </div>
    </section>
  );
}

/* ═════════ le support : la page d'un devis de Daliro, à projeter ═════════ */
function Pilule({ icone, children }: { icone: NomDalIcone; children: React.ReactNode }) {
  return (
    <span className="dal-tk-pilule">
      <DalIcone nom={icone} taille={16} />
      <span>{children}</span>
    </span>
  );
}
/* La case de la grille gain/effort, dite par l'icône de priorité de Daliro (haute, moyenne, basse, sans). */
const PRIORITE_CASE: Record<string, NomDalIcone> = { dabord: "Priority2", projets: "Priority3", petits: "Priority3", "plus-tard": "Priority4", "a-preciser": "Priority0" };

/* Un chiffre de « L'essentiel » : la brique Chiffre d'Essentiel.tsx (Daliro, espace2), telle quelle. */
function Chiffre({ libelle, valeur, sous, fort }: { libelle: string; valeur: string | null; sous: string; fort?: boolean }) {
  return (
    <div className="lit-essentiel-chiffre" data-fort={fort ? "" : undefined}>
      <span>{libelle}</span>
      <strong>{valeur}</strong>
      <span>{sous}</span>
    </div>
  );
}

function Bloc({ titre, compte, children }: { titre: string; compte?: string; children: React.ReactNode }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <section className="dal-tk-bloc" aria-label={titre}>
      <div className="dal-tk-bloc-tete">
        <button type="button" className="dal-tk-repli" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)}>
          <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" style={{ transform: ouvert ? undefined : "rotate(-90deg)" }}>
            <path d="M1 2.5h6L4 6z" fill="currentColor" />
          </svg>
          <span>{titre}</span>
        </button>
        {compte ? <span className="dal-tk-bloc-compte">{compte}</span> : null}
      </div>
      {ouvert ? children : null}
    </section>
  );
}

const DEMANDE = ["Valider le plan, lot par lot.", "Choisir par quoi commencer.", "Nommer, pour chaque lot, la personne qui le suit chez vous.", "Fixer la date de démarrage du premier lot."];

function Support({ client, e }: { client: LigneClient; e: EtatRestitution }) {
  const s: Synthese = e.synthese;
  const r = e.fiche.reponses || {};
  const cadre = useRef<HTMLDivElement>(null);
  const ess = essentiel(s, r);
  const plan = planR(s, r);
  const cases = grilleR(s);
  const marche = ceQuiMarche(e.fiche);
  const [plein, setPlein] = useState(false);
  useEffect(() => {
    const suivre = () => setPlein(document.fullscreenElement === cadre.current);
    document.addEventListener("fullscreenchange", suivre);
    return () => document.removeEventListener("fullscreenchange", suivre);
  }, []);
  const basculerPlein = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void cadre.current?.requestFullscreen?.().catch(() => dire("Le plein écran n'est pas disponible ici."));
  };
  const salle = `/clients/${client.id}?onglet=restitution&poste=reunion&etape=restitution`;
  const eurosAnLigne = (p: ProblemeGrille) => (p.euros ? ` · ${eurosLisibles(p.euros)}/an` : "");

  return (
    <div ref={cadre} className={`dal-tk eq-syn-tk eq-rst-tk${plein ? " dal" : ""}`} data-plein={plein ? "" : undefined}>
      <header className="dal-tk-tete">
        <span className="dal-pousse" />
        <div className="dal-tk-actions">
          <button type="button" className="dal-tk-action" title={plein ? "Quitter le plein écran" : "Plein écran"} aria-label={plein ? "Quitter le plein écran" : "Plein écran"} onClick={basculerPlein}>
            <DalIcone nom="Affichage" taille={14} />
            <span>{plein ? "Quitter le plein écran" : "Plein écran"}</span>
          </button>
          {!plein ? (
            <button type="button" className="dal-tk-action" title="La salle de la réunion" aria-label="La salle de la réunion" onClick={() => naviguer(salle)}>
              <DalIcone nom="Checklist" taille={14} />
              <span>La salle</span>
            </button>
          ) : null}
        </div>
      </header>
      <div className="dal-tk-defile">
        <div className="dal-tk-corps">
          <div className="dal-tk-principal">
            <h1 className="dal-tk-titre">Restitution de l&apos;audit</h1>
            <div className="dal-tk-replis">
              <Pilule icone="Users">{client.nom}</Pilule>
              <Pilule icone="Project">{pluriel(plan.length, "lot", "lots")}</Pilule>
            </div>

            <Bloc titre="L'essentiel">
              {/* les chiffres : le bloc « L'essentiel » de Daliro (Essentiel.tsx d'espace2, lit-essentiel de ../lin/linear-initiative.css) */}
              <section className="lit-essentiel" aria-label="L'essentiel de l'audit">
                <div className="lit-essentiel-chiffres">
                  <Chiffre libelle="Temps perdu" valeur={ess?.heures ? heuresLisibles(ess.heures) : "—"} sous="chaque mois" />
                  {ess?.euros ? <Chiffre libelle="Ce que ce temps coûte" valeur={eurosLisibles(ess.euros)} sous="par an, à votre coût horaire" fort /> : null}
                  <Chiffre libelle="Le plan" valeur={pluriel(plan.length, "lot", "lots") ?? "—"} sous="pour récupérer ce temps" />
                </div>
              </section>
              <div className="dal-tk-description eq-syn-carte">
                {ess?.causes.length ? (
                  <>
                    <p>{ess.causes.length > 1 ? `Les ${ess.causes.length} problèmes qui coûtent le plus :` : "Le problème qui coûte le plus :"}</p>
                    <ol>
                      {ess.causes.map((c) => (
                        <li key={c.code}>
                          {c.titre}
                          <span className="dal-tk-gris">{` · ${parMois(c.heures)}`}</span>
                        </li>
                      ))}
                    </ol>
                  </>
                ) : null}
                {plan[0] ? <p>{`Le plan compte ${pluriel(plan.length, "lot", "lots")} et commence par ${plan[0].nom.charAt(0).toLowerCase()}${plan[0].nom.slice(1)}.`}</p> : null}
                <p>Ensemble, il nous reste à valider le plan, à choisir par quoi commencer et à fixer la date de démarrage.</p>
              </div>
            </Bloc>

            <Bloc titre="Ce qui fonctionne bien chez vous" compte={marche.length ? undefined : "À noter dans la préparation"}>
              {marche.length ? (
                <div className="dal-tk-description eq-syn-carte">
                  <ul>
                    {marche.map((m: string, i: number) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </Bloc>

            {s.circuits.map((c, i) => (
              <Bloc key={i} titre={`Votre circuit : ${c.nom}`} compte={pluriel(c.etapes.length, "étape", "étapes")}>
                <ol className="dal-tk-rangees eq-rst-etapes">
                  {c.etapes.map((x, j) => (
                    <li key={j}>
                      <div className="dal-tk-rangee">
                        <span className="dal-tk-rangee-icone eq-rst-num">{j + 1}</span>
                        <span className="dal-tk-rangee-titre">
                          {x.etape}
                          {x.qui || x.outil ? <span className="dal-tk-gris">{` · ${[x.qui, x.outil].filter(Boolean).join(" · ")}`}</span> : null}
                        </span>
                        <span className="dal-tk-rangee-droite">{x.ressaisie ? <span className="dal-tk-rouge">ressaisie</span> : null}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </Bloc>
            ))}

            <Bloc titre="Les problèmes, du plus coûteux au moins coûteux" compte={pluriel(s.problemes.length, "problème", "problèmes")}>
              <ul className="dal-tk-rangees">
                {cases.map((p) => (
                  <li key={p.code}>
                    <div className="dal-tk-rangee eq-rst-probleme">
                      <span className="dal-tk-rangee-icone">
                        <DalIcone nom="Stopwatch" taille={14} />
                      </span>
                      <span className="dal-tk-rangee-titre">
                        {p.titre}
                        {p.source ? <span className="dal-tk-gris">{` · source : ${p.source}`}</span> : null}
                      </span>
                      <span className="dal-tk-rangee-droite">{`${parMois(p.heures)}${eurosAnLigne(p)}`}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Bloc>

            {/* gain et effort : les rangées de la page devis, rangées case par case, avec l'icône de priorité de Daliro */}
            <Bloc titre="Par quoi commencer" compte={pluriel(cases.length, "problème", "problèmes")}>
              <ul className="dal-tk-rangees">
                {CASES_GRILLE.flatMap((g) =>
                  cases
                    .filter((p) => p.case === g.cle)
                    .map((p) => (
                      <li key={p.code}>
                        <div className="dal-tk-rangee">
                          <span className="dal-tk-rangee-icone" title={g.titre}>
                            <DalIcone nom={PRIORITE_CASE[g.cle] ?? "Priority0"} taille={14} />
                          </span>
                          <span className="dal-tk-rangee-titre" title={g.cle === "a-preciser" ? g.aide : g.titre}>
                            {p.titre}
                          </span>
                          <span className="dal-tk-rangee-droite">{g.cle === "a-preciser" ? "À préciser ensemble" : g.aide}</span>
                        </div>
                      </li>
                    )),
                )}
              </ul>
            </Bloc>

            <Bloc titre="Le plan" compte={pluriel(plan.length, "lot", "lots")}>
              <ul className="dal-tk-rangees">
                {plan.map((l) => (
                  <li key={l.numero} className="eq-rst-lot">
                    <div className="dal-tk-rangee">
                      <span className="dal-tk-rangee-icone">
                        <DalIcone nom="Project" taille={14} />
                      </span>
                      <span className="dal-tk-rangee-titre">{`Lot ${l.numero} · ${l.nom}`}</span>
                      <span className="dal-tk-rangee-droite">{[l.qui_client, l.debut ? `à partir du ${le(l.debut)}` : "date à fixer"].filter(Boolean).join(" · ")}</span>
                    </div>
                    <ul className="eq-rst-lot-problemes dal-tk-gris">
                      {l.problemes.map((p) => (
                        <li key={p.code}>
                          {p.titre}
                          {p.recoit ? <span className="dal-tk-gris">{` · ${p.recoit}`}</span> : null}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </Bloc>

            <Bloc titre="Ce que nous décidons ensemble">
              <div className="dal-tk-description eq-syn-carte">
                <ul>
                  {DEMANDE.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </Bloc>
          </div>
          <aside className="dal-tk-proprietes" aria-label="Propriétés de la restitution">
            <h3 className="dal-tk-prop-titre">Propriétés</h3>
            <div className="dal-tk-prop-liste">
              <Pilule icone="Clock">{`${ess?.heures ? heuresLisibles(ess.heures) : "—"} perdues par mois`}</Pilule>
              {ess?.euros ? <Pilule icone="Euro">{`${eurosLisibles(ess.euros)} par an`}</Pilule> : null}
              <Pilule icone="Alert">{pluriel(s.problemes.length, "problème", "problèmes")}</Pilule>
              <Pilule icone="Project">{pluriel(plan.length, "lot", "lots")}</Pilule>
            </div>
            <h3 className="dal-tk-prop-titre">Client</h3>
            <div className="dal-tk-prop-liste">
              <Pilule icone="Users">{client.nom}</Pilule>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
