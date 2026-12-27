/* Sakaryaspor Kariyer: transfer havuzu, pazarlık, bütçe ve haftalık para akışı. Havuzdaki bütün oyuncular uydurmadır. */
import { BİZ, LİG, MEVKİ, zarla, onBir, hazır, uyum, DİZİLİŞ, altyapı, boşNo, ligdekiler, moralEkle } from './lig.js';

const sınır = (x, a, b) => Math.max(a, Math.min(b, x)), seçR = (r, L) => L[(r() * L.length) | 0];
/* para: yuvarlama ve yazı */
export const yuv = x => { const a = Math.abs(x), s = a < 1e6 ? 25e3 : a < 1e7 ? 1e5 : a < 1e8 ? 5e5 : 1e6; return Math.round(x / s) * s; };
export const para = x => { const a = Math.abs(x), i = x < 0 ? '-' : ''; if (a < 500) return '0 ₺'; if (a < 999500) return `${i}${Math.round(a / 1e3)} bin ₺`; const m = a / 1e6; return `${i}${(m < 100 ? m.toFixed(1).replace('.0', '') : Math.round(m) + '').replace('.', ',')}M ₺`; };
/* oyuncunun piyasa değeri: güç, yaş ve potansiyel */
export const değer = o => yuv(3e6 * Math.exp((o.g - 65) * .19) * (o.yaş <= 21 ? 1.35 : o.yaş <= 25 ? 1.2 : o.yaş <= 29 ? 1 : o.yaş <= 32 ? .7 : .42) * (1 + Math.max(0, (o.pot || o.g) - o.g) * .05));
export const EN_ÇOK = 30, EN_AZ = 18;
/* ligin para ölçüsü: hafta sonu geliri, prim, maaş, ödül hep buna bağlı */
export const ÖLÇÜ = d => ({ s: 9, 1: 3.2 })[d.lig] || 1;
export function işlem(d, ad, m) { if (!m) return; m = yuv(m); d.kasa += m; if (m > 0) d.gelir = (d.gelir || 0) + m; else d.gider = (d.gider || 0) - m; d.işlem.unshift({ ad, m, h: d.aşama == 'lig' ? d.hafta + 1 : 0 }); d.işlem.length = Math.min(d.işlem.length, 40); }

/* ---------- Uydurma isimler ---------- */
export const AD = 'Alper Arda Atakan Aytaç Barış Batuhan Berkay Bora Buğra Can Cem Cihan Çağrı Deniz Doruk Efe Emir Emirhan Enes Eray Eren Ertuğ Ferhat Furkan Gökhan Görkem Hakan Halil Harun İlker Kaan Kadir Kerem Koray Levent Mert Metehan Murat Mustafa Oğuz Okan Onur Orkun Ozan Polat Ramazan Rüzgâr Sarp Selim Semih Serdar Serhat Sinan Taha Tarık Taylan Tolga Tuna Ufuk Umut Utku Yasin Yiğit Yusuf Zafer'.split(' ');
export const SOYAD = 'Akçadağ Aksungur Alabaş Altınkaynak Ambarcı Ateşoğlu Balaban Baltacıoğlu Bayındırlı Bozdemir Bozkırlı Böcekli Cankurt Cebeci Çakıroğlu Çamlıbel Çelebioğlu Çınarlı Dalkıran Değirmenci Demirbağ Dereli Dinçkal Dumlupınar Ekinci Elmacıoğlu Erbakırcı Erdemli Ergüder Fındıkçı Gedikli Gökırmak Gülpınar Gümüşdere Güneri Harmancı Hisarlı Işıkgöz Kalaycı Kandemir Karabey Karacaoğlu Karadereli Karaçam Kasapoğlu Kayalıdere Keskinkılıç Kırımlı Kıvrakoğlu Kızılırmak Kocabıyık Korucu Köprülü Kuyumcu Kürekçi Menteşe Mızrak Nalbant Ocaklı Oltulu Ormancı Ovalı Özdemirci Özkubat Pamukçu Pehlivan Sancaktar Saraçoğlu Savaşan Selvi Semerci Serdengeçti Soğuksu Sungurlu Şahinkaya Şimşekler Tandoğan Taşkıran Tekinalp Topçuoğlu Tozkoparan Turgutlu Uçarı Ulubey Uzungöl Ünverdi Yağcıoğlu Yaylalı Yelkenci Yeşilova Yıldırımer Yurtsever Zeybek Zorluoğlu'.split(' ');
const DIŞ = {
  Brezilya: ['Caio Thales Renan Wesley Jonatas Luan Kauê', 'Bragança Peixoto Valadares Lacerda Moraes Teixeira'], Nijerya: ['Chinedu Emeka Tobi Kelechi Sunday', 'Okonjo Adewale Nwankor Ibekwe Olarinde'], Senegal: ['Ousmane Cheikh Lamine Modou', 'Ndoyer Sambou Diattara Faye'], Fransa: ['Mathis Yanis Loïc Bastien', 'Marchandeau Delacourt Vauquelin Perrault'],
  Portekiz: ['Tiago Duarte Afonso Rodrigo', 'Meireles Quaresmo Figueira Bastos'], Hırvatistan: ['Dario Marin Tomislav Bruno', 'Kovačec Barišanin Lončarek Vidas'], Sırbistan: ['Nemanja Stefan Uroš Veljko', 'Petronić Živanov Radonjin Milutin'], Arjantin: ['Facundo Nahuel Matías Lautaro', 'Echeverri Quinteros Bustamante Olivera'], Gana: ['Kwame Kofi Yaw Emmanuel', 'Boatengo Asamoa Mensaro Owusi'], Hollanda: ['Sven Daan Jorrit Ruben', 'van Aalst Brouwers Hoekman de Groen'],
};
const boşlukla = s => s.split(' ').reduce((L, x) => { if (/^(van|de)$/.test(L.at(-1))) L[L.length - 1] += ' ' + x; else L.push(x); return L; }, []);
function kişiAdı(r, ü, var_) { for (let i = 0; i < 40; i++) { const a = seçR(r, ü ? DIŞ[ü][0].split(' ') : AD), s = seçR(r, ü ? boşlukla(DIŞ[ü][1]) : SOYAD), ad = a + ' ' + s; if (!var_.has(ad)) { var_.add(ad); return [ad, s]; } } return ['Ada Uydurma', 'Uydurma']; }

