/* Les trois graphiques de la référence (efferd dashboard-12), redessinés en SVG au relevé du 13/12/2026 :
   la courbe en aire (« Revenue over time »), les barres groupées (« Retention Rate », recharts) et l'entonnoir
   (« Leads »). Géométrie, dégradés, masques, pointillés et étiquettes : les valeurs lues dans la page de la
   référence après ses animations (docs/app-equipe/refonte-efferd/reference/). Seules les données changent. */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "../lien";

/** La largeur d'un conteneur, suivie (les graphiques de la référence se calculent en pixels). */
function useLargeur<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [l, setL] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setL(el.getBoundingClientRect().width));
    ro.observe(el);
    setL(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);
  return [ref, l] as const;
}

/** Quatre pas « ronds » au-dessus du maximum : 0, p, 2p, 3p, 4p. */
export function pasRond(max: number) {
  if (max <= 4) return 1;
  const brut = max / 4;
  const p10 = 10 ** Math.floor(Math.log10(brut));
  const m = brut / p10;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p10;
}

/* ——— La courbe en aire ———
   Conteneur h-48 (md:h-60) ; tracé décalé de (32, 12), marges droite 28 et basse 42 ; cinq lignes pointillées
   4,4 sur var(--border), estompées aux bords (0 → 10 % → 90 % → 100 %) ; aire en dégradé chart-2 0,4 → 0,
   trait chart-2 1,5 estompé aux bords (0 → 15 % → 85 % → 100 %). */
