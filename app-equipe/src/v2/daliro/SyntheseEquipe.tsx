/* ══════════════════════════════════════════════════════════════════════
   La synthèse et le plan d'un audit sur site, sur des pages d'espace2 (05/12/2026).

   Teo, le 05/12 au soir, sur les cinq vues dessinées à la main : « il faut
   absolument que tu copies les pages qui sont présentes sur le dashboard
   espace 2 et qu'à la limite tu modifies un petit peu, mais sinon sans
   plus ». Chaque vue reprend donc une page d'espace2 (origin/main de
   pegase-site), son DOM, ses classes et ses feuilles ; seules les données
   changent (src/lib/synthese-audit.js, inchangé) :

     Problèmes et chiffrage  Daliro › À faire (My issues de Linear),
                             daliro/AFaire.tsx, déjà repris pour les Relances
                             (./RelancesEquipe.tsx, ./dal-mes.css) : un groupe
                             par pôle, une ligne par problème (code, heures
                             par mois à droite), la carte au milieu
                             (../lin/CarteCentrale.tsx).
     Circuits                FILED › Circuit de validation (éditeur de
                             workflow de Plain), filed/CircuitEditeur.tsx sur
                             ../lin/Canevas.tsx et ../lin/plain-editeur.css,
                             recopiés tels quels : une rangée par circuit, un
                             bloc par étape, le panneau à droite. Pleine page,
                             comme chez FILED (Fiche.jsx la monte hors du
                             cadre de la fiche).
     Réponses                « À valider » d'espace2 (Validations.tsx), déjà
                             repris (../pages/ValidationsEquipe.tsx) : la file
                             des problèmes à gauche, à droite les réponses du
                             problème choisi, comme le circuit d'approbation.
     Plan de mise en place   Daliro › fiche d'un chantier, onglet Lots
                             (daliro/LotsProjets.tsx, ./dal-ini.css) : un lot
                             par ligne ; un clic ouvre la carte au milieu.
     Compte rendu et plan    Daliro › page d'un devis dicté (FicheDevis.tsx,
                             ./dal-ticket.css) et son encart « Envoyer le devis »
                             (EnvoyerDevis.tsx, ./dal-envoi.css, recopiée) :
                             le mail prêt s'ouvre dans la page Mail (mail?syn=…).

   Les gestes restent ceux de l'app, et à l'équipe seule : retenir une
   réponse, noter « revenu », le coût d'une heure, Valider, Rouvrir, noter
   l'envoi. Claude écrit la synthèse (ranger_synthese_audit). Retirés faute
   de données : les cases et la barre du lot (une réponse se retient une à
   une), les tris et les filtres, la frise, la recherche du circuit.
   ══════════════════════════════════════════════════════════════════════ */

import { useId, useMemo, useState } from "react";
import { ArrowRight, ChevronRight, CircleCheck, CircleDashed, FileText, Keyboard, Layers, Play, UserRound, Zap } from "lucide-react";
import { Dialog, Heading, Modal, ModalOverlay } from "react-aria-components";
import Link, { naviguer } from "../lien";
import { CarteCentrale, type NavCarte } from "../lin/CarteCentrale";
import { EditeurPlain, ElementPanneau, Fiche, Groupe, PanneauTete, Rangee, RangeeAction, type LienPE, type NoeudPE } from "../lin/Canevas";
import { Note } from "../espace2/ui";
import { DalIcone, type NomDalIcone } from "./DalIcone";
import { IconePriorite, IconeSante } from "./IconesProjet";
import "./dal-mes.css";
import "./dal-ini.css";
import "./dal-ticket.css";
import "./dal-envoi.css";
import "../pages/detail-demande.css";
import "./eq-syn.css";
import { MiseEnCommunSocle } from "./JournalAudit"; // lot 2 : ce qui remonte au socle, ce qui a mal marché
import { BriqueLaisseeAuSocle } from "./BriqueSocle"; // lot 3 : la brique laissée au socle
import { useDepot } from "../../donnees/depot.js";
import { copier, dire, tenter, useInterface } from "../../coquille/Communs.jsx";
import { sansGras } from "../../lib/audit.js";
import { jourCourt } from "../../lib/dates.js";
import {
  DIT_EFFORT,
  DIT_TYPE,
  cartesDocument,
  chiffrage,
  codesDesFiches,
  controleSynthese,
  etatSynthese,
  eurosLisibles,
  gainLot,
  gainRapide,
  heuresLisibles,
  lireSynthese,
  retenueDe,
  texteClientDocument,
} from "../../lib/synthese-audit.js";

/* les aides de src/lib/synthese-audit.js sont du JavaScript : leurs résultats se lisent sans type */
const etatS = etatSynthese as (s: any, o?: { fiches?: any[]; r1?: any[] }) => any;
const controleS = controleSynthese as (s: any, o?: { fiches?: any[]; r1?: any[] }) => any;

type Props = { client: any; fiches: any[]; synthese: any; r1: { numero: string; probleme: string }[]; vue: string };

const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const jourMois = (iso: string | null) => (iso ? `${Number(iso.slice(8, 10))} ${MOIS[Number(iso.slice(5, 7)) - 1]}` : "");
const le = (v: string | null) => (v ? jourCourt(v).toLowerCase() : "");
const parMois = (h: number | null) => (h == null ? "—" : `${heuresLisibles(h)}/mois`);
const lienVue = (clientId: string, vue: string) => `/clients/${clientId}?onglet=sur-site&poste=${vue}`;

/* ═════════ la page, selon la vue ═════════ */
export function SyntheseEquipe({ client, fiches, synthese, r1, vue }: Props) {
  const s = lireSynthese(synthese);
  if (vue === "circuits") return <Circuits client={client} s={s} />;
  if (!s) return (<><Attendre client={client} fiches={fiches} />{vue === "mise-en-commun" ? <MiseEnCommunSocle client={client} /> : null}</>); // lot 2 : la mise en commun avant la synthèse
  if (vue === "reponses-audit") return <Reponses client={client} s={s} />;
  if (vue === "plan") return <Plan client={client} s={s} />;
  if (vue === "document") return <Document client={client} fiches={fiches} s={s} r1={r1} />;
  return <Problemes client={client} fiches={fiches} s={s} r1={r1} />;
}

