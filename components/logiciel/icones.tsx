/* Les icônes de la page Logiciel : un trait de 1,5, à la couleur du texte. */
export function Fleche() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function PauseOuLecture({ enPause }: { enPause: boolean }) {
  return (
    <svg viewBox="0 0 14 14" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {enPause ? <path d="M4 2.5v9l7-4.5z" /> : <path d="M3 2.5h2.5v9H3zM8.5 2.5H11v9H8.5z" />}
    </svg>
  );
}
