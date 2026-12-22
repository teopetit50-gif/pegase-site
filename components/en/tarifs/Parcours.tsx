"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/Parcours.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 4 · six étapes, du premier appel au premier mois (21/12/2026)

   Repris de 21st.dev : floodesign · process-stepper-line-art (« 5 steps
   from the first call to launch », port de floo.design par Andrii
   Boichuk, code sous licence MIT, ref ab-fbf82ebd). Même mécanique : la
   section est haute de 100svh + une longueur par étape, son contenu reste
   épinglé ; le défilement fait avancer la pastille noire sur la règle
   (graduations qui grandissent à son passage, points des étapes passées
   remplis, numéro et nom dans la pastille, nom au-dessus quand la règle
   est trop étroite) ; dessous, le panneau de l'étape : numéro, titre qui
   apparaît mot à mot, texte, et le dessin de l'étape qui se pose.
   Un clic sur un point fait défiler jusqu'à l'étape.
   Écarts : la fusion « goo » entre la pastille et les points n'est pas
   reprise ; les dessins au trait (une agence de design : moodboard,
   prototype…) sont remplacés par les pièces d'Omega dessinées en HTML
   (le créneau, l'ERX sur vos données, la proposition, la signature,
   l'installation, le premier mois) ; police et couleurs de la charte.
   ══════════════════════════════════════════════════════════════════════ */
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { PARCOURS } from "@/components/en/tarifs/textes";

const ADOUCI = 90;
const RETARD = 0.82;
const GRAD = { repos: 12, pic: 30, portee: 90 };
const MARGE = 8;
const Y = 26;
const LONGUEUR = 55; // svh par étape

const borne = (t: number, a = 0, b = 1) => Math.min(b, Math.max(a, t));
const lisse = (t: number) => t * t * (3 - 2 * t);

/* ── les pièces de chaque étape ── */
function Pose({ children, i }: { children: ReactNode; i: number }) {
  return (
    <span className="tf-pose" style={{ "--i": i } as CSSProperties}>
      {children}
    </span>
  );
}

function Coche() {
  return <span className="grid size-5 shrink-0 place-items-center rounded-[5px] bg-[#121212] text-[11px] text-white">✓</span>;
}

function SceneEtape({ n }: { n: number }) {
  const s = PARCOURS.scenes;
  const carte = "w-[min(100%,340px)] rounded-[14px] border border-[#e6e6e0] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-24px_rgba(0,0,0,0.18)]";
  if (n === 0)
    return (
      <div className={carte}>
        <Pose i={0}>
          <p className="text-[13px] text-[#84877f]">{s.appel.jour}</p>
        </Pose>
        <Pose i={1}>
          <div className="mt-3 flex items-center justify-between rounded-[10px] bg-[#121212] px-4 py-3 text-white">
            <span className="text-[15px] font-medium">{s.appel.titre}</span>
            <span className="text-[14px] tabular-nums opacity-70">{s.appel.heure}</span>
          </div>
        </Pose>
        <Pose i={2}>
          <div className="mt-2 h-10 rounded-[10px] border border-dashed border-[#dcdcda]" />
        </Pose>
        <Pose i={3}>
          <p className="mt-4 text-[22px] font-medium tracking-[-0.03em] text-[#121212]">{s.appel.mot}</p>
        </Pose>
      </div>
    );
  if (n === 1)
    return (
      <div className={carte}>
        <Pose i={0}>
          <div className="flex items-center justify-between">
            <p className="whitespace-nowrap text-[15px] font-medium text-[#121212]">{s.demo.titre}</p>
            <span className="ml-2 whitespace-nowrap rounded-full bg-[#eeeee7] px-2 py-0.5 text-[12px] text-[#202322]">{s.demo.note}</span>
          </div>
        </Pose>
        {s.demo.lignes.map((l, k) => (
          <Pose key={l} i={k + 1}>
            <div className="mt-2.5 flex items-center justify-between border-t border-[#ecece8] pt-2.5 text-[14px]">
              <span className="text-[#202322]">{l}</span>
              <span className="h-2 rounded-full bg-[#e3e3dc]" style={{ width: 40 + ((k * 23) % 50) }} />
            </div>
          </Pose>
        ))}
      </div>
    );
  if (n === 2)
    return (
      <div className={carte}>
        <Pose i={0}>
          <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#84877f]">Proposal</p>
        </Pose>
        {["ERX fee", "Packs chosen", "Installation"].map((l, k) => (
          <Pose key={l} i={k + 1}>
            <div className="mt-2.5 flex items-center justify-between border-t border-[#ecece8] pt-2.5 text-[14px]">
              <span className="text-[#202322]">{l}</span>
              <span className="h-2.5 w-16 rounded-full bg-[#e3e3dc]" />
            </div>
          </Pose>
        ))}
        <Pose i={4}>
          <div className="mt-4 flex gap-1.5">
            {[0, 1, 2].map((k) => (
              <span key={k} className="h-1.5 flex-1 rounded-full bg-[#121212]" style={{ opacity: 1 - k * 0.3 }} />
            ))}
          </div>
        </Pose>
      </div>
    );
  if (n === 3)
    return (
      <div className={carte}>
        {s.signature.map((l, k) => (
          <Pose key={l} i={k}>
            <div className={`flex items-center gap-3 py-2.5 text-[15px] text-[#202322] ${k ? "border-t border-[#ecece8]" : ""}`}>
              <Coche />
              {l}
            </div>
          </Pose>
        ))}
      </div>
    );
  if (n === 4)
    return (
      <div className={carte}>
        <ol className="relative flex flex-col gap-4">
          <span className="absolute top-3 bottom-3 left-[11px] w-px bg-[#dcdcda]" aria-hidden="true" />
          {s.installation.map((l, k) => (
            <Pose key={l} i={k}>
              <li className="relative flex items-center gap-3 text-[15px] text-[#202322]">
                <span className="relative grid size-6 shrink-0 place-items-center rounded-full border border-[#dcdcda] bg-white text-[12px] tabular-nums text-[#121212]">
                  {k + 1}
                </span>
                {l}
              </li>
            </Pose>
          ))}
        </ol>
      </div>
    );
  return (
    <div className={carte}>
      <Pose i={0}>
        <p className="text-[15px] font-medium text-[#121212]">{s.mois.titre}</p>
      </Pose>
      <Pose i={1}>
        <p className="mt-1 text-[14px] text-[#84877f]">{s.mois.detail}</p>
      </Pose>
      <Pose i={2}>
        <div className="mt-4 flex items-end justify-between border-t border-[#ecece8] pt-4">
          <span className="whitespace-nowrap text-[22px] font-medium tracking-[-0.03em] text-[#121212]">{s.mois.mot}</span>
          <span className="mb-2 ml-3 h-3 w-16 rounded-full bg-[#e3e3dc]" />
        </div>
      </Pose>
    </div>
  );
}

function Mots({ texte }: { texte: string }) {
  return (
    <>
      {texte.split(" ").map((m, i) => (
        <span key={i} className="tf-mot inline-block whitespace-pre" style={{ "--w": i } as CSSProperties}>
          {m}{" "}
        </span>
      ))}
    </>
  );
}

export default function Parcours() {
  const etapes = PARCOURS.etapes;
  const n = etapes.length;
  const [actif, setActif] = useState(0);
  const racine = useRef<HTMLDivElement>(null);
  const regle = useRef<HTMLDivElement>(null);
  const grads = useRef<SVGSVGElement>(null);
  const pastille = useRef<HTMLSpanElement>(null);
  const points = useRef<(HTMLButtonElement | null)[]>([]);
  const [etroit, setEtroit] = useState(false);

  useLayoutEffect(() => {
    const R = racine.current;
    const T = regle.current;
    const S = grads.current;
    const P = pastille.current;
    if (!R || !T || !S || !P) return;
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let xs: number[] = [];
    let traits: { x: number; el: SVGLineElement; h: number }[] = [];
    let doux = -1;
    let lent = 0;
    let avant = 0;
    let courant = -1;
    const largeurPastille = () => P.offsetWidth;

    const progres = () => {
      const r = R.getBoundingClientRect();
      return borne(-r.top / Math.max(1, r.height - innerHeight));
    };
    const xA = (s: number) => {
      const i = Math.min(n - 2, Math.max(0, Math.floor(s)));
      return xs[i] + (xs[i + 1] - xs[i]) * (s - i);
    };

    const image = (now: number, force = false) => {
      if (!xs.length) return;
      const dt = avant && !force ? Math.min(64, now - avant) : 16.7;
      avant = now;
      const brut = borne(progres() * n - 0.5, 0, n - 1);
      doux = force || reduit || doux < 0 ? brut : doux + (brut - doux) * (1 - Math.exp(-dt / ADOUCI));
      const tauLent = -16.7 / Math.log(RETARD);
      lent = force || reduit ? doux : lent + (brut - lent) * (1 - Math.exp(-dt / (ADOUCI + 2 * tauLent)));
      const a = xA(doux);
      const b = xA(lent);
      const pw = largeurPastille();
      const gauche = borne(a - 18, MARGE, W - MARGE - pw);
      P.style.transform = `translate3d(${gauche.toFixed(2)}px,0,0)`;
      const ici = Math.round(doux);
      if (ici !== courant) {
        courant = ici;
        setActif(ici);
      }
      const portee = Math.max(a, b);
      points.current.forEach((d, i) => d?.classList.toggle("is-passe", xs[i] <= portee + 0.5));
      const bx = Math.min(gauche, b - 18);
      const bw = Math.abs(gauche - (b - 18)) + pw;
      for (const t of traits) {
        const e = Math.max(0, bx - t.x, t.x - (bx + bw));
        const h = Math.round((GRAD.repos + (GRAD.pic - GRAD.repos) * lisse(borne(1 - e / GRAD.portee))) * 2) / 2;
        t.el.classList.toggle("is-passe", t.x <= portee);
        if (h !== t.h) {
          t.h = h;
          t.el.setAttribute("y1", String(Y + h / 2));
          t.el.setAttribute("y2", String(Y - h / 2));
        }
      }
    };

    const mesurer = () => {
      W = T.clientWidth;
      if (!W) return;
      setEtroit(W < 640);
      xs = Array.from({ length: n }, (_, i) => Math.round(MARGE + 18 + ((W - 2 * MARGE - 36) * i) / (n - 1)));
      points.current.forEach((d, i) => d && (d.style.left = `${xs[i]}px`));
      const pos: number[] = [];
      for (let g = 0; g < n - 1; g++) {
        const gw = xs[g + 1] - xs[g];
        const c = Math.max(4, Math.round(gw / 12));
        for (let j = 1; j < c; j++) pos.push(xs[g] + Math.round((j * gw) / c));
      }
      S.setAttribute("viewBox", `0 0 ${W} 52`);
      S.replaceChildren();
      traits = pos
        .filter((x) => xs.every((t) => Math.abs(x - t) >= 16))
        .map((x) => {
          const el = document.createElementNS("http://www.w3.org/2000/svg", "line");
          el.setAttribute("x1", String(x + 0.5));
          el.setAttribute("x2", String(x + 0.5));
          el.setAttribute("y1", String(Y + GRAD.repos / 2));
          el.setAttribute("y2", String(Y - GRAD.repos / 2));
          S.append(el);
          return { x, el, h: GRAD.repos };
        });
      image(performance.now(), true);
    };

    let raf = 0;
    let vivant = false;
    const boucle = (t: number) => {
      image(t);
      raf = vivant ? requestAnimationFrame(boucle) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      vivant = e.isIntersecting;
      if (vivant && !raf) {
        avant = 0;
        raf = requestAnimationFrame(boucle);
      }
    });
    io.observe(R);
    const ro = new ResizeObserver(() => T.clientWidth !== W && mesurer());
    ro.observe(T);
    mesurer();
    document.fonts?.ready.then(mesurer);
    return () => {
      vivant = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [n]);

  const aller = (i: number) => {
    const R = racine.current;
    if (!R) return;
    const r = R.getBoundingClientRect();
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: r.top + (r.height - innerHeight) * ((i + 0.5) / n), behavior: reduit ? "auto" : "smooth" });
  };

  const e = etapes[actif];

  return (
    <div ref={racine} className="tf-parcours relative" style={{ height: `calc(100svh + ${(n - 1) * LONGUEUR}svh)` }}>
      <div className="sticky top-0 grid h-[100svh] content-center overflow-x-clip px-1 pt-16 pb-6">
        <div className="mx-auto grid w-full max-w-[1080px] grid-cols-[minmax(0,1fr)] justify-items-center">
          <h2 className="ch-titre max-w-[22em] text-center">
            {PARCOURS.titre} <span>{PARCOURS.suite}</span>
          </h2>

          <div ref={regle} className={`relative h-[52px] w-full max-w-[880px] rounded-[28px] bg-[#eeeee7] ${etroit ? "mt-[68px]" : "mt-10"}`}>
            <svg ref={grads} className="tf-grads absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" />
            <ol aria-label="Steps" className="absolute inset-0 m-0 list-none p-0">
              {etapes.map((s, i) => (
                <li key={s.titre}>
                  <button
                    ref={(el) => void (points.current[i] = el)}
                    type="button"
                    onClick={() => aller(i)}
                    aria-label={`Step ${i + 1} : ${s.titre}`}
                    aria-current={i === actif ? "step" : undefined}
                    className="tf-point absolute top-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[12px] tabular-nums"
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
            <span
              ref={pastille}
              aria-hidden="true"
              className={`pointer-events-none absolute top-2 left-0 flex h-9 items-center gap-2 whitespace-nowrap rounded-full bg-[#121212] pl-1.5 text-white will-change-transform ${etroit ? "pr-1.5" : "pr-4"}`}
            >
              <span className="grid size-6 place-items-center rounded-full bg-white/15 text-[12px] tabular-nums">{actif + 1}</span>
              {!etroit && <span className="text-[15px] font-medium tracking-[-0.01em]">{e.titre}</span>}
            </span>
            {etroit && (
              <span
                aria-hidden="true"
                className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#121212] px-4 py-2 text-[15px] text-white"
              >
                {e.titre}
              </span>
            )}
          </div>

          <div aria-live="polite" className="mt-4 grid w-full rounded-[28px] bg-[#eeeee7] p-3">
            {etapes.map((s, i) => {
              const on = i === actif;
              return (
                <article
                  key={s.titre}
                  aria-hidden={!on}
                  className={`grid grid-cols-1 gap-3 [grid-area:1/1] min-[768px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${on ? "" : "pointer-events-none"}`}
                >
                  <div className="tf-texte order-2 flex flex-col gap-2 px-3 pt-1 pb-3 min-[768px]:order-none min-[768px]:grid min-[768px]:grid-rows-[auto_1fr_auto_auto] min-[768px]:justify-items-start min-[768px]:gap-3 min-[768px]:p-6" data-on={on}>
                    <span className="hidden size-8 place-items-center rounded-full bg-white min-[768px]:grid text-[13px] tabular-nums text-[#121212] shadow-[0_1px_2px_rgba(20,22,40,0.05),0_10px_28px_-10px_rgba(20,22,40,0.16)]">
                      {i + 1}
                    </span>
                    <h3 className="row-start-3 text-[22px] leading-[1.2] font-medium tracking-[-0.02em] text-[#121212]">
                      <Mots texte={s.titre} />
                    </h3>
                    <p className="row-start-4 max-w-[34ch] text-[16px] leading-[1.5] text-pretty text-[#202322]/80">{s.texte}</p>
                  </div>
                  <div
                    className={`tf-dessin relative grid w-full place-items-center overflow-hidden rounded-2xl p-4 min-[768px]:aspect-[616/420] min-[768px]:max-h-[46svh] min-[768px]:p-6 ${on ? "bg-[#121212]/[0.04]" : ""}`}
                    data-on={on}
                  >
                    <SceneEtape n={i} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
