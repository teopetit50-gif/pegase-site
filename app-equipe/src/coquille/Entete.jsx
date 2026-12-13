// L'en-tête d'un écran : la barre d'identité de la fiche de l'image (.sb-record-bar),
// avatar ou tuile à gauche, titre, puce, ligne de détail, onglets à droite.
import { Icone } from './Icone.jsx';
import { Avatar, actionnable } from './Communs.jsx';

export function Entete({ icone, avatar, titre, puce, ligne, onglets, courant, surOnglet, libelleOnglets }) {
  return (
    <div className="sb-record-bar">
      <div className="sb-record-identity">
        {avatar != null ? (
          <Avatar nom={avatar} className="sb-record-avatar" />
        ) : (
          <span className="eq-tuile">
            <Icone nom={icone} taille={18} />
          </span>
        )}
        <div>
          <div className="sb-record-name">
            <strong>{titre}</strong>
            {puce}
          </div>
          <p>{ligne || ' '}</p>
        </div>
      </div>
      {onglets && (
        <nav className="sb-record-tabs" aria-label={libelleOnglets}>
          {onglets.map(([cle, nom]) => (
            <span key={cle} className={cle === courant ? 'is-active' : undefined} {...actionnable(() => surOnglet(cle), 'link')} aria-current={cle === courant ? 'page' : undefined}>
              {nom}
            </span>
          ))}
        </nav>
      )}
    </div>
  );
}
