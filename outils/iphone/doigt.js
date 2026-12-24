/* doigt.js : lancé avant la page (JSD), il fait répondre au banc ce que répond
   un vrai téléphone : aucune souris, on touche avec le doigt. Le banc tourne
   sur le Mac et dirait le contraire ; Lenis et la molette seraient alors
   mesurés, alors qu'ils n'existent pas au téléphone. */
(() => {
  const demander = window.matchMedia.bind(window);
  const oui = ["(hover: none) and (pointer: coarse)", "(any-hover: none)"];
  window.matchMedia = (q) =>
    oui.includes(q)
      ? { matches: true, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false }
      : demander(q);
})();
