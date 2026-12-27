/* Sakaryaspor Kariyer: kulübün yönetimi. Sözleşme ve maaş, tesis, stadyum ve bilet, teknik ekip, yönetimin güveni, kupa odası, kiraya verilenler. Ekrana hiçbir şey çizmez. */
import { BİZ, LİG, durum, düşenSayı, moral, moralEkle, geliştir, boşNo, onBir, altyapı } from './lig.js';
import { yuv, para, işlem, ÖLÇÜ, değer, uydurAd, gönder, EN_ÇOK } from './pazar.js';
import { seviye } from './takim.js';

const sınır = (x, a, b) => Math.min(b, Math.max(a, x)), seçR = (r, L) => L[(r() * L.length) | 0], M = 1e6, ligK = d => (d.lig[0] == '2' ? '2' : d.lig);
/* yıllık giderler sezon boyunca on parça hâlinde, dört haftada bir ödenir */
export const TAKSİT = 10, ÖDEME = 4;

/* ---------- Kuruluş ----------  yeni kariyerde ve 1.1'den eski kayıtların ilk açılışında bir kez */
export function kulüpKur(d) {
  if (d.klp) return false; d.klp = 1; d.güven ??= 60; d.tes ??= {}; d.yapı = []; d.ekip = {}; d.kirada = []; if (!d.rek) { d.rek = { gol: {} }; const t = d.sonuç?.length ? durum(d).find(x => x.t == BİZ) : null; if (t) for (const k of 'ogbmay') d.rek[k] = t[k]; /* eski kayıt: bu sezonun lig maçları sayılır */ } d.bilet = uygunFiyat(d); d.toplandı ??= d.yıl; if (!d.hedef) hedefKoy(d); sözleşmeKur(d, 1); return true;
}

/* ---------- Sözleşmeler ----------  o.sz = { m: yıllık maaş, b: son sezonun başladığı yıl, i: istediği maaş, t: pazarlık turu, k: masanın yeniden açılacağı hafta } */
export const maaşı = (d, o) => yuv(.45 * M * (d.lig[0] == '2' ? 1 : 1.5) * Math.exp((Math.min(o.g, 76) - 65) * .19 + Math.max(0, o.g - 76) * .105) * (o.yaş <= 21 ? .6 : o.yaş <= 24 ? .85 : o.yaş >= 33 ? .85 : 1));
/* sözleşmesi olmayana yazar. ilk: bütün kadronun süreleri dağıtılır, her sezon birkaç kişininki biter */
export function sözleşmeKur(d, ilk = 0) {
  const geç = d.aşama != 'lig' || d.hafta > 20; d.kadro.forEach((o, i) => { if (o.sz) return; o.sz = { m: maaşı(d, o), b: o.kira ? d.yıl : ilk ? d.yıl + Math.max(geç ? 1 : 0, [2, 1, 3, 0, 2, 1][(i * 7 + d.tohum) % 6]) : d.yıl + 2 }; });
}
export const bitiyor = (d, o) => !o.kira && !!o.sz && o.sz.b <= d.yıl, bitenler = d => d.kadro.filter(o => bitiyor(d, o));
export const oyuncuMaaş = d => d.kadro.reduce((a, o) => a + (o.sz?.m || 0), 0), yıllıkMaaş = d => oyuncuMaaş(d) + ekipMaaş(d);
/* uzatmak için istediği yıllık maaş: şimdiki gücü, bu sezonki golleri, morali. Bir kez söyler, masa kapanana kadar değişmez */
export function istediği(d, o) { return (o.sz.i ??= yuv(Math.max(o.sz.m, maaşı(d, o)) * (1.03 + Math.min(.15, (o.gol + o.asist) * .012) + sınır((62 - (o.mrl ?? 70)) / 160, -.06, .2)))); }
/* uzun süre: yaşlı oyuncu ister, genç biraz naz yapar */
const süreE = (o, y) => (o.yaş >= 31 ? 1 + (y - 1) * .05 : o.yaş <= 23 ? 1.06 - y * .03 : 1 + (y - 2) * .015);
export const masaKapalı = (d, o) => (o.sz?.k || 0) > (d.gün || 0);
export function uzat(d, o, m, yıl) {
  const i = istediği(d, o), or = m / i * süreE(o, yıl), z = o.sz, tamam = x => { o.sz = { m: x, b: d.yıl + yıl }; moralEkle(o, 7); return { son: 'kabul', m: x }; };
  if (or >= .97) return tamam(m); z.t = (z.t || 0) + 1;
  if (or < .78 || z.t > 3) { z.k = (d.gün || 0) + 3; delete z.t; delete z.i; moralEkle(o, -6); return { son: 'ret', söz: or < .78 ? 'Bu rakam beni üzdü hocam. Sonra konuşalım.' : 'Anlaşamadık hocam. Biraz ara verelim.' }; }
  z.i = Math.min(i, yuv((i + m) / 2 * 1.02)); return z.i <= m ? tamam(m) : { son: 'karşı', m: z.i, söz: z.t == 3 ? 'Son sözüm bu hocam.' : 'Biraz indim, buluşalım.' };
}
/* sezon bitti: sözleşmesi biten gider. Dönen: gidenlerin adları */
export function sözleşmeBitti(d) { const G = bitenler(d); for (const o of G) gönder(d, o.id); return G.map(o => o.ad); }

