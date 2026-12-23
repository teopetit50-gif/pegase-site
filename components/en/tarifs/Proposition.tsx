"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/Proposition.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 3 · la proposition en quatre cartes (22/12/2026)

   Troisième dessin. Teo a refusé les deux premiers : la caméra qui zoomait
   dans un document (xevrion · feature-spotlight), puis la liste ouvrante à
   côté d'une feuille (kedhareswer · dot-matrix-feature-accordion). Les deux
   avaient la même forme, une liste à gauche et un document à droite.

   Repris de 21st.dev : systra-tools · lifted-step-deck. Quatre cartes grises
   côte à côte, un grand mot pâle en haut, le nom en bas ; celle qu'on
   regarde se lève hors de la rangée, devient blanche, ouvre son image et
   déplie sa phrase, sur un quadrillage léger. La rangée ne bouge pas : la
   carte est posée hors du flux et monte dans l'air au-dessus d'elle.
   Écarts :
   · le grand mot dit quand cette partie se paie (« Par mois », « Une
     fois ») à la place d'un numéro : la section d'avant et celle d'après
     sont déjà numérotées ;
   · les photos deviennent des dessins faits ici, un par partie ;
   · une carte est toujours levée, et la suivante prend le tour toute seule
     jusqu'à ce que le lecteur survole ou clique ;
   · sous 960 px il n'y a ni survol ni place pour monter : les cartes sont
     toutes ouvertes, en carré sur une tablette, à glisser du doigt sur un
     téléphone.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Check, Plus } from "lucide-react";
import Pastille from "@/components/charte/Pastille";
import { PROPOSITION } from "@/components/en/tarifs/textes";

const TOUR = 4500; // ms entre deux cartes, tant que personne n'a touché

const D = PROPOSITION.dessins;

function Resultat() {
  return (
    <div className="tf-d-fiche">
      <p className="tf-d-tete">
        {D.resultat.titre} <span>{D.resultat.exemple}</span>
      </p>
      {D.resultat.points.map((p, i) => (
        <p key={p} className="tf-d-rang" style={{ "--i": i } as CSSProperties}>
          <span className="tf-d-case">
            <Check className="size-2.5" strokeWidth={3.5} />
          </span>
          {p}
        </p>
      ))}
    </div>
  );
}

/* l'équipe grandit d'un mois à l'autre, le forfait reste le même */
const EQUIPE = [3, 5, 8];
function Forfait() {
  return (
    <div className="tf-d-mois">
      <p className="tf-d-note">{D.forfait.equipe}</p>
      <div className="tf-d-cols">
        {EQUIPE.map((n, i) => (
          <span key={n} className="tf-d-col">
            {Array.from({ length: n }, (_, k) => (
              <i key={k} style={{ "--i": i * 2 + k } as CSSProperties} />
            ))}
          </span>
        ))}
      </div>
      <p className="tf-d-note tf-d-note--noir">{D.forfait.forfait}</p>
      <div className="tf-d-cols">
        {EQUIPE.map((n, i) => (
          <b key={n} className="tf-d-plat" style={{ "--i": i } as CSSProperties} />
        ))}
      </div>
      <div className="tf-d-cols tf-d-note">
        {D.forfait.mois.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

function Taches() {
  return (
    <div className="tf-d-fiche">
      {D.taches.map((t, i) => (
        <p key={t.nom} className="tf-d-rang tf-d-rang--choix" style={{ "--i": i } as CSSProperties}>
          {t.nom}
          <span className="tf-d-bascule" data-mis={t.mis} />
        </p>
      ))}
    </div>
  );
}

/* trois durées qui se suivent, chacune finie par sa date */
function Installation() {
  return (
    <div className="tf-d-frise">
      {D.installation.map((nom, i) => (
        <div key={nom} className="tf-d-duree" style={{ "--i": i } as CSSProperties}>
          <span>{nom}</span>
          <i />
        </div>
      ))}
    </div>
  );
}

const DESSINS: Record<string, ReactNode> = {
  resultat: <Resultat />,
  forfait: <Forfait />,
  taches: <Taches />,
  installation: <Installation />,
};

export default function Proposition() {
  const parties = PROPOSITION.parties;
  const [levee, setLevee] = useState(0);
  const [main, setMain] = useState(false); // le lecteur a pris la main : plus de tour automatique
  const [visible, setVisible] = useState(false);
  const rangee = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = rangee.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (main || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setLevee((n) => (n + 1) % parties.length), TOUR);
    return () => clearTimeout(t);
  }, [main, visible, levee, parties.length]);

  const lever = (i: number) => {
    setMain(true);
    setLevee(i);
  };

  return (
    <div className="tf-proposition">
      <header className="tf-p-tete">
        <div>
          <Pastille>{PROPOSITION.pastille}</Pastille>
          <h2 className="ch-titre">
            {PROPOSITION.titre}
            {" "}
            <br className="br-titre" />
            <span>{PROPOSITION.suite}</span>
          </h2>
        </div>
        <p className="ch-chapo">{PROPOSITION.chapo}</p>
      </header>

      <ul ref={rangee} className="tf-p-rangee">
        {parties.map((p, i) => (
          <li key={p.cle} className="tf-p-place" data-levee={i === levee}>
            <span aria-hidden className="tf-p-sol" />
            <article
              className="tf-p-carte"
              tabIndex={0}
              onMouseEnter={() => lever(i)}
              onFocus={() => lever(i)}
              onClick={() => lever(i)}
            >
              <span aria-hidden className="tf-p-mot">
                {p.mot}
              </span>
              <div aria-hidden className="tf-p-image">
                <span className="tf-p-etiquette">{p.mot}</span>
                {DESSINS[p.cle]}
              </div>
              <span aria-hidden className="tf-p-plus">
                <Plus className="size-4" strokeWidth={1.8} />
              </span>
              <h3 className="tf-p-nom">{p.titre}</h3>
              <p className="tf-p-texte">{p.texte}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
