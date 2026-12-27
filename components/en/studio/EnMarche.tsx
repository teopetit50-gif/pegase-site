"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/studio/EnMarche.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { useEffect } from "react";
import { monte } from "@/components/en/studio/moteur";

/* Donne vie aux sections de /studio (Sections.tsx), déjà écrites dans la page
   servie. Le moteur travaille sur le DOM, hors de React : ces sections ne
   sont jamais rendues une seconde fois. Il se démonte proprement quand on
   change de page. */
export default function EnMarche() {
  useEffect(() => {
    const racine = document.querySelector<HTMLElement>(".kr-page");
    return racine ? monte(racine) : undefined;
  }, []);
  return null;
}
