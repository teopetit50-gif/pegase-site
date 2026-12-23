/* Les données structurées d'une page (JSON-LD), pour Google et les IA.
   Règle : elles ne disent rien que la page n'affiche pas. Ni note, ni avis,
   ni prix. La forme suit la documentation de Next (guide json-ld) : le
   caractère « < » est remplacé, aucun texte ne peut fermer la balise. */
export default function DonneesStructurees({ donnees }: { donnees: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...donnees }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
