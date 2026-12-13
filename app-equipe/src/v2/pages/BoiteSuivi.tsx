/* ══════════════════════════════════════════════════════════════════════
   L'onglet « Activité » de la fiche client sur « À payer » de FILED
   (06/12/2026).

   Règle de Teo (05/12) : une page de l'app recopie une page qui existe
   déjà dans le dashboard Espace 2. Le 06/12, il a demandé de changer cet
   onglet (« Ajouter au suivi », « Historique » et « Échanges » en cartes)
   d'après « Opportunités » ou « À payer », au choix. C'est « À payer »
   (components/espace2/filed/BoiteAPayer.tsx, origin/main de pegase-site),
   l'Inbox de Linear : un suivi se lit comme une boîte, une liste à gauche
   et l'élément ouvert à droite avec son fil d'activité.

   Recopiés : le DOM et les classes du gabarit (../lin/lin.css, intact) et
   ./boite-a-payer.css tel quel ; la tête de liste (titre, ···, « à
   traiter », Filtrer avec sa recherche, et « + ») ; les lignes (icône à
   gauche, deux lignes, état et date à droite, le point bleu des « à
   traiter »), le surlignage qui glisse, l'étoile qui épingle ; la page
   d'un ticket (tête, titre, une phrase, les icônes, les éléments liés,
   Activité ; à droite Propriétés, Étiquettes et la prochaine étape) ;
   l'Inbox vide et ses compteurs ; ↑/↓ et Échap ; la fenêtre « Noter un
   paiement », devenue « Ajouter au suivi ».

   Seules les données changent :
     · les lignes : la prochaine action de la fiche (à traiter quand elle
       est en retard ou due dans les 7 jours), chaque entrée du suivi, de
       la plus récente à la plus ancienne, puis les notes du tableau des
       associés ;
     · l'Inbox vide : les compteurs par type d'entrée (ils filtrent la
       liste) et la phrase des six semaines, qui remplace la carte
       « Échanges » ;
     · les gestes restent ceux de l'app : ajouterSuivi,
       terminerProchaineAction, supprimerSuivi (avec sa confirmation).
   L'entrée choisie vit dans l'état de la page, pas dans l'adresse : la
   route de la fiche ne garde que ses propres clés. Rien n'est inventé :
   un champ sans donnée reste vide.
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightLeft, Bell, Bot, Check, ChevronDown, ChevronUp, ClipboardCheck, Copy, ListFilter, NotebookPen, NotebookText, Phone, Plus, Star, Trash2, User } from "lucide-react";
import { Button, Dialog, Heading, Modal, ModalOverlay } from "react-aria-components";
import { Menu, MenuActions, MenuOptions, Surlignage, useEpingles, type Option } from "../lin/Lin";
import { IconeBoiteX, IconeCalendrier, IconeDocument, IconeGroupe, IconeNonLus, IconeSante, IconeStatutProjet, type Sante } from "../lin/icones";
import "./boite-a-payer.css";
import "./boite-suivi.css";
import { useDepot } from "../../donnees/depot.js";
import { copier, tenter, useInterface } from "../../coquille/Communs.jsx";
import { ajouterJours, aujourdHui, champHeure, debutSemaine, ecart, ecartJours, heure, instant, versDate } from "../../lib/dates.js";
import { ORDRE_STATUTS, STATUTS, TYPES_SUIVI } from "../../lib/libelles.js";

type TypeSuivi = "note" | "appel" | "action" | "statut";
/* le type d'une ligne : ceux du suivi, plus les notes de la fiche */
type Sorte = TypeSuivi | "notes";
type Ligne = {
  id: string;
  /* « action » : la prochaine action de la fiche ; « entree » : une entrée du suivi ; « notes » : les notes de la fiche */
  genre: "action" | "entree" | "notes";
  sorte: Sorte;
  ref: string;
  nom: string;
  l2: string;
  /* l'instant (ou le jour) montré à droite et sous la tête */
  date: string | null;
  aTraiter: boolean;
  entree?: any;
};

const SORTES: Sorte[] = ["note", "appel", "action", "statut", "notes"];
const PLURIELS: Record<Sorte, string> = { note: "Notes", appel: "Appels", action: "Actions", statut: "Statuts", notes: "Notes du tableau" };
const NOMS: Record<Sorte, string> = { note: "Note", appel: "Appel", action: "Prochaine action", statut: "Statut", notes: "Notes du tableau des associés" };
const INVITES: Record<TypeSuivi, string> = {
  note: "Ce qui a été dit, vu ou décidé",
  appel: "Le résumé de l'appel",
  action: "Ce qui reste à faire pour ce client",
  statut: "La raison du changement (facultatif)",
};
const SEMAINES = 6;

const sansAccents = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const premiereLigne = (t: string | null | undefined) =>
  (t || "")
    .split("\n")
    .map((s) => s.trim())
    .find(Boolean) || "";
