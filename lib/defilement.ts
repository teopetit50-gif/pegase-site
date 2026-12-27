/* La page défile-t-elle en ce moment ? (27/12/2026)

   Un décor dessiné en WebGL (l'arc de l'accueil, le verre de /erx) occupe la
   carte graphique à chaque image. Pendant qu'on défile, c'est elle qui doit
   poser la page : le décor garde alors sa dernière image, et reprend dès que
   le défilement s'arrête. L'œil suit la page, pas le décor.

   Un seul écouteur pour tout le site, posé au premier appel. */
const REPOS_MS = 140;
let dernier = -Infinity;
let pose = false;

export function defile(): boolean {
  if (!pose) {
    pose = true;
    window.addEventListener("scroll", () => void (dernier = performance.now()), { passive: true });
  }
  return performance.now() - dernier < REPOS_MS;
}
