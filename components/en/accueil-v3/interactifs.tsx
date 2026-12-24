"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-v3/interactifs.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* Les morceaux de l'accueil qui bougent — recopiés du comportement de la
   référence (agent-ai-v1.21st.app) :
     · la grande citation, qui change toutes les 6 s, points cliquables ;
     · les chiffres, qui comptent depuis 0 à leur entrée à l'écran ;
     · la FAQ : filtres en pastilles, accordéon en hauteur 300 ms.
   Écart assumé : l'accordéon de la référence n'expose pas l'état de ses
   filtres ; ici chaque filtre porte aria-pressed. */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Plus, Volume2, VolumeX } from "lucide-react";
import { CITATIONS, FAQ, FAQ_CATEGORIES } from "@/components/accueil-v3/textes";

/* 05/11 (Teo) — deux flèches pour faire défiler les phrases à la main ;
   la flèche seule, sans rond ni fond autour (Teo : « juste les flèches »).
   À partir de lg elles encadrent la phrase, dans les marges ; en dessous
   elles encadrent les points, pour ne jamais couvrir le texte. Le défilement
   automatique continue, et repart de zéro à chaque clic (l'effet dépend de
   `i`). Les flèches du clavier marchent aussi quand le bloc a le focus. */
function Fleche({ sens, onClick, className = "" }: { sens: "avant" | "apres"; onClick: () => void; className?: string }) {
  const Icone = sens === "avant" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={sens === "avant" ? "Previous quote" : "Next quote"}
      className={`flex h-11 w-11 shrink-0 items-center justify-center text-white/55 transition-colors hover:text-white ${className}`}
    >
      <Icone className="w-7 h-7" strokeWidth={1.5} />
    </button>
  );
}

