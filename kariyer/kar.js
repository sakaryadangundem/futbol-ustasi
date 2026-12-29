/* Sakaryaspor Kariyer: kar yağışı, karla kaplanan saha, saha temizleme ekibi ve hakemin VAR ekranı.
   Yalnız çizim: maçın kendisine karışmaz. GLSL içindeki adlar ASCII. */
import * as T from 'three';
import { Geo, V, col, lerp, clamp } from './stat.js';

/* GURG: gölgelendiricide gürültü (kh, kn2). KARG: çimin gölgelendiricisine eklenen kar: kar = (sahanın dışı, temizlenen yerin ucu, temizlenmiş yerde kalan, 0) */
export const GURG = `float kh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float kn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(kh(i),kh(i+vec2(1.,0.)),f.x),mix(kh(i+vec2(0.,1.)),kh(i+vec2(1.,1.)),f.x),f.y);}
`, KARG = 'uniform vec4 kar;' + GURG + `vec4 karOrt(vec2 p,float l){float ln=floor((p.y+34.)/6.8),fr=kar.y-abs(ln-4.5)*1.1+(kn2(vec2(p.y*2.2,ln))-.5)*.9,tm=(1.-smoothstep(fr-.5,fr+.15,p.x))*step(abs(p.y),34.9)*step(abs(p.x),53.6),a=mix(kar.x,kar.z,tm),
ns=kn2(p*.3)*.42+kn2(p*1.3+7.)*.33+kn2(p*5.1)*.25,t=mix(.86,.1,a),m=smoothstep(t-.13,t+.13,ns)*smoothstep(0.,.06,a);/* çizgiler süpürülür, seçilsin */m*=1.-l*mix(.5,.8,tm);float kb=smoothstep(.0,.5,fr-p.x)*0.+exp(-pow(abs(p.x-fr-.5)/.5,2.))*step(abs(p.y),34.9)*step(-53.,p.x)*step(p.x,53.);
return vec4(vec3(.60,.655,.715)*(.86+.28*ns+.22*kb),max(m,min(1.,kb)*step(.1,kar.x-kar.z)));}
`;
const TR_ = 5, İŞÇİ = 10;

export class Kar {
  constructor(A, s, tel) {
    this.A = A; this.s = s; this.güç = 0;
    const N = tel ? 1700 : 3000, a = new Float32Array(N * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); const g = new T.InstancedBufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iS', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = N;
    this.u = { zaman: A.U.zaman, n: { value: 0 }, kutu: { value: V(72, 28, 62) }, cen: { value: V(0, 12, 0) }, c: { value: new T.Color(.9, .94, 1) } };
    this.m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.u, vertexShader: 'attribute vec4 iS;uniform float zaman,n;uniform vec3 kutu,cen;varying vec2 q;varying float a;void main(){float t=zaman;vec3 v=vec3(-.8+sin(iS.w*40.)*.6,-1.7-iS.w*1.2,.5);vec3 p=iS.xyz*kutu+v*t;p.x+=sin(t*1.1+iS.w*50.)*.45;p.z+=cos(t*.9+iS.x*50.)*.45;p=mod(p-cen+kutu*.5,kutu)-kutu*.5+cen;float d=distance(p,cameraPosition);q=position.xy*2.;a=.9*smoothstep(.5,2.2,d);if(iS.w>n||p.y<.04){gl_Position=vec4(2.,2.,2.,1.);return;}vec4 w=viewMatrix*vec4(p,1.);w.xy+=position.xy*max(.03+.03*iS.x,d*(.0026+.0018*iS.x));gl_Position=projectionMatrix*w;}', fragmentShader: 'uniform vec3 c;varying vec2 q;varying float a;void main(){float k=a*smoothstep(1.,.3,length(q));if(k<.02)discard;gl_FragColor=vec4(c,k);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    this.m.frustumCulled = false; this.m.renderOrder = 8; this.m.visible = false; s.add(this.m);
  }
  /* güç 0-1: yağış */
  ayar(güç, gece) { this.güç = güç; const k = gece ? .72 : 1; this.u.c.value.setRGB(.9 * k, .94 * k, k); }
  çiz(K, kip) { const g = this.güç, u = this.u; this.m.visible = g > .01; u.n.value = g; if (!this.m.visible) return; if (kip == 'oyun') { u.kutu.value.set(72, 28, 62); u.cen.value.set(K.bx, 13.5, K.bz - 4); } else { const e = Math.hypot(K.bx - K.x, K.bz - K.z) || 1; u.kutu.value.set(26, 13, 26); u.cen.value.set(K.x + (K.bx - K.x) / e * 11, Math.max(6, K.y + 1), K.z + (K.bz - K.z) / e * 11); } }

