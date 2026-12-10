/* Vidéo de démo de l'accueil, sous la bande des modules, avant « Votre gestion,
   prise en charge. » Écrite à la main (hors du bloc généré par outils/sx), donc
   elle survit à une régénération. Le lecteur est celui de l'accueil-v3 : il joue
   quand elle est visible, boucle, et porte un bouton pause (WCAG 2.2.2). */
import { VideoDemo } from "@/components/accueil-v3/interactifs";

export default function SxVideo() {
  return (
    <section
      className="relative mx-auto w-full max-w-[1920px] px-[32px] pt-[48px] ipad:px-[52px] desktop-sm:px-[72px]"
      aria-label="Démonstration d'Omega"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-[18px] bg-[#f5f5f2]">
        <VideoDemo src="/accueil/omega-video-16x9.mp4" affiche="" duree="1:32" />
      </div>
    </section>
  );
}
