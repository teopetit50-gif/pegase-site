/* ══════════════════════════════════════════════════════════════════════
   Les pièces communes aux écrans de livraison (synthèse, restitution, mise
   en place, formation, démarrage, suivi mensuel), refaites le 13/12/2026 sur
   les composants de la référence (efferd dashboard-12).

   Ce que les écrans d'avant tiraient de Daliro devient :
     la liste « À faire » par groupes  → une carte par groupe (en-tête repliable,
                                          compte, dates) et des rangées de tableau
     l'encart d'envoi                  → une carte : titre, texte, aperçu du mail,
                                          pied à boutons
     la page à projeter (devis)        → des cartes par bloc et une carte
                                          « Propriétés » à droite
     les bascules à deux ou trois choix → le groupe de bascules de la référence
                                          (un second clic retire le choix)
   ══════════════════════════════════════════════════════════════════════ */
import { useState, type ReactNode } from 'react';
import { ChevronDown, Circle, CircleCheck, CircleDot } from 'lucide-react';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, TABLEAU_RANGEE, cx } from '../ui';
import { Bascule, Bascules, ENTREE, I } from '../blocs';

/** L'état d'une ligne : à faire, commencé, fait. */
export function Etat({ fait, encours = false, titre }: { fait: boolean; encours?: boolean; titre?: string }) {
  const C = fait ? CircleCheck : encours ? CircleDot : Circle;
  return (
    <span className={cx('flex shrink-0', fait ? 'text-foreground' : 'text-muted-foreground')} title={titre} role={titre ? 'img' : undefined} aria-label={titre}>
      <C {...I} className="size-4" />
    </span>
  );
}

/** Une puce sous le titre d'une ligne : une icône et un mot, au dessin d'un badge contour. */
export function Puce({ icone, titre, children }: { icone?: ReactNode; titre?: string; children: ReactNode }) {
  return (
    <Badge couleur="contour" titre={titre} className="max-w-full gap-1">
      {icone}
      <span className="truncate">{children}</span>
    </Badge>
  );
}

/** Un groupe de la liste : une carte, son en-tête repliable (nom, compte, dates), ses rangées. */
export function Groupe({ libelle, compte, dates, icone, action, children, ouvertDabord = true }: { libelle: string; compte?: number | string | null; dates?: ReactNode; icone?: ReactNode; action?: ReactNode; children: ReactNode; ouvertDabord?: boolean }) {
  const [ouvert, setOuvert] = useState(ouvertDabord);
  return (
    <Carte className="min-w-0" aria-label={compte != null ? `${libelle}, ${compte}` : libelle}>
      <CarteEntete className="flex-wrap gap-y-2">
        <CarteTitre>
          <button type="button" className="-ms-1 flex items-center gap-2 rounded-md px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-expanded={ouvert} aria-label={ouvert ? `Replier ${libelle}` : `Déplier ${libelle}`} onClick={() => setOuvert((o) => !o)}>
            <ChevronDown {...I} className={cx('size-4 text-muted-foreground transition-transform', ouvert ? null : '-rotate-90')} />
            {icone}
            <span>{libelle}</span>
          </button>
          {compte != null ? <span className="text-muted-foreground tabular-nums">{compte}</span> : null}
          {dates ? <span className="font-normal text-muted-foreground text-xs">{dates}</span> : null}
        </CarteTitre>
        {action}
      </CarteEntete>
      {ouvert ? (
        <CarteContenu>
          <ul className="rounded-lg border bg-card">{children}</ul>
        </CarteContenu>
      ) : null}
    </Carte>
  );
}

/** Une rangée de la liste : repère, état, titre et puces, puis ce qui se règle à droite. Le titre peut ouvrir un écran. */
export function Ligne({
  repere,
  etat,
  titre,
  bulle,
  puces,
  droite,
  ouvrir,
  ouvrirLibelle,
  avant,
  choisie,
  dessous,
}: {
  repere?: ReactNode;
  etat?: ReactNode;
  titre: ReactNode;
  bulle?: string;
  puces?: ReactNode;
  droite?: ReactNode;
  ouvrir?: () => void;
  ouvrirLibelle?: string;
  avant?: ReactNode;
  choisie?: boolean;
  dessous?: ReactNode;
}) {
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex flex-col gap-2 px-3 py-2.5', choisie ? 'bg-muted' : null)}>
      <div className="flex min-w-0 flex-col gap-2 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {avant}
          {repere != null ? <span className="w-14 shrink-0 font-mono text-muted-foreground text-xs">{repere}</span> : null}
          {etat}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            {ouvrir ? (
              <button type="button" className="truncate text-left font-medium text-sm underline-offset-4 hover:underline" title={bulle} aria-label={ouvrirLibelle} onClick={ouvrir}>
                {titre}
              </button>
            ) : (
              <span className="truncate font-medium text-sm" title={bulle}>
                {titre}
              </span>
            )}
            {puces ? <div className="flex min-w-0 flex-wrap gap-1">{puces}</div> : null}
          </div>
        </div>
        {droite ? <div className="flex shrink-0 flex-wrap items-center gap-2">{droite}</div> : null}
      </div>
      {dessous}
    </li>
  );
}

