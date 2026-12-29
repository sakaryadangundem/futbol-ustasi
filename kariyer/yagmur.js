/* Sakaryaspor Kariyer: yağmur çizgileri, yere düşen damlalar, çamurlu ve ıslak saha, kayarken savrulan çamur.
   Yalnız çizim: topun ağırlaşması ve ayağın kayması mac.js'de (hava). GLSL içindeki adlar ASCII. */
import * as T from 'three';
import { V } from './stat.js';

/* bulutlu, ıslak hava: güneş yok, gölgeler silik */
export const YAĞV = { gündüz: { günR: ['#dfe7ee', .5], üst: ['#a7b4c0', 1.12], alt: ['#5d6a5a', .52], gök: ['#66727c', '#a3adb4'], sis: ['#a0abb2', .5], gölge: [.1, 0, 0, 0], lamba: .35 }, akşam: { günR: ['#d9d3da', .5], üst: ['#8e98ad', .95], alt: ['#565a58', .5], gök: ['#3f4957', '#7c8290'], sis: ['#7b8392', .5], gölge: [.12, .1, .1, 0], lamba: .8 }, gece: { günR: ['#eef5ff', 1.7], üst: ['#a3b4d2', .5], alt: ['#46564a', .42], gök: ['#05080d', '#101a26'], sis: ['#1a2836', .5], gölge: [.16, .16, .16, .16] } };

/* cam = (çamur 0-1, ıslaklık 0-1). Çamur önce kale önlerinde, orta yuvarlakta ve sahanın ortasından geçen şeritte açılır; en çukur yerlerinde su birikir */
export const CAMG = `uniform vec2 cam;
vec4 camur(vec2 p,float l,out float su){mat2 R=mat2(.8,.6,-.6,.8);vec2 a=R*p,b=R*a,d=R*b;float n=kn2(a*.24)*.38+kn2(b*.9+3.)*.32+kn2(d*3.1+9.)*.19+kn2(a*9.7)*.11,x=abs(p.x),y=abs(p.y),
yer=exp(-pow(abs(x-49.)/6.,2.)-pow(y/7.5,2.))*.62+.36*exp(-dot(p,p)/120.)+.24*exp(-pow(y/13.,2.))*smoothstep(52.,40.,x)+.12*exp(-pow(abs(y-30.)/3.,2.)),
g=n*.62+yer*.8,t=mix(1.05,.5,cam.x),m=smoothstep(t-.1,t+.14,g)*step(x,53.4)*step(y,35.);su=smoothstep(.5,.62,kn2(b*.62+21.)*.62+kn2(d*1.5+5.)*.2+(yer-.3)*.35+(cam.x-.5)*.3)*cam.x*m*m;return vec4(vec3(.082,.054,.029)*(.65+.7*kn2(d*3.3)),m*.92*(1.-l*.62));}
`;
/* oyuncunun üstündeki çamur: q bedendeki yer, y yükseklik, k miktar 0-1. Çorap ve şorttan başlar, formaya doğru çıkar */
export const CAMO = `float ustc(vec2 q,float y,float k){float n=kn2(q*vec2(9.,7.))*.6+kn2(q*24.)*.4;return smoothstep(-.07,.11,n-1.+k*(1.3-.42*y));}
`;

