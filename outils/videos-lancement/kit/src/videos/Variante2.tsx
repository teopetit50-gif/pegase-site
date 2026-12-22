import { FileText, LucideIcon, ReceiptText, Truck } from "lucide-react";
import React from "react";
import { AbsoluteFill } from "remotion";
import { K, txt } from "../kit/Ensemble";
import { N, Peinture, Titre } from "../kit/Plis";
import { AvecCharte, Plan } from "../kit/theme";

/**
 * VARIANTE DE CÔTÉ, hors de la planche. Deux images qui remplaceraient les plans 12 à 14 du film 2 (le menu et les deux cartes) si on les trouve compliqués.
 * D'après bond 6,7 à 8,0 s : la carte du devis se tasse sur une seule ligne, puis la livraison sort au-dessus et la facture en dessous.
 */
/** 28522 en grand, d'après bond 7,2 et 7,95 s : une pièce par carte ; le filet bleu fait le tour de celle d'où tout part. */
const Rang: React.FC<{ y: number; i: LucideIcon; nom: string; sous: string; tour?: number; flou?: number; o?: number; w?: number }> = ({ y, i: I, nom, sous, tour, flou = 0, o = 1, w = 980 }) => <div style={{ ...txt, position: "absolute", left: 960 - w / 2, top: y - 97, width: w, height: 194, borderRadius: 48, background: "#fff", boxShadow: "0 2px 4px rgba(20,40,90,.04), 0 34px 80px rgba(20,50,120,.13)", display: "flex", alignItems: "center", gap: 40, padding: "0 46px", opacity: o, filter: flou ? `blur(${flou}px)` : undefined }}><span style={{ width: 118, height: 118, borderRadius: 70, background: K.gris, display: "grid", placeItems: "center" }}><I size={54} strokeWidth={1.7} color="#404040" /></span><span style={{ fontSize: 52, fontWeight: 650, letterSpacing: "-0.045em" }}>{nom}</span><span style={{ fontSize: 40, color: N.gris, marginLeft: "auto" }}>{sous}</span>{tour ? <svg width={w} height={194} style={{ position: "absolute", inset: 0, overflow: "visible" }}><rect x={0} y={0} width={w} height={194} rx={48} fill="none" stroke={K.bleu} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${tour} 1`} strokeDashoffset={-0.26} /></svg> : null}</div>;
const Blanc: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#fff" }}>{children}</AbsoluteFill>;
const HAUT = 118;
const halo = (x: number, y: number) => 0.2 + 0.42 * Math.exp(-(((x - 960) / 700) ** 2) - ((y - 400) / 330) ** 2);
// d'après bond 7,2 s
const Seul = () => (<Blanc><Peinture w={1920} h={1080} f={halo} rx={0.25} ry={0.25} /><Titre m={["Le client accepte."]} y={HAUT} /><Rang y={560} i={FileText} nom="Devis D-0312" sous="Lemaire SAS" /></Blanc>);
// d'après bond 7,95 s
const Suite = () => (<Blanc><Peinture w={1920} h={1080} f={(x, y) => 0.13 + 0.09 * (y / 1080) + 0.02 * Math.sin(x / 300)} rx={0.25} ry={0.25} /><Titre m={["Tout le reste suit."]} y={HAUT} /><Rang y={356} i={Truck} nom="Livraison BL-0871" sous="38 articles" /><Rang y={610} i={FileText} nom="Devis D-0312" sous="Lemaire SAS" tour={0.84} /><Rang y={864} i={ReceiptText} nom="Facture F-2054" sous="Prête" /></Blanc>);

const T = 80, P = [Seul, Suite];
export const DUREE_VARIANTE2 = T * P.length;
export const Variante2: React.FC = () => <AbsoluteFill><AvecCharte charte="ref1">{P.map((X, i) => <Plan key={i} de={i * T} duree={T}><X /></Plan>)}</AvecCharte></AbsoluteFill>;
