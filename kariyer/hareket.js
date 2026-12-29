/* Sakaryaspor Kariyer: oyuncuların hareketi. Motorun durumundan her kare için 23 poz üretir.
   Pozlar işlemcide karıştırılır: yürüyüş, koşu ve depar hıza göre iç içe geçer; hareket değişince eski pozla fark yavaşça erir, kesinti olmaz. */
import { SAT, JN, pozAl } from './insan.js';
import { BLOK, DEĞ, SÜRE, FİN } from './mac.js';
import { SEVİNÇ, TÖREN } from './sevinc.js';
import { sevinçPoz } from './sevincpoz.js';
import { çalımPoz, aldanPoz } from './calimpoz.js';

export const N_ = 23, ALAN = 20, TAU = Math.PI * 2;
const DR = 'nwvkcdagbthoqrixysfzu', FL = Object.values(FİN), FP = ['röv', 'vol', 'top', 'uçk'], sınır = (x, a, b) => (x < a ? a : x > b ? b : x), lerp = (a, b, t) => a + (b - a) * t, yum = (x, a, b) => { x = sınır((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, açıF = a => a - TAU * Math.round(a / TAU);
/* W alanları */
const X = 0, Z = 1, YX = 2, YZ = 3, VX = 4, VZ = 5, AD = 6, DU = 7, DT = 8, DS = 9, DTT = 10, DY = 11, KNA = 12, BİT = 13, BL = 14, VT = 15, VA = 16, WS = 17, KAL_ = 18, SVN = 19;
const ELDE = 1, SEV = 2, ÜZ = 4, DIŞ = 8, HAZ = 16, TOPLU = 32;

/* bir oyuncunun kaydı; ara: iki motor adımının neresindeyiz (0-1), adım: motor adımı (sn) */
function oku(W, o, p, mac, ara, adım, kl) {
  const at = p.px == null || Math.abs(p.x - p.px) + Math.abs(p.z - p.pz) > 1.2, k = at ? 1 : ara, geri = (1 - k) * adım, dr = p.dr || 'n', st = mac.top.s == p; let x = p.x, z = p.z, yx = p.yx, yz = p.yz, ad = p.ad; if (k < 1) { x = lerp(p.px, x, k); z = lerp(p.pz, z, k); yx = lerp(p.pyx, yx, k); yz = lerp(p.pyz, yz, k); ad = p.pad + (ad - p.pad - Math.round(ad - p.pad)) * k; }
  let du = DR.indexOf(dr), dt = Math.max(0, (p.dt || 0) - geri); if (dr == 'n' && st && p.kon && mac.t - p.sahT < .4) { du = 12; dt = Math.max(0, mac.t - p.sahT - geri); }
  const D = p.dal; W[o] = x; W[o + 1] = z; W[o + 2] = yx; W[o + 3] = yz; W[o + 4] = p.vx; W[o + 5] = p.vz; W[o + 6] = ad; W[o + 7] = du; W[o + 8] = dt; W[o + 9] = D ? D.s : 0; W[o + 10] = D ? D.T : .4; W[o + 11] = D ? D.y : 0; W[o + 12] = p.kon || 0;
  W[o + 13] = (p.elde ? ELDE : 0) | (p.sev ? SEV : 0) | (p.üz ? ÜZ : 0) | (p.dışarı ? DIŞ : 0) | (kl && Math.abs(mac.top.x - x) < 34 ? HAZ : 0) | (st ? TOPLU : 0); W[o + 14] = p.bl == 'O' ? 1 : p.bl == 'Y' ? 2 : 0; W[o + 15] = p.vt == 'ş' ? 0 : p.vt == 'e' ? 2 : 1; W[o + 16] = p.va || 1; W[o + 17] = p.ws || .1; W[o + 18] = kl ? 1 : 0; W[o + 19] = dr != 's' ? 0 : TÖREN.includes(p.svn) ? 900 + TÖREN.indexOf(p.svn) : SEVİNÇ.indexOf(p.svn); if (dr == 'f') { W[o + 15] = FİN[p.fn].i; W[o + 11] = p.fy; } if (dr == 'z') { W[o + 14] = p.ç.h.i; W[o + 16] = p.ç.s; } if (dr == 'u') W[o + 17] = p.us;
}

export class Hareket {
  constructor() {
    this.poz = new Float32Array(N_ * SAT); this.yeni = new Float32Array(SAT); this.A = new Float32Array(N_ * 4); this.B = new Float32Array(N_ * 4); this.eğ = new Float32Array(N_); this.W = new Float32Array(N_ * ALAN); this.t = 0; this.eltop = [0, 0, 0]; this.elW = 0; this.boy = new Float32Array(N_).fill(1);
    this.o = Array.from({ length: N_ }, (_, i) => ({ ad: '', m: 0, sü: .2, fark: new Float32Array(SAT), y: 0, yf: 0, yön: 0, dy: 0, h: 0, yat: 0, öne: 0, pvx: 0, pvz: 0, baş: 0, x: 0, z: 0, ilk: 1, son: i }));
  }
  sıfırla() { for (const a of this.o) { a.ilk = 1; a.m = 0; } this.elW = 0; }
  oku(mac, hak, ara, adım) { for (let n = 0; n < N_; n++) oku(this.W, n * ALAN, n == 22 ? hak : mac.hep[n], mac, n == 22 ? 1 : ara, adım, n < 22 && n % 11 == 0); return this.W; }

  /* yerde hareket: hız ve yöne göre yürüyüş, koşu, geri geri, yana. dolu: ağırlık, ilk: üstüne yaz */
  yürüyüş(q, a, W, o, w, ilk) {
    const v = a.h, ad = W[o + AD], bit = W[o + BİT], elde = bit & ELDE, kl = W[o + KAL_], hz = bit & HAZ; if (v < .12) { if (bit & SEV) { const f = (this.t * 1.7 + a.son * .13) % 1; this.zıp = 4 * f * (1 - f) * .28; pozAl(q, 'sevZ', f, w, ilk); return 'sevZ'; } if (bit & ÜZ) { pozAl(q, 'üz', this.t * .2 + a.son * .1, w, ilk); return 'üz'; } const n = elde ? 'tut' : hz ? 'kal' : 'dur'; pozAl(q, n, this.t * (hz ? .7 : .3) + a.son * .17, w, ilk); return n; }
    if (bit & SEV && v > 1.6) { pozAl(q, 'sevK', ad, w, ilk); return 'sevK'; }
    const ön = (W[o + VX] * W[o + YX] + W[o + VZ] * W[o + YZ]) / v, yan = (W[o + VX] * W[o + YZ] - W[o + VZ] * W[o + YX]) / v, d = yum(v, .1, elde ? .7 : .9); let ad_ = 'ileri', kal = w; if (d < 1) { pozAl(q, elde ? 'tut' : hz ? 'kal' : 'dur', this.t * (hz ? .7 : .3) + a.son * .17, w * (1 - d), ilk); ilk = 0; kal = w * d; }
    if (elde) pozAl(q, 'tutY', ad, kal, ilk);
    else if (Math.abs(yan) > (a.ad == 'yS' || a.ad == 'yD' ? .55 : .75) && v < 4.8) { ad_ = yan > 0 ? 'yS' : 'yD'; pozAl(q, (kl ? 'ky' : 'yan') + (yan > 0 ? 'S' : 'D'), ad * 1.4, kal, ilk); }
    else { const f = ön < -.2 ? (ad_ = 'geri', -ad) : ad, k = yum(v, 1.9, 3.5), g = yum(v, 4.4, 7); if (k < 1) { pozAl(q, 'yür', f, kal * (1 - k), ilk); ilk = 0; } if (k > 0) { if (g < 1) { pozAl(q, 'hafif', f, kal * k * (1 - g), ilk); ilk = 0; } if (g > 0) pozAl(q, 'koş', f, kal * k * g, ilk); } }
    return ad_;
  }
  /* kaydın o anki pozu; döner: hareketin adı. this.zıp: yerden yükseklik */
  seç(q, a, W, o) {
    const d = DR[W[o + DU]], t = W[o + DT], va = W[o + VA] > 0 ? 'D' : 'S', v = a.h; this.zıp = 0; this.sü = .2;
    const karışık = (ad, f, w) => { if (w >= .999) pozAl(q, ad, f); else { this.yürüyüş(q, a, W, o, 1 - w, 1); pozAl(q, ad, f, w, 0); } };
    if (d == 'k') { pozAl(q, 'kay', t / SÜRE.k); this.sü = .12; return 'kay'; }
    if (d == 'd') { pozAl(q, 'düş', t / SÜRE.d); this.sü = .12; return 'düş'; }
    if (d == 'w' || d == 'v') { const el = W[o + VT] == 2, f = d == 'w' ? lerp(.14, .46, sınır(t / W[o + WS], 0, 1)) : .46 + .54 * t / SÜRE.v, w = d == 'w' ? 1 : 1 - yum(t, v > 2.5 ? .1 : .2, v > 2.5 ? .32 : .42) * (v > .6 ? 1 : .4); this.sü = .08; karışık(el ? 'atış' : (W[o + VT] ? 'pas' : 'şut') + va, f, w); return 'vuruş'; }
    if (d == 'c') { karışık('çal' + va, t / SÜRE.c, .85); this.sü = .1; return 'çal'; }
    if (d == 'q') { const w = W[o + KNA] == 2 ? 1 - yum(v, 5, 7) : 1 - yum(v, 1.6, 4.6), e = 1 - yum(t, .24, .4); karışık(W[o + KNA] == 2 ? 'göğ' : 'kon' + va, t / .4, w * e); this.sü = .11; return 'kontrol'; }
    const yS = W[o + DS] * -W[o + YX] > 0 ? 'S' : 'D';
    if (d == 'a') { const y = W[o + DY], T = W[o + DTT], tu = W[o + BİT] & ELDE ? 'T' : '', wy = sınır((y - .55) / .8, 0, 1), c = lerp(.41, DEĞ, wy), f = t < T ? t / T * c : c + (t - T) / .6 * (1 - c), el = lerp(.42, 1.32, wy), dy = y - el; if (wy < 1) pozAl(q, 'uçA' + tu + yS, f, 1 - wy); if (wy > 0) pozAl(q, 'uçY' + tu + yS, f, wy, wy >= 1 ? 1 : 0); this.zıp = sınır(dy, -.08, .72) * (t < T ? yum(t / T, .22, 1) : Math.max(0, 1 - ((t - T) / .38) ** 2)); this.sü = .1; return 'uç' + tu; }
    if (d == 'g') { pozAl(q, 'kalk' + (W[o + BİT] & ELDE ? 'T' : '') + yS, t / SÜRE.g); this.sü = .16; return 'kalk'; }
    if (d == 'b') { const n = 'AOY'[W[o + BL]], y = n == 'Y' ? yum(t, .1, .28) * (1 - yum(t, .34, .52)) * .16 : 0; pozAl(q, 'blok' + n, t / BLOK[n]); this.zıp = y; this.sü = .1; return 'blok'; }
    if (d == 'h') { const f = t / SÜRE.h; pozAl(q, 'kafa', f); this.zıp = Math.sin(Math.PI * f) * .42; this.sü = .1; return 'kafa'; }
    /* özel vuruş: topa değerken ayak (ya da alın) topun yüksekliğinde olsun diye gövde biraz kalkar ya da iner */
    if (d == 'f') { const i = W[o + VT], F = FL[i], k = t < F.vur ? yum(t / F.vur, .3, 1) : 1 - yum(t - F.vur, 0, .3); pozAl(q, FP[i] + (i == 1 || i == 2 ? va : ''), t / F.sn); this.zıp = W[o + DY] * k; this.sü = .1; return FP[i]; }
    /* çalım ve rakibin aldanması: duruş o an çözülür */ if (d == 'z') { this.zıp = çalımPoz(q, W[o + BL], t, W[o + VA], W[o + AD], v); this.sü = .1; return 'çlm' + W[o + BL]; } if (d == 'u') { aldanPoz(q, sınır(t / W[o + WS], 0, 1), W[o + VA]); this.sü = .12; return 'aldan'; }
    if (d == 'o') { pozAl(q, 'taç', t / SÜRE.o); return 'taç'; }
    if (d == 's') { const r = sevinçPoz(q, SEVİNÇ[W[o + SVN]] || TÖREN[W[o + SVN] - 900] || SEVİNÇ[0], t, W[o + AD], v); this.zıp = r.y; this.sü = .24; return 'sev' + r.i; }
    /* hakem ve saha ekibi */ if (d == 'r') { pozAl(q, 'kartG', t * .3); this.sü = .3; return 'kartG'; } if (d == 'i') { pozAl(q, 'izle', t * .25); return 'izle'; } if (d == 'x') { pozAl(q, 'ekran', Math.min(t * .75, .99)); this.sü = .25; return 'ekran'; } if (d == 'y') { pozAl(q, 'kürek', W[o + AD]); return 'kürek'; }
    return this.yürüyüş(q, a, W, o, 1, 1);
  }
  /* bütün oyuncuları pozla; top: [x,y,z] topun yeri. Kalecinin elindeki top avucun içine taşınır */
  pozla(W, dt, top, büyüt) {
    this.t = (this.t + dt) % 1000; const q = this.yeni, P = this.poz; let tutan = 0;
    for (let n = 0; n < N_; n++) {
      const a = this.o[n], o = n * ALAN, s = n * SAT, i = n * 4, bit = W[o + BİT]; if (bit & DIŞ) { this.A[i + 3] = 0; a.ilk = 1; continue; }
      const x = W[o], z = W[o + 1], hedef = Math.atan2(W[o + YX], W[o + YZ]), v = Math.hypot(W[o + VX], W[o + VZ]), atla = a.ilk || Math.abs(x - a.x) + Math.abs(z - a.z) > 2.2; if (atla) { a.yön = hedef; a.h = v; a.dy = a.yat = a.öne = 0; a.pvx = W[o + VX]; a.pvz = W[o + VZ]; a.m = 0; } a.x = x; a.z = z;
      /* gövde yönü, dönüşe ve hızlanmaya yatma */
      const e = 1 - Math.exp(-dt * 26), dy = açıF(hedef - a.yön) * e; a.yön = açıF(a.yön + dy); a.h += (v - a.h) * (1 - Math.exp(-dt * 14)); const yerde = 'nwvq'.includes(DR[W[o + DU]]), k = 1 - Math.exp(-dt * 7), ix = (W[o + VX] - a.pvx) / Math.max(dt, .004), iz = (W[o + VZ] - a.pvz) / Math.max(dt, .004), sn = Math.sin(a.yön), cs = Math.cos(a.yön); a.pvx = W[o + VX]; a.pvz = W[o + VZ];
      a.yat += ((yerde ? sınır((ix * cs - iz * sn) * .021, -.24, .24) : 0) - a.yat) * k; a.öne += ((yerde ? sınır((ix * sn + iz * cs) * .012, -.15, .13) : 0) - a.öne) * k;
      /* poz ve geçiş */
      const ad = this.seç(q, a, W, o); let y = this.zıp; if (ad != a.ad) { a.ad = ad; if (!atla) { for (let j = 0; j < SAT; j++) a.fark[j] = P[s + j] - q[j]; a.yf = a.y - y; a.m = 1; a.sü = this.sü; } }
      if (a.m > 0) { a.m = Math.max(0, a.m - dt / a.sü); const w = a.m * a.m * (3 - 2 * a.m), f = a.fark; for (let j = 0; j < SAT; j++) P[s + j] = q[j] + f[j] * w; y += a.yf * w; } else P.set(q, s); a.y = y; a.ilk = 0;
      this.başÇevir(P, s, a, dt, bit, W[o + DU], top, x, z);
      const b = this.boy[n] * büyüt; this.A[i] = x; this.A[i + 1] = y; this.A[i + 2] = z; this.A[i + 3] = b; this.B[i] = sn; this.B[i + 1] = cs; this.B[i + 2] = a.yat; this.B[i + 3] = n; this.eğ[n] = a.öne;
      if (bit & ELDE && !(DR[W[o + DU]] == 'w' && !W[o + VT])) { tutan = 1; const el = DR[W[o + DU]] == 'w' ? elNokta(P, s) : avuçS(P, s), h = el[1]; el[0] += a.yat * h; el[2] += a.öne * h + .02; const T = this.eltop; T[0] = x + (el[0] * cs + el[2] * sn) * b; T[1] = y + h * b; T[2] = z + (-el[0] * sn + el[2] * cs) * b; }
    }
    this.elW = tutan ? Math.min(1, this.elW + dt / .09) : 0; if (tutan) { const w = this.elW, T = this.eltop; top[0] = lerp(top[0], T[0], w); top[1] = lerp(top[1], T[1], w); top[2] = lerp(top[2], T[2], w); }
  }
  /* baş ve boyun topa döner */
  başÇevir(P, s, a, dt, bit, du, top, x, z) {
    const d = DR[du], ser = d == 'n' || d == 'b' || d == 'c'; let h = 0; if (ser && !(bit & (TOPLU | SEV | ÜZ | ELDE))) h = sınır(açıF(Math.atan2(top[0] - x, top[2] - z) - a.yön), -1.15, 1.15); a.baş += (h - a.baş) * (1 - Math.exp(-dt * 8)); if (Math.abs(a.baş) < .02) return; döndür(P, s, 3, a.baş * .35); döndür(P, s, 4, a.baş * .8);
  }
}
/* b kemiğini kendi ekleminin çevresinde düşey eksende döndür */
const _j = [0, 0, 0], _k = [0, 0, 0];
function kemNokta(P, s, b, p, r) { const k = s + b * 12; for (let c = 0; c < 3; c++) r[c] = P[k + c * 4] * p.x + P[k + c * 4 + 1] * p.y + P[k + c * 4 + 2] * p.z + P[k + c * 4 + 3]; return r; }
function döndür(P, s, b, aç) { kemNokta(P, s, b, JN[b], _j); const c = Math.cos(aç), n = Math.sin(aç), k = s + b * 12; for (let q = 0; q < 4; q++) { const x = P[k + q] - (q == 3 ? _j[0] : 0), z = P[k + 8 + q] - (q == 3 ? _j[2] : 0); P[k + q] = x * c + z * n + (q == 3 ? _j[0] : 0); P[k + 8 + q] = -x * n + z * c + (q == 3 ? _j[2] : 0); } }
export const elYeri = (P, s) => kemNokta(P, s, 15, AVS[1], [0, 0, 0]);
const AVS = [8, 15].map(b => JN[b].clone().lerp(JN[b + 1], .75)), avuçS = (P, s) => { kemNokta(P, s, 8, AVS[0], _j); kemNokta(P, s, 15, AVS[1], _k); return [(_j[0] + _k[0]) / 2, (_j[1] + _k[1]) / 2, (_j[2] + _k[2]) / 2]; }, elNokta = (P, s) => [...kemNokta(P, s, 15, AVS[1], _k)];

/* Gol tekrarı için kayıt: halka biçiminde tek bellek, oyun sırasında yeni nesne üretmez */
const KAP = 420, EN = N_ * ALAN + 4;
export class Kayıt {
  constructor() { this.V = new Float32Array(KAP * EN); this.n = 0; this.b = 0; }
  sil() { this.n = this.b = 0; }
  yaz(W, x, y, z, dt) { const i = ((this.b + this.n) % KAP) * EN; this.V.set(W, i); this.V[i + EN - 4] = x; this.V[i + EN - 3] = y; this.V[i + EN - 2] = z; this.V[i + EN - 1] = dt; if (this.n < KAP) this.n++; else this.b = (this.b + 1) % KAP; }
  yer(k) { return ((this.b + k) % KAP) * EN; }
  top(k, c) { return this.V[this.yer(k) + EN - 4 + c]; }
  dt(k) { return this.top(k, 3); }
  /* i ile j arası ayrı bir kayda çıkarılır (saklanan gol). Saniyede 30 an yeter, bellek yarıya iner */
  kes(i, j) {
    const L = []; let t = 0; for (let k = i; k <= j; k++) { t += this.dt(k); if (k == i || k == j || t > .024) { L.push([k, t]); t = 0; } }
    const Q = Object.create(Kayıt.prototype); Q.V = new Float32Array(L.length * EN); Q.n = L.length; Q.b = 0; L.forEach(([k, t], q) => { const y = this.yer(k); Q.V.set(this.V.subarray(y, y + EN), q * EN); Q.V[q * EN + EN - 1] = t; }); return Q;
  }
  /* k ile k+1 arasında f kadar ilerideki an */
  ara(k, f, W, top) {
    const V = this.V, a = this.yer(k), b = this.yer(Math.min(this.n - 1, k + 1)), ge = V[b + EN - 1]; for (let n = 0; n < N_; n++) { const o = n * ALAN, i = a + o, j = b + o, at = Math.abs(V[i] - V[j]) + Math.abs(V[i + 1] - V[j + 1]) > 1.2; for (let c = 0; c < ALAN; c++) W[o + c] = c < 6 && !at ? lerp(V[i + c], V[j + c], f) : V[i + c]; W[o + AD] = V[i + AD] + (V[j + AD] - V[i + AD] - Math.round(V[j + AD] - V[i + AD])) * f; W[o + DT] = V[i + DU] == V[j + DU] && V[j + DT] >= V[i + DT] ? lerp(V[i + DT], V[j + DT], f) : V[i + DT] + ge * f; }
    for (let c = 0; c < 3; c++) top[c] = lerp(V[a + EN - 4 + c], V[b + EN - 4 + c], f);
  }
}
