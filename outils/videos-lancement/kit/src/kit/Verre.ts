/**
 * LA MATIÈRE. Des feuilles translucides en vraie perspective : chacune dépolit ce qui se trouve derrière elle, sa tranche prend la lumière,
 * un même soleil (fenêtre et feuillage) glisse sur tout le décor. Écrit en WebGL2, rendu image par image, aucune horloge : tout dépend de `f`.
 * Unité : le pixel à z = 0. x vers la droite, y vers le HAUT, z vers nous. Les couleurs sont en sRGB direct, comme en CSS.
 */
export type M4 = Float32Array;
export const M = {
  id: (): M4 => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
  t: (x: number, y: number, z = 0): M4 => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  s: (x: number, y = x, z = 1): M4 => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]),
  rx: (d: number): M4 => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  ry: (d: number): M4 => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  rz: (d: number): M4 => { const a = (d * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
  x: (...ms: M4[]): M4 => ms.reduce((a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) o[c * 4 + l] = a[l] * b[c * 4] + a[4 + l] * b[c * 4 + 1] + a[8 + l] * b[c * 4 + 2] + a[12 + l] * b[c * 4 + 3]; return o; }),
  p: (m: M4, x: number, y: number, z = 0): [number, number, number] => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]],
};
/** Caméra : regarde (x,y,z) depuis `dist`, tournée de `lacet` (gauche-droite), `site` (haut-bas, positif = vue de dessus), `roulis`. focale = dist par défaut : 1 px = 1 px au point visé. */
export type Cam = { x: number; y: number; z?: number; dist: number; focale?: number; lacet?: number; site?: number; roulis?: number; dx?: number; dy?: number };
export const vueDe = (c: Cam): M4 => M.x(M.t(0, 0, -c.dist), M.rz(-(c.roulis ?? 0)), M.rx(c.site ?? 0), M.ry(-(c.lacet ?? 0)), M.t(-c.x, -c.y, -(c.z ?? 0)));
/** matrix3d CSS qui pose un élément de l × h px exactement sur une feuille : le texte du DOM épouse la matière. */
export const css3d = (c: Cam, m: M4, l: number, h: number): string => {
  const F = c.focale ?? c.dist, V = M.x(vueDe(c), m, M.t(-l / 2, h / 2), M.s(1, -1)), o: number[] = [], X = 960 + (c.dx ?? 0), Y = 540 - (c.dy ?? 0);
  for (let k = 0; k < 4; k++) { const [x, y, z] = [V[k * 4], V[k * 4 + 1], V[k * 4 + 2]]; o.push(F * x - X * z, -F * y - Y * z, k === 2 ? 1 : 0, -z); }
  return `matrix3d(${o.map((v) => v.toFixed(7)).join(",")})`;
};
/** Point du monde → pixel d'écran (origine en haut à gauche) et échelle locale. */
export const ecran = (c: Cam, q: [number, number, number]) => { const [x, y, z] = M.p(vueDe(c), ...q), k = (c.focale ?? c.dist) / -z; return { x: 960 + (c.dx ?? 0) + x * k, y: 540 - (c.dy ?? 0) - y * k, k }; };

export type RVB = [number, number, number];
export const rvb = (h: string): RVB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as RVB;
export type Feuille = {
  m: M4; l: number; h: number; /** rayon des coins, épaisseur */ r?: number; e?: number;
  /** dégradé : numéro de l'image dans omega6/art, intensité 0..1, cadrage [décalage x, y, zoom, rotation] et temps (il coule lentement) */ art?: number; artA?: number; artCadre?: [number, number, number, number]; artT?: number; /** flou du dégradé, en niveaux de réduction */ artFlou?: number;
  /** teinte unie, mélangée par-dessus le dégradé */ teinte?: RVB; teinteA?: number;
  /** lait : voile blanc */ voile?: number;
  /** adoucit le contenu en mouvement (calculé par `flou.ts`) */ doux?: number;
  /** image posée dessus (omega6/tex/<nom>.webp), son opacité, son flou (niveaux) */ contenu?: string; contenuA?: number; contenuFlou?: number; /** portion de l'image montrée [x0,y0,x1,y1] */ contenuCadre?: [number, number, number, number];
  /** second état du même contenu : mix2 (0..1) le découvre de gauche à droite, sans fondu */ contenu2?: string; mix2?: number;
  /** flou de l'arrière-plan vu à travers, en px ; 0 = simple transparence */ givre?: number;
  /** densité du verre : ce qui reste visible derrière = 1 − corps */ corps?: number; opac?: number; /** bords flous, en px */ flou?: number; lisere?: number; ombre?: { a: number; d: [number, number, number]; flou: number; c?: RVB; k?: number };
  /** part de soleil projeté */ lum?: number; /** assombrit ou éclaircit la face */ jour?: number; /** reflet qui balaie la feuille : position 0..1, force */ reflet?: [number, number]; /** filet coloré à gauche : largeur, couleur */ filet?: [number, RVB, number?];
  /** feuille opaque : ce qu'elle cache n'est même pas calculé (piles) */ plein?: boolean;
  /** masque : la feuille n'existe que de 0 à `coupe` (fraction de la largeur) */ coupe?: number;
};
export type Fond = {
  /** papier : centre, bas gauche, haut droite, bas droite, haut gauche */ papier: [RVB, RVB, RVB, RVB, RVB]; /** ciel très flou pris dans un dégradé : numéro, force */ ciel?: [number, number, number?]; lum?: number;
  /** photo du bureau : zoom, point visé (fractions), éclairage 0..n, opacité, voile blanc */ photo?: { z: number; x: number; y: number; jour: number; a: number; blanc?: number; flou?: number };
  photo2?: { nom: string; x: number; y: number; z: number; a: number; flou?: number };
};
/** `soleil` : force de la lumière projetée, déplacement et échelle du feuillage. */
export type Scene = { cam: Cam; fond: Fond; feuilles: Feuille[]; soleil?: { force: number; x: number; y: number; k?: number; t: number; c?: RVB }; /** voile final */ blanc?: number; blancC?: RVB };

