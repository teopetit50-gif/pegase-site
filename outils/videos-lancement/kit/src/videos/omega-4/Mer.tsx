import React from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

/**
 * La mer de la vidéo 4, calculée image par image : ciel photographié (plaque CC0 étalonnée au couchant et au matin), eau dont chaque pixel
 * reflète ce ciel et les lumières posées dessus, faisceau de phare volumétrique. Unités en mètres, z vers l'horizon.
 */
export type Cam = { x: number; y: number; z: number; /** hauteur de l’horizon à l’écran (px, base 1080) */ h: number; /** focale (px) */ F: number; lacet?: number };
export type Feu = { x: number; y: number; z: number; /** 0..n */ i: number; c?: [number, number, number]; /** rayon du point, en m */ r?: number };
export type Phare = { x: number; y: number; z: number; /** direction, en radians (0 = vers l’horizon, π = vers nous) */ a: number; i: number; ouvre?: number };

export type Ronds = { x: number; z: number; /** âge en secondes */ t: number; i?: number };
export const BLANC: [number, number, number] = [1, 0.74, 0.44], ORANGE: [number, number, number] = [1, 0.36, 0.1];
/** Où tombe à l'écran un point du monde. e = pixels par mètre à cette distance. */
export const projette = (c: Cam, x: number, y: number, z: number) => {
  const s = Math.sin(-(c.lacet ?? 0)), k = Math.cos(-(c.lacet ?? 0)), dx = x - c.x, dz = z - c.z, X = dx * k + dz * s, Z = -dx * s + dz * k, e = c.F / Math.max(0.01, Z);
  return { x: 960 + X * e, y: c.h + (c.y - y) * e, e, z: Z };
};