/* la liste vide d'« À faire » : rien encore, et ce qui la remplira */
function Attendre({ client, fiches }: { client: any; fiches: any[] }) {
  const faites = fiches.filter((f) => f.statut === "faite").length;
  const releves = codesDesFiches(fiches).size;
  return (
    <div className="dal-mi">
      <div className="dal-mi-liste">
        <div className="dal-mi-vide">
          <strong>Pas encore de synthèse</strong>
          <span>
            {fiches.length
              ? `${faites}/${fiches.length} fiches poste faites, ${pluriel(releves, "problème relevé", "problèmes relevés")} pour l'instant. `
              : "Aucune fiche poste pour l'instant. "}
            Quand l&apos;audit est fait, demandez à Claude : « fais la synthèse de l&apos;audit de {client.nom} ».{" "}
            <Link href={`/clients/${client.id}?onglet=sur-site&poste=problemes`}>Voir les problèmes relevés</Link>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ═════════ Problèmes et chiffrage : « À faire » de Daliro ═════════ */
type Ligne =
  | { genre: "probleme"; cle: string; p: any; heures: number | null; rang: number }
  | { genre: "redemander"; cle: string; x: any; recu: boolean }
  | { genre: "manquant"; cle: string; code: string; f: any };

function Problemes({ client, fiches, s, r1 }: { client: any; fiches: any[]; s: any; r1: any[] }) {
  const depot: any = useDepot();
  const ch = chiffrage(s);
  const e = etatS(s, { fiches, r1 });
  const duTerrain = codesDesFiches(fiches);
  const [replies, setReplies] = useState<Set<string>>(new Set());
  const [ouverte, setOuverte] = useState<string | null>(null);
  const [cout, setCout] = useState(false);
  const tete = new Set(ch.tete.map((p: any) => p.code));

  const groupes = useMemo(() => {
    const poles = new Map<string, Ligne[]>();
    ch.lignes.forEach((p: any, i: number) => {
      const pole = p.pole || "Sans pôle";
      if (!poles.has(pole)) poles.set(pole, []);
      poles.get(pole)!.push({ genre: "probleme", cle: p.code, p, heures: p.heures, rang: i });
    });
    const liste: { cle: string; libelle: string; icone?: NomDalIcone; lignes: Ligne[]; dates?: string }[] = [...poles].map(([pole, lignes]) => {
      const h = lignes.map((l: any) => l.heures).filter((x: any) => x != null);
      return { cle: `pole:${pole}`, libelle: pole, lignes, dates: h.length ? `${parMois(h.reduce((n: number, x: number) => n + x, 0))}` : undefined };
    });
    if (e.miseEnCommun.manquants.length)
      liste.push({ cle: "manquants", libelle: "Pas encore repris", icone: "Alert", lignes: e.miseEnCommun.manquants.map((code: string) => ({ genre: "manquant", cle: `m:${code}`, code, f: duTerrain.get(code) })) });
    if (s.a_redemander.length)
      liste.push({ cle: "redemander", libelle: "À redemander au client", icone: "Inbox", lignes: s.a_redemander.map((x: any) => ({ genre: "redemander", cle: `r:${x.id}`, x, recu: Boolean(s.recus[x.id]) })), dates: `${e.redemander.recus}/${e.redemander.total} revenus` });
    return liste;
  }, [s, fiches]);
  const ordre = groupes.flatMap((g) => (replies.has(g.cle) ? [] : g.lignes));
  const rang = ordre.findIndex((l) => l.cle === ouverte);
  const ligne = rang >= 0 ? ordre[rang] : null;
  const nav: NavCarte | null =
    rang < 0
      ? null
      : { position: rang + 1, total: ordre.length, precedente: rang > 0 ? () => setOuverte(ordre[rang - 1].cle) : undefined, suivante: rang < ordre.length - 1 ? () => setOuverte(ordre[rang + 1].cle) : undefined };

  const prioriteDe = (l: Ligne): { icone: NomDalIcone; libelle: string } =>
    l.genre !== "probleme"
      ? { icone: "Priority0", libelle: "Sans priorité" }
      : tete.has(l.p.code)
        ? { icone: "Priority2", libelle: "Parmi ce qui coûte le plus" }
        : l.heures != null
          ? { icone: "Priority3", libelle: "Chiffré" }
          : { icone: "Priority0", libelle: "Pas encore chiffré" };
  const etatDe = (l: Ligne): { icone: NomDalIcone; libelle: string } =>
    l.genre === "probleme"
      ? l.heures != null
        ? { icone: "IssueStatusDone", libelle: "Chiffré" }
        : { icone: "IssueStatusTodo", libelle: "À chiffrer" }
      : l.genre === "redemander"
        ? l.recu
          ? { icone: "IssueStatusDone", libelle: "Revenu" }
          : { icone: "IssueStatusTodo", libelle: "À redemander" }
        : { icone: "IssueStatusTriage", libelle: "Pas repris" };

  return (
    <>
      <p className="dal-mi-intro">
        {`${pluriel(s.problemes.length, "problème", "problèmes")} après la mise en commun (${pluriel(e.miseEnCommun.total, "relevé", "relevés")} dans les fiches poste${e.miseEnCommun.fusionnes ? `, ${e.miseEnCommun.fusionnes} fusionné${e.miseEnCommun.fusionnes > 1 ? "s" : ""}` : ""}). `}
        {ch.total ? `${heuresLisibles(ch.total)} perdues par mois${ch.euros ? `, soit ${eurosLisibles(ch.euros)} par an` : ""}` : "Aucun problème chiffré pour l'instant"}
        {ch.sans.length ? ` ; sans chiffre : ${ch.sans.join(", ")}, à redemander, jamais à deviner.` : "."}
        {e.r1.seuls.length ? ` Problèmes du R1 reliés à aucun problème de l'audit : ${e.r1.seuls.join(", ")}.` : ""}{" "}
        <button type="button" className="v2-lien-souligne eq-syn-lien" onClick={() => setCout(true)}>
          {s.cout_horaire ? `Coût d'une heure chez le client : ${s.cout_horaire} €` : "Donner le coût d'une heure"}
        </button>
      </p>
      <div className="dal-mi">
        <div className="dal-mi-liste">
          {groupes.map((g) => {
            const replie = replies.has(g.cle);
            return (
              <section key={g.cle} className="dal-mi-groupe" aria-label={`${g.libelle}, ${g.lignes.length}`}>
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
                  <span className="dal-mi-groupe-compte">{g.lignes.length}</span>
                  {g.dates ? <span className="dal-mi-groupe-dates">{g.dates}</span> : null}
                  <span className="dal-pousse" />
                </div>
                {replie
                  ? null
                  : g.lignes.map((l) => {
                      const pr = prioriteDe(l);
                      const et = etatDe(l);
                      const titre = l.genre === "probleme" ? l.p.titre : l.genre === "redemander" ? l.x.quoi : l.f?.texte || l.code;
                      return (
                        <div key={l.cle} className="dal-mi-ligne" data-courant={ouverte === l.cle ? "" : undefined}>
                          <button type="button" className="dal-mi-lien" aria-label={titre} onClick={() => setOuverte(l.cle)} />
                          <span className="dal-mi-prio" title={pr.libelle}>
                            <DalIcone nom={pr.icone} />
                          </span>
                          <span className="dal-mi-id">{l.genre === "probleme" ? l.p.code : l.genre === "manquant" ? l.code : l.x.code || ""}</span>
                          <span className="dal-mi-etat" title={et.libelle}>
                            <DalIcone nom={et.icone} taille={14} />
                          </span>
                          <span className="dal-mi-titre-cellule">
                            <span className="dal-mi-nom">{titre}</span>
                            <span className="dal-mi-puces">
                              {l.genre === "probleme" && l.p.fusionnes.length ? (
                                <span className="dal-mi-puce" title="Problèmes fusionnés dans celui-ci">
                                  <DalIcone nom="Subissue" taille={14} />
                                  {l.p.fusionnes.join(", ")}
                                </span>
                              ) : null}
                              {l.genre === "probleme" && l.p.r1 ? (
                                <span className="dal-mi-puce" title={r1.find((x: any) => x.numero === l.p.r1)?.probleme || "Problème du compte rendu du R1"}>
                                  <DalIcone nom="Link" taille={14} />
                                  {`R1 · ${l.p.r1}`}
                                </span>
                              ) : null}
                              {l.genre === "probleme" && l.p.minutes && l.p.fois_mois ? (
                                <span className="dal-mi-puce">
                                  <DalIcone nom="Stopwatch" taille={14} />
                                  {`${l.p.minutes} min × ${l.p.fois_mois} fois`}
                                </span>
                              ) : null}
                              {l.genre === "redemander" && l.x.a_qui ? (
                                <span className="dal-mi-puce">
                                  <DalIcone nom="Users" taille={14} />
                                  {l.x.a_qui}
                                </span>
                              ) : null}
                              {l.genre === "manquant" && l.f ? (
                                <span className="dal-mi-puce">
                                  <DalIcone nom="Briefcase" taille={14} />
                                  {l.f.poste}
                                </span>
                              ) : null}
                            </span>
                          </span>
                          <span className="dal-mi-date">{l.genre === "probleme" ? parMois(l.heures) : l.genre === "redemander" ? (l.recu ? "revenu" : "") : ""}</span>
                        </div>
                      );
                    })}
              </section>
            );
          })}
        </div>
      </div>
      <MiseEnCommunSocle client={client} /> {/* lot 2 : ce qui remonte au socle, ce qui a mal marché */}
      {ligne ? <CarteProbleme key={ligne.cle} client={client} s={s} r1={r1} ligne={ligne} nav={nav} fermer={() => setOuverte(null)} depot={depot} /> : null}
      <CoutHoraire ouvert={cout} fermer={() => setCout(false)} s={s} depot={depot} />
    </>
  );
}

function CarteProbleme({ client, s, r1, ligne: l, nav, fermer, depot }: { client: any; s: any; r1: any[]; ligne: Ligne; nav: NavCarte | null; fermer: () => void; depot: any }) {
  const fermerBtn = (
    <button type="button" className="v2-btn v2-btn--fantome" onClick={fermer}>
      Fermer
    </button>
  );
  if (l.genre === "redemander") {
    return (
      <CarteCentrale
        ouverte
        fermer={fermer}
        libelle={`À redemander : ${l.x.quoi}`}
        sur="AUDIT · À redemander"
        statut={
          <>
            <DalIcone nom={l.recu ? "IssueStatusDone" : "IssueStatusTodo"} taille={14} />
            {l.recu ? "Revenu" : "À redemander"}
          </>
        }
        nav={nav}
        titre={l.x.quoi}
        notes={l.recu ? <Note teinte="gris">Revenu le {le(s.recus[l.x.id]?.le)}{s.recus[l.x.id]?.par ? ` (noté par ${s.recus[l.x.id].par})` : ""}. Demandez à Claude de reprendre le chiffre.</Note> : undefined}
        actions={
          <>
            <button type="button" className={`v2-btn${l.recu ? "" : " v2-btn--primaire"}`} onClick={() => void tenter(() => depot.cocherRecuSynthese(s.id, l.x.id, !l.recu), l.recu ? "Remis à redemander" : "Noté revenu")}>
              {l.recu ? "Remettre à redemander" : "Noter revenu"}
            </button>
            {fermerBtn}
          </>
        }
      >
        <dl className="v2-det-fiche">
          <dt>À qui</dt>
          <dd>{l.x.a_qui || "—"}</dd>
          {l.x.code ? (
            <>
              <dt>Problème</dt>
              <dd>{l.x.code}</dd>
            </>
          ) : null}
          <dt>Client</dt>
          <dd>{client.nom}</dd>
        </dl>
      </CarteCentrale>
    );
  }
  if (l.genre === "manquant") {
    return (
      <CarteCentrale ouverte fermer={fermer} libelle={`Pas repris : ${l.code}`} sur="AUDIT · Pas encore repris" nav={nav} titre={`${l.code} · ${l.f?.texte || ""}`} actions={fermerBtn}>
        <div className="v2-det-bloc dal-mi-carte-aide">
          <span className="dal-mi-carte-titre">Pas encore dans la synthèse</span>
          <p>Ce problème est noté dans une fiche poste, mais la synthèse ne le reprend pas et ne l&apos;a fusionné dans aucun autre. Demandez à Claude de le reprendre.</p>
        </div>
        <dl className="v2-det-fiche">
          <dt>Pôle</dt>
          <dd>{l.f?.pole || "—"}</dd>
          <dt>Poste</dt>
          <dd>{l.f?.poste || "—"}</dd>
          {l.f?.temps ? (
            <>
              <dt>Temps noté</dt>
              <dd>{l.f.temps}</dd>
            </>
          ) : null}
        </dl>
      </CarteCentrale>
    );
  }
  const p = l.p;
  const euros = s.cout_horaire && l.heures != null ? eurosLisibles(l.heures * 12 * s.cout_horaire) : null;
  const du1 = p.r1 ? r1.find((x: any) => x.numero === p.r1) : null;
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`${p.code} : ${p.titre}`}
      sur={`AUDIT · ${p.pole || "Problème"}`}
      statut={
        <>
          <DalIcone nom={l.heures != null ? "IssueStatusDone" : "IssueStatusTodo"} taille={14} />
          {l.heures != null ? "Chiffré" : "À chiffrer"}
        </>
      }
      nav={nav}
      titre={`${p.code} · ${p.titre}`}
      chiffre={l.heures != null ? parMois(l.heures) : undefined}
      actions={fermerBtn}
    >
      <div className="v2-det-bloc dal-mi-carte-aide">
        <span className="dal-mi-carte-titre">Le chiffre</span>
        <p>
          {p.minutes && p.fois_mois
            ? `${p.minutes} min à chaque fois × ${p.fois_mois} fois par mois${euros ? `, soit ${euros} par an à ${s.cout_horaire} € de l'heure` : ""}.`
            : "Pas encore chiffré : la durée ou le nombre de fois manque. À redemander au client, jamais à deviner."}
        </p>
        {p.source ? <p>Source : {p.source}</p> : null}
      </div>
      <dl className="v2-det-fiche">
        <dt>Pôle</dt>
        <dd>{p.pole || "—"}</dd>
        {p.fusionnes.length ? (
          <>
            <dt>Fusionnés</dt>
            <dd>{p.fusionnes.join(", ")}</dd>
          </>
        ) : null}
        <dt>Problème du R1</dt>
        <dd>{du1 ? `${du1.numero} · ${du1.probleme}` : p.r1 || "Aucun"}</dd>
        <dt>Réponses</dt>
        <dd>{p.reponses.length ? `${p.reponses.length} proposées${retenueDe(s, p.code) ? `, ${retenueDe(s, p.code).lettre} retenue` : ""}` : "Pas encore proposées"}</dd>
      </dl>
    </CarteCentrale>
  );
}

