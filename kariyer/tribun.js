/* Sakaryaspor Kariyer: tribünün süsleri. Stadyum bölümündeki pankartlar, bant ve skorbord; büyük maç koreografisi, konfeti, sahaya atılan maddeler.
   A: sahne.js'in ortak parçaları {U, U_, ISIK, SON, doku, tuval, YAZI} */
import * as T from 'three';
import { BP, bt, tb, inv, arc, BM, bE, V, lerp, F0, F1, yU, stands, TAU } from './stat.js';
import { EN, BOY, BEZ, BANT, SKOR, PANO } from './pankart.js';

const bezM = (A, t, ek = .13) => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: A.U_({ t: { value: t }, ek: { value: ek } }), vertexShader: 'varying vec2 u;varying float d;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);d=length(m.xyz);gl_Position=projectionMatrix*m;}',
  fragmentShader: A.ISIK + 'uniform sampler2D t;uniform float ek;varying vec2 u;varying float d;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(pus(c*(ust*.62+alt*.2+gunR*(.2+.16*lamba)+ek),d),1.);' + A.SON + '}' });
class Ağ { constructor() { this.p = []; this.u = []; this.i = []; } dörtgen(a, b, c, d, u0, v0, u1, v1) { const o = this.p.length / 3; for (const q of [a, b, c, d]) this.p.push(q.x, q.y, q.z); this.u.push(u0, v0, u1, v0, u1, v1, u0, v1); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  kur() { const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); return g; } }
const X = x => x / EN, Y = y => 1 - y / BOY;

/* tribün çizgisi boyunca asılan bez; stadyum bölümündeki yerleri aynen */
function as(g, [s0, a, b, y0, y1, d, x, y, w, h]) {
  const n = Math.max(6, Math.round(Math.abs(b - a) / 1.6)), c = tb(19.4), o = arc(c, s0), N = (i, v) => { const s = inv(c, o + lerp(a, b, i / n)), p = bt(s, 0), k = d - .1 - .12 * Math.sin(i * 1.7 + v * 2) * (1 - v) - .05 * Math.sin(i * .6); return V(p.x + p.nx * k, lerp(y0, y1, v) - (v == 1 ? .06 * Math.abs(Math.sin(i * 1.1)) : 0), p.z + p.nz * k); };
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) g.dörtgen(N(i, j / 2), N(i + 1, j / 2), N(i + 1, (j + 1) / 2), N(i, (j + 1) / 2), X(lerp(x + 1, x + w - 1, i / n)), Y(lerp(y + h - 1, y + 1, j / 2)), X(lerp(x + 1, x + w - 1, (i + 1) / n)), Y(lerp(y + h - 1, y + 1, (j + 1) / 2)));
}
export function pankartKur(A, G, t, büyük) {
  const g = new Ağ; for (const b of BEZ) as(g, b);
  /* saha kenarı demirlerinde ikinci sıra: aynı bezler, tribünün önünde */
  const ön = (s0, a, L, r = 1) => { for (const k of L) { const b = BEZ[k], w = b[8] / b[9] * 1.12 * r; as(g, [s0, a, a + w, .1, 1.22 * r, -1.1, b[6], b[7], b[8], b[9]]); a += w + .5; } };
  ön(bE(0), -47, [16, 7, 11, 15, 9, 8, 14, 20], 1.0); ön(0, -29, [4, 13, 19]); ön(0, 8, [10, 12, 17]); ön(.5, -29, [5, 3]); ön(.5, 7, [0, 2]);
  /* bant */ const c = tb(19.4), L = c[BM], WM = BANT.WM, n = 200; for (let i = 0; i < n; i++) { const a = i / n * L, b = (i + 1) / n * L, r = Math.min(BANT.nr - 1, a / WM | 0), kes = (r + 1) * WM, ek = (a, b, r) => { const s = inv(c, a), e = b >= L - 1e-3 ? 1 : inv(c, b), y = BANT.y + r * BANT.a, u = (a - r * WM) / WM, v = (b - r * WM) / WM; g.dörtgen(BP(s, 19.38, F0), BP(e, 19.38, F0), BP(e, 19.38, F1), BP(s, 19.38, F1), u, Y(y + BANT.h - .5), v, Y(y + .5)); }; if (b > kes && r < BANT.nr - 1) { ek(a, kes, r); ek(kes, b, r + 1); } else ek(a, b, r); }
  /* skorbordlar ve yanlarındaki panolar */ const düz = (q, z0, z1, x, y0, y1, [px, py, w, h], v0 = 0, v1 = 1) => { const A_ = q > 0 ? z0 : z1, B_ = q > 0 ? z1 : z0; g.dörtgen(V(x, y0, A_), V(x, y0, B_), V(x, y1, B_), V(x, y1, A_), X(px + 1), Y(lerp(py, py + h, v1) - 1), X(px + w - 1), Y(lerp(py, py + h, v0) + 1)); };
  for (const q of [1, -1]) { const z = q > 0 ? -39.5 : 39.4, w = z < 0 ? 1 : -1; düz(q, z - 4.2, z + 4.2, q * 97.6, 20.1, 26.1, SKOR); for (const [a, b, k] of [[z - 4.2, z + 4.2, 0], [z + w * 4.7 + (w < 0 ? -15.4 : 0), z + w * 4.7 + (w < 0 ? 0 : 15.4), 1], [z + w * 20.8 + (w < 0 ? -15 : 0), z + w * 20.8 + (w < 0 ? 0 : 15), 2]]) düz(q, a, b, q * 96.4, 18.2, 20, PANO, k / 3, (k + 1) / 3); }
  const m = new T.Mesh(g.kur(), bezM(A, t, .1 + A.U.lamba.value * .12)); m.frustumCulled = false; G.add(m); return m;
}

