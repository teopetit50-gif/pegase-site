// Les petites pièces partagées par tous les écrans.
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { X } from 'lucide-react';
import { Icone } from './Icone.jsx';
import { STATUTS, TON_STATUT, initiales } from '../lib/libelles.js';
import { NATIF, copierNatif } from '../lib/natif.js';

/** Rend cliquable et utilisable au clavier un élément de l'image qui n'est pas un bouton (ligne de menu, onglet…). */
export function actionnable(faire, role = 'button') {
  return {
    role,
    tabIndex: 0,
    onClick: faire,
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        faire(e);
      }
    },
  };
}

/** Avatar à initiales : aucune photo n'est inventée. */
/** Le vrai logo Omega, à la place du carré « O » de l'image (décision de Teo, 03/12/2026). Même boîte : 22 px. */
export function LogoOmega() {
  // eslint-disable-next-line @next/next/no-img-element -- l'app n'est pas une page Next : la règle du site ne s'applique pas ici
  return <img className="eq-logo" src="logo-omega.png" alt="" width="22" height="22" />;
}

export function Avatar({ nom, className = '' }) {
  return (
    <span data-slot="avatar" className={`${className} eq-initiales`.trim()}>
      <span data-slot="avatar-fallback" aria-hidden="true">{initiales(nom)}</span>
    </span>
  );
}

/** La puce de statut de l'image. */
export function Statut({ statut }) {
  return (
    <span className={`platform-status ${TON_STATUT[statut] ?? ''}`}>
      <i />
      {STATUTS[statut] || statut}
    </span>
  );
}

export function Bouton({ icone, plein, danger, children, className = '', ...reste }) {
  return (
    <button type="button" className={`eq-bouton${plein ? ' is-plein' : ''}${danger ? ' is-danger' : ''} ${className}`.trim()} {...reste}>
      {icone && <Icone nom={icone} taille={14} />}
      {children}
    </button>
  );
}

export function BoutonIcone({ icone, libelle, ...reste }) {
  return (
    <button type="button" className="eq-bouton-icone" aria-label={libelle} title={libelle} {...reste}>
      <Icone nom={icone} taille={15} />
    </button>
  );
}

/** Une ligne de formulaire : étiquette au-dessus, champ dessous. */
export function Champ({ libelle, large, aide, children }) {
  return (
    <label className={large ? 'eq-large' : undefined}>
      <span className="eq-etiquette">{libelle}</span>
      {children}
      {aide && <span className="eq-aide">{aide}</span>}
    </label>
  );
}

