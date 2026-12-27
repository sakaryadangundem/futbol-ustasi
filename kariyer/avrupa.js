/* Sakaryaspor Kariyer: Avrupa kupaları. Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi. Ekrana hiçbir şey çizmez.
   Kim nereye gider (TFF, 2026-27; UEFA'nın 2027-28 kontenjanı da aynı): lig birincisi Şampiyonlar Ligi'ne direkt, ikinci ön elemeye. Türkiye Kupası'nı alan Avrupa Ligi ön elemesine.
   Kupayı alan ayrı bir takımsa 3. Avrupa Ligi, 4. Konferans Ligi ön elemesine; kupayı ilk dörtten biri aldıysa 5. de gider. Gerçekte iki, üç tur süren ön eleme burada tek eşleşmedir.
   Ön elemede kalan bir alt kupaya düşer. Lig aşaması 36 takım, tek tablo: ilk 8 son 16'ya, 9-24 arası play-off'a. Sonrası çift maç, final tarafsız sahada tek maç.
   d.avr = { k: 'şl'|'al'|'kl', faz: 'ön'|'lig'|'po'|'16'|'8'|'4'|'f', n: fazın kaçıncı maçı, hafta: hangi lig haftasından önce, geç: [biten eşleşmeler], bitti: 'elendi'|'kazandı', şamp,
     lig aşaması: tk: [36 ad, çember sırası], ters, s: [[skorlar]…], sr: [sıra], yer
     eşleşme: rk, üst: rövanş bizde mi, ilk: [biz, rakip], ağ: [ağaçtaki takımlar, sırayla] } */
import { BİZ, zar, zarla, çember, karıştır, tablo, hızlıMaç, güçOku, ligdekiler } from './lig.js';
import { YABANCI, BÜYÜK5 } from './avtakim.js';

const M = 1e6, YOK = 'Kocaelispor';
/* kat: lig aşamasına katılma payı, g ve b: galibiyet ve beraberlik, ilk8, tur: o tura çıkma payı, kupa: şampiyonluk; milyon ₺ */
export const AVR = {
  şl: { ad: 'Şampiyonlar Ligi', maç: 8, kat: 130, g: 16, b: 5, ilk8: 25, tur: { 16: 35, 8: 45, 4: 55, f: 70 }, kupa: 90, ön: [81, 87], alt: 'al' },
  al: { ad: 'Avrupa Ligi', maç: 8, kat: 50, g: 7, b: 2.3, ilk8: 10, tur: { 16: 12, 8: 16, 4: 22, f: 30 }, kupa: 40, ön: [76, 82], alt: 'kl' },
  kl: { ad: 'Konferans Ligi', maç: 6, kat: 28, g: 4, b: 1.3, ilk8: 5, tur: { 16: 7, 8: 9, 4: 13, f: 20 }, kupa: 28, ön: [71, 78] },
};
export const FAZ = { ön: 'ön eleme', lig: 'lig aşaması', po: 'play-off', 16: 'son 16', 8: 'çeyrek final', 4: 'yarı final', f: 'final' };
/* 34 haftalık lige göre haftalar; takvim gerçeğine yakın: ön eleme ağustosta, lig aşaması eylül-ocak, final mayısta */
const HAFTA = { ön: [0, 1], lig: [4, 6, 9, 11, 12, 15, 17, 18], po: [21, 22], 16: [23, 25], 8: [27, 28], 4: [30, 31], f: [33] };
const haftası = (d, faz, n) => Math.round(HAFTA[faz][n] * (d.haftalar.length - 1) / 33);
const gir = (d, faz, n = 0) => { const v = d.avr; v.faz = faz; v.n = n; v.hafta = haftası(d, faz, n); };

