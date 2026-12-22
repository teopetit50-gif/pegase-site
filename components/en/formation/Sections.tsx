"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/formation/Sections.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /formation — quatre blocs de 21st.dev, un par section (22/12/2026)

   Teo, 22/12 : même charte et mêmes polices, mais des sections prises sur
   21st.dev, toutes différentes. Portés à la main, aux couleurs de la charte :
     01 PremierReflexe  clevision/shadcn-studio-bento-cards-72 (la facture
                        qui avance seule, d'une étape à l'autre)
     02 Programme       21st/mg-edu-curriculum (Videos.tsx)
     03 SixEtapes       shadcnspace/timeline-02 (la frise à grand numéro)
     04 Raisons         mohammadshehadeh/feature-08 (Hirael, MIT : la grille
                        à croix de repérage, éclairée sous le pointeur)
   Aucune apparition au défilement (charte, décision 5) : ce qui bouge est
   dans l'écran montré, s'arrête hors de vue, au premier clic, et ne
   démarre pas avec « réduire les animations ».
   Styles : app/formation/formation.css (préfixe `fo-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { Briefcase, Calculator, Check, Clapperboard, FileText, MousePointer2, Play, UserPlus } from "lucide-react";
import { ETAPES, EXTRAITS, POURQUOI, REFLEXE, VIDEOS } from "@/components/en/formation/textes";

/* Fait avancer un compteur tant que le bloc est à l'écran. `durees` : le
   temps passé sur chaque état, en millisecondes. Un choix du visiteur
   (`choisir`) arrête tout. */
function useDeroule(bloc: RefObject<HTMLElement | null>, durees: readonly number[], depart = 0) {
  const [etat, setEtat] = useState(depart);
  const [marche, setMarche] = useState(false);
  const [choisi, setChoisi] = useState(false);

  useEffect(() => {
    const el = bloc.current;
    if (!el || choisi || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const oeil = new IntersectionObserver(([vue]) => setMarche(vue.isIntersecting), { threshold: 0.35 });
    oeil.observe(el);
    return () => oeil.disconnect();
  }, [bloc, choisi]);

  useEffect(() => {
    if (!marche || choisi) return;
    const attente = window.setTimeout(() => setEtat((e) => (e + 1) % durees.length), durees[etat]);
    return () => window.clearTimeout(attente);
  }, [marche, choisi, etat, durees]);

  return {
    etat,
    marche: marche && !choisi,
    choisir: (e: number) => {
      setChoisi(true);
      setEtat(e);
    },
  };
}

/* ─── 01 · Omega prépare, vous décidez ──────────────────────────────── */
const TEMPS_FACTURE = [2600, 3800, 4200] as const;

export function PremierReflexe() {
  const bloc = useRef<HTMLDivElement>(null);
  const { etat, marche, choisir } = useDeroule(bloc, TEMPS_FACTURE, 1);
  const { facture, journal } = REFLEXE;
  const suivi = facture.etats[etat];

  return (
    <div className="fo-reflexe" ref={bloc} data-etat={etat} data-marche={marche || undefined}>
      <div className="fo-reflexe-scene" aria-hidden="true">
        <div className="fo-facture">
          <p className="fo-facture-tete">
            <FileText size={17} strokeWidth={1.7} />
            <b>{facture.nom}</b>
            <span>{facture.numero}</span>
            <em className="fo-etat" data-ton={["bleu", "ambre", "vert"][etat]}>{suivi.pastille}</em>
          </p>
          <div className="fo-facture-corps">
            <p className="fo-facture-client">
              <span>
                <b>{facture.client}</b>
                {facture.sous}
              </span>
              <span>{facture.echeance}</span>
            </p>
            <p className="fo-facture-total">{facture.total}</p>
            <ul>
              {facture.lignes.map((l) => (
                <li key={l.nom}>
                  <span>{l.nom}</span>
                  <span>{l.montant}</span>
                </li>
              ))}
            </ul>
            <ol className="fo-jalons">
              {facture.jalons.map((j, i) => (
                <li key={j} data-fait={i < etat || etat === 2 || undefined} data-cours={i === etat || undefined}>
                  <i>
                    <Check size={11} strokeWidth={3.4} />
                  </i>
                  {j}
                </li>
              ))}
            </ol>
          </div>
          <p className="fo-facture-pied">
            <span>{suivi.pied}</span>
            <span className="fo-facture-bouton">
              {etat === 2 ? <Check size={15} strokeWidth={2.4} /> : null}
              {etat === 2 ? facture.fait : facture.bouton}
              <MousePointer2 className="fo-curseur" size={24} strokeWidth={1.4} />
            </span>
          </p>
        </div>

        <div className="fo-journal">
          <p className="fo-journal-tete">
            {journal.titre}
            <span>{facture.exemple}</span>
          </p>
          <ul>
            <li data-vif="oui">
              <span>
                <b>
                  {facture.nom} {facture.numero}
                </b>
                {facture.client}
              </span>
              <em className="fo-etat" data-ton={["bleu", "ambre", "vert"][etat]}>{suivi.pastille}</em>
            </li>
            {journal.lignes.map((l) => (
              <li key={l.nom}>
                <span>
                  <b>{l.nom}</b>
                  {l.detail}
                </span>
                <em className="fo-etat" data-ton={l.ton}>{l.etat}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="fo-reflexe-pas">
        {REFLEXE.cartes.map((c, i) => (
          <li key={c.titre} data-actif={i === etat || undefined}>
            <h3>
              <button type="button" aria-pressed={i === etat} onClick={() => choisir(i)}>
                {c.titre}
              </button>
            </h3>
            <p>{c.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ─── 03 · les six étapes ───────────────────────────────────────────── */
const TEMPS_ETAPES = [5200, 5200, 5200, 5200, 5200, 5200] as const;

function geste(id: string) {
  return VIDEOS.roles.flatMap((r) => r.gestes).find((g) => g.id === id);
}

function Vignette({ id }: { id: string }) {
  return (
    <span className="fo-vignette">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${EXTRAITS.dossier}/${id}.jpg`} alt="" loading="lazy" width={1200} height={676} />
      <Play size={13} fill="currentColor" strokeWidth={0} />
    </span>
  );
}

