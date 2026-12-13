// La page WhatsApp : WhatsApp Web, le client officiel, que la fenêtre du Mac pose sur le cadre réservé ici.
// La page ne lit ni n'écrit rien dans WhatsApp : elle réserve la place, dit où en est le lien, et s'efface
// (la vue est cachée) dès qu'une fenêtre de l'app s'ouvre par-dessus.
import { useLayoutEffect, useRef } from 'react';
import { Bouton } from '../coquille/Communs.jsx';
import { Entete } from '../coquille/Entete.jsx';
import { cacherWhatsApp, poserWhatsApp, rechargerWhatsApp, useWhatsApp } from '../whatsapp/lien.js';

const PUCES = { relie: ['', 'Relié'], qr: ['is-warning', 'À relier'], attente: ['is-muted', 'Ouverture'] };

function ligne(wa) {
  if (!wa.disponible) return "Le client officiel de WhatsApp, dans l'app installée sur le Mac";
  if (wa.erreur) return 'WhatsApp Web ne répond pas';
  if (wa.phase === 'relie') return wa.nonLus ? `Votre WhatsApp, en direct · ${wa.nonLus} non lu${wa.nonLus > 1 ? 's' : ''}` : 'Votre WhatsApp, en direct';
  if (wa.phase === 'qr') return 'Sur votre téléphone : WhatsApp, Appareils connectés, Connecter un appareil, puis scannez le QR code';
  return 'Ouverture de WhatsApp Web…';
}

export function WhatsApp({ couvert }) {
  const wa = useWhatsApp();
  const cadre = useRef(null);
  const montre = wa.disponible && !couvert && !wa.erreur;

  useLayoutEffect(() => {
    if (!montre) return undefined;
    const element = cadre.current;
    const poser = () => {
      const r = element.getBoundingClientRect();
      poserWhatsApp({ x: r.left, y: r.top, largeur: r.width, hauteur: r.height });
    };
    poser();
    const observateur = new ResizeObserver(poser);
    observateur.observe(element);
    window.addEventListener('resize', poser);
    return () => {
      observateur.disconnect();
      window.removeEventListener('resize', poser);
      cacherWhatsApp();
    };
  }, [montre]);

  const [ton, nom] = PUCES[wa.phase] || PUCES.attente;
  return (
    <>
      <Entete
        icone="chat-round-line-bold"
        titre="WhatsApp"
        puce={wa.disponible && !wa.erreur ? <span className={`platform-status ${ton}`.trim()}><i />{nom}</span> : undefined}
        ligne={ligne(wa)}
      />
      <div className="eq-wa-cadre" ref={cadre}>
        {!wa.disponible && <div className="eq-vide">WhatsApp s&apos;utilise dans l&apos;app installée sur le Mac.</div>}
        {wa.disponible && wa.erreur && (
          <div className="eq-vide eq-vide-action">
            <p>{wa.erreur}</p>
            <Bouton plein icone="refresh-outline" onClick={rechargerWhatsApp}>Réessayer</Bouton>
          </div>
        )}
        {wa.disponible && !wa.erreur && <div className="eq-vide">{couvert ? 'WhatsApp revient dès que cette fenêtre est fermée.' : 'Ouverture de WhatsApp…'}</div>}
      </div>
    </>
  );
}
