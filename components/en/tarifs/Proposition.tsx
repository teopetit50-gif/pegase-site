"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/Proposition.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 3 · la proposition, ligne par ligne (21/12/2026)

   Repris de 21st.dev : xevrion · xevrion-feature-spotlight (04/12/2026).
   Même mécanique : à gauche la liste numérotée avec son rail (le trait
   noir pousse sur la ligne lue) ; à droite la « capture » épinglée au
   milieu de l'écran, dessinée à sa taille réelle puis réduite ; en
   défilant, la caméra glisse et zoome sur la partie dont parle la ligne
   lue, un trou arrondi éclaire cette partie et voile le reste ; avant la
   première ligne et après la dernière, retour à la vue entière. Un clic
   sur une ligne fait défiler jusqu'à elle. Sans animation si
   l'utilisateur les réduit (le projecteur seul montre la partie).
   Écarts : la capture n'est pas un tableau de bord mais la PROPOSITION
   qu'Omega envoie, sans un seul montant (des barres grises à la place) ;
   couleurs de la charte.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { animate, motion, useMotionTemplate, useMotionValue, type AnimationPlaybackControls } from "motion/react";
import { PROPOSITION } from "@/components/en/tarifs/textes";

type Zone = { x: number; y: number; w: number; h: number };

const requete = "(prefers-reduced-motion: reduce)";
function abonner(rappel: () => void) {
  const m = window.matchMedia(requete);
  m.addEventListener("change", rappel);
  return () => m.removeEventListener("change", rappel);
}
function useMouvementReduit() {
  return useSyncExternalStore(abonner, () => window.matchMedia(requete).matches, () => false);
}

