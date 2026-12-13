/* Les pièces du reel Halden Build qui n'existaient pas dans l'ancien design (19/12/2026, Teo : « tu as repris un peu
   de l'ancien modèle, j'aime pas »). Relevé sur les images du reel :
   - les grosses barres arrondies : passées en bleu clair, la dernière en dégradé bleu → turquoise, sa valeur au-dessus ;
   - l'anneau de couleurs à bouts ronds, le total au centre, la légende sur deux colonnes avec les valeurs ;
   - le carré de couleur d'une ligne de fil (orange, rouge, vert, bleu, noir, violet) ;
   - la barre de progression épaisse en dégradé bleu → turquoise des chantiers du jour. */

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import Link from '../lien';
import { COURBE_ENTREE, PastilleGlissante, calme } from './glisse';

export type TeinteTuile = 'bleu' | 'rouge' | 'orange' | 'vert' | 'violet' | 'noir';

export function Tuile({ teinte, icone: Icone, texte }: { teinte: TeinteTuile; icone?: LucideIcon; texte?: string }) {
  return (
    <span className={`vr-tuile vr-tuile--${teinte}`} aria-hidden="true">
      {Icone ? <Icone strokeWidth={2} /> : <span className="vr-tuile-texte">{texte}</span>}
    </span>
  );
}

