/* eslint-disable @typescript-eslint/no-explicit-any -- les cartes de src/lib/audit.js n'ont pas de types. */
/* ══════════════════════════════════════════════════════════════════════
   Le kit des onglets « document » de la fiche client (compte rendu, fiche
   d'audit et sa salle, réponses, proposition, synthèse…), refait le
   13/12/2026 sur les composants de la référence (efferd dashboard-12).

   Ce sont les mêmes pièces que celles d'avant (src/ecrans/Audit.jsx et
   src/ecrans/GroupeAudit.jsx), avec le même fonctionnement, dessinées avec
   les composants de la référence :
     Rubrique        une carte (titre, nombre, « (i) », actions) dont le
                     contenu est la liste du tableau « At-risk deals » ;
     LigneDepliable  une rangée de ce tableau (icône, titre, aperçu en gris,
                     étiquette, compte, chevron du Collapsible de la barre
                     latérale) qui se déplie sur place, une seule à la fois ;
     Pastille        un bouton outline de la référence ;
     Elements        le texte d'une carte de fiche : puces, questions, cases,
                     champs, citations, sous-titres, mémos, tableaux ;
     Riche, Zone, CaseTexte, TableauTexte, Repli.
   Le gras (**…**), les repères [12:34] du compte rendu et la typographie
   (espaces insécables) suivent les mêmes règles qu'avant.
   ══════════════════════════════════════════════════════════════════════ */
import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { ChevronRight, FileText } from 'lucide-react';
import { ContexteReperes, typo } from '../../../ecrans/Audit.jsx';
import { ACHATS, STATUTS_DECOUPAGE, estAbordee, sansGras } from '../../../lib/audit.js';
import { Badge, Bouton, Case, TABLEAU, TABLEAU_LIGNE, TABLEAU_PILE, TABLEAU_RANGEE, cx, useLg, type TeinteBadge } from '../ui';
import { I, Tableau, ZONE } from '../blocs';
import { CarteOnglet } from './communs';

export { typo };

/** Un aperçu d'une ligne : quelques bouts de texte, sans gras ni guillemets, séparés par « · » (comme avant). */
export const apercu = (bouts: unknown[]) =>
  bouts
    .filter((b): b is string => typeof b === 'string' && !!b.trim())
    .map((b) => b.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim())
    .join(' · ');

/* ——— le texte ——— */

/** « **gras** suite » : le gras devient du gras, tout le reste reste du texte. */
function Gras({ texte }: { texte: string }) {
  return (
    <>
      {typo(texte)
        .split('**')
        .map((m: string, i: number) =>
          m ? (
            i % 2 ? (
              <strong key={i} className="font-medium text-foreground">
                {m}
              </strong>
            ) : (
              <span key={i}>{m}</span>
            )
          ) : null,
        )}
    </>
  );
}

const REPERE_TEXTE = /\[((?:\d{1,2}:)?\d{1,2}:\d{2})\]/;
const TITRE_REPERE: Record<string, string> = {
  trouvee: 'Trouvé dans la transcription : ouvrir à cette réplique',
  ailleurs: 'Dans la transcription, mais pas à cette minute',
  introuvable: 'Introuvable dans la transcription : à vérifier',
  repere: 'Ouvrir la transcription à cette minute',
  sans_transcription: 'Pas de transcription rangée pour ce rendez-vous',
};
/** La teinte d'un repère [12:34] : retrouvé (vert), à une autre minute (ambre), introuvable (rouge), sinon neutre. */
export const TEINTE_REPERE: Record<string, TeinteBadge> = { trouvee: 'emeraude', ailleurs: 'ambre', introuvable: 'rouge', repere: 'contour', sans_transcription: 'neutre' };

/** Un repère [12:34] : un badge qui ouvre la transcription à cette réplique. */
export function BoutonRepere({ heure, etat, titre, ouvrir }: { heure: string; etat: string; titre?: string; ouvrir: () => void }) {
  const t = titre ?? TITRE_REPERE[etat] ?? TITRE_REPERE.repere;
  return (
    <button type="button" className="inline-flex rounded-md align-middle outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" title={t} aria-label={`${heure} · ${t}`} onClick={ouvrir}>
      <Badge couleur={TEINTE_REPERE[etat] ?? 'contour'} className="tabular-nums">
        {heure}
      </Badge>
    </button>
  );
}

