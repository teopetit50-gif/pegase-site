/* ══════════════════════════════════════════════════════════════════════
   Le logo d'Omega Studio : le signe d'Omega, puis le nom.

   Le signe est l'image de la barre du haut (/logo-pegase.png), en noir, sans
   carré ni fond. Seul, il parle à la place d'Omega Studio dans la conversation ;
   suivi du nom, il ouvre la page.
   ══════════════════════════════════════════════════════════════════════ */

/** Le signe seul. `classe` sert à la feuille de la page. */
export const htmlSigne = (classe = "signe"): string => `<img class="${classe}" src="/logo-pegase.png" alt="" width="512" height="512">`;

/** Le signe et le nom. */
export const htmlLogo = (): string => `${htmlSigne()}Omega Studio`;
