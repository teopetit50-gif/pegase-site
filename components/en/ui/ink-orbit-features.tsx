"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/ui/ink-orbit-features.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* 26/11/2026 — « Ink Orbit Features » (21st.dev), adapté pour l'accueil
   (Teo : « en bas, à la place de l'autre truc, tu mets ça »). Il remplace
   les cartes « liste des sociétés » et « votre proposition » de la section
   « Votre nom sur chaque document » (SxMarque).

   Écarts avec l'original, voulus :
   - thème clair seul, sur le fond de la page : plus de page hachurée, de
     cadre de section ni de titre (la section porte déjà le sien) ;
   - la police est celle de la page (`--ib-sans: inherit`) ;
   - la marque est le logo d'Omega (public/logo-pegase.png), pas le « N » ;
   - textes en français, et aucun chiffre présenté comme un résultat réel :
     la courbe est un exemple, les personnes sont des dessins ;
   - plus de bascule clair/sombre ni d'effet qui pose un état au montage
     (la règle react-hooks/set-state-in-effect du dépôt le refuse).

   24/12/2026 (Teo : « ça lague, c'est pas fluide ») — rien ne bouge sans
   arrêt DANS le SVG : à chaque image, l'iPhone recalculait et repeignait
   tout le schéma (48 ms, il en faut moins de 16). Les billes, les pastilles,
   le halo et le document qui arrive sont posés par-dessus en HTML, à la même
   place et au même rythme, et ne jouent que sur `transform` et `opacity`.
   Les minuteries s'arrêtent quand la carte n'est plus à l'écran. */

import React from "react";

export type InkFeatureCopy = { title: string; description: string };
export type InkFeatures = {
  collaboration: InkFeatureCopy;
  reports: InkFeatureCopy;
  integrations: InkFeatureCopy & { tools: string[] };
  insights: InkFeatureCopy & { values: number[]; forecastFrom: number };
};

export type InkOrbitFeaturesProps = {
  /** Sur la puce centrale du schéma (premier mot, en capitales). */
  brand?: string;
  /** Préfixe des documents qui sortent de la pile (« FACTURE » → FACTURE #129). */
  documentLabel?: string;
  team?: string[];
  features?: Partial<InkFeatures>;
  className?: string;
  style?: React.CSSProperties;
};

/* ------------------------------------------------------------------ logic */

function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v));
}

// Courbe lissée et aire fermée à travers les valeurs, dans une boîte w×h.
function chartPaths(values: number[], w: number, h: number, pad: number) {
  const n = values.length;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const pts = values.map(
    (v, i) =>
      [
        pad + (n < 2 ? 0 : (i / (n - 1)) * (w - pad * 2)),
        h - pad - ((v - lo) / span) * (h - pad * 2),
      ] as [number, number],
  );
  let line = "";
  pts.forEach(([x, y], i) => {
    if (i === 0) {
      line = "M" + x.toFixed(1) + "," + y.toFixed(1);
      return;
    }
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    line +=
      " C" + cx.toFixed(1) + "," + py.toFixed(1) + " " + cx.toFixed(1) + "," + y.toFixed(1) + " " + x.toFixed(1) + "," + y.toFixed(1);
  });
  const area = n
    ? line + " L" + pts[n - 1][0].toFixed(1) + "," + (h - pad) + " L" + pts[0][0].toFixed(1) + "," + (h - pad) + " Z"
    : "";
  return { line, area, points: pts };
}

function nearestIndex(xs: number[], x: number): number {
  let best = 0;
  for (let i = 1; i < xs.length; i++) if (Math.abs(xs[i] - x) < Math.abs(xs[best] - x)) best = i;
  return best;
}

/* Une cote du dessin, à l'échelle où il est affiché (`--u` = une unité du
   viewBox, posée par <Vif>). */
const u = (n: number) => "calc(var(--u) * " + +n.toFixed(2) + ")";

type Point = [number, number];

// Les points d'une courbe de Bézier, à pas égal : la bille avance à vitesse constante.
function surLaCourbe(a: Point, b: Point, c: Point, d: Point, n = 14): Point[] {
  const fins = Array.from({ length: 201 }, (_, i): Point => {
    const t = i / 200;
    const s = 1 - t;
    const k = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t];
    const en = (j: 0 | 1) => k[0] * a[j] + k[1] * b[j] + k[2] * c[j] + k[3] * d[j];
    return [en(0), en(1)];
  });
  const parcouru = [0];
  for (let i = 1; i < fins.length; i++) parcouru.push(parcouru[i - 1] + Math.hypot(fins[i][0] - fins[i - 1][0], fins[i][1] - fins[i - 1][1]));
  return Array.from({ length: n + 1 }, (_, i) => fins[parcouru.findIndex((l) => l >= (parcouru[200] * i) / n - 1e-6)]);
}

