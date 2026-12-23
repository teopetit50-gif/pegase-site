/** Les douze clients du film. Les noms viennent de la démonstration du site ; dates et montants sont mis en scène et se tiennent d'un plan à l'autre. */
export type Client = { n: string; i: string; f: string; r: number[]; j: number[]; m: string[] };
const N = "\u00a0", c = (n: string, i: string, f: string, r: number[], j: number[], m: string[]): Client => ({ n, i, f, r, j, m: m.map((v) => v.replace(" ", N) + N + "€") });
/** nom, initiales, teinte, hauteurs de mai à novembre (0 à 1), jour de la commande d'août à novembre, montants d'août à novembre. */
export const CLIENTS: Client[] = [
  c("Atelier Bertin", "AB", "#efe8e0", [0.69, 0.86, 0.64, 0.9, 1., 0.77, 0.98], [3, 2, 5, 3], ["1 240,00", "1 310,00", "1 185,00", "1 260,00"]),
  c("Durand SARL", "DS", "#e8ebe9", [0.43, 0.69, 0.56, 0.64, 0.86, 0.73, 0.52], [4, 7, 2, 6], ["486,00", "512,40", "498,00", "475,20"]),
  c("Imprimerie Vidal", "IV", "#ece6e8", [0.98, 0.73, 1., 0.94, 0.64, 1., 0.86], [6, 3, 6, 2], ["2 150,00", "1 980,00", "2 240,00", "2 095,00"]),
  c("Peintures Giraud", "PG", "#ece9df", [0.48, 0.64, 0.81, 0.6, 0.9, 0.52, 0.77], [5, 4, 7, 5], ["764,00", "802,50", "745,00", "790,00"]),
  c("Garage Perrin", "GP", "#e9e7ee", [0.64, 0.43, 0.56, 0.69, 0.86, 0.52, 1.], [7, 8, 5, 9], ["325,00", "341,00", "318,60", "352,00"]),
  c("Métallerie Roux", "MR", "#e8ebe9", [0.86, 0.94, 0.69, 0.81, 0.6, 1., 0.9], [6, 2, 8, 4], ["1 620,00", "1 575,00", "1 690,00", "1 640,00"]),
  c("Menuiserie Dubreuil", "MD", "#efe8e0", [0.56, 0.73, 0.86, 0.64, 0.98, 0.69, 0.81], [8, 6, 4, 7], ["1 048,00", "1 126,00", "1 072,00", "1 095,00"]),
  c("Transports Vial", "TV", "#ece9df", [0.77, 0.6, 0.69, 0.86, 0.64, 0.98, 0.73], [10, 9, 6, 10], ["930,00", "905,00", "948,00", "912,00"]),
  c("Électricité Ferrand", "EF", "#e9e7ee", [0.52, 0.81, 0.64, 0.56, 0.77, 0.94, 0.64], [9, 5, 3, 8], ["614,00", "648,00", "672,50", "629,00"]),
  c("Roux Conseil", "RC", "#ece9df", [0.64, 0.56, 0.73, 0.69, 0.86, 0.6, 0.77], [11, 10, 12, 11], ["545,00", "560,00", "538,00", "552,00"]),
  c("Lemaire SAS", "LS", "#ece6e8", [0.9, 0.69, 0.86, 0.79], [5], ["880,00"]),
  c("Boulangerie Ma Mie", "BM", "#e8ebe9", [0.48, 0.64, 0.56, 0.43, 0.69, 0.52, 0.73], [12, 11, 9, 12], ["214,00", "228,00", "219,50", "231,00"]),
];
export const LEMAIRE = 10, COURT = ["août", "sept.", "oct.", "nov."];
/** Le rang d'un client dans un mois, du plus tôt au plus tard. */
const RANGS = [0, 1, 2, 3].map((m) => { const L = CLIENTS.map((_, k) => k).filter((k) => CLIENTS[k].m[m]).sort((a, b) => CLIENTS[a].j[m] - CLIENTS[b].j[m] || a - b); return CLIENTS.map((_, k) => L.indexOf(k)); });
export const rang = (k: number, m: number) => RANGS[m][k];
/** Le chemin du cadre qui vérifie : une rangée, puis l'autre en revenant. Lemaire est au bout. */
export const CHEMIN = [0, 1, 2, 3, 7, 6, 5, 4, 8, 9, 10];
export const TOTAL = CLIENTS.reduce((s, q) => s + (q.m[3] ? parseFloat(q.m[3].replace(/[^\d,]/g, "").replace(",", ".")) : 0), 0);
