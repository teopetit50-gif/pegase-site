// Le lien de la coquille d'espace2, sur le routage par ancre de l'app (src/lib/route.js).
// Dans espace2, `next/link` mène à /espace2/… ; ici, une adresse « /clients/… » devient l'ancre « #/clients/… »,
// ce qui marche aussi bien dans un navigateur que dans la fenêtre du Mac (schéma omega-equipe://, sans serveur).
import { aller } from '../lib/route.js';

/** « /clients?x=1 » → « clients?x=1 », la forme qu'attend aller(). */
export const versChemin = (href: string) => href.replace(/^#?\/?/, '');
/** L'adresse réelle d'un lien : l'ancre. */
export const versAncre = (href: string) => `#/${versChemin(href)}`;
export const naviguer = (href: string) => aller(versChemin(href));

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string };

export default function Link({ href, onClick, children, ...reste }: Props) {
  return (
    <a
      {...reste}
      href={versAncre(href)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        naviguer(href);
      }}
    >
      {children}
    </a>
  );
}