/** Grosses barres arrondies ; la barre `actif` (la dernière par défaut) en dégradé avec sa valeur. */
export function BarresVerre({ points, actif, libelle, format = (n) => n.toLocaleString('fr-FR') }: { points: { nom: string; valeur: number }[]; actif?: number; libelle: string; format?: (n: number) => string }) {
  const i0 = actif ?? points.length - 1;
  const max = Math.max(1, ...points.map((p) => p.valeur));
  const pas = Math.max(1, Math.ceil(max / 3));
  const haut = pas * 3;
  const graduations = [3, 2, 1, 0].map((k) => k * pas);

  /* 19/12 (Teo : « le switch entre les mois n'a pas appliqué ça ») : quand la période change, les barres repoussent
     du bas l'une après l'autre, leurs mois et la valeur reviennent en fondu, comme à l'arrivée sur la page. */
  const zone = useRef<HTMLDivElement>(null);
  const signature = points.map((p) => `${p.nom}:${p.valeur}`).join('|');
  const avant = useRef(signature);
  useLayoutEffect(() => {
    const z = zone.current;
    if (!z || avant.current === signature) return;
    avant.current = signature;
    if (calme() || typeof z.animate !== 'function') return;
    const o = { easing: COURBE_ENTREE, fill: 'backwards' as const };
    const anims: Animation[] = [];
    z.querySelectorAll('.vr-barres-barre').forEach((b, j) => {
      anims.push(b.animate([{ scale: '1 0', transformOrigin: '50% 100%' }, { scale: '1 1', transformOrigin: '50% 100%' }], { ...o, duration: 800, delay: j * 45 }));
    });
    z.querySelectorAll('.vr-barres-nom').forEach((n, j) => {
      anims.push(n.animate([{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { ...o, duration: 450, delay: j * 45 }));
    });
    z.querySelectorAll('.vr-barres-valeur').forEach((v) => {
      anims.push(v.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { ...o, duration: 450, delay: 380 }));
    });
    z.parentElement?.querySelectorAll('.vr-barres-axe > span').forEach((g, j) => {
      anims.push(g.animate([{ opacity: 0 }, { opacity: 1 }], { ...o, duration: 400, delay: j * 30 }));
    });
    return () => anims.forEach((x) => x.finish());
  }, [signature]);

  return (
    <div className="vr-barres" role="img" aria-label={libelle}>
      <div className="vr-barres-axe" aria-hidden="true">
        {graduations.map((g) => (
          <span key={g}>{format(g)}</span>
        ))}
      </div>
      <div ref={zone} className="vr-barres-zone" aria-hidden="true">
        {points.map((p, i) => (
          <div key={p.nom} className="vr-barres-col" data-actif={i === i0 ? '' : undefined}>
            <div className="vr-barres-piste">
              {i === i0 ? <span className="vr-barres-valeur" style={{ bottom: `calc(${(p.valeur / haut) * 100}% + 6px)` }}>{format(p.valeur)}</span> : null}
              <span className="vr-barres-barre" style={{ height: `${Math.max(p.valeur ? 4 : 0, (p.valeur / haut) * 100)}%` }} />
            </div>
            <span className="vr-barres-nom">{p.nom}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** L'anneau à bouts ronds, avec un petit écart entre les parts. */
export function AnneauVerre({ parts, centre, sousCentre, libelle }: { parts: { cle: string; nom: string; valeur: number; couleur: string; href?: string }[]; centre: string; sousCentre: string; libelle: string }) {
  const total = parts.reduce((a, p) => a + p.valeur, 0);
  const R = 70;
  const C = 2 * Math.PI * R;
  const pleines = parts.filter((p) => p.valeur > 0);
  /* 19/12 (Teo : « il y a des bugs, c'est mal affiché ») : un bout rond dépasse de 8 px de chaque côté du trait.
     Chaque part réserve donc la place de ses deux bouts et d'un écart de 6 px, puis se partage le reste selon sa
     valeur : les bouts ne se chevauchent plus, et une toute petite part reste visible (un point rond). */
  const EP = 16;
  const ECART = 6;
  const seule = pleines.length === 1;
  const dispo = Math.max(0, C - (seule ? 0 : pleines.length * (EP + ECART)));
  let deja = 0;
  const segments = pleines.map((p) => {
    const vu = seule ? C : Math.max(0.001, (p.valeur / total) * dispo);
    const debut = seule ? 0 : deja + EP / 2 + ECART / 2;
    deja += seule ? C : vu + EP + ECART;
    return { p, vu, debut };
  });
  return (
    <div className="vr-anneau">
      <div className="vr-anneau-dessin" role="img" aria-label={libelle}>
        <svg viewBox="0 0 180 180" aria-hidden="true">
          <circle cx="90" cy="90" r={R} fill="none" stroke="rgba(17,45,92,.07)" strokeWidth={EP} />
          {total
            ? segments.map(({ p, vu, debut }) => (
                <circle
                  key={p.cle}
                  cx="90"
                  cy="90"
                  r={R}
                  fill="none"
                  stroke={p.couleur}
                  strokeWidth={EP}
                  strokeLinecap={seule ? 'butt' : 'round'}
                  strokeDasharray={`${vu} ${C - vu}`}
                  strokeDashoffset={-debut}
                  transform="rotate(-90 90 90)"
                />
              ))
            : null}
        </svg>
        <div className="vr-anneau-centre">
          <strong>{centre}</strong>
          <span>{sousCentre}</span>
        </div>
      </div>
      <ul className="vr-anneau-legende">
        {parts.map((p) => {
          const contenu = (
            <>
              <span className="vr-anneau-point" style={{ background: p.couleur }} aria-hidden="true" />
              <span className="vr-anneau-nom">{p.nom}</span>
              <span className="vr-anneau-valeur">{p.valeur.toLocaleString('fr-FR')}</span>
            </>
          );
          return <li key={p.cle}>{p.href ? <Link href={p.href}>{contenu}</Link> : <span>{contenu}</span>}</li>;
        })}
      </ul>
    </div>
  );
}

/** Une ligne de fil : carré de couleur, titre, détail, et à droite l'heure ou une action. */
export function LigneFil({ tuile, titre, detail, droite, href, onClick, barre }: { tuile: ReactNode; titre: ReactNode; detail?: ReactNode; droite?: ReactNode; href?: string | null; onClick?: () => void; barre?: number | null }) {
  const corps = (
    <>
      {tuile}
      <span className="vr-fil-textes">
        <span className="vr-fil-titre">{titre}</span>
        {detail ? <span className="vr-fil-detail">{detail}</span> : null}
        {barre != null ? (
          <span className="vr-fil-barre" aria-hidden="true">
            <span style={{ width: `${Math.max(3, Math.min(100, barre))}%` }} />
          </span>
        ) : null}
      </span>
    </>
  );
  return (
    <li className="vr-fil-ligne">
      {href ? (
        <Link href={href} className="vr-fil-lien">
          {corps}
        </Link>
      ) : onClick ? (
        <button type="button" className="vr-fil-lien" onClick={onClick}>
          {corps}
        </button>
      ) : (
        <span className="vr-fil-lien">{corps}</span>
      )}
      {droite ? <span className="vr-fil-droite">{droite}</span> : null}
    </li>
  );
}

/** Les pilules de période du reel (« 3 months · 6 months · 9 months », la choisie en noir). */
export function Pilules<T extends string | number>({ choix, valeur, changer, libelle }: { choix: { cle: T; libelle: string }[]; valeur: T; changer: (v: T) => void; libelle: string }) {
  return (
    <div className="vr-pilules" role="radiogroup" aria-label={libelle}>
      {/* la pastille noire glisse d'une période à l'autre (glisse.tsx) */}
      <PastilleGlissante cle={String(valeur)} selecteur=".vr-pilule[data-actif]" classe="vr-glisse vr-glisse--pilule" />
      {choix.map((c) => (
        <button key={String(c.cle)} type="button" role="radio" aria-checked={c.cle === valeur} className="vr-pilule" data-actif={c.cle === valeur ? '' : undefined} onClick={() => changer(c.cle)}>
          {c.libelle}
        </button>
      ))}
    </div>
  );
}