const VS = `#version 300 es
in vec3 a; in vec3 n; uniform mat4 V, O; uniform vec4 P; uniform vec2 D; out vec3 vL, vW, vN; 
void main(){ vec4 w = O*vec4(a,1.); vL=a; vW=w.xyz; vN=mat3(O)*n; vec4 q=V*w; gl_Position=vec4(q.x*P.x - D.x*q.z, q.y*P.y - D.y*q.z, -q.z-100., -q.z); }`;
const COMMUN = `#version 300 es
precision highp float; precision highp sampler2D; in vec3 vL, vW, vN; out vec4 o;
uniform vec2 R, T; uniform float ray, aa, opac, artA, artFlou, artT, teinteA, voile, corps, givre, lisere, lum, jour, ombreF, ombreA, cA, cFlou, doux, mix2, coupe; uniform vec4 cad, cCad; uniform vec3 teinte, ombreC, sC; uniform vec4 sol; uniform vec2 refl; uniform vec4 filet; uniform float filetA;
uniform sampler2D art, fond, net, contenu, contenu2, gobo; uniform int aCont, aCont2;
float sdf(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
/* le soleil : on suit le rayon jusqu'au point, deux feuilles à des profondeurs différentes reçoivent donc deux morceaux différents du feuillage */
float soleil(vec3 p){ vec2 g = vec2(p.x + p.z*.62, p.y - p.z*.40)/(1500.*sol.w) + sol.xy; float t=sol.z; vec2 v = vec2(sin(t*.9+g.y*7.)+.5*sin(t*1.7+g.x*11.), cos(t*.7+g.x*6.)*.7)*.0065; return textureLod(gobo, g+v, 1.6).r; }
vec3 eclaire(vec3 c, vec3 p, float k){ float s=soleil(p); vec3 omb = c*vec3(.952,.93,.945); vec3 cl = 1.-(1.-c)*(1.-sC*.24); float y=dot(cl,vec3(.3,.6,.1)); cl = clamp(y+(cl-y)*1.22,0.,1.); return mix(c, mix(omb, cl, s), k); }
vec3 matiere(vec2 p){ vec2 u = p/T.x; float c=cos(cad.w), s=sin(cad.w); u = mat2(c,-s,s,c)*u/cad.z; u += vec2(sin(artT*.31+u.y*3.1),cos(artT*.27+u.x*2.6))*.045; return textureLod(art, vec2(.5+u.x+cad.x, .5-u.y*1.6+cad.y), artFlou).rgb; }`;
const FACE = COMMUN + `
void main(){
  vec2 p=vL.xy; float d=sdf(p, T*.5, ray); float w=length(vec2(dFdx(d),dFdy(d)))*.75; float bord=max(w, aa); float cov = aa>0.6 ? 1.-smoothstep(-aa,aa,d) : clamp(.5-d/(2.*w),0.,1.);
  if(cov<=0.) discard; vec2 sc=gl_FragCoord.xy/R; vec2 uv=vec2(p.x/T.x+.5, .5-p.y/T.y);
  vec3 mat = matiere(p); vec3 c; float a;
  float b = exp(-max(-d,0.)/ (6.+w)); 
  if(givre>0.){ vec2 pousse = normalize(p/T+1e-5)*b*vec2(-.004,-.006); vec3 dessous=texture(fond, sc+pousse).rgb; c = mix(dessous, mat, artA*corps); c = mix(c, teinte, teinteA*corps); c = mix(c, vec3(1.), voile); a=1.; }
  else { c = mix(mat, teinte, teinteA); if(artA<=0.) c=teinte; c = mix(c, vec3(1.), voile); a=corps; }
  c = eclaire(c, vW, lum); c *= jour;
  if(filetA>0.){ float fx = 1.-smoothstep(-w,w, (p.x+T.x*.5)-filet.x); c=mix(c, filet.yzw, fx*filetA); a=max(a,fx*filetA); }
  if(aCont==1){ vec2 q=mix(cCad.xy,cCad.zw,uv); vec4 k = cFlou>0. ? textureLod(contenu,q,cFlou) : texture(contenu,q,doux); if(aCont2==1){ vec4 k2=cFlou>0.?textureLod(contenu2,q,cFlou):texture(contenu2,q,doux); float e=mix2*1.15-.075; k=mix(k,k2,1.-smoothstep(e-.03,e+.03,uv.x));} k*=cA; k.rgb = mix(k.rgb, eclaire(k.rgb/max(k.a,.001), vW, lum*.7)*k.a, step(.001,k.a)); float a0=a; a = k.a + a0*(1.-k.a); c = (k.rgb*jour + c*a0*(1.-k.a))/max(a,.001); }
  /* reflet doux en travers, puis filet de lumière sur l'arête */
  float rf = exp(-pow((uv.x*.8+uv.y*.35-refl.x)*4.2,2.))*refl.y; c += (1.-c)*rf; 
  float li = exp(-pow((d+1.1*max(1.,w))/max(.9,w*1.1),2.))*lisere*(.65+.35*smoothstep(-.5,.5,p.y/T.y)); c = mix(c, vec3(1.), li); a=max(a, li);
  if(coupe<1.) cov*=1.-smoothstep(coupe-.004,coupe,uv.x);
  a*=cov*opac; o=vec4(c*a,a);
}`;
const TRANCHE = COMMUN + `
void main(){ vec3 n=normalize(vN); vec2 sc=gl_FragCoord.xy/R; vec3 dessous = textureLod(fond, sc, 0.).rgb; vec3 mat=matiere(vL.xy*.98); vec3 c = givre>0. ? mix(dessous, mat, clamp(artA*1.05,0.,1.)*max(corps,.55)) : mat; if(artA<=0.) c = givre>0. ? mix(dessous,teinte,max(corps,.5)) : teinte; c = mix(c, teinte, teinteA*.8);
  float haut = n.y*.5+.5, cote = n.x*.5+.5; c = mix(c, vec3(1.), voile*.7+.10+.42*haut*haut); c *= mix(.86, 1.03, haut)*mix(1.0,.96,cote); c = eclaire(c, vW, lum); c *= jour; o=vec4(c*opac*max(corps, givre>0.?1.:corps), opac*(givre>0.?1.:corps)); }`;
