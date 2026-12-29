/* Platform54: kariyerdeki taraftarların sosyal medyası. Burası hangi yazının ne zaman, kimin ağzından çıkacağına karar verir; yazılar platformsoz.js'de, ekran platformekran.js'de. Ekrana bir şey çizmez.
   d.p54 = { b: sırada bekleyen olaylar (kutu.js, haberVer), L: yazılar, eskiden yeniye; g: gösterilenler {yazının kodu: gün}; n: sayaç; ok: görülen son yazı; s: hocaya destek 0-100;
             tr: gündem; yok: {oyuncu: kaç maçtır oynamıyor}; dz: son maçtaki diziliş; on: son maçın kadrosu; ay: kaç maçtır aynı on bir }
   yazı: { n, h: gün (hafta sayacı), t: kaç dakika önce, ad, kul: kullanıcı adı, r: resim, m: metin, k: 'v' vekil, 'h' hocaya, '' öteki, e: eleştiri, b: beğeni, p: paylaşım, y: yorum sayısı, c: [yorumlar], be: hoca beğendi, bc: beğenince cevap denendi } */
import { BİZ, LİG, MEVKİ, DİZİLİŞ, zar, zarla, bölge, durum, sıradaki, hazır } from './lig.js';
import { koşullar, KİŞİ_, YOK, genç } from './kutu.js';
import { para } from './pazar.js';

const EN = 130, sınır = (x, a, b) => Math.max(a, Math.min(b, x)), seçR = (r, L) => L[(r() * L.length) | 0];
/* sabit karakterler: ad, kullanıcı adı, resim (platformekran.js, SİMGE; f: yüz), kendini anlatışı */
export const SABİT = {
  istifa: ['Hoca İstifa', 'hocaistifa54', 'i:kapi', 'Tek konum var. Hocam, o sensin.'], asker: ['Hocanın Askeri', 'hocaninaskeri', 'i:kalkan', 'Hocam ne yaptıysa doğrudur. Yanlış yaptıysa da doğrudur.'], nuri: ['Nuri Dede', 'nuridede1965', 'fD', '1965\'ten beri tribünde. Telefonu torunum kurdu.'],
  kedi: ['Tesisin Kedisi', 'tesisinkedisi', 'i:kedi', 'miyav. tesislerde yaşıyorum. kale arkası benim'], taktik: ['Taktik Tahtası', 'taktiktahtasi54', 'i:taktik', 'Oklar, daireler, soğuyan çaylar.'], sayi: ['Gereksiz İstatistik', 'gereksizsayi54', 'i:sayi', 'Kimsenin sormadığı sayılar.'],
  duyum: ['Duyumcu 54', 'duyumcu54', 'i:duyum', 'Kaynağım sağlam. Berber.'], kofte: ['Islama Köfteci Dayı', 'islamakofteci', 'i:kofte', 'Ocak açık, sohbet bedava.'], otobus: ['Deplasman Otobüsü', 'deplasmanotobusu', 'i:otobus', '46 koltuk, 1 sevda.'], gol: ['Sapanca Gölü', 'sapancagolu54', 'i:dalga', 'Göl. Gol değil. Karıştırmayın.'],
  cay: ['Tribün Çaycısı', 'tribuncaycisi', 'i:cay', 'Açık, koyu, bol şekerli. Gol olunca bekletirim.'], anne: ['Nermin Teyze', 'nerminteyze54', 'fT', 'Oğlum açtı bu hesabı. Çocuklar üşümesin.'], totem: ['Totem Dairesi', 'totemdairesi', 'i:yonca', 'Uğur işleri müdürlüğü. Çorabını değiştirme.'], haber: ['Platform54 Haber', 'p54haber', 'i:haber', 'Maç sonuçları, kulisler, tesisten kareler.'],
  evhoca: ['Evdeki Hoca', 'evdekihoca', 'i:oyun', 'Bilgisayarda beş kere şampiyon oldum.'], hava: ['Adapazarı Havası', 'adapazarihavasi', 'i:hava', 'Sabah sis, öğlen güneş, maçta yağmur.'], kaleci: ['Mahallenin Kalecisi', 'mahallekalecisi', 'i:el', 'Topu olan ben değildim.'], lise: ['Lise 2-B Tribünü', 'lise2b54', 'i:okul', 'son sıra. yazılıdan kaldık takımdan kalmadık'], ters: ['Ters Yorumcu', 'tersyorumcu', 'i:ters', '61 tahmin, 0 doğru.'],
};

