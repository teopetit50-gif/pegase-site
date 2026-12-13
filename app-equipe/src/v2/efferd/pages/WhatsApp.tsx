/* La page WhatsApp, refaite sur les composants de la référence (efferd dashboard-12, shadcn « nova »), 13/12/2026.

   Le fonctionnement est celui de src/ecrans/WhatsApp.jsx, recopié sans rien retirer : WhatsApp Web, le client officiel,
   que la fenêtre du Mac pose sur le cadre réservé ici. La page ne lit ni n'écrit rien dans WhatsApp : elle réserve la
   place, dit où en est le lien (la pastille et la ligne de l'ancienne en-tête, ici dans l'en-tête de la carte), et
   s'efface (la vue est cachée) dès qu'une fenêtre de l'app s'ouvre par-dessus. */
import { useLayoutEffect, useRef } from 'react';
import { Loader2, MessageCircle, RotateCcw } from 'lucide-react';
import { cacherWhatsApp, poserWhatsApp, rechargerWhatsApp, useWhatsApp } from '../../../whatsapp/lien.js';
import { Badge, Bouton, Carte, CarteContenu, CarteEntete, CarteTitre, type TeinteBadge } from '../ui';
import { I, Page, Vide } from '../blocs';

type Lien = { disponible: boolean; erreur: string | null; phase: string; nonLus: number };
const PUCES: Record<string, [TeinteBadge, string]> = { relie: ['emeraude', 'Relié'], qr: ['ambre', 'À relier'], attente: ['contour', 'Ouverture'] };

function ligne(wa: Lien) {
  if (!wa.disponible) return "Le client officiel de WhatsApp, dans l'app installée sur le Mac";
  if (wa.erreur) return 'WhatsApp Web ne répond pas';
  if (wa.phase === 'relie') return wa.nonLus ? `Votre WhatsApp, en direct · ${wa.nonLus} non lu${wa.nonLus > 1 ? 's' : ''}` : 'Votre WhatsApp, en direct';
  if (wa.phase === 'qr') return 'Sur votre téléphone : WhatsApp, Appareils connectés, Connecter un appareil, puis scannez le QR code';
  return 'Ouverture de WhatsApp Web…';
}

export function WhatsAppEfferd({ couvert }: { couvert: boolean }) {
  const wa: Lien = useWhatsApp();
  const cadre = useRef<HTMLDivElement>(null);
  const montre = wa.disponible && !couvert && !wa.erreur;

  useLayoutEffect(() => {
    if (!montre || !cadre.current) return undefined;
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

  const [teinte, nom] = PUCES[wa.phase] || PUCES.attente;
  return (
    <Page titre="WhatsApp">
      <Carte className="min-h-96 flex-1">
        <CarteEntete className="flex-wrap gap-2">
          <div className="flex min-w-0 flex-col gap-1">
            <CarteTitre>
              WhatsApp
              {wa.disponible && !wa.erreur ? (
                <Badge couleur={teinte} className="ms-1">
                  {nom}
                </Badge>
              ) : null}
            </CarteTitre>
            <p data-slot="card-description" className="cn-card-description text-muted-foreground text-sm">
              {ligne(wa)}
            </p>
          </div>
        </CarteEntete>
        <CarteContenu className="flex min-h-0 flex-1 flex-col">
          {/* le cadre que la vue du Mac recouvre : ce qu'il contient ne se voit que tant qu'elle n'est pas posée */}
          <div ref={cadre} className="flex min-h-80 flex-1 flex-col">
            {!wa.disponible ? (
              <Vide icone={<MessageCircle {...I} />} titre="WhatsApp s'utilise dans l'app installée sur le Mac." />
            ) : wa.erreur ? (
              <Vide
                icone={<MessageCircle {...I} />}
                titre={wa.erreur}
                action={
                  <Bouton taille="sm" onClick={() => void rechargerWhatsApp()}>
                    <RotateCcw {...I} data-icon="inline-start" />
                    Réessayer
                  </Bouton>
                }
              />
            ) : (
              <Vide icone={couvert ? <MessageCircle {...I} /> : <Loader2 {...I} className="animate-spin" />} titre={couvert ? 'WhatsApp revient dès que cette fenêtre est fermée.' : 'Ouverture de WhatsApp…'} />
            )}
          </div>
        </CarteContenu>
      </Carte>
    </Page>
  );
}
