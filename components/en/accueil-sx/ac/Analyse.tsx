/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Analyse.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { CSSProperties } from "react";
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien } from "@/components/accueil-sx/ac/Bloc";
import Tete from "@/components/accueil-sx/ac/Tete";

/* ══════════════════════════════════════════════════════════════════════
   Voyez le problème avant qu'il vous coûte (27/12/2026).
   À gauche une question et sa réponse, avec le calcul : 48 200 − 35 186 =
   13 014 €, soit 27 % de 48 200. À droite, les deux dérives.
   ══════════════════════════════════════════════════════════════════════ */

const ACHAT = [4.1, 4.1, 4.2, 4.5, 4.7, 5.0, 5.3];
const VENTE = 6.2;
const MOIS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const X = (i: number) => 14 + i * 72;
const Y = (v: number) => 150 - (v - 3.6) * 48;
const LIGNE = ACHAT.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v).toFixed(1)}`).join("");

/** les commandes d'un client, en jours depuis le 1er juillet */
const COMMANDES: [number, string][] = [
  [2, "Jul 3"],
  [16, ""],
  [30, "Jul 31"],
  [45, ""],
  [62, "Sep 1"],
  [85, ""],
  [118, "Oct 27"],
];

export default function Analyse() {
  return (
    <Bloc id="analyse" nom="analyse">
      <Tete pastille="It analyzes" titre="See the problem before it costs you." suite="Omega checks your numbers every day." />
      <div className="ac-analyse-rang" data-ac-scene="analyse">
        <article className="ac-question">
          <Reduit ecran={560} marges={72}>
            <div className="ac-echange" aria-hidden="true">
              <p className="moi">Why did my margin drop in November?</p>
              <div className="ac-fen">
                <p>
                   It went from 31% to <b>27%</b>. Your tile supplier raised prices by 14% in October, and your selling price hasn&apos;t moved. </p>
                <dl>
                  <div>
                    <dt>November sales</dt>
                    <dd>€48,200</dd>
                  </div>
                  <div>
                    <dt>November purchases</dt>
                    <dd>€35,186</dd>
                  </div>
                  <div>
                    <dt>Margin</dt>
                    <dd>€13,014, or 27%</dd>
                  </div>
                </dl>
                <div className="ac-gestes">
                  <span className="ac-noir">Update the prices</span>
                  <span className="ac-blanc">See invoices</span>
                </div>
              </div>
            </div>
          </Reduit>
          <div className="ac-legende">
            <h3>Got a question?</h3>
            <p>Ask it as you&apos;d ask a colleague. The answer comes with the math.</p>
          </div>
        </article>
        <div className="ac-derives">
          <article>
            <div className="ac-legende">
              <h3>A shrinking margin</h3>
              <p>Your supplier raised prices, yours didn&apos;t move.</p>
            </div>
            <Reduit ecran={500} marges={72}>
              <svg className="ac-courbe" viewBox="0 0 500 190" aria-hidden="true">
                <path className="aire" d={`${LIGNE}L${X(6)} ${Y(VENTE)}L${X(0)} ${Y(VENTE)}Z`} />
                <path className="vente" d={`M${X(0)} ${Y(VENTE)}H${X(6)}`} />
                <path className="achat" pathLength={1} d={LIGNE} />
                <circle className="arrivee" cx={X(6)} cy={Y(ACHAT[6])} r="5" />
                <text x={X(0)} y={Y(VENTE) - 10}>
                   Selling price €6.20 </text>
                <text x={X(0)} y={Y(ACHAT[0]) + 24}>
                   Purchase price €4.10 </text>
                <text className="arrivee" x={X(6)} y={Y(ACHAT[6]) + 24} textAnchor="end">
                   €5.30 </text>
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
              <h3>A customer drifting away</h3>
              <p>They order less often than before.</p>
            </div>
            <Reduit ecran={500} marges={72}>
              <div className="ac-rythme" aria-hidden="true">
                {COMMANDES.map(([jour, date], i) => (
                  <span key={jour} style={{ "--x": jour / 178, "--i": i } as CSSProperties}>
                    {date ? <small>{date}</small> : null}
                  </span>
                ))}
                <em style={{ "--x": 1 } as CSSProperties}>
                  <small>Nothing for two months</small>
                </em>
              </div>
            </Reduit>
          </article>
        </div>
      </div>
      <div className="ac-pied-lien">
        <Lien href="/en/il-analyse">See everything Omega analyzes</Lien>
      </div>
    </Bloc>
  );
}