/* ---------- Tesisler ve stadyum ----------  d.tes: seviyeler (1-5), d.yapı: süren inşaatlar [{k, baş, bit}] */
export const TESİS = {
  antrenman: { ad: 'Antrenman merkezi', ik: 'antrenman', ü: [8, 22, 55, 130], h: [5, 7, 9, 12], b: [0, .5, 1.4, 3.5, 8], et: s => (s > 1 ? `Oyuncular %${(s - 1) * 10} hızlı gelişir` : 'Oyuncular normal hızda gelişir') },
  altyapı: { ad: 'Altyapı', ik: 'okul', ü: [7, 20, 50, 120], h: [5, 7, 9, 12], b: [0, .5, 1.3, 3.2, 7], et: s => `Her sezon ${genSayı(s)} genç, potansiyeli ${['düşük', 'orta', 'iyi', 'yüksek', 'çok yüksek'][s - 1]}` },
  sağlık: { ad: 'Sağlık merkezi', ik: 'saglik', ü: [6, 18, 45, 110], h: [4, 6, 8, 11], b: [0, .4, 1.2, 3, 7], et: s => (s > 1 ? `Sakatlık %${(s - 1) * 8} az, dönüş daha çabuk` : 'Sakatlar normal sürede döner') },
  koltuk: { ad: 'Tribünler', ik: 'koltuk', std: 1, ü: [12, 35, 90, 200], h: [8, 10, 12, 14], b: [0, 1, 3, 7, 15], et: s => `${KAP[s - 1].toLocaleString('tr')} koltuk` },
  büfe: { ad: 'Büfe ve mağaza', ik: 'bilet', std: 1, ü: [5, 14, 35, 80], h: [3, 4, 5, 6], b: [0, .2, .6, 1.4, 3], et: s => (s > 1 ? `Maç geliri %${(s - 1) * 8} fazla` : 'Yalnız bilet geliri') },
};
export const KAP = [28154, 32000, 37000, 43000, 50000], genSayı = s => [1, 1, 2, 2, 3][s - 1];
export const yapıda = (d, k) => d.yapı?.find(y => y.k == k), geliştirÜ = (d, k) => { const s = seviye(d, k); return s > 4 ? 0 : TESİS[k].ü[s - 1] * M * (d.destek ? .7 : 1); };
/* aynı anda bir tesis, bir de stadyum inşaatı olabilir. Dönen: başlamama nedeni */
export function yapıEngel(d, k) { const T = TESİS[k]; if (seviye(d, k) > 4) return 'son'; if (yapıda(d, k)) return 'sürüyor'; if (d.yapı.some(y => !!TESİS[y.k].std == !!T.std)) return 'sıra'; return d.kasa < geliştirÜ(d, k) ? 'para' : null; }
export function yapıBaşlat(d, k) { if (yapıEngel(d, k)) return false; const s = seviye(d, k), g = d.gün || 0; işlem(d, `${TESİS[k].ad}, ${s + 1}. seviye`, -geliştirÜ(d, k)); delete d.destek; d.yapı.push({ k, baş: g, bit: g + TESİS[k].h[s - 1] }); return true; }
export const bakım = d => Object.entries(TESİS).reduce((a, [k, T]) => a + T.b[seviye(d, k) - 1] * M, 0), tesisSayı = d => Object.keys(TESİS).filter(k => !TESİS[k].std).reduce((a, k) => a + seviye(d, k), 0);