/* ---------- Kart koreografisi ----------
   Her taraftar bir karton kaldırır. Yalnız renk: yazı da logo da yok (kullanıcı, 25 Aralık 2026). x: 0-300 yana, y: 0-34 yukarıdan aşağı sıra. 0 siyah, 1 yeşil, 2 beyaz */
const üç = (x, n) => Math.abs(((x / n) % 2 + 2) % 2 - 1), DESEN = [
  /* dikey bant */ x => { const b = x / 25, f = b - Math.floor(b); return f < .1 ? 2 : Math.floor(b) % 2; },
  /* zikzak */ (x, y) => [1, 1, 0, 0, 2][Math.floor((y + üç(x, 18.75) * 11) / 3.2) % 5],
  /* çapraz bant */ (x, y) => [1, 1, 1, 0, 0, 0, 2][Math.floor((x + y * 1.5) / 8) % 7],
  /* dalga */ (x, y) => [0, 0, 2, 1, 1, 1, 2, 0][Math.floor((y + 5 * Math.sin(x / 14) + 8) / 3.1) % 8],
  /* büyük dama */ (x, y) => (Math.floor(x / 25) + (y < 12 ? 0 : y < 23 ? 1 : 2)) % 2,
];
export function kartBoya(no) {
  const R = ['#0a0d0c', '#0fa350', '#f4f6f3'].map(c => new T.Color(c)), f = DESEN[no % DESEN.length];
  return q => { const st = stands[q.t][q.k]; if (st == 'Batı') return null; const x = st == 'Doğu' ? (64 - q.x) / 128 * 300 : 150 + (st == 'Kuzey' ? -1 : 1) * q.z / 128 * 300; return R[f(x + 600, q.t ? 11 - q.r : 34 - q.r)]; };
}
/* beyaz konfeti: hepsi gölgelendiricide */
export function konfetiKur(A, G, n) {
  const g = new T.InstancedBufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set([(Math.random() - .5) * 116, Math.random(), 30 + Math.random() * 26, Math.random() * 6.28], i * 4); g.setAttribute('iA', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const m = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: A.U_({ guc: { value: 0 } }), vertexShader: 'attribute vec4 iA;uniform float zaman,guc;varying float k;void main(){float f=fract(iA.y-zaman*.075),a=zaman*(2.+iA.y*2.)+iA.w;vec3 p=vec3(iA.x+sin(zaman*.8+iA.w)*1.4,f*22.,iA.z-(1.-f)*22.*fract(iA.w*3.1));vec2 q=position.xy*.17*step(iA.y,guc);p+=vec3(cos(a)*q.x,q.y*cos(a*.7),sin(a)*q.x+q.y*sin(a*.7));k=.6+.4*abs(cos(a));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}', fragmentShader: A.ISIK + 'varying float k;void main(){gl_FragColor=vec4(vec3(.92)*k*(ust*.7+gunR*.4),1.);' + A.SON + '}' })); m.frustumCulled = false; m.visible = false; G.add(m); return m;
}

