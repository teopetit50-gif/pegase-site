import React from "react";
import { BOITES, centre, Fenetre, Morceau, surScene, Vue } from "../../kit/omega";
import { arrive, borne, Curseur, ENCRE, GRIS, T } from "../extrait/base";
import { PlanI, Recul, useI } from "../film/pieces";
import { clic, Deux, entre, fuit, glisse, main, vient } from "../travail/base";
import { F, Haut } from "./base";

/* ── La facture de Net Service, celle qu'on cherchait ── */
const Papier: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 460, height: 590, borderRadius: 14, background: "#fff", color: ENCRE, boxShadow: "0 0 0 1px rgba(40,30,20,.08), 0 40px 90px -40px rgba(70,40,18,.32)" }}>
    <T x={36} y={50} t={25} g={650} e={-0.04}>Net Service</T><T x={36} y={76} t={13.4} c={GRIS}>Entretien de bureaux</T><T x={424} y={48} t={17} g={600} a="d" e={-0.02}>Facture</T><T x={424} y={74} t={13.4} c={GRIS} a="d">9 novembre 2026</T>
    <i style={{ position: "absolute", left: 36, top: 108, width: 388, height: 1, background: "#ece7e1" }} />
    <T x={36} y={134} t={13} c={GRIS}>Pour</T><T x={36} y={156} t={15.6} g={550}>Maison Laurent SAS</T><T x={250} y={134} t={13} c={GRIS}>Votre commande</T><T x={250} y={156} t={15.6} g={550}>BC-0409</T>
    <i style={{ position: "absolute", left: 36, top: 192, width: 388, height: 36, borderRadius: 8, background: "#f8f5f1" }} /><T x={50} y={210} t={12.8} c="#7d7a76" g={500}>Prestation</T><T x={410} y={210} t={12.8} c="#7d7a76" g={500} a="d">Montant</T>
    {[["Entretien des bureaux", "240,00 €"], ["Produits d’entretien", "25,00 €"]].map(([a, m], k) => <React.Fragment key={a}><T x={50} y={256 + k * 48} t={15.6}>{a}</T><T x={410} y={256 + k * 48} t={15.6} g={500} a="d">{m}</T><i style={{ position: "absolute", left: 36, top: 280 + k * 48, width: 388, height: 1, background: "#f0ece7" }} /></React.Fragment>)}
    {[["Total hors taxes", "265,00 €"], ["TVA 20 %", "53,00 €"]].map(([a, m], k) => <React.Fragment key={a}><T x={226} y={360 + k * 30} t={14} c="#6d6a67">{a}</T><T x={410} y={360 + k * 30} t={14} c="#4d4b49" a="d">{m}</T></React.Fragment>)}
    <i style={{ position: "absolute", left: 226, top: 418, width: 198, height: 58, borderRadius: 11, background: "#fdf3ec" }} /><T x={242} y={447} t={14.4} g={550}>À payer</T><T x={410} y={447} t={23} g={650} e={-0.035} a="d">318,00 €</T>
    <i style={{ position: "absolute", left: 36, top: 512, width: 388, height: 1, background: "#ece7e1" }} /><T x={36} y={542} t={13.4} c={GRIS}>À régler avant le 23 novembre 2026</T>
  </div>
);

