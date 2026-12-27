/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/studio/Sections.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import type { CSSProperties, ReactNode } from "react";
import Peinture from "@/components/charte/Peinture";
import { Reduit } from "@/components/ui/Reduit";
import { HTML_CURSEURS, HTML_JOURS, HTML_PISTE, HTML_ROUE, esp } from "@/components/en/studio/gabarits";
import { htmlLogo, htmlSigne } from "@/components/studio/logo";
import { METIERS } from "@/components/en/studio/metiers";
import { PARCOURS, SOURCES, VERIFICATION } from "@/components/en/studio/textes";

/* ══════════════════════════════════════════════════════════════════════
   /studio — les sections vivantes (26/12/2026)

   Teo, devant la première maquette : « il faut que tu ailles en chercher sur
   21st.dev et que tu prennes des composants qui soient vivants, là c'est des
   trucs morts, c'est juste des boutons ». Chaque section reprend donc le
   mouvement d'un composant de 21st.dev, redessiné à la charte :
     Regle      ruler-carousel
     Scene      mg-pr-prompt-result, agent-tool-timeline-chat-input
     Pile       prestige-stacking-cards
     Calcul     number-scrub, delta-number-ticker
     Essai      card-stack
     Controle   live-notification-feed
     Roue       wheel-picker

   Ici, tout est servi immobile ; EnMarche.tsx les met en marche. `data-kr`
   nomme ce que le moteur attrape.
   ══════════════════════════════════════════════════════════════════════ */

type Vars = CSSProperties & Record<`--${string}`, string | number>;
const v = (o: Record<`--${string}`, string | number>): Vars => o as Vars;
const html = (h: string) => ({ dangerouslySetInnerHTML: { __html: h } });

export function LogoStudio() {
  return <span className="kr-logo" {...html(htmlLogo())} />;
}

/* ─── le haut : la règle des métiers, la demande, la fenêtre ─────────── */

export function Regle() {
  return (
    <div className="kr" data-apparitions="bloc">
      <div className="regle" data-kr="regle" role="group" aria-label="Choose an industry">
        <div className="piste" data-kr="piste" {...html(HTML_PISTE)} />
      </div>
    </div>
  );
}

function Champ({ nom, libelle, facultatif, ...reste }: { nom: string; libelle: string; facultatif?: boolean; type?: string; autoComplete: string }) {
  return (
    <div className="champ">
      <label htmlFor={`kr-${nom}`}>
        {libelle}
        {facultatif && <small>  optional</small>}
      </label>
      <input id={`kr-${nom}`} name={nom} required={!facultatif} {...reste} />
    </div>
  );
}

/* La demande de devis, repliée sous l'écran. Elle part par /api/contact, la
   porte du formulaire de contact (sujet « studio »), et arrive à
   contact@omegaai.fr avec le métier regardé et les réponses données. */
function DemandeDevis() {
  return (
    <form className="devis" data-kr="devis" hidden noValidate>
      <div className="champ large">
        <label htmlFor="kr-demande">Your request, in your own words</label>
        <textarea id="kr-demande" name="demande" rows={5} required />
      </div>
      <Champ nom="prenom" libelle="First name" autoComplete="given-name" />
      <Champ nom="nom" libelle="Last name" autoComplete="family-name" />
      <Champ nom="email" libelle="Email address" type="email" autoComplete="email" />
      <Champ nom="telephone" libelle="Phone" type="tel" autoComplete="tel" facultatif />
      <Champ nom="entreprise" libelle="Business" autoComplete="organization" facultatif />
      {/* pot de miel : mêmes précautions que le formulaire de contact */}
      <div className="miel" aria-hidden="true">
        <label htmlFor="kr-x7">Do not fill in</label>
        <input id="kr-x7" name="x7" tabIndex={-1} autoComplete="one-time-code" />
      </div>
      <div className="envoyer">
        <button type="submit" className="noir" data-kr="envoyer">
           Send the request </button>
        <button type="button" data-kr="annuler">
           Cancel </button>
      </div>
      <p className="mention" data-kr="mention" role="status">
         Your contact details are only used to reply to you. </p>
    </form>
  );
}

