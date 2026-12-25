/* Sakaryaspor Kariyer: maç motoru. 22 oyuncu, top, hakem ve yapay zekâ. Ekrana hiçbir şey çizmez, Node içinde de çalışır.
   Eksenler: x sahanın boyu (kaleler ±52,5), z eni (±34), y yukarı. Takım 0 kullanıcının takımı. */
import { DİZİLİŞ, bölge, zar, uyum } from './lig.js';

export const SX = 52.5, SZ = 34, R = .11, KG = 3.66, KH = 2.44;
const G = 9.81, YAV = 3.3;
/* kaleci: gövdeye gelen topta hareket süreleri (yerden, göğüs, hava), topa değme anı ve uçuşta ellerin ayaktan uzaklığı */
export const BLOK = { A: 1.05, O: .85, Y: 1 }, DEĞ = .3, ELU = 1.04;
const TAU = Math.PI * 2, açıF = a => a - TAU * Math.round(a / TAU);
const sınır = (x, a, b) => (x < a ? a : x > b ? b : x), uz = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz), karış = (a, b, t) => a + (b - a) * t;

/* zorluk: rakibin hızı, topa tepkisi, top kapması, isabeti; bizim yardım payımız */
export const ZORLUK = {
  kolay: { hız: .93, tepki: .56, kap: .62, isabet: 1.6, karar: .55, kaleci: -.1, yardım: 1.6, pas: .5, araya: .5 },
  normal: { hız: .985, tepki: .35, kap: .9, isabet: 1.25, karar: .4, kaleci: 0, yardım: 1.32, pas: .6, araya: .8 },
  zor: { hız: 1.03, tepki: .2, kap: 1.15, isabet: .95, karar: .27, kaleci: .05, yardım: 1.15, pas: .74, araya: .95 },
};
const OYUN = { savunma: -5, dengeli: 0, hücum: 5 };

const top_ = m => m.top.s;
export class Maç {
  /* takım: [{ad, oyuncu:[{no,m,g,k}], diz, oyun}] x 2; ev: ev sahibi 0/1; ilk: ilk maç skoru [biz, rakip] */
  constructor({ takım, ev = 0, devre = 120, zorluk = 'normal', eleme = false, ilk = null, tohum = 1, insan = true }) {
    this.r = zar(tohum | 0); this.takım = takım; this.ev = ev; this.devreSn = devre; this.Z = ZORLUK[zorluk]; this.eleme = eleme; this.ilk = ilk; this.insan = insan;
    this.yön = [1, -1]; this.skor = [0, 0]; this.bölüm = 1; this.dk = 0; this.olay = []; this.t = 0; this.faz = 'kur'; this.sp = null;
    this.ist = { şut: [0, 0], isabet: [0, 0], pas: [0, 0], tamam: [0, 0], korner: [0, 0], faul: [0, 0], ofsayt: [0, 0], top: [0, 0] };
    this.goller = []; this.kart = []; this.top = { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0, fx: 0, s: null, son: 0, sonP: null, ağ: 0 };
    this.o = [0, 1].map(t => takım[t].oyuncu.map((q, i) => this.oyuncuKur(t, i, q))); this.hep = [...this.o[0], ...this.o[1]];
    this.aktif = this.o[0][9]; this.alıcı = null; this.yol = []; this.yolT = 0; this.pasA = null; this.ofs = null; this.kuyruk = null; this.elDeğ = 0; this.pen = null; this.gerilim = 0;
    this.başla = this.r() < .5 ? 0 : 1; this.santra(this.başla);
  }
  oyuncuKur(t, i, q) {
    const [m, u, v] = DİZİLİŞ[this.takım[t].diz][i], b = bölge(m), g = q.g * uyum({ m: q.m || m }, m) * (.92 + .08 * (q.en ?? 100) / 100), ev = this.ev == t ? 1 : 0;
    const hız = 7.25 + (g + ev - 44) * .021 + (m[0] == 'S' && m != 'STP' ? .35 : m == 'STP' ? -.05 : 0) + (this.r() - .5) * .3;
    return { t, i, no: q.no, m, b, u, v, k: q.k, g, hız: hız * (t && this.insan ? this.Z.hız : 1), be: sınır((g - 24) / 55, .1, 1.1), x: 0, z: 0, vx: 0, vz: 0, wx: 0, wz: 0, yx: 1, yz: 0, en: q.en ?? 100, cd: 0, kd: 0, dr: 'n', dt: 0, ad: this.r(), sarı: 0, dışarı: false, hx: 0, hz: 0, kş: 0, kr: this.r(), dal: null, tn: this.r() * 1000 | 0 };
  }
  /* oyuncu değişikliği */
  değiştir(t, i, q) { const e = this.o[t][i], y = this.oyuncuKur(t, i, q); for (const k of ['x', 'z', 'yx', 'yz', 'vx', 'vz']) y[k] = e[k]; this.o[t][i] = y; this.hep = [...this.o[0], ...this.o[1]]; if (this.top.s == e) this.top.s = y; if (this.aktif == e) this.aktif = y; if (this.sp && this.sp.p == e) this.sp.p = y; this.olay.push({ ad: 'değişiklik', t, çıkan: e.no, giren: q.no }); return e; }
  dizDeğiş(t, diz, oyun) { this.takım[t].diz = diz; this.takım[t].oyun = oyun; this.o[t].forEach((p, i) => { const [m, u, v] = DİZİLİŞ[diz][i]; p.m = m; p.b = bölge(m); p.u = u; p.v = v; }); }
  bildir(ad, o = {}) { this.olay.push({ ad, dk: this.dakika(), ...o }); }
  dakika() { const s = [0, 45, 90, 105][this.bölüm - 1] + this.dk, son = [45, 90, 105, 120][this.bölüm - 1]; return s >= son ? `${son}+${Math.floor(s - son) + 1}` : `${Math.floor(s) + 1}`; }
  toplam(t) { return this.skor[t] + (this.ilk ? this.ilk[t] : 0); }
  n() { return this.r() + this.r() + this.r() - 1.5; } /* yaklaşık normal, -1,5..1,5 */

  /* ---------- Adım ---------- */
  adım(dt, g = {}) {
    this.t += dt; const top = this.top; top.px = top.x; top.py = top.y; top.pz = top.z; /* çizim iki adımın arasını bulsun diye önceki yerler saklanır */
    for (const p of this.hep) { p.px = p.x; p.pz = p.z; p.pyx = p.yx; p.pyz = p.yz; p.pad = p.ad; p.cd = Math.max(0, p.cd - dt); p.kd = Math.max(0, p.kd - dt); if (p.elde && top.s != p) p.elde = 0; if (p.dr != 'n') { p.dt += dt; if (p.dt >= this.süre(p)) this.durBit(p); } }
    if (this.faz == 'oyun') this.oyna(dt, g);
    else if (this.faz == 'dur') { this.sp.sn -= dt; this.serbestDolaş(dt); this.topFizik(dt); if (this.sp.sn <= 0) this.yerleş(); }
    else if (this.faz == 'kur') this.kurAdım(dt, g);
    else if (this.faz == 'gol') { this.golT -= dt; this.sevin(dt); this.topFizik(dt); if (this.golT <= 0) this.santra(1 - this.golTk); }
    else if (this.faz == 'pen') this.penAdım(dt, g);
    this.gerilim = this.faz == 'gol' ? 1 : karış(this.gerilim, sınır((Math.abs(top.x) - 22) / 26, 0, 1) * (this.faz == 'oyun' ? .8 : .4), dt * 1.5);
  }

  süre(p) { return p.dr == 'a' ? (p.dal ? p.dal.T + .6 : 0) : p.dr == 'b' ? (p.elde || p.dt < BLOK[p.bl] * DEĞ ? BLOK[p.bl] : .5) : p.dr == 'w' ? p.ws : SÜRE[p.dr]; }
  /* biten hareketten sonra: uçuştan kalkışa, kalkıştan ayağa; elinde top varsa topla bekler. Vuruş hazırlığı bitince top çıkar */
  durBit(p) {
    if (p.dr == 'a') { p.dr = 'g'; p.dt = 0; return; } if (p.dr == 'w') { const f = p.wf; p.dr = 'n'; p.dt = 0; p.wf = null; if (f && this.top.s == p && this.faz == 'oyun') f(); else p.ha = null; return; }
    p.dr = p.elde && this.top.s == p ? 't' : 'n'; p.dt = 0; p.dal = null; p.ha = null; p.bz = null;
  }
  /* vuruştan önce kısa bir ayak hazırlığı: vt ş sert, p pas, e elle */
  hazırla(p, sn, vt, yx, yz, f) { p.dr = 'w'; p.dt = 0; p.ws = sn; p.wf = f; p.vt = vt; p.va = Math.cos(p.ad * TAU) > 0 ? 1 : -1; p.ha = Math.atan2(yz, yx); }

