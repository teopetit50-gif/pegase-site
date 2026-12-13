/* ══════════════════════════════════════════════════════════════════════
   « À valider » de l'app sur « À valider » d'espace2 (05/12/2026).

   Règle de Teo : « tu ne dois jamais inventer une page, tu dois
   automatiquement récupérer une page déjà existante du dashboard espace 2 ».
   La page reprend donc components/espace2/Validations.tsx (origin/main de
   pegase-site) : son DOM et ses classes (.v2-val-* d'espace2.css,
   .oc-val-simple et .oc-meta de client.css), la file rangée par échéance
   (GROUPES et groupeDe de components/espace/validations/regles.ts), les
   cases et la barre du lot, le circuit à droite, la carte au milieu.
   Seules les données changent : ce qui attend un oui de l'équipe dans
   l'app, c'est-à-dire les comptes rendus à boucler (src/lib/compte-rendu.js),
   les R2 à préparer (src/lib/r2.js), les décisions d'équipe (equipe_taches)
   et les relances prêtes (src/lib/relances.js).

   Les gestes restent ceux de l'app : un compte rendu se boucle dans sa
   fiche (onglet Compte rendu, « Relu ») ; la porte de la R2 est PorteR2
   (src/ecrans/R2.jsx), posée dans la carte ; une décision se tranche avec
   TacheEquipe (src/ecrans/Aujourdhui.jsx), ou en lot ; une relance s'ouvre
   dans la page Relances.

   Retirés faute de données dans l'app : la carte « Délégations », la vue
   « À décider par moi », le badge « En direct », le bouton « Refuser » du
   lot (une décision d'équipe se tranche, elle ne se refuse pas).

   07/12/2026 (Teo) : la page n'est plus montée, son entrée du menu est
   retirée. Sa file (lignesDe, groupeDe) et sa carte (CarteValidation)
   remplissent « Actions à faire » de la Vue d'ensemble
   (../daliro/JourneeAccueil.tsx). ValidationsEquipe reste, inutilisée.
   ══════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, ChevronRight, CircleCheck, CircleDashed, CircleX, FileText, Inbox, LayoutGrid, Search, X } from "lucide-react";
import { Dialog, Modal, ModalOverlay } from "react-aria-components";
import "./detail-demande.css";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { aller } from "../../lib/route.js";
import { aujourdHui, capitale, heure, jourCourt, jourLong, versDate } from "../../lib/dates.js";
import { ETAPES_CR, comptesRendusAFaire } from "../../lib/compte-rendu.js";
import { r2AVenir } from "../../lib/r2.js";
import { dossiers } from "../../lib/parcours.js";
import { MOTIFS, commentRelance, relancesAffichees } from "../../lib/relances.js";
import { tenter } from "../../coquille/Communs.jsx";
import { PorteR2 } from "../../ecrans/R2.jsx";
import { TacheEquipe } from "../../ecrans/Aujourdhui.jsx";

type Filtre = "en_attente" | "decidees";
type Genre = "cr" | "r2" | "decision" | "relance";
type Groupe = "retard" | "aujourdhui" | "semaine" | "plus_tard" | "sans";

/* une ligne de la file : ce qui attend un oui de l'équipe */
export type Ligne = {
  id: string;
  genre: Genre;
  resume: string;
  /* ISO, pour le rangement par échéance */
  echeance: string | null;
  decide_le: string | null;
  statut: "en_attente" | "decidee";
  meta: string;
  retard: boolean;
  decidable: boolean;
  source: any;
};

const ONGLETS: { cle: Filtre; libelle: string }[] = [
  { cle: "en_attente", libelle: "Toutes en attente" },
  { cle: "decidees", libelle: "Décidées" },
];
/* le second menu : à la place du module d'espace2, ce qui attend */
const GENRES: { cle: Genre; libelle: string }[] = [
  { cle: "cr", libelle: "Comptes rendus" },
  { cle: "r2", libelle: "R2 à préparer" },
  { cle: "decision", libelle: "Décisions d'équipe" },
  { cle: "relance", libelle: "Relances" },
];
const RANGS = ["Première", "Seconde", "Troisième", "Quatrième", "Cinquième"];

