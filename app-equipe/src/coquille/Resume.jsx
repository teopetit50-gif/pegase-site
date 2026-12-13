// Le bandeau « Résumé » de l'image de l'app sur omegaai.fr : deux étiquettes sombres posées sur le dégradé de marque.
// Le texte est toujours calculé à partir des données de l'écran : il ne dit rien qui ne soit ailleurs dans l'app.
import { Icone } from './Icone.jsx';

export function Resume({ titre, texte }) {
  return (
    <div className="eq-resume">
      <div className="eq-resume-contenu">
        <div className="eq-resume-titre">
          <Icone nom="etincelle" taille={18} />
          {titre}
        </div>
        <p>{texte}</p>
      </div>
    </div>
  );
}
