/* ═════════════════════════════════════════════════════════════════════
   Le registre du socle (lot 3 du 06/12/2026, méthode terrain, points 13, 52, 53, 54, 55 et 59), et la revue du lundi.

   Le dessin est celui de FILED « Contrôles et fraude » (components/espace2/filed/ReglesControles.tsx, branche principale
   de pegase-site) : la liste des workflows de Plain (../lin/ListeRegles.tsx) et la carte au milieu (../lin/CarteCentrale.tsx).
   Mêmes balises, mêmes classes ; seules les données et les liens changent :
     · un contrôle → une demande revenue du terrain : son nom, bricolage ou brique (la colonne du déclencheur), les
       clients chez qui on l'a vue (la colonne « créée par », leur nombre dans la pastille), qui l'a tranchée et quand
       (« modifiée par »), la dernière fois qu'on l'a vue (le dernier déclenchement) ;
     · les gravités → les onglets : la revue du lundi, à trancher, entrent au socle, attendent un deuxième client,
       restent chez le client, tous ; le menu des filtres : la sorte, « avec les modèles », le terrain ;
     · la carte du contrôle → la carte de la demande : la feuille à gauche, la fiche (sorte, décision, avec les modèles,
       posée sans Yacer, refusée par le terrain, qui l'installe), « Trancher » à la place de « Lever un point », la liste
       « En ce moment » devient « Vue chez » ; les boutons du haut tranchent.
   La revue du lundi (#/socle?vue=revue) ajoute les remontées du terrain qu'aucune ligne ne rattache encore (lot 2,
   src/lib/socle-remontees.js) : leur carte crée la ligne du registre ou la rattache à une ligne existante.
   Les badges sont gris ; ./eq-socle.css ne porte que ce que la carte de FILED n'avait pas (les listes et les champs).

   Le calcul est dans src/lib/socle.js. Tout s'écrit dans equipe_socle (base/033_socle.sql) : sans la table, le registre
   se lit (vide) et rien ne s'y écrit. Chaque décision porte le nom de qui l'a tranchée et sa date (point 54).
   ═════════════════════════════════════════════════════════════════════ */

import { useMemo, useState } from "react";
import { Check, ExternalLink, Layers, ListFilter, Plus, RotateCcw, Users } from "lucide-react";
import Link, { naviguer } from "../lien";
import { Badge } from "../espace2/ui";
import { CarteCentrale, Feuille } from "../lin/CarteCentrale";
import { BoutonPlain, OptionPlain } from "../lin/ListeFils";
import { BoutonPrimaire, ListeRegles, trierRegles, type Qui, type Regle, type TriRegles } from "../lin/ListeRegles";
import "./eq-socle.css";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { dire } from "../../coquille/Communs.jsx";
import { cleJour } from "../../lib/dates.js";
import { DIT_SOCLE } from "../../lib/journal-audit.js";
import { SORTES_REPONSE } from "../../lib/reponses.js";
import {
  CLE_SOCLE,
  DEUX_CLIENTS,
  DIT_DECISION,
  DIT_MODELES,
  DIT_SORTE,
  MODELES,
  SORTES,
  brouillonDepuisRemontee,
  champsBrique,
  compteRegistre,
  jjmm,
  registre as registreDe,
  reponsesRetenues,
  revueDuLundi,
  semaineDe,
  soclePose,
} from "../../lib/socle.js";

const CHEMIN = "/socle";
const GRIS = "var(--ef-muted-foreground)";
const NOUVELLE = "nouvelle";
const sansAccents = (x: string) => x.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const pluriel = (n: number, un: string, plusieurs: string) => `${n} ${n > 1 ? plusieurs : un}`;
const quiDe = (nom: string | null | undefined, le?: string | null): Qui | null => (nom ? { nom, lettre: nom.slice(0, 1), couleur: GRIS, quand: le ? jjmm(le) : null, iso: le || null } : null);

type Onglet = "revue" | "a_trancher" | "entre" | "attend" | "reste" | "tous";
const ONGLETS: { cle: Onglet; libelle: string }[] = [
  { cle: "revue", libelle: "Revue du lundi" },
  { cle: "a_trancher", libelle: "À trancher" },
  { cle: "entre", libelle: "Entrent au socle" },
  { cle: "attend", libelle: "Attendent un 2e client" },
  { cle: "reste", libelle: "Restent chez le client" },
  { cle: "tous", libelle: "Tous" },
];
type Filtres = { sorte: string | null; modeles: string | null; terrain: string | null };

