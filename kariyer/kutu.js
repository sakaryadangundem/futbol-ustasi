/* Sakaryaspor Kariyer: mesaj kutusunun kuralları. Metinler mesaj.js'de; burası hangi mesajın ne zaman geleceğine karar verir. Ekrana bir şey çizmez.
   d.kt = { L: mesajlar, eskiden yeniye; g: gösterilenler {id: gün}; b: sırada bekleyen olaylar; n: sayaç }
   mesaj: { n, id, kim, o: oyuncu, b, m, h: gün (hafta sayacı), t: tarih, ok: okundu, git, seç: [[yazı, etki, karşılık]], bş, c: seçilen (-1: cevapsız kaldı), son: etkiler } */
import { BİZ, LİG, MEVKİ, DİZİLİŞ, zarla, bölge, durum, tarih, sıradaki, büyükMaç, güçOku, moral, moralEkle, hazır, uyum } from './lig.js';
import { uygula, OLAYLAR } from './olay.js';
import { para, ÖLÇÜ, EN_AZ, yabancıSerbest } from './pazar.js';
import { scoutYenile, scoutBırak, planı, odağı } from './takim.js';

export const YOK = 'Kocaelispor', genç = o => /^Altyapıdan/.test(o.ad);
const EN = 70, seçR = (r, L) => L[(r() * L.length) | 0];
/* gönderenler: [ad, ikon] */
export const GÖN = { oyuncu: ['Oyuncu', 'kadro'], transfer: ['Transfer sorumlusu', 'transfer'], yardimci: ['Yardımcı hoca', 'yardimci'], scout: ['Scout ekibi', 'durbun'], saglik: ['Sağlık ekibi', 'saglik'], yonetim: ['Yönetim', 'bina'], taraftar: ['Taraftar', 'megafon'], basin: ['Basın', 'mikrofon'], altyapi: ['Altyapı', 'yildiz'], kulup: ['Tesisler', 'ev'], federasyon: ['Federasyon', 'kupa'] };
export const kutusu = d => (d.kt ||= { L: [], g: {}, b: [], n: 0 });
/* bir olay kutuya düşsün: metinler yüklenince mesaja dönüşür */
export function haberVer(d, an, v = {}) { const k = kutusu(d), q = { an, h: d.gün || 0 }; for (const x in v) q[x] = x == 'o' || x == 'o2' ? v[x].id : v[x]; if (v.o) { q.ad_ = v.o.kısa; q.g_ = genç(v.o) ? 1 : 0; } k.b.push(q); if (k.b.length > 30) k.b.shift();
  /* aynı olay Platform54'e de gider (platform.js) */ const p = (d.p54 ||= { b: [] }); p.b.push(v.o ? { ...q, tam: v.o.ad, no: v.o.no } : q); if (p.b.length > 40) p.b.shift(); }
/* Beş haftadan eski mesaj, açılmamış olsa da yeni sayılmaz; yoksa sayı büyüyüp durur */
const yeniMi = (d, m) => !m.ok && (d.gün || 0) - m.h < 5;
export const yeniSayı = d => (d.kt ? d.kt.L.filter(m => yeniMi(d, m)).length : 0), bekleyen = d => (d.kt ? d.kt.L.filter(m => m.seç && m.c == null).length : 0);

