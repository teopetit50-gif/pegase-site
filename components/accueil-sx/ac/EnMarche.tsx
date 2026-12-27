"use client";

import { useEffect } from "react";
import { monte } from "./moteur";

/* Donne vie aux sections de l'accueil, déjà écrites dans la page servie. Le
   moteur travaille sur le DOM, hors de React, et se démonte quand on change
   de page. Même schéma que components/studio/EnMarche.tsx. */
export default function EnMarche() {
  useEffect(() => {
    const racine = document.querySelector<HTMLElement>(".sx");
    return racine ? monte(racine) : undefined;
  }, []);
  return null;
}