// Les images d'un trajet : chaque point à sa part du chemin, comptée depuis le coin (x0, y0) du passage.
function trajet(nom: string, points: Point[], x0: number, y0: number): string {
  const parcouru = [0];
  for (let i = 1; i < points.length; i++) parcouru.push(parcouru[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  const total = parcouru[parcouru.length - 1] || 1;
  return "@keyframes " + nom + "{" + points.map(([x, y], i) => +((parcouru[i] / total) * 100).toFixed(2) + "%{transform:translate(" + u(x - x0) + "," + u(y - y0) + ")}").join("") + "}";
}

/* --------------------------------------------------------------- defaults */

const D_FEATURES: InkFeatures = {
  collaboration: {
    title: "The whole team on the same data",
    description: "Everyone works on the same customers and the same figures, company by company, without jumping between tools.",
  },
  reports: {
    title: "Documents on your letterhead",
    description: "Quotes, invoices and follow-ups come out ready, under the name of the company that issues them.",
  },
  integrations: {
    title: "Your tools stay connected",
    description: "Spreadsheets, documents, storage: Omega connects to what you already use.",
    tools: ["Spreadsheet", "Drive", "Documents", "Search"],
  },
  insights: {
    title: "The trend, week after week",
    description: "What has been invoiced, and where the coming weeks are heading.",
    values: [22, 26, 24, 31, 29, 36, 34, 41, 39, 47, 52, 58],
    forecastFrom: 8,
  },
};

const D_TEAM = ["Maya · reviewing a quote", "Hugo · invoicing", "Léa · following up", "Karim · orders", "Inès · away"];

/* -------------------------------------------------------------- component */

export default function InkOrbitFeatures({
  brand = "Omega",
  documentLabel = "INVOICE",
  team = D_TEAM,
  features,
  className = "",
  style,
}: InkOrbitFeaturesProps) {
  const uid = "ib" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const F: InkFeatures = {
    collaboration: { ...D_FEATURES.collaboration, ...features?.collaboration },
    reports: { ...D_FEATURES.reports, ...features?.reports },
    integrations: { ...D_FEATURES.integrations, ...features?.integrations },
    insights: { ...D_FEATURES.insights, ...features?.insights },
  };

  /* moins d'animations si le visiteur l'a demandé ; lu dans un rappel
     d'image, jamais en direct dans le corps de l'effet */
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    const t = requestAnimationFrame(sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(t);
      motion.removeEventListener("change", sync);
    };
  }, []);

  const [featRef, featIn] = useInView(0.12);

  return (
    <div className={"ib-root " + className} style={style}>
      <style>{IB_CSS}</style>
      <div className="ib-reveal" ref={featRef as never} data-in={featIn}>
        <div className="ib-bento">
          <FlowCard brand={brand} documentLabel={documentLabel} team={team} features={F} uid={uid} reduced={reduced} />
          <IntegrationsCard copy={F.integrations} reduced={reduced} />
          <InsightsCard copy={F.insights} uid={uid} reduced={reduced} />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- pieces */

// vrai dès que l'élément est passé à l'écran
function useInView(threshold = 0.2) {
  const ref = React.useRef(null as HTMLElement | null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return [ref, inView] as const;
}

// vrai tant que l'élément est à l'écran, faux dès qu'il en sort
function useVisible() {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((es) => setVisible(es[es.length - 1].isIntersecting), { rootMargin: "80px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, visible] as const;
}

// La couche de ce qui bouge, calée sur un dessin de `large` unités.
function Vif({ large, children }: { large: number; children: React.ReactNode }) {
  return (
    <div className="ib-vif" aria-hidden="true" style={{ "--u": "calc(100cqw / " + large + ")" } as React.CSSProperties}>
      {children}
    </div>
  );
}

function Brackets() {
  return (
    <>
      <span className="ib-c ib-c-tl" aria-hidden="true" />
      <span className="ib-c ib-c-tr" aria-hidden="true" />
      <span className="ib-c ib-c-bl" aria-hidden="true" />
      <span className="ib-c ib-c-br" aria-hidden="true" />
    </>
  );
}

/* la marque d'Omega, posée dans le SVG */
function Mark({ size = 18 }: { size?: number }) {
  return <image href="/logo-pegase.png" width={size} height={size} aria-hidden="true" />;
}

/* portraits dessinés — en gris, pour rester dans la palette */
const PORTRAITS = [
  { hair: "short", beard: true, glasses: false, skin: "#b9b4ae", hairC: "#2b2a29", shirt: "#3a3a3a", bg: "#d9d6d2" },
  { hair: "long", beard: false, glasses: false, skin: "#d6d0c9", hairC: "#8d7f6c", shirt: "#7b7b7b", bg: "#e6e3df" },
  { hair: "buzz", beard: false, glasses: true, skin: "#a7a19a", hairC: "#3d3c3a", shirt: "#1f1f1f", bg: "#cfcfcf" },
  { hair: "bun", beard: false, glasses: true, skin: "#9a8f84", hairC: "#1e1d1c", shirt: "#5a5a5a", bg: "#dedbd6" },
  { hair: "curly", beard: false, glasses: false, skin: "#7f746a", hairC: "#1a1918", shirt: "#8a8a8a", bg: "#d3d0cb" },
  { hair: "side", beard: true, glasses: true, skin: "#c7c0b8", hairC: "#5b5650", shirt: "#2c2c2c", bg: "#e1ded9" },
];

function Portrait({ index, size = 38, uid }: { index: number; size?: number; uid: string }) {
  const p = PORTRAITS[((index % PORTRAITS.length) + PORTRAITS.length) % PORTRAITS.length];
  const id = uid + "pt" + index;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bg} />
          <stop offset="1" stopColor="#9d9a96" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={"url(#" + id + ")"} />
      {p.hair === "long" && <path d="M18 30c0-12 6-19 14-19s14 7 14 19v20H18z" fill={p.hairC} />}
      {p.hair === "curly" &&
        [[22, 20], [28, 15], [36, 15], [42, 20], [45, 28], [19, 28]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" fill={p.hairC} />)}
      <path d="M8 64c2-12 12-18 24-18s22 6 24 18z" fill={p.shirt} />
      <rect x="27.5" y="36" width="9" height="11" rx="3" fill={p.skin} />
      <path d="M27.5 44c3 2.5 6 2.5 9 0v3h-9z" fill="#000" opacity=".12" />
      <ellipse cx="32" cy="28" rx="11" ry="13" fill={p.skin} />
      {p.hair === "short" && <path d="M21 25c0-9 5-13 11-13s11 4 11 13c-2-4-6-6-11-6s-9 2-11 6z" fill={p.hairC} />}
      {p.hair === "buzz" && <path d="M21.5 24c.5-8 5-11.5 10.5-11.5S42 16 42.5 24c-3-3-6.5-4-10.5-4s-7.5 1-10.5 4z" fill={p.hairC} opacity=".85" />}
      {p.hair === "bun" && (
        <>
          <circle cx="32" cy="11" r="6" fill={p.hairC} />
          <path d="M21 26c0-10 5-14 11-14s11 4 11 14c-2-5-6-7.5-11-7.5S23 21 21 26z" fill={p.hairC} />
        </>
      )}
      {p.hair === "long" && <path d="M21 27c0-10 5-15 11-15s11 5 11 15c-3-6-8-8-14-7-3 .5-6 3-8 7z" fill={p.hairC} />}
      {p.hair === "side" && <path d="M21 26c-1-9 5-14 12-14 6 0 11 4 10 12-4-5-10-6-17-3-2 1-4 3-5 5z" fill={p.hairC} />}
      {p.beard && <path d="M21.5 30c1 9 5 12 10.5 12s9.5-3 10.5-12c-2 4-5 5-10.5 5s-8.5-1-10.5-5z" fill={p.hairC} opacity=".9" />}
      <circle cx="27.5" cy="28" r="1.2" fill="#1a1a1a" />
      <circle cx="36.5" cy="28" r="1.2" fill="#1a1a1a" />
      {p.glasses && (
        <g fill="none" stroke="#1a1a1a" strokeWidth="1.1">
          <circle cx="27.5" cy="28" r="3.6" />
          <circle cx="36.5" cy="28" r="3.6" />
          <path d="M31.1 28h1.8" />
        </g>
      )}
      <path d="M29 34.5c1.8 1.2 4.2 1.2 6 0" fill="none" stroke="#1a1a1a" strokeWidth="1" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

function ToolGlyph({ index }: { index: number }) {
  const k = index % 4;
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {k === 0 && (
        <>
          <rect x="-6" y="-6" width="12" height="12" rx="1.5" />
          <path d="M-6 -2h12M-6 2h12M-1.5 -6v12" />
        </>
      )}
      {k === 1 && <path d="M-6.5 4 -2 -5h4l4.5 9zm2.4 0h9.2M-2 -5l4.5 9" />}
      {k === 2 && (
        <>
          <path d="M-4.5 -6.5h6l3 3v10h-9z" />
          <path d="M-2 0h4.5M-2 3h4.5" />
        </>
      )}
      {k === 3 && (
        <>
          <circle cx="-1" cy="-1" r="4.5" />
          <path d="M2.4 2.4 6 6" />
        </>
      )}
    </g>
  );
}

// Les quatre liaisons du grand schéma, et leurs billes.
const L1 = "M117,67 C196,67 210,100 262,100";
const L2 = "M117,73 C186,73 206,120 262,120";
const R1 = "M378,100 C412,100 418,86 450,86";
const R2 = "M378,120 C412,120 418,134 450,134";
const PASSAGES = [
  { x: 110, y: 60, w: 152, h: 66, billes: [0, 1] },
  { x: 378, y: 78, w: 72, h: 64, billes: [2, 3] },
];

function FlowCard({
  brand,
  documentLabel,
  team: noms,
  features,
  uid,
  reduced,
}: {
  brand: string;
  documentLabel: string;
  team: string[];
  features: InkFeatures;
  uid: string;
  reduced: boolean;
}) {
  const [cadre, visible] = useVisible();
  const [docs, setDocs] = React.useState(128);
  const [side, setSide] = React.useState("" as "" | "left" | "right");
  const [vise, setVise] = React.useState(-1);
  React.useEffect(() => {
    if (reduced || !visible) return;
    const t = setInterval(() => setDocs((n) => n + 1), 2800);
    return () => clearInterval(t);
  }, [reduced, visible]);
  const pos = [
    { x: 58, y: 38 },
    { x: 104, y: 22 },
    { x: 150, y: 40 },
    { x: 46, y: 92 },
    { x: 146, y: 114 },
  ];
  const team = pos.map((p, i) => ({ ...p, name: noms[i] ?? "" }));
  const chip = brand.split(" ")[0].toUpperCase();
  const chipLong = chip.length * 6.7 > 58;
  const rays = uid + "rays";
  const glow = uid + "glow";
  return (
    <div className="ib-frame ib-frame-hover ib-wide" ref={cadre} data-vif="">
      <Brackets />
      <div className="ib-card" style={{ padding: 0, overflow: "hidden" }}>
        <div className="ib-scene">
        <svg className="ib-diagram" viewBox="0 0 640 178" role="img" aria-label={"The team's work goes through " + brand + " and comes out as documents on your letterhead"}>
          <defs>
            <radialGradient id={glow} cx="320" cy="110" r="190" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="var(--ib-raise)" stopOpacity="1" />
              <stop offset="1" stopColor="var(--ib-raise)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={rays} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--ib-line-strong)" stopOpacity=".55" />
              <stop offset="1" stopColor="var(--ib-line-strong)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="640" height="178" fill={"url(#" + glow + ")"} />
          {[-62, -38, -14, 14, 38, 62].map((a, i) => (
            <path
              key={i}
              d={
                "M320,110 L" +
                (320 + Math.sin((a * Math.PI) / 180) * 260) +
                "," +
                (110 - Math.cos((a * Math.PI) / 180) * 260) +
                " L" +
                (320 + Math.sin(((a + 7) * Math.PI) / 180) * 260) +
                "," +
                (110 - Math.cos(((a + 7) * Math.PI) / 180) * 260) +
                "Z"
              }
              fill={"url(#" + rays + ")"}
              opacity=".5"
            />
          ))}

          {/* l'équipe */}
          <g onMouseEnter={() => setSide("left")} onMouseLeave={() => setSide("")}>
            <rect x="20" y="8" width="170" height="130" fill="transparent" />
            {team.map((m, i) => (
              <line key={"l" + i} x1={m.x} y1={m.y} x2="104" y2="70" stroke="var(--ib-line-strong)" strokeDasharray="2 3" />
            ))}
            <g transform="translate(91,57)">
              <rect width="26" height="26" rx="5" className="ib-node" />
              <g transform="translate(5,5)">
                <Mark size={16} />
              </g>
            </g>
            {team.map((m, i) => (
              <g
                key={i}
                className="ib-av"
                tabIndex={0}
                role="img"
                aria-label={m.name}
                onMouseEnter={() => setVise(i)}
                onMouseLeave={() => setVise(-1)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setVise(i)}
                onBlur={() => setVise(-1)}
              >
                <svg x={m.x - 11} y={m.y - 11} width="22" height="22" viewBox="0 0 22 22" overflow="visible">
                  <clipPath id={uid + "avc" + i}>
                    <circle cx="11" cy="11" r="11" />
                  </clipPath>
                  <g clipPath={"url(#" + uid + "avc" + i + ")"}>
                    <Portrait index={i} size={22} uid={uid + "f"} />
                  </g>
                  <circle cx="11" cy="11" r="10.5" fill="none" stroke="var(--ib-paper)" strokeWidth="1.5" />
                </svg>
                {i === 4 && <circle cx={m.x + 8} cy={m.y + 8} r="2.6" fill="var(--ib-faint)" stroke="var(--ib-paper)" />}
                <g className="ib-av-tip" transform={"translate(" + m.x + "," + (m.y - 18) + ")"}>
                  <rect x={-m.name.length * 2.45 - 6} y="-9" width={m.name.length * 4.9 + 12} height="14" rx="2" fill="var(--ib-inv)" />
                  <text x="0" y="1" textAnchor="middle" fontSize="7.5" fill="var(--ib-inv-ink)" fontFamily="var(--ib-sans)">
                    {m.name}
                  </text>
                </g>
              </g>
            ))}
          </g>

          {/* liaisons */}
          {[L1, L2].map((d, i) => (
            <path key={d} d={d} className={"ib-flow" + (side === "left" ? " ib-flow-on" : "") + (i ? " ib-dash" : "")} />
          ))}
          {[R1, R2].map((d, i) => (
            <path key={d} d={d} className={"ib-flow" + (side === "right" ? " ib-flow-on" : "") + (i ? " ib-dash" : "")} />
          ))}

          {/* la puce centrale */}
          <g transform="translate(262,88)">
            {reduced && <rect x="-4" y="-4" width="124" height="52" rx="8" fill="none" stroke="var(--ib-line)" />}
            <rect width="116" height="44" rx="6" className="ib-node" style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,.08))" }} />
            <g transform="translate(13,14)">
              <Mark size={16} />
            </g>
            <text
              x="36"
              y="26"
              fontSize="8.5"
              letterSpacing="1.4"
              fontWeight="600"
              fill="var(--ib-soft)"
              fontFamily="var(--ib-sans)"
              textLength={chipLong ? 58 : undefined}
              lengthAdjust={chipLong ? "spacingAndGlyphs" : undefined}
            >
              {chip}
            </text>
            <path d="M100 18l4 4-4 4" fill="none" stroke="var(--ib-muted)" strokeWidth="1.3" />
          </g>

          {/* la pile de documents */}
          <g onMouseEnter={() => setSide("right")} onMouseLeave={() => setSide("")}>
            {[2, 1].map((k) => (
              <rect
                key={k}
                x={450 + k * 12}
                y={40 - k * 10}
                width="138"
                height="102"
                rx="3"
                fill="var(--ib-raise)"
                stroke="var(--ib-line-strong)"
                opacity={1 - k * 0.25}
              />
            ))}
            {/* la place du document du dessus, pour le survol */}
            <rect x="450" y="40" width="138" height="102" fill="transparent" />
          </g>
        </svg>

        <Vif large={640}>
          {/* les pastilles de présence ; au survol, elles suivent leur portrait */}
          {team.slice(0, 4).map((m, i) => (
            <span
              key={i}
              className={"ib-suit" + (vise === i ? " ib-suit-on" : "")}
              style={{ left: u(m.x + 4.9), top: u(m.y + 4.9), width: u(6.2), height: u(6.2), transformOrigin: "calc(50% - " + u(8) + ") calc(50% - " + u(16) + ")" }}
            >
              <i className="ib-presence" style={{ borderWidth: u(1) }} />
            </span>
          ))}
          {/* les billes : le passage coupe la bille à ses deux bouts, là où la
              puce et le document la cachaient */}
          {!reduced &&
            PASSAGES.map((p) => (
              <span key={p.x} className="ib-passage" style={{ left: u(p.x), top: u(p.y), width: u(p.w), height: u(p.h) }}>
                {p.billes.map((i) => (
                  <i key={i} className="ib-pkt" style={{ animationName: "ib-bille-" + i, animationDuration: 2.2 + (i % 2) * 0.6 + "s", animationDelay: i * 0.35 + "s" }} />
                ))}
              </span>
            ))}
          {!reduced && <i className="ib-glow" style={{ left: u(257.5), top: u(83.5), width: u(125), height: u(53), border: "solid var(--ib-line)", borderWidth: u(1), borderRadius: u(8.5) }} />}
          {/* le document qui arrive sur la pile */}
          <div key={docs} className="ib-sheet-new" style={{ left: u(450), top: u(40), width: u(138), height: u(102) }}>
            <svg width="100%" height="100%" viewBox="0 0 138 102" overflow="visible">
              <rect width="138" height="102" rx="3" fill="var(--ib-raise)" stroke="var(--ib-line-strong)" />
              <g transform="translate(10,8)">
                <Mark size={10} />
              </g>
              <text x="24" y="16" fontSize="7" fill="var(--ib-muted)" fontFamily="var(--ib-mono)">
                {documentLabel + " #" + docs}
              </text>
              <rect x="10" y="24" width="64" height="5" rx="1" fill="var(--ib-ink)" opacity=".75" />
              <rect x="10" y="33" width="92" height="3" rx="1" fill="var(--ib-line-strong)" />
              <rect x="10" y="39" width="80" height="3" rx="1" fill="var(--ib-line-strong)" />
              <path d="M10 54h118M10 62h118M10 70h118" stroke="var(--ib-line)" strokeWidth="1" />
              <rect x="10" y="78" width="54" height="3" rx="1" fill="var(--ib-line-strong)" />
              <rect x="92" y="82" width="36" height="10" rx="2" fill="var(--ib-ink)" opacity=".85" />
            </svg>
          </div>
        </Vif>
        </div>
        <div className="ib-wide-copy" style={{ padding: "0 22px 20px" }}>
          <div>
            <h3>{features.collaboration.title}</h3>
            <p>{features.collaboration.description}</p>
          </div>
          <div>
            <h3>{features.reports.title}</h3>
            <p>{features.reports.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Les quatre outils, et le chemin qui mène à chacun depuis la puce.
const OUTILS = [
  { x: 66, y: 34 },
  { x: 66, y: 116 },
  { x: 234, y: 34 },
  { x: 234, y: 116 },
];
function versOutil(i: number): Point[] {
  const { x, y } = OUTILS[i];
  const dir = x < 150 ? -1 : 1;
  return [[150 + dir * 17, 75], [150 + dir * 42, 75], [150 + dir * 42, y], [x - dir * 15, y]];
}

function IntegrationsCard({ copy, reduced }: { copy: InkFeatures["integrations"]; reduced: boolean }) {
  const [cadre, visible] = useVisible();
  const [hover, setHover] = React.useState(-1);
  const [auto, setAuto] = React.useState(0);
  React.useEffect(() => {
    if (reduced || hover >= 0 || !visible) return;
    const t = setInterval(() => setAuto((a) => (a + 1) % 4), 1700);
    return () => clearInterval(t);
  }, [reduced, hover, visible]);
  const on = hover >= 0 ? hover : reduced ? -1 : auto;
  return (
    <div className="ib-frame ib-frame-hover" ref={cadre} data-vif="">
      <Brackets />
      <div className="ib-card">
        <div className="ib-scene">
        <svg className="ib-diagram" viewBox="0 0 300 150" role="group" aria-label="Integrations">
          {OUTILS.map((_, i) => (
            <path key={i} d={"M" + versOutil(i).join("L")} className={"ib-flow" + (on === i ? " ib-flow-on" : "")} />
          ))}
          <g transform="translate(133,58)">
            <rect width="34" height="34" rx="7" className="ib-node" style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,.08))" }} />
            <g transform="translate(8,8)">
              <Mark size={18} />
            </g>
          </g>
          {OUTILS.map((t, i) => (
            <g
              key={i}
              className={"ib-tool" + (on === i ? " ib-tool-on" : "")}
              tabIndex={0}
              role="img"
              aria-label={copy.tools[i] ?? "Tool"}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(-1)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(-1)}
            >
              <rect x={t.x - 15} y={t.y - 15} width="30" height="30" rx="6" className="ib-node" />
              <g transform={"translate(" + t.x + "," + t.y + ")"} style={{ color: "var(--ib-ink)" }}>
                <ToolGlyph index={i} />
              </g>
              <text
                x={t.x}
                y={t.y + (t.y < 75 ? -21 : 28)}
                textAnchor="middle"
                fontSize="8"
                fill="var(--ib-muted)"
                fontFamily="var(--ib-sans)"
                opacity={on === i ? 1 : 0}
                style={{ transition: "opacity .25s" }}
              >
                {copy.tools[i] ?? ""}
              </text>
            </g>
          ))}
          <text x="150" y="112" textAnchor="middle" fontSize="7" fill="var(--ib-faint)" fontFamily="var(--ib-mono)">
            {on >= 0 ? "sync · " + (copy.tools[on] ?? "").toLowerCase() : copy.tools.length + " connected"}
          </text>
        </svg>
        {!reduced && on >= 0 && (
          <Vif large={300}>
            <span className="ib-passage" style={{ left: u(OUTILS[on].x < 150 ? 81 : 167), top: 0, width: u(52), height: u(150) }}>
              <i key={on} className="ib-pkt" style={{ animationName: "ib-outil-" + on, animationDuration: "1.1s" }} />
            </span>
          </Vif>
        )}
        </div>
        <div style={{ marginTop: "auto" }}>
          <h3>{copy.title}</h3>
          <p>{copy.description}</p>
        </div>
      </div>
    </div>
  );
}

function InsightsCard({ copy, uid, reduced }: { copy: InkFeatures["insights"]; uid: string; reduced: boolean }) {
  const [ref, inView] = useInView(0.3);
  const [hover, setHover] = React.useState(-1);
  const W = 300;
  const H = 130;
  const vals = copy.values.length > 1 ? copy.values : [1, 2];
  const { line, area, points } = chartPaths(vals, W, H, 14);
  const split = clamp(copy.forecastFrom, 1, vals.length - 1);
  const fill = uid + "area";
  const last = points[points.length - 1];
  const i = hover >= 0 ? hover : points.length - 1;
  const p = points[i];
  const pct = Math.round(((vals[i] - vals[0]) / (vals[0] || 1)) * 100);
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(nearestIndex(points.map((q) => q[0]), ((e.clientX - r.left) / r.width) * W));
  };
  return (
    <div className="ib-frame ib-frame-hover" ref={ref as never} data-in={inView} data-vif="">
      <Brackets />
      <div className="ib-card">
        <div className="ib-scene">
        {/* le halo du dernier point passe sous la courbe */}
        {!reduced && hover < 0 && (
          <Vif large={W}>
            <i className="ib-glow" style={{ left: u(last[0] - 7), top: u(last[1] - 7), width: u(14), height: u(14), borderRadius: "50%", background: "var(--ib-ink)", opacity: 0.15 }} />
          </Vif>
        )}
        <svg
          className="ib-diagram ib-chart"
          viewBox={"0 0 " + W + " " + (H + 6)}
          onPointerMove={onMove}
          onPointerLeave={() => setHover(-1)}
          role="img"
          aria-label={copy.title + ": sample chart"}
        >
          <defs>
            <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--ib-ink)" stopOpacity=".12" />
              <stop offset="1" stopColor="var(--ib-ink)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="14" x2={W - 14} y1={H * g} y2={H * g} stroke="var(--ib-line)" />
          ))}
          <path d={area} fill={"url(#" + fill + ")"} />
          <path d={line} fill="none" stroke="var(--ib-ink)" strokeWidth="1.4" pathLength={1} className="ib-line-draw" opacity=".85" />
          <line x1={points[split][0]} x2={points[split][0]} y1="10" y2={H - 14} stroke="var(--ib-line-strong)" strokeDasharray="2 3" />
          <text x={points[split][0] - 4} y={H - 18} textAnchor="end" fontSize="7" fill="var(--ib-faint)" fontFamily="var(--ib-mono)">
             FORECAST </text>
          {hover >= 0 && <line x1={p[0]} x2={p[0]} y1="8" y2={H - 14} stroke="var(--ib-ink)" strokeOpacity=".35" />}
          <circle cx={p[0]} cy={p[1]} r="3.2" fill="var(--ib-raise)" stroke="var(--ib-ink)" strokeWidth="1.5" />
          <g transform={"translate(" + clamp(p[0], 40, W - 40) + "," + (p[1] < 34 ? p[1] + 22 : p[1] - 12) + ")"}>
            <rect x="-30" y="-11" width="60" height="15" rx="2" fill="var(--ib-inv)" />
            <text x="0" y="-1" textAnchor="middle" fontSize="7.5" fill="var(--ib-inv-ink)" fontFamily="var(--ib-mono)">
              {(i >= split ? "fcst. " : "sem. " + (i + 1) + " ") + (pct >= 0 ? "+" : "") + pct + "%"}
            </text>
          </g>
        </svg>
        </div>
        <div style={{ marginTop: "auto" }}>
          <h3>{copy.title}</h3>
          <p>{copy.description}</p>
        </div>
      </div>
    </div>
  );
}