/* ---------- Kim gidiyor ---------- */
/* Türkiye Kupası'nı alan. Biz almadıysak: finalde bizi yenen, yoksa Süper Lig'in güçlülerinden biri. Aynı sezonda hep aynı */
export function kupaAlan(d) {
  const k = d.kupa, g = k?.geçmiş.at(-1); if (k?.bitti == 'kazandı') return BİZ; if (g?.tur == 5) return g.rakip;
  const r = zar(d.tohum * 31 + d.yıl); r(); return ligdekiler(d, 's').filter(t => t != BİZ && t != YOK).map(t => [t, d.takım[t].güç + r() * 15]).sort((a, b) => b[1] - a[1])[0][0];
}
/* sezon bitince: { biz: { k, ön } | null, tr: { şl, al, kl } öteki Türk takımları, kupa: kupayı alan } */
export function avrHak(d) {
  const kupa = kupaAlan(d), sıra = (d.lig == 's' && d.sıra ? d.sıra : ligdekiler(d, 's').sort((a, b) => d.takım[b].güç - d.takım[a].güç)), ilk2 = sıra.slice(0, 2), öb = sıra.slice(2).filter(t => t != kupa), L = [[ilk2[0], 'şl', 0], [ilk2[1], 'şl', 1]];
  L.push([ilk2.includes(kupa) ? öb.shift() : kupa, 'al', 1], [öb[0], 'al', 1], [öb[1], 'kl', 1]);
  const r = zar(d.tohum * 17 + d.yıl), tr = { şl: [], al: [], kl: [] }; let biz = null; r();
  for (const [t, k, ön] of L) { if (t == BİZ) { biz = { k, ön }; continue; } const q = !ön || r() < .55 ? k : AVR[k].alt; if (q && t != YOK) tr[q].push(t); }
  return { biz, tr, kupa };
}
/* Süper Lig'de sıranın götürdüğü kupa; tabloda renk için. Kupayı alanın yeri sezon sonunda belli olur */
export const sıraKupa = y => (y <= 2 ? 'şl' : y == 3 ? 'al' : y == 4 ? 'kl' : null);

/* ---------- Kura ---------- */
const seç = (r, L) => L[r() * L.length | 0];
/* yeni sezon başlarken. H: avrHak'ın verdiği */
export function avrKur(d, H) {
  delete d.avr; if (!H.biz) return; const { k, ön } = H.biz, r = zarla(d); d.avr = { k, tr: H.tr, geç: [] };
  if (!ön) return ligKur(d); const [a, b] = AVR[k].ön; gir(d, 'ön'); d.avr.rk = seç(r, Object.values(YABANCI).filter(t => t.güç >= a && t.güç <= b)).ad; d.avr.üst = r() < .5;
}
/* üç kupanın yabancı takımları; bir ülkeden çok takım gelmesin */
function katılanlar(k, tr, r, var_) {
  const S = Object.values(YABANCI).filter(t => !var_.includes(t.ad)).map(t => [t, t.güç + r() * 7]).sort((a, b) => b[1] - a[1]).map(x => x[0]), n = {}, L = { şl: [], al: [], kl: [] }, SIR = ['şl', 'al', 'kl'], en = (q, t) => (BÜYÜK5.includes(t.ülke) ? { şl: 5, al: 2, kl: 1 } : { şl: 2, al: 2, kl: 2 })[q];
  for (const t of S) for (const q of SIR) { const c = q + t.ülke; if (L[q].length < 35 - tr[q].length && (n[c] || 0) < en(q, t)) { L[q].push(t.ad); n[c] = (n[c] || 0) + 1; break; } }
  for (const q of SIR) for (const t of S) if (L[q].length < 35 - tr[q].length && !SIR.some(z => L[z].includes(t.ad))) L[q].push(t.ad); return [...tr[k], ...L[k]];
}
/* lig aşaması: torbaların her birinden eşit sayıda rakip, yarısı evimizde; aynı ülkeden en çok iki rakip, Türk takımı yok */
function ligKur(d) {
  const v = d.avr, r = zarla(d), n = AVR[v.k].maç, ön = v.geç.at(-1)?.rk, D = katılanlar(v.k, v.tr, r, ön ? [ön] : []).sort((a, b) => güçOku(d, b) - güçOku(d, a)), T = n == 8 ? 4 : 6, boy = Math.ceil(D.length / T), ü = {}, ev = [], dep = [], yer = karıştır([0, 0, 0, 1, 1, 1], r);
  for (let t = 0; t < T; t++) { const P = karıştır(D.slice(t * boy, (t + 1) * boy).filter(x => YABANCI[x]), r); for (let i = 0; i < n / T; i++) { const x = P.find(q => (ü[YABANCI[q].ülke] || 0) < 2 && !ev.includes(q) && !dep.includes(q)); ü[YABANCI[x].ülke] = (ü[YABANCI[x].ülke] || 0) + 1; (n == 8 ? i : yer[t]) ? dep.push(x) : ev.push(x); } }
  karıştır(ev, r); karıştır(dep, r); const O = Array.from({ length: n }, (_, h) => (h % 2 ? dep : ev)[h >> 1]);
  Object.assign(v, { tk: [BİZ, ...karıştır(D.filter(x => !O.includes(x)), r), ...O.reverse()], ters: r() < .5 ? 1 : 0, s: [] }); delete v.tr; delete v.rk; delete v.ilk; gir(d, 'lig');
}
/* çember yönteminde ilk sıradaki (biz) her hafta listenin sonundakiyle oynar */
export const avrHaftalar = v => çember(v.tk).slice(0, AVR[v.k].maç).map(h => (v.ters ? h.map(([a, b]) => [b, a]) : h));
export const avrTablo = v => tablo(v.tk, avrHaftalar(v), v.s);

