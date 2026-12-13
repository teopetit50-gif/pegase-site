// Une carte de l'écran Aujourd'hui : un titre court, son compte, un lien vers l'écran complet, puis quelques lignes.
import { Icone } from './Icone.jsx';
import { actionnable } from './Communs.jsx';

export function Carte({ id, icone, titre, compte, lien, outils, taille = 'demi', children }) {
  return (
    <section id={id} className={`eq-carte is-${taille}`}>
      <header className="eq-carte-tete">
        <h3>
          <Icone nom={icone} taille={14} />
          {titre}
          {compte > 0 && <em>{compte}</em>}
        </h3>
        {outils}
        {lien && (
          <span className="eq-carte-tout" {...actionnable(lien.faire, 'link')}>
            {lien.texte}
            <Icone nom="alt-arrow-right-outline" taille={12} />
          </span>
        )}
      </header>
      <div className="eq-carte-corps">{children}</div>
    </section>
  );
}