/* ---------- Yazıların okunması ---------- */
const kod = s => { let h = 5381; for (const c of s) h = (Math.imul(h, 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
let B = null, HS = null, BİO = [], KM = {};
export function oku(M) {
  if (B) return B; B = []; let q; for (const s of M.SÖZ.split('\n')) {
    if (!s) continue; if (s[0] != '#') { q.L.push([kod(s), s]); continue; } const [an, ...P] = s.slice(2).split('; '); q = { an, ko: [], ki: null, kim: null, y: 0, x: 1, L: [] }; B.push(q);
    for (const p of P) if (p == '+') q.y = 1; else if (p == '-') q.y = -1; else if (p[0] == '@') q.kim = p.slice(1); else if (/^x\d/.test(p)) q.x = +p.slice(1); else if (p.startsWith('ko ')) q.ko = p.slice(3).split(' '); else if (p.startsWith('ki ')) q.ki = p.slice(3).split(' ');
  } KM = {}; for (const b of B) (KM[b.an] ||= []).push(b); HS = M.HESAP.split('\n').filter(Boolean).map(x => x.split('|')); BİO = M.BİO.split('\n').filter(Boolean); return B;
}
export const hesaplar = () => HS;

/* ---------- Ekler ---------- */
const harf = s => s.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').normalize('NFD').replace(/[^a-z0-9]/g, '');
function ekle(x, tür, ek) {
  if (tür == 'siz' || tür == 'sizlik') { const ü = x.toLocaleLowerCase('tr').match(/[aeıioöuü]/g)?.at(-1) || 'e', i = { a: 'ı', ı: 'ı', o: 'u', u: 'u', ö: 'ü', ü: 'ü' }[ü] || 'i'; return `${x}'s${i}z${tür == 'sizlik' ? `l${i}k` : ''}`; }
  const s = x.match(/\D(\d+)$/)?.[1]; return s ? x + ek(s, tür).slice(s.length) : ek(x, tür);
}
/* bilinmeyen yer tutucu kalırsa null döner, o yazı kullanılmaz */
function doldur(s, v, ek) { let eksik = false; const m = s.replace(/\{([^}:]+)(?::([^}]+))?\}/g, (_, k, tür) => { if (v[k] == null) { eksik = true; return ''; } const x = '' + v[k]; return tür ? ekle(x, tür, ek) : x; }); return eksik ? null : /^\{m[}:]/.test(s) ? m[0].toLocaleUpperCase('tr') + m.slice(1) : m; }

/* ---------- Durum ---------- */
const üstü = d => { const n = d.diz.split('-'); return { ilk: +n[0], sf: DİZİLİŞ[d.diz].filter(x => x[0] == 'SF').length, kn: DİZİLİŞ[d.diz].filter(x => /SĞK|SLK/.test(x[0]) && x[1] > .6).length }; };
/* mesaj koşullarına eklenenler: maçın kendisi ve hocanın seçimleri */
function ekKoşul(d, p, an, e) {
  const K = koşullar(d, an), m = d.son8?.at(-1), ko = (a, v) => (v ? K.add(a) : K.delete(a));
  if (e) { ko('kazandik', e.fr > 0); ko('berabere', !e.fr); ko('kaybettik', e.fr < 0); if (m) { const f = m[0] - m[1]; ko('sifir', !m[0] && !m[1]); ko('golcuMac', m[0] + m[1] >= 5); ko('tekFark', Math.abs(f) == 1); } ko('buyuktu', e.by); ko('kupaydi', e.kp); ko('zayifYenildik', e.fr < 0 && e.gf < -2.5); ko('gucluYendik', e.fr > 0 && e.gf > 2.5); }
  const { ilk, sf, kn } = üstü(d); ko('uclu', ilk == 3); ko('besli', ilk == 5); ko('dortForvet', d.diz == '4-2-4'); ko('tekForvet', sf == 1 && !kn); ko('savunmaOyunu', d.oyun == 'savunma'); ko('hucumOyunu', d.oyun == 'hücum'); ko('dizDegisti', p.dzD); ko('cokDegisti', p.fk >= 4); ko('hicDegismedi', p.ay >= 3); return K;
}
const oynadı = o => o.sür != null, EKKİ = { iyi: o => oynadı(o) && o.not >= 7.4, kotu: o => oynadı(o) && o.not < 5.7 }, özellik = (k, o, d) => (EKKİ[k] || KİŞİ_[k])?.(o, d);
const oyuncular = (d, L) => d.kadro.filter(o => !genç(o) && (!L || L.every(k => özellik(k, o, d))) && (!o.sk || L?.includes('sakat')));
const hocaAdı = d => { const a = (d.hoca?.ad || '').trim().split(' ')[0]; return !a || harf(a) == 'hoca' ? 'Hoca' : a + ' Hoca'; };
/* oyuncunun vekili: "Furkan" için Furkanvekili. Takımda adaşı varsa soyadından */
export function vekil(d, tam, kısa, no) { const a = tam.split(' ')[0], x = d.kadro.filter(o => o.ad.split(' ')[0] == a && o.ad != tam).length ? kısa.replace(/^.\. /, '') : a; return { a: x, ad: x + 'vekili', kul: harf(x) + 'vekili', r: 'v' + no, vk: 1 }; }
/* bu kariyerde hangi vekil çok, hangisi az yazar: hep aynı kalır */
const huy = (d, id) => { let h = d.tohum | 0; for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return .35 + (h >>> 0) % 1000 / 1000 * 1.9; };

/* ---------- Bir haftanın yazıları ---------- */
/* olay başına kaç yazı; yazmayan olay 1 yazıyı on kerede yedi kere getirir */
const KAÇ = { sampiyon: 7, yukseldik: 6, dustuk: 6, yukselemedik: 5, sezonBasi: 6, playoff: 4, avrupaSampiyon: 7, avrupa: 3, transferGeldi: 3, transferGitti: 3, avrupaTur: 2, kupaTur: 2, kupaElendik: 2, hakemHata: 3, varKarar: 2, karDurdu: 3, devreArasi: 3, macOncesi: 2, sezonSonu: 2, sakatAgir: 2, sakatSezon: 2, acilis: 4, cezaAldi: 1, altyapidanCikti: 1 };
/* olayın vekile düşen payı: [durum, olasılık] */
const VKOLAY = { teklif: ['teklif', .6], transferGitti: ['satildi', 1], transferGeldi: ['geldi', .9], sakatAgir: ['sakat', .6], sakatSezon: ['sakat', .6], sakatHafif: ['sakat', .35], sakatDondu: ['dondu', .5], cezaSari: ['cezali', .35] };
const SIRADA = new Set(['evde', 'deplasman', 'buyukMac', 'gucluRakip', 'zayifRakip']);
const CİDDİ = /^sakat(Hafif|Agir|Sezon)|^dustuk/;
/* erkek ağzından yazılanlar ve yalnız lig maçında doğru olanlar */
const ERKEK = /\bhanım\b|\beşim\b|[Bb]erber|saç ektir|baba niye|kayınvalide|oğlum diye|gelin de razı|baba oldu/, PUAN = /puan|averaj|\bhafta(yı|\.)|sezon sonunda/i;

export function platformİşle(d, M, MS) {
  oku(M); const p = (d.p54 ||= { b: [] }), Q = p.b; if (!Q?.length) return 0; p.b = []; p.L ||= []; p.g ||= {}; p.n ||= 0; p.s ??= 55; p.yok ||= {}; if (!p.L.length && !Q.some(q => q.an == 'acilis')) Q.push({ an: 'acilis' });
  const r = zarla(d), h = d.gün || 0, e = Q.find(q => q.an == 'macSonrasi'), hafta = Q.some(q => q.an == 'hafta') || !!e, yeni = [];
  if (e) maçtanSonra(d, p, e);
  const Kg = ekKoşul(d, p, 'gun', e), Km = e ? ekKoşul(d, p, 'macSonrasi', e) : null, s = d.aşama == 'bitti' ? null : sıradaki(d), rk = s && !s.bay ? (s.ev == BİZ ? s.dep : s.ev) : null, m = d.son8?.at(-1), T = d.aşama == 'lig' && d.hafta ? durum(d) : null, y = T ? T.findIndex(x => x.t == BİZ) : -1, ek = MS.ek;
  const V = { h: hocaAdı(d), son: m && m[3] != YOK ? m[3] : null, rakip: rk != YOK ? rk : null, sk: m ? `${m[0]}-${m[1]}` : null, diz: d.diz, sira: y >= 0 ? y + 1 : null, puan: y >= 0 ? T[y].p : null, hafta: d.hafta || null };
  /* aynı takımda, aynı haftada kimse iki kere yazmaz; son yazılardaki hesaplar da biraz dinlenir */
  const kimler = new Set(p.L.slice(-45).map(x => x.kul)), bölümN = new Map(), kişiN = {}, sabitler = new Set(), z = zar(d.tohum ^ 0x54), SK = Array.from({ length: 90 }, () => (z() * HS.length) | 0); /* SK: bu kariyerin müdavimleri */
  const hesap = (t, erkek) => { for (let i = 0; i < 40; i++) { const x = HS[r() < .42 ? seçR(r, SK) : (r() * HS.length) | 0]; if (kimler.has(x[1]) || erkek && x[2] == 'k') continue; kimler.add(x[1]); return { ad: x[0], kul: x[1], r: x[2] }; } return { ad: 'Tribünden Biri', kul: 'tribundenbiri', r: 't' }; };
  /* sıradaki maç ligde değilse puandan söz edilmez */ const ligN = !s || d.aşama == 'lig' && !s.kupa && !s.avr;
  const tavır = y => (y > 0 ? .35 + p.s / 60 : y < 0 ? .35 + (100 - p.s) / 60 : 1);
  /* uyan bölümlerden birini, oradan da en az görülmüş yazıyı seçer */
  function bul(an, K, { lig = true, olay = null, süz = null } = {}) {
    const A = [], cv = an == 'cv'; let top = 0; for (const q of KM[an] || []) {
      if (!q.ko.every(k => K.has(k)) || süz && !süz(q) || q.kim && sabitler.has(q.kim) || q.kim == 'rakip' && !(an == 'macOncesi' ? V.rakip : V.son)) continue; let P = null; if (q.ki) { P = oyuncular(d, q.ki).filter(o => !(kişiN[o.id] > 1)); if (!P.length) continue; }
      const taze = q.L.filter(([k]) => p.g[k] == null).length, w = q.x * Math.sqrt(taze + .12 * (q.L.length - taze)) * (an == 'macSonrasi' ? 1.6 ** (q.ko.length - 1) : 2.5 ** q.ko.length) * tavır(q.y) * (cv ? 1 : .32 ** (bölümN.get(q) || 0)) * (q.kim ? (cv ? .16 : .8) : 1) * (P && an == 'gun' ? .55 : 1); if (w > 0) A.push([top += w, q, P]);
    }
    while (A.length) {
      const x = r() * top, i = A.findIndex(a => a[0] > x), [, q, P] = A.splice(i < 0 ? A.length - 1 : i, 1)[0], L = q.L.filter(([, t]) => (lig && (ligN || !(an == 'macOncesi' || an == 'gun' && q.ko.some(k => SIRADA.has(k)))) || !PUAN.test(t)) && !yeni.some(n => n.a == t)), taze = L.filter(([k]) => p.g[k] == null), S = taze.length ? taze : L.sort((a, b) => p.g[a[0]] - p.g[b[0]]).slice(0, 3);
      const o = olay?.o ? { id: olay.o, kısa: olay.ad_, tam: olay.tam, no: olay.no, g: olay.g_ } : P ? seçR(r, P) : null; if (o?.g === 1) { A.length = 0; break; }
      for (let den = 0; S.length && den < 6; den++) {
        const [k, t] = S.splice((r() * S.length) | 0, 1)[0], kişi = o || (/\{o[:}]/.test(t) ? seçR(r, oyuncular(d)) : null), v = { ...V, ...(olay || {}), o: kişi?.kısa, yas: kişi?.yaş, x: typeof olay?.x == 'number' ? para(olay.x) : olay?.x, m: olay?.m ? ('' + olay.m).toLocaleLowerCase('tr') : null, h: V.h }, mt = doldur(t, v, ek);
        if (mt) { p.g[k] = h; bölümN.set(q, (bölümN.get(q) || 0) + 1); if (kişi) kişiN[kişi.id] = (kişiN[kişi.id] || 0) + 1; if (q.kim) sabitler.add(q.kim); return { q, a: t, m: mt, o: kişi }; }
      }
    } return null;
  }
  function vekilden(an, K, o, ko, olay) {
    const id = o.id, vk = vekil(d, o.tam || o.ad, o.kısa, o.no); if (an == 'vk' && kimler.has(vk.kul) && yeni.some(n => n.kim.kul == vk.kul)) return null;
    const L = (KM[an] || []).filter(q => !ko || q.ko.includes(ko)).filter(q => q.ko.every(k => k == ko || K.has(k))), S = L.flatMap(q => q.L.map(([k, t]) => ({ k, t, q, w: (p.g[k] == null ? 1 : p.g[k] < h - 20 ? .06 : .004) * (q.ko.length > 1 ? 1.8 : 1) * (q.y < 0 ? 1.15 : 1) })));
    for (let den = 0; den < 8 && S.length; den++) { let x = r() * S.reduce((a, b) => a + b.w, 0), i = S.findIndex(b => (x -= b.w) <= 0); const b = S.splice(i < 0 ? S.length - 1 : i, 1)[0], mt = doldur(b.t, { ...V, ...(olay || {}), a: vk.a, A: vk.a.toLocaleUpperCase('tr'), o: o.kısa, yas: o.yaş, n: p.yok[id] || null, x: typeof olay?.x == 'number' ? para(olay.x) : null }, ek); if (!mt) continue; p.g[b.k] = h; return { q: b.q, a: b.t, m: mt, o, kim: vk }; } return null;
  }
  const koy = (x, ekle_ = {}) => { if (!x) return null; const q = x.q, t = q.kim == 'rakip' ? rakipHesap(r, q.an == 'macOncesi' ? V.rakip : V.son) : null; x.kim ||= t || (q.kim ? { ad: SABİT[q.kim][0], kul: SABİT[q.kim][1], r: SABİT[q.kim][2], sb: q.kim } : hesap(x.m, ERKEK.test(x.m))); yeni.push(Object.assign(x, ekle_)); return x; };

  /* olaylar */
  for (const q of Q) {
    if (q.an == 'macSonrasi' || q.an == 'hafta' || !KM[q.an]) continue; const n = KAÇ[q.an] ?? (r() < .7 ? 1 : 0); for (let i = 0; i < n; i++) koy(bul(q.an, Kg, { olay: q }), { ciddi: CİDDİ.test(q.an) }); const w = VKOLAY[q.an];
    if (w && q.tam && !q.g_ && r() < w[1]) { const o = d.kadro.find(o => o.id == q.o); koy(vekilden('vk', Kg, { id: q.o, tam: q.tam, kısa: q.ad_, no: q.no, yaş: o?.yaş }, w[0], q)); }
  }
  /* maç */
  if (e) {
    const son = koy(bul('macSonrasi', Km, { lig: !!e.lg, süz: q => q.kim == 'haber' })); if (son) son.ilk = 1; for (let i = 0; i < 8; i++) koy(bul('macSonrasi', Km, { lig: !!e.lg, süz: q => q.kim != 'haber' }));
    const dön = new Set(Q.filter(q => /^(cezaBitti|sakatDondu)$/.test(q.an)).map(q => q.o)), D = d.kadro.filter(o => !genç(o)).map(o => ({ o, k: vekilDurum(d, p, o, dön) })).filter(x => x.k).map(x => ({ ...x, w: x.k[1] * huy(d, x.o.id) }));
    for (let i = 0; i < 3 && D.length; i++) { let x = r() * D.reduce((a, b) => a + b.w, 0), j = D.findIndex(b => (x -= b.w) <= 0); const { o, k } = D.splice(Math.max(0, j), 1)[0]; if (kişiN[o.id] > 1) { i--; continue; } koy(vekilden('vk', Km, o, k[0])); }
  }
  /* sıradan günler */
  if (hafta) {
    const bitti = d.aşama == 'bitti'; for (let i = bitti ? 2 : e ? 4 : 7; i > 0; i--) koy(bul('gun', Kg)); const D = bitti ? [] : d.kadro.filter(o => !genç(o) && !o.sk).map(o => ({ o, k: vekilGün(d, p, o, r) })).filter(x => x.k);
    for (let i = e ? 1 : 2; i > 0 && D.length; i--) { let x = r() * D.reduce((a, b) => a + huy(d, b.o.id), 0), j = D.findIndex(b => (x -= huy(d, b.o.id)) <= 0); const { o, k } = D.splice(Math.max(0, j), 1)[0]; koy(vekilden('vk', Kg, o, k)); }
  }

  /* yorumlar */
  const yorum = (an, K, süz) => bul(an, K, { süz }), çarp = d.lig == 's' ? 5 : d.lig == '1' ? 2 : 1;
  const L = yeni.map(x => {
    const c = [], ek_ = x_ => { if (x_) c.push({ ad: x_.kim.ad, kul: x_.kim.kul, r: x_.kim.r, m: x_.m }); }, q = x.q, o = x.o, kötü = q.ki?.includes('kotu') || q.ki?.includes('golsuz'), iyi = q.ki?.some(k => /^(iyi|golAtti|golcu|gelisen)$/.test(k));
    if (!x.ciddi) {
      if (o && !x.kim.vk && (kötü && r() < .85 || iyi && r() < .3)) ek_(vekilden(kötü ? 'vkcv' : 'vkov', Kg, o)); const n = r() < .5 ? 0 : r() < .75 ? 1 : 2;
      for (let i = 0; i < n; i++) { const S = Object.values(SABİT).find(a => a[1] == x.kim.kul), b = yorum('cv', Kg, b => (!b.y || b.y == q.y) && (!b.kim || SABİT[b.kim] != S)); if (!b) break; if (b.q.kim) { const a = SABİT[b.q.kim]; b.kim = { ad: a[0], kul: a[1], r: a[2] }; } else b.kim = hesap(b.m, false); if (!c.some(z => z.kul == b.kim.kul)) ek_(b); }
    }
    const ünlü = x.kim.sb || x.kim.vk, tb = ünlü ? 300 + r() * 1700 : Math.exp(1.3 + r() * 4.6) * (r() < .06 ? 9 : 1), b = Math.round(tb * çarp * (e?.by ? 1.6 : 1)); return { ad: x.kim.ad, kul: x.kim.kul, r: x.kim.r, m: x.m, k: x.kim.vk ? 'v' : q.y ? 'h' : '', ...(x.kim.vk ? { o: o.id } : {}), ...(q.y < 0 ? { e: 1 } : {}), b, p: Math.round(b * (.04 + r() * .16)), y: c.length + Math.round(b * r() * .07), c, ilk: x.ilk };
  });
  /* karışık sıra; maç sonucu haberi hepsinden önce düşer. Dakikalar yeniden eskiye artar */
  for (let i = L.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [L[i], L[j]] = [L[j], L[i]]; } L.sort((a, b) => (b.ilk || 0) - (a.ilk || 0)); let t = 1 + r() * 4; for (let i = L.length - 1; i >= 0; i--) { L[i].t = Math.round(t); t += 2 + r() * r() * 46; delete L[i].ilk; }
  for (const x of L) p.L.push({ n: ++p.n, h, ...x }); if (p.L.length > EN) p.L.splice(0, p.L.length - EN); p.tr = gündem(d, p, Kg, r, V); return L.length;
}
function maçtanSonra(d, p, e) {
  const m = d.son8?.at(-1) || [0, 0], f = m[0] - m[1], on = d.kadro.filter(oynadı).map(o => o.id), ilk = d.onbir.map(i => d.kadro[i]?.id);
  p.s = Math.round(sınır(p.s + (e.fr > 0 ? 5 + (f > 2 ? 2 : 0) : e.fr < 0 ? -6 - (f < -2 ? 3 : 0) : -1) * (e.by ? 1.5 : 1) + (55 - p.s) * .05, 3, 98)); p.dzD = p.dz && p.dz != d.diz ? 1 : 0; p.dz = d.diz; p.fk = p.on ? ilk.filter(i => !p.on.includes(i)).length : 0; p.ay = p.on && !p.fk ? (p.ay || 0) + 1 : 0; p.on = ilk;
  for (const o of d.kadro) if (on.includes(o.id)) delete p.yok[o.id]; else if (hazır(o)) p.yok[o.id] = (p.yok[o.id] || 0) + 1; for (const i in p.yok) if (!d.kadro.some(o => o.id == i)) delete p.yok[i];
}
/* maçtan sonra vekilin derdi: [durum, ağırlık] */
function vekilDurum(d, p, o, dön) {
  const S = d.sonM || {}, var_ = k => S[k]?.includes(o.id), n = p.yok[o.id] || 0; if (!oynadı(o)) { if (!hazır(o) || dön.has(o.id)) return null; const g = d.onbir.reduce((a, i) => a + (d.kadro[i]?.g || 0), 0) / 11, w = o.g > g - 4 ? 1.7 : .55; return n >= 3 ? ['uzun', w * 1.35] : ['oynamadi', w]; }
  if (o.ceza >= 2) return ['kirmizi', 5]; if (var_('iki')) return ['ikiGol', 7]; if (var_('gol')) return ['gol', 3.5]; if (o.not < 5.7) return ['kotu', 3.2]; if (var_('çık')) return ['cikti', 1.5]; if (o.not >= 7.4) return ['iyi', 1.7]; if (var_('gir')) return ['girdi', 1]; return ['normal', .35];
}
/* hafta içi vekilin konusu */
function vekilGün(d, p, o, r) {
  const L = [], i = d.onbir.indexOf(d.kadro.indexOf(o)), ek = (k, v, w = 1) => { if (v) for (let j = 0; j < w; j++) L.push(k); }; ek('satilik', o.satış, 6); ek('moralsiz', (o.mrl ?? 70) < 48, 3); ek('sozlesme', o.sz && o.sz.b <= d.yıl && !o.kira, 1); ek('yanlisMevki', i >= 0 && DİZİLİŞ[d.diz][i][0] != o.m, 4); ek('yorgun', i >= 0 && o.en < 58, 2);
  ek('golcu', KİŞİ_.golcu(o, d), 3); ek('gelisen', KİŞİ_.gelisen(o, d), 2); ek('golsuz', KİŞİ_.golsuz(o, d), 4); ek('genc', o.yaş <= 21); ek('tecrubeli', o.yaş >= 32); ek('yedek', i < 0 && hazır(o), 3); ek('asil', i >= 0, 3); return L.length ? seçR(r, L) : null;
}
const rakipHesap = (r, t) => { const a = seçR(r, [`${t} Sevdalısı`, `${t} Taraftarı`, `Bir ${t} Taraftarı`, `${t} Deplasmanda`]); return { ad: a, kul: harf(a).slice(0, 22), r: 'r' + t }; };

/* ---------- Gündem ---------- dört başlık: [yazı, kaç paylaşım] */
function gündem(d, p, K, r, V) {
  const A = [], ek = (v, ...L) => { if (v) A.push(seçR(r, L)); }, uz = Object.entries(p.yok).filter(([, n]) => n >= 3).map(([i]) => d.kadro.find(o => o.id == i)).filter(o => o && !genç(o)), gl = d.kadro.filter(o => d.sonM?.gol.includes(o.id) && !genç(o)), çok = uz.sort((a, b) => b.g - a.g)[0], son = V.son?.replace(/[^\p{L}\d]/gu, '');
  ek(K.has('kaybettik') && p.s < 45, '#Hocaİstifa', '#YeterHocam', '#HocamBirŞeyDe'); ek(K.has('kaybettik') && p.s >= 45, '#OlurBöyleŞeyler', '#HaftayaBakalım', '#YıkılmadıkAyaktayız'); ek(K.has('kazandik'), '#BugünBayram', '#YeşilSiyahAkşam', '#KornayaBas'); ek(K.has('berabere'), '#NeSevindikNeÜzüldük', '#Berabere', '#YarımSevinç'); ek(gl.length, ...gl.map(o => `#${vekil(d, o.ad, o.kısa, o.no).a}Attı`)); ek(çok, `#${çok ? vekil(d, çok.ad, çok.kısa, çok.no).a : ''}Oynasın`);
  ek(K.has('lider'), '#ZirveBizim', '#Lider54'); ek(K.has('dususHatti'), '#BuTakımDüşmez', '#HepBirlikte'); ek(son && r() < .5, `#Sakaryaspor${son}`); ek(K.has('kisAyi') && r() < .4, 'Tribünde sahlep', '#KürekBende'); for (const x of ['Islama köfte', 'Kabak tatlısı', 'Sol bek', '#Tatangalar', '#54DakikaÜçlü', 'Çekirdek fiyatları', '#KombineKokusu', 'Çark Caddesi', '#YarımEkmek', 'Hocanın montu'].sort(() => r() - .5)) A.push(x);
  let n = 9 + r() * 14; return [...new Set(A)].slice(0, 4).map(x => { const y = [x, Math.round(n * 1000 * (d.lig == 's' ? 4 : d.lig == '1' ? 2 : 1))]; n *= .45 + r() * .3; return y; });
}

/* ---------- Ekranın kullandıkları ---------- */
/* 1.2'den önceki kayıtlarda akış yoktur: ilk açılışta sıradan bir haftayla başlar */
export const platformKur = d => { if (!d.p54) d.p54 = { b: [{ an: 'hafta' }] }; };
/* hoca bir yazıyı beğenince sahibi kimi zaman cevap yazar; kaldırıp yeniden beğenmek yeni cevap getirmez */
export function beğen(d, x, ek) {
  x.be = x.be ? 0 : 1; x.b += x.be ? 1 : -1; if (!x.be || x.bc || !B || x.r[0] == 'r') return; x.bc = 1; const vk = x.k == 'v', sb = Object.keys(SABİT).find(k => SABİT[k][1] == x.kul), S = (KM[vk ? 'vkbegendi' : 'begendi'] || []).filter(q => (q.kim ? q.kim == sb : !q.y || x.e)), özel = S.filter(q => q.kim), Q = özel.length ? özel : x.e ? S.filter(q => q.y) : S; if (!özel.length && Math.random() > .6) return;
  const p = d.p54, L = Q.flatMap(q => q.L), taze = L.filter(([k]) => p.g[k] == null), [k, t] = seçR(Math.random, taze.length ? taze : L); p.g[k] = d.gün || 0; const m = doldur(t, { a: vk ? x.ad.replace(/vekili$/, '') : null }, ek); if (m) { x.c.push({ ad: x.ad, kul: x.kul, r: x.r, m }); x.y++; }
}
const bioSeç = (x, n) => { const L = BİO.filter(b => (x.r == 'k' ? !/babası|Eski kaptan|Şoförüm/.test(b) : !/Kocam/.test(b))); return L[n % L.length] || ''; };
/* hesabın kendini anlatışı ve takipçi sayısı: hesaba göre hep aynı */
export function hesapBilgi(d, x) { const sb = Object.values(SABİT).find(a => a[1] == x.kul), n = parseInt(kod(x.kul), 36), ün = sb || x.k == 'v'; return { bio: sb ? sb[3] : x.r[0] == 'v' ? `${x.ad.replace(/vekili$/, '')} sahada değilse ben buradayım. Tek işim vekillik.` : x.r[0] == 'r' ? 'Deplasmandan bakıyorum.' : bioSeç(x, n), takip: ün ? 4000 + n % 26000 : 40 + n % 900, eder: ün ? 1 + n % 54 : 60 + (n >>> 5) % 700 }; }
export const platformu = d => d.p54, yeniYazı = d => (d.p54?.L || []).filter(x => x.n > (d.p54.ok || 0)).length;
/* kartta öne çıkanlar: son haftadan sırayla bir vekil, bir hocaya yazılan, bir de öteki; her birinin en beğenileni */
export const öne = (d, n) => { const L = d.p54?.L || [], h = L.at(-1)?.h, S = ['v', 'h', ''].map(k => L.filter(x => x.h == h && x.k == k && x.r != 'i:haber').sort((a, b) => b.b - a.b)), A = []; for (let i = 0; A.length < n && S.some(s => s[i]); i++) for (const s of S) if (s[i] && A.length < n) A.push(s[i]); return A; };
export const zaman = (d, x) => { const n = (d.gün || 0) - x.h; return n > 0 ? `${n} hf` : x.t < 60 ? `${x.t} dk` : `${(x.t / 60) | 0} sa`; };
