/* Canlı maç tahtası, motor: "Hızlı geç" denince maç burada oynanır. Ekranı tahtaekran.js çizer, bu dosya Node'da da çalışır.
   Takım 0 biz, 1 rakip. Saha: X -52.5..52.5 (ekranda sağa), Z -34..34 (ekranda yukarı). Goller lig.js hızlıMaç gibi güç farkından gelir, ortalaması biraz daha düşüktür */
import { DİZİLİŞ, bölge, uyum, zar } from './lig.js';
import { SÖZ, sözSeç } from './tahtasoz.js';

export const EN = 52.5, BOY = 34;
const sın = (x, a, b) => Math.min(b, Math.max(a, x)), kar_ = (a, b, k) => a + (b - a) * k;
/* oyun anlayışı: a bizim atağımız, y yediğimiz */
export const OYUN_ = { savunma: { a: .78, y: .74, blok: -.1 }, dengeli: { a: 1, y: 1, blok: 0 }, hücum: { a: 1.2, y: 1.21, blok: .1 } };
export const TALİMAT = {
  yok: { ad: 'Kendi oyunumuz', söz: 'Takım bildiği gibi oynar.', a: 1, y: 1, top: 0, yor: 1, şut: 1 },
  bas: { ad: 'Önde bas', söz: 'Topu çabuk kaparız, oyuncular çabuk yorulur.', a: 1.13, y: 1.04, top: .05, yor: 1.45, şut: 1 },
  tut: { ad: 'Topu tut', söz: 'Top bizde kalır, iki takım da az pozisyon bulur.', a: .84, y: .77, top: .09, yor: .85, şut: .85 },
  uzak: { ad: 'Uzaktan dene', söz: 'Çok şut atarız ama şutlar kolay gol olmaz.', a: 1.02, y: 1.02, top: 0, yor: 1, şut: 1.5 },
};
/* eşit iki takımın maç başına gol beklentisi */ const GOL_ = 1.08;
const DAK = 1.35, HAK = 5; /* bir saniyede geçen dakika (1x), değişiklik hakkı */
const GOLA = { K: 0, D: .5, O: 1.6, H: 3.6 }, ASA = { K: .05, D: .8, O: 2, H: 1.8 }, YOR = { K: .12, D: .85, O: 1.12, H: 1.05 }, SARI = { K: .15, D: 1.7, O: 1.3, H: .7 };
const BİTİŞ = [45, 90, 105, 120], BAŞ = [0, 45, 90, 105];

export class Tahta {
  /* A: { biz: {oy, yedek, diz, oyun, talimat}, rak: {oy, yedek, diz, güç}, ev: 0|1|null, eleme, ilk, vr, lig, oto, tohum, baş } */
  constructor(A) {
    Object.assign(this, { A, r: zar(A.tohum ?? (Math.random() * 1e9 | 0)), skor: [0, 0], bölüm: 1, dk: 0, faz: 'başla', olay: [], satır: [], goller: [], kart: [], ist: { şut: [0, 0], isabet: [0, 0], xg: [0, 0], top: [50, 50], korner: [0, 0], faul: [0, 0] }, hak: HAK, oyun: A.biz.oyun || 'dengeli', talimat: A.biz.talimat || 'yok', oto: A.oto !== false, ek: [0, 0, 0, 0], sonDk: 0, susma: 0, pen: null, topS: [1, 1], rHak: 0, etki: 0, sakat: A.sakat || null, yorK: 1, hakem: null, konuştu: 0 });
    const takım = (q, t) => q.oy.map((o, i) => { const [m, x, z] = DİZİLİŞ[q.diz][i]; return { ...o, t, i, m, b: bölge(m), bx: x * 2 - 1, bz: z, en0: o.en ?? 100, en: o.en ?? 100, sarı: 0, x: 0, z: 0, vx: 0, vz: 0 }; });
    this.o = [takım(A.biz, 0), takım(A.rak, 1)]; this.yedek = A.biz.yedek.map(o => ({ ...o })); this.rYedek = (A.rak.yedek || []).map(o => ({ ...o })); this.oynayan = new Map(this.o[0].map(p => [p.k, 0]));
    if (A.baş) this.sür(A.baş); this.ek[0] = 1 + (this.r() * 3 | 0); this.ek[1] = 2 + (this.r() * 4 | 0); this.ek[2] = this.ek[3] = 1; this.topu = { x: 0, z: 0, h: 0, sahip: null }; this.dizil(1);
    this.t = this.bölüm % 2 ? (A.ev === 1 ? 1 : 0) : (A.ev === 1 ? 0 : 1); this.akışT = 0;
  }
  yön(t) { const ev = this.A.ev === 1 ? 1 : 0; return (t == ev ? 1 : -1) * (this.bölüm % 2 ? 1 : -1); }
  /* yarıda kalmış 3D maçtan sürer */
  sür(b) { this.skor = [...b.skor]; this.dk = b.dk; this.bölüm = b.bölüm; this.sonDk = Math.floor(b.dk); this.goller = (b.goller || []).map(g => ({ ...g })); this.kart = (b.kart || []).map(g => ({ ...g })); for (const p of this.o[0]) { p.en = sın(p.en - b.dk * .3, 20, 100); this.oynayan.set(p.k, b.dk); } if (b.ist) this.ist = { ...this.ist, ...b.ist }; if (b.topS) this.topS = b.topS; if (b.hak != null) this.hak = b.hak; for (const k of b.oyn || []) if (!this.oynayan.has(k)) this.oynayan.set(k, b.dk * .6);
    b.oy?.forEach((L, t) => L.forEach(([en, s, dı], i) => { const p = this.o[t][i]; p.en = en; p.sarı = s; p.dışarı = !!dı; })); }