  /* ---------- Başlatmalar ---------- */
  santra(t) { this.sp = { tür: 'santra', t, x: 0, z: 0 }; this.yerleş(); }
  dur(tür, t, x, z, sn = 1) { if (this.faz != 'oyun') return; this.faz = 'dur'; this.sp = { tür, t, x, z, sn }; this.top.s = null; this.kuyruk = null; }
  yerleş() {
    const s = this.sp, top = this.top; if (s.tür == 'devre') { this.faz = 'devre'; return; }
    if (s.tür == 'penaltı') return this.penKur(s.t);
    top.s = null; Object.assign(top, { x: s.x, y: R, z: s.z, vx: 0, vy: 0, vz: 0, fx: 0, ağ: 0 }); this.alıcı = this.ofs = this.pasA = null;
    const Y = this.yön[s.t], O = this.o[s.t].filter(p => !p.dışarı);
    for (const p of this.hep) { p.dr = 'n'; p.dt = 0; p.dal = p.wf = p.ha = p.bz = null; p.elde = 0; p.vx = p.vz = p.wx = p.wz = 0; p.cd = p.kd = 0; if (p.dışarı) { p.x = 0; p.z = -70; } }
    /* topu kullanacak oyuncu */
    let k; if (s.tür == 'santra') k = O.find(p => p.m == 'SF') || O[O.length - 1]; else if (s.tür == 'aut') k = this.o[s.t][0];
    else { const iş = O.filter(p => p.b != 'K'); if (s.tür == 'korner' || s.tür == 'serbest' && s.x * Y > 15) k = iş.reduce((a, b) => ((b.b != 'D' ? b.be : 0) > (a.b != 'D' ? a.be : 0) ? b : a)); else k = iş.reduce((a, b) => { const f = p => { const h = this.ev_(p); return uz(h[0], h[1], s.x, s.z); }; return f(b) < f(a) ? b : a; }); }
    s.p = k; s.sn = 0;
    for (const p of this.hep) { if (p.dışarı) continue; let [x, z] = s.tür == 'santra' ? this.santraYer(p) : this.dizYer(p, s);
      if (p == k) { x = s.x - Y * (s.tür == 'taç' ? 0 : .7); z = s.z + (s.tür == 'taç' ? Math.sign(s.z) * .35 : s.tür == 'korner' ? Math.sign(s.z) * .5 : -.25); if (s.tür == 'korner') x = s.x + Y * .5; }
      else if (p.t != s.t) { const m = s.tür == 'taç' ? 2.5 : 9.3, d = uz(x, z, s.x, s.z); if (d < m) { let ux = (x - s.x) / (d || 1), uzz = (z - s.z) / (d || 1); if (!d) ux = -Y; x = s.x + ux * m; z = s.z + uzz * m; if (Math.abs(x) > SX - .5 || Math.abs(z) > SZ - .5) { const c = Math.hypot(s.x, s.z) || 1; x = s.x - s.x / c * m; z = s.z - s.z / c * m; } } }
      p.x = sınır(x, -SX - 1, SX + 1); p.z = sınır(z, -SZ - 1, SZ + 1); const d = uz(p.x, p.z, top.x, top.z) || 1; p.yx = (top.x - p.x) / d; p.yz = (top.z - p.z) / d; }
    if (k) { const h = s.tür == 'korner' ? [Y * (SX - 9) - s.x, -s.z] : s.tür == 'taç' ? [Y * .4, -Math.sign(s.z)] : [Y, 0], l = Math.hypot(...h); k.yx = h[0] / l; k.yz = h[1] / l; }
    if (s.tür == 'santra') { this.top.x = 0; }
    this.faz = 'kur'; this.aktif = s.t == 0 ? k : this.enYakın(0, s.x, s.z); this.bildir('kuruldu', { tür: s.tür, t: s.t });
  }
  /* Alıştırma maçı: topu istenen takıma verip oyunu hemen başlatır.
     kip 1: top bizde, orta saha; 2: top bizde, kaleyle karşı karşıya; 3: top rakipte, kapılmaz; 4: top rakipte, kapılır */
  alışKur(kip) {
    const hü = kip < 3 ? 0 : 1, Y = this.yön[0], n = this.olay.length, top = this.top; this.alış = kip; this.sp = { tür: 'santra', t: hü, x: 0, z: 0 }; this.yerleş(); this.olay.length = n; this.şutB = this.kuyruk = null;
    top.x = kip == 1 ? -Y * 6 : kip == 2 ? Y * 32 : Y * 3; top.z = kip < 3 ? 4 : -3; top.son = hü; for (const p of this.hep) [p.x, p.z] = this.ev_(p, hü);
    const k = this.enYakın(hü, top.x, top.z), Yk = this.yön[hü]; k.x = top.x - Yk * .55; k.z = top.z; k.yx = Yk; k.yz = 0;
    for (const p of this.o[1 - hü]) { if (p.b == 'K') continue; if (kip == 2) p.x = Math.min(p.x * Y, 20) * Y; const d = uz(p.x, p.z, top.x, top.z) || 1, m = 9; if (d < m) { p.x = top.x + (p.x - top.x) / d * m; p.z = top.z + (p.z - top.z) / d * m; } }
    if (hü) { const a = this.enYakın(0, top.x, top.z); a.x = top.x - Y * 8; a.z = top.z + 2; this.aktif = a; } this.faz = 'oyun'; this.sahipOl(k);
  }
  santraYer(p) { const Y = this.yön[p.t]; let a = (p.u * 105 - SX) * .62 - 11; if (p.b == 'K') a = -49; const c = this.sp.t == p.t && p.b == 'H' && p != this.sp.p && Math.abs(p.v) < .5; a = Math.min(a, p.b == 'H' ? -1.2 : -4); if (c) a = -1.2; return [a * Y, p.v * 27 * Y + (c ? 7 * Y : 0)]; }
  /* duran topta diziliş: korner ve yakın serbest vuruşta ceza sahası dolar */
  dizYer(p, s) {
    const Y = this.yön[p.t], H = this.yön[s.t], hü = p.t == s.t, sa = s.x * H, yakın = s.tür == 'korner' || s.tür == 'serbest' && sa > 22;
    if (p.b == 'K') return hü ? (s.tür == 'aut' ? [s.x - Y * .8, s.z] : [-Y * (SX - 9), 0]) : yakın ? [H * (SX - .9), Math.sign(s.z) * -.4] : [-Y * (SX - 4), 0];
    if (yakın) { const i = p.i, k = [[8, 1.5], [10, -3], [7, 4], [12, 5], [14, -6], [18, 0], [21, 8], [22, -9], [9, -.5], [6.5, -2], [11, 2]][i], ş = (this.r() - .5) * 1.6;
      if (hü) { if (p.b == 'D' && Math.abs(p.v) > .5) return [H * (sa > 30 ? 12 : 2), p.v * 14 * Y]; return [H * (SX - k[0] - 1.3), k[1] * 1.1 + ş]; }
      if (p.m == 'SF') return [H * 14, p.v * 20 * Y]; return [H * (SX - k[0] + .4), k[1] * 1.1 + ş * .5]; }
    const [x, z] = this.ev_(p, s.t); return [x, z];
  }

  /* ---------- Yer tutma ---------- */
  ev_(p, sahip = this.sahipT()) {
    const Y = this.yön[p.t], top = this.top, ba = top.x * Y, bb = top.z * Y, a0 = p.u * 105 - SX, o = OYUN[this.takım[p.t].oyun] || 0; let a, b;
    if (p.b == 'K') { const d = Math.hypot(SX + ba, bb) || 1, k = sınır((d - 4) * .13, .7, sahip == p.t ? 13 : 7); return [(-SX + (SX + ba) / d * k) * Y, (bb / d * k * .95) * Y]; }
    if (sahip == p.t) {
      a = a0 * .8 + ba * .55 + 3 + o; b = p.v * 29 + bb * .2;
      if (p.b == 'D') { a = Math.min(a, ba - (Math.abs(p.v) > .5 ? 2 : 11), Math.abs(p.v) > .5 ? 30 : 6); if (Math.abs(p.v) > .5 && bb * p.v > 0 && ba > 0) a += 6; }
      if (p.b == 'O') a = Math.min(a, ba + 9, 36);
      if (ba > 24) { if (p.b == 'H') { a = Math.max(a, p.m == 'SF' ? 43 : 38); if (p.m != 'SF' && bb * p.v < 0) b = p.v * 9; if (p.m == 'SF') b = p.v * 14 - Math.sign(bb) * 1.5; } else if (p.b == 'O') b *= .7; }
      if (p.b == 'H') { a = Math.min(a, this.ofsÇizgi(p.t) - .7, 47); }
    } else {
      a = a0 * .66 + ba * .5 - 5 + o * .6; b = p.v * 23 + bb * .36;
      if (p.b == 'D') { a = sınır(a, -44, 8); a = Math.min(a, Math.max(ba - 5, -46)); if (ba < -30) b = p.v * 13 + bb * .3; }
      else if (p.b == 'O') a = sınır(a, -38, 25); else a = Math.max(a, ba * .5 - 14, -20);
    }
    return [sınır(a, -50, 50) * Y, sınır(b, -32.5, 32.5) * Y];
  }
  sahipT() { const s = this.top.s; return s ? s.t : this.alıcı ? this.alıcı.t : this.top.son; }
  /* rakip savunmanın sondan ikinci oyuncusu (hücum ekseninde) */
  ofsÇizgi(t) { const Y = this.yön[t]; let a = -99, b = -99; for (const q of this.o[1 - t]) { if (q.dışarı) continue; const k = q.x * Y; if (k > a) { b = a; a = k; } else if (k > b) b = k; } return Math.max(b, this.top.x * Y, 0); }
  enYakın(t, x, z, hariç) { let b = null, m = 1e9; for (const p of this.o[t]) { if (p.dışarı || p == hariç || p.b == 'K') continue; const d = uz(p.x, p.z, x, z); if (d < m) { m = d; b = p; } } return b; }
  boşluk(t, x, z) { let m = 99; for (const q of this.o[1 - t]) if (!q.dışarı) m = Math.min(m, uz(q.x, q.z, x, z)); return m; }

