import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, getInputProps, useVideoConfig } from "remotion";

/**
 * L'AURORE. Un champ de lumière qui vient du haut à droite, mangé par des lobes sombres festonnés :
 * bord net du côté de la lumière, fondu de l'autre. Relevé au pixel sur la référence 10.
 *  - teinte  0 = braise, 1 = turquoise. La nouvelle teinte gagne DEPUIS LA DROITE, comme un front (jamais un fondu général).
 *  - force   luminosité de l'ensemble (0,35 au premier plan, 1 après la coupe)
 *  Essais rapides : --props='{"brouillon":true}' dessine l'aurore à 35 % de sa taille.
 *  - flou    0 = lobes bien dessinés, 1 = simple halo (derrière un texte ou une courbe)
 * Un seul contexte WebGL pour toute la vidéo ; chaque Aurore y dessine puis recopie dans son propre canevas.
 */
const FRAG = `precision highp float;
uniform vec2 uR; uniform float uT,uTeinte,uForce,uFlou,uZoom; uniform vec2 uDec;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .6*bruit(p)+.28*bruit(p*2.03+7.1)+.12*bruit(p*4.1+3.3);}
vec3 rampe(float x,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e){
  vec3 r=mix(a,b,clamp(x/.22,0.,1.)); r=mix(r,c,smoothstep(.10,.56,x)); r=mix(r,d,smoothstep(.40,.80,x)); return mix(r,e,smoothstep(.70,1.,x));}
void main(){
  vec2 uv=vec2(gl_FragCoord.x/uR.x,1.-gl_FragCoord.y/uR.y); uv=(uv-.5)/uZoom+.5+uDec;
  vec2 p=vec2(uv.x*1.778,uv.y); float t=uT;
  vec2 q=p+(.30-.12*uFlou)*(vec2(fbm(p*1.35+vec2(t*.21,3.)),fbm(p*1.35+vec2(9.,t*.17)))-.5);
  /* la source : en haut à droite ; une nappe le long du haut ; un reste de lueur à gauche */
  float g=length((uv-vec2(1.06,-.10))*vec2(1.10,.98));
  float L=1.18*exp(-pow(g/.53,2.2))+.20*exp(-g*1.5);
  L+=mix(.50,.27,uTeinte)*exp(-pow(length((uv-vec2(.36+.07*sin(t*.31),-.16))*vec2(1.0,1.75)),2.)*2.4);
  L+=mix(.50,.24,uTeinte)*exp(-pow(length((uv-vec2(-.12,.36+.06*sin(t*.43)))*vec2(2.1,1.5)),2.)*2.2);
  L+=.10*bruit(p*1.7+vec2(t*.15,-t*.1));
  L*=1.-.90*smoothstep(.30,.95,uv.y-.12*uv.x);
  /* le drapé : chaque pli est sombre sur son arête, net du côté de la lumière, et se rouvre dans son creux */
  for(int i=0;i<9;i++){
    float n=float(i),dr=smoothstep(1.5,6.5,n); /* les plis de droite sont nets, ceux de gauche fondus */
    float x=-.10+n*.232+.08*sin(t*.37+n*1.9)+.035*sin(t*.93+n*3.1);
    float y=.33+.028*n+.075*sin(n*2.4+t*.42)-.05*dr;
    vec2 r=vec2(.21+.06*sin(n*1.7+1.)+.02*sin(t*.6+n),.19+.05*sin(n*3.3+t*.28));
    float a=.65+.4*sin(n*1.3+t*.2); vec2 o=vec2(x,y+.08),l=q-o; l=vec2(cos(a)*l.x-sin(a)*l.y,sin(a)*l.x+cos(a)*l.y)/r;
    float d=length(l)-1.,dos=smoothstep(-.35,1.,l.y); /* 0 côté lumière, 1 au dos du pli : le dos n'a pas de bord */
    float dou=mix(mix(1.0,.27,dr)*(1.+.5*sin(n*2.7+t*.15)),1.1,uFlou); dou=mix(dou,1.6,dos);
    float m=smoothstep(dou*mix(1.,.3,dos),-dou*.5,d);
    float creux=smoothstep(-.12,-.95,d)*(1.-dos)+.75*dos;
    L*=1.-m*mix(.62,.90,dr)*(1.-.58*creux)*mix(1.,.82,uFlou);
  }
  float x=L*(.86+.28*bruit(vec2(p.x*2.6+t*.2,p.y*.8+3.)));
  x=clamp(x*uForce,0.,1.);
  vec3 br=rampe(x,vec3(.010,.004,.005),vec3(.20,.022,.012),vec3(.60,.068,.014),vec3(.79,.135,.022),vec3(.792,.366,.040));
  float nuit=smoothstep(.30,.72,fbm(vec2(p.x*1.1+2.,p.y*1.6-t*.12)));  /* là où le turquoise tire vers le bleu nuit */
  vec3 tq=rampe(x,vec3(.002,.006,.012),mix(vec3(.010,.075,.062),vec3(.018,.060,.090),nuit),mix(vec3(.020,.170,.150),vec3(.062,.205,.265),nuit),vec3(.040,.440,.440),vec3(.047,.706,.690));
  float front=smoothstep(0.,1.,clamp((uv.x+.22*(fbm(p*1.6+t*.3)-.5)-1.12+uTeinte*1.75)/.55,0.,1.));
  vec3 c=mix(br,tq,front)*(1.-.62*sin(front*3.1416)); /* le front passe par l'ombre : jamais de brun */
  c+=(h1(gl_FragCoord.xy+fract(t)*91.7)-.5)*(2.6/255.);
  gl_FragColor=vec4(c,1.);
}`;
type Reglage = { t: number; teinte: number; force: number; flou: number; zoom: number; dx: number; dy: number };
let commun: { c: HTMLCanvasElement; gl: WebGLRenderingContext; u: (n: string) => WebGLUniformLocation | null } | null = null;
const contexte = (w: number, h: number) => {
  if (!commun) {
    const c = document.createElement("canvas"), gl = c.getContext("webgl", { preserveDrawingBuffer: true, antialias: false, alpha: false });
    if (!gl) throw new Error("WebGL indisponible");
    const pr = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "nuanceur");
      gl.attachShader(pr, s);
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
    commun = { c, gl, u: (n) => gl.getUniformLocation(pr, n) };
  }
  if (commun.c.width !== w || commun.c.height !== h) { commun.c.width = w; commun.c.height = h; commun.gl.viewport(0, 0, w, h); }
  return commun;
};