  /* ---------- güç ---------- */
  güç(t) { const L = this.o[t].filter(p => !p.dışarı); let g; if (!t) g = this.o[0].reduce((a, p) => a + (p.dışarı ? 34 : p.g * (1 - .08 * (1 - p.en0 / 100) - .2 * (p.en0 - p.en) / 100)), 0) / 11 + .6 + this.etki; else g = this.A.rak.güç * (1 - .2 * L.reduce((a, p) => a + p.en0 - p.en, 0) / L.length / 100) - (11 - L.length) * 3; return g; }
  /* dakika başına gol beklentisinin 90 dakikalık karşılığı */
  beklenen() {
    /* güçlü takım maçı daha çok kazanır ama her maçı ezip geçmez: fark büyüdükçe katkısı azalır */
    const f0 = (this.güç(0) - this.güç(1)) / 14, f = f0 > 0 ? .6 * Math.tanh(f0 / .6) : f0, ev = this.A.ev == null ? 0 : this.A.ev ? -.13 : .13, o = OYUN_[this.oyun], q = TALİMAT[this.talimat], fark = this.skor[1] - this.skor[0], geç = this.dk > 68, R = geç && fark < 0 ? OYUN_.hücum : geç && fark > 0 && this.dk > 78 ? OYUN_.savunma : OYUN_.dengeli;
    return [GOL_ * Math.exp(f + ev) * o.a * q.a * R.y, GOL_ * Math.exp(-f - ev) * o.y * q.y * R.a];
  }
  topPay() { return sın(.5 + (this.güç(0) - this.güç(1)) * .012 + TALİMAT[this.talimat].top + (this.oyun == 'savunma' ? -.05 : this.oyun == 'hücum' ? .02 : 0), .27, .73); }

  /* ---------- zaman ---------- */
  dakika() { const b = BİTİŞ[this.bölüm - 1], x = Math.floor(this.dk) + 1; return this.dk >= b ? `${b}+${Math.max(1, Math.floor(this.dk - b) + 1)}` : '' + x; }
  bitiş() { return BİTİŞ[this.bölüm - 1] + this.ek[this.bölüm - 1]; }
  yaz(tür, söz, o = {}) { const s = { dk: this.dakika(), tür, söz, ...o }; this.satır.push(s); this.olay.push({ ad: 'satır', s }); return s; }
  adım(dt) {
    if (this.dur || this.faz == 'bitti' || this.faz == 'devre') return; const d = Math.min(.1, dt);
    if (this.faz == 'başla') { this.yaz('düdük', this.bölüm == 1 && this.dk < .1 ? sözSeç(this.A.ev == null ? SÖZ.başlaT : this.A.ev ? SÖZ.başlaD : SÖZ.başlaE, this.r) : this.dk > BAŞ[this.bölüm - 1] + .5 ? 'Maç kaldığı yerden sürüyor.' : [, 'İkinci yarı başladı.', 'Uzatmalar başladı.', 'Son on beş dakika.'][this.bölüm - 1]); this.faz = 'akış'; }
    if (this.sahne) this.sahneAdım(d); else if (this.faz == 'pen') this.penAdım(d); else {
      this.dk += d * DAK; this.akış(d); const m = Math.floor(this.dk); while (this.sonDk < m && !this.sahne && this.faz == 'akış') { this.sonDk++; this.dakikaOl(this.sonDk); }
      if (!this.sahne && this.dk >= this.bitiş()) this.bölümBitti();
    }
    this.yürüt(d);
  }
  /* maçı resim çizmeden sonuna kadar oynatır */
  sonaKadar() { let n = 0; this.çabuk = true; this.dur = false; while (this.faz != 'bitti' && n++ < 4e5) { if (this.faz == 'devre') this.devam(); this.adım(.1); } this.çabuk = false; this.olay.length = 0; }

