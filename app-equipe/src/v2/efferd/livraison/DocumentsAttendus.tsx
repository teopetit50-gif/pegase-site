/* eslint-disable @typescript-eslint/no-explicit-any -- 13/12/2026 : écran converti au dessin de la référence (efferd) ; sa logique et son typage sont repris tels quels de l'écran d'avant */
/* ═════════════════════════════════════════════════════════════════════
   Les documents à recevoir avant l'audit sur site : étape Lancement (05/12/2026, Teo : « Oui, construis »).

   Page copiée d'espace2, comme les problèmes de la synthèse : la liste « À faire » de Daliro (./dal-mes.css, dal-mi-*),
   en deux groupes, « À recevoir » et « Reçus ». Une ligne : le pôle à la place de l'identifiant, l'état (cliquable :
   reçu ou demandé), ce qu'on demande, ses puces, puis à droite « Déposer » (le fichier part dans les pièces et la ligne
   passe à « reçu ») ou « reçu le … ». Sous la liste, l'encart d'envoi (./dal-envoi.css, comme celui du compte rendu)
   ouvre le mail d'après la visio dans Mail. Les données : src/lib/lancement.js, table equipe_pieces_attendues.
   ═════════════════════════════════════════════════════════════════════ */

import { useMemo, useRef, useState } from "react";
import { naviguer } from "../../lien";
import { DalIcone } from "./pont";
import { useDepot, useEtat } from "../../../donnees/depot.js";
import { dire, tenter, useInterface } from "../../../coquille/Communs.jsx";
import { jourCourt } from "../../../lib/dates.js";
import { ouvrirFichier } from "../../../lib/natif.js";
import { PLAFOND, droitSensible } from "../../../lib/pieces.js";
import { missionDuClient } from "../../../lib/missions-audit.js";
import { LISTE_TYPE, attendusDuClient, dateDocuments, estMandat, estRecu, etatAttendus, mailLancement, mailMandat } from "../../../lib/lancement.js";
import { ExportR2 } from "../../daliro/ExportR2"; // lot 6 : l'export réel, à J-5 de la R2

const le = (v: string | null) => (v ? jourCourt(v).toLowerCase() : "");

