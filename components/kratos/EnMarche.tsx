"use client";

import { useEffect } from "react";
import { monte } from "./moteur";

/* Donne vie aux sections de /kratos (Sections.tsx), déjà écrites dans la page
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