  dakikaOl(m) {
    const r = this.r, L = this.beklenen(), ağır = .84 + .32 * Math.min(m, 100) / 90; for (const [, p] of this.o[0].entries()) if (!p.dışarı) { p.en = Math.max(8, p.en - (.36 + r() * .1) * YOR[p.b] * this.yorK * TALİMAT[this.talimat].yor * (1 + Math.max(0, (p.yaş || 27) - 31) * .025)); this.oynayan.set(p.k, (this.oynayan.get(p.k) || 0) + 1); }
    for (const p of this.o[1]) if (!p.dışarı) p.en = Math.max(8, p.en - (.36 + r() * .1) * YOR[p.b]);
    { const p = this.topPay(), x = sın(p + (r() - .5) * .34, .1, .9); this.topS[0] += x; this.topS[1] += 1 - x; const y = Math.round(100 * this.topS[0] / (this.topS[0] + this.topS[1])); this.ist.top = [y, 100 - y]; }
    this.susma++; if (this.sakat && !this.sakat.oldu && m >= this.sakat.dk && this.sakatOl()) return;
    const t = r() < L[0] / (L[0] + L[1]) ? 0 : 1; for (const k of [t, 1 - t]) { const q = k ? 1 : TALİMAT[this.talimat].şut, n = (2.8 + 3.8 * L[k]) * q; if (r() < n * ağır / 90) { this.şutOl(k, L[k] / n); return; } }
    for (const k of [0, 1]) { if (r() < 1.62 / 90) return this.faulOl(k); if (r() < .034 / 90) return this.faulOl(k, 1); this.ist.faul[k] += r() < .1 ? 1 : 0; }
    if (r() < .15 / 90) return this.iptalOl(r() < .5 ? 0 : 1); if (r() < 1.6 / 90) { const k = r() < .5 ? 0 : 1, p = this.seç(k, GOLA); if (p) this.yaz('bayrak', this.söz(k ? SÖZ.ofsaytR : SÖZ.ofsaytB, { o: p })); }
    this.değişiklikler(m); if (m == 54 && this.A.ev === 0) { this.yaz('tribün', '54. dakika, tribünde üçlü başladı.'); this.susma = 0; }
    if (this.susma > 8 + r() * 6) { const y = this.topPay() - .5 + (r() - .5) * .3; this.yaz('laf', this.söz(this.A.ev === 0 && r() < .3 ? SÖZ.lafTribün : y > .05 ? SÖZ.lafBiz : y < -.05 ? SÖZ.lafRakip : SÖZ.laf, {})); this.susma = 0; }
  }
  /* bu maç için çekilen sakatlık: dakikası gelince, oyuncu hâlâ sahadaysa */
  sakatOl() {
    const q = this.sakat, p = this.o[0].find(p => p.k == q.k && !p.dışarı); if (!p) { this.sakat = null; return false; } q.oldu = 1; p.sakat = 1; this.susma = 0; this.yaz('sakat', `${p.kısa} sakatlandı, sağlık ekibi sahada.`); const y = this.uygun(p.m)[0];
    if (!this.hak || !y) { p.g *= .6; this.yaz('sakat', `Oyuna girecek kimse yok, ${p.kısa} topallayarak sahada kaldı.`); } else if (this.oto || this.çabuk) this.değiştir(p.i, y.k, 2); else this.olay.push({ ad: 'sakat', i: p.i }); return true;
  }
  /* sakat oyuncu sahada kalsın: gücü düşer, sakatlığı büyür */
  zorla(i) { const p = this.o[0][i]; p.g *= .75; this.sakat.zor = 1; this.yaz('sakat', `${p.kısa} devam etmek istedi, sahada kaldı.`); }
  /* devre arası konuşmasının etkisi */
  konuş({ S, yor }) { for (const { k, dg } of S) { const p = this.o[0].find(p => p.k == k); if (p) p.g += dg; } this.yorK = yor; this.konuştu = 1; }
  değişiklikler(m) {
    if (m >= 56 && this.rHak < 5 && this.rYedek.length && this.r() < .13) { const L = this.o[1].filter(p => !p.dışarı && p.b != 'K').sort((a, b) => a.en - b.en), p = L[this.r() * 3 | 0], a = this.rYedek.filter(q => q.m != 'KL').sort((a, b) => uyum(b, p.m) - uyum(a, p.m))[0]; if (a) { this.rYedek.splice(this.rYedek.indexOf(a), 1); const e = p.no; Object.assign(p, { no: a.no, en: 100, en0: 100, sarı: 0, yeni: 1 }); this.rHak++; this.yaz('değiş', `Rakip değişiklik yaptı: ${e} numara çıktı, ${a.no} numara girdi.`); this.olay.push({ ad: 'kadro' }); } }
    if (this.oto && m >= 57 && this.hak > (m > 80 ? 0 : 1) && m % 6 == 1) { const L = this.o[0].filter(p => !p.dışarı && p.b != 'K' && p.en < 60).sort((a, b) => a.en - b.en); for (const p of L.slice(0, this.hak > 3 ? 2 : 1)) { const y = this.uygun(p.m)[0]; if (y && y.en > p.en + 18 && y.g * uyum(y, p.m) > p.g * .84) { this.değiştir(p.i, y.k, 1); if (this.hak < HAK - 1 && m < 75) break; } } }
  }
  /* o yere en uygun yedekler */
  uygun(m) { return this.yedek.filter(o => (m == 'KL') == (o.m == 'KL')).sort((a, b) => b.g * uyum(b, m) - a.g * uyum(a, m)); }
  değiştir(i, k, kendi) {
    const p = this.o[0][i], y = this.yedek.find(o => o.k == k); if (!p || p.dışarı || !y || this.hak <= 0 || this.faz == 'bitti' || this.faz == 'pen') return false; this.yedek.splice(this.yedek.indexOf(y), 1); this.hak--; const e = p.kısa;
    Object.assign(p, { k: y.k, no: y.no, kısa: y.kısa, yaş: y.yaş, asıl: y.m, g: y.g * uyum(y, p.m), en: y.en, en0: y.en, sarı: 0, sakat: 0, yeni: 1 }); if (!this.oynayan.has(y.k)) this.oynayan.set(y.k, 0); this.yaz('değiş', `${e} çıktı, ${y.kısa} girdi.${kendi == 2 ? ' Sakatlanmıştı.' : kendi ? ' Yorulmuştu.' : ''}`); this.olay.push({ ad: 'kadro' }); return true;
  }