export function DocumentsAttendus({ client }: { client: any }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const ui = useInterface() as any;
  const champ = useRef<HTMLInputElement>(null);
  const [cible, setCible] = useState<any>(null);
  const [envoi, setEnvoi] = useState<string | null>(null);
  const [nouveau, setNouveau] = useState("");
  const [replies, setReplies] = useState<Set<string>>(new Set());

  const liste = useMemo(() => attendusDuClient(etat.attendus, client.id), [etat.attendus, client.id]);
  const docs = etatAttendus(liste);
  const mission = missionDuClient(etat.missions, client.id);
  const avant = dateDocuments(mission);
  const droit = droitSensible(etat.membre, etat.acces, client.id);
  const pieceDe = (id: string | null) => (id ? (etat.pieces || []).find((p: any) => p.id === id) || null : null);

  const partirDeLaListe = () => tenter(() => depot.ajouterAttendus(client.id, LISTE_TYPE), "Liste type ajoutée : retirez ce qui ne s'applique pas");
  const ajouter = async () => {
    const quoi = nouveau.trim();
    if (!quoi) return;
    if (liste.some((a: any) => a.quoi.trim().toLowerCase() === quoi.toLowerCase())) return dire(`« ${quoi} » est déjà dans la liste.`, { erreur: true });
    if (await tenter(() => depot.ajouterAttendus(client.id, [{ quoi }]), "Document ajouté")) setNouveau("");
  };
  const basculer = (a: any) => tenter(() => depot.noterAttenduRecu(a.id, !estRecu(a)), estRecu(a) ? "Remis à « demandé »" : "Noté reçu");
  const retirer = (a: any) =>
    ui.confirmer({
      titre: "Retirer ce document de la liste ?",
      texte: `« ${a.quoi} » n'est plus demandé à ${client.nom}. La ligne reste gardée dans la base${a.piece_id ? ", et la pièce déposée reste dans les pièces" : ""}.`,
      libelle: "Retirer",
      faire: () => depot.supprimerAttendu(a.id),
      fait: "Document retiré de la liste",
    });
  const deposer = (a: any) => {
    setCible(a);
    champ.current?.click();
  };
  const fichierChoisi = async (fichier: File | undefined) => {
    const a = cible;
    setCible(null);
    if (!a || !fichier) return;
    if (fichier.size > PLAFOND) return dire(`« ${fichier.name} » dépasse 50 Mo.`, { erreur: true });
    if (fichier.size === 0) return dire(`« ${fichier.name} » est vide.`, { erreur: true });
    setEnvoi(a.id);
    try {
      const p = await depot.ajouterPiece(client.id, fichier, { titre: a.quoi, sensible: Boolean(a.sensible) && droit, origine: "mail" });
      if (p?.erreur) dire(`« ${fichier.name} » n'est pas parti : ${p.erreur}. Il attend dans « Toutes les pièces », prêt à renvoyer.`, { erreur: true });
      else {
        await depot.noterAttenduRecu(a.id, true, p.id);
        dire(`« ${a.quoi} » reçu : la pièce est rangée`);
      }
    } catch (e: any) {
      dire(`« ${fichier.name} » n'a pas été rangé : ${e.message}`, { erreur: true });
    }
    setEnvoi(null);
  };
  const ouvrir = async (p: any) => {
    try {
      const blob = await depot.lireFichierPiece(p);
      if ((await ouvrirFichier(p.nom_fichier, blob)) === "telecharge") dire(`« ${p.nom_fichier} » est téléchargé`);
    } catch (e: any) {
      dire(`Impossible d'ouvrir « ${p.titre} » : ${e.message}`, { erreur: true });
    }
  };

  const champFichier = (
    <input ref={champ} type="file" hidden onChange={(e) => { void fichierChoisi(e.target.files?.[0]); e.target.value = ""; }} />
  );
  const ajout = (
    <form className="flex w-full items-center py-2" onSubmit={(e) => { e.preventDefault(); void ajouter(); }}>
      <label className="flex w-full items-center gap-2 text-muted-foreground">
        <DalIcone nom="Plus" taille={14} />
        <input className="cn-input w-full min-w-0 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50" value={nouveau} maxLength={200} placeholder="Ajouter un document à demander…" aria-label="Ajouter un document à demander" onChange={(e) => setNouveau(e.target.value)} />
      </label>
    </form>
  );

  if (!liste.length) {
    return (
      <>
      <div className="flex flex-col gap-4">
        <div className="cn-card flex min-w-0 flex-col px-4">
          <div className="flex flex-col gap-1 py-2 text-pretty text-muted-foreground text-sm">
            <strong className="font-medium">Aucun document demandé pour l&apos;instant</strong>
            <span>
              Partez de la liste du plan (organigramme, logiciels et leur coût, contrat de l&apos;intégrateur, exports, un vrai exemple de chaque document), puis retirez ce qui ne
              s&apos;applique pas. Claude peut aussi la remplir après la visio de lancement.
            </span>
            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => void partirDeLaListe()}>
              <DalIcone nom="Checklist" taille={14} />
              <span>Partir de la liste type</span>
            </button>
          </div>
          {ajout}
        </div>
      </div>
      <ExportR2 client={client} />
      <EnvoyerMandat client={client} mission={mission} liste={liste} signataire={etat.membre?.nom || ""} />
      </>
    );
  }

  const groupes = [
    { cle: "manque", libelle: "À recevoir", icone: "IssueStatusTodo" as const, lignes: docs.manque },
    { cle: "recus", libelle: "Reçus", icone: "IssueStatusDone" as const, lignes: liste.filter(estRecu) },
  ].filter((g) => g.lignes.length);

  return (
    <>
      {champFichier}
      <p className="text-pretty text-muted-foreground text-sm">
        {`Les documents demandés à ${client.nom} avant l'audit sur site : ${docs.recus} reçu${docs.recus > 1 ? "s" : ""} sur ${docs.total}. `}
        {docs.manque.length ? (avant ? `À recevoir avant le ${le(avant)} (J-5).` : "À recevoir cinq jours ouvrés avant le premier jour sur place.") : "Tout est là."}
      </p>
      <div className="flex flex-col gap-4">
        <div className="cn-card flex min-w-0 flex-col px-4">
          {groupes.map((g) => {
            const replie = replies.has(g.cle);
            return (
              <section key={g.cle} className="flex flex-col" aria-label={`${g.libelle}, ${g.lignes.length}`}>
                <div className="flex w-full items-center gap-2 border-b py-2 text-left font-medium text-sm">
                  <button
                    type="button"
                    className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-ghost cn-button-size-xs"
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
                  <DalIcone nom={g.icone} className="flex text-muted-foreground" />
                  <span className="">{g.libelle}</span>
                  <span className="text-muted-foreground tabular-nums">{g.lignes.length}</span>
                  <span className="flex-1" />
                </div>
                {replie
                  ? null
                  : g.lignes.map((a: any) => {
                      const recu = estRecu(a);
                      const p = pieceDe(a.piece_id);
                      return (
                        <div key={a.id} className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
                          <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs" title={a.pole || undefined}>
                            {a.pole || ""}
                          </span>
                          <button type="button" className="relative flex shrink-0 text-muted-foreground cn-badge group/badge inline-flex w-fit items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title={recu ? "Reçu : cliquer pour remettre à « demandé »" : "Demandé : cliquer pour noter reçu sans fichier"} aria-label={recu ? `${a.quoi} : remettre à demandé` : `${a.quoi} : noter reçu`} onClick={() => void basculer(a)}>
                            <DalIcone nom={recu ? "IssueStatusDone" : "IssueStatusTodo"} taille={14} />
                          </button>
                          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                            <span className="min-w-0 truncate" title={[a.quoi, a.pole, a.detail].filter(Boolean).join(" · ")}>{a.quoi}</span>
                            <span className="relative flex shrink-0 flex-wrap items-center gap-1">
                              {a.detail ? (
                                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1 text-pretty text-muted-foreground text-sm" title={a.detail}>
                                  <DalIcone nom="NotePad" taille={14} />
                                  <span className="text-pretty text-muted-foreground text-sm">{a.detail}</span>
                                </span>
                              ) : null}
                              {a.sensible ? (
                                <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" title="Visible seulement des comptes qui ont le droit « sensible »">
                                  <DalIcone nom="Lock" taille={14} />
                                  Sensible
                                </span>
                              ) : null}
                            </span>
                          </span>
                          <span className="relative shrink-0 text-muted-foreground text-xs tabular-nums flex flex-wrap items-center gap-2">
                            {recu ? (
                              <>
                                {p ? (
                                  <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" onClick={() => void ouvrir(p)}>
                                    Ouvrir
                                  </button>
                                ) : null}
                                <span>{`reçu le ${le(a.recu_le)}`}</span>
                              </>
                            ) : (
                              <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm" disabled={envoi === a.id} onClick={() => deposer(a)}>
                                {envoi === a.id ? "Envoi…" : "Déposer"}
                              </button>
                            )}
                            <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-size-sm cn-button-variant-outline cn-button-variant-ghost cn-button-size-xs" title="Retirer de la liste" aria-label={`Retirer ${a.quoi} de la liste`} onClick={() => retirer(a)}>
                              <DalIcone nom="Trash" taille={14} />
                            </button>
                          </span>
                        </div>
                      );
                    })}
              </section>
            );
          })}
          {ajout}
        </div>
      </div>
      <ExportR2 client={client} />
      <EnvoyerMandat client={client} mission={mission} liste={liste} signataire={etat.membre?.nom || ""} />
      <EnvoyerLancement client={client} mission={mission} liste={liste} signataire={etat.membre?.nom || ""} />
    </>
  );
}