/** Le texte d'une fiche : le gras, et dans un compte rendu (ContexteReperes fourni) les repères [12:34] en boutons. */
export function Riche({ texte }: { texte: string }) {
  const reperes: any = useContext(ContexteReperes);
  if (!reperes || !REPERE_TEXTE.test(texte)) return <Gras texte={texte} />;
  const verifies = reperes.verifier(texte);
  const morceaux = String(texte).split(new RegExp(REPERE_TEXTE.source, 'g'));
  return (
    <>
      {morceaux.map((m, k) => {
        if (k % 2 === 0) return m ? <Gras key={k} texte={m} /> : null;
        const v = verifies[(k - 1) / 2] || { heure: m, etat: 'repere' };
        const titre = v.etat === 'ailleurs' && v.juste ? `${TITRE_REPERE.ailleurs} : plutôt à ${v.juste}` : TITRE_REPERE[v.etat];
        return <BoutonRepere key={k} heure={m} etat={v.etat} titre={titre} ouvrir={() => reperes.ouvrir(v)} />;
      })}
    </>
  );
}

/** La zone de texte de la référence (Textarea), qui grandit avec ce qu'on y écrit, comme celle d'avant. */
export function Zone({ valeur, surChange, className, ...reste }: { valeur: string; surChange: (v: string) => void; className?: string } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange' | 'className'>) {
  const zone = useRef<HTMLTextAreaElement>(null);
  const mesurer = () => {
    const z = zone.current;
    if (!z) return;
    z.style.height = 'auto';
    z.style.height = `${z.scrollHeight + 2}px`;
  };
  useLayoutEffect(mesurer, [valeur]);
  useEffect(() => {
    window.addEventListener('resize', mesurer);
    return () => window.removeEventListener('resize', mesurer);
  }, []);
  return <textarea ref={zone} rows={1} data-slot="textarea" className={cx(ZONE, 'resize-none', className)} value={valeur} onChange={(e) => surChange(e.target.value)} {...reste} />;
}

/** Une case à cocher de la référence (Checkbox) avec son texte : un clic sur le texte coche aussi. */
export function CaseTexte({ coche, surChange, libelle, children, desactive = false, titre }: { coche: boolean; surChange: (v: boolean) => void; libelle: string; children: ReactNode; desactive?: boolean; titre?: string }) {
  return (
    <label className={cx('flex items-start gap-2.5 text-sm', desactive ? 'opacity-50' : 'cursor-pointer')} title={titre}>
      <span className="mt-0.5 flex">
        <Case coche={coche} basculer={() => !desactive && surChange(!coche)} libelle={libelle} />
      </span>
      <span className={cx('min-w-0', coche && 'text-muted-foreground')}>{children}</span>
    </label>
  );
}

/** Le Collapsible de la référence : un bouton ghost avec son chevron, puis ce qu'il cache. */
export function Repli({ titre, children, ouvertDabord = false }: { titre: ReactNode; children: ReactNode; ouvertDabord?: boolean }) {
  const [ouvert, setOuvert] = useState(ouvertDabord);
  return (
    <div data-state={ouvert ? 'open' : 'closed'} className="group/collapsible flex flex-col gap-2">
      <Bouton variante="ghost" taille="xs" className="-ms-2 self-start text-muted-foreground" aria-expanded={ouvert} onClick={() => setOuvert((v) => !v)}>
        <ChevronRight {...I} data-icon="inline-start" className="transition-transform group-data-[state=open]/collapsible:rotate-90" />
        {titre}
      </Bouton>
      {ouvert ? <div className="flex flex-col gap-2">{children}</div> : null}
    </div>
  );
}

/** Un tableau d'une fiche (lignes de cellules, la première est l'en-tête) : le tableau « At-risk deals » de la référence,
 *  en rangées à partir de 1024 px et en piles « en-tête · valeur » en dessous. `colonnes` et `cellules` ajoutent des
 *  colonnes à droite (la case « Confirmé par lui » du compte rendu). */
