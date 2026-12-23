"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/FaqCartes.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 5 · les questions en cartes (22/12/2026)

   Repris d'AetherFlow (modèle acheté par Teo, 21st.dev), section
   « Frequently Asked Questions ». Même ossature : titre centré ; à gauche
   une carte par question, séparées, avec un rond « + » à droite ; la carte
   ouverte devient blanche, son rond devient noir et une lueur passe sous
   elle ; à droite, un encart noir éclairé dans un coin, avec un bouton
   blanc. Une seule question ouverte à la fois, la première au départ.
   Écarts voulus : la lueur violette devient bleue, l'encart noir devient
   blanc à panneau bleu clair (Teo, 23/12) et garde le bouton de la charte,
   il suit la lecture sur un grand écran.
   La version sur deux colonnes (21/12) est dans l'historique git.
   ══════════════════════════════════════════════════════════════════════ */
import { useId, useState } from "react";
import Pastille from "@/components/charte/Pastille";
import Bouton from "@/components/charte/Bouton";
import { FAQ } from "@/components/en/tarifs/textes";

export default function FaqCartes() {
  const [ouverte, setOuverte] = useState(0);
  const base = useId();

  return (
    <div className="tf-q">
      <header>
        <Pastille>{FAQ.pastille}</Pastille>
        <h2 className="ch-titre">{FAQ.titre}</h2>
      </header>

      <div className="tf-q-corps">
        <ul>
          {FAQ.questions.map((item, i) => {
            const on = i === ouverte;
            return (
              <li key={item.q} data-ouverte={on}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`${base}-${i}`} onClick={() => setOuverte(on ? -1 : i)}>
                    {item.q}
                    <span className="tf-q-signe" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${base}-${i}`} role="region" className="tf-q-reponse" inert={!on}>
                  <div>
                    <p>{item.r}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside>
          <div className="ch-teinte">
            <p className="tf-q-titre">{FAQ.chapo}</p>
            <p>{FAQ.aide}</p>
            <Bouton href={FAQ.lien.href} icone="chevron" plein>
              {FAQ.lien.texte}
            </Bouton>
          </div>
        </aside>
      </div>
    </div>
  );
}