/* Le mail de mandat, le jour de la signature (charte terrain du 06/12/2026, règle 11) : le même encart que celui du mail
   d'après la visio. Il porte le message que le dirigeant transfère à son informatique et à son intégrateur pour nous ouvrir
   l'accès ; la ligne « Le mail de mandat du dirigeant » de la liste passe à « reçu » quand sa copie arrive. */
function EnvoyerMandat({ client, mission, liste, signataire }: { client: any; mission: any; liste: any[]; signataire: string }) {
  const mail = (mailMandat as (o: any) => { objet: string; texte: string })({ client, mission, signataire });
  const extrait = mail.texte.split("\n\n")[1] || "";
  const ligne = liste.find((a: any) => (estMandat as (a: any) => boolean)(a));
  const recu = ligne && estRecu(ligne);
  return (
    <section className="cn-card flex min-w-0 flex-col gap-3 px-4 text-sm" aria-labelledby="eq-man-env-titre">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" aria-hidden="true">
          <DalIcone nom="Email" taille={16} />
        </span>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="eq-man-env-titre">Envoyer le mail de mandat</h3>
          <p>
            {recu
              ? `La copie de son message à son informatique et à son intégrateur est arrivée${ligne.recu_le ? ` le ${le(ligne.recu_le)}` : ""}.`
              : "Le jour de la signature : le message que le dirigeant transfère à son informatique et à son intégrateur pour nous ouvrir l'accès (l'export réel, un compte, le serveur, un échange de 30 minutes). Il s'ouvre dans Mail : relisez, puis envoyez-le vous-même."}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-lg border p-3" aria-label="Aperçu du mail">
        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <span className="w-14 shrink-0 text-muted-foreground text-xs">À</span>
          <span className="min-w-0 truncate">{client.email || "L'adresse mail du client, à taper dans Mail"}</span>
        </div>
        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <span className="w-14 shrink-0 text-muted-foreground text-xs">Objet</span>
          <span className="min-w-0 truncate">{mail.objet}</span>
        </div>
        <p className="text-pretty text-muted-foreground text-sm">{extrait}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" onClick={() => naviguer(`/mail?man=${client.id}`)}>
          <DalIcone nom="Send" taille={14} />
          <span>Ouvrir le mail prêt</span>
        </button>
        <span className="text-pretty text-muted-foreground text-sm">S&apos;ouvre dans Mail : relisez et envoyez de votre boîte.</span>
      </div>
    </section>
  );
}

