/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/SxVideo.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* Vidéo de démo de l'accueil, sous la bande des modules, avant « Votre gestion,
   prise en charge. » Écrite à la main (hors du bloc généré par outils/sx), donc
   elle survit à une régénération. Le lecteur est celui de l'accueil-v3 : il joue
   quand elle est visible, boucle, et porte un bouton pause (WCAG 2.2.2).

   12/12 (Teo, « elle prend beaucoup trop de place […] elle est censée être
   entourée d'une zone blanche ») : la vidéo ne prend plus toute la largeur.
   Elle tient dans un cadre blanc arrondi de 820 px au plus, centré sur le fond
   de la page. La source (1024 × 576, reçue par WhatsApp) est réencodée depuis
   l'originale sans perte visible (8 Mo, au lieu de 2,6 Mo trop compressés).

   14/12 (Teo) : la version sous-titrée et avec le son (« Omega - présentation
   v4 - sous-titrée », envoyée sur le groupe), réencodée en 1280 px (8 Mo).
   Le son ne se met qu'au clic et se coupe quand on quitte la section.

   23/12 (Teo, « à la place de l'ancienne vidéo ») : le nouveau film,
   1920 × 1080, musique seule. D'abord 50,5 s (v15), puis 40 s (v16, 8 Mo) le
   soir même. Les anciens fichiers restent dans public/ pour les pages déjà
   ouvertes. */
import { VideoDemo } from "@/components/en/accueil-v3/interactifs";

export default function SxVideo() {
  return (
    <section
      className="relative mx-auto w-full max-w-[1920px] px-[32px] pt-[48px] ipad:px-[52px] ipad:pt-[56px] desktop-sm:px-[72px]"
      aria-label="Omega demo"
    >
      <div className="mx-auto w-full max-w-[820px] rounded-[20px] border border-black/[0.06] bg-white p-[8px] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(0,0,0,0.10)] ipad:rounded-[24px] ipad:p-[12px]">
        <div className="relative aspect-video w-full overflow-hidden rounded-[12px] bg-[#f4f4f5]">
          <VideoDemo src="/accueil/omega-video-16x9-v16.mp4" affiche="" duree="0:40" inviteEnBas />
        </div>
      </div>
    </section>
  );
}
