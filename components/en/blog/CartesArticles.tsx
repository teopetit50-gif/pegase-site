/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/blog/CartesArticles.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import Link from "next/link";
import { cn } from "@/lib/cn";
import { tempsLecture } from "@/components/en/blog/BlogKit";
import Couverture from "@/components/en/blog/Couverture";
import type { Post } from "@/lib/en/content";
import { fr } from "@/lib/typo";
import "@/components/blog/CartesArticles.css";

/* Les cartes d'articles de /blog et du bas des articles (23/12/2026).
   Le dessin de l'article en haut, le texte dessous, sur fond blanc : la
   carte photo à voile noir du 15/09 est retirée avec les photos.
   `liste` : /blog, le premier article en une, dessin à droite.
   `compacte` : « À lire ensuite », trois articles, sans chapô. */
export default function CartesArticles({
  articles,
  variante = "liste",
  className,
}: {
  articles: Post[];
  variante?: "liste" | "compacte";
  className?: string;
}) {
  const compacte = variante === "compacte";
  /* au bas d'un article, les cartes suivent un <h2> */
  const Titre = compacte ? "h3" : "h2";
  /* pas de carte seule en fin de grille : sous la une, les rangées sont de
     trois, et les deux ou quatre dernières cartes vont par deux au besoin */
  const suite = articles.length - (compacte ? 0 : 1);
  const parDeux = [0, 4, 2][suite % 3];

  return (
    <div className={cn("ca-grille", className)} data-pair={articles.length % 2 === 0 || undefined}>
      {articles.map((post, index) => (
        <Link
          key={post.slug}
          href={`/en/blog/${post.slug}`}
          className={cn(
            "ca-carte",
            !compacte && index === 0 && "ca-une",
            suite > 3 && index >= articles.length - parDeux && "ca-deux",
          )}
        >
          <Couverture dessin={post.dessin} />
          <div className="ca-texte">
            {/* `bc-titre` : hors de la règle de taille des titres au téléphone */}
            <Titre className="ca-titre bc-titre">{fr(post.title)}</Titre>
            {!compacte && <p className="ca-chapo">{fr(post.excerpt)}</p>}
            <p className="ca-meta">
              {post.date}, {tempsLecture(post)}  min read </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
