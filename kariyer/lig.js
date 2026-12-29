/* Sakaryaspor Kariyer: takımlar, fikstür, puan durumu, play-off ve sezon geçişi. Ekrana hiçbir şey çizmez. */

import { YABANCI } from './avtakim.js';
import { avrMaç } from './avrupa.js';

/* [ad, kısa ad, renk 1, renk 2, desen, güç]
   desen: 0 düz, 1 çubuklu, 2 yarım, 3 enine, 4 göğüs kuşağı, 5 çapraz.
   Güç, 2026-27 sezonunun Aralık ayındaki puan ortalamasından tahmin edildi. Renklerin bir kısmı da tahmin. */
const KIRMIZI = [
  ['Sakaryaspor', 'SAK', '#0c8a45', '#121715', 1, 66],
  ['52 Orduspor', 'ORD', '#5a2d91', '#ffffff', 0, 69],
  ['24 Erzincanspor', 'ERZ', '#c8102e', '#111111', 1, 68],
  ['Beyoğlu Yeni Çarşı', 'BYÇ', '#f2c200', '#1c1c1c', 4, 67],
  ['Ankara Demirspor', 'ADS', '#1c4fa1', '#0d1b3e', 1, 66],
  ['K.Maraş İstiklalspor', 'KİS', '#d3122a', '#ffffff', 0, 66],
  ['Adana 01 FK', 'A01', '#ef7d00', '#ffffff', 0, 64],
  ['Karacabey Belediyespor', 'KRC', '#1f9d55', '#ffffff', 3, 63],
  ['Kütahyaspor', 'KTH', '#1b3c8c', '#ffffff', 1, 63],
  ['1461 Trabzon', '146', '#7a1f3d', '#4aa3df', 1, 62],
  ['Ankaragücü', 'ANG', '#f5c400', '#13235b', 2, 61],
  ['Kırklarelispor', 'KIR', '#0f8f4d', '#ffffff', 0, 59],
  ['12 Bingölspor', 'BİN', '#2a62b8', '#ffffff', 5, 59],
  ['Fethiyespor', 'FET', '#1e56a8', '#ffffff', 3, 59],
  ['İnegölspor', 'İNE', '#86152b', '#ffffff', 1, 56],
  ['Serikspor', 'SER', '#16934a', '#f4d21f', 0, 55],
  ['İskenderunspor', 'İSK', '#ee6b1a', '#1a4d9b', 2, 50],
];
const BEYAZ = [
  ['Elazığspor', 'ELZ', '#8c1531', '#ffffff', 1, 72], ['Muşspor', 'MUŞ', '#1f9d55', '#ffffff', 0, 70], ['Güzide Gebzespor', 'GEB', '#6b2c91', '#ffffff', 0, 70],
  ['Şanlıurfaspor', 'ŞUR', '#1f9d55', '#f4d21f', 1, 68], ['Aliağa Futbol', 'ALİ', '#1c4fa1', '#ffffff', 0, 67], ['İnegöl Kafkasspor', 'İKS', '#1f9d55', '#ffffff', 0, 65],
  ['Çorluspor 1947', 'ÇOR', '#c8102e', '#ffffff', 1, 63], ['Sebat Gençlikspor', 'SEB', '#c8102e', '#ffffff', 0, 62], ['68 Aksaray Belediyespor', 'AKS', '#1f9d55', '#ffffff', 0, 62],
  ['Erbaaspor', 'ERB', '#1c4fa1', '#ffffff', 0, 62], ['Ankaraspor', 'ANK', '#1b3c8c', '#ffffff', 0, 61], ['Somaspor', 'SOM', '#111111', '#ffffff', 1, 59],
  ['Isparta 32', 'ISP', '#c2185b', '#1f9d55', 1, 59], ['Menemen FK', 'MEN', '#f4c300', '#1b3c8c', 0, 59], ['Adana Demirspor', 'ADD', '#2f6fc4', '#14264f', 1, 58],
  ['Kastamonuspor', 'KAS', '#c8102e', '#111111', 1, 53], ['Hatayspor', 'HAT', '#86152b', '#ffffff', 0, 52], ['Arnavutköy Belediyespor', 'ARN', '#1f9d55', '#ffffff', 0, 51],
];
const BİRİNCİ = [
  ['Batman Petrolspor', 'BAT', '#c8102e', '#ffffff', 0, 77], ['Bursaspor', 'BUR', '#0f9a48', '#ffffff', 3, 77], ['Mardin 1969', 'MAR', '#c8102e', '#1c4fa1', 1, 75],
  ['Antalyaspor', 'ANT', '#c8102e', '#ffffff', 0, 77], ['Kayserispor', 'KAY', '#c8102e', '#f4c300', 1, 77], ['Fatih Karagümrük', 'FKG', '#c8102e', '#111111', 1, 76],
  ['Bodrumspor', 'BOD', '#1f9d55', '#ffffff', 0, 76], ['Esenler Erokspor', 'ERO', '#f4c300', '#1f9d55', 0, 75], ['Pendikspor', 'PEN', '#c8102e', '#ffffff', 0, 74],
  ['Sivasspor', 'SİV', '#c8102e', '#ffffff', 1, 75], ['Iğdır FK', 'IĞD', '#1f9d55', '#ffffff', 0, 74], ['Bandırmaspor', 'BAN', '#86152b', '#ffffff', 0, 73],
  ['Boluspor', 'BOL', '#c8102e', '#ffffff', 0, 72], ['Keçiörengücü', 'KEÇ', '#5a2d91', '#ffffff', 0, 72], ['Manisa FK', 'MAN', '#111111', '#ffffff', 1, 72],
  ['Vanspor', 'VAN', '#c8102e', '#111111', 1, 72], ['Sarıyer', 'SAR', '#1b3c8c', '#ffffff', 0, 71], ['İstanbulspor', 'İST', '#f4c300', '#111111', 1, 71],
  ['Ümraniyespor', 'ÜMR', '#c8102e', '#ffffff', 0, 70], ['Muğlaspor', 'MUĞ', '#1f9d55', '#ffffff', 0, 69],
];
const SÜPER = [
  ['Galatasaray', 'GS', '#a32638', '#fdb912', 2, 92], ['Fenerbahçe', 'FB', '#ffed00', '#163962', 1, 91], ['Beşiktaş', 'BJK', '#111111', '#ffffff', 1, 88], ['Trabzonspor', 'TS', '#7a1f3d', '#4aa3df', 1, 87],
  ['Başakşehir', 'BAŞ', '#ef7d00', '#13235b', 0, 85], ['Samsunspor', 'SAM', '#c8102e', '#ffffff', 0, 84], ['Göztepe', 'GÖZ', '#f4c300', '#c8102e', 1, 83], ['Rizespor', 'RİZ', '#0f8f4d', '#1c4fa1', 1, 81],
  ['Gaziantep FK', 'GFK', '#c8102e', '#111111', 1, 81], ['Konyaspor', 'KON', '#0f8f4d', '#ffffff', 0, 81], ['Alanyaspor', 'ALN', '#ef7d00', '#0f8f4d', 0, 81], ['Kocaelispor', 'KOC', '#0f8f4d', '#111111', 1, 81],
  ['Kasımpaşa', 'KSM', '#1b3c8c', '#ffffff', 0, 80], ['Gençlerbirliği', 'GEN', '#c8102e', '#111111', 1, 80], ['Eyüpspor', 'EYP', '#6b2c91', '#f4c300', 0, 79], ['Çorum FK', 'ÇRM', '#c8102e', '#111111', 0, 79],
  ['Erzurumspor', 'ERZ', '#1c4fa1', '#ffffff', 0, 79], ['Amedspor', 'AMD', '#0f8f4d', '#c8102e', 0, 79],
];
const ÜÇÜNCÜ = [
  ['Eskişehirspor', 'ESK', '#c8102e', '#111111', 1, 59], ['Altay', 'ALT', '#111111', '#ffffff', 1, 58], ['Karşıyaka', 'KSK', '#0f8f4d', '#c8102e', 1, 59], ['Adanaspor', 'ADA', '#ef7d00', '#ffffff', 0, 57],
  ['Balıkesirspor', 'BAL', '#c8102e', '#ffffff', 0, 57], ['Yeni Malatyaspor', 'YMS', '#111111', '#f4c300', 1, 56], ['Zonguldakspor', 'ZON', '#c8102e', '#1b3c8c', 1, 57], ['Düzcespor', 'DÜZ', '#c8102e', '#1c4fa1', 0, 57],
  ['Orduspor 1967', 'O67', '#5a2d91', '#ffffff', 1, 57], ['Bucaspor 1928', 'BUC', '#f4c300', '#13235b', 0, 57], ['Uşakspor', 'UŞK', '#c8102e', '#111111', 1, 55], ['Pazarspor', 'PAZ', '#1c4fa1', '#ffffff', 0, 55],
  ['Diyarbekirspor', 'DYB', '#c8102e', '#0f8f4d', 1, 56], ['Yeni Mersin İdmanyurdu', 'MİY', '#c8102e', '#1b3c8c', 1, 57], ['Tokat Belediyespor', 'TOK', '#c8102e', '#ffffff', 0, 55], ['Karaman FK', 'KRM', '#1c4fa1', '#f4c300', 0, 56],
  ['Yalova FK 77', 'YAL', '#0f8f4d', '#ffffff', 0, 55], ['Kırşehir Futbol', 'KRŞ', '#0f8f4d', '#ffffff', 1, 55], ['Osmaniyespor', 'OSM', '#f4c300', '#111111', 0, 54], ['Denizli İdmanyurdu', 'DİY', '#0f8f4d', '#111111', 0, 55],
];
/* Reytingler (kullanıcı, 25 Aralık 2026): ölçü Sakaryaspor. İlk 11'i 65-70, yedekleri 55-65; Kırmızı Grup'un 6. kadrosu. Takımlar arasındaki sıra puan ortalamasından. */
const reyting = (g, lig) => Math.round((lig == 's' ? 78 + (g - 79) * .78 : lig == '1' ? 71 + (g - 69) * .8 : lig == '3' ? g + 1 : 56 + (g - 50) * .81) * 10) / 10;
const TABAN = { 3: 57, '2k': 65, '2b': 65, 1: 74, s: 81 };
const yap = (l, lig) => l.map(([ad, kısa, r1, r2, desen, güç]) => ({ ad, kısa, r1, r2, desen, güç: reyting(güç, lig), lig }));

