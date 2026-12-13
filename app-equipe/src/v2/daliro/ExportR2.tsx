/* ═════════════════════════════════════════════════════════════════════
   Lot 6 · la vente (point 24) : l'export réel du prospect, à J-5 de la R2, dans Pièces › À recevoir.

   Même encart que les mails du lancement et du mandat juste en dessous : l'encart d'envoi du compte rendu de Daliro
   (./dal-envoi.css, dal-env-*), copié d'espace2 sans retouche. Il dit où en est l'export (à demander, demandé, à
   relancer, en retard, reçu), ajoute la ligne « L'export réel, à J-5 de la R2 » à la liste au-dessus, puis prépare la
   demande ou la relance : une relance « à valider » du module Relances, qui s'ouvre dans la page Mail (mail?relance=…).
   La personne relit et envoie de sa boîte ; l'envoi est noté dans le suivi comme toute relance. Rien ne part seul.
   La logique : src/lib/export-r2.js.
   ═════════════════════════════════════════════════════════════════════ */

import { useMemo } from "react";
import { naviguer } from "../lien";
import { DalIcone } from "./DalIcone";
import "./dal-envoi.css";
import { useDepot, useEtat } from "../../donnees/depot.js";
import { dire, tenter } from "../../coquille/Communs.jsx";
import { dossiers } from "../../lib/parcours.js";
import { aujourdHui } from "../../lib/dates.js";
import { exportR2, ligneExportR2, mailExportR2, relanceExportR2 } from "../../lib/export-r2.js";

export function ExportR2({ client }: { client: any }) {
  const etat = useEtat() as any;
  const depot = useDepot() as any;
  const dossier = useMemo(() => dossiers(etat).get(client.id) || null, [etat, client.id]);
  const e = (exportR2 as (c: any, d: any, r: any[]) => any)(client, dossier, etat.relances || []);
  if (e.etat === "sans_r2" && !e.ligne) return null;

  const signataire = etat.membre?.nom || "";
  const mail = (mailExportR2 as (o: any) => { objet: string; texte: string })({ client, rdv: e.rdv, relance: e.demande, signataire });
  const extrait = mail.texte.split("\n\n")[1] || "";
  const recu = e.etat === "recu";

  const ajouter = () => tenter(() => depot.ajouterAttendus(client.id, [ligneExportR2()]), "« L'export réel, à J-5 de la R2 » ajouté à « À recevoir »");
  const preparer = async () => {
    if (e.aFaire) return naviguer(`/mail?relance=${e.aFaire.id}`);
    const deja = (etat.relances || []).find((r: any) => r.client_id === client.id && r.jour === aujourdHui() && !r.supprime_le && r.statut !== "remplacee");
    if (deja) {
      return dire(
        deja.statut === "a_valider"
          ? "Une relance est déjà prête pour lui aujourd'hui (Aujourd'hui › Relances prêtes) : ajoutez-y l'export, ou préparez celle-ci demain."
          : "Une relance lui a déjà été faite ou écartée aujourd'hui : préparez celle de l'export demain.",
        { erreur: true },
      );
    }
    const r = await tenter(() => depot.creerRelance((relanceExportR2 as (o: any) => any)({ client, e, signataire })), e.demande ? "Relance de l'export prête : relisez-la dans Mail" : "Demande de l'export prête : relisez-la dans Mail");
    if (r?.id) naviguer(`/mail?relance=${r.id}`);
  };

  return (
    <section className="dal-env eq-lan-env" aria-labelledby="eq-exp-env-titre">
      <div className="dal-env-tete">
        <span className="dal-env-pastille" aria-hidden="true">
          <DalIcone nom="Spreadsheet" taille={16} />
        </span>
        <div className="dal-env-entete">
          <h3 id="eq-exp-env-titre">{`L'export réel, à J-5 de la R2 · ${e.titre}`}</h3>
          <p>{e.detail}</p>
        </div>
      </div>
      {recu ? null : (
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
      )}
      {recu ? null : (
        <div className="dal-env-pied">
          {e.ligne ? (
            <button type="button" className="dal-env-bouton" onClick={() => void preparer()}>
              <DalIcone nom="Send" taille={14} />
              <span>{e.aFaire ? "Ouvrir le mail prêt" : e.demande ? "Préparer la relance" : "Préparer la demande"}</span>
            </button>
          ) : (
            <button type="button" className="dal-env-bouton" onClick={() => void ajouter()}>
              <DalIcone nom="Plus" taille={14} />
              <span>Ajouter à « À recevoir »</span>
            </button>
          )}
          <span className="dal-env-note">
            {e.ligne ? "Rangé dans les relances, puis ouvert dans Mail : relisez et envoyez de votre boîte." : "La ligne se dépose ensuite comme les autres documents."}
          </span>
        </div>
      )}
    </section>
  );
}