/* « 18 nov. », l'année seulement quand elle n'est pas la nôtre (comme la date d'échéance d'« À payer ») */
const dateCourte = (v: string | null | undefined) => {
  if (!v) return "—";
  const d = versDate(v);
  const t = d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  return d.getFullYear() === new Date().getFullYear() ? t : `${t} ${d.getFullYear()}`;
};
const quand = (v: string) => `${dateCourte(v)}, ${heure(v)}`;
/* « en retard de 3 j », « dans 5 j », « aujourd'hui » */
const delai = (jour: string | null | undefined) => {
  if (!jour) return "sans échéance";
  const n = ecartJours(jour);
  if (n < 0) return `en retard de ${-n} j`;
  if (n === 0) return "aujourd'hui";
  return `dans ${n} j`;
};
const libelleStatut = (s: any) => `${(STATUTS as any)[s.ancien_statut] || "—"} → ${(STATUTS as any)[s.nouveau_statut] || s.nouveau_statut || "—"}`;

/* classe « lin-ic » (espace2) dans la ligne et les éléments liés : sa couleur vient du gabarit, pas d'ici */
function IconeSorte({ sorte, classe }: { sorte: Sorte; classe?: string }) {
  const p = { width: 16, height: 16, strokeWidth: 1.75, className: classe, "aria-hidden": true as const };
  if (sorte === "appel") return <Phone {...p} />;
  if (sorte === "action") return <ClipboardCheck {...p} />;
  if (sorte === "statut") return <ArrowRightLeft {...p} />;
  if (sorte === "notes") return <NotebookText {...p} />;
  return <NotebookPen {...p} />;
}

