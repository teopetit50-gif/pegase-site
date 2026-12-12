import { readFile } from "node:fs/promises";
import path from "node:path";

/* L'icône d'écran d'accueil (iOS) : celle d'Omega, comme app/icon.tsx. */
export const contentType = "image/png";
export const size = { width: 180, height: 180 };

export default async function AppleIcon() {
  const png = await readFile(path.join(process.cwd(), "public", "icones", "omega-apple.png"));
  return new Response(new Uint8Array(png), { headers: { "Content-Type": contentType } });
}
