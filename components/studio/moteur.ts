import { CURSEURS, JOURS, SEMAINES, esp, nb } from "./gabarits";
import { direEcheance, reponseAvant } from "./heures";
import { htmlSigne } from "./logo";
import { METIERS, ROUE, type Metier } from "./metiers";
import { COURRIEL, PARCOURS } from "./textes";

/* ══════════════════════════════════════════════════════════════════════
   /studio — le moteur (26/12/2026)

   `monte(racine)` met en marche les sections de Sections.tsx et rend la
   fonction qui arrête tout : observateurs, minuteries, écouteurs, boucles.

   Les règles tenues ici :
     · rien ne tourne hors de l'écran, ni dans un onglet caché ;
     · « animations réduites » : pas d'attente, pas de frappe, l'état final ;
     · la démonstration s'enchaîne d'un métier à l'autre tant que le visiteur
       n'a touché à rien ; dès qu'il choisit, elle s'arrête sur son écran ;
     · aucun envoi tant que le visiteur n'a pas rempli et envoyé lui-même la
       demande de devis.

   `data-vitesse` sur la racine accélère la démonstration (contrôles
   seulement) ; `data-joues` compte les démonstrations terminées.
   ══════════════════════════════════════════════════════════════════════ */

const COCHE = '<svg class="coche" viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="M4 10.5l4 4 8-9"/></svg>';
const trait = (d: string) =>
  `<svg viewBox="0 0 20 20" fill="none" stroke="#202322" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
/* les quatre étapes : lire, composer, chercher la solution, contrôler */
const PICTOS = [
  trait("M5 2.5h7l3.5 3.5v11.5h-10.5zM12 2.5v3.500h3.500M7.500 10h5M7.500 13h5"),
  trait("M2.500 3.500h15v13h-15zM2.500 7.500h15M8 7.500v9"),
  trait("M3 5h2M8 5h9M3 10h2M8 10h9M3 15h2M8 15h9"),
  trait("M9 3a6 6 0 1 0 0 12a6 6 0 1 0 0-12M13.500 13.500l4 4"),
];
const LECTURE = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6 3.500l10.500 6.500L6 16.500z"/></svg>';
const PAUSE = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 4h3.500v12H5zM11.500 4H15v12h-3.500z"/></svg>';
const CADRES = [[2, 2, 276, 22], [2, 34, 84, 42], [98, 34, 84, 42], [194, 34, 84, 42], [2, 86, 166, 60], [178, 86, 100, 60]];
const VIDE = `<div class="vide"><svg viewBox="0 0 280 150" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${CADRES.map(
  (r, i) => `<rect style="--i:${i}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="7"/>`,
).join("")}</svg><p>Votre écran se dessine ici.</p></div>`;

/* l'essai : les jours où il doute, et ceux où il trouve des marques nouvelles */
const JOURS_DOUTE = [17, 48, 80];
const marques = (jour: number) => {
  const r = (jour * 37) % 92;
  return r < 8 ? 2 : r < 29 ? 1 : 0;
};
const NOUVELLES = Array.from({ length: JOURS }, (_, d) => marques(d)).reduce<number>((a, b) => a + b, 0);
const PAR_JOUR = 14;

const DOUTES = [
  ["Portière gauche, 3 cm", "Rayure ou reflet du soleil ?", "27", "150 -20 372 330", 336, 158, 25],
  ["Jante avant, trace sombre", "Choc ou poussière de frein ?", "31", "132 74 334 297", 300, 268, 25],
  ["Pare-brise, un point", "Éclat ou goutte de pluie ?", "34", "150 -72 370 330", 372, 82, 20],
];

const FLUX = [
  ["Omega Studio rejoue vos trois mois", "1 288 retours, un par un", '<div class="rejoue"><i></i></div>'],
  ["Le second agent a trouvé une erreur", "La même voiture comptée deux fois, corrigé", '<div class="double"><span>GL-482-KT, 9 h 12</span><span>GL-482-KT, 9 h 12</span></div>'],
  ["Une personne d'Omega a relu", "Une demande nouvelle passe toujours par nous", '<div class="main"><b><img src="/logo-pegase.png" alt="" width="18" height="18"></b><span>C\'est bon pour moi.</span></div>'],
  ["Vous l'allumez", "Les retours de demain seront comparés", '<div class="inter"></div>'],
];

const MENTION = "Vos coordonnées ne servent qu'à vous répondre.";
const ECHEC = "La demande n'est pas partie.";
/* le bouton de la fenêtre, lu à voix haute */
const NOM_PAUSE = "Mettre en pause";
const NOM_REPRISE = "Reprendre";
/* l'objet du courriel proposé si l'envoi échoue */
const OBJET = "Demande de devis Omega Studio,";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* une boucle arrêtée en route (autre métier choisi, page quittée) */
const ARRET = Symbol("arrêt");

/* ─── petits outils du DOM ───────────────────────────────────────────── */

function typo<E extends Element>(el: E): E {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const t = n.nodeValue ?? "";
    const s = esp(t);
    if (s !== t) n.nodeValue = s;
  }
  return el;
}
const pose = (el: Element, h: string) => {
  el.innerHTML = h;
  typo(el);
};
const ajoute = (el: Element, h: string): HTMLElement => {
  const d = document.createElement("div");
  d.innerHTML = h;
  const x = typo(d).firstElementChild as HTMLElement;
  el.append(x);
  return x;
};

/** Un nombre dont les chiffres roulent jusqu'à leur place. */
function roule(el: HTMLElement, valeur: string | number) {
  const v = String(valeur);
  if (el.dataset.v === v) return;
  const nouveaux = v.replace(/\D/g, "");
  const anciens = (el.dataset.v || el.textContent || "").replace(/\D/g, "").slice(-nouveaux.length || undefined).padStart(nouveaux.length, "0");
  el.dataset.v = v;
  let k = 0;
  el.innerHTML = `<span class="sr">${v}</span><span class="r" aria-hidden="true">${[...v]
    .map((c) =>
      /\d/.test(c)
        ? `<span><i data-chiffre="${c}" style="transform:translateY(${-1.15 * Number(anciens[k++])}em)">${[..."0123456789"].map((d) => `<em>${d}</em>`).join("")}</i></span>`
        : `<span>${c === " " ? "\u00a0" : c}</span>`,
    )
    .join("")}</span>`;
  void el.offsetWidth;
  el.querySelectorAll<HTMLElement>("i[data-chiffre]").forEach((i) => {
    i.style.transform = `translateY(${-1.15 * Number(i.dataset.chiffre)}em)`;
  });
}

/* ─── la voiture : trente-six vues autour d'elle, qu'on fait tourner ───
   Les vues sont posées d'avance les unes sur les autres et l'on ne fait que
   les montrer : changer l'adresse d'une seule image repasserait par le
   décodage à chaque pas. Elles ne se chargent que si l'écran du loueur est
   composé, par paquets de six. */
const VUES = 36;
const UN_TOUR = 520;
/** où se trouve chaque marque sur l'image, vue par vue : [vue, x %, y %] */
const MARQUES: [number, number, number][][] = [
  [[27, 22, 43], [29, 29, 43], [31, 40, 43], [33, 51, 45], [35, 66, 41]],
  [[2, 36, 43], [4, 43, 45], [6, 45, 47], [8, 53, 47], [10, 57, 45], [12, 64, 44], [14, 65, 43], [16, 69, 43]],
  [[12, 18, 54], [14, 33, 54], [15, 41, 54], [16, 50, 54], [18, 69, 54], [20, 82, 54]],
];
/** le contrôle : de l'aile avant gauche à la portière droite, puis au pare-chocs arrière */
const PASSAGE: [number, number][] = [[31, 500], [44, 1500], [44, 450], [51, 900]];

function voiture(boite: HTMLElement, calme: boolean, signal: AbortSignal, touche: () => void) {
  const scene = boite.querySelector(".vues") as HTMLElement;
  const reperes = [...boite.querySelectorAll<HTMLElement>("[data-pin]")];
  const vues: (HTMLImageElement | null)[] = Array.from({ length: VUES }, () => null);
  const tourne = (v: number) => ((v % VUES) + VUES) % VUES;
  let position = calme ? 15 : 31;
  let montree = -1;
  let vus = calme ? 3 : 0;
  let image = 0;
  let tenu = false;
  const peint = () => {
    const vise = tourne(Math.round(position));
    let n = -1;
    for (let d = 0; d <= VUES / 2 && n < 0; d++) n = vues[tourne(vise - d)] ? tourne(vise - d) : vues[tourne(vise + d)] ? tourne(vise + d) : -1;
    if (n < 0) return;
    if (n !== montree) {
      vues[montree]?.style.setProperty("visibility", "hidden");
      vues[n]?.style.removeProperty("visibility");
      montree = n;
    }
    MARQUES.forEach((cles, k) => {
      const c = cles.findIndex((x, i) => i < cles.length - 1 && n >= x[0] && n <= cles[i + 1][0]);
      reperes[k].classList.toggle("la", c >= 0 && k < vus);
      if (c < 0) return;
      const [d, e] = [cles[c], cles[c + 1]];
      const part = (n - d[0]) / (e[0] - d[0]);
      reperes[k].style.left = `${d[1] + (e[1] - d[1]) * part}%`;
      reperes[k].style.top = `${d[2] + (e[2] - d[2]) * part}%`;
    });
  };
  const charge = async () => {
    const ordre = [...Array(VUES).keys()].map((k) => tourne((calme ? 15 : 31) + k));
    for (let k = 0; k < VUES; k += 6) {
      await Promise.all(
        ordre.slice(k, k + 6).map(async (n) => {
          const im = new Image(800, 353);
          im.alt = "";
          im.draggable = false;
          im.style.visibility = "hidden";
          im.src = `/studio/yaris/${String(n).padStart(2, "0")}.webp`;
          try {
            await im.decode();
          } catch {
            return;
          }
          if (signal.aborted || !scene.isConnected) return;
          scene.prepend(im);
          vues[n] = im;
          if (montree < 0 || !boite.dataset.parti) peint();
        }),
      );
      if (signal.aborted || !scene.isConnected) return;
    }
  };
  const chargee = charge();
  /* au doigt ou à la souris, avec l'élan du geste */
  scene.addEventListener(
    "pointerdown",
    (e) => {
      tenu = true;
      vus = 3;
      touche();
      cancelAnimationFrame(image);
      scene.setPointerCapture(e.pointerId);
      boite.classList.add("tenue");
      let x = e.clientX;
      let quand = e.timeStamp;
      let elan = 0;
      const geste = new AbortController();
      const bouge = (m: PointerEvent) => {
        const d = ((m.clientX - x) * VUES) / UN_TOUR;
        elan = d / Math.max(1, m.timeStamp - quand);
        x = m.clientX;
        quand = m.timeStamp;
        position -= d;
        peint();
      };
      const lache = (m: PointerEvent) => {
        geste.abort();
        boite.classList.remove("tenue");
        if (calme || m.timeStamp - quand > 80) return;
        elan = Math.max(-0.07, Math.min(0.07, elan));
        let avant = performance.now();
        const glisse = (n: number) => {
          const dt = Math.min(40, n - avant);
          avant = n;
          position -= elan * dt;
          elan *= 0.995 ** dt;
          peint();
          if (Math.abs(elan) > 0.0012 && scene.isConnected && !signal.aborted) image = requestAnimationFrame(glisse);
        };
        image = requestAnimationFrame(glisse);
      };
      scene.addEventListener("pointermove", bouge, { signal: geste.signal });
      scene.addEventListener("pointerup", lache, { signal: geste.signal });
      scene.addEventListener("pointercancel", lache, { signal: geste.signal });
    },
    { signal },
  );
  /** le contrôle tourne autour de la voiture et pose les trois repères */
  return async () => {
    if (calme) return;
    await Promise.race([chargee, new Promise((r) => setTimeout(r, 2500))]);
    if (tenu || signal.aborted || !scene.isConnected) return;
    boite.dataset.parti = "1";
    let etape = 0;
    let debut = performance.now();
    let depart = position;
    vus = 1;
    const avance = (n: number) => {
      if (tenu || signal.aborted || !scene.isConnected) return;
      const [but, duree] = PASSAGE[etape];
      const p = Math.min(1, Math.max(0, (n - debut) / duree));
      position = depart + (but - depart) * (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
      peint();
      if (p === 1) {
        etape++;
        depart = position;
        debut = n;
        if (etape === 2) vus = 2;
        if (etape === PASSAGE.length) {
          vus = 3;
          peint();
          return;
        }
      }
      image = requestAnimationFrame(avance);
    };
    image = requestAnimationFrame(avance);
  };
}

export function monte(racine: HTMLElement): () => void {
  const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const fin = new AbortController();
  const ecoute = { signal: fin.signal };
  const observateurs: IntersectionObserver[] = [];
  const minuteries = new Set<number>();
  let vif = true;

  const el = <E extends Element = HTMLElement>(nom: string) => racine.querySelector<E>(`[data-kr="${nom}"]`) as E;
  const vitesse = () => (calme ? 60 : Number(racine.dataset.vitesse) || 1);
  const plusTard = (f: () => void, ms: number) => {
    const m = window.setTimeout(() => {
      minuteries.delete(m);
      f();
    }, ms);
    minuteries.add(m);
    return m;
  };
  const oublie = (m?: number) => {
    if (m === undefined) return;
    clearTimeout(m);
    clearInterval(m);
    minuteries.delete(m);
  };
  const repete = (f: () => void, ms: number) => {
    const m = window.setInterval(f, ms);
    minuteries.add(m);
    return m;
  };
  const attends = (ms: number) => new Promise<void>((r) => plusTard(r, ms / vitesse()));
  /** prévient quand un élément entre à l'écran ou en sort */
  const voit = (e: Element, f: (vu: boolean) => void, part = 0.35) => {
    const o = new IntersectionObserver((x) => f(x[x.length - 1].isIntersecting), { threshold: part });
    o.observe(e);
    observateurs.push(o);
  };

  /* ═══ le haut de page : la conversation, puis l'écran ═══════════════ */
  const fen = el("fen");
  const fil = el("fil");
  const ecran = el("ecran");
  const demande = el("demande");
  const curseur = el("vous");
  const issue = el("issue");
  const agir = el<HTMLButtonElement>("agir");
  const gain = el("gain");
  const unite = el("unite");
  const titreIssue = el("it");
  const texteIssue = el("ir");
  const devis = el<HTMLFormElement>("devis");

  let tour = 0;
  let joue = true;
  let visible = true;
  let survol = false;
  let actuel = 0;
  let mene = false;
  let compte: number | undefined;
  /** où en est le bouton du bas : prêt, allumé (pour l'exemple), envoyé */
  let etat: "attend" | "pret" | "allume" | "envoye" = "attend";
  let reponses: [string, string][] = [];
  let heuresAn = 0;

  /** une attente qui s'arrête avec la pause, le survol, ou hors de l'écran */
  async function dors(ms: number, t: number) {
    const duree = ms / vitesse();
    let ecoule = 0;
    let avant = performance.now();
    while (ecoule < duree) {
      await new Promise((r) => setTimeout(r, Math.min(50, duree - ecoule)));
      if (t !== tour) throw ARRET;
      const n = performance.now();
      if (joue && visible && !survol && !document.hidden) ecoule += n - avant;
      avant = n;
    }
    if (t !== tour) throw ARRET;
  }
  const descend = () => fil.scrollTo({ top: 1e5, behavior: calme ? "auto" : "smooth" });

  function remplitIssue(M: Metier, pret: boolean) {
    oublie(compte);
    etat = pret ? "pret" : "attend";
    devis.hidden = true;
    issue.classList.remove("ouvert");
    issue.classList.toggle("attend", !pret);
    agir.classList.remove("fait");
    agir.disabled = !pret;
    agir.style.visibility = pret ? "" : "hidden";
    if (!pret) {
      gain.textContent = "";
      gain.dataset.v = "";
      unite.textContent = "";
      pose(titreIssue, "Omega Studio prépare votre écran.");
      pose(texteIssue, "Vous saurez tout de suite si un clic suffit.");
      agir.textContent = "Le construire";
      return;
    }
    if (heuresAn) {
      roule(gain, nb(heuresAn));
      unite.textContent = "heures par an, aujourd'hui";
    } else {
      gain.textContent = "";
      unite.textContent = "Aujourd'hui, personne ne le fait.";
    }
    pose(titreIssue, M.simple ? 'Vous le voulez ? <span class="nw">Un clic suffit.</span>' : "Vous le voulez ? Nous vous répondons sous une heure.");
    pose(texteIssue, M.simple ? `Vous voyez le prix avant de dire oui. ${M.simple}` : (M.devis ?? ""));
    agir.textContent = M.simple ? "Le construire" : "Demander un devis";
  }

  /** Omega Studio pose une question ; sans réponse du visiteur, « Vous » répond. */
  async function question(M: Metier, rang: 0 | 1, t: number): Promise<number> {
    const [texte, choix, defaut] = M.q[rang];
    const bulle = ajoute(fil, `<div class="ia">${htmlSigne()}<div class="pense"><i></i><i></i><i></i></div></div>`);
    descend();
    await dors(650, t);
    if (bulle.lastElementChild) bulle.lastElementChild.outerHTML = `<p>${esp(texte)}</p>`;
    const c = ajoute(fil, `<div class="choix">${choix.map((x, i) => `<button type="button" data-k="${i}">${x[0]}</button>`).join("")}</div>`);
    descend();
    c.onpointerenter = (e) => {
      survol = e.pointerType === "mouse";
    };
    c.onpointerleave = () => {
      survol = false;
    };
    const pris = await new Promise<number>((ok, non) => {
      c.onclick = (e) => {
        const b = (e.target as Element).closest("button");
        if (!b) return;
        mene = true;
        survol = false;
        ok(Number(b.dataset.k));
      };
      (async () => {
        await dors(900, t);
        const f = fen.getBoundingClientRect();
        const r = c.children[defaut].getBoundingClientRect();
        curseur.classList.add("la");
        curseur.style.transform = `translate(${r.left - f.left + r.width * 0.6}px,${r.top - f.top + r.height * 0.5}px)`;
        await dors(820, t);
        curseur.classList.add("clic");
        ok(defaut);
      })().catch(non);
    });
    if (t !== tour) throw ARRET;
    survol = false;
    c.children[pris].classList.add("pris");
    await dors(280, t);
    curseur.classList.remove("la", "clic");
    c.remove();
    ajoute(fil, `<p class="moi">${choix[pris][0]}</p>`);
    descend();
    reponses.push([texte, choix[pris][0]]);
    return pris;
  }

  async function joueMetier(i: number) {
    const t = ++tour;
    const M = METIERS[i];
    actuel = i;
    survol = false;
    reponses = [];
    vaRegle(i);
    curseur.classList.remove("la", "clic");
    fil.innerHTML = "";
    ecran.innerHTML = VIDE;
    remplitIssue(M, false);
    try {
      const p = demande.querySelector("p") as HTMLElement;
      const s = esp(M.dit);
      demande.classList.remove("part");
      p.setAttribute("aria-label", s);
      if (!calme) {
        for (let n = 0; n <= s.length; n += 2) {
          p.innerHTML = `<span>${s.slice(0, n)}</span>`;
          await dors(34, t);
        }
      }
      p.textContent = s;
      await dors(260, t);
      demande.classList.add("part");
      await dors(420, t);
      const a = await question(M, 0, t);
      const b = await question(M, 1, t);
      heuresAn = (M.q[0][1][a][1] * M.q[0][4]) / 60;
      pose(ecran, M.ecran(M.q[1][1][b][1]));
      const boite = ecran.querySelector<HTMLElement>("[data-tour]");
      const controle = boite && voiture(boite, calme, fin.signal, () => (mene = true));
      const liste = ajoute(fil, '<ol class="etapes"></ol>');
      for (let k = 0; k < 4; k++) {
        const [titre, detail] = M.et[k];
        const li = ajoute(
          liste,
          `<li class="court"><span class="pic">${PICTOS[k]}</span><div><b>${titre}</b><small>${detail}</small></div><span class="tourne"></span></li>`,
        );
        descend();
        await dors([850, 1150, 1000, 1250][k], t);
        li.classList.remove("court");
        if (li.lastElementChild) li.lastElementChild.outerHTML = COCHE;
        ecran.querySelector(`[data-z="${k + 1}"]`)?.classList.add("vu");
        if (k === 1) controle?.();
        if (k === 2) {
          await dors(500, t);
          ecran.querySelectorAll<HTMLElement>("[data-b]").forEach((e) => roule(e, esp(e.dataset.b ?? "")));
          ecran.querySelectorAll(".tard").forEach((e) => e.classList.add("fait"));
        } else await dors(260, t);
      }
      await dors(500, t);
      remplitIssue(M, true);
      racine.dataset.joues = String(Number(racine.dataset.joues ?? 0) + 1);
      if (!mene && !calme) {
        await dors(7000, t);
        joueMetier((i + 1) % METIERS.length);
      }
    } catch (e) {
      if (e !== ARRET) throw e;
    }
  }

  /* ─── la suite : accepter d'un clic, ou demander un devis ──────────────────── */
  const champ = (nom: string) => devis.elements.namedItem(nom) as HTMLInputElement;
  let demandeTouchee = false;
  champ("demande").addEventListener("input", () => (demandeTouchee = true), ecoute);

  function ouvreDevis() {
    if (!demandeTouchee) champ("demande").value = METIERS[actuel].dit;
    devis.hidden = false;
    issue.classList.add("ouvert");
    pose(el("mention"), MENTION);
    pose(titreIssue, "Dites-nous à qui répondre.");
    pose(texteIssue, "Votre écran et vos réponses partent avec la demande.");
    /* au doigt, pas de clavier qui s'ouvre tout seul */
    if (matchMedia("(pointer:fine)").matches) champ("prenom").focus({ preventScroll: true });
    const r = devis.getBoundingClientRect();
    if (r.bottom > innerHeight) devis.scrollIntoView({ block: r.height > innerHeight - 90 ? "start" : "end", behavior: calme ? "auto" : "smooth" });
  }

  agir.addEventListener(
    "click",
    () => {
      if (etat === "attend" || etat === "envoye") return;
      const M = METIERS[actuel];
      mene = true;
      tour++;
      if (M.simple && etat === "pret") {
        /* un visiteur n'a pas encore Omega : on lui dit ce qui se passerait
           chez lui, sans laisser croire que quelque chose démarre */
        etat = "allume";
        pose(titreIssue, "Dans votre Omega, le prix s'affiche ici.");
        pose(texteIssue, "Vous acceptez d'un clic, il le construit, et c'est ajouté à votre facture du mois.");
        agir.textContent = "Je le veux chez moi";
        return;
      }
      ouvreDevis();
    },
    ecoute,
  );
  el("annuler").addEventListener("click", () => remplitIssue(METIERS[actuel], true), ecoute);

  /** le message reçu par l'équipe : les mots du visiteur, puis ce qu'il a regardé.
      Depuis la page anglaise, nos lignes restent en français et la dernière dit d'où il vient. */
  function message(): string {
    const M = METIERS[actuel];
    const mots = champ("demande").value.trim();
    return [
      mots === M.dit ? "Le visiteur a envoyé l'exemple de la page tel quel." : mots,
      "",
      `Exemple regardé : ${M.nom}. « ${M.dit} »`,
      ...reponses.map(([q, r]) => `${q} ${r}`),
      heuresAn ? `Temps passé aujourd'hui : ${Math.round(heuresAn)} heures par an.` : "Aujourd'hui, personne ne le fait.",
      M.simple ? "Annoncé sur la page : petite demande, le prix affiché par Omega Studio, accepté d'un clic et ajouté à la facture du mois." : `Annoncé sur la page : un devis sous une heure. ${M.devis ?? ""}`,
      // en:ajouter "Page anglaise (omegaai.fr/en/studio) : répondre en anglais.",
    ].join("\n");
  }

  devis.addEventListener(
    "submit",
    async (e) => {
      e.preventDefault();
      const mention = el("mention");
      const manque = ["demande", "prenom", "nom", "email"].find((n) => {
        const v = champ(n).value.trim();
        return n === "email" ? !EMAIL.test(v) : n === "demande" ? v.length < 10 : !v;
      });
      for (const n of ["demande", "prenom", "nom", "email"]) champ(n).removeAttribute("aria-invalid");
      if (manque) {
        champ(manque).setAttribute("aria-invalid", "true");
        champ(manque).focus();
        pose(mention, { demande: "Dites-nous en une phrase ce qui vous manque.", prenom: "Il manque votre prénom.", nom: "Il manque votre nom.", email: "Cette adresse e-mail n'est pas complète." }[manque] ?? "");
        return;
      }
      const envoyer = el<HTMLButtonElement>("envoyer");
      envoyer.disabled = true;
      envoyer.textContent = "Envoi…";
      const corps: Record<string, string> = { sujet: "studio", message: message() };
      for (const n of ["prenom", "nom", "email", "telephone", "entreprise", "x7"]) corps[n] = champ(n).value.trim();
      let parti = false;
      try {
        const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) });
        parti = r.ok;
      } catch {
        parti = false;
      }
      if (!vif) return;
      envoyer.disabled = false;
      envoyer.textContent = "Envoyer la demande";
      if (!parti) {
        mention.textContent = `${ECHEC} Écrivez-nous à `;
        const a = document.createElement("a");
        a.href = `mailto:${COURRIEL}?subject=${encodeURIComponent(`${OBJET} ${METIERS[actuel].nom}`)}`;
        a.textContent = COURRIEL;
        mention.append(a, ", nous prenons la suite.");
        return;
      }
      envoyee(corps.email);
    },
    ecoute,
  );

  function envoyee(email: string) {
    const maintenant = new Date();
    const { fin: limite, ouvert } = reponseAvant(maintenant);
    etat = "envoye";
    devis.hidden = true;
    issue.classList.remove("ouvert");
    agir.disabled = true;
    agir.classList.add("fait");
    pose(titreIssue, "Demande envoyée, avec votre écran et vos réponses.");
    texteIssue.textContent = esp(`Notre réponse arrive à ${email}, ${direEcheance(limite, maintenant)}.`);
    issue.scrollIntoView({ block: "nearest" });
    if (!ouvert) {
      agir.innerHTML = `${COCHE}Envoyée`;
      return;
    }
    agir.innerHTML = '<span class="reste"></span>';
    const reste = agir.firstElementChild as HTMLElement;
    const tic = () => {
      const s = Math.max(0, Math.ceil((limite.getTime() - Date.now()) / 1000) - 1);
      roule(reste, `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`);
    };
    tic();
    compte = repete(tic, 1000);
  }

  /* ─── pause, rejouer ──────────────────────────────────────────────── */
  const pause = el("pause");
  const majPause = () => {
    pause.innerHTML = joue ? PAUSE : LECTURE;
    pause.setAttribute("aria-label", joue ? NOM_PAUSE : NOM_REPRISE);
    fen.querySelector(".deux")?.classList.toggle("fige", !joue);
  };
  const lance = (i: number) => {
    joue = true;
    majPause();
    joueMetier(i);
  };
  pause.addEventListener(
    "click",
    () => {
      joue = !joue;
      majPause();
    },
    ecoute,
  );
  el("rejouer").addEventListener("click", () => lance(actuel), ecoute);
  voit(el("scene"), (vu) => (visible = vu), 0.03);

  /* ═══ la règle des métiers ═══════════════════════════════════════════ */
  const regle = el("regle");
  const piste = el("piste");
  const nb8 = METIERS.length;
  let pos = nb8;
  let recale: number | undefined;
  const pas = () => (piste.firstElementChild as HTMLElement).offsetWidth;
  const place = (p = pos) => {
    piste.style.transform = `translateX(${-(p + 0.5) * pas()}px)`;
  };
  /* trois copies de la liste : on va au plus près, puis on revient au milieu */
  function vaRegle(i: number) {
    pos = [i, i + nb8, i + 2 * nb8].sort((a, b) => Math.abs(a - pos) - Math.abs(b - pos))[0];
    piste.classList.remove("sec");
    place();
    piste.querySelectorAll("button").forEach((b) => {
      const oui = Number(b.dataset.i) === i;
      b.classList.toggle("la", oui);
      if (b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", String(oui));
    });
    oublie(recale);
    recale = plusTard(() => {
      piste.classList.add("sec");
      pos = i + nb8;
      place();
    }, 760);
  }
  {
    let x0: number | null = null;
    let bouge = 0;
    regle.addEventListener(
      "pointerdown",
      (e) => {
        x0 = e.clientX;
        bouge = 0;
      },
      ecoute,
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        if (x0 === null) return;
        bouge = e.clientX - x0;
        if (Math.abs(bouge) <= 5) return;
        oublie(recale);
        regle.classList.add("tire");
        piste.classList.add("sec");
        place(pos - bouge / pas());
      },
      ecoute,
    );
    window.addEventListener(
      "pointerup",
      () => {
        if (x0 === null) return;
        x0 = null;
        regle.classList.remove("tire");
        if (Math.abs(bouge) <= 5) return;
        const p = Math.round(pos - bouge / pas());
        mene = true;
        lance(((p % nb8) + nb8) % nb8);
      },
      ecoute,
    );
    window.addEventListener(
      "pointercancel",
      () => {
        if (x0 === null) return;
        x0 = null;
        regle.classList.remove("tire");
        vaRegle(actuel);
      },
      ecoute,
    );
    regle.addEventListener(
      "click",
      (e) => {
        const b = (e.target as Element).closest("button");
        if (!b || Math.abs(bouge) > 5) return;
        mene = true;
        lance(Number(b.dataset.i));
      },
      ecoute,
    );
    window.addEventListener(
      "resize",
      () => {
        piste.classList.add("sec");
        place();
      },
      ecoute,
    );
  }

  /* ═══ de A à Z : les cartes s'empilent ═══════════════════════════════ */
  const cartes = [...racine.querySelectorAll<HTMLElement>(".pile > .etape")];
  cartes.forEach((c) =>
    voit(
      c,
      (vu) => {
        if (!vu || c.classList.contains("vue")) return;
        c.classList.add("vue");
        c.querySelectorAll<HTMLElement>("strong[data-n]").forEach((e) => {
          if (!calme) e.textContent = "0";
          roule(e, nb(Number(e.dataset.n)));
        });
      },
      0.3,
    ),
  );
  if (!calme) {
    let prevu = 0;
    const empile = () => {
      prevu = 0;
      if (!vif) return;
      for (let i = 0; i < cartes.length - 1; i++) {
        const a = cartes[i].getBoundingClientRect();
        const b = cartes[i + 1].getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (a.bottom - b.top) / a.height));
        cartes[i].style.transform = p ? `scale(${1 - p * 0.05})` : "";
      }
    };
    window.addEventListener("scroll", () => (prevu ||= requestAnimationFrame(empile)), { passive: true, signal: fin.signal });
  }
  (async () => {
    const e = el("idee");
    let vu = false;
    voit(e, (x) => (vu = x), 0.5);
    if (calme) return;
    for (let k = 0; vif; k = (k + 1) % PARCOURS.idees.length) {
      const s = esp(PARCOURS.idees[k]);
      for (let n = 1; n <= s.length; n++) {
        while (!vu || document.hidden) await attends(300);
        e.textContent = s.slice(0, n);
        await attends(42);
      }
      await attends(2200);
      for (let n = s.length; n >= 0; n -= 2) {
        e.textContent = s.slice(0, n);
        await attends(18);
      }
      await attends(250);
    }
  })();

  /* ═══ votre temps : trois curseurs, un compteur ══════════════════════ */
  {
    const traits = [...racine.querySelectorAll<HTMLElement>(".tirer")];
    const rangs = CURSEURS.map((c) => c.depart);
    let demo = !calme;
    const calcule = () => {
      traits.forEach((e, k) => {
        const c = CURSEURS[k];
        const v = c.valeurs[rangs[k]];
        const dit = esp(c.dit(v));
        (e.querySelector("output") as HTMLElement).textContent = dit;
        e.style.setProperty("--p", `${(rangs[k] / (c.valeurs.length - 1)) * 100}%`);
        e.setAttribute("aria-valuenow", String(v));
        e.setAttribute("aria-valuetext", dit);
      });
      const heures = (CURSEURS.reduce((a, c, k) => a * c.valeurs[rangs[k]], 1) * SEMAINES) / 60;
      roule(el("heures"), nb(heures));
      // en:retirer-debut
      const semaines = (heures / 35).toFixed(1).replace(".", ",").replace(",0", "");
      el("semaines").textContent = esp(
        `par an, soit ${semaines} semaine${heures / 35 >= 2 ? "s" : ""} de travail. Omega Studio prépare, il vous reste à relire. Compté sur ${SEMAINES} semaines.`,
      );
      // en:retirer-fin
      // en:ajouter const semaines = (heures / 35).toFixed(1).replace(".0", "");
      // en:ajouter el("semaines").textContent = `a year, or ${semaines} ${semaines === "1" ? "week" : "weeks"} of work. Omega Studio prepares, you only have to review. Based on ${SEMAINES} weeks.`;
    };
    traits.forEach((e, k) => {
      const max = CURSEURS[k].valeurs.length - 1;
      const regleDe = e.querySelector("u") as HTMLElement;
      let tenu = false;
      const va = (i: number) => {
        const j = Math.max(0, Math.min(max, i));
        if (j === rangs[k]) return;
        rangs[k] = j;
        calcule();
      };
      const auDoigt = (x: number) => {
        const r = regleDe.getBoundingClientRect();
        va(Math.round(((x - r.left) / r.width) * max));
      };
      const lache = () => {
        tenu = false;
        e.classList.remove("tenu");
      };
      e.addEventListener(
        "pointerdown",
        (x) => {
          tenu = true;
          demo = false;
          e.classList.add("tenu");
          e.setPointerCapture(x.pointerId);
          auDoigt(x.clientX);
        },
        ecoute,
      );
      e.addEventListener("pointermove", (x) => tenu && auDoigt(x.clientX), ecoute);
      e.addEventListener("pointerup", lache, ecoute);
      e.addEventListener("pointercancel", lache, ecoute);
      e.addEventListener(
        "keydown",
        (x) => {
          const sens = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[x.key];
          if (!sens) return;
          x.preventDefault();
          demo = false;
          va(rangs[k] + sens);
        },
        ecoute,
      );
    });
    calcule();
    /* à la première arrivée, le trait bouge tout seul : on voit qu'il se tire */
    let montre = false;
    voit(
      el("calcul"),
      async (vu) => {
        if (!vu || !demo || montre) return;
        montre = true;
        for (const i of [6, 8, 10, 9, 7, 5]) {
          await attends(260);
          if (!demo || !vif) return;
          rangs[0] = i;
          calcule();
        }
        demo = false;
      },
      0.5,
    );
  }

  /* ═══ l'essai : trois mois rejoués ═══════════════════════════════════ */
  const nouvelles = el("nouvelles");
  {
    const jours = el("jours");
    const cases = [...jours.children] as HTMLElement[];
    const etatJour = (d: number) => (JOURS_DOUTE.includes(d) ? "doute" : marques(d) ? "neuve" : "lu");
    cases.forEach((c) => (c.className = ""));
    let parti = false;
    voit(
      jours,
      async (vu) => {
        if (!vu || parti) return;
        parti = true;
        if (calme) {
          cases.forEach((c, d) => (c.className = etatJour(d)));
          roule(el("rejoues"), nb(JOURS * PAR_JOUR));
          roule(nouvelles, NOUVELLES);
          roule(el("doutes"), JOURS_DOUTE.length);
          return;
        }
        let vues = 0;
        for (let d = 0; d < JOURS && vif; d++) {
          cases[d].className = `la ${etatJour(d)}`;
          if (d) cases[d - 1].classList.remove("la");
          vues += marques(d);
          if (d % 6 === 5 || d === JOURS - 1) {
            roule(el("rejoues"), nb((d + 1) * PAR_JOUR));
            roule(nouvelles, vues);
          }
          if (JOURS_DOUTE.includes(d)) roule(el("doutes"), JOURS_DOUTE.indexOf(d) + 1);
          await attends(48);
        }
        cases[JOURS - 1].classList.remove("la");
      },
      0.4,
    );
  }

  /* ─── les trois doutes, à faire glisser ───────────────────────────── */
  {
    const tas = el("tas");
    const trie = el("trie");
    let rang = 0;
    const part = (neuf: boolean) => {
      const c = tas.querySelector<HTMLElement>(".doute1");
      if (!c || c.dataset.part) return;
      c.dataset.part = "1";
      c.style.transform = `translateX(${neuf ? 130 : -130}%) rotate(${neuf ? 16 : -16}deg)`;
      c.style.opacity = "0";
      tas.querySelectorAll<HTMLElement>(".doute1").forEach((x, i) => i && x.style.setProperty("--k", String(i - 1)));
      if (neuf) roule(nouvelles, Number(nouvelles.dataset.v || NOUVELLES) + 1);
      plusTard(
        () => {
          rang++;
          dessine();
        },
        calme ? 0 : 380,
      );
    };
    const dessine = () => {
      const fini = rang >= DOUTES.length;
      tas.innerHTML =
        (fini
          ? '<div class="appris"><b>Compris. Sous trois centimètres, je vous demanderai toujours.</b><button type="button">Recommencer</button></div>'
          : "") +
        DOUTES.map((d, i) =>
          i < rang
            ? ""
            : `<article class="doute1" style="--k:${i - rang};z-index:${DOUTES.length - i}"><svg viewBox="${d[3]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="/studio/yaris/${d[2]}.webp" width="800" height="353"/><circle cx="${d[4]}" cy="${d[5]}" r="${d[6]}"/></svg><div><b>${d[0]}</b><p>${d[1]}</p></div></article>`,
        ).join("");
      typo(tas);
      trie.style.visibility = fini ? "hidden" : "";
      const encore = tas.querySelector("button");
      if (encore)
        encore.onclick = () => {
          rang = 0;
          roule(nouvelles, NOUVELLES);
          dessine();
        };
      const c = tas.querySelector<HTMLElement>(".doute1");
      if (!c) return;
      let x0: number | null = null;
      let dx = 0;
      c.onpointerdown = (e) => {
        x0 = e.clientX;
        dx = 0;
        c.classList.add("tenu");
        c.setPointerCapture(e.pointerId);
      };
      c.onpointermove = (e) => {
        if (x0 === null) return;
        dx = e.clientX - x0;
        c.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
      };
      c.onpointerup = c.onpointercancel = () => {
        if (x0 === null) return;
        x0 = null;
        c.classList.remove("tenu");
        if (Math.abs(dx) > 90) part(dx > 0);
        else c.style.transform = "";
      };
    };
    dessine();
    el("rien").addEventListener("click", () => part(false), ecoute);
    el("neuf").addEventListener("click", () => part(true), ecoute);
  }

  /* ═══ la vérification : chaque ligne joue ce qu'elle raconte ═════════ */
  {
    const flux = el("flux");
    const etapes = [...el("qui").children];
    flux.innerHTML = "";
    let k = 0;
    let bat: number | undefined;
    const quand = ["il y a un instant", "plus tôt", "plus tôt"];
    const ajouteLigne = () => {
      const [titre, detail, dessin] = FLUX[k];
      const a = document.createElement("article");
      a.innerHTML = `<h4>${titre}<span>à l'instant</span></h4><p>${detail}</p>${dessin}`;
      typo(a);
      flux.querySelectorAll("h4 span").forEach((s, i) => (s.textContent = quand[i] ?? "plus tôt"));
      flux.prepend(a);
      if (!calme) a.animate([{ marginBottom: `${-a.offsetHeight}px` }, { marginBottom: "11px" }], { duration: 550, easing: "cubic-bezier(.22,1,.36,1)" });
      while (flux.children.length > 4) flux.lastElementChild?.remove();
      etapes.forEach((x, i) => x.classList.toggle("la", calme || i === k));
      k = (k + 1) % FLUX.length;
    };
    if (calme) {
      for (let i = FLUX.length - 1; i >= 0; i--) {
        k = i;
        ajouteLigne();
      }
    } else {
      voit(
        flux,
        (vu) => {
          oublie(bat);
          if (!vu) return;
          /* les quatre premières arrivent vite, le cadre ne reste pas vide */
          const suite = () => {
            if (!document.hidden) ajouteLigne();
            bat = plusTard(suite, flux.children.length < FLUX.length ? 1300 : 3300);
          };
          suite();
        },
        0.3,
      );
    }
  }

  /* ═══ la roue des métiers ════════════════════════════════════════════ */
  {
    const roue = el("roue");
    const ul = roue.querySelector("ul") as HTMLElement;
    const lignes = [...ul.children] as HTMLElement[];
    const phrase = el("phrase");
    const n = ROUE.length;
    const cran = 360 / n;
    /* au téléphone, la roue est plus petite (studio.css) */
    const RAYON = matchMedia("(max-width: 767px)").matches ? 82 : 131;
    let p = 0;
    let auto = !calme;
    let bat: number | undefined;
    /* de combien de crans la ligne i est loin du milieu, au plus court */
    const loin = (i: number) => ((((i - p) % n) + n * 1.5) % n) - n / 2;
    ul.style.transform = `translateZ(${-RAYON}px)`;
    const tourne = () =>
      lignes.forEach((li, i) => {
        const d = loin(i);
        const pres = Math.abs(d) < 3.4;
        li.style.transform = `rotateX(${(p - i) * cran}deg) translateZ(${RAYON}px)`;
        li.style.opacity = String(Math.max(0, Math.cos((d * cran * Math.PI) / 180)));
        li.style.pointerEvents = pres ? "" : "none";
        li.classList.toggle("la", Math.abs(d) < 0.5);
        (li.firstElementChild as HTMLButtonElement).tabIndex = pres ? 0 : -1;
      });
    const dit = () => {
      const [, quoi, pourquoi] = ROUE[((Math.round(p) % n) + n) % n];
      const mots = esp(`« ${quoi} »`)
        .split(" ")
        .map((m, k) => `<span aria-hidden="true" style="--k:${k}">${m} </span>`)
        .join("");
      phrase.innerHTML =
        `<blockquote aria-label="${quoi}">${mots}</blockquote><div>` +
        (pourquoi
          ? '<svg viewBox="0 0 26 26" fill="none" stroke="#202322" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="13" cy="13" r="10.500"/><path d="M13 7v6l4 3"/></svg>'
          : '<svg viewBox="0 0 26 26" fill="none" stroke="#202322" stroke-width="2" aria-hidden="true"><rect x="1.500" y="6" width="23" height="14" rx="7"/><circle cx="17.500" cy="13" r="3.500" fill="#202322"/></svg>') +
        `<p><b>${pourquoi ? "Un devis sous une heure" : "Un clic suffit"}</b><small>${pourquoi || "Vous voyez le prix avant de dire oui. Tout est déjà dans Omega."}</small></p></div>`;
      typo(phrase);
    };
    const va = (q: number) => {
      p = q;
      tourne();
      dit();
    };
    va(0);
    const arrete = () => {
      auto = false;
      oublie(bat);
    };
    voit(
      roue,
      (vu) => {
        oublie(bat);
        if (vu && auto) bat = repete(() => auto && !document.hidden && va(p + 1), 3900);
      },
      0.4,
    );
    /* à la souris, on tourne la roue ; au doigt, la page défile et on touche */
    let y0: number | null = null;
    let p0 = 0;
    let bouge = 0;
    roue.addEventListener(
      "pointerdown",
      (e) => {
        bouge = 0;
        if (e.pointerType !== "mouse") return;
        y0 = e.clientY;
        p0 = p;
      },
      ecoute,
    );
    window.addEventListener(
      "pointermove",
      (e) => {
        if (y0 === null) return;
        bouge = e.clientY - y0;
        if (Math.abs(bouge) <= 5) return;
        arrete();
        p = p0 - bouge / 50;
        tourne();
      },
      ecoute,
    );
    window.addEventListener(
      "pointerup",
      () => {
        if (y0 === null) return;
        y0 = null;
        if (Math.abs(bouge) > 5) va(Math.round(p));
      },
      ecoute,
    );
    roue.addEventListener(
      "click",
      (e) => {
        const b = (e.target as Element).closest("button");
        if (!b || Math.abs(bouge) > 5) return;
        arrete();
        va(Math.round(p + loin(Number(b.dataset.i))));
      },
      ecoute,
    );
  }

  /* ═══ en route ═══════════════════════════════════════════════════════ */
  majPause();
  piste.classList.add("sec");
  place();
  joueMetier(0);

  return () => {
    vif = false;
    tour++;
    fin.abort();
    observateurs.forEach((o) => o.disconnect());
    minuteries.forEach((m) => {
      clearTimeout(m);
      clearInterval(m);
    });
    minuteries.clear();
  };
}