/* ---------- Maçın izi ----------  son maçlar ve o maçın kahramanları, mesaj koşulları için */
export function maçİzi(d, s, sk, bilgi) {
  const L = d.son8 || (d.son8 = []), bizEv = s.ev == BİZ; L.push([sk[0], sk[1], bizEv && !s.tarafsız ? 1 : 0, bizEv ? s.dep : s.ev, s.kupa ? 1 : 0]); if (L.length > 8) L.shift();
  const id = i => d.kadro[i]?.id; d.sonM = { gol: [...new Set(bilgi.gol || [])].map(id), iki: (bilgi.gol || []).filter((i, n, G) => G.indexOf(i) != n).map(id), gir: (bilgi.oynayan || []).filter(i => !d.onbir.includes(i)).map(id), çık: bilgi.pay ? d.onbir.filter(i => bilgi.pay[i] < .93).map(id) : [] };
}
const sonuç = m => Math.sign(m[0] - m[1]), üst = (L, n, f) => L.length >= n && L.slice(-n).every(f);
/* şu anki durum: KO adlarından doğru olanlar */
export function koşullar(d, an) {
  const K = new Set(), L = d.son8 || [], m = L.at(-1), lig = d.aşama == 'lig', T = lig && d.hafta ? durum(d) : null, y = T ? T.findIndex(x => x.t == BİZ) + 1 : 0, k = LİG[d.lig], s = d.aşama == 'bitti' ? null : sıradaki(d), ek = (a, v) => v && K.add(a);
  if (m) { const f = m[0] - m[1]; ek('kazandik', f > 0); ek('berabere', !f); ek('kaybettik', f < 0); ek('farkli', f >= 3); ek('agirYenilgi', f <= -3); ek('seri3G', üst(L, 3, x => sonuç(x) > 0)); ek('seri3M', üst(L, 3, x => sonuç(x) <= 0)); ek('yenilmez', üst(L, 5, x => sonuç(x) >= 0)); ek('golsuz', üst(L, 2, x => !x[0])); ek('kaleKapali', üst(L, 2, x => !x[1])); }
  if (T && d.hafta >= 3) { ek('lider', y == 1); ek('zirve', y <= (k.po ? k.po[1] : k.direkt || 4)); ek('dususHatti', y > T.length - k.düşen - 2); }
  if (an == 'macSonrasi' && m) { ek('evde', m[2]); ek('deplasman', !m[2]); } else if (s && !s.bay && !s.tarafsız) { ek('evde', s.ev == BİZ); ek('deplasman', s.ev != BİZ); }
  if (s && !s.bay) { const rk = s.ev == BİZ ? s.dep : s.ev, f = (s.güçR ?? güçOku(d, rk)) - güçOku(d, BİZ); ek('buyukMac', büyükMaç(d, s)); ek('gucluRakip', f > 2.5); ek('zayifRakip', f < -2.5); }
  ek('kupada', d.kupa && !d.kupa.bitti); ek('avrupada', d.avr && !d.avr.bitti); ek('2lig', d.lig[0] == '2'); ek('1lig', d.lig == '1'); ek('superlig', d.lig == 's'); ek('erken', lig && d.hafta < 5); ek('sonHaftalar', lig && d.hafta >= d.haftalar.length - 3);
  const ay = tarih(d).getMonth(); ek('kisAyi', [11, 0, 1].includes(ay)); ek('yazAyi', [6, 7, 8, 5].includes(ay)); ek('kasaBol', d.kasa > 28e6 * ÖLÇÜ(d)); ek('kasaAz', d.kasa < 4e6 * ÖLÇÜ(d)); ek('kadroDolu', d.kadro.length >= 28); ek('kadroAz', d.kadro.length <= EN_AZ + 1); ek('yabanciSerbest', yabancıSerbest(d)); ek('satilikVar', d.kadro.some(o => o.satış));
  ek('yanlisMevki', DİZİLİŞ[d.diz].some(([q], i) => d.kadro[d.onbir[i]] && d.kadro[d.onbir[i]].m != q)); const e = d.onbir.reduce((a, i) => a + (d.kadro[i]?.en || 0), 0) / 11; ek('yorgunTakim', e < 68); ek('dincTakim', e > 88); ek('scoutVar', d.sc?.sv); ek('scoutYok', !d.sc?.sv);
  const sk = d.kadro.filter(o => o.sk).length; ek('sakatYok', !sk); ek('sakatCok', sk >= 3); ek('guvenYuksek', (d.güven ?? 60) >= 60); ek('guvenDusuk', (d.güven ?? 60) < 42); ek('playoffElendik', d.poSonuç == 'elendi'); return K;
}
/* oyuncu özellikleri */
const GOLC = d => [...d.kadro].sort((a, b) => b.gol - a.gol)[0];
export const KİŞİ_ = {
  herkes: () => 1, asil: (o, d) => d.onbir.some(i => d.kadro[i] == o), yedek: (o, d) => !KİŞİ_.asil(o, d) && hazır(o), sonradanGiren: (o, d) => d.sonM?.gir.includes(o.id), oyundanAlinan: (o, d) => d.sonM?.çık.includes(o.id), sozTutulmayan: (o, d) => d.sözT == o.id,
  genc: o => o.yaş <= 21, tecrubeli: o => o.yaş >= 31, kaleci: o => o.m == 'KL', defans: o => bölge(o.m) == 'D', ortaSaha: o => bölge(o.m) == 'O', hucum: o => bölge(o.m) == 'H', golcu: (o, d) => o.gol > 2 && GOLC(d) == o, golAtti: (o, d) => d.sonM?.gol.includes(o.id),
  golsuz: (o, d) => bölge(o.m) == 'H' && KİŞİ_.asil(o, d) && (d.aşama == 'lig' && d.hafta >= 4) && o.gol < d.hafta / 7 && !d.sonM?.gol.includes(o.id), moralsiz: o => (o.mrl ?? 70) < 50, yorgun: o => o.en < 60, gelisen: (o, d) => (o.sez || 0) > 1 && [...d.kadro].sort((a, b) => (b.sez || 0) - (a.sez || 0))[0] == o,
  yeni: (o, d) => o.gd != null && (d.gün || 0) - o.gd <= 5, kiralik: o => o.kira, satilik: o => o.satış, teklifli: (o, d) => d.gelen.some(t => t.id == o.id), sozlesme: (o, d) => o.sz && o.sz.b <= d.yıl && !o.kira, cezali: o => o.ceza, kartli: o => o.sarı % 4 == 3, sakat: o => o.sk, donen: (o, d) => o.dön != null && (d.gün || 0) - o.dön <= 2,
};
const kişiler = (d, L = ['herkes']) => d.kadro.filter(o => !genç(o) && L.every(k => KİŞİ_[k]?.(o, d)) && (L.includes('sakat') || L.includes('herkes') && L.length == 1 || !o.sk));
/* en çok takviye isteyen mevki ve on birin ortalamasından ne kadar geride olduğu */
export const zayıfMevki = d => { const en = {}; for (const m in MEVKİ) { const q = d.kadro.filter(o => o.m == m).map(o => o.g).sort((a, b) => b - a); en[m] = (q[0] ?? 40) + (q[1] ?? 40) * .4; } const [m, x] = Object.entries(en).sort((a, b) => a[1] - b[1])[0], ort = d.onbir.reduce((a, i) => a + (d.kadro[i]?.g || 0), 0) / 11; return [m, ort - x / 1.4]; };
/* antrenman haberleri o haftanın çalışmasına uysun: [yoğunluk], [odak] ya da bireysel çalışan var mı */
const ANT = { 'kl-041': (P, o) => P.y == 'normal' && P.o == 'yar', 'kl-080': P => P.o == 'yar', 'kl-042': P => P.y == 'sert', 'kl-076': P => P.y == 'sert', 'kl-043': P => P.y == 'hafif', 'kl-044': (P, o) => o == 'duran', 'kl-045': (P, o) => o == 'kaynaş', 'kl-047': (P, o) => o == 'taktik', 'kl-048': (P, o) => o == 'hücum', 'kl-049': (P, o) => o == 'savunma', 'kl-078': (P, o) => o == 'topar' };
/* inşaat haberleri biten ya da süren işe uysun */
const İNŞ = { 'yn-044': e => !e.yarı, 'yn-045': e => e.k == 'antrenman', 'yn-046': e => e.k == 'altyapı', 'yn-047': e => e.k == 'sağlık', 'yn-048': e => e.yarı, 'yn-049': e => e.k == 'koltuk', 'yn-050': e => e.k == 'koltuk', 'yn-051': e => e.k == 'büfe', 'yn-052': e => e.k == 'büfe' };
/* Avrupa maçı haberleri: evde ya da deplasmanda */
const AVM = { 'yn-074': 0, 'tf-044': 0, 'oy-322': 0, 'yn-102': 1, 'yn-103': 1 };
const MV = { kaleci: 'K', savunma: 'D', orta: 'O', hucum: 'H' };