  /* ---------- Oyun ---------- */
  oyna(dt, g) {
    const top = this.top, hızD = 45 / this.devreSn; this.dk += dt * (this.bölüm > 2 ? hızD * 1.0 : hızD); const s = top.s; if (s) this.ist.top[s.t] += dt;
    /* bölüm sonu */
    const son = this.bölüm > 2 ? 15 : 45; if (this.dk > son + 1.2 + (this.bölüm % 2 ? 0 : 1.4) && (Math.abs(top.x) < 30 || this.dk > son + 5) || this.dk > son + 6) return this.bölümBitir();
    this.yolT -= dt; if (!s && this.yolT <= 0) { this.yolÇiz(); this.yolT = .08; }
    this.kontrol(dt, g); this.zekâ(dt, g);
    for (const p of this.hep) if (!p.dışarı) this.yürü(p, dt); this.ayır();
    this.kayBak(); if (this.faz != "oyun") return; if (top.s) this.sür(dt); else { this.topFizik(dt); this.topAl(); } this.sınırBak();
  }
  /* boştaki topun önümüzdeki üç saniyesi */
  yolÇiz() { const t = this.top, b = this.yolB ??= {}; for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'fx']) b[k] = t[k]; for (let i = 0; i < 34; i++) { for (let k = 0; k < 2; k++) uçur(b, .05); const q = this.yol[i] ??= [0, 0, 0]; q[0] = b.x; q[1] = b.y; q[2] = b.z; } }
  varış(p, tepki = .1) { const v = p.hız * (.93 + .07 * p.en / 100), Y = this.yol; for (let i = 0; i < Y.length; i++) { const t = (i + 1) * .1, q = Y[i]; if (q[1] > 1.9) continue; if (Math.abs(q[0]) > SX + 1 || Math.abs(q[2]) > SZ + 1) break; if (uz(p.x + p.vx * .15, p.z + p.vz * .15, q[0], q[2]) <= .5 + v * Math.max(0, t - tepki)) return [t, q[0], q[2]]; } const q = Y[Y.length - 1]; return [3.4 + uz(p.x, p.z, q[0], q[2]) / v, sınır(q[0], -SX, SX), sınır(q[2], -SZ, SZ)]; }

  /* kullanıcı kumandası */
  kontrol(dt, g) {
    if (!this.insan) return; const top = this.top, s = top.s; this.elDeğ = Math.max(0, this.elDeğ - dt);
    if (s && s.t == 0) this.aktif = s; else if (this.alıcı && this.alıcı.t == 0) { if (!this.elDeğ) this.aktif = this.alıcı; }
    else if (!this.elDeğ) { const e = this.savunan(), d = uz(this.aktif.x, this.aktif.z, top.x, top.z), f = uz(e.x, e.z, top.x, top.z); if (this.aktif.dışarı || this.aktif.b == 'K' || f < d - 5 || this.sahipD) { this.aktif = e; this.sahipD = 0; } }
    if (this.kuyruk && (this.kuyruk.sn -= dt) <= 0) this.kuyruk = null;
    if (this.kuyruk && s && s.t == 0 && (s.dr == 'n' || s.dr == 't' || s.dr == 'c')) { const k = this.kuyruk; this.kuyruk = null; this.vur(s, k, k.x, k.z); }
    for (const e of g.olay || []) {
      const biz = s && s.t == 0; if (e.t == 'değiş') { this.oyuncuSeç(); continue; }
      if (e.t == 'kay') { if (!biz) this.kay(this.aktif, g); continue; }
      const yx = g.x || 0, yz = g.z || 0;
      if (biz) this.vur(s, e, yx, yz); else if (this.alıcı && this.alıcı.t == 0 || !s) this.kuyruk = { ...e, x: yx, z: yz, sn: .7 };
    }
  }
  savunan(hariç) { const top = this.top, Y = this.yön[0], h = top.s || top; let b = this.aktif, m = 1e9; for (const p of this.o[0]) { if (p.dışarı || p.b == 'K' || p == hariç || p.dr == 'd') continue; let d = uz(p.x, p.z, h.x + (h.vx || 0) * .3, h.z + (h.vz || 0) * .3); if (p.x * Y > h.x * Y + 1) d += 4; if (d < m) { m = d; b = p; } } return b; }
  oyuncuSeç() { if (this.top.s && this.top.s.t == 0) return; const e = this.savunan(this.aktif); if (e) { this.aktif = e; this.elDeğ = 1.6; } }
  /* kullanıcı ya da kuyruktaki vuruş */
  vur(p, e, x, z) {
    if (p.dr != 'n' && p.dr != 't' && p.dr != 'c') { if (this.insan && p.t == 0 && p.dr != 'w') this.kuyruk = { ...e, x, z, sn: .7 }; return; } /* erken basılan tuş kaybolmaz */ const l = Math.hypot(x, z), yx = l > .2 ? x / l : p.yx, yz = l > .2 ? z / l : p.yz;
    const Y = this.yön[p.t], hv = e.t == 'orta' || e.t == 'hara', el = p.elde && top_(this) == p;
    if (e.t == 'şut') { const gx = Y * SX - p.x, gz = (l > .2 ? Math.sign(z) * 2 : 0) - p.z, d = Math.hypot(gx, gz) || 1; return this.hazırla(p, el ? .3 : .12, 'ş', gx / d, gz / d, () => this.şut(p, e.güç ?? .5, l > .2 ? z : 0, l > .2)); }
    const q0 = this.pasHedef(p, yx, yz, e.t), dx = q0 ? q0.x - p.x : yx, dz = q0 ? q0.z - p.z : yz, d = Math.hypot(dx, dz) || 1;
    this.hazırla(p, el ? .3 : hv ? .09 : .05, el && !hv ? 'e' : hv ? 'ş' : 'p', dx / d, dz / d, () => { const q = this.pasHedef(p, yx, yz, e.t) || q0; if (q) this.pasVer(p, q, e.t); else this.boşaVur(p, yx, yz, hv ? 26 : 14, hv); });
  }
  /* tür: pas, ara (yerden), orta, hara (havadan pas ve ara pas) */
  pasHedef(p, yx, yz, tür) {
    const hava = tür == 'orta' || tür == 'hara', ara = tür == 'ara' || tür == 'hara';
    const Y = this.yön[p.t], ça = p.x * Y > 28 && Math.abs(p.z) > 11 && tür == 'orta'; let b = null, m = 1e9;
    for (const q of this.o[p.t]) { if (q == p || q.dışarı) continue; const dx = q.x + q.vx * .4 - p.x, dz = q.z + q.vz * .4 - p.z, d = Math.hypot(dx, dz); if (d < 2.5 || d > (hava ? 58 : 42)) continue; const aç = Math.acos(sınır((dx * yx + dz * yz) / d, -1, 1)), boş = this.boşluk(p.t, q.x, q.z); let s;
      if (ça) { if (q.x * Y < 34) continue; s = -boş * .25 - q.x * Y * .03 + (q.m == 'SF' ? -.5 : 0) + Math.abs(q.z) * .05 + aç * .5; }
      else { if (aç > 1.15) continue; if (q.b == 'K' && aç > .5) continue; s = aç * 2.6 + Math.abs(d - (hava ? 28 : 15)) * .022 - Math.min(boş, 6) * .05; if (ara) s -= (q.x * Y - p.x * Y) * .012 + (q.b == 'H' ? .25 : 0); if (q.x * Y > this.ofsÇizgi(p.t) + .3) s += .5; if (tür == 'pas') s += (1 - this.kulvar(p, q.x, q.z)) * (this.insan && !p.t ? .85 : .35); else if (tür == 'ara' && this.insan && !p.t) { const h = this.pasYeri(p, q, tür); s += (1 - this.kulvar(p, h.x, h.z)) * .4; } }
      if (s < m) { m = s; b = q; } }
    return b;
  }
  /* pas yolunun açıklığı 0-1 */
  kulvar(p, x, z) { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1; let m = 1; for (const q of this.o[1 - p.t]) { if (q.dışarı) continue; const t = sınır(((q.x - p.x) * dx + (q.z - p.z) * dz) / (d * d), 0, 1); if (t < .06) continue; const u = uz(q.x, q.z, p.x + dx * t, p.z + dz * t); m = Math.min(m, sınır((u - .5) / (1.2 + t * d * .11), 0, 1)); } return m; }

  /* ---------- Vuruşlar ---------- */
  bırak(p, vx, vy, vz) { const top = this.top; top.s = null; top.son = p.t; top.sonP = p; Object.assign(top, { vx, vy, vz, fx: 0 }); if (top.y < R) top.y = R; const l = Math.hypot(vx, vz) || 1; if (p.dr != 'h') { p.dr = this.sp && this.sp.tür == 'taç' && this.faz != 'oyun' ? 'o' : 'v'; p.dt = 0; p.vt ??= l > 15 ? 'ş' : 'p'; p.va ??= Math.cos(p.ad * TAU) > 0 ? 1 : -1; } p.ha = Math.atan2(vz, vx); p.elde = 0; p.wf = null; p.cd = .45; this.yolT = 0; this.alıcı = null; this.vurT = this.t; this.vurP = p; }
  hata(p) { const b = this.boşluk(p.t, p.x, p.z), k = p.t && this.insan ? this.Z.isabet : this.insan ? 1 / this.Z.yardım : 1; return (.35 + (1 - p.be) * .9) * (b < 1.8 ? 1.55 : 1) * k; }
  /* pasın gideceği yer (hatasız); yerdeki yuvarlak da burayı gösterir */
  pasYeri(p, q, tür) {
    const Y = this.yön[p.t], hv = tür == 'orta' || tür == 'hara', d = uz(p.x, p.z, q.x, q.z), T = hv ? .62 + d * .026 : d / 13.5; let x = q.x + q.vx * T * .85, z = q.z + q.vz * T * .85;
    if (tür == 'ara' || tür == 'hara') { const il = 5 + d * (hv ? .16 : .22); x = q.x + q.vx * T * .6 + Y * il; z = q.z + q.vz * T * .6 - Math.sign(q.z) * (Math.abs(q.z) > 14 ? 1 : 0); x = Y * Math.min(x * Y, SX - 7); }
    return { x: sınır(x, -SX + 1.5, SX - 1.5), z: sınır(z, -SZ + 1.2, SZ - 1.2), d };
  }
  pasVer(p, q, tür) {
    const Y = this.yön[p.t], hv = tür == 'orta' || tür == 'hara', b = this.pasYeri(p, q, tür), er = this.hata(p) * (this.insan && !p.t ? this.Z.pas : 1); let T, x = b.x + this.n() * er * b.d * .045, z = b.z + this.n() * er * b.d * .045;
    const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1; this.ist.pas[p.t]++; this.ofsBak(p);
    if (hv) { T = .62 + d * .026; this.bırak(p, dx / T, G * T / 2, dz / T); } else { const v = Math.min(25, Math.sqrt(30 + 2 * YAV * 1.25 * d) * (tür == 'ara' ? .98 : 1.04) * (this.insan && !p.t ? 1.05 : 1)); this.bırak(p, dx / d * v, tür == 'ara' && this.kulvar(p, x, z) < .25 ? 3.2 : 0, dz / d * v); }
    this.alıcı = q; this.alT = this.t; q.hx = x; q.hz = z; this.pasA = { p, q, t: p.t }; if (this.insan && !p.t) this.hedef = { x: b.x, z: b.z, ara: tür == 'ara' || tür == 'hara', t: this.t };
  }
  boşaVur(p, yx, yz, d, hv) { this.ofsBak(p); const er = this.hata(p) * .06, a = Math.atan2(yz, yx) + this.n() * er, T = .62 + d * .026; if (hv) this.bırak(p, Math.cos(a) * d / T, G * T / 2, Math.sin(a) * d / T); else { const v = Math.sqrt(20 + 2 * YAV * d); this.bırak(p, Math.cos(a) * v, 0, Math.sin(a) * v); } this.pasA = null; }
  uzaklaştır(p) { const Y = this.yön[p.t]; this.boşaVur(p, Y * .8, (Math.sign(p.z) || 1) * .6, 34 + this.r() * 8, true); }
  şut(p, güç, yz, el, kafa = false) {
    const Y = this.yön[p.t], gx = Y * SX, top = this.top, D = uz(top.x, top.z, gx, 0); if (D > 46 && !kafa) return this.boşaVur(p, Y, -p.z / 60, 46, true);
    const kl = this.o[1 - p.t][0]; let tz; if (el && Math.abs(yz) > .25) tz = Math.sign(yz) * karış(1.2, 3.25, sınır((Math.abs(yz) - .25) / .55, 0, 1)); else { const s = kl.z > top.z * .12 ? -1 : 1; tz = s * (2.1 + this.r() * .9); }
    const er = this.hata(p), hz = kafa ? 13 + 5 * güç : 17.5 + 13 * güç, h = .25 + 2.45 * Math.pow(güç, 1.7), x = gx - top.x, q = .22 + D * .037; tz += this.n() * er * q * 1.5; let ty = Math.max(R, h + this.n() * er * q * .7); if (kafa) ty = Math.max(.2, 1.1 + this.n() * 1.1);
    const T = Math.hypot(x, tz - top.z) / hz, vy = (ty - top.y + .5 * G * T * T) / T, fx = kafa || D < 9 ? 0 : (Math.sign(tz - top.z * .3) || 1) * (.8 + this.r() * 2.6) * (güç < .8 ? 1 : .4); this.ist.şut[p.t]++; if (Math.abs(tz) < KG && ty < KH) this.ist.isabet[p.t]++;
    this.bırak(p, x / T, vy, (tz - top.z) / T - .5 * fx * T); top.fx = fx; this.pasA = null; this.ofs = null; this.şutB = { t: p.t, p, tz, ty, T, t0: this.t, hz, k: null }; this.bildir('şut', { t: p.t, no: p.no, kafa });
  }
  ofsBak(p) { const Y = this.yön[p.t], ç = this.ofsÇizgi(p.t); this.ofs = null; if (this.sp && this.faz != 'oyun' && this.sp.tür != 'serbest') return; const S = this.o[p.t].filter(q => q != p && !q.dışarı && q.x * Y > ç + .35); if (S.length) this.ofs = new Set(S); }

  /* ---------- Topa sahip olma ---------- */
  sür(dt) {
    const p = this.top.s, top = this.top, v = Math.hypot(p.vx, p.vz); if (p.elde) return this.elTop(p);
    /* top ayağın önünde, oyuncunun çevresinden döner (gövdenin içinden geçmez); depar atarken her adımda öne itilir, sert dönüşte ayağa çekilir */
    const ox = top.x, oz = top.z, yeni = this.t - (p.sahT || 0) < .28, it = sınır((v - 3) * .075, 0, .36) * (p.dr == 'w' ? .2 : 1); let ön = .42 + .03 * v + it * (.5 - .5 * Math.cos(p.ad * TAU * 2)), a = Math.atan2(top.z - p.z, top.x - p.x), d = uz(top.x, top.z, p.x, p.z);
    const f = açıF(Math.atan2(p.yz, p.yx) + .16 - a), af = Math.abs(f), e = 1 - Math.exp(-dt * (yeni ? 9 : 16)); if (af > .7) ön = karış(ön, .34, sınır((af - .7) / 1.1, 0, 1)); a += sınır(f * (1 - Math.exp(-dt * 18)), -dt * 12, dt * 12); d += (ön - d) * e;
    top.x = p.x + Math.cos(a) * d; top.z = p.z + Math.sin(a) * d; top.y = Math.max(R, top.y - dt * 3.4); top.vx = (top.x - ox) / dt; top.vz = (top.z - oz) / dt; top.vy = 0; top.son = p.t; top.sonP = p;
  }
  /* kalecinin elindeki topun yaklaşık yeri (çizimde tam avucun içine konur) */
  elTop(p) {
    const top = this.top; let yan = 0, ön = .36, y = 1.12; if ((p.dr == 'a' || p.dr == 'g') && p.dal) { const D = p.dal, e = p.dr == 'g' ? 1 : sınır((p.dt - D.T) / .45, 0, 1), k = p.dr == 'g' ? sınır(p.dt / .7, 0, 1) : 0; yan = karış(karış(ELU, .5, e), 0, k); ön = .3; y = karış(karış(D.y, .26, e), 1.1, k); top.x = p.x + p.yx * ön; top.z = p.z + D.s * yan + p.yz * ön; }
    else { if (p.dr == 'b') { const e = sınır((p.dt / BLOK[p.bl] - DEĞ) / .3, 0, 1); y = karış(p.bl == 'A' ? .18 : p.bl == 'Y' ? 2.1 : 1.15, 1.08, e); ön = karış(.5, .34, e); } else if (p.dr == 'w' && p.vt == 'ş') { y = karış(1.1, .4, sınır(p.dt / p.ws, 0, 1)); ön = .5; } top.x = p.x + p.yx * ön; top.z = p.z + p.yz * ön; }
    top.y = y; top.vx = top.vy = top.vz = 0; top.son = p.t; top.sonP = p;
  }
  sahipOl(p) {
    const top = this.top, önce = top.son; top.s = p; top.fx = 0; this.sahipD = 1; if (this.pasA && this.pasA.t == p.t && p != this.pasA.p) { this.ist.tamam[p.t]++; p.asist = { p: this.pasA.p, t: this.t }; } else if (this.pasA && this.pasA.t != p.t) p.asist = null; if (önce != p.t) p.asist = null;
    this.alıcı = null; this.pasA = null; this.şutB = null; p.kr = .25 + this.r() * .3; p.sahT = this.t; p.elde = 0; p.vt = p.va = null; p.kon = önce != p.t || top.y > .5 || uz(top.vx, top.vz, p.vx, p.vz) > 5 ? (top.y > .55 ? 2 : 1) : 0;
    if (this.ofs) { const o = this.ofs.has(p); this.ofs = null; if (o && önce == p.t) { this.ist.ofsayt[p.t]++; this.bildir('ofsayt', { t: p.t }); top.s = null; return this.dur('serbest', 1 - p.t, p.x, p.z, 1.1); } }
    if (this.elleTutar(p, önce)) { p.elde = 1; p.tut = 0; p.kon = 0; top.vx = top.vy = top.vz = 0; if (p.dr != 'a' && p.dr != 'b') { p.dr = 'b'; p.bl = top.y < .6 ? 'A' : top.y < 1.75 ? 'O' : 'Y'; p.dt = BLOK[p.bl] * .26; } }
    if (this.insan && p.t == 0) { this.aktif = p; if (this.kuyruk && p.b != 'K') { const k = this.kuyruk; this.kuyruk = null; this.vur(p, k, k.x, k.z); } }
  }
  /* kaleci ceza sahasında, topu kendi arkadaşı bilerek ayağıyla atmadıysa eline alır */
  elleTutar(p, önce = this.top.son) { return p.b == 'K' && this.cezaİçi(p.t, p.x, p.z) && !(önce == p.t && this.vurP && this.vurP.t == p.t && !this.elle); }
  cezaİçi(t, x, z) { return x * -this.yön[t] > SX - 16.5 && Math.abs(z) < 20.16; }
  topAl() {
    const top = this.top, hv = Math.hypot(top.vx, top.vz), ku = this.insan && top.son == 0 && this.pasA?.t == 0 ? this.Z.araya : 0; /* kullanıcının pasında araya girmek biraz daha zor */ let b = null, m = 9;
    for (const p of this.hep) { if (p.dışarı || this.alış && this.alış < 3 && p.t && p.b != 'K' || p.cd > 0 || p.dr == 'd' || p.dr == 'a' || p.dr == 'g' || p.b == 'K' && this.şutB && this.şutB.t != p.t) continue; const kl = p.b == 'K' && this.cezaİçi(p.t, p.x, p.z), er = kl ? 1.05 : p.dr == 'k' ? 1.25 : p == this.alıcı ? 1.05 : hv > 9 && p.t != top.son ? (p.t && ku ? .6 * (.6 + .4 * ku) : .6) : .75, d = uz(p.x + p.yx * .25, p.z + p.yz * .25, top.x, top.z); if (d > er || top.y > (kl ? 2.45 : 2.35)) continue; if (d < m) { m = d; b = p; } }
    this.kaleciBak(); if (!b || top.s || this.faz != 'oyun') return; const p = b, kl = p.b == 'K' && this.cezaİçi(p.t, p.x, p.z);
    /* hızlı topu araya giren her zaman tutamaz */
    if (!kl && p != this.alıcı && hv > 11 && top.y < 1.2) { const kz = p.t && ku ? ku : 1; if (this.r() > (.42 - (hv - 11) * .025) * kz) { p.cd = .35; if (this.r() < .35 * kz) { top.vx *= .45; top.vz *= .45; top.vx += this.n() * 3; top.vz += this.n() * 3; top.son = p.t; this.alıcı = null; this.ofs = null; this.yolT = 0; this.şutB = null; } return; } }
    if (!kl && top.y > 1.15) return this.kafa(p); 
    this.sahipOl(p);
  }
  kafa(p) {
    const top = this.top, Y = this.yön[p.t], D = uz(p.x, p.z, Y * SX, 0), ku = this.insan && p.t == 0 ? this.kuyruk : null; p.dr = 'h'; p.dt = 0; p.cd = .5; if (this.ofs && this.ofs.has(p) && top.son == p.t) return this.sahipOl(p); if (this.pasA && this.pasA.t == p.t) { p.asist = { p: this.pasA.p, t: this.t }; this.ist.tamam[p.t]++; } else p.asist = null;
    if (D < 15 && (ku ? ku.t == 'şut' : p.b != 'D' || this.r() < .7) && !(this.insan && p.t == 0 && !ku && this.r() < .4)) { this.kuyruk = null; return this.şut(p, .5, ku ? ku.z : 0, !!ku && Math.abs(ku.z) > .2, true); }
    this.kuyruk = null; if (p.x * Y < -20) { top.y = Math.max(top.y, 1.6); this.bırak(p, Y * (9 + this.r() * 5), 4, Math.sign(p.z || 1) * (3 + this.r() * 4)); this.pasA = null; return; }
    const q = this.pasHedef(p, Y, 0, 'pas') || this.enYakın(p.t, p.x, p.z, p); if (q) { const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || 1, v = Math.min(11, 5 + d * .4); this.bırak(p, dx / d * v, 1.5, dz / d * v); this.alıcı = q; this.alT = this.t; q.hx = q.x; q.hz = q.z; this.pasA = { p, q, t: p.t }; }
  }

  /* ---------- Kaleci ---------- */
  /* Kaleci şutu görür, tepki süresi kadar bekler, topun geçeceği yere yan adımla kayar, son anda gövdesiyle karşılar ya da uçar.
     Tutabileceği topu tutar; yalnız çok sert ya da parmak ucuna gelen topu yana ve dışarı çeler. */
  kaleciBak() {
    const s = this.şutB, top = this.top; if (!s) return this.kaleciHazır(); const k = this.o[1 - s.t][0], Y = this.yön[s.t], kx = k.x * Y, hv = Math.hypot(top.vx, top.vz); if (top.vx * Y <= 0 || hv < 8 && !s.g) { this.şutB = null; return; }
    if (!s.k) { const be = sınır(k.be + (k.t && this.insan ? this.Z.kaleci : 0), .1, 1.1); s.k = { tp: .23 - be * .1 + this.r() * .11, v: 4.7 + be * 1.8, er: 1.5 + be * .6, be, hz: null }; }
    const tk = (kx - .3 - top.x * Y) / (top.vx * Y || 1), dk = s.k;
    if (!dk.d && !s.g && this.t - s.t0 > dk.tp && tk > 0 && (k.dr == 'n' || k.dr == 'b' && !k.elde)) {
      const z = top.z + top.vz * tk + top.fx * .5 * tk * tk, y = Math.max(R, top.y + top.vy * tk - .5 * G * tk * tk), dz = z - k.z, yn = Math.abs(dz);
      if (Math.abs(z) > KG + 1 || y > KH + .6) { dk.hz = karış(k.z, z, .4); } /* dışarı giden topa uçmaz, gözüyle izler */
      else { dk.hz = z; const m = sınır(yn - ELU, 0, dk.er), T = Math.max(.27, (Math.min(yn, m + ELU) - .25) / dk.v);
        if (yn < .92) { const bl = y < .6 ? 'A' : y < 1.75 ? 'O' : 'Y', b0 = BLOK[bl] * DEĞ; if (tk <= b0) { dk.d = 1; k.dr = 'b'; k.bl = bl; k.dt = Math.max(0, b0 - tk) * .8; k.bz = z; } }
        else if (tk <= Math.max(T, .3)) { dk.d = 1; k.dr = 'a'; k.dt = 0; k.dal = { s: Math.sign(dz) || 1, m, y: sınır(y, .15, 2.45), z0: k.z, T, tu: 0 }; k.vx = k.vz = 0; } }
    }
    /* top kalecinin hizasından geçerken el yetişti mi */
    if (top.x * Y >= kx - .32 && !s.g) { s.g = 1; const D = k.dr == 'a' ? k.dal : null, e = D ? sınır(k.dt / D.T, 0, 1) : 0, elZ = D ? D.z0 + D.s * (D.m + ELU) * e * (2 - e) : k.z, elY = D ? karış(1, D.y, .9) : k.dr == 'b' ? top.y : 1, fz = Math.abs(top.z - elZ), fy = Math.abs(top.y - elY);
      if (fz < (D ? .68 : k.dr == 'b' ? .78 : .6) && fy < (D ? .7 : 1.2) && top.y < 2.62) {
        /* tutma olasılığı: hız, uzanma ve elin topa uzaklığı */ let q = D ? sınır(1.04 - Math.max(0, hv - 19) * .05, .15, 1) * (D.m > 1.1 ? .85 : 1) * (fz > .46 ? .5 : 1) * (top.y > 1.9 ? .8 : 1) : k.dr == 'b' ? sınır(1 - Math.max(0, hv - 25) * .035, .6, 1) * (fz > .6 ? .7 : 1) * (top.y > 2.25 ? .5 : 1) : .3; q = Math.min(.985, q + (q > .5 ? .06 : .03) * dk.be);
        if (this.r() < q) { this.bildir('kurtarış', { t: k.t, no: k.no, tut: 1 }); if (D) D.tu = 1; k.cd = 0; this.elle = 1; this.sahipOl(k); this.elle = 0; } else this.çel(k); } }
  }
  /* boştaki top kaleciye geliyorsa elleri önceden hazır olsun */
  kaleciHazır() {
    const top = this.top; if (top.s || this.faz != 'oyun') return; for (const t of [0, 1]) { const k = this.o[t][0]; if (k.dr != 'n' || k.cd > 0 || !this.elleTutar(k)) continue; const dx = k.x - top.x, dz = k.z - top.z, d = Math.hypot(dx, dz); if (d > 5) continue; const vk = ((top.vx - k.vx) * dx + (top.vz - k.vz) * dz) / (d || 1), sn = Math.max(0, d - .75) / Math.max(vk, .1); if (vk < 1 || sn > .3) continue; const y = Math.max(R, top.y + top.vy * sn - .5 * G * sn * sn); if (y > 2.5) continue; const bl = y < .6 ? 'A' : y < 1.75 ? 'O' : 'Y'; if (sn <= BLOK[bl] * DEĞ) { k.dr = 'b'; k.bl = bl; k.dt = Math.max(0, BLOK[bl] * DEĞ - sn); } }
  }
  /* çelme: top ortaya değil, direğin dışına, yana ya da üstten kornere gider */
  çel(k) {
    const top = this.top, Y = this.yön[1 - k.t], D = k.dr == 'a' ? k.dal : null, yan = D ? D.s : Math.sign(top.z - k.z) || (this.r() < .5 ? 1 : -1), L = Math.max(.3, SX - top.x * Y); this.bildir('kurtarış', { t: k.t, no: k.no, tut: 0 });
    if (top.y > 1.65 && this.r() < .75) { top.vx = Y * (6.5 + this.r() * 2); top.vy = 4.6 + this.r() * 1.2; top.vz = yan * (1 + this.r() * 3); }
    else if (Math.abs(top.z) > 1.9 && top.z * yan > 0) { const sn = .28 + this.r() * .2; top.vx = Y * L / sn * .8; top.vz = yan * Math.max(5, (KG + 1 + this.r() * 1.5 - Math.abs(top.z)) / sn * 1.05); top.vy = .8 + this.r() * 2; }
    else { top.vx = -Y * (1.5 + this.r() * 4); top.vz = yan * (8 + this.r() * 4); top.vy = 1 + this.r() * 2.4; }
    top.fx = 0; top.son = k.t; top.sonP = k; this.şutB = null; this.alıcı = null; this.pasA = null; k.cd = .7; this.yolT = 0; if (k.dr == 'b') k.dt = Math.max(k.dt, BLOK[k.bl] * DEĞ);
  }

  /* ---------- Top fiziği ---------- */
  topFizik(dt) {
    const top = this.top, ox = top.x; uçur(top, dt); if (top.ağ) { const Y = Math.sign(top.x), ar = SX + 1.9 - .75 * top.y / KH; if (Math.abs(top.x) > ar) { top.x = Y * ar; top.vx *= -.1; top.vz *= .35; } if (Math.abs(top.z) > KG - .15) { top.z = Math.sign(top.z) * (KG - .15); top.vz *= -.15; } if (top.y > KH - .15) { top.y = KH - .15; top.vy = -Math.abs(top.vy) * .2; } return; }
    /* direk ve üst direk */ if (Math.abs(ox) < SX && Math.abs(top.x) >= SX - R && Math.abs(top.x) < SX + 1.5) { const az = Math.abs(top.z); if (Math.abs(az - KG) < .15 && top.y < KH + .1 || Math.abs(top.y - KH) < .14 && az < KG) { top.x = Math.sign(top.x) * (SX - R - .02); top.vx *= -.45; if (Math.abs(az - KG) < .15) top.vz = Math.sign(top.z) * (az < KG ? -1 : 1) * (1 + Math.abs(top.vz) * .5); else top.vy = top.y > KH ? 3 : -3; this.şutB = null; if (this.faz == 'oyun') this.bildir('direk', { t: top.son }); } }
  }
  sınırBak() {
    if (this.faz != 'oyun') return; const top = this.top, ax = Math.abs(top.x), az = Math.abs(top.z); if (ax > SX + R) { const sg = Math.sign(top.x), hü = this.yön[0] == sg ? 0 : 1; if (az < KG && top.y < KH) { top.ağ = 1; return this.gol(hü); } this.şutB = null;
      if (top.son == hü) { this.bildir('aut', { t: 1 - hü }); this.dur('aut', 1 - hü, sg * (SX - 5.5), Math.sign(top.z || 1) * 5, .9); } else { this.ist.korner[hü]++; this.bildir('korner', { t: hü }); this.dur('korner', hü, sg * (SX - .35), Math.sign(top.z || 1) * (SZ - .35), 1.1); } }
    else if (az > SZ + R) { this.bildir('taç', { t: 1 - top.son }); this.dur('taç', 1 - top.son, sınır(top.x, -SX + 1, SX - 1), Math.sign(top.z) * SZ, .7); }
  }
  gol(t) {
    const top = this.top; let p = top.sonP, kk = false; if (!p || p.t != t) { if (p) kk = true; else p = this.o[t][9]; } this.skor[t]++; const as = !kk && p.asist && this.t - p.asist.t < 9 && p.asist.p.t == t ? p.asist.p : null; const e = { t, no: p.no, k: p.k, kk, asist: as ? as.no : null, asistK: as ? as.k : null, dk: this.dakika(), pen: false }; this.goller.push(e); this.golcü = kk ? this.enYakın(t, top.x, top.z) : p; this.golTk = t; this.golT = 5.2; this.faz = 'gol'; this.şutB = this.alıcı = this.pasA = this.kuyruk = null; this.bildir('gol', e);
    for (const q of this.hep) if (q.t == t && q.dr != 'd') { q.dr = 'n'; }
  }
  sevin(dt) { const Y = this.yön[this.golTk], k = this.golcü, kx = Y * (SX - 5), kz = (Math.sign(k.z) || 1) * (SZ - 4), t = 5.2 - this.golT; for (const p of this.hep) { if (p.dışarı) continue; if (p == k) { const d = uz(p.x, p.z, kx, kz); this.git(p, kx, kz, d > 2 ? 6.4 : 0); if (t > .3) p.sev = 1; } else if (p.t == this.golTk && p.b != 'K') { const a = p.i * .8; this.git(p, k.x + Math.cos(a) * 1.5, k.z + Math.sin(a) * 1.5, uz(p.x, p.z, k.x, k.z) > 2 ? 6 : 0); p.sev = uz(p.x, p.z, k.x, k.z) < 6 ? 1 : 0; } else { this.git(p, p.x, p.z, 0); p.üz = p.t != this.golTk; } this.yürü(p, dt); } this.ayır(); if (this.golT <= dt) for (const p of this.hep) p.sev = p.üz = 0; }

  /* ---------- Hareket ---------- */
  git(p, x, z, v) { if (this.alış && p.t && p.b != 'K') v *= .55; const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < .25 || !v) { p.wx = p.wz = 0; return d; } const h = Math.min(v, d * 2.6); p.wx = dx / d * h; p.wz = dz / d * h; return d; }
  yürü(p, dt) {
    if (p.dr == 'k') { const k = Math.max(0, 1 - p.dt / .75); p.vx = p.kx * 8.6 * k; p.vz = p.kz * 8.6 * k; } else if (p.dr == 'd') { p.vx *= Math.exp(-dt * 5); p.vz *= Math.exp(-dt * 5); }
    else if (p.dr == 'a') { const D = p.dal; if (D) { const e = sınır(p.dt / D.T, 0, 1), h = e * (2 - e) , ka = p.dt > D.T ? .32 * (1 - Math.exp(-(p.dt - D.T) * 5)) : 0; p.z = D.z0 + D.s * (D.m * h + ka); } p.vx = p.vz = 0; return; }
    else if (p.dr == 'g') { p.vx = p.vz = 0; return; }
    else if (p.dr == 'b') { const h = p.bz != null && !p.elde ? sınır((p.bz - p.z) * 10, -4.4, 4.4) : 0, e = Math.min(1, dt * 13); p.vz += (h - p.vz) * e; p.vx -= p.vx * Math.min(1, dt * (p.elde ? 5 : 3)); }
    else { const mv = p.hız * (.93 + .07 * p.en / 100) * (p.dr == 'v' ? .72 : p.dr == 'w' ? .85 : p.dr == 't' ? .3 : 1); let wx = p.wx, wz = p.wz; const l = Math.hypot(wx, wz); if (l > mv) { wx *= mv / l; wz *= mv / l; } const dx = wx - p.vx, dz = wz - p.vz, dl = Math.hypot(dx, dz), a = (Math.hypot(p.vx, p.vz) < 3 ? 17 : 12.5) * dt; if (dl > a) { p.vx += dx / dl * a; p.vz += dz / dl * a; } else { p.vx = wx; p.vz = wz; } }
    p.x = sınır(p.x + p.vx * dt, -SX - 3, SX + 3); p.z = sınır(p.z + p.vz * dt, -SZ - 3, SZ + 3); const v = Math.hypot(p.vx, p.vz); p.ad = (p.ad + v * dt / ADIMU(v)) % 1; p.en = Math.max(30, p.en - (v > 6.2 ? .21 : v > 3 ? .055 : .012) * dt * 240 / this.devreSn * .5);
    /* dönüş: vururken vuruş yönüne, topu beklerken ve rakibi karşılarken topa, koşarken koştuğu yöne */
    let h, hz = 11; const top = this.top, st = top.s; if (p.ha != null && (p.dr == 'w' || p.dr == 'v' || p.dr == 't')) { h = p.ha; hz = p.dr == 't' ? 5 : 15; } else if (p.dr == 'k' || p.elde && p.dr != 't') return; else { const tx = top.x - p.x, tz = top.z - p.z, td = Math.hypot(tx, tz); if (p != st && td > .3 && (v < 1 || p.b == 'K' && v < 4.7 && !p.elde || st && st.t != p.t && td < 8 && v < 3.7 && this.faz == 'oyun')) h = Math.atan2(tz, tx); else if (v > .8) h = Math.atan2(p.vz, p.vx); else return; }
    const c = Math.atan2(p.yz, p.yx), f = açıF(h - c), dv = p.dv = (p.dv || 0) + (sınır(f * 13, -hz, hz) - (p.dv || 0)) * Math.min(1, dt * 22), y = c + (Math.abs(dv * dt) > Math.abs(f) ? f : dv * dt); p.yx = Math.cos(y); p.yz = Math.sin(y);
  }
  ayır() { const H = this.hep; for (let i = 0; i < 22; i++) { const a = H[i]; if (a.dışarı || a.dr == 'a' || a.dr == 'g') continue; for (let j = i + 1; j < 22; j++) { const b = H[j]; if (b.dışarı || b.dr == 'a' || b.dr == 'g') continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz); if (d > .72 || d < 1e-4) continue; const k = (.72 - d) / d * .5; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; } } }

  /* ---------- Yapay zekâ ---------- */
  zekâ(dt, g) {
    const top = this.top, s = top.s, st = this.sahipT();
    for (const t of [0, 1]) {
      const Y = this.yön[t], ben = this.insan && t == 0, hk = st == t, O = this.o[t]; let bas = null, bas2 = null, koş = null;
      if (s && s.t != t) { /* topa basan: kaleye göre önde olan en yakın */ const L = O.filter(p => !p.dışarı && p.b != 'K' && p.dr != 'd').map(p => [p, uz(p.x, p.z, s.x + s.vx * .35, s.z + s.vz * .35) + (p.x * Y > s.x * Y + .5 ? 3.5 : 0)]).sort((a, b) => a[1] - b[1]); bas = L[0]?.[0]; bas2 = L[1]?.[0]; if (ben) { if (bas == this.aktif) bas = bas2; /* top kullanıcının oyuncusuna yakınken arkadaşı araya girmez */ if (bas && uz(bas.x, bas.z, s.x, s.z) < 2.2 && uz(this.aktif.x, this.aktif.z, s.x, s.z) < 4.5) bas = null; } }
      else if (!s) { let m = 1e9; for (const p of O) { if (p.dışarı || p.dr == 'd' || p.dr == 'k') continue; if (p.b == 'K') { const v = this.varış(p, .15); if (this.cezaİçi(t, v[1], v[2]) && v[0] < 2.2 && !(this.şutB && this.şutB.t != t)) { const en = Math.min(...this.o[1 - t].filter(q => !q.dışarı).map(q => this.varış(q)[0])); if (v[0] < en - .05) { m = -1; koş = p; p.vr = v; } } continue; } const te = this.alıcı && this.alıcı.t != t && this.t - this.vurT < (t && this.insan ? this.Z.tepki : .3) ? .5 : .1, v = this.varış(p, te); if (p == this.alıcı) v[0] -= .35; if (v[0] < m) { m = v[0]; koş = p; p.vr = v; } } if (this.alıcı && this.alıcı.t == t && !this.alıcı.vr) this.alıcı.vr = this.varış(this.alıcı); }
      for (const p of O) {
        if (p.dışarı || p.dr == 'k' || p.dr == 'd' || p.dr == 'a' || p.dr == 'g' || p.dr == 'b') continue; const akt = ben && p == this.aktif && p.b != 'K';
        if (akt || ben && p == s) { this.sürücü(p, dt, g, koş == p || p == this.alıcı); if (p == s && p.b == 'K') this.kaleciTop(p, dt, true); continue; }
        if (p == s) { if (p.b == 'K') this.kaleciTop(p, dt, false); else this.topluZekâ(p, dt); continue; }
        if (p == koş || p == this.alıcı && !s) { const v = p.vr && p == koş ? p.vr : this.varış(p); this.git(p, v[1], v[2], p.hız); continue; }
        if (p.b == 'K' && this.şutB && this.şutB.t != t) { const dk = this.şutB.k; p.wx = 0; p.wz = dk && dk.hz != null ? sınır((dk.hz - p.z) * 5, -2.9, 2.9) : 0; continue; }
        if (p.b == 'K') { const [x, z] = this.ev_(p, st); let hx = x, hz = z; if (s && s.t != t && this.cezaİçi(t, s.x, s.z)) { const d = uz(s.x, s.z, -Y * SX, 0); if (d < 15 && this.enYakınSav(t, s) > 2.2) { hx = karış(x, s.x, .55); hz = karış(z, s.z, .55); } } this.git(p, hx, hz, 5.4); if (s && s.t != t && uz(p.x, p.z, top.x, top.z) < 1.15 && p.cd <= 0) { p.cd = .8; if (this.r() < .5 + p.be * .2) { top.s = null; this.elle = 1; this.sahipOl(p); this.elle = 0; } } continue; }
        if (p == bas) { const d = uz(p.x, p.z, s.x, s.z), k = Math.min(1, d / 6) * .45; this.git(p, s.x + s.vx * k - Y * Math.min(.6, d * .2), s.z + s.vz * k, d > 4 ? p.hız * .97 : Math.max(3.6, Math.hypot(s.vx, s.vz) * .97)); if (d < 1.7) this.topKap(p, dt, .85); continue; }
        /* yer tut, adam paylaş */ let [x, z] = this.ev_(p, st), v = 0; if (!hk && p.b != 'H') { let b = null, m = 9; for (const q of this.o[1 - t]) { if (q.dışarı || q.b == 'K' || q == s) continue; const e = uz(q.x, q.z, x, z) - (q.x * -Y > 25 ? 2 : 0); if (e < m) { m = e; b = q; } } if (b) { const ya = sınır((-b.x * Y + 10) / 40, .25, .85), gx = b.x - Y * 1.7, gz = b.z - Math.sign(b.z) * .7; x = karış(x, gx, ya); z = karış(z, gz, ya); } if (p == bas2 && s) { x = karış(x, s.x - Y * 6, .5); z = karış(z, s.z * .8, .5); } }
        else if (hk && s && p.b == 'O') { const d = uz(p.x, p.z, s.x, s.z); if (d > 17) { x = karış(x, s.x, .25); z = karış(z, s.z, .25); } else if (d < 6) { x += Math.sign(p.x - s.x || 1) * 5; z += Math.sign(p.z - s.z || 1) * 4; } }
        /* boş alana kaçış */ if (hk && p.b == 'H') { p.kş -= dt; if (p.kş < 0) { p.kş = 2.5 + this.r() * 3; p.kz = (this.r() - .5) * 12; } z = sınır(z + (p.kz || 0) * (p.m == 'SF' ? 1 : .5), -32, 32); if (this.boşluk(t, p.x, p.z) < 2 && s) x -= Y * 2; }
        const d = uz(p.x, p.z, x, z); v = d > 13 ? p.hız * .96 : d > 6 ? 5.4 : d > 2 ? 3.4 : 1.7; if (hk && p.b == 'H' && this.top.x * Y > 5) v = Math.max(v, 5); this.git(p, x, z, d < .7 ? 0 : v);
      }
      for (const p of O) p.vr = null;
    }
  }
  enYakınSav(t, s) { let m = 99; for (const p of this.o[t]) if (p.b != 'K' && !p.dışarı) m = Math.min(m, uz(p.x, p.z, s.x, s.z)); return m; }
  /* kullanıcının oyuncusu */
  sürücü(p, dt, g, oto) {
    const s = this.top.s, l = Math.min(1, Math.hypot(g.x || 0, g.z || 0)), mv = g.koş ? p.hız : Math.min(p.hız, 5.9); let to = null;
    /* rakip topla yakındaysa oyuncu topa kendisi gider, üstüne gelince kapmayı dener; her ikili mücadeleyi kazanamaz */
    if (s && s.t != 0 && !s.elde) { const d = uz(p.x, p.z, s.x, s.z), k = Math.min(1, d / 6) * .45, hx = s.x + s.vx * k - p.x, hz = s.z + s.vz * k - p.z, h = Math.hypot(hx, hz) || 1, uy = l > .15 ? (hx * g.x + hz * g.z) / h / l : 1; if (d < 1.9) this.topKap(p, dt, uy > -.2 ? .88 : .5);
      if (d < 5.5 && uy > .35) { const v = d > 2.5 ? (g.koş ? p.hız : l > .15 ? mv : p.hız * .9) : Math.max(l > .15 ? 4.8 : 4.2, Math.hypot(s.vx, s.vz) * 1.03); if (l < .15 && d > 3.2) { p.wx = p.wz = 0; } else this.git(p, p.x + hx, p.z + hz, v); return; } }
    to = 1;
    if (oto && !s && (l < .2 || p == this.alıcı)) { const v = this.varış(p); if (l > .2 && p == this.alıcı) { /* alıcı topa gider, çubuk hafif yön verir */ this.git(p, v[1], v[2], p.hız); p.wx += g.x * 1.6; p.wz += g.z * 1.6; } else this.git(p, v[1], v[2], p.hız); return; }
    if (!s && oto && l >= .2) { const v = this.varış(p), dx = v[1] - p.x, dz = v[2] - p.z, d = Math.hypot(dx, dz) || 1; if ((dx * g.x + dz * g.z) / d / l > .5) { this.git(p, v[1], v[2], mv); return; } }
    const k = p == s ? (g.koş ? .93 : .96) : 1; if (l < .15) { p.wx = p.wz = 0; } else { p.wx = g.x / Math.max(l, 1e-6) * mv * k * Math.min(1, l * 1.25); p.wz = g.z / Math.max(l, 1e-6) * mv * k * Math.min(1, l * 1.25); }
  }
  /* ayakta top kapma */
  topKap(p, dt, k = 1) {
    if (this.alış && (p.t || this.alış != 4 || p != this.aktif)) return; const s = this.top.s, top = this.top; if (!s || s.t == p.t || p.cd > 0 || s.elde || this.t - (s.sahT || 0) < .25) return; if (uz(p.x, p.z, top.x, top.z) > 1.15 && uz(p.x, p.z, s.x, s.z) > 1) return;
    const öz = (s.yx * (p.x - s.x) + s.yz * (p.z - s.z)) / (uz(p.x, p.z, s.x, s.z) || 1), ko = Math.hypot(s.vx, s.vz) > 6.4 ? .08 : 0, za = p.t && this.insan ? this.Z.kap : this.insan ? this.Z.yardım : 1, ş = sınır((.3 + (p.be - s.be) * .35 + öz * .14 + ko + (p.b == 'D' ? .05 : 0)) * k * za, .06, .85); p.cd = .55 + this.r() * .35; p.dr = 'c'; p.dt = 0; p.va = -(top.x - p.x) * p.yz + (top.z - p.z) * p.yx > 0 ? 1 : -1;
    if (this.r() < (this.alış ? .65 : ş)) { top.s = null; s.cd = .75; top.son = p.t; top.sonP = p; if (this.r() < .62) this.sahipOl(p); else { const a = this.r() * 6.28; top.vx = s.vx * .4 + Math.cos(a) * 3.5; top.vz = s.vz * .4 + Math.sin(a) * 3.5; this.alıcı = null; this.yolT = 0; } this.bildir('kapma', { t: p.t }); }
    else { p.vx *= .45; p.vz *= .45; if (öz < -.2 && this.r() < .13) this.faul(p, s, false); }
  }
  kay(p, g = {}) { if (p.dr != 'n' || p.b == 'K') return; const l = Math.hypot(g.x || 0, g.z || 0), top = this.top, s = top.s; let x = p.yx, z = p.yz; const h = s || top, d = uz(p.x, p.z, top.x + (h.vx || 0) * .25, top.z + (h.vz || 0) * .25); if (d < 5) { x = (top.x + (h.vx || 0) * .25 - p.x) / d; z = (top.z + (h.vz || 0) * .25 - p.z) / d; } else if (l > .2) { x = g.x / l; z = g.z / l; } p.kx = x; p.kz = z; p.yx = x; p.yz = z; p.dr = 'k'; p.dt = 0; p.kv = 0; p.cd = 0; }
  kayBak() { for (const p of this.hep) { if (p.dr != 'k' || p.kv || p.dt > .55) continue; const top = this.top, s = top.s; if (!s || s.t == p.t || s.elde) continue; const ux = p.x + p.kx * .8, uzz = p.z + p.kz * .8, dt = uz(ux, uzz, top.x, top.z), da = uz(ux, uzz, s.x, s.z), arka = (s.yx * p.kx + s.yz * p.kz); if (dt < .95 && (dt < da + .25 || this.r() < .5)) { p.kv = 1; top.s = null; s.cd = .9; top.son = p.t; top.sonP = p; top.vx = p.kx * 6 + this.n() * 2; top.vz = p.kz * 6 + this.n() * 2; this.alıcı = null; this.yolT = 0; this.bildir('kapma', { t: p.t }); if (arka > .55 && this.r() < .35) this.faul(p, s, true); else if (this.r() < .35) { s.dr = 'd'; s.dt = .25; } } else if (da < .75) { p.kv = 1; this.faul(p, s, true); } } }
  faul(p, s, kayma) {
    if (this.alış) return; /* alıştırmada faul ve kart yok */
    const x = s.x, z = s.z, C = this.cezaİçi(p.t, x, z); s.dr = 'd'; s.dt = 0; this.ist.faul[p.t]++; this.top.s = null; this.top.vx *= .3; this.top.vz *= .3; let ka = null; const u = this.r(); if (u < (kayma ? .34 : .1)) { p.sarı++; ka = p.sarı > 1 ? 'kırmızı' : kayma && u < .02 ? 'kırmızı' : 'sarı'; this.kart.push({ t: p.t, no: p.no, k: p.k, tür: ka, dk: this.dakika() }); }
    this.bildir('faul', { t: p.t, no: p.no, kart: ka, pen: C }); if (ka == 'kırmızı' && this.o[p.t].filter(q => !q.dışarı).length > 7) { p.dışarı = true; if (this.aktif == p) this.aktif = this.enYakın(0, x, z); }
    this.dur(C ? 'penaltı' : 'serbest', 1 - p.t, sınır(x, -SX + 1, SX - 1), sınır(z, -SZ + 1, SZ - 1), 1.5);
  }
  kaleciTop(p, dt, ben) {
    p.wx = p.wz = 0; if (p.dr == 'w' || p.dr == 'v') return; if (p.dr != 't') { this.topluZekâ(p, dt); return; } p.dt = 0; p.tut = (p.tut || 0) + dt; const Y = this.yön[p.t]; if (p.tut < .25) return; p.ha = Math.atan2(0, Y); if (p.x * Y < -SX + 12) p.wx = Y * 1.5; if (ben && p.tut < 4.5) return; if (p.tut < 1.1) return;
    const D = this.o[p.t].filter(q => q != p && !q.dışarı).map(q => [q, this.boşluk(p.t, q.x, q.z), uz(p.x, p.z, q.x, q.z)]).filter(q => q[1] > 5.5 && q[2] < 34 && q[2] > 8).sort((a, b) => b[1] - a[1]); let q, el = D.length && this.r() < .72; if (el) q = D[0][0]; else { const L = this.o[p.t].filter(q => q.b == 'H' && !q.dışarı); q = L[this.r() * L.length | 0]; } if (!q) return;
    const d = uz(p.x, p.z, q.x, q.z) || 1; this.hazırla(p, .3, el ? 'e' : 'ş', (q.x - p.x) / d, (q.z - p.z) / d, () => this.pasVer(p, q, el ? 'pas' : 'orta'));
  }
  /* toplu oyuncunun kararı: şut, pas, orta, çalım */
  topluZekâ(p, dt) {
    if (this.alış && p.t) { this.git(p, Math.cos(this.t * .7) * 7, Math.sin(this.t * .7) * 7, this.alış == 3 ? 1.3 : 2); return; } /* alıştırmada rakip topu yavaşça dolaştırır */
    const Y = this.yön[p.t], a = p.x * Y, D = uz(p.x, p.z, Y * SX, 0), ra = this.boşluk(p.t, p.x, p.z), top = this.top; p.kr -= dt; if (ra < 1.3) p.kr -= dt * .6;
    /* sürüş yönü */ let gx = Y * SX - p.x, gz = (Math.abs(p.z) > 18 && a < 36 ? p.z : p.z * .25) - p.z, l = Math.hypot(gx, gz) || 1; gx /= l; gz /= l; for (const q of this.o[1 - p.t]) { if (q.dışarı) continue; const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || 1; if (d < 6 && dx * gx + dz * gz > -1) { const k = (6 - d) / 6 * 1.25, y = Math.sign(gx * dz - gz * dx) || 1; gx += (-gz * -y) * k * .0 - dx / d * k * .35; gz += -y * gx * k * .75 - dz / d * k * .25; } } if (Math.abs(p.z) > SZ - 3) gz -= Math.sign(p.z) * .8; l = Math.hypot(gx, gz) || 1; const v = p.hız * (ra < 5 ? .95 : .9); p.wx = gx / l * v; p.wz = gz / l * v;
    if (p.kr > 0 || p.dr != 'n') return; p.kr = (p.t && this.insan ? this.Z.karar : .38) * (.6 + this.r() * .8);
    const aç = Math.abs(Math.atan2(KG - p.z, SX - a) - Math.atan2(-KG - p.z, SX - a)), yol = this.kulvar(p, Y * SX, 0); if (D < 31 && a < SX - 1) { const xg = aç * (D < 12 ? 2.8 : D < 18 ? 2.5 : 1.7) * (.5 + .5 * yol); if (this.r() < xg || D < 10 && aç > .35) { const g = sınır(.32 + D * .017 + this.n() * .1, .25, .82), gx = Y * SX - p.x; return this.hazırla(p, .12, 'ş', gx / Math.hypot(gx, p.z), -p.z / Math.hypot(gx, p.z), () => this.şut(p, g, 0, false)); } }
    /* paslar */ let b = null, m = -9, tü = 'pas'; const ç = this.ofsÇizgi(p.t), or = a > 27 && Math.abs(p.z) > 13; for (const q of this.o[p.t]) { if (q == p || q.dışarı || q.b == 'K' && ra > 2) continue; const d = uz(p.x, p.z, q.x, q.z), qa = q.x * Y; if (d < 4 || d > 45 || qa > ç + .2 && q.b != 'K') continue; const bo = this.boşluk(p.t, q.x, q.z), ku = this.kulvar(p, q.x + q.vx * .5, q.z + q.vz * .5); let e = ku * 1.3 + Math.min(bo, 7) * .1 + (qa - a) * (qa > a ? .03 : .045) - (d > 26 ? (d - 26) * .06 : 0) - (qa < -30 ? .3 : 0), y = 'pas'; if (q.b == 'H' && qa > ç - 6 && SX - qa > 13 && a > -22) { const f = this.kulvar(p, q.x + Y * 8, q.z) * 1.3 + 1.0 + (qa - a) * .014; if (f > e && this.r() < .6) { e = f; y = 'ara'; } } if (ku < .3 && d > 18) { e = .75 + Math.min(bo, 7) * .11 + (qa - a) * .012; y = 'orta'; } if (or && qa > 38 && Math.abs(q.z) < 11) { e = 1.35 + Math.min(bo, 4) * .18; y = 'orta'; } e += this.r() * .35; if (e > m) { m = e; b = q; tü = y; } }
    const sü = (ra > 4 ? 2.5 : ra > 2.2 ? 2.0 : 1.35) + (a > 20 ? .15 : 0) - Math.min(.7, (this.t - (p.sahT || 0)) * .16); if (a < -32 && ra < 2.2 && (m < 1.4 || this.r() < .3)) return this.hazırla(p, .1, 'ş', Y * .8, (Math.sign(p.z) || 1) * .6, () => this.uzaklaştır(p)); if (b && m > sü) { const d = uz(b.x, b.z, p.x, p.z) || 1; this.hazırla(p, tü == 'orta' ? .1 : .065, tü == 'orta' ? 'ş' : 'p', (b.x - p.x) / d, (b.z - p.z) / d, () => this.pasVer(p, b, tü)); } else if (p.b == 'K' && this.t - (p.sahT || 0) > 1) this.hazırla(p, .1, 'ş', Y * .8, (Math.sign(p.z) || 1) * .6, () => this.uzaklaştır(p));
  }
  serbestDolaş(dt) { for (const p of this.hep) { if (p.dışarı) continue; if (p.dr == 'n') { p.wx *= .9; p.wz *= .9; } this.yürü(p, dt); } }

  /* ---------- Duran top ---------- */
  kurAdım(dt, g) {
    const s = this.sp, p = s.p, top = this.top; s.sn += dt; const taç = s.tür == 'taç'; if (taç) { p.dr = 'o'; p.dt = 0; Object.assign(top, { x: p.x + p.yx * .12, z: p.z + p.yz * .12, y: 2.12 }); }
    for (const q of this.hep) if (q != p && !q.dışarı && s.tür != 'santra' && s.sn > .5) { if (q.kş-- < 0) { q.kş = 60 + this.r() * 120 | 0; q.jx = (this.r() - .5) * 3; q.jz = (this.r() - .5) * 3; q.bx ??= q.x; q.bz ??= q.z; } if (q.bx != null) this.git(q, q.bx + q.jx, q.bz + q.jz, 1.8); this.yürü(q, dt); }
    const ben = this.insan && s.t == 0; let e = null, x = g.x || 0, z = g.z || 0; if (s.e) { [x, z] = s.yn; } const l = Math.hypot(x, z);
    if (s.e) { if ((s.wt -= dt) > 0) return; e = s.e; } else if (ben) { if (l > .25 && s.sn > .3) { const c = Math.atan2(p.yz, p.yx); let f = Math.atan2(z, x) - c; f = Math.atan2(Math.sin(f), Math.cos(f)); const y = c + sınır(f, -dt * 5, dt * 5); p.yx = Math.cos(y); p.yz = Math.sin(y); if (!taç) { p.x = top.x - p.yx * .7; p.z = top.z - p.yz * .7; } } if (s.sn > .25) e = (g.olay || []).find(q => ['pas', 'ara', 'orta', 'hara', 'şut'].includes(q.t)); if (!e && s.sn > (s.tür == 'santra' ? 5 : 9)) e = { t: 'pas' }; } else if (s.sn > (s.tür == 'santra' ? .9 : 1.1)) e = this.kurZekâ(s, p);
    if (!e) return; if (!s.e && !taç) { s.e = e; s.yn = [x, z]; s.wt = .16; const q = e.q, d = q ? uz(q.x, q.z, p.x, p.z) || 1 : 1; this.hazırla(p, .2, e.t == 'pas' || e.t == 'ara' ? 'p' : 'ş', q ? (q.x - p.x) / d : p.yx, q ? (q.z - p.z) / d : p.yz, null); return; }
    for (const q of this.hep) q.bx = null; const Y = this.yön[s.t]; if (taç) { top.y = 2; if (e.t != 'pas') e.t = 'pas'; }
    if (s.tür == 'santra') { const h = this.o[s.t].filter(q => q != p && !q.dışarı && q.b == 'O').sort((a, b) => uz(a.x, a.z, 0, 0) - uz(b.x, b.z, 0, 0))[0]; this.pasVer(p, h, 'pas'); }
    else if (taç) { const q = e.q || this.pasHedef(p, p.yx, p.yz, 'pas') || this.enYakın(s.t, p.x, p.z, p); const d = uz(p.x, p.z, q.x, q.z), T = .45 + Math.min(d, 22) * .035, k = Math.min(1, 22 / d); this.ist.pas[s.t]++; this.bırak(p, (q.x - p.x) * k / T, (G * T * T / 2 - 1.7) / T, (q.z - p.z) * k / T); this.alıcı = q; this.alT = this.t; q.hx = q.x; q.hz = q.z; this.pasA = { p, q, t: p.t }; }
    else if (e.t == 'şut') this.şut(p, e.güç ?? .55, l > .2 ? z : e.z || 0, l > .2); else if (e.q) this.pasVer(p, e.q, e.t); else this.vur(p, s.tür == 'korner' ? { t: e.t == 'ara' ? 'pas' : 'orta' } : e, p.yx, p.yz);
    if (top.s == null && top.vx == 0 && top.vz == 0) this.boşaVur(p, p.yx, p.yz, 16, false); this.faz = 'oyun'; this.ilkVur = this.t; this.bildir('başladı', { tür: s.tür });
  }
  kurZekâ(s, p) {
    const Y = this.yön[s.t], D = uz(s.x, s.z, Y * SX, 0), O = this.o[s.t].filter(q => q != p && !q.dışarı && q.b != 'K'); if (s.tür == 'korner') { const L = O.filter(q => q.x * Y > 38); return { t: 'orta', q: L[this.r() * L.length | 0] || O[0] }; }
    if (s.tür == 'serbest' && D < 28) return this.r() < .75 ? { t: 'şut', güç: .55 + this.r() * .2 } : { t: 'orta', q: O.filter(q => q.x * Y > 36)[0] || O[0] }; if (s.tür == 'serbest' && s.x * Y > 22) { const L = O.filter(q => q.x * Y > 38); if (L.length) return { t: 'orta', q: L[this.r() * L.length | 0] }; }
    const L = O.map(q => [q, this.boşluk(s.t, q.x, q.z) + this.r() * 3 - Math.abs(uz(p.x, p.z, q.x, q.z) - 14) * .15 + q.x * Y * .03]).filter(q => uz(p.x, p.z, q[0].x, q[0].z) > 4).sort((a, b) => b[1] - a[1]); if (s.tür == 'aut' && this.r() < .4) return { t: 'orta', q: O.filter(q => q.b != 'D')[this.r() * 5 | 0] || L[0][0] }; return { t: 'pas', q: L[0][0] };
  }

  /* ---------- Bölümler ---------- */
  bölümBitir() {
    this.top.s = null; const b = this.toplam(0) == this.toplam(1), uz_ = this.eleme && b; if (this.bölüm == 2 && !uz_ || this.bölüm == 4 && !uz_) { this.faz = 'bitti'; this.bildir('bitti'); return; }
    if (this.bölüm == 4) { this.penBaşla(); return; } this.faz = 'devre'; this.bildir('devre', { bölüm: this.bölüm });
  }
  /* yarım kalan maç: sayfa kapanırsa skor, dakika, kart ve enerjiyle sürer (penaltı serisi baştan atılır) */
  özet() { return { skor: this.skor, bölüm: this.bölüm, dk: +this.dk.toFixed(2), yön: this.yön, başla: this.başla, goller: this.goller, kart: this.kart, ist: this.ist, top: this.faz == 'gol' ? 1 - this.golTk : this.sahipT() == 1 ? 1 : 0, dev: this.faz == 'devre' ? 1 : 0, seri: this.seri ? 1 : 0, oy: this.o.map(L => L.map(p => [Math.round(p.en), p.sarı, p.dışarı ? 1 : 0])) }; }
  sürdür(q, oyunculu = true) {
    for (const k of ['skor', 'bölüm', 'dk', 'yön', 'başla', 'goller', 'kart', 'ist']) this[k] = q[k]; if (this.bölüm > 2 && this.devreSn > 60) this.uzatma = 1; if (oyunculu) this.o.forEach((L, t) => L.forEach((p, i) => { const [en, s, d] = q.oy[t][i]; p.en = en; p.sarı = s; p.dışarı = !!d; }));
    if (this.aktif.dışarı) this.aktif = this.o[0].find(p => !p.dışarı && p.b != 'K'); this.olay.length = 0; if (q.seri) this.penBaşla(); else if (q.dev) { this.faz = 'devre'; this.sp = null; this.bildir('devre', { bölüm: this.bölüm }); } else this.santra(q.top);
  }
  devam() { if (this.faz != 'devre') return; this.bölüm++; this.dk = 0; if (this.bölüm == 3 && this.devreSn > 60) this.uzatma = 1; this.yön = this.yön.map(y => -y); for (const p of this.hep) p.en = Math.min(100, p.en + 6); this.santra((this.bölüm % 2 ? 0 : 1) ^ this.başla); }

  /* ---------- Penaltılar ---------- */
  penBaşla() { this.seri = { s: [[], []], ilk: this.r() < .5 ? 0 : 1, n: 0 }; this.yön = [1, -1]; this.bildir('penaltılar'); this.penKur(this.seri.ilk); }
  penKur(t) {
    this.faz = 'pen'; const Y = this.yön[t], O = this.o[t].filter(p => !p.dışarı && p.b != 'K').sort((a, b) => (b.b == 'H') - (a.b == 'H') || b.g - a.g), p = this.seri ? O[Math.floor(this.seri.n / 2) % O.length] : O[0], k = this.o[1 - t][0], top = this.top; Object.assign(top, { x: Y * (SX - 11), y: R, z: 0, vx: 0, vy: 0, vz: 0, fx: 0, s: null, ağ: 0 }); this.şutB = this.alıcı = this.pasA = null;
    for (const q of this.hep) { q.dr = 'n'; q.dt = 0; q.dal = q.wf = q.ha = q.bz = null; q.elde = 0; q.vt = q.va = null; q.vx = q.vz = q.wx = q.wz = 0; q.sev = q.üz = 0; if (q.dışarı || q == p || q == k) continue; if (this.seri) { q.x = (q.t == 0 ? -2 : 2) * 1 + (q.i % 2) * .8 * (q.t ? 1 : -1); q.z = (q.i - 5) * 1.1 + (q.t ? 9 : -9); } else { q.x = Y * (SX - 17.4 - (q.i % 3) * 1.4); q.z = (q.i - 5) * 2.3 + (q.t ? .9 : -.4); } const d = uz(q.x, q.z, top.x, top.z); q.yx = (top.x - q.x) / d; q.yz = (top.z - q.z) / d; }
    p.x = top.x - Y * 2.4; p.z = -.75 * Y; p.yx = Y; p.yz = .3 * Y; k.x = Y * (SX - .25); k.z = 0; k.yx = -Y; k.yz = 0; this.pen = { t, p, k, a: 'nişan', sn: 0, nz: 0, ny: 1.1, Y }; this.aktif = t == 0 ? p : k; this.bildir('penhazır', { t, no: p.no });
  }
  penAdım(dt, g) {
    const P = this.pen, top = this.top, p = P.p, k = P.k, ben = this.insan && P.t == 0, bk = this.insan && P.t == 1; P.sn += dt;
    if (P.a == 'nişan') {
      k.z = Math.sin(P.sn * 2.1) * .45; k.vz = Math.cos(P.sn * 2.1) * .945; k.ad = (k.ad + Math.abs(k.vz) * dt / 1.5) % 1; if (ben) { P.nz = sınır(P.nz + (g.z || 0) * dt * 5.2, -4.4, 4.4); P.ny = sınır(P.ny + (g.x || 0) * P.Y * dt * 3.6, .15, 3.1); const e = (g.olay || []).find(q => q.t == 'şut' || q.t == 'pas'); if (e && P.sn > .35 || P.sn > 14) { P.güç = e ? e.güç ?? .45 : .4; P.a = 'koş'; P.sn = 0; } }
      else if (P.sn > (bk ? 1.9 : .5)) { const u = this.r(); P.nz = (u < .45 ? -1 : u < .9 ? 1 : 0) * (2 + this.r() * 1.3); P.ny = .3 + this.r() * 1.7; P.güç = .4 + this.r() * .35; P.a = 'koş'; P.sn = 0; }
    } else if (P.a == 'koş') {
      const e = sınır(P.sn / .7, 0, 1); p.x = top.x - P.Y * karış(2.4, .35, e); p.z = karış(-.75, -.22, e) * P.Y; p.vx = P.Y * 3.4; p.ad = (p.ad + dt * 1.25) % 1; if (P.sn > .54 && p.dr == 'n') { p.dr = 'w'; p.dt = 0; p.ws = .16; p.wf = null; p.vt = 'ş'; p.va = 1; } if (bk && Math.hypot(g.x || 0, g.z || 0) > .3) { P.kz = Math.abs(g.z) > .3 ? Math.sign(g.z) : 0; P.ky = -(g.x || 0) * P.Y; P.sç = 1; }
      if (P.sn >= .7) { p.vx = 0; const er = (.16 + (1 - p.be) * .3) * (1 + Math.max(0, P.güç - .6) * 3) * (this.insan ? (p.t ? this.Z.isabet : 1 / this.Z.yardım) : 1), tz = P.nz + this.n() * er * 1.5, ty = Math.max(R, P.ny + this.n() * er * 1.1 + Math.max(0, P.güç - .8) * 3), hz = 17 + 12 * P.güç, T = Math.hypot(11, tz) / hz; this.bırak(p, P.Y * 11 / T, (ty - R + .5 * G * T * T) / T, tz / T); this.alıcı = null; this.yolT = 9;
        const be = sınır(k.be + (k.t && this.insan ? this.Z.kaleci : 0), .1, 1.1); let yan = bk ? (P.sç ? P.kz : 0) : this.r() < .52 + be * .12 ? (Math.abs(tz) < .9 ? 0 : Math.sign(tz)) : [-1, 0, 1][this.r() * 3 | 0]; const doğru = yan == (Math.abs(tz) < .9 ? 0 : Math.sign(tz)); if (yan) { const m = doğru ? sınır(Math.abs(tz) - .45 + this.n() * .35, .6, 2.15 + be * .35) : 1.9; k.dr = 'a'; k.dt = -.06; k.dal = { s: yan, m: Math.max(0, m - .49), tu: 0, y: bk ? (P.ky < -.35 ? .35 : P.ky > .35 ? 2 : doğru ? sınır(ty + this.n() * .5, .3, 2) : 1) : doğru ? sınır(ty + this.n() * .4, .3, 2.2) : 1, v: 6, z0: k.z, T: .42 }; } k.vz = 0; P.a = 'uç'; P.sn = 0; P.tz = tz; P.ty = ty; }
    } else if (P.a == 'uç') {
      if (k.dal) this.yürü(k, dt); this.topFizik(dt); if (top.vx * P.Y <= 0 && !P.b) { P.b = 1; this.penSon(false, 'direk'); }
      if (!P.b && top.x * P.Y > SX - .45) { const el = k.dal ? [k.z + k.dal.s * ELU, karış(.95, k.dal.y, .85)] : [k.z, 1.1]; if (Math.abs(top.z - el[0]) < .72 && Math.abs(top.y - el[1]) < .7) { P.b = 1; if (Math.hypot(top.vx, top.vz) < 23.5 && this.r() < .55) { P.tut = 1; top.s = k; k.elde = 1; if (k.dal) k.dal.tu = 1; else { k.dr = 'b'; k.bl = top.y < .6 ? 'A' : 'O'; k.dt = BLOK[k.bl] * DEĞ; } } else { top.vx = P.Y * 3; top.vz = (Math.sign(top.z) || 1) * (9 + this.r() * 4); top.vy = 1.5; } this.penSon(false, 'kurtardı'); } else if (top.x * P.Y > SX + R) { P.b = 1; if (Math.abs(top.z) < KG && top.y < KH) { top.ağ = 1; this.penSon(true); } else this.penSon(false, 'dışarı'); } }
      if (!P.b && P.sn > 3) { P.b = 1; this.penSon(false, 'dışarı'); }
    } else { if (k.dal) this.yürü(k, dt); if (P.tut) this.elTop(k); else this.topFizik(dt); if (P.sn > 1.9) this.penSıradaki(); }
  }
  penSon(gol, neden) { const P = this.pen; P.a = 'son'; P.sn = 0; P.gol = gol; this.ist.şut[P.t] += this.seri ? 0 : 1; if (gol) { P.p.sev = 1; P.k.üz = 1; } else P.p.üz = 1; if (this.seri) this.seri.s[P.t].push(gol ? 1 : 0); else if (gol) { this.skor[P.t]++; this.ist.isabet[P.t]++; const e = { t: P.t, no: P.p.no, k: P.p.k, kk: false, asist: null, asistK: null, dk: this.dakika(), pen: true }; this.goller.push(e); this.bildir('gol', e); } this.bildir('penaltı', { t: P.t, gol, neden, no: P.p.no }); }
  penSıradaki() {
    const P = this.pen, S = this.seri; P.p.sev = P.p.üz = P.k.üz = 0; if (!S) { this.pen = null; this.vurP = null; if (P.gol) return this.santra(1 - P.t); this.sp = { tür: 'aut', t: 1 - P.t, x: P.Y * (SX - 5.5), z: 5 }; return this.yerleş(); }
    S.n++; const [a, b] = S.s.map(x => x.reduce((q, w) => q + w, 0)), [m, n] = S.s.map(x => x.length), k0 = Math.max(0, 5 - m), k1 = Math.max(0, 5 - n); if (m <= 5 && n <= 5 ? a > b + k1 || b > a + k0 : m == n && a != b) { this.penKazanan = a > b ? 0 : 1; this.faz = 'bitti'; this.bildir('bitti', { pen: [a, b] }); return; } this.penKur(S.n % 2 ? 1 - S.ilk : S.ilk);
  }
}
/* oyuncu durumlarının süresi: v vuruş, w vuruş hazırlığı, k kayma, c ayakta kapma, d yerde, a kaleci uçuşu, g kalkış, b gövdeyle karşılama, t elde top, h kafa, o taç */
export const SÜRE = { v: .42, k: 1.05, d: 1.35, g: .82, t: 1e9, h: .62, o: .5, c: .4 };
/* bir adım çevriminde alınan yol: yürüyüşten depara kesintisiz büyür */
export const ADIMU = v => v < 1.6 ? 1.5 : v < 3.6 ? 1.5 + (v - 1.6) * .6 : 2.7 + (v - 3.6) * .27;
/* bir adım top uçuşu */
function uçur(b, dt) {
  if (b.y > R + .005 || b.vy > .01) { b.vy -= G * dt; b.vz += b.fx * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y < R) { b.y = R; b.vx *= .78; b.vz *= .78; b.vy = b.vy < -1.1 ? -b.vy * .52 : 0; } }
  else { b.y = R; b.vy = 0; const v = Math.hypot(b.vx, b.vz); if (v > .01) { const k = Math.max(0, v - (YAV + v * .09) * dt) / v; b.vx *= k; b.vz *= k; } else b.vx = b.vz = 0; b.x += b.vx * dt; b.z += b.vz * dt; }
}