/* ---------- Bilet ve seyirci ----------  gelmek isteyen kişi sayısı takımın durumuna bağlıdır; koltuktan fazlası giremez */
export const uygunFiyat = d => ({ 2: 50, 1: 125, s: 310 })[ligK(d)], FİYAT = d => ({ 2: [10, 150, 5], 1: [25, 375, 5], s: [60, 900, 10] })[ligK(d)];
export function seyirci(d, m = {}, fiyat = d.bilet) {
  const lig = d.aşama == 'lig' && d.hafta > 2, T = lig ? durum(d) : null, y = T ? T.findIndex(x => x.t == BİZ) + 1 : 6, x = fiyat / uygunFiyat(d), kap = m.tarafsız ? 60000 : KAP[seviye(d, 'koltuk') - 1];
  const ist = 28154 * ({ 2: .62, 1: .72, s: .84 })[ligK(d)] * (1 + (y <= 2 ? .16 : y <= 5 ? .08 : T && y > T.length - 4 ? -.14 : 0) + (moral(d) - 66) / 280 + itibar(d) / 420) * (m.büyük ? 1.45 : 1) * (m.avrupa ? 1.3 : 1) * sınır(1.55 - .55 * Math.pow(x, 1.15), .08, 1.45);
  const n = Math.round(Math.min(kap * .985, ist)); return { n, or: n / kap, gelir: n * fiyat * (1 + .08 * (seviye(d, 'büfe') - 1)) };
}
/* evimizdeki maçtan sonra: gelir, dolu tribünün havası, en kalabalık maç */
export function maçGeliri(d, m, r) { const s = seyirci(d, m), n = Math.min(Math.round(s.n * (.95 + r() * .1)), Math.round(s.n / s.or)); d.sonSey = n; if (s.or >= .85) for (const o of d.kadro) moralEkle(o, 1); else if (s.or < .3) for (const o of d.kadro) moralEkle(o, -1); if (n > (d.rek.sey || 0)) d.rek.sey = n; return s.gelir * n / s.n; }

/* ---------- Teknik ekip ----------  d.ekip[k] = { sv: 1-3, ad } */
export const EKİP = {
  yar: { ad: 'Yardımcı hoca', ik: 'yardimci', et: s => `Takım gücü +${(s * .3).toFixed(1).replace('.', ',')}` },
  kon: { ad: 'Kondisyoner', ik: 'antrenman', et: s => `Haftada +${s * 2} enerji` },
  kal: { ad: 'Kaleci hocası', ik: 'kalkan', et: s => `Kaleci gücü +${(s * .8).toFixed(1).replace('.', ',')}` },
  fiz: { ad: 'Fizyoterapist', ik: 'saglik', et: s => `Sakatlık riski %${s * 10} az` },
};
const EKÜ = [0, .5, 1.1, 2.2];
export const ekipÜcret = (d, sv) => yuv(EKÜ[sv] * M * ÖLÇÜ(d)), ekipMaaş = d => Object.values(d.ekip || {}).reduce((a, e) => a + ekipÜcret(d, e.sv), 0);
/* üç aday: her yıldızdan biri. Aynı sezonda aynı kişiler görünür */
export function adaylar(d, k) { const var_ = new Set(Object.values(d.ekip).map(e => e.ad)), t = d.tohum + d.yıl * 31 + Object.keys(EKİP).indexOf(k) * 977; let s = t; const r = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; r(); return [1, 2, 3].map(sv => ({ sv, ad: uydurAd(r, var_)[0] })); }
/* ilk ay peşin: çok sık değiştirmenin bedeli */
export function ekipAl(d, k, a) { const x = yuv(ekipÜcret(d, a.sv) / TAKSİT); if (d.kasa < x) return false; işlem(d, `${EKİP[k].ad}: ${a.ad}`, -x); d.ekip[k] = { sv: a.sv, ad: a.ad }; return true; }
export const ekipBırak = (d, k) => { delete d.ekip[k]; };

/* ---------- Yönetim ----------
   d.güven 0-100, ekrandaki "Yönetim" barı; sıfırda hocanın görevi biter (d.kovuldu).
   d.hedef = { y: ligdeki sıra, çık: yükselmek şart mı, söz, kupa: Türkiye Kupası'nda varılacak tur (KUPA sırası, 6: kupayı almak), kSöz } */