export const uydurAd = (r, var_) => kişiAdı(r, null, var_);

/* ---------- Havuz ---------- */
export const yabancıSerbest = d => d.lig == '1' || d.lig == 's';
const BÖL = ['KL', 'SĞB', 'STP', 'STP', 'SLB', 'DOS', 'OS', 'OS', 'OOS', 'SĞK', 'SLK', 'SF', 'SF'];
export const HAVUZ = 130, YENİLE = 5;
export function havuzKur(d) {
  const r = zarla(d), or = { s: 79.5, 1: 71.5 }[d.lig] || 63.5, gz = () => (r() + r() + r() + r() - 2) * 1.75, var_ = new Set(d.kadro.map(o => o.ad)), T = Object.values(d.takım).filter(t => t.ad != BİZ && t.ad != 'Kocaelispor'), ser = yabancıSerbest(d);
  const göz = (d.havuz || []).filter(p => p.göz && (ser || !p.ü)); for (const p of göz) var_.add(p.ad);
  d.havuz = göz.concat(Array.from({ length: HAVUZ - göz.length }, (_, i) => {
    const m = BÖL[i % BÖL.length], yaş = Math.round(sınır(17 + r() * 9 + r() * 10, 17, 37)), g = Math.round(sınır(or + gz() * 4.2 + (yaş < 21 ? -4 : 0), 45, 93)), pot = Math.round(sınır(yaş < 20 ? g + 5 + r() * 15 : yaş < 24 ? g + 2 + r() * 11 : yaş < 28 ? g + r() * 5 : g + r() * 1.5, g, 95)), ü = ser && r() < .38 ? seçR(r, Object.keys(DIŞ)) : null, [ad, kısa] = kişiAdı(r, ü, var_);
    /* kulübü: gücüne yakın takımlardan biri */
    const t = T.filter(t => !ü || t.lig == '1' || t.lig == 's').map(t => [Math.abs(t.güç - g) + r() * 9, t.ad]).sort((a, b) => a[0] - b[0])[0][1];
    return { id: 'p' + ++d.kimlik, ad, kısa, m, g, pot, yaş, ü, t, is: +(.94 + r() * .32).toFixed(3), kir: r() < .62 ? 1 : 0 };
  })); d.havuzH = d.gün || 0;
}
export const havuzTaze = d => { if (!d.havuz?.length || d.havuzH < 0) { havuzKur(d); return 1; } if ((d.gün || 0) - d.havuzH >= YENİLE) { havuzKur(d); return 1; } return 0; };
export const kulüpHavası = p => (p.is < 1.03 ? ['Kulübü satmaya sıcak bakıyor', 'iyi'] : p.is < 1.15 ? ['Kulübü pazarlığa açık', ''] : ['Kulübü bırakmak istemiyor', 'kötü']);
export const kiraDeğer = p => yuv(değer(p) * .16);

/* ---------- Pazarlık ----------
   İstenen paranın %72'sinden azı: masaya bile oturmazlar. %72 ile %97 arası: karşı teklif. Üstü: kabul.
   Karşı teklif her turda biraz iner; üçüncüsü son sözleridir. */