/* Les trajets des billes, calculés une fois pour toutes. */
const BILLES = [
  trajet("ib-bille-0", surLaCourbe([117, 67], [196, 67], [210, 100], [262, 100]), PASSAGES[0].x, PASSAGES[0].y),
  trajet("ib-bille-1", surLaCourbe([117, 73], [186, 73], [206, 120], [262, 120]), PASSAGES[0].x, PASSAGES[0].y),
  trajet("ib-bille-2", surLaCourbe([378, 100], [412, 100], [418, 86], [450, 86]), PASSAGES[1].x, PASSAGES[1].y),
  trajet("ib-bille-3", surLaCourbe([378, 120], [412, 120], [418, 134], [450, 134]), PASSAGES[1].x, PASSAGES[1].y),
  ...OUTILS.map((o, i) => trajet("ib-outil-" + i, versOutil(i), o.x < 150 ? 81 : 167, 0)),
].join("");

/* Thème clair seul, sur le fond #f5f5f2 de l'accueil et sa police.
   26/11 (Teo : « les cartes sont trop grosses ») — le bloc tient dans
   1060 px (880 était trop petit), la grande carte dans 760. */
const IB_CSS = `
.ib-root{--ib-paper:#ffffff;--ib-card:#f4f4f5;--ib-raise:#ffffff;--ib-ink:#151515;--ib-soft:#3d3d3d;--ib-muted:#84877f;--ib-faint:#a8a8a8;--ib-line:#e2e2df;--ib-line-strong:#cfcfcb;--ib-bracket:#c9c9c5;--ib-inv:#161616;--ib-inv-ink:#f5f5f5;--ib-shadow:0 1px 2px rgba(0,0,0,.05),0 8px 24px -12px rgba(0,0,0,.12);--ib-sans:inherit;--ib-mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;position:relative;width:100%;box-sizing:border-box;color:var(--ib-ink);font-family:var(--ib-sans);font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;container-type:inline-size;max-width:1060px;margin:0 auto}
.ib-root :where(*){box-sizing:border-box}
.ib-root :focus-visible{outline:2px solid var(--ib-ink);outline-offset:2px}
.ib-root :where(svg){display:block;max-width:none;flex:none}
.ib-root :where(h3,p){margin:0;padding:0;font-size:inherit;font-weight:inherit}
.ib-reveal{opacity:0;transform:translateY(18px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}
.ib-reveal[data-in="true"]{opacity:1;transform:none}
.ib-frame{position:relative}
.ib-c{position:absolute;width:12px;height:12px;border-color:var(--ib-bracket);border-style:solid;border-width:0;pointer-events:none;transition:border-color .3s,transform .35s cubic-bezier(.2,.8,.2,1)}
.ib-c-tl{top:-6px;left:-6px;border-top-width:1.5px;border-left-width:1.5px}
.ib-c-tr{top:-6px;right:-6px;border-top-width:1.5px;border-right-width:1.5px}
.ib-c-bl{bottom:-6px;left:-6px;border-bottom-width:1.5px;border-left-width:1.5px}
.ib-c-br{bottom:-6px;right:-6px;border-bottom-width:1.5px;border-right-width:1.5px}
.ib-frame-hover:hover>.ib-c{border-color:var(--ib-ink)}
.ib-frame-hover:hover>.ib-c-tl{transform:translate(-3px,-3px)}
.ib-frame-hover:hover>.ib-c-tr{transform:translate(3px,-3px)}
.ib-frame-hover:hover>.ib-c-bl{transform:translate(-3px,3px)}
.ib-frame-hover:hover>.ib-c-br{transform:translate(3px,3px)}
.ib-bento{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(22px,3cqw,34px)}
@container (min-width:720px){.ib-bento{grid-template-columns:repeat(2,minmax(0,1fr))}.ib-wide{grid-column:1 / -1;width:min(100%,760px);justify-self:center}}
.ib-card{background:linear-gradient(180deg,var(--ib-raise),var(--ib-card));border:1px solid var(--ib-line);padding:clamp(14px,2cqw,22px);display:flex;flex-direction:column;gap:14px;transition:border-color .3s,box-shadow .35s}
.ib-card:hover{border-color:var(--ib-line-strong);box-shadow:var(--ib-shadow)}
.ib-card h3{font-size:15px;font-weight:550;letter-spacing:-.01em}
.ib-card p{font-size:13.5px;line-height:1.5;color:var(--ib-muted);max-width:44ch;margin-top:4px}
.ib-diagram{width:100%;height:auto;overflow:visible}
.ib-scene{position:relative;width:100%;container-type:inline-size}
.ib-bento>.ib-frame:not(.ib-wide) .ib-scene{max-width:320px;margin:8px auto 0}
.ib-vif{position:absolute;inset:0;pointer-events:none}
.ib-vif :where(span,i,div){position:absolute;display:block}
.ib-chart{position:relative}
.ib-wide-copy{display:grid;grid-template-columns:1fr;gap:16px}
@container (min-width:560px){.ib-wide-copy{grid-template-columns:1fr 1fr}}
.ib-flow{stroke:var(--ib-line-strong);fill:none;stroke-width:1.2;transition:stroke .3s}
.ib-flow-on{stroke:var(--ib-ink)}
.ib-dash{stroke-dasharray:3 4;animation:ib-dash 1.2s linear infinite}
.ib-passage{overflow:hidden}
.ib-pkt{left:calc(var(--u)*-2.2);top:calc(var(--u)*-2.2);width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);border-radius:50%;background:var(--ib-ink);animation:linear infinite backwards}
.ib-node{fill:var(--ib-raise);stroke:var(--ib-line-strong);transition:stroke .3s,transform .3s}
.ib-av{cursor:pointer;transition:transform .35s cubic-bezier(.2,.8,.2,1);transform-box:fill-box;transform-origin:center}
.ib-av:hover,.ib-av:focus-visible{transform:scale(1.18)}
.ib-av-tip{opacity:0;transition:opacity .2s;pointer-events:none}
.ib-av:hover .ib-av-tip,.ib-av:focus .ib-av-tip{opacity:1}
.ib-suit{transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.ib-suit-on{transform:scale(1.18)}
.ib-presence{inset:0;border:solid var(--ib-paper);border-radius:50%;background:#22c55e padding-box;animation:ib-pulse 2.2s ease-in-out infinite}
.ib-sheet-new{transform-origin:0 0;animation:ib-sheet-in .7s cubic-bezier(.2,.8,.2,1) both}
.ib-tool{cursor:pointer;transition:transform .3s cubic-bezier(.2,.8,.2,1);transform-box:fill-box;transform-origin:center}
.ib-tool:hover,.ib-tool-on{transform:translateY(-2px)}
.ib-tool rect{transition:stroke .3s}
.ib-tool-on rect.ib-node{stroke:var(--ib-ink)}
.ib-chart{cursor:crosshair}
.ib-line-draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.8s cubic-bezier(.4,.1,.2,1)}
[data-in="true"] .ib-line-draw{stroke-dashoffset:0}
.ib-glow{animation:ib-pulse 2s ease-in-out infinite}
@media (max-width:1023.98px){.ib-dash{animation-timing-function:steps(24)}}
@keyframes ib-dash{to{stroke-dashoffset:-14}}
@keyframes ib-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(1.35)}}
@keyframes ib-sheet-in{from{opacity:0;transform:translate(calc(var(--u)*14),calc(var(--u)*-10)) rotate(4deg)}to{opacity:1;transform:none}}
${BILLES}
.ib-bento>.ib-frame{display:flex;flex-direction:column}
.ib-bento>.ib-frame>.ib-card{flex:1}
@media (prefers-reduced-motion:reduce){
.ib-reveal{opacity:1;transform:none;transition:none}
.ib-dash,.ib-presence,.ib-glow,.ib-sheet-new{animation:none}
.ib-line-draw{transition:none;stroke-dashoffset:0}
}
`;
