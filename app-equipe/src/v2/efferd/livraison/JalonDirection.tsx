/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* ═════════════════════════════════════════════════════════════════════
   Lot 4 (06/12/2026) : ce qui suit la bascule, d'après les vidéos de Palantir, de YC et de ServiceTitan (points 43, 63,
   64 et 65 du document des 91 points). Le calcul est dans src/lib/jalon-direction.js et src/lib/promis-mesure.js.

   Quatre briques, chacune posée d'une ligne dans l'écran qui l'accueille :
     JalonDirection   la vue « Le jalon » du suivi mensuel (?onglet=suivi-mensuel&poste=jalon), l'écran de l'étape
                      « Jalon de direction ». C'est la page d'une Initiative de Linear telle que Daliro la reprend pour un
                      chantier : components/espace2/daliro/ApercuChantier.tsx (origin/main de pegase-site), ses classes
                      dal-ini- et sa feuille ./dal-ini.css, recopiée telle quelle. Le jalon est un point d'étape devant
                      la direction : Propriétés (l'état, la fenêtre de six à huit semaines, les présents, la décision),
                      Ressources (la proposition, la synthèse, l'historique), « Latest update » devient le promis face au
                      mesuré, « Description » la trame du rendez-vous, et le tableau « Projects » les prochains modules,
                      ce qui est hors du périmètre signé (lot 2), groupés par poste. Seules les données changent.
     PremierResultat  une section de « Les 30 jours » du démarrage (la page « Ce matin » de Varelo qu'il reprend déjà) :
                      le premier résultat vu par le client, attendu dans les sept jours ; au huitième jour sans lui,
                      l'icône réveil et le mot « Alerte ». Aucune couleur.
     ResultatsDuMois  un bloc de la carte du point du mois : les euros relancés, encaissés, le délai de paiement.
     SignalAssocie    une pilule de la rangée Propriétés de la fiche client : pour les trois premiers clients signés,
                      un responsable qui n'est pas un associé.
   Le premier résultat et le jalon s'écrivent dans la table du lot 4 (base/034, pas encore appliquée) : sans elle,
   l'écran lit et le dit, rien ne s'écrit. Les résultats en euros vont dans l'entrée du mois du suivi mensuel (jsonb
   existant). Claude ne note rien de tout cela.
   ═════════════════════════════════════════════════════════════════════ */

import { useState } from "react";
import Link from "../../lien";
import { CarteCentrale } from "./pont";
import { Note } from "./pont";
import { DalMenu } from "./pont";
import { DalIcone } from "./pont";
import { IconeStatut } from "./pont";
import { useDepot, useEtat } from "../../../donnees/depot.js";
import { tenter, useInterface } from "../../../coquille/Communs.jsx";
import { cleJour, jourCourt } from "../../../lib/dates.js";
import { dossiers } from "../../../lib/parcours.js";
import { heuresLisibles } from "../../../lib/synthese-audit.js";
import { CLE_JALONS, DECISIONS_JALON, PRESENTS_JALON, REGLAGES_JALON, etatJalon, etatPremierResultat, ligneDuClient, lireLigne, signalResponsable } from "../../../lib/jalon-direction.js";
import { propositionRetenue } from "../../../lib/promis-mesure.js";

const tableau = (v: any) => (Array.isArray(v) ? v : []);
const objet = (v: any) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const le = (v: any) => jourCourt(v).toLowerCase();
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
/* « 31 mars 2027 », la date de Linear en français (ApercuChantier) */
const dateLinear = (iso: string) => {
  const d = new Date(`${String(iso).slice(0, 10)}T12:00:00`);
  return `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
};
const euros = (n: number | null | undefined) => (n == null ? "—" : `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Math.round(n))} €`);
const nomMois = (cle: string) => new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(new Date(Number(cle.slice(0, 4)), Number(cle.slice(5)) - 1, 1));
const initiales = (nom: string) =>
  String(nom || "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]!.toUpperCase())
    .join("");
const lienFiche = (client: any, suite: string) => `/clients/${client.id}?${suite}`;

/* la ligne du client dans la table du lot 4, et l'écriture (rien sans la table) */
function useJalons(client: any) {
  const etat: any = useEtat();
  const depot: any = useDepot();
  const posee = Boolean(etat.tablesPosees?.[CLE_JALONS]);
  const brute = ligneDuClient(etat[CLE_JALONS], client?.id);
  const ecrire = (champs: any, reussite: string) => {
    if (!posee) return Promise.resolve(false);
    return tenter(() => (brute ? depot.modifierDansLot(CLE_JALONS, brute.id, champs) : depot.creerDansLot(CLE_JALONS, { client_id: client.id, ...champs })), reussite);
  };
  return { etat, posee, brute, ligne: lireLigne(brute), ecrire };
}

type ChampHote = (p: { libelle: string; valeur: any; changer: (v: string) => void; aide?: string; type?: string }) => any;
const NOTE_A_INSTALLER = "La table du lot 4 (base/034) n'est pas encore posée : rien ne s'enregistre pour l'instant.";

/* ═════════ le premier résultat (point 43), dans « Les 30 jours » du démarrage ═════════ */
export function PremierResultat({ client, d, Section, Rangee, Champ }: { client: any; d: any; Section: any; Rangee: any; Champ: ChampHote }) {
  const { etat, posee, brute, ligne, ecrire } = useJalons(client);
  const [ouverte, setOuverte] = useState(false);
  const dossier = { demarrages: d ? [{ ...d, client_id: client.id }] : [] };
  const pr = etatPremierResultat(client, dossier, brute);
  const genre = pr.le ? (pr.vu_par ? `vu par ${pr.vu_par}` : undefined) : posee ? "une relance partie, une facture fournisseur traitée" : "à installer";
  return (
    <>
      <Section id="premier-resultat" titre="Le premier résultat" plus={posee ? { libelle: pr.le ? "Modifier le premier résultat" : "Noter le premier résultat vu par le client", faire: () => setOuverte(true) } : null}>
        <ul className="flex flex-col">
          <Rangee icone={pr.le ? "IssueStatusDone" : pr.alerte ? "Alarm" : "Calendar"} texte={pr.alerte ? `Alerte : ${pr.texte}` : pr.texte} genre={genre} faire={posee ? () => setOuverte(true) : undefined} />
        </ul>
      </Section>
      {ouverte ? <CartePremier ligne={ligne} pr={pr} membre={etat.membre?.nom || null} ecrire={ecrire} fermer={() => setOuverte(false)} Champ={Champ} /> : null}
    </>
  );
}

function CartePremier({ ligne, pr, membre, ecrire, fermer, Champ }: { ligne: any; pr: any; membre: string | null; ecrire: (c: any, r: string) => Promise<any>; fermer: () => void; Champ: ChampHote }) {
  const p = ligne.premier_resultat;
  const [f, setF] = useState({ le: p.le || cleJour(new Date()), quoi: p.quoi, vu_par: p.vu_par });
  const enregistrer = () => void ecrire({ premier_resultat: { le: f.le || null, quoi: f.quoi.trim(), vu_par: f.vu_par.trim(), note_par: membre } }, "Premier résultat noté").then((ok: any) => ok && fermer());
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle="Le premier résultat vu par le client"
      sur="DÉMARRAGE · Les 30 jours"
      statut={
        <>
          <DalIcone nom={p.le ? "IssueStatusDone" : pr.alerte ? "Alarm" : "IssueStatusTodo"} taille={14} />
          {p.le ? `Noté le ${le(p.le)}` : pr.alerte ? "Alerte" : "À noter"}
        </>
      }
      nav={null}
      titre="Le premier résultat"
      echeance={pr.attendu_le ? { texte: `Attendu au plus tard le ${le(pr.attendu_le)} (J+${REGLAGES_JALON.premierResultatJours})` } : undefined}
      notes={<Note teinte="gris">Dans les sept jours après la bascule, le client voit un premier résultat : une relance partie, une facture fournisseur traitée. On le note le jour où il le voit.</Note>}
      actions={
        <>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={enregistrer} disabled={!f.le}>
            Enregistrer
          </button>
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Vu le" type="date" valeur={f.le} changer={(v) => setF((x) => ({ ...x, le: v }))} />
      <Champ libelle="Ce que le client a vu" valeur={f.quoi} aide="La première relance partie, la facture d'un fournisseur traitée…" changer={(v) => setF((x) => ({ ...x, quoi: v }))} />
      <Champ libelle="Vu par, chez le client" valeur={f.vu_par} aide="Le dirigeant, la comptable…" changer={(v) => setF((x) => ({ ...x, vu_par: v }))} />
    </CarteCentrale>
  );
}

/* ═════════ les résultats en euros du mois (point 63), dans la carte du point du mois ═════════ */
export function ResultatsDuMois({ valeur, changer }: { valeur: any; changer: (r: any) => void }) {
  const r = objet(valeur);
  const maj = (k: string, v: string) => changer({ ...r, [k]: v });
  const LIGNES = [
    { cle: "euros_relances", source: "source_relances", libelle: "Relancé ce mois, en euros", aide: "Montant" },
    { cle: "euros_encaisses", source: "source_encaisses", libelle: "Encaissé ce mois, en euros", aide: "Montant" },
    { cle: "delai_jours", source: "source_delai", libelle: "Délai de paiement, en jours", aide: "Jours" },
  ];
  return (
    <div className="flex flex-col gap-2">
      <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">
        Les résultats en euros
        <small className="font-normal text-muted-foreground text-xs">ce que la proposition promettait</small>
      </h3>
      <p className="py-3 text-muted-foreground text-sm">Le montant relancé, le montant encaissé et le délai de paiement du mois, chacun avec sa source : un export de la banque, la balance âgée. Rien ne se devine.</p>
      {LIGNES.map((l) => (
        <div key={l.cle} className="flex flex-col gap-2 text-sm grid grid-cols-4 items-center cn-card min-w-0 gap-3 px-4" data-cas="">
          <span>{l.libelle}</span>
          <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={r[l.cle] ?? ""} placeholder={l.aide} aria-label={l.libelle} inputMode="decimal" onChange={(ev) => maj(l.cle, ev.target.value)} />
          <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={r[l.source] ?? ""} placeholder="Source" aria-label={`${l.libelle}, source`} onChange={(ev) => maj(l.source, ev.target.value)} />
        </div>
      ))}
    </div>
  );
}

/* ═════════ le signal de la fiche client (point 65) : une pilule de la rangée Propriétés ═════════ */
export function SignalAssocie({ client }: { client: any }) {
  const etat: any = useEtat();
  const ui: any = useInterface();
  const s: any = signalResponsable(client, etat);
  if (!s) return null;
  return (
    <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
      <button type="button" className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title={s.texte} onClick={() => ui.modifierClient(client)}>
        <DalIcone nom="Alert" />
        {s.court}
      </button>
    </li>
  );
}

/* ═════════ le jalon de direction (point 64) : la page d'une Initiative de Linear (ApercuChantier) ═════════ */
export function JalonDirection({ o, Champ }: { o: any; Champ: ChampHote }) {
  const { client } = o;
  const ui: any = useInterface();
  const { etat, posee, brute, ligne, ecrire } = useJalons(client);
  const [carte, setCarte] = useState(false);
  const base: any = dossiers(etat).get(client.id) || {};
  const dossier = { ...base, suivis: o.brute ? [o.brute] : base.suivis || [] };
  const j: any = etatJalon(client, dossier, brute);
  const pm = j.pm;
  const p: any = propositionRetenue(base.propositions);
  const tenu = Boolean(j.tenu);
  const statut = tenu ? "receptionne" : j.rdvPrevu ? "ouvert" : "preparation";
  const dirigeant = client.contact ? client.contact.split(/\s+/)[0] : "le dirigeant";
  const ouvrir = () => setCarte(true);
  const caler = () => ui.nouveauRdv({ client_id: client.id, ...(j.fenetre ? { jour: j.fenetre.du } : {}) });
  const derniere = [...pm.mesures].reverse().find((m: any) => m.heures_rendues != null || m.euros_encaisses != null || m.euros_relances != null) || null;
  const pct = pm.ecart != null ? Math.round(pm.ecart * 100) : null;
  const dit = (m: any) =>
    [
      m.heures_rendues != null ? `${heuresLisibles(m.heures_rendues)} rendues` : null,
      m.euros_relances != null ? `${euros(m.euros_relances)} relancés` : null,
      m.euros_encaisses != null ? `${euros(m.euros_encaisses)} encaissés` : null,
      m.delai_jours != null ? `paiement à ${Math.round(m.delai_jours)} jours` : null,
    ]
      .filter(Boolean)
      .join(", ");
  const promisTexte = pm.promis
    ? `Promis : ${[pm.promis.heures_mois != null ? `${heuresLisibles(pm.promis.heures_mois)} rendues par mois` : null, pm.promis.euros_an != null ? `${euros(pm.promis.euros_an)} par an` : null, pm.promis.delai_jours != null ? `un paiement à ${pm.promis.delai_jours} jours` : null].filter(Boolean).join(", ")}.`
    : "Rien de promis en chiffres : la proposition n'a pas de gain chiffré.";
  const mesureTexte = [
    pm.a30 ? `À 30 jours : ${dit(pm.a30)}.` : "À 30 jours : pas encore mesuré.",
    derniere && derniere !== pm.a30 ? `En ${nomMois(derniere.mois)} : ${dit(derniere)}.` : null,
    pct != null ? `Les heures tiennent ${pct} % du promis.` : null,
  ]
    .filter(Boolean)
    .join(" ");
  const presents = j.presents.map((x: string) => (x === PRESENTS_JALON[0] ? `${dirigeant} (dirigeant)` : x));
  return (
    <>
      <div className="flex min-w-0 flex-col gap-4">
        <span className="cn-card flex min-w-0 flex-col gap-3 px-4" aria-hidden="true">
          <DalIcone nom={tenu ? "MilestoneStatusDone" : j.rdvPrevu ? "MilestoneStatusStarted" : "MilestoneStatusPlanned"} taille={24} />
        </span>
        <h2 className="font-medium text-sm">Jalon de direction</h2>
        <p className="text-pretty text-muted-foreground text-sm">
          {`Six à huit semaines après la bascule${j.bascule ? ` du ${le(j.bascule)}` : ""}, une heure avec ${dirigeant}, Timothée et Teo : le gain promis face au gain mesuré, puis la demande du module suivant. C'est le moment où un pack devient le deuxième module.`}
        </p>

        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <h3 className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">Propriétés</h3>
          <ul className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <button type="button" className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title={j.prochaine} onClick={ouvrir}>
                <IconeStatut statut={statut} pct={tenu ? 100 : j.rdvPrevu ? 50 : 0} />
                {tenu ? `Tenu le ${le(j.tenu.le)}` : j.rdvPrevu ? "Calé" : "À caler"}
              </button>
            </li>
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <button type="button" className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-vide={j.rdvPrevu || j.fenetre ? undefined : ""} title={j.fenetre ? `La fenêtre : du ${le(j.fenetre.du)} au ${le(j.fenetre.au)}` : "La fenêtre s'ouvre une fois la bascule datée"} onClick={j.rdvPrevu || tenu ? ouvrir : caler}>
                <DalIcone nom="Calendar" />
                {tenu ? dateLinear(j.tenu.le) : j.rdvPrevu ? dateLinear(j.rdvPrevu.debut) : j.fenetre ? `${dateLinear(j.fenetre.du)} → ${dateLinear(j.fenetre.au)}` : "Fenêtre"}
              </button>
            </li>
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <button type="button" className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-vide={j.presentsNotes ? undefined : ""} title={`Présents : ${presents.join(", ")}`} onClick={ouvrir}>
                <DalIcone nom="Members" />
                {`${presents.length} présents`}
              </button>
            </li>
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <button type="button" className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" data-vide={j.decision ? undefined : ""} title={j.decision ? `Décision : ${j.decision.libelle}` : "La décision se note à la fin du rendez-vous"} onClick={ouvrir}>
                <DalIcone nom="Signature" />
                {j.decision ? j.decision.libelle : "Décision"}
              </button>
            </li>
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <DalMenu
                libelle="Autres propriétés"
                options={[
                  { libelle: "Caler le rendez-vous (titré « Jalon de direction »)…", icone: "Calendar", action: caler },
                  { libelle: posee ? "Noter le jalon…" : "Noter le jalon : à installer", icone: "Write", action: ouvrir },
                  { libelle: j.bascule ? `Bascule le ${le(j.bascule)}` : "Bascule pas encore datée", icone: "FromDate", href: lienFiche(client, "onglet=demarrage&poste=trente-jours&etape=demarrage") },
                ]}
              />
            </li>
          </ul>
        </div>

        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <h3 className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">Ressources</h3>
          <ul className="flex flex-wrap items-center gap-2">
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <Link href={p ? lienFiche(client, `onglet=proposition&prop=${p.id}&etape=proposition`) : lienFiche(client, "onglet=proposition&etape=proposition")} className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title={pm.promis?.source || "Aucune proposition"}>
                <DalIcone nom="Page" />
                {p ? "La proposition" : "Aucune proposition"}
              </Link>
            </li>
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <Link href={lienFiche(client, "onglet=sur-site&poste=document&etape=synthese")} className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                <DalIcone nom="Page" />
                La synthèse d&apos;audit
              </Link>
            </li>
            <li className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
              <Link href={lienFiche(client, "onglet=suivi-mensuel&poste=historique&etape=suivi-mensuel")} className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1">
                <DalIcone nom="Report" />
                L&apos;historique du suivi
              </Link>
            </li>
          </ul>
        </div>

        {/* « Latest update » : le promis face au mesuré */}
        <section className="cn-card flex min-w-0 flex-col gap-3 px-4" aria-labelledby="eq-jal-maj">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="eq-jal-maj">Le promis face au mesuré</h3>
            <Link href={lienFiche(client, "onglet=suivi-mensuel&poste=mois&etape=suivi-mensuel")} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" title="Le point du mois, où se notent les mesures">
              <DalIcone nom="Write" taille={14} />
              Le point du mois
            </Link>
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <div className="text-muted-foreground text-xs">
              {derniere ? (
                <span className="text-muted-foreground text-xs" title={`Dernier mois mesuré : ${nomMois(derniere.mois)}`}>
                  {nomMois(derniere.mois)}
                </span>
              ) : (
                <span className="text-muted-foreground text-xs">Pas encore mesuré</span>
              )}
            </div>
            <p className="min-w-0 truncate" data-vide={pm.promis || derniere ? undefined : ""}>
              {`${promisTexte} ${mesureTexte}`}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Link href={lienFiche(client, "onglet=suivi-mensuel&poste=historique&etape=suivi-mensuel")} className="" aria-label="L'historique, mois après mois" title="L'historique, mois après mois">
                <DalIcone nom="Chat" />
              </Link>
            </div>
          </div>
        </section>

        {/* « Description » : la trame du rendez-vous */}
        <section className="text-pretty text-muted-foreground text-sm" aria-labelledby="eq-jal-trame">
          <h3 id="eq-jal-trame">La trame</h3>
          <p>{`1. Le gain promis face au gain mesuré, à 30 jours puis le dernier mois : les heures rendues, les euros relancés et encaissés, le délai de paiement, chacun avec sa source.`}</p>
          <p>
            {`2. La demande du module suivant : ce que l'audit a trouvé hors du périmètre signé${j.modules.length ? `, ${j.modules.length} sujet${j.modules.length > 1 ? "s" : ""}${j.heuresModules != null ? `, ${heuresLisibles(j.heuresModules)} perdues par mois` : ""}` : ""} (ci-dessous). `}
            {j.demande ? `Demandé : « ${j.demande} ».` : "À demander en fin de rendez-vous."}
          </p>
          <p>{`${j.prochaine}.`}</p>
          {j.note ? <p>{j.note}</p> : null}
        </section>
      </div>
      <ModulesSuivants modules={j.modules} cout={o.e?.cout > 0 ? o.e.cout : null} client={client} />
      {carte ? <CarteJalon j={j} ligne={ligne} posee={posee} membre={etat.membre?.nom || null} ecrire={ecrire} fermer={() => setCarte(false)} Champ={Champ} /> : null}
    </>
  );
}

