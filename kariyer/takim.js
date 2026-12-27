/* Sakaryaspor Kariyer: sakatlık, haftalık antrenman, scout ekibi ve devre arası konuşmasının kuralları. Ekrana hiçbir şey çizmez. */
import { BİZ, MEVKİ, DİZİLİŞ, zarla, uyum, bölge, formda, hazır, geliştir, moral, moralEkle, sıradaki, güçOku, onarOnBir } from './lig.js';
import { değer, yuv, işlem, ÖLÇÜ, EN_ÇOK, uydurAd } from './pazar.js';

const sınır = (x, a, b) => Math.min(b, Math.max(a, x)), seçR = (r, L) => L[(r() * L.length) | 0];
/* tesis seviyesi, 1 ile 5 arası (kulüp menüsü) */
export const seviye = (d, k) => d.tes?.[k] || 1;
/* antrenman merkezinin gelişime katkısı */
export const merkez = d => 1 + (seviye(d, 'antrenman') - 1) * .1;

/* ---------- Haftalık antrenman ----------
   y: yoğunluk, o: haftanın çalışması, b: bireysel çalışan en çok üç oyuncu. Sen değiştirene kadar geçerli kalır. */
export const YOĞ = {
  hafif: { ad: 'Hafif', gel: .6, en: 5, risk: .55 },
  normal: { ad: 'Normal', gel: 1, en: 0, risk: 1 },
  sert: { ad: 'Sert', gel: 1.4, en: -5, risk: 1.6 },
};
export const ODAK = {
  yar: { ad: 'Yardımcın seçsin', söz: 'Her hafta karar verir', ik: 'yardimci' },
  topar: { ad: 'Toparlanma', söz: 'Enerji artar', ik: 'yatak' },
  hazır: { ad: 'Maç hazırlığı', söz: 'Herkes biraz daha iyi', ik: 'sure' },
  taktik: { ad: 'Taktik', söz: 'Yabancı mevki zorlamaz', ik: 'harita' },
  hücum: { ad: 'Hücum', söz: 'Öndekiler güçlenir', ik: 'mac' },
  savunma: { ad: 'Savunma', söz: 'Arka taraf sağlamlaşır', ik: 'kalkan' },
  duran: { ad: 'Duran toplar', söz: 'Korner ve kafa golü', ik: 'hedef' },
  kaynaş: { ad: 'Kaynaşma', söz: 'Moral artar', ik: 'kisiler' },
};
export const planı = d => (d.an ||= { y: 'normal', o: 'yar', b: [] });
/* yardımcının seçimi ve nedeni */
export function yardımcı(d) {
  const L = d.onbir.map(i => d.kadro[i]).filter(Boolean), en = L.reduce((a, o) => a + o.en, 0) / (L.length || 1), yer = DİZİLİŞ[d.diz].filter(([m], i) => L[i] && L[i].m != m).length, s = sıradaki(d);
  if (en < 72) return ['topar', 'Takım yorgun']; if (moral(d) < 52) return ['kaynaş', 'Moraller düşük']; if (yer >= 3) return ['taktik', 'Kendi yerinde oynamayan çok'];
  if (s && !s.bay) { const rk = s.ev == BİZ ? s.dep : s.ev, f = (s.güçR ?? güçOku(d, rk)) - güçOku(d, BİZ); if (f > 3) return ['savunma', 'Rakip bizden güçlü']; if (f < -3) return ['hücum', 'Rakip kapanacak']; }
  return ['hazır', 'Kadro hazır'];
}
export const odağı = d => (planı(d).o == 'yar' ? yardımcı(d)[0] : planı(d).o);
/* oyuncunun maça çıktığı güç: moral, mevki ve haftanın çalışması */
export function maçGüç(d, o, m, od = odağı(d)) {
  let u = m ? uyum(o, m) : 1; if (od == 'taktik') u = 1 - (1 - u) * .45; const b = bölge(m || o.m);
  return formda(o) * u + (d.ekip?.yar?.sv || 0) * .3 + (b == 'K' ? (d.ekip?.kal?.sv || 0) * .8 : 0) + (od == 'hazır' ? 1 : od == 'taktik' ? .4 : od == 'hücum' && (b == 'H' || (m || o.m) == 'OOS') ? 1.6 : od == 'savunma' && (b == 'K' || b == 'D' || (m || o.m) == 'DOS') ? 1.6 : 0);
}

