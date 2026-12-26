"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/logiciel/Sommaire.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { useEffect, useState } from "react";
import { MODULES } from "@/components/en/logiciel/textes";

/* Le sommaire qui reste à gauche pendant qu'on descend : un trait bleu sur le
   filet, à hauteur du module qu'on lit (le même qu'à Cybersécurité). Sur
   téléphone, deux rangées de liens au-dessus. */
export default function Sommaire() {
  const [actif, setActif] = useState(MODULES.liste[0].id);

  useEffect(() => {
    let image = 0;
    const lire = () => {
      image = 0;
      const ligne = window.innerHeight * 0.4;
      let courant = MODULES.liste[0].id;
      for (const m of MODULES.liste) {
        const el = document.getElementById(m.id);
        if (el && el.getBoundingClientRect().top <= ligne) courant = m.id;
      }
      setActif(courant);
    };
    const auDefilement = () => {
      if (!image) image = requestAnimationFrame(lire);
    };
    auDefilement();
    window.addEventListener("scroll", auDefilement, { passive: true });
    window.addEventListener("resize", auDefilement);
    return () => {
      cancelAnimationFrame(image);
      window.removeEventListener("scroll", auDefilement);
      window.removeEventListener("resize", auDefilement);
    };
  }, []);

  return (
    <nav className="lg-sommaire" aria-label={MODULES.sommaire}>
      {MODULES.liste.map((m) => (
        <a key={m.id} href={`#${m.id}`} aria-current={m.id === actif ? "true" : undefined}>
          {m.nom}
        </a>
      ))}
    </nav>
  );
}