/* components/espace/validations/regles.ts (origin/main) : les groupes de la file, par échéance */
const GROUPES: { cle: Groupe; libelle: string; teinte?: "rouge" }[] = [
  { cle: "retard", libelle: "En retard", teinte: "rouge" },
  { cle: "aujourdhui", libelle: "Aujourd'hui" },
  { cle: "semaine", libelle: "Cette semaine" },
  { cle: "plus_tard", libelle: "Plus tard" },
  { cle: "sans", libelle: "Sans échéance" },
];
export function groupeDe(d: { echeance: string | null }, maintenant = new Date()): Groupe {
  if (!d.echeance) return "sans";
  const e = new Date(d.echeance).getTime();
  const t = maintenant.getTime();
  if (e < t) return "retard";
  const finJour = new Date(maintenant);
  finJour.setHours(23, 59, 59, 999);
  if (e <= finJour.getTime()) return "aujourdhui";
  if (e <= t + 7 * 86_400_000) return "semaine";
  return "plus_tard";
}

function jourRelatif(iso: string): string {
  const a = new Date(iso);
  a.setHours(0, 0, 0, 0);
  const b = new Date();
  b.setHours(0, 0, 0, 0);
  const n = Math.round((a.getTime() - b.getTime()) / 86400000);
  if (n === 0) return "Aujourd'hui";
  if (n === -1) return "Hier";
  if (n === 1) return "Demain";
  return n > 0 ? `Dans ${n} jours` : `Il y a ${-n} jours`;
}

/** « Sofia Carvalho » → « SC », dans une pastille ronde à peine teintée (components/espace2/vivant.tsx). */
function Initiales({ nom, taille = 28 }: { nom: string; taille?: number }) {
  const mots = nom
    .replace(/^(SCI|SARL|SAS|M\.|Mme|Mairie de|Hôtel des|Hôtel de la|Hôtel)\s+/i, "")
    .split(/[\s,·—-]+/)
    .filter(Boolean);
  const ini = (mots[0]?.[0] ?? "?") + (mots[1]?.[0] ?? "");
  const n = [...nom].reduce((s, c) => s + c.charCodeAt(0), 0) % 3;
  return (
    <span className="v2-initiales" data-n={n} style={{ width: taille, height: taille, fontSize: Math.round(taille * 0.38) }} aria-hidden="true">
      {ini.toUpperCase()}
    </span>
  );
}

/* une clé de jour (« 2026-12-05 ») → la fin de ce jour, en ISO : l'échéance d'une décision ou d'une relance */
export const finDuJour = (cle: string) => {
  const d = versDate(cle);
  d.setHours(23, 59, 59, 0);
  return d.toISOString();
};
/* src/ecrans/CompteRendu.jsx (cheminAFaire, gesteAFaire) : où se boucle un compte rendu, et le geste qui reste */
export function cheminAFaire(x: any) {
  const id = x.rdv.client_id;
  if (x.cr) return `clients/${id}?onglet=compte-rendu&cr=${x.cr.id}`;
  return x.transcription ? `clients/${id}?onglet=compte-rendu` : `clients/${id}?onglet=transcription&tr=nouvelle&rdv=${x.rdv.id}`;
}
export const gesteAFaire = (x: any) => (x.etape === "a_ecrire" ? (x.transcription ? "à demander à Claude" : "ranger d’abord la transcription") : x.etape === "a_relire" ? "contrôle, puis « Relu »" : "depuis la page Mail");
const ETAPES_ORDRE = ["a_ecrire", "a_relire", "a_envoyer"];
/* src/ecrans/R2.jsx (quand) : le jour de la R2 */
const quandR2 = (rdv: any, jours: number) => `${capitale(jourLong(rdv.debut))} à ${heure(rdv.debut)}${jours === 0 ? " · aujourd’hui" : jours === 1 ? " · demain" : jours > 1 ? ` · dans ${jours} jours` : ""}`;

