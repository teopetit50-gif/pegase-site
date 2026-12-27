import { ARRETS_1, ARRETS_3, ARRET_PANNE, DEPOT, PANNE, T1, T1_REPRIS, T3, T3_REPRIS, TRAVERSEE } from "./cartes";

/* ══════════════════════════════════════════════════════════════════════
   /studio — les métiers (26/12/2026)

   Pour chaque métier : la demande telle que le client la dirait, les deux
   questions d'Omega Studio, ses quatre étapes, et l'écran qu'il dessine.

   Teo, 26/12 : « des exemples plus poussés, parce que là c'est des exemples
   trop faciles, que nous on aura déjà dans le logiciel », puis « prends plein
   de métiers ». Une demande que les modules d'Omega font déjà (relancer un
   devis, un tableau du lundi) n'a donc pas sa place ici.

   Tout est inventé : noms, montants, dates. Aucun client réel.

   La suite de chaque demande (Teo, 26/12) : `simple` = Omega Studio
   affiche son prix, le client accepte d'un clic et c'est ajouté à sa facture
   du mois ; `devis` = il envoie une demande et nous répondons sous une heure.
   Même le petit se paie, rien n'est construit avant l'accord. Jamais de montant à payer dans la page.
   ══════════════════════════════════════════════════════════════════════ */

export type Metier = {
  nom: string;
  /** la demande, avec ses mots */
  dit: string;
  /** 1. le temps passé (choix en minutes, choix par défaut, fréquence, fois par an) ; 2. la règle à suivre */
  q: [
    [string, [string, number][], number, string, number],
    [string, [string, string][], number],
  ];
  /** les quatre étapes : lire, composer, chercher la solution, contrôler */
  et: [string, string][];
  simple?: string;
  devis?: string;
  /** l'écran dessiné, en quatre zones (data-z) découvertes une par une */
  ecran: (regle: string) => string;
};

const z = (n: number, c: string, h: string) =>`<div class="z ${c}" data-z="${n}">${h}</div>`;
const tete = (t: string, s: string) =>z(1,"zt",`<h3>${t}</h3><p>${s}</p>`);
const rangs = (l: (readonly string[])[]) =>`<ul class="rangs">${l.map((x,i)=>`<li style="--d:${.15+i*.14}"><b>${x[0]}</b><small>${x[1]}</small>${x[2]?`<em>${x[2]}</em>`:""}</li>`).join("")}</ul>`;
const bas = (h: string) =>z(4,"zb",h);

/** un repère posé sur le plan, en pixels du plan nettoyé (1620 × 1166) */
/** les pièces du plan, et leur état : [x, y, largeur, hauteur, état] */
const PIECES: [number, number, number, number, string][] = [[920, 241, 194, 329, "fini"], [633, 602, 266, 302, "fini"], [354, 602, 269, 302, "fini"], [116, 703, 228, 201, "cours"], [116, 487, 228, 207, "cours"], [526, 35, 243, 136, "cours"], [526, 179, 243, 286, ""]];
const repere = (x: number, y: number, n: number, d: number) =>`<i class="pin" style="left:${(x/16.2).toFixed(2)}%;top:${(y/11.66).toFixed(2)}%;--d:${d}">${n}</i>`;

