"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/Proposition.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 3 · la proposition, partie par partie (22/12/2026)

   Teo, 22/12, sur la première version (xevrion · feature-spotlight) :
   « j'aime bien l'idée de ce composant mais c'est mal fait […] trouves-en
   un autre dans la même idée ». La caméra zoomait dans le document : texte
   flou, haut coupé, reste délavé, grands vides entre les lignes.

   Repris de 21st.dev : kedhareswer · dot-matrix-feature-accordion. Même
   mécanique : à gauche le titre puis la liste ; la ligne lue s'ouvre, un
   panneau gris glisse derrière elle, un trait avance jusqu'à la suivante ;
   le survol ou le clavier prend la main. À droite la carte carrée, sa
   trame de points qui se recompose à chaque ligne, et l'objet au centre.
   Écarts :
   · l'objet ne change pas d'une ligne à l'autre : c'est la feuille entière
     de la proposition, à sa taille, sans zoom ; la partie dont parle la
     ligne est posée sur une plaque blanche qui glisse et la soulève ;
   · un clic sur une partie de la feuille ouvre sa ligne, un clic arrête
     l'avance automatique pour de bon ;
   · ni bascule 3D ni couleur par ligne : un texte à lire reste droit, et
     la charte n'a qu'une encre ;
   · le trait est une animation CSS (l'original compte image par image) et
     la liste garde sa hauteur : la page ne bouge pas toute seule.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Check } from "lucide-react";
import Pastille from "@/components/charte/Pastille";
import { PROPOSITION } from "@/components/en/tarifs/textes";
import TramePoints from "@/components/tarifs/TramePoints";

const GLISSE = 70; // ms, constante de temps du panneau

const requete = "(prefers-reduced-motion: reduce)";
function abonner(rappel: () => void) {
  const m = window.matchMedia(requete);
  m.addEventListener("change", rappel);
  return () => m.removeEventListener("change", rappel);
}
function useMouvementReduit() {
  return useSyncExternalStore(abonner, () => window.matchMedia(requete).matches, () => false);
}

function Bloc({ nom, detail, quand }: { nom: string; detail: string; quand: string }) {
  return (
    <span className="flex items-center justify-between gap-3">
      <span className="min-w-0">
        <span className="tf-f-nom">{nom}</span>
        <span className="tf-f-detail">{detail}</span>
      </span>
      <span className="tf-f-quand">{quand}</span>
    </span>
  );
}

/* les cinq parties de la feuille, dans l'ordre des lignes de gauche */
function parties(): ReactNode[] {
  const f = PROPOSITION.feuille;
  return [
    <span key="resultat" className="block">
      <span className="tf-f-nom">{f.resultat.nom}</span>
      {f.resultat.points.map((p) => (
        <span key={p} className="tf-f-detail tf-f-coche">
          <span className="tf-f-case">
            <Check className="size-2.5" strokeWidth={3.5} />
          </span>
          {p}
        </span>
      ))}
    </span>,
    <Bloc key="forfait" {...f.forfait} />,
    <Bloc key="taches" {...f.taches} />,
    <Bloc key="installation" {...f.installation} />,
    <span key="dates" className="block">
      <span className="tf-f-nom">{f.dates.nom}</span>
      <span className="tf-f-dates">
        {f.dates.points.map((p) => (
          <span key={p} className="tf-f-detail">
            {p}
          </span>
        ))}
      </span>
    </span>,
  ];
}