/* le coût d'une heure chez le client : la fenêtre de « Noter faites » d'À faire */
function CoutHoraire({ ouvert, fermer, s, depot }: { ouvert: boolean; fermer: () => void; s: any; depot: any }) {
  const champ = useId();
  const [valeur, setValeur] = useState(s.cout_horaire ? String(s.cout_horaire) : "");
  const [envoi, setEnvoi] = useState(false);
  const nombre = valeur.trim() === "" ? null : Number(valeur.replace(",", "."));
  const bon = nombre === null || (Number.isFinite(nombre) && nombre > 0 && nombre < 1000);
  const enregistrer = async () => {
    if (!bon || envoi) return;
    setEnvoi(true);
    const ok = await tenter(() => depot.modifierSynthese(s.id, { cout_horaire: nombre }), nombre === null ? "Coût d'une heure retiré : tout se dit en heures" : "Coût d'une heure enregistré");
    setEnvoi(false);
    if (ok !== false) fermer();
  };
  return (
    <ModalOverlay isOpen={ouvert} onOpenChange={(o) => !o && !envoi && fermer()} isDismissable={!envoi} className="v2-jetons v2-voile">
      <Modal className="v2-modale">
        <Dialog className="v2-modale-dialogue">
          <div className="v2-modale-corps">
            <Heading slot="title">Le coût d&apos;une heure chez le client</Heading>
            <p>Donné par le client au lancement, charges comprises. Sans lui, tout se dit en heures ; avec lui, chaque problème a aussi son coût par an.</p>
            <label htmlFor={champ} className="v2-sr">
              Coût d&apos;une heure, en euros
            </label>
            <input id={champ} className="dal-env-champ eq-syn-cout" inputMode="decimal" value={valeur} placeholder="Par exemple 32" onChange={(e) => setValeur(e.target.value)} onKeyDown={(e) => e.key === "Enter" && void enregistrer()} />
            {bon ? null : (
              <Note teinte="rouge" role="alert">
                Un montant en euros, entre 1 et 999.
              </Note>
            )}
          </div>
          <div className="v2-modale-pied">
            <button type="button" className="v2-btn v2-btn--petit" onClick={fermer} disabled={envoi}>
              Annuler
            </button>
            <button type="button" className="v2-btn v2-btn--petit v2-btn--primaire" disabled={!bon || envoi} onClick={() => void enregistrer()}>
              {envoi ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

/* ═════════ Réponses : « À valider » d'espace2 ═════════ */
function Reponses({ client, s }: { client: any; s: any }) {
  const depot: any = useDepot();
  const ch = chiffrage(s);
  const heures = new Map<string, number | null>(ch.lignes.map((p: any) => [p.code, p.heures]));
  const groupes = [
    { cle: "choisir", libelle: "À choisir", liste: s.problemes.filter((p: any) => p.reponses.length && !retenueDe(s, p.code)) },
    { cle: "retenues", libelle: "Retenues", liste: s.problemes.filter((p: any) => retenueDe(s, p.code)) },
    { cle: "sans", libelle: "Sans réponse proposée", liste: s.problemes.filter((p: any) => !p.reponses.length) },
  ];
  const premier = groupes.find((g) => g.liste.length)?.liste[0]?.code ?? null;
  const [choix, setChoix] = useState<string | null>(premier);
  const p = s.problemes.find((x: any) => x.code === choix) ?? null;
  const retenue = p ? retenueDe(s, p.code) : null;
  const retenir = (lettre: string | null) =>
    void tenter(() => depot.choisirReponseSynthese(s.id, p.code, lettre), lettre ? `Réponse ${lettre} retenue pour ${p.code}` : `${p.code} : plus de réponse retenue`);

  return (
    <div className="v2-val oc-val-simple eq-syn-val">
      <p className="dal-mi-intro">
        {`${s.problemes.filter((x: any) => retenueDe(s, x.code)).length} sur ${s.problemes.length} avec une réponse retenue. `}
        Claude propose deux ou trois réponses par problème ; l&apos;équipe en retient une. Ce qui part chez le client dit « ce que vous recevez », jamais ce qui existe déjà ou ce qui se construit.
        {s.validee_le ? " Le compte rendu est validé : les réponses retenues sont figées. « Rouvrir » dans le compte rendu pour en changer." : ""}
      </p>
      <div className="v2-val-grille">
        <div className="v2-val-col">
          {groupes.map((g) =>
            g.liste.length ? (
              <section key={g.cle} className="v2-carte" aria-label={g.libelle}>
                <h2 className="v2-val-groupe">{g.libelle}</h2>
                <ul className="v2-val-liste">
                  {g.liste.map((x: any) => {
                    const r = retenueDe(s, x.code);
                    return (
                      <li key={x.code} className="v2-val-ligne" aria-current={choix === x.code ? "true" : undefined}>
                        <span className="v2-val-case" />
                        <button type="button" className="v2-val-corps" onClick={() => setChoix(x.code)}>
                          <span className="v2-val-texte">
                            <span>{`${x.code} · ${x.titre}`}</span>
                          </span>
                          <span className="oc-meta">{r ? `Retenue : ${r.lettre}` : `${pluriel(x.reponses.length, "réponse", "réponses")} · ${parMois(heures.get(x.code) ?? null)}`}</span>
                          <ChevronRight width={16} height={16} aria-hidden="true" className="v2-val-chevron" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null,
          )}
        </div>

        <div className="v2-val-col v2-val-cote">
          <section className="v2-carte" aria-label="Réponses proposées">
            <h2 className="v2-val-groupe">Réponses proposées</h2>
            {p ? (
              <div className="v2-val-circuit">
                <div>
                  <p className="v2-val-circuit-titre">{`${p.code} · ${p.titre}`}</p>
                  <p className="v2-val-gris">{[p.pole, parMois(heures.get(p.code) ?? null)].filter(Boolean).join(" · ")}</p>
                </div>
                {p.reponses.length ? (
                  <ol className="v2-val-etapes">
                    {p.reponses.map((r: any) => (
                      <li key={r.lettre} data-attente={retenue?.lettre === r.lettre ? undefined : ""}>
                        <span className="v2-val-etape-icone">{retenue?.lettre === r.lettre ? <CircleCheck width={18} height={18} /> : <CircleDashed width={18} height={18} />}</span>
                        <span>
                          <span className="v2-val-etape-nom">{`${r.lettre} · ${r.titre}`}</span>
                          <small className="v2-val-gris">
                            {[r.recoit, r.effort ? `Effort ${DIT_EFFORT[r.effort].toLowerCase()}` : null, r.type ? `Interne : ${DIT_TYPE[r.type]}` : null].filter(Boolean).join(" · ")}
                          </small>
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="v2-val-gris">Pas encore de réponse proposée : demandez à Claude de les proposer.</p>
                )}
                {p.reponses.length && !s.validee_le ? (
                  <div className="v2-val-actions eq-syn-retenir">
                    {p.reponses.map((r: any) =>
                      retenue?.lettre === r.lettre ? (
                        <button key={r.lettre} type="button" className="v2-val-bouton" data-actif="" onClick={() => retenir(null)}>
                          Ne plus retenir {r.lettre}
                        </button>
                      ) : (
                        <button key={r.lettre} type="button" className="v2-val-bouton" onClick={() => retenir(r.lettre)}>
                          Retenir {r.lettre}
                        </button>
                      ),
                    )}
                  </div>
                ) : null}
                <Link href={lienVue(client.id, "plan")} className="v2-val-lien">
                  Plan de mise en place <ArrowRight width={16} height={16} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <p className="v2-val-gris v2-val-pad">Choisissez un problème pour voir ses réponses.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

/* ═════════ Plan de mise en place : l'onglet Lots d'un chantier de Daliro ═════════ */
const initiales = (nom: string) =>
  nom
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? "")
    .join("");

function Plan({ client, s }: { client: any; s: any }) {
  const [ouvert, setOuvert] = useState<number | null>(null);
  const e = etatS(s);
  const lignes = s.lots.map((l: any) => {
    const ps = l.problemes.map((c: string) => s.problemes.find((p: any) => p.code === c)).filter(Boolean);
    const sansReponse = ps.filter((p: any) => !retenueDe(s, p.code));
    const sante: "on" | "risk" | "off" = !l.qui_client || !l.debut ? "off" : sansReponse.length ? "risk" : "on";
    const santeTexte = sante === "off" ? "Sans date ou sans personne côté client" : sansReponse.length ? `Réponse pas encore retenue : ${sansReponse.map((p: any) => p.code).join(", ")}` : "Chaque problème a sa réponse retenue";
    const rapide = ps.some((p: any) => gainRapide(s, p));
    return { l, ps, sante, santeTexte, rapide, gain: gainLot(s, l) };
  });
  const lot = ouvert === null ? null : lignes[ouvert];
  const nav: NavCarte | null =
    ouvert === null ? null : { position: ouvert + 1, total: lignes.length, precedente: ouvert > 0 ? () => setOuvert(ouvert - 1) : undefined, suivante: ouvert < lignes.length - 1 ? () => setOuvert(ouvert + 1) : undefined };

  return (
    <>
      <p className="dal-mi-intro">
        {s.lots.length ? `${pluriel(s.lots.length, "lot", "lots")}, dans l'ordre où on les livre. Un clic ouvre le lot.` : "Pas encore de plan : quand les réponses sont retenues, demandez à Claude d'écrire le plan de mise en place."}
        {e.plan.horsLot.length ? ` Retenus mais dans aucun lot : ${e.plan.horsLot.join(", ")}.` : ""}
      </p>
      {s.lots.length ? (
        <div className="dal-lp" role="table" aria-label="Lots du plan de mise en place">
          <div className="dal-lp-rang dal-lp-entete" role="row">
            <span />
            <span className="dal-lp-titre dal-lp-titre--simple">Nom</span>
            <span className="dal-lp-titre dal-lp-titre--simple">Santé</span>
            <span className="dal-lp-titre dal-lp-titre--simple">Priorité</span>
            <span className="dal-lp-titre dal-lp-titre--simple" data-col="lead">
              Équipe
            </span>
            <span className="dal-lp-titre dal-lp-titre--simple" data-col="date">
              Échéance
            </span>
            <span className="dal-lp-titre dal-lp-titre--simple" data-col="compte">
              Problèmes
            </span>
            <span className="dal-lp-titre dal-lp-titre--simple">Gain</span>
            <span />
          </div>
          {lignes.map((x: any, i: number) => (
            <button key={x.l.numero} type="button" className="dal-lp-rang dal-lp-ligne" role="row" onClick={() => setOuvert(i)}>
              <span />
              <span className="dal-lp-nom" role="cell">
                <span className="dal-lp-nom-icone">
                  <DalIcone nom="Project" />
                </span>
                <span className="dal-lp-nom-texte">{`Lot ${x.l.numero} · ${x.l.nom}`}</span>
              </span>
              <span className="dal-lp-cellule" role="cell" title={x.santeTexte} aria-label={x.santeTexte}>
                <IconeSante etat={x.sante} />
              </span>
              <span className="dal-lp-cellule" role="cell" title={x.rapide ? "Gain rapide : coûte plus que la moyenne, peu d'effort" : "Sans priorité"}>
                <IconePriorite n={x.rapide ? 2 : 0} />
              </span>
              <span className="dal-lp-cellule" data-col="lead" role="cell" title={x.l.qui_omega ? `Chez nous : ${x.l.qui_omega}` : "Chez nous : à désigner"}>
                {x.l.qui_omega ? <span className="dal-ini-avatar dal-ini-avatar--16">{initiales(x.l.qui_omega) || "?"}</span> : <DalIcone nom="UnassignedCircle" />}
              </span>
              <span className="dal-lp-cellule dal-lp-texte" data-col="date" role="cell" title={x.l.debut ? `Du ${jourMois(x.l.debut)} au ${jourMois(x.l.fin)}` : "Pas encore daté"}>
                {jourMois(x.l.fin)}
              </span>
              <span className="dal-lp-cellule dal-lp-compte" data-col="compte" role="cell">
                {x.ps.length}
              </span>
              <span className="dal-lp-cellule dal-lp-statut" role="cell">
                <span className="dal-lp-texte">{parMois(x.gain.heures)}</span>
              </span>
              <span />
            </button>
          ))}
        </div>
      ) : null}
      {s.volumes.length ? (
        <>
          <p className="dal-mi-intro">Volumes relevés, pour le prix à la pièce que Teo fixe lui-même. Interne : ils ne partent pas chez le client.</p>
          <div className="dal-lp eq-syn-vol" role="table" aria-label="Volumes relevés">
            <div className="dal-lp-rang dal-lp-entete" role="row">
              <span />
              <span className="dal-lp-titre dal-lp-titre--simple">Quoi</span>
              <span className="dal-lp-titre dal-lp-titre--simple" data-col="compte">
                Par mois
              </span>
              <span className="dal-lp-titre dal-lp-titre--simple">Source</span>
              <span />
            </div>
            {s.volumes.map((v: any, i: number) => (
              <div key={i} className="dal-lp-rang dal-lp-ligne" role="row">
                <span />
                <span className="dal-lp-nom" role="cell">
                  <span className="dal-lp-nom-icone">
                    <DalIcone nom="Box" />
                  </span>
                  <span className="dal-lp-nom-texte">{v.quoi}</span>
                </span>
                <span className="dal-lp-cellule dal-lp-compte" data-col="compte" role="cell">
                  {v.par_mois ?? "—"}
                </span>
                <span className="dal-lp-cellule dal-lp-texte" role="cell" title={v.source}>
                  {v.source}
                </span>
                <span />
              </div>
            ))}
          </div>
        </>
      ) : null}
      {lot ? (
        <CarteCentrale
          ouverte
          fermer={() => setOuvert(null)}
          libelle={`Lot ${lot.l.numero} : ${lot.l.nom}`}
          sur={`PLAN · Lot ${lot.l.numero}`}
          statut={
            <>
              <IconeSante etat={lot.sante} />
              {lot.santeTexte}
            </>
          }
          nav={nav}
          titre={lot.l.nom}
          chiffre={lot.gain.heures != null ? parMois(lot.gain.heures) : undefined}
          echeance={lot.l.debut ? { texte: `Du ${jourMois(lot.l.debut)} au ${jourMois(lot.l.fin)}` } : { texte: "Pas encore daté" }}
          actions={
            <button type="button" className="v2-btn v2-btn--fantome" onClick={() => setOuvert(null)}>
              Fermer
            </button>
          }
        >
          {lot.l.livre ? (
            <div className="v2-det-bloc dal-mi-carte-aide">
              <span className="dal-mi-carte-titre">Ce que le client reçoit</span>
              <p>{lot.l.livre}</p>
            </div>
          ) : null}
          <dl className="v2-det-fiche">
            <dt>Côté client</dt>
            <dd>{lot.l.qui_client || "À désigner"}</dd>
            <dt>Chez nous</dt>
            <dd>{lot.l.qui_omega || "À désigner"}</dd>
            {lot.l.charge_jours ? (
              <>
                <dt>Charge</dt>
                <dd>{pluriel(lot.l.charge_jours, "jour", "jours")}</dd>
              </>
            ) : null}
            {lot.gain.euros ? (
              <>
                <dt>Gain par an</dt>
                <dd>{eurosLisibles(lot.gain.euros)}</dd>
              </>
            ) : null}
          </dl>
          <div className="v2-det-bloc dal-mi-carte-aide">
            <span className="dal-mi-carte-titre">{pluriel(lot.ps.length, "problème", "problèmes")}</span>
            {lot.ps.map((p: any) => {
              const r = retenueDe(s, p.code);
              return (
                <p key={p.code}>
                  <strong>{`${p.code} · ${p.titre}`}</strong>
                  <br />
                  {r ? `Réponse ${r.lettre} : ${r.titre}` : "Réponse pas encore retenue"}
                  {gainRapide(s, p) ? " · gain rapide" : ""}
                </p>
              );
            })}
          </div>
        </CarteCentrale>
      ) : null}
    </>
  );
}

/* ═════════ Circuits : le circuit de validation de FILED, en pleine page ═════════ */
function Circuits({ client, s }: { client: any; s: any }) {
  const [bloc, setBloc] = useState<string | null>(null);
  const circuits = s?.circuits ?? [];
  const { noeuds, liens } = useMemo(() => {
    const noeuds: NoeudPE[] = [];
    const liens: LienPE[] = [];
    circuits.forEach((c: any, i: number) => {
      noeuds.push({
        id: `c${i}`,
        teinte: "vert",
        icone: <Play aria-hidden="true" />,
        titre: "Circuit",
        libelle: `Circuit : ${c.nom}`,
        colonne: 0,
        rangee: i,
        sortie: c.etapes.length ? "sortie" : undefined,
        corps: <Rangee>{c.nom}</Rangee>,
      });
      c.etapes.forEach((e: any, j: number) => {
        noeuds.push({
          id: `c${i}e${j}`,
          teinte: e.ressaisie ? "jaune" : "indigo",
          icone: e.ressaisie ? <Keyboard aria-hidden="true" /> : <Zap aria-hidden="true" />,
          titre: e.ressaisie ? "Ressaisie" : "Étape",
          libelle: `${c.nom}, étape ${j + 1} : ${e.etape}`,
          colonne: j + 1,
          rangee: i,
          entree: true,
          sortie: j < c.etapes.length - 1 ? "sortie" : undefined,
          corps: (
            <>
              <Rangee>{e.etape}</Rangee>
              {e.qui ? <RangeeAction icone={<UserRound aria-hidden="true" />}>{e.qui}</RangeeAction> : null}
              {e.outil ? <RangeeAction icone={<Layers aria-hidden="true" />}>{e.outil}</RangeeAction> : null}
              {e.problemes.length ? <RangeeAction icone={<FileText aria-hidden="true" />}>{e.problemes.join(", ")}</RangeeAction> : null}
            </>
          ),
        });
        liens.push({ de: j === 0 ? `c${i}` : `c${i}e${j - 1}`, sortie: "sortie", vers: `c${i}e${j}` });
      });
    });
    return { noeuds, liens };
  }, [circuits]);

  const [ci, ej] = bloc ? (bloc.match(/^c(\d+)(?:e(\d+))?$/)?.slice(1) ?? []) : [];
  const circuit = ci != null ? circuits[Number(ci)] : null;
  const etape = circuit && ej != null ? circuit.etapes[Number(ej)] : null;
  const ressaisies = circuits.reduce((n: number, c: any) => n + c.etapes.filter((e: any) => e.ressaisie).length, 0);

  const panneau = etape ? (
    <>
      <PanneauTete retour={() => setBloc(null)} titre={etape.ressaisie ? "Une ressaisie" : "Une étape"} />
      <div className="pe-panneau-corps pe-panneau-corps--pad">
        <Fiche
          lignes={[
            { libelle: "Circuit", valeur: circuit.nom },
            { libelle: "Étape", valeur: `${Number(ej) + 1} sur ${circuit.etapes.length} · ${etape.etape}` },
            { libelle: "Qui", valeur: etape.qui || "—" },
            { libelle: "Outil", valeur: etape.outil || "—" },
            { libelle: "Ressaisie", valeur: etape.ressaisie ? "Oui : la même information est retapée ici" : "Non" },
            { libelle: "Problèmes", valeur: etape.problemes.length ? etape.problemes.join(", ") : "Aucun" },
          ]}
        />
      </div>
    </>
  ) : circuit ? (
    <>
      <PanneauTete retour={() => setBloc(null)} titre="Un circuit" />
      <div className="pe-panneau-corps pe-panneau-corps--pad">
        <Fiche
          lignes={[
            { libelle: "Circuit", valeur: circuit.nom },
            { libelle: "Étapes", valeur: String(circuit.etapes.length) },
            { libelle: "Ressaisies", valeur: String(circuit.etapes.filter((e: any) => e.ressaisie).length) },
          ]}
        />
      </div>
    </>
  ) : (
    <>
      <PanneauTete titre="Étapes" leger />
      <div className="pe-panneau-corps pe-panneau-corps--pad">
        <div className="pe-groupes">
          {circuits.length ? (
            circuits.map((c: any, i: number) => (
              <Groupe key={i} titre={c.nom}>
                {c.etapes.map((e: any, j: number) => (
                  <ElementPanneau
                    key={j}
                    teinte={e.ressaisie ? "jaune" : "indigo"}
                    icone={e.ressaisie ? <Keyboard aria-hidden="true" /> : <Zap aria-hidden="true" />}
                    aide={[e.qui, e.outil, e.ressaisie ? "ressaisie" : null].filter(Boolean).join(" · ")}
                    actif={bloc === `c${i}e${j}`}
                    onClick={() => setBloc(`c${i}e${j}`)}
                  >
                    {e.etape}
                  </ElementPanneau>
                ))}
              </Groupe>
            ))
          ) : (
            <p className="pe-panneau-vide">{s ? "Aucun circuit pour l'instant : Claude les dessine avec la synthèse." : "Pas encore de synthèse."}</p>
          )}
        </div>
      </div>
    </>
  );

  return (
    <EditeurPlain
      titre={`Circuits · ${client.nom}`}
      retour={lienVue(client.id, "mise-en-commun")}
      badge={circuits.length ? { libelle: `${pluriel(ressaisies, "ressaisie", "ressaisies")}`, teinte: ressaisies ? "ambre" : "vert" } : { libelle: "Aucun circuit", teinte: "gris" }}
      actions={
        <>
          <Link href={lienVue(client.id, "mise-en-commun")} className="pe-btn">
            Problèmes et chiffrage
          </Link>
          <Link href={lienVue(client.id, "plan")} className="pe-btn pe-btn--primaire">
            Plan de mise en place
          </Link>
        </>
      }
      noeuds={noeuds}
      liens={liens}
      selection={bloc}
      choisir={setBloc}
      panneau={panneau}
      vide={{ titre: s ? "Aucun circuit" : "Pas encore de synthèse", texte: s ? "Claude dessine les circuits avec la synthèse : une commande, une facture, étape par étape." : `Quand l'audit est fait, demandez à Claude : « fais la synthèse de l'audit de ${client.nom} ».` }}
    />
  );
}

/* ═════════ Compte rendu et plan : la page d'un devis de Daliro ═════════ */
type EtatTk = "tri" | "cours" | "fait" | "afaire";
const ICONE_TK: Record<EtatTk, NomDalIcone> = { tri: "IssueStatusTriage", cours: "IssueStatusStarted", fait: "IssueStatusDone", afaire: "IssueStatusTodo" };
function Statut({ etat }: { etat: EtatTk }) {
  return (
    <span className="dal-tk-statut" data-etat={etat}>
      <DalIcone nom={ICONE_TK[etat]} taille={14} />
    </span>
  );
}
function Pilule({ icone, etat, children }: { icone?: NomDalIcone; etat?: EtatTk; children: React.ReactNode }) {
  return (
    <span className="dal-tk-pilule">
      {etat ? <Statut etat={etat} /> : icone ? <DalIcone nom={icone} taille={16} /> : null}
      <span>{children}</span>
    </span>
  );
}
/* le texte d'une carte, en paragraphes et en listes, sans le gras */
function Texte({ brut }: { brut: string }) {
  const blocs = sansGras(brut || "")
    .split(/\n\s*\n/)
    .map((b: string) => b.trim())
    .filter(Boolean);
  return (
    <>
      {blocs.map((b: string, i: number) => {
        const lignes = b.split("\n");
        if (lignes.every((l) => /^\s*[-•*]\s+/.test(l)))
          return (
            <ul key={i}>
              {lignes.map((l, j) => (
                <li key={j}>{l.replace(/^\s*[-•*]\s+/, "")}</li>
              ))}
            </ul>
          );
        return <p key={i}>{lignes.join(" ")}</p>;
      })}
    </>
  );
}

function Document({ client, fiches, s, r1 }: { client: any; fiches: any[]; s: any; r1: any[] }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const cartes = cartesDocument(s.document);
  const controle = controleS(s, { fiches, r1 });
  const [ouverts, setOuverts] = useState<Set<number>>(() => new Set(cartes.map((_: any, i: number) => i)));
  const [ouvertControle, setOuvertControle] = useState(true);
  const etat: EtatTk = s.envoyee_le ? "fait" : s.validee_le ? "cours" : s.document ? "afaire" : "tri";
  const libelleEtat = s.envoyee_le ? "Envoyé" : s.validee_le ? "Validé" : s.document ? "À valider" : "À écrire";
  const ch = chiffrage(s);
  const valider = (oui: boolean) => void tenter(() => depot.validerSynthese(s.id, oui), oui ? "Compte rendu d'audit validé" : "Rouvert : Claude peut de nouveau le corriger");
  const noterEnvoi = (oui: boolean) =>
    oui
      ? ui.confirmer({
          titre: "Noter l'envoi ?",
          libelle: "Noter l'envoi",
          texte: `Vous avez envoyé vous-même le compte rendu d'audit et le plan à ${client.nom}. L'app le note ; rien ne part d'ici.`,
          faire: () => depot.noterEnvoiSynthese(s.id, true),
          fait: "Envoi noté",
        })
      : void tenter(() => depot.noterEnvoiSynthese(s.id, false), "Envoi retiré");
  const copierClient = async () => {
    await copier(sansGras(texteClientDocument(s.document)));
    dire("Compte rendu copié, sans la carte interne.");
  };
  const journal = [
    { quand: s.cree_le, qui: s.source === "claude" ? "Claude" : s.auteur || "Omega", quoi: "a écrit la synthèse", icone: "Write" as NomDalIcone },
    s.maj_le && s.maj_le !== s.cree_le ? { quand: s.maj_le, qui: "", quoi: "Dernière modification", icone: "Updated" as NomDalIcone } : null,
    s.validee_le ? { quand: s.validee_le, qui: s.validee_par || "", quoi: "a validé", icone: "IssueStatusDone" as NomDalIcone } : null,
    s.envoyee_le ? { quand: s.envoyee_le, qui: s.envoyee_par || "", quoi: "a noté l'envoi", icone: "Send" as NomDalIcone } : null,
  ].filter(Boolean) as { quand: string; qui: string; quoi: string; icone: NomDalIcone }[];

  return (
    <div className="dal-tk eq-syn-tk">
      {s.document ? (
        <header className="dal-tk-tete">
          <span className="dal-pousse" />
          <div className="dal-tk-actions">
                  {s.envoyee_le ? (
                    <button type="button" className="dal-tk-action" title="Retirer l'envoi" aria-label="Retirer l'envoi" onClick={() => noterEnvoi(false)}>
                      <DalIcone nom="Send" taille={14} />
                      <span>Retirer l&apos;envoi</span>
                    </button>
                  ) : s.validee_le ? (
                    <>
                      <button type="button" className="dal-tk-action" title="Noter l'envoi" aria-label="Noter l'envoi" onClick={() => noterEnvoi(true)}>
                        <DalIcone nom="Send" taille={14} />
                        <span>Noter l&apos;envoi</span>
                      </button>
                      <button type="button" className="dal-tk-action" title="Rouvrir" aria-label="Rouvrir" onClick={() => valider(false)}>
                        <DalIcone nom="Write" taille={14} />
                        <span>Rouvrir</span>
                      </button>
                    </>
                  ) : (
                    <button type="button" className="dal-tk-action" title="Valider" aria-label="Valider" onClick={() => valider(true)}>
                      <DalIcone nom="IssueStatusDone" taille={14} />
                      <span>Valider</span>
                    </button>
                  )}
                  <button type="button" className="dal-tk-action" title="Copier pour le client" aria-label="Copier pour le client" onClick={() => void copierClient()}>
                    <DalIcone nom="Page" taille={14} />
                    <span>Copier pour le client</span>
                  </button>
                </div>
        </header>
      ) : null}
      <div className="dal-tk-defile">
        <div className="dal-tk-outils">
          {s.document ? (
            <button type="button" className="dal-rond dal-rond--plein" aria-label="Copier pour le client" title="Copier pour le client (sans la carte interne)" onClick={() => void copierClient()}>
              <DalIcone nom="Page" />
            </button>
          ) : null}
        </div>
        <div className="dal-tk-corps">
          <div className="dal-tk-principal">
            <h1 className="dal-tk-titre">Compte rendu d&apos;audit et plan</h1>
            <div className="dal-tk-replis">
              <Pilule etat={etat}>{libelleEtat}</Pilule>
              <Pilule icone="Users">{client.nom}</Pilule>
            </div>

            <div className="dal-tk-description">
              <p>
                {s.envoyee_le
                  ? `Envoyé le ${le(s.envoyee_le)}${s.envoyee_par ? ` par ${s.envoyee_par}` : ""}. Étape suivante : le présenter au client et lui faire valider le plan par écrit.`
                  : s.validee_le
                    ? `Validé le ${le(s.validee_le)}${s.validee_par ? ` par ${s.validee_par}` : ""}. Ouvrez le mail prêt plus bas, envoyez-le vous-même, puis notez l'envoi.`
                    : s.document
                      ? "Écrit par Claude à partir des fiches poste, des circuits, des réponses retenues et du plan. Relisez, regardez le contrôle, puis validez. Rien ne part d'ici."
                      : `Pas encore écrit. Quand le plan est prêt, demandez à Claude : « écris le compte rendu d'audit de ${client.nom} ».`}
              </p>
              {!s.validee_le && controle.alertes ? <p className="dal-tk-attention">{`${pluriel(controle.alertes, "point à regarder", "points à regarder")} avant de valider.`}</p> : null}
            </div>

            {!s.validee_le ? (
              <section className="dal-tk-bloc" aria-label="Avant de valider">
                <div className="dal-tk-bloc-tete">
                  <button type="button" className="dal-tk-repli" aria-expanded={ouvertControle} onClick={() => setOuvertControle((o) => !o)}>
                    <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" style={{ transform: ouvertControle ? undefined : "rotate(-90deg)" }}>
                      <path d="M1 2.5h6L4 6z" fill="currentColor" />
                    </svg>
                    <span>Avant de valider</span>
                  </button>
                  <span className="dal-tk-bloc-compte">
                    {controle.points.filter((x: any) => x.etat === "ok").length}/{controle.points.length}
                  </span>
                </div>
                {ouvertControle ? (
                  <ul className="dal-tk-rangees">
                    {controle.points.map((x: any) => (
                      <li key={x.cle}>
                        <div className="dal-tk-rangee">
                          <span className="dal-tk-rangee-icone">
                            <Statut etat={x.etat === "ok" ? "fait" : x.etat === "alerte" ? "tri" : "afaire"} />
                          </span>
                          <span className="dal-tk-rangee-titre">
                            {x.titre} <span className="dal-tk-gris">· {x.detail}</span>
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ) : null}

            {cartes.map((c: any, i: number) => {
              const ouvert = ouverts.has(i);
              return (
                <section key={c.id ?? i} className="dal-tk-bloc" aria-label={c.titre}>
                  <div className="dal-tk-bloc-tete">
                    <button
                      type="button"
                      className="dal-tk-repli"
                      aria-expanded={ouvert}
                      onClick={() =>
                        setOuverts((o) => {
                          const n = new Set(o);
                          if (n.has(i)) n.delete(i);
                          else n.add(i);
                          return n;
                        })
                      }
                    >
                      <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" style={{ transform: ouvert ? undefined : "rotate(-90deg)" }}>
                        <path d="M1 2.5h6L4 6z" fill="currentColor" />
                      </svg>
                      <span>{c.titre}</span>
                    </button>
                    {c.interne ? <span className="dal-tk-bloc-compte">Interne : ne part pas chez le client</span> : null}
                  </div>
                  {ouvert ? (
                    <div className="dal-tk-description eq-syn-carte">
                      <Texte brut={c.brut} />
                    </div>
                  ) : null}
                </section>
              );
            })}

            <BriqueLaisseeAuSocle s={s} /> {/* lot 3 : la brique laissée au socle */}

            <hr className="dal-tk-filet" />
            <div className="dal-tk-activite-tete">
              <h3>Activité</h3>
            </div>
            <ul className="dal-tk-evenements">
              {journal.map((x, i) => (
                <li key={i} className="dal-tk-evenement">
                  <DalIcone nom={x.icone} taille={14} />
                  {x.qui ? <span className="dal-tk-qui">{x.qui}</span> : null}
                  <span>{x.quoi}</span>
                  <span aria-hidden="true">·</span>
                  <span>{le(x.quand)}</span>
                </li>
              ))}
            </ul>

            {s.document ? <EnvoyerSynthese client={client} s={s} /> : null}
          </div>
          <aside className="dal-tk-proprietes" aria-label="Propriétés du compte rendu">
            <h3 className="dal-tk-prop-titre">Propriétés</h3>
            <div className="dal-tk-prop-liste">
              <Pilule etat={etat}>{libelleEtat}</Pilule>
              <Pilule icone="Clock">{`${ch.total ? heuresLisibles(ch.total) : "—"} perdues par mois`}</Pilule>
              {ch.euros ? <Pilule icone="Euro">{`${eurosLisibles(ch.euros)} par an`}</Pilule> : null}
              <Pilule icone="Project">{pluriel(s.lots.length, "lot", "lots")}</Pilule>
              {s.sources ? <Pilule icone="Page">{s.sources}</Pilule> : null}
            </div>
            <h3 className="dal-tk-prop-titre">Client</h3>
            <div className="dal-tk-prop-liste">
              <Pilule icone="Users">{client.nom}</Pilule>
              {client.email ? <Pilule icone="Email">{client.email}</Pilule> : null}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* « Envoyer le devis au client » de Daliro : le mail prêt s'ouvre dans la page Mail (mail?syn=…), rien ne part d'ici */
function EnvoyerSynthese({ client, s }: { client: any; s: any }) {
  const texte = sansGras(texteClientDocument(s.document));
  const extrait = texte
    .split("\n")
    .map((l: string) => l.replace(/^#+\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 3)
    .join(" ");
  const pret = Boolean(s.validee_le);
  return (
    <section className="dal-env" aria-labelledby="dal-env-titre">
      <div className="dal-env-tete">
        <span className="dal-env-pastille" aria-hidden="true">
          <DalIcone nom="Email" taille={16} />
        </span>
        <div className="dal-env-entete">
          <h3 id="dal-env-titre">{s.envoyee_le ? "Renvoyer le compte rendu au client" : "Envoyer le compte rendu au client"}</h3>
          <p>{pret ? `Le mail est prêt, sans la carte interne. Il s'ouvre dans Mail : relisez, puis envoyez-le vous-même.` : "Le mail est écrit, mais le compte rendu n'est pas encore validé : validez-le, puis envoyez."}</p>
        </div>
      </div>
      <div className="dal-env-mail" aria-label="Aperçu du mail">
        <div className="dal-env-ligne">
          <span className="dal-env-cle">À</span>
          <span className="dal-env-valeur">{client.email || "L'adresse mail du client, à taper dans Mail"}</span>
        </div>
        <div className="dal-env-ligne">
          <span className="dal-env-cle">Objet</span>
          <span className="dal-env-valeur">{`Compte rendu d'audit et plan de mise en place — ${client.nom}`}</span>
        </div>
        <p className="dal-env-extrait">{extrait}</p>
      </div>
      <div className="dal-env-pied">
        <button type="button" className="dal-env-bouton" disabled={!pret} onClick={() => naviguer(`/mail?syn=${s.id}`)}>
          <DalIcone nom="Send" taille={14} />
          <span>Ouvrir le mail prêt</span>
        </button>
        <span className="dal-env-note">S&apos;ouvre dans Mail : relisez, envoyez, puis notez l&apos;envoi ici.</span>
      </div>
    </section>
  );
}