export function CourbeAire({
  valeurs,
  etiquettes,
  format = (n: number) => String(n),
  libelle,
}: {
  valeurs: number[];
  etiquettes: { i: number; texte: string }[];
  format?: (n: number) => string;
  libelle: string;
}) {
  const [ref, largeur] = useLargeur<HTMLDivElement>();
  const id = useId().replace(/:/g, "");
  const [hauteur, setHauteur] = useState(240);
  useEffect(() => {
    const el = ref.current;
    if (el) setHauteur(el.getBoundingClientRect().height || 240);
  }, [largeur, ref]);
  const W = Math.max(0, largeur);
  const iw = Math.max(0, W - 60);
  const ih = Math.max(0, hauteur - 54);
  const pas = pasRond(Math.max(...valeurs, 0));
  const haut = pas * 4;
  const n = valeurs.length;
  const dx = n > 1 ? iw / (n - 1) : 0;
  const pts = valeurs.map(
    (v, i) => [i * dx, ih - (haut ? (v / haut) * ih : 0)] as const,
  );
  const ligne = pts
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(3)},${y.toFixed(3)}`)
    .join("");
  const aire = pts.length ? `${ligne}L${iw.toFixed(3)},${ih}L0,${ih}Z` : "";
  return (
    <div
      ref={ref}
      className="relative aspect-auto h-48 w-full md:h-60"
      style={{ aspectRatio: "2 / 1", touchAction: "none" }}
      role="img"
      aria-label={libelle}
    >
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          {W > 0 ? (
            <svg
              aria-hidden="true"
              className="overflow-visible"
              height={hauteur}
              width={W}
            >
              <defs>
                <clipPath id={`clip-${id}`}>
                  <rect height={ih + 48} width={iw + 48} x="-24" y="-24" />
                </clipPath>
              </defs>
              <rect fill="transparent" height={hauteur} width={W} x="0" y="0" />
              <g transform="translate(32,12)">
                <rect fill="transparent" height={ih} width={iw} x="0" y="0" />
                <g className="chart-grid">
                  <defs>
                    <linearGradient
                      id={`grille-${id}-g`}
                      x1="0%"
                      x2="100%"
                      y1="0%"
                      y2="0%"
                    >
                      <stop
                        offset="0%"
                        style={{ stopColor: "white", stopOpacity: 0 }}
                      />
                      <stop
                        offset="10%"
                        style={{ stopColor: "white", stopOpacity: 1 }}
                      />
                      <stop
                        offset="90%"
                        style={{ stopColor: "white", stopOpacity: 1 }}
                      />
                      <stop
                        offset="100%"
                        style={{ stopColor: "white", stopOpacity: 0 }}
                      />
                    </linearGradient>
                    <mask id={`grille-${id}`}>
                      <rect
                        fill={`url(#grille-${id}-g)`}
                        height={ih}
                        width={iw}
                        x="0"
                        y="0"
                      />
                    </mask>
                  </defs>
                  <g mask={`url(#grille-${id})`}>
                    {[0, 1, 2, 3, 4].map((k) => (
                      <line
                        key={k}
                        x1="0"
                        y1={ih - (k * ih) / 4}
                        x2={iw}
                        y2={ih - (k * ih) / 4}
                        fill="transparent"
                        shapeRendering="crispEdges"
                        stroke="var(--border)"
                        strokeWidth="1"
                        strokeDasharray="4,4"
                        strokeOpacity="1"
                      />
                    ))}
                  </g>
                </g>
                <g clipPath={`url(#clip-${id})`}>
                  <defs>
                    <linearGradient
                      id={`aire-${id}`}
                      x1="0%"
                      x2="0%"
                      y1="0%"
                      y2="100%"
                    >
                      <stop
                        offset="0"
                        style={{
                          stopColor: "var(--chart-2)",
                          stopOpacity: 0.4,
                        }}
                      />
                      <stop
                        offset="1"
                        style={{ stopColor: "var(--chart-2)", stopOpacity: 0 }}
                      />
                    </linearGradient>
                    <linearGradient
                      id={`bord-${id}-g`}
                      gradientUnits="userSpaceOnUse"
                      x1="0"
                      x2={iw}
                      y1="0"
                      y2="0"
                    >
                      <stop
                        offset="0%"
                        style={{ stopColor: "white", stopOpacity: 0 }}
                      />
                      <stop
                        offset="15%"
                        style={{ stopColor: "white", stopOpacity: 1 }}
                      />
                      <stop
                        offset="85%"
                        style={{ stopColor: "white", stopOpacity: 1 }}
                      />
                      <stop
                        offset="100%"
                        style={{ stopColor: "white", stopOpacity: 0 }}
                      />
                    </linearGradient>
                    <mask id={`bord-${id}`}>
                      <rect
                        fill={`url(#bord-${id}-g)`}
                        height={ih}
                        width={iw}
                        x="0"
                        y="0"
                      />
                    </mask>
                  </defs>
                  <g opacity="1">
                    <g mask={`url(#bord-${id})`}>
                      <path d={aire} fill={`url(#aire-${id})`} />
                      <path
                        d={ligne}
                        fill="transparent"
                        strokeLinecap="round"
                        stroke="var(--chart-2)"
                        strokeWidth="1.5"
                      />
                    </g>
                  </g>
                </g>
              </g>
            </svg>
          ) : null}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {etiquettes.map((e) => (
          <div
            key={e.i}
            className="absolute"
            style={{
              left: 32 + e.i * dx,
              bottom: 12,
              width: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <span className="whitespace-nowrap text-chart-label text-xs">
              {e.texte}
            </span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute overflow-hidden"
          style={{ top: -12, bottom: -12, left: 0, width: 32 }}
        >
          {[0, 1, 2, 3, 4].map((k) => (
            <div
              key={k}
              className="absolute flex h-0 items-center"
              style={{
                top: 24 + ih - (k * ih) / 4,
                right: 0,
                justifyContent: "flex-end",
                paddingRight: 8,
              }}
            >
              <span className="whitespace-nowrap text-chart-label text-xs">
                {format(k * pas)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ——— Les barres groupées ———
   Conteneur cn-chart h-56 (224 px), légende en haut (pastilles 8 × 8 rayon 2, gap 6, entre éléments 16, pb-3),
   tracé de y 28 à 194 ; barres de 8 px arrondies 4, espacées de 3, centrées dans leur bande ; mois à y 208,
   #666, 12 px, centrés. */
export type Serie = { cle: string; nom: string; couleur: string };
export function Barres({
  series,
  groupes,
  libelle,
}: {
  series: Serie[];
  groupes: { nom: string; valeurs: Record<string, number> }[];
  libelle: string;
}) {
  const [ref, W] = useLargeur<HTMLDivElement>();
  const max = Math.max(
    1,
    ...groupes.flatMap((g) => series.map((s) => g.valeurs[s.cle] || 0)),
  );
  const haut = max * 1.05;
  const bande = groupes.length ? W / groupes.length : 0;
  const groupe = series.length * 8 + (series.length - 1) * 3;
  /* comme l'axe de recharts (interval « preserveEnd ») : une étiquette qui chevaucherait sa voisine ne s'écrit pas, la dernière reste */
  const pas = bande
    ? Math.max(
        1,
        Math.ceil(
          (Math.max(0, ...groupes.map((g) => g.nom.length)) * 6.5 + 8) / bande,
        ),
      )
    : 1;
  const barre = (x: number, h: number) => {
    const y = 194 - h;
    if (h < 8) return `M ${x},194 L ${x + 8},194 L ${x + 8},${y} L ${x},${y} Z`;
    return `M ${x},${y + 4} A 4,4,0,0,1,${x + 4},${y} L ${x + 4},${y} A 4,4,0,0,1,${x + 8},${y + 4} L ${x + 8},190 A 4,4,0,0,1,${x + 4},194 L ${x + 4},194 A 4,4,0,0,1,${x},190 Z`;
  };
  return (
    <div
      data-slot="chart"
      className="cn-chart flex aspect-video justify-center text-xs mt-4 h-56 w-full"
      role="img"
      aria-label={libelle}
    >
      <div
        ref={ref}
        style={{
          width: "100%",
          height: "100%",
          minWidth: 0,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "auto",
            left: 0,
            top: 0,
          }}
        >
          <div className="flex items-center gap-4 pb-3 justify-start">
            {series.map((s) => (
              <div
                key={s.cle}
                className="flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
              >
                <div
                  className="h-2 w-2 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: s.couleur }}
                />
                {s.nom}
              </div>
            ))}
          </div>
        </div>
        {W > 0 ? (
          <svg
            width={W}
            height="224"
            viewBox={`0 0 ${W} 224`}
            style={{ width: "100%", height: "100%", display: "block" }}
            aria-hidden="true"
          >
            {series.map((s, k) => (
              <g key={s.cle}>
                {groupes.map((g, i) => {
                  const v = g.valeurs[s.cle] || 0;
                  if (!v) return null;
                  const x =
                    Math.round(bande * i + (bande - groupe) / 2) + k * 11;
                  return (
                    <path
                      key={g.nom}
                      d={barre(x, (v / haut) * 166)}
                      fill={s.couleur}
                    />
                  );
                })}
              </g>
            ))}
            {groupes.map((g, i) =>
              (groupes.length - 1 - i) % pas ? null : (
                <text
                  key={g.nom}
                  x={bande * i + bande / 2}
                  y="208"
                  fill="#666"
                  stroke="none"
                  textAnchor="middle"
                  style={{ fill: "rgb(102, 102, 102)" }}
                >
                  <tspan x={bande * i + bande / 2} dy="0.71em">
                    {g.nom}
                  </tspan>
                </text>
              ),
            )}
          </svg>
        ) : null}
      </div>
    </div>
  );
}

/* ——— L'entonnoir ———
   Cadre bg-card arrondi, h-56 (lg:h-64), colonnes séparées de 2 px ; chaque colonne : une enveloppe chart-2 à
   18 % (hauteur 88 % × valeur / première) et un cœur en dégradé chart-2 → chart-4 à 83 % (82,5 % de l'enveloppe),
   du niveau de l'étape à celui de la suivante ; filets de 2 px var(--color-border) ; valeur 14/600, pilule
   bg-foreground 12/700, libellé 12/500 muted-foreground. */
export type Etape = {
  cle: string;
  nom: string;
  valeur: number;
  href?: string;
  titre?: string;
};
export function Entonnoir({
  etapes,
  libelle,
}: {
  etapes: Etape[];
  libelle: string;
}) {
  const [ref, W] = useLargeur<HTMLDivElement>();
  const [H, setH] = useState(256);
  useEffect(() => {
    const el = ref.current;
    if (el) setH(el.getBoundingClientRect().height || 256);
  }, [W, ref]);
  const id = useId().replace(/:/g, "");
  const n = etapes.length;
  const w = n ? (W - 2 * (n - 1)) / n : 0;
  const v0 = etapes[0]?.valeur || 0;
  const env = (v: number) => (v0 ? 0.88 * H * (v / v0) : 0);
  const forme = (a: number, b: number, k = 1) => {
    const ha = env(a) * k;
    const hb = env(b) * k;
    return `M 0 ${(H - ha) / 2} L ${w} ${(H - hb) / 2} L ${w} ${(H + hb) / 2} L 0 ${(H + ha) / 2} Z`;
  };
  const pct = (v: number) => (v0 ? `${Math.round((v / v0) * 100)}%` : "—");
  const Case = ({
    e,
    i,
    children,
  }: {
    e: Etape;
    i: number;
    children: ReactNode;
  }) => {
    const style = {
      left: i * (w + 2),
      width: w,
      top: 0,
      height: H,
      zIndex: 20,
      opacity: 1,
    } as const;
    return e.href ? (
      <Link
        href={e.href}
        className="absolute cursor-pointer"
        style={style}
        aria-label={e.titre ?? `${e.nom} : ${e.valeur}`}
      >
        {children}
      </Link>
    ) : (
      <div className="absolute cursor-pointer" style={style}>
        {children}
      </div>
    );
  };
  return (
    <div
      ref={ref}
      className="relative select-none cn-rounded h-56 w-full overflow-hidden bg-card *:opacity-80 lg:h-64"
      style={{ aspectRatio: "2.2 / 1" }}
      role="group"
      aria-label={libelle}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        role="presentation"
        viewBox={`0 0 ${W || 1} ${H}`}
      />
      <div
        className="absolute inset-0 flex overflow-visible flex-row"
        style={{ gap: 2 }}
      >
        {W > 0
          ? etapes.map((e, i) => {
              const suite = etapes[i + 1]?.valeur ?? e.valeur;
              return (
                <div
                  key={e.cle}
                  className="pointer-events-none relative shrink-0 overflow-visible"
                  style={{ width: w, height: H, zIndex: 1, opacity: 1 }}
                >
                  <div className="absolute inset-0 overflow-visible">
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full overflow-visible"
                      preserveAspectRatio="none"
                      role="presentation"
                      viewBox={`0 0 ${w} ${H}`}
                    >
                      <defs>
                        <linearGradient
                          id={`ent-${id}-${i}`}
                          x1="0"
                          x2="1"
                          y1="0"
                          y2="0"
                        >
                          <stop offset="0%" stopColor="var(--chart-2)" />
                          <stop offset="100%" stopColor="var(--chart-4)" />
                        </linearGradient>
                      </defs>
                      <path
                        d={forme(e.valeur, suite)}
                        fill="var(--chart-2)"
                        opacity="0.18"
                      />
                      <path
                        d={forme(e.valeur, suite, 0.825)}
                        fill={`url(#ent-${id}-${i})`}
                        opacity="0.83"
                      />
                    </svg>
                  </div>
                </div>
              );
            })
          : null}
      </div>
      {W > 0 ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          role="presentation"
          viewBox={`0 0 ${W} ${H}`}
        >
          {etapes.slice(1).map((e, i) => (
            <line
              key={e.cle}
              stroke="var(--color-border)"
              strokeOpacity="1"
              strokeWidth="2"
              x1={(i + 1) * (w + 2) - 1}
              x2={(i + 1) * (w + 2) - 1}
              y1="0"
              y2={H}
            />
          ))}
        </svg>
      ) : null}
      {W > 0
        ? etapes.map((e, i) => (
            <Case key={e.cle} e={e} i={i}>
              <div
                className="absolute inset-0 flex flex-col items-center"
                style={{ opacity: 1 }}
              >
                <div className="flex h-[16%] items-end justify-center pb-1">
                  <span className="whitespace-nowrap font-semibold text-foreground text-sm">
                    {e.valeur.toLocaleString("fr-FR")}
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-center">
                  <span className="rounded-full bg-foreground px-3 py-1 font-bold text-background text-xs shadow-sm">
                    {pct(e.valeur)}
                  </span>
                </div>
                <div className="flex h-[16%] items-start justify-center pt-1">
                  <span className="whitespace-nowrap font-medium text-muted-foreground text-xs">
                    {e.nom}
                  </span>
                </div>
              </div>
            </Case>
          ))
        : null}
    </div>
  );
}
