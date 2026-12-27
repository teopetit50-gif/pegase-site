/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/accueil-sx/ac/Outils.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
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
import Bloc, { Lien } from "@/components/accueil-sx/ac/Bloc";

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
          <span className="platform-eyebrow">Connections</span>
          <h2>
             Keep your tools. <br />
            <span>Omega plugs into them.</span>
          </h2>
          <p>
             Gmail, WhatsApp, Google Drive, Sage: 96 tools connect. Your current software can stay alongside, or make way. </p>
          <div className="ac-deux-liens">
            <Lien href="/en/integrations">See the 96 tools</Lien>
            <Lien href="/en/garder-ou-remplacer">Keep or replace</Lien>
          </div>
        </div>
        <Groupe outils={DROITE} />
      </div>
    </Bloc>
  );
}