/* toutes les lignes de la file, à partir de l'état de l'app */
export function lignesDe(etat: any, jour: string): Ligne[] {
  const parId = new Map<string, any>((etat.clients || []).map((c: any) => [c.id, c]));
  const crs: Ligne[] = comptesRendusAFaire(etat).map((x: any) => ({
    id: `cr-${x.rdv.id}`,
    genre: "cr",
    resume: `${ETAPES_CR[x.etape as keyof typeof ETAPES_CR]} : compte rendu de ${x.client?.nom || x.rdv.titre}`,
    echeance: new Date(x.echeance).toISOString(),
    decide_le: null,
    statut: "en_attente",
    meta: x.texte,
    retard: !!x.retard,
    decidable: false,
    source: x,
  }));
  const r2s: Ligne[] = r2AVenir(etat).map((x: any) => ({
    id: `r2-${x.rdv.id}`,
    genre: "r2",
    resume: `R2 à préparer : ${x.client.nom}`,
    echeance: new Date(x.rdv.debut).toISOString(),
    decide_le: null,
    statut: "en_attente",
    meta: `${x.porte.faits}/${x.porte.total} prêts · ${jourRelatif(x.rdv.debut)}`,
    retard: !!x.porte.retard,
    decidable: false,
    source: x,
  }));
  const taches: Ligne[] = (etat.taches || [])
    .filter((t: any) => !t.supprime_le)
    .map((t: any) => ({
      id: `tache-${t.id}`,
      genre: "decision",
      resume: t.titre,
      echeance: t.echeance ? finDuJour(t.echeance) : null,
      decide_le: t.fait_le || null,
      statut: t.fait_le ? "decidee" : "en_attente",
      meta: t.fait_le ? `${t.genre === "tache" ? "Faite" : "Tranchée"} · ${jourRelatif(t.fait_le).toLowerCase()}` : t.echeance ? jourRelatif(finDuJour(t.echeance)) : t.qui || "",
      retard: !t.fait_le && !!t.echeance && t.echeance < jour,
      decidable: !t.fait_le,
      source: t,
    }));
  const { aFaire, faites, ecartees } = relancesAffichees(etat.relances || [], jour);
  const relances: Ligne[] = [...aFaire, ...faites, ...ecartees].map((r: any) => {
    const nom = parId.get(r.client_id)?.nom || "Fiche introuvable";
    const decide = r.statut === "faite" ? r.faite_le : r.statut === "ecartee" ? r.ecartee_le : null;
    const enRetard = r.motif === "action_en_retard" && r.action_le && r.action_le < jour;
    return {
      id: `relance-${r.id}`,
      genre: "relance",
      resume: `Relance : ${nom}`,
      echeance: finDuJour(enRetard ? r.action_le : r.jour),
      decide_le: decide,
      statut: decide ? "decidee" : "en_attente",
      meta: decide ? (r.statut === "faite" ? "Faite" : "Écartée") : [commentRelance(r), r.palier].filter(Boolean).join(" · "),
      retard: !decide && !!enRetard,
      decidable: false,
      source: r,
    } as Ligne;
  });
  return [...crs, ...r2s, ...taches, ...relances];
}

