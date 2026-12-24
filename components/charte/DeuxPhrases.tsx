/* 23/12/2026 — un titre de deux phrases. Sur téléphone, chaque phrase commence
   sa ligne (« Tout commence par un appel. / Une heure, offerte. ») au lieu de
   se couper au milieu ; à partir de 640 px, rien ne change. La couleur est
   reprise du titre : dans la charte, un <span> de titre est gris. */
export default function DeuxPhrases({ texte }: { texte: string }) {
  const fin = texte.search(/[.?!]\s/) + 1;
  if (!fin) return <>{texte}</>;
  return (
    <>
      {texte.slice(0, fin)}{" "}
      <span className="max-sm:block" style={{ color: "inherit" }}>
        {texte.slice(fin + 1)}
      </span>
    </>
  );
}