/* L'encart d'envoi du compte rendu (./dal-envoi.css), pour le mail d'après la visio : il s'ouvre dans Mail, Teo l'envoie. */
function EnvoyerLancement({ client, mission, liste, signataire }: { client: any; mission: any; liste: any[]; signataire: string }) {
  const mail = (mailLancement as (o: any) => { objet: string; texte: string })({ client, mission, attendus: liste, signataire });
  /* le premier paragraphe après « Bonjour … » : les titres du mail ne s'y coupent pas */
  const extrait = mail.texte.split("\n\n")[1] || "";
  return (
    <section className="cn-card flex min-w-0 flex-col gap-3 px-4 text-sm" aria-labelledby="eq-lan-env-titre">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap cn-badge-variant-outline gap-1" aria-hidden="true">
          <DalIcone nom="Email" taille={16} />
        </span>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="eq-lan-env-titre">Envoyer le planning et la liste</h3>
          <p>
            {mission?.debut
              ? "Le mail d'après la visio : les dates, le planning, les documents encore attendus, la confidentialité et un mot pour ses équipes. Il s'ouvre dans Mail : relisez, puis envoyez-le vous-même."
              : "Fixez d'abord le premier jour sur place (Avant l'audit, « Dates et équipe ») : le mail dira les dates et le planning."}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-lg border p-3" aria-label="Aperçu du mail">
        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <span className="w-14 shrink-0 text-muted-foreground text-xs">À</span>
          <span className="min-w-0 truncate">{client.email || "L'adresse mail du client, à taper dans Mail"}</span>
        </div>
        <div className="relative flex w-full items-center gap-3 border-b px-1 py-2.5 text-left text-sm last:border-b-0 hover:bg-muted/50">
          <span className="w-14 shrink-0 text-muted-foreground text-xs">Objet</span>
          <span className="min-w-0 truncate">{mail.objet}</span>
        </div>
        <p className="text-pretty text-muted-foreground text-sm">{extrait}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cn-button-variant-outline cn-button-size-sm" disabled={!mission?.debut} onClick={() => naviguer(`/mail?lan=${client.id}`)}>
          <DalIcone nom="Send" taille={14} />
          <span>Ouvrir le mail prêt</span>
        </button>
        <span className="text-pretty text-muted-foreground text-sm">S&apos;ouvre dans Mail : relisez et envoyez de votre boîte.</span>
      </div>
    </section>
  );
}

export const CLE_A_RECEVOIR = "a-recevoir";
