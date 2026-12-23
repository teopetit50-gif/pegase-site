import { workAsyncStorage } from "next/dist/server/app-render/work-async-storage.external";

/* La langue de la page en cours de fabrication, pour <html lang> du gabarit
   racine (23/12/2026). Toutes les pages, françaises et anglaises, passent
   par le même app/layout.tsx, et un gabarit ne reçoit pas l'adresse : lire
   les en-têtes rendrait tout le site dynamique. Next garde la route en
   mémoire pendant qu'il fabrique la page ; on la lit là, et les pages
   restent statiques. C'est un module interne de Next : s'il change à une
   montée de version, la construction s'arrête ici et le dit. Sans route, on
   rend « fr », comme avant. */
export function languePage(): "fr" | "en" {
  const route = workAsyncStorage.getStore()?.route ?? "";
  return route === "/en" || route.startsWith("/en/") ? "en" : "fr";
}