function mesurer(racine: HTMLElement, spot: string): Zone | null {
  const els = [...racine.querySelectorAll<HTMLElement>(`[data-spot="${spot}"]`)];
  if (!els.length) return null;
  const zones = els.map((el) => {
    let x = 0;
    let y = 0;
    let n: HTMLElement | null = el;
    while (n && n !== racine) {
      x += n.offsetLeft;
      y += n.offsetTop;
      n = n.offsetParent as HTMLElement | null;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  });
  const x = Math.min(...zones.map((z) => z.x));
  const y = Math.min(...zones.map((z) => z.y));
  return {
    x,
    y,
    w: Math.max(...zones.map((z) => z.x + z.w)) - x,
    h: Math.max(...zones.map((z) => z.y + z.h)) - y,
  };
}

const CAMERA = { type: "spring", duration: 0.8, bounce: 0 } as const;
const MARGE = 18;
const ZOOM_MAX = 2.2;
const PRISE = 28;
const TAILLE = { width: 640, height: 720 };

/* ── le document : la proposition, sans montant ── */
function Barre({ w = 64 }: { w?: number }) {
  return <span className="inline-block h-3 rounded-full bg-[#e3e3dc]" style={{ width: w }} aria-hidden="true" />;
}

function Document() {
  const d = PROPOSITION.document;
  return (
    <div className="flex h-full w-full flex-col bg-white px-10 py-9 text-[15px] text-[#202322]">
      <div className="flex items-start justify-between border-b border-[#ecece8] pb-5">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.04em] text-[#84877f]">Omega</p>
          <p className="mt-1 text-[26px] font-medium tracking-[-0.03em] text-[#121212]">{d.entete}</p>
        </div>
        <p className="pt-1 text-[14px] text-[#84877f]">{d.pour}</p>
      </div>

      <div data-spot="objectif" className="mt-5 rounded-[10px] bg-[#f5f5f2] p-4">
        <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#84877f]">{d.objectif}</p>
        <p className="mt-1.5 leading-[1.4]">{d.objectifTexte}</p>
        <ul className="mt-2.5 flex flex-col gap-1.5 text-[14px] text-[#84877f]">
          {d.criteres.map((c) => (
            <li key={c} className="flex items-center gap-2">
              <span className="grid size-4 place-items-center rounded-[4px] bg-[#121212] text-[10px] text-white">✓</span>
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-col">
        {d.lignes.map((l) => (
          <div key={l.libelle} data-spot={l.spot} className="flex items-center justify-between gap-4 border-b border-[#ecece8] py-3">
            <div>
              <p className="font-medium text-[#121212]">{l.libelle}</p>
              <p className="text-[13px] text-[#84877f]">{l.detail}</p>
            </div>
            <Barre w={72} />
          </div>
        ))}
      </div>

      <div data-spot="delai" className="mt-5 grid grid-cols-3 gap-2">
        {d.temps.map((t, k) => (
          <div key={t} className="rounded-[8px] border border-[#ecece8] p-2.5">
            <p className="text-[12px] text-[#84877f]">{t}</p>
            <span className="mt-1.5 block h-1.5 rounded-full bg-[#121212]" style={{ width: `${40 + k * 30}%` }} />
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between pt-5">
        <p className="text-[13px] text-[#84877f]">{d.signature}</p>
        <span className="h-px w-40 bg-[#cfcfc8]" />
      </div>
    </div>
  );
}

function Scene({ spot, reduit }: { spot: string | null; reduit: boolean }) {
  const vue = useRef<HTMLDivElement>(null);
  const plan = useRef<HTMLDivElement>(null);
  const [echelle, setEchelle] = useState(0.5);
  const camX = useMotionValue(0);
  const camY = useMotionValue(0);
  const camS = useMotionValue(1);
  const trouX = useMotionValue(0);
  const trouY = useMotionValue(0);
  const trouW = useMotionValue(TAILLE.width);
  const trouH = useMotionValue(TAILLE.height);
  const voile = useMotionValue(0);
  const transform = useMotionTemplate`translate(${camX}px, ${camY}px) scale(${camS})`;
  const enCours = useRef<AnimationPlaybackControls[]>([]);

  useLayoutEffect(() => {
    const el = vue.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setEchelle(el.offsetWidth / TAILLE.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    enCours.current.forEach((a) => a.stop());
    const zone = spot && plan.current ? mesurer(plan.current, spot) : null;
    const W = TAILLE.width;
    const H = TAILLE.height;
    let zoom = 1;
    let x = 0;
    let y = 0;
    let trou: Zone = { x: 0, y: 0, w: W, h: H };
    if (zone) {
      trou = { x: zone.x - 6, y: zone.y - 6, w: zone.w + 12, h: zone.h + 12 };
      zoom = Math.min(W / (zone.w + MARGE * 2), H / (zone.h + MARGE * 2), ZOOM_MAX);
      const cx = zone.x + zone.w / 2;
      const cy = zone.y + zone.h / 2;
      x = Math.min(0, Math.max(W - W * zoom, W / 2 - cx * zoom));
      y = Math.min(0, Math.max(H - H * zoom, H / 2 - cy * zoom));
    }
    if (reduit) {
      camX.jump(0);
      camY.jump(0);
      camS.jump(1);
      trouX.jump(trou.x);
      trouY.jump(trou.y);
      trouW.jump(trou.w);
      trouH.jump(trou.h);
      enCours.current = [animate(voile, zone ? 1 : 0, { duration: 0.2 })];
      return;
    }
    const paires: [typeof camX, number][] = [
      [camX, x * echelle],
      [camY, y * echelle],
      [camS, zoom],
      [trouX, trou.x],
      [trouY, trou.y],
      [trouW, trou.w],
      [trouH, trou.h],
    ];
    enCours.current = [
      ...paires.map(([mv, v]) => animate(mv, v, CAMERA)),
      animate(voile, zone ? 1 : 0, { duration: zone ? 0.35 : 0.5, delay: zone ? 0.15 : 0, ease: [0.23, 1, 0.32, 1] }),
    ];
  }, [spot, echelle, reduit, camX, camY, camS, trouX, trouY, trouW, trouH, voile]);

  useEffect(() => () => enCours.current.forEach((a) => a.stop()), []);

  return (
    <figure
      aria-hidden="true"
      className="overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.06),0_24px_48px_-28px_rgba(0,0,0,0.25)]"
    >
      <div className="flex h-8 items-center gap-1.5 border-b border-[#ecece8] bg-[#f5f5f2] px-3.5">
        <span className="size-2 rounded-full bg-[#dcdcda]" />
        <span className="size-2 rounded-full bg-[#dcdcda]" />
        <span className="size-2 rounded-full bg-[#dcdcda]" />
      </div>
      <div ref={vue} className="relative overflow-hidden" style={{ aspectRatio: `${TAILLE.width} / ${TAILLE.height}` }}>
        <motion.div className="absolute top-0 left-0 origin-top-left" style={{ transform }}>
          <div
            ref={plan}
            className="relative origin-top-left"
            style={{ width: TAILLE.width, height: TAILLE.height, scale: String(echelle) }}
          >
            <Document />
            <motion.div
              className="pointer-events-none absolute top-0 left-0"
              style={{
                x: trouX,
                y: trouY,
                width: trouW,
                height: trouH,
                opacity: voile,
                borderRadius: 12,
                boxShadow: "0 0 0 2px rgba(18,18,18,0.22), 0 0 0 2000px rgba(255,255,255,0.7)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </figure>
  );
}

export default function Proposition() {
  const reduit = useMouvementReduit();
  const [actif, setActif] = useState<number | null>(null);
  const liste = useRef<HTMLOListElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const textes = useRef<(HTMLDivElement | null)[]>([]);
  const verrou = useRef(0);
  const [haut, setHaut] = useState(96);
  const lignes = PROPOSITION.lignes;

  useEffect(() => {
    let image = 0;
    const lire = () => {
      image = 0;
      if (performance.now() < verrou.current) return;
      const l = liste.current?.getBoundingClientRect();
      const s = scene.current?.getBoundingClientRect();
      if (!l || !s) return;
      const empile = s.left < l.right - 1;
      const dessus = empile ? Math.max(0, s.bottom) : 0;
      const ligne = (dessus + window.innerHeight) / 2;
      let trouve: number | null = null;
      let mieux = Infinity;
      const els = textes.current;
      els.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = ligne < r.top ? r.top - ligne : ligne > r.bottom ? ligne - r.bottom : 0;
        const dehors = (i === 0 && ligne < r.top - PRISE) || (i === els.length - 1 && ligne > r.bottom + PRISE);
        if (!dehors && d < mieux) {
          mieux = d;
          trouve = i;
        }
      });
      setActif(trouve);
    };
    const auDefilement = () => {
      if (!image) image = requestAnimationFrame(lire);
    };
    const auRedim = () => {
      const s = scene.current;
      if (s) setHaut(Math.max(80, (window.innerHeight - s.offsetHeight) / 2));
      auDefilement();
    };
    auRedim();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auRedim);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auRedim);
    };
  }, []);

  const choisir = (i: number, maintenant: number) => {
    const el = textes.current[i];
    if (!el) return;
    setActif(i);
    const l = liste.current?.getBoundingClientRect();
    const s = scene.current?.getBoundingClientRect();
    const empile = !!l && !!s && s.left < l.right - 1;
    const dessus = empile ? (s?.height ?? 0) : 0;
    const ligne = (dessus + window.innerHeight) / 2;
    const r = el.getBoundingClientRect();
    verrou.current = maintenant + (reduit ? 50 : 900);
    window.scrollBy({ top: r.top + r.height / 2 - ligne, behavior: reduit ? "auto" : "smooth" });
  };

  return (
    <div className="tf-proposition @container relative w-full pb-6">
      <div className="grid grid-cols-1 gap-x-14 @[52rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div
          className="sticky top-[64px] z-10 bg-[#f5f5f2] pt-3 pb-4 @[52rem]:order-2 @[52rem]:self-start @[52rem]:bg-transparent @[52rem]:p-0 @[52rem]:[top:var(--haut)]"
          style={{ "--haut": `${haut}px` } as CSSProperties}
        >
          <div ref={scene} className="mx-auto w-full max-w-[420px] @[52rem]:max-w-none">
            <Scene spot={actif === null ? null : lignes[actif].spot} reduit={reduit} />
          </div>
        </div>

        <ol ref={liste} className="flex flex-col @[52rem]:order-1">
          {lignes.map((l, i) => {
            const on = actif === i;
            return (
              <li key={l.titre} className="py-8 first:pt-6 last:pb-20 @[52rem]:py-14 @[52rem]:first:pt-24 @[52rem]:last:pb-72">
                <div ref={(el) => void (textes.current[i] = el)}>
                  <button
                    type="button"
                    onClick={(e) => choisir(i, e.timeStamp)}
                    aria-pressed={on}
                    className="group relative flex w-full touch-manipulation flex-col items-start gap-2 rounded-xl py-1 pl-5 text-left outline-none transition-[scale] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#121212] active:scale-[0.98]"
                  >
                    <span aria-hidden="true" className="absolute top-1 bottom-1 left-0 w-0.5 overflow-hidden rounded-full bg-[#dcdcda]">
                      <span
                        className={`block size-full origin-top rounded-full bg-[#121212] transition-[scale] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "scale-y-100" : "scale-y-0"}`}
                      />
                    </span>
                    <span className={`text-[14px] font-medium tabular-nums transition-colors duration-300 ${on ? "text-[#121212]" : "text-[#84877f]"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-[22px] leading-[1.2] font-medium tracking-[-0.02em] text-balance transition-colors duration-300 ${on ? "text-[#121212]" : "text-[#84877f] group-hover:text-[#121212]"}`}
                    >
                      {l.titre}
                    </span>
                    <span className={`max-w-[44ch] text-[16px] leading-[1.5] text-pretty text-[#84877f] transition-opacity duration-300 ${on ? "opacity-100" : "opacity-60"}`}>
                      {l.texte}
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="sr-only" aria-live="polite">
        {actif === null ? "" : lignes[actif].titre}
      </p>
    </div>
  );
}