/* ---------- Sahaya atılan maddeler: pet şişe, bardak, kâğıt rulo ---------- */
export class Cisimler {
  constructor(A, s) {
    const n = this.n = 22, g = new T.CylinderGeometry(.5, .5, 1, 8), m = new T.ShaderMaterial({ uniforms: A.U_({}), vertexShader: 'attribute vec3 rk;varying vec3 n,c;void main(){c=rk;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: A.ISIK + 'varying vec3 n,c;void main(){gl_FragColor=vec4(c*isik(normalize(n+vec3(0.,1e-4,0.)),1.),1.);' + A.SON + '}' }), r = new Float32Array(n * 3), k = new T.Color;
    this.L = []; for (let i = 0; i < n; i++) { const t = i % 3; k.set(['#8fc4ea', '#f4f4f0', '#f2efe4'][t]); if (i % 7 == 0) k.set('#1fa557'); r.set([k.r, k.g, k.b], i * 3); this.L.push({ b: [[.075, .26], [.085, .12], [.12, .1]][t] }); } g.setAttribute('rk', new T.InstancedBufferAttribute(r, 3)); this.m = new T.InstancedMesh(g, m, n); this.m.frustumCulled = false; this.m.visible = false; this.m.renderOrder = 3; s.add(this.m); this.o = new T.Object3D;
  }
  /* x: atılan yerin boyu; hepsi doğu tribününden taç çizgisinin içine */
  at(x) { this.t = 0; this.m.visible = true; this.L.forEach((q, i) => { q.g = i * .16 + Math.random() * .5; q.x0 = x + (Math.random() - .5) * 26; q.x1 = x + (Math.random() - .5) * 17; q.z0 = 46 + Math.random() * 7; q.z1 = 22 + Math.random() * 10.5; q.y0 = 4 + (q.z0 - 46) * .5; q.s = 1.25 + Math.random() * .5; q.d = Math.random() * 6; q.w = 5 + Math.random() * 8; }); }
  çiz(dt) {
    if (!this.m.visible) return; this.t += dt; const o = this.o; this.L.forEach((q, i) => { const t = this.t - q.g, f = t / q.s, [r, h] = q.b; if (t < 0) { o.position.set(0, -5, 0); o.scale.setScalar(.001); } else { const u = Math.min(1, f), s = Math.max(0, t - q.s), kay = 1.6 * (1 - Math.exp(-s * 2.4)), z = lerp(q.z0, q.z1, u) - kay, sek = f > 1 ? Math.abs(Math.sin(Math.min(s, .7) / .35 * Math.PI)) * .35 * Math.exp(-s * 3.2) : 0; o.position.set(lerp(q.x0, q.x1, u) + (q.x1 - q.x0) * .05 * kay, f < 1 ? lerp(q.y0, r, u) + 4.6 * u * (1 - u) * 1.6 : r + .02 + sek, z); const a = q.d + Math.min(t, q.s + .8) * q.w; o.rotation.set(f < 1 ? a : Math.PI / 2, 0, f < 1 ? a * .6 : q.d); o.scale.set(r * 2.2, h * 1.5, r * 2.2); } o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); }); this.m.instanceMatrix.needsUpdate = true;
  }
  topla() { this.m.visible = false; }
}