const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FS = `#version 300 es
precision highp float; precision highp int;
uniform vec2 uR; uniform float uE, uT, uNuit, uJour, uExpo, uVoile; uniform vec3 uC; uniform vec3 uV; // uV: horizon, focale, lacet
uniform float uCalme; uniform sampler2D uCiel, uMatin; uniform int uN; uniform vec4 uL[72]; uniform vec4 uK[72]; uniform vec3 uP; uniform vec3 uA; uniform vec4 uO[8]; uniform int uM; // uA: angle, intensité, ouverture ; uO: x, z, âge (s), force
out vec4 o;
const vec3 FAIS = vec3(1., .70, .44);
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec3 bruit(vec2 x){ vec2 i = floor(x), f = fract(x), u = f*f*f*(f*(f*6.-15.)+10.), du = 30.*f*f*(f*(f-2.)+1.);
  float a = h21(i), b = h21(i+vec2(1,0)), c = h21(i+vec2(0,1)), d = h21(i+vec2(1,1));
  return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y, du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }
vec3 ciel(vec3 d, float lod){ float az = atan(d.x, d.z) * 1.55 + uV.z, el = degrees(asin(clamp(d.y, -1., 1.))) * 1.75;
  vec2 uv = vec2(.5 + az / radians(120.), clamp((45. - el) / 46., .004, .975)); uv.x = abs(uv.x); uv.x = 1. - abs(1. - uv.x);
  vec3 c = pow(textureLod(uCiel, uv, lod).rgb, vec3(2.2)); if (uJour > .001) c = mix(c, pow(textureLod(uMatin, uv, lod).rgb, vec3(2.2)), uJour);
  float bas = exp(-max(el, 0.) / 6.); vec3 n = mix(vec3(.46, .47, .66), vec3(.86, .60, .56), bas); return c * mix(vec3(1.), n, uNuit); }
// pentes de l'eau : houle, vagues, risées ; ce que le pixel ne peut plus montrer devient de la rugosité
vec2 eau(vec2 p, vec2 pied, out float rug){ vec2 s = vec2(0.); rug = 0.; float l = 17., a = .024; vec2 dir = vec2(.25, 1.);
  float rafale = .55 + .9 * bruit(p * vec2(.012, .028) + vec2(uT * .02, uT * .05)).x;
  for (int k = 0; k < 7; k++) { float fk = float(k), an = fk * 2.4; mat2 r = mat2(cos(.35*sin(an)), -sin(.35*sin(an)), sin(.35*sin(an)), cos(.35*sin(an)));
    vec2 q = r * p; q = vec2(q.x * .30, q.y) / l; float w = exp(-pow(pied.y / l * 1.9, 2.)); vec2 v = vec2(.12 * cos(an), .55 + .12 * sin(an)) * uT / sqrt(l) * 1.15;
    if (w > .004) { vec3 b = bruit(q + v + fk * 17.3); vec2 g = b.yz * vec2(.30, 1.) * a * uCalme * (k > 2 ? rafale : 1.); s += (g * r) * w; }
    rug += a * a * .32 * (1. - w * w); l *= .47; a *= (k < 3 ? 1.28 : 1.0); }
  for (int k = 0; k < uM; k++) { vec2 q = p - uO[k].xy; float r = length(q), front = uO[k].z * 2.6, la = .55 + uO[k].z * .22; float en = exp(-pow((r - front) / (la * 1.7), 2.)) * uO[k].w / (1. + r * .35); s += q / max(r, .05) * cos((r - front) * 6.283 / la) * en * .34 * exp(-pow(pied.y / la * 1.5, 2.)); }
  rug = rug * rafale * rafale * uCalme * uCalme + .00045; return s; }
void main(){
  vec2 px = vec2(gl_FragCoord.x, uR.y - gl_FragCoord.y) / uE; float H = uV.x, F = uV.y;
  vec3 d = normalize(vec3((px.x - 960.) / F, (H - px.y) / F, 1.)); vec3 dm = d; float cy = cos(uV.z), sy = sin(uV.z);
  dm = vec3(d.x * cy + d.z * sy, d.y, -d.x * sy + d.z * cy); // direction dans le monde
  vec3 col; float t = 1e5; vec3 P = vec3(0.); vec3 cadre = d; 
  if (d.y >= -1e-5) col = ciel(cadre, 0.);
  else { t = uC.y / -dm.y; P = uC + dm * t; t = min(t, 6000.); vec2 pied = vec2(t / F, t * t / (uC.y * F)); float rug; vec2 s = eau(P.xz, pied, rug);
    vec3 v = -dm; vec3 N = normalize(vec3(-s.x, 1., -s.y)); float sig = sqrt(rug); float nv = max(dot(N, v), 0.) + sig * .55;
    float fr = .02 + .98 * pow(1. - clamp(nv, 0., 1.), 5.); vec3 R = reflect(dm, normalize(N + vec3(0., 0., -sig * .8))); R.y = abs(R.y) + sig * .35;
    vec3 Rc = vec3(R.x * cy - R.z * sy, R.y, R.x * sy + R.z * cy);
    vec3 prof = mix(vec3(.300, .262, .310), vec3(.170, .360, .440), uJour) * mix(1., .60, uNuit); vec3 refl = ciel(normalize(Rc), 2.2 + 3. * clamp(sig * 9., 0., 1.));
    col = mix(prof, refl * mix(vec3(.90, .88, .90), vec3(.90, .95, .98), uJour), clamp(fr, 0., 1.)); 
    float brume = 1. - exp(-t / 1500.); col = mix(col, ciel(vec3(cadre.x, .012, cadre.z), 4.) * .86, brume * .42); col *= 1. - .08 * exp(-pow((t - 900.) / 700., 2.));
    for (int i = 0; i < uN; i++) { float I = uL[i].w; if (I < .004) continue; vec3 l = uL[i].xyz - P; float lar = 3. + abs(l.z) * .34; if (abs(l.x) > lar) continue;
      float d2 = dot(l, l); vec3 hv = normalize(l / sqrt(d2) + v); vec2 e = -hv.xz / hv.y - s; e.x *= .62; float g = rug * 1.2 + .0014;
      float D = exp(-dot(e, e) / (2. * g)) / g; col += uK[i].rgb * I * D * fr * .046 / (d2 + 3.0) * (uK[i].w > .3 ? 480. : 1.); }
    if (uA.y > .001) { vec3 b = vec3(sin(uA.x), 0., cos(uA.x)); vec3 q = P - vec3(uP.x, 0., uP.z); float w = dot(q, b); float r = 1.2 + max(w, 0.) * uA.z; float ro = length(q - b * w);
      float f = exp(-pow(ro / r, 2.) * 1.6) * smoothstep(-4., 12., w); vec3 l = uP - P; float d2 = dot(l, l); vec3 hv = normalize(l / sqrt(d2) + v); vec2 e = -hv.xz / hv.y - s; float g = rug + .004;
      float D = exp(-dot(e, e) / (2. * g)) / g; col += FAIS * uA.y * f * (D * fr * .10 / (1. + d2 * .0006) + .030 * (.6 + 1.2 * clamp(.5 + s.y * 9., 0., 1.)) / (1. + w * .012)); }
  }
  // le faisceau dans l'air
  if (uA.y > .001) { vec3 b = normalize(vec3(sin(uA.x), -.012, cos(uA.x))); vec3 w0 = uC - uP; float B = dot(dm, b), D = dot(dm, w0), E = dot(b, w0), den = max(1. - B * B, 1e-4);
    float u = (B * E - D) / den; u = clamp(u, 0., min(t, 900.)); vec3 A = uC + dm * u; float w = max(dot(A - uP, b), 0.); vec3 Q = uP + b * w; float ro = length(A - Q), r = .10 + .9 * (1. - exp(-w / 9.)) + w * uA.z;
    float g = exp(-pow(ro / r, 2.) * 2.1); float voile = .55 + .9 * bruit(vec2(A.x * .045 + A.z * .05 + uT * .12, A.y * .16 - uT * .05)).x * bruit(vec2(A.x * .016 - uT * .05, A.z * .02)).x * 2.;
    float c = -B; float ph = .22 / pow(1.6 - 1.36 * clamp(c, -1., 1.), 1.1); float ep = min(1. / sqrt(den), 7.);
    col += FAIS * vec3(1.) * uA.y * g * voile * ph * min(ep, 3.2) * 1.15 / (1. + w * .016);
    vec3 vs = normalize(uC - uP); float face = max(dot(b, vec3(vs.x, b.y, vs.z)), 0.); vec3 ds = uP - uC; vec2 sp = vec2(ds.x * cy - ds.z * sy, ds.x * sy + ds.z * cy); vec2 so = vec2(960. + F * sp.x / max(sp.y, .1), H - F * (uP.y - uC.y) / max(sp.y, .1));
    float dd = length((px - so) / vec2(1.25, 1.)); float ecl = pow(face, 420.); col += FAIS * uA.y * ecl * (16. * exp(-dd / 90.) + 2.6 * exp(-dd / 520.) + .62); col += FAIS * uA.y * pow(face, 14.) * .16 * exp(-dd / 500.); }
  for (int i = 0; i < uN; i++) { float I = uL[i].w; if (I < .004) continue; vec3 l = uL[i].xyz - uC; vec2 lp = vec2(l.x * cy - l.z * sy, l.x * sy + l.z * cy); if (lp.y < .2) continue; float e = F / lp.y; vec2 c = vec2(960. + lp.x * e, H - l.y * e); vec2 dq = px - c; float dd = length(dq); 
    float ray = max(uK[i].w * e, 1.3); if (dd > 620.) continue; float coeur = exp(-pow(dd / ray, 1.35) * 1.75); float halo = .085 / (1. + pow(dd / (ray * 2.2), 2.)) + .020 * exp(-dd / (ray * 8. + 10.)); halo *= smoothstep(620., 120., dd);
    col += uK[i].rgb * I * halo * 1.6 + mix(uK[i].rgb, vec3(1., .95, .86), .62) * I * coeur * 3.4; }
  float lu = dot(col, vec3(.3, .59, .11)); col = max(mix(vec3(lu), col, 1. + .22 * uNuit), 0.); col *= uExpo; vec2 vg = (px - vec2(960., 540.)) / vec2(1250., 900.); col *= 1. - .07 * smoothstep(.35, 1.4, length(vg));
  col = mix(col, vec3(.93, .80, .66), uVoile);
  float m = max(col.r, max(col.g, col.b)), mm = m < .78 ? m : .78 + .22 * (1. - exp(-(m - .78) / .22)); col *= mm / max(m, 1e-4); col = mix(col, vec3(mm) * vec3(1., .965, .90), smoothstep(.9, 7., m)); col = pow(max(col, 0.), vec3(1. / 2.2));
  col += (h21(gl_FragCoord.xy + fract(uT) * 311.) - .5) / 128.; o = vec4(col, 1.); }`;