  /* ---------- kim ---------- */
  seç(t, W, yok) { const L = this.o[t].filter(p => !p.dışarı && p != yok && W[p.b]), w = L.map(p => W[p.b] * (p.g || 60)), s = w.reduce((a, b) => a + b, 0); let u = this.r() * s; for (let i = 0; i < L.length; i++) if ((u -= w[i]) <= 0) return L[i]; return L.at(-1); }
  kaleci(t) { return this.o[t].find(p => p.b == 'K' && !p.dışarı) || this.o[t].find(p => !p.dışarı); }
  adı(p) { return p.t ? `${p.no} numara` : p.kısa; }
  söz(L, { o, a, k, d } = {}) { const s = sözSeç(L, this.r).replace(/\{o\}/g, o ? this.adı(o) : '').replace(/\{a\}/g, a ? this.adı(a) : '').replace(/\{k\}/g, k ? this.adı(k) : '').replace(/\{d\}/g, d ? this.adı(d) : ''); return s[0].toLocaleUpperCase('tr') + s.slice(1); }

  /* ---------- pozisyonlar ---------- */
  şutOl(t, ort) {
    const r = this.r, pn = r() < .011, u = r(), tip = pn ? 'pen' : t == 0 && this.talimat == 'uzak' && r() < .4 ? 'uzak' : u < .24 ? 'kanat' : u < .46 ? 'ara' : u < .64 ? 'uzak' : u < .8 ? 'korner' : u < .88 ? 'frikik' : 'kontra', w = { kanat: 1.05, ara: 1.35, uzak: .55, korner: .8, frikik: .7, kontra: 1.6 };
    const p = pn ? .76 : sın(ort * w[tip] * Math.min(4, -Math.log(1 - r() * .985)) * 1.03, .01, .8), gol = r() < p;
    const z = r(), son = gol ? 'gol' : pn ? (z < .75 ? 'kurtar' : 'dış') : z < .36 ? 'kurtar' : z < .75 ? 'dış' : z < .95 ? 'blok' : 'direk', o = this.seç(t, GOLA), a = this.seç(t, ASA, o);
    this.ist.şut[t]++; this.ist.xg[t] += p; if (gol || son == 'kurtar') this.ist.isabet[t]++; if (tip == 'korner') this.ist.korner[t]++; this.susma = 0; if (pn) this.ist.faul[1 - t]++;
    this.kur(t, tip, son, o, a, p);
  }
  iptalOl(t) { if (this.A.vr) this.hakem = 'var'; const o = this.seç(t, GOLA), a = this.seç(t, ASA, o); this.susma = 0; this.kur(t, this.r() < .6 ? 'ara' : 'kanat', 'iptal', o, a, .1); }
  faulOl(t, kırmızı) {
    const p = this.seç(t, SARI); if (!p) return; this.ist.faul[t]++; this.susma = 0; let tür = kırmızı ? 'kırmızı' : 'sarı', iki = 0; if (!kırmızı && ++p.sarı > 1) { tür = 'kırmızı'; iki = 1; }
    if (p.b == 'K' && tür == 'kırmızı') tür = 'sarı'; if (!t) this.kart.push({ t, k: p.k, tür, dk: this.dakika() }); this.yaz(tür, this.söz(SÖZ[tür == 'sarı' ? (t ? 'sarıR' : 'sarıB') : iki ? (t ? 'ikinciR' : 'ikinciB') : t ? 'kırmızıR' : 'kırmızıB'], { o: p }), { t }); this.olay.push({ ad: 'kart', tür, t, p }); if (tür == 'kırmızı') { p.dışarı = true; this.olay.push({ ad: 'kadro' }); }
  }

