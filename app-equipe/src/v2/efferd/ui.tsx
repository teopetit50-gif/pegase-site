/* Les composants de la référence (efferd.com/view/dashboard-12, shadcn/ui « nova »), 13/12/2026.

   Teo, 13/12 : « le design que je t'ai donné en référence, c'est celui-là que je voulais ». Chaque composant
   reprend le balisage de la référence avec ses classes exactes (relevées dans docs/app-equipe/refonte-efferd/
   reference/index-dark.html) ; leurs règles viennent de la feuille de la référence, recopiées dans ./tw.css par
   outils/efferd-tw/generer.py. Ne pas retoucher une classe à la main sans la retrouver dans la référence. */
import { useSyncExternalStore, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowUp, Check, Info, Search } from 'lucide-react';
import { Tooltip, TooltipTrigger, Button as BoutonAria } from 'react-aria-components';
import Link from '../lien';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ——— Carte ——— */
export const CARTE = 'cn-card group/card flex flex-col bg-secondary shadow-none ring-0 dark:bg-secondary/50';
const CARTE_ENTETE =
  'cn-card-header group/card-header @container/card-header auto-rows-min has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] flex flex-wrap items-center justify-between gap-y-2';
const CARTE_TITRE = 'cn-card-title cn-font-heading flex items-center gap-1.5 text-muted-foreground text-xs';

type Div = HTMLAttributes<HTMLDivElement>;

export function Carte({ className, children, ...p }: Div) {
  return (
    <div data-slot="card" data-size="default" className={cx(CARTE, className)} {...p}>
      {children}
    </div>
  );
}
export function CarteEntete({ className, children, ...p }: Div) {
  return (
    <div data-slot="card-header" className={cx(CARTE_ENTETE, className)} {...p}>
      {children}
    </div>
  );
}
/** Le titre d'une carte : un h2 (le préflight lui rend la taille du texte), au dessin du card-title de la référence. */
export function CarteTitre({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <h2 data-slot="card-title" id={id} className={cx(CARTE_TITRE, className)}>
      {children}
    </h2>
  );
}
export function CarteContenu({ className, children, ...p }: Div) {
  return (
    <div data-slot="card-content" className={cx('cn-card-content', className)} {...p}>
      {children}
    </div>
  );
}

/* ——— L'infobulle et le « (i) » des titres de carte ——— */
const INFOBULLE = 'cn-tooltip-content cn-tooltip-content-aria z-50 w-fit max-w-xs bg-foreground text-background';

export function Infobulle({ texte, children }: { texte: ReactNode; children: ReactNode }) {
  return (
    <TooltipTrigger delay={0} closeDelay={0}>
      {children}
      <Tooltip offset={4} className={cx('efd', INFOBULLE)} data-slot="tooltip-content">
        {texte}
      </Tooltip>
    </TooltipTrigger>
  );
}

export function Indice({ libelle, texte }: { libelle: string; texte: ReactNode }) {
  return (
    <Infobulle texte={texte}>
      <BoutonAria
        data-slot="hint-trigger"
        aria-label={libelle}
        className="inline-flex shrink-0 cursor-help items-center justify-center text-muted-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <Info className="lucide lucide-info size-3" data-slot="hint-icon" />
      </BoutonAria>
    </Infobulle>
  );
}

/* ——— Variation (delta) : en-tête de carte (avec le rond fléché) ou ligne de chiffre (« +24 ») ——— */
export function Delta({ sens, children, forme = 'entete', gras = false }: { sens: 'hausse' | 'baisse'; children: ReactNode; forme?: 'entete' | 'ligne'; gras?: boolean }) {
  const couleur = sens === 'hausse' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400';
  if (forme === 'ligne') {
    return (
      <span className={cx('inline-flex items-center tabular-nums [&_svg]:size-3 [&_svg]:shrink-0', couleur, 'gap-0', gras && 'font-medium')} data-slot="delta">
        {sens === 'hausse' ? '+' : '−'}
        <span className="tabular-nums" data-slot="delta-value">
          {children}
        </span>
      </span>
    );
  }
  return (
    <span className={cx('inline-flex items-center gap-1 tabular-nums [&_svg]:size-3 [&_svg]:shrink-0', couleur, 'text-xs')} data-slot="delta">
      <span
        className={cx(
          'inline-flex size-3 shrink-0 items-center justify-center rounded-full [&_svg]:size-2! [&_svg]:shrink-0 [&_svg]:stroke-3! [&_svg]:text-background',
          sens === 'hausse' ? 'bg-emerald-500' : 'bg-red-500',
        )}
        data-slot="delta-icon"
        aria-hidden="true"
      >
        {sens === 'hausse' ? <ArrowUp /> : <ArrowDown />}
      </span>
      <span className="tabular-nums" data-slot="delta-value">
        {children}
      </span>
    </span>
  );
}

/* ——— Bouton ——— */
export type Variante = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
export type Taille = 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg';
const BOUTON =
  'cn-button group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0';