const OMBRE = COMMUN + `
void main(){ float d=sdf(vL.xy, T*.5-ombreF*.35, ray+ombreF*.3); float q=clamp(.5-d/(2.*ombreF),0.,1.); q=q*q*(3.-2.*q); float a=q*ombreA; o=vec4(ombreC*a,a); }`;
const CACHE = `#version 300 es
precision mediump float; out vec4 o; void main(){ o=vec4(0.); }`;
const VQ = `#version 300 es
in vec3 a; out vec2 u; void main(){ u=a.xy*.5+.5; gl_Position=vec4(a.xy,0.,1.); }`;
const FOND = `#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform vec3 p0,p1,p2,p3,p4,sC; uniform vec4 ciel, ph, ph2, sol; uniform vec4 phb; uniform float lum, k01; uniform sampler2D art, gobo, f0, f1, f2, j0, j1, f3;
float g(vec2 p){ vec2 q=vec2((p.x-.5)*1920.,(p.y-.5)*1080.); vec2 g=vec2(q.x-560.,q.y+360.)/(1500.*sol.w)+sol.xy; float t=sol.z; vec2 v=vec2(sin(t*.9+g.y*7.)+.5*sin(t*1.7+g.x*11.),cos(t*.7+g.x*6.)*.7)*.0065; return (textureLod(gobo,g+v,3.).r+textureLod(gobo,g+v+vec2(.008,.004),3.).r+textureLod(gobo,g+v+vec2(-.006,.008),3.).r)/3.; }
vec4 prend(sampler2D s, vec2 p, vec4 c, float l){ return textureLod(s,(p-c.xy)/(c.zw-c.xy),l); }
void main(){ float x=u.x,y=u.y; vec3 c=p0; c=mix(c,p1,smoothstep(.95,0.,length((u-vec2(0.,.0))*vec2(1.15,.9)))); c=mix(c,p2,smoothstep(.95,0.,length((u-vec2(1.,1.))*vec2(1.15,.9)))); c=mix(c,p3,smoothstep(.95,0.,length((u-vec2(1.,0.))*vec2(1.1,.95)))); c=mix(c,p4,smoothstep(.95,0.,length((u-vec2(0.,1.))*vec2(1.1,.95))));
  if(ciel.y>0.){ vec2 w=vec2(x*.8+.1+ciel.z*.02+sin(ciel.z*.2+y*3.)*.03,(1.-y)*.7+.12+sin(ciel.z*.17+x*2.)*.03); vec3 k=textureLod(art,w,4.2).rgb; k=mix(k,vec3(1.,.985,.972),ciel.w); c=mix(c,k,ciel.y); }
  float s=g(u); c=mix(c, mix(c*vec3(.945,.948,.968), 1.-(1.-c)*(1.-sC*.38), s), lum);
  if(ph.w>0.){ vec2 v=vec2(u.x,1.-u.y); vec2 p=ph.xy+(v-.5)/ph.z; vec3 k; float l=phb.y; vec4 c1=vec4(.507,.4854,.757,.7354), c2=vec4(.60075,.57915,.66325,.64165);
    k=textureLod(f0,p,max(0.,l)).rgb; vec2 m1=min(p-c1.xy,c1.zw-p), m2=min(p-c2.xy,c2.zw-p); float a1=smoothstep(.0,.012,min(m1.x,m1.y))*smoothstep(1.02,1.5,ph.z), a2=smoothstep(.0,.004,min(m2.x,m2.y))*smoothstep(4.,7.,ph.z); if(a1>0.) k=mix(k,prend(f1,p,c1,0.).rgb,a1); if(a2>0.) k=mix(k,prend(f2,p,c2,0.).rgb,a2);
    /* cartes de lumière, en logarithme : de 0,3 à 1,9 */ vec3 r=exp2(mix(textureLod(j0,p,0.).rgb,textureLod(j1,p,0.).rgb,k01)*2.7-1.75); vec3 kl=pow(k,vec3(2.2))*pow(r,vec3(2.2)); k=pow(min(kl/(1.+max(kl-.75,0.)*.6),1.),vec3(1./2.2)); k=mix(k,vec3(1.,.992,.984),phb.x); c=mix(c,k,ph.w); }
  if(ph2.w>0.){ vec2 v=vec2(u.x,1.-u.y); vec3 k=textureLod(f3, ph2.xy+(v-.5)/ph2.z, phb.z).rgb; c=mix(c,k,ph2.w); }
  o=vec4(c,1.); }`;
