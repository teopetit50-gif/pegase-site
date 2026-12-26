"use client";
/* G · clevision · shadcn-studio-bento-cards-10, relevé sur sa démo (voir
   Blocs21st.tsx). Composant client : la liste défile toute seule. */
import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  BedDouble,
  CalendarClock,
  CalendarDays,
  CalendarX,
  Camera,
  Car,
  ClipboardCheck,
  ClipboardList,
  ConciergeBell,
  FileText,
  FlaskConical,
  FolderOpen,
  Landmark,
  ListOrdered,
  MessagesSquare,
  Mic,
  Package,
  Percent,
  Receipt,
  ShieldCheck,
  Store,
  Tags,
  TriangleAlert,
  Truck,
  Users,
  HardHat,
  Wrench,
} from "lucide-react";
import { Reduit } from "@/components/ui/Reduit";

const ICONES = {
  reserves: ClipboardCheck,
  micro: Mic,
  facture: Receipt,
  calendrier: CalendarDays,
  chantier: HardHat,
  sousTraitants: Users,
  situation: FileText,
  retenue: ShieldCheck,
  comptoir: Store,
  arrivage: Truck,
  tarifs: Tags,
  stock: Package,
  creneau: CalendarX,
  laboratoire: FlaskConical,
  plan: ClipboardList,
  controle: CalendarClock,
  vehicule: Car,
  photos: Camera,
  amende: TriangleAlert,
  entretien: Wrench,
  pieces: FolderOpen,
  chronologie: ListOrdered,
  delais: CalendarClock,
  chambre: BedDouble,
  messages: MessagesSquare,
  extras: ConciergeBell,
  commission: Percent,
  communs: ArrowLeftRight,
  tresorerie: Landmark,
};
export type CleIcone = keyof typeof ICONES;

/* ── G · la carte à flux : deux pastilles reliées à une liste qui défile ──
   Géométrie relevée dans un cadre 352 × 210 : pastilles de 42 px à
   gauche (centres 53 et 157), jonction à x = 123, liste à droite.
   --pas : la hauteur d'une ligne et son écart. De 768 à 1279 px la liste n'a
   plus que 155 à 230 px : la note passe sous le nom, qui peut prendre deux
   lignes, au lieu d'être coupé (« PC Pôle enfance » devenait « P… »).
   Au téléphone, le schéma est celui de l'ordinateur, réduit d'un bloc
   (components/ui/Reduit.tsx). */
export default function CarteFlux({
  titre,
  texte,
  icone,
  items,
}: {
  titre: string;
  texte: string;
  icone: keyof typeof ICONES;
  items: { nom: string; note: string }[];
}) {
  const IconeHaut = ICONES[icone];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % items.length), 2200);
    return () => window.clearInterval(t);
  }, [items.length]);
  return (
    <div className="m21-carte flex h-[380px] flex-col gap-6 max-md:h-auto overflow-hidden rounded-xl bg-white p-4 text-sm">
      <Reduit ecran={608} marges={100}>
      <div aria-hidden="true" className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden max-md:h-[266px] max-md:flex-none">
        <div className="relative h-[210px] w-full max-w-[480px]">
          <svg viewBox="0 0 352 210" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
            {[
              "M 123,105 L 278,105",
              "M 123,105 L 123,52",
              "M 123,105 L 123,158",
              "M 123,52 L 21,53",
              "M 123,158 L 21,157",
            ].map((d) => (
              <g key={d}>
                <path d={d} stroke="#121212" strokeOpacity="0.2" strokeWidth="1" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                <path d={d} className="m21-faisceau" stroke="#f06a00" strokeWidth="1" strokeLinecap="round" pathLength={100} vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </svg>
          <span className="absolute left-0 top-[32px] z-[2] flex size-[42px] items-center justify-center rounded-xl border border-[#e5e5e0] bg-white text-[#121212] shadow-sm">
            <IconeHaut size={18} strokeWidth={1.6} />
          </span>
          <span className="absolute left-0 top-[136px] z-[2] flex size-[42px] items-center justify-center rounded-xl border border-[#121212] bg-[#121212] shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-pegase.png" alt="" className="size-[18px] invert" />
          </span>
          <div className="absolute inset-y-0 left-[46%] right-0 z-[2] flex items-center">
            <div className="relative h-[138px] w-full overflow-hidden md:max-xl:h-[190px]">
              <ul
                className="absolute inset-x-0 top-0 flex flex-col gap-[8px] px-px transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [--pas:46px] md:max-xl:[--pas:66px]"
                style={{ transform: `translateY(calc(var(--pas) * ${-i}))` }}
              >
                {[items[items.length - 1], ...items, ...items.slice(0, 2)].map((it, n) => (
                  <li
                    key={`${it.nom}-${n}`}
                    className={`flex h-[38px] items-center justify-between gap-3 rounded-xl border border-[#e5e5e0] bg-white px-3 transition-opacity duration-500 md:max-xl:h-[58px] md:max-xl:flex-col md:max-xl:items-start md:max-xl:justify-center md:max-xl:gap-[2px] md:max-xl:px-2.5 ${n === i + 1 ? "opacity-100" : "opacity-45"}`}
                  >
                    <span className="max-w-full truncate text-[13px] text-[#121212] md:max-xl:whitespace-normal md:max-xl:text-[12.5px] md:max-xl:leading-[16px]">{it.nom}</span>
                    <span className="shrink-0 text-[11px] text-[#84877f] md:max-xl:leading-[14px]">{it.note}</span>
                  </li>
                ))}
              </ul>
              <div className="pointer-events-none absolute inset-x-0 -top-2 h-[30%] bg-linear-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 -bottom-2 h-[30%] bg-linear-to-t from-white to-transparent" />
            </div>
          </div>
        </div>
      </div>
      </Reduit>
      <div className="flex shrink-0 flex-col gap-2">
        <h3 className="text-lg font-semibold tracking-[-0.01em] text-[#121212]">{titre}</h3>
        <p className="text-sm leading-relaxed text-[#84877f]">{texte}</p>
      </div>
    </div>
  );
}