export const METIERS: Metier[] = [
{nom:"Architecte",
 dit:"Pendant la visite, je parle. Mets chaque remarque sur le plan, et envoie à chaque entreprise les siennes.",
 q:[["La dernière fois, remettre vos notes au propre vous a pris combien de temps ?",[["Une heure",60],["Deux heures",120],["Une demi-journée",240]],1,"deux visites par semaine",92],
    ["Les mails partent seuls ?",[["Je les relis d'abord","Rien ne part avant votre relecture."],["Oui, le soir même","Départ le soir même, à 18 h."]],0]],
 et:[["Lit votre plan","7 pièces reconnues"],["Écoute la visite","42 minutes, 6 remarques"],["Range par entreprise","4 entreprises"],["Un second agent cherche l'erreur","Une remarque dans la mauvaise pièce, corrigée"]],
 devis:"Il faut relier la voix à vos plans.",
 ecran:r=>tete("Visite du 18 décembre","Appartement Rivière, deuxième visite")+z(2,"zv",`<div class="dessin plan"><img src="/studio/plan.webp" alt="" width="1300" height="936" decoding="async">${repere(918,92,1,.7)}${repere(1235,98,2,.95)}${repere(662,470,3,1.2)}${repere(778,900,4,1.45)}${repere(398,668,5,1.7)}${repere(1122,420,6,1.95)}</div><div class="voix" aria-hidden="true">${Array.from({length:44},(_,i)=>`<i style="--h:${20+Math.abs(Math.sin(i*1.7)*Math.cos(i*.6))*80|0}%;--i:${i}"></i>`).join("")}</div>`)+z(3,"zl",rangs([["Plomberie","1 et 2. « Le receveur n'est pas de niveau »","Mail prêt"],["Électricité","3 et 4. « La prise est trop basse »","Mail prêt"],["Menuiserie","5. « La porte frotte au sol »","Mail prêt"],["Peinture","6. « Reprendre le mur de l'entrée »","Mail prêt"]]))+bas(`<p><b>6 remarques placées, 4 mails écrits.</b> ${r}</p>`)},

{nom:"Restaurant",
 dit:"Le thon vient d'augmenter. Montre-moi les plats qui passent sous 65 % de marge.",
 q:[["La dernière fois, recalculer votre carte vous a pris combien de temps ?",[["Une heure",60],["Deux heures",120],["Je ne le fais jamais",0]],0,"une fois par semaine",46],
    ["Au prochain prix qui bouge, je vous préviens comment ?",[["Un message le matin","Un message vous prévient au prochain prix qui bouge."],["Dans Omega seulement","Le prochain prix qui bouge s'affiche dans Omega."]],0]],
 et:[["Lit vos factures d'achat","Le thon passe de 18,40 € à 27,60 € le kilo"],["Recalcule chaque plat","6 plats à la carte"],["Cherche le bon prix","2 plats à revoir"],["Un second agent cherche l'erreur","Une portion comptée à 200 g au lieu de 160 g, corrigée"]],
 simple:"Vos factures d'achat et vos recettes sont déjà dans Omega.",
 ecran:r=>tete("Votre carte depuis mardi","La marge de chaque plat, avant et après la hausse du thon")+z(2,"zv",`<div class="marges"><u style="--s:.65"><span>65 %</span></u>${([["Tartare de thon",69,60],["Thon mi-cuit",68,60],["Ceviche de daurade",70,70],["Colombo de poulet",74,74],["Travers de porc",67,67],["Moelleux chocolat",81,81]] as [string, number, number][]).map((x,i)=>`<div><span>${x[0]}</span><p><i class="${x[1]!==x[2]?"tombe":""}" style="--a:${x[1]}%;--b:${x[2]}%;--d:${i*.1}"></i></p><b>${x[2]} %</b></div>`).join("")}</div>`)+z(3,"zl",`<h4>Les deux plats à revoir</h4>${rangs([["Tartare de thon","17,00 € aujourd'hui","19,50 €"],["Thon mi-cuit","22,00 € aujourd'hui","25,00 €"]])}<p class="petit">Prix hors taxes, pour retrouver 65 % de marge.</p>`)+bas(`<p><b>Deux prix à valider, la nouvelle carte est prête à imprimer.</b> ${r}</p>`)},

{nom:"Transporteur",
 dit:"Un camion tombe en panne à 9 h. Refais toutes les tournées et préviens les clients.",
 q:[["La dernière panne vous a coûté combien de temps au téléphone ?",[["Une heure",60],["Trois heures",180],["Toute la journée",480]],1,"une fois par mois",12],
    ["Jusqu'à quelle heure vos clients reçoivent ?",[["17 h","Aucune livraison après 17 h."],["19 h","Aucune livraison après 19 h."]],0]],
 et:[["Repère le camion arrêté","7 livraisons restent à bord"],["Retrace les tournées","4 pour le camion 1, 3 pour le camion 3"],["Écrit aux clients","7 messages, avec la nouvelle heure"],["Un second agent cherche l'erreur","Un client fermé le midi, passé à 13 h 40"]],
 devis:"Il faut recevoir la position de vos camions.",
 ecran:r=>tete("Camion 2 en panne à 9 h 04","Les tournées refaites pour le reste de la journée")+z(2,"zv",`<div class="carte"><div><img src="/studio/jarry.webp" alt="" width="1320" height="1200" decoding="async"><svg viewBox="0 0 440 400" aria-hidden="true"><path class="mort" pathLength="1" d="${PANNE}"/><path class="t1" pathLength="1" d="${T1}"/><path class="t3" pathLength="1" d="${T3}"/><path class="t1 neuf" pathLength="1" d="${T1_REPRIS}"/><path class="t3 neuf" pathLength="1" d="${T3_REPRIS}"/>${ARRETS_1.map((p,i)=>`<circle class="arret c1" style="--d:${1.5+i*.2}" cx="${p[0]}" cy="${p[1]}" r="5.5"/>`).join("")}${ARRETS_3.map((p,i)=>`<circle class="arret c3" style="--d:${1.6+i*.2}" cx="${p[0]}" cy="${p[1]}" r="5.5"/>`).join("")}<rect x="${DEPOT[0]-8}" y="${DEPOT[1]-8}" width="16" height="16" rx="4" fill="#121212" stroke="#fff" stroke-width="2"/><path class="arretee" d="M${ARRET_PANNE[0]-6} ${ARRET_PANNE[1]-6}l12 12m0-12l-12 12"/><circle class="roule1" r="7.5" style="offset-path:path('${T1+T1_REPRIS.replace("M","L")}')"/><circle class="roule3" r="7.5" style="offset-path:path('${T3+T3_REPRIS.replace("M","L")}')"/></svg><span class="fixe" style="left:38.2%;top:28.6%">Dépôt</span><span class="fixe panne" style="left:65.4%;top:76.8%">Camion 2</span></div><small class="source">© OpenStreetMap</small></div>`)+z(3,"zl",rangs([["Garage du Lac","Camion 1","11 h 20"],["Hôtel des Palmes","Camion 1","11 h 50"],["Boulangerie Sainte-Anne","Camion 3","12 h 15"],["Clinique du Port","Camion 1, fermée le midi","13 h 40"]])+`<p class="petit">Et trois autres clients, déjà prévenus.</p>`)+bas(`<p><b>7 livraisons reprises, dernier retour à 16 h 35.</b> ${r}</p>`)},

{nom:"Maçon",
 dit:"Le vendredi, je fais le tour en disant ce qui est fini. Sors-moi la situation à facturer.",
 q:[["La dernière situation de travaux vous a pris combien de temps ?",[["Une heure",60],["Trois heures",180],["Tout le dimanche",420]],1,"une fois par semaine",46],
    ["Qui valide les pourcentages ?",[["Moi","Vous validez chaque pourcentage."],["Le chef de chantier","Le chef de chantier valide chaque pourcentage."]],0]],
 et:[["Écoute votre vocal","2 minutes, sept pièces citées"],["Mesure l'avancement","4 lots comparés au marché"],["Calcule ce qui reste à facturer","120 000 € faits, 96 000 € déjà facturés"],["Un second agent cherche l'erreur","Une cloison comptée deux fois, corrigé"]],
 devis:"Il faut comprendre vos vocaux de chantier.",
 ecran:r=>tete("Résidence Les Lauriers, premier étage","Vendredi 18 décembre, d'après votre vocal")+z(2,"zv",`<div class="dessin plan pieces"><img src="/studio/plan.webp" alt="" width="1300" height="936" decoding="async"><svg viewBox="0 0 1300 936" aria-hidden="true">${PIECES.map((p,i)=>`<rect class="${p[4]}" style="--d:${.8+i*.22}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}"/>`).join("")}</svg></div><ul class="etats"><li class="fini">Fini</li><li class="cours">En cours</li><li>À faire</li></ul>`)+z(3,"zl",`<div class="lots">${([["Gros œuvre",100,"90 000 €"],["Cloisons",60,"24 000 €"],["Menuiseries",20,"6 000 €"],["Enduits",0,"0 €"]] as [string, number, string][]).map((x,i)=>`<div style="--d:${.15+i*.14}"><b>${x[0]}</b><em>${x[2]}</em><p><i style="--b:${x[1]}%"></i></p><small>${x[1]} %</small></div>`).join("")}</div>`)+bas(`<p><b>À facturer ce mois-ci : 24 000 €. La situation est prête.</b> ${r}</p>`)},

{nom:"Hôtel",
 dit:"Range les chambres à faire dans l'ordre des arrivées, et recommence si un vol a du retard.",
 q:[["Préparer cette liste vous prend combien de temps ?",[["Un quart d'heure",15],["45 minutes",45],["Plus d'une heure",75]],1,"chaque matin",365],
    ["Quand l'ordre change, je préviens qui ?",[["La gouvernante","La gouvernante reçoit le nouvel ordre."],["Toute l'équipe","Toute l'équipe reçoit le nouvel ordre."]],0]],
 et:[["Lit les arrivées du jour","9 chambres à préparer"],["Suit les vols","Un vol passe de 14 h 10 à 17 h 40"],["Refait l'ordre des chambres","La 204 passe en dernier"],["Un second agent cherche l'erreur","Un départ tardif oublié, corrigé"]],
 devis:"Il faut relier les horaires des vols.",
 ecran:r=>{const o: Record<number, [number, number]> = {102:[1,1],204:[2,9],301:[3,2],105:[4,3],203:[5,4],306:[6,5],101:[7,6],206:[8,7],304:[9,8]};return tete("Les chambres de ce matin","Dans l'ordre où les clients arrivent")+z(2,"zv",`<div class="chambres">${[3,2,1].map(e=>[1,2,3,4,5,6].map(k=>{const n=e*100+k,x=o[n];return `<div class="${x?"faire":""} ${n===204?"tard":""}" style="--d:${(k+e)*.05}"><small>${n}</small>${x?`<b class="ordre" data-a="${x[0]}" data-b="${x[1]}">${x[0]}</b>`:""}</div>`}).join("")).join("")}</div><p class="petit">En bleu, les chambres à faire. Le chiffre donne l'ordre.</p>`)+z(3,"zl",`<h4>Le vol de la 204</h4><div class="vol"><s>14 h 10</s><b class="heure" data-a="14 h 10" data-b="17 h 40">14 h 10</b></div>${rangs([["Lina","102, 105, 101","3 chambres"],["Paul","301, 203, 206","3 chambres"],["Inès","306, 304, 204","3 chambres"]])}`)+bas(`<p><b>9 chambres, 3 personnes, un seul changement.</b> ${r}</p>`)}},

{nom:"Avocat",
 dit:"Lis les 64 pièces du dossier. Sors-moi la chronologie, avec ce qui se contredit.",
 q:[["Sur le dernier dossier, ça vous a pris combien de temps ?",[["Une journée",420],["Deux jours",840],["Une semaine",2100]],1,"dix dossiers par an",10],
    ["Je cite la page à chaque fois ?",[["Toujours","Chaque ligne cite sa pièce et sa page."],["Seulement si c'est contredit","La page est citée quand deux pièces se contredisent."]],0]],
 et:[["Lit les 64 pièces","Même les pages scannées"],["Relève les dates","23 dates retenues"],["Compare les pièces entre elles","3 contradictions"],["Un second agent cherche l'erreur","Une date lue 2025 au lieu de 2026, corrigée"]],
 devis:"Il faut lire toutes vos pièces, même scannées.",
 ecran:r=>tete("Chronologie du dossier","64 pièces lues, du premier devis à la mise en demeure")+z(2,"zv",`<ol class="chrono">${([["12 janv.","Devis signé","Pièce 2"],["4 mars","Livré, selon le vendeur","Pièce 12",1],["19 mars","Reçu, selon l'acheteur","Pièce 31",1],["2 avril","Réserves par courrier","Pièce 38"],["28 mai","Mise en demeure","Pièce 52"]] as [string, string, string, number?][]).map((x,i)=>`<li class="${x[3]?"contre":""}" style="--d:${i*.22}"><time>${x[0]}</time><b>${x[1]}</b><small>${x[2]}</small></li>`).join("")}</ol>`)+z(3,"zl",`<h4>Quinze jours d'écart</h4><blockquote style="--d:.5"><p>« Livraison effectuée le 4 mars. »</p><small>Pièce 12, page 3</small></blockquote><blockquote style="--d:.9"><p>« Colis reçu le 19 mars. »</p><small>Pièce 31, page 1</small></blockquote>`)+bas(`<p><b>23 dates, 3 contradictions à trancher.</b> ${r}</p>`)},

{nom:"Loueur de voitures",
 dit:"Au retour, compare les photos avec celles du départ. Dis-moi ce qui est nouveau.",
 q:[["Faire le tour d'une voiture vous prend combien de temps ?",[["Deux minutes",2],["Cinq minutes",5],["Dix minutes",10]],1,"quatorze retours par jour",5110],
    ["Le client est prévenu tout seul ?",[["Non, je regarde d'abord","Vous regardez avant que le client soit prévenu."],["Oui, avec les photos","Le client reçoit les deux photos."]],0]],
 et:[["Retrouve les photos du départ","6 photos, prises le 19 décembre"],["Compare chaque angle","3 marques repérées"],["Écarte les marques déjà notées","2 anciennes, 1 nouvelle"],["Un second agent cherche l'erreur","Un reflet pris pour une rayure, écarté"]],
 devis:"Il faut apprendre à lire vos photos.",
 ecran:r=>tete("Retour de la GL-482-KT","Partie le 19 décembre, rentrée ce matin à 9 h 12")+z(2,"zv",`<div class="auto" data-tour><div class="vues" role="img" aria-label="La voiture, à faire tourner">${[1,2,3].map(n=>`<i class="pin ${n<3?"vieux":"alerte"}" data-pin="${n}">${n}</i>`).join("")}</div><div class="matin"><p><b>Comparée à son départ</b><small>Six angles, trois marques</small></p><span class="geste"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10c0-2.2 2.9-4 6.5-4s6.5 1.8 6.5 4-2.9 4-6.5 4M10 14l2.5-2.500M10 14l2.5 2.5"/></svg>Tournez-la</span></div></div>`)+z(3,"zl",rangs([["1. Aile avant gauche","Déjà notée le 3 novembre","Ancienne"],["2. Portière droite","Déjà notée le 19 décembre","Ancienne"],["3. Pare-chocs arrière","12 cm, absente au départ","Nouvelle"]])+`<p class="petit">Les deux photos sont jointes à la fiche.</p>`)+bas(`<p><b>Une marque nouvelle, la fiche est remplie.</b> ${r}</p>`)},

{nom:"Négoce",
 dit:"Mon conteneur a neuf jours de retard. Dis-moi quels clients ça touche, et quoi leur proposer.",
 q:[["Au dernier retard, prévenir tout le monde a pris combien de temps ?",[["Une heure",60],["Deux heures",120],["Toute la journée",420]],1,"une fois par mois",12],
    ["Je peux proposer un autre article ?",[["Oui, si vous validez","Un article remplacé attend votre accord."],["Non, jamais","Aucun article n'est remplacé."]],0]],
 et:[["Suit le bateau","Arrivée le 4 janvier au lieu du 26 décembre"],["Relit les commandes promises","11 commandes, 4 touchées"],["Cherche une solution","2 servies par le stock, 1 par un article équivalent"],["Un second agent cherche l'erreur","Un stock déjà réservé, corrigé"]],
 simple:"Vos commandes, votre stock et la date d'arrivée sont déjà dans Omega.",
 ecran:r=>tete("Le conteneur arrive le 4 janvier","Neuf jours de retard, quatre commandes touchées")+z(2,"zv",`<div class="carte"><div><img src="/studio/atlantique.webp" alt="" width="1320" height="1200" decoding="async"><svg viewBox="0 0 440 400" aria-hidden="true"><path class="route" d="${TRAVERSEE}"/><path class="faite" pathLength="1" d="${TRAVERSEE}"/><circle cx="397.1" cy="88.0" r="5.5" fill="#121212" stroke="#fff" stroke-width="2"/><circle cx="62.3" cy="308.9" r="6" fill="#fff" stroke="#121212" stroke-width="3"/><g class="bateau" style="offset-path:path('${TRAVERSEE}')"><path d="M24 0H-26L-18 13H16Z" fill="#121212"/><path d="M4-10h10v9H4zM-8-10H2v9H-8zM-2-20H8v9H-2z" fill="#0a55ff"/></g></svg><span class="fixe" style="right:12%;top:26.0%">Parti le 2 décembre</span><span class="fixe date" style="left:17.8%;top:78.2%"><s>26 déc.</s> <b>4 janv.</b></span></div></div>`)+z(3,"zl",rangs([["Atelier Morel","40 vannes","Servi par le stock"],["Piscines Azur","12 pompes","Servi par le stock"],["SCI Les Palmes","8 coffrets","Article équivalent"],["Résidence Bel Air","60 m de gaine","À appeler"]]))+bas(`<p><b>3 messages prêts, 1 appel à passer.</b> ${r}</p>`)}
];

