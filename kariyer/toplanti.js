/* Sakaryaspor Kariyer: sezon başındaki yönetim toplantısı, "Yönetim" barı ve kovulma ekranı. Kuralları kulup.js'de.
   K, kariyer.js'in verdiği ortak parçalar: ekranlar.js'dekiler ve { başlık(h, alt, ...sağ), resim(): hoca, sezon(yıl), geçmiş(), bitti(): toplantıdan sonra, yeni(): yeni kariyer, çıkış(), evet } */
import { LİG } from './lig.js';
import { para } from './pazar.js';
import * as C from './kulup.js';
import { el } from './el.js';
import { ik } from './ikon.js';

const renk = g => (g >= 60 ? '' : g >= 30 ? ' orta' : ' az');
/* dolu kısmı yönetimin güveni; sıfırda görev biter */
export const yönBar = g => el('span', { c: 'yönB' + renk(g), role: 'img', 'aria-label': `Yönetimin güveni yüzde ${Math.round(g)}` }, el('i', { style: `width:${Math.max(2, g)}%` }));

export function toplantıKur(K) {
  let i = null, j = 1;
  /* ana ekrandaki satır: fark, son maçın bara etkisi */
  function bar() {
    const d = K.d(), g = d.güven ?? 60, f = Math.round(d.güvenF || 0); return el('button', { c: 'sat yön', onclick: () => K.git('yönetim') }, el('span', {}, el('span', { c: 'kb' }, el('b', {}, 'Yönetim'), el('small', { c: g < 30 ? 'kötü' : '' }, C.güvenSöz(g)[0], f ? el('em', { c: f > 0 ? 'iyi' : 'kötü' }, `${f > 0 ? '+' : '−'}${Math.abs(f)}`) : null)), yönBar(g)));
  }
  const seçenek = (ad, L, seçili, seç) => el('div', { c: 'zorluk sct', role: 'radiogroup', 'aria-label': ad }, L.map(([söz, alt, m], n) => el('button', { role: 'radio', 'aria-checked': String(n == seçili), onclick: () => seç(n) }, el('i', { h: ik(n == seçili ? 'tik' : 'hedef') }), el('span', {}, el('b', {}, söz), alt ? el('small', {}, alt) : null), el('em', {}, m))));
  function toplantıS() {
    const d = K.d(), { L, ö } = C.hedefler(d), KH = C.kupaHedef(d), ilk = !d.geçmiş.length; i ??= ö; const top = C.hedefBütçe(d, L[i][1]) + C.hedefBütçe(d, KH[j][2]);
    const söz = i == ö ? (ilk ? `Hoş geldin hocam. Bu kadrodan beklentimiz belli: ${L[ö][0].söz}. Bütçeyi hedefe göre veriyoruz.` : `Yeni sezona hazırız hocam. Senden isteğimiz: ${L[ö][0].söz}.`) : i < ö ? 'Cesur bir hedef hocam. Parasını veririz, karşılığını da bekleriz.' : 'Biz daha fazlasını bekliyorduk hocam. Peki, ama bütçe de ona göre olur.';
    K.başlık('Yönetim toplantısı', `${LİG[d.lig].kısa}, ${K.sezon(d.yıl)}`);
    K.koy(el('section', { c: 'k tpÜ' }, el('div', { c: 'tpH' }, K.resim()), el('p', { role: 'status' }, söz)),
      K.kutu(K.bş('hedef', 'Lig hedefi'), seçenek('Lig hedefi', L.map(([h, m], n) => [h.söz, n == ö ? 'Yönetimin isteği' : n < ö ? 'Yönetim barı yükselir' : 'Yönetim barı düşer', para(C.hedefBütçe(d, m))]), i, n => { i = n; K.çiz(1); })),
      K.kutu(K.bş('kupa', 'Memleket Kupası hedefi'), seçenek('Memleket Kupası hedefi', KH.map(([, s, m]) => [s, '', m ? '+' + para(C.hedefBütçe(d, m)) : 'Ek bütçe yok']), j, n => { j = n; K.çiz(1); })),
      el('section', { c: 'k tpT' }, el('div', { c: 'kb' }, el('small', {}, d.kasa ? `Kasada ${para(d.kasa)} var, üstüne` : 'Sezon bütçen'), el('b', {}, para(top))), K.düğ('ana', 'elsikis', 'Anlaştık', () => { C.hedefSeç(d, i, j); i = null; j = 1; K.bitti(); })),
      el('p', { c: 'not', h: ik('bilgi') + '<span>Kazandıkça yönetim barı dolar, kötü gidersen düşer. Bar sıfırlanırsa görevine son verilir.</span>' }));
  }
  function kovulduS() {
    const d = K.d(), k = d.kovuldu, R = d.rek || {}, kupa = C.kupalar(d).length; K.başlık('Görevin sona erdi', `${k.lig}, ${K.sezon(k.yıl)}`);
    K.koy(el('section', { c: 'k tpÜ kov' }, el('div', { c: 'tpH' }, K.resim()), el('h1', {}, 'Yönetim yollarını ayırdı'), el('p', {}, k.bitti ? `Ligi ${k.yer}. sırada bitirdin. Hedef "${d.hedef.söz}" idi, yönetim yeni sezona başka bir hocayla girecek.` : `${k.hafta}. haftada${k.yer ? `, takım ${k.yer}. sıradayken` : ''} görevine son verildi. Hedef "${d.hedef.söz}" idi.`)),
      el('div', { c: 'künye dört' }, [[d.geçmiş.length + 1, 'Sezon'], [R.o || 0, 'Maç'], [R.g || 0, 'Galibiyet'], [kupa, 'Kupa']].map(([a, b]) => el('div', {}, el('b', {}, '' + a), el('small', {}, b)))),
      K.evet(K.düğ('ana', 'oyna', 'Yeni kariyere başla'), 'Bu kariyer silinir, bir daha dokun', K.yeni), K.düğ('iki', 'ev', 'İlk ekrana dön', K.çıkış),
      d.geçmiş.length ? K.kutu(K.bş('gecmis', 'Geçmiş sezonlar'), K.geçmiş()) : null);
  }
  return { bar, toplantıS, kovulduS };
}