  /* ---------- Saha temizleme ekibi: beş küçük kar aracı ve kürekli on görevli ---------- */
  ekipKur() {
    if (this.ek) return; const A = this.A, M = (ekle = '') => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: A.U_({}), vertexShader: 'attribute vec3 color;varying vec3 n,c;void main(){c=color;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: A.ISIK + 'varying vec3 n,c;void main(){vec3 k=normalize(n+vec3(0.,1e-4,0.));if(!gl_FrontFacing)k=-k;gl_FragColor=vec4(c*isik(k,1.),1.);' + A.SON + '}' });
    const g = new Geo, tu = col('#f07a14'), tu2 = col('#c75d08'), si = col('#15191a'), ca = col('#33505e'), gr = col('#8d979b'), sa = col('#ffd23a'), be = col('#f4f6f5');
    const teker = (x, z, r, w) => { for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, b = (i + 1) / 14 * Math.PI * 2, p = (q, k, y) => V(x + y * w / 2, r + Math.sin(q) * r * k, z + Math.cos(q) * r * k); g.quad(p(a, 1, -1), p(b, 1, -1), p(b, 1, 1), p(a, 1, 1), si); for (const y of [-1, 1]) { g.tri(p(a, 1, y), p(b, 1, y), p(0, 0, y), si); g.tri(p(a, .5, y * 1.04), p(b, .5, y * 1.04), p(0, 0, y * 1.04), sa); } } };
    /* araç +z yönüne gider */ teker(-.72, -.55, .56, .34); teker(.72, -.55, .56, .34); teker(-.66, 1.02, .37, .26); teker(.66, 1.02, .37, .26);
    g.box(0, .82, .95, .84, .56, 1.3, tu); g.box(0, 1.12, .95, .7, .08, 1.2, tu2); g.box(0, .72, -.35, 1.1, .5, 1.5, tu); g.box(0, .95, 1.62, .62, .34, .06, si); for (const x of [-.27, .27]) g.box(x, .98, 1.66, .15, .13, .04, be);
    /* kabin */ for (const x of [-.52, .52]) for (const z of [-.95, .22]) g.beam(V(x, .95, z), V(x * .94, 2.12, z * .94), .035, si); g.box(0, 2.16, -.36, 1.2, .1, 1.36, tu); g.quad(V(-.5, 1.05, .23), V(.5, 1.05, .23), V(.47, 2.1, .21), V(-.47, 2.1, .21), ca); for (const x of [-.52, .52]) g.quad(V(x, 1.05, -.93), V(x, 1.05, .2), V(x * .95, 2.1, .19), V(x * .95, 2.1, -.88), ca); g.box(0, 2.3, -.1, .16, .18, .16, sa);
    /* önde kar bıçağı */ const B = [[2.02, .02], [2.12, .28], [2.05, .6], [1.9, .84]]; for (let i = 0; i < 3; i++) g.quad(V(-2.2, B[i][1], B[i][0]), V(2.2, B[i][1], B[i][0]), V(2.2, B[i + 1][1], B[i + 1][0]), V(-2.2, B[i + 1][1], B[i + 1][0]), i == 0 ? sa : i == 1 ? tu : tu2); for (const x of [-.45, .45]) g.beam(V(x, .5, 1.3), V(x, .4, 2), .06, si);
    this.ek = new T.InstancedMesh(g.build(), M(), TR_); const k = new Geo, ah = col('#c69a5e'); k.beam(V(0, 1.12, .2), V(0, .16, 1.28), .02, ah); k.quad(V(-.46, .02, 1.42), V(.46, .02, 1.42), V(.46, .36, 1.2), V(-.46, .36, 1.2), sa); k.quad(V(-.46, .36, 1.2), V(.46, .36, 1.2), V(.46, .42, 1.26), V(-.46, .42, 1.26), gr); this.kü = new T.InstancedMesh(k.build(), M(), İŞÇİ);
    /* bıçağın önünden savrulan kar */ const N = 150, a = new Float32Array(N * 4); for (let i = 0; i < a.length; i++) a[i] = Math.random(); const h = new T.InstancedBufferGeometry; h.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); h.setIndex([0, 1, 2, 0, 2, 3]); h.setAttribute('iS', new T.InstancedBufferAttribute(a, 4)); h.instanceCount = N; this.sv = new T.Mesh(h, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { zaman: A.U.zaman, uc: { value: 0 }, L: { value: Array.from({ length: TR_ }, () => new T.Vector2) }, c: this.u.c }, vertexShader: `attribute vec4 iS;uniform float zaman;uniform vec2 L[${TR_}];varying vec2 q;varying float o;void main(){float f=fract(zaman*(.8+iS.y*.5)+iS.w);int i=int(iS.x*${TR_ - .01});vec2 b=L[i];vec3 p=vec3(b.x+.2+f*1.5,.25+f*(1.3+iS.y)-f*f*2.,b.y+(iS.z-.5)*4.4+(iS.z-.5)*f*2.);q=position.xy;o=(1.-f)*.55;vec4 w=viewMatrix*vec4(p,1.);w.xy+=position.xy*(.16+f*.5);gl_Position=projectionMatrix*w;}`, fragmentShader: 'uniform vec3 c;varying vec2 q;varying float o;void main(){float k=o*smoothstep(1.,.1,length(q));if(k<.02)discard;gl_FragColor=vec4(c*.9,k);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    for (const m of [this.ek, this.kü, this.sv]) { m.frustumCulled = false; m.renderOrder = m == this.sv ? 7 : 3; m.visible = false; this.s.add(m); } this.o = new T.Object3D;
  }
  /* uç: temizlenen yerin ucu (x). Döner: görevlilerin yerleri */
  ekipYer(uç, t) {
    const o = this.o, W = 6.8, şer = i => -34 + (i + .5) * W, geri = i => Math.abs(i - 4.5) * 1.1, L = []; for (let i = 0; i < TR_; i++) { const s = i * 2, x = uç - geri(s) - 2.1, z = şer(s); o.position.set(x, Math.abs(Math.sin(t * 9 + i)) * .015, z); o.rotation.set(0, Math.PI / 2 + Math.sin(t * .8 + i * 2) * .03, 0); o.scale.setScalar(1.12); o.updateMatrix(); this.ek.setMatrixAt(i, o.matrix); this.sv.material.uniforms.L.value[i].set(uç - geri(s), z); }
    for (let i = 0; i < İŞÇİ; i++) { const s = 1 + (i >> 1) * 2, it = .16 * Math.sin(t * 2.3 + i * 1.9), x = uç - geri(s) - 1.35 + it - (i % 2) * .5, z = şer(s) + (i % 2 ? 1.6 : -1.6) + Math.sin(i * 7.1) * .3; L.push([x, z]); o.position.set(x, 0, z); o.rotation.set(0, Math.PI / 2, 0); o.scale.setScalar(1.05); o.updateMatrix(); this.kü.setMatrixAt(i, o.matrix); }
    this.ek.instanceMatrix.needsUpdate = this.kü.instanceMatrix.needsUpdate = true; return L;
  }
  ekipGör(v) { for (const m of [this.ek, this.kü, this.sv]) if (m) m.visible = v; }
}