export function Citations() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % CITATIONS.length), 6000);
    return () => clearInterval(t);
  }, [i]);
  const n = CITATIONS.length;
  const avant = () => setI((k) => (k - 1 + n) % n);
  const apres = () => setI((k) => (k + 1) % n);
  const c = CITATIONS[i];
  return (
    <div
      className="relative"
      role="group"
      aria-roledescription="carrousel"
      aria-label="What we believe"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") avant();
        if (e.key === "ArrowRight") apres();
      }}
    >
      <Fleche sens="avant" onClick={avant} className="absolute left-0 top-[18%] hidden lg:flex" />
      <Fleche sens="apres" onClick={apres} className="absolute right-0 top-[18%] hidden lg:flex" />
      <div className="max-w-4xl mx-auto text-center ">
        <div key={i} className="aa-fade-in" aria-live="polite">
          <blockquote className="text-2xl md:text-4xl lg:text-5xl font-normal text-white leading-[1.2] tracking-tight mb-12 md:mb-16">
            
            “{c.texte}”
          </blockquote>
          <div className="flex items-center justify-center mb-6">
            <Image src="/logo-pegase-blanc.png" alt="" width={32} height={32} className="w-8 h-8 opacity-90" />
          </div>
          <div className="space-y-1">
            <p className="text-base md:text-lg font-medium text-white">{c.signe}</p>
            <p className="text-sm md:text-base text-white/50">{c.role}</p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 mt-12 md:mt-16">
          <Fleche sens="avant" onClick={avant} className="mr-3 lg:hidden" />
          {CITATIONS.map((_, k) => (
            <button
              key={k}
              aria-label={`Show quote ${k + 1}`}
              aria-current={k === i}
              onClick={() => setI(k)}
              className="group relative p-2"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  k === i ? "w-8 bg-white" : "w-1.5 bg-white/25 group-hover:bg-white/50"
                }`}
              />
            </button>
          ))}
          <Fleche sens="apres" onClick={apres} className="ml-3 lg:hidden" />
        </div>
      </div>
    </div>
  );
}

/* compte de 0 à la valeur en 1,6 s, à la première entrée à l'écran */
export function Compteur({ valeur, suffixe }: { valeur: number; suffixe: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setN(valeur));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const pas = (t: number) => {
          const p = Math.min(1, (t - t0) / 1600);
          setN(Math.round(valeur * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(pas);
        };
        raf = requestAnimationFrame(pas);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valeur]);
  return (
    <p
      ref={ref}
      className="text-2xl md:text-4xl lg:text-5xl font-normal text-white tracking-tight leading-none tabular-nums"
    >
      {n}
      <span className="text-white/85">{suffixe}</span>
    </p>
  );
}

export function Faq() {
  const [cat, setCat] = useState("Tout");
  const [ouverte, setOuverte] = useState<string | null>(null);
  const liste = FAQ.filter((q) => cat === "Everything" || q.cat === cat);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        {FAQ_CATEGORIES.map((c) => (
          <button
            key={c}
            aria-pressed={c === cat}
            onClick={() => {
              setCat(c);
              setOuverte(null);
            }}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
              c === cat
                ? "bg-white text-neutral-950"
                : "bg-white/[0.04] text-white/60 border border-white/[0.08] hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden px-6 md:px-8">
        {liste.map((q) => (
          <Reponse
            key={q.id}
            id={q.id}
            q={q.q}
            r={q.r}
            ouverte={ouverte === q.id}
            basculer={() => setOuverte((o) => (o === q.id ? null : q.id))}
          />
        ))}
      </div>
    </div>
  );
}

function Reponse({
  id,
  q,
  r,
  ouverte,
  basculer,
}: {
  id: string;
  q: string;
  r: string;
  ouverte: boolean;
  basculer: () => void;
}) {
  const corps = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    setH(ouverte ? (corps.current?.scrollHeight ?? 0) : 0);
  }, [ouverte]);
  return (
    <div className="border-b border-white/[0.06] last:border-b-0">
      <button
        id={`faq-${id}-q`}
        aria-expanded={ouverte}
        aria-controls={`faq-${id}-r`}
        onClick={basculer}
        className="w-full flex items-start justify-between gap-4 py-5 md:py-6 text-left group"
      >
        <span
          className={`text-base md:text-lg font-medium leading-snug transition-colors ${
            ouverte ? "text-white" : "text-white/85 group-hover:text-white"
          }`}
        >
          {q}
        </span>
        <span
          className={`shrink-0 w-7 h-7 rounded-full border border-white/[0.1] bg-white/[0.02] flex items-center justify-center text-white/55 transition-all duration-300 group-hover:border-white/20 group-hover:text-white ${
            ouverte ? "rotate-45 text-white" : ""
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
        </span>
      </button>
      <div
        id={`faq-${id}-r`}
        role="region"
        aria-labelledby={`faq-${id}-q`}
        style={{ height: h }}
        className="overflow-hidden transition-[height] duration-300 ease-out"
      >
        <div ref={corps} className="pb-5 md:pb-6 pr-12">
          <p className="text-sm md:text-base text-white/55 leading-relaxed">{r}</p>
        </div>
      </div>
    </div>
  );
}

/* La vidéo de démo (muette au départ, en boucle). Elle ne joue que lorsqu'elle
   est à l'écran, jamais en mouvement réduit, et porte un bouton pause : un
   mouvement automatique de plus de 5 s doit pouvoir s'arrêter (WCAG 2.2.2).

   14/12 (Teo, « le son il est que à partir du moment où il reste dans la
   section avec la vidéo et il regarde la vidéo ») : elle démarre toujours
   sans le son. Un clic sur la vidéo (ou sur le bouton haut-parleur) met le
   son et la reprend au début. Dès qu'elle sort de l'écran, elle se met en
   pause et le son se coupe : en revenant, il faut cliquer de nouveau. */
export function VideoDemo({ src, affiche, duree, inviteEnBas = false }: { src: string; affiche: string; duree: string; /* L'invitation au son en bas à gauche : au centre, elle cache les phrases du film. */ inviteEnBas?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [lecture, setLecture] = useState(false);
  const [son, setSon] = useState(false);
  /* 05/11 (Teo, « le compte à rebours ne descend pas ») — le badge
     décompte le temps restant de la boucle en cours, au rythme de
     `timeupdate` ; avant la première lecture il montre la durée totale. */
  const [reste, setReste] = useState(duree);
  const arretVoulu = useRef(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      arretVoulu.current = true;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!arretVoulu.current) v.play().catch(() => {});
        } else {
          v.pause();
          v.muted = true;
          setSon(false);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const basculer = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      arretVoulu.current = false;
      v.play().catch(() => {});
    } else {
      arretVoulu.current = true;
      v.pause();
    }
  };
  const basculerSon = () => {
    const v = ref.current;
    if (!v) return;
    if (v.muted) {
      v.muted = false;
      v.currentTime = 0;
      arretVoulu.current = false;
      setSon(true);
      v.play().catch(() => {
        v.muted = true;
        setSon(false);
      });
    } else {
      v.muted = true;
      setSon(false);
    }
  };
  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={affiche}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setLecture(true)}
        onPause={() => setLecture(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (!v.duration) return;
          const s = Math.max(0, Math.ceil(v.duration - v.currentTime));
          const t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
          setReste((r) => (r === t ? r : t));
        }}
        aria-label="Omega demo: your agents prepare the work, you approve in one click"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Toute la surface de la vidéo se clique pour mettre ou couper le son. */}
      <button
        type="button"
        onClick={basculerSon}
        aria-label={son ? "Mute the video" : "Watch the video with sound"}
        className="absolute inset-0 h-full w-full cursor-pointer"
      >
        {!son && !inviteEnBas && (
          <span className="aa-sombre absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-white/[0.08] bg-neutral-950/70 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
            <Volume2 className="h-4 w-4" aria-hidden="true" />
             Watch with sound </span>
        )}
      </button>
      <div className="absolute bottom-4 left-4 flex gap-2">
        <button
          type="button"
          onClick={basculer}
          aria-label={lecture ? "Pause video" : "Play video"}
          className="aa-sombre flex h-8 w-8 items-center justify-center rounded-md bg-neutral-950/70 backdrop-blur-md border border-white/[0.08] text-white/80 hover:text-white transition-colors"
        >
          {lecture ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>
        <button
          type="button"
          onClick={basculerSon}
          aria-label={son ? "Mute" : inviteEnBas ? "Watch with sound" : "Unmute"}
          className={`aa-sombre flex h-8 ${inviteEnBas && !son ? "gap-1.5 whitespace-nowrap px-2.5 text-xs font-medium" : "w-8"} items-center justify-center rounded-md bg-neutral-950/70 backdrop-blur-md border border-white/[0.08] text-white/80 hover:text-white transition-colors`}
        >
          {son || inviteEnBas ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          {inviteEnBas && !son && <span>Watch with sound</span>}
        </button>
      </div>
      <div className="aa-sombre pointer-events-none absolute bottom-4 right-4 px-2.5 py-1 rounded-md bg-neutral-950/70 backdrop-blur-md border border-white/[0.08]">
        <span className="text-xs font-mono tabular-nums text-white/80" aria-hidden="true">
          {reste}
        </span>
      </div>
    </>
  );
}
