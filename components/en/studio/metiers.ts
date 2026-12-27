/* GÉNÉRÉ par outils/en/traduire.mjs depuis components/studio/metiers.ts — ne pas éditer :
   changer la page française ou outils/en/fr-en.json, puis relancer. */
import { ARRETS_1, ARRETS_3, ARRET_PANNE, DEPOT, PANNE, T1, T1_REPRIS, T3, T3_REPRIS, TRAVERSEE } from "@/components/studio/cartes";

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
{nom:"Architect",
 dit:"During the site visit, I talk. Put each comment on the plan, and send each contractor theirs.",
 q:[["Last time, how long did it take you to write up your notes?",[["One hour",60],["Two hours",120],["Half a day",240]],1,"two visits a week",92],
    ["Do the emails go out on their own?",[["I review them first","Nothing goes out before you review it."],["Yes, that same evening","They go out that same evening, at 6 pm."]],0]],
 et:[["Reads your plan","7 rooms recognized"],["Listens to the visit","42 minutes, 6 comments"],["Sorts by contractor","4 contractors"],["A second agent looks for mistakes","One comment in the wrong room, corrected"]],
 devis:"We need to link your voice to your plans.",
 ecran:r=>tete("Site visit, December 18","Rivière apartment, second visit")+z(2,"zv",`<div class="dessin plan"><img src="/studio/plan.webp" alt="" width="1300" height="936" decoding="async">${repere(918,92,1,.7)}${repere(1235,98,2,.95)}${repere(662,470,3,1.2)}${repere(778,900,4,1.45)}${repere(398,668,5,1.7)}${repere(1122,420,6,1.95)}</div><div class="voix" aria-hidden="true">${Array.from({length:44},(_,i)=>`<i style="--h:${20+Math.abs(Math.sin(i*1.7)*Math.cos(i*.6))*80|0}%;--i:${i}"></i>`).join("")}</div>`)+z(3,"zl",rangs([["Plumbing","1 and 2. “The shower tray is not level”","Email ready"],["Electrical","3 and 4. “The outlet is too low”","Email ready"],["Carpentry","5. “The door scrapes the floor”","Email ready"],["Painting","6. “Redo the wall in the entrance”","Email ready"]]))+bas(`<p><b>6 comments placed, 4 emails written.</b> ${r}</p>`)},

{nom:"Restaurant",
 dit:"Tuna just went up. Show me the dishes that fall below a 65% margin.",
 q:[["Last time, how long did it take you to recalculate your menu?",[["One hour",60],["Two hours",120],["I never do it",0]],0,"once a week",46],
    ["Next time a price moves, how should I tell you?",[["A message in the morning","A message tells you the next time a price moves."],["Only in Omega","The next price change shows up in Omega."]],0]],
 et:[["Reads your purchase invoices","Tuna goes from €18.40 to €27.60 a kilo"],["Recalculates every dish","6 dishes on the menu"],["Finds the right price","2 dishes to revise"],["A second agent looks for mistakes","One portion counted at 200 g instead of 160 g, corrected"]],
 simple:"Your purchase invoices and recipes are already in Omega.",
 ecran:r=>tete("Your menu since Tuesday","The margin on each dish, before and after the tuna increase")+z(2,"zv",`<div class="marges"><u style="--s:.65"><span>65%</span></u>${([["Tuna tartare",69,60],["Seared tuna",68,60],["Sea bream ceviche",70,70],["Chicken colombo",74,74],["Pork ribs",67,67],["Chocolate fondant",81,81]] as [string, number, number][]).map((x,i)=>`<div><span>${x[0]}</span><p><i class="${x[1]!==x[2]?"tombe":""}" style="--a:${x[1]}%;--b:${x[2]}%;--d:${i*.1}"></i></p><b>${x[2]} %</b></div>`).join("")}</div>`)+z(3,"zl",`<h4>The two dishes to revise</h4>${rangs([["Tuna tartare","€17.00 today","€19.50"],["Seared tuna","€22.00 today","€25.00"]])}<p class="petit">Prices before tax, to get back to a 65% margin.</p>`)+bas(`<p><b>Two prices to approve, the new menu is ready to print.</b> ${r}</p>`)},

