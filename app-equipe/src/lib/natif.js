// Ce que l'app demande à sa fenêtre Mac (mac/OmegaEquipe.swift) quand elle tourne dedans.
// Dans un navigateur, NATIF est faux et rien de ce fichier n'agit.
export const NATIF = /OmegaEquipe/.test(navigator.userAgent);

const poster = (message) => window.webkit?.messageHandlers?.omega?.postMessage(message);

/** Copie par le presse-papiers du Mac : sûr même là où le navigateur refuse. */
export const copierNatif = (texte) => poster({ action: 'copier', texte });
export const ouvrirClaude = () => poster({ action: 'ouvrir-claude' });
/** Met l'app au premier plan : un message préparé attend, dans WhatsApp, que la personne clique sur Envoyer. */
export const mettreDevant = () => poster({ action: 'devant' });

/**
 * Ouvre le fichier d'une pièce dans l'app du Mac prévue pour lui (Aperçu, Excel…). La fenêtre l'écrit dans un dossier
 * privé, vidé à chaque ouverture de l'app, et refuse d'ouvrir ce qui pourrait s'exécuter : elle le montre alors dans le Finder.
 * Hors de la fenêtre Mac (recette dans un navigateur), le fichier est proposé au téléchargement.
 */
export async function ouvrirFichier(nom, blob) {
  if (!NATIF) {
    const lien = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: nom });
    document.body.append(lien);
    lien.click();
    lien.remove();
    setTimeout(() => URL.revokeObjectURL(lien.href), 60000);
    return 'telecharge';
  }
  const donnees = await new Promise((resoudre, rejeter) => {
    const lecteur = new FileReader();
    lecteur.onload = () => resoudre(String(lecteur.result).replace(/^data:[^,]*,/, ''));
    lecteur.onerror = () => rejeter(lecteur.error);
    lecteur.readAsDataURL(blob);
  });
  poster({ action: 'ouvrir-fichier', nom, donnees });
  return 'ouvert';
}

/** Où le lien de connexion de l'e-mail renvoie : le Mac rend alors la main à l'app (voir mac/Info.plist). */
export const RETOUR_CONNEXION = 'omega-equipe://connexion';

/**
 * Le lien cliqué dans l'e-mail passe par le navigateur, qui le rend à la fenêtre, qui le remet ici.
 * L'écran de connexion écoute « omega-retour-connexion » pour afficher un refus ; si le lien a ouvert l'app,
 * l'écran n'est pas encore là : le refus l'attend dans prendreRetourConnexion().
 */
let refusEnAttente = null;
export function prendreRetourConnexion() {
  const refus = refusEnAttente;
  refusEnAttente = null;
  return refus;
}
export function installerRetourConnexion(depot) {
  if (!NATIF) return;
  window.omegaRetourConnexion = async (lien) => {
    let erreur = null;
    try {
      await depot.retourLien(lien);
    } catch (err) {
      erreur = err.message;
    }
    refusEnAttente = erreur;
    window.dispatchEvent(new CustomEvent('omega-retour-connexion'));
  };
  poster({ action: 'pret' }); // la fenêtre remet le lien qu'elle gardait si l'app s'est ouverte par lui
}

const CLIQUABLE = 'button, a, input, select, textarea, label, li, svg, [role=button], [role=link], [tabindex]';
/** Vrai si le clic tombe sur une zone vide de la barre du haut (ou du fond de l'écran de connexion). */
function surPoignee(e) {
  if (e.button !== 0 || !(e.target instanceof Element)) return false;
  if (e.target.classList.contains('eq-seuil')) return true;
  // 19/12 : la bande au-dessus de la barre de gauche, où sont posés les trois boutons de la fenêtre
  if (e.target.classList.contains('ef-barre')) return true;
  // .v2-haut et .v2-laterale-haut : la barre du haut et l'en-tête du volet de la coquille d'espace2 (05/12) ; .v2-rail-int : la zone des feux.
  return !!e.target.closest('.sb-topbar, .sb-record-header, .v2-haut, .v2-laterale-haut, .v2-rail-int, .ef-entete, .ef-barre-entete, .vr-haut') && !e.target.closest(CLIQUABLE);
}

/** La barre du haut sert de barre de titre : on y attrape la fenêtre, un double-clic l'agrandit. */
export function installerNatif() {
  if (!NATIF) return;
  document.addEventListener('mousedown', (e) => {
    if (surPoignee(e) && e.detail === 1) poster({ action: 'deplacer' });
  });
  document.addEventListener('dblclick', (e) => {
    if (surPoignee(e)) poster({ action: 'agrandir' });
  });
}