export const BİZ = 'Sakaryaspor';
/* ligdeki takım ya da Avrupa'daki yabancı */
export const takımOku = (d, ad) => d.takım[ad] || YABANCI[ad];

/* Kurallar TFF'nin 2026-27 statülerinden: direkt çıkan, play-off'a giren, düşen */
export const LİG = {
  '2k': { ad: '2. Lig Kırmızı Grup', kısa: '2. Lig', direkt: 1, po: [2, 5], düşen: 3, üst: '1', üstAd: '1. Lig', altAd: '3. Lig' },
  '2b': { ad: '2. Lig Beyaz Grup', kısa: '2. Lig', direkt: 1, po: [2, 5], düşen: 3, üst: '1', üstAd: '1. Lig', altAd: '3. Lig' },
  '1': { ad: '1. Lig', kısa: '1. Lig', direkt: 2, po: [3, 7], düşen: 4, üst: 's', üstAd: 'Süper Lig', altAd: '2. Lig' },
  's': { ad: 'Süper Lig', kısa: 'Süper Lig', direkt: 0, po: null, düşen: 3, altAd: '1. Lig' },
};
/* 17 takımlı grupta 16. ve 17. düşer */
export const düşenSayı = (lig, n) => (lig[0] == '2' && n < 18 ? n - 15 : LİG[lig].düşen);

export const MEVKİ = { KL: 'Kaleci', SĞB: 'Sağ bek', STP: 'Stoper', SLB: 'Sol bek', DOS: 'Ön libero', OS: 'Orta saha', OOS: 'On numara', SĞK: 'Sağ kanat', SLK: 'Sol kanat', SF: 'Santrfor' };
const BÖLGE = { KL: 'K', SĞB: 'D', STP: 'D', SLB: 'D', DOS: 'O', OS: 'O', OOS: 'O', SĞK: 'H', SLK: 'H', SF: 'H' };
export const bölge = m => BÖLGE[m];

