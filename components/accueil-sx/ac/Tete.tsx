import type { ReactNode } from "react";

/* L'en-tête d'une section de l'accueil : la pastille, le titre en deux tons,
   la phrase à droite. Le même balisage que les blocs de gen/. */
export default function Tete({
  pastille,
  titre,
  suite,
  chapo,
  children,
}: {
  pastille: string;
  titre: string;
  suite: string;
  chapo?: string;
  children?: ReactNode;
}) {
  return (
    <header className="platform-intro platform-intro-split" data-gutter-guide="bottom">
      <div>
        <span className="platform-eyebrow">{pastille}</span>
        <h2>
          {titre} <br className="br-titre" />
          <span>{suite}</span>
        </h2>
      </div>
      {chapo || children ? (
        <div className="ac-tete-droite">
          {chapo ? <p className="platform-lede">{chapo}</p> : null}
          {children}
        </div>
      ) : null}
    </header>
  );
}