  /* ---------- sahne: önemli anın top hareketleri. Yer, atak yapan takıma göre: ax 1 rakip kale çizgisi, az -1..1 ---------- */
  yer(t, ax, az) { const y = this.yön(t); return [ax * EN * y, -az * BOY * y]; }
  kur(t, tip, son, o, a, p) {
    const r = this.r, yan = r() < .5 ? 1 : -1, z0 = (r() - .5) * .5, A = [], koy = (kim, ax, az, s, e = {}) => A.push({ kim, ax, az, s, ...e }), k = this.kaleci(1 - t), d = this.seç(1 - t, { D: 1, O: .2, H: 0 }), öf = son == 'gol' || p > .085 || son == 'iptal' || son == 'direk';
    if (tip == 'kanat') { koy(a, .42, yan * .72, .5); koy(a, .82, yan * .74, .75, { taşı: 1 }); koy(o, .89, -yan * .08 + z0 * .2, .6, { yay: 6, kafa: 1 }); }
    else if (tip == 'ara') { koy(a, .4, z0, .5); koy(o, .8, z0 * .6 + yan * .14, .6, { koş: 1 }); }
    else if (tip == 'uzak') { koy(a, .46, z0 + yan * .3, .45); koy(o, .6, z0, .45); }
    else if (tip == 'korner') { koy(a, .995, yan * .985, .15, { dur: .5 }); koy(o, .895, z0 * .4, .7, { yay: 8, kafa: 1 }); }
    else if (tip == 'frikik') { koy(o, .6, z0, .2, { dur: .7 }); }
    else if (tip == 'kontra') { koy(a, -.35, z0, .4); koy(a, .1, z0 + yan * .2, .6, { taşı: 1 }); koy(o, .66, yan * .22, .6, { koş: 1 }); koy(o, .84, yan * .1, .4, { taşı: 1 }); }
    else koy(o, .79, 0, .2, { dur: .9 });
    const kz = (r() < .5 ? 1 : -1), v = tip == 'uzak' || tip == 'frikik' ? .42 : .3, yay = tip == 'uzak' || tip == 'frikik' ? 3 : 1;
    if (son == 'gol' || son == 'iptal') koy(null, 1.035, kz * .075, v, { şut: 1, yay }); else if (son == 'kurtar') koy(k, .968, kz * .055, v, { şut: 1, yay, kal: 1 }); else if (son == 'dış') koy(null, 1.075, kz * (.16 + r() * .16), v + .06, { şut: 1, yay: yay + 1.5 }); else if (son == 'blok') koy(d, .9, z0 * .5, v * .6, { şut: 1 }); else { koy(null, 1, kz * .107, v, { şut: 1, yay }); koy(null, .86, kz * .3, .4, { yay: 2 }); }
    this.sahne = { t, tip, son, o, a, k, d, p, A, n: -1, s: 0, öf, son_: 0 }; this.t = t;
    if (öf || tip == 'pen') { const h = SÖZ.hazırlık[tip]; this.sahne.satır = this.yaz('an', this.söz(h[t], { o, a, k, d }), { t }); }
    this.olay.push({ ad: 'an', öf }); this.sahneSonraki();
  }
  sahneSonraki() {
    const S = this.sahne; if (++S.n >= S.A.length) return this.sahneBitti(); const q = S.A[S.n], b = this.topu, [x, z] = this.yer(S.t, q.ax, q.az); Object.assign(S, { s: 0, b0: [b.x, b.z], b1: [x, z], süre: q.s * (S.öf ? 1 : .8) + (q.dur || 0) }); this.topu.sahip = q.taşı ? q.kim : null; if (q.şut) this.olay.push({ ad: 'şut' });
  }
  sahneAdım(dt) {
    const S = this.sahne, q = S.A[S.n]; if (S.bekle > 0) { S.bekle -= dt; if (S.bekle <= 0) { this.sahne = null; this.santra(S); } return; } S.s += dt; this.dk += dt * .05; const u = sın(S.s / Math.max(.05, S.süre - (q.dur || 0)), 0, 1), e = q.şut ? u : u * (2 - u), b = this.topu; b.x = kar_(S.b0[0], S.b1[0], e); b.z = kar_(S.b0[1], S.b1[1], e); b.h = (q.yay || 0) * 4 * u * (1 - u);
    for (const p of [q.kim, S.A[S.n + 1]?.kim]) if (p) { const w = p == q.kim ? S.b1 : this.yer(S.t, S.A[S.n + 1].ax, S.A[S.n + 1].az); p.hx = w[0]; p.hz = w[1]; p.zor = p == q.kim && u > .3 ? 3 : 1.6; if (q.taşı && p == q.kim) { p.x = b.x; p.z = b.z; } }
    if (S.n == S.A.length - 1 || S.A[S.n + 1]?.şut) { const [, kz] = this.yer(S.t, 1, S.A.at(-1).şut ? sın(S.A.at(-1).az, -.09, .09) * (S.son == 'gol' ? .35 : 1) : 0), g = this.yer(S.t, .97, 0); S.k.hx = g[0]; S.k.hz = kz; S.k.zor = 2.2; }
    if (S.s >= S.süre) { b.sahip = q.kim; this.sahneSonraki(); }
  }
  sahneBitti() {
    const S = this.sahne, { t, tip, son, o, a, k, d } = S, ad = { o, a, k, d }, tk = t ? 'R' : 'B'; let bekle = S.öf ? .55 : .2;
    if (son == 'gol') { this.skor[t]++; const as = tip != 'pen' && tip != 'frikik' && this.r() < .8 ? a : null; this.goller.push({ t, k: t ? null : o.k, no: o.no, asistK: t || !as ? null : as.k, dk: this.dakika() }); this.yaz('gol', this.söz(SÖZ.gol[tip][t], ad), { t, kim: this.adı(o), skor: [...this.skor] }); this.olay.push({ ad: 'gol', t, o, skor: [...this.skor] }); bekle = 1.7; if (this.A.vr && this.r() < .14) this.yaz('var', 'VAR golü inceledi. Karar değişmedi, gol geçerli.'); }
    else if (son == 'iptal') { this.yaz('iptal', this.söz(this.A.vr ? SÖZ.iptalVar[t] : SÖZ.iptal[t], ad), { t }); this.olay.push({ ad: 'iptal', t, vr: this.A.vr }); bekle = 1.7; }
    else { this.yaz(son, this.söz(SÖZ[son][t], ad), { t, soluk: !S.öf }); this.olay.push({ ad: son, t }); if ((son == 'kurtar' || son == 'blok') && this.r() < .38) this.ist.korner[t]++; }
    S.bekle = this.çabuk ? .01 : bekle; S.tk = tk;
  }
  /* pozisyondan sonra top kimde */
  santra(S) { const t = 1 - S.t, b = this.topu; b.h = 0; this.t = t; if (S.son == 'gol') { b.x = b.z = 0; b.sahip = this.seç(t, { H: 2, O: 1 }); this.dizil(0, 1); } else if (S.son == 'kurtar' || S.son == 'dış') { b.sahip = this.kaleci(t); const [x, z] = this.yer(t, -.93, 0); b.x = x; b.z = z; } else b.sahip = this.seç(t, { D: 3, O: 1 }); this.akışT = .25; }

