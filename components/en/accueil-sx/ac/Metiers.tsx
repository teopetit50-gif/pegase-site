/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Metiers.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { CSSProperties } from "react";
import { Reduit } from "@/components/ui/Reduit";
import Bloc, { Lien } from "@/components/accueil-sx/ac/Bloc";
import Tete from "@/components/accueil-sx/ac/Tete";
import { METIERS_ACCUEIL, type MetierAccueil, type Vue } from "@/components/en/accueil-sx/ac/donnees-metiers";

/* Omega connaît votre métier : on choisit le sien, et le logiciel change de
   menu, de mots et d'écran. Les huit fenêtres sont dans la page servie ; le
   moteur montre celle du métier choisi. */

function Dessin({ vue }: { vue: Vue }) {
  if (vue.type === "barres")
    return (
      <ul className="ac-barres">
        {vue.lignes.map((l, i) => (
          <li key={l.nom} className={l.alerte ? "alerte" : undefined} style={{ "--p": l.part / 100, "--i": i } as CSSProperties}>
            <strong>{l.nom}</strong>
            <span>{l.note}</span>
            <u>
              <i />
            </u>
            <small>{l.part}%</small>
            <b>{l.valeur}</b>
          </li>
        ))}
      </ul>
    );
  if (vue.type === "planning")
    return (
      <div className="ac-planning" style={{ "--cols": vue.tetes.length } as CSSProperties}>
        <div className="tetes">
          <span />
          {vue.tetes.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {vue.lignes.map((l, i) => (
          <div key={l.nom} style={{ "--i": i } as CSSProperties}>
            <strong>{l.nom}</strong>
            {l.blocs.map(([de, a, texte, ton]) => (
              <span key={de} className={ton} style={{ gridColumn: `${de + 2} / ${a + 2}` }}>
                {texte}
              </span>
            ))}
          </div>
        ))}
      </div>
    );
  return (
    <table className="ac-tableau">
      <thead>
        <tr>
          {vue.colonnes.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {vue.lignes.map((l, i) => (
          <tr key={l[0]} style={{ "--i": i } as CSSProperties}>
            {l.map((c, k) => (
              <td key={k}>{c}</td>
            ))}
          </tr>
        ))}
        {vue.total ? (
          <tr className="total">
            {vue.total.map((c, k) => (
              <td key={k}>{c}</td>
            ))}
          </tr>
        ) : null}
      </tbody>
    </table>
  );
}

function Fenetre({ m, la }: { m: MetierAccueil; la: boolean }) {
  return (
    <div className={`ac-fen ac-metier${la ? " la" : ""}`} data-ac-vue>
      <aside>
        <strong>{m.societe}</strong>
        {m.menu.map((x, i) => (
          <span key={x} className={i === 0 ? "la" : undefined}>
            {x}
          </span>
        ))}
      </aside>
      <div className="corps">
        <h3>{m.titre}</h3>
        <p>{m.sousTitre}</p>
        <Dessin vue={m.vue} />
        <div className="ac-omega">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-pegase.png" alt="" width={16} height={16} />
          <span>{m.omega}</span>
        </div>
      </div>
    </div>
  );
}

export default function Metiers() {
  return (
    <Bloc id="metiers" nom="metiers">
      <Tete pastille="Industries" titre="Omega knows your trade." suite="Your words, your screens, your rules." />
      <div className="ac-choix" role="group" aria-label="Choose your trade" data-ac-onglets="metiers" data-gutter-guide="bottom">
        {METIERS_ACCUEIL.map((m, i) => (
          <button key={m.nom} type="button" aria-pressed={i === 0}>
            {m.nom}
          </button>
        ))}
      </div>
      <div className="ac-metier-rang">
        <div className="ac-metier-texte">
          <div data-ac-vues="metiers">
            {METIERS_ACCUEIL.map((m, i) => (
              <p key={m.nom} className={i === 0 ? "la" : undefined} data-ac-vue>
                {m.texte}
              </p>
            ))}
          </div>
          <div className="ac-metier-pied">
            <p>Don&apos;t see your trade? We set Omega up for it with you.</p>
            <Lien href="/en/metiers">See the trades</Lien>
          </div>
        </div>
        <Reduit ecran={900} marges={0} tablette>
          <div className="ac-scene ac-metier-scene" data-ac-vues="metiers" data-ac-scene="metiers" aria-hidden="true">
            {METIERS_ACCUEIL.map((m, i) => (
              <Fenetre key={m.nom} m={m} la={i === 0} />
            ))}
          </div>
        </Reduit>
      </div>
    </Bloc>
  );
}