const ORTA = 60, DEVAM = .55; /* DEVAM: ilk sezondan sonraki bütçelerin payı, kasada kalan para zaten durur */
/* yönetimin sezon başında masaya koyduğu hedefler, büyükten küçüğe: [hedef, bütçe (milyon ₺, 2. Lig ölçüsüyle)]; ö: kadronun gücüne göre istedikleri */
export function hedefler(d) {
  const G = ligdekiGüç(d), biz = d.kadro.length ? d.onbir.reduce((a, i) => a + (d.kadro[i]?.g || 0), 0) / 11 : 60, yer = 1 + G.filter(g => g > biz + .5).length, n = G.length + 1, k = LİG[d.lig], kal = { y: n - düşenSayı(d.lig, n), söz: `${k.kısa}'de kal` };
  const L = d.lig == 's' ? [[{ y: 1, söz: 'Süper Lig\'de şampiyon ol' }, 30], [{ y: 4, söz: 'İlk 4\'e gir, Avrupa\'ya git' }, 23], [{ y: 10, söz: 'İlk 10\'da bitir' }, 16], [kal, 11]] : [[{ y: 1, çık: 1, söz: `${k.üstAd}'e yüksel` }, 26], [{ y: k.po[1], söz: 'Play-off\'a kal' }, 18], [kal, 11]];
  return { L, ö: d.lig == 's' ? (yer <= 2 ? 0 : yer <= 6 ? 1 : yer <= 11 ? 2 : 3) : yer <= 3 ? 0 : yer <= 8 ? 1 : 2 };
}
const ligdekiGüç = d => Object.values(d.takım).filter(t => t.lig == d.lig && t.ad != BİZ).map(t => t.güç);
/* Türkiye Kupası hedefleri: [tur, söz, bütçe] */
export const kupaHedef = d => ({ 2: [[3, 'Çeyrek finale çık', 4], [2, 'Son 16\'ya kal', 2], [0, 'Kupa öncelik değil', 0]], 1: [[4, 'Yarı finale çık', 5], [3, 'Çeyrek finale çık', 2.5], [0, 'Kupa öncelik değil', 0]], s: [[6, 'Kupayı kazan', 6], [4, 'Yarı finale çık', 3], [3, 'Çeyrek finale çık', 1]] })[ligK(d)];
export const hedefBütçe = (d, m) => yuv(m * M * ÖLÇÜ(d) * (d.geçmiş.length ? DEVAM * (.76 + (d.güven ?? ORTA) / 250) : 1));
export const toplantıVar = d => d.toplandı != d.yıl && d.aşama == 'lig' && !d.hafta && !d.kupa?.geçmiş.length;
/* toplantı bitti. i, j: seçilen lig ve kupa hedefi. İstenenden azına razı olan güven kaybeder, fazlasını üstlenen kazanır */
export function hedefSeç(d, i, j) {
  const { L, ö } = hedefler(d), [h, m] = L[i], [kupa, kSöz, km] = kupaHedef(d)[j]; d.hedef = { ...h, kupa, kSöz }; işlem(d, `Sezon bütçesi (${h.söz})`, hedefBütçe(d, m)); if (km) işlem(d, `Türkiye Kupası bütçesi (${kSöz})`, hedefBütçe(d, km)); güvenEkle(d, sınır((ö - i) * 5, -9, 6)); d.toplandı = d.yıl;
}
/* toplantı yapılmadan geçilen sezon: yönetimin kendi isteği geçerli olur */
export function hedefKoy(d) { const { L, ö } = hedefler(d), [kupa, kSöz] = kupaHedef(d)[1]; d.hedef = { ...L[ö][0], kupa, kSöz }; }
export const güvenEkle = (d, x) => (d.güven = Math.round(sınır((d.güven ?? ORTA) + x, 0, 100) * 10) / 10);
export const güvenSöz = g => (g >= 80 ? ['Sana sonuna kadar güveniyorlar', 1] : g >= 60 ? ['Gidişattan memnunlar', 1] : g >= 42 ? ['Bekleyip görüyorlar', 0] : g >= 22 ? ['Sabırları azalıyor', -1] : ['Koltuğun sallanıyor', -1]);
/* maçtan sonra. m: { fark, kupa }, f: rakip bizden ne kadar güçlüydü */
export function güvenMaç(d, m, f = 0) {
  if (m.avrupa) return güvenEkle(d, m.fark > 0 ? 3 : m.fark ? -1 : 1);
  if (m.kupa) { const k = d.kupa, h = d.hedef?.kupa || 0, tur = k.geçmiş.length; return güvenEkle(d, k.bitti == 'kazandı' ? 15 : m.fark > 0 ? (tur == h ? 7 : 2) : tur - 1 < h ? -6 : -1); }
  d.kayıpS = m.fark < 0 ? (d.kayıpS || 0) + 1 : 0; güvenEkle(d, (m.fark > 0 ? 3.4 : m.fark ? -3.4 : -.3) + sınır(f * .2, -1.4, 1.6) - (d.kayıpS > 3 ? 3 : 0));
  /* sıraya göre bir ortası var: hedefin üstündeyken yükselir, altındayken düşer */
  if (d.aşama == 'lig' && d.hafta >= 5) { const y = durum(d).findIndex(x => x.t == BİZ) + 1, u = d.hedef.y - y + (d.hedef.çık ? 3 : 0), orta = ORTA + sınır(u * 3.5 + Math.min(0, u + 4) * 4.5, -90, 32); güvenEkle(d, (orta - d.güven) * .07); }
}
/* sezon hedefi tuttu mu; güven de buna göre değişir. Koltukta kalan yeni sezona en az 35 ile başlar */
export function hedefSonuç(d, son) { const t = son == 'çıktı' || son == 'şampiyon' || (!d.hedef.çık && d.yer <= d.hedef.y); güvenEkle(d, son == 'düştü' ? -30 : son == 'çıktı' || son == 'şampiyon' ? 20 : t ? 12 : -4 - Math.min(14, (d.yer - d.hedef.y) * 1.1)); if (d.güven > 0) d.güven = Math.max(35, d.güven); return t; }
/* bar sıfırlandıysa hoca gönderilir; kayıt durur, kariyerin özeti görülür */
export function kovBak(d) { if (d.kovuldu || (d.güven ?? ORTA) > 0) return false; if (d.aşama == 'lig' && d.hafta < 8) { d.güven = 4; return false; } /* ilk haftalarda beklenir */ d.kovuldu = { yıl: d.yıl, lig: LİG[d.lig].kısa, hafta: d.hafta, yer: d.aşama == 'bitti' ? d.yer : d.hafta ? durum(d).findIndex(x => x.t == BİZ) + 1 : 0, bitti: d.aşama == 'bitti' ? 1 : 0 }; return true; }
/* yönetimden istekler: her biri sezonda bir kez */
export const İSTEK = {
  para: { ad: 'Ek transfer bütçesi iste', ik: 'para', g: 55, et: d => `Kabul ederlerse ${para(3 * M * ÖLÇÜ(d))}, Yönetim barı −8` },
  tesis: { ad: 'Tesis için destek iste', ik: 'bina', g: 60, et: () => 'Sıradaki inşaat %30 ucuz, Yönetim barı −5' },
  sabır: { ad: 'Biraz sabır iste', ik: 'sohbet', g: 0, en: 45, et: () => 'Yönetim barı +8. Yalnız bar düşükken' },
};
export const istendi = (d, k) => d.istek?.[k] == d.yıl;
export function iste(d, k) {
  const Q = İSTEK[k]; (d.istek ||= {})[k] = d.yıl; if ((d.güven ?? 60) < Q.g) { güvenEkle(d, -3); return [false, 'Şimdi sırası değil dediler. Önce sonuç bekliyorlar.']; }
  if (k == 'para') { işlem(d, 'Yönetimden ek bütçe', 3 * M * ÖLÇÜ(d)); güvenEkle(d, -8); return [true, `${para(3 * M * ÖLÇÜ(d))} kasaya girdi. Karşılığını sahada bekliyorlar.`]; }
  if (k == 'tesis') { d.destek = 1; güvenEkle(d, -5); return [true, 'Sıradaki inşaatın %30\'unu yönetim ödeyecek.']; } güvenEkle(d, 8); return [true, 'Birkaç hafta daha bekleyeceklerini söylediler.'];
}