export function Scene() {
  return (
    <div className="kr" data-apparitions="bloc">
      <div className="scene" data-kr="scene">
        <Peinture x={38} y={64} zoom={1.1} pale tot />
        <div className="demande" data-kr="demande">
          <span {...html(htmlSigne())} />
          <p>{esp(METIERS[0].dit)}</p>
          <span className="envoi" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 16V4M4.5 9.5L10 4l5.5 5.5" />
            </svg>
          </span>
        </div>
        <div className="fen" data-kr="fen">
          <header>
            <i />
            <i />
            <i />
            <span className="nom" {...html(`${htmlSigne()}Omega Studio`)} />
            <span className="outils">
              <button type="button" data-kr="rejouer" aria-label="Replay">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 10a6 6 0 1 0 2-4.500M4 3v4h4" />
                </svg>
              </button>
              <button type="button" data-kr="pause" aria-label="Pause" />
            </span>
          </header>
          {/* au téléphone et sur tablette, la conversation et l'écran côte à
              côte comme à l'ordinateur, réduits d'un bloc (Teo, 26/12 : « tous
              les composants sont beaucoup trop zoomés ») */}
          <Reduit ecran={1000} marges={26} tablette>
            <div className="deux">
              <div className="fil" data-kr="fil" />
              <div className="ecran" data-kr="ecran" />
            </div>
          </Reduit>
          <div className="issue attend" data-kr="issue">
            <p className="gain">
              <strong data-kr="gain" />
              <span data-kr="unite" />
            </p>
            <div aria-live="polite">
              <h3 data-kr="it">Omega Studio is preparing your screen.</h3>
              <p data-kr="ir">You will know right away if one click is enough.</p>
            </div>
            <button type="button" className="noir" data-kr="agir" disabled>
               Build it </button>
          </div>
          <DemandeDevis />
          <div className="vous" data-kr="vous" aria-hidden="true">
            <svg viewBox="0 0 20 22">
              <path d="M2 1.500l15.500 9.300-7.200 1.500-3.600 6.700z" fill="#121212" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" />
            </svg>
            <b>You</b>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── de A à Z : quatre cartes qui s'empilent ────────────────────────── */

export function Pile() {
  const dessins: ReactNode[] = [
    <div className="reprise" key="reprise">
      {PARCOURS.reprise.map(([nom, n], k) => (
        <div key={nom} style={v({ "--k": k })}>
          <span>{nom}</span>
          <strong data-n={n}>{esp(n.toLocaleString("en-US").replace(/\s/g, " "))}</strong>
          <u />
        </div>
      ))}
    </div>,
    <div className="equipe" key="equipe">
      {PARCOURS.equipe.map(([sigle, qui, quoi], k) => (
        <p key={sigle} style={v({ "--k": k })}>
          <b>{sigle}</b>
          {qui}
          <span>{quoi}</span>
        </p>
      ))}
    </div>,
    <p className="idee" key="idee">
       What if we could also <em data-kr="idee">{esp(PARCOURS.idees[0])}</em>
    </p>,
    <div className="mois" key="mois">
      <span>{PARCOURS.mois.legende}</span>
      <div>
        {PARCOURS.mois.barres.map((h, k) => (
          <i key={k} style={v({ "--h": h, "--k": k })} />
        ))}
      </div>
      <p>{esp(PARCOURS.mois.mot)}</p>
    </div>,
  ];
  return (
    <div className="kr" data-apparitions="non">
      <div className="pile">
        {PARCOURS.cartes.map((c, i) => (
          <article className="etape" key={c.titre} style={v({ "--i": i })}>
            <div className="dit">
              <p>{c.quand}</p>
              <h3>{c.titre}</h3>
              <p>{c.texte}</p>
            </div>
            <div className={`voir ${i === 2 ? "teinte" : ""}`}>
              <Reduit ecran={840} marges={48}>
                {dessins[i]}
              </Reduit>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ─── votre temps : trois curseurs, un compteur ──────────────────────── */

export function Calcul() {
  return (
    <div className="kr" data-apparitions="bloc">
      <div className="calcul" data-kr="calcul">
        <div {...html(HTML_CURSEURS)} />
        <div className="total teinte">
          <p>What you redo by hand</p>
          <strong>
            <span data-kr="heures">245</span> h
          </strong>
          <p data-kr="semaines" aria-live="polite" />
        </div>
      </div>
    </div>
  );
}

/* ─── l'essai : trois mois rejoués, puis les doutes ──────────────────── */

export function Essai() {
  return (
    <div className="kr" data-apparitions="bloc">
      <div className="essai">
        <div>
          <h3>A car rental company</h3>
          <p>Three months of returns replayed, one square per day</p>
          <div className="jours" data-kr="jours" aria-hidden="true" {...html(HTML_JOURS)} />
          <div className="faits">
            <p>
              <strong data-kr="rejoues">0</strong>
              <span>returns replayed</span>
            </p>
            <p>
              <strong data-kr="nouvelles">0</strong>
              <span>new marks, in blue</span>
            </p>
            <p>
              <strong data-kr="doutes">0</strong>
              <span>cases where it has doubts, in red</span>
            </p>
          </div>
        </div>
        <div>
          <h3>It has doubts, you decide</h3>
          <p>Swipe the card, or answer below</p>
          <div className="tas" data-kr="tas" />
          <div className="trie" data-kr="trie">
            <button type="button" data-kr="rien">
               It&apos;s nothing </button>
            <button type="button" data-kr="neuf">
               It&apos;s new </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── la vérification : quatre contrôles, joués à droite ─────────────── */

export function Controle() {
  return (
    <div className="kr" data-apparitions="bloc">
      <div className="controle">
        <ol className="qui" data-kr="qui">
          {VERIFICATION.etapes.map(([titre, texte]) => (
            <li key={titre}>
              <h3>{titre}</h3>
              <p>{texte}</p>
            </li>
          ))}
        </ol>
        <div className="flux" data-kr="flux" aria-hidden="true" />
      </div>
    </div>
  );
}

/* ─── tous les métiers : la roue ─────────────────────────────────────── */

export function Roue() {
  return (
    <div className="kr" data-apparitions="bloc">
      <div className="metiers">
        <div className="roue" data-kr="roue" role="group" aria-label="Choose an industry">
          <ul {...html(HTML_ROUE)} />
        </div>
        <div className="phrase" data-kr="phrase" />
      </div>
    </div>
  );
}

/* ─── d'où viennent les images ───────────────────────────────────────── */

export function Sources() {
  return (
    <p className="kr kr-sources">
       The companies and figures shown are examples. Floor plan:{" "}
      <a href={SOURCES.plan} rel="noopener">
        Landesarchiv Baden-Württemberg, Staatsarchiv Ludwigsburg K 412 IV DO 11255
      </a>
      ,{" "}
      <a href={SOURCES.licence} rel="noopener">
        CC BY 4.0
      </a>
       , adapted. Street map: data{" "}
      <a href={SOURCES.carte} rel="noopener">
        © OpenStreetMap
      </a>
       . Car: Toyota images. </p>
  );
}