/** Les seize métiers de la roue : le nom, ce qu'il demande et, si c'est un devis, pourquoi. */
export const ROUE: [string, string, string?][] = [["Boulanger","Regarde la météo et le calendrier, et dis-moi combien de pains lancer demain.","Il faut relier la météo."],
["Garagiste","Le client m'envoie une vidéo du bruit. Prépare le diagnostic et garde-lui un pont.","Il faut lire les vidéos."],
["Climatisation","Dis-moi quelle machine va tomber en panne, d'après mes dernières visites."],
["Paysagiste","Depuis une photo du jardin, sors-moi les mètres carrés et le devis.","Il faut lire vos photos."],
["Traiteur","Le mariage passe de 80 à 110 personnes. Refais les courses, l'équipe et le camion."],
["Notaire","Compare les deux versions de l'acte et montre-moi chaque mot changé.","Il faut lire vos actes."],
["Imprimeur","Range les travaux de la semaine pour laver la machine le moins souvent possible."],
["Agence immobilière","Après chaque visite, rappelle l'acheteur et résume ce qui l'a freiné.","Il faut relier le téléphone."],
["Centre de formation","Repère l'élève qui décroche avant qu'il arrête de venir."],
["Poissonnier","La criée vient de fermer. Refais mes prix et préviens mes restaurants.","Il faut relier les cours du jour."],
["Menuisier","Depuis mon croquis, sors la liste de découpe avec le moins de chutes possible.","Il faut lire vos croquis."],
["Nettoyage","Un agent est absent. Trouve qui connaît déjà le site et peut y être à 6 h."],
["Maraîcher","Il va pleuvoir jeudi. Dis-moi quelle parcelle récolter d'abord.","Il faut relier la météo et vos parcelles."],
["Brasseur","Suis chaque cuve et dis-moi le bon jour pour embouteiller.","Il faut relier vos capteurs."],
["Vétérinaire","Rappelle les animaux dont le traitement finit cette semaine et garde les créneaux."],
["Location de bateaux","Coup de vent demain. Propose une autre date à chaque client avant ce soir.","Il faut relier la météo marine."]];