const SAV = 96;
export class Yağmur {
  constructor(A, s, tel) {
    this.s = s; this.güç = 0; this.i = 0;
    const kare = (n, a, ad = 'iS', b = 4) => { const g = new T.InstancedBufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute(ad, new T.InstancedBufferAttribute(a, b)); g.instanceCount = n; return g; }, rast = n => { const a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); return a; }, SONU = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
    const N = tel ? 1500 : 2600, M = tel ? 260 : 420; this.u = { zaman: A.U.zaman, n: { value: 0 }, kutu: { value: V(70, 26, 60) }, cen: { value: V(0, 12, 0) }, c: { value: new T.Color(.8, .87, .95) } };
    /* düşen damla: hızı yönünde uzayan ince çizgi */
    this.m = new T.Mesh(kare(N, rast(N)), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'attribute vec4 iS;uniform float zaman,n;uniform vec3 kutu,cen;varying vec2 q;varying float a;void main(){vec3 v=vec3(-2.2,-15.-iS.w*5.,1.1);vec3 p=iS.xyz*kutu+v*zaman;p=mod(p-cen+kutu*.5,kutu)-kutu*.5+cen;float d=distance(p,cameraPosition);q=position.xy;a=smoothstep(1.,3.5,d)*(.55+.45*iS.x);if(iS.w>n||p.y<.1){gl_Position=vec4(2.,2.,2.,1.);return;}vec4 w=viewMatrix*vec4(p,1.);vec2 y=(viewMatrix*vec4(v,0.)).xy;y/=max(length(y),1e-3);float L=.24+.16*iS.y+d*.004;w.xy+=y*position.y*L+vec2(y.y,-y.x)*position.x*max(.006,d*.0008);gl_Position=projectionMatrix*w;}', fragmentShader: 'uniform vec3 c;varying vec2 q;varying float a;void main(){float k=a*.5*(1.-abs(q.x))*smoothstep(1.,.2,abs(q.y));if(k<.01)discard;gl_FragColor=vec4(c,k);' + SONU }));
    /* yere vuran damla: çimin üstünde bir an açılan küçük halka */
    this.y = new T.Mesh(kare(M, rast(M)), new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'attribute vec4 iS;uniform float zaman,n;uniform vec3 kutu,cen;varying vec2 q;varying float a;void main(){float t=zaman*(2.6+iS.y)+iS.w*9.,f=fract(t),k=floor(t);vec2 r=fract(vec2(iS.x,iS.z)+k*vec2(.618,.414));vec3 p=vec3(cen.x+(r.x-.5)*kutu.x,.03,cen.z+(r.y-.5)*kutu.z);float d=distance(p,cameraPosition);q=position.xy;a=(1.-f)*.5;if(iS.w>n){gl_Position=vec4(2.,2.,2.,1.);return;}p.xz+=position.xy*(.03+.13*f)*(1.+d*.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: 'uniform vec3 c;varying vec2 q;varying float a;void main(){float l=length(q),k=a*smoothstep(1.,.8,l)*smoothstep(.35,.75,l);if(k<.01)discard;gl_FragColor=vec4(c,k);' + SONU }));
    /* kayarken, düşerken ve sert vuruşta yerden savrulan su ve çamur: iS yer ve doğduğu an, iV hız ve tür */
    const g = kare(SAV, this.a = new Float32Array(SAV * 4).fill(-99)); g.setAttribute('iV', new T.InstancedBufferAttribute(this.b = new Float32Array(SAV * 4), 4)); this.sg = g;
    this.sv = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { zaman: A.U.zaman, c: this.u.c, ust: A.U.ust }, vertexShader: 'attribute vec4 iS,iV;uniform float zaman;varying vec2 q;varying float o,k;void main(){float t=zaman-iS.w,T=.62;q=position.xy;k=iV.w;o=1.-t/T;if(t<0.||t>T){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=iS.xyz+iV.xyz*t+vec3(0.,-4.9*t*t,0.);p.y=max(p.y,.03);vec4 w=viewMatrix*vec4(p,1.);w.xy+=position.xy*(.012+.022*fract(iV.w*7.3)+t*.03*step(.5,fract(k)));gl_Position=projectionMatrix*w;}', fragmentShader: 'uniform vec3 c,ust;varying vec2 q;varying float o,k;void main(){float s=step(.5,fract(k)),a=smoothstep(1.,.6,length(q))*min(1.,o*2.)*mix(.95,.3,s);if(a<.02)discard;gl_FragColor=vec4(mix(vec3(.12,.078,.04)*(ust+.3),c*.8,s),a);' + SONU }));
    for (const m of [this.m, this.y, this.sv]) { m.frustumCulled = false; m.renderOrder = m == this.y ? 2 : 8; m.visible = false; s.add(m); }
  }
  /* güç 0-1: yağış */
  ayar(güç, gece) { this.güç = güç; const k = gece ? .8 : 1; this.u.c.value.setRGB(.78 * k, .86 * k, .95 * k); }
  çiz(K, kip) {
    const g = this.güç, u = this.u; this.m.visible = this.y.visible = g > .01; this.sv.visible = g > .01; u.n.value = g; if (!this.m.visible) return;
    if (kip == 'oyun') { u.kutu.value.set(70, 26, 60); u.cen.value.set(K.bx, 13, K.bz - 2); } else { const e = Math.hypot(K.bx - K.x, K.bz - K.z) || 1; u.kutu.value.set(26, 13, 26); u.cen.value.set(K.x + (K.bx - K.x) / e * 12, Math.max(6.4, K.y + 1), K.z + (K.bz - K.z) / e * 12); }
  }
  /* (x, z) yerinden n parça savrulur; (vx, vz) gidiş yönü, su: parçaların ne kadarı su */
  savur(x, z, vx, vz, n, su = .5, y = .06) {
    if (!this.sv.visible) return; const l = Math.hypot(vx, vz) || 1; for (; n > 0; n--) { const i = this.i++ % SAV * 4, a = (Math.random() - .5) * 2.2, h = .25 + Math.random() * .5, c = Math.cos(a), s = Math.sin(a), ux = vx / l, uz = vz / l, v = Math.min(5, l * h); this.a.set([x + (Math.random() - .5) * .3, y, z + (Math.random() - .5) * .3, this.u.zaman.value], i); this.b.set([(ux * c - uz * s) * v, .9 + Math.random() * 2, (ux * s + uz * c) * v, (Math.random() < su ? .5 : 0) + Math.random() * .49], i); }
    this.sg.attributes.iS.needsUpdate = this.sg.attributes.iV.needsUpdate = true;
  }
}