export function ValidationsEquipe() {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const [filtre, setFiltre] = useState<Filtre>("en_attente");
  const [genre, setGenre] = useState("");
  const [recherche, setRecherche] = useState<string | null>(null);
  const [coches, setCoches] = useState<string[]>([]);
  const [choix, setChoix] = useState<string | null>(null);
  /* la carte ouverte : sa ligne, gardée même quand le geste la fait sortir de la vue */
  const [panneau, setPanneau] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const jour = aujourdHui();

  const toutes = useMemo(() => lignesDe(etat, jour), [etat, jour]);
  const genres = GENRES.filter((g) => toutes.some((l) => l.genre === g.cle));
  const visibles = toutes
    .filter((l) => (filtre === "decidees" ? l.statut === "decidee" : l.statut === "en_attente"))
    .filter((l) => !genre || l.genre === genre)
    .filter((l) => !recherche || l.resume.toLowerCase().includes(recherche.trim().toLowerCase()))
    .sort((a, b) => (filtre === "decidees" ? (b.decide_le ?? "").localeCompare(a.decide_le ?? "") : 0) || Number(b.retard) - Number(a.retard) || (a.echeance ?? "9999").localeCompare(b.echeance ?? "9999") || a.resume.localeCompare(b.resume, "fr"));
  const groupes = new Map<string, Ligne[]>();
  for (const l of visibles) {
    const g = l.statut === "decidee" ? "decidees" : groupeDe(l);
    groupes.set(g, [...(groupes.get(g) ?? []), l]);
  }
  const choisie = choix && visibles.some((l) => l.id === choix) ? choix : (visibles[0]?.id ?? null);
  const demande = visibles.find((l) => l.id === choisie) ?? null;
  const cochees = visibles.filter((l) => l.decidable && coches.includes(l.id));
  const cocher = (id: string, oui: boolean) => setCoches((c) => (oui ? [...c, id] : c.filter((x) => x !== id)));

  /* le lot : « Tranché » de l'app (depot.trancherTache), décision par décision */
  const trancher = async () => {
    if (envoi || !cochees.length) return;
    setEnvoi(true);
    const n = cochees.length;
    const ok = await tenter(async () => {
      for (const l of cochees) await depot.trancherTache(l.source.id);
    }, n > 1 ? `${n} décisions tranchées` : "Décision tranchée");
    setEnvoi(false);
    if (ok) setCoches([]);
  };

  /* ——— le circuit de la ligne choisie : les étapes faites, puis celles qui attendent ——— */
  type Etape = { cle: string; nom: string; detail: string; fait: boolean; refus?: boolean; qui?: string | null };
  const circuit = useMemo((): { gris: string; faites: number; total: number; etapes: Etape[]; dossier?: { nom: string; nature: string } | null; consulter: string } | null => {
    if (!demande) return null;
    const x = demande.source;
    if (demande.genre === "cr") {
      const rang = ETAPES_ORDRE.indexOf(x.etape);
      return {
        gris: `${x.rdv.titre} · fini ${jourCourt(x.fin).toLowerCase()} à ${heure(x.fin)} · ${rang} sur ${ETAPES_ORDRE.length} étapes`,
        faites: rang,
        total: ETAPES_ORDRE.length,
        etapes: ETAPES_ORDRE.map((e, i) => ({ cle: e, nom: ETAPES_CR[e as keyof typeof ETAPES_CR], detail: i < rang ? "Fait" : i === rang ? `${capitale(gesteAFaire(x))} · ${x.texte}` : "En attente", fait: i < rang })),
        consulter: "Ouvrir le compte rendu",
      };
    }
    if (demande.genre === "r2") {
      return {
        gris: `${quandR2(x.rdv, x.jours)} · ${x.porte.faits} sur ${x.porte.total} prêts`,
        faites: x.porte.faits,
        total: x.porte.total,
        etapes: x.porte.lignes.map((l: any) => ({ cle: l.cle, nom: l.titre, detail: l.etat === "retard" ? `En retard · ${l.detail}` : l.detail, fait: l.etat === "ok", refus: l.etat === "retard" })),
        consulter: "Consulter la porte de la R2",
      };
    }
    if (demande.genre === "decision") {
      const verbe = x.genre === "tache" ? "A fait" : "A tranché";
      return {
        gris: `${x.genre === "tache" ? "Tâche d'équipe" : "Décision d'équipe"}${x.qui ? ` · ${x.qui}` : ""} · ${x.fait_le ? 1 : 0} sur 1`,
        faites: x.fait_le ? 1 : 0,
        total: 1,
        etapes: [
          x.fait_le
            ? { cle: "fait", nom: x.fait_par || "L'équipe", detail: `${verbe} · ${new Date(x.fait_le).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}${x.decision ? ` · ${x.decision}` : ""}`, fait: true, qui: x.fait_par || "Équipe" }
            : { cle: "attente", nom: x.genre === "tache" ? "À faire en équipe" : "À trancher en équipe", detail: "En attente", fait: false },
        ],
        dossier: x.lien ? { nom: x.sujet || x.lien, nature: "Source" } : null,
        consulter: x.genre === "tache" ? "Consulter la tâche" : "Consulter la décision",
      };
    }
    const fait = x.statut === "faite" || x.statut === "ecartee";
    return {
      gris: `${MOTIFS[x.motif as keyof typeof MOTIFS] ?? x.motif} · ${commentRelance(x)}${x.pour ? ` · pour ${x.pour}` : ""}`,
      faites: (fait ? 2 : 1),
      total: 2,
      etapes: [
        { cle: "preparee", nom: "Préparée", detail: `${x.source === "claude" ? "Par Claude · " : ""}${jourCourt(x.jour)}`, fait: true },
        fait
          ? { cle: "faite", nom: x.statut === "faite" ? "Faite" : "Écartée", detail: `${x.statut === "faite" ? x.faite_par || "" : x.ecartee_par || ""}`.trim() || jourCourt(new Date(x.faite_le || x.ecartee_le)), fait: true, refus: x.statut === "ecartee" }
          : { cle: "faite", nom: "Faite", detail: "En attente", fait: false },
      ],
      consulter: "Ouvrir la relance",
    };
  }, [demande]);

  const consulter = () => {
    if (!demande) return;
    const x = demande.source;
    if (demande.genre === "cr") aller(cheminAFaire(x));
    else if (demande.genre === "relance") aller(`relances?tache=${x.id}`);
    else setPanneau(demande.id);
  };
  const carte = panneau ? (toutes.find((l) => l.id === panneau) ?? null) : null;

  return (
    <div className="v2-page v2-arrivee v2-val v2-vivant oc-val-simple">
      <h1 className="v2-sr">À valider</h1>

      {/* ——— la vue et ce qui attend, en menus ; la recherche à droite ——— */}
      <div className="v2-val-filtres">
        <Selecteur icone={Inbox} valeur={filtre} changer={(v) => setFiltre(v as Filtre)} options={ONGLETS.map((o) => ({ cle: o.cle, libelle: o.libelle }))} />
        <Selecteur icone={LayoutGrid} valeur={genre} changer={setGenre} tous="Tout ce qui attend" options={genres.map((g) => ({ cle: g.cle, libelle: g.libelle }))} />
        <span className="v2-val-droite">
          {recherche !== null ? (
            <span className="v2-val-recherche">
              <Search width={16} height={16} aria-hidden="true" />
              <input autoFocus value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Rechercher…" aria-label="Rechercher" />
              <button type="button" className="v2-val-icone" aria-label="Fermer la recherche" onClick={() => setRecherche(null)}>
                <X width={14} height={14} />
              </button>
            </span>
          ) : (
            <button type="button" className="v2-val-bouton v2-val-bouton--icone" aria-label="Rechercher" onClick={() => setRecherche("")}>
              <Search width={16} height={16} />
            </button>
          )}
        </span>
      </div>

      {/* ——— la barre du lot, quand des cases sont cochées ——— */}
      {cochees.length ? (
        <div className="v2-val-lot" role="group" aria-label="Décision en lot">
          <span>
            {cochees.length} décision{cochees.length > 1 ? "s" : ""} cochée{cochees.length > 1 ? "s" : ""}
          </span>
          <span className="v2-val-actions">
            <button type="button" className="v2-btn v2-btn--petit v2-btn--fantome" onClick={() => setCoches([])}>
              Annuler
            </button>
            <button type="button" className="v2-btn v2-btn--petit v2-btn--primaire" disabled={envoi} onClick={() => void trancher()}>
              Trancher ({cochees.length})
            </button>
          </span>
        </div>
      ) : null}

      <div className="v2-val-grille">
        {/* ——— la file, une carte par échéance ——— */}
        <div className="v2-val-col">
          {visibles.length === 0 ? (
            <div className="v2-carte v2-val-vide">{filtre === "en_attente" && !genre && !recherche ? "Rien n'attend un oui de l'équipe pour l'instant." : "Rien ne correspond à ces filtres."}</div>
          ) : (
            [...GROUPES, { cle: "decidees" as const, libelle: "Décidées" }].map((g) => {
              const liste = groupes.get(g.cle);
              if (!liste?.length) return null;
              return (
                <section key={g.cle} className="v2-carte" aria-label={g.libelle}>
                  <h2 className="v2-val-groupe">{g.libelle}</h2>
                  <ul className="v2-val-liste">
                    {liste.map((d) => (
                      <li key={d.id} className="v2-val-ligne" aria-current={choisie === d.id ? "true" : undefined}>
                        <span className="v2-val-case">
                          <input
                            type="checkbox"
                            checked={coches.includes(d.id)}
                            disabled={!d.decidable}
                            title={d.decidable ? undefined : "Seules les décisions d'équipe se tranchent en lot"}
                            aria-label={`Cocher : ${d.resume}`}
                            onChange={(e) => cocher(d.id, e.target.checked)}
                          />
                        </span>
                        <button type="button" className="v2-val-corps" onClick={() => setChoix(d.id)}>
                          <span className="v2-val-texte">
                            <span>{d.resume}</span>
                          </span>
                          <span className="oc-meta" data-retard={d.statut === "en_attente" && (d.retard || groupeDe(d) === "retard") ? "" : undefined}>
                            {d.meta}
                          </span>
                          <ChevronRight width={16} height={16} aria-hidden="true" className="v2-val-chevron" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })
          )}
        </div>

        {/* ——— à droite : le circuit ——— */}
        <div className="v2-val-col v2-val-cote">
          <section className="v2-carte" aria-label="Circuit d'approbation">
            <h2 className="v2-val-groupe">Circuit d&apos;approbation</h2>
            {demande && circuit ? (
              <div className="v2-val-circuit">
                <div>
                  <p className="v2-val-circuit-titre">{demande.resume}</p>
                  <p className="v2-val-gris">{circuit.gris}</p>
                </div>
                <div className="v2-val-jauge" role="progressbar" aria-label="Étapes faites" aria-valuemin={0} aria-valuemax={circuit.total} aria-valuenow={circuit.faites}>
                  <span style={{ width: `${Math.min(100, (circuit.faites / Math.max(1, circuit.total)) * 100)}%` }} />
                </div>
                <ol className="v2-val-etapes">
                  {circuit.etapes.map((e, i) =>
                    e.fait && e.qui ? (
                      <li key={e.cle}>
                        <span className="v2-val-etape-icone v2-val-etape-avatar" data-refus={e.refus ? "" : undefined}>
                          <Initiales nom={e.qui} taille={22} />
                          <i>{e.refus ? <CircleX width={11} height={11} /> : <CircleCheck width={11} height={11} />}</i>
                        </span>
                        <span>
                          <span className="v2-val-etape-nom">{e.nom}</span>
                          <small className="v2-val-gris">{e.detail}</small>
                        </span>
                      </li>
                    ) : e.fait ? (
                      <li key={e.cle}>
                        <span className="v2-val-etape-icone">{e.refus ? <CircleX width={18} height={18} /> : <CircleCheck width={18} height={18} />}</span>
                        <span>
                          <span className="v2-val-etape-nom">{e.nom}</span>
                          <small className="v2-val-gris">{e.detail}</small>
                        </span>
                      </li>
                    ) : (
                      <li key={e.cle} data-attente="">
                        <span className="v2-val-etape-icone">{e.refus ? <CircleX width={18} height={18} /> : <CircleDashed width={18} height={18} />}</span>
                        <span>
                          <span className="v2-val-etape-nom">{e.nom || `${RANGS[i] ?? `${i + 1}e`} étape`}</span>
                          <small className="v2-val-gris">{e.detail}</small>
                        </span>
                      </li>
                    ),
                  )}
                </ol>
                {circuit.dossier ? (
                  <div className="v2-val-dossier">
                    <p className="v2-val-gris" style={{ margin: 0 }}>Dossier associé</p>
                    <div className="v2-val-dossier-ligne">
                      <FileText width={20} height={20} aria-hidden="true" />
                      <span>{circuit.dossier.nom}</span>
                      <small className="v2-val-gris">{circuit.dossier.nature}</small>
                    </div>
                  </div>
                ) : null}
                <button type="button" className="v2-val-lien" onClick={consulter}>
                  {circuit.consulter} <ArrowRight width={16} height={16} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <p className="v2-val-gris v2-val-pad">Choisissez une demande pour voir son circuit.</p>
            )}
          </section>
        </div>
      </div>

      <CarteValidation carte={carte} fermer={() => setPanneau(null)} />
    </div>
  );
}

/* ——— la carte au milieu de l'écran : l'écran de l'app qui porte le geste (la porte de la R2, la décision).
   Exportée le 07/12/2026 : « Actions à faire » de l'accueil (../daliro/JourneeAccueil.tsx) l'ouvre aussi. ——— */
export function CarteValidation({ carte, fermer }: { carte: Ligne | null; fermer: () => void }) {
  const etat: any = useEtat();
  const dossierR2 = carte?.genre === "r2" ? dossiers(etat).get(carte.source.client.id) : null;
  return (
    <ModalOverlay isOpen={!!carte} onOpenChange={(o) => !o && fermer()} isDismissable className="v2-jetons v2-voile v2-voile--carte">
      <Modal className="v2-modale v2-val-carte">
        <Dialog className="v2-modale-dialogue" aria-label={carte?.resume ?? "Détail"}>
          <div className="v2-det">
            <header className="v2-det-carte-tete">
              <div className="v2-det-ou">
                <span className="v2-det-sur">{carte?.genre === "r2" ? `R2 · ${carte.source.client.nom}` : carte?.source?.genre === "tache" ? "ÉQUIPE · Tâche" : "ÉQUIPE · Décision"}</span>
              </div>
              <div className="v2-det-carte-outils">
                <button type="button" className="v2-btn v2-btn--petit v2-btn--icone v2-btn--fantome" aria-label="Fermer" onClick={fermer}>
                  <X width={16} height={16} aria-hidden="true" />
                </button>
              </div>
            </header>
            <div className="sx eq-val-ecran">
              {carte?.genre === "r2" && dossierR2 ? <PorteR2 client={carte.source.client} dossier={dossierR2} /> : null}
              {carte?.genre === "decision" ? (
                <ol className="eq-ac-liste">
                  <TacheEquipe tache={carte.source} rang={carte.source.fait_le ? "✓" : 1} />
                </ol>
              ) : null}
            </div>
          </div>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

/* un filtre : l'icône, le libellé choisi, ⌃⌄ — un <select> natif posé
   dessus, invisible, pour le clavier et les lecteurs d'écran */
function Selecteur({
  icone: Icone,
  valeur,
  changer,
  tous,
  options,
}: {
  icone: typeof FileText;
  valeur: string;
  changer: (v: string) => void;
  tous?: string;
  options: { cle: string; libelle: string }[];
}) {
  const choisi = options.find((o) => o.cle === valeur)?.libelle ?? tous ?? "";
  return (
    <label className="v2-val-bouton" data-actif={valeur && tous ? "" : undefined}>
      <Icone width={16} height={16} aria-hidden="true" />
      <span>{choisi}</span>
      <ChevronDown width={14} height={14} aria-hidden="true" className="v2-val-bouton-chevron" />
      <select value={valeur} onChange={(e) => changer(e.target.value)} aria-label={tous ?? "Vue"}>
        {tous ? <option value="">{tous}</option> : null}
        {options.map((o) => (
          <option key={o.cle} value={o.cle}>
            {o.libelle}
          </option>
        ))}
      </select>
    </label>
  );
}
