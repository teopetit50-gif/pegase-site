"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/il-analyse/Interactifs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /il-analyse — les trois commandes qu'on peut toucher (21/12/2026)

   Choisies par Teo sur 21st.dev (planches du 21/12, « prends ce qui te
   semble mieux ») et adaptées à la charte :
   · BoutonPreparer — d'après « Publish Button » de rafa-porto
     (21st.dev/@rafa-porto/components/publish-button, MIT). L'original
     demande d'appuyer deux secondes : sur une page de présentation, un
     simple clic suffit, l'anneau se remplit puis la coche apparaît.
   · BoutonPasMaintenant — d'après « One Button » de felipemenezes098
     (le bouton shadcn sobre, à contour).
   · SelecteurMode — d'après « Segmented Control » de ddoemonn
     (21st.dev/@ddoemonn/components/segmented-control, MIT) : pastille
     qui glisse sur ressort, flèches du clavier ; passé en clair (pastille
     blanche sur gris), comme le dessin de la page.
   Styles : app/il-analyse/il-analyse.css (préfixe `ia-`).
   ══════════════════════════════════════════════════════════════════════ */

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

/* ─── « Oui, préparer » ─────────────────────────────────────────────── */

type Etat = "repos" | "prepare" | "fait";

export function BoutonPreparer({
  libelle,
  enCours = "Preparing…",
  fait = "Prepared",
  petit = false,
}: {
  libelle: string;
  enCours?: string;
  fait?: string;
  petit?: boolean;
}) {
  const [etat, setEtat] = useState<Etat>("repos");
  const [cle, setCle] = useState(0);
  const minuteries = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => minuteries.current.forEach(clearTimeout), []);

  const lancer = () => {
    if (etat !== "repos") return;
    setEtat("prepare");
    setCle((k) => k + 1);
    minuteries.current.push(
      setTimeout(() => {
        setEtat("fait");
        setCle((k) => k + 1);
        minuteries.current.push(
          setTimeout(() => {
            setEtat("repos");
            setCle((k) => k + 1);
          }, 2600),
        );
      }, 1100),
    );
  };

  const texte = etat === "prepare" ? enCours : etat === "fait" ? fait : libelle;

  return (
    <button
      type="button"
      onClick={lancer}
      aria-live="polite"
      className={`ia-bouton ia-bouton--plein ia-preparer${petit ? " ia-bouton--petit" : ""}${etat === "fait" ? " is-fait" : ""}`}
    >
      {etat === "prepare" && (
        <svg key={`anneau-${cle}`} className="ia-anneau" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
          <path className="ia-anneau-fond" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          <path className="ia-anneau-trait" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        </svg>
      )}
      {etat === "fait" && (
        <svg key={`coche-${cle}`} className="ia-coche" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
        </svg>
      )}
      <span key={`texte-${cle}`} className="ia-preparer-texte">
        {texte}
      </span>
    </button>
  );
}

/* ─── « Pas maintenant » ────────────────────────────────────────────── */

export function BoutonPasMaintenant({ libelle, petit = false }: { libelle: string; petit?: boolean }) {
  return (
    <button type="button" className={`ia-bouton ia-pas${petit ? " ia-bouton--petit" : ""}`}>
      {libelle}
    </button>
  );
}

/* ─── « Exécuter seul / Préparer à valider » ────────────────────────── */

const RESSORT = { type: "spring", stiffness: 520, damping: 34, mass: 0.45 } as const;

export type OptionMode = { value: string; label: string };

export function SelecteurMode({
  options,
  label,
  defaut,
}: {
  options: OptionMode[];
  label: string;
  defaut: string;
}) {
  const nombre = Math.max(1, options.length);
  const gabarit = `repeat(${nombre}, minmax(0, 1fr))`;
  const [valeur, setValeur] = useState(defaut);
  const [survol, setSurvol] = useState(-1);
  const trouve = options.findIndex((o) => o.value === valeur);
  const index = trouve < 0 ? 0 : trouve;

  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  const reduit = useReducedMotion();
  const pos = useMotionValue(index);
  const pastilleX = useTransform(pos, (v) => `${v * 100}%`);
  const masqueX = useTransform(pos, (v) => `${v * -100}%`);

  useEffect(() => {
    if (reduit) {
      pos.set(index);
      return;
    }
    const c = animate(pos, index, RESSORT);
    return () => c.stop();
  }, [index, reduit, pos]);

  const aller = useCallback(
    (i: number) => {
      const o = options[(i + nombre) % nombre];
      if (!o) return;
      boutons.current[(i + nombre) % nombre]?.focus();
      setValeur(o.value);
    },
    [options, nombre],
  );

  const clavier = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      aller(i + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      aller(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      aller(0);
    } else if (e.key === "End") {
      e.preventDefault();
      aller(nombre - 1);
    }
  };

  return (
    <div role="radiogroup" aria-label={label} className="ia-segment">
      <div className="ia-segment-grille" style={{ gridTemplateColumns: gabarit }}>
        {options.map((o, i) => (
          <span
            key={o.value}
            aria-hidden="true"
            className={`ia-segment-case${survol === i && i !== index ? " is-survol" : ""}`}
          >
            {o.label}
          </span>
        ))}

        <motion.div
          aria-hidden="true"
          className="ia-segment-pastille"
          style={{ width: `${100 / nombre}%`, x: pastilleX }}
          initial={false}
        >
          <motion.div className="ia-segment-masque" style={{ x: masqueX }} initial={false}>
            <div className="ia-segment-copie" style={{ width: `${nombre * 100}%`, gridTemplateColumns: gabarit }}>
              {options.map((o) => (
                <span key={o.value} className="ia-segment-case is-actif">
                  {o.label}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="ia-segment-boutons" style={{ gridTemplateColumns: gabarit }} onPointerLeave={() => setSurvol(-1)}>
          {options.map((o, i) => (
            <button
              key={o.value}
              ref={(n) => {
                boutons.current[i] = n;
              }}
              type="button"
              role="radio"
              aria-checked={i === index}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setValeur(o.value)}
              onKeyDown={(e) => clavier(e, i)}
              onPointerEnter={() => setSurvol(i)}
            >
              <span className="sr-only">{o.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
