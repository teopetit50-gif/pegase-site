"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/ToutCompris.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 2 · tout est compris (21/12/2026)

   Repris de 21st.dev : vora-aryan · prestige-marquee-rows (Prestige UI,
   licence MIT). Même mécanique : un cadre à filets, une rangée par
   famille, le nom fixe à gauche (numéroté) et les éléments qui défilent,
   chaque rangée à sa vitesse, celle du milieu à l'envers, arrêt en
   douceur sous la souris, fondu aux deux bouts, une seule boucle posée à
   plat si l'utilisateur réduit les animations. La boucle tourne sur une
   horloge d'images (requestAnimationFrame), pas en CSS.
   Écarts : le titre centré du bloc est remplacé par l'en-tête de la
   charte (posé par la page) ; les pastilles perdent leurs pictogrammes
   (des mots de gestion, pas des fonctions de logiciel) ; couleurs de la
   charte.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { COMPRIS } from "@/components/en/tarifs/textes";

const ARRET = 0.32;
const REPRISE = 0.9;
const ALLURES = [
  { vitesse: 30, envers: false },
  { vitesse: 24, envers: true },
  { vitesse: 36, envers: false },
];

const requete = "(prefers-reduced-motion: reduce)";
function abonner(rappel: () => void) {
  const m = window.matchMedia(requete);
  m.addEventListener("change", rappel);
  return () => m.removeEventListener("change", rappel);
}
function useMouvementReduit() {
  return useSyncExternalStore(abonner, () => window.matchMedia(requete).matches, () => false);
}

const boucler = (v: number, taille: number) => (taille ? ((v % taille) - taille) % taille : 0);
const fondu = (pct: number) => {
  const m = `linear-gradient(to right, transparent, #000 ${pct}%, #000 ${100 - pct}%, transparent)`;
  return { maskImage: m, WebkitMaskImage: m };
};

function Defile({ children, vitesse, envers }: { children: (copie: boolean) => ReactNode; vitesse: number; envers: boolean }) {
  const reduit = useMouvementReduit();
  const vue = useRef<HTMLDivElement>(null);
  const piste = useRef<HTMLDivElement>(null);
  const tour = useRef<HTMLDivElement>(null);
  const [tours, setTours] = useState(2);
  const etat = useRef({ v: vitesse, taille: 0, arret: false, decalage: 0, visible: false });

  useEffect(() => {
    const el = tour.current;
    const boite = vue.current;
    if (!el || !boite || reduit) return;
    const mesurer = () => {
      const t = el.offsetWidth;
      etat.current.taille = t;
      if (t) setTours(Math.min(6, Math.max(2, Math.ceil(boite.clientWidth / t) + 1)));
    };
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(el);
    ro.observe(boite);
    return () => ro.disconnect();
  }, [reduit]);

  useEffect(() => {
    const boite = vue.current;
    if (!boite || reduit) return;
    const io = new IntersectionObserver(([e]) => (etat.current.visible = e.isIntersecting), { rootMargin: "120px" });
    io.observe(boite);
    let image = 0;
    let avant = performance.now();
    const sens = envers ? 1 : -1;
    const pas = (now: number) => {
      const s = etat.current;
      const dt = Math.min(0.05, (now - avant) / 1000);
      avant = now;
      if (s.visible) {
        const cible = s.arret ? 0 : vitesse;
        const tau = s.arret ? ARRET : REPRISE;
        s.v += (cible - s.v) * (1 - Math.exp(-dt / tau));
        if (s.arret && s.v < 2) s.v = 0;
        if (s.v) {
          s.decalage = boucler(s.decalage + sens * s.v * dt, s.taille);
          if (piste.current) piste.current.style.transform = `translate3d(${s.decalage.toFixed(2)}px,0,0)`;
        }
      }
      image = requestAnimationFrame(pas);
    };
    image = requestAnimationFrame(pas);
    return () => {
      cancelAnimationFrame(image);
      io.disconnect();
    };
  }, [envers, reduit, vitesse]);

  if (reduit) {
    return <div className="flex flex-wrap gap-2.5 px-5 py-4 min-[640px]:px-6 min-[640px]:py-6">{children(false)}</div>;
  }
  return (
    <div
      ref={vue}
      className="relative min-w-0 flex-1 overflow-clip py-4 min-[640px]:py-6"
      style={fondu(8)}
      onPointerEnter={(e) => e.pointerType === "mouse" && (etat.current.arret = true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && (etat.current.arret = false)}
    >
      <div ref={piste} className="flex w-max will-change-transform">
        <div ref={tour} className="flex shrink-0 gap-2.5 pr-2.5">
          {children(false)}
        </div>
        {Array.from({ length: tours - 1 }, (_, k) => (
          <div key={k} aria-hidden="true" className="flex shrink-0 gap-2.5 pr-2.5">
            {children(true)}
          </div>
        ))}
      </div>
    </div>
  );
}

function Element({ texte, copie }: { texte: string; copie: boolean }) {
  return (
    <span
      aria-hidden={copie || undefined}
      className="flex h-11 shrink-0 items-center whitespace-nowrap rounded-[10px] border border-black/[0.07] bg-white px-4 text-[15px] font-medium tracking-[-0.01em] text-[#202322] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-200 hover:border-black/[0.14]"
    >
      {texte}
    </span>
  );
}

export default function ToutCompris() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-black/[0.07] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {COMPRIS.rangees.map((r, i) => {
        const allure = ALLURES[i % ALLURES.length];
        return (
          <div key={r.nom} className={`flex flex-col min-[640px]:flex-row min-[640px]:items-stretch ${i > 0 ? "border-t border-black/[0.07]" : ""}`}>
            <h3 className="flex shrink-0 items-center gap-2 px-5 pt-5 text-[14px] font-medium text-[#84877f] min-[640px]:w-48 min-[640px]:border-r min-[640px]:border-black/[0.07] min-[640px]:px-6 min-[640px]:py-0">
              <span className="tabular-nums text-[#121212]/30">{String(i + 1).padStart(2, "0")}</span>
              {r.nom}
            </h3>
            <div className="flex min-w-0 flex-1 bg-[#121212]/[0.018]">
              <Defile vitesse={allure.vitesse} envers={allure.envers}>
                {(copie) => r.elements.map((t) => <Element key={t} texte={t} copie={copie} />)}
              </Defile>
            </div>
          </div>
        );
      })}
    </div>
  );
}