export function TableauTexte({ lignes, colonnes = [], cellules, libelle, grille }: { lignes: string[][]; colonnes?: ReactNode[]; cellules?: (ligne: string[], j: number) => ReactNode[]; libelle?: string; grille?: string }) {
  const lg = useLg();
  const [tete = [], ...corps] = lignes;
  const n = tete.length + colonnes.length;
  const style = { gridTemplateColumns: grille ?? `repeat(${Math.max(1, n)}, minmax(0, 1fr))` };
  const entetes: ReactNode[] = [...tete.map((c, k) => <Riche key={k} texte={c} />), ...colonnes];
  return (
    <Tableau libelle={libelle ?? 'Tableau'} grille={style} colonnes={entetes} className="min-w-0">
      {corps.map((ligne, j) => {
        const valeurs: ReactNode[] = [...ligne.map((c, k) => <Riche key={k} texte={c} />), ...(cellules ? cellules(ligne, j) : [])];
        return (
          <div key={j} role="row" className={TABLEAU_RANGEE}>
            {lg ? (
              <div className={TABLEAU_LIGNE} style={style}>
                {valeurs.map((v, k) => (
                  <div key={k} role="cell" className="min-w-0 text-pretty text-sm">
                    {v}
                  </div>
                ))}
              </div>
            ) : (
              <div className={TABLEAU_PILE}>
                {valeurs.map((v, k) => (
                  <div key={k} className="flex items-start justify-between gap-3">
                    <span className="shrink-0 text-muted-foreground text-xs">{entetes[k]}</span>
                    <span className="min-w-0 text-right">{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </Tableau>
  );
}

/* ——— les lignes déroulantes ——— */

/** Une rubrique : une carte de la référence, dont le contenu est la liste du tableau « At-risk deals ». */
export function Rubrique({ titre, compte, indice, action, children, className }: { titre: string; compte?: ReactNode; indice?: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <CarteOnglet
      className={cx('min-w-0', className)}
      titre={
        <>
          {titre}
          {compte != null && compte !== '' ? <span className="font-normal text-muted-foreground tabular-nums">{compte}</span> : null}
        </>
      }
      indice={indice}
      action={action}
      contenu="px-2"
    >
      <ul aria-label={titre} className={TABLEAU}>
        {children}
      </ul>
    </CarteOnglet>
  );
}

/** Une rangée qui se déplie sur place : icône, titre, aperçu en gris, étiquette, compte, chevron. */
export function LigneDepliable({
  cle,
  titre,
  icone,
  apercu: texteApercu,
  compte,
  badge,
  teinte = 'neutre',
  ouvert,
  basculer,
  children,
}: {
  cle: string;
  titre: ReactNode;
  icone?: ReactNode;
  apercu?: ReactNode;
  compte?: ReactNode;
  badge?: ReactNode;
  teinte?: TeinteBadge;
  ouvert: boolean;
  basculer: (cle: string) => void;
  children?: ReactNode;
}) {
  const nom = typeof titre === 'string' ? titre : cle;
  return (
    <li id={`audit-${cle}`} data-state={ouvert ? 'open' : 'closed'} className={cx(TABLEAU_RANGEE, 'group/collapsible')}>
      <button
        type="button"
        aria-expanded={ouvert}
        aria-label={`${ouvert ? 'Replier' : 'Déplier'} : ${nom}`}
        onClick={() => basculer(cle)}
        className="flex w-full min-w-0 items-center gap-3 rounded-md px-3 py-3 text-left text-sm outline-none hover:bg-muted/50 focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <span className="flex shrink-0 text-muted-foreground [&_svg]:size-4">{icone || <FileText {...I} />}</span>
        <span className="min-w-0 font-medium">{titre}</span>
        {texteApercu ? (
          <>
            <span className="hidden min-w-24 flex-1 truncate text-muted-foreground xl:block">{texteApercu}</span>
            <span className="flex-1 xl:hidden" />
          </>
        ) : (
          <span className="flex-1" />
        )}
        {badge ? <Badge couleur={teinte}>{badge}</Badge> : null}
        {compte != null && compte !== '' ? <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{compte}</span> : null}
        <ChevronRight {...I} className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/collapsible:rotate-90" />
      </button>
      {ouvert ? <div className="flex flex-col gap-3 px-3 pt-1 pb-4">{children}</div> : null}
    </li>
  );
}

/** Une pastille d'en-tête (chrono, Démarrer, Copier, Supprimer…) : un bouton outline de la référence. */
export function Pastille({ icone, titre, onClick, actif, libelle }: { icone?: ReactNode; titre: ReactNode; onClick?: () => void; actif?: boolean; libelle?: string }) {
  if (!onClick)
    return (
      <Badge couleur="contour" className="h-7 gap-1.5 px-2.5">
        {icone}
        {titre}
      </Badge>
    );
  return (
    <Bouton variante={actif ? 'secondary' : 'outline'} taille="sm" aria-pressed={actif === undefined ? undefined : actif} aria-label={libelle} onClick={onClick}>
      {icone ? <span className="flex [&_svg]:size-4" data-icon="inline-start">{icone}</span> : null}
      {titre}
    </Bouton>
  );
}

/* ——— le contenu d'une carte de fiche ——— */

/** Ce que Fathom a entendu pour une question : le statut, sa réponse en une phrase, puis ses répliques mot pour mot. */
export function Entendu({ d, statut = true }: { d: any; statut?: boolean }) {
  const extraits = Array.isArray(d.extraits) ? d.extraits : [];
  const teinte: TeinteBadge = d.statut === 'repondue' ? 'emeraude' : d.statut === 'partielle' ? 'ambre' : 'neutre';
  return (
    <div className="flex flex-col gap-2 rounded-md border bg-card p-2.5 text-sm shadow-xs">
      {statut ? (
        <Badge couleur={teinte} className="self-start">
          {(STATUTS_DECOUPAGE as any)[d.statut] || d.statut}
        </Badge>
      ) : null}
      {d.resume ? <p className="text-pretty">{typo(d.resume)}</p> : null}
      {extraits.length > 0 ? (
        <Repli titre={extraits.length > 1 ? `${extraits.length} répliques de la transcription` : '1 réplique de la transcription'}>
          <ul className="flex flex-col gap-1.5 text-xs">
            {extraits.map((x: any) => (
              <li key={x.n} className="flex gap-2">
                <span className="shrink-0 text-muted-foreground tabular-nums">{x.debut}</span>
                <span className="min-w-0">
                  {x.qui ? <span className="font-medium">{x.qui} </span> : null}
                  {typo(x.texte)}
                </span>
              </li>
            ))}
          </ul>
        </Repli>
      ) : null}
    </div>
  );
}

/** Une question de la fiche : son numéro, son texte, l'aide, ce que Fathom a entendu, et la zone de réponse. */
export function Question({ x, reponses, noter, saisie, d }: { x: any; reponses: any; noter: (cle: string, v: any) => void; saisie: boolean; d?: any }) {
  const note = (reponses[x.id] || '').trim();
  const champ = saisie || !!note;
  const fait = !!note || estAbordee(d);
  return (
    <li className={cx(TABLEAU_RANGEE, 'flex gap-3 px-3 py-3')}>
      <span aria-hidden="true" className={cx('flex size-5 shrink-0 items-center justify-center rounded-full border text-xs tabular-nums', fait ? 'bg-foreground text-background' : 'text-muted-foreground')}>
        {x.num}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <label htmlFor={champ ? `audit-${x.id}` : undefined} className={cx('text-sm', fait ? 'text-muted-foreground' : 'font-medium')}>
          {typo(sansGras(x.texte))}
        </label>
        {x.aide ? (
          <p className="text-muted-foreground text-xs">
            <Riche texte={x.aide} />
          </p>
        ) : null}
        {d ? <Entendu d={d} /> : null}
        {champ ? <Zone id={`audit-${x.id}`} valeur={reponses[x.id] || ''} surChange={(v) => noter(x.id, v)} placeholder="Sa réponse…" /> : null}
      </div>
    </li>
  );
}

/**
 * Les éléments d'une carte, ceux qui se suivent et se ressemblent rangés ensemble (même découpage qu'avant).
 * `tableau`, facultatif : une fonction (élément, rang) qui rend un tableau à sa façon, ou rien pour garder le dessin d'ici.
 * `saisie` : faux, les questions et les champs s'affichent sans zone de réponse (sauf ceux où l'on a déjà écrit).
 * `decoupage` : { [id]: { statut, resume, extraits } }, ce que Fathom a entendu, rangé sous chaque question.
 */
export function Elements({
  carte,
  elements,
  reponses,
  noter,
  tableau = null,
  saisie = true,
  decoupage = null,
}: {
  carte: any;
  elements: any[];
  reponses: any;
  noter: (cle: string, v: any) => void;
  tableau?: ((e: any, i: number) => ReactNode) | null;
  saisie?: boolean;
  decoupage?: any;
}) {
  const groupes: any[] = [];
  for (const e of elements) {
    const sorte = e.type === 'info' ? 'infos' : e.type === 'question' || e.type === 'case' ? 'points' : e.type === 'champ' ? 'champs' : null;
    const dernier = groupes[groupes.length - 1];
    if (sorte && dernier?.sorte === sorte) dernier.elements.push(e);
    else groupes.push(sorte ? { sorte, elements: [e] } : { sorte: e.type, element: e });
  }
  return (
    <>
      {groupes.map((g, i) => {
        const e = g.element;
        if (g.sorte === 'infos') {
          return (
            <ul key={i} className="list-disc space-y-1 ps-5 text-sm marker:text-muted-foreground/70">
              {g.elements.map((x: any, j: number) => (
                <li key={j}>
                  <Riche texte={x.texte} />
                </li>
              ))}
            </ul>
          );
        }
        if (g.sorte === 'points') {
          return (
            <ul key={i} className={cx(TABLEAU, 'rounded-lg border')}>
              {g.elements.map((x: any) =>
                x.type === 'case' ? (
                  <li key={x.id} className={cx(TABLEAU_RANGEE, 'px-3 py-3')}>
                    <CaseTexte coche={reponses[x.id] === true} surChange={(v) => noter(x.id, v)} libelle={sansGras(x.texte)}>
                      <Riche texte={x.texte} />
                    </CaseTexte>
                  </li>
                ) : (
                  <Question key={x.id} x={x} reponses={reponses} noter={noter} saisie={saisie} d={decoupage?.[x.id]} />
                ),
              )}
            </ul>
          );
        }
        if (g.sorte === 'champs') {
          return (
            <div key={i} className="flex flex-col gap-4">
              {g.elements.map((x: any) => {
                const champ = saisie || (reponses[x.id] || '').trim();
                const d = decoupage?.[x.id];
                return (
                  <div key={x.id} className="flex flex-col gap-2">
                    {champ ? (
                      <label htmlFor={`audit-${x.id}`} className="font-medium text-sm">
                        {typo(sansGras(x.texte))}
                      </label>
                    ) : (
                      <span className="font-medium text-sm">{typo(sansGras(x.texte))}</span>
                    )}
                    {d ? <Entendu d={d} /> : null}
                    {champ ? <Zone id={`audit-${x.id}`} valeur={reponses[x.id] || ''} surChange={(v) => noter(x.id, v)} /> : null}
                  </div>
                );
              })}
            </div>
          );
        }
        if (g.sorte === 'p') {
          return (
            <p key={i} className="text-pretty text-sm leading-relaxed">
              <Riche texte={e.texte} />
            </p>
          );
        }
        if (g.sorte === 'citation') {
          return (
            <blockquote key={i} className="border-l-2 ps-3 text-muted-foreground text-sm italic">
              <Riche texte={e.texte} />
            </blockquote>
          );
        }
        if (g.sorte === 'h3') {
          return (
            <div key={i} className="flex items-center justify-between gap-3 pt-2">
              <h4 className="font-medium text-sm">{typo(e.texte)}</h4>
              {e.tag ? <Badge couleur="contour">{typo(e.tag)}</Badge> : null}
            </div>
          );
        }
        if (g.sorte === 'memo') {
          return (
            <Repli key={i} titre={typo(e.titre)}>
              <Elements carte={carte} elements={e.contenu} reponses={reponses} noter={noter} tableau={tableau} saisie={saisie} decoupage={decoupage} />
            </Repli>
          );
        }
        if (g.sorte === 'tableau') {
          const autre = tableau ? tableau(e, i) : null;
          if (autre) return autre;
          return <TableauTexte key={i} lignes={e.lignes} />;
        }
        if (g.sorte === 'dore') {
          return (
            <div key={i} className="flex flex-col gap-3 rounded-md border bg-card p-3 shadow-xs">
              <div className="flex flex-col gap-0.5">
                <span className="font-medium text-sm">Ce qu&apos;il achèterait vraiment</span>
                <span className="text-muted-foreground text-xs">{typo('Cocher ce qu’on entend derrière sa réponse.')}</span>
              </div>
              {(ACHATS as [string, string][]).map(([titre, detail], j) => {
                const cle = `${carte.id}.achat${j + 1}`;
                return (
                  <CaseTexte key={cle} coche={reponses[cle] === true} surChange={(v) => noter(cle, v)} libelle={titre}>
                    {typo(titre)} <span className="text-muted-foreground text-xs">{typo(detail)}</span>
                  </CaseTexte>
                );
              })}
            </div>
          );
        }
        return null;
      })}
    </>
  );
}