/* ---------- Sakatlık ----------
   o.sk = { h: kalan hafta, n: toplam, t: hafif | ağır | sezon, y: ne olduğu } */
const YER = {
  hafif: ['Arka adale zorlanması', 'Baldırda çekme', 'Ayak bileği burkulması', 'Kasık zorlanması', 'Diz darbesi', 'Üst adale zorlanması'],
  ağır: ['Diz yan bağı', 'Arka adale yırtığı', 'Ayak tarağı kırığı', 'Omuz çıkığı', 'Ayak bileği bağı'],
  sezon: ['Ön çapraz bağ', 'Aşil tendonu'],
};
export function sakatYap(d, r) {
  const u = r(), t = u < .76 ? 'hafif' : u < .965 ? 'ağır' : 'sezon', k = 1 - (seviye(d, 'sağlık') - 1) * .07, n = t == 'hafif' ? 1 + (r() * 4 | 0) : t == 'ağır' ? 8 + (r() * 9 | 0) : 40;
  return { h: t == 'sezon' ? n : Math.max(t == 'ağır' ? 8 : 1, Math.round(n * k)), n, t, y: seçR(r, YER[t]) };
}
/* yorgun ve yaşlı oyuncu daha çabuk sakatlanır */
export const riski = (d, o) => (1 + Math.max(0, 72 - o.en) / 22) * (1 + Math.max(0, o.yaş - 30) * .035) * YOĞ[planı(d).y].risk * (1 - (seviye(d, 'sağlık') - 1) * .08) * (1 - (d.ekip?.fiz?.sv || 0) * .1);
/* bu maçta sakatlanacak oyuncu ve dakikası; çoğu maçta kimse */
export function maçSakatı(d) {
  const r = zarla(d); for (const i of d.onbir) { const o = d.kadro[i]; if (o && r() < .0088 * riski(d, o) * (o.m == 'KL' ? .35 : 1)) return { k: i, dk: 6 + (r() * 80 | 0), sk: sakatYap(d, r) }; } return null;
}
export function sakatla(d, i, sk) { const o = d.kadro[i]; if (!o || o.sk) return; o.sk = { ...sk, yeni: 1 }; o.en = Math.min(o.en, 70); moralEkle(o, sk.t == 'hafif' ? -4 : -12); }
/* devam ettirilirse sakatlık büyür */
export const zorla = sk => (sk.t == 'hafif' ? { ...sk, h: sk.h + 2, n: sk.n + 2 } : sk.t == 'ağır' ? { ...sk, h: sk.h + 4, n: sk.n + 4 } : sk);
export const sakatYazı = o => (!o.sk ? '' : o.sk.t == 'sezon' ? 'sezonu kapattı' : `sakat, ${Math.max(1, o.sk.h)} hafta`);

/* ---------- Haftalık akış ----------
   Maçtan ya da boş haftadan sonra bir kez. olay(ad, {o, ...}): mesaj kutusuna düşecek haber */