{nom:"Trucking company",
 dit:"A truck breaks down at 9 am. Redo all the routes and let the customers know.",
 q:[["How much phone time did the last breakdown cost you?",[["One hour",60],["Three hours",180],["All day",480]],1,"once a month",12],
    ["Until what time do your customers take deliveries?",[["5 pm","No deliveries after 5 pm."],["7 pm","No deliveries after 7 pm."]],0]],
 et:[["Spots the stopped truck","7 deliveries still on board"],["Redraws the routes","4 for truck 1, 3 for truck 3"],["Writes to the customers","7 messages, with the new time"],["A second agent looks for mistakes","One customer closed at lunch, moved to 1:40 pm"]],
 devis:"We need to receive your trucks' positions.",
 ecran:r=>tete("Truck 2 broke down at 9:04 am","Routes redone for the rest of the day")+z(2,"zv",`<div class="carte"><div><img src="/studio/jarry.webp" alt="" width="1320" height="1200" decoding="async"><svg viewBox="0 0 440 400" aria-hidden="true"><path class="mort" pathLength="1" d="${PANNE}"/><path class="t1" pathLength="1" d="${T1}"/><path class="t3" pathLength="1" d="${T3}"/><path class="t1 neuf" pathLength="1" d="${T1_REPRIS}"/><path class="t3 neuf" pathLength="1" d="${T3_REPRIS}"/>${ARRETS_1.map((p,i)=>`<circle class="arret c1" style="--d:${1.5+i*.2}" cx="${p[0]}" cy="${p[1]}" r="5.5"/>`).join("")}${ARRETS_3.map((p,i)=>`<circle class="arret c3" style="--d:${1.6+i*.2}" cx="${p[0]}" cy="${p[1]}" r="5.5"/>`).join("")}<rect x="${DEPOT[0]-8}" y="${DEPOT[1]-8}" width="16" height="16" rx="4" fill="#121212" stroke="#fff" stroke-width="2"/><path class="arretee" d="M${ARRET_PANNE[0]-6} ${ARRET_PANNE[1]-6}l12 12m0-12l-12 12"/><circle class="roule1" r="7.5" style="offset-path:path('${T1+T1_REPRIS.replace("M","L")}')"/><circle class="roule3" r="7.5" style="offset-path:path('${T3+T3_REPRIS.replace("M","L")}')"/></svg><span class="fixe" style="left:38.2%;top:28.6%">Depot</span><span class="fixe panne" style="left:65.4%;top:76.8%">Truck 2</span></div><small class="source">© OpenStreetMap</small></div>`)+z(3,"zl",rangs([["Garage du Lac","Truck 1","11:20 am"],["Hôtel des Palmes","Truck 1","11:50 am"],["Sainte-Anne Bakery","Truck 3","12:15 pm"],["Harbor Clinic","Truck 1, closed at noon","1:40 pm"]])+`<p class="petit">And three other customers, already told.</p>`)+bas(`<p><b>7 deliveries rescheduled, last return at 4:35 pm.</b> ${r}</p>`)},

{nom:"Builder",
 dit:"On Fridays, I walk the site and say what is done. Get me the progress invoice.",
 q:[["How long did the last progress invoice take you?",[["One hour",60],["Three hours",180],["All of Sunday",420]],1,"once a week",46],
    ["Who approves the percentages?",[["Me","You approve each percentage."],["The site manager","The site manager approves each percentage."]],0]],
 et:[["Listens to your voice note","2 minutes, seven rooms mentioned"],["Measures progress","4 trades compared with the contract"],["Works out what is left to invoice","€120,000 done, €96,000 already invoiced"],["A second agent looks for mistakes","One partition counted twice, corrected"]],
 devis:"We need to understand your voice notes from the site.",
 ecran:r=>tete("Résidence Les Lauriers, second floor","Friday, December 18, from your voice note")+z(2,"zv",`<div class="dessin plan pieces"><img src="/studio/plan.webp" alt="" width="1300" height="936" decoding="async"><svg viewBox="0 0 1300 936" aria-hidden="true">${PIECES.map((p,i)=>`<rect class="${p[4]}" style="--d:${.8+i*.22}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}"/>`).join("")}</svg></div><ul class="etats"><li class="fini">Done</li><li class="cours">In progress</li><li>To do</li></ul>`)+z(3,"zl",`<div class="lots">${([["Structural work",100,"€90,000"],["Partitions",60,"€24,000"],["Doors and windows",20,"€6,000"],["Plastering",0,"€0"]] as [string, number, string][]).map((x,i)=>`<div style="--d:${.15+i*.14}"><b>${x[0]}</b><em>${x[2]}</em><p><i style="--b:${x[1]}%"></i></p><small>${x[1]} %</small></div>`).join("")}</div>`)+bas(`<p><b>To invoice this month: €24,000. The progress invoice is ready.</b> ${r}</p>`)},