function useEchap(fermer) {
  useEffect(() => {
    const touche = (e) => e.key === 'Escape' && fermer();
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [fermer]);
}

export function Dialogue({ titre, fermer, pied, etroit, children }) {
  useEchap(fermer);
  const cadre = useRef(null);
  useEffect(() => {
    // Le curseur va au champ ou au bouton désigné, sinon au premier champ, jamais sur la croix de fermeture.
    const boite = cadre.current;
    (boite?.querySelector('[data-premier]') || boite?.querySelector('.eq-dialogue-corps :is(input, textarea, select)') || boite?.querySelector('.eq-dialogue-pied button'))?.focus();
  }, []);
  return (
    <div className="eq-voile" onMouseDown={(e) => e.target === e.currentTarget && fermer()}>
      <div ref={cadre} className={`eq-dialogue${etroit ? ' is-etroit' : ''}`} role="dialog" aria-modal="true" aria-label={titre}>
        <div className="eq-dialogue-tete">
          <strong>{titre}</strong>
          {/* la croix de la référence (Dialog nova : XIcon de lucide dans un bouton ghost icon-sm) */}
          <button type="button" className="eq-bouton-icone" aria-label="Fermer" title="Fermer" onClick={fermer}>
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="eq-dialogue-corps">{children}</div>
        {pied && <div className="eq-dialogue-pied">{pied}</div>}
      </div>
    </div>
  );
}

/** Toute suppression passe par ici : rien ne part sans un oui explicite. */
/** Le bouton n'est rouge que pour ce qui retire quelque chose (supprimer, corbeille, retirer) ; un geste noté (feu vert,
    PV signé, envoi) garde le bouton plein ordinaire. `danger` l'impose dans un sens ou dans l'autre. */
export function Confirmation({ titre, texte, libelle = 'Supprimer', danger, surOui, surNon }) {
  const rouge = danger ?? /supprim|corbeille|retirer/i.test(libelle);
  return (
    <Dialogue
      titre={titre}
      fermer={surNon}
      etroit
      pied={
        <>
          <Bouton onClick={surNon} data-premier>Annuler</Bouton>
          <Bouton plein danger={rouge} onClick={surOui}>{libelle}</Bouton>
        </>
      }
    >
      <p>{texte}</p>
    </Dialogue>
  );
}

/** Petit menu accroché sous un bouton. `ancre` est le rectangle du bouton ; `cote` dit de quel bord partir. */
export function Menu({ ancre, cote = 'droite', fermer, children }) {
  useEchap(fermer);
  const boite = useRef(null);
  const [style, setStyle] = useState({ visibility: 'hidden' });
  useLayoutEffect(() => {
    const largeur = boite.current.offsetWidth;
    const gauche = cote === 'droite' ? ancre.right - largeur : ancre.left;
    setStyle({ top: ancre.bottom + 6, left: Math.max(8, Math.min(gauche, window.innerWidth - largeur - 8)) });
  }, [ancre, cote]);
  useEffect(() => {
    const dehors = (e) => !boite.current?.contains(e.target) && fermer();
    window.addEventListener('mousedown', dehors);
    return () => window.removeEventListener('mousedown', dehors);
  }, [fermer]);
  return (
    <div ref={boite} className="eq-menu" style={style} role="menu">
      {children}
    </div>
  );
}
export function LigneMenu({ icone, raccourci, faire, children }) {
  return (
    <li {...actionnable(faire, 'menuitem')}>
      {icone && <Icone nom={icone} taille={16} />}
      <span>{children}</span>
      {raccourci && <kbd>{raccourci}</kbd>}
    </li>
  );
}

// ——— messages brefs (« Enregistré », « Copié », erreur) ———
let message = null;
let minuterie = null;
const ecouteurs = new Set();
export function dire(texte, { erreur = false } = {}) {
  message = { texte, erreur, cle: Date.now() };
  ecouteurs.forEach((f) => f());
  clearTimeout(minuterie);
  minuterie = setTimeout(() => {
    message = null;
    ecouteurs.forEach((f) => f());
  }, erreur ? 6000 : 2400);
}
export function Messages() {
  const courant = useSyncExternalStore((f) => { ecouteurs.add(f); return () => ecouteurs.delete(f); }, () => message);
  if (!courant) return null;
  return <div className={`eq-message${courant.erreur ? ' is-erreur' : ''}`} role="status">{courant.texte}</div>;
}
/** Lance une écriture ; dit ce qui s'est passé, sans jamais échouer en silence. */
export async function tenter(ecrire, reussite) {
  try {
    const resultat = await ecrire();
    if (reussite) dire(reussite);
    return resultat ?? true;
  } catch (e) {
    dire(`L'enregistrement a échoué : ${e.message}`, { erreur: true });
    return false;
  }
}
export async function copier(texte) {
  try {
    if (NATIF) copierNatif(texte);
    else await navigator.clipboard.writeText(texte);
  } catch {
    const zone = Object.assign(document.createElement('textarea'), { value: texte });
    document.body.append(zone);
    zone.select();
    document.execCommand('copy');
    zone.remove();
  }
  dire('Copié dans le presse-papiers');
}

// ——— ce que les écrans demandent à la coquille (ouvrir un rendez-vous, la recherche…) ———
const ContexteInterface = createContext(null);
export const FournisseurInterface = ContexteInterface.Provider;
export const useInterface = () => useContext(ContexteInterface);

/** Un champ vide part en base comme « rien », pas comme une chaîne vide. */
export const ouRien = (valeur) => {
  const texte = typeof valeur === 'string' ? valeur.trim() : valeur;
  return texte === '' || texte == null ? null : texte;
};