const GENÇ = y => (y <= 19 ? .16 : y <= 21 ? .14 : y <= 23 ? .11 : y <= 25 ? .08 : y <= 28 ? .05 : y <= 31 ? .025 : .008);
export function haftaTakım(d, olay = () => {}, od = odağı(d)) {
  const r = zarla(d), P = planı(d), Y = YOĞ[P.y], art = []; P.b = P.b.filter(id => d.kadro.some(o => o.id == id && !o.sk));
  for (const o of d.kadro) {
    if (o.sk) { if (o.sk.yeni) delete o.sk.yeni; else if (o.sk.t != 'sezon' && (o.sk.h -= r() < (seviye(d, 'sağlık') - 1) * .09 ? 2 : 1) <= 0) { const n = o.sk.n; delete o.sk; o.dön = d.gün; o.en = Math.min(o.en, 78); moralEkle(o, 5); olay('sakatDondu', { o, n }); } else if (o.sk.t == 'ağır' && r() < .12) olay('sakatlik', { o }); continue; }
    o.en = Math.round(sınır(o.en + Y.en + (od == 'topar' ? 9 : 0) + (d.ekip?.kon?.sv || 0) * 2, 30, 100)); { const f = 66 - (o.mrl ?? 70); moralEkle(o, f * (f < 0 ? .26 : .12) + (od == 'kaynaş' ? 3 : 0)); } /* moral her hafta biraz ortaya döner */
    if (P.b.includes(o.id)) { const x = GENÇ(o.yaş) * sınır((o.pot - o.g) / 6, .15, 1.4) * Y.gel * merkez(d); o.en = Math.max(30, o.en - 3); if (geliştir(o, x)) art.push({ kısa: o.kısa, g: o.g }); }
  }
  /* antrenmanda sakatlık: sert çalışmada daha sık */
  if (r() < .02 * Y.risk * Y.risk) { const L = d.kadro.filter(o => !o.sk && o.en < 85 && !P.b.length || P.b.includes(o.id) && !o.sk); if (L.length) { const o = L.sort((a, b) => riski(d, b) - riski(d, a))[r() * Math.min(5, L.length) | 0], sk = sakatYap(d, r); if (sk.t != 'sezon') { sakatla(d, d.kadro.indexOf(o), sk); olay(sk.t == 'hafif' ? 'sakatHafif' : 'sakatAgir', { o, n: sk.h }); } } }
  onarOnBir(d); scoutHafta(d, olay); return art;
}
/* sezon arası: herkes dinlenir, uzun sakatlıklar on hafta erir */
export function yazTatili(d) { for (const o of d.kadro) { delete o.dön; if (o.sk) { if (o.sk.t == 'sezon' || o.sk.h <= 10) delete o.sk; else o.sk.h -= 10; } } }

/* ---------- Scout ekibi ----------
   Yıldızı arttıkça daha sık ve daha doğru bulur. Bulduğu genç ucuza gelir; gerçek potansiyeli ancak zamanla belli olur: kimi tutar, kimi tutmaz.
   d.sc = { sv, bit: ücretin bittiği hafta, son: son buluş, b: bakılan bölge, L: bulunanlar } */