/* Dizilişler: [mevki, boy 0-1, en -1..1 (sağ artı)] */
export const DİZİLİŞ = {
  '4-3-3': [['KL', .03, 0], ['SĞB', .25, .78], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .25, -.78], ['DOS', .38, 0], ['OS', .49, .42], ['OS', .49, -.42], ['SĞK', .7, .76], ['SF', .77, 0], ['SLK', .7, -.76]],
  '4-4-2': [['KL', .03, 0], ['SĞB', .25, .78], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .25, -.78], ['OS', .44, .24], ['OS', .44, -.24], ['SĞK', .54, .8], ['SLK', .54, -.8], ['SF', .75, .22], ['SF', .72, -.24]],
  '4-2-3-1': [['KL', .03, 0], ['SĞB', .25, .78], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .25, -.78], ['DOS', .4, .26], ['DOS', .4, -.26], ['OOS', .6, 0], ['SĞK', .63, .74], ['SF', .78, 0], ['SLK', .63, -.74]],
  '3-5-2': [['KL', .03, 0], ['STP', .19, .42], ['STP', .17, 0], ['STP', .19, -.42], ['SĞB', .46, .86], ['DOS', .4, 0], ['OS', .5, .34], ['OS', .5, -.34], ['SLB', .46, -.86], ['SF', .75, .22], ['SF', .74, -.24]],
  '4-1-4-1': [['KL', .03, 0], ['SĞB', .25, .78], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .25, -.78], ['DOS', .36, 0], ['OS', .54, .27], ['OS', .54, -.27], ['SĞK', .58, .78], ['SLK', .58, -.78], ['SF', .78, 0]],
  '4-3-1-2': [['KL', .03, 0], ['SĞB', .26, .8], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .26, -.8], ['DOS', .39, 0], ['OS', .46, .46], ['OS', .46, -.46], ['OOS', .61, 0], ['SF', .77, .26], ['SF', .76, -.26]],
  '4-4-1-1': [['KL', .03, 0], ['SĞB', .25, .78], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .25, -.78], ['OS', .43, .24], ['OS', .43, -.24], ['SĞK', .52, .8], ['SLK', .52, -.8], ['OOS', .64, .08], ['SF', .78, -.05]],
  '4-2-2-2': [['KL', .03, 0], ['SĞB', .27, .8], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .27, -.8], ['DOS', .4, .26], ['DOS', .4, -.26], ['OOS', .6, .54], ['OOS', .6, -.54], ['SF', .77, .2], ['SF', .76, -.2]],
  '3-4-3': [['KL', .03, 0], ['STP', .19, .42], ['STP', .17, 0], ['STP', .19, -.42], ['SĞB', .46, .84], ['OS', .44, .25], ['OS', .44, -.25], ['SLB', .46, -.84], ['SĞK', .69, .66], ['SF', .77, 0], ['SLK', .69, -.66]],
  '5-3-2': [['KL', .03, 0], ['SĞB', .29, .84], ['STP', .19, .42], ['STP', .17, 0], ['STP', .19, -.42], ['SLB', .29, -.84], ['DOS', .4, 0], ['OS', .49, .42], ['OS', .49, -.42], ['SF', .75, .22], ['SF', .73, -.24]],
  '5-4-1': [['KL', .03, 0], ['SĞB', .27, .84], ['STP', .19, .42], ['STP', .17, 0], ['STP', .19, -.42], ['SLB', .27, -.84], ['OS', .43, .24], ['OS', .43, -.24], ['SĞK', .54, .72], ['SLK', .54, -.72], ['SF', .76, 0]],
  '4-2-4': [['KL', .03, 0], ['SĞB', .27, .8], ['STP', .19, .27], ['STP', .19, -.27], ['SLB', .27, -.8], ['OS', .44, .26], ['OS', .44, -.26], ['SĞK', .69, .78], ['SF', .78, .22], ['SF', .77, -.22], ['SLK', .69, -.78]],
};

/* ---------- Rastgele: tohumlu, kayıttan aynı devam eder ---------- */
export const zar = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const sınır = (x, a, b) => Math.min(b, Math.max(a, x));
export const karıştır = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Sakaryaspor kadrosu: Maçkolik, 24 Aralık 2026. İlk 11 bu sezon en çok ilk 11 çıkanlar.
   [ad, kısa ad, mevki, forma no, yaş, reyting, potansiyel]. Reytingler ve potansiyeller oyunun kendi tahmini. ---------- */
const KADRO = [
  ['Göktuğ Baytekin', 'Baytekin', 'KL', 1, 22, 66, 77], ['Salih Sarıkaya', 'Sarıkaya', 'SĞB', 17, 29, 66, 67], ['Yalçın Kılınç', 'Kılınç', 'STP', 4, 38, 67, 67], ['Evren Korkmaz', 'Korkmaz', 'STP', 23, 30, 67, 68], ['Muhammet Çakı', 'Çakı', 'SLB', 3, 27, 67, 70],
  ['Barış Sağır', 'Sağır', 'DOS', 94, 32, 67, 68], ['Serkan Odabaşoğlu', 'Odabaşoğlu', 'DOS', 5, 32, 67, 68], ['Hakkı Türker', 'Türker', 'OOS', 14, 27, 69, 72], ['İlhan Depe', 'Depe', 'SĞK', 11, 34, 69, 69], ['Kerim Frei', 'Frei', 'SLK', 10, 33, 69, 69], ['Berk İsmail Ünsal', 'Ünsal', 'SF', 9, 32, 70, 70],
  ['İbrahim Demir', 'İ. Demir', 'KL', 13, 31, 60, 61], ['Ayberk Açıkgöz', 'A. Açıkgöz', 'SĞB', 77, 20, 57, 73], ['Gökhan Akkan', 'Akkan', 'STP', 33, 28, 65, 67], ['Özgür Çoban', 'Çoban', 'STP', 28, 20, 57, 74], ['Abdülkerim Canlı', 'Canlı', 'DOS', 16, 29, 63, 65], ['Muhammet Özbaskıcı', 'Özbaskıcı', 'OS', 20, 21, 63, 75], ['Mert Akoğlu', 'Akoğlu', 'OS', 44, 22, 61, 72],
  ['Mertcan Açıkgöz', 'M. Açıkgöz', 'SĞK', 37, 27, 65, 68], ['Yasin Eratilla', 'Eratilla', 'SĞK', 22, 23, 63, 72], ['Hasan Bilal', 'Bilal', 'SLK', 18, 29, 64, 66], ['Uğur Can', 'Can', 'SF', 7, 31, 65, 66], ['Erdem Dağlı', 'Dağlı', 'SF', 19, 19, 56, 75], ['Yunus Emre Tekerci', 'Tekerci', 'SF', 45, 19, 55, 73],
];
export const bizimKadro = () => KADRO.map(([ad, kısa, m, no, yaş, g, pot]) => ({ id: 'k' + no, ad, kısa, no, m, g, pot, yaş, gel: 0, sez: 0, mrl: 70, en: 100, gol: 0, asist: 0, sarı: 0, ceza: 0 }));

/* ---------- Rakip kadrosu: isim yok, forma numarası var ---------- */
const NUM = [['KL', 1], ['SĞB', 2], ['STP', 4], ['STP', 5], ['SLB', 3], ['DOS', 6], ['OS', 8], ['OS', 14], ['SĞK', 7], ['SF', 9], ['SLK', 11], ['OOS', 10],
  ['KL', 25], ['STP', 15], ['SĞB', 22], ['SLB', 33], ['DOS', 16], ['OS', 20], ['SĞK', 17], ['SLK', 21], ['SF', 19], ['SF', 99]];
export function kadroKur(güç, r) {
  return NUM.map(([m, no], i) => ({ no, m, g: Math.round(sınır(güç + (i < 11 ? .6 : i == 11 ? 0 : -6) + (r() * 6 - 3), 40, 97)), yaş: 18 + (r() * 16 | 0), en: 100, gol: 0, asist: 0, sarı: 0, ceza: 0 }));
}
/* Mevkiye uygun en iyi on bir */
const UYUM = { SĞB: ['SLB', 'STP'], SLB: ['SĞB', 'STP'], STP: ['DOS', 'SĞB', 'SLB'], DOS: ['OS', 'STP', 'OOS'], OS: ['DOS', 'OOS'], OOS: ['OS', 'SF', 'SĞK', 'SLK'], SĞK: ['SLK', 'OOS', 'SF'], SLK: ['SĞK', 'OOS', 'SF'], SF: ['OOS', 'SĞK', 'SLK'], KL: [] };
export const uyum = (o, m) => (o.m == m ? 1 : UYUM[m].includes(o.m) ? .93 : (o.m == 'KL') != (m == 'KL') ? .45 : .82);
export const hazır = o => !o.ceza && !o.sk;
export function onBir(kadro, diz) {
  const boş = new Set(kadro.map((_, i) => i).filter(i => hazır(kadro[i])));
  const puan = (i, m) => kadro[i].g * uyum(kadro[i], m) ** 2.5 * (.8 + .2 * kadro[i].en / 100); /* önce asıl mevkisi */
  return DİZİLİŞ[diz].map(([m]) => { let b = -1, p = -1; for (const i of boş) { const q = puan(i, m); if (q > p) { p = q; b = i; } } boş.delete(b); return b; });
}
export function kadroGüç(kadro, onbir, diz) {
  let t = 0; DİZİLİŞ[diz].forEach(([m], i) => { const o = kadro[onbir[i]]; t += o ? formda(o) * uyum(o, m) * (.92 + .08 * o.en / 100) : 40; }); return t / 11;
}