/* ---------- Maç ---------- */
/* sıradaki Avrupa maçı; lig.js sıradaki() bunu verir */
export function avrMaç(d) {
  const v = d.avr, ad = AVR[v.k].ad; if (v.faz == 'lig') { const [ev, dep] = avrHaftalar(v)[v.n].find(m => m.includes(BİZ)); return { ev, dep, ad: `${ad}, ${v.n + 1}. maç`, avr: 1 }; }
  if (v.faz == 'f') return { ev: BİZ, dep: v.rk, ad: `${ad} finali`, avr: 1, eleme: 1, tarafsız: true };
  const biz = v.n ? v.üst : !v.üst, s = { ev: biz ? BİZ : v.rk, dep: biz ? v.rk : BİZ, ad: `${ad}, ${FAZ[v.faz]}, ${v.n ? 'rövanş' : 'ilk maç'}`, avr: 1 }; return v.n ? { ...s, eleme: 1, ilk: biz ? v.ilk : [v.ilk[1], v.ilk[0]] } : s;
}
/* bizim olmadığımız eşleşme: x tabloda önde olan, rövanş onun evinde */
function eşleşme(d, x, y, r, tek) { const a = güçOku(d, x), b = güçOku(d, y), m = hızlıMaç(a, b, r, tek), i = tek ? [0, 0] : hızlıMaç(b, a, r), p = m[0] + i[1], q = m[1] + i[0]; return p == q ? (r() < .5 ? x : y) : p > q ? x : y; }
/* ağaçta bir tur: L ikişer ikişer eşleşir; bizim eşleşmemizi biz veririz */
function turOyna(d, L, r, biz) { const v = d.avr, K = []; for (let i = 0; i < L.length; i += 2) { const S = [L[i], L[i + 1]]; if (S.includes(BİZ) && biz) { K.push(biz); continue; } S.sort((a, b) => v.sr.indexOf(a) - v.sr.indexOf(b)); K.push(eşleşme(d, ...S, r, L.length == 2)); } return K; }
const FAZN = { 16: '16', 8: '8', 4: '4', 2: 'f' };
/* ağaçtaki yerimize göre sıradaki eşleşme */
function eşKur(d) { const v = d.avr, i = v.ağ.indexOf(BİZ); v.rk = v.ağ[i ^ 1]; v.üst = v.sr.indexOf(BİZ) < v.sr.indexOf(v.rk); delete v.ilk; gir(d, FAZN[v.ağ.length]); }
/* biz yokken kupa kime gitti */
const kalan = (d, L, r) => { while (L.length > 1) L = turOyna(d, L, r); return L[0]; };
/* Lig aşaması bitti. Seriler: 1-2 ile 15-18, 3-4 ile 13-20, 5-6 ile 11-22, 7-8 ile 9-24 arasının galibi; 1 ile 2 ancak finalde karşılaşır */
function ağaçKur(d, r) {
  const v = d.avr, S = v.sr, Ç = [[0, 14, 16], [2, 12, 18], [4, 10, 20], [6, 8, 22]].map(([a, b, c]) => { const x = karıştır([S[a], S[a + 1]], r), y = karıştır([S[b], S[b + 1]], r), z = karıştır([S[c], S[c + 1]], r); return [0, 1].map(i => ({ baş: x[i], ç: [y[i], z[i]] })); }); return [Ç[0][0], Ç[3][0], Ç[1][0], Ç[2][0], Ç[0][1], Ç[3][1], Ç[1][1], Ç[2][1]];
}
function ligBitti(d, r, ö) {
  const v = d.avr, P = AVR[v.k], S = v.sr = avrTablo(v).map(x => x.t), yer = v.yer = S.indexOf(BİZ) + 1, A = ağaçKur(d, r), bizim = A.find(q => q.ç.includes(BİZ));
  v.ağ = A.flatMap(q => [q.baş, q == bizim ? null : eşleşme(d, ...q.ç, r)]); if (yer <= 8) { ö.para.push(['ilk 8', P.ilk8], [FAZ[16], P.tur[16]]); eşKur(d); ö.tur = true; ö.söz = `Lig aşamasını ${yer}. bitirdin, direkt son 16'dasın!`; }
  else if (bizim) { v.rk = bizim.ç.find(t => t != BİZ); v.üst = yer <= 16; delete v.ilk; gir(d, 'po'); ö.tur = true; ö.söz = `Lig aşamasını ${yer}. bitirdin, play-off oynayacaksın.`; }
  else { v.bitti = 'elendi'; v.şamp = kalan(d, v.ağ, r); ö.tur = false; ö.söz = `Lig aşamasını ${yer}. bitirdin. İlk 24 devam ediyor, Avrupa burada bitti.`; }
}
/* skor: [ev, dep]; pen: penaltılarda ev sahibi kazandı mı. Dönen: { tur: geçtik mi (belli değilse null), söz: maç sonunda okunacak satır, para: [[ad, milyon ₺]…] } */
export function avrBitir(d, skor, pen = null) {
  const v = d.avr, P = AVR[v.k], s = avrMaç(d), [a, b] = s.ev == BİZ ? skor : [skor[1], skor[0]], r = zarla(d), ö = { tur: null, söz: '', para: [] };
  if (v.faz == 'lig') {
    v.s[v.n] = avrHaftalar(v)[v.n].map(([e, k]) => (e == BİZ || k == BİZ ? skor : hızlıMaç(güçOku(d, e), güçOku(d, k), r))); if (a >= b) ö.para.push([a > b ? 'galibiyet' : 'beraberlik', a > b ? P.g : P.b]);
    if (v.n + 1 < P.maç) gir(d, 'lig', v.n + 1); else ligBitti(d, r, ö); return ö;
  }
  if (v.faz != 'f' && !v.n) { v.ilk = [a, b]; gir(d, v.faz, 1); return ö; }
  const i = v.ilk || [0, 0], A = a + i[0], B = b + i[1], geç = A == B ? pen != null && pen == (s.ev == BİZ) : A > B, faz = v.faz; v.geç.push({ k: v.k, faz, rk: v.rk, m: v.ilk ? [v.ilk, [a, b]] : [[a, b]], pen: A == B, geç }); ö.tur = geç;
  if (faz == 'ön') {
    if (geç) { ligKur(d); ö.para.push(['katılım payı', P.kat]); ö.söz = `Ön elemeyi geçtin, ${P.ad} lig aşamasındasın!`; }
    else if (P.alt) { v.k = P.alt; ligKur(d); ö.para.push(['katılım payı', AVR[v.k].kat]); ö.söz = `Ön elemede kaldın. ${AVR[v.k].ad} lig aşamasında devam ediyorsun.`; }
    else { v.bitti = 'elendi'; delete v.tr; ö.söz = `${P.ad} ön elemesinde elendin.`; }
    return ö;
  }
  if (faz == 'po') { const j = v.ağ.indexOf(null); v.ağ[j] = geç ? BİZ : v.rk; if (geç) { ö.para.push([FAZ[16], P.tur[16]]); eşKur(d); ö.söz = `Son 16'dasın! Rakip ${v.rk}.`; } else { v.bitti = 'elendi'; v.şamp = kalan(d, v.ağ, r); ö.söz = 'Play-off turunda elendin.'; } return ö; }
  v.ağ = turOyna(d, v.ağ, r, geç ? BİZ : v.rk);
  if (!geç) { v.bitti = 'elendi'; v.şamp = kalan(d, v.ağ, r); ö.söz = faz == 'f' ? 'Finalde kaybettin. Yine de tarih yazdın.' : `${{ 16: 'Son 16', 8: 'Çeyrek final', 4: 'Yarı final' }[faz]} turunda elendin.`; }
  else if (faz == 'f') { v.bitti = 'kazandı'; v.şamp = BİZ; ö.para.push(['şampiyonluk', P.kupa]); ö.söz = `${P.ad} kupası bizim!`; }
  else { eşKur(d); ö.para.push([FAZ[v.faz], P.tur[v.faz]]); ö.söz = v.faz == 'f' ? `Finaldesin! Rakip ${v.rk}.` : `${{ 8: 'Çeyrek final', 4: 'Yarı final' }[v.faz]}desin! Rakip ${v.rk}.`; }
  return ö;
}
