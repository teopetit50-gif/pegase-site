/* ══════════════════════════════════════════════════════════════════════
   Le journal de l'audit sur site (lot 2 du 06/12/2026, méthode terrain,
   points 42, 52 et 76) : le journal des boucles dans la mission, et, à la
   mise en commun du lendemain, « ce qui remonte au socle » et « ce qui a
   mal marché ».

   Page d'espace2 recopiée : Daliro › fiche d'un chantier, onglet Activité
   (components/espace2/daliro/ActiviteChantier.tsx sur origin/main, copie de
   l'onglet « Activity » d'une Initiative de Linear ; styles ./dal-ini.css,
   inchangée). Choisie parmi Retours, Notes, Suivi, ActiviteChantier,
   ARanger, tavaro/Retours, tavaro/Incidents, lorani/AViser,
   tamila/DossierFaits, daliro/Appels, offload/Exclusions, lorani/Questions,
   QuestionsDaliro, reput/TableauSujets, PartiesChantier, Essentiel et
   taches/ListeTaches : c'est la seule qui écrit au fil de l'eau ce qui
   arrive sur le terrain, carte par carte, avec un composeur à deux usages
   en tête. Mêmes balises, mêmes classes : la colonne de 813 centrée, le
   composeur « Comment | Update » (ici Remonte au socle | A mal marché, ou
   le jour de la boucle), les sections (un jour, une rubrique) et leurs
   cartes de mise à jour (pastille grise, avatar, auteur, date, texte,
   actions). Seules les données changent (src/lib/journal-audit.js).
   Retouches dans ./eq-ter.css : les cases d'une ligne sous le champ du
   composeur (montré à, à corriger, détail), rien d'autre. Pas de couleur
   d'état : les pastilles restent grises (data-teinte jamais posé).
   Retirés faute d'usage : la question à Daliro, les médias, l'avenant ; le
   trombone devient « Copier le journal ».
   ══════════════════════════════════════════════════════════════════════ */

import { useRef, useState } from "react";
import { DalIcone, type NomDalIcone } from "./DalIcone";
import "./dal-ini.css";
import "./eq-ter.css";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { copier, dire, tenter, useInterface } from "../../coquille/Communs.jsx";
import { DIT_SOCLE, SORTES_SOCLE, bouclesParJour, champsLigne, direJour, jourDe, journalPose, lignesDu, texteJournal } from "../../lib/journal-audit.js";
import { constructeurDe, joursSurPlace, missionDuClient } from "../../lib/missions-audit.js";

