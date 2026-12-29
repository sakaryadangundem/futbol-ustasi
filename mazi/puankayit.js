/* MAZİ LİGİ SIRALAMASI kaydı: bir sezonda en çok puan toplayanlar, herkese aynı liste. Yayındaki sitede Firestore'da durur, taslakta (ORTAK yok) yalnız bu telefonda.
   lig/hepsi ve lig/{sezon}: {k: {uid: {ad, y, p, g, b, m, a, o, z, t}}, x} (y sezon, p puan, g b m galibiyet beraberlik yenilgi, a averaj, o kendi oynadığı maç, z en düşük zorluk, x yerini bırakan satır).
   Bir liste tek belge, tek okuma. Kişi yalnız kendi satırını yazar, listede en çok 100 satır kalır. Kurallar: ../firebase/firestore.rules */
import { ağ, YEREL } from './anikayit.js';
import { adSüz } from '../adsuz.js';

export const ÇOK = 100, AZ_MAÇ = 10, AD_EN = 14; const YR = 'futbolustasi-lig-yerel', AD = 'futbolustasi-lig-ad', SAYI = ['y', 'p', 'g', 'b', 'm', 'a', 'o', 'z'];
const oku = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* gizli sekme */ } };
/* sıralamada galibiyet her sezonda 3 puandır, yoksa 1987'den önceki sezonlar geride kalırdı */
export const puanı = s => s.g * 3 + s.b; const önde = (a, b) => b.p - a.p || b.a - a.a || a.t - b.t;
const diz = k => Object.entries(k || {}).map(([u, s]) => ({ ...s, u, t: +s.t || 0 })).filter(s => typeof s.ad == 'string' && SAYI.every(q => Number.isInteger(s[q]))).sort(önde);
/* taslaktaki liste boş görünmesin: uydurma satırlar, ekranda örnek olduğu yazar */
const ÖRNEK = YEREL ? Object.fromEntries([['Örnek Ahmet', 1983, 25, 6, 3, 41], ['Örnek Zeynep', 1987, 27, 7, 4, 39], ['Örnek Murat', 1975, 19, 7, 4, 28], ['Örnek Elif', 1992, 20, 6, 4, 33], ['Örnek Kerem', 1983, 19, 8, 7, 22], ['Örnek Selin', 1983, 16, 9, 9, 11], ['Örnek Hasan', 1996, 17, 8, 9, 14]].map(([ad, y, g, b, m, a], i) => ['ö' + i, { ad, y, p: g * 3 + b, g, b, m, a, o: g + b + m - i * 3, z: 1 + i % 3, t: i }])) : null;
const B_ = new Map;
/* n: 'hepsi' ya da sezon. Baştan sona sıralı satırlar; benim: bu telefonun satırı */
export async function liste(n = 'hepsi', taze) {
  if (YEREL) return diz(Object.fromEntries(Object.entries({ ...ÖRNEK, ...(oku(YR)?.[n] || {}) }).filter(([, s]) => n == 'hepsi' || s.y == n))).map(s => ({ ...s, benim: s.u == 'ben' }));
  const b = B_.get(n); if (b && !taze && Date.now() - b.t < 6e4) return b.l; const y = await ağ.belge('lig/' + n), l = diz(y?.k).map(s => ({ ...s, benim: s.u == ağ.uid() })); B_.set(n, { l, t: Date.now() }); return l;
}
export const adım = () => oku(AD) || '';
/* ad uygun değilse nedenini döndürür */
export const adHata = a => { a = a.trim(); if (!a) return 'Listede görünecek adını yaz.'; const h = [...a].length > AD_EN ? `Ad en çok ${AD_EN} harf olsun.` : adSüz(a); return /^Bu adla/.test(h) ? 'Bu ad olmaz, başka bir takma ad yaz.' : h; };
const değer = v => (typeof v == 'number' ? { integerValue: String(v) } : { stringValue: v });
/* bir listeye yazar: satır listede bizimkinden iyiyse, listeye giremiyorsa dokunmaz */
async function koy(n, s) {
  for (let d = 0; ; d++) {
    const u = ağ.uid(), L = await liste(n, true), ben = L.find(q => q.u == u); if (ben && (ben.p > s.p || ben.p == s.p && ben.a >= s.a)) return; const son = L.at(-1), x = !ben && L.length >= ÇOK ? son.u : ''; if (x && son.p >= s.p) return;
    const ad = `${ağ.P}/lig/${n}`, yol = q => 'k.`' + q + '`'; try { await ağ.iste(`${ağ.FS}${ağ.P}:commit`, { method: 'POST', headers: ağ.B(), body: JSON.stringify({ writes: [{ update: { name: ad, fields: { x: değer(x), k: { mapValue: { fields: { [u]: { mapValue: { fields: Object.fromEntries(Object.entries(s).map(([k, v]) => [k, değer(v)])) } } } } } } }, updateMask: { fieldPaths: [yol(u), 'x', ...(x ? [yol(x)] : [])] }, updateTransforms: [{ fieldPath: yol(u) + '.t', setToServerValue: 'REQUEST_TIME' }] }] }) }); return; }
    catch (e) { /* arada başkası yazdıysa liste yeniden okunur */ if (e != 'ret' || d > 1) throw e; }
  }
}
/* s: {ad, y, g, b, m, a, o, z}. Döner: {r: 'tamam' | 'ret' | 'sınır' | 'bağlantı', yer: bütün sezonlardaki sırası (yoksa 0), yerS: o sezondaki sırası} */
export async function gönder(q) {
  const s = { ad: q.ad.trim(), y: q.y, p: puanı(q), g: q.g, b: q.b, m: q.m, a: q.a, o: q.o, z: q.z }, yer = async n => (await liste(n, true)).findIndex(x => x.benim) + 1; yaz(AD, s.ad);
  try {
    if (YEREL) { const Y = oku(YR) || {}; for (const n of ['hepsi', s.y]) { const e = Y[n]?.ben; if (!e || e.p < s.p || e.p == s.p && e.a < s.a) Y[n] = { ben: { ...s, t: Date.now() } }; } yaz(YR, Y); }
    else { await ağ.kimlik(true); await koy('hepsi', s); await koy(String(s.y), s); }
    return { r: 'tamam', yer: await yer('hepsi'), yerS: await yer(String(s.y)) };
  } catch (e) { console.warn('sıralama', e); return { r: typeof e == 'string' ? e : 'bağlantı' }; }
}
