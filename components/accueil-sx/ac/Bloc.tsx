import type { ReactNode } from "react";
import Link from "next/link";

/** Le cadre d'une section : les marges hachurées et les filets de l'accueil. */
export default function Bloc({ id, nom, children }: { id: string; nom: string; children: ReactNode }) {
  return (
    <section className="ac relative mx-auto w-full max-w-[1920px] px-[32px] ipad:px-[52px] desktop-sm:px-[72px]" data-ac={nom}>
      <div id={id} className={`platform-section ac-${nom}`} data-gutter-guide="bottom">
        {children}
      </div>
    </section>
  );
}

export function Lien({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="ac-lien">
      {children}
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </Link>
  );
}

/** Le curseur noir « Vous » des écrans de l'accueil. */
export function Vous({ children }: { children: ReactNode }) {
  return (
    <span className="ac-vous" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <path d="M2.2 1.6 13.6 7.1 8.6 8.5 6.3 13.4Z" fill="#111" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <b>{children}</b>
    </span>
  );
}