/* ---------- Seçim ---------- */
function gönder(d, k, M, q, v, kişi, tar, ki2) {
  const y = s => M.doldur(s, v), m = { n: ++k.n, id: q.id, a: q.an, kim: q.kim, b: y(q.b), m: y(q.m), h: d.gün || 0, t: +tar }; if (/\{/.test(m.m + m.b)) return null; if (kişi) { m.o = kişi.id; m.ad = kişi.ad; } else if (q.kim == 'oyuncu') { m.o = v.o_; m.ad = v.o; } if (ki2) m.i = ki2.id; if (q.git) m.git = q.git;
  if (q.seç) { m.seç = q.seç.map(([a, et, c]) => { const yok = et.p < 0 && d.kasa < -et.p * 1e6 * ÖLÇÜ(d); return [y(a) + (et.p < 0 ? ` (${para(-et.p * 1e6 * ÖLÇÜ(d))})` : ''), et, y(c), ...(yok ? [1] : [])]; }); m.bş = q.boş ?? 0; } else if (q.et) m.son = uygula(d, { o: m.o, i: m.i, b: q.b }, q.et);
  k.g[q.id] = d.gün || 0; k.L.push(m); return m;
}
/* an'a uyan mesajı bulur. e: olayın verdikleri */
function bul(d, k, M, an, e, r, S = {}) {
  const K = koşullar(d, an), h = d.gün || 0, s = d.aşama == 'bitti' ? null : sıradaki(d), rk = s && !s.bay ? (s.ev == BİZ ? s.dep : s.ev) : null, sm = d.son8?.at(-1)?.[3], sab = e.o ? d.kadro.find(o => o.id == e.o) : null;
  let L = M.MESAJLAR.concat(an == 'gun' ? OLAYLAR : []).filter(q => q.an == an && (!q.ko || q.ko.every(x => K.has(x))) && (!q.mevki || MV[q.mevki] == e.b) && (!ANT[q.id] || ANT[q.id](planı(d), odağı(d))) && (!İNŞ[q.id] || İNŞ[q.id](e)) && (AVM[q.id] == null || AVM[q.id] == e.ev) && !(S.kim && q.kim != S.kim) && !(S.kimOlmaz?.includes(q.kim)) && !(S.seçsiz && q.seç)); if (rk == YOK) L = L.filter(q => !/\{rakip/.test(q.b + q.m)); if (sm == YOK) L = L.filter(q => !/\{son/.test(q.b + q.m));
  const taze = L.filter(q => k.g[q.id] == null || h - k.g[q.id] > (an == 'gun' ? 160 : 12)); if (taze.length) L = taze; else L.sort((a, b) => (k.g[a.id] || 0) - (k.g[b.id] || 0)).splice(4);
  while (L.length) {
    let top = 0; const A = L.map(q => (top += (q.ağ || 1) * (q.ko && an == 'gun' ? 2.6 : 1))); const x = r() * top, i = Math.min(L.length - 1, A.findIndex(a => a > x)), q = L.splice(Math.max(0, i), 1)[0]; let kişi = null, ki2 = null;
    if (q.kişi || /\{o[:}2]/.test(q.b + q.m + JSON.stringify(q.seç || ''))) { const P = kişiler(d, q.kişi); kişi = sab && (!q.kişi || q.kişi.every(z => z == 'teklifli' || z == 'sozlesme' || KİŞİ_[z]?.(sab, d))) ? sab : e.o ? null : P.length ? seçR(r, P) : null; if (!kişi && !e.ad_) continue; if (kişi && genç(kişi) && q.kim == 'oyuncu') continue; if (/\{o2/.test(q.b + q.m)) { ki2 = seçR(r, P.filter(o => o != kişi)); if (!ki2) continue; } }
    else if (q.kim == 'oyuncu' && !e.ad_) continue;
    const v = { ...e, o_: e.o, o: kişi?.kısa ?? e.ad_, o2: ki2?.kısa, rakip: rk, son: sm, x: typeof e.x == 'number' ? para(e.x) : e.x, m: e.m || (kişi ? MEVKİ[kişi.m] : null) }; if (q.uz) { v.o = kişi?.ad; v.o2 = ki2?.ad; } return [q, v, kişi, ki2];
  }
  return null;
}
/* olay başına en çok kaç mesaj; ikincinin göndereni başka olur */
const İKİ = { teklif: .5, sezonBasi: 1, yukseldik: 1, sampiyon: 1, dustuk: 1, kupaElendik: .4, sakatAgir: .3 };
/* bekleyen olayları mesaja çevirir, haftayı sıradan mesajlarla tamamlar */
export function kutuİşle(d, M) {
  const k = kutusu(d), r = zarla(d), h = d.gün || 0, yeni = [], t1 = +tarih(d), gün = 864e5; if (!k.b.length) return 0;
  /* cevapsız kalanlar: iki hafta sonra kendi kendine kapanır, küçük bir kırgınlık bırakır */
  for (const m of k.L) if (m.seç && m.c == null && h - m.h >= 2) { const et = m.seç[m.bş]?.[1] || {}, o = d.kadro.find(q => q.id == m.o); m.c = -1; m.ok = 1; if (et.yenile || et.bırak) scoutBırak(d); if (o && et.o < 0) moralEkle(o, Math.round(et.o / 2)); }
  const hafta = k.b.some(q => q.an == 'hafta'), B = k.b.filter(q => q.an != 'hafta'); k.b = []; let seçli = 0; const gelen = [], al = x => { if (x) { gelen.push(x); if (x[0].seç) seçli++; } return x; };
  for (const e of B) { const a = al(bul(d, k, M, e.an, e, r, e.an == 'teklif' ? { kim: 'transfer' } : {})); if (a && İKİ[e.an] && r() < İKİ[e.an]) { k.g[a[0].id] = h; al(bul(d, k, M, e.an, e, r, { kimOlmaz: [a[0].kim] })); } }
  if (hafta) { const n = Math.max(gelen.length + 1, 4 + (r() * 2 | 0)), kim = []; let den = 0; while (gelen.length < Math.min(n, 9) && den++ < 12) { const a = al(bul(d, k, M, 'gun', {}, r, { seçsiz: seçli >= 3, kimOlmaz: kim })); if (!a) break; k.g[a[0].id] = h; if (a[0].kim != 'oyuncu' || kim.includes('_')) kim.push(a[0].kim); else kim.push('_'); } }
  /* gelişler haftanın günlerine dağılır, karışık sırayla */
  for (let i = gelen.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [gelen[i], gelen[j]] = [gelen[j], gelen[i]]; }
  gelen.forEach(([q, v, kişi, ki2], i) => { const m = gönder(d, k, M, q, v, kişi, t1 - gün * Math.max(1, 6 - Math.floor(i * 6 / Math.max(1, gelen.length))), ki2); if (m) yeni.push(m); });
  while (k.L.length > EN) { const i = k.L.findIndex(m => m.ok && (!m.seç || m.c != null)); k.L.splice(Math.max(0, i), 1); } return yeni.length;
}
/* ---------- Cevap ---------- */
export function cevapVer(d, m, i) {
  const [, et] = m.seç[i]; m.c = i; m.ok = 1; const L = []; if (et.yenile) { const oldu = scoutYenile(d); L.push(oldu ? ['Scout ekibi bir yıl daha bizimle', true] : ['Bütçe yetmedi, ekip ayrıldı', false]); if (!oldu) scoutBırak(d); } if (et.bırak) { scoutBırak(d); L.push(['Scout ekibi bıraktı', false]); }
  m.son = [...L, ...uygula(d, { o: m.o, i: m.i, b: m.b }, et)]; return et;
}
/* kutu, göndereni aynı olan mesajları bir konuşmada toplar */
export const anahtar = m => (m.kim == 'oyuncu' && m.o ? 'o:' + m.o : m.kim);
export function konuşmalar(d) { const K = new Map(); for (const m of kutusu(d).L) { const a = anahtar(m); if (!K.has(a)) K.set(a, []); K.get(a).push(m); } return [...K].map(([a, L]) => ({ a, L, son: L.at(-1), yeni: L.filter(m => yeniMi(d, m)).length, bek: L.find(m => m.seç && m.c == null) })).sort((x, y) => y.son.n - x.son.n); }
