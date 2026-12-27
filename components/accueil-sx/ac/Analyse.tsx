import type { CSSProperties } from "react";
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien } from "./Bloc";
import Tete from "./Tete";

/* ══════════════════════════════════════════════════════════════════════
   Voyez le problème avant qu'il vous coûte (27/12/2026).
   À gauche une question et sa réponse, avec le calcul : 48 200 − 35 186 =
   13 014 €, soit 27 % de 48 200. À droite, les deux dérives.
   ══════════════════════════════════════════════════════════════════════ */

const ACHAT = [4.1, 4.1, 4.2, 4.5, 4.7, 5.0, 5.3];
const VENTE = 6.2;
// en:retirer-debut
const MOIS = ["Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."];
// en:retirer-fin
// en:ajouter const MOIS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const X = (i: number) => 14 + i * 72;
const Y = (v: number) => 150 - (v - 3.6) * 48;
const LIGNE = ACHAT.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v).toFixed(1)}`).join("");

/** les commandes d'un client, en jours depuis le 1er juillet */
const COMMANDES: [number, string][] = [
  [2, "3 juil."],
  [16, ""],
  [30, "31 juil."],
  [45, ""],
  [62, "1er sept."],
  [85, ""],
  [118, "27 oct."],
];

export default function Analyse() {
  return (
    <Bloc id="analyse" nom="analyse">
      <Tete pastille="Il analyse" titre="Voyez le problème avant qu'il vous coûte." suite="Omega regarde vos chiffres tous les jours." />
      <div className="ac-analyse-rang" data-ac-scene="analyse">
        <article className="ac-question">
          <Reduit ecran={560} marges={72}>
            <div className="ac-echange" aria-hidden="true">
              <p className="moi">Pourquoi ma marge a baissé en novembre ?</p>
              <div className="ac-fen">
                <p>
                  Elle est passée de 31 % à <b>27 %</b>. Votre fournisseur de carrelage a augmenté de 14 % en octobre, et votre prix de vente
                  n&apos;a pas bougé.
                </p>
                <dl>
                  <div>
                    <dt>Ventes de novembre</dt>
                    <dd>48 200 €</dd>
                  </div>
                  <div>
                    <dt>Achats de novembre</dt>
                    <dd>35 186 €</dd>
                  </div>
                  <div>
                    <dt>Marge</dt>
                    <dd>13 014 €, soit 27 %</dd>
                  </div>
                </dl>
                <div className="ac-gestes">
                  <span className="ac-noir">Mettre les prix à jour</span>
                  <span className="ac-blanc">Voir les factures</span>
                </div>
              </div>
            </div>
          </Reduit>
          <div className="ac-legende">
            <h3>Une question ?</h3>
            <p>Posez-la comme à un collègue. La réponse arrive avec le calcul.</p>
          </div>
        </article>
        <div className="ac-derives">
          <article>
            <div className="ac-legende">
              <h3>Une marge qui fond</h3>
              <p>Le fournisseur a augmenté, votre prix n&apos;a pas bougé.</p>
            </div>
            <Reduit ecran={500} marges={72}>
              <svg className="ac-courbe" viewBox="0 0 500 190" aria-hidden="true">
                <path className="aire" d={`${LIGNE}L${X(6)} ${Y(VENTE)}L${X(0)} ${Y(VENTE)}Z`} />
                <path className="vente" d={`M${X(0)} ${Y(VENTE)}H${X(6)}`} />
                <path className="achat" pathLength={1} d={LIGNE} />
                <circle className="arrivee" cx={X(6)} cy={Y(ACHAT[6])} r="5" />
                <text x={X(0)} y={Y(VENTE) - 10}>
                  Prix de vente 6,20 €
                </text>
                <text x={X(0)} y={Y(ACHAT[0]) + 24}>
                  Prix d&apos;achat 4,10 €
                </text>
                <text className="arrivee" x={X(6)} y={Y(ACHAT[6]) + 24} textAnchor="end">
                  5,30 €
                </text>
                {MOIS.map((m, i) => (
                  <text key={m} className="mois" x={X(i)} y="184" textAnchor={i === 0 ? "start" : i === 6 ? "end" : "middle"}>
                    {m}
                  </text>
                ))}
              </svg>
            </Reduit>
          </article>
          <article>
            <div className="ac-legende">
              <h3>Un client qui s&apos;éloigne</h3>
              <p>Il commande moins souvent qu&apos;avant.</p>
            </div>
            <Reduit ecran={500} marges={72}>
              <div className="ac-rythme" aria-hidden="true">
                {COMMANDES.map(([jour, date], i) => (
                  <span key={jour} style={{ "--x": jour / 178, "--i": i } as CSSProperties}>
                    {date ? <small>{date}</small> : null}
                  </span>
                ))}
                <em style={{ "--x": 1 } as CSSProperties}>
                  <small>Rien depuis deux mois</small>
                </em>
              </div>
            </Reduit>
          </article>
        </div>
      </div>
      <div className="ac-pied-lien">
        <Lien href="/il-analyse">Voir tout ce qu&apos;Omega analyse</Lien>
      </div>
    </Bloc>
  );
}