{nom:"Hotel",
 dit:"List the rooms to clean in order of arrival, and start over if a flight is late.",
 q:[["How long does this list take you?",[["A quarter of an hour",15],["45 minutes",45],["More than an hour",75]],1,"every morning",365],
    ["When the order changes, who do I tell?",[["The head housekeeper","The head housekeeper gets the new order."],["The whole team","The whole team gets the new order."]],0]],
 et:[["Reads today's arrivals","9 rooms to prepare"],["Tracks the flights","One flight moves from 2:10 pm to 5:40 pm"],["Reorders the rooms","Room 204 goes last"],["A second agent looks for mistakes","One late checkout missed, corrected"]],
 devis:"We need to connect flight times.",
 ecran:r=>{const o: Record<number, [number, number]> = {102:[1,1],204:[2,9],301:[3,2],105:[4,3],203:[5,4],306:[6,5],101:[7,6],206:[8,7],304:[9,8]};return tete("This morning's rooms","In the order your guests arrive")+z(2,"zv",`<div class="chambres">${[3,2,1].map(e=>[1,2,3,4,5,6].map(k=>{const n=e*100+k,x=o[n];return `<div class="${x?"faire":""} ${n===204?"tard":""}" style="--d:${(k+e)*.05}"><small>${n}</small>${x?`<b class="ordre" data-a="${x[0]}" data-b="${x[1]}">${x[0]}</b>`:""}</div>`}).join("")).join("")}</div><p class="petit">In blue, the rooms to clean. The number gives the order.</p>`)+z(3,"zl",`<h4>The flight for room 204</h4><div class="vol"><s>2:10 pm</s><b class="heure" data-a="2:10 pm" data-b="5:40 pm">2:10 pm</b></div>${rangs([["Lina","102, 105, 101","3 rooms"],["Paul","301, 203, 206","3 rooms"],["Inès","306, 304, 204","3 rooms"]])}`)+bas(`<p><b>9 rooms, 3 people, a single change.</b> ${r}</p>`)}},

{nom:"Lawyer",
 dit:"Read the 64 documents in the file. Give me the timeline, with whatever contradicts itself.",
 q:[["How long did it take you on the last case?",[["A day",420],["Two days",840],["A week",2100]],1,"ten cases a year",10],
    ["Should I cite the page every time?",[["Always","Each line cites its document and page."],["Only if it is contradicted","The page is cited when two documents contradict each other."]],0]],
 et:[["Reads the 64 documents","Even the scanned pages"],["Picks out the dates","23 dates kept"],["Compares the documents","3 contradictions"],["A second agent looks for mistakes","One date read as 2025 instead of 2026, corrected"]],
 devis:"We need to read all your documents, even scanned ones.",
 ecran:r=>tete("Case timeline","64 documents read, from the first quote to the formal notice")+z(2,"zv",`<ol class="chrono">${([["Jan 12","Quote signed","Document 2"],["Mar 4","Delivered, says the seller","Document 12",1],["Mar 19","Received, says the buyer","Document 31",1],["Apr 2","Objections sent by letter","Document 38"],["May 28","Formal notice","Document 52"]] as [string, string, string, number?][]).map((x,i)=>`<li class="${x[3]?"contre":""}" style="--d:${i*.22}"><time>${x[0]}</time><b>${x[1]}</b><small>${x[2]}</small></li>`).join("")}</ol>`)+z(3,"zl",`<h4>Fifteen days apart</h4><blockquote style="--d:.5"><p>“Delivery made on March 4.”</p><small>Document 12, page 3</small></blockquote><blockquote style="--d:.9"><p>“Parcel received on March 19.”</p><small>Document 31, page 1</small></blockquote>`)+bas(`<p><b>23 dates, 3 contradictions to settle.</b> ${r}</p>`)},

{nom:"Car rental",
 dit:"When a car comes back, compare the photos with those from pickup. Tell me what is new.",
 q:[["How long does it take you to walk around a car?",[["Two minutes",2],["Five minutes",5],["Ten minutes",10]],1,"fourteen returns a day",5110],
    ["Is the customer told automatically?",[["No, I look first","You look before the customer is told."],["Yes, with the photos","The customer gets both photos."]],0]],
 et:[["Finds the pickup photos","6 photos, taken on December 19"],["Compares each angle","3 marks spotted"],["Rules out marks already noted","2 old, 1 new"],["A second agent looks for mistakes","A reflection mistaken for a scratch, ruled out"]],
 devis:"We need to learn to read your photos.",
 ecran:r=>tete("Return of GL-482-KT","Left on December 19, back this morning at 9:12 am")+z(2,"zv",`<div class="auto" data-tour><div class="vues" role="img" aria-label="The car, drag to turn it">${[1,2,3].map(n=>`<i class="pin ${n<3?"vieux":"alerte"}" data-pin="${n}">${n}</i>`).join("")}</div><div class="matin"><p><b>Compared with pickup</b><small>Six angles, three marks</small></p><span class="geste"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10c0-2.2 2.9-4 6.5-4s6.5 1.8 6.5 4-2.9 4-6.5 4M10 14l2.5-2.500M10 14l2.5 2.5"/></svg>Turn it</span></div></div>`)+z(3,"zl",rangs([["1. Front left fender","Already noted on November 3","Old"],["2. Right door","Already noted on December 19","Old"],["3. Rear bumper","12 cm, not there at pickup","New"]])+`<p class="petit">Both photos are attached to the report.</p>`)+bas(`<p><b>One new mark, the report is filled in.</b> ${r}</p>`)},

