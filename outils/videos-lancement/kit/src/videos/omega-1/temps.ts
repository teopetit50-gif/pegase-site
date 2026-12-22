/** Repères de la vidéo, en secondes. Un seul endroit : les plans, les passages et le son s'y accrochent. */
export const T = {
  /** 1 · le soir */ dixneuf: 1.3, recul: 1.42, posee: 2.02, fermez: 2.12, eteint: 2.86, plonge: 3.3, papier: 3.7,
  /** 2 · le poids */ p1: 3.5, p2: 4.42, p3: 5.32, demain: 6.5, iris: 7.98,
  /** 3 · le basculement */ question: 8.42, allume: 10.42, elan: 10.86, proche: 11.16, ecran: 11.86,
  /** 4 · la nuit */ facture: 12.0, lit: 12.5, pile: 14.86, voyage: 15.74, banque: 16.12, reculB: 17.56, file: 19.86, reponse: 20.02, reculC: 22.45, blanc: 23.74,
  /** 5 · le plan clé */ cle: 23.86, erx: 25.02, ouvre: 27.34,
  /** 6 · le matin */ huit: 27.78, tableau: 29.2, macro: 30.12, clic: 31.02, revele: 31.72,
  /** 7 · la règle */ regle: 32.2, range: 35.1,
  /** 8 · la fin */ parlons: 35.95, bouton: 37.0, clicFin: 38.3, fin: 41,
} as const;
