// Les écrans d'avant l'app : attente, connexion, accès refusé, erreur.
// L'accès est réservé aux comptes listés dans equipe_membres ; la base refuse tout le reste.
import { useEffect, useState } from 'react';
import { Bouton, Champ, LogoOmega } from '../coquille/Communs.jsx';
import { useDepot, useEtat } from '../donnees/depot.js';
import { NATIF, prendreRetourConnexion } from '../lib/natif.js';

function Carte({ children }) {
  return (
    <div className="eq-seuil">
      <div className="eq-seuil-carte">
        <div className="sb-workspace">
          <LogoOmega />
          <strong>Omega</strong>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Attente() {
  return (
    <div className="eq-seuil" role="status">
      Chargement…
    </div>
  );
}

const MESSAGES = {
  'Invalid login credentials': 'Adresse ou mot de passe incorrect.',
  'Email not confirmed': "Cette adresse n'a pas encore été confirmée.",
  'Signups not allowed for otp': "Cette adresse n'a pas de compte Omega.",
  'Token has expired or is invalid': 'Ce lien ou ce code a expiré, ou a déjà servi. Demandez-en un nouveau.',
  'Email link is invalid or has expired': 'Ce lien a expiré, ou a déjà servi. Demandez-en un nouveau.',
  'email rate limit exceeded': "Trop d'e-mails demandés. Réessayez dans une heure.",
};
const traduire = (message) => MESSAGES[message] || (/only request this after/.test(message) ? 'Patientez une minute avant de redemander un e-mail.' : message);

/** Deux façons d'entrer : le mot de passe du compte, ou un lien reçu par e-mail pour un compte sans mot de passe. */
export function Connexion() {
  const depot = useDepot();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [etape, setEtape] = useState('entree'); // 'entree' puis, après l'envoi de l'e-mail, 'lien'
  const [saisie, setSaisie] = useState('');
  // Dans l'app Mac, le lien cliqué dans l'e-mail revient dans la fenêtre : un refus s'affiche ici,
  // qu'il soit arrivé avant cet écran (le lien a ouvert l'app) ou pendant.
  const refusRecu = () => {
    const refus = prendreRetourConnexion();
    return refus ? traduire(refus) : null;
  };
  const [erreur, setErreur] = useState(refusRecu);
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    const entendre = () => setErreur(refusRecu());
    window.addEventListener('omega-retour-connexion', entendre);
    return () => window.removeEventListener('omega-retour-connexion', entendre);
  }, []);

  async function lancer(faire) {
    setErreur(null);
    setEnvoi(true);
    try {
      await faire();
    } catch (err) {
      setErreur(traduire(err.message));
    }
    setEnvoi(false);
  }
  const entrer = (e) => {
    e.preventDefault();
    lancer(() => depot.connexion(email.trim(), motDePasse));
  };
  const demanderLien = () => {
    if (!email.trim()) return setErreur("Indiquez d'abord votre adresse e-mail.");
    return lancer(async () => {
      await depot.demanderLien(email.trim());
      setSaisie('');
      setEtape('lien');
    });
  };
  const valider = (e) => {
    e.preventDefault();
    lancer(() => depot.validerLien(email.trim(), saisie));
  };

  if (etape === 'lien') {
    return (
      <Carte>
        {NATIF ? (
          <>
            <p>
              Un e-mail vient de partir à <strong>{email.trim()}</strong>. Cliquez sur le bouton de cet e-mail : le navigateur propose d&apos;ouvrir
              Omega Équipe, acceptez, et vous êtes connecté ici.
            </p>
            <p>
              Le lien a ouvert une autre page ? Redemandez-en un, puis copiez-le sans cliquer (clic droit, « Copier le lien ») et collez-le ci-dessous.
            </p>
          </>
        ) : (
          <p>
            Un e-mail vient de partir à <strong>{email.trim()}</strong>. Dans cet e-mail, faites un clic droit sur le bouton de connexion, choisissez
            « Copier le lien », puis collez-le ici. Ne cliquez pas dessus : il ouvrirait le navigateur. Si l&apos;e-mail donne un code à chiffres, tapez le code.
          </p>
        )}
        <form onSubmit={valider}>
          <Champ libelle={NATIF ? 'Ou le lien copié, ou le code reçu' : 'Lien ou code reçu'}>
            <input className="eq-champ" type="text" autoComplete="one-time-code" required autoFocus value={saisie} onChange={(e) => setSaisie(e.target.value)} />
          </Champ>
          {erreur && <p className="eq-erreur" role="alert">{erreur}</p>}
          <Bouton plein type="submit" disabled={envoi}>
            {envoi ? 'Connexion…' : 'Valider'}
          </Bouton>
          <Bouton type="button" disabled={envoi} onClick={() => { setErreur(null); setEtape('entree'); }}>
            Retour
          </Bouton>
        </form>
      </Carte>
    );
  }

  return (
    <Carte>
      <p>Espace interne de l&apos;équipe. Connectez-vous avec votre compte Omega.</p>
      <form onSubmit={entrer}>
        <Champ libelle="Adresse e-mail">
          <input className="eq-champ" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </Champ>
        <Champ libelle="Mot de passe">
          <input className="eq-champ" type="password" autoComplete="current-password" required value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
        </Champ>
        {erreur && <p className="eq-erreur" role="alert">{erreur}</p>}
        <Bouton plein type="submit" disabled={envoi}>
          {envoi ? 'Un instant…' : 'Se connecter'}
        </Bouton>
        <Bouton type="button" disabled={envoi} onClick={demanderLien}>
          Pas de mot de passe ? Recevoir un lien par e-mail
        </Bouton>
      </form>
    </Carte>
  );
}

export function Refuse() {
  const depot = useDepot();
  const etat = useEtat();
  return (
    <Carte>
      <p>
        Le compte {etat.compte?.email} n&apos;a pas accès à cet espace. L&apos;accès est réservé à l&apos;équipe Omega.
      </p>
      <Bouton onClick={() => depot.deconnexion()}>Changer de compte</Bouton>
    </Carte>
  );
}

export function Erreur() {
  const depot = useDepot();
  const etat = useEtat();
  return (
    <Carte>
      <p>Les données n&apos;ont pas pu être lues.</p>
      <p className="eq-erreur">{etat.erreur}</p>
      <Bouton plein onClick={() => depot.recharger()}>
        Réessayer
      </Bouton>
    </Carte>
  );
}