/* ---------- Fikstür: çift devre, çember yöntemi. Tek sayıda takımda her hafta biri dinlenir ---------- */
export function fikstür(takımlar, r) { const ilk = çember(karıştır([...takımlar], r)); return [...ilk, ...ilk.map(h => h.map(([e, d]) => [d, e]))]; }
/* tek devre; ilk takım 1. hafta listenin sonuncusuyla, 2. hafta sondan ikincisiyle oynar */
export function çember(takımlar) {
  const a = [...takımlar]; if (a.length % 2) a.push(null);
  const n = a.length, ilk = [];
  for (let h = 0; h < n - 1; h++) {
    const m = [];
    for (let i = 0; i < n / 2; i++) { let e = a[i], d = a[n - 1 - i]; if (i == 0 ? h % 2 : i % 2) [e, d] = [d, e]; if (e != null && d != null) m.push([e, d]); }
    ilk.push(m); a.splice(1, 0, a.pop());
  }
  return ilk;
}

/* ---------- Maç sonucu tahmini ---------- */
const poisson = (l, r) => { let k = 0, p = Math.exp(-l), s = p; const u = r(); while (u > s && k < 9) { k++; p *= l / k; s += p; } return k; };
export function hızlıMaç(ge, gd, r, tarafsız = false, çarpan = 1) {
  const f = (ge - gd) / 14, ev = tarafsız ? 0 : .13;
  return [poisson(1.3 * Math.exp(f + ev) * çarpan, r), poisson(1.3 * Math.exp(-f - ev) * çarpan, r)];
}

/* ---------- Puan durumu. Eşit puanda TFF sırası: ikili puan, ikili averaj, ikili gol, genel averaj, atılan gol ---------- */
export function tablo(takımlar, haftalar, sonuç) {
  const T = new Map(takımlar.map(t => [t, { t, o: 0, g: 0, b: 0, m: 0, a: 0, y: 0, p: 0, f: [] }])), maç = [];
  haftalar.forEach((h, i) => h.forEach(([e, d], j) => {
    const s = sonuç[i] && sonuç[i][j]; if (!s) return; const E = T.get(e), D = T.get(d); maç.push([e, d, s[0], s[1]]);
    E.o++; D.o++; E.a += s[0]; E.y += s[1]; D.a += s[1]; D.y += s[0];
    const k = Math.sign(s[0] - s[1]); if (k > 0) { E.g++; E.p += 3; D.m++; } else if (k < 0) { D.g++; D.p += 3; E.m++; } else { E.b++; D.b++; E.p++; D.p++; }
    E.f.push('MBG'[k + 1]); D.f.push('GBM'[k + 1]);
  }));
  const L = [...T.values()].sort((x, y) => y.p - x.p), son = [];
  for (let i = 0; i < L.length;) {
    let j = i; while (j < L.length && L[j].p == L[i].p) j++;
    const G = L.slice(i, j), S = new Set(G.map(x => x.t)), k = new Map(G.map(x => [x.t, [0, 0, 0]]));
    const ik = maç.filter(([e, d]) => S.has(e) && S.has(d));
    if (G.length > 1 && ik.length == G.length * (G.length - 1)) for (const [e, d, a, b] of ik) { const E = k.get(e), D = k.get(d); E[0] += a > b ? 3 : a == b ? 1 : 0; D[0] += b > a ? 3 : a == b ? 1 : 0; E[1] += a - b; D[1] += b - a; E[2] += a; D[2] += b; }
    G.sort((x, y) => { const a = k.get(x.t), b = k.get(y.t); return b[0] - a[0] || b[1] - a[1] || b[2] - a[2] || (y.a - y.y) - (x.a - x.y) || y.a - x.a || x.t.localeCompare(y.t, 'tr'); });
    son.push(...G); i = j;
  }
  return son;
}

/* ---------- Dünya ve sezon ---------- */
export function yeniKariyer(tohum = Date.now() & 0x7fffffff) {
  const d = { v: 3, tohum, sayaç: 0, yıl: 2026, takım: {}, kadro: [], diz: '4-2-3-1', oyun: 'dengeli', onbir: [], geçmiş: [], zorluk: 'pro', devre: 2 };
  takımlar(d); d.kadro = bizimKadro(); d.onbir = onBir(d.kadro, d.diz); paraKur(d); sezonBaşlat(d); return d;
}
const takımlar = d => { for (const [l, k] of [[KIRMIZI, '2k'], [BEYAZ, '2b'], [BİRİNCİ, '1'], [SÜPER, 's'], [ÜÇÜNCÜ, '3']]) for (const t of yap(l, k)) d.takım[t.ad] = t; };
const paraKur = d => Object.assign(d, { kasa: 20e6, işlem: [], gelen: [], olay: null, haber: [], havuz: [], havuzH: -1, kimlik: 100 });
/* eski kayıtlar. 1: isimsiz kadro. 2: 74-88 arası reytingler; sezon, puan durumu ve gelişim kalır, ölçü değişir */
export function kayıtYenile(d) {
  d.zorluk = { kolay: 'amatör', normal: 'pro', zor: 'dünya' }[d.zorluk] || d.zorluk; delete d.puan; /* 1.1'den önce üç zorluk ve antrenman puanı vardı */
  if (d.v >= 3) { const k = d.kupa; if (k && !k.bitti && k.rakip == KUPADA_YOK) { const h = k.hafta; kupaÇek(d); if (h >= d.hafta) k.hafta = h; } return d; } const eski = d.kadro, ek = {}; for (const o of eski) (ek[o.m] ??= []).push(o); const ESKİ = { 'Göktuğ Baytekin': 82, 'Yalçın Kılınç': 84, 'Hakkı Türker': 85, 'İlhan Depe': 86, 'Kerim Frei': 86, 'Berk İsmail Ünsal': 88 };
  const yeni = {}; takımlar({ takım: yeni }); for (const t of Object.values(d.takım)) { const y = yeni[t.ad]; if (y) t.güç = t.lig == y.lig ? y.güç : TABAN[t.lig] + (y.güç - TABAN[y.lig]) * .6; }
  d.kadro = bizimKadro().map(o => { const e = d.v == 1 ? ek[o.m]?.shift() : eski.find(q => q.ad == o.ad); if (!e) return o; const art = d.v == 2 && ESKİ[o.ad] ? sınır(e.g - ESKİ[o.ad], 0, 8) : Math.min(4, d.geçmiş.length * 2); return { ...o, yaş: Math.max(o.yaş, e.yaş || 0), gol: e.gol, asist: e.asist, sarı: e.sarı, ceza: e.ceza || 0, en: e.en, g: o.g + art, pot: Math.max(o.pot, o.g + art) }; });
  if (!DİZİLİŞ[d.diz]) d.diz = '4-2-3-1'; d.onbir = onBir(d.kadro, d.diz); paraKur(d); d.kasa += d.geçmiş.length * 6e6; if (d.aşama == 'lig') kupaKur(d); d.v = 3; return d;
}
/* her çağrıda yeni tohum: kayıttan dönünce sıra bozulmaz */
export const zarla = d => zar((d.tohum + 7919 * ++d.sayaç) | 0);
export const ligdekiler = (d, l) => Object.values(d.takım).filter(t => t.lig == l).map(t => t.ad);
export function sezonBaşlat(d) {
  const lig = d.takım[BİZ].lig, tk = ligdekiler(d, lig);
  d.lig = lig; d.liste = tk; d.haftalar = fikstür(tk, zarla(d)); d.sonuç = []; d.hafta = 0; d.po = null; d.aşama = 'lig';
  for (const o of d.kadro) Object.assign(o, { gol: 0, asist: 0, sarı: 0, ceza: 0, en: 100, sez: 0, nt: [0, 0] });
  kupaKur(d); d.havuzH = -1; d.gelir = d.gider = 0;
}
export const durum = d => tablo(d.liste, d.haftalar, d.sonuç);
export const bizimMaç = (d, h = d.hafta) => { const H = d.haftalar[h]; return H ? H.findIndex(m => m.includes(BİZ)) : -1; };
export const güçOku = (d, ad) => (ad == BİZ ? kadroGüç(d.kadro, d.onbir, d.diz) : takımOku(d, ad).güç);