const COPIE = `#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform sampler2D s; uniform vec2 px; uniform float k; void main(){ o=(texture(s,u+px*vec2(-1.,-1.))+texture(s,u+px*vec2(1.,-1.))+texture(s,u+px*vec2(-1.,1.))+texture(s,u+px*vec2(1.,1.)))*.25*k; }`;
const GAUSS = `#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform sampler2D s; uniform vec2 px; uniform float sig; void main(){ vec4 c=vec4(0.); float t=0.; for(int i=-7;i<=7;i++){ float x=float(i)*1.5; float w=exp(-x*x/(2.*sig*sig)); c+=texture(s,clamp(u+px*x,.002,.998))*w; t+=w; } o=c/t; }`;
const FINAL = `#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform sampler2D s; uniform float t, bl; uniform vec3 blc; 
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33+t); return fract((q.x+q.y)*q.z); }
void main(){ vec3 c=texture(s,u).rgb; c=mix(c,blc,bl); vec2 p=gl_FragCoord.xy; float n=(h(p+t*7.)+h(p*1.31+19.+t*3.)-1.); float y=dot(c,vec3(.3,.6,.1)); c+=n*(.010+.016*(1.-y)); o=vec4(c,1.); }`;

type Cible = { fb: WebGLFramebuffer; tx: WebGLTexture; l: number; h: number };
export class Verre {
  gl: WebGL2RenderingContext; L: number; H: number; pr: Record<string, WebGLProgram> = {}; un: Map<WebGLProgram, Record<string, WebGLUniformLocation | null>> = new Map();
  tx = new Map<string, WebGLTexture>(); quad: WebGLVertexArrayObject; murs = new Map<string, { v: WebGLVertexArrayObject; n: number }>(); ms: WebGLFramebuffer; uni: Cible; cur: { fb: WebGLFramebuffer; tx: WebGLTexture | null }; decale: [number, number] = [0, 0]; plein: Cible; paysage: Cible; paysagePret = false; q2: Cible; q4: Cible; q4b: Cible; acc: Cible; noir: WebGLTexture; anis: number;
  constructor(cv: HTMLCanvasElement) {
    const gl = cv.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true, alpha: false, powerPreference: "high-performance" })!; this.gl = gl; this.L = cv.width; this.H = cv.height;
    gl.getExtension("EXT_color_buffer_float"); gl.getExtension("OES_texture_float_linear"); const x = gl.getExtension("EXT_texture_filter_anisotropic"); this.anis = x ? Math.min(8, gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 0;
    for (const [n, v, f] of [["face", VS, FACE], ["tranche", VS, TRANCHE], ["ombre", VS, OMBRE], ["cache", VS, CACHE], ["fond", VQ, FOND], ["copie", VQ, COPIE], ["gauss", VQ, GAUSS], ["final", VQ, FINAL]] as const) this.pr[n] = this.prog(v, f, n);
    this.quad = this.vao(new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]));
    const rb = gl.createRenderbuffer()!; gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, 4, gl.RGBA8, this.L, this.H); this.ms = gl.createFramebuffer()!; gl.bindFramebuffer(gl.FRAMEBUFFER, this.ms); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rb); const rz = gl.createRenderbuffer()!; gl.bindRenderbuffer(gl.RENDERBUFFER, rz); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, 4, gl.DEPTH_COMPONENT24, this.L, this.H); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rz);
    // cible à un seul échantillon, pour les images floues : chaque instant est décalé d'une fraction de point, la moyenne lisse les bords
    this.uni = this.cible(1); const ru = gl.createRenderbuffer()!; gl.bindRenderbuffer(gl.RENDERBUFFER, ru); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, this.L, this.H); gl.bindFramebuffer(gl.FRAMEBUFFER, this.uni.fb); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, ru); this.cur = { fb: this.ms, tx: null };
    this.paysage = this.cible(4, true); this.plein = this.cible(1); this.q2 = this.cible(2); this.q4 = this.cible(4); this.q4b = this.cible(4); this.acc = this.cible(1, true);
    this.noir = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, this.noir); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 128, 255]));
  }
  prog(v: string, f: string, nom: string) { const gl = this.gl, p = gl.createProgram()!; for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(nom + " : " + gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.bindAttribLocation(p, 0, "a"); gl.bindAttribLocation(p, 1, "n"); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(nom + " : " + gl.getProgramInfoLog(p)); this.un.set(p, {}); return p; }
  u(p: WebGLProgram, n: string) { const c = this.un.get(p)!; return n in c ? c[n] : (c[n] = this.gl.getUniformLocation(p, n)); }
  vao(d: Float32Array, normales = false) { const gl = this.gl, v = gl.createVertexArray()!; gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); const pas = normales ? 24 : 12; gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, pas, 0); if (normales) { gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, pas, 12); } gl.bindVertexArray(null); return v; }
  cible(k: number, flottant = false): Cible { const gl = this.gl, l = Math.ceil(this.L / k), h = Math.ceil(this.H / k), tx = gl.createTexture()!, fb = gl.createFramebuffer()!; gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, flottant ? gl.RGBA16F : gl.RGBA8, l, h, 0, gl.RGBA, flottant ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tx, 0); return { fb, tx, l, h }; }
  /** `repete` : miroir, pour les dégradés et le feuillage. */
  charge(nom: string, im: TexImageSource, repete = false) { const gl = this.gl, t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); const w = repete ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); if (this.anis && !repete) gl.texParameterf(gl.TEXTURE_2D, 0x84fe, this.anis); this.tx.set(nom, t); }
  lie(p: WebGLProgram, n: string, u: number, t: WebGLTexture | undefined) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t ?? this.noir); gl.uniform1i(this.u(p, n), u); }
  mur(l: number, h: number, r: number, e: number) {
    const cle = `${l.toFixed(1)}|${h.toFixed(1)}|${r}|${e.toFixed(2)}`; let g = this.murs.get(cle); if (g) return g; if (this.murs.size > 400) { this.murs.forEach((x) => this.gl.deleteVertexArray(x.v)); this.murs.clear(); }
    const pts: [number, number, number, number][] = [], N = 6, rr = Math.max(r, 0.01); for (let c = 0; c < 4; c++) for (let i = 0; i <= N; i++) { const a = ((c + i / N) * Math.PI) / 2, nx = Math.cos(a), ny = Math.sin(a), cx = (c === 0 || c === 3 ? 1 : -1) * (l / 2 - rr), cy = (c < 2 ? 1 : -1) * (h / 2 - rr); pts.push([cx + nx * rr, cy + ny * rr, nx, ny]); }
    const d: number[] = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], A = [a[0], a[1], 0, a[2], a[3], 0], A2 = [a[0], a[1], -e, a[2], a[3], 0], B = [b[0], b[1], 0, b[2], b[3], 0], B2 = [b[0], b[1], -e, b[2], b[3], 0]; d.push(...A, ...A2, ...B, ...B, ...A2, ...B2); }); g = { v: this.vao(new Float32Array(d), true), n: d.length / 6 }; this.murs.set(cle, g); return g;
  }
  passe(p: WebGLProgram, c: Cible | null, s: WebGLTexture, reg: () => void) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, c ? c.fb : null); gl.viewport(0, 0, c ? c.l : this.L, c ? c.h : this.H); gl.useProgram(p); this.lie(p, "s", 0, s); reg(); gl.bindVertexArray(this.quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  /** Dépoli : photographie ce qui est déjà peint, l'adoucit, et le garde pour la feuille suivante. */
  depoli(rayon: number, boite: [number, number, number, number]) {
    const gl = this.gl, [x0, y0, x1, y1] = boite, mg = rayon * 3 + 8, z = (k: number) => { const a = Math.max(0, Math.floor((x0 - mg) / k)), b = Math.max(0, Math.floor((y0 - mg) / k)); gl.scissor(a, b, Math.max(1, Math.ceil((x1 + mg) / k) - a), Math.max(1, Math.ceil((y1 + mg) / k) - b)); };
    gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST); if (!this.cur.tx) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.plein.fb); gl.enable(gl.SCISSOR_TEST); z(1); gl.blitFramebuffer(0, 0, this.L, this.H, 0, 0, this.L, this.H, gl.COLOR_BUFFER_BIT, gl.NEAREST); } gl.enable(gl.SCISSOR_TEST);
    z(2); this.passe(this.pr.copie, this.q2, this.cur.tx ?? this.plein.tx, () => { gl.uniform2f(this.u(this.pr.copie, "px"), .5 / this.L, .5 / this.H); gl.uniform1f(this.u(this.pr.copie, "k"), 1); });
    z(4); this.passe(this.pr.copie, this.q4, this.q2.tx, () => gl.uniform2f(this.u(this.pr.copie, "px"), .5 / this.q2.l, .5 / this.q2.h));
    const sg = Math.max(.6, rayon / 4); for (const [s, d, a, b] of [[this.q4, this.q4b, 1, 0], [this.q4b, this.q4, 0, 1]] as const) this.passe(this.pr.gauss, d, s.tx, () => { gl.uniform2f(this.u(this.pr.gauss, "px"), (a / this.q4.l) * Math.max(1, sg / 3.4), (b / this.q4.h) * Math.max(1, sg / 3.4)); gl.uniform1f(this.u(this.pr.gauss, "sig"), Math.min(sg, 3.4) * 1.0); });
    gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, this.cur.fb); gl.viewport(0, 0, this.L, this.H); gl.enable(gl.BLEND);
  }
  peint(sc: Scene) {
    const gl = this.gl, S = sc.soleil ?? { force: 0, x: 0, y: 0, t: 0 }, sC = S.c ?? [1, .93, .84], pf = this.pr.fond, F = sc.fond, K = this.L / 1920; // sans photo, le fond n'est que du flou : on le calcule une fois par image au quart, et on l'agrandit
    const net = (F.photo?.a ?? 0) > 0 || (F.photo2?.a ?? 0) > 0, c0 = net ? { fb: this.cur.fb, l: this.L, h: this.H } : this.paysage; gl.bindFramebuffer(gl.FRAMEBUFFER, c0.fb); gl.viewport(0, 0, c0.l, c0.h); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
    if (net || !this.paysagePret) {
    gl.useProgram(pf); F.papier.forEach((c, i) => gl.uniform3f(this.u(pf, "p" + i), ...c)); gl.uniform4f(this.u(pf, "sol"), S.x, S.y, S.t, S.k ?? 1); gl.uniform3f(this.u(pf, "sC"), ...(sC as RVB)); gl.uniform1f(this.u(pf, "lum"), (F.lum ?? 0) * S.force); this.lie(pf, "gobo", 0, this.tx.get("gobo"));
    gl.uniform4f(this.u(pf, "ciel"), 0, F.ciel?.[1] ?? 0, S.t, F.ciel?.[2] ?? .45); this.lie(pf, "art", 1, this.tx.get(`art${F.ciel?.[0] ?? 0}`));
    const ph = F.photo; gl.uniform4f(this.u(pf, "ph"), ph?.x ?? .5, ph?.y ?? .5, ph?.z ?? 1, ph?.a ?? 0); gl.uniform4f(this.u(pf, "phb"), ph?.blanc ?? 0, ph?.flou ?? 0, F.photo2?.flou ?? 0, 0); gl.uniform4f(this.u(pf, "ph2"), F.photo2?.x ?? .5, F.photo2?.y ?? .5, F.photo2?.z ?? 1, F.photo2?.a ?? 0);
    const j = Math.max(0, ph?.jour ?? 0), j0 = Math.floor(j); gl.uniform1f(this.u(pf, "k01"), j - j0); ["bureau0", "bureau1", "bureau2"].forEach((n, i) => this.lie(pf, "f" + i, 2 + i, this.tx.get(n))); this.lie(pf, "j0", 5, this.tx.get(`jour${j0}`)); this.lie(pf, "j1", 6, this.tx.get(`jour${j0 + 1}`) ?? this.tx.get(`jour${j0}`)); this.lie(pf, "f3", 7, F.photo2 ? this.tx.get(F.photo2.nom) : undefined);
    gl.bindVertexArray(this.quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    if (!net) { this.paysagePret = true; const p = this.pr.copie; this.passe(p, { ...this.uni, fb: this.cur.fb }, this.paysage.tx, () => { gl.uniform2f(this.u(p, "px"), 0, 0); gl.uniform1f(this.u(p, "k"), 1); }); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const V = vueDe(sc.cam), foc = sc.cam.focale ?? sc.cam.dist, D: [number, number] = [(sc.cam.dx ?? 0) / 960 + (this.decale[0] * 2) / this.L, (sc.cam.dy ?? 0) / 540 + (this.decale[1] * 2) / this.H];
    // première passe : les feuilles opaques posent leur profondeur (un cheveu en retrait, coins évités) ; plus rien ne se calcule derrière elles
    const pleins = sc.feuilles.filter((a) => a.plein && (a.opac ?? 1) >= 1), z = pleins.length > 0;
    if (z) { const p = this.pr.cache; gl.useProgram(p); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LESS); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT); gl.colorMask(false, false, false, false); gl.uniformMatrix4fv(this.u(p, "V"), false, V); gl.uniform4f(this.u(p, "P"), foc / 960, foc / 540, 0, 0); gl.uniform2f(this.u(p, "D"), ...D); for (const a of pleins) { const i = (a.r ?? 6) * 0.3 + 2; gl.uniformMatrix4fv(this.u(p, "O"), false, M.x(a.m, M.t(0, 0, -0.8))); this.carre(a.l / 2 - i, a.h / 2 - i); } gl.colorMask(true, true, true, true); gl.depthMask(false); gl.depthFunc(gl.LEQUAL); }
    for (const a of sc.feuilles) {
      if ((a.opac ?? 1) <= .001 || a.l < .5 || a.h < .5) continue;
      const r = a.r ?? 6, fl = a.flou ?? 0, e = a.e ?? 0, mg = fl * 1.5 + 2, coins = [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([x, y]) => [0, -e].map((z) => ecran(sc.cam, M.p(a.m, x * (a.l / 2 + mg), y * (a.h / 2 + mg), z)))), derriere = coins.some((c) => c.k <= 0); if (derriere) continue;
      const bx: [number, number, number, number] = [Math.min(...coins.map((c) => c.x)) * K, this.H - Math.max(...coins.map((c) => c.y)) * K, Math.max(...coins.map((c) => c.x)) * K, this.H - Math.min(...coins.map((c) => c.y)) * K]; const hors = bx[2] < 0 || bx[3] < 0 || bx[0] > this.L || bx[1] > this.H;
      const regle = (p: WebGLProgram, O: M4) => {
        gl.useProgram(p); gl.uniformMatrix4fv(this.u(p, "V"), false, V); gl.uniformMatrix4fv(this.u(p, "O"), false, O); gl.uniform4f(this.u(p, "P"), foc / 960, foc / 540, 0, 0); gl.uniform2f(this.u(p, "D"), ...D); const n = (k: string, v: number) => gl.uniform1f(this.u(p, k), v);
        gl.uniform2f(this.u(p, "R"), this.L, this.H); gl.uniform2f(this.u(p, "T"), a.l, a.h); n("ray", Math.min(r, a.l / 2, a.h / 2)); n("aa", fl); n("opac", a.opac ?? 1); n("artA", a.art === undefined ? 0 : a.artA ?? 1); n("artFlou", a.artFlou ?? 0); n("artT", a.artT ?? S.t); n("teinteA", a.teinte ? a.teinteA ?? 1 : 0); gl.uniform3f(this.u(p, "teinte"), ...(a.teinte ?? [1, 1, 1])); n("voile", a.voile ?? 0); n("corps", a.corps ?? 1); n("givre", a.givre ?? 0); n("lisere", a.lisere ?? .6); n("lum", (a.lum ?? 1) * S.force); n("jour", a.jour ?? 1); n("coupe", a.coupe ?? 1);
        gl.uniform4f(this.u(p, "cad"), ...(a.artCadre ?? [0, 0, 1, 0])); gl.uniform4f(this.u(p, "sol"), S.x, S.y, S.t, S.k ?? 1); gl.uniform3f(this.u(p, "sC"), ...(sC as RVB)); gl.uniform2f(this.u(p, "refl"), ...(a.reflet ?? [0, 0])); gl.uniform4f(this.u(p, "filet"), a.filet?.[0] ?? 0, ...(a.filet?.[1] ?? [0, 0, 0])); n("filetA", a.filet ? a.filet[2] ?? 1 : 0);
        this.lie(p, "art", 0, this.tx.get(`art${a.art ?? 0}`)); this.lie(p, "fond", 1, this.q4.tx); this.lie(p, "gobo", 2, this.tx.get("gobo"));
      };
      if (a.ombre && a.ombre.a > 0) { const o = a.ombre, p = this.pr.ombre, O = M.x(M.t(...o.d), a.m); regle(p, M.x(O, M.s((a.l / 2 + o.flou * 1.2) * (o.k ?? 1), (a.h / 2 + o.flou * 1.2) * (o.k ?? 1)))); /* vL doit rester en px */ gl.useProgram(this.pr.ombre); this.dessineOmbre(p, O, a, o); }
      if (hors) continue;
      if ((a.givre ?? 0) > 0) { gl.disable(gl.DEPTH_TEST); this.depoli((a.givre ?? 0) * K, bx); if (z) gl.enable(gl.DEPTH_TEST); }
      if (e > 0) { const p = this.pr.tranche, g = this.mur(a.l, a.h, Math.min(r, a.l / 2, a.h / 2), e); regle(p, a.m); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW); gl.bindVertexArray(g.v); gl.drawArrays(gl.TRIANGLES, 0, g.n); gl.disable(gl.CULL_FACE); }
      const p = this.pr.face; regle(p, a.m); const c1 = a.contenu ? this.tx.get(a.contenu) : undefined, c2 = a.contenu2 ? this.tx.get(a.contenu2) : undefined; gl.uniform1i(this.u(p, "aCont"), c1 && (a.contenuA ?? 1) > 0 ? 1 : 0); gl.uniform1i(this.u(p, "aCont2"), c2 ? 1 : 0); this.lie(p, "contenu", 3, c1); this.lie(p, "contenu2", 4, c2); gl.uniform1f(this.u(p, "cA"), a.contenuA ?? 1); gl.uniform1f(this.u(p, "cFlou"), a.contenuFlou ?? 0); gl.uniform1f(this.u(p, "doux"), a.doux ?? -0.35); gl.uniform1f(this.u(p, "mix2"), a.mix2 ?? 0); gl.uniform4f(this.u(p, "cCad"), ...(a.contenuCadre ?? [0, 0, 1, 1]));
      this.carre(a.l / 2 + mg, a.h / 2 + mg);
    }
    gl.disable(gl.DEPTH_TEST); gl.depthMask(true);
  }
  dyn?: { v: WebGLVertexArrayObject; b: WebGLBuffer };
  carre(x: number, y: number) { const gl = this.gl; if (!this.dyn) { const v = gl.createVertexArray()!, b = gl.createBuffer()!; gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, 48, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0); this.dyn = { v, b }; } gl.bindVertexArray(this.dyn.v); gl.bindBuffer(gl.ARRAY_BUFFER, this.dyn.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array([-x, -y, 0, x, -y, 0, -x, y, 0, x, y, 0])); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  dessineOmbre(p: WebGLProgram, O: M4, a: Feuille, o: NonNullable<Feuille["ombre"]>) { const gl = this.gl; gl.uniformMatrix4fv(this.u(p, "O"), false, O); gl.uniform1f(this.u(p, "ombreF"), o.flou); gl.uniform1f(this.u(p, "ombreA"), o.a * (a.opac ?? 1)); gl.uniform3f(this.u(p, "ombreC"), ...(o.c ?? [.36, .40, .56])); this.carre(a.l / 2 + o.flou * 1.2, a.h / 2 + o.flou * 1.2); }
  /** filtrage des textures en biais : fin sur une image nette, réduit quand l'image est moyennée de toute façon */
  fin = -1; nbF = 0; finesse(k: number) { const gl = this.gl; if (!this.anis || (k === this.fin && this.nbF === this.tx.size)) return; this.fin = k; this.nbF = this.tx.size; this.tx.forEach((t, n) => { if (/^(art|gobo|jour|bureau)/.test(n)) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameterf(gl.TEXTURE_2D, 0x84fe, k); }); }
  /** Rend une image ; plusieurs scènes = un vrai flou de mouvement (moyenne des instants). */
  rend(scenes: Scene[], graine: number) {
    const gl = this.gl, n = scenes.length, uni = n >= 4; this.paysagePret = false; this.cur = uni ? { fb: this.uni.fb, tx: this.uni.tx } : { fb: this.ms, tx: null }; this.finesse(n >= 12 ? 2 : this.anis);
    scenes.forEach((s, i) => { this.decale = uni ? [(i * 0.618034) % 1 - 0.5, (i + 0.5) / n - 0.5] : [0, 0]; this.peint(s); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND); if (!uni) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.plein.fb); gl.blitFramebuffer(0, 0, this.L, this.H, 0, 0, this.L, this.H, gl.COLOR_BUFFER_BIT, gl.NEAREST); }
      if (n > 1) { if (i === 0) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.acc.fb); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); this.passe(this.pr.copie, this.acc, uni ? this.uni.tx : this.plein.tx, () => { gl.uniform2f(this.u(this.pr.copie, "px"), 0, 0); gl.uniform1f(this.u(this.pr.copie, "k"), 1 / n); }); gl.disable(gl.BLEND); } });
    const d = scenes[Math.floor(n / 2)], p = this.pr.final; this.passe(p, null, n > 1 ? this.acc.tx : this.plein.tx, () => { gl.uniform1f(this.u(p, "t"), graine % 17); gl.uniform1f(this.u(p, "bl"), d.blanc ?? 0); gl.uniform3f(this.u(p, "blc"), ...(d.blancC ?? [1, 1, 1])); }); gl.finish();
  }
}