export const istenen = (p, tür) => yuv((tür == 'kira' ? kiraDeğer(p) : değer(p)) * p.is);
export function teklifVer(d, p, tür, x) {
  const ist = istenen(p, tür), r = zarla(d), or = x / ist; p.tur = (p.tur || 0) + 1;
  if (p.karşı && x >= p.karşı || or >= .97) return { son: 'kabul', x: Math.min(x, p.karşı || x) };
  if (or < .72 || p.sonSöz) { kapat(d, p); return { son: 'ret', söz: p.sonSöz ? 'Son sözümüzü söylemiştik. Bu iş olmadı.' : or < .45 ? 'Bu parayla forma bile almayız. Teklifin direkt reddedildi.' : 'Teklif çok düşük. Kulübü direkt reddetti.' }; }
  p.karşı = Math.max(yuv(ist * .97), yuv(p.karşı ? p.karşı - (p.karşı - x) * (.3 + r() * .25) : ist * (1.04 + r() * .1))); if (p.karşı <= x) return { son: 'kabul', x: p.karşı }; if (p.tur >= 3) p.sonSöz = 1;
  return { son: 'karşı', x: p.karşı, söz: p.sonSöz ? 'Son sözümüz bu.' : p.tur == 1 ? 'Teklifiniz az, ama konuşabiliriz.' : 'Biraz indik, daha fazla inmek zor.' };
}
export function kapat(d, p) { p.kapalı = (d.gün || 0) + 2; delete p.karşı; delete p.tur; delete p.sonSöz; }
export const kapalıMı = (d, p) => (p.kapalı || 0) > (d.gün || 0);
/* oyuncu gelir: para bütçeden düşer */
export function getir(d, p, tür, x) {
  if (d.kasa < x) return 'para'; if (d.kadro.length >= EN_ÇOK) return 'yer'; işlem(d, `${p.ad} (${tür == 'kira' ? 'kiralık' : 'bonservis'})`, -x); const aynı = d.kadro.some(o => o.kısa == p.kısa);
  d.kadro.push({ id: p.id, ad: p.ad, kısa: aynı ? `${p.ad[0]}. ${p.kısa}` : p.kısa, no: boşNo(d), m: p.m, g: p.g, pot: p.pot, yaş: p.yaş, gel: 0, sez: 0, mrl: 80, en: 95, gol: 0, asist: 0, sarı: 0, ceza: 0, gd: d.gün || 0, et: p.t, ...(p.ü ? { ü: p.ü } : {}), ...(tür == 'kira' ? { kira: p.t } : {}) }); d.havuz = d.havuz.filter(q => q.id != p.id); return null;
}
/* oyuncu gider: on birdeki yeri uygun yedekle dolar */
export function gönder(d, id) {
  const o = d.kadro.find(q => q.id == id); if (!o) return; const on = d.onbir.map(i => d.kadro[i]); d.kadro = d.kadro.filter(q => q != o); if (d.gelen) d.gelen = d.gelen.filter(t => t.id != id); altyapı(d);
  d.onbir = on.map((q, s) => { if (q && q != o) return d.kadro.indexOf(q); const m = DİZİLİŞ[d.diz][s][0], S = d.kadro.filter(k => !on.includes(k) && hazır(k)).sort((a, b) => b.g * uyum(b, m) - a.g * uyum(a, m)); on[s] = S[0]; return d.kadro.indexOf(S[0]); });
}
export const satılır = (d, o) => (o.kira ? 'Kiralık oyuncu satılamaz' : d.kadro.length <= EN_AZ ? `Kadro ${EN_AZ} kişinin altına inemez` : o.m == 'KL' && d.kadro.filter(k => k.m == 'KL').length < 3 ? 'En az iki kalecin olmalı' : null);