const MOIS_COURT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
/* « Oct 29 » de Linear : « 29 oct. » */
const jourMois = (jour: string) => {
  const d = new Date(`${String(jour).slice(0, 10)}T12:00:00`);
  return Number.isNaN(d.getTime()) ? "" : `${d.getDate()} ${MOIS_COURT[d.getMonth()]}`;
};
const initiales = (nom: string) =>
  String(nom || "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() || "")
    .join("");
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;

type Mode = { cle: string; icone: NomDalIcone; libelle: string; placeholder: string; aide: string; envoi: string };
type Case = { cle: string; placeholder: string; libelle: string };
type Brouillon = { texte: string; montre_a: string; reste: string; socle: string | null };
const VIDE: Brouillon = { texte: "", montre_a: "", reste: "", socle: null };

/* le composeur, façon champ de commentaire de Linear (recopié d'ActiviteChantier) : le champ d'abord (une ligne, il
   grandit avec le texte), les cases du mode choisi, puis un pied avec les usages à gauche (icône + mot), une ligne qui
   dit ce qui va se passer, l'icône et l'envoi rond à droite, bleu dès que le texte suffit. */
function Composeur({
  modes,
  mode,
  choisir,
  cases,
  socle,
  depart = VIDE,
  envoyer,
  icone,
  annuler,
}: {
  modes: Mode[];
  mode: string;
  choisir?: (cle: string) => void;
  cases: Case[];
  socle?: boolean;
  depart?: Brouillon;
  envoyer: (b: Brouillon) => Promise<boolean>;
  icone?: { libelle: string; nom: NomDalIcone; faire: () => void };
  annuler?: () => void;
}) {
  const [b, setB] = useState<Brouillon>(depart);
  const [envoi, setEnvoi] = useState(false);
  const champ = useRef<HTMLTextAreaElement>(null);
  const m = modes.find((x) => x.cle === mode) || modes[0];
  const pret = b.texte.trim().length >= 3 && !envoi;
  const ajuster = () => {
    const el = champ.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };
  const partir = async () => {
    if (!pret) return;
    setEnvoi(true);
    const ok = await envoyer(b);
    setEnvoi(false);
    if (!ok) return;
    setB(VIDE);
    requestAnimationFrame(ajuster);
  };
  return (
    <div className="dal-ini-composeur" onClick={(e) => e.target === e.currentTarget && champ.current?.focus()}>
      <textarea
        ref={champ}
        rows={1}
        className="dal-ini-composeur-champ"
        aria-label={m.placeholder}
        placeholder={m.placeholder}
        value={b.texte}
        onChange={(e) => {
          setB({ ...b, texte: e.target.value });
          ajuster();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            void partir();
          }
          if (e.key === "Escape" && annuler) annuler();
        }}
      />
      {cases.length || socle ? (
        <div className="eq-ter-cases">
          {socle ? (
            <div className="dal-ini-composeur-modes" role="radiogroup" aria-label="Bricolage ou brique">
              {[...SORTES_SOCLE, [null, "À trancher"]].map(([cle, libelle]) => (
                <button key={String(cle)} type="button" role="radio" aria-checked={b.socle === cle} className="dal-ini-composeur-mode" onClick={() => setB({ ...b, socle: cle as string | null })}>
                  {libelle}
                </button>
              ))}
            </div>
          ) : null}
          {cases.map((c) => (
            <input
              key={c.cle}
              className="eq-ter-case"
              aria-label={c.libelle}
              placeholder={c.placeholder}
              value={(b as any)[c.cle]}
              onChange={(e) => setB({ ...b, [c.cle]: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void partir();
                }
              }}
            />
          ))}
        </div>
      ) : null}
      <div className="dal-ini-composeur-pied">
        {modes.length > 1 ? (
          <div className="dal-ini-composeur-modes" role="radiogroup" aria-label="Ce que vous écrivez">
            {modes.map((x) => (
              <button key={x.cle} type="button" role="radio" aria-checked={mode === x.cle} className="dal-ini-composeur-mode" onClick={() => choisir?.(x.cle)}>
                <DalIcone nom={x.icone} taille={14} />
                {x.libelle}
              </button>
            ))}
          </div>
        ) : null}
        <span className="dal-ini-composeur-aide">{m.aide}</span>
        {annuler ? (
          <button type="button" className="dal-ini-composeur-icone" aria-label="Annuler" title="Annuler (Échap)" onClick={annuler}>
            <DalIcone nom="StatusCanceled" taille={16} />
          </button>
        ) : icone ? (
          <button type="button" className="dal-ini-composeur-icone" aria-label={icone.libelle} title={icone.libelle} onClick={icone.faire}>
            <DalIcone nom={icone.nom} taille={16} />
          </button>
        ) : null}
        <button type="button" className="dal-ini-composeur-envoi" disabled={!pret} onClick={() => void partir()} aria-label={m.envoi} title={`${m.envoi} (⌘ Entrée)`}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 13V3.5M3.75 7.5 8 3.25l4.25 4.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* une ligne du journal : la carte de mise à jour du fil (pastille, avatar, auteur, date, texte, actions) */
function CarteLigne({ l, pastille, icone, details, completer, retirer }: { l: any; pastille: string; icone: NomDalIcone; details: string[]; completer: () => void; retirer: () => void }) {
  const auteur = l.par || "Équipe";
  return (
    <article className="dal-ini-maj dal-ini-maj--fil" aria-label={`${pastille} : ${l.texte}`}>
      <div className="dal-ini-meta">
        <span className="dal-ini-canal">
          <DalIcone nom={icone} />
          {pastille}
        </span>
        <span className="dal-ini-avatar">{initiales(auteur) || "?"}</span>
        <span className="dal-ini-auteur">{auteur}</span>
        <span className="dal-ini-quand" title={direJour(l.le)}>
          {jourMois(l.le)}
        </span>
      </div>
      <p className="dal-ini-texte">{l.texte}</p>
      {details.length ? (
        <ul className="dal-ini-demandes">
          {details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      ) : null}
      <div className="dal-ini-actions">
        <button type="button" className="dal-ini-commentaires" aria-label="Compléter cette ligne" title="Compléter cette ligne" onClick={completer}>
          <DalIcone nom="Write" />
        </button>
        <button type="button" className="dal-ini-reaction" aria-label="Mettre cette ligne à la corbeille" title="Mettre cette ligne à la corbeille" onClick={retirer}>
          <DalIcone nom="Archive" taille={14} />
        </button>
      </div>
    </article>
  );
}

/* écrire, compléter, retirer : les gestes communs aux deux pages */
function useJournal(client: any) {
  const depot: any = useDepot();
  const etat: any = useEtat();
  const ui: any = useInterface();
  const mission = missionDuClient(etat.missions, client.id);
  const par = etat.membre?.nom || "";
  const pose = journalPose(etat);
  const ecrire = async (brut: any, id?: string) => {
    const r = champsLigne(brut, { clientId: client.id, missionId: mission?.id || null, par });
    if (r.refus) {
      dire(r.refus, { erreur: true });
      return false;
    }
    let ok = false;
    await tenter(async () => {
      if (id) await depot.modifierDansLot("auditJournal", id, r.champs);
      else await depot.creerDansLot("auditJournal", r.champs);
      ok = true;
    });
    return ok;
  };
  const retirer = (l: any) =>
    ui.confirmer({
      titre: "Mettre cette ligne à la corbeille ?",
      texte: `« ${l.texte.slice(0, 120)} » quitte le journal. La ligne est gardée en corbeille dans la base.`,
      libelle: "Mettre à la corbeille",
      faire: () => depot.retirerDansLot("auditJournal", l.id),
      fait: "Ligne mise à la corbeille",
    });
  return { etat, mission, pose, ecrire, retirer };
}

const SANS_TABLE = "Le journal de l'audit attend sa table (base/032_audit_journal.sql, à poser avec l'accord de Teo) : rien ne peut encore s'y écrire.";

/* ═════════ Le journal des boucles : une vue de la mission (« Boucles ») ═════════ */
export function JournalBoucles({ client }: { client: any }) {
  const { etat, mission, pose, ecrire, retirer } = useJournal(client);
  const jours = (mission ? joursSurPlace(mission).filter(Boolean) : []) as string[];
  const aujourdhui = jourDe();
  const [jour, setJour] = useState<string>(jours.includes(aujourdhui) ? aujourdhui : jours[jours.length - 1] || aujourdhui);
  const [edite, setEdite] = useState<string | null>(null);
  const groupes = bouclesParJour(etat, client.id);
  const constructeur = mission ? constructeurDe(mission) : null;
  const total = groupes.reduce((n, g) => n + g.lignes.length, 0);
  const modes: Mode[] = (jours.length ? jours : [aujourdhui]).map((j, i) => ({
    cle: j,
    icone: "Calendar",
    libelle: jours.length ? `Jour ${i + 1}` : direJour(j),
    placeholder: "Ce qui a été construit hier soir… (la relance des devis, l'export des remises)",
    aide: constructeur ? `Construit par ${constructeur.nom}, montré le matin` : "Construit le soir, montré le matin",
    envoi: "Noter la boucle",
  }));
  const cases: Case[] = [
    { cle: "montre_a", libelle: "Montré à qui, le matin", placeholder: "Montré ce matin à… (Mme Duval, la comptable)" },
    { cle: "reste", libelle: "Ce qui reste à corriger", placeholder: "Reste à corriger ce soir…" },
  ];
  const nomJour = (j: string) => {
    const n = jours.indexOf(j);
    return n >= 0 ? `Jour ${n + 1} · ${direJour(j)}` : direJour(j);
  };

  return (
    <div className="dal-ini-activite">
      <p className="dal-ini-aide">
        {`Chaque soir sur place, ${constructeur ? constructeur.nom : "le constructeur du binôme"} construit ; chaque matin, il montre ce qu'il a fait, et on corrige le soir même. `}
        {total ? `${pluriel(total, "boucle notée", "boucles notées")} sur ${pluriel(groupes.length, "jour", "jours")}.` : "Aucune boucle notée pour l'instant."}
        {mission && !constructeur ? " Aucun constructeur n'est nommé dans la mission : à désigner dans Dates et équipe." : ""}
      </p>
      {pose ? (
        <Composeur

          modes={modes}
          mode={jour}
          choisir={setJour}
          cases={cases}
          envoyer={(b) => ecrire({ sorte: "boucle", le: jour, ...b })}
          icone={{ libelle: "Copier le journal", nom: "Page", faire: () => void copier(texteJournal(etat, client.id)) }}
        />
      ) : (
        <p className="dal-ini-aide">{SANS_TABLE}</p>
      )}
      {groupes.map((g) => (
        <section key={g.jour} className="dal-ini-mois" aria-label={nomJour(g.jour)}>
          <h3 className="dal-ini-mois-titre">{nomJour(g.jour)}</h3>
          {g.lignes.map((l: any) =>
            edite === l.id ? (
              <Composeur
                key={l.id}
                modes={[{ ...modes[0], libelle: "", aide: "Compléter la boucle", envoi: "Enregistrer" }]}
                mode={modes[0].cle}
                cases={cases}
                depart={{ texte: l.texte, montre_a: l.montre_a, reste: l.reste, socle: null }}
                envoyer={async (b) => {
                  const ok = await ecrire({ sorte: "boucle", le: l.le, ...b }, l.id);
                  if (ok) setEdite(null);
                  return ok;
                }}
                annuler={() => setEdite(null)}
              />
            ) : (
              <CarteLigne
                key={l.id}
                l={l}
                pastille={l.montre_a ? "Montré" : "Pas encore montré"}
                icone="Wrench"
                details={[l.montre_a && `Montré à ${l.montre_a}`, l.reste && `À corriger : ${l.reste}`].filter(Boolean) as string[]}
                completer={() => setEdite(l.id)}
                retirer={() => retirer(l)}
              />
            ),
          )}
        </section>
      ))}
    </div>
  );
}

/* ═════════ La mise en commun : ce qui remonte au socle, ce qui a mal marché ═════════ */
const MODES_COMMUN: Mode[] = [
  {
    cle: "remontee",
    icone: "Brick",
    libelle: "Remonte au socle",
    placeholder: "Ce que le terrain a dû faire ou demander… (un export des remises depuis X3)",
    aide: "Une ligne par demande : elle part au registre du socle",
    envoi: "Noter la demande",
  },
  {
    cle: "mal_marche",
    icone: "Alert",
    libelle: "A mal marché",
    placeholder: "Ce qui a mal marché pendant l'audit… (deux entretiens annulés le jour 2)",
    aide: "Ce qu'on change la prochaine fois",
    envoi: "Noter",
  },
];
const CASES_COMMUN: Record<string, Case[]> = {
  remontee: [{ cle: "reste", libelle: "Le détail", placeholder: "Le détail : ce qu'on a bricolé, pour qui, combien de temps…" }],
  mal_marche: [{ cle: "reste", libelle: "Ce qu'on change la prochaine fois", placeholder: "Ce qu'on change la prochaine fois…" }],
};

export function MiseEnCommunSocle({ client }: { client: any }) {
  const { etat, pose, ecrire, retirer } = useJournal(client);
  const [mode, setMode] = useState("remontee");
  const [edite, setEdite] = useState<string | null>(null);
  const remontees = lignesDu(etat, client.id, "remontee");
  const mal = lignesDu(etat, client.id, "mal_marche");
  const rubriques = [
    { cle: "remontee", titre: "Ce qui remonte au socle", lignes: remontees },
    { cle: "mal_marche", titre: "Ce qui a mal marché", lignes: mal },
  ];
  const aTrancher = remontees.filter((l: any) => !l.socle).length;

  return (
    <div className="dal-ini-activite eq-ter-commun">
      <p className="dal-ini-aide">
        {`À la mise en commun du lendemain de l'audit : une ligne par demande qui remonte au socle (bricolage signalé ou brique déjà prête), puis ce qui a mal marché. `}
        {remontees.length ? `${pluriel(remontees.length, "demande", "demandes")}${aTrancher ? `, dont ${aTrancher} à trancher` : ""}` : "Aucune demande notée"}
        {` · ${mal.length ? pluriel(mal.length, "chose qui a mal marché", "choses qui ont mal marché") : "rien noté sur ce qui a mal marché"}.`}
      </p>
      {pose ? (
        <Composeur

          modes={MODES_COMMUN}
          mode={mode}
          choisir={setMode}
          cases={CASES_COMMUN[mode]}
          socle={mode === "remontee"}
          envoyer={(b) => ecrire({ sorte: mode, ...b })}
          icone={{ libelle: "Copier la mise en commun", nom: "Page", faire: () => void copier(texteJournal(etat, client.id)) }}
        />
      ) : (
        <p className="dal-ini-aide">{SANS_TABLE}</p>
      )}
      {rubriques.map((r) =>
        r.lignes.length ? (
          <section key={r.cle} className="dal-ini-mois" aria-label={`${r.titre}, ${r.lignes.length}`}>
            <h3 className="dal-ini-mois-titre">{r.titre}</h3>
            {r.lignes.map((l: any) =>
              edite === l.id ? (
                <Composeur
                  key={l.id}
                  modes={[{ ...MODES_COMMUN.find((x) => x.cle === r.cle)!, aide: "Compléter la ligne", envoi: "Enregistrer" }]}
                  mode={r.cle}
                  cases={CASES_COMMUN[r.cle]}
                  socle={r.cle === "remontee"}
                  depart={{ texte: l.texte, montre_a: "", reste: l.reste, socle: l.socle }}
                  envoyer={async (b) => {
                    const ok = await ecrire({ sorte: r.cle, le: l.le, ...b }, l.id);
                    if (ok) setEdite(null);
                    return ok;
                  }}
                  annuler={() => setEdite(null)}
                />
              ) : (
                <CarteLigne
                  key={l.id}
                  l={l}
                  pastille={r.cle === "remontee" ? (l.socle ? DIT_SOCLE[l.socle] : "À trancher") : "A mal marché"}
                  icone={r.cle === "remontee" ? "Brick" : "Alert"}
                  details={l.reste ? [r.cle === "remontee" ? l.reste : `La prochaine fois : ${l.reste}`] : []}
                  completer={() => setEdite(l.id)}
                  retirer={() => retirer(l)}
                />
              ),
            )}
          </section>
        ) : null,
      )}
    </div>
  );
}