type Gl = { gl: WebGL2RenderingContext; u: (n: string) => WebGLUniformLocation | null };
const plaques: Record<string, Promise<ImageBitmap>> = {};
const chargePlaque = (n: string) => (plaques[n] ??= fetch(staticFile(`decor/${n}.webp`)).then((r) => r.blob()).then((b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" })));

const prepare = async (cv: HTMLCanvasElement): Promise<Gl> => {
  const gl = cv.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false, alpha: false }); if (!gl) throw new Error("WebGL2 absent");
  const pr = gl.createProgram()!;
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const sh = gl.createShader(t)!; gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "nuanceur"); gl.attachShader(pr, sh); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr) ?? "liaison"); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  const ims = await Promise.all(["mer4-ciel", "mer4-jour"].map(chargePlaque));
  ims.forEach((im, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); });
  gl.uniform1i(gl.getUniformLocation(pr, "uCiel"), 0); gl.uniform1i(gl.getUniformLocation(pr, "uMatin"), 1);
  const cache: Record<string, WebGLUniformLocation | null> = {}; return { gl, u: (n) => (cache[n] ??= gl.getUniformLocation(pr, n)) };
};

export const Mer: React.FC<{ t: number; cam: Cam; feux?: Feu[]; phare?: Phare; ronds?: Ronds[]; /** 0 couchant doré → 1 crépuscule */ nuit?: number; /** 0 soir → 1 matin */ jour?: number; expo?: number; /** voile clair, 0..1 */ voile?: number; /** force des vagues, 1 = brise */ vagues?: number; flou?: number; /** finesse du calcul (1 = 1080p) */ finesse?: number; style?: React.CSSProperties }> = ({ t, cam, feux = [], phare, ronds = [], nuit = 0, jour = 0, expo = 1, voile = 0, vagues = 1, flou = 0, finesse = 1, style }) => {
  const ref = React.useRef<HTMLCanvasElement>(null), g = React.useRef<Gl | null>(null), lache = React.useRef(false), [pret, setPret] = React.useState(false), [prise] = React.useState(() => delayRender("mer"));
  React.useEffect(() => { prepare(ref.current!).then((x) => { g.current = x; setPret(true); }).catch((e) => cancelRender(e)); }, []);
  const w = Math.round(1920 * finesse), h = Math.round(1080 * finesse);
  React.useLayoutEffect(() => {
    if (!pret || !g.current) return; const { gl, u } = g.current; gl.viewport(0, 0, w, h);
    gl.uniform2f(u("uR"), w, h); gl.uniform1f(u("uE"), finesse); gl.uniform1f(u("uT"), t); gl.uniform1f(u("uNuit"), nuit); gl.uniform1f(u("uJour"), jour); gl.uniform1f(u("uExpo"), expo); gl.uniform1f(u("uVoile"), voile); gl.uniform1f(u("uCalme"), vagues);
    gl.uniform3f(u("uC"), cam.x, cam.y, cam.z); gl.uniform3f(u("uV"), cam.h, cam.F, cam.lacet ?? 0);
    const vus = feux.filter((f) => f.i > 0.004).slice(0, 72), A = new Float32Array(288), B = new Float32Array(288);
    vus.forEach((f, k) => { A.set([f.x, f.y, f.z, f.i], k * 4); B.set([...(f.c ?? BLANC), f.r ?? 0.16], k * 4); });
    gl.uniform1i(u("uN"), vus.length); gl.uniform4fv(u("uL[0]"), A); gl.uniform4fv(u("uK[0]"), B);
    const O = new Float32Array(32), rv = ronds.filter((r) => r.t > 0 && r.t < 4).slice(-8); rv.forEach((r, k) => O.set([r.x, r.z, r.t, (r.i ?? 1) * Math.exp(-r.t * 0.9)], k * 4)); gl.uniform1i(u("uM"), rv.length); gl.uniform4fv(u("uO[0]"), O);
    gl.uniform3f(u("uP"), phare?.x ?? 0, phare?.y ?? 0, phare?.z ?? 0); gl.uniform3f(u("uA"), phare?.a ?? 0, phare?.i ?? 0, phare?.ouvre ?? 0.035);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish();
    // la mer vient d’apparaître : on laisse au navigateur le temps de peindre ce qui est posé dessus (phare, phrase), sinon la première capture peut les manquer
    if (!lache.current) { lache.current = true; let n = 4; const suite = () => (n-- > 0 ? requestAnimationFrame(suite) : continueRender(prise)); document.fonts.ready.then(suite); }
  });
  return <canvas ref={ref} width={w} height={h} style={{ position: "absolute", inset: 0, width: 1920, height: 1080, filter: flou > 0.3 ? `blur(${flou}px)` : undefined, transform: flou > 0.3 ? `scale(${1 + flou / 420})` : undefined, ...style }} />;
};
