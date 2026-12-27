/* Sakaryaspor Kariyer: Avrupa kupasının tablosu, maçlarımız ve eleme turları. Kuralları avrupa.js'de.
   K, kariyer.js'in verdiği parçalar: { d(), kutu, bş, tablo(L, sınıf, anahtar), BF, forma(ad), gün(tarih) } */
import { BİZ, tarih } from './lig.js';
import { AVR, FAZ, avrHaftalar, avrTablo } from './avrupa.js';
import { YABANCI } from './avtakim.js';
import { el } from './el.js';

export function avrupaEkran(K) {
  const ilkBüyük = y => y[0].toLocaleUpperCase('tr') + y.slice(1), harf = (a, b) => (a > b ? 'G' : a < b ? 'M' : 'B'), sat = (rk, alt, sk, roz) => el('div', {}, el('span', { style: 'line-height:0', h: K.forma(rk) }), el('span', { c: 'ad' }, rk, el('small', {}, alt)), sk ? el('span', { c: 'sağ' }, sk) : null, roz ? el('i', { c: 'rz ' + roz[0] }, roz[1]) : null);
  const buraya = v => (v.bitti ? (v.bitti == 'kazandı' ? 'Kupa bizim!' : 'Elendik') : v.faz == 'lig' ? 'Lig aşaması' : ilkBüyük(FAZ[v.faz])), günü = d => { const t = tarih(d, d.avr.hafta); t.setDate(t.getDate() - 4); return K.gün(t); };
  /* biten ve sıradaki eşleşmeler */
  const elemeL = (d, ön) => {
    const v = d.avr, L = v.geç.filter(g => (g.faz == 'ön') == ön).map(g => sat(g.rk, g.k == v.k ? ilkBüyük(FAZ[g.faz]) : `${AVR[g.k].ad}, ${FAZ[g.faz]}`, g.m.map(m => m.join('-')).join(', ') + (g.pen ? ' (p)' : ''), g.geç ? ['G', g.faz == 'f' ? 'K' : 'T'] : ['M', 'E']));
    if (!v.bitti && v.faz != 'lig' && (v.faz == 'ön') == ön) L.push(sat(v.rk, `${ilkBüyük(FAZ[v.faz])}${v.faz == 'f' ? '' : v.n ? ', rövanş' : ', ilk maç'}, ${günü(d)}`, v.ilk ? v.ilk.join('-') : v.faz == 'f' ? 'Tarafsız' : v.üst ? 'Deplasman' : 'Evimizde')); return L;
  };
  /* lig aşamasındaki maçlarımız */
  const ligL = d => { const v = d.avr; return v.tk ? avrHaftalar(v).map((h, i) => { const j = h.findIndex(m => m.includes(BİZ)), ev = h[j][0] == BİZ, rk = h[j][ev ? 1 : 0], s = v.s[i]?.[j], b = s && (ev ? s : [s[1], s[0]]); return sat(rk, `${i + 1}. maç, ${ev ? 'evimizde' : 'deplasman'}${i == v.n && v.faz == 'lig' && !v.bitti ? `, ${günü(d)}` : ''}`, b && b.join('-'), b && [harf(...b), harf(...b)]); }) : []; };
  const liste = L => el('div', { c: 'liste' }, L);
  /* Fikstür'deki kart */
  function maçK() { const d = K.d(), v = d.avr; if (!v) return null; const son = elemeL(d, false), ön = elemeL(d, true); return K.kutu(K.bş('kupa', AVR[v.k].ad, el('small', {}, buraya(v))), liste([...son.reverse(), ...ligL(d), ...ön])); }
  /* Puan bölümündeki ekran */
  function ekran() {
    const d = K.d(), v = d.avr, P = AVR[v.k], ele = [...elemeL(d, false)].reverse(), ön = elemeL(d, true), Ç = [];
    if (ele.length) Ç.push(K.kutu(K.bş('kupa', 'Eleme turları', el('small', {}, buraya(v))), liste(ele)));
    if (v.bitti == 'elendi' && v.şamp) Ç.push(K.kutu(el('p', { style: 'margin:0' }, `Kupayı ${v.şamp} kazandı.`)));
    if (v.tk) { const k = K.kutu(K.tablo(avrTablo(v), y => (y <= 8 ? 'çık' : y <= 24 ? 'po' : ''), [['var(--m)', 'Son 16'], ['var(--sari)', 'Play-off'], ['#ffffff40', 'Elenir']])); k.style.padding = '12px 9px 14px'; Ç.push(k); }
    else Ç.push(K.kutu(K.bş('kupa', P.ad), el('p', {}, `Ön eleme iki maç. Geçersen ${P.ad} lig aşamasındasın${P.alt ? `, kalırsan ${AVR[P.alt].ad} lig aşamasına gidersin` : ''}.`), liste(ön)));
    return Ç;
  }
  /* maç kartının altındaki satır */
  function söz(s) { const d = K.d(), v = d.avr, rk = s.ev == BİZ ? s.dep : s.ev, ülke = ÜLKE[YABANCI[rk]?.ülke]; let y = ülke ? `${ülke} takımı. ` : ''; if (v.faz == 'lig' && v.n) { const T = avrTablo(v), i = t => T.findIndex(x => x.t == t) + 1; y += `Tabloda ${i(BİZ)}. sıradasın, rakip ${i(rk)}. `; } else if (s.eleme && !s.ilk) y += 'Tek maç, kupanın sahibi belli olacak. '; return y; }
  return { maçK, ekran, söz, ad: () => AVR[K.d().avr.k].ad };
}
const ÜLKE = { İNG: 'İngiltere', İSP: 'İspanya', ALM: 'Almanya', İTA: 'İtalya', FRA: 'Fransa', POR: 'Portekiz', HOL: 'Hollanda', BEL: 'Belçika', İSK: 'İskoçya', AVU: 'Avusturya', İSV: 'İsviçre', ÇEK: 'Çekya', YUN: 'Yunanistan', DAN: 'Danimarka', NOR: 'Norveç', İSÇ: 'İsveç', SIR: 'Sırbistan', HIR: 'Hırvatistan', POL: 'Polonya', ROM: 'Romanya', BUL: 'Bulgaristan', MAC: 'Macaristan', SVK: 'Slovakya', SVN: 'Slovenya', UKR: 'Ukrayna', AZE: 'Azerbaycan', KAZ: 'Kazakistan', BOS: 'Bosna Hersek', KOS: 'Kosova', MKD: 'Kuzey Makedonya', ERM: 'Ermenistan', İRL: 'İrlanda', İZL: 'İzlanda', FİN: 'Finlandiya', GÜR: 'Gürcistan' };