export const SCOUT = [null, { ü: .5, ara: 6 }, { ü: 1, ara: 5 }, { ü: 1.9, ara: 4 }, { ü: 3.2, ara: 4 }, { ü: 5, ara: 3 }];
export const scoutÜcret = (d, sv) => yuv(SCOUT[sv].ü * 1e6 * ÖLÇÜ(d)), tutma = sv => .36 + .09 * sv, YIL = 40;
const BÖLG = { '': Object.keys(MEVKİ), KL: ['KL'], SV: ['SĞB', 'STP', 'SLB'], OR: ['DOS', 'OS', 'OOS'], HÜ: ['SĞK', 'SLK', 'SF'] };
export function scoutTut(d, sv) { const s = d.sc, fark = s?.sv ? Math.max(0, scoutÜcret(d, sv) - scoutÜcret(d, s.sv)) : scoutÜcret(d, sv); if (d.kasa < fark) return false; işlem(d, `Scout ekibi, ${sv} yıldız`, -fark); d.sc = { b: '', L: [], son: (d.gün || 0) - 2, ...s, sv, bit: s?.sv ? s.bit : (d.gün || 0) + YIL }; delete d.sc.sor; return true; }
export function scoutBırak(d) { if (d.sc) { d.sc.sv = 0; delete d.sc.sor; } }
export function scoutYenile(d) { const s = d.sc; if (!s?.sv) return false; const x = scoutÜcret(d, s.sv); if (d.kasa < x) return false; işlem(d, `Scout ekibi, ${s.sv} yıldız`, -x); s.bit = Math.max(s.bit, d.gün || 0) + YIL; delete s.sor; return true; }
export function gençBul(d, r, sv, b = '') {
  const m = seçR(r, BÖLG[b] || BÖLG['']), or = { s: 78, 1: 70 }[d.lig] || 62, yaş = 16 + (r() * 4.2 | 0), g = Math.round(or - 9 + (yaş - 16) * 1.3 + r() * 4.5), tut = r() < tutma(sv) ? 1 : 0, pot = Math.min(95, Math.round(tut ? g + 14 + r() * 12 : g + 3 + r() * 5)), gör = tut ? pot : g + 13 + r() * 10, en = 11 - sv * 1.4, or_ = Math.round(gör + (r() - .5) * (10 - sv * 1.5));
  const [ad, kısa] = uydurAd(r, new Set(d.kadro.map(o => o.ad))), T = Object.values(d.takım).filter(t => t.ad != BİZ && t.lig != 's' && t.ad != 'Kocaelispor'), p = { id: 's' + ++d.kimlik, ad, kısa, m, g, pot, yaş, tut, pa: [Math.max(g + 2, Math.round(or_ - en / 2)), Math.min(96, Math.round(or_ + en / 2))], t: seçR(r, T).ad, gün: d.gün || 0 };
  p.x = yuv(değer({ g, yaş, pot: g + 8 }) * (.55 + r() * .3) + 1e5); return p;
}
function scoutHafta(d, olay) {
  const s = d.sc, r = zarla(d), gün = d.gün || 0; for (const o of d.kadro) if (o.pa && gün - (o.gz ?? gün) >= 12) { delete o.pa; delete o.gz; olay(o.tut ? 'scoutTuttu' : 'scoutTutmadi', { o }); delete o.tut; }
  if (!s) return; s.L = (s.L || []).filter(p => gün - p.gün < 6); if (!s.sv) return;
  if (gün >= s.bit) { s.sv = 0; delete s.sor; return; } if (gün >= s.bit - 2 && !s.sor) { s.sor = 1; olay('scoutUcret', { x: scoutÜcret(d, s.sv) }); }
  if (gün - s.son < SCOUT[s.sv].ara) return; s.son = gün; if (r() > .72 + s.sv * .04) return olay('scoutBulamadi', {});
  const n = s.sv >= 4 && r() < .4 ? 2 : 1; for (let i = 0; i < n; i++) { const p = gençBul(d, r, s.sv, s.b); s.L.unshift(p); olay('scoutBuldu', { ad: p.ad, yaş: p.yaş, m: MEVKİ[p.m], b: bölge(p.m), t: p.t, x: p.x }); }
}
/* bulunan genç kadroya katılır */
export function gençAl(d, p, boşNo) {
  if (d.kasa < p.x) return 'para'; if (d.kadro.length >= EN_ÇOK) return 'yer'; işlem(d, `${p.ad} (scout, bonservis)`, -p.x); const aynı = d.kadro.some(o => o.kısa == p.kısa);
  d.kadro.push({ id: p.id, ad: p.ad, kısa: aynı ? `${p.ad[0]}. ${p.kısa}` : p.kısa, no: boşNo(d), m: p.m, g: p.g, pot: p.pot, pa: p.pa, tut: p.tut, gz: d.gün || 0, gd: d.gün || 0, et: p.t, yaş: p.yaş, gel: 0, sez: 0, mrl: 85, en: 95, gol: 0, asist: 0, sarı: 0, ceza: 0 }); d.sc.L = d.sc.L.filter(q => q != p); return null;
}
/* ekranda görünen potansiyel: scout gencinde aralık */
export const potGör = o => (o.pa ? `${o.pa[0]}-${o.pa[1]}` : '' + o.pot);

/* ---------- Devre arası konuşması ----------
   Tepki skora, moral ve yaşa göre değişir; aynı sözü üst üste söylemek işe yaramaz. */