/** L'adresse d'un onglet et d'une ligne ouverte : #/socle, #/socle?vue=revue, #/socle?onglet=entre&id=… */
function lien(onglet: Onglet, id: string | null = null) {
  const p = new URLSearchParams();
  if (onglet === "revue") p.set("vue", "revue");
  else if (onglet !== "tous") p.set("onglet", onglet);
  if (id) p.set("id", id);
  const qs = p.toString();
  return qs ? `${CHEMIN}?${qs}` : CHEMIN;
}

export default function RegistreSocle({ vue, onglet: ongletRoute, id }: { vue?: string | null; onglet?: string | null; id?: string | null }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const membre: string = etat.membre?.nom || "";
  const pose = soclePose(etat);
  const [recherche, setRecherche] = useState("");
  const [filtres, setFiltres] = useState<Filtres>({ sorte: null, modeles: null, terrain: null });
  const [tri, setTri] = useState<TriRegles>({ cle: "ordre", sens: "asc" });

  const lignes: any[] = useMemo(() => registreDe(etat), [etat]);
  const revue: any = useMemo(() => revueDuLundi(etat), [etat]);
  const compte = compteRegistre(lignes);
  const noms = useMemo(() => new Map<string, string>((etat.clients || []).map((c: any) => [c.id, c.nom])), [etat.clients]);
  const onglet: Onglet = vue === "revue" ? "revue" : (ONGLETS.find((o) => o.cle === ongletRoute)?.cle ?? "tous");
  const aller = (href: string) => naviguer(href);
  const lienId = (x: string | null) => lien(onglet, x);

  /* ——— écrire dans le registre : la vérification de src/lib/socle.js, puis la table du lot ——— */
  const ecrire = async (idLigne: string | null, brut: any, message: string): Promise<any> => {
    if (!pose) {
      dire("Le registre n'est pas encore posé : la table equipe_socle attend la migration 033.", { erreur: true });
      return null;
    }
    const actuelle = idLigne ? (etat.socle || []).find((x: any) => x.id === idLigne) : null;
    const r: any = champsBrique(brut, { actuelle, par: membre, aujourdhui: cleJour(new Date()) });
    if (r.refus) {
      dire(r.refus, { erreur: true });
      return null;
    }
    try {
      const ligne = idLigne ? await depot.modifierDansLot(CLE_SOCLE, idLigne, r.champs) : await depot.creerDansLot(CLE_SOCLE, r.champs);
      dire(message);
      return ligne;
    } catch (e: any) {
      dire(`Le registre n'a pas pu être enregistré : ${e?.message || "la base n'a pas répondu"}`, { erreur: true });
      return null;
    }
  };

  /* ——— les lignes de l'onglet ——— */
  const q = sansAccents(recherche.trim());
  const garder = (l: any) =>
    (!filtres.sorte || l.sorte === filtres.sorte) &&
    (!filtres.modeles || (filtres.modeles === "aucun" ? !l.modeles : l.modeles === filtres.modeles)) &&
    (!filtres.terrain || (filtres.terrain === "refusee" ? l.refusee_terrain : l.sans_yacer === true)) &&
    (!q || sansAccents(`${l.nom} ${l.detail || ""} ${l.clients.map((c: any) => c.nom).join(" ")} ${l.installe_par || ""}`).includes(q));
  const dansOnglet = (l: any) =>
    onglet === "tous" ? true : onglet === "a_trancher" ? !l.decision : onglet === "revue" ? Boolean(l.revue) : l.decision === onglet;
  const visibles = lignes.filter((l) => dansOnglet(l) && garder(l));
  const remontees: any[] =
    onglet === "revue" && !filtres.modeles && !filtres.terrain
      ? revue.aRanger.filter((r: any) => (!filtres.sorte || r.sorte === filtres.sorte) && (!q || sansAccents(`${r.demande} ${r.detail || ""} ${noms.get(r.client_id) || ""}`).includes(q)))
      : [];

  const optionsLigne = (cle: string, idCarte: string, l: any) => [
    { cle: "ouvrir", libelle: "Ouvrir la demande", icone: <ListFilter width={18} height={18} />, href: lienId(idCarte) },
    ...(l ? [{ cle: "seule", libelle: `Seulement « ${DIT_SORTE[l.sorte]} »`, icone: <ListFilter width={18} height={18} />, action: () => setFiltres((f) => ({ ...f, sorte: f.sorte === l.sorte ? null : l.sorte })) }] : []),
    { cle: "revue", libelle: "Revue du lundi", icone: <Layers width={18} height={18} />, href: lien("revue") },
    ...(cle ? [{ cle: "client", libelle: "Ouvrir la fiche du client", icone: <Users width={18} height={18} />, href: `/clients/${cle}` }] : []),
  ];
  const reglesRemontees: Regle[] = remontees.map((r, i) => ({
    id: `r-${r.id}`,
    href: lienId(`r-${r.id}`),
    ordre: i + 1,
    nom: r.demande,
    etat: { libelle: "À ranger" },
    declencheur: r.sorte ? DIT_SOCLE[r.sorte] : "Sorte à trancher",
    creee: { nom: noms.get(r.client_id) || "Client retiré", lettre: "1", couleur: GRIS },
    modifiee: quiDe(r.par, r.le),
    dernier: { texte: `${jjmm(r.le)} · semaine du ${jjmm(semaineDe(r.le))}`, iso: r.le },
    options: optionsLigne(r.client_id, `r-${r.id}`, null),
  }));
  const reglesLignes: Regle[] = visibles.map((l, i) => ({
    id: l.id,
    href: lienId(l.id),
    ordre: onglet === "revue" ? remontees.length + i + 1 : l.ordre,
    nom: l.nom,
    etat: l.revue === "deux" ? { libelle: `Vue chez ${pluriel(l.nbClients, "client", "clients")}` } : l.revue === "semaine" ? { libelle: "Bricolage de la semaine" } : !l.decision ? { libelle: "À trancher" } : l.refusee_terrain ? { libelle: "Refusée par le terrain" } : null,
    declencheur: `${DIT_SORTE[l.sorte]}${l.reglage_client ? " · réglage client" : ""}`,
    creee: l.nbClients ? { nom: l.clients.map((c: any) => c.nom).join(", "), lettre: String(l.nbClients), couleur: GRIS } : null,
    modifiee: l.decision ? quiDe(l.tranchee_par, l.tranchee_le) : null,
    dernier: l.derniere ? { texte: `${jjmm(l.derniere)} · semaine du ${jjmm(semaineDe(l.derniere))}`, iso: l.derniere } : null,
    options: optionsLigne(l.clients.find((c: any) => c.client_id)?.client_id || "", l.id, l),
  }));
  const triees = trierRegles([...reglesRemontees, ...reglesLignes], tri);
  const nFiltres = (filtres.sorte ? 1 : 0) + (filtres.modeles ? 1 : 0) + (filtres.terrain ? 1 : 0);
  const nOnglet = (o: Onglet) =>
    o === "revue" ? revue.total : o === "a_trancher" ? compte.aTrancher : o === "tous" ? undefined : lignes.filter((l) => l.decision === o).length;

  /* ——— la carte ouverte ——— */
  const choisie = id && !id.startsWith("r-") && id !== NOUVELLE ? (lignes.find((l) => l.id === id) ?? null) : null;
  const remonteeChoisie = id?.startsWith("r-") ? (revue.aRanger.find((r: any) => `r-${r.id}` === id) ?? null) : null;
  const rang = id ? triees.findIndex((r) => r.id === id) : -1;
  const nav =
    rang >= 0
      ? {
          position: rang + 1,
          total: triees.length,
          precedente: rang > 0 ? () => aller(lienId(triees[rang - 1].id)) : undefined,
          suivante: rang < triees.length - 1 ? () => aller(lienId(triees[rang + 1].id)) : undefined,
        }
      : null;
  const fermer = () => aller(lienId(null));

  const note = !pose
    ? "Le registre se lit mais rien ne s'y écrit tant que la table equipe_socle n'est pas posée (base/033_socle.sql attend Teo)."
    : onglet === "revue"
      ? `Revue du lundi ${jjmm(revue.lundi)}, les dix minutes du socle au point du lundi : la semaine du ${jjmm(revue.du)} au ${jjmm(revue.au)}. Le socle se tranche à trois, Teo, Timothée et Yacer, à la majorité ; chaque décision porte le nom de qui l'a notée.`
      : null;

  return (
    <ListeRegles
      titre="Registre du socle"
      actions={
        <BoutonPlain href={lien("revue")} icone={<Layers width={18} height={18} aria-hidden="true" />} n={revue.total || undefined}>
          Revue du lundi
        </BoutonPlain>
      }
      principal={
        <BoutonPrimaire onClick={() => aller(lienId(NOUVELLE))} disabled={!pose} icone={<Plus width={18} height={18} aria-hidden="true" />}>
          Nouvelle demande
        </BoutonPrimaire>
      }
      onglets={ONGLETS.map((o) => ({ cle: o.cle, libelle: o.libelle, n: nOnglet(o.cle), href: lien(o.cle) }))}
      ongletActif={onglet}
      recherche={{ valeur: recherche, onChange: setRecherche, placeholder: "Chercher une demande ou un client", libelle: "Chercher une demande ou un client" }}
      nFiltres={nFiltres}
      filtres={(fermerMenu) => (
        <>
          <div className="pf-menu-groupe" role="group" aria-label="Sorte">
            <p className="pf-menu-titre">Sorte</p>
            {SORTES.map(([cle, libelle]) => (
              <OptionPlain
                key={cle}
                n={lignes.filter((l) => l.sorte === cle).length}
                actif={filtres.sorte === cle}
                onClick={() => {
                  fermerMenu();
                  setFiltres((f) => ({ ...f, sorte: f.sorte === cle ? null : cle }));
                }}
              >
                {libelle}
              </OptionPlain>
            ))}
          </div>
          <div className="pf-menu-groupe" role="group" aria-label="Avec les modèles">
            <p className="pf-menu-titre">Avec les modèles</p>
            {[...MODELES, ["aucun", "Pas encore dit"]].map(([cle, libelle]) => (
              <OptionPlain
                key={cle}
                n={lignes.filter((l) => (cle === "aucun" ? !l.modeles : l.modeles === cle)).length}
                actif={filtres.modeles === cle}
                onClick={() => {
                  fermerMenu();
                  setFiltres((f) => ({ ...f, modeles: f.modeles === cle ? null : cle }));
                }}
              >
                {libelle}
              </OptionPlain>
            ))}
          </div>
          <div className="pf-menu-groupe" role="group" aria-label="Terrain">
            <p className="pf-menu-titre">Terrain</p>
            {[
              ["refusee", "Refusées par le terrain", compte.refusees],
              ["sans_yacer", "Posées sans Yacer", lignes.filter((l) => l.sans_yacer === true).length],
            ].map(([cle, libelle, n]) => (
              <OptionPlain
                key={cle as string}
                n={n as number}
                actif={filtres.terrain === cle}
                onClick={() => {
                  fermerMenu();
                  setFiltres((f) => ({ ...f, terrain: f.terrain === cle ? null : (cle as string) }));
                }}
              >
                {libelle as string}
              </OptionPlain>
            ))}
          </div>
        </>
      )}
      note={note}
      regles={triees}
      tri={tri}
      trier={(cle) => setTri((t) => ({ cle, sens: t.cle === cle && t.sens === "asc" ? "desc" : "asc" }))}
      colonnes={{ nom: "Demande", declencheur: "Sorte", creee: "Vue chez", modifiee: "Tranchée par", dernier: "Vue le" }}
      idOuvert={id ?? null}
      chargement={etat.phase !== "pret"}
      vide={
        recherche || nFiltres
          ? { titre: "Aucune demande ne correspond", texte: "Essayez un autre mot ou retirez le filtre." }
          : onglet === "revue"
            ? { titre: "Rien à trancher lundi", texte: "Aucune remontée à ranger, aucune demande vue chez deux clients, aucun bricolage de la semaine." }
            : onglet === "a_trancher"
              ? { titre: "Rien à trancher", texte: "Chaque demande du registre porte sa décision." }
              : lignes.length
                ? { titre: "Aucune demande ici", texte: "Aucune demande du registre n'a reçu cette décision." }
                : { titre: "Le registre est vide", texte: "Les remontées du terrain arrivent par la mise en commun du lendemain de l'audit, puis se rangent ici à la revue du lundi." }
      }
    >
      {id === NOUVELLE ? (
        <CarteNouvelle
          fermer={fermer}
          clients={etat.clients || []}
          ajouter={async (brut) => {
            const l = await ecrire(null, brut, "Demande ajoutée au registre");
            if (l) aller(lienId(l.id));
          }}
        />
      ) : remonteeChoisie ? (
        <CarteRemontee
          r={remonteeChoisie}
          nomClient={noms.get(remonteeChoisie.client_id) || "Client retiré"}
          lignes={lignes}
          nav={nav}
          fermer={fermer}
          pose={pose}
          creer={async () => {
            const l = await ecrire(null, brouillonDepuisRemontee(remonteeChoisie), "Remontée rangée au registre");
            if (l) aller(lien("tous", l.id));
          }}
          rattacher={async (ligne: any) => {
            const l = await ecrire(ligne.id, { remontees: [...ligne.remontees, remonteeChoisie.id] }, `Rattachée à « ${ligne.nom} »`);
            if (l) aller(lien("tous", ligne.id));
          }}
        />
      ) : (
        <CarteDemande l={choisie} ouverte={id !== null && id !== undefined && etat.phase === "pret"} nav={nav} fermer={fermer} pose={pose} membre={membre} etat={etat} ecrire={ecrire} />
      )}
    </ListeRegles>
  );
}

