"use client";

/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/donnees/Dessins.tsx — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
/* /vos-donnees — les dessins qui bougent ou répondent au doigt (23/12/2026) :
     CarteParis   le héros : la carte, les arcs, la fiche de la base
     Trajet       vos outils, Omega, puis le modèle, l'équipe et la base
     Garanties    les cinq cases du bento
   Mécanique : composants de 21st.dev rangés dans components/ui (world-map,
   animated-beam, bento-features). Styles : app/vos-donnees/vos-donnees.css. */

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Check, Database, FileText, Mail, MessageCircle, Sparkles, UserCheck, type LucideIcon } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BentoFeatures, Case, useVu } from "@/components/ui/bento-features";
import { WorldMap } from "@/components/ui/world-map";
import { CADRE, DEPARTS, PARIS, POINTS_EUROPE, POINTS_FRANCE } from "@/components/donnees/carte-europe";
import { GARANTIES, HEROS, TRAJET } from "@/components/en/donnees/textes";
import { Reduit } from "@/components/ui/Reduit";

/* ─── le héros ──────────────────────────────────────────────────────── */

export function CarteParis() {
  return (
    <Reduit ecran={1181}>
    <div className="dn-carte" data-apparitions="bloc">
      <div className="dn-carte-fond">
        <WorldMap
          largeur={CADRE.largeur}
          hauteur={CADRE.hauteur}
          fonds={[
            { trace: POINTS_EUROPE, classe: "wm-europe" },
            { trace: POINTS_FRANCE, classe: "wm-france" },
          ]}
          departs={DEPARTS}
          arrivee={PARIS}
        >
          {HEROS.repere}
        </WorldMap>
      </div>
      <div className="dn-fiche">
        <p>{HEROS.base.titre}</p>
        <dl>
          {HEROS.base.lignes.map((l) => (
            <div key={l.nom}>
              <dt>{l.nom}</dt>
              <dd>{l.valeur}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
    </Reduit>
  );
}

/* ─── 01 : le trajet ────────────────────────────────────────────────── */

const ICONES: Record<string, LucideIcon> = {
  mails: Mail,
  messages: MessageCircle,
  fichiers: FileText,
  modele: Sparkles,
  equipe: UserCheck,
  base: Database,
};

function Noeud({ ancre, cle, nom, detail }: { ancre: RefObject<HTMLSpanElement | null>; cle: string; nom: string; detail: string }) {
  const Icone = ICONES[cle];
  return (
    <li className={`dn-noeud dn-noeud--${cle}`}>
      <span className="dn-noeud-rond" ref={ancre}>
        <Icone size={20} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <span className="dn-noeud-texte">
        <strong>{nom}</strong>
        <small>{detail}</small>
      </span>
    </li>
  );
}

export function Trajet() {
  const boite = useRef<HTMLDivElement>(null);
  const agent = useRef<HTMLSpanElement>(null);
  const mails = useRef<HTMLSpanElement>(null);
  const messages = useRef<HTMLSpanElement>(null);
  const fichiers = useRef<HTMLSpanElement>(null);
  const modele = useRef<HTMLSpanElement>(null);
  const equipe = useRef<HTMLSpanElement>(null);
  const base = useRef<HTMLSpanElement>(null);
  const sources = [mails, messages, fichiers];
  const suites = [modele, equipe, base];
  return (
    <Reduit ecran={960} marges={74}>
    <div className="dn-trajet" ref={boite} data-apparitions="bloc">
      <p className="sr-only">{TRAJET.schema}</p>
      <AnimatedBeam containerRef={boite} fromRef={mails} toRef={agent} />
      <AnimatedBeam containerRef={boite} fromRef={messages} toRef={agent} delay={0.4} />
      <AnimatedBeam containerRef={boite} fromRef={fichiers} toRef={agent} delay={0.8} />
      <AnimatedBeam containerRef={boite} fromRef={modele} toRef={agent} />
      <AnimatedBeam containerRef={boite} fromRef={modele} toRef={agent} trait={false} reverse delay={2.4} />
      <AnimatedBeam containerRef={boite} fromRef={equipe} toRef={agent} delay={0.4} />
      <AnimatedBeam containerRef={boite} fromRef={equipe} toRef={agent} trait={false} reverse delay={2.8} />
      <AnimatedBeam containerRef={boite} fromRef={base} toRef={agent} delay={0.8} />
      <ul className="dn-sources">
        {TRAJET.sources.map((s, i) => (
          <Noeud key={s.cle} ancre={sources[i]} {...s} />
        ))}
      </ul>
      <p className="dn-agent">
        <span className="dn-agent-rond" ref={agent}>
          <Image src="/logo-pegase.png" alt="" width={34} height={34} />
        </span>
        <strong>{TRAJET.agent.nom}</strong>
        <small>{TRAJET.agent.detail}</small>
      </p>
      <ul className="dn-suites">
        {TRAJET.suites.map((s, i) => (
          <Noeud key={s.cle} ancre={suites[i]} {...s} />
        ))}
      </ul>
    </div>
    </Reduit>
  );
}

/* ─── 03 : les garanties ────────────────────────────────────────────── */

/* des interrupteurs qui ne s'ouvrent pas : ils avancent, puis reviennent */
function Entrainement() {
  const t = GARANTIES.entrainement;
  const [pousse, setPousse] = useState<number | null>(null);
  const [refuse, setRefuse] = useState(false);
  const minuterie = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(minuterie.current), []);
  const essayer = (i: number) => {
    clearTimeout(minuterie.current);
    setPousse(i);
    setRefuse(true);
    minuterie.current = setTimeout(() => setPousse(null), 320);
  };
  return (
    <div className="dn-refus">
      <p>{t.legende}</p>
      <ul>
        {t.lignes.map((l, i) => (
          <li key={l}>
            <button type="button" role="switch" aria-checked={false} data-pousse={pousse === i || undefined} onClick={() => essayer(i)}>
              {l}
              <span aria-hidden="true">
                <span />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" data-refus={refuse || undefined}>
        {refuse ? t.refus : t.repos}
      </p>
    </div>
  );
}

function Chiffrement() {
  const t = GARANTIES.chiffrement;
  const [cle, setCle] = useState(false);
  return (
    <div className="dn-ecran">
      <button type="button" role="switch" aria-checked={cle} className="dn-cle" onClick={() => setCle((v) => !v)}>
        {t.bouton}
        <span aria-hidden="true">
          <span />
        </span>
      </button>
      <dl>
        {t.lignes.map((l) => (
          <div key={l.nom}>
            <dt>{l.nom}</dt>
            <dd data-clair={cle || undefined}>{cle ? l.clair : l.chiffre}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* envoi par envoi : automatique, ou à valider (Teo, 23/12) */
function Envois() {
  const t = GARANTIES.envois;
  const [seuls, setSeuls] = useState(t.lignes.map((l) => l.seul));
  return (
    <div className="dn-ecran">
      <ul>
        {t.lignes.map((l, i) => (
          <li key={l.nom} className="dn-envoi">
            <button
              type="button"
              role="switch"
              aria-checked={seuls[i]}
              aria-label={`${l.nom}, ${t.reglage}`}
              className="dn-cle"
              onClick={() => setSeuls((s) => s.map((v, k) => (k === i ? !v : v)))}
            >
              {l.nom}
              <em data-seul={seuls[i] || undefined}>{seuls[i] ? t.seul : t.accord}</em>
              <span aria-hidden="true">
                <span />
              </span>
            </button>
          </li>
        ))}
        <li>
          <span>{t.comptabilite.nom}</span>
          <em>{t.comptabilite.etat}</em>
        </li>
      </ul>
    </div>
  );
}

function Journal() {
  return (
    <ol className="dn-journal">
      {GARANTIES.journal.lignes.map((l) => (
        <li key={l.heure}>
          <time>{l.heure}</time>
          <span>
            <strong>{l.action}</strong>
            <small>{l.qui}</small>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Export() {
  const t = GARANTIES.export;
  const [ref, vu] = useVu<HTMLUListElement>();
  return (
    <ul className="dn-export" ref={ref} data-vu={vu || undefined}>
      {t.lignes.map((l, i) => (
        <li key={l} style={{ "--i": i } as React.CSSProperties}>
          <span>{l}</span>
          <em>
            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
            {t.etat}
          </em>
          <i aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export function Garanties() {
  const g = GARANTIES;
  return (
    <BentoFeatures>
      <Case large titre={g.entrainement.titre} texte={g.entrainement.texte}>
        <Entrainement />
      </Case>
      <Case titre={g.chiffrement.titre} texte={g.chiffrement.texte}>
        <Chiffrement />
      </Case>
      <Case titre={g.envois.titre} texte={g.envois.texte}>
        <Envois />
      </Case>
      <Case titre={g.journal.titre} texte={g.journal.texte}>
        <Journal />
      </Case>
      <Case titre={g.export.titre} texte={g.export.texte}>
        <Export />
      </Case>
    </BentoFeatures>
  );
}