export const KONUŞ = {
  sakin: { ad: 'Sakinleştir', söz: 'Tempo düşer, güç korunur', ik: 'sakin', yor: .86 },
  cesaret: { ad: 'Cesaretlendir', söz: 'Gençler ve morali düşükler rahatlar', ik: 'alev', yor: 1 },
  fazla: { ad: 'Daha fazlasını iste', söz: 'Hücum artar, yorgunluk da', ik: 'artis', yor: 1.12 },
  öv: { ad: 'Öv', söz: 'İyi oynayan daha iyi oynar', ik: 'alkis', yor: 1 },
  uyar: { ad: 'Uyar', söz: 'Rahatlayanı kendine getirir', ik: 'uyari', yor: 1.04 },
};
const HAL = f => (f < 0 ? 0 : f == 0 ? 1 : f == 1 ? 2 : 3), ETKİ = { sakin: [-.1, .5, 1, .6], cesaret: [1.1, .8, .3, .1], fazla: [.6, .9, .5, -.1], öv: [-1, .2, 1, 1.1], uyar: [.8, .3, -.5, .7] };
const SÖZL = {
  sakin: ['Acele etmeyin, gol kendiliğinden gelir. Topu ayağa oynayın.', 'Panik yok. Oyun bizim elimizde, sabırla çevirin.', 'Öndeyiz, telaşa gerek yok. Topu biz tutalım.', 'Maç elimizde. Gücünüzü saklayın, hata yapmayın.'],
  cesaret: ['Başınızı kaldırın. Bu maç dönmez diyen yok aramızda.', 'Size güveniyorum. Bir adım öne çıkın, gerisi gelir.', 'Çok iyisiniz. Korkmadan oynamaya devam.', 'Keyfini çıkarın, siz bunu hak ettiniz.'],
  fazla: ['Bir gol her şeyi değiştirir. Daha çok koşacağız.', 'Beraberlik bize yetmez. İkinci yarıda kazanmaya çıkıyoruz.', 'İyi oynuyoruz ama maç bitmedi. İkinci golü bulup rahatlayalım.', 'Durmak yok. Tribün daha fazlasını istiyor.'],
  öv: ['Skor sizi yanıltmasın, iyi oynuyorsunuz.', 'Oyundan memnunum. Böyle devam ederseniz gol gelir.', 'Harikasınız. Aynen böyle devam.', 'Bugün sizi izlemek keyif. Hepinizin eline sağlık.'],
  uyar: ['Bu takım bu değil. İkinci yarıda başka bir takım istiyorum.', 'Herkes işini yapsın. Bu mücadeleyle maç kazanılmaz.', 'Bir gol yetmez. Kimse rahatlamasın.', 'Maç bitmedi. Gevşeyeni kenara alırım.'],
};
export const konuşSözü = (tür, fark) => SÖZL[tür][HAL(fark)];
export const TEKİL = [['öv', 'Öv'], ['cesaret', 'Güven ver'], ['uyar', 'Uyar']];
/* L: sahadakiler [{k, en}], özel: {k: tür} en çok iki kişi. Dönen: her oyuncuya {k, t: -1..2, dg} ve yorgunluk çarpanı */
export function konuşEt(d, tür, fark, L, özel = {}) {
  const r = zarla(d), h = HAL(fark), son = d.konS || (d.konS = []), tekrar = son.filter(x => x == tür).length, S = L.map(({ k, en }) => {
    const o = d.kadro[k]; if (!o) return null; const q = özel[k], T = q || tür, m = o.mrl ?? 70; let t = ETKİ[T][h] + (r() + r() - 1) * .8 + (q ? .35 : 0) - (q ? 0 : tekrar * .3);
    if (T == 'cesaret') t += (o.yaş <= 22 ? .5 : 0) + (m < 55 ? .5 : 0); if (T == 'fazla') t += (o.yaş >= 33 ? -.4 : 0) + (en < 62 ? -.6 : 0); if (T == 'uyar') t += (m < 50 ? -.9 : m > 76 ? .4 : 0) + (o.yaş <= 21 ? -.3 : 0); if (T == 'öv') t += m < 55 && h > 0 ? .3 : 0;
    t = sınır(t, -1.3, 1.9); moralEkle(o, Math.round(t * 2.2)); return { k, t, dg: sınır(t * 1.15, -1.4, 1.9) };
  }).filter(Boolean); son.push(tür); if (son.length > 3) son.shift();
  return { S, yor: KONUŞ[tür].yor, iyi: S.filter(x => x.t >= .55).length, kötü: S.filter(x => x.t <= -.35).length };
}