  /* ---------- akış: önemli anlar arasında paslaşma ---------- */
  akış(dt) {
    const b = this.topu; if ((this.akışT -= dt) > 0) { if (b.uç) { b.uç.s += dt; const u = sın(b.uç.s / b.uç.süre, 0, 1), p = b.uç.kim; b.x = kar_(b.uç.x, p.x, u); b.z = kar_(b.uç.z, p.z, u); b.h = b.uç.yay * 4 * u * (1 - u); if (u >= 1) { b.sahip = p; b.uç = null; } } else if (b.sahip) { b.x = b.sahip.x; b.z = b.sahip.z; b.h = 0; } return; }
    const pay = this.topPay(), kay = (this.t ? pay : 1 - pay) * .42; if (this.r() < kay || !b.sahip || b.sahip.dışarı || b.sahip.t != this.t) { this.t = 1 - this.t; if (!b.sahip) this.t = this.r() < pay ? 0 : 1; }
    const y = this.yön(this.t), L = this.o[this.t].filter(p => !p.dışarı && p != b.sahip); let en = null, eb = -1e9; for (const p of L) { const u = Math.hypot(p.x - b.x, p.z - b.z), i = (p.x - b.x) * y, s = -Math.abs(u - 15) * .9 + i * .35 + this.r() * 22 - (p.b == 'K' ? 24 : 0); if (s > eb) { eb = s; en = p; } }
    if (en) { const u = Math.hypot(en.x - b.x, en.z - b.z), sü = .16 + u / 85; b.uç = { x: b.x, z: b.z, kim: en, s: 0, süre: sü, yay: u > 26 ? 3 + u * .08 : 0 }; b.sahip = null; this.akışT = sü + .12 + this.r() * .4; }
  }
  /* oyuncuların yerleri: blok topla beraber kayar */
  hedef(p) { const y = this.yön(p.t), b = sın(this.topu.x * y / EN, -1, 1), top = this.t == p.t ? 1 : 0, o = p.t ? 0 : OYUN_[this.oyun].blok; if (p.b == 'K') return [(-.955 + Math.max(0, b) * .09) * EN * y, sın(this.topu.z * .07, -3, 3)]; let ax = p.bx * (top ? .86 : .74) + b * (top ? .4 : .33) + (top ? .06 : -.09) + o; ax = sın(ax, -.88, top ? .87 : .6); const az = p.bz * (top ? .94 : .72) - this.topu.z * y / BOY * .16 * -1; return [ax * EN * y, -az * BOY * y * 1]; }
  yürüt(dt) { for (const L of this.o) for (const p of L) { if (p.dışarı) continue; if (p.zor) { const k = 1 - Math.exp(-dt * 4.2 * p.zor); p.x += (p.hx - p.x) * k; p.z += (p.hz - p.z) * k; p.zor = 0; continue; } const [x, z] = this.hedef(p); p.s1 = (p.s1 ?? this.r() * 6) + dt * (1.1 + p.i * .07); const k = 1 - Math.exp(-dt * 2.4); p.x += (x + Math.sin(p.s1) * 1.5 - p.x) * k; p.z += (z + Math.cos(p.s1 * .8) * 1.5 - p.z) * k; } if (!this.çabuk) this.ayır(dt); }
  /* yuvarlaklar üst üste binmesin */
  ayır(dt) { const H = [...this.o[0], ...this.o[1]].filter(p => !p.dışarı && p.b != 'K'); for (let i = 0; i < H.length; i++) for (let j = i + 1; j < H.length; j++) { const a = H[i], b = H[j], x = b.x - a.x, z = (b.z - a.z) * .8, u = Math.hypot(x, z) || .1; if (u < 5.4) { const k = Math.min(1, dt * 7) * (5.4 - u) / u * .5; a.x -= x * k; a.z -= z * k; b.x += x * k; b.z += z * k; } } }
  dizil(hemen, yarı) { for (const L of this.o) for (const p of L) { const y = this.yön(p.t), ax = Math.min(-.03, p.bx * .5 - .48), x = (p.b == 'K' ? -.955 : ax) * EN * y, z = -p.bz * .85 * BOY * y; if (hemen) { p.x = x; p.z = z; } else if (yarı) { p.x += (x - p.x) * .5; p.z += (z - p.z) * .5; } } }