/* Ce que l'étape laisse à l'écran. */
function EcranEtape({ rang }: { rang: number }) {
  const { dossier, regles, videos, essai, envois, nouveaute } = ETAPES.ecrans;
  switch (rang) {
    case 0:
      return (
        <div className="fo-fiche">
          <p className="fo-fiche-tete">{dossier.titre}</p>
          <ul>
            {dossier.lignes.map((l) => (
              <li key={l}>
                <i className="fo-coche">
                  <Check size={13} strokeWidth={3} />
                </i>
                <b>{l}</b>
                <em className="fo-etat" data-ton="vert">{dossier.etat}</em>
              </li>
            ))}
          </ul>
        </div>
      );
    case 1:
      return (
        <div className="fo-fiche">
          <p className="fo-fiche-tete">{regles.titre}</p>
          <ul>
            {regles.lignes.map((l) => (
              <li key={l.nom}>
                <b>{l.nom}</b>
                <em className="fo-qui">{l.qui}</em>
              </li>
            ))}
          </ul>
        </div>
      );
    case 2:
      return (
        <div className="fo-fiche">
          <p className="fo-fiche-tete">{videos.titre}</p>
          <ul>
            {["banque", "fournisseur", "relances"].map((id) => (
              <li key={id}>
                <Vignette id={id} />
                <b>{geste(id)?.titre}</b>
              </li>
            ))}
          </ul>
        </div>
      );
    case 3:
      return (
        <div className="fo-fiche">
          <p className="fo-fiche-tete">
            {essai.titre}
            <span>{essai.client}</span>
          </p>
          <p className="fo-fiche-message">{essai.message}</p>
          <p className="fo-fiche-pied">
            <em className="fo-etat" data-ton="ambre">{essai.note}</em>
            <span className="fo-fiche-bouton">{essai.bouton}</span>
          </p>
        </div>
      );
    case 4:
      return (
        <div className="fo-fiche">
          <ul>
            <li className="fo-fiche-grand">
              <b>{envois.titre}</b>
              <em className="fo-etat" data-ton="vert">{envois.etat}</em>
              <span className="fo-bascule" />
            </li>
            {envois.lignes.map((l) => (
              <li key={l.nom}>
                <b>{l.nom}</b>
                <em className="fo-etat" data-ton="gris">{l.etat}</em>
              </li>
            ))}
          </ul>
        </div>
      );
    default:
      return (
        <div className="fo-fiche">
          <p className="fo-fiche-tete">{nouveaute.titre}</p>
          <div className="fo-fiche-nouveau">
            <Vignette id="situation" />
            <b>{geste("situation")?.titre}</b>
            <span className="fo-fiche-bouton">{nouveaute.bouton}</span>
          </div>
        </div>
      );
  }
}

export function SixEtapes() {
  const bloc = useRef<HTMLDivElement>(null);
  const { etat, marche, choisir } = useDeroule(bloc, TEMPS_ETAPES);

  return (
    <div className="fo-etapes" ref={bloc} data-marche={marche || undefined}>
      <div className="fo-etapes-corps">
        <ol className="fo-roue">
          {ETAPES.etapes.map((e, i) => (
            <li key={e.titre} data-passe={i < etat || undefined} data-actif={i === etat || undefined}>
              <button type="button" aria-current={i === etat ? "step" : undefined} onClick={() => choisir(i)}>
                <span>{i + 1}</span>
                <b>{e.titre}</b>
              </button>
            </li>
          ))}
        </ol>
        <div className="fo-etapes-vues">
          {ETAPES.etapes.map((e, i) => (
            <div key={e.titre} className="fo-etape" data-actif={i === etat || undefined} inert={i !== etat}>
              <div className="fo-etape-texte">
                <span className="fo-etape-numero" aria-hidden="true">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
              <div className="fo-etape-ecran" aria-hidden="true">
                <EcranEtape rang={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="fo-etapes-but">{ETAPES.but}</p>
    </div>
  );
}

/* ─── 04 · les raisons ──────────────────────────────────────────────── */
const SIGNES = [Briefcase, Clapperboard, UserPlus, Calculator];

function Croix({ coin }: { coin: "haut" | "bas" }) {
  return (
    <svg className={`fo-croix fo-croix--${coin}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14M12 5v14" />
    </svg>
  );
}

export function Raisons() {
  function suivre(e: PointerEvent<HTMLLIElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <ul className="fo-raisons">
      {POURQUOI.cartes.map((c, i) => {
        const Signe = SIGNES[i];
        return (
          <li key={c.titre} onPointerMove={suivre}>
            <Croix coin="haut" />
            <Croix coin="bas" />
            <span className="fo-raison-signe" aria-hidden="true">
              <Signe size={24} strokeWidth={1.4} />
            </span>
            <h3>{c.titre}</h3>
          </li>
        );
      })}
    </ul>
  );
}
