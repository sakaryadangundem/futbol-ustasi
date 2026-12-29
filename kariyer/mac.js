/* Sakaryaspor Kariyer: maç motoru. 22 oyuncu, top, hakem ve yapay zekâ. Ekrana hiçbir şey çizmez, Node içinde de çalışır.
   Eksenler: x sahanın boyu (kaleler ±52,5), z eni (±34), y yukarı. Takım 0 kullanıcının takımı. */
import { DİZİLİŞ, bölge, zar, uyum } from './lig.js';

import { SEVİNÇ, sevinçAn } from './sevinc.js';
import { çalımVer, çalımBaşla, çalımBitir, çalımYürü, çalımTop, aldanYürü, ilkDokunuş } from './calimmotor.js';
import { ÇBUL } from './calim.js';
export const SX = 52.5, SZ = 34, R = .11, KG = 3.66, KH = 2.44;
const G = 9.81, YAV = 3.3;
/* uzaktan iyi vurulan şutta kalecinin geç kalma payı (Profesyonel, eşit güç) */ const UZAK = .28;
/* kaleci: gövdeye gelen topta hareket süreleri (yerden, göğüs, hava), topa değme anı ve uçuşta ellerin ayaktan uzaklığı */
export const BLOK = { A: 1.05, O: .85, Y: 1 }, DEĞ = .3, ELU = 1.04;
/* özel vuruşlar. sn: hareketin süresi, vur: topa değme anı, x y z: o anda topun oyuncuya göre yeri (sol, yukarı, ön; insan.js'deki pozlardan ölçüldü), en, ez: topun yüksekliği için pay */
export const FİN = {
  röveşata: { i: 0, sn: 1.9, vur: .46, x: -.08, y: 2.05, z: .02, en: -.4, ez: .3 },
  vole: { i: 1, sn: .8, vur: .3, x: -.12, y: .98, z: .8, en: -.12, ez: .42 },
  topuk: { i: 2, sn: .62, vur: .22, x: -.1, y: .11, z: .36, en: 0, ez: 0 },
  uçan: { i: 3, sn: 1.7, vur: .34, x: 0, y: 1.3, z: 1.05, en: -.35, ez: .3 },
};
/* ortada topun buluşma yüksekliği */ const KAFA = 1.98;
const TAU = Math.PI * 2, açıF = a => a - TAU * Math.round(a / TAU);
const sınır = (x, a, b) => (x < a ? a : x > b ? b : x), uz = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz), karış = (a, b, t) => a + (b - a) * t;

/* zorluk: rakibin hızı, topa tepkisi, top kapması, isabeti; bizim yardım payımız */
export const ZORLUK = {
  çaylak: { hız: .885, tepki: .95, kap: .42, isabet: 2, karar: .72, kaleci: -.23, yardım: 1.85, pas: .42, araya: .34, oku: .24 },
  amatör: { hız: .93, tepki: .72, kap: .62, isabet: 1.6, karar: .55, kaleci: -.15, yardım: 1.6, pas: .5, araya: .5, oku: .36 },
  pro: { hız: .985, tepki: .5, kap: .9, isabet: 1.25, karar: .4, kaleci: -.05, yardım: 1.32, pas: .6, araya: .75, oku: .5 },
  yıldız: { hız: 1.008, tepki: .41, kap: 1.03, isabet: 1.1, karar: .33, kaleci: -.02, yardım: 1.23, pas: .67, araya: .85, oku: .59 },
  dünya: { hız: 1.03, tepki: .32, kap: 1.15, isabet: .95, karar: .27, kaleci: .01, yardım: 1.15, pas: .74, araya: .95, oku: .68 },
  efsane: { hız: 1.05, tepki: .25, kap: 1.28, isabet: .83, karar: .22, kaleci: .035, yardım: 1.06, pas: .8, araya: 1.05, oku: .77 },
  usta: { hız: 1.07, tepki: .19, kap: 1.4, isabet: .73, karar: .18, kaleci: .06, yardım: .98, pas: .86, araya: 1.15, oku: .85 },
};
/* hakem hatası olasılıkları: gözden kaçan ince ofsayt, olmayan ofsayta bayrak, yanlış kart, yanlış penaltı */
const HATA = { görmez: .3, bayrak: .075, kart: .1, pen: .16 };
const OYUN = { savunma: -5, dengeli: 0, hücum: 5 };

/* güç çubuğu topun hızına nasıl yansır: dokunuş yumuşak, üçte bir dolu ayarında, tam dolu 1,6 kat hızlı */
const pasKat = g => (g == null ? 1 : g < .35 ? karış(.86, 1, g / .35) : karış(1, 1.6, (g - .35) / .65));

/* boşa çıkarken denenen yerler: ileri, yana (metre) */
const BOŞA = [[0, 0], [5, 0], [9, 0], [0, 6], [0, -6], [6, 7], [6, -7], [10, 5], [10, -5], [-5, 5], [-5, -5], [3, 11], [3, -11]];
/* rakibin denediği çalımlar (calim.js) */
const RÇ = ['makas', 'vücut', 'dışkes', 'slalom', 'içkes', 'içdış', 'marsilya', 'elastik'];

const top_ = m => m.top.s, top_x = (m, Y) => m.top.x * Y;
export class Maç {
  /* takım: [{ad, oyuncu:[{no,m,g,k}], diz, oyun}] x 2; ev: ev sahibi 0/1; ilk: ilk maç skoru [biz, rakip] */
  constructor({ takım, ev = 0, devre = 120, zorluk = 'pro', eleme = false, ilk = null, tohum = 1, insan = true, vr = false, yanılma = 1, sevinç = null, özel = null, hava = null }) {
    this.özel = özel; this.özS = null; /* tarihi maçın kendine has anı, bkz. özelVar */
    this.r = zar(tohum | 0); this.takım = takım; this.ev = ev; this.devreSn = devre; this.Z = ZORLUK[zorluk]; this.eleme = eleme; this.ilk = ilk; this.insan = insan; this.vr = vr; this.sevinç = sevinç; /* sıradaki gol sevincinin numarasını verir */ this.hy = yanılma; /* hakem hatası çarpanı */ /* bu ligde VAR var mı */ this.varS = null;
    /* hava: {çamur: başta, art: 90 dakikada eklenen}. çm: sahanın o anki çamuru 0-1; YV: topun yerdeki sürtünmesi, paslar buna göre biraz daha sert çıkar */ this.hava = hava; this.çm = 0; this.YV = YAV; this.kymT = -9;
    this.yön = [1, -1]; this.skor = [0, 0]; this.bölüm = 1; this.dk = 0; this.olay = []; this.t = 0; this.faz = 'kur'; this.sp = null;
    this.ist = { şut: [0, 0], isabet: [0, 0], pas: [0, 0], tamam: [0, 0], korner: [0, 0], faul: [0, 0], ofsayt: [0, 0], top: [0, 0] };
    this.goller = []; this.kart = []; this.top = { x: 0, y: R, z: 0, vx: 0, vy: 0, vz: 0, fx: 0, s: null, son: 0, sonP: null, ağ: 0 };
    this.o = [0, 1].map(t => takım[t].oyuncu.map((q, i) => this.oyuncuKur(t, i, q))); this.hep = [...this.o[0], ...this.o[1]];
    this.aktif = this.o[0][9]; this.alıcı = null; this.yol = []; this.yolT = 0; this.pasA = null; this.ofs = null; this.kuyruk = null; this.elDeğ = 0; this.değiş = 'yarı'; /* savunmada oyuncu değişimi: oto, yarı, elle */ this.pen = null; this.kor = 0; this.gerilim = 0;
    this.başla = this.r() < .5 ? 0 : 1; this.santra(this.başla);
  }
  oyuncuKur(t, i, q) {
    const [m, u, v] = DİZİLİŞ[this.takım[t].diz][i], b = bölge(m), g = q.g * uyum({ m: q.m || m }, m) * (.92 + .08 * (q.en ?? 100) / 100), ev = this.ev == t ? 1 : 0;
    const hız = 7.25 + (g + ev - 44) * .021 + (m[0] == 'S' && m != 'STP' ? .35 : m == 'STP' ? -.05 : 0) + (this.r() - .5) * .3;
    return { t, i, no: q.no, m, b, u, v, k: q.k, g, hız: hız * (t && this.insan ? this.Z.hız : 1), be: sınır((g - 24) / 55, .1, 1.1), x: 0, z: 0, vx: 0, vz: 0, wx: 0, wz: 0, yx: 1, yz: 0, en: q.en ?? 100, cd: 0, kd: 0, dr: 'n', dt: 0, ad: this.r(), sarı: 0, dışarı: false, hx: 0, hz: 0, kş: 0, kr: this.r(), dal: null, tn: this.r() * 1000 | 0, çmr: 0 /* üstündeki çamur */ };
  }
  havaBak() { const h = this.hava; if (!h) return; this.çm = sınır(h.çamur + h.art * ([0, 45, 90, 105][this.bölüm - 1] + this.dk) / 90, 0, 1); this.YV = YAV * (1 + .42 * this.çm); }
  /* maç içinde güç değişir: devre arası konuşması, sakatlık */
  güçEk(p, dg) { p.g += dg; p.hız += dg * .021; p.be = sınır(p.be + dg / 55, .1, 1.1); }
  /* oyuncu değişikliği */
  değiştir(t, i, q) { const e = this.o[t][i], y = this.oyuncuKur(t, i, q); for (const k of ['x', 'z', 'yx', 'yz', 'vx', 'vz']) y[k] = e[k]; this.o[t][i] = y; this.hep = [...this.o[0], ...this.o[1]]; if (this.top.s == e) this.top.s = y; if (this.aktif == e) this.aktif = y; if (this.sp && this.sp.p == e) this.sp.p = y; this.olay.push({ ad: 'değişiklik', t, çıkan: e.no, giren: q.no }); return e; }
  dizDeğiş(t, diz, oyun) { this.takım[t].diz = diz; this.takım[t].oyun = oyun; this.o[t].forEach((p, i) => { const [m, u, v] = DİZİLİŞ[diz][i]; p.m = m; p.b = bölge(m); p.u = u; p.v = v; }); }
  bildir(ad, o = {}) { this.olay.push({ ad, dk: this.dakika(), ...o }); }
  dakika() { const s = [0, 45, 90, 105][this.bölüm - 1] + this.dk, son = [45, 90, 105, 120][this.bölüm - 1]; return s >= son ? `${son}+${Math.floor(s - son) + 1}` : `${Math.floor(s) + 1}`; }
  toplam(t) { return this.skor[t] + (this.ilk ? this.ilk[t] : 0); }
  n() { return this.r() + this.r() + this.r() - 1.5; } /* yaklaşık normal, -1,5..1,5 */

  /* ---------- Adım ---------- */
  adım(dt, g = {}) {
    this.havaBak();
    this.t += dt; const top = this.top; top.px = top.x; top.py = top.y; top.pz = top.z; /* çizim iki adımın arasını bulsun diye önceki yerler saklanır */
    for (const p of this.hep) { p.px = p.x; p.pz = p.z; p.pyx = p.yx; p.pyz = p.yz; p.pad = p.ad; p.cd = Math.max(0, p.cd - dt); p.kd = Math.max(0, p.kd - dt); if (p.hzK && this.t > p.hzT) { p.hız /= p.hzK; p.hzK = 0; } if (p.elde && top.s != p) p.elde = 0; if (p.dr != 'n') { p.dt += dt; if (p.dt >= this.süre(p)) this.durBit(p); } }
    if (this.faz != 'oyun') this.fin = null; if (this.faz == 'oyun') this.oyna(dt, g);
    else if (this.faz == 'dur') { this.sp.sn -= dt; if (this.kartG) this.kartG.sn += dt; this.serbestDolaş(dt); this.topFizik(dt); if (this.sp.sn <= 0) { if (this.varS) this.varBaşla(); else this.yerleş(); } }
    else if (this.faz == 'var') this.varAdım(dt);
    else if (this.faz == 'kur') this.kurAdım(dt, g);
    else if (this.faz == 'gol') { this.golT -= dt; this.sevin(dt); this.topFizik(dt); if (this.golT <= 0) { if (this.varS) this.varBaşla(); else this.santra(1 - this.golTk); } }
    else if (this.faz == 'pen') this.penAdım(dt, g);
    if (this.kor > 0) this.kor = this.faz == 'oyun' && !top.s ? this.kor - dt : 0;
    this.gerilim = this.faz == 'gol' ? 1 : karış(this.gerilim, sınır((Math.abs(top.x) - 22) / 26, 0, 1) * (this.faz == 'oyun' ? .8 : .4), dt * 1.5);
  }

  süre(p) { return p.dr == 'z' ? (p.ç ? p.ç.h.T : 0) : p.dr == 'u' ? p.us : p.dr == 'a' ? (p.dal ? p.dal.T + .6 : 0) : p.dr == 'b' ? (p.elde || p.dt < BLOK[p.bl] * DEĞ ? BLOK[p.bl] : .5) : p.dr == 'w' ? p.ws : p.dr == 'f' ? FİN[p.fn].sn : SÜRE[p.dr]; }
  /* biten hareketten sonra: uçuştan kalkışa, kalkıştan ayağa; elinde top varsa topla bekler. Vuruş hazırlığı bitince top çıkar */
  durBit(p) {
    if (p.dr == 'z') return çalımBitir(this, p);
    if (p.dr == 'a') { p.dr = 'g'; p.dt = 0; return; } if (p.dr == 'w') { const f = p.wf; p.dr = 'n'; p.dt = 0; p.wf = null; if (f && this.top.s == p && this.faz == 'oyun') f(); else p.ha = null; return; }
    if (p.dr == 'k' && !p.kv) p.yd = Math.max(p.yd || 0, this.t + .45); /* boşa kaydı, toparlanması sürer */ p.dr = p.elde && this.top.s == p ? 't' : 'n'; p.dt = 0; p.dal = null; p.ha = null; p.bz = null;
  }
  /* vuruştan önce kısa bir ayak hazırlığı: vt ş sert, p pas, e elle */
  hazırla(p, sn, vt, yx, yz, f) { p.dr = 'w'; p.dt = 0; p.ws = sn; p.wf = f; p.vt = vt; p.va = Math.cos(p.ad * TAU) > 0 ? 1 : -1; p.ha = Math.atan2(yz, yx); }