export const Aurore: React.FC<Partial<Reglage> & { opacite?: number; echelle?: number; style?: React.CSSProperties }> = ({ t = 0, teinte = 0, force = 1, flou = 0, zoom = 1, dx = 0, dy = 0, opacite = 1, echelle = getInputProps().brouillon ? 0.35 : 1, style }) => {
  const ref = useRef<HTMLCanvasElement>(null), { width, height } = useVideoConfig(), w = Math.round(width * echelle), h = Math.round(height * echelle);
  useLayoutEffect(() => {
    const { c, gl, u } = contexte(w, h);
    gl.uniform2f(u("uR"), w, h); gl.uniform1f(u("uT"), t); gl.uniform1f(u("uTeinte"), teinte); gl.uniform1f(u("uForce"), force); gl.uniform1f(u("uFlou"), flou); gl.uniform1f(u("uZoom"), zoom); gl.uniform2f(u("uDec"), dx, dy);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish();
    ref.current?.getContext("2d", { alpha: false })?.drawImage(c, 0, 0);
  }, [t, teinte, force, flou, zoom, dx, dy, w, h]);
  return <AbsoluteFill style={{ background: "#030203", opacity: opacite, ...style }}><canvas ref={ref} width={w} height={h} style={{ width: "100%", height: "100%", display: "block" }} /></AbsoluteFill>;
};
