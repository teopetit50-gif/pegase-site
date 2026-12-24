/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/blog/CorpsArticle.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { ReactNode } from "react";
import Link from "next/link";
import Tableau from "@/components/charte/Tableau";
import type { Post } from "@/lib/en/content";
import { fr } from "@/lib/typo";

/* Le corps d'un article (23/12/2026). Un bloc porte, dans cet ordre, un
   titre, une question, un paragraphe, une liste, des étapes numérotées et
   un tableau : tous facultatifs. Dans un texte, deux marques seulement :
   **gras** et [texte](/adresse). */
const MARQUES = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;

function riche(texte: string): ReactNode[] {
  const t = fr(texte);
  const morceaux: ReactNode[] = [];
  let fin = 0;
  for (const m of t.matchAll(MARQUES)) {
    if (m.index > fin) morceaux.push(t.slice(fin, m.index));
    const [tout, gras, libelle, adresse] = m;
    if (gras) morceaux.push(<strong key={m.index}>{gras}</strong>);
    else if (adresse.startsWith("/"))
      morceaux.push(
        <Link key={m.index} href={adresse}>
          {libelle}
        </Link>,
      );
    else
      morceaux.push(
        <a key={m.index} href={adresse} rel="noopener">
          {libelle}
        </a>,
      );
    fin = m.index + tout.length;
  }
  morceaux.push(t.slice(fin));
  return morceaux;
}

export default function CorpsArticle({ body }: { body: Post["body"] }) {
  return (
    <div className="b-rte mt-12 sm:mt-14">
      {body.map((b, idx) => (
        <div key={idx}>
          {b.h && <h2>{fr(b.h)}</h2>}
          {b.q && <h3>{fr(b.q)}</h3>}
          {b.p && <p>{riche(b.p)}</p>}
          {b.liste && (
            <ul>
              {b.liste.map((l) => (
                <li key={l}>{riche(l)}</li>
              ))}
            </ul>
          )}
          {b.etapes && (
            <ol>
              {b.etapes.map((l) => (
                <li key={l}>{riche(l)}</li>
              ))}
            </ol>
          )}
          {b.tableau && (
            <Tableau
              legende={b.tableau.legende}
              colonnes={b.tableau.colonnes}
              lignes={b.tableau.lignes.map((l) => ({ cle: l[0], cases: l.map((c) => fr(c)) }))}
            />
          )}
        </div>
      ))}
    </div>
  );
}