/* ---------- Bize gelen teklifler ---------- */
export function teklifGel(d, o, r = zarla(d), kira = 0) {
  if (!o || satılır(d, o) || d.gelen.some(t => t.id == o.id)) return null; const T = Object.values(d.takım).filter(t => t.ad != BİZ && t.ad != 'Kocaelispor' && Math.abs(t.güç - o.g - (kira ? 2 : 0)) < 9 + r() * 5 && !d.gelen.some(q => q.t == t.ad)); if (!T.length) return null;
  const v = kira ? kiraDeğer(o) : değer(o), k = o.satış ? .76 + r() * .32 : .88 + r() * .42, t = seçR(r, T); const g = { id: o.id, t: t.ad, x: yuv(v * k), en: yuv(v * k * (1.04 + r() * .2)), h: (d.gün || 0) + 3, ...(kira ? { k: 1 } : {}) }; d.gelen.push(g); return g;
}
/* geri çevirdiğimiz kulüp ertesi hafta bir kez daha, biraz fazlasıyla gelebilir */
export function geriÇevir(d, g) { d.gelen = d.gelen.filter(q => q != g); if (!g.y) (d.geri ||= []).push({ id: g.id, t: g.t, x: g.x, ...(g.k ? { k: 1 } : {}) }); }
export function geriGelen(d, r = zarla(d)) { const L = d.geri || [], Y = []; d.geri = []; for (const q of L) { const o = d.kadro.find(k => k.id == q.id); if (!o || r() > .4 || satılır(d, o) || d.gelen.some(g => g.id == o.id)) continue; const x = yuv(q.x * (1.08 + r() * .14)), g = { id: o.id, t: q.t, x, en: yuv(x * (1.03 + r() * .1)), h: (d.gün || 0) + 3, y: 1, ...(q.k ? { k: 1 } : {}) }; d.gelen.push(g); Y.push(g); } return Y; }
/* biz daha çok isteriz: olabilir, olmayabilir */
export function fazlaİste(d, g, x) { const r = zarla(d); if (x <= g.en) { g.x = x; g.tur = 9; return 'kabul'; } if (x > g.en * 1.35 || g.tur >= 2) { d.gelen = d.gelen.filter(t => t != g); return 'ret'; } g.tur = (g.tur || 0) + 1; g.x = yuv(Math.min(g.en, g.x + (g.en - g.x) * (.5 + r() * .5))); return 'karşı'; }
export function sat(d, g) { const o = d.kadro.find(q => q.id == g.id); if (!o) return; işlem(d, `${o.ad} satıldı (${g.t})`, g.x); gönder(d, g.id); }

/* ---------- Haftalık akış ----------
   m: {ev, fark, tarafsız, kupa, büyük} ya da maç yoksa null. G: bilet ve sponsor geliri (kulup.js). Dönen: bu hafta olanlar */
export function haftaPara(d, m, G) {
  d.gün = (d.gün || 0) + 1; const ö = ÖLÇÜ(d), r = zarla(d), önce = d.kasa;
  if (m) { if (m.ev && !m.tarafsız) işlem(d, m.büyük ? 'Bilet geliri (büyük maç)' : 'Bilet geliri', G.bilet(r)); if (m.fark > 0) işlem(d, 'Galibiyet primi', .4e6 * ö); }
  if (d.gün % 4 == 0) işlem(d, 'Sponsor ödemesi', G.sponsor());
  const geçti = d.gelen.filter(t => t.h <= d.gün || !d.kadro.some(o => o.id == t.id)); d.gelen = d.gelen.filter(t => !geçti.includes(t)); let yeni = null;
  const S = d.kadro.filter(o => o.satış == 1); for (const o of S) if (r() < .6) yeni = teklifGel(d, o, r) || yeni;
  /* kiralık listesindekiler; bir de arada az oynayan bir genci soran olur */
  const Kİ = d.kadro.filter(o => o.satış == 2 && r() < .55), az = d.kadro.filter((o, i) => o.yaş <= 23 && !o.satış && !o.kira && !o.sk && !d.onbir.includes(i) && o.pot - o.g > 4); if (!Kİ.length && !yeni && az.length && r() < .07) Kİ.push(seçR(r, az)); for (const o of Kİ) yeni = teklifGel(d, o, r, 1) || yeni; if (!yeni && r() < .15) { const L = [...d.kadro].sort((a, b) => b.g + (b.pot - b.g) * .4 - a.g - (a.pot - a.g) * .4).slice(0, 12); yeni = teklifGel(d, seçR(r, L), r); }
  return { para: d.kasa - önce, teklif: yeni, geçti, havuz: havuzTaze(d) };
}
/* sezon bitince: yükselme parası (sezonun bütçesini yönetim toplantıda verir, kulup.js); 2. Lig'e düşersek yabancılar gider */
export function sezonPara(d, son, kiralık) {
  const n = []; if (son == 'çıktı') { const x = d.lig == 's' ? 170e6 : d.lig == '1' ? 48e6 : 5e6; işlem(d, 'Yükselme ödülü', x); n.push(`Yükselme ödülü: ${para(x)}`); }
  if (son == 'şampiyon') işlem(d, 'Şampiyonluk ödülü', 90e6); if (kiralık.length) n.push(`Kiralıklar kulübüne döndü: ${kiralık.join(', ')}`);
  if (!yabancıSerbest(d)) { const Y = d.kadro.filter(o => o.ü); if (Y.length) { let t = 0; for (const o of Y) { t += değer(o) * .6; d.kadro = d.kadro.filter(q => q != o); } işlem(d, 'Yabancı oyuncular satıldı', t); altyapı(d); d.onbir = onBir(d.kadro, d.diz); n.push(`2. Lig'de yabancı oynatmak yasak: ${Y.map(o => o.kısa).join(', ')} satıldı.`); } }
  d.gelen = []; d.havuz = []; d.havuzH = -1; havuzTaze(d); return n;
}