{nom:"Wholesale",
 dit:"My container is nine days late. Tell me which customers are affected, and what to offer them.",
 q:[["Last time there was a delay, how long did it take to tell everyone?",[["One hour",60],["Two hours",120],["All day",420]],1,"once a month",12],
    ["Can I suggest another item?",[["Yes, if you approve","A replaced item waits for your approval."],["No, never","No item is replaced."]],0]],
 et:[["Tracks the ship","Arriving January 4 instead of December 26"],["Goes back over promised orders","11 orders, 4 affected"],["Looks for a solution","2 served from stock, 1 with an equivalent item"],["A second agent looks for mistakes","Some stock already reserved, corrected"]],
 simple:"Your orders, your stock and the arrival date are already in Omega.",
 ecran:r=>tete("The container arrives on January 4","Nine days late, four orders affected")+z(2,"zv",`<div class="carte"><div><img src="/studio/atlantique.webp" alt="" width="1320" height="1200" decoding="async"><svg viewBox="0 0 440 400" aria-hidden="true"><path class="route" d="${TRAVERSEE}"/><path class="faite" pathLength="1" d="${TRAVERSEE}"/><circle cx="397.1" cy="88.0" r="5.5" fill="#121212" stroke="#fff" stroke-width="2"/><circle cx="62.3" cy="308.9" r="6" fill="#fff" stroke="#121212" stroke-width="3"/><g class="bateau" style="offset-path:path('${TRAVERSEE}')"><path d="M24 0H-26L-18 13H16Z" fill="#121212"/><path d="M4-10h10v9H4zM-8-10H2v9H-8zM-2-20H8v9H-2z" fill="#0a55ff"/></g></svg><span class="fixe" style="right:12%;top:26.0%">Left on December 2</span><span class="fixe date" style="left:17.8%;top:78.2%"><s>Dec 26</s> <b>Jan 4</b></span></div></div>`)+z(3,"zl",rangs([["Atelier Morel","40 valves","Served from stock"],["Piscines Azur","12 pumps","Served from stock"],["SCI Les Palmes","8 electrical boxes","Equivalent item"],["Résidence Bel Air","60 m of conduit","To call"]]))+bas(`<p><b>3 messages ready, 1 call to make.</b> ${r}</p>`)}
];

/** Les seize métiers de la roue : le nom, ce qu'il demande et, si c'est un devis, pourquoi. */
export const ROUE: [string, string, string?][] = [["Baker","Check the weather and the calendar, and tell me how many loaves to make tomorrow.","We need to connect the weather."],
["Mechanic","The customer sends me a video of the noise. Prepare the diagnosis and save them a lift.","We need to read videos."],
["Air conditioning","Tell me which unit is about to fail, based on my latest visits."],
["Landscaper","From a photo of the garden, get me the square meters and the quote.","We need to read your photos."],
["Caterer","The wedding goes from 80 to 110 guests. Redo the shopping, the team and the truck."],
["Notary","Compare the two versions of the deed and show me every word that changed.","We need to read your deeds."],
["Printer","Arrange this week's jobs so we wash the press as rarely as possible."],
["Real estate agency","After each viewing, call the buyer back and sum up what held them back.","We need to connect the phone."],
["Training center","Spot the student who is losing touch before they stop coming."],
["Fishmonger","The fish auction just closed. Redo my prices and tell my restaurants.","We need to connect the day's prices."],
["Carpenter","From my sketch, get me the cut list with as little waste as possible.","We need to read your sketches."],
["Cleaning","Someone is out today. Find who already knows the site and can be there at 6 am."],
["Vegetable grower","It will rain on Thursday. Tell me which plot to harvest first.","We need to connect the weather and your plots."],
["Brewer","Track every tank and tell me the right day to bottle.","We need to connect your sensors."],
["Vet","Call back the pets whose treatment ends this week and save them a slot."],
["Boat rental","Strong winds tomorrow. Offer every customer another date before tonight.","We need to connect marine weather."]];