/* ---------- Kupa odası ve itibar ----------  kupalar geçmiş sezonlardan okunur */
export const KUPALAR = { '2. Lig': ['2. Lig şampiyonluğu', 'yeşil', 3], '1. Lig': ['1. Lig şampiyonluğu', 'gümüş', 6], 'Süper Lig': ['Süper Lig şampiyonluğu', 'altın', 14], tk: ['Türkiye Kupası', 'altın', 8], kl: ['Konferans Ligi', 'gümüş', 14], al: ['Avrupa Ligi', 'altın', 18], şl: ['Şampiyonlar Ligi', 'altın', 26] };
export function kupalar(d) { const L = []; for (const g of d.geçmiş) { if (g.yer == 1) L.push({ k: g.lig, yıl: g.yıl }); if (g.tk) L.push({ k: 'tk', yıl: g.yıl }); if (g.av) L.push({ k: g.av, yıl: g.yıl }); } if (d.kupa?.bitti == 'kazandı') L.push({ k: 'tk', yıl: d.yıl }); if (d.avr?.bitti == 'kazandı') L.push({ k: d.avr.k, yıl: d.yıl }); if (d.aşama == 'bitti' && d.yer == 1) L.push({ k: LİG[d.lig].kısa, yıl: d.yıl }); return L; }
export const itibar = d => sınır(({ 2: 16, 1: 36, s: 56 })[ligK(d)] + kupalar(d).reduce((a, q) => a + KUPALAR[q.k][2], 0) * .6 + ((d.güven ?? 60) - 50) / 12, 5, 100);
export const itibarAd = x => (x < 26 ? 'Bölgesel' : x < 46 ? 'Tanınan' : x < 66 ? 'Ülkece bilinen' : x < 84 ? 'Güçlü' : 'Avrupa çapında');
export const sponsor = d => yuv(1.2 * M * ÖLÇÜ(d) * (.86 + itibar(d) / 130));
/* rekorlar: maç, galibiyet serisi, en farklı galibiyet, bütün kariyerin golcüleri */
export function rekorYaz(d, m, bilgi) {
  const R = d.rek ||= { gol: {} }; R.o = (R.o || 0) + 1; const f = m.sk[0] - m.sk[1]; R[f > 0 ? 'g' : f ? 'm' : 'b'] = (R[f > 0 ? 'g' : f ? 'm' : 'b'] || 0) + 1; R.a = (R.a || 0) + m.sk[0]; R.y = (R.y || 0) + m.sk[1];
  R.ş = f > 0 ? (R.ş || 0) + 1 : 0; if (R.ş > (R.seri || 0)) R.seri = R.ş; if (f > 0 && (!R.fark || f > R.fark.sk[0] - R.fark.sk[1])) R.fark = { sk: [...m.sk], t: m.rk, yıl: d.yıl };
  for (const i of bilgi.gol || []) { const o = d.kadro[i]; if (o) { const q = R.gol[o.id] ||= { ad: o.ad, n: 0 }; q.ad = o.ad; q.n++; } } const L = Object.entries(R.gol); if (L.length > 40) R.gol = Object.fromEntries(L.sort((a, b) => b[1].n - a[1].n).slice(0, 25));
}
export const golcüler = d => Object.values(d.rek?.gol || {}).sort((a, b) => b.n - a.n).slice(0, 5);