/** Deux ou trois choix, un seul à la fois ; un second clic sur le choix l'enlève. */
export function Choix({ options, valeur, changer, nom }: { options: { cle: string; libelle: string }[]; valeur: string | undefined | null; changer: (v: string | null) => void; nom: string }) {
  return (
    <Bascules libelle={nom}>
      {options.map((o) => (
        <Bascule key={o.cle} actif={valeur === o.cle} libelle={o.libelle} onClick={() => changer(valeur === o.cle ? null : o.cle)}>
          {o.libelle}
        </Bascule>
      ))}
    </Bascules>
  );
}

/** Une case de saisie d'une ligne. */
export function Saisie({ className, ...p }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(ENTREE, 'h-8', className)} {...p} />;
}

/** L'encart d'envoi : un titre, ce qui va se passer, l'aperçu du mail, les boutons. */
export function Envoi({ icone, titre, texte, mail, pied, id }: { icone?: ReactNode; titre: string; texte: ReactNode; mail?: { a: ReactNode; objet: ReactNode; extrait?: ReactNode } | null; pied?: ReactNode; id?: string }) {
  return (
    <Carte className="min-w-0" aria-labelledby={id}>
      <CarteEntete>
        <CarteTitre>
          {icone}
          <span id={id}>{titre}</span>
        </CarteTitre>
      </CarteEntete>
      <CarteContenu className="flex flex-col gap-4">
        <p className="text-pretty text-muted-foreground text-sm">{texte}</p>
        {mail ? (
          <div className="flex flex-col gap-2 rounded-lg border bg-card p-3 text-sm" aria-label="Aperçu du mail">
            <p className="flex gap-3">
              <span className="w-12 shrink-0 text-muted-foreground">À</span>
              <span className="min-w-0 break-words">{mail.a}</span>
            </p>
            <p className="flex gap-3">
              <span className="w-12 shrink-0 text-muted-foreground">Objet</span>
              <span className="min-w-0 break-words">{mail.objet}</span>
            </p>
            {mail.extrait ? <p className="line-clamp-3 text-pretty text-muted-foreground">{mail.extrait}</p> : null}
          </div>
        ) : null}
        {pied ? <div className="flex flex-wrap items-center gap-3">{pied}</div> : null}
      </CarteContenu>
    </Carte>
  );
}

/** Une ligne de texte au-dessus d'une liste : où on en est, et un lien. */
export function Intro({ children }: { children: ReactNode }) {
  return <p className="text-pretty text-muted-foreground text-sm">{children}</p>;
}

/** Un lien d'écran dans une phrase, au dessin du bouton lien de la référence. */
export function LienTexte({ onClick, children, libelle }: { onClick: () => void; children: ReactNode; libelle?: string }) {
  return (
    <Bouton variante="link" taille="xs" className="h-auto px-0" aria-label={libelle} onClick={onClick}>
      {children}
    </Bouton>
  );
}

/** Un bloc de la page à projeter : une carte repliable. */
export function BlocPage({ titre, compte, children }: { titre: string; compte?: string | null; children?: ReactNode }) {
  const [ouvert, setOuvert] = useState(true);
  return (
    <Carte className="min-w-0" aria-label={titre}>
      <CarteEntete>
        <CarteTitre>
          <button type="button" className="-ms-1 flex items-center gap-2 rounded-md px-1" aria-expanded={ouvert} onClick={() => setOuvert((o) => !o)}>
            <ChevronDown {...I} className={cx('size-4 text-muted-foreground transition-transform', ouvert ? null : '-rotate-90')} />
            <span>{titre}</span>
          </button>
          {compte ? <span className="font-normal text-muted-foreground text-xs">{compte}</span> : null}
        </CarteTitre>
      </CarteEntete>
      {ouvert && children ? <CarteContenu className="flex flex-col gap-3">{children}</CarteContenu> : null}
    </Carte>
  );
}

/** Une rangée de la page à projeter : une icône ou un numéro, le titre, ce qui va à droite. */
export function Rangee({ icone, titre, droite, rouge, children }: { icone?: ReactNode; titre: ReactNode; droite?: ReactNode; rouge?: boolean; children?: ReactNode }) {
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex flex-col gap-1 px-3 py-2.5 text-sm')}>
      <div className="flex items-start gap-3">
        {icone ? <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center text-muted-foreground text-xs tabular-nums">{icone}</span> : null}
        <span className="min-w-0 flex-1 text-pretty">{titre}</span>
        {droite ? <span className={cx('shrink-0 text-xs', rouge ? 'text-destructive' : 'text-muted-foreground')}>{droite}</span> : null}
      </div>
      {children}
    </li>
  );
}
export const Rangees = ({ children }: { children: ReactNode }) => <ul className="rounded-lg border bg-card">{children}</ul>;

/** Une liste du support : puces ou numéros, posés à la main (la feuille de la référence n'a pas de list-disc). */
export const Liste = ({ items, numeros }: { items: ReactNode[]; numeros?: boolean }) => (
  <ul className="flex flex-col gap-1">
    {items.map((x, i) => (
      <li key={i} className="flex gap-2">
        <span className="w-4 shrink-0 text-muted-foreground tabular-nums">{numeros ? `${i + 1}.` : '•'}</span>
        <span className="min-w-0">{x}</span>
      </li>
    ))}
  </ul>
);