/* écrites en entier : outils/efferd-tw/generer.py ne recopie que les classes qu'il lit telles quelles dans les sources */
const VARIANTES: Record<Variante, string> = {
  default: 'cn-button-variant-default',
  secondary: 'cn-button-variant-secondary',
  outline: 'cn-button-variant-outline',
  ghost: 'cn-button-variant-ghost',
  destructive: 'cn-button-variant-destructive',
  link: 'cn-button-variant-link',
};
const TAILLES: Record<Taille, string> = {
  default: 'cn-button-size-default',
  xs: 'cn-button-size-xs',
  sm: 'cn-button-size-sm',
  lg: 'cn-button-size-lg',
  icon: 'cn-button-size-icon',
  'icon-xs': 'cn-button-size-icon-xs',
  'icon-sm': 'cn-button-size-icon-sm',
  'icon-lg': 'cn-button-size-icon-lg',
};
export const classesBouton = (variante: Variante = 'default', taille: Taille = 'default', className?: string) => cx(BOUTON, VARIANTES[variante], TAILLES[taille], className);

type PropsBouton = ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante; taille?: Taille; href?: undefined };
type PropsLien = Omit<HTMLAttributes<HTMLAnchorElement>, 'onClick'> & { variante?: Variante; taille?: Taille; href: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void };

/** Un objet sans certaines de ses clés (les props propres au Bouton, à ne pas poser sur l'élément). */
function sans<T extends object, K extends keyof T>(o: T, cles: K[]): Omit<T, K> {
  const r = { ...o };
  for (const k of cles) delete r[k];
  return r;
}

export function Bouton(p: PropsBouton | PropsLien) {
  const { variante = 'default', taille = 'default', className, children } = p;
  const commun = { 'data-slot': 'button', 'data-variant': variante, 'data-size': taille, className: classesBouton(variante, taille, className) };
  if (typeof p.href === 'string') {
    const reste = sans(p as PropsLien, ['variante', 'taille', 'className', 'children']);
    return (
      <Link {...reste} {...commun}>
        {children}
      </Link>
    );
  }
  const { type = 'button' } = p as PropsBouton;
  const reste = sans(p as PropsBouton, ['variante', 'taille', 'className', 'children', 'type']);
  return (
    <button type={type} {...reste} {...commun}>
      {children}
    </button>
  );
}

/* ——— Badge (couleurs d'état de la référence : rouge, ambre, émeraude ; pour un état sans couleur, les variantes
   « secondary » et « outline » du même badge, que la feuille de la référence porte) ——— */
export type Couleur = 'rouge' | 'ambre' | 'emeraude';
export type TeinteBadge = Couleur | 'neutre' | 'contour';
const TEINTE_BADGE: Record<Couleur, string> = { rouge: 'bg-red-500/10 text-red-500', ambre: 'bg-amber-500/10 text-amber-500', emeraude: 'bg-emerald-500/10 text-emerald-500' };
const BADGE =
  'cn-badge group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none';

export function Badge({ couleur, children, className, titre }: { couleur: TeinteBadge; children: ReactNode; className?: string; titre?: string }) {
  const variante = couleur === 'neutre' ? 'secondary' : couleur === 'contour' ? 'outline' : 'default';
  return (
    <span data-slot="badge" data-variant={variante} title={titre} className={cx(BADGE, couleur === 'neutre' ? 'cn-badge-variant-secondary' : couleur === 'contour' ? 'cn-badge-variant-outline' : cx('cn-badge-variant-default', TEINTE_BADGE[couleur]), className)}>
      {children}
    </span>
  );
}

/* ——— Case à cocher (Checkbox de shadcn : cn-checkbox ; l'état « coché » sur data-state, comme Radix) ——— */
export function Case({ coche, basculer, libelle, className }: { coche: boolean; basculer: () => void; libelle: string; className?: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={coche}
      aria-label={libelle}
      data-slot="checkbox"
      data-state={coche ? 'checked' : 'unchecked'}
      className={cx('cn-checkbox peer relative flex shrink-0 items-center justify-center outline-none disabled:cursor-not-allowed disabled:opacity-50', className)}
      onClick={basculer}
    >
      {coche ? (
        <span data-slot="checkbox-indicator" className="cn-checkbox-indicator grid place-content-center text-current transition-none">
          <Check className="lucide lucide-check" aria-hidden="true" />
        </span>
      ) : null}
    </button>
  );
}

/* ——— Champ de recherche (InputGroup de shadcn : cn-input-group, l'icône en tête) ——— */
export function Recherche({ valeur, changer, libelle, indication, className }: { valeur: string; changer: (v: string) => void; libelle: string; indication: string; className?: string }) {
  return (
    <div data-slot="input-group" role="group" className={cx('cn-input-group group/input-group relative flex w-full min-w-0 items-center outline-none has-[>textarea]:h-auto', className)}>
      <input
        type="search"
        data-slot="input-group-control"
        className="cn-input cn-input-group-input w-full min-w-0 flex-1 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
        placeholder={indication}
        aria-label={libelle}
        value={valeur}
        spellCheck={false}
        onChange={(e) => changer(e.target.value)}
      />
      <div data-slot="input-group-addon" data-align="inline-start" className="cn-input-group-addon cn-input-group-addon-align-inline-start order-first flex cursor-text items-center justify-center select-none" aria-hidden="true">
        <Search className="lucide lucide-search" />
      </div>
    </div>
  );
}

