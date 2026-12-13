/* Les menus de la référence (DropdownMenu de shadcn/ui, style « nova » : cn-dropdown-menu-*), 13/12/2026.

   Le menu « ⋮ » de la carte Retention Rate de la référence en donne le contenant et l'élément (relevé dans
   docs/app-equipe/refonte-efferd/reference/index-dark.html, état « menu-points ») ; les éléments à cocher, les choix
   uniques, les titres et les séparateurs prennent les classes que shadcn leur donne (cn-dropdown-menu-checkbox-item,
   -radio-item, -label, -separator), dont la feuille de la référence porte les règles. Le comportement (clavier,
   focus, fermeture) est celui de react-aria-components, comme le reste de l'app. */
import { Fragment, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { Button as BoutonAria, Header, Menu, MenuItem, MenuSection, MenuTrigger, Popover, Separator, type Key, type Selection } from 'react-aria-components';
import { classesBouton, cx, type Taille, type Variante } from './ui';

/* la variante react-aria du contenant (cn-dropdown-menu-content-aria) : même dessin, et l'animation d'ouverture sur les
   attributs que pose react-aria (data-entering, data-placement) au lieu de ceux de Radix */
export const MENU_CONTENU = 'efd cn-dropdown-menu-content cn-dropdown-menu-content-aria cn-menu-target z-50 overflow-x-hidden overflow-y-auto outline-none';
const DESSIN = 'relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0';
export const MENU_ITEM = cx('cn-dropdown-menu-item group/dropdown-menu-item', DESSIN);
const MENU_COCHE = cx('cn-dropdown-menu-checkbox-item', DESSIN);
const MENU_RADIO = cx('cn-dropdown-menu-radio-item', DESSIN);

export type ElementMenu = {
  id: string;
  texte: ReactNode;
  /** le texte lu par la frappe au clavier quand `texte` n'est pas une chaîne */
  mots?: string;
  icone?: ReactNode;
  faire?: () => void;
  href?: string;
  desactive?: boolean;
};
export type SectionMenu = {
  id?: string;
  titre?: string;
  /** « unique » : un choix parmi plusieurs (radio) ; « multiple » : des cases à cocher */
  choix?: 'unique' | 'multiple';
  coches?: string[];
  elements: ElementMenu[];
};

/* react-aria veut des clés uniques dans tout le menu, sections comprises : chaque élément y prend « section/élément »
   (le 13/12, « statut » et « suivi » servaient à la fois aux colonnes et au regroupement, et le menu en perdait treize) */
const cleDe = (s: SectionMenu, i: number, id: string) => `${s.id ?? s.titre ?? i}/${id}`;
const idDe = (cle: Key) => String(cle).slice(String(cle).indexOf('/') + 1);

/** Un lien vers un autre site (carte, visio, Google Agenda) s'ouvre dans un nouvel onglet, comme dans les menus d'avant. */
const externe = (href?: string) => !!href && /^https?:/.test(href);

/** Le choix d'une section à choix : la clé qui vient de changer appelle l'action de son élément. */
function changer(s: SectionMenu, cles: Selection) {
  if (cles === 'all') return;
  const avant = new Set(s.coches ?? []);
  const apres = new Set([...cles].map(idDe));
  /* un choix unique qu'on reclique se décoche (react-aria vide alors la sélection) : son action est rappelée, à elle de
     retirer le choix (le filtre de l'Agenda) ou de le reposer tel quel */
  const touches =
    s.choix === 'unique' ? (apres.size ? [...apres].filter((k) => !avant.has(k)) : [...avant]) : [...new Set([...avant, ...apres])].filter((k) => avant.has(k) !== apres.has(k));
  for (const k of touches) s.elements.find((e) => e.id === k)?.faire?.();
}

export function Deroulant({
  libelle,
  declencheur,
  sections,
  variante = 'outline',
  taille = 'sm',
  className,
  titre,
  placement = 'bottom start',
  style,
  raccourci,
}: {
  libelle: string;
  declencheur: ReactNode;
  sections: SectionMenu[];
  variante?: Variante;
  taille?: Taille;
  className?: string;
  /** le nom du bouton quand il ne montre qu'une icône */
  titre?: string;
  placement?: 'bottom start' | 'bottom end';
  style?: CSSProperties;
  /** une touche qui ouvre le menu hors des champs de saisie, comme le « F » des Filtres et le « V » de l'Affichage
      des listes d'avant (lin/ListeFils.tsx, MenuPlain) : prise avant le cadre, où F ouvre la palette */
  raccourci?: string;
}) {
  const visibles = sections.filter((s) => s.elements.length);
  const [ouvert, setOuvert] = useState(false);
  useEffect(() => {
    if (!raccourci) return;
    const touche = (e: KeyboardEvent) => {
      const c = e.target as HTMLElement | null;
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || (c && (c.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(c.tagName)))) return;
      if (e.key.toLowerCase() !== raccourci.toLowerCase() || document.querySelector('[role=dialog], [aria-modal=true], [role=menu], .v2-voile, .eq-dialogue')) return;
      e.preventDefault();
      e.stopPropagation();
      setOuvert(true);
    };
    window.addEventListener('keydown', touche, true);
    return () => window.removeEventListener('keydown', touche, true);
  }, [raccourci]);
  return (
    <MenuTrigger {...(raccourci ? { isOpen: ouvert, onOpenChange: setOuvert } : {})}>
      <BoutonAria
        aria-label={titre}
        aria-keyshortcuts={raccourci}
        data-slot="button"
        data-variant={variante}
        data-size={taille}
        className={classesBouton(variante, taille, className)}
      >
        {declencheur}
      </BoutonAria>
      <Popover placement={placement} offset={4} className={MENU_CONTENU} style={{ minWidth: 128, maxHeight: 'min(24rem, var(--visual-viewport-height))', ...style }}>
        <Menu aria-label={libelle} className="outline-none" onAction={(k: Key) => visibles.flatMap((s, i) => (s.choix ? [] : s.elements.map((e) => ({ e, cle: cleDe(s, i, e.id) })))).find((x) => x.cle === k)?.e.faire?.()}>
          {visibles.map((s, i) => (
            <Fragment key={s.id ?? s.titre ?? i}>
              {i > 0 ? <Separator className="cn-dropdown-menu-separator" /> : null}
              <MenuSection
                className="cn-dropdown-menu-group"
                selectionMode={s.choix === 'unique' ? 'single' : s.choix === 'multiple' ? 'multiple' : 'none'}
                selectedKeys={s.choix ? new Set((s.coches ?? []).map((c) => cleDe(s, i, c))) : undefined}
                onSelectionChange={s.choix ? (cles) => changer(s, cles) : undefined}
                shouldCloseOnSelect={s.choix === 'multiple' ? false : undefined}
              >
                {s.titre ? <Header className="cn-dropdown-menu-label">{s.titre}</Header> : null}
                {s.elements.map((e) => (
                  <MenuItem key={e.id} id={cleDe(s, i, e.id)} href={e.href} target={externe(e.href) ? '_blank' : undefined} rel={externe(e.href) ? 'noreferrer' : undefined} isDisabled={e.desactive} textValue={e.mots ?? (typeof e.texte === 'string' ? e.texte : e.id)} className={s.choix === 'unique' ? MENU_RADIO : s.choix === 'multiple' ? MENU_COCHE : MENU_ITEM}>
                    {({ isSelected }) => (
                      <>
                        {s.choix ? (
                          <span className="cn-dropdown-menu-item-indicator pointer-events-none" aria-hidden="true">
                            {isSelected ? <Check className="lucide lucide-check" /> : null}
                          </span>
                        ) : null}
                        {e.icone}
                        {e.texte}
                      </>
                    )}
                  </MenuItem>
                ))}
              </MenuSection>
            </Fragment>
          ))}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}
