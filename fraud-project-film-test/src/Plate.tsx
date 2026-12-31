// Turns one still photo + its depth map into a moving camera shot (relief ray-march), and puts live canvases on the
// monitors in the photo (homography), behind whoever stands in front of them.
import React, { useLayoutEffect, useRef, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
export const IW = 1672, IH = 941;
export type Quad = [number, number][]; // TL TR BR BL in photo pixels
export type Mode = "add" | "teal" | "multiply"; // black monitor | dark teal monitor with someone in front | glowing screen
export type Screen = { q: Quad; mode: Mode; w: number; h: number; near?: number; gain?: number; draw: (c: CanvasRenderingContext2D, w: number, h: number) => void };
export type View = { img: string; zoom: number; cx: number; cy: number; px: number; py: number; dolly: number; focus: number; screens?: Screen[]; rain?: number; alarm?: number; glow?: [number, number, number, number, number]; exposure?: number; t: number };
const NAMES = ["city", "hacker", "room", "mia", "sam"];
const VS = `attribute vec2 p; varying vec2 s; void main(){ s=vec2(p.x*.5+.5,.5-p.y*.5); gl_Position=vec4(p,0.,1.); }`;
const FS = `precision highp float; varying vec2 s; uniform sampler2D I,D,S0,S1,S2; uniform mat3 H0,H1,H2; uniform vec4 M0,M1,M2; uniform vec4 cam; uniform vec4 par; uniform float t,rain,alarm,expo; uniform vec3 glowC; uniform vec2 glowP;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float dep(vec2 u){ return texture2D(D,clamp(u,.001,.999)).r; }
vec3 scr(vec3 col,vec3 org,float d,vec2 u,mat3 H,vec4 M,sampler2D S){ if(M.x<.5) return col; vec3 h=H*vec3(u*vec2(${IW}.,${IH}.),1.); vec2 q=h.xy/h.z; vec2 e=smoothstep(vec2(0.),vec2(.004),q)*smoothstep(vec2(0.),vec2(.004),1.-q); float a=e.x*e.y; if(a<=0.) return col;
  vec3 c=texture2D(S,q).rgb; if(M.x>2.5) return mix(col,col*c,a);
  if(M.x>1.5) a*=smoothstep(.06,.13,org.g-org.r*1.15); else a*=1.-smoothstep(M.y,M.y+.03,d);
  return col*(1.-a*(M.x>1.5?.55:0.))+c*a*M.z; }
float streaks(vec2 p,float n,float sp){ p.x+=p.y*.07; float id=floor(p.x*n); float r=hash(vec2(id,n)); float y=fract(p.y*(.5+r*.4)+t*sp*(.8+r*.4)+r*7.); float x=abs(fract(p.x*n)-.5); return smoothstep(.13,.0,x)*smoothstep(.0,.05,y)*smoothstep(.16,.05,y)*step(.55,r); }
void main(){ vec2 b=cam.xy+(s-.5)/cam.z; vec2 V=par.xy+par.z*(b-cam.xy); float hp=1.0; vec2 u=b; float pd=0.; bool ok=false; float ph=1.;
  for(int i=0;i<26;i++){ float hh=1.-float(i)/25.; vec2 q=b-(hh-par.w)*V; float dd=dep(q); if(dd>=hh){ float a=dd-hh,g=ph-pd; float k=clamp(a/max(a+g,1e-4),0.,1.); u=b-(mix(hh,ph,k)-par.w)*V; ok=true; break; } pd=dd; ph=hh; u=q; }
  vec2 r=(s-.5)*.0011; vec3 org=texture2D(I,u).rgb; vec3 col=vec3(texture2D(I,u+r).r,org.g,texture2D(I,u-r).b); float d=dep(u);
  col=scr(col,org,d,u,H0,M0,S0); col=scr(col,org,d,u,H1,M1,S1); col=scr(col,org,d,u,H2,M2,S2);
  vec2 asp=vec2(1.777,1.); if(glowC.r+glowC.g+glowC.b>0.) col+=org*glowC*exp(-3.2*length((u-glowP)*asp))*2.4;
  if(alarm>0.){ float g=exp(-9.*length((u-vec2(.498,.16))*asp)); col+=vec3(1.,.07,.04)*g*alarm*.55; col.r+=org.r*alarm*.45; }
  if(rain>0.){ float k=streaks(s*vec2(1.777,1.),95.,2.3)*.5+streaks(s*vec2(1.777,1.)+3.1,52.,2.9)*.75; col+=vec3(.55,.72,.78)*k*rain*.16; float tw=hash(floor(u*vec2(210.,120.))); col*=1.+.35*smoothstep(.45,.9,max(org.r,org.g))*sin(t*(2.+tw*5.)+tw*40.)*step(.72,tw); }
  float l=dot(col,vec3(.3,.59,.11)); col=mix(vec3(l),col,1.06); col*=expo*(1.-.62*pow(length((s-.5)*vec2(1.05,1.12)),2.2)); col+=(hash(s*vec2(1920.,1080.)*.5+fract(t*7.13)*91.)-.5)*.032; gl_FragColor=vec4(clamp(col,0.,1.),1.); }`;
// 3x3 homography: photo pixels -> 0..1 on the monitor
const homo = (q: Quad) => { const A: number[][] = [], U = [[0, 0], [1, 0], [1, 1], [0, 1]]; q.forEach(([x, y], i) => { const [u, v] = U[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]); }); for (let i = 0; i < 8; i++) { let m = i; for (let j = i; j < 8; j++) if (Math.abs(A[j][i]) > Math.abs(A[m][i])) m = j; [A[i], A[m]] = [A[m], A[i]]; for (let j = 0; j < 8; j++) if (j !== i) { const k = A[j][i] / A[i][i]; for (let l = i; l < 9; l++) A[j][l] -= k * A[i][l]; } } const h = A.map((r, i) => r[8] / r[i]); return new Float32Array([h[0], h[3], h[6], h[1], h[4], h[7], h[2], h[5], 1]); };
const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = staticFile(src); });
const IMGS = Promise.all(NAMES.flatMap((n) => [load(`img/${n}.jpg`), load(`img/${n}_d.png`)]));
export const Plate: React.FC<{ view: View; style?: React.CSSProperties }> = ({ view, style }) => {
  const ref = useRef<HTMLCanvasElement>(null), st = useRef<{ gl: WebGLRenderingContext; pr: WebGLProgram; tex: WebGLTexture[]; scr: { c: HTMLCanvasElement; x: WebGLTexture }[] } | null>(null); const [ready, setReady] = useState(false); const [h] = useState(() => delayRender("plates"));
  useLayoutEffect(() => { IMGS.then((im) => { const gl = ref.current!.getContext("webgl", { preserveDrawingBuffer: true, antialias: false })!; const sh = (ty: number, src: string) => { const o = gl.createShader(ty)!; gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) || "shader"); return o; };
    const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.linkProgram(pr); gl.useProgram(pr); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const mk = (src?: TexImageSource) => { const x = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, x); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return x; };
    st.current = { gl, pr, tex: im.map((i) => mk(i)), scr: [0, 1, 2].map(() => ({ c: document.createElement("canvas"), x: mk() })) }; setReady(true); }).catch(cancelRender); }, []);
  useLayoutEffect(() => { if (!ready) return; const { gl, pr, tex, scr } = st.current!, L = (n: string) => gl.getUniformLocation(pr, n), i = NAMES.indexOf(view.img) * 2; const bind = (u: number, x: WebGLTexture, n: string) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(L(n), u); }; bind(0, tex[i], "I"); bind(1, tex[i + 1], "D");
    [0, 1, 2].forEach((k) => { const s = view.screens?.[k]; bind(2 + k, scr[k].x, `S${k}`); if (!s) { gl.uniform4f(L(`M${k}`), 0, 0, 0, 0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); return; } const c = scr[k].c; c.width = s.w; c.height = s.h; const x = c.getContext("2d")!; x.fillStyle = s.mode === "multiply" ? "#fff" : "#000"; x.fillRect(0, 0, s.w, s.h); s.draw(x, s.w, s.h); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.uniformMatrix3fv(L(`H${k}`), false, homo(s.q)); gl.uniform4f(L(`M${k}`), { add: 1, teal: 2, multiply: 3 }[s.mode], s.near ?? 1, s.gain ?? 1, 0); });
    gl.uniform4f(L("cam"), view.cx, view.cy, view.zoom, 0); gl.uniform4f(L("par"), view.px, view.py, view.dolly, view.focus); gl.uniform1f(L("t"), view.t); gl.uniform1f(L("rain"), view.rain ?? 0); gl.uniform1f(L("alarm"), view.alarm ?? 0); gl.uniform1f(L("expo"), view.exposure ?? 1); const g = view.glow ?? [0, 0, 0, 0, 0]; gl.uniform3f(L("glowC"), g[0], g[1], g[2]); gl.uniform2f(L("glowP"), g[3] / IW, g[4] / IH); gl.viewport(0, 0, 1920, 1080); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish(); continueRender(h); });
  return <canvas ref={ref} width={1920} height={1080} style={{ position: "absolute", inset: 0, width: 1920, height: 1080, ...style }} />;
};
