/* Mazi ligi: seçilen sezonun Süper Lig'i efsane kadroyla baştan sona oynanır. Ekrana hiçbir şey çizmez (ekranlar ligekran.js).
   Kayıt yalnız sonuçları tutar: {y: sezon, t: tohum, h: sıradaki hafta, s: [hafta][maç] = [ev, dep]}; fikstür tohumdan yeniden çıkar */
import { fikstür, hızlıMaç, zar } from '../kariyer/lig.js';
import { sıralama, rakipOku, SEZONLAR } from './rakip.js';

/* o sezon ligde değilsek sonuncunun yerine gireriz, takım sayısı değişmez */
export const vardık = y => sıralama(y).includes('SAK'), yerimiz = y => sıralama(y).indexOf('SAK') + 1;
export const takımlar = y => { const L = sıralama(y); return L.includes('SAK') ? L : [...L.slice(0, -1), 'SAK']; };
/* galibiyete üç puan 1987-88'de başladı (en.wikipedia.org, 1987-88 1. Lig) */
export const galPuan = y => (y >= 1987 ? 3 : 2);
export const yeniLig = (y, t = (Math.random() * 1e9) | 0) => ({ y, t, h: 0, s: [] });
export const geçerli = l => !!l && SEZONLAR.includes(l.y) && Number.isInteger(l.t) && Array.isArray(l.s) && l.h === l.s.length;
let bel = null; export const haftalar = l => { const k = l.y + '|' + l.t; if (bel?.k != k) bel = { k, H: fikstür(takımlar(l.y), zar(l.t)) }; return bel.H; };
const güç = (y, k, biz) => (k == 'SAK' ? biz : rakipOku(`S|${y}|${k}`).g);
export const bitti = l => l.h >= haftalar(l).length;
/* sıradaki maçımız: {i: haftadaki yeri, ev, kod}. Takım sayısı tekse bir hafta boş geçeriz: null */
export function maçımız(l, h = l.h) { const H = haftalar(l)[h], i = H ? H.findIndex(m => m.includes('SAK')) : -1; if (i < 0) return null; const [e, d] = H[i]; return { i, ev: e == 'SAK', kod: e == 'SAK' ? d : e }; }
/* haftayı bitirir. biz: maçımızın skoru, önce biz; verilmezse hesaplanır */
export function haftaBitir(l, gücümüz, biz = null) {
  const H = haftalar(l)[l.h]; if (!H) return; const r = zar((l.t + 7919 * (l.h + 1)) | 0), m = maçımız(l);
  l.s.push(H.map(([e, d], i) => { const x = hızlıMaç(güç(l.y, e, gücümüz), güç(l.y, d, gücümüz), r); return m && i == m.i && biz ? (m.ev ? [biz[0], biz[1]] : [biz[1], biz[0]]) : x; })); l.h++;
}
/* puan durumu: puan, averaj, atılan gol */
export function tablo(l) {
  const P = galPuan(l.y), T = new Map(takımlar(l.y).map(t => [t, { t, o: 0, g: 0, b: 0, m: 0, a: 0, y: 0, p: 0 }])), H = haftalar(l);
  l.s.forEach((w, h) => w.forEach(([a, b], i) => { const [e, d] = H[h][i], E = T.get(e), D = T.get(d); E.o++; D.o++; E.a += a; E.y += b; D.a += b; D.y += a; if (a > b) { E.g++; D.m++; E.p += P; } else if (b > a) { D.g++; E.m++; D.p += P; } else { E.b++; D.b++; E.p++; D.p++; } }));
  return [...T.values()].sort((x, y) => y.p - x.p || (y.a - y.y) - (x.a - x.y) || y.a - x.a || x.t.localeCompare(y.t, 'tr'));
}
export const sıramız = l => tablo(l).findIndex(x => x.t == 'SAK') + 1;
/* bizim maçlarımız sırayla: {h, ev, kod, s: [biz, onlar] ya da null} */
export const maçlarımız = l => haftalar(l).map((_, h) => { const m = maçımız(l, h); if (!m) return null; const s = l.s[h]?.[m.i]; return { h, ...m, s: s ? (m.ev ? s : [s[1], s[0]]) : null }; }).filter(Boolean);
/* skor bu olursa sezon şampiyon biter mi: yalnız son haftada, kupa töreni için */
export function şampiyonMu(l, gücümüz, biz) { const k = { ...l, s: [...l.s] }; if (k.h != haftalar(k).length - 1) return false; haftaBitir(k, gücümüz, biz); return sıramız(k) == 1; }