export function BoiteSuivi({ client, suivi }: { client: any; suivi: any[] }) {
  const depot: any = useDepot();
  const ui: any = useInterface();
  const [id, setId] = useState<string | null>(null);
  const [filtre, setFiltre] = useState<Sorte | null>(null);
  const [traiter, setTraiter] = useState(false);
  const [recherche, setRecherche] = useState("");
  /* la fenêtre « Ajouter au suivi », ouverte sur un type */
  const [fenetre, setFenetre] = useState<TypeSuivi | null>(null);
  const [epingles, basculerEpingle] = useEpingles(`suivi:${client.id}`);
  const listeRef = useRef<HTMLUListElement>(null);
  const activiteRef = useRef<HTMLDivElement>(null);

  const actionLe: string | null = client.prochaine_action_le || null;
  const enRetard = !!actionLe && actionLe < aujourdHui();

  /* les lignes de la boîte : la prochaine action, le suivi du plus récent au plus ancien, les notes de la fiche */
  const lignes = useMemo(() => {
    const l: Ligne[] = [];
    if (client.prochaine_action) {
      l.push({
        id: "action",
        genre: "action",
        sorte: "action",
        ref: "Prochaine action",
        nom: client.prochaine_action,
        l2: actionLe ? `échéance ${dateCourte(actionLe)}, ${delai(actionLe)}` : "sans échéance",
        date: actionLe,
        aTraiter: !!actionLe && ecartJours(actionLe) <= 7,
      });
    }
    for (const s of suivi) {
      const sorte = ((TYPES_SUIVI as any)[s.type] ? s.type : "note") as TypeSuivi;
      const texte = premiereLigne(s.contenu);
      l.push({
        id: s.id,
        genre: "entree",
        sorte,
        ref: sorte === "action" ? (s.fait_le ? "Action faite" : "Action") : (TYPES_SUIVI as any)[sorte].nom,
        nom: s.auteur || (s.source === "claude" ? "via Claude" : ""),
        l2: [sorte === "statut" ? libelleStatut(s) : "", texte].filter(Boolean).join(" · ") || "sans texte",
        date: s.date_le,
        aTraiter: false,
        entree: s,
      });
    }
    if (client.notes) {
      l.push({ id: "notes", genre: "notes", sorte: "notes", ref: "Notes", nom: "tableau des associés", l2: premiereLigne(client.notes), date: null, aTraiter: false });
    }
    return l;
  }, [client.prochaine_action, client.notes, actionLe, suivi]);

  const q = sansAccents(recherche.trim());
  const correspond = (l: Ligne) => !q || [l.ref, l.nom, l.entree?.contenu, l.genre === "notes" ? client.notes : null].some((x) => x && sansAccents(String(x)).includes(q));
  const visibles = useMemo(() => {
    const f = lignes.filter((l) => (!filtre || l.sorte === filtre) && (!traiter || l.aTraiter) && correspond(l));
    return [...f.filter((l) => epingles.has(l.id)), ...f.filter((l) => !epingles.has(l.id))];
    // eslint-disable-next-line react-hooks/exhaustive-deps -- correspond ne dépend que de q et des notes
  }, [lignes, filtre, traiter, q, epingles, client.notes]);
  const choisie = id ? (lignes.find((l) => l.id === id) ?? null) : null;
  const rang = choisie ? visibles.findIndex((l) => l.id === choisie.id) : -1;
  const compte = (s: Sorte) => lignes.filter((l) => l.sorte === s).length;
  const nbATraiter = lignes.filter((l) => l.aTraiter).length;

  /* ↑/↓ changent d'entrée, Échap referme (hors d'un champ, d'un menu ou de la fenêtre) */
  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (fenetre || e.metaKey || e.ctrlKey || e.altKey) return;
      const cible = e.target as HTMLElement | null;
      if (cible?.closest?.("input, textarea, select, [contenteditable='true'], [role='menu'], [role='listbox'], [role='dialog']")) return;
      if (e.key === "Escape") {
        if (id) setId(null);
        return;
      }
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || !visibles.length) return;
      e.preventDefault();
      const i = visibles.findIndex((l) => l.id === id);
      const j = i < 0 ? 0 : e.key === "ArrowDown" ? Math.min(i + 1, visibles.length - 1) : Math.max(i - 1, 0);
      setId(visibles[j].id);
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, [visibles, id, fenetre]);
  useEffect(() => {
    listeRef.current?.querySelector<HTMLElement>(".lin-boite-ligne[data-actif]")?.scrollIntoView({ block: "nearest" });
  }, [id]);

  const faireAction = async () => {
    const fait = await tenter(() => depot.terminerProchaineAction(client.id), "Action faite, ajoutée à l'historique");
    if (fait) setId(null);
  };
  const supprimer = (s: any) =>
    ui.confirmer({
      titre: "Supprimer cette entrée ?",
      texte: `${(TYPES_SUIVI as any)[s.type]?.nom ?? "Entrée"} du ${dateCourte(s.date_le)} : elle est retirée de l'historique et gardée en corbeille dans la base.`,
      faire: async () => {
        await depot.supprimerSuivi(s.id);
        setId((avant) => (avant === s.id ? null : avant));
      },
      fait: "Entrée mise à la corbeille",
    });

  /* les filtres par type, dans Filtrer, dans le ··· de la liste et sur la pilule du type */
  const basculerFiltre = (s: Sorte) => setFiltre((f) => (f === s ? null : s));
  const optionsType: Option[] = SORTES.filter((s) => compte(s) || filtre === s).map((s) => ({
    cle: s,
    libelle: `Entrées : ${PLURIELS[s].toLowerCase()}`,
    meta: String(compte(s)),
    icone: <IconeSorte sorte={s} />,
    coche: filtre === s,
    action: () => basculerFiltre(s),
  }));
  const optionsListe: Option[] = [
    { cle: "ajouter", libelle: "Ajouter au suivi…", icone: <Plus width={16} height={16} />, action: () => setFenetre("note") },
    ...(client.prochaine_action ? [{ cle: "action", libelle: "Ouvrir la prochaine action", meta: delai(actionLe), icone: <ClipboardCheck width={16} height={16} />, action: () => setId("action") }] : []),
    ...(filtre || traiter || recherche
      ? [
          {
            cle: "effacer",
            libelle: "Effacer les filtres",
            icone: <ListFilter width={16} height={16} />,
            action: () => {
              setFiltre(null);
              setTraiter(false);
              setRecherche("");
            },
          },
        ]
      : []),
  ];

  /* ——— la colonne de liste ——— */
  const liste = (
    <section className="lin-boite-liste" aria-label="Entrées du suivi">
      <header className="lin-tete">
        <span className="lin-tete-titre">Activité</span>
        <MenuActions rond aGauche titre="Actions de la liste" options={optionsListe} />
        <div className="lin-tete-ronds">
          <button type="button" className="lin-rond" aria-pressed={traiter} aria-label="Seulement ce qui est à traiter" title="Seulement ce qui est à traiter" onClick={() => setTraiter((v) => !v)}>
            <IconeNonLus />
          </button>
          <Menu
            largeur={300}
            bouton={(ouvert, basculerMenu) => (
              <button type="button" className="lin-rond" aria-label="Filtrer" title="Filtrer" aria-expanded={ouvert} data-actif={recherche || filtre ? "" : undefined} onClick={basculerMenu}>
                <ListFilter width={14} height={14} aria-hidden="true" />
              </button>
            )}
          >
            {(fermer) => (
              <div className="apayer-menu">
                <input
                  className="lin-menu-champ"
                  autoFocus
                  placeholder="Rechercher dans le suivi…"
                  aria-label="Rechercher une entrée"
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && fermer()}
                />
                <div role="group" aria-label="Type">
                  <p className="apayer-menu-titre">Type</p>
                  {SORTES.filter((s) => compte(s)).map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="lin-menu-option"
                      aria-pressed={filtre === s}
                      onClick={() => {
                        fermer();
                        basculerFiltre(s);
                      }}
                    >
                      <IconeSorte sorte={s} />
                      <span>{PLURIELS[s]}</span>
                      <span className="lin-meta">{compte(s)}</span>
                      {filtre === s ? <Check className="lin-option-coche" aria-label="filtre posé" /> : null}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </Menu>
          <button type="button" className="lin-rond" aria-label="Ajouter au suivi" title="Ajouter au suivi" onClick={() => setFenetre("note")}>
            <Plus width={14} height={14} aria-hidden="true" />
          </button>
        </div>
      </header>
      {filtre || traiter || recherche ? (
        <div className="lin-outils apayer-outils">
          {recherche ? (
            <button type="button" className="v2-btn v2-btn--petit lin-filtre-actif" data-actif="" title="Effacer la recherche" onClick={() => setRecherche("")}>
              « {recherche} » ✕
            </button>
          ) : null}
          {traiter ? (
            <button type="button" className="v2-btn v2-btn--petit lin-filtre-actif" data-actif="" title="Retirer ce filtre" onClick={() => setTraiter(false)}>
              <IconeNonLus />À traiter ✕
            </button>
          ) : null}
          {filtre ? (
            <button type="button" className="v2-btn v2-btn--petit lin-filtre-actif" data-actif="" title="Retirer ce filtre" onClick={() => setFiltre(null)}>
              <IconeSorte sorte={filtre} />
              {PLURIELS[filtre]} ✕
            </button>
          ) : null}
        </div>
      ) : null}
      {!lignes.length ? (
        <p className="lin-vide">Aucune entrée de suivi pour l&apos;instant. Elles arrivent ici quand on note un échange, un appel, une prochaine action ou un changement de statut.</p>
      ) : !visibles.length ? (
        <div className="lin-vide">
          <p style={{ margin: "0 0 12px" }}>{traiter && !filtre && !q ? "Rien à traiter : pas de prochaine action en retard ni due cette semaine." : "Aucune entrée ne correspond."}</p>
          <button
            type="button"
            className="v2-btn v2-btn--petit"
            onClick={() => {
              setFiltre(null);
              setTraiter(false);
              setRecherche("");
            }}
          >
            Effacer les filtres
          </button>
        </div>
      ) : (
        <ul className="lin-boite-lignes" ref={listeRef}>
          {visibles.map((l) => {
            const sante: Sante = !actionLe ? "neutre" : enRetard ? "hors" : l.aTraiter ? "risque" : "bien";
            return (
              <li key={l.id}>
                <button
                  type="button"
                  className="lin-boite-ligne"
                  data-actif={l.id === id ? "" : undefined}
                  data-non-lu={l.aTraiter ? "" : undefined}
                  aria-current={l.id === id ? "true" : undefined}
                  onClick={() => setId(l.id)}
                >
                  <span className="lin-boite-sante" aria-hidden="true">
                    {l.genre === "action" ? <IconeSante etat={sante} /> : <IconeSorte sorte={l.sorte} classe="lin-ic" />}
                  </span>
                  <span className="lin-boite-texte">
                    <span className="lin-boite-l1">
                      {l.aTraiter ? <span className="lin-boite-point" aria-label="à traiter" /> : null}
                      <b>{l.ref}</b>
                      {l.nom ? <span>{l.nom}</span> : null}
                    </span>
                    <span className="lin-boite-l2">{l.l2}</span>
                  </span>
                  <span className="lin-boite-droite">
                    {l.genre === "action" ? (
                      <IconeStatutProjet etat="en-cours" titre="À faire" />
                    ) : l.entree?.type === "action" ? (
                      <IconeStatutProjet etat={l.entree.fait_le ? "fait" : "en-cours"} titre={l.entree.fait_le ? "Faite" : "À faire"} />
                    ) : l.date ? (
                      <span className="lin-boite-heure">{heure(l.date)}</span>
                    ) : null}
                    <span className="lin-boite-heure">{dateCourte(l.date)}</span>
                  </span>
                </button>
              </li>
            );
          })}
          <Surlignage />
        </ul>
      )}
    </section>
  );

  /* ——— rien de choisi : l'Inbox vide, avec les compteurs par type et la phrase des six semaines ——— */
  const lundi = debutSemaine(new Date());
  const depuis = ajouterJours(lundi, -(SEMAINES - 1) * 7);
  const surSixSemaines = suivi.filter((s) => new Date(s.date_le) >= depuis).length;
  const cetteSemaine = suivi.filter((s) => new Date(s.date_le) >= lundi).length;
  const dernier = suivi[0];
  const vide = (
    <section className="lin-boite-detail" aria-label="Aucune entrée choisie">
      {/* la tête reste là, vide, pour que sa ligne traverse toute la largeur (comme l'Inbox de Linear) */}
      <header className="lin-tete" />
      <div className="lin-boite-vide apayer-vide">
        <NotebookPen strokeWidth={1.2} aria-hidden="true" />
        <p className="apayer-vide-titre">{nbATraiter ? `${pluriel(nbATraiter, "action")} à traiter` : suivi.length ? `${pluriel(suivi.length, "entrée")} de suivi` : "Aucune entrée de suivi"}</p>
        <p className="apayer-vide-sous">
          Le suivi du client, du plus récent au plus ancien : notes, appels, prochaines actions et changements de statut.
          {dernier ? (
            <>
              {" "}
              Dernier échange :{" "}
              <strong>
                {((TYPES_SUIVI as any)[dernier.type]?.nom || "note").toLowerCase()}, {ecart(dernier.date_le).toLowerCase()}
              </strong>
              .
            </>
          ) : null}
        </p>
        {lignes.length ? (
          <ul className="apayer-compteurs" aria-label="Filtrer par type">
            {SORTES.filter((s) => compte(s)).map((s) => (
              <li key={s}>
                <button type="button" className="v2-btn v2-btn--petit" data-actif={filtre === s ? "" : undefined} aria-pressed={filtre === s} onClick={() => basculerFiltre(s)}>
                  <IconeSorte sorte={s} />
                  {PLURIELS[s]}
                  <span className="lin-meta">{compte(s)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="apayer-vide-sous">
          Sur {SEMAINES} semaines : <strong>{pluriel(surSixSemaines, "entrée")}</strong>
          {cetteSemaine ? `, dont ${cetteSemaine} cette semaine` : ""}.
        </p>
        {client.prochaine_action ? (
          enRetard ? (
            <p className="apayer-vide-sous">
              <strong className="apayer-alerte">Prochaine action {delai(actionLe)}.</strong> {client.prochaine_action}
            </p>
          ) : null
        ) : (
          <p className="apayer-vide-sous">Aucune prochaine action notée.</p>
        )}
        <button type="button" className="v2-btn v2-btn--petit v2-btn--primaire" onClick={() => setFenetre("note")}>
          <Plus aria-hidden="true" />
          Ajouter au suivi
        </button>
        {visibles.length ? <p className="apayer-vide-sous">↑ ↓ pour parcourir les entrées, Échap pour refermer.</p> : null}
      </div>
    </section>
  );

  return (
    <div className="eq-boite-suivi">
      <h2 className="v2-sr">Activité</h2>
      <div className="lin-boite">
        {liste}
        {choisie ? detail(choisie) : vide}
      </div>
      {fenetre ? (
        <FenetreSuivi
          client={client}
          typeInitial={fenetre}
          fermer={() => setFenetre(null)}
          ajoute={(entree: any, type: TypeSuivi) => {
            setFenetre(null);
            setId(type === "action" ? "action" : (entree?.id ?? null));
          }}
        />
      ) : null}
    </div>
  );

  /* ——— l'entrée choisie : la page d'un ticket de Linear, comme la facture d'« À payer » ———
     le titre, une phrase (ou le texte de l'entrée), les gestes en icônes, les derniers échanges sous la
     prochaine action, puis le fil d'activité ; à droite, sans cadre, Propriétés, Étiquettes et le client
     avec sa prochaine étape. */
  function detail(l: Ligne) {
    const s = l.entree;
    const ouverte = l.genre === "action" || (s?.type === "action" && !s.fait_le && client.prochaine_action === s.contenu);
    const titre =
      l.genre === "action"
        ? client.prochaine_action
        : l.genre === "notes"
          ? "Notes du tableau des associés"
          : s.type === "statut"
            ? `Statut : ${libelleStatut(s)}`
            : `${(TYPES_SUIVI as any)[l.sorte]?.nom ?? "Note"} du ${dateCourte(s.date_le)}`;
    const texte: string = l.genre === "action" ? "" : l.genre === "notes" ? client.notes : s.contenu || "";
    const description =
      l.genre === "action"
        ? `À faire pour ce client, ${actionLe ? `échéance le ${dateCourte(actionLe)} (${delai(actionLe)})` : "sans échéance"}.`
        : texte || (s?.type === "statut" ? "Sans raison notée." : "Sans texte.");
    const aCopier = l.genre === "action" ? client.prochaine_action : texte || titre;
    /* sous la prochaine action, les derniers échanges, pour la reprendre en contexte (les « autres factures » d'« À payer ») */
    const liees = l.genre === "action" ? lignes.filter((x) => x.genre === "entree").slice(0, 3) : [];
    const notee = l.genre === "action" ? suivi.find((x) => x.type === "action" && !x.fait_le && x.contenu === client.prochaine_action) : null;

    /* le fil d'activité : qui a noté et quand, la saisie si elle est plus tardive, Claude, l'échéance, la date faite */
    type Entree = { cle: string; icone: React.ReactNode; texte: React.ReactNode };
    const fil: Entree[] = [];
    if (l.genre === "action") {
      if (notee)
        fil.push({
          cle: "notee",
          icone: <ClipboardCheck aria-hidden="true" />,
          texte: (
            <>
              <b>{notee.auteur || "Prochaine action"}</b> · notée · {quand(notee.date_le)}
            </>
          ),
        });
      fil.push({
        cle: "echeance",
        icone: <IconeCalendrier passe={enRetard} />,
        texte: actionLe ? (
          <>
            <b>Échéance</b> · {delai(actionLe)} · {dateCourte(actionLe)}
          </>
        ) : (
          <b>Sans échéance</b>
        ),
      });
    } else if (l.genre === "notes") {
      fil.push({
        cle: "notes",
        icone: <NotebookText aria-hidden="true" />,
        texte: (
          <>
            <b>Tableau des associés</b> · notes de la fiche
          </>
        ),
      });
      if (client.cree_le)
        fil.push({
          cle: "creee",
          icone: <IconeCalendrier />,
          texte: (
            <>
              <b>Fiche créée</b> · {dateCourte(client.cree_le)}
            </>
          ),
        });
    } else {
      fil.push({
        cle: "ecrite",
        icone: <IconeSorte sorte={l.sorte} />,
        texte: (
          <>
            <b>{s.auteur || (TYPES_SUIVI as any)[l.sorte]?.nom || "Entrée"}</b> · {s.type === "statut" ? "statut changé" : s.type === "appel" ? "appel noté" : s.type === "action" ? "action notée" : "note écrite"} · {quand(s.date_le)}
          </>
        ),
      });
      if (s.cree_le && Math.abs(new Date(s.cree_le).getTime() - new Date(s.date_le).getTime()) > 3600 * 1000)
        fil.push({
          cle: "saisie",
          icone: <IconeDocument />,
          texte: (
            <>
              <b>Saisie</b> · {quand(s.cree_le)}
            </>
          ),
        });
      if (s.source === "claude")
        fil.push({
          cle: "claude",
          icone: <Bot aria-hidden="true" />,
          texte: (
            <>
              <b>Via Claude</b>
            </>
          ),
        });
      if (s.type === "action" && s.echeance)
        fil.push({
          cle: "echeance",
          icone: <IconeCalendrier passe={!s.fait_le && s.echeance < aujourdHui()} />,
          texte: (
            <>
              <b>Échéance</b> · {s.fait_le ? dateCourte(s.echeance) : `${delai(s.echeance)} · ${dateCourte(s.echeance)}`}
            </>
          ),
        });
      if (s.fait_le)
        fil.push({
          cle: "faite",
          icone: <IconeStatutProjet etat="fait" />,
          texte: (
            <>
              <b>Faite</b> · {quand(s.fait_le)}
            </>
          ),
        });
    }

    const precedente = rang > 0 ? visibles[rang - 1] : null;
    const suivante = rang >= 0 && rang < visibles.length - 1 ? visibles[rang + 1] : null;
    const epinglee = epingles.has(l.id);
    /* le « ··· » de la tête : précédente, suivante, puis les gestes de l'entrée */
    const optionsTete: Option[] = [
      ...(precedente ? [{ cle: "precedente", libelle: "Entrée précédente", meta: `↑ · ${rang} / ${visibles.length}`, icone: <ChevronUp width={16} height={16} />, action: () => setId(precedente.id) }] : []),
      ...(suivante ? [{ cle: "suivante", libelle: "Entrée suivante", meta: `↓ · ${rang + 2} / ${visibles.length}`, icone: <ChevronDown width={16} height={16} />, action: () => setId(suivante.id) }] : []),
      ...(ouverte ? [{ cle: "faite", libelle: "Marquer comme faite", icone: <Check width={16} height={16} />, action: () => void faireAction() }] : []),
      { cle: "copier", libelle: "Copier le texte", icone: <Copy width={16} height={16} />, action: () => void copier(aCopier) },
      { cle: "ajouter", libelle: "Ajouter au suivi…", icone: <Plus width={16} height={16} />, action: () => setFenetre("note") },
      ...(l.genre === "entree" ? [{ cle: "supprimer", libelle: "Supprimer l'entrée…", icone: <Trash2 width={16} height={16} />, action: () => supprimer(s) }] : []),
    ];
    const optionsClient: Option[] = [
      { cle: "ajouter", libelle: "Ajouter au suivi…", icone: <Plus width={16} height={16} />, action: () => setFenetre("note") },
      { cle: "action", libelle: client.prochaine_action ? "Remplacer la prochaine action…" : "Noter la prochaine action…", icone: <ClipboardCheck width={16} height={16} />, action: () => setFenetre("action") },
      { cle: "statut", libelle: "Changer le statut…", meta: (STATUTS as any)[client.statut] || undefined, icone: <ArrowRightLeft width={16} height={16} />, action: () => setFenetre("statut") },
    ];
    const optionsEcheance: Option[] = [
      { cle: "traiter", libelle: "Seulement ce qui est à traiter", icone: <IconeNonLus />, coche: traiter, action: () => setTraiter((v) => !v) },
      ...(l.date ? [{ cle: "copier", libelle: "Copier la date", icone: <Copy width={16} height={16} />, action: () => void copier(dateCourte(l.date)) }] : []),
    ];

    return (
      <section className="lin-boite-detail" aria-label={titre}>
        {/* la tête de l'élément ouvert de l'Inbox de Linear : type, date, étoile, ···, puis cloche, bac-croix */}
        <header className="lin-tete">
          <span className="lin-tete-ref">{l.ref}</span>
          <span className="lin-tete-nom">{l.genre === "notes" ? "tableau des associés" : l.genre === "action" ? (actionLe ? `échéance ${dateCourte(actionLe)}` : "sans échéance") : quand(l.date as string)}</span>
          <button
            type="button"
            className="lin-rond"
            aria-pressed={epinglee}
            aria-label={epinglee ? "Désépingler" : "Épingler en haut de la liste"}
            title={epinglee ? "Désépingler" : "Épingler en haut de la liste"}
            onClick={() => basculerEpingle(l.id)}
          >
            <Star fill={epinglee ? "currentColor" : "none"} aria-hidden="true" />
          </button>
          <MenuActions rond aGauche titre="Actions" options={optionsTete} />
          <div className="lin-tete-ronds">
            <button type="button" className="lin-rond" aria-label="Voir l'activité" title="Voir l'activité" onClick={() => activiteRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              <Bell aria-hidden="true" />
            </button>
            <button type="button" className="lin-rond" aria-label="Fermer (Échap)" title="Fermer (Échap)" onClick={() => setId(null)}>
              <IconeBoiteX />
            </button>
          </div>
        </header>

        <div className="lin-ticket">
          <article className="lin-ticket-corps">
            <h2 className="lin-ticket-titre">{titre}</h2>
            <p className="lin-ticket-desc" data-vide={l.genre !== "action" && !texte ? "" : undefined}>
              {description}
            </p>
            <div className="lin-ticket-icones">
              {ouverte ? (
                <button type="button" className="lin-ticket-icone" aria-label="Marquer comme faite" title="Marquer comme faite" onClick={() => void faireAction()}>
                  <Check aria-hidden="true" />
                </button>
              ) : null}
              <button type="button" className="lin-ticket-icone" aria-label="Ajouter au suivi" title="Ajouter au suivi" onClick={() => setFenetre("note")}>
                <Plus aria-hidden="true" />
              </button>
              <button type="button" className="lin-ticket-icone" aria-label="Copier le texte" title="Copier le texte" onClick={() => void copier(aCopier)}>
                <Copy aria-hidden="true" />
              </button>
              {l.genre === "entree" ? (
                <button type="button" className="lin-ticket-icone" aria-label="Supprimer l'entrée" title="Supprimer l'entrée" onClick={() => supprimer(s)}>
                  <Trash2 aria-hidden="true" />
                </button>
              ) : null}
            </div>
            {liees.length ? (
              <ul className="lin-ticket-sous" aria-label="Derniers échanges">
                {liees.map((x) => (
                  <li key={x.id}>
                    <button type="button" className="lin-ticket-sous-ligne" onClick={() => setId(x.id)}>
                      <IconeSorte sorte={x.sorte} classe="lin-ic" />
                      <span className="lin-ticket-sous-ref">{x.ref}</span>
                      <span className="lin-ticket-sous-nom">{x.l2}</span>
                      <span className="lin-ticket-sous-meta">{dateCourte(x.date)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <hr className="lin-ticket-trait" />
            <div className="lin-ticket-activite-tete" ref={activiteRef}>
              <h3>Activité</h3>
            </div>
            <ul className="lin-ticket-fil">
              {fil.map((a) => (
                <li key={a.cle}>
                  {a.icone}
                  <span>{a.texte}</span>
                </li>
              ))}
            </ul>
          </article>

          <aside className="lin-ticket-cote" aria-label="Propriétés de l'entrée">
            <section className="lin-ticket-section">
              <h3>Propriétés</h3>
              <div className="lin-ticket-pilules">
                <MenuOptions
                  titre="Type…"
                  declencheur={
                    <>
                      <IconeSorte sorte={l.sorte} />
                      {l.genre === "entree" && s.type === "action" ? (s.fait_le ? "Action faite" : "Prochaine action") : NOMS[l.sorte]}
                    </>
                  }
                  options={optionsType}
                  largeur={300}
                />
                {l.genre === "notes" ? (
                  <span className="lin-ticket-pilule" data-vide="" title="Date">
                    <IconeCalendrier />
                    Sans date
                  </span>
                ) : (
                  <MenuOptions
                    titre={l.genre === "action" ? "Échéance…" : "Date…"}
                    teinte={l.genre === "action" && enRetard ? "rouge" : l.date ? undefined : "gris"}
                    declencheur={
                      <>
                        <IconeCalendrier passe={l.genre === "action" && enRetard} />
                        {l.genre === "action" ? (actionLe ? `${dateCourte(actionLe)}, ${delai(actionLe)}` : "Sans échéance") : quand(l.date as string)}
                      </>
                    }
                    options={optionsEcheance}
                  />
                )}
              </div>
            </section>
            <section className="lin-ticket-section">
              <h3>Étiquettes</h3>
              <div className="lin-ticket-pilules">
                {l.genre === "entree" ? (
                  <>
                    <span className="lin-ticket-pilule" data-vide={s.auteur ? undefined : ""} title="Auteur">
                      <User aria-hidden="true" />
                      {s.auteur || "Sans auteur"}
                    </span>
                    <span className="lin-ticket-pilule" title="D'où vient l'entrée">
                      {s.source === "claude" ? <Bot aria-hidden="true" /> : <IconeDocument />}
                      {s.source === "claude" ? "Via Claude" : "Saisie dans l'app"}
                    </span>
                  </>
                ) : l.genre === "action" ? (
                  <span className="lin-ticket-pilule" data-vide={notee?.auteur ? undefined : ""} title="Auteur">
                    <User aria-hidden="true" />
                    {notee?.auteur || "Sans auteur"}
                  </span>
                ) : (
                  <span className="lin-ticket-pilule" title="D'où viennent les notes">
                    <IconeDocument />
                    Tableau des associés
                  </span>
                )}
              </div>
            </section>
            <section className="lin-ticket-section">
              <h3>Client</h3>
              <div className="lin-ticket-pilules">
                <MenuOptions
                  titre="Le suivi du client…"
                  declencheur={
                    <>
                      <IconeGroupe />
                      {client.nom}
                    </>
                  }
                  options={optionsClient}
                  largeur={300}
                />
                {ouverte ? (
                  <button type="button" className="lin-ticket-pilule lin-ticket-sous-pilule" title="Marquer comme faite" onClick={() => void faireAction()}>
                    <Check aria-hidden="true" />
                    Faire l&apos;action, puis la cocher
                  </button>
                ) : client.prochaine_action ? (
                  <button type="button" className="lin-ticket-pilule lin-ticket-sous-pilule" data-teinte={enRetard ? "rouge" : undefined} title={client.prochaine_action} onClick={() => setId("action")}>
                    <IconeStatutProjet etat="en-cours" />
                    Prochaine action, {delai(actionLe)}
                  </button>
                ) : (
                  <button type="button" className="lin-ticket-pilule lin-ticket-sous-pilule" title="Noter la prochaine action" onClick={() => setFenetre("action")}>
                    <Plus aria-hidden="true" />
                    Noter la prochaine action
                  </button>
                )}
              </div>
            </section>
          </aside>
        </div>
      </section>
    );
  }
}

/* ——— la fenêtre « Ajouter au suivi » : la fenêtre « Noter un paiement » d'« À payer », mêmes balises ——— */
function FenetreSuivi({ client, typeInitial, fermer, ajoute }: { client: any; typeInitial: TypeSuivi; fermer: () => void; ajoute: (entree: any, type: TypeSuivi) => void }) {
  const depot: any = useDepot();
  const [type, setType] = useState<TypeSuivi>(typeInitial);
  const [contenu, setContenu] = useState("");
  const [jour, setJour] = useState(aujourdHui());
  const [heureSaisie, setHeureSaisie] = useState(champHeure(new Date()));
  const [echeanceLe, setEcheanceLe] = useState("");
  const [statut, setStatut] = useState<string>(client.statut);
  const [envoi, setEnvoi] = useState(false);
  const complet = (type === "statut" ? statut !== client.statut : contenu.trim() !== "") && !!jour;

  async function soumettre() {
    if (!complet || envoi) return;
    setEnvoi(true);
    const entree = await tenter(
      () =>
        depot.ajouterSuivi(client.id, {
          type,
          contenu: contenu.trim() || null,
          date_le: instant(jour, heureSaisie),
          echeance: echeanceLe || null,
          nouveau_statut: statut,
        }),
      "Ajouté au suivi",
    );
    setEnvoi(false);
    if (entree) ajoute(entree, type);
  }

  return (
    <ModalOverlay isOpen onOpenChange={(o) => !o && !envoi && fermer()} isDismissable={!envoi} className="v2-jetons v2-voile">
      <Modal className="v2-modale">
        <Dialog className="v2-modale-dialogue">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void soumettre();
            }}
          >
            <div className="v2-modale-corps">
              <Heading slot="title">Ajouter au suivi</Heading>
              <p>
                {client.nom}. L&apos;entrée s&apos;ajoute à l&apos;historique de la fiche
                {type === "action" ? " et devient sa prochaine action" : type === "statut" ? " et change son statut" : ""}.
              </p>
              <div className="v2-grille-champs">
                <label className="v2-libelle">
                  Type
                  <span className="v2-champ">
                    <select value={type} onChange={(e) => setType(e.target.value as TypeSuivi)}>
                      {Object.entries(TYPES_SUIVI).map(([cle, t]: [string, any]) => (
                        <option key={cle} value={cle}>
                          {t.nom}
                        </option>
                      ))}
                    </select>
                    <ChevronDown width={16} height={16} aria-hidden="true" style={{ pointerEvents: "none" }} />
                  </span>
                </label>
                {type === "statut" ? (
                  <label className="v2-libelle">
                    Nouveau statut
                    <span className="v2-champ">
                      <select value={statut} onChange={(e) => setStatut(e.target.value)}>
                        {(ORDRE_STATUTS as string[]).map((st) => (
                          <option key={st} value={st}>
                            {(STATUTS as any)[st]}
                          </option>
                        ))}
                      </select>
                      <ChevronDown width={16} height={16} aria-hidden="true" style={{ pointerEvents: "none" }} />
                    </span>
                  </label>
                ) : type === "action" ? (
                  <label className="v2-libelle">
                    Échéance (facultatif)
                    <span className="v2-champ">
                      <input type="date" value={echeanceLe} onChange={(e) => setEcheanceLe(e.target.value)} />
                    </span>
                  </label>
                ) : null}
                <label className="v2-libelle eq-boite-suivi-pleine">
                  Texte
                  <span className="v2-champ eq-boite-suivi-texte">
                    <textarea
                      autoFocus
                      value={contenu}
                      onChange={(e) => setContenu(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                          e.preventDefault();
                          void soumettre();
                        }
                      }}
                      placeholder={INVITES[type]}
                    />
                  </span>
                </label>
                <label className="v2-libelle">
                  Date
                  <span className="v2-champ">
                    <input type="date" required value={jour} onChange={(e) => setJour(e.target.value)} />
                  </span>
                </label>
                <label className="v2-libelle">
                  Heure
                  <span className="v2-champ">
                    <input type="time" value={heureSaisie} onChange={(e) => setHeureSaisie(e.target.value)} />
                  </span>
                </label>
              </div>
              <p className="v2-aide" style={{ margin: 0 }}>
                L&apos;entrée est signée du compte connecté. Elle se retire ensuite depuis sa page, avec une confirmation. ⌘ Entrée pour l&apos;ajouter.
              </p>
            </div>
            <div className="v2-modale-pied">
              <Button className="v2-btn v2-btn--petit" slot="close" isDisabled={envoi}>
                Annuler
              </Button>
              <button type="submit" className="v2-btn v2-btn--petit v2-btn--primaire" disabled={!complet || envoi}>
                {envoi ? "Enregistrement…" : "Ajouter au suivi"}
              </button>
            </div>
          </form>
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}