/* ---------- Saha kenarındaki VAR ekranı ve hakemin elindeki kart ---------- */
export class Hakemlik {
  constructor(A, s) {
    const g = new Geo, si = col('#171c1b'), gr = col('#3a4442'), ye = col('#0c8a45'); g.box(0, .06, .1, .8, .12, .6, si); g.box(0, .62, .12, .16, 1.05, .16, gr); g.box(0, 1.36, .14, 1.02, .66, .16, si); g.box(0, .62, .02, .34, .5, .02, ye); for (const x of [-.54, .54]) g.quad(V(x, 1.05, .06), V(x, 1.72, .06), V(x * 1.02, 1.74, -.34), V(x * 1.02, 1.14, -.2), si); g.quad(V(-.54, 1.72, .08), V(.54, 1.72, .08), V(.55, 1.74, -.34), V(-.55, 1.74, -.34), si);
    this.k = new T.Group; this.k.add(new T.Mesh(g.build(), new T.ShaderMaterial({ side: T.DoubleSide, vertexColors: true, uniforms: A.U_({}), vertexShader: 'varying vec3 n,c;void main(){c=color;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: A.ISIK + 'varying vec3 n,c;void main(){vec3 k=normalize(n+vec3(0.,1e-4,0.));if(!gl_FrontFacing)k=-k;gl_FragColor=vec4(c*isik(k,1.),1.);' + A.SON + '}' })));
    this.tv = document.createElement('canvas'); this.tv.width = 512; this.tv.height = 300; this.tx = A.doku(this.tv); const m = this.ekr = new T.Mesh(new T.PlaneGeometry(.94, .55).rotateY(Math.PI), new T.MeshBasicMaterial({ map: this.tx, toneMapped: false })); m.position.set(0, 1.37, .055); this.k.add(m); this.k.visible = false; s.add(this.k); this.sonK = '';
    const kc = document.createElement('canvas'); kc.width = kc.height = 4; this.kart = new T.Mesh(new T.PlaneGeometry(.13, .19), new T.MeshBasicMaterial({ color: '#ffd400', side: T.DoubleSide, toneMapped: false })); this.kart.renderOrder = 6; this.kart.visible = false; s.add(this.kart);
  }
  /* ekranda pozisyonun dondurulmuş hâli: konuya göre çizgi */
  ekranÇiz(konu, t) {
    const g = this.tv.getContext('2d'), W = 512, H = 300, k = Math.min(1, t / 2.2); g.fillStyle = '#1c7a3c'; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i += 2) { g.fillStyle = '#22884580'; g.beginPath(); g.moveTo(i * 62 - 40, H); g.lineTo(i * 62 + 22, H); g.lineTo(i * 50 + 90, 0); g.lineTo(i * 50 + 40, 0); g.fill(); }
    g.strokeStyle = '#ffffffc0'; g.lineWidth = 5; g.beginPath(); g.moveTo(500, H); g.lineTo(440, 0); g.moveTo(462, 110); g.lineTo(330, 110); g.lineTo(360, H); g.stroke(); const adam = (x, y, c, b = 1) => { g.fillStyle = '#0006'; g.beginPath(); g.ellipse(x + 14, y + 4, 22 * b, 6 * b, 0, 0, 7); g.fill(); g.fillStyle = c; g.fillRect(x - 11 * b, y - 62 * b, 22 * b, 32 * b); g.fillStyle = '#111'; g.fillRect(x - 11 * b, y - 32 * b, 9 * b, 32 * b); g.fillRect(x + 3 * b, y - 32 * b, 9 * b, 32 * b); g.fillStyle = '#caa183'; g.beginPath(); g.arc(x, y - 71 * b, 9 * b, 0, 7); g.fill(); };
    if (konu == 'ofsayt' || konu == 'gol') { const x = 250; g.save(); g.beginPath(); g.rect(0, 0, W, H * k); g.clip(); g.lineWidth = 6; g.strokeStyle = '#ff4a3d'; g.beginPath(); g.moveTo(x + 34, 0); g.lineTo(x + 62, H); g.stroke(); g.strokeStyle = '#3aa0ff'; g.beginPath(); g.moveTo(x + 8, 0); g.lineTo(x + 34, H); g.stroke(); g.restore(); adam(265, 236, '#e8ecea', 1.15); adam(292, 150, '#0c8a45'); adam(120, 190, '#0c8a45'); adam(170, 120, '#e8ecea', .9); }
    else { adam(262, 230, '#0c8a45', 1.35); adam(310, 222, '#e8ecea', 1.35); g.strokeStyle = '#ffd400'; g.lineWidth = 6; g.beginPath(); g.arc(288, 214, 30 + 34 * (1 - k), 0, 7); g.stroke(); }
    g.fillStyle = '#0009'; g.fillRect(0, H - 40, W, 40); g.fillStyle = '#fff'; g.fillRect(24, H - 22, 464, 4); g.fillStyle = '#ffd400'; g.fillRect(24, H - 26, 464 * (.35 + .3 * Math.abs(Math.sin(t * 1.7))), 12); g.fillStyle = '#fff'; g.font = '800 34px "Plus Jakarta Sans",sans-serif'; g.fillText('VAR', 22, 46); this.tx.needsUpdate = true;
  }
}