/* ---------- Kiraya verme ----------  d.kirada = [{ o: oyuncu, t: kulüp }]; sezon sonunda gelişmiş döner */
export function kirala(d, g) { const o = d.kadro.find(q => q.id == g.id); if (!o) return; işlem(d, `${o.ad} (kiraya verildi, ${g.t})`, g.x); delete o.satış; if (o.sz && o.sz.b <= d.yıl) o.sz.b = d.yıl + 1; gönder(d, g.id); (d.kirada ||= []).push({ o, t: g.t }); }
export function kiradanDön(d, r) { const L = []; for (const { o } of d.kirada || []) { const g = o.g; o.sez = 0; geliştir(o, Math.min(o.pot - o.g, (o.yaş <= 21 ? 2.4 : o.yaş <= 24 ? 1.5 : .5) + r() * 1.6)); o.mrl = 80; o.no = d.kadro.some(q => q.no == o.no) ? boşNo(d) : o.no; delete o.sk; d.kadro.push(o); L.push(o.g > g ? `${o.ad} (+${o.g - g})` : o.ad); } d.kirada = []; return L; }

/* ---------- Altyapı ----------  sezonda bir kez, ligin ilk yarısı biterken; kadroda yer varsa A takıma katılırlar */
const GMEV = ['KL', 'STP', 'STP', 'SĞB', 'SLB', 'DOS', 'OS', 'OS', 'OOS', 'SĞK', 'SLK', 'SF', 'SF'];
export function gençÇıkar(d, r) {
  const s = seviye(d, 'altyapı'), or = { 2: 51, 1: 58, s: 65 }[ligK(d)], L = [], var_ = new Set(d.kadro.map(o => o.ad)); for (let i = 0; i < genSayı(s) && d.kadro.length < EN_ÇOK; i++) {
    const [ad, kısa] = uydurAd(r, var_), g = Math.round(or + s * 1.3 + r() * 5), pot = Math.round(sınır(g + 6 + s * 2.6 + r() * 11, g + 3, 95)), yaş = 16 + (r() * 3 | 0), aynı = d.kadro.some(o => o.kısa == kısa), o = { id: 'a' + ++d.kimlik, ad, kısa: aynı ? `${ad[0]}. ${kısa}` : kısa, no: boşNo(d), m: seçR(r, GMEV), g, pot, yaş, gel: 0, sez: 0, mrl: 88, en: 100, gol: 0, asist: 0, sarı: 0, ceza: 0, gd: d.gün || 0, öz: 1 };
    d.kadro.push(o); L.push(o);
  } if (L.length) d.gençS = { yıl: d.yıl, L: L.map(o => o.id) }; return L;
}