const avrVar = d => d.avr && !d.avr.bitti && d.avr.hafta === d.hafta;
/* sıradaki maç: {ev, dep, ad, bay, tarafsız, ilk, eleme, kupa: Türkiye Kupası, avr: Avrupa} */
export function sıradaki(d) {
  if (d.aşama == 'lig') { if (d.kupa?.hafta === d.hafta) return kupaMaç(d); if (avrVar(d)) return avrMaç(d); const i = bizimMaç(d); if (i < 0) return { bay: true }; const [ev, dep] = d.haftalar[d.hafta][i]; return { ev, dep, ad: `${d.hafta + 1}. hafta` }; }
  if (d.aşama == 'po') { const m = d.po.maç; return m ? { ...m } : null; }
  return null;
}
/* maçın tarihi: ligler ağustos sonunda başlar, mayıs ortasında biter; aralık sonunda üç hafta ara */
export function tarih(d, h = d.hafta) { const n = Math.max(2, d.haftalar.length), g = (d.aşama == 'po' ? 1.03 : Math.min(h, n - 1) / (n - 1)) * 245, t = new Date(d.yıl, 7, 23); t.setDate(t.getDate() + Math.round(g > 120 ? g + 21 : g)); return t; }
/* kupa ve Avrupa maçları hafta arasında oynanır */
export const maçTarihi = (d, s) => { const t = tarih(d); t.setDate(t.getDate() - (s.avr ? 4 : s.kupa ? 3 : 0)); return t; };
export const kışMı = (d, h) => [11, 0, 1].includes(tarih(d, h).getMonth());
/* kar yalnız aralık, ocak ve şubatta yağar; aynı maçta hep aynı hava. yağ: yağış, ört: başta yerdeki kar, dur: oyunun temizlik için durduğu dakika */
export function karMı(d, s) { if (s.kar) return s.kar; if (s.yağmur || d.aşama == 'po' || !kışMı(d)) return null; const r = zar(d.yıl * 971 + d.hafta * 57 + (s.kupa ? 13 : s.avr ? 29 : 0) + [...s.ev + s.dep].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)); r(); if (r() > .45) return null; const a = r(); return a < .4 ? { yağ: 1, ört: .3, dur: 16 + (r() * 50 | 0) } : { yağ: .3 + a * .35, ört: .08 + r() * .12, dur: 0 }; }
/* yağmur: kar yağmayan maçlarda, ayına göre; aynı maçta hep aynı hava. yağ: yağış 0-1, çamur: başta sahanın çamuru, art: maç boyunca eklenen */
const YAĞIŞ = [.4, .38, .36, .32, .28, .14, .08, .1, .22, .32, .38, .42];
export const HAVA = { yağmur: { yağ: .5, çamur: .14, art: .3 }, sağanak: { yağ: 1, çamur: .45, art: .5 } };
export function yağmurMu(d, s) { if (s.yağmur) return HAVA[s.yağmur]; if (karMı(d, s)) return null; const r = zar(d.yıl * 613 + d.hafta * 89 + (s.kupa ? 17 : s.avr ? 37 : 0) + [...s.ev + s.dep].reduce((a, c) => a * 33 + c.charCodeAt(0) | 0, 11)); r(); if (r() > YAĞIŞ[maçTarihi(d, s).getMonth()]) return null; return HAVA[r() < .45 ? 'sağanak' : 'yağmur']; }
/* VAR 1. Lig'de, Süper Lig'de ve kupada çeyrek finalden sonra var; 2. Lig'de yok */
export const VARmı = (d, s) => s.vr ?? (s.avr ? true : s.kupa ? d.kupa.tur >= 3 : d.lig[0] != '2');

/* haftayı bitir: bizim skor verilir, ötekiler hesaplanır */
export function haftaBitir(d, skor, öteki = null) { /* öteki: tahtada canlı izlenen maçların skorları, haftanın sırasıyla */
  const r = zarla(d), H = d.haftalar[d.hafta];
  d.sonuç[d.hafta] = H.map(([e, k], j) => ((e == BİZ || k == BİZ) && skor ? skor : öteki?.[j] || hızlıMaç(güçOku(d, e), güçOku(d, k), r)));
  d.hafta++;
  if (d.hafta >= d.haftalar.length) ligBitti(d);
}
/* ---------- Gelişim ----------
   Oyuncu maçta gelişir: sahada kaldığı süre, maçtaki notu, yaşı ve potansiyeli belirler. o.gel, sıradaki güce giden yolun ne kadarı dolu (0-1). Bir sezonda en çok 6. */
