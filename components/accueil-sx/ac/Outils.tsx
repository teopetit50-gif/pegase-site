import type { CSSProperties } from "react";
import {
  siGmail,
  siGooglecalendar,
  siGoogledrive,
  siGooglesheets,
  siHubspot,
  siNotion,
  siQuickbooks,
  siSage,
  siShopify,
  siStripe,
  siWhatsapp,
  type SimpleIcon,
} from "simple-icons";
import Bloc, { Lien } from "./Bloc";

/* Gardez vos outils (27/12/2026) : les logos de vos outils de chaque côté du
   titre, à la place des modèles d'IA (gen/SxIntegrations.tsx, qui n'est plus
   monté). Tous sont au catalogue de /integrations (lib/connecteurs.ts), qui
   compte 96 outils : changer le nombre ici s'il change là-bas. */

const GAUCHE = [siGmail, siWhatsapp, siGoogledrive, siGooglecalendar, siGooglesheets];
const DROITE = [siSage, siQuickbooks, siStripe, siShopify, siHubspot, siNotion];

export function Logo({ icone, taille }: { icone: SimpleIcon; taille: number }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} fill={`#${icone.hex}`} role="img" aria-label={icone.title}>
      <path d={icone.path} />
    </svg>
  );
}

function Groupe({ outils }: { outils: SimpleIcon[] }) {
  return (
    <ul>
      {outils.map((o, i) => (
        <li key={o.slug} style={{ "--i": i } as CSSProperties}>
          <Logo icone={o} taille={o === siSage ? 42 : 30} />
        </li>
      ))}
    </ul>
  );
}

export default function Outils() {
  return (
    <Bloc id="outils" nom="outils">
      <div className="ac-outils-rang">
        <Groupe outils={GAUCHE} />
        <div>
          <span className="platform-eyebrow">Connexions</span>
          <h2>
            Gardez vos outils. <br />
            <span>Omega s&apos;y branche.</span>
          </h2>
          <p>
            Gmail, WhatsApp, Google Drive, Sage : 96 outils se connectent. Votre logiciel actuel peut rester à côté, ou laisser sa place.
          </p>
          <div className="ac-deux-liens">
            <Lien href="/integrations">Voir les 96 outils</Lien>
            <Lien href="/garder-ou-remplacer">Garder ou remplacer</Lien>
          </div>
        </div>
        <Groupe outils={DROITE} />
      </div>
    </Bloc>
  );
}