  /* ---------- Başlatmalar ---------- */
  santra(t) { this.kartG = null; this.sp = { tür: 'santra', t, x: 0, z: 0 }; this.yerleş(); }
  dur(tür, t, x, z, sn = 1) { if (this.faz != 'oyun') return; this.faz = 'dur'; this.sp = { tür, t, x, z, sn }; this.top.s = null; this.kuyruk = null; this.kartG = null; }
  yerleş() {
    let s = this.sp, öz = false; const top = this.top; if (this.kartG) { const { p, çık } = this.kartG; this.kartG = null; if (çık) this.çıkar(p, s.x, s.z); /* atılan oyuncu kartı gördükten sonra çıkar */ } if (s.tür == 'devre') { this.faz = 'devre'; return; }
    if (s.tür == 'penaltı') return this.penKur(s.t);
    if (this.özelVar() && s.tür != 'santra' && (s.t == 1 || s.tür == 'taç' || this.dk > 44)) { öz = true; s = this.sp = this.özelAut(); }
    top.s = null; Object.assign(top, { x: s.x, y: R, z: s.z, vx: 0, vy: 0, vz: 0, fx: 0, ağ: 0 }); this.alıcı = this.ofs = this.pasA = this.av = null;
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
    if (s.tür == 'taç') this.taçDiz(s, k);
    if (k) { const h = s.tür == 'korner' ? [Y * (SX - 9) - s.x, -s.z] : s.tür == 'taç' ? [Y * .4, -Math.sign(s.z)] : [Y, 0], l = Math.hypot(...h); k.yx = h[0] / l; k.yz = h[1] / l; }
    if (s.tür == 'santra') { this.top.x = 0; }
    this.faz = 'kur'; this.aktif = s.t == 0 ? k : s.tür == 'korner' ? this.enYakın(0, Y * (SX - 8), 0) : this.enYakın(0, s.x, s.z); this.bildir('kuruldu', { tür: s.tür, t: s.t }); if (öz) this.özelKur();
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
  /* Çalım antrenmanı: sahada bir oyuncumuz, karşısında topu almayan bir savunmacı ve iki kaleci. tür: 'koş' koşarak yaklaşılır, 'dur' savunmacı yakındır, 'pas' top arkadaştan gelir */
  antKur(tür) {
    const Y = this.yön[0], n = this.olay.length, top = this.top, a = this.o[0][9], r = this.o[1].find(p => p.b == 'D' && Math.abs(p.v) < .5) || this.o[1][3], pas = tür == 'pas', b = pas ? this.o[0][7] : null; this.alış = 1; this.ant = { r, tür }; this.sp = { tür: 'santra', t: 0, x: 0, z: 0 }; this.yerleş(); this.olay.length = n; this.şutB = this.kuyruk = this.çKuy = null; this.çTek = {};
    for (const p of this.hep) { p.dışarı = p != a && p != r && p != b && p.b != 'K'; p.en = 100; p.cd = 0; p.vx = p.vz = 0; if (p.dışarı) { p.x = -Y * 60; p.z = 60; } else if (p.b == 'K') { p.x = this.yön[p.t] * -49; p.z = 0; } }
    const x = -Y * 22; Object.assign(a, { x, z: 0, yx: pas ? -Y : Y, yz: 0 }); Object.assign(r, { x: x + Y * (tür == 'koş' ? 19 : pas ? 7 : 4.6), z: .3, yx: -Y, yz: 0 }); this.faz = 'oyun'; this.aktif = a;
    if (pas) { Object.assign(b, { x: x - Y * 17, z: 7, yx: Y, yz: 0 }); top.x = b.x + Y * .5; top.z = b.z; this.sahipOl(b); this.aktif = a; this.ant.b = b; this.ant.sn = .9; } else { top.x = a.x + Y * .5; top.z = 0; this.sahipOl(a); }
  }
  /* antrenmandaki savunmacı: topla kalesinin arasında bekler, yavaşça yaklaşır, topa basmaz. Pas dersinde arkadaşımız topu yollar */
  antrenör(p) {
    const N = this.ant, a = this.o[0][9], Y = this.yön[0]; if (p == N.b || p == a) { p.wx = p.wz = 0; return; }
    const ön = N.tür == 'dur' ? 1.9 : 2.3, d = uz(p.x, p.z, a.x, a.z); if ((p.x - a.x) * Y < -.6) return this.git(p, a.x, a.z, 3); if (N.tür == 'pas' && this.top.s == N.b || d > 11) { p.wx = p.wz = 0; return; } this.git(p, a.x + Y * ön, a.z + a.vz * .15, d > 5 ? 5 : 3.2);
  }
  /* taçta iki arkadaş yaklaşıp boşa çıkar, onları tutan rakip biraz geriden gelir */
  taçDiz(s, k) {
    const Y = this.yön[s.t], iç = -Math.sign(s.z), L = this.o[s.t].filter(p => p != k && p.b != 'K' && !p.dışarı).sort((a, b) => uz(a.x, a.z, s.x, s.z) - uz(b.x, b.z, s.x, s.z)).slice(0, 2).sort((a, b) => (a.x - b.x) * Y);
    L.forEach((p, i) => { p.x = sınır(s.x + Y * (i ? 8 : -6) + (this.r() - .5) * 2, -SX + 2, SX - 2); p.z = s.z + iç * (i ? 6 : 8.5); for (const q of this.o[1 - s.t]) { const d = uz(q.x, q.z, p.x, p.z); if (q.b == 'K' || q.dışarı || d > 3.6) continue; const l = d || 1; q.x = sınır(p.x + (d ? (q.x - p.x) / l : Y) * 3.6, -SX + 1, SX - 1); q.z = sınır(p.z + (d ? (q.z - p.z) / l : 0) * 3.6, -SZ + 1, SZ - 1); } });
  }
  /* tacı kime atmalı: çubuğun gösterdiği yöne yakın, boşta ve yolu açık arkadaş */
  taçHedef(p, yx, yz, gç) {
    const uy = gç == null ? 10 : karış(7, 20, gç); let b = null, m = 1e9; for (const q of this.o[p.t]) { if (q == p || q.dışarı || q.b == 'K') continue; const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz); if (d < 3 || d > 24) continue; const s = Math.acos(sınır((dx * yx + dz * yz) / d, -1, 1)) * .75 + Math.abs(d - uy) * .035 - Math.min(this.boşluk(p.t, q.x, q.z), 5) * .22 + (1 - this.kulvar(p, q.x, q.z)) * 1.7; if (s < m) { m = s; b = q; } }
    return b;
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
      if (p.b == 'H') { /* forvetler son savunmacının omzunda oynar: bir öne çıkar bir geri gelir, zamanlama tutmazsa ofsayt olur */ const ç = this.ofsÇizgi(p.t); if (ba > -8 && (p.m == 'SF' || p.er > this.t) && p.x * Y > ç - 14) a = Math.min(Math.max(a, ç - .55 + 1.25 * Math.sin(this.t * 1.15 + p.i * 2.1)), 47); else a = Math.min(a, ç - .7, 47); }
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
    if (this.özS) return this.özelAdım(dt); if (this.özelVar() && this.özelBak()) return;
    const top = this.top, hızD = 45 / this.devreSn; this.dk += dt * (this.bölüm > 2 ? hızD * 1.0 : hızD); const s = top.s; if (s) this.ist.top[s.t] += dt;
    /* bölüm sonu: uzatma dolunca biter. Bir takım o anda rakip yarı sahada ataktaysa hakem atağın bitmesini bekler */
    const son = this.bölüm > 2 ? 15 : 45; if (this.dk > son + 1.2 + (this.bölüm % 2 ? 0 : 1.4)) {
      const t = this.atak(); if (this.sonAt == null) { if (t < 0) return this.bölümBitir(); this.sonAt = t; this.sonB = 0; this.bildir('sonatak', { t }); }
      this.sonB = t == this.sonAt ? 0 : this.sonB + dt; if (this.sonB > .7 || this.dk > son + 12) return this.bölümBitir(); }
    if (this.ant?.b && s == this.ant.b && (this.ant.sn -= dt) < 0) { const a = this.o[0][9]; this.pasVer(s, a, 'pas'); this.aktif = a; } this.yolT -= dt; if (!this.top.s && this.yolT <= 0) { this.yolÇiz(); this.yolT = .08; }
    if (this.av) { const A = this.av; if (this.t > A.son) this.av = null; else if (s && s.t != A.t) { this.av = null; return this.dur('serbest', A.t, A.x, A.z, 1.4); } }
    this.kontrol(dt, g); this.zekâ(dt, g);
    for (const p of this.hep) if (!p.dışarı) this.yürü(p, dt); this.ayır();
    this.kayBak(); if (this.faz != "oyun") return; if (top.s) this.sür(dt); else { this.topFizik(dt); this.topAl(); } this.sınırBak();
  }
  /* rakip yarı sahada tehlikeli atak yapan takım, yoksa -1 */
  atak() { const top = this.top, t = this.şutB ? this.şutB.t : top.s ? top.s.t : this.alıcı ? this.alıcı.t : top.son; return this.şutB || top.x * this.yön[t] > 16 ? t : -1; }
  /* boştaki topun önümüzdeki üç saniyesi */
  yolÇiz() { const t = this.top, b = this.yolB ??= {}; for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'fx', 'gs']) b[k] = t[k]; for (let i = 0; i < 34; i++) { for (let k = 0; k < 2; k++) uçur(b, .05, this.çm); const q = this.yol[i] ??= [0, 0, 0]; q[0] = b.x; q[1] = b.y; q[2] = b.z; } }
  varış(p, tepki = .1, üst = 1.9) { const v = p.hız * (.93 + .07 * p.en / 100), Y = this.yol; for (let i = 0; i < Y.length; i++) { const t = (i + 1) * .1, q = Y[i]; if (q[1] > üst) continue; if (Math.abs(q[0]) > SX + 1 || Math.abs(q[2]) > SZ + 1) break; if (uz(p.x + p.vx * .15, p.z + p.vz * .15, q[0], q[2]) <= .5 + v * Math.max(0, t - tepki)) return [t, q[0], q[2]]; } const q = Y[Y.length - 1]; return [3.4 + uz(p.x, p.z, q[0], q[2]) / v, sınır(q[0], -SX, SX), sınır(q[2], -SZ, SZ)]; }

  /* kullanıcı kumandası */
  kontrol(dt, g) {
    if (!this.insan) return; const top = this.top, s = top.s; this.elDeğ = Math.max(0, this.elDeğ - dt);
    if (s && s.t == 0) this.aktif = s; else if (this.alıcı && this.alıcı.t == 0) { if (!this.elDeğ) this.aktif = this.alıcı; }
    else if (!this.elDeğ) { /* sahipD 2: topu yeni kaybettik, 1: rakip kendi arasında paslaştı. 'yarı'da çubuğu tutan kullanıcının oyuncusu elinden alınmaz, ancak toptan iyice uzak kalırsa değişir; 'elle'de yalnız top kaybedilince değişir */
      const e = this.savunan(), d = uz(this.aktif.x, this.aktif.z, top.x, top.z), f = uz(e.x, e.z, top.x, top.z), tut = this.değiş == 'elle' || this.değiş == 'yarı' && (g.takip || Math.hypot(g.x || 0, g.z || 0) > .2); if (this.aktif.dışarı || this.aktif.b == 'K' || (tut ? this.sahipD > 1 && f < d - 1.5 || this.değiş == 'yarı' && d > 17 && f < d - 8 : f < d - 5 || this.sahipD)) this.aktif = e; this.sahipD = 0; }
    if (this.kuyruk && (this.kuyruk.sn -= dt) <= 0) this.kuyruk = null;
    this.çG = g; /* çalımın can alıcı anı geçtiyse basılan pas ya da şut beklemeden yapılır */ if (this.kuyruk && s && s.dr == 'z' && s.ç.işledi && s.dt > s.ç.h.an + .1) çalımBitir(this, s); if (this.kuyruk && s && s.t == 0 && (s.dr == 'n' || s.dr == 't' || s.dr == 'c')) { const k = this.kuyruk; this.kuyruk = null; this.vur(s, k, k.x, k.z); }
    for (const e of g.olay || []) {
      const biz = s && s.t == 0; if (e.t == 'değiş') { this.oyuncuSeç(e.x, e.z); continue; } if (e.t == 'çalım') { çalımVer(this, e); continue; }
      if (e.t == 'kay') { if (!biz) this.kay(this.aktif, g); continue; }
      const yx = g.x || 0, yz = g.z || 0;
      if (biz) this.vur(s, e, yx, yz); else if (this.alıcı && this.alıcı.t == 0 || !s) this.kuyruk = { ...e, x: yx, z: yz, sn: this.kros ? 1.7 : .8 };
    }
  }
  savunan(hariç) { const top = this.top, Y = this.yön[0], h = this.kros && this.kros.t ? this.kros : top.s || top; let b = this.aktif, m = 1e9; for (const p of this.o[0]) { if (p.dışarı || p.b == 'K' || p == hariç || p.dr == 'd') continue; let d = uz(p.x, p.z, h.x + (h.vx || 0) * .3, h.z + (h.vz || 0) * .3); if (p.x * Y > h.x * Y + 1) d += 4; if (d < m) { m = d; b = p; } } return b; }
  /* x, z: tuş kaydırıldıysa o yöndeki oyuncu; dokunuşta topa en yakın olan. Kaydırma, dokunuşun seçtiğine değil önceki oyuncuya göre sayılır */
  oyuncuSeç(x, z) {
    if (this.top.s && this.top.s.t == 0) return; let e = null;
    if (x == null) { this.seçÖ = this.aktif; e = this.savunan(this.aktif); } else { const a = this.seçÖ || this.aktif, l = Math.hypot(x, z) || 1; let m = 1e9; for (const p of this.o[0]) { if (p == a || p.dışarı || p.b == 'K' || p.dr == 'd') continue; const dx = p.x - a.x, dz = p.z - a.z, d = Math.hypot(dx, dz) || 1, c = (dx * x + dz * z) / d / l; if (c < .5) continue; const s = d * (1.7 - c) + uz(p.x, p.z, this.top.x, this.top.z) * .25; if (s < m) { m = s; e = p; } } }
    if (e) { this.aktif = e; this.elDeğ = 1.6; }
  }
  /* kullanıcı ya da kuyruktaki vuruş. e.sert: tuş sağa kaydırıldı (sert pas, sert ara pas); şutta e.tür: sert, plase, aşırt */
  vur(p, e, x, z) {
    if (p.dr != 'n' && p.dr != 't' && p.dr != 'c') { if (this.insan && p.t == 0 && p.dr != 'w') this.kuyruk = { ...e, x, z, sn: p.dr == 'z' ? 1.1 : .7 }; return; } /* erken basılan tuş kaybolmaz */ const l = Math.hypot(x, z), yx = l > .2 ? x / l : p.yx, yz = l > .2 ? z / l : p.yz;
    const Y = this.yön[p.t], hv = e.t == 'orta' || e.t == 'hara', el = p.elde && top_(this) == p;
    if (e.t == 'şut') { const gx = Y * SX - p.x, gz = (l > .2 ? Math.sign(z) * 2 : 0) - p.z, d = Math.hypot(gx, gz) || 1; if (this.topukMu(p, e, d, (p.yx * gx + p.yz * gz) / d)) return; return this.hazırla(p, el ? .3 : e.tür == 'sert' ? .16 : .11, 'ş', gx / d, gz / d, () => this.şut(p, e.güç ?? .5, l > .2 ? z : 0, l > .2, false, e.tür)); }
    if (e.t == 'uzak') { const düz = l > .2 && x * Y > -.3 * l, ux = düz ? yx : Y, uz_ = düz ? yz : 0; return this.hazırla(p, el ? .3 : .1, 'ş', ux, uz_, () => (düz ? this.uzaklaştır(p, ux, uz_) : this.uzaklaştır(p))); }
    let tür = e.t; const bul = () => { if (p.b == 'K' && l <= .2 && !hv) { const g = this.güvenli(p); if (g) { tür = g.tür; return g.q; } } return this.pasHedef(p, yx, yz, e.t, e.güç); };
    const q0 = bul(), dx = q0 ? q0.x - p.x : yx, dz = q0 ? q0.z - p.z : yz, d = Math.hypot(dx, dz) || 1, hv2 = hv || tür == 'orta';
    this.hazırla(p, el ? .3 : hv2 ? .09 : e.sert ? .08 : .05, el && !hv2 ? 'e' : hv2 || e.sert ? 'ş' : 'p', dx / d, dz / d, () => { const q = p.b == 'K' ? q0 : this.pasHedef(p, yx, yz, e.t, e.güç) || q0; if (q && !q.dışarı) this.pasVer(p, q, tür, e.sert, e.güç); else this.boşaVur(p, yx, yz, e.güç == null || e.sert ? (hv ? 26 : e.sert ? 24 : 14) : hv ? karış(16, 44, e.güç) : karış(9, 32, e.güç), hv); });
  }
  /* kaleci için en emin pas: yolu açık, etrafı boş arkadaş; yerden yol yoksa havadan */
  güvenli(p) {
    const Y = this.yön[p.t]; let b = null, m = -9; for (const q of this.o[p.t]) { if (q == p || q.dışarı) continue; const d = uz(p.x, p.z, q.x, q.z); if (d < 7 || d > 52 || q.x * Y > this.ofsÇizgi(p.t)) continue; const k = this.kulvar(p, q.x, q.z), bo = Math.min(this.boşluk(p.t, q.x, q.z), 10);
      if (d < 36 && k > .6 && bo > 4) { const e = k * 1.2 + bo * .13 - Math.abs(d - 17) * .012; if (e > m) { m = e; b = { q, tür: 'pas' }; } } if (d > 20) { const e = .35 + bo * .13 - Math.abs(d - 34) * .008; if (e > m) { m = e; b = { q, tür: 'orta' }; } } }
    return b;
  }
  /* tür: pas, ara (yerden), orta, hara (havadan pas ve ara pas) */
  /* gç: güç çubuğu 0-1. Az dolmuşsa yakındaki, çok dolmuşsa uzaktaki arkadaş seçilir; verilmezse pasın ayarını oyun yapar */
  pasHedef(p, yx, yz, tür, gç) {
    const hava = tür == 'orta' || tür == 'hara', ara = tür == 'ara' || tür == 'hara', ben = this.insan && !p.t;
    const Y = this.yön[p.t], ça = p.x * Y > 28 && Math.abs(p.z) > 11 && tür == 'orta'; let uy = gç == null ? (hava ? 28 : 15) : hava ? karış(17, 46, gç) : karış(8, 34, gç), ağ = gç == null ? .022 : .055, kı = gç == null ? .035 : .035 * (1 - gç); let b = null, m = 1e9;
    for (const q of this.o[p.t]) { if (q == p || q.dışarı) continue; const dx = q.x + q.vx * .4 - p.x, dz = q.z + q.vz * .4 - p.z, d = Math.hypot(dx, dz); if (d < 2.5 || d > (hava ? 58 : 42)) continue; const aç = Math.acos(sınır((dx * yx + dz * yz) / d, -1, 1)), boş = this.boşluk(p.t, q.x, q.z); let s;
      if (ça) { if (q.x * Y < 34) continue; const o = this.ortaYer(p, q); s = -Math.min(boş, 4) * .16 - (q.b == 'H' ? .35 : 0) - q.be * .5 + Math.abs(o.x * Y - (SX - 8.5)) * .07 + Math.abs(o.z) * .05 + aç * .8 + (q.x * Y > this.ofsÇizgi(p.t) + .3 && !this.duranTop() ? 1.5 : 0); }
      else { if (aç > 1.15) continue; if (q.b == 'K' && aç > .5) continue; s = aç * 2.6 + Math.abs(d - uy) * ağ + (hava ? 0 : Math.max(0, d - 25) * kı) - Math.min(boş, 6) * .05; if (ara) s -= (q.x * Y - p.x * Y) * .012 + (q.b == 'H' ? .25 : 0); if (q.x * Y > this.ofsÇizgi(p.t) + .3) s += ben ? .9 : .5; if (tür == 'pas') s += (1 - this.kulvar(p, q.x, q.z)) * (p.b == 'K' ? 1.7 : ben ? 1.3 : .35); else if (ara && ben) { const h = this.pasYeri(p, q, tür, false, gç); s -= sınır(h.pu ?? 0, -1, 1.2) * .75; } }
      if (s < m) { m = s; b = q; } }
    return b;
  }
  /* rakibin korneri ya da kalemize yakın serbest vuruşu: düdükten topu biri alana kadar. Bu sürede Topa kay yerine Uzaklaştır çıkar */
  korSav() { const s = this.sp, Y = this.yön[1], top = this.top; return this.faz == 'dur' || this.faz == 'kur' ? !!s && s.t == 1 && (s.tür == 'korner' || s.tür == 'serbest' && s.x * Y > 22) : this.faz == 'oyun' && this.kor > 0 && !top.s && top.x * Y > SX - 30; }
  duranTop() { return this.faz == 'kur' && this.sp && this.sp.tür != 'serbest'; }
  /* pas yolunun açıklığı 0-1 */
  kulvar(p, x, z) { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1; let m = 1; for (const q of this.o[1 - p.t]) { if (q.dışarı) continue; const t = sınır(((q.x - p.x) * dx + (q.z - p.z) * dz) / (d * d), 0, 1); if (t < (this.insan && !p.t ? .02 : .06)) continue; const u = uz(q.x, q.z, p.x + dx * t, p.z + dz * t); m = Math.min(m, sınır((u - .5) / (1.2 + t * d * .11), 0, 1)); } return m; }

  /* ---------- Vuruşlar ---------- */
  bırak(p, vx, vy, vz) { const top = this.top; top.s = null; top.son = p.t; top.sonP = p; Object.assign(top, { vx, vy, vz, fx: 0, gs: 0 }); if (top.y < R) top.y = R; const l = Math.hypot(vx, vz) || 1; this.fin = null; if (p.dr != 'h' && p.dr != 'f') { p.dr = this.sp && this.sp.tür == 'taç' && this.faz != 'oyun' ? 'o' : 'v'; p.dt = 0; p.vt ??= l > 15 ? 'ş' : 'p'; p.va ??= Math.cos(p.ad * TAU) > 0 ? 1 : -1; } if (p.dr != 'f') p.ha = Math.atan2(vz, vx); p.elde = 0; p.wf = null; p.cd = .45; this.yolT = 0; this.alıcı = this.kros = null; this.vurT = this.t; this.vurP = p; }
  hata(p) { const b = this.boşluk(p.t, p.x, p.z), k = p.t && this.insan ? this.Z.isabet : this.insan ? 1 / this.Z.yardım : 1; return (.35 + (1 - p.be) * .9) * (b < 1.8 ? 1.55 : 1) * k; }
  /* yerden pasın çıkış hızı ve d metreyi alma süresi */
  pasHızı(d, sert, ben) { const v = Math.min(sert ? 31 : 25, Math.sqrt((ben ? 42 : 30) + 2 * this.YV * 1.25 * d) * (sert ? 1.42 : 1.06)); return [v, 2 * d / (v + Math.sqrt(Math.max(9, v * v - 2 * this.YV * 1.25 * d)))]; }
  /* ortanın buluşma yeri: hücumcunun koşarak yetişeceği, altı pas önünde bir nokta */
  ortaYer(p, q) { const Y = this.yön[p.t], T = .74 + uz(p.x, p.z, q.x, q.z) * .024, er = Math.max(1, (q.hız * .8) * (T - .35)), hx = Y * (SX - 7.6 - Math.min(2.2, Math.abs(q.z) * .12)), hz = sınır(q.z * .62, -7.5, 7.5), dx = hx - q.x, dz = hz - q.z, d = Math.hypot(dx, dz), k = d > er ? er / d : 1; return { x: q.x + dx * k, z: q.z + dz * k, T }; }
  /* kullanıcının ara pası koşan oyuncuyla aynı anda varsın: d metrelik ara pasın en kısa ve en uzun süresi (hv: havadan) */
  araSüre(d, hv) { return hv ? [.72 + d * .029, 1.1 + d * .036] : [this.pasHızı(d, false, true)[1], .15 + 2 * d / (3 + Math.sqrt(9 + 2 * this.YV * 1.3 * d))]; }
  /* yerden topun d metreyi T saniyede alması için çıkış hızı (sürtünme: YV + hız * .09) */
  yerHızı(d, T) { return .09 * (d + this.YV * T / .09) / (1 - Math.exp(-.09 * T)) - this.YV / .09; }
  /* pasın gideceği yer (hatasız); yerdeki yuvarlak da burayı gösterir. pu: ara pasın ne kadar emin olduğu */
  pasYeri(p, q, tür, sert, gç) {
    const Y = this.yön[p.t], hv = tür == 'orta' || tür == 'hara', d = uz(p.x, p.z, q.x, q.z), ben = this.insan && !p.t, ka = pasKat(gç), T = (hv ? .62 + d * .026 : this.pasHızı(d, sert, ben)[1]) / (hv ? 1 : ka); let x = q.x + q.vx * T * .85, z = q.z + q.vz * T * .85, pu, ayar = 0;
    if (tür == 'orta' && p.x * Y > 28 && q.x * Y > 33 && Math.abs(q.z) < 17) { const o = this.ortaYer(p, q); return { x: o.x, z: o.z, d, kros: 1 }; }
    if ((tür == 'ara' || tür == 'hara') && ben && !sert) { /* kullanıcının ara pası: koşu yolunun önünde ve iki yanında noktalar denenir. Top oraya koşan oyuncuyla aynı anda varacak hızda gider; savunma ya da kaleci önce yetişiyorsa daha yakına, ayağa atılır */
      pu = -9; const uy = gç == null ? 0 : karış(2, 15, gç), iç = Math.sign(q.z) * (Math.abs(q.z) > 14 ? .16 : .04), qx = q.x + q.vx * .2, qz = q.z + q.vz * .2, kl = this.o[1 - p.t][0], R_ = this.o[1 - p.t].filter(r => !r.dışarı && r.b != 'K'); for (let il = hv ? 2 : 1; il <= 17; il += 2) for (let yn = -2; yn < 3; yn++) {
        const hx = Y * Math.min(q.x * Y + il, SX - 8), hz = sınır(q.z + q.vz * .35 - iç * il + yn * (1 + il * .16), -SZ + 2, SZ - 2), pd = uz(p.x, p.z, hx, hz), tq = .12 + Math.max(0, uz(qx, qz, hx, hz) - .6) / (q.hız * .95), tb = sınır(tq, ...this.araSüre(pd, hv)); let td = 9; for (const r of R_) td = Math.min(td, .2 + Math.max(0, uz(r.x + r.vx * .2, r.z + r.vz * .2, hx, hz) - 1) / r.hız); if (!kl.dışarı && this.cezaİçi(kl.t, hx, hz)) td = Math.min(td, .15 + Math.max(0, uz(kl.x, kl.z, hx, hz) - 1.2) / 7);
        const e = sınır(td - Math.max(tb, tq) - (hv ? .3 : 0), -1.2, .8) - Math.max(0, tq - tb) * .6 - Math.max(0, tb - tq) * .25 - (hv ? 0 : (1 - this.kulvar(p, hx, hz)) * .9) + (gç == null ? il * (hv ? .015 : .03) : -Math.abs(il - uy) * .035) - Math.abs(yn) * .03; if (e > pu) { pu = e; x = hx; z = hz; ayar = tb; } } if (gç != null) ayar /= Math.sqrt(ka); }
    else if (tür == 'ara' || tür == 'hara') { /* koşu yoluna farklı uzunluklar denenir: top arkadaşla buluşsun, savunmadan ve kaleciden önce olsun */
      pu = -9; const iç = Math.sign(q.z) * (Math.abs(q.z) > 14 ? .16 : .04), kl = this.o[1 - p.t][0]; for (let il = 3; il <= (hv ? 17 : 19); il += 2) { const hx = Y * Math.min(q.x * Y + il, SX - 6), hz = sınır(q.z + q.vz * .35 - iç * il, -SZ + 1.5, SZ - 1.5), pd = uz(p.x, p.z, hx, hz), tq = .12 + Math.max(0, uz(q.x + q.vx * .2, q.z + q.vz * .2, hx, hz) - .6) / (q.hız * .95), tb = hv ? .62 + pd * .026 : this.pasHızı(pd, sert, ben)[1]; let td = 9; for (const r of this.o[1 - p.t]) { if (r.dışarı || r.b == 'K') continue; td = Math.min(td, .3 + Math.max(0, uz(r.x + r.vx * .2, r.z + r.vz * .2, hx, hz) - .7) / r.hız); } if (!kl.dışarı && this.cezaİçi(kl.t, hx, hz)) td = Math.min(td, .35 + Math.max(0, uz(kl.x, kl.z, hx, hz) - 1) / 6); const e = sınır(td - Math.max(tb, tq), -1, 1) * .9 - Math.max(0, tq - tb) * .5 - Math.max(0, tb - tq) * .3 - (hv ? 0 : (1 - this.kulvar(p, hx, hz)) * .8) + il * .022; if (e > pu) { pu = e; x = hx; z = hz; } } }
    return { x: sınır(x, -SX + 1.5, SX - 1.5), z: sınır(z, -SZ + 1.2, SZ - 1.2), d, pu, T: ayar };
  }
  pasVer(p, q, tür, sert = false, gç) {
    if (!q) return this.boşaVur(p, p.yx, p.yz, 18, false); const Y = this.yön[p.t], hv = tür == 'orta' || tür == 'hara', ben = this.insan && !p.t, b = this.pasYeri(p, q, tür, sert, gç), er = this.hata(p) * (ben ? this.Z.pas : 1) * (sert ? 1.25 : gç > .7 ? .75 + gç * .4 : 1) * (b.kros ? .55 : 1); let T, x = b.x + this.n() * er * b.d * .045, z = b.z + this.n() * er * b.d * .045;
    const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1, kal = ben && !sert && !hv && d > 12 && !p.elde && this.kulvar(p, x, z) < (d > 24 ? .55 : .3); /* yolu kapalıysa top rakibin üstünden kaldırılır */ this.ist.pas[p.t]++; this.ofsBak(p); let kr = null;
    if (b.kros) { /* orta: top buluşma yerine kafa yüksekliğinde iner */ T = Math.max(.7, .74 + b.d * .024); const top = this.top; this.bırak(p, (x - top.x) / T, (KAFA - top.y) / T + G * T / 2, (z - top.z) / T); kr = { t: p.t, T, t0: this.t, x, z }; }
    else if (hv || kal) { T = b.T ? sınır(b.T, ...this.araSüre(d, true)) : .62 + d * .026; this.bırak(p, dx / T, G * T / 2, dz / T); if (b.T) this.top.gs = 1; } else { const v = b.T ? Math.min(gç > .5 ? 30 : 25, this.yerHızı(d, b.T)) : Math.min(32, this.pasHızı(d, sert, ben)[0] * (sert ? 1 : pasKat(gç))); this.bırak(p, dx / d * v, !ben && tür == 'ara' && this.kulvar(p, x, z) < .25 ? 3.2 : 0, dz / d * v); }
    this.kros = kr; this.alıcı = q; this.alT = this.t; q.hx = x; q.hz = z; this.pasA = { p, q, t: p.t, hv: hv || kal }; if (ben && this.faz == 'oyun' && !b.kros && (p.b != 'D' || Math.abs(p.v) > .5)) p.vk = this.t + 2.6; /* verkaç */ if (ben) for (const r of this.o[1]) r.oku = this.r() < this.Z.oku ? 0 : this.t + (hv || kal ? T * .75 : Math.min(1.5, d / 13)); /* pası okuyamayan rakip geç davranır */ if (ben) this.hedef = { x: b.x, z: b.z, ara: tür == 'ara' || tür == 'hara', t: this.t };
  }
  boşaVur(p, yx, yz, d, hv, T = .62 + d * .026) { this.ofsBak(p); const er = this.hata(p) * .06, a = Math.atan2(yz, yx) + this.n() * er; if (hv) this.bırak(p, Math.cos(a) * d / T, G * T / 2, Math.sin(a) * d / T); else { const v = Math.sqrt(20 + 2 * this.YV * d); this.bırak(p, Math.cos(a) * v, 0, Math.sin(a) * v); } this.pasA = null; }
  uzaklaştır(p, yx, yz) { const Y = this.yön[p.t], d = Math.max(14, Math.min(44 + this.r() * 10, 26 - p.x * Y)); /* orta çizgiye yakınken kısa: top kaleye kadar gidip auta çıkmasın */ if (yx == null) { /* yön verilmediyse ileri ve kendi kanadına, ama taca gitmeyecek kadar */ yz = sınır((Math.sign(p.z) || 1) * .36, (-SZ + 5 - p.z) / d, (SZ - 5 - p.z) / d); yz = sınır(yz, -.9, .9); yx = Y * Math.sqrt(1 - yz * yz); } this.boşaVur(p, yx, yz, d, true, 1.25 + d * .022); }
  /* tür: '' (güç çubuğuna göre), sert, plase (köşeye, yumuşak ve isabetli), aşırt (kalecinin üstünden) */
  şut(p, güç, yz, el, kafa = false, tür = '') {
    const Y = this.yön[p.t], gx = Y * SX, top = this.top, D = uz(top.x, top.z, gx, 0), ben = this.insan && !p.t; if (D > 46 && !kafa) return this.boşaVur(p, Y, -p.z / 60, 46, true);
    const kl = this.o[1 - p.t][0], kb = kl.z > top.z * .12 ? -1 : 1; let tz; if (el && Math.abs(yz) > .25) tz = Math.sign(yz) * karış(1.2, 2.88, sınır((Math.abs(yz) - .25) / .55, 0, 1)); else tz = kb * (2.1 + this.r() * .9);
    let er = this.hata(p), hz = ben ? 18.5 + 17 * güç : 17.5 + 13 * güç, h = .25 + (ben ? 2.15 : 2.45) * Math.pow(güç, ben ? 1.9 : 1.7), eğ = .8 + this.r() * 2.6;
    if (kafa) { hz = 14 + 6 * güç; h = .35 + this.r() * 1.35; er = (2.3 + (1 - p.be) * 2.2) * (p.t && this.insan ? this.Z.isabet : this.insan ? 1 / this.Z.yardım : 1); if (!el) tz = kb * (1.5 + this.r() * 1.5); }
    else if (tür == 'röveşata') { hz = 20 + 6 * güç; h = .3 + this.r() * 1.5; er = (1.5 + (1 - p.be) * 1.7) / this.Z.yardım; eğ = 0; } else if (tür == 'uçan') { hz = 15 + 5 * güç; h = .2 + this.r() * 1.3; er = (1.9 + (1 - p.be) * 2) / this.Z.yardım; eğ = 0; if (!el) tz = kb * (.2 + this.r() * 2.6); }
    else if (tür == 'topuk') { hz = 14 + 5 * güç; h = .1 + this.r() * .3; er = er * .7 + .8 / this.Z.yardım; eğ = 0; } else if (tür == 'vole') { hz = 23 + 8 * güç; h = .3 + 2 * güç * this.r(); er = er * 1.2 + (2.8 - sınır((D - 10) / 12, 0, 1) * 1.8) * 1.32 / this.Z.yardım; eğ *= .5; if (!el) tz = kb * (.2 + this.r() * 2.7); }
    else if (tür == 'sert') { hz = 34 + 5 * güç; h = .4 + 1.5 * güç; er = er * 1.7 + .35; } else if (tür == 'plase') { hz = 22 + 5 * güç; h = .25 + 1.2 * güç; er *= .5; eğ = 3 + this.r() * 2; tz = (Math.sign(tz) || kb) * 3.22; }
    else if (ben) er += .4 + .7 * güç * güç; else if (this.insan && !kafa) { /* rakip uzaktan ve baskı altında ıskalar */ er += (.18 + Math.max(0, D - 11) * .11 + (this.boşluk(p.t, p.x, p.z) < 1.8 ? .4 : 0)) * (.55 + .35 * this.Z.isabet); hz += 1.5; if (!el) tz = kb * (2.4 + this.r() * .8); }
    /* zor vuruş bazen ayağa tam oturmaz */ if (FİN[tür] && this.r() < sınır(.5 * Math.pow(1.32 / this.Z.yardım, 1.5) - p.be * .25, .08, .6)) { er = er * 1.8 + .6; hz *= .68; }
    const q = .22 + D * .037; tz += this.n() * er * q * 1.5; let ty = Math.max(R, h + this.n() * er * q * .7), T = Math.hypot(gx - top.x, tz - top.z) / hz;
    if (tür == 'aşırt' && !kafa) { /* top kalecinin üstünden 3,1 m yüksekte geçip çizgide 1,2 metreye iner */ const kd = sınır(Math.abs(kl.x - top.x) / Math.max(1, Math.abs(gx - top.x)), .35, .9); ty = 1.2 + this.n() * (er * .5 + Math.max(0, D - 15) * .11) + Math.max(0, güç - .7) * 2.5; tz = (el ? Math.sign(yz) || kb : kb) * (.6 + this.r() * 1.3) + this.n() * er * q * (1 + Math.max(0, D - 15) * .12); ty = Math.max(R, ty); T = sınır(Math.sqrt(Math.max(.5, 2 * (3.12 - karış(top.y, ty, kd)) / (G * kd * (1 - kd)))), .8, 1.75); eğ = 0; }
    const x = gx - top.x, vy = (ty - top.y + .5 * G * T * T) / T, fx = kafa || D < 9 || !eğ ? 0 : (Math.sign(tz - top.z * .3) || 1) * eğ * (güç < .8 || tür == 'plase' ? 1 : .4) * (tür == 'sert' ? .3 : 1); hz = Math.hypot(x, tz - top.z) / T; this.ist.şut[p.t]++; if (Math.abs(tz) < KG && ty < KH) this.ist.isabet[p.t]++;
    this.bırak(p, x / T, vy, (tz - top.z) / T - .5 * fx * T); top.fx = fx; this.pasA = null; this.ofs = null; this.şutB = { t: p.t, p, tz, ty, T, t0: this.t, hz, k: null, tür, kafa, D, kD: uz(kl.x, kl.z, p.x, p.z), iyi: ben && !kafa && tür != 'aşırt' ? this.uzakŞans(p, D, hz, tz, FİN[tür]) : 0, öz: !!FİN[tür] }; this.sonŞ = { p, t: this.t, tür: kafa ? 'kafa' : tür, D }; this.bildir('şut', { t: p.t, no: p.no, kafa, tür, hz });
  }
  /* kullanıcının uzaktan şutunda kalecinin geç kalma olasılığı: zorluk, vuranın gücü, topun hızı ve köşeye yakınlığı belirler */
  uzakŞans(p, D, hz, tz, öz) { if (öz && D < 20) return sınır((öz.i % 2 ? .15 : .4) * Math.pow(this.Z.yardım / 1.32, 1.6), 0, .8); if (D < 13) return 0; const k = this.o[1 - p.t][0]; return sınır(UZAK * Math.pow(this.Z.yardım / 1.32, 1.6) * (1 + (p.be - k.be) * .7) * sınır((hz - 19) / 9, .25, 1) * sınır((Math.abs(tz) - .6) / 1.8, .25, 1) * sınır(1.15 - Math.max(0, D - 17) * .045, .15, 1), 0, .85); }
  /* ofsaytta olanlar pas anında bulunur. ofsK: çizgiye çok yakın ama ofsayt olmayanlar; hakem bazen onlara da bayrak kaldırır */
  ofsBak(p) { const Y = this.yön[p.t], ç = this.ofsÇizgi(p.t); this.ofs = this.ofsK = null; if (this.sp && this.faz != 'oyun' && this.sp.tür != 'serbest') return; const S = [], K = []; for (const q of this.o[p.t]) { if (q == p || q.dışarı) continue; const f = q.x * Y - ç; if (f > .35) S.push(q); else if (f > -1.6 && q.x * Y > top_x(this, Y) + 1) K.push(q); if (f > -1.6) q.ofsF = f; } if (S.length) this.ofs = new Set(S); if (K.length) this.ofsK = new Set(K); }

  /* ---------- Hakem ve VAR ----------
     Hakem arada yanılır. VAR olan ligde (1. Lig ve üstü) ekrana gidip kararı düzeltir; 2. Lig'de VAR yok, yanlış karar kalır.
     varS: {konu, ilk, son, değişti, f}  f: inceleme bitince uygulanacak karar */
  varBaşla() { const V = this.varS; this.faz = 'var'; this.varT = V.değişti ? 6.4 : 4.6; this.varD = 0; this.top.s = null; for (const p of this.hep) { p.dr = 'n'; p.dt = 0; p.dal = p.wf = p.ha = p.bz = null; p.elde = 0; p.sev = p.üz = 0; } this.top.vx = this.top.vz = 0; this.bildir('var', { konu: V.konu, ilk: V.ilk, t: V.t }); }
  varAdım(dt) { this.varT -= dt; this.serbestDolaş(dt); const V = this.varS; if (!this.varD && this.varT < 2.3) { this.varD = 1; this.bildir('varSonuç', { konu: V.konu, son: V.son, değişti: V.değişti, t: V.t }); } if (this.varT > 0) return; this.varS = null; V.f(); }
  /* karar yanlışsa: VAR varsa incelemeye alınır, yoksa yalnız haber verilir */
  yanlış(konu, ilk, son, t, f) { this.ist.hata = (this.ist.hata || 0) + 1; if (this.vr) this.varS = { konu, ilk, son, t, değişti: true, f }; else this.bildir('hakemHatası', { konu, ilk, son, t }); }

  /* ---------- Topa sahip olma ---------- */
  sür(dt) {
    const p = this.top.s, top = this.top, v = Math.hypot(p.vx, p.vz); if (p.elde) return this.elTop(p); if (p.dr == 'z') return çalımTop(this, p, dt); if (this.fin && this.finAdım()) return;
    /* top ayakla birlikte gider: önce oyuncunun bu adımdaki yolu kadar taşınır, sonra ayağın önündeki yerine çekilir. Depar atarken her adımda biraz öne itilir, sert dönüşte ayağa çekilir */
    const ox = top.x, oz = top.z, gx = p.px == null ? 0 : p.x - p.px, gz = p.px == null ? 0 : p.z - p.pz, rx = top.x + gx - p.x, rz = top.z + gz - p.z, yeni = this.t - (p.sahT || 0) < .3, it = sınır((v - 3) * .07, 0, .32) * (p.dr == 'w' ? .2 : 1); let ön = .46 + .022 * v + it * (.5 - .5 * Math.cos(p.ad * TAU * 2)), a = Math.atan2(rz, rx), d = Math.hypot(rx, rz);
    const f = açıF(Math.atan2(p.yz, p.yx) + .14 - a), af = Math.abs(f), e = 1 - Math.exp(-dt * (yeni ? 11 : 18)); if (af > .7) ön = karış(ön, .36, sınır((af - .7) / 1.1, 0, 1)); if (p.dr == 'f') ön = FİN.topuk.z; a += sınır(f * (1 - Math.exp(-dt * 20)), -dt * 14, dt * 14); d += (ön - d) * e;
    top.x = p.x + Math.cos(a) * d; top.z = p.z + Math.sin(a) * d; top.y = Math.max(R, top.y - dt * 3.4); top.vx = (top.x - ox) / dt; top.vz = (top.z - oz) / dt; top.vy = 0; top.son = p.t; top.sonP = p;
  }
  /* kalecinin elindeki topun yaklaşık yeri (çizimde tam avucun içine konur) */
  elTop(p) {
    const top = this.top; let yan = 0, ön = .36, y = 1.12; if ((p.dr == 'a' || p.dr == 'g') && p.dal) { const D = p.dal, e = p.dr == 'g' ? 1 : sınır((p.dt - D.T) / .45, 0, 1), k = p.dr == 'g' ? sınır(p.dt / .7, 0, 1) : 0; yan = karış(karış(ELU, .5, e), 0, k); ön = .3; y = karış(karış(D.y, .26, e), 1.1, k); top.x = p.x + p.yx * ön; top.z = p.z + D.s * yan + p.yz * ön; }
    else { if (p.dr == 'b') { const e = sınır((p.dt / BLOK[p.bl] - DEĞ) / .3, 0, 1); y = karış(p.bl == 'A' ? .18 : p.bl == 'Y' ? 2.1 : 1.15, 1.08, e); ön = karış(.5, .34, e); } else if (p.dr == 'w' && p.vt == 'ş') { y = karış(1.1, .4, sınır(p.dt / p.ws, 0, 1)); ön = .5; } top.x = p.x + p.yx * ön; top.z = p.z + p.yz * ön; }
    top.y = y; top.vx = top.vy = top.vz = 0; top.son = p.t; top.sonP = p;
  }
  sahipOl(p) {
    const top = this.top, önce = top.son; top.s = p; top.fx = 0; this.fin = null; this.sahipD = this.sahTk == p.t ? Math.max(1, this.sahipD || 0) : 2; this.sahTk = p.t; if (this.pasA && this.pasA.t == p.t && p != this.pasA.p) { this.ist.tamam[p.t]++; p.asist = { p: this.pasA.p, t: this.t }; } else if (this.pasA && this.pasA.t != p.t) p.asist = null; if (önce != p.t) p.asist = null;
    this.alıcı = this.kros = null; this.pasA = null; this.şutB = null; p.kr = .25 + this.r() * .3; p.sahT = this.t; p.of = null; p.elde = 0; p.vt = p.va = null; p.kon = önce != p.t || top.y > .5 || uz(top.vx, top.vz, p.vx, p.vz) > 5 ? (top.y > .55 ? 2 : 1) : 0;
    if (this.ofs || this.ofsK) { const o = this.ofs?.has(p), k = !o && this.ofsK?.has(p); this.ofs = this.ofsK = null; if (önce == p.t && !this.alış) {
      /* çok yakın ofsaytı hakem bazen görmez; ofsayt olmayana bazen bayrak kalkar */
      if (o && !(p.ofsF < 1.3 && this.r() < HATA.görmez * this.hy)) return this.ofsaytVer(p, true); if (o) p.kaçak = this.t; else if (k && this.r() < HATA.bayrak * this.hy) return this.ofsaytVer(p, false); } }
    if (this.elleTutar(p, önce)) { p.elde = 1; p.tut = 0; p.kon = 0; top.vx = top.vy = top.vz = 0; if (p.dr != 'a' && p.dr != 'b') { p.dr = 'b'; p.bl = top.y < .6 ? 'A' : top.y < 1.75 ? 'O' : 'Y'; p.dt = BLOK[p.bl] * .26; } }
    if (this.insan && p.t == 0) { this.aktif = p; if (this.çKuy && ilkDokunuş(this, p)) return; if (this.kuyruk && p.b != 'K') { const k = this.kuyruk; this.kuyruk = null; this.vur(p, k, k.x, k.z); } }
  }
  ofsaytVer(p, doğru) { const t = p.t, x = p.x, z = p.z; this.top.s = null; this.ist.ofsayt[t]++; this.bildir('ofsayt', { t, no: p.no, k: p.k, fark: p.ofsF }); this.dur('serbest', 1 - t, x, z, 2.2); if (!doğru) this.yanlış('ofsayt', 'Ofsayt', 'Ofsayt değil', t, () => { this.ist.ofsayt[t]--; this.sp = { tür: 'serbest', t, x, z, sn: 0 }; this.yerleş(); }); }
  /* kaleci ceza sahasında, topu kendi arkadaşı bilerek ayağıyla atmadıysa eline alır */
  elleTutar(p, önce = this.top.son) { return p.b == 'K' && this.cezaİçi(p.t, p.x, p.z) && !(önce == p.t && this.vurP && this.vurP.t == p.t && !this.elle); }
  cezaİçi(t, x, z) { return x * -this.yön[t] > SX - 16.5 && Math.abs(z) < 20.16; }
  topAl() {
    if (this.fin ? this.finAdım() : this.insan && this.kuyruk?.t == 'şut' && !this.alış && this.finBak(this.kuyruk)) return this.kaleciBak();
    const top = this.top, hv = Math.hypot(top.vx, top.vz), ku = this.insan && top.son == 0 && this.pasA?.t == 0 ? this.Z.araya : 0; /* kullanıcının pasında araya girmek biraz daha zor */ let b = null, m = 9; const K_ = this.kros; if (K_ && this.t - K_.t0 > K_.T + .35) this.kros = null; else if (K_ && this.havaTopu(K_)) return;
    for (const p of this.hep) { if (p.dışarı || this.alış && this.alış < 3 && p.t && p.b != 'K' || p.cd > 0 || p.dr == 'd' || p.dr == 'f' || p.dr == 'a' || p.dr == 'g' || p.b == 'K' && this.şutB && this.şutB.t != p.t || this.kros && p.b != 'K' && top.y > 1 || this.şutB && p.b != 'K' && (this.şutB.t == p.t && hv > 7 || this.şutB.kafa && this.t - this.şutB.t0 < .25)) continue; const kl = p.b == 'K' && this.cezaİçi(p.t, p.x, p.z), al = p == this.alıcı; let d = uz(p.x + p.yx * .25, p.z + p.yz * .25, top.x, top.z); if (top.y > (kl ? 2.45 : top.gs && p.t != top.son ? 1.35 + .5 * this.Z.araya : 2.35)) continue; /* arkasına düşen topa geri koşarken yükselemez */
      if (al && !kl) { /* pası bekleyen oyuncu: top ayağına gelsin diye bekler ama yanından geçip gitmesine izin vermez */ d = Math.min(d, uz(p.x, p.z, top.x, top.z)); if (d > 1.55) continue; const ya = (p.x - top.x) * (top.vx - p.vx) + (p.z - top.z) * (top.vz - p.vz); if (d > .7 && ya > 0 && this.boşluk(p.t, top.x, top.z) > 1.3) continue; if (top.gs && top.y > 1.55 && this.boşluk(p.t, top.x, top.z) > .9) continue; /* havadan ara pas: kafayı uzatmaz, topun inmesini bekler */ d -= .9; }
      else if (d > (kl ? 1.05 : p.dr == 'k' ? 1.25 : p.t == top.son ? .95 : this.şutB ? .46 : hv > 9 ? (p.t && ku ? .28 + .24 * ku : .6) : .75)) continue; if (d < m) { m = d; b = p; } }
    this.kaleciBak(); if (!b || top.s || this.faz != 'oyun') return; const p = b, kl = p.b == 'K' && this.cezaİçi(p.t, p.x, p.z);
    /* hızlı topta araya giren rakip her zaman tutamaz: top ona çarpar, yön değiştirir. Hiçbir zaman içinden geçmez */
    if (!kl && p.t != top.son && hv > 11 && top.y < 1.5 && this.r() > (.5 - (hv - 11) * .025) * (p.t && ku ? .55 + .45 * ku : 1)) { const a = Math.atan2(top.vz, top.vx) + (this.r() < .5 ? -1 : 1) * (.45 + this.r() * 1.1), v = hv * (.3 + this.r() * .3); p.cd = .4; top.vx = Math.cos(a) * v; top.vz = Math.sin(a) * v; top.vy = .6 + this.r() * 1.8; top.fx = 0; top.son = p.t; top.sonP = p; this.alıcı = null; this.pasA = null; this.ofs = null; this.yolT = 0; this.şutB = null; return; }
    /* göğüs hizasındaki pası, yanında rakip yoksa göğsüyle indirir */
    if (!kl && top.y > 1.15 && !(p == this.alıcı && top.y < 1.8 && this.boşluk(p.t, p.x, p.z) > (top.gs ? .8 : 1.4) && uz(p.x, p.z, this.yön[p.t] * SX, 0) > 13)) return this.kafa(p);
    this.sahipOl(p);
  }
  /* ---------- Röveşata, vole, topuk, uçan kafa ----------
     Kullanıcı top havadayken Şut'a basmışsa oyuncu topun geleceği yere girer ve topa o yükseklikte vurur. Yukarı kaydırırsa röveşata, sağa kaydırırsa vole denenir; düz basışta vuruşu topun yüksekliği ve biraz da şans seçer.
     fin: {p, tür, F, t1: değme anı, x, z: oyuncunun o anda duracağı yer, ku} */
  /* t saniye sonra topun yeri; y verilirse top o yüksekliğe inene kadar */
  topNerede(t, y = null) { const a = this.top, b = {}; for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'fx', 'gs']) b[k] = a[k]; b.t = 0; while (y == null ? b.t < t - .012 : b.t < t && (b.vy > 0 || b.y > y)) { uçur(b, .02, this.çm); b.t += .02; } return b; }
  finKur(p, tür, b, ku, sahip = 0) {
    const F = FİN[tür], Y = this.yön[p.t], ha = Math.atan2(-b.z, Y * SX - b.x) + (F.i % 2 ? 0 : Math.PI), c = Math.cos(ha), s = Math.sin(ha), va = tür == 'vole' && b.vx * s - b.vz * c > 0 ? -1 : 1, x = b.x - (F.x * va * s + F.z * c), z = b.z - (-F.x * va * c + F.z * s), d = uz(p.x + p.vx * .1, p.z + p.vz * .1, x, z);
    if (!sahip && d > .25 + b.t * p.hız * .85) return false; p.fn = tür; p.va = va; p.fy = sınır(b.y - F.y, F.en, F.ez); this.fin = { p, tür, F, t1: this.t + b.t, x, z, ha, ku, sahip }; this.kuyruk = null; return true;
  }
  finBak(ku) {
    const K = this.kros, p = this.alıcı && !this.alıcı.t ? this.alıcı : this.aktif, Y = this.yön[0], KX = Y * SX; if (K && (K.t || K.f) || p.b == 'K' || p.dr != 'n' || p.dışarı || p.cd > 0 || p.x * Y < SX - 30 || this.ofs?.has(p)) return false;
    const son = b => { /* yakındaki rakiple çekişme, kafa topundaki gibi */ let w = 0; for (const q of this.o[1]) { if (q.dışarı || q.cd > 0 || q.dr == 'd') continue; const kl = q.b == 'K' && this.cezaİçi(1, q.x, q.z), d = uz(q.x + q.vx * b.t, q.z + q.vz * b.t, b.x, b.z); if (d < (kl ? 1.9 : 1.15)) w += (kl ? 1.1 : .4 + q.be * .45) * (1 - d * .22) * (2 - this.Z.yardım * .75); } const ben = (1.05 + p.be * .5) * this.Z.yardım; return this.r() < ben / (ben + w); };
    if (K) { const kal = K.T - (this.t - K.t0); if (kal > .66 || kal < .34 || uz(K.x, K.z, KX, 0) > 17) return false; K.f = 1; const r = this.r(), tür = ku.tür == 'aşırt' ? 'röveşata' : ku.tür == 'sert' ? 'vole' : ku.tür ? '' : r < .22 ? 'röveşata' : r < .44 ? 'vole' : r < .58 ? 'uçan' : ''; if (!tür) return false;
      const b = tür == 'röveşata' ? this.topNerede(kal) : this.topNerede(1.2, tür == 'vole' ? 1.02 : 1.32); if (b.t < FİN[tür].vur || !son(b) || !this.finKur(p, tür, b, ku)) return false; this.kros = null; this.alıcı = p; return true; }
    /* seken top, havadan pas: aynı topta karar bir kez verilir */
    const top = this.top; if (this.finR?.v != this.vurT || top.son != this.finR.s) this.finR = { v: this.vurT, s: top.son, r: this.r() }; const r = this.finR.r, D = uz(top.x, top.z, KX, 0), S = [];
    if (D < 18 && (ku.tür == 'aşırt' || !ku.tür && r < .25)) S.push(['röveşata', 1.62, 2.32]); if (D < 13 && !ku.tür && r > .8) S.push(['uçan', .95, 1.6]); if (ku.tür != 'plase' && ku.tür != 'aşırt') S.push(['vole', .5, 1.38]);
    for (const [tür, a, ü] of S) { const b = this.topNerede(FİN[tür].vur); if (b.y < a || b.y > ü || Math.hypot(b.vx, b.vz) > 25 || Math.abs(b.x) > SX - 1.5 || this.finR.y == tür) continue; if (!son(b)) { this.finR.y = tür; continue; } if (this.finKur(p, tür, b, ku)) { this.alıcı = p; return true; } }
    return false;
  }
  /* ayağındaki topla arkası kaleye dönükken yakından Şut: topuk */
  topukMu(p, e, D, yüz) { if (!this.insan || p.t || this.alış || p.b == 'K' || p.elde || D > 11 || yüz > -.25 || e.tür == 'sert' || e.tür == 'aşırt' || this.top.y > .5) return false; return this.finKur(p, 'topuk', { x: this.top.x, y: R, z: this.top.z, vx: 0, vz: 0, t: FİN.topuk.vur }, { ...e, x: 0, z: 0 }, 1); }
  /* true: top hâlâ bu vuruşu bekliyor, başkası dokunmaz */
  finAdım() {
    const q = this.fin, { p, F, ku } = q, kal = q.t1 - this.t; if (p.dışarı || p.dr != 'n' && p.dr != 'f' && p.dr != 'c' || q.sahip && this.top.s != p) { this.fin = null; return false; }
    if (p.dr != 'f' && kal <= F.vur) { p.dr = 'f'; p.dt = F.vur - kal; p.ha = q.ha; } if (kal > .008) return !q.sahip; this.fin = null;
    if (!q.sahip) { if (uz(p.x, p.z, q.x, q.z) > .85) { p.cd = .5; return false; } if (this.pasA && this.pasA.t == p.t && this.pasA.p != p) { p.asist = { p: this.pasA.p, t: this.t }; this.ist.tamam[p.t]++; } else if (this.top.son != p.t) p.asist = null; }
    this.şut(p, Math.max(.35, ku.güç ?? .55), ku.z || 0, Math.hypot(ku.x || 0, ku.z || 0) > .2, false, q.tür); return true;
  }
  /* ortaya yükselen top: buluşma anında yakındaki oyunculardan biri kazanır. true: bu adımda iş bitti */
  havaTopu(K) {
    const top = this.top, kal = K.T - (this.t - K.t0), q = this.alıcı; if (q && kal < .27 && q.dr == 'n' && uz(q.x, q.z, K.x, K.z) < 1.9) { q.dr = 'h'; q.dt = 0; } if (kal > .02) return false; this.kros = null; if (top.y < 1.15 || top.y > 2.75) return false;
    const L = []; let tp = 0; for (const p of this.hep) { if (p.dışarı || p.cd > 0 || p.dr == 'd' || p.dr == 'f' || p.dr == 'k') continue; const kl = p.b == 'K' && this.cezaİçi(p.t, p.x, p.z), d = uz(p.x, p.z, top.x, top.z); if (d > (p == q ? 2 : kl ? 1.9 : 1.15)) continue; const w = (kl ? 1.1 : p == q ? 1.05 + p.be * .5 : .4 + p.be * .45) * (1 - d * .22) * (this.insan ? (p.t ? (p.t == K.t ? 1 : 2 - this.Z.yardım * .75) : this.Z.yardım) : 1); L.push([p, w, kl]); tp += w; }
    /* rakibin ortasında Uzaklaştır'a basıldıysa önce kullanıcının oyuncusu çıkar: zorluk, iki oyuncunun gücü ve topa uzaklık belirler */
    const ak = this.aktif, ku = this.insan && K.t == 1 && this.kuyruk?.t == 'uzak' && !ak.dışarı && ak.b != 'K' && ak.cd <= 0 && ak.dr != 'd' && ak.dr != 'k' ? this.kuyruk : null; if (ku) { const d = uz(ak.x, ak.z, top.x, top.z), rk = Math.max(0, ...L.filter(e => e[0].t).map(e => e[0].be)); if (d < 1.9 && this.r() < sınır(.3 + .36 * this.Z.yardım + (ak.be - (rk || ak.be)) * .4 - Math.max(0, d - .7) * .22 - (ku.erken ? .12 : 0), .3, .95)) { this.kafa(ak); return true; } }
    if (!L.length) return false; let x = this.r() * tp, k = L[0]; for (const e of L) if ((x -= e[1]) < 0) { k = e; break; } const p = k[0]; if (k[2]) { if (p.t == K.t) return false; if (this.r() < .62) { this.sahipOl(p); return true; } this.çel(p); return true; } this.kafa(p); return true;
  }
  kafa(p) {
    const top = this.top, Y = this.yön[p.t], D = uz(p.x, p.z, Y * SX, 0), ku = this.insan && p.t == 0 ? this.kuyruk : null; if (p.dr != 'h') { p.dr = 'h'; p.dt = 0; } p.cd = .5; if (this.ofs && this.ofs.has(p) && top.son == p.t) return this.sahipOl(p); if (this.pasA && this.pasA.t == p.t) { p.asist = { p: this.pasA.p, t: this.t }; this.ist.tamam[p.t]++; } else p.asist = null;
    /* kaleye yakınsa kafa şutu; kullanıcı PAS'a bastıysa arkadaşına indirir */
    if (D < 15 && p.x * Y > SX - 14 && (!ku || ku.t == 'şut') && (ku || p.b != 'D' || this.r() < .85)) { this.kuyruk = null; return this.şut(p, ku ? Math.max(.4, ku.güç ?? .6) : .55, ku ? ku.z : 0, !!ku && Math.abs(ku.z) > .25, true); }
    /* kafayla uzaklaştırma: çubukla yön verilebilir. Topu kaybeden yanındaki rakip aynı anda bir daha vuramaz; kullanıcının ortalarında rakip savunma için bu kural yok, denge bozulmasın */
    const sav = !(this.insan && p.t), boşta = () => { this.pasA = null; if (sav) for (const q of this.o[1 - p.t]) if (q.b != 'K' && uz(q.x, q.z, p.x, p.z) < 2) q.cd = Math.max(q.cd, .45); };
    this.kuyruk = null; if (ku?.t == 'uzak' && p.x * Y < 0) { const l = Math.hypot(ku.x, ku.z), düz = l > .2 && ku.x * Y > -.3 * l, v = 14 + this.r() * 4; top.y = Math.max(top.y, 1.7); this.bırak(p, düz ? Math.max(ku.x / l * v * Y, 4) * Y : Y * v, 5.4, düz ? ku.z / l * v : Math.sign(p.z || 1) * (3 + this.r() * 4)); boşta(); return; } if (p.x * Y < -20) { top.y = Math.max(top.y, 1.6); this.bırak(p, Y * (9 + this.r() * 5), 4, Math.sign(p.z || 1) * (3 + this.r() * 4)); boşta(); return; }
    const q = this.pasHedef(p, Y, 0, 'pas') || this.enYakın(p.t, p.x, p.z, p); if (q) { const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || 1, v = Math.min(11, 5 + d * .4); this.bırak(p, dx / d * v, 1.5, dz / d * v); this.alıcı = q; this.alT = this.t; q.hx = q.x; q.hz = q.z; this.pasA = { p, q, t: p.t }; }
  }

  /* ---------- Kaleci ---------- */
  /* Kaleci şutu görür, tepki süresi kadar bekler, topun geçeceği yere yan adımla kayar, son anda gövdesiyle karşılar ya da uçar.
     Tutabileceği topu tutar; yalnız çok sert ya da parmak ucuna gelen topu yana ve dışarı çeler. */
  kaleciBak() {
    const s = this.şutB, top = this.top; if (!s) return this.kaleciHazır(); const k = this.o[1 - s.t][0], Y = this.yön[s.t], kx = k.x * Y, hv = Math.hypot(top.vx, top.vz); if (top.vx * Y <= 0 || hv < (s.tür == 'aşırt' ? 2 : 8) && !s.g) { this.şutB = null; return; }
    if (!s.k) { const be = sınır(k.be + (k.t && this.insan ? this.Z.kaleci : 0), .1, 1.1); s.k = { tp: .23 - be * .1 + this.r() * .11, v: 4.7 + be * 1.8, er: (1.5 + be * .6) * (k.t && this.insan && s.D > 14 ? .66 + this.r() * .4 : 1), be, hz: null };
      if (s.öz) s.k.tp += .07; /* beklemediği vuruş */
      /* kullanıcının iyi vurduğu uzak şutta kaleci bazen geç uçar: topu ancak son anda görür */ if (s.iyi > 0 && this.r() < s.iyi) { s.k.tp = Math.max(s.k.tp, s.T - .16 - this.r() * .1); s.k.hz = k.z - Math.sign(s.tz) * .5; } }
    const tk = (kx - .3 - top.x * Y) / (top.vx * Y || 1), dk = s.k;
    if (!dk.d && !s.g && this.t - s.t0 > dk.tp && tk > 0 && (k.dr == 'n' || k.dr == 'b' && !k.elde)) {
      const z = top.z + top.vz * tk + top.fx * .5 * tk * tk, y = Math.max(R, top.y + top.vy * tk - .5 * G * tk * tk), dz = z - k.z, yn = Math.abs(dz);
      if (Math.abs(z) > KG + 1 || y > KH + .6) { dk.hz = karış(k.z, z, .4); } /* dışarı giden topa uçmaz, gözüyle izler */
      else { dk.hz = z; const m = sınır(yn - ELU, 0, dk.er), T = Math.max(.27, (Math.min(yn, m + ELU) - .25) / dk.v);
        if (yn < .92) { const bl = y < .6 ? 'A' : y < 1.75 ? 'O' : 'Y', b0 = BLOK[bl] * DEĞ; if (tk <= b0) { dk.d = 1; k.dr = 'b'; k.bl = bl; k.dt = Math.max(0, b0 - tk) * .8; k.bz = z; } }
        else if (tk <= Math.max(T, .3)) { dk.d = 1; k.dr = 'a'; k.dt = 0; k.dal = { s: Math.sign(dz) || 1, m, y: sınır(y, .15, 2.45), z0: k.z, T, tu: 0 }; k.vx = k.vz = 0; } }
    }
    /* top kalecinin hizasından geçerken el yetişti mi */
    if (top.x * Y >= kx - .32 && !s.g) { s.g = 1; const D = k.dr == 'a' ? k.dal : null, e = D ? sınır(k.dt / D.T, 0, 1) : 0, uç = k.t && this.insan ? e * (1.62 - .62 * e) : e * (2 - e), elZ = D ? D.z0 + D.s * (D.m + ELU) * uç : k.z, elY = D ? karış(1, D.y, .9) : k.dr == 'b' ? top.y : 1, fz = Math.abs(top.z - elZ), fy = Math.abs(top.y - elY);
      if (fz < (D ? .68 : k.dr == 'b' ? .78 : .6) + (s.D < 17 && s.kD < 10 ? (s.tür == 'plase' ? .3 : .42) : 0) && fy < (D ? .7 : 1.2) && top.y < 2.62) {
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
    top.fx = 0; top.son = k.t; top.sonP = k; this.şutB = null; this.alıcı = this.kros = null; this.pasA = null; k.cd = .7; this.yolT = 0; if (k.dr == 'b') k.dt = Math.max(k.dt, BLOK[k.bl] * DEĞ);
  }

  /* ---------- Top fiziği ---------- */
  topFizik(dt) {
    const top = this.top, ox = top.x; uçur(top, dt, this.çm); if (top.ağ) { const Y = Math.sign(top.x), ar = SX + 1.9 - .75 * top.y / KH; if (Math.abs(top.x) > ar) { top.x = Y * ar; top.vx *= -.1; top.vz *= .35; } if (Math.abs(top.z) > KG - .15) { top.z = Math.sign(top.z) * (KG - .15); top.vz *= -.15; } if (top.y > KH - .15) { top.y = KH - .15; top.vy = -Math.abs(top.vy) * .2; } return; }
    /* direk ve üst direk */ if (Math.abs(ox) < SX && Math.abs(top.x) >= SX - R && Math.abs(top.x) < SX + 1.5) { const az = Math.abs(top.z); if (Math.abs(az - KG) < .15 && top.y < KH + .1 || Math.abs(top.y - KH) < .14 && az < KG) { top.x = Math.sign(top.x) * (SX - R - .02); top.vx *= -.45; if (Math.abs(az - KG) < .15) top.vz = Math.sign(top.z) * (az < KG ? -1 : 1) * (1 + Math.abs(top.vz) * .5); else top.vy = top.y > KH ? 3 : -3; this.şutB = null; if (this.faz == 'oyun') this.bildir('direk', { t: top.son }); } }
  }
  sınırBak() {
    if (this.faz != 'oyun') return; const top = this.top, ax = Math.abs(top.x), az = Math.abs(top.z); if (ax > SX + R) { const sg = Math.sign(top.x), hü = this.yön[0] == sg ? 0 : 1; if (az < KG && top.y < KH) { top.ağ = 1; return this.gol(hü); } this.şutB = null;
      if (top.son == hü) { this.bildir('aut', { t: 1 - hü }); this.dur('aut', 1 - hü, sg * (SX - 5.5), Math.sign(top.z || 1) * 5, .9); } else { this.ist.korner[hü]++; this.bildir('korner', { t: hü }); this.dur('korner', hü, sg * (SX - .35), Math.sign(top.z || 1) * (SZ - .35), 1.1); } }
    else if (az > SZ + R) { this.bildir('taç', { t: 1 - top.son }); this.dur('taç', 1 - top.son, sınır(top.x, -SX + 1, SX - 1), Math.sign(top.z) * SZ, .7); }
  }
  gol(t) {
    const top = this.top; let p = top.sonP, kk = false; if (!p || p.t != t) { if (p) kk = true; else p = this.o[t][9]; } this.skor[t]++; const as = !kk && p.asist && this.t - p.asist.t < 9 && p.asist.p.t == t ? p.asist.p : null; const e = { t, no: p.no, k: p.k, kk, özel: this.özS ? this.özel : undefined, asist: as ? as.no : null, asistK: as ? as.k : null, dk: this.dakika(), pen: false }; const zs = this.sonŞ; if (!kk && zs && zs.p == p && this.t - zs.t < 4) { e.nasıl = zs.tür; e.D = Math.round(zs.D); } this.goller.push(e); const ka = !kk && [p, as].find(q => q && q.kaçak && this.t - q.kaçak < 9); if (ka) { const gx = ka.x, gz = ka.z; this.yanlış('gol', 'Gol', 'Gol iptal, ofsayt', t, () => { this.skor[t]--; this.goller.splice(this.goller.indexOf(e), 1); this.ist.ofsayt[t]++; this.bildir('golİptal', { t }); this.sp = { tür: 'serbest', t: 1 - t, x: sınır(gx, -SX + 6, SX - 6), z: gz, sn: 0 }; this.yerleş(); }); } else if (this.vr && this.r() < .16 && !this.alış) this.varS = { konu: 'gol', ilk: 'Gol', son: 'Gol geçerli', t, değişti: false, f: () => this.santra(1 - t) }; for (const q of this.hep) q.kaçak = 0; this.golcü = kk ? this.enYakın(t, top.x, top.z) : p; this.golTk = t; this.golT = 5.2; this.golS = 0; this.svY = null; /* bizim golde 7-8 saniyelik sevinç, her golde başkası */ this.sv = t == 0 && !kk ? SEVİNÇ[this.sevinç ? this.sevinç() : this.r() * SEVİNÇ.length | 0] : null; if (this.sv) this.golT = (this.sv.son + .8) / SVH; this.faz = 'gol'; this.özS = this.şutB = this.alıcı = this.pasA = this.kuyruk = null; this.bildir('gol', e);
    for (const q of this.hep) if (q.t == t && q.dr != 'd' && q.dr != 'f') { q.dr = 'n'; }
  }
  /* gol sevinci. Golü atan önce tribüne koşar, sonra sevinc.js'deki hareketini yapar; arkadaşları arkasında toplanır, topluysa üçü yanına dizilip aynısını yapar */
  sevin(dt) {
    const S = this.sv, k = this.golcü, Y = this.yön[this.golTk], kx = Y * (SX - 5), kz = (Math.sign(k.z) || 1) * (SZ - 4), kd = uz(k.x, k.z, kx, kz); let t = (this.golS += dt * (S ? SVH : 1));
    if (S && t < S.koş.sn && kd < 1.8) { this.golT -= (S.koş.sn - t) / SVH; t = this.golS = S.koş.sn; } const n = S ? sevinçAn(S, t) : -1, P = n >= 0 ? S.P[n] : null, son = S && t > S.son;
    /* hareketin yönü: kayarak giden koştuğu yöne bakar, öteki sahaya döner; kamera hep önündedir */
    if (P && this.svY == null) { this.svY = P.v > 0 && P.g != 'çember' ? Math.atan2(k.vz, k.vx) : Math.atan2(-(Math.sign(k.z) || 1) * 5.5, -(Math.sign(k.x) || 1) * 6.5); this.svE = S.toplu ? this.o[this.golTk].filter(p => p != k && p.b != 'K' && !p.dışarı).sort((a, b) => uz(a.x, a.z, k.x, k.z) - uz(b.x, b.z, k.x, k.z)).slice(0, 3) : [];
      /* kamera burada öne geçer: golü atanla kameranın arasında kalan kenara çekilir, kesmede görünmez */
      const a = Math.cos(this.svY), b = Math.sin(this.svY); for (const p of this.hep) { if (p == k || p.dışarı || p.dr == 'd') continue; const x = p.x - k.x, z = p.z - k.z, ön = x * a + z * b; let y = -x * b + z * a; const e = this.svE.indexOf(p), at = (o, y) => { p.x = p.px = sınır(k.x + a * o - b * y, -SX - 3, SX + 3); p.z = p.pz = sınır(k.z + b * o + a * y, -SZ - 3, SZ + 3); }; if (e >= 0) { if (Math.hypot(x, z) > 2.6 || ön > .6) at(-.8, [1.9, -1.9, 3][e]); } else if (ön > -.8 && ön < 11 && Math.abs(y) < 4.6) { y = (y < 0 ? -1 : 1) * (4.4 + (p.i % 4) * .5); at(ön * .25 - 1, y); } } }
    const h = this.svY, fx = h == null ? 0 : Math.cos(h), fz = h == null ? 0 : Math.sin(h); let j = 0;
    for (const p of this.hep) {
      if (p.dışarı) continue; const d = uz(p.x, p.z, k.x, k.z);
      if (p == k) {
        if (!S) { this.git(p, kx, kz, kd > 2 ? 6.4 : 0); if (t > .3) p.sev = 1; }
        else { if (p.dr != 'd' && p.dr != 'f') { p.dr = 's'; p.dt = t; p.svn = S; } if (!P) this.git(p, kx, kz, S.koş.kol == 'yür' ? 2.1 : S.koş.kol == 'yumT' ? 5.4 : 6.6); else { p.ha = h; const v = P.v * (P.g == 'kay' || P.g == 'balık' ? Math.max(0, 1 - (t - P.b) / P.sn) : 1), yan = P.g == 'çember'; p.wx = (yan ? -fz : fx) * v; p.wz = (yan ? fx : fz) * v; if (v > 3) { p.vx = p.wx; p.vz = p.wz; } } }
      } else if (p.t == this.golTk && p.b != 'K') {
        const e = this.svE && P ? this.svE.indexOf(p) : -1;
        if (!S) { const a = p.i * .8; this.git(p, k.x + Math.cos(a) * 1.5, k.z + Math.sin(a) * 1.5, d > 2 ? 6 : 0); p.sev = d < 6 ? 1 : 0; }
        else if (e >= 0) { const y = [1.15, -1.15, 2.3][e], q = this.git(p, k.x - fz * y - fx * .15, k.z + fx * y - fz * .15, 6.4); p.sev = 0; if (q < .5 && p.dr != 'd') { p.dr = 's'; p.dt = t; p.svn = S; p.ha = h; } }
        else if (!P) { this.git(p, k.x - k.vx * .4, k.z - k.vz * .4, d > 3 ? 6 : 0); p.sev = d < 7 ? 1 : 0; }
        else { const a = h + Math.PI + ((j % 5) - 2) * (son ? .5 : .42), r = son ? 1.2 + (j / 5 | 0) * .8 : 3.1 + (j / 5 | 0) * 1.1 + (j % 2) * .5; j++; const q = uz(p.x, p.z, k.x + Math.cos(a) * r, k.z + Math.sin(a) * r), ön = (p.x - k.x) * fx + (p.z - k.z) * fz, yn = (p.z - k.z) * fx - (p.x - k.x) * fz; if (ön > .3 && Math.abs(yn) < 3.8) { /* önden geçmesin, kenardan dolansın */ const s_ = yn < 0 ? -1 : 1; this.git(p, k.x - fz * s_ * 5, k.z + fx * s_ * 5, 5.6); p.sev = 1; this.yürü(p, dt); continue; } this.git(p, k.x + Math.cos(a) * r, k.z + Math.sin(a) * r, q > .6 ? (son ? 4.5 : 5.4) : 0); p.sev = q < 5 ? 1 : 0; }
      } else if (S && p.t != this.golTk && d < 9 && p.b != 'K') { this.git(p, p.x + (p.x - k.x || 1) * 2, p.z + (p.z - k.z) * 2, 2.4); p.üz = 1; }
      else { this.git(p, p.x, p.z, 0); p.üz = p.t != this.golTk; }
      this.yürü(p, dt);
    }
    this.ayır(); if (this.golT <= dt) for (const p of this.hep) { p.sev = p.üz = 0; if (p.dr == 's') { p.dr = 'n'; p.ha = p.svn = null; } }
  }

  /* ---------- Hareket ---------- */
  git(p, x, z, v) { if (this.alış && p.t && p.b != 'K') v *= .55; const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < .25 || !v) { p.wx = p.wz = 0; return d; } const h = Math.min(v, d * 2.6); p.wx = dx / d * h; p.wz = dz / d * h; return d; }
  yürü(p, dt) {
    if (this.fin?.p == p && !this.fin.sahip) { /* özel vuruş: topun geleceği yere tam zamanında varır */ const q = this.fin, k = Math.max(q.t1 - this.t, .05); let vx = (q.x - p.x) / k, vz = (q.z - p.z) / k; const v = Math.hypot(vx, vz), e = Math.min(1, dt * 16); if (v > 8.6) { vx *= 8.6 / v; vz *= 8.6 / v; } p.vx += (vx - p.vx) * e; p.vz += (vz - p.vz) * e; }
    else if (p.dr == 'f') { const e = Math.exp(-dt * (p.fn == 'uçan' ? 2.4 : 6)); p.vx *= e; p.vz *= e; }
    else if (p.dr == 'k') { const k = Math.max(0, 1 - p.dt / (.75 + .2 * this.çm /* ıslak zeminde uzun kayar */)); p.vx = p.kx * 8.6 * k; p.vz = p.kz * 8.6 * k; } else if (p.dr == 'd') { p.vx *= Math.exp(-dt * 5); p.vz *= Math.exp(-dt * 5); }
    else if (p.dr == 'a') { const D = p.dal; if (D) { const e = sınır(p.dt / D.T, 0, 1), h = e * (2 - e) , ka = p.dt > D.T ? .32 * (1 - Math.exp(-(p.dt - D.T) * 5)) : 0; p.z = D.z0 + D.s * (D.m * h + ka); } p.vx = p.vz = 0; return; }
    else if (p.dr == 'g') { p.vx = p.vz = 0; return; }
    else if (p.dr == 'z') { if (this.top.s != p && !p.ç.bıraktı) çalımBitir(this, p); else çalımYürü(this, p, dt); }
    else if (p.dr == 'u') aldanYürü(p, dt);
    else if (p.dr == 'b') { const h = p.bz != null && !p.elde ? sınır((p.bz - p.z) * 10, -4.4, 4.4) : 0, e = Math.min(1, dt * 13); p.vz += (h - p.vz) * e; p.vx -= p.vx * Math.min(1, dt * (p.elde ? 5 : 3)); }
    else { const mv = p.hız * (1 - .04 * this.çm) * (.93 + .07 * p.en / 100) * (p.dr == 'v' ? .72 : p.dr == 'w' ? .85 : p.dr == 't' ? .5 : p.yd > this.t ? .6 : 1); let wx = p.wx, wz = p.wz; const l = Math.hypot(wx, wz); if (l > mv) { wx *= mv / l; wz *= mv / l; } const dx = wx - p.vx, dz = wz - p.vz, dl = Math.hypot(dx, dz), a = (Math.hypot(p.vx, p.vz) < 3 ? 17 : 12.5) * (1 - .12 * this.çm) * dt; if (this.çm > .2 && dl > 6.5 && p.dr == 'n' && this.kaydıMı(p, dt)) return; if (dl > a) { p.vx += dx / dl * a; p.vz += dz / dl * a; } else { p.vx = wx; p.vz = wz; } }
    p.x = sınır(p.x + p.vx * dt, -SX - 3, SX + 3); p.z = sınır(p.z + p.vz * dt, -SZ - 3, SZ + 3); const v = Math.hypot(p.vx, p.vz); p.ad = (p.ad + v * dt / ADIMU(v)) % 1; p.en = Math.max(30, p.en - (v > 6.2 ? .21 : v > 3 ? .055 : .012) * (p.t ? 1 : this.yorK || 1) * (1 + .15 * this.çm) * dt * 240 / this.devreSn * .5); if (this.çm) p.çmr = Math.min(1, p.çmr + dt * this.çm * (p.dr == 'k' || p.dr == 'd' ? .32 : (.25 + .09 * v) / this.devreSn));
    /* dönüş: vururken vuruş yönüne, topu beklerken ve rakibi karşılarken topa, koşarken koştuğu yöne */
    if (p.dr == 'z') return; let h, hz = 11; const top = this.top, st = top.s; if (p.ha != null && (p.dr == 'w' || p.dr == 'v' || p.dr == 't' || p.dr == 's' || p.dr == 'f')) { h = p.ha; hz = p.dr == 't' ? 5 : p.dr == 's' ? 9 : 15; } else if (p.dr == 'k' || p.elde && p.dr != 't') return; else { const tx = top.x - p.x, tz = top.z - p.z, td = Math.hypot(tx, tz); if (p != st && td > .3 && (v < 1 || p.b == 'K' && v < 4.7 && !p.elde || st && st.t != p.t && td < 8 && v < (p.bk ? 4.6 : 3.7) && this.faz == 'oyun')) h = Math.atan2(tz, tx); else if (v > .8) h = Math.atan2(p.vz, p.vx); else return; }
    const c = Math.atan2(p.yz, p.yx), f = açıF(h - c), dv = p.dv = (p.dv || 0) + (sınır(f * 13, -hz, hz) - (p.dv || 0)) * Math.min(1, dt * 22), y = c + (Math.abs(dv * dt) > Math.abs(f) ? f : dv * dt); p.yx = Math.cos(y); p.yz = Math.sin(y);
  }
  /* çamurda hızla koşarken birden dönen oyuncunun ayağı kayabilir: maçta birkaç kez olur, top ayağındaysa açıkta kalır */
  kaydıMı(p, dt) {
    if (p.b == 'K' || this.faz != 'oyun' || this.t - this.kymT < 6 || Math.hypot(p.vx, p.vz) < 5 || this.r() > dt * .3 * this.çm ** 2 * (p == this.aktif && this.insan ? .6 : 1)) return false;
    this.kymT = this.t; p.dr = 'd'; p.dt = 0; p.cd = 1.2; if (this.top.s == p) { this.top.s = null; this.top.vx = p.vx * .8; this.top.vz = p.vz * .8; this.top.son = p.t; this.top.sonP = p; } this.bildir('kaydı', { t: p.t, no: p.no, k: p.k }); return true;
  }
  ayır() { const H = this.hep; for (let i = 0; i < 22; i++) { const a = H[i]; if (a.dışarı || a.dr == 'a' || a.dr == 'g') continue; for (let j = i + 1; j < 22; j++) { const b = H[j]; if (b.dışarı || b.dr == 'a' || b.dr == 'g') continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz); if (d > .72 || d < 1e-4) continue; const k = (.72 - d) / d * .5; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; } } }

  /* ---------- Yapay zekâ ---------- */
  zekâ(dt, g) {
    const top = this.top, s = top.s, st = this.sahipT();
    for (const t of [0, 1]) {
      const Y = this.yön[t], ben = this.insan && t == 0, hk = st == t, O = this.o[t]; let bas = null, bas2 = null, koş = null, bas3 = null;
      const tutuyor = s && s.elde && s.t != t; if (tutuyor) { /* kaleci topu tutuyor: basılmaz, geri çekilinir */ }
      else if (s && s.t != t) { /* topa basan: kaleye göre önde olan en yakın */ const L = O.filter(p => !p.dışarı && p.b != 'K' && p.dr != 'd').map(p => [p, uz(p.x, p.z, s.x + s.vx * .35, s.z + s.vz * .35) + (p.x * Y > s.x * Y + .5 ? 3.5 : 0)]).sort((a, b) => a[1] - b[1]); bas = L[0]?.[0]; bas2 = L[1]?.[0]; if (ben) { if (bas == this.aktif) bas = bas2; /* top kullanıcının oyuncusuna yakınken arkadaşı araya girmez */ if (g.baskı) /* depar ve baskı: iki arkadaş da topa basar */ bas3 = L.map(e => e[0]).filter(q => q != this.aktif && q != bas)[0]; else if (bas && uz(bas.x, bas.z, s.x, s.z) < 2.2 && uz(this.aktif.x, this.aktif.z, s.x, s.z) < 4.5) bas = null; } }
      else if (!s) { let m = 1e9; for (const p of O) { if (p.dışarı || p.dr == 'd' || p.dr == 'k' || p.oku > this.t && p.b != 'K' && top.son != t) continue; if (p.b == 'K') { const v = this.varış(p, .15); if (this.cezaİçi(t, v[1], v[2]) && v[0] < 3 && !this.fin && !(this.kros && this.t - this.kros.t0 < this.kros.T) && !(this.şutB && this.şutB.t != t)) { const en = Math.min(...this.o[1 - t].filter(q => !q.dışarı).map(q => this.varış(q)[0])); if (v[0] < en - .02) { m = -1; koş = p; p.vr = v; } } continue; } const te = this.alıcı && this.alıcı.t != t && this.t - this.vurT < (t && this.insan ? this.Z.tepki : .3) ? .5 : .1, v = this.varış(p, te, p == this.alıcı && this.pasA?.hv ? 1.1 : 1.9); if (p == this.alıcı) v[0] -= .35; if (v[0] < m) { m = v[0]; koş = p; p.vr = v; } } if (this.alıcı && this.alıcı.t == t && !this.alıcı.vr) this.alıcı.vr = this.varış(this.alıcı); }
      for (const p of O) {
        if (p.dışarı || p.dr == 'k' || p.dr == 'd' || p.dr == 'f' || p.dr == 'a' || p.dr == 'g' || p.dr == 'b' || p.dr == 'z' || p.dr == 'u') continue; if (this.ant && (p == this.ant.r || p == this.ant.b || this.ant.b && top.s == this.ant.b && p == O[9] && !t)) { this.antrenör(p); continue; } const akt = ben && p == this.aktif && p.b != 'K';
        if (akt || ben && p == s) { this.sürücü(p, dt, g, koş == p || p == this.alıcı); if (p == s && p.b == 'K') this.kaleciTop(p, dt, true, g); continue; }
        if (p == s) { if (p.b == 'K') this.kaleciTop(p, dt, false); else this.topluZekâ(p, dt); continue; }
        if (this.kros && !s && p.b != 'K') { const K = this.kros; if (p == this.alıcı) { this.git(p, K.x, K.z, p.hız); continue; } if (p.t == K.t && p.x * Y > SX - 20) { this.git(p, Y * (SX - 7 - (p.i % 3) * 2.2), sınır(p.z * .75, -9, 9), 5); continue; } if (p.t != K.t && uz(p.x, p.z, K.x, K.z) < 5 && p == koş) { this.git(p, K.x, K.z, p.hız * .8); continue; } }
        if (p == koş || p == this.alıcı && !s) { const v = p.vr && p == koş ? p.vr : this.varış(p); this.git(p, v[1], v[2], p.hız); continue; }
        if (p.b == 'K' && this.şutB && this.şutB.t != t) { const dk = this.şutB.k; p.wx = this.şutB.tür == 'aşırt' && this.t - this.şutB.t0 > .4 && p.x * Y > -SX + .7 ? -Y * 2.8 : 0; p.wz = dk && dk.hz != null ? sınır((dk.hz - p.z) * 5, -2.9, 2.9) : 0; continue; }
        if (p.b == 'K') { const [x, z] = this.ev_(p, st); let hx = x, hz = z; if (s && s.t != t && this.cezaİçi(t, s.x, s.z)) { const d = uz(s.x, s.z, -Y * SX, 0); if (d < 15 && this.enYakınSav(t, s) > 2.2) { hx = karış(x, s.x, .55); hz = karış(z, s.z, .55); } } this.git(p, hx, hz, 5.4); if (s && s.t != t && uz(p.x, p.z, top.x, top.z) < 1.15 && p.cd <= 0) { p.cd = .8; if (this.r() < .5 + p.be * .2) { top.s = null; this.elle = 1; this.sahipOl(p); this.elle = 0; } } continue; }
        if (p == bas || p == bas3) { const d = uz(p.x, p.z, s.x, s.z), k = Math.min(1, d / 6) * .45; this.git(p, s.x + s.vx * k - Y * Math.min(.6, d * .2), s.z + s.vz * k, d > 4 ? p.hız * .97 : Math.max(3.6, Math.hypot(s.vx, s.vz) * .97)); if (d < 1.7) this.topKap(p, dt, .85); else if (d < 2.7 && p.dr == 'n' && p.cd <= 0 && !(p.yd > this.t) && !this.alış && !s.elde && Math.hypot(s.vx, s.vz) > 5.5 && this.r() < dt * (this.cezaİçi(p.t, s.x, s.z) ? .12 : .3)) this.kay(p); continue; }
        /* yer tut, adam paylaş */ let [x, z] = this.ev_(p, st), v = 0; if (!hk && p.b != 'H') { let b = null, m = 9; for (const q of this.o[1 - t]) { if (q.dışarı || q.b == 'K' || q == s) continue; const e = uz(q.x, q.z, x, z) - (q.x * -Y > 25 ? 2 : 0); if (e < m) { m = e; b = q; } } if (b) { const ya = sınır((-b.x * Y + 10) / 40, .25, .85), gx = b.x - Y * 1.7, gz = b.z - Math.sign(b.z) * .7; x = karış(x, gx, ya); z = karış(z, gz, ya); } if (p == bas2 && s) { x = karış(x, s.x - Y * 6, .5); z = karış(z, s.z * .8, .5); } }
        else if (hk && s && p.b == 'O') { const d = uz(p.x, p.z, s.x, s.z); if (d > 17) { x = karış(x, s.x, .25); z = karış(z, s.z, .25); } else if (d < 6) { x += Math.sign(p.x - s.x || 1) * 5; z += Math.sign(p.z - s.z || 1) * 4; } }
        /* boş alana kaçış */ if (hk && p.b == 'H') { p.kş -= dt; if (p.kş < 0) { p.kş = 2.5 + this.r() * 3; p.kz = (this.r() - .5) * 12; if (this.r() < .4) p.er = this.t + 1.7; } z = sınır(z + (p.kz || 0) * (p.m == 'SF' ? 1 : .5), -32, 32); if (this.boşluk(t, p.x, p.z) < 2 && s) x -= Y * 2; }
        if (ben && hk && s && s.b != 'K' && !this.alış) { const q = this.koşu(p, s, x, z); this.git(p, q[0], q[1], p.hız * q[2]); continue; }
        if (tutuyor && p.b != 'K') x = Y * Math.min(x * Y, p.b == 'H' ? 27 : p.b == 'O' ? 14 : 4);
        const d = uz(p.x, p.z, x, z); v = d > 13 || p.er > this.t && hk ? p.hız * .96 : d > 6 ? 5.4 : d > 2 ? 3.4 : 1.7; if (hk && p.b == 'H' && this.top.x * Y > 5) v = Math.max(v, 5); this.git(p, x, z, d < .7 ? 0 : v);
      }
      for (const p of O) p.vr = null;
    }
  }
  /* Top bizdeyken arkadaşların hareketi: [x, z, hız payı]. x, z: dizilişteki yeri.
     verkaç: pası veren ileri koşar · bindirme: bek, topun olduğu kanattan öne geçer · defans arkası: bir forvet önce topa gelir, sonra savunmanın arkasına hızlanır · ötekiler pas yolu açık, boş bir yere kayar */
  koşu(p, s, x, z) {
    const Y = this.yön[0], ç = Math.min(this.ofsÇizgi(0) - .35, 47), a = p.x * Y, ba = s.x * Y, bek = p.b == 'D' && Math.abs(p.v) > .5, U = uz(p.x, p.z, s.x, s.z), v = d => (d > 7 ? .9 : d > 2.5 ? .7 : d > .7 ? .4 : 0);
    if (p.vk > this.t) { if (a > ç - .5 || a > ba + 16) p.vk = 0; else return [Y * Math.min(a + 8, ç), sınır(p.z + (Math.abs(p.z - s.z) < 5 ? Math.sign(p.z - s.z || 1) * 3 : 0), -31, 31), 1]; }
    if (bek && ba > 0 && p.z * s.z > 0 && Math.abs(s.z) > 8 && U < 32) { const hx = Y * Math.min(ba + 8, ç, 45), hz = Math.sign(s.z) * 30; return [hx, hz, uz(p.x, p.z, hx, hz) > 5 ? .97 : .6]; }
    if (p.b == 'H' && ba > -14 && U < 45) {
      if (!(p.kt > this.t)) { p.kf = p.kf == 1 ? 2 : !p.kf && !(this.koşan > this.t) ? 1 : 0; p.kt = this.t + (p.kf == 1 ? .8 + this.r() * .5 : p.kf ? 1.6 : 1 + this.r() * 1.6); p.ky = (this.r() - .5) * 9; if (p.kf == 1) this.koşan = this.t + 2.2; }
      if (p.kf == 1) return [Y * (ç - 6.5), karış(z, s.z, .3), .8]; if (p.kf == 2) { if (a < ç - .3) return [Y * (ç + 5), sınır(z * .9 + p.ky, -30, 30), 1]; p.kf = 0; p.kt = this.t + 1.2; }
    }
    if (p.b == 'D' && !bek || U > 36) return [x, z, v(uz(p.x, p.z, x, z))];
    if (!(p.bt > this.t)) { /* çevresindeki yerlerden pas yolu en açık ve en boş olanı seçer */
      p.bt = this.t + .4 + this.r() * .3; p.bx_ = p.bz_ = 0; let m = -9; for (const [i, k] of BOŞA) { const hx = Math.min(x * Y + i, ç), hz = sınır(z + k, -31, 31), X = hx * Y, D = uz(X, hz, s.x, s.z); if (D < 6 || D > 32) continue; let e = this.kulvar(s, X, hz) * 1.5 + Math.min(this.boşluk(0, X, hz), 5) * .24 + sınır(hx - ba, -5, 12) * .045 - Math.hypot(i, k) * .035 - uz(X, hz, p.x, p.z) * .015; for (const q of this.o[0]) if (q != p && q != s && !q.dışarı && uz(q.x, q.z, X, hz) < 6) e -= .35; if (e > m) { m = e; p.bx_ = hx - x * Y; p.bz_ = hz - z; } } }
    const hx = Y * Math.min(x * Y + (p.bx_ || 0), ç), hz = sınır(z + (p.bz_ || 0), -31, 31); return [hx, hz, v(uz(p.x, p.z, hx, hz))];
  }
  /* rakip de önü kapalıyken çalım dener: zorluk arttıkça ve oyuncu iyiyse daha sık */
  çalımDene(p) {
    if (this.t < (this.rçT ??= 6 + this.r() * 10) || Math.hypot(p.vx, p.vz) < 2.6 || p.x * this.yön[1] < -22) return false; let r = null, m = 3.3; for (const q of this.o[0]) { if (q.dışarı || q.b == 'K') continue; const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz); if (d > 1.1 && d < m && (dx * p.yx + dz * p.yz) / d > .5) { m = d; r = q; } }
    if (!r) return false; this.rçT = this.t + (18 - 7 * this.Z.kap) * (.6 + this.r() * .8); if (this.r() > .35 + p.be * .7) return false;
    const L = RÇ.filter(k => ÇBUL[k].zor <= 1.6 + p.be * 3.6), a = Math.atan2(p.yz, p.yx), yer = s => this.boşluk(1, p.x + (p.yx * .6 + p.yz * s) * 4, p.z + (p.yz * .6 - p.yx * s) * 4); çalımBaşla(this, p, ÇBUL[L[this.r() * L.length | 0]], yer(1) > yer(-1) ? 1 : -1, a, 0, true); return true;
  }
  /* avantaj: düşürülen takım topu hemen alacaksa hakem oyunu kesmez; topu kaptırırlarsa faule döner */
  avantaj(p, s, x, z) {
    const t = s.t; if (x * this.yön[t] < -8) return false; this.yolÇiz(); const en = L => Math.min(9, ...L.filter(q => !q.dışarı && q != s && q != p && q.b != 'K').map(q => this.varış(q)[0])); if (en(this.o[t]) > en(this.o[p.t]) - .25) return false; p.cd = 1.3; this.av = { t, x, z, son: this.t + 1.8 }; this.bildir('avantaj', { t }); return true;
  }
  enYakınSav(t, s) { let m = 99; for (const p of this.o[t]) if (p.b != 'K' && !p.dışarı) m = Math.min(m, uz(p.x, p.z, s.x, s.z)); return m; }
  /* kullanıcının oyuncusu */
  sürücü(p, dt, g, oto) {
    const s = this.top.s, l = Math.min(1, Math.hypot(g.x || 0, g.z || 0)), mv = g.koş || p.hzK ? p.hız : Math.min(p.hız, 5.9); let to = null; p.bk = 0;
    /* yakından takip: rakiple kendi kalemiz arasında kalır, onunla beraber koşar, yaklaşınca topu almaya çalışır; çubuk yerini hafif kaydırır */
    if (g.takip && s && s.t != 0 && !s.elde && s.b != 'K') { const Y = this.yön[0], kx = -Y * SX - s.x, kz = -s.z * .8, kl = Math.hypot(kx, kz) || 1, d = uz(p.x, p.z, s.x, s.z), ar = d > 3 ? 1.5 : .9, hx = s.x + kx / kl * ar + (g.x || 0) * .7 - p.x, hz = s.z + kz / kl * ar + (g.z || 0) * .7 - p.z, e = Math.hypot(hx, hz), v = p.hız * (g.koş ? 1 : .95); let wx = s.vx * .92 + hx * 3, wz = s.vz * .92 + hz * 3; if (e > 5) { wx = hx / e * v; wz = hz / e * v; } const w = Math.hypot(wx, wz); if (w > v) { wx *= v / w; wz *= v / w; } p.wx = wx; p.wz = wz; p.bk = 1; if (d < 1.9) this.topKap(p, dt, .97); return; }
    /* rakip topla yakındaysa oyuncu topa kendisi gider, üstüne gelince kapmayı dener; her ikili mücadeleyi kazanamaz */
    if (s && s.t != 0 && !s.elde) { const d = uz(p.x, p.z, s.x, s.z), k = Math.min(1, d / 6) * .45, hx = s.x + s.vx * k - p.x, hz = s.z + s.vz * k - p.z, h = Math.hypot(hx, hz) || 1, uy = l > .15 ? (hx * g.x + hz * g.z) / h / l : 1; if (d < 1.9) this.topKap(p, dt, uy > -.2 ? .88 : .5);
      if (d < 5.5 && uy > .35) { const v = d > 2.5 ? (g.koş ? p.hız : l > .15 ? mv : p.hız * .9) : Math.max(l > .15 ? 4.8 : 4.2, Math.hypot(s.vx, s.vz) * 1.03); if (l < .15 && d > 3.2) { p.wx = p.wz = 0; } else this.git(p, p.x + hx, p.z + hz, v); return; } }
    to = 1;
    /* rakibin ortası havada: çubuk boştaysa ya da Uzaklaştır'a basıldıysa oyuncu topun ineceği yere kendisi koşar */
    const K = this.kros; if (K && K.t != p.t && !s) { const uk = this.kuyruk?.t == 'uzak', d = uz(p.x, p.z, K.x, K.z); if (d < 12 && (uk || l < .2)) { this.git(p, K.x, K.z, p.hız); if (uk && p.dr == 'n' && d < 1.9 && K.T - (this.t - K.t0) < .27) { p.dr = 'h'; p.dt = 0; } return; } }
    if (oto && !s && (l < .2 || p == this.alıcı)) { const v = this.varış(p, .05, p == this.alıcı && this.pasA?.hv ? 1.1 : 1.9); if (this.kros && p == this.alıcı) this.git(p, this.kros.x, this.kros.z, p.hız); else if (l > .2 && p == this.alıcı) { /* alıcı topa gider, çubuk hafif yön verir; top yaklaşınca karışmaz */ this.git(p, v[1], v[2], p.hız); if (uz(p.x, p.z, this.top.x, this.top.z) > 5) { p.wx += g.x * 1.1; p.wz += g.z * 1.1; } } else this.git(p, v[1], v[2], p.hız); return; }
    if (!s && oto && l >= .2) { const v = this.varış(p), dx = v[1] - p.x, dz = v[2] - p.z, d = Math.hypot(dx, dz) || 1; if ((dx * g.x + dz * g.z) / d / l > .5) { this.git(p, v[1], v[2], mv); return; } }
    const k = p == s ? (g.koş ? .93 : .96) : 1; if (l < .15) { if (p == s && p.çT > this.t) { p.wx = p.çx * mv * .85; p.wz = p.çz * mv * .85; } else p.wx = p.wz = 0; } else { p.wx = g.x / Math.max(l, 1e-6) * mv * k * Math.min(1, l * 1.25); p.wz = g.z / Math.max(l, 1e-6) * mv * k * Math.min(1, l * 1.25); }
  }
  /* ayakta top kapma */
  topKap(p, dt, k = 1) {
    if (this.alış && (p.t || this.alış != 4 || p != this.aktif)) return; const s = this.top.s, top = this.top; if (!s || s.t == p.t || p.cd > 0 || s.elde || this.t - (s.sahT || 0) < .25) return; if (uz(p.x, p.z, top.x, top.z) > 1.15 && uz(p.x, p.z, s.x, s.z) > 1) return;
    const öz = (s.yx * (p.x - s.x) + s.yz * (p.z - s.z)) / (uz(p.x, p.z, s.x, s.z) || 1), ko = Math.hypot(s.vx, s.vz) > 6.4 ? .08 : 0, za = p.t && this.insan ? this.Z.kap : this.insan ? this.Z.yardım : 1, ş = s.dr == 'z' && top.y > .4 ? 0 : sınır((.3 + (p.be - s.be) * .35 + öz * .14 + ko + (p.b == 'D' ? .05 : 0)) * k * za, .06, .85) * (s.dr == 'z' ? s.ç.h.kr : 1); p.cd = .55 + this.r() * .35; p.dr = 'c'; p.dt = 0; p.va = -(top.x - p.x) * p.yz + (top.z - p.z) * p.yx > 0 ? 1 : -1;
    if (this.r() < (this.alış ? .65 : ş)) { top.s = null; s.cd = .75; top.son = p.t; top.sonP = p; if (this.r() < .62) this.sahipOl(p); else { const a = this.r() * 6.28; top.vx = s.vx * .4 + Math.cos(a) * 3.5; top.vz = s.vz * .4 + Math.sin(a) * 3.5; this.alıcı = null; this.yolT = 0; } this.bildir('kapma', { t: p.t }); }
    else { p.vx *= .45; p.vz *= .45; if (öz < -.2 && this.r() < .13) this.faul(p, s, false); }
  }
  kay(p, g = {}) { if (p.dr != 'n' || p.b == 'K' || p.yd > this.t) return; const l = Math.hypot(g.x || 0, g.z || 0), top = this.top, s = top.s; let x = p.yx, z = p.yz; const h = s || top, d = uz(p.x, p.z, top.x + (h.vx || 0) * .25, top.z + (h.vz || 0) * .25); if (d < 5) { x = (top.x + (h.vx || 0) * .25 - p.x) / d; z = (top.z + (h.vz || 0) * .25 - p.z) / d; } else if (l > .2) { x = g.x / l; z = g.z / l; } p.kx = x; p.kz = z; p.kak = s && s.t != p.t ? (s.yx * (s.x - p.x) + s.yz * (s.z - p.z)) / (uz(s.x, s.z, p.x, p.z) || 1) : 0; /* nereden girdi: 1 arkadan, 0 yandan, -1 önden */ if (this.insan && !p.t) this.kayN = Math.min(4, Math.max(0, (this.kayN || 0) - (this.t - (this.kayT || 0)) / 14)) + 1, this.kayT = this.t; p.yx = x; p.yz = z; p.dr = 'k'; p.dt = 0; p.kv = 0; p.cd = 0; }
  kayBak() { for (const p of this.hep) { if (p.dr != 'k' || p.kv || p.dt > .55) continue; const top = this.top, s = top.s; if (!s || s.t == p.t || s.elde) continue; const ux = p.x + p.kx * .8, uzz = p.z + p.kz * .8, dt = uz(ux, uzz, top.x, top.z), da = uz(ux, uzz, s.x, s.z); if (s.dr == 'z' && (top.y > .3 || this.r() > s.ç.h.kr + .3)) { p.kv = 1; continue; } /* çalımla kaymanın üstünden geçti */ if (dt < .95 && (dt < da + .25 || this.r() < .5)) { p.kv = 1; if (this.r() > this.kayŞans(p, s)) { /* geç ya da kötü açıdan girdi: ya adama çarpar ya da rakip üstünden geçer */ p.yd = this.t + 1.9; if (this.r() < (p.kak > .6 ? .7 : p.kak > -.3 ? .32 : .16)) this.faul(p, s, true); continue; } top.s = null; s.cd = .9; top.son = p.t; top.sonP = p; top.vx = p.kx * 6 + this.n() * 2; top.vz = p.kz * 6 + this.n() * 2; this.alıcı = null; this.yolT = 0; this.bildir('kapma', { t: p.t }); if (p.kak > .6 && this.r() < .35) this.faul(p, s, true); else if (this.r() < .35) { s.dr = 'd'; s.dt = .25; } } else if (da < .75) { p.kv = 1; this.faul(p, s, true); } } }
  /* kayarak top alma olasılığı: önden ve vaktinde girilirse yüksek, yandan yarı yarıya, arkadan düşük. Kullanıcı art arda kayarsa rakip bekler, her seferinde düşer (kayN) */
  kayŞans(p, s) { const v = Math.hypot(s.vx, s.vz), za = !this.insan || this.alış ? 1 : p.t ? .72 + .25 * this.Z.kap : .6 + .3 * this.Z.yardım; return this.alış ? 1 : sınır((.52 + (p.be - s.be) * .4 - p.kak * .2 - Math.max(0, p.dt - .25) * .6 - Math.max(0, v - 5) * .04 + (p.b == 'D' ? .05 : 0)) * za - (p.t ? 0 : Math.max(0, (this.kayN || 1) - 1.3) * .15), .06, .85); }
  faul(p, s, kayma) {
    if (this.alış) return; /* alıştırmada faul ve kart yok */
    const x = s.x, z = s.z, C = this.cezaİçi(p.t, x, z), Y = -this.yön[p.t]; s.dr = 'd'; s.dt = 0; this.ist.faul[p.t]++; this.top.s = null; this.top.vx *= .3; this.top.vz *= .3;
    /* gole giden adamı arkadan düşürmek kırmızı, sert kayma ve arkadan müdahale sarı */ const u = this.r(), son = kayma && this.sonAdam(p, s); let ka = son && u < .6 ? 'kırmızı' : u < (kayma ? .42 : .16) ? (kayma && u < .025 ? 'kırmızı' : 'sarı') : null, ver = ka, pen = C, konu = null, son_ = '';
    const h = this.r(); if (ka == 'sarı' && h < HATA.kart * this.hy) { ver = 'kırmızı'; konu = 'kırmızı kart'; son_ = 'Sarı kart'; } else if (ka == 'kırmızı' && h < HATA.kart * 2 * this.hy) { ver = 'sarı'; konu = 'kırmızı kart'; son_ = 'Kırmızı kart'; } else if (!C && x * Y > SX - 20 && Math.abs(z) < 19 && h < HATA.pen * 1.6 * this.hy) { pen = true; konu = 'penaltı'; son_ = 'Penaltı değil, serbest vuruş'; } else if (C && h < HATA.pen * this.hy) { pen = false; konu = 'penaltı'; son_ = 'Penaltı'; }
    if (!ver && !konu && !pen && this.avantaj(p, s, sınır(x, -SX + 1, SX - 1), sınır(z, -SZ + 1, SZ - 1))) return;
    const kart = this.kartVer(p, ver), sx = sınır(x, -SX + 1, SX - 1), sz = sınır(z, -SZ + 1, SZ - 1), dış = !pen && C ? [Y * (SX - 17.2), z] : [sx, sz];
    this.bildir('faul', { t: p.t, no: p.no, k: p.k, kart, iki: !!kart && this.kart[this.kart.length - 1].iki, pen }); this.dur(pen ? 'penaltı' : 'serbest', 1 - p.t, ...dış, kart ? 3.3 : pen ? 2.4 : 1.5); if (kart) this.kartG = { p, tür: kart, sn: 0, iki: this.kart[this.kart.length - 1].iki, çık: kart == 'kırmızı' };
    if (konu) { const t = p.t; this.yanlış(konu, konu == 'penaltı' ? (pen ? 'Penaltı' : 'Serbest vuruş') : ver == 'kırmızı' ? 'Kırmızı kart' : 'Sarı kart', son_, t, () => { if (konu == 'penaltı') this.sp = { tür: C ? 'penaltı' : 'serbest', t: 1 - t, x: sx, z: sz, sn: 0 }; else { this.kartGeri(p); const y = this.kartVer(p, ka); this.bildir('kartDüzelt', { t, no: p.no, k: p.k, kart: y }); if (this.kartG) this.kartG.çık = y == 'kırmızı'; } this.yerleş(); }); }
  }
  /* pozisyonda kaleciden başka savunmacı kalmış mı */
  sonAdam(p, s) { const Y = this.yön[s.t], a = s.x * Y; return a > 8 && Math.abs(s.z) < 24 && !this.o[p.t].some(q => q != p && q.b != 'K' && !q.dışarı && q.x * Y > a + 1); }
  kartVer(p, tür) { if (!tür) return null; let ka = tür; if (tür == 'sarı') { p.sarı++; if (p.sarı > 1) ka = 'kırmızı'; } this.kart.push({ t: p.t, no: p.no, k: p.k, tür: ka, dk: this.dakika(), iki: tür == 'sarı' && ka == 'kırmızı' }); return ka; }
  kartGeri(p) { for (let i = this.kart.length - 1; i >= 0; i--) if (this.kart[i].t == p.t && this.kart[i].no == p.no) { if (this.kart[i].tür == 'sarı' || this.kart[i].iki) p.sarı = Math.max(0, p.sarı - 1); this.kart.splice(i, 1); break; } }
  çıkar(p, x, z) { if (this.o[p.t].filter(q => !q.dışarı).length > 7) { p.dışarı = true; if (this.aktif == p) this.aktif = this.enYakın(0, x, z); } }
  /* ben: bizim kaleci. Çubukla ceza sahasında yürür; tuşa basılmazsa kısa süre sonra kendisi verir */
  kaleciTop(p, dt, ben, g = {}) {
    p.wx = p.wz = 0; if (p.dr == 'w' || p.dr == 'v') return; if (p.dr != 't') { if (p.dr == 'n' && !p.elde) this.kaleciAyak(p, dt); return; } p.dt = 0; p.tut = (p.tut || 0) + dt; const Y = this.yön[p.t], l = Math.hypot(g.x || 0, g.z || 0); if (p.tut < .25) return;
    if (ben && l > .25) { const x = p.x * Y + SX, dx = g.x / l, dz = g.z / l; p.ha = Math.atan2(dz, dx); if (!(dx * Y > 0 && x > 14.5) && !(dx * Y < 0 && x < 1.5)) p.wx = dx * 3.6; if (!(dz * p.z > 0 && Math.abs(p.z) > 18)) p.wz = dz * 3.6; if (p.tut < 5.5) return; } else { p.ha = Math.atan2(0, Y); if (p.x * Y < -SX + 12) p.wx = Y * 2.2; }
    if (p.tut < (ben ? 2.3 : 1.1)) return; const q = this.güvenli(p) || { q: this.enYakın(p.t, 0, 0), tür: 'orta' }; if (!q.q) return;
    const d = uz(p.x, p.z, q.q.x, q.q.z) || 1; this.hazırla(p, .3, q.tür == 'pas' ? 'e' : 'ş', (q.q.x - p.x) / d, (q.q.z - p.z) / d, () => this.pasVer(p, q.q, q.tür));
  }
  /* kalecinin ayağındaki top (geri pas): oyalanmaz, en emin arkadaşa verir; baskı varsa uzaklaştırır */
  kaleciAyak(p, dt) {
    const ra = this.boşluk(p.t, p.x, p.z), Y = this.yön[p.t]; p.kr -= dt; if (ra > 6) p.wx = Y * 2.4; if (p.kr > 0) return; const q = ra > 3 && this.güvenli(p); p.kr = .4;
    if (q) { const d = uz(p.x, p.z, q.q.x, q.q.z) || 1; this.hazırla(p, .08, q.tür == 'pas' ? 'p' : 'ş', (q.q.x - p.x) / d, (q.q.z - p.z) / d, () => this.pasVer(p, q.q, q.tür)); } else this.hazırla(p, .08, 'ş', Y * .8, (Math.sign(p.z) || 1) * .6, () => this.uzaklaştır(p));
  }
  /* toplu oyuncunun kararı: şut, pas, orta, çalım */
  topluZekâ(p, dt) {
    if (this.alış && p.t) { this.git(p, Math.cos(this.t * .7) * 7, Math.sin(this.t * .7) * 7, this.alış == 3 ? 1.3 : 2); return; } /* alıştırmada rakip topu yavaşça dolaştırır */
    const Y = this.yön[p.t], a = p.x * Y, D = uz(p.x, p.z, Y * SX, 0), ra = this.boşluk(p.t, p.x, p.z), top = this.top; p.kr -= dt; if (ra < 1.3) p.kr -= dt * .6;
    if (p.t && this.insan && p.dr == 'n' && this.çalımDene(p)) return;
    /* sürüş yönü */ let gx = Y * SX - p.x, gz = (Math.abs(p.z) > 18 && a < 36 ? p.z : p.z * .25) - p.z, l = Math.hypot(gx, gz) || 1; gx /= l; gz /= l; for (const q of this.o[1 - p.t]) { if (q.dışarı) continue; const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || 1; if (d < 6 && dx * gx + dz * gz > -1) { const k = (6 - d) / 6 * 1.25, y = Math.sign(gx * dz - gz * dx) || 1; gx += (-gz * -y) * k * .0 - dx / d * k * .35; gz += -y * gx * k * .75 - dz / d * k * .25; } } if (Math.abs(p.z) > SZ - 3) gz -= Math.sign(p.z) * .8; l = Math.hypot(gx, gz) || 1; const v = p.hız * (ra < 5 ? .95 : .9); p.wx = gx / l * v; p.wz = gz / l * v;
    if (p.kr > 0 || p.dr != 'n') return; p.kr = (p.t && this.insan ? this.Z.karar : .38) * (.6 + this.r() * .8);
    const aç = Math.abs(Math.atan2(KG - p.z, SX - a) - Math.atan2(-KG - p.z, SX - a)), yol = this.kulvar(p, Y * SX, 0); if (D < 31 && a < SX - 1) { const xg = aç * (D < 12 ? 2.8 : D < 18 ? 2.5 : p.t && this.insan ? 1.15 : 1.7) * (.5 + .5 * yol); if (this.r() < xg || D < 10 && aç > .35) { const g = sınır(.32 + D * .017 + this.n() * .1, .25, .82), gx = Y * SX - p.x; return this.hazırla(p, .12, 'ş', gx / Math.hypot(gx, p.z), -p.z / Math.hypot(gx, p.z), () => this.şut(p, g, 0, false)); } }
    /* paslar */ let b = null, m = -9, tü = 'pas'; const ç = this.ofsÇizgi(p.t), or = a > 27 && Math.abs(p.z) > 13; for (const q of this.o[p.t]) { if (q == p || q.dışarı || q.b == 'K' && ra > 2) continue; const d = uz(p.x, p.z, q.x, q.z), qa = q.x * Y; if (d < 4 || d > 45 || qa > ç + (p.of ??= this.r() < .3 ? 1.4 : .2) && q.b != 'K') continue; const bo = this.boşluk(p.t, q.x, q.z), ku = this.kulvar(p, q.x + q.vx * .5, q.z + q.vz * .5); let e = ku * 1.3 + Math.min(bo, 7) * .1 + (qa - a) * (qa > a ? .03 : .045) - (d > 26 ? (d - 26) * .06 : 0) - (qa < -30 ? .3 : 0), y = 'pas'; if (q.b == 'H' && qa > ç - 6 && SX - qa > 13 && a > -22) { const f = this.kulvar(p, q.x + Y * 8, q.z) * 1.3 + 1.0 + (qa - a) * .014; if (f > e && this.r() < .6) { e = f; y = 'ara'; } } if (ku < .3 && d > 18) { e = .75 + Math.min(bo, 7) * .11 + (qa - a) * .012; y = 'orta'; } if (or && qa > 38 && Math.abs(q.z) < 11) { e = 1.35 + Math.min(bo, 4) * .18; y = 'orta'; } e += this.r() * .35; if (e > m) { m = e; b = q; tü = y; } }
    const sü = (ra > 4 ? 2.5 : ra > 2.2 ? 2.0 : 1.35) + (a > 20 ? .15 : 0) - Math.min(.7, (this.t - (p.sahT || 0)) * .16); if (a < -32 && ra < 2.2 && (m < 1.4 || this.r() < .3)) return this.hazırla(p, .1, 'ş', Y * .8, (Math.sign(p.z) || 1) * .6, () => this.uzaklaştır(p)); if (b && m > sü) { const d = uz(b.x, b.z, p.x, p.z) || 1; this.hazırla(p, tü == 'orta' ? .1 : .065, tü == 'orta' ? 'ş' : 'p', (b.x - p.x) / d, (b.z - p.z) / d, () => this.pasVer(p, b, tü)); } else if (p.b == 'K' && this.t - (p.sahT || 0) > 1) this.hazırla(p, .1, 'ş', Y * .8, (Math.sign(p.z) || 1) * .6, () => this.uzaklaştır(p));
  }
  serbestDolaş(dt) { for (const p of this.hep) { if (p.dışarı) continue; if (this.kartG?.p == p) { p.wx = p.wz = 0; } if (p.dr == 'n') { p.wx *= .9; p.wz *= .9; } this.yürü(p, dt); } }

  /* ---------- Duran top ---------- */
  kurAdım(dt, g) {
    const s = this.sp, p = s.p, top = this.top; s.sn += dt; const taç = s.tür == 'taç'; if (taç) { p.dr = 'o'; p.dt = 0; Object.assign(top, { x: p.x + p.yx * .12, z: p.z + p.yz * .12, y: 2.12 }); }
    for (const q of this.hep) if (q != p && !q.dışarı && s.tür != 'santra' && s.sn > .5) { if (q.kş-- < 0) { q.kş = 60 + this.r() * 120 | 0; q.jx = (this.r() - .5) * 3; q.jz = (this.r() - .5) * 3; q.bx ??= q.x; q.bz ??= q.z; } if (q.bx != null) this.git(q, q.bx + q.jx, q.bz + q.jz, 1.8); this.yürü(q, dt); }
    if (this.insan && this.korSav() && (g.olay || []).some(q => q.t == 'uzak')) s.uzak = 1; /* vuruştan önce basılan Uzaklaştır da sayılır, yalnız biraz daha zor */
    const ben = this.insan && s.t == 0, O_ = q => q && !q.dışarı ? q : this.enYakın(s.t, p.x, p.z, p); let e = null, x = g.x || 0, z = g.z || 0; if (s.e) { [x, z] = s.yn; } const l = Math.hypot(x, z);
    if (s.e) { if ((s.wt -= dt) > 0) return; e = s.e; } else if (ben) { if (l > .25 && s.sn > .3) { const c = Math.atan2(p.yz, p.yx); let f = Math.atan2(z, x) - c; f = Math.atan2(Math.sin(f), Math.cos(f)); const y = c + sınır(f, -dt * 5, dt * 5); p.yx = Math.cos(y); p.yz = Math.sin(y); if (!taç) { p.x = top.x - p.yx * .7; p.z = top.z - p.yz * .7; } } if (s.sn > .25) e = (g.olay || []).find(q => ['pas', 'ara', 'orta', 'hara', 'şut', 'uzak'].includes(q.t)); if (e?.t == 'uzak' && s.tür != 'aut' && s.tür != 'serbest') e = { ...e, t: 'orta' }; if (!e && s.sn > (s.tür == 'santra' ? 5 : s.tür == 'aut' ? 5 : 9)) e = { t: 'pas' }; } else if (s.sn > (s.tür == 'santra' ? .9 : 1.1)) e = this.kurZekâ(s, p);
    if (!e) return; if (!s.e && !taç) { s.e = e; s.yn = [x, z]; s.wt = .16; const q = e.q, d = q ? uz(q.x, q.z, p.x, p.z) || 1 : 1; this.hazırla(p, .2, e.t == 'pas' || e.t == 'ara' ? 'p' : 'ş', q ? (q.x - p.x) / d : p.yx, q ? (q.z - p.z) / d : p.yz, null); return; }
    for (const q of this.hep) q.bx = null; const Y = this.yön[s.t]; if (taç) { top.y = 2; /* el çizginin üstünde: top oyuna çizgiden girer, yoksa çizgi boyunca atılan taç daha havadayken dışarı çıkmış sayılırdı */ top.z = sınır(top.z, -SZ + .05, SZ - .05); if (e.t != 'pas') e.t = 'pas'; }
    if (s.tür == 'santra') { const h = this.o[s.t].filter(q => q != p && !q.dışarı && q.b == 'O').sort((a, b) => uz(a.x, a.z, 0, 0) - uz(b.x, b.z, 0, 0))[0]; this.pasVer(p, O_(h), 'pas'); }
    else if (taç) { const q = e.q || this.taçHedef(p, p.yx, p.yz, e.güç) || this.enYakın(s.t, p.x, p.z, p); const d = uz(p.x, p.z, q.x, q.z), T = .45 + Math.min(d, 22) * .035, k = Math.min(1, 22 / d); this.ist.pas[s.t]++; this.bırak(p, (q.x - p.x) * k / T, (G * T * T / 2 - 1.7) / T, (q.z - p.z) * k / T); this.alıcı = q; this.alT = this.t; q.hx = q.x; q.hz = q.z; this.pasA = { p, q, t: p.t }; }
    else if (e.t == 'uzak') this.uzaklaştır(p, p.yx, p.yz); else if (e.t == 'şut') this.şut(p, e.güç ?? .55, l > .2 ? z : e.z || 0, l > .2, false, e.tür); else if (e.q) this.pasVer(p, O_(e.q), e.t); else { const hz = p.dr; p.dr = 'n'; const tk = s.tür == 'aut' && l < .2 ? [0, 0] : [p.yx, p.yz]; this.vur(p, s.tür == 'korner' ? { t: e.t == 'ara' ? 'pas' : 'orta' } : e, ...tk); if (p.dr == 'w' && p.wf) { const f = p.wf; p.wf = null; f(); } else p.dr = hz; }
    if (top.s == null && top.vx == 0 && top.vz == 0) this.boşaVur(p, p.yx, p.yz, 16, false); const ks = this.insan && this.korSav(); this.faz = 'oyun'; this.ilkVur = this.t; this.bildir('başladı', { tür: s.tür });
    if (ks && (this.kros || s.tür == 'korner')) { this.kor = 5; if (this.kros) this.aktif = this.savunan(); if (s.uzak) this.kuyruk = { t: 'uzak', x: g.x || 0, z: g.z || 0, sn: 2.2, erken: 1 }; }
  }
  kurZekâ(s, p) {
    const Y = this.yön[s.t], D = uz(s.x, s.z, Y * SX, 0), O = this.o[s.t].filter(q => q != p && !q.dışarı && q.b != 'K'); if (s.tür == 'korner') { const L = O.filter(q => q.x * Y > 38); return { t: 'orta', q: L[this.r() * L.length | 0] || O[0] }; }
    if (s.tür == 'serbest' && D < 28) return this.r() < .75 ? { t: 'şut', güç: .55 + this.r() * .2 } : { t: 'orta', q: O.filter(q => q.x * Y > 36)[0] || O[0] }; if (s.tür == 'serbest' && s.x * Y > 22) { const L = O.filter(q => q.x * Y > 38); if (L.length) return { t: 'orta', q: L[this.r() * L.length | 0] }; }
    const H = O.map(q => [q, this.boşluk(s.t, q.x, q.z) + this.r() * 3 - Math.abs(uz(p.x, p.z, q.x, q.z) - 14) * .15 + q.x * Y * .03]).sort((a, b) => b[1] - a[1]), U = H.filter(q => uz(p.x, p.z, q[0].x, q[0].z) > 4), L = U.length ? U : H; if (s.tür == 'aut' && this.r() < .4) return { t: 'orta', q: O.filter(q => q.b != 'D')[this.r() * 5 | 0] || L[0][0] }; return { t: 'pas', q: L[0][0] };
  }

  /* ---------- Tarihi maçın özel anı ----------
     'kk41': 8 Mayıs 2011, Sakaryaspor 5-1 Kocaelispor. Son dakikalarda durum tam 4-1 ise rakip oyuncu topu kalecisinden ister, dönüp kendi kalesine atar.
     86. dakikadan sonra oyun rakip adına durunca, taçta, top rakip kaleciye gelince ya da rakip topu kendi yarısında alınca başlar; olmazsa maç bitmeden mutlaka olur */
  özelVar() { return this.özel == 'kk41' && !this.özS && this.bölüm == 2 && this.dk >= 41 && this.skor[0] == 4 && this.skor[1] == 1; }
  /* oyun sürerken: top rakip kalecideyse ya da rakip kendi yarısında rahatsa sahne başlar */
  özelBak() {
    const p = this.top.s, k = this.o[1][0]; /* 88'den sonra kimse atakta değilse beklenmez, kale vuruşuyla başlar */ if (this.dk > 42.4 && this.atak() < 0 && !this.kuyruk) { const s = this.özelAut(); this.dur('aut', 1, s.x, s.z, .4); return true; } if (!p || !p.t) return false; if (p == k ? k.elde ? k.dr == 't' && k.tut > .5 : k.dr == 'n' && this.boşluk(1, k.x, k.z) > 5 : this.dk > 41.6 && p.dr == 'n' && p.x * this.yön[1] < -4 && this.boşluk(1, p.x, p.z) > 1.3) { this.özelKur(p == k ? null : p); return true; } return false;
  }
  özelAut() { return { tür: 'aut', t: 1, x: -this.yön[1] * (SX - 5.5), z: 5, sn: 0 }; }
  özelKur(toplu) { /* toplu: top zaten bu oyuncuda, kalecisinden istemeden döner */
    const Y = this.yön[1], k = this.o[1][0], yan = k.z > 0 ? -1 : 1, hx = -Y * SX + Y * 14, hz = sınır(k.z + yan * 9, -14, 14), p = toplu || this.o[1].filter(q => q.b != 'K' && !q.dışarı).sort((a, b) => uz(a.x, a.z, hx, hz) - uz(b.x, b.z, hx, hz))[0];
    if (this.faz == 'kur') { p.x = hx + Y * 5; p.z = hz + yan * 2; for (const q of this.hep) { const d = uz(q.x, q.z, hx, hz); if (q != p && q != k && !q.dışarı && d < 15) { const u = d || 1, D = 15 + (q.i * 7 + q.t * 3) % 9 * 1.3; q.x = hx + (d ? (q.x - hx) / u : Y) * D; q.z = sınır(hz + (q.z - hz) / u * D, -SZ + 2, SZ - 2); if (q.x * Y < -SX + 10) q.x = Y * (-SX + 16); } } this.top.s = k; k.elde = 0; }
    this.faz = 'oyun'; this.fin = this.şutB = this.alıcı = this.kros = this.pasA = this.kuyruk = null; this.özS = { a: toplu ? 'sür' : 'iste', t: 0, p, k, yan: toplu ? (p.z > 0 ? 1 : -1) : yan, hx, hz }; this.bildir('özel', { no: p.no, iste: !toplu });
  }
  özelAdım(dt) {
    const S = this.özS, { p, k } = S, Y = this.yön[1], top = this.top, bak = (q, x, z) => { q.ha = Math.atan2(z - q.z, x - q.x); }, yeni = a => { S.a = a; S.t = 0; }; S.t += dt; this.dk += dt * 45 / this.devreSn * .3;
    for (const q of this.hep) { if (q == p || q == k || q.dışarı) continue; const d = uz(q.x, q.z, p.x, p.z) || 1; if (d < 13) this.git(q, q.x + (q.x - p.x) / d * 5 + Y * 2, q.z + (q.z - p.z) / d * 5, 2.2); else { q.wx *= .94; q.wz *= .94; } }
    k.wx = k.wz = 0; if (k.dr == 't') k.dt = 0;
    if (S.a == 'iste') { const d = this.git(p, S.hx, S.hz, 3.6); bak(p, k.x, k.z); bak(k, p.x, p.z); if (S.t > 1.1 && d < 1 || S.t > 3.2) { yeni('pas'); const l = uz(k.x, k.z, p.x, p.z) || 1, vx = (p.x - k.x) / l, vz = (p.z - k.z) / l, v = this.pasHızı(l, false, true)[0]; this.hazırla(k, .28, k.elde ? 'e' : 'p', vx, vz, () => this.bırak(k, vx * v, k.elde ? .6 : 0, vz * v)); } }
    else if (S.a == 'pas') { if (top.s != k) { const d = uz(p.x, p.z, top.x, top.z); this.git(p, top.x + top.vx * .25, top.z + top.vz * .25, d < 4 ? 3 : 1.5); if (d < .95 && top.y < .9 || S.t > 3.5) { if (S.t > 3.5) { p.x = top.x; p.z = top.z; } top.s = p; top.son = 1; top.sonP = p; p.elde = 0; p.vt = p.va = null; p.sahT = this.t; yeni('sür'); } } bak(p, top.x, top.z); }
    else if (S.a == 'sür') { /* topu kontrol eder, kendi kalesine döner */ const x = -Y * (SX - 9), z = S.yan * 2.2, d = uz(p.x, p.z, x, z); p.ha = null; if (S.t < .45) { p.wx = p.wz = 0; bak(p, x, z); } else this.git(p, x, z, d > 14 ? 6.8 : 5.4); if (k.dr == 'n') bak(k, top.x, top.z); if (S.t > .6 && d < 1 || S.t > 9) { yeni('vur'); const gx = -Y * (SX + 1) - top.x, gz = S.yan * 1.9 - top.z, l = Math.hypot(gx, gz); this.hazırla(p, .16, 'ş', gx / l, gz / l, () => this.bırak(p, gx / l * 14, 1.5, gz / l * 14)); } }
    else { p.wx *= .9; p.wz *= .9; if (k.dr == 'n') bak(k, top.x, top.z); if (S.t > 2.5) { Object.assign(top, { s: null, sonP: p, son: 1, x: -Y * (SX + R + .05), y: .4, z: S.yan * 1.9, vx: -Y * 6, vy: 0, vz: 0 }); } }
    for (const q of this.hep) if (!q.dışarı) this.yürü(q, dt); this.ayır(); if (top.s) this.sür(dt); else this.topFizik(dt); this.sınırBak();
  }

  /* ---------- Bölümler ---------- */
  bölümBitir() {
    if (this.özelVar()) { const s = this.özelAut(); return this.dur('aut', 1, s.x, s.z, .5); }
    this.top.s = null; this.sonAt = null; const b = this.toplam(0) == this.toplam(1), uz_ = this.eleme && b; if (this.bölüm == 2 && !uz_ || this.bölüm == 4 && !uz_) { this.faz = 'bitti'; this.bildir('bitti'); return; }
    if (this.bölüm == 4) { this.penBaşla(); return; } this.faz = 'devre'; this.bildir('devre', { bölüm: this.bölüm });
  }
  /* yarım kalan maç: sayfa kapanırsa skor, dakika, kart ve enerjiyle sürer (penaltı serisi baştan atılır) */
  özet() { return { skor: this.skor, bölüm: this.bölüm, dk: +this.dk.toFixed(2), yön: this.yön, başla: this.başla, goller: this.goller, kart: this.kart, ist: this.ist, top: this.faz == 'gol' ? 1 - this.golTk : this.sahipT() == 1 ? 1 : 0, dev: this.faz == 'devre' ? 1 : 0, seri: this.seri ? 1 : 0, oy: this.o.map(L => L.map(p => [Math.round(p.en), p.sarı, p.dışarı ? 1 : 0])) }; }
  sürdür(q, oyunculu = true) {
    for (const k of ['skor', 'bölüm', 'dk', 'yön', 'başla', 'goller', 'kart', 'ist']) this[k] = q[k] ?? this[k]; if (this.bölüm > 2 && this.devreSn > 60) this.uzatma = 1; if (oyunculu) this.o.forEach((L, t) => L.forEach((p, i) => { const [en, s, d] = q.oy[t][i]; p.en = en; p.sarı = s; p.dışarı = !!d; })); this.havaBak(); for (const p of this.hep) p.çmr = this.çm * .6 * Math.min(1, this.dk / 45);
    if (this.aktif.dışarı) this.aktif = this.o[0].find(p => !p.dışarı && p.b != 'K'); this.olay.length = 0; if (q.seri) this.penBaşla(); else if (q.dev) { this.faz = 'devre'; this.sp = null; this.bildir('devre', { bölüm: this.bölüm }); } else this.santra(q.top);
  }
  devam() { if (this.faz != 'devre') return; this.bölüm++; this.dk = 0; this.sonAt = null; if (this.bölüm == 3 && this.devreSn > 60) this.uzatma = 1; this.yön = this.yön.map(y => -y); for (const p of this.hep) { p.en = Math.min(100, p.en + 6); p.çmr *= .3; /* arada forma değişir */ } this.santra((this.bölüm % 2 ? 0 : 1) ^ this.başla); }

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
      if (!P.b && top.x * P.Y > SX - .45) { const el = k.dal ? [k.z + k.dal.s * ELU, karış(.95, k.dal.y, .85)] : [k.z, 1.1]; if (Math.abs(top.z - el[0]) < .72 && Math.abs(top.y - el[1]) < .7) { P.b = 1; if (Math.hypot(top.vx, top.vz) < 23.5 && this.r() < .55 - .07 * this.çm /* ıslak top elden kaçar */) { P.tut = 1; top.s = k; k.elde = 1; if (k.dal) k.dal.tu = 1; else { k.dr = 'b'; k.bl = top.y < .6 ? 'A' : 'O'; k.dt = BLOK[k.bl] * DEĞ; } } else { top.vx = P.Y * 3; top.vz = (Math.sign(top.z) || 1) * (9 + this.r() * 4); top.vy = 1.5; } this.penSon(false, 'kurtardı'); } else if (top.x * P.Y > SX + R) { P.b = 1; if (Math.abs(top.z) < KG && top.y < KH) { top.ağ = 1; this.penSon(true); } else this.penSon(false, 'dışarı'); } }
      if (!P.b && P.sn > 3) { P.b = 1; this.penSon(false, 'dışarı'); }
    } else { if (k.dal) this.yürü(k, dt); if (P.tut) this.elTop(k); else this.topFizik(dt); if (P.sn > 1.9) this.penSıradaki(); }
  }
  penSon(gol, neden) { const P = this.pen; P.a = 'son'; P.sn = 0; P.gol = gol; this.ist.şut[P.t] += this.seri ? 0 : 1; if (gol) { P.p.sev = 1; P.k.üz = 1; } else P.p.üz = 1; if (this.seri) this.seri.s[P.t].push(gol ? 1 : 0); else if (gol) { this.skor[P.t]++; this.ist.isabet[P.t]++; const e = { t: P.t, no: P.p.no, k: P.p.k, kk: false, asist: null, asistK: null, dk: this.dakika(), pen: true }; this.goller.push(e); this.bildir('gol', e); } this.bildir('penaltı', { t: P.t, gol, neden, no: P.p.no }); }
  penSıradaki() {
    const P = this.pen, S = this.seri; P.p.sev = P.p.üz = P.k.üz = 0; if (!S) { this.pen = null; this.vurP = null; if (P.gol) return this.santra(1 - P.t); this.sp = { tür: 'aut', t: 1 - P.t, x: P.Y * (SX - 5.5), z: 5 }; return this.yerleş(); }
    S.n++; const [a, b] = S.s.map(x => x.reduce((q, w) => q + w, 0)), [m, n] = S.s.map(x => x.length), k0 = Math.max(0, 5 - m), k1 = Math.max(0, 5 - n); if (m <= 5 && n <= 5 ? a > b + k1 || b > a + k0 : m == n && a != b) { this.penKazanan = a > b ? 0 : 1; this.faz = 'bitti'; this.bildir('bitti', { pen: [a, b] }); return; } this.penKur(S.n % 2 ? 1 - S.ilk : S.ilk);
  }
}
/* oyuncu durumlarının süresi: v vuruş, w vuruş hazırlığı, k kayma, c ayakta kapma, d yerde, a kaleci uçuşu, g kalkış, b gövdeyle karşılama, t elde top, h kafa, o taç; f özel vuruş (süresi FİN'de) */
/* sevinç motorun saatinden hızlı akar: ekranda 7-8 saniye sürsün */
const SVH = 1.17;
export const SÜRE = { s: 1e9, v: .42, k: 1.05, d: 1.35, g: .82, t: 1e9, h: .62, o: .5, c: .4 };
/* bir adım çevriminde alınan yol: yürüyüşten depara kesintisiz büyür */
export const ADIMU = v => v < 1.6 ? 1.5 : v < 3.6 ? 1.5 + (v - 1.6) * .6 : 2.7 + (v - 3.6) * .27;
/* bir adım top uçuşu. ç: çamur; top ağırlaşır, az seker, yerde çabuk durur */
function uçur(b, dt, ç) {
  if (b.y > R + .005 || b.vy > .01) { b.vy -= G * dt; b.vz += b.fx * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y < R) { const s = (b.gs ? .5 : .78) - .2 * ç; /* gs: geri dönen top yere değince yavaşlar */ b.gs = 0; b.y = R; b.vx *= s; b.vz *= s; b.vy = b.vy < -1.1 ? -b.vy * (.52 - .22 * ç) : 0; } }
  else { b.y = R; b.vy = 0; const v = Math.hypot(b.vx, b.vz); if (v > .01) { const k = Math.max(0, v - (YAV * (1 + .55 * ç) + v * .09) * dt) / v; b.vx *= k; b.vz *= k; } else b.vx = b.vz = 0; b.x += b.vx * dt; b.z += b.vz * dt; }
}