export const SEZON_EN = 6;
const YAŞ_HIZ = y => (y <= 19 ? .19 : y <= 21 ? .165 : y <= 23 ? .135 : y <= 25 ? .105 : y <= 27 ? .075 : y <= 29 ? .05 : y <= 31 ? .03 : y <= 33 ? .014 : .005);
/* tecrübe: potansiyeline varmış oyuncu da oynadıkça az az gelişir, iyi bir sezonda 1 güce yakın */
const TECRÜBE = o => (o.yaş <= 29 ? .024 : o.yaş <= 33 ? .018 : .011) * (o.g >= (o.pot || o.g) ? .7 : 1);
/* maç notu, 4 ile 10 arası: gol, asist, sonuç, kalesini gole kapatmak, kartlar */
function maçNotu(o, { gol, asist, sarı, kırmızı, fark, yenen }, r) {
  const b = bölge(o.m); let n = 6.3 + sınır(fark, -3, 3) * .17 + (r() + r() - 1) * .9 + Math.min(gol, 3) * .95 + asist * .6 - (sarı ? .3 : 0) - (kırmızı ? 1.6 : 0); if (yenen != null && (b == 'K' || b == 'D')) n += yenen ? -Math.max(0, yenen - 1) * .25 : .7;
  return Math.round(sınır(n, 4, 10) * 10) / 10;
}
export function geliştir(o, x) { if (o.g >= 97) return 0; x = Math.min(x, SEZON_EN - (o.sez || 0)); if (x <= 0) return 0; o.sez = (o.sez || 0) + x; o.gel = (o.gel || 0) + x; let n = 0; while (o.gel >= 1 - 1e-9) { o.gel = Math.max(0, o.gel - 1); o.g++; n++; } return n; }
export const moral = d => Math.round(d.kadro.reduce((a, o) => a + (o.mrl ?? 70), 0) / d.kadro.length);
export const moralEkle = (o, x) => (o.mrl = Math.round(sınır((o.mrl ?? 70) + x, 5, 100)));
/* morali yüksek oyuncu kendi gücünün biraz üstünde, düşük olan altında oynar: en çok 2 puan */
export const formda = o => o.g + sınır(((o.mrl ?? 70) - 65) / 17, -2, 2);
/* Maçtan sonra yorgunluk, cezalar, moral, maç notu ve gelişim. yenen: yediğimiz gol; oynandı: maçı kullanıcı kendisi oynadı. Dönen: gücü artanlar */
export function maçSonrası(d, { oynayan = d.onbir, gol = [], asist = [], sarı = [], kırmızı = [], fark = 0, yenen = null, oynandı = false, büyük = 0, pay = null, gel = 1 } = {}) {
  const r = zarla(d), art = [], n = (L, i) => L.filter(x => x == i).length; d.kadro.forEach((o, i) => { const oy = oynayan.includes(i), p = pay?.[i] ?? 1; if (o.ceza) o.ceza--; /* pay: maçın ne kadarını oynadı */ o.en = Math.round(sınır(oy ? o.en - (15 + r() * 9) * p + (100 - o.en + 18) * (.8 - .3 * p) : o.en + 25, 35, 100));
    moralEkle(o, (fark > 0 ? 3 : fark < 0 ? -3 : 0) * (büyük ? 1.7 : 1) + (oy ? 1 : -.8 - (o.g > 66 ? .7 : 0)) + n(gol, i) * 3 + n(asist, i) * 1.5 + (o.mrl < 60 ? 1 : o.mrl > 82 ? -1 : 0));
    delete o.not; delete o.sür; if (!oy) return; o.sür = Math.max(1, Math.round(90 * p)); o.not = maçNotu(o, { gol: n(gol, i), asist: n(asist, i), sarı: n(sarı, i), kırmızı: n(kırmızı, i), fark, yenen }, r); o.nt ||= [0, 0]; o.nt[0] += o.not; o.nt[1]++;
    const x = (YAŞ_HIZ(o.yaş) * sınır(((o.pot || o.g) - o.g) / 7, 0, 1.35) + TECRÜBE(o)) * p * sınır(.5 + (o.not - 6) * .33, .15, 1.6) * (.85 + (o.mrl ?? 70) / 470) * (oynandı ? 1.15 : 1) * gel; if (geliştir(o, x)) art.push({ kısa: o.kısa, g: o.g }); });
  for (const i of gol) if (d.kadro[i]) d.kadro[i].gol++; for (const i of asist) if (d.kadro[i]) d.kadro[i].asist++;
  for (const i of sarı) { const o = d.kadro[i]; if (o && ++o.sarı % 4 == 0) o.ceza = 1; } for (const i of kırmızı) if (d.kadro[i]) d.kadro[i].ceza = 2;
  onarOnBir(d); return art;
}
/* cezalı ya da sakat oyuncunun yerine uygun yedek */
export function onarOnBir(d) {
  DİZİLİŞ[d.diz].forEach(([m], i) => { const o = d.kadro[d.onbir[i]]; if (o && hazır(o)) return; let b = -1, p = -1; d.kadro.forEach((q, k) => { if (!hazır(q) || d.onbir.includes(k)) return; const s = q.g * uyum(q, m); if (s > p) { p = s; b = k; } }); if (b >= 0) d.onbir[i] = b; });
}
/* hızlı geçilen maçta golleri dağıt */
export function golDağıt(d, n) {
  const r = zarla(d), w = d.onbir.map((k, i) => ({ K: 0, D: .5, O: 1.6, H: 3.6 })[bölge(DİZİLİŞ[d.diz][i][0])] * d.kadro[k].g), t = w.reduce((a, b) => a + b, 0), seç = () => { let u = r() * t, i = 0; while (u > w[i]) u -= w[i++]; return d.onbir[Math.min(i, 10)]; };
  const gol = [], asist = []; for (let i = 0; i < n; i++) { const g = seç(); gol.push(g); const a = seç(); if (a != g) asist.push(a); } return { gol, asist };
}

/* ---------- Play-off ----------
   2. Lig: 2-5 ve 3-4 çift maç (ilk maç alt sıradakinin sahasında), sonra tarafsız sahada tek final.
   1. Lig: 4-7 ve 5-6 tek maç, kazananlar çift maç, sonra 3. ile tarafsız sahada tek final. */
