import { readFile } from "node:fs/promises";
import path from "node:path";

/* ══════════════════════════════════════════════════════════════════════
   L'icône de l'onglet (11/11/2026) : celle d'Omega, dans
   public/icones/omega-onglet.png. Jusqu'au 12/12/2026, la même route
   servait aussi, sur chaque site dédié à un logiciel, le signe de ce
   logiciel ; ces sites sont retirés.
   ══════════════════════════════════════════════════════════════════════ */
export const contentType = "image/png";
export const size = { width: 512, height: 512 };

export default async function Icon() {
  const png = await readFile(path.join(process.cwd(), "public", "icones", "omega-onglet.png"));
  return new Response(new Uint8Array(png), { headers: { "Content-Type": contentType } });
}
