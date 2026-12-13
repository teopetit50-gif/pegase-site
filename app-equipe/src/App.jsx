// L'aiguillage : tant que le compte n'est pas reconnu, aucun écran de l'app n'est monté.
// 05/12 : la coquille d'espace2 (src/v2/Coquille.tsx) remplace l'ancienne (src/coquille/Coquille.jsx, gardée).
import { Coquille } from './v2/Coquille.tsx';
import { FournisseurDepot, useEtat } from './donnees/depot.js';
import { Attente, Connexion, Erreur, Refuse } from './ecrans/Seuil.jsx';

function Aiguillage() {
  const { phase } = useEtat();
  if (phase === 'pret') return <Coquille />;
  if (phase === 'deconnecte') return <Connexion />;
  if (phase === 'refuse') return <Refuse />;
  if (phase === 'erreur') return <Erreur />;
  return <Attente />;
}

export function App({ depot }) {
  return (
    <FournisseurDepot value={depot}>
      {/* v2-jetons : les jetons d'espace2 valent aussi pour les écrans d'avant la connexion */}
      <div className="sx v2-jetons">
        <Aiguillage />
      </div>
    </FournisseurDepot>
  );
}