  /* ---------- bölüm sonu, uzatma, penaltılar ---------- */
  bölümBitti() {
    const b = this.bölüm, T = [this.skor[0] + (this.A.ilk?.[0] || 0), this.skor[1] + (this.A.ilk?.[1] || 0)], eşit = this.A.eleme && T[0] == T[1]; this.olay.push({ ad: 'düdük' });
    if (b == 2 && !eşit || b == 4 && !eşit) return this.bitir(); if (b == 4) { this.faz = 'pen'; this.pen = { L: [[], []], ilk: this.r() < .5 ? 0 : 1, bekle: 1, n: 0 }; this.yaz('düdük', 'Uzatmalar da bitti, penaltılara kaldı.'); this.olay.push({ ad: 'pen' }); return; }
    this.yaz('düdük', ['İlk yarı bitti.', 'Doksan dakika bitti, uzatmaya gidiyoruz.', 'Uzatmanın ilk yarısı bitti.'][b - 1], { skor: [...this.skor] }); this.faz = 'devre'; this.olay.push({ ad: 'devre', b });
  }
  devam() { if (this.faz != 'devre') return; this.bölüm++; this.dk = BAŞ[this.bölüm - 1]; this.sonDk = this.dk; this.faz = 'başla'; this.t = this.bölüm % 2 ? 0 : 1; Object.assign(this.topu, { x: 0, z: 0, h: 0, sahip: null, uç: null }); for (const p of this.o[0]) if (!p.dışarı) p.en = Math.min(p.en0, p.en + (this.bölüm == 2 ? 5 : 2)); for (const p of this.o[1]) p.en = Math.min(p.en0, p.en + (this.bölüm == 2 ? 5 : 2)); this.dizil(0, 1); }
  penAdım(dt) {
    const P = this.pen; if ((P.bekle -= dt) > 0) return; const s = P.L.map(L => L.reduce((a, b) => a + b, 0)), n = P.L.map(L => L.length), kalan = i => Math.max(0, 5 - n[i]); if (n[0] >= 5 && n[0] == n[1] ? s[0] != s[1] : n[0] <= 5 && n[1] <= 5 && (s[0] > s[1] + kalan(1) || s[1] > s[0] + kalan(0))) { this.penK = s[0] > s[1]; this.penS = s; return this.bitir(); }
    const t = n[0] == n[1] ? P.ilk : n[0] < n[1] ? 0 : 1, L = this.o[t].filter(p => !p.dışarı && p.b != 'K').sort((a, b) => (GOLA[b.b] * b.g) - (GOLA[a.b] * a.g)), o = L[n[t] % L.length], gol = this.r() < sın(.76 + (this.güç(t) - this.güç(1 - t)) * .004, .6, .88) ? 1 : 0; P.L[t].push(gol); P.bekle = this.çabuk ? .01 : 1.05;
    const [x, z] = this.yer(t, 1.03, (this.r() < .5 ? 1 : -1) * (gol ? .075 : this.r() < .5 ? .05 : .17)); Object.assign(this.topu, { x, z, h: 0, sahip: null }); const [a, c] = this.yer(t, .84, 0); o.x = a; o.z = c; this.yaz(gol ? 'penG' : 'penK', this.söz(gol ? SÖZ.penGol[t] : SÖZ.penKaç[t], { o, k: this.kaleci(1 - t) }), { t, skor: P.L.map(L => L.reduce((a, b) => a + b, 0)) }); this.olay.push({ ad: 'penV', t, gol });
  }
  bitir() { this.faz = 'bitti'; const [a, b] = this.skor; this.yaz('düdük', this.penS ? `Penaltılar ${this.penS.join('-')} bitti. ${this.penK ? 'Turu biz geçtik!' : 'Olmadı, elendik.'}` : `Maç bitti. ${sözSeç(a > b ? SÖZ.sonG : a < b ? SÖZ.sonM : SÖZ.sonB, this.r)}`, { skor: [...this.skor] }); this.olay.push({ ad: 'bitti' }); }