/* ---------- Haftalık akış ----------  para girip çıkar, inşaat ilerler, yönetim düşünür. olay(ad, {…}): mesaj kutusuna düşer */
export function haftaKulüp(d, m, olay, r) {
  const gün = d.gün || 0; sözleşmeKur(d);
  if (gün % ÖDEME == 0) { işlem(d, 'Maaşlar', -yıllıkMaaş(d) / TAKSİT); const b = bakım(d); if (b) işlem(d, 'Tesis bakımı', -b / TAKSİT); }
  for (const y of [...d.yapı]) { if (gün < y.bit) { if (gün - y.baş == (y.bit - y.baş) >> 1 && !TESİS[y.k].std) olay('tesis', { yarı: 1 }); continue; } d.yapı = d.yapı.filter(q => q != y); d.tes[y.k] = seviye(d, y.k) + 1; olay(TESİS[y.k].std ? 'stadyum' : 'tesis', { k: y.k }); }
  if (m) güvenMaç(d, m, m.güçF || 0); if (d.kasa < 0) güvenEkle(d, -1.5); if (gün % 5 == 3 && (d.güven >= 60 || d.güven < 42) && r() < .6) olay('yonetimGuven');
  /* sözleşme hatırlatmaları: ligin ikinci yarısında sıklaşır */
  if (d.aşama == 'lig') { const B = bitenler(d).filter(o => o.ad != 'Altyapıdan genç' && !masaKapalı(d, o)); if (B.length && r() < (d.hafta > d.haftalar.length / 2 ? .36 : .12)) olay('sozlesmeBitiyor', { o: seçR(r, B) }); }
}
/* kasada sezon sonunda ne kalır: bugünkü gidişle */
export function sezonTahmin(d) {
  const n = d.haftalar.length, kal = d.aşama == 'lig' ? n - d.hafta : 0, ev = kal ? d.haftalar.slice(d.hafta).filter(h => h.some(x => x[0] == BİZ)).length : 0; return d.kasa + ev * seyirci(d).gelir + kal * .45 * .4 * M * ÖLÇÜ(d) + (kal / 4 | 0) * (sponsor(d) - yıllıkMaaş(d) / TAKSİT - bakım(d) / TAKSİT);
}
/* yeni sezon: lig değiştiyse bilet fiyatı o lige uyar, maaşlar sözleşmedeki maddeyle değişir; yeni hedef konur */
export function yeniSezonKulüp(d, eskiLig) { const ö = l => ({ s: 2, 1: 1 })[l] || 0, f = ö(d.lig) - ö(eskiLig); if (f) { d.bilet = uygunFiyat(d); for (const o of d.kadro) if (o.sz) o.sz.m = yuv(o.sz.m * (f > 0 ? 1.35 : .75)); } delete d.destek; altyapı(d); d.onbir = onBir(d.kadro, d.diz); hedefKoy(d); sözleşmeKur(d); }