/* ——— Le tableau de la référence (carte « At-risk deals ») : un en-tête sur fond de carte, des rangées séparées d'un
   filet, et sous 1024 px chaque rangée en pile ——— */
export const TABLEAU = 'cn-rounded bg-card lg:bg-transparent';
/** vrai à partir de 1024 px, le palier « lg » où le tableau passe des piles aux rangées */
const LG = '(min-width: 1024px)';
const abonnerLg = (f: () => void) => {
  const m = window.matchMedia(LG);
  m.addEventListener('change', f);
  return () => m.removeEventListener('change', f);
};
export const useLg = () => useSyncExternalStore(abonnerLg, () => window.matchMedia(LG).matches, () => true);
export const TABLEAU_TETE = 'items-center gap-3 hidden rounded-lg bg-card px-3 py-2 text-muted-foreground text-xs lg:grid';
export const TABLEAU_RANGEE = 'border-b last:border-b-0';
export const TABLEAU_LIGNE = 'items-center gap-3 hidden min-h-14 px-3 py-4 lg:grid';
export const TABLEAU_PILE = 'flex flex-col gap-4 p-4 text-sm lg:hidden';

/* ——— Les onglets « line » de la référence (le calendrier de la semaine) : la liste et un onglet. Ils ne dessinent leur
   trait que dans un parent `cn-tabs group/tabs` en `data-orientation="horizontal"`, comme dans la référence. ——— */
export const ONGLETS =
  'cn-tabs-list group/tabs-list inline-flex items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col cn-tabs-list-variant-line';
export const ONGLET_LIGNE =
  'cn-tabs-trigger relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100';

/* ——— Barre de progression ——— */
const TEINTE_PROGRES: Record<Couleur, string> = {
  rouge: '*:data-[slot=progress-indicator]:bg-red-500',
  ambre: '*:data-[slot=progress-indicator]:bg-amber-500',
  emeraude: '*:data-[slot=progress-indicator]:bg-emerald-500',
};
export function Progression({ valeur, couleur, libelle }: { valeur: number; couleur?: Couleur; libelle: string }) {
  const v = Math.max(0, Math.min(100, valeur));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v)}
      aria-label={libelle}
      data-slot="progress"
      className={cx('cn-progress relative flex w-full items-center overflow-x-hidden h-1', couleur && TEINTE_PROGRES[couleur])}
    >
      <div data-slot="progress-indicator" className="cn-progress-indicator size-full flex-1 transition-all" style={{ transform: `translateX(-${100 - v}%)` }} />
    </div>
  );
}

/* ——— Avatar (initiales : l'app n'a pas de photos) ——— */
const AVATAR =
  'cn-avatar group/avatar relative flex shrink-0 select-none after:absolute after:inset-0 after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten';
export const initiales = (nom: string) =>
  (nom || '?')
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((m) => m[0]?.toUpperCase() ?? '')
    .join('');

export function Avatar({ nom, taille = 'sm', className, titre }: { nom: string; taille?: 'sm' | 'default'; className?: string; titre?: string }) {
  return (
    <span data-slot="avatar" data-size={taille} className={cx(AVATAR, className)} title={titre ?? nom}>
      <span data-slot="avatar-fallback" className="cn-avatar-fallback flex size-full items-center justify-center text-sm group-data-[size=sm]/avatar:text-xs">
        {initiales(nom)}
      </span>
    </span>
  );
}

export function GroupeAvatars({ noms, max = 3, taille = 'size-5' }: { noms: string[]; max?: number; taille?: string }) {
  const vus = noms.slice(0, max);
  const reste = noms.length - vus.length;
  return (
    <div data-slot="avatar-group" className="cn-avatar-group group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
      {vus.map((n) => (
        <Avatar key={n} nom={n} className={taille} />
      ))}
      {reste > 0 ? (
        <div data-slot="avatar-group-count" className="cn-avatar-group-count relative flex shrink-0 items-center justify-center ring-2 ring-background size-5 rounded-full bg-muted text-xs tabular-nums">
          +{reste}
        </div>
      ) : null}
    </div>
  );
}

/* ——— Chiffre clé (24 px, 600, tracking-tight) ——— */
export function Chiffre({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-2xl tabular-nums tracking-tight">{children}</span>;
}

/* ——— Une fenêtre de l'ancienne app (Dialogue de src/coquille/Communs.jsx), ouverte depuis une page refaite ———
   Elle se dessine en place et ses règles demandent un parent `.sx` hors de toute zone .efd : on la pose dans le
   conteneur des fenêtres de la coquille (`.sx.eq-dialogues`), le temps qu'elle soit refaite à son tour. */
export function AncienneFenetre({ children }: { children: ReactNode }) {
  const cible = typeof document === 'undefined' ? null : document.querySelector('.eq-dialogues');
  return cible ? createPortal(children, cible) : <>{children}</>;
}