function ligBitti(d) {
  const s = durum(d).map(x => x.t), k = LİG[d.lig], yer = s.indexOf(BİZ) + 1; d.sıra = s; d.yer = yer;
  if (k.po && yer >= k.po[0] && yer <= k.po[1]) { d.aşama = 'po'; poKur(d); } else { d.aşama = 'bitti'; }
}
const TUR2 = [{ ad: 'Play-off yarı final', çift: 1 }, { ad: 'Play-off finali', çift: 0, tarafsız: 1 }];
const TUR1 = [{ ad: 'Play-off ilk tur', çift: 0 }, { ad: 'Play-off yarı final', çift: 1 }, { ad: 'Play-off finali', çift: 0, tarafsız: 1 }];
export const turlar = d => (d.lig == '1' ? TUR1 : TUR2);
function poKur(d) {
  const s = d.sıra; d.po = { tur: 0, geçmiş: [] };
  if (d.lig == '1') { d.po.eş = [[s[3], s[6]], [s[4], s[5]]]; if (d.yer == 3) { poÖteki(d, 0); const a = poÖteki(d, 1); d.po.tur = 2; d.po.eş = [[BİZ, a]]; } }
  else d.po.eş = [[s[1], s[4]], [s[2], s[3]]];
  poMaç(d);
}
/* bizim olmadığımız eşleşmeleri çöz; 1. Lig'de 3. isek finale kadar hepsini */
function poÖteki(d, tur) {
  const r = zarla(d), k = d.po.eş.map(([a, b]) => poKazanan(d, a, b, r, turlar(d)[tur].çift, tur));
  if (tur == 0) { d.po.eş = [k.sort((x, y) => d.sıra.indexOf(x) - d.sıra.indexOf(y))]; return null; } return k[0];
}
function poKazanan(d, üst, alt, r, çift, tur) {
  const A = güçOku(d, üst), B = güçOku(d, alt); let a = 0, b = 0;
  if (çift) { const m = hızlıMaç(B, A, r); b += m[0]; a += m[1]; } const n = hızlıMaç(A, B, r, turlar(d)[tur].tarafsız); a += n[0]; b += n[1];
  const pen = a == b, kz = pen ? (r() < .5 ? üst : alt) : a > b ? üst : alt; d.po.geçmiş.push({ tur, üst, alt, a, b, pen, kz }); return kz;
}
function poMaç(d) {
  const p = d.po, t = turlar(d)[p.tur], e = p.eş.find(x => x.includes(BİZ)), [üst, alt] = e, ikinci = !!p.ilk;
  if (!t.çift) p.maç = { ev: üst, dep: alt, ad: t.ad, eleme: 1, tarafsız: !!t.tarafsız };
  else if (!ikinci) p.maç = { ev: alt, dep: üst, ad: t.ad + ', ilk maç' };
  else p.maç = { ev: üst, dep: alt, ad: t.ad + ', rövanş', eleme: 1, ilk: [p.ilk[1], p.ilk[0]] };
}
/* skor: [ev, dep], pen: penaltılarda ev sahibi kazandı mı (true/false) ya da null */
export function poBitir(d, skor, pen = null) {
  const p = d.po, t = turlar(d)[p.tur], m = p.maç;
  if (t.çift && !p.ilk) { p.ilk = skor; poMaç(d); return null; }
  const a = skor[0] + (m.ilk ? m.ilk[0] : 0), b = skor[1] + (m.ilk ? m.ilk[1] : 0), kz = a == b ? (pen ? m.ev : m.dep) : a > b ? m.ev : m.dep;
  p.geçmiş.push({ tur: p.tur, üst: m.ev, alt: m.dep, a, b, pen: a == b, kz });
  if (kz != BİZ) { d.aşama = 'bitti'; d.poSonuç = 'elendi'; p.maç = null; return false; }
  if (p.tur == turlar(d).length - 1) { d.aşama = 'bitti'; d.poSonuç = 'kazandı'; p.maç = null; return true; }
  const r = zarla(d), öteki = p.eş.find(x => !x.includes(BİZ)); let rk;
  if (d.lig == '1' && p.tur == 1) rk = d.sıra[2]; else rk = poKazanan(d, ...öteki, r, t.çift, p.tur);
  p.tur++; delete p.ilk; p.eş = [[BİZ, rk].sort((x, y) => d.sıra.indexOf(x) - d.sıra.indexOf(y))]; poMaç(d); return true;
}

/* ---------- Sezon sonu: bütün ligler sonuçlanır, takımlar yer değiştirir ---------- */
export function sezonSonuç(d) {
  const k = LİG[d.lig], y = d.yer, n = d.liste.length;
  if (y <= k.direkt) return 'çıktı'; if (d.poSonuç == 'kazandı') return 'çıktı'; if (y > n - düşenSayı(d.lig, n)) return 'düştü'; if (d.lig == 's' && y == 1) return 'şampiyon'; return 'kaldı';
}
export function sezonKapat(d) {
  const r = zarla(d), son = sezonSonuç(d), eski = d.lig;
  const sıra = l => (l == eski ? d.sıra : ligdekiler(d, l).map(t => [t, d.takım[t].güç + (r() + r() + r() - 1.5) * 9]).sort((a, b) => b[1] - a[1]).map(x => x[0]));
  const S = { s: sıra('s'), 1: sıra('1'), '2k': sıra('2k'), '2b': sıra('2b') }, yeni = {};
  const poK = l => { if (l == eski) { if (d.poSonuç == 'kazandı') return BİZ; const a = LİG[l].po, aday = S[l].slice(a[0] - 1, a[1]).filter(t => t != BİZ); return aday[Math.min(aday.length - 1, r() * r() * aday.length | 0)]; } const a = LİG[l].po; return S[l][a[0] - 1 + (r() * r() * (a[1] - a[0] + 1) | 0)]; };
  for (const t of S.s.slice(-3)) yeni[t] = '1'; for (const t of [...S[1].slice(0, 2), poK('1')]) yeni[t] = 's';
  const inen = S[1].slice(-4); karıştır(inen, r).forEach((t, i) => (yeni[t] = i % 2 ? '2b' : '2k'));
  for (const l of ['2k', '2b']) { yeni[S[l][0]] = '1'; yeni[poK(l)] = '1'; const m = S[l].length; for (const t of S[l].slice(m - düşenSayı(l, m))) yeni[t] = '3'; }
  for (const [t, l] of Object.entries(yeni)) { const T = d.takım[t], v = { 3: 0, '2k': 1, '2b': 1, 1: 2, s: 3 }; T.güç += v[l] > v[T.lig] ? 5 : -5; T.lig = l; }
  /* 2. Lig grupları 18'e tamamlanır */
  const havuz = karıştır(ligdekiler(d, '3').filter(t => !yeni[t]), r);
  for (const l of ['2k', '2b']) while (ligdekiler(d, l).length < 18 && havuz.length) { const t = d.takım[havuz.pop()]; t.lig = l; t.güç += 3; }
  for (const t of Object.values(d.takım)) if (t.ad != BİZ) { const taban = TABAN[t.lig]; t.güç = Math.round((t.güç * .82 + taban * .18 + (r() * 6 - 3)) * 10) / 10; }
  /* biz: gelişim maçlarda olur; burada kiralıklar döner, yaşlılar düşer, bırakanın yerine altyapıdan genç gelir */
  d.kadro = d.kadro.filter(o => !o.kira); for (const o of d.kadro) { o.yaş++; o.sez = 0; o.g = Math.round(sınır(o.g + (o.yaş < 32 ? 0 : o.yaş < 35 ? -r() * 1.4 : -.6 - r() * 1.8) + (son == 'çıktı' ? 2 : 0), 40, 97)); o.pot = Math.max(o.pot || 0, o.g); if (o.yaş > 39) { const g = Math.round(TABAN[d.takım[BİZ].lig] - 12 + r() * 5); Object.assign(o, { id: 'g' + ++d.kimlik, yaş: 17 + (r() * 3 | 0), g, pot: Math.round(g + 13 + r() * 8), ad: 'Altyapıdan genç', kısa: `${o.no} numara`, gel: 0, mrl: 75 }); } }
  altyapı(d, r);
  d.geçmiş.push({ yıl: d.yıl, lig: LİG[eski].kısa, yer: d.yer, son }); delete d.poSonuç; d.yıl++;
  if (son == 'düştü' && eski[0] == '2') { d.takım[BİZ].lig = '2k'; const fazla = ligdekiler(d, '2k').filter(t => t != BİZ); if (fazla.length > 17) d.takım[fazla[0]].lig = '3'; }
  d.onbir = onBir(d.kadro, d.diz); sezonBaşlat(d); return son;
}
/* kadro 18'in ya da iki kalecinin altına düşerse altyapıdan tamamlanır */
export function boşNo(d) { const S = new Set(d.kadro.map(o => o.no)); for (const n of [2, 6, 8, 12, 15, 21, 24, 25, 26, 27, 29, 30, 34, 35, 36, 38, 39, 40, 41, 42, 43, 46, 47, 48, 49, 50, 52, 54, 55, 57, 61, 66, 67, 70, 72, 76, 80, 88, 90, 99]) if (!S.has(n)) return n; let n = 56; while (S.has(n)) n++; return n; }
export function altyapı(d, r = zarla(d)) { const ek = m => { const no = boşNo(d), g = Math.round(TABAN[d.takım[BİZ].lig] - 11 + r() * 5); d.kadro.push({ id: 'g' + ++d.kimlik, ad: 'Altyapıdan genç', kısa: `${no} numara`, no, m, g, pot: Math.round(g + 12 + r() * 9), yaş: 17 + (r() * 3 | 0), gel: 0, sez: 0, mrl: 75, en: 100, gol: 0, asist: 0, sarı: 0, ceza: 0 }); }; while (d.kadro.filter(o => o.m == 'KL').length < 2) ek('KL'); const M = ['STP', 'OS', 'SF', 'SĞB', 'SLB', 'DOS', 'SĞK', 'SLK']; let i = 0; while (d.kadro.length < 18) ek(M[i++ % 8]); }