/* ── Elle entre dans la fenêtre de l'accueil : deux étapes seules, un clic, quatre de plus. Puis les suivantes, toutes classées. ── */
const V = { s: 1.09, x: 182, y: 130 }, PX = 922, D = 1210, SUIVANTES = ["cloture-dumas", "cloture-vidal", "cloture-bertin"];
export const Facture: React.FC = () => {
  const t = useI(), A = F.facture, S = F.suite, Z = F.rien; if (t < A || t >= Z) return null;
  const E = A + 58, C = A + 176, L = [A + 99, A + 122, C + 3, C + 15, C + 24, C + 33], S3 = [S, S + 33, S + 66];
  const e = entre(t, A), p = glisse(t, E), [dx, dy] = surScene(V, ...centre("cloture-c1")), s = Math.pow(0.05, p) * (1 + 0.3 * e), cx = PX + (dx - PX) * p, cy = 360 + (dy - 360) * p, vu = borne((t - E - 9) / 3.4), monde = S3.reduce((x, d) => x - D * glisse(t, d), 0);
  const b = BOITES["cloture-bouton"], c = centre("cloture-bouton"), [bx, by] = surScene(V, c[0] + 40, c[1] + 5), m = main(t, [[0, 0, 1150, 790], [A + 142, A + 168, bx, by], [C + 8, C + 32, 1190, 790]]);
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}>
    {vu > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, transform: `translateX(${monde}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, opacity: vu, transformOrigin: `${dx}px ${dy}px`, transform: `scale(${1 + 0.34 * entre(t, E + 9)})` }}>
        <Fenetre nom="cloture-0" {...V} etats={L.map((d, k) => [`cloture-${k + 1}`, borne((t - d) / 1.2)])}>
          <i style={{ position: "absolute", left: b.x, top: b.y, width: b.l, height: b.h, borderRadius: 6, background: "#000", opacity: 0.22 * clic(t, C) }} />
          {L.map((d, k) => t > d && t < d + 14 ? <Morceau key={k} nom="cloture-case" en={`cloture-c${k + 1}`} o={borne((t - d) / 2)} k={0.5 + 0.5 * arrive(t, d, 7)} ox="50% 54%" /> : null)}
        </Fenetre></div>
      {SUIVANTES.map((n, k) => t > S3[k] + 1 && t < (S3[k + 1] ?? Z) + 22 ? <Fenetre key={n} nom={n} {...V} x={V.x + D * (k + 1)} /> : null)}
    </div>}
    {t < E + 14 && <div style={{ position: "absolute", left: 0, top: 0, width: 460, height: 590, transformOrigin: "230px 295px", transform: `translate(${cx - 230}px,${cy - 295 + 90 * e}px) scale(${s})`, opacity: borne((t - A + 0.6) / 2.6) * (1 - borne((t - E - 10.5) / 2.5)) }}><Papier /></div>}
    <Deux de={A + 4} a={E} x={84} y={286} t={66} un="Une facture arrive" deux="le 9 novembre." retard={9} />
    <Haut de={E + 24} a={A + 146} mots={[["Omega", 0], ["la", 4], ["lit", 6]]} cle="et la rapproche." q={12} />
    <Haut de={A + 152} a={C + 16} mots={[["Vous", 0]]} cle="confirmez." q={5} />
    <Haut de={C + 22} a={S + 4} mots={[["Elle", 0], ["est", 3], ["classée", 5.5]]} cle="le jour même." q={13} />
    <Haut de={S + 10} a={Z + 20} mots={[["Et", 0], ["les", 2.5], ["suivantes", 5]]} cle="aussi." q={12} />
    {m.y < 775 && <Curseur x={m.x} y={m.y} k={0.66 - 0.08 * clic(t, C)} />}
  </Recul></PlanI>;
};

/* ── Le 30 : la trésorerie du mois, à sa place. Le graphique se trace, puis plus rien ne bouge. ── */
const W = { s: 1.16, x: 174.8, y: 128 };
export const Sait: React.FC = () => {
  const t = useI(), A = F.sait, Z = F.aussi; if (t < A || t >= Z) return null;
  const x = borne((t - A - 11) / 27), q = x * x * x * (10 - 15 * x + 6 * x * x), b = BOITES.mois;
  return <PlanI de={A} a={Z}><Recul s={fuit(t, Z)}><div style={{ position: "absolute", inset: 0, transform: `translateY(${vient(t, A)}px)` }}>
    <Fenetre nom="mois-vide" {...W}>{q > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: b.l, height: b.h, clipPath: q < 1 ? `inset(0 ${(1 - q) * 66}% 0 0)` : undefined }}><Vue nom="mois" /></div>}</Fenetre>
    <Haut de={A + 5} a={Z + 20} mots={[["Vous", 0], ["savez", 3]]} cle="où vous en êtes." q={10} /></div></Recul></PlanI>;
};