  sonuç() { const son = this.o[0].filter(p => !p.dışarı).map(p => p.k), M = Math.max(1, this.sonDk); return { skor: [...this.skor], gol: this.goller.filter(g => g.t == 0 && g.k != null && !g.kk).map(g => g.k), asist: this.goller.filter(g => g.t == 0 && g.asistK != null).map(g => g.asistK), sarı: this.kart.filter(k => k.t == 0 && k.tür == 'sarı').map(k => k.k), kırmızı: this.kart.filter(k => k.t == 0 && k.tür == 'kırmızı').map(k => k.k), oynayan: [...this.oynayan.keys()], pay: Object.fromEntries([...this.oynayan].map(([k, n]) => [k, sın(n / Math.min(M, 95), .15, 1)])), pen: this.pen ? !!this.penK : null, son, sakat: this.sakat?.oldu ? this.sakat : null, hakem: this.hakem }; }
  /* kayıt: sayfa kapanırsa aynı yerden sürer */
  kayıt() { const { skor, bölüm, dk, satır, goller, kart, ist, hak, oyun, talimat, oto, ek, topS, rHak, etki, faz, pen, sakat, yorK, hakem, konuştu } = this, k = p => ({ k: p.k, no: p.no, kısa: p.kısa, yaş: p.yaş, g: p.g, en: p.en, en0: p.en0, sarı: p.sarı, dışarı: p.dışarı, ...(p.sakat ? { sakat: 1 } : {}) }); return { skor, bölüm, dk, satır: satır.slice(-40), goller, kart, ist, hak, oyun, talimat, oto, ek, topS, rHak, etki, sakat, yorK, hakem, konuştu, faz: faz == 'akış' ? 'başla' : faz, pen, o: this.o.map(L => L.map(k)), yedek: this.yedek, rYedek: this.rYedek, oyn: [...this.oynayan] }; }
  yükle(q) { const { o, oyn, ...z } = q; Object.assign(this, structuredClone(z)); this.sonDk = Math.floor(this.dk); o.forEach((L, t) => L.forEach((p, i) => Object.assign(this.o[t][i], p))); this.oynayan = new Map(oyn); this.sahne = null; this.olay.length = 0; Object.assign(this.topu, { x: 0, z: 0, sahip: null, uç: null }); this.dizil(1); return this; }
}