/* ═════════ la carte d'une demande : la carte du contrôle de FILED ═════════ */
function CarteDemande({ l, ouverte, nav, fermer, pose, membre, etat, ecrire }: { l: any; ouverte: boolean; nav: any; fermer: () => void; pose: boolean; membre: string; etat: any; ecrire: (id: string | null, brut: any, message: string) => Promise<any> }) {
  const [client, setClient] = useState("");
  const [reponse, setReponse] = useState("");
  const clients: any[] = (etat.clients || []).filter((c: any) => !c.supprime_le);
  /* les réponses retenues des clients chez qui on l'a vue, puis celles des autres clients */
  const retenues: any[] = useMemo(() => {
    if (!l) return [];
    const ici = new Set(l.clients.map((c: any) => c.client_id).filter(Boolean));
    const tous = clients.flatMap((c: any) => reponsesRetenues(etat, c.id).map((x: any) => ({ ...x, nom: c.nom, ici: ici.has(c.id) })));
    return [...tous.filter((x) => x.ici), ...tous.filter((x) => !x.ici)];
  }, [l, clients, etat]);
  if (!l) {
    return (
      <CarteCentrale ouverte={ouverte} fermer={fermer} libelle="Demande introuvable" sur="Socle · Demande" gauche={<Feuille titre="DEMANDE" sous={null} texte="Aucune demande." />} titre="Demande introuvable">
        <p className="v2-det-vide">Cette demande n&apos;est pas au registre.</p>
      </CarteCentrale>
    );
  }
  const changer = (brut: any, message: string) => void ecrire(l.id, brut, message);
  const trancher = (decision: string | null) =>
    changer({ decision, tranchee_par: membre }, decision ? `${DIT_DECISION[decision]} : tranché par ${membre || "vous"}` : "Décision rouverte");
  const aTrancher = !l.decision || (l.decision === "attend" && l.nbClients >= DEUX_CLIENTS);
  const couvertes = l.reponses.map((cle: string) => retenues.find((x) => x.cle === cle) || { cle, titre: "Réponse d'un ancien jeu", nom: "", numero: cle.split(":").pop() });
  return (
    <CarteCentrale
      ouverte={ouverte}
      fermer={fermer}
      libelle={`Demande ${l.nom}`}
      sur="Socle · Demande"
      statut={<>{l.decision ? DIT_DECISION[l.decision] : "À trancher"}</>}
      nav={nav}
      gauche={<Feuille titre="DEMANDE" sous={DIT_SORTE[l.sorte]} nom={l.nom} sousNom={[pluriel(l.nbClients, "client", "clients"), ...(l.premiere ? [`Vue d'abord la semaine du ${jjmm(semaineDe(l.premiere))}`] : [])]} texte={l.detail || l.vues.find((v: any) => v.demande)?.demande || "La demande, telle que le terrain l'a notée."} />}
      piedGauche={
        <div className="v2-det-document-ligne">
          <span className="v2-det-mono">{String(l.ordre).padStart(3, "0")}</span>
          <span className="v2-det-sous">Vue chez {pluriel(l.nbClients, "client", "clients")}</span>
        </div>
      }
      titre={l.nom}
      chiffre={pluriel(l.nbClients, "client", "clients")}
      echeance={l.derniere ? { texte: `Vue la dernière fois le ${jjmm(l.derniere)}` } : null}
      actions={
        aTrancher ? (
          <>
            <button type="button" className="v2-btn v2-btn--primaire" disabled={!pose || l.nbClients < DEUX_CLIENTS} title={l.nbClients < DEUX_CLIENTS ? "Rien n'entre au socle avant deux clients" : undefined} onClick={() => trancher("entre")}>
              <Check width={14} height={14} aria-hidden="true" /> Entre au socle
            </button>
            {l.decision !== "attend" ? (
              <button type="button" className="v2-btn v2-btn--fantome" disabled={!pose} onClick={() => trancher("attend")}>
                Attend un 2e client
              </button>
            ) : null}
            <button type="button" className="v2-btn v2-btn--fantome" disabled={!pose} onClick={() => trancher("reste")}>
              Reste chez le client
            </button>
          </>
        ) : (
          <button type="button" className="v2-btn v2-btn--fantome" disabled={!pose} onClick={() => trancher(null)}>
            <RotateCcw width={14} height={14} aria-hidden="true" /> Rouvrir la décision
          </button>
        )
      }
    >
      <dl className="v2-det-fiche">
        <dt>Sorte</dt>
        <dd>
          <Liste valeur={l.sorte} options={SORTES} desactive={!pose} changer={(v) => changer({ sorte: v }, `Notée comme ${DIT_SORTE[v].toLowerCase()}`)} />
        </dd>
        <dt>Décision</dt>
        <dd>
          <Badge>{l.decision ? DIT_DECISION[l.decision] : "À trancher"}</Badge>
          {l.decision ? <span className="eq-soc-gris">{` ${l.tranchee_par}, le ${jjmm(l.tranchee_le)}`}</span> : null}
        </dd>
        <dt>Avec les modèles</dt>
        <dd>
          <Liste valeur={l.modeles || ""} options={[["", "Pas encore dit"], ...MODELES]} desactive={!pose} changer={(v) => changer({ modeles: v || null }, v ? `Avec les modèles : ${DIT_MODELES[v].toLowerCase()}` : "« Avec les modèles » effacé")} />
        </dd>
        <dt>Posée sans Yacer</dt>
        <dd>
          <Liste
            valeur={l.sans_yacer === true ? "oui" : l.sans_yacer === false ? "non" : ""}
            options={[["", "Pas encore posée"], ["oui", "Oui"], ["non", "Non, il a fallu Yacer"]]}
            desactive={!pose}
            changer={(v) => changer({ sans_yacer: v === "oui" ? true : v === "non" ? false : null }, "Pose notée")}
          />
        </dd>
        <dt>Refusée par le terrain</dt>
        <dd>
          <Liste valeur={l.refusee_terrain ? "oui" : "non"} options={[["non", "Non"], ["oui", "Oui"]]} desactive={!pose} changer={(v) => changer({ refusee_terrain: v === "oui" }, v === "oui" ? "Refus du terrain noté" : "Refus du terrain retiré")} />
        </dd>
        <dt>Qui l&apos;installe</dt>
        <dd>
          <ChampTexte valeur={l.installe_par || ""} aide="Un nom" libelle="Qui l'installe" desactive={!pose} noter={(v) => changer({ installe_par: v }, v ? `Installée par ${v}` : "Installateur effacé")} />
        </dd>
        <dt>Réglage client</dt>
        <dd>
          <Liste valeur={l.reglage_client ? "oui" : "non"} options={[["non", "Non : pour tous"], ["oui", "Oui : propre à un client"]]} desactive={!pose} changer={(v) => changer({ reglage_client: v === "oui" }, "Réglage noté")} />
        </dd>
      </dl>
      <div className="v2-det-bloc">
        <h3 className="v2-det-section-titre">Ce qu&apos;on en sait</h3>
        <span className="pw-det-champ">
          <ChampTexte nu valeur={l.detail || ""} aide="Ce que la brique ferait pour les suivants" libelle="Ce qu'on en sait" desactive={!pose} noter={(v) => changer({ detail: v }, "Noté")} />
        </span>
      </div>
      {l.refusee_terrain ? (
        <div className="v2-det-bloc">
          <h3 className="v2-det-section-titre">Pourquoi le terrain l&apos;a refusée</h3>
          <span className="pw-det-champ">
            <ChampTexte nu valeur={l.refus_note || ""} aide="Ce que le terrain reproche, avec ses mots" libelle="Pourquoi le terrain l'a refusée" desactive={!pose} noter={(v) => changer({ refus_note: v }, "Refus noté")} />
          </span>
          <p>Quand le terrain refuse une brique, elle est en général mauvaise : ceux qui l&apos;ont construite vont l&apos;installer eux-mêmes.</p>
        </div>
      ) : null}
      <div className="v2-det-bloc">
        <h3 className="v2-det-section-titre">Trancher</h3>
        <p>
          Rien n&apos;entre au socle avant d&apos;avoir été vu chez deux clients ; au deuxième, la demande passe au point du lundi. Elle s&apos;y tranche à trois, à la majorité, et la décision porte le nom de qui l&apos;a notée et sa date.
          {l.nbClients < DEUX_CLIENTS ? ` Vue chez ${pluriel(l.nbClients, "client", "clients")} pour l'instant.` : ""}
        </p>
      </div>
      <div className="v2-det-bloc">
        <h3 className="v2-det-section-titre">
          Vue chez
          <small>{l.vues.length}</small>
        </h3>
        {l.vues.length ? (
          <ul className="pw-det-liste">
            {l.vues.map((v: any) => (
              <li key={v.cle}>
                <span>
                  <strong>{v.nom}</strong>
                  <small>
                    {[v.le ? `Semaine du ${jjmm(semaineDe(v.le))}` : null, v.par ? `notée par ${v.par}` : v.remontee ? null : "notée à la main", v.demande && v.demande !== l.nom ? `« ${v.demande} »` : null].filter(Boolean).join(" · ")}
                  </small>
                </span>
                {v.remontee ? (
                  v.client_id ? <Link href={`/clients/${v.client_id}?onglet=sur-site&poste=mise-en-commun`}>Ouvrir la mise en commun</Link> : null
                ) : (
                  <button type="button" className="eq-soc-lien" disabled={!pose} onClick={() => changer({ vus_chez: l.vus_chez.filter((_: any, k: number) => k !== v.note) }, `${v.nom} retiré`)}>
                    Retirer
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="v2-det-vide">Vue chez aucun client pour l&apos;instant.</p>
        )}
        <div className="eq-soc-ajout">
          <select className="v2-det-champ" value={client} disabled={!pose} aria-label="Vue aussi chez" onChange={(ev) => setClient(ev.target.value)}>
            <option value="">Vue aussi chez…</option>
            {clients.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="v2-btn v2-btn--fantome"
            disabled={!pose || !client}
            onClick={() => {
              changer({ vus_chez: [...l.vus_chez, { client_id: client, le: cleJour(new Date()) }] }, "Client ajouté");
              setClient("");
            }}
          >
            <Plus width={14} height={14} aria-hidden="true" /> Ajouter
          </button>
        </div>
      </div>
      <div className="v2-det-bloc">
        <h3 className="v2-det-section-titre">
          Réponses qu&apos;elle couvre
          <small>{couvertes.length}</small>
        </h3>
        <p>Une réponse retenue pour un client et rattachée ici compte dans la part du socle de ce client.</p>
        {couvertes.length ? (
          <ul className="pw-det-liste">
            {couvertes.map((x: any) => (
              <li key={x.cle}>
                <span>
                  <strong>{`${x.numero} · ${x.titre}`}</strong>
                  <small>{[x.nom, x.sorte ? SORTES_REPONSE[x.sorte as keyof typeof SORTES_REPONSE] : null].filter(Boolean).join(" · ")}</small>
                </span>
                <button type="button" className="eq-soc-lien" disabled={!pose} onClick={() => changer({ reponses: l.reponses.filter((c: string) => c !== x.cle) }, "Réponse détachée")}>
                  Retirer
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="eq-soc-ajout">
          <select className="v2-det-champ" value={reponse} disabled={!pose || !retenues.length} aria-label="Rattacher une réponse retenue" onChange={(ev) => setReponse(ev.target.value)}>
            <option value="">{retenues.length ? "Rattacher une réponse retenue…" : "Aucune réponse retenue chez les clients"}</option>
            {retenues
              .filter((x) => !l.reponses.includes(x.cle))
              .map((x) => (
                <option key={x.cle} value={x.cle}>
                  {`${x.nom} · ${x.numero} · ${x.titre}`}
                </option>
              ))}
          </select>
          <button
            type="button"
            className="v2-btn v2-btn--fantome"
            disabled={!pose || !reponse}
            onClick={() => {
              changer({ reponses: [...l.reponses, reponse] }, "Réponse rattachée");
              setReponse("");
            }}
          >
            <Plus width={14} height={14} aria-hidden="true" /> Rattacher
          </button>
        </div>
      </div>
    </CarteCentrale>
  );
}

/* ═════════ la carte d'une remontée du terrain (revue du lundi) ═════════ */
function CarteRemontee({ r, nomClient, lignes, nav, fermer, pose, creer, rattacher }: { r: any; nomClient: string; lignes: any[]; nav: any; fermer: () => void; pose: boolean; creer: () => void; rattacher: (ligne: any) => void }) {
  const [cible, setCible] = useState("");
  const ligne = lignes.find((l) => l.id === cible) || null;
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle={`Remontée ${r.demande}`}
      sur="Socle · Remontée du terrain"
      statut={<>À ranger</>}
      nav={nav}
      gauche={<Feuille titre="REMONTÉE" sous={r.sorte ? DIT_SOCLE[r.sorte] : "Sorte à trancher"} nom={r.demande} sousNom={[nomClient, `Le ${jjmm(r.le)}${r.par ? ` par ${r.par}` : ""}`]} texte={r.detail || "Notée à la mise en commun du lendemain de l'audit."} />}
      piedGauche={
        <div className="v2-det-document-ligne">
          <span className="v2-det-mono">{jjmm(r.le)}</span>
          <span className="v2-det-sous">Semaine du {jjmm(semaineDe(r.le))}</span>
        </div>
      }
      titre={r.demande}
      chiffre="1 client"
      echeance={{ texte: `Remontée le ${jjmm(r.le)}` }}
      actions={
        <>
          <button type="button" className="v2-btn v2-btn--primaire" disabled={!pose} onClick={creer}>
            <Plus width={14} height={14} aria-hidden="true" /> Créer la ligne du registre
          </button>
          <Link href={`/clients/${r.client_id}?onglet=sur-site&poste=mise-en-commun`} className="v2-btn v2-btn--fantome">
            <ExternalLink width={14} height={14} aria-hidden="true" /> Mise en commun
          </Link>
        </>
      }
    >
      <dl className="v2-det-fiche">
        <dt>Client</dt>
        <dd>{nomClient}</dd>
        <dt>Le</dt>
        <dd>{jjmm(r.le)}</dd>
        <dt>Notée par</dt>
        <dd>{r.par || "—"}</dd>
        <dt>Sorte</dt>
        <dd>
          <Badge>{r.sorte ? DIT_SOCLE[r.sorte] : "À trancher"}</Badge>
        </dd>
      </dl>
      <div className="v2-det-bloc">
        <h3 className="v2-det-section-titre">Ranger</h3>
        <p>Une demande déjà au registre ? Rattachez-y la remontée : le client compte, et au deuxième la demande passe à la revue. Sinon, créez sa ligne. Le registre ne modifie jamais la remontée.</p>
        <div className="eq-soc-ajout">
          <select className="v2-det-champ" value={cible} disabled={!pose || !lignes.length} aria-label="Rattacher à une demande du registre" onChange={(ev) => setCible(ev.target.value)}>
            <option value="">{lignes.length ? "Rattacher à une demande du registre…" : "Le registre est vide"}</option>
            {lignes.map((l) => (
              <option key={l.id} value={l.id}>
                {`${l.nom} · ${pluriel(l.nbClients, "client", "clients")}`}
              </option>
            ))}
          </select>
          <button type="button" className="v2-btn v2-btn--fantome" disabled={!pose || !ligne} onClick={() => ligne && rattacher(ligne)}>
            Rattacher
          </button>
        </div>
      </div>
    </CarteCentrale>
  );
}

/* ═════════ la carte « Nouvelle demande » : la carte « Nouvelle règle » de Plain, une phrase suffit ═════════ */
function CarteNouvelle({ fermer, clients, ajouter }: { fermer: () => void; clients: any[]; ajouter: (brut: any) => void }) {
  const [nom, setNom] = useState("");
  const [sorte, setSorte] = useState("bricolage");
  const [client, setClient] = useState("");
  const pret = nom.trim().length >= 2;
  const faire = () => pret && ajouter({ nom: nom.trim(), sorte, vus_chez: client ? [{ client_id: client, le: cleJour(new Date()) }] : [] });
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle="Nouvelle demande"
      sur="Socle · Demande"
      statut={<>Brouillon</>}
      gauche={<Feuille titre="DEMANDE" sous="Une phrase suffit" nom={nom.trim() ? `« ${nom.trim()} »` : null} texte="Ce que le terrain a dû faire ou demander, chez quel client." />}
      titre="Nouvelle demande"
      actions={
        <button type="button" className="v2-btn v2-btn--primaire" disabled={!pret} onClick={faire}>
          <Check width={14} height={14} aria-hidden="true" /> Ajouter au registre
        </button>
      }
    >
      <dl className="v2-det-fiche">
        <dt>Sorte</dt>
        <dd>
          <Liste valeur={sorte} options={SORTES} changer={setSorte} />
        </dd>
        <dt>Vue chez</dt>
        <dd>
          <select className="v2-det-champ" value={client} aria-label="Vue chez" onChange={(ev) => setClient(ev.target.value)}>
            <option value="">Aucun client pour l&apos;instant</option>
            {clients
              .filter((c) => !c.supprime_le)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
          </select>
        </dd>
      </dl>
      <div className="v2-det-bloc">
        <h3 className="v2-det-section-titre">La demande</h3>
        <span className="pw-det-champ">
          <input value={nom} onChange={(ev) => setNom(ev.target.value)} placeholder="Exemple : lire l'export X3 sans ressaisie" aria-label="La demande" autoFocus onKeyDown={(ev) => ev.key === "Enter" && faire()} />
        </span>
      </div>
    </CarteCentrale>
  );
}

/* ——— les champs de la fiche : la liste de DetailDemande (v2-det-champ), un texte noté à la sortie du champ ——— */
function Liste({ valeur, options, changer, desactive }: { valeur: string; options: string[][]; changer: (v: string) => void; desactive?: boolean }) {
  return (
    <select className="v2-det-champ" value={valeur} disabled={desactive} onChange={(ev) => changer(ev.target.value)}>
      {options.map(([cle, libelle]) => (
        <option key={cle} value={cle}>
          {libelle}
        </option>
      ))}
    </select>
  );
}
function ChampTexte({ valeur, aide, libelle, noter, desactive, nu }: { valeur: string; aide: string; libelle: string; noter: (v: string) => void; desactive?: boolean; nu?: boolean }) {
  const [texte, setTexte] = useState(valeur);
  const [vu, setVu] = useState(valeur);
  if (valeur !== vu) {
    setVu(valeur);
    setTexte(valeur);
  }
  const fin = () => texte.trim() !== valeur.trim() && noter(texte.trim());
  const champ = <input value={texte} placeholder={aide} aria-label={libelle} disabled={desactive} onChange={(ev) => setTexte(ev.target.value)} onBlur={fin} onKeyDown={(ev) => ev.key === "Enter" && (ev.currentTarget as HTMLInputElement).blur()} />;
  return nu ? champ : <span className="pw-det-champ eq-soc-champ">{champ}</span>;
}