export default function Proposition() {
  const lignes = PROPOSITION.lignes;
  const reduit = useMouvementReduit();
  const [actif, setActif] = useState(0);
  const [main, setMain] = useState(false); // le lecteur a cliqué : plus d'avance automatique
  const [dessus, setDessus] = useState(false);
  const [visible, setVisible] = useState(false);

  const racine = useRef<HTMLDivElement>(null);
  const liste = useRef<HTMLDivElement>(null);
  const rangees = useRef<(HTMLDivElement | null)[]>([]);
  const panneau = useRef<HTMLDivElement>(null);
  const feuille = useRef<HTMLDivElement>(null);
  const plaque = useRef<HTMLSpanElement>(null);
  const morceaux = useRef<(HTMLButtonElement | null)[]>([]);

  const choisir = (i: number) => {
    setMain(true);
    setActif(i);
  };

  useEffect(() => {
    const el = racine.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* la liste garde la hauteur de sa ligne la plus longue */
  useLayoutEffect(() => {
    const el = liste.current;
    if (!el) return;
    const mesurer = () => {
      let fermees = 0;
      let longue = 0;
      rangees.current.forEach((r) => {
        const texte = r?.querySelector<HTMLElement>("[data-texte]");
        const volet = texte?.parentElement?.parentElement;
        if (!r || !texte || !volet) return;
        fermees += r.offsetHeight - volet.offsetHeight;
        longue = Math.max(longue, texte.offsetHeight);
      });
      el.style.minHeight = `${Math.ceil(fermees + longue)}px`;
    };
    mesurer();
    const ro = new ResizeObserver(mesurer);
    if (el.parentElement) ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, []);

  /* le panneau gris suit la ligne ouverte pendant qu'elle grandit */
  const pose = useRef({ haut: -1, h: 0 });
  useLayoutEffect(() => {
    const p = panneau.current;
    const el = liste.current;
    if (!p || !el) return;
    const ici = pose.current;
    const change = performance.now();
    let image = 0;
    let avant = change;
    const suivre = (now: number) => {
      const r = rangees.current[actif];
      if (!r) return;
      const haut = r.offsetTop;
      const h = r.offsetHeight;
      const dt = Math.min(64, Math.max(0, now - avant));
      avant = now;
      if (ici.haut < 0 || reduit) {
        ici.haut = haut;
        ici.h = h;
      } else {
        const k = 1 - Math.exp(-dt / GLISSE);
        ici.haut += (haut - ici.haut) * k;
        ici.h += (h - ici.h) * k;
        if (Math.abs(haut - ici.haut) < 0.05) ici.haut = haut;
        if (Math.abs(h - ici.h) < 0.05) ici.h = h;
      }
      p.style.transform = `translateY(${ici.haut.toFixed(2)}px)`;
      p.style.height = `${ici.h.toFixed(2)}px`;
      image = ici.haut === haut && ici.h === h && now - change > 500 ? 0 : requestAnimationFrame(suivre);
    };
    const reveiller = () => {
      if (image) return;
      avant = performance.now();
      image = requestAnimationFrame(suivre);
    };
    suivre(performance.now());
    const ro = new ResizeObserver(reveiller);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(image);
      ro.disconnect();
    };
  }, [actif, reduit]);

  /* la plaque blanche se pose sous la partie dont on parle */
  useLayoutEffect(() => {
    const p = plaque.current;
    const f = feuille.current;
    if (!p || !f) return;
    const poser = () => {
      const m = morceaux.current[actif];
      if (!m) return;
      p.style.transform = `translateY(${m.offsetTop}px)`;
      p.style.height = `${m.offsetHeight}px`;
    };
    poser();
    const ro = new ResizeObserver(poser);
    ro.observe(f);
    return () => ro.disconnect();
  }, [actif]);

  const avance = !main && !reduit && visible;
  const contenu = parties();
  const f = PROPOSITION.feuille;

  return (
    <div ref={racine} className="tf-proposition @container">
      <div className="grid grid-cols-1 gap-x-16 gap-y-10 @[56rem]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] @[56rem]:grid-rows-[auto_1fr]">
        <header className="@[56rem]:col-start-1 @[56rem]:row-start-1">
          <Pastille>{PROPOSITION.pastille}</Pastille>
          <h2 className="ch-titre">{PROPOSITION.titre}</h2>
          <p className="ch-chapo">{PROPOSITION.chapo}</p>
        </header>

        <div
          className="relative overflow-hidden rounded-[24px] bg-[#e9e9e2] px-6 py-9 @[34rem]:px-12 @[34rem]:py-14 @[56rem]:col-start-2 @[56rem]:row-span-2 @[56rem]:row-start-1 @[56rem]:grid @[56rem]:place-items-center"
          onPointerEnter={(e) => e.pointerType === "mouse" && setDessus(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setDessus(false)}
          aria-hidden="true"
        >
          <TramePoints index={actif} reduit={reduit} autour={feuille} />
          <div ref={feuille} className="tf-feuille">
            <div className="tf-f-tete">
              <span className="tf-f-titre">{f.entete}</span>
              <span className="tf-f-detail">{f.exemple}</span>
            </div>
            <span ref={plaque} className="tf-plaque" />
            {contenu.map((c, i) => (
              <button
                key={lignes[i].cle}
                ref={(el) => void (morceaux.current[i] = el)}
                type="button"
                tabIndex={-1}
                onClick={() => choisir(i)}
                className="tf-f-partie"
                data-on={i === actif}
              >
                {c}
              </button>
            ))}
            <div className="tf-f-pied">
              <span className="tf-f-detail">{f.signature}</span>
              <span className="tf-f-trait" />
            </div>
          </div>
        </div>

        <div
          ref={liste}
          className="relative -mx-[18px] @[56rem]:col-start-1 @[56rem]:row-start-2 @[56rem]:self-end"
          onPointerEnter={(e) => e.pointerType === "mouse" && setDessus(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setDessus(false)}
        >
          <div ref={panneau} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 rounded-[16px] bg-[#e9e9e2]">
            {avance && (
              <span
                key={actif}
                className="tf-avance"
                style={{ animationPlayState: dessus ? "paused" : "running" }}
                onAnimationEnd={() => setActif((a) => (a + 1) % lignes.length)}
              />
            )}
          </div>
          {lignes.map((l, i) => {
            const on = i === actif;
            const voisin = on || i + 1 === actif;
            const id = `tf-ligne-${l.cle}`;
            return (
              <div key={l.cle} ref={(el) => void (rangees.current[i] = el)} className="relative">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={id}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActif(i)}
                    onFocus={(e) => e.currentTarget.matches(":focus-visible") && choisir(i)}
                    onClick={() => choisir(i)}
                    className={`block w-full cursor-pointer rounded-[16px] px-[18px] pt-[17px] pb-[17px] text-left text-[18px] leading-[1.3] font-medium tracking-[-0.015em] outline-none transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#121212] ${on ? "text-[#121212]" : "text-[#84877f]"}`}
                  >
                    {l.titre}
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  className="grid transition-[grid-template-rows] duration-[360ms] ease-[cubic-bezier(.3,.7,.2,1)] motion-reduce:transition-none"
                  style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p
                      data-texte=""
                      className={`-mt-2 max-w-[46ch] px-[18px] pb-[18px] text-[16px] leading-[1.5] text-pretty text-[#202322]/80 transition-opacity motion-reduce:transition-none ${on ? "opacity-100 delay-75 duration-300" : "opacity-0 duration-150"}`}
                    >
                      {l.texte}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-[18px] bottom-0 h-px bg-[#dcdcda] transition-opacity duration-300 ${voisin || i === lignes.length - 1 ? "opacity-0" : "opacity-100"}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