/* ---------- Türkiye Kupası: tek maçlı turlar, hafta arasında. ----------
   Büyük takımlar kupaya yedek ağırlıklı çıkar: aradaki güç farkının yarısı sayılır. */
export const KUPA = [['son 64', 3, 1e6], ['son 32', 8, 1.5e6], ['son 16', 13, 2.5e6], ['çeyrek final', 19, 4e6], ['yarı final', 24, 7e6], ['final', 29, 15e6]];
export function kupaKur(d) { d.kupa = { tur: 0, geçmiş: [] }; kupaÇek(d); }
/* Kocaelispor kupada çekilmez (kullanıcı, 25 Aralık 2026) */
const KUPADA_YOK = 'Kocaelispor';
function kupaÇek(d) {
  const k = d.kupa, r = zarla(d), L = Object.values(d.takım).filter(t => t.lig != d.lig && t.lig != '3' && t.ad != BİZ && t.ad != KUPADA_YOK), S = L.filter(t => !k.geçmiş.some(g => g.rakip == t.ad)).sort((a, b) => a.güç - b.güç), i = Math.min(S.length - 1, (S.length * sınır(.2 + k.tur * .13 + r() * .35, 0, .999)) | 0);
  k.rakip = S[i].ad; k.ev = r() < .5; k.hafta = Math.min(Math.max(KUPA[k.tur][1], d.hafta + 2), d.haftalar.length - 2);
}
function kupaMaç(d) { const k = d.kupa, son = k.tur == KUPA.length - 1, a = güçOku(d, BİZ), b = d.takım[k.rakip].güç; return { ev: k.ev ? BİZ : k.rakip, dep: k.ev ? k.rakip : BİZ, ad: 'Türkiye Kupası, ' + KUPA[k.tur][0], eleme: 1, kupa: 1, tarafsız: son, güçR: b > a ? a + (b - a) * .5 : b }; }
/* skor: [ev, dep]; pen: penaltılarda ev sahibi kazandı mı */
export function kupaBitir(d, skor, pen = null) { const k = d.kupa, [a, b] = k.ev ? skor : [skor[1], skor[0]], geç = a == b ? (pen == null ? false : pen == k.ev) : a > b; k.geçmiş.push({ tur: k.tur, rakip: k.rakip, a, b, pen: a == b, geç }); k.hafta = -1; if (!geç) k.bitti = 'elendi'; else if (k.tur == KUPA.length - 1) k.bitti = 'kazandı'; else { k.tur++; kupaÇek(d); } return geç; }

/* ---------- Önemli maçlar ----------
   Seremoni, karton koreografisi ve tribün şovları yalnız bunlarda: lig zirvesi, son hafta, play-off, kupa yarı finali ve finali. */
export function büyükMaç(d, s) {
  if (!s || s.bay) return null; const rk = s.ev == BİZ ? s.dep : s.ev;
  if (s.kupa && d.kupa.tur >= 4 || d.aşama == 'po' && /final/.test(s.ad) && !/yarı/.test(s.ad)) return { tür: 'final', ad: s.kupa ? 'Kupa ' + KUPA[d.kupa.tur][0] : 'Play-off finali', söz: 'Sezonun en büyük maçlarından biri.', olay: .2 };
  if (d.aşama == 'po') return { tür: 'final', ad: 'Play-off maçı', söz: 'Kaybeden elenebilir. Tribün erkenden doldu.', olay: .2 };
  if (s.avr) { const f = d.avr.faz; return f == 'f' ? { tür: 'final', ad: s.ad, söz: 'Avrupa\'nın en büyük gecelerinden biri.', olay: .1 } : f == 'lig' ? (d.avr.n < 2 ? { tür: 'avrupa', ad: 'Avrupa gecesi', söz: 'Şehir bu geceyi yıllarca bekledi.', olay: .1 } : null) : f == 'ön' ? null : { tür: 'final', ad: 'Avrupa gecesi', söz: s.ilk ? 'Turu bu maç belirleyecek.' : 'İki maçlık eşleşmenin ilki.', olay: .1 }; }
  if (d.aşama == 'lig' && d.hafta >= 4 && !s.kupa) {
    const L = durum(d), a = L.findIndex(x => x.t == BİZ), b = L.findIndex(x => x.t == rk), f = Math.abs(L[a].p - L[b].p), k = LİG[d.lig], p = i => L[i - 1].p, ara = f ? `arada ${f} puan var` : 'puanlar eşit', söz = `${Math.min(a, b) + 1}. ile ${Math.max(a, b) + 1}. karşı karşıya, ${ara}.`;
    if (Math.min(a, b) == 0 && Math.max(a, b) <= 3 && f <= 4) return { tür: 'lider', ad: 'Liderlik maçı', söz, olay: .25 }; if (Math.max(a, b) <= 3 && f <= 3) return { tür: 'zirve', ad: 'Zirve maçı', söz, olay: .2 };
    if (d.hafta == d.haftalar.length - 1 && (p(1) - L[a].p <= 3 || k.po && Math.abs(p(k.po[1]) - L[a].p) <= 3)) return { tür: 'son', ad: 'Sezonun son maçı', söz: 'Her şey bu maça bağlı.', olay: .2 };
  }
  return null;
}