/* le tableau « Projects » de l'Initiative (LotsChantier d'ApercuChantier) : les prochains modules, groupés par poste */
function ModulesSuivants({ modules, cout, client }: { modules: any[]; cout: number | null; client: any }) {
  const [replies, setReplies] = useState<Set<string>>(new Set());
  const postes = [...new Set(modules.map((m) => m.poste))];
  const basculer = (cle: string) =>
    setReplies((x) => {
      const n = new Set(x);
      if (n.has(cle)) n.delete(cle);
      else n.add(cle);
      return n;
    });
  const lienAudit = lienFiche(client, "onglet=sur-site&etape=audit-sur-site");
  return (
    <section className="flex flex-col" aria-labelledby="eq-jal-modules">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="eq-jal-modules" className="font-medium text-sm">
          Les prochains modules
        </h3>
        <Link href={lienAudit} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm cn-button-variant-default" aria-label="Hors du périmètre : les fiches poste de l'audit" title="Hors du périmètre : les fiches poste de l'audit">
          <DalIcone nom="Plus" />
        </Link>
      </div>
      {modules.length ? (
        <div className="flex flex-col rounded-lg border bg-card text-sm" role="table" aria-label="Les prochains modules : hors du périmètre signé">
          <div className="flex flex-wrap items-center justify-between gap-2" role="row">
            <span />
            <span />
            <span className="w-24 shrink-0 truncate">Ce qui est hors du périmètre</span>
            <span className="w-24 shrink-0 truncate">Heures</span>
            <span className="w-24 shrink-0 truncate" data-col="priorite">
              Par mois
            </span>
            <span className="w-24 shrink-0 truncate" data-col="lead">
              Poste
            </span>
            <span className="w-24 shrink-0 truncate" data-col="date">
              Relevé
            </span>
            <span className="w-24 shrink-0 truncate">Statut</span>
            <span />
          </div>
          {postes.map((poste) => {
            const ls = modules.filter((m) => m.poste === poste);
            const replie = replies.has(poste);
            return (
              <div key={poste} role="rowgroup" style={{ display: "contents" }}>
                <div className="flex flex-col" role="row">
                  <span />
                  <div className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
                    <button type="button" className="flex shrink-0 text-muted-foreground" aria-expanded={!replie} aria-label={replie ? `Déplier ${poste}` : `Replier ${poste}`} onClick={() => basculer(poste)}>
                      <DalIcone nom="Chevron" />
                    </button>
                    <h4 className="min-w-0 truncate">{poste}</h4>
                    <span className="text-muted-foreground" aria-hidden="true" />
                    <span className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm">
                      <Link href={lienAudit} className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-icon-sm" aria-label="La fiche poste, dans l'audit sur site" title="La fiche poste, dans l'audit sur site">
                        <DalIcone nom="Plus" />
                      </Link>
                    </span>
                  </div>
                </div>
                {replie
                  ? null
                  : ls.map((m) => (
                      <Link key={m.id} href={lienAudit} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50" role="row">
                        <span />
                        <span className="flex shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span className="min-w-0 truncate">
                          <span className="flex shrink-0 text-muted-foreground">
                            <DalIcone nom="Project" />
                          </span>
                          <span>{m.texte}</span>
                        </span>
                        <span className="w-24 shrink-0 truncate" title={m.heures_mois != null ? `${heuresLisibles(m.heures_mois)} perdues par mois` : "Pas chiffré à l'audit"}>
                          {m.heures_mois != null ? heuresLisibles(m.heures_mois) : "—"}
                        </span>
                        <span className="w-24 shrink-0 truncate" data-col="priorite" title={cout ? `${heuresLisibles(m.heures_mois)} × ${cout} € de l'heure` : "Sans coût d'une heure dans la synthèse : en heures seulement"}>
                          {m.heures_mois != null && cout ? euros(m.heures_mois * cout) : "—"}
                        </span>
                        <span className="w-24 shrink-0 truncate" data-col="lead" title={m.poste}>
                          <span className="cn-avatar relative flex size-5 shrink-0 select-none items-center justify-center rounded-full bg-muted text-xs">{initiales(m.poste) || "?"}</span>
                        </span>
                        <span className="w-24 shrink-0 truncate" data-col="date" title={m.source}>
                          <DalIcone nom="Calendar" />
                          <span>À l&apos;audit</span>
                        </span>
                        <span className="w-24 shrink-0 truncate" title="À proposer au jalon">
                          <DalIcone nom="IssueStatusTodo" />
                          <span data-col="pct">À proposer</span>
                        </span>
                        <span />
                      </Link>
                    ))}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-muted-foreground text-xs">Rien de noté hors du périmètre signé : les fiches poste de l&apos;audit le relèvent, poste par poste, avec le temps perdu par mois.</p>
      )}
    </section>
  );
}

/* la carte du jalon : ce qui s'est dit, qui était là, ce qu'il demande, la décision */
function CarteJalon({ j, ligne, posee, membre, ecrire, fermer, Champ }: { j: any; ligne: any; posee: boolean; membre: string | null; ecrire: (c: any, r: string) => Promise<any>; fermer: () => void; Champ: ChampHote }) {
  const x = ligne.jalon;
  const [f, setF] = useState({
    tenu_le: x.tenu_le || (j.tenu?.le ?? ""),
    presents: (x.presents.length ? x.presents : PRESENTS_JALON).join(", "),
    demande: x.demande,
    decision: x.decision as string | null,
    note: x.note,
  });
  const enregistrer = () =>
    void ecrire(
      { jalon: { tenu_le: f.tenu_le || null, presents: String(f.presents).split(",").map((s: string) => s.trim()).filter(Boolean), demande: f.demande.trim(), decision: f.decision, note: f.note, note_par: membre } },
      "Jalon noté",
    ).then((ok: any) => ok && fermer());
  return (
    <CarteCentrale
      ouverte
      fermer={fermer}
      libelle="Le jalon de direction"
      sur="SUIVI MENSUEL · Le jalon"
      statut={
        <>
          <DalIcone nom={j.tenu ? "MilestoneStatusDone" : j.rdvPrevu ? "MilestoneStatusStarted" : "MilestoneStatusPlanned"} taille={14} />
          {j.tenu ? `Tenu le ${le(j.tenu.le)}` : j.rdvPrevu ? `Calé le ${le(j.rdvPrevu.debut)}` : "À caler"}
        </>
      }
      nav={null}
      titre="Le jalon de direction"
      echeance={{ texte: `${REGLAGES_JALON.dureeMinutes} minutes avec le dirigeant, Timothée et Teo` }}
      notes={<Note teinte="gris">{posee ? "Le gain promis face au gain mesuré, puis la demande du module suivant. La décision se note à la fin du rendez-vous." : `${NOTE_A_INSTALLER} Le jalon compte déjà comme tenu dès que son rendez-vous titré « Jalon » est passé.`}</Note>}
      actions={
        <>
          {posee ? (
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-default" onClick={enregistrer}>
              Enregistrer
            </button>
          ) : null}
          <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" onClick={fermer}>
            Fermer
          </button>
        </>
      }
    >
      <Champ libelle="Tenu le" type="date" valeur={f.tenu_le} changer={(v) => setF((y) => ({ ...y, tenu_le: v }))} />
      <Champ libelle="Présents" valeur={f.presents} aide="Séparés par des virgules" changer={(v) => setF((y) => ({ ...y, presents: v }))} />
      <Champ libelle="Ce qu'il demande ensuite" valeur={f.demande} aide="Le module suivant, dit avec ses mots" changer={(v) => setF((y) => ({ ...y, demande: v }))} />
      <div className="flex flex-col gap-2">
        <h3 className="flex items-baseline justify-between gap-2 font-medium text-sm">La décision</h3>
        <div className="flex flex-col gap-2">
          {DECISIONS_JALON.map((d) => (
            <button key={d.cle} type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline" aria-pressed={f.decision === d.cle} onClick={() => setF((y) => ({ ...y, decision: y.decision === d.cle ? null : d.cle }))}>
              {f.decision === d.cle ? `✓ ${d.libelle}` : d.libelle}
            </button>
          ))}
        </div>
      </div>
      <label className="flex flex-col gap-2 text-sm text-pretty text-muted-foreground">
        <span>Notes du jalon</span>
        <textarea className="flex flex-col gap-1.5 text-sm" value={f.note} rows={3} placeholder="Ce qu'il a dit des résultats, ce qui l'a convaincu ou non" onChange={(ev) => setF((y) => ({ ...y, note: ev.target.value }))} />
      </label>
      {tableau(j.modules).length ? <p className="py-3 text-muted-foreground text-sm">{`Hors du périmètre, relevé à l'audit : ${tableau(j.modules).slice(0, 3).map((m: any) => m.texte).join(" ; ")}${j.modules.length > 3 ? "…" : ""}.`}</p> : null}
    </CarteCentrale>
  );
}
