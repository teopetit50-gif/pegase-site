import { Easing } from "remotion";
import { rvb, Scene, Feuille } from "../../kit/Verre";
/** avancée 0..1 entre deux instants, avec une courbe */
export const av = (f: number, a: number, b: number, c: (x: number) => number = dur) => c(Math.min(1, Math.max(0, (f - a) / (b - a))));
export const mel = (a: number, b: number, k: number) => a + (b - a) * k;
/** départ vif, longue fin : les arrivées */ export const pose = Easing.bezier(0.16, 1, 0.3, 1);
/** accélère puis freine fort : les passages */ export const dur = Easing.bezier(0.7, 0, 0.16, 1);
/** départ doux, fin nette : les sorties */ export const part = Easing.bezier(0.6, 0, 0.9, 0.5);
export const doux = Easing.bezier(0.45, 0, 0.4, 1);
/** départ souple, longue arrivée : ce qu'on pousse ou ce dont on s'approche */ export const pousse = Easing.bezier(0.3, 0, 0.15, 1);
/** la caméra ne s'arrête jamais : elle flotte sur une petite orbite, en quadrature, si bien que sa vitesse ne tombe pas à zéro. `f` compte depuis la journée. */
export const flotte = (f: number, k: number) => ({ dist: Math.sin(f / 34) * 28 * k, lacet: Math.cos(f / 34) * 2.4 * k, site: Math.sin(f / 34 + 0.6) * 0.8 * k });
/** recul de la caméra devant une feuille posée : elle occupe la moitié de l'écran, le papier respire autour */ export const LOIN = 2650;
export const PAPIER: Scene["fond"]["papier"] = [rvb("#f8f6f4"), rvb("#fceee7"), rvb("#ebf1f9"), rvb("#fae7dc"), rvb("#f4f4f8")];
export const ombre = (a = 0.26, k = 1): Feuille["ombre"] => ({ a, d: [26 * k, -46 * k, -50 * k], flou: 64 * k });
/** le même soleil d'un bout à l'autre : fenêtre et feuillage, à gauche en haut */
export const soleil = (f: number, force = 0.55): Scene["soleil"] => ({ force, x: 0.52, y: 0.62, t: f / 30, k: 1.5 });
