"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/tarifs/ToutCompris.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* ══════════════════════════════════════════════════════════════════════
   /tarifs — 2 · tout est compris (22/12/2026)

   Repris de Folio (modèle acheté par Teo) : la roue de « Suggested
   queries », où une liste tourne d'un cran à la fois, l'élément du milieu
   en grand et net, les autres qui rapetissent et s'effacent vers le haut et
   le bas, chacun avec son petit pictogramme de couleur ; et le cadre de
   « How it works », un seul bloc blanc coupé en trois colonnes par des
   filets, le dessin en haut, le titre et la phrase dessous. Écarts voulus :
   · trois roues au lieu d'une, une par famille, chacune à son pas ;
   · la roue s'arrête sous la souris, hors de l'écran, et quand le visiteur
     réduit les animations ; la liste complète est lue par un lecteur
     d'écran ;
   · filets, rayons et police de la charte.
   Les rangées qui défilaient de côté (21/12) sont dans l'historique git.
   ══════════════════════════════════════════════════════════════════════ */
import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import {
  Activity,
  ArrowLeftRight,
  Banknote,
  BellRing,
  BookOpen,
  Boxes,
  Building2,
  Coins,
  DatabaseBackup,
  Download,
  FileText,
  FolderOpen,
  Hourglass,
  Inbox,
  Landmark,
  Lightbulb,
  MousePointerClick,
  PackageOpen,
  Radar,
  RefreshCw,
  ScrollText,
  ShoppingCart,
  Sunrise,
  TrendingDown,
  UserMinus,
  UserRound,
  Users,
  Wallet,
  type LucideProps,
} from "lucide-react";
import { COMPRIS } from "@/components/en/tarifs/textes";

type Icone = ComponentType<LucideProps>;

/* un pictogramme par élément, dans l'ordre des listes de textes.ts */
const ICONES: Icone[][] = [
  [Users, FileText, ShoppingCart, Wallet, Boxes, Landmark, Coins, Banknote, BellRing, BookOpen, Building2, FolderOpen, Inbox, ArrowLeftRight, ScrollText],
  [Sunrise, TrendingDown, UserMinus, PackageOpen, Hourglass, Lightbulb, MousePointerClick],
  [UserRound, RefreshCw, DatabaseBackup, Radar, FolderOpen, Download],
];
const PAS = [2200, 2800, 2500]; // ms entre deux crans, une allure par roue
const VUS = 3; // éléments visibles de chaque côté du milieu

function Roue({ elements, icones, pas }: { elements: string[]; icones: Icone[]; pas: number }) {
  const [cran, setCran] = useState(0);
  const boite = useRef<HTMLDivElement>(null);
  const arret = useRef(false);
  const n = elements.length;

  useEffect(() => {
    const el = boite.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    const t = setInterval(() => visible && !arret.current && setCran((c) => (c + 1) % n), pas);
    return () => {
      io.disconnect();
      clearInterval(t);
    };
  }, [n, pas]);

  return (
    <div
      ref={boite}
      className="tf-roue"
      aria-hidden="true"
      onPointerEnter={(e) => e.pointerType === "mouse" && (arret.current = true)}
      onPointerLeave={() => (arret.current = false)}
    >
      {elements.map((texte, i) => {
        const Ic = icones[i % icones.length] ?? Activity;
        /* la place de l'élément autour du milieu, de −n/2 à n/2 */
        const d = ((((i - cran + n / 2) % n) + n) % n) - n / 2;
        const rang = Math.max(-VUS - 1, Math.min(VUS + 1, Math.round(d)));
        return (
          <span
            key={texte}
            className="tf-roue-place"
            data-milieu={rang === 0}
            style={{ "--d": rang, "--a": Math.abs(rang) } as CSSProperties}
          >
            <span className="ch-picto" data-ton={i % 6}>
              <Ic className="size-4" strokeWidth={1.9} />
            </span>
            {texte}
          </span>
        );
      })}
    </div>
  );
}

export default function ToutCompris() {
  return (
    <div className="tf-roues">
      {COMPRIS.rangees.map((r, i) => (
        <div key={r.nom} className="tf-roues-col">
          <Roue elements={r.elements} icones={ICONES[i]} pas={PAS[i]} />
          <h3>{r.nom}</h3>
          <p>{r.texte}</p>
          <ul className="sr-only">
            {r.elements.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
