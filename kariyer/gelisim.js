/* Sakaryaspor Kariyer: maçtan sonraki gelişim ekranı ve oyuncunun gelişim çubuğu. Kuralı lig.js'de (maçSonrası): süre, maç notu, yaş, potansiyel. */
import { MEVKİ, SEZON_EN } from './lig.js';
import { el } from './el.js';
import { ik } from './ikon.js';

const yüz = x => Math.min(99, Math.floor(x * 100 + 1e-6)), notY = n => n.toFixed(1).replace('.', ','), doldu = o => (o.sez || 0) >= SEZON_EN - .01 || o.g >= 97;
export const ortNot = o => (o.nt?.[1] ? o.nt[0] / o.nt[1] : 0), notSınıf = n => (n >= 7.5 ? 'iyi' : n < 5.8 ? 'kötü' : '');
/* maçtan önceki hâl; maçtan sonra değişenler bununla bulunur */
export const gelişimÖnce = d => new Map(d.kadro.map(o => [o.id, [o.g, o.gel || 0]]));
export const gelişimSonra = (d, önce) => d.kadro.filter(o => önce.has(o.id) && (o.sür || o.g + (o.gel || 0) - önce.get(o.id).reduce((a, b) => a + b) > .005)).map(o => ({ o, g0: önce.get(o.id)[0], p0: önce.get(o.id)[1], g1: o.g, p1: o.gel || 0 })).sort((a, b) => (b.g1 > b.g0) - (a.g1 > a.g0) || (b.o.not || 0) - (a.o.not || 0));

export function gelişimKur(K) {
  /* çubuk p0'dan p1'e dolar; güç arttıysa önce sonuna kadar dolar */
  const çubuk = (p0, p1, arttı) => { const i = el('i', { style: `width:${(arttı ? 0 : p0) * 100}%` }), s = el('span', { c: 'glB' }, i); requestAnimationFrame(() => setTimeout(() => (i.style.width = p1 * 100 + '%'), 60)); return s; };
  /* oyuncu sayfasındaki satır */
  const satır = o => el('div', { c: 'glT' }, el('div', { c: 'kb' }, el('b', {}, doldu(o) ? 'Bu sezon tavanında' : `${o.g + 1} gücüne giden yol`), el('small', {}, doldu(o) ? `Sezonda en çok +${SEZON_EN}` : `%${yüz(o.gel || 0)} dolu`)), çubuk(0, doldu(o) ? 1 : o.gel || 0), el('small', {}, ortNot(o) ? `Not ortalaması ${notY(ortNot(o))}, ${o.nt[1]} maç` : 'Bu sezon daha oynamadı'));
  /* L: gelişimSonra'nın verdiği */
  function gelişimS(L, sonra) {
    const n = L.filter(x => x.g1 > x.g0).length, düğ = () => K.düğ('ana', 'ileri', 'Devam et', sonra); K.başlık('Gelişim', n ? `${n} oyuncunun gücü arttı` : 'Maçta oynayanlar');
    const sat = ({ o, g0, p0, g1, p1 }) => { const a = g1 > g0, x = g1 + p1 - g0 - p0; return el('div', { c: 'glS' + (a ? ' art' : '') }, el('span', { style: 'line-height:0', h: K.BF(o.no) }), el('span', { c: 'ad' }, o.kısa, el('small', {}, o.sür ? `${MEVKİ[o.m]}, ${o.sür}'` : 'Bireysel çalışma')), o.not && o.sür ? el('em', { c: notSınıf(o.not), 'aria-label': 'Maç notu' }, notY(o.not)) : el('em'), el('b', { h: a ? `<s>${g0}</s>${ik('ileri')}${g1}` : '' + g1 }), çubuk(p0, p1, a), el('small', { c: 'yz' }, doldu(o) ? 'tavan' : `%${yüz(p1)}`, x >= .005 && !doldu(o) ? el('i', {}, `+${Math.round(x * 100)}`) : null)); };
    K.koy(düğ(), el('section', { c: 'k glL' }, el('div', { c: 'glS bşl' }, el('span'), el('span', { c: 'ad' }, 'Oyuncu'), el('em', {}, 'Not'), el('b', {}, 'Güç')), L.map(sat)), el('p', { c: 'not', h: ik('bilgi') + '<span>Çubuk dolunca oyuncunun gücü 1 artar. Çok süre alan, iyi not alan ve potansiyeli yüksek olan daha hızlı dolar.</span>' }));
  }
  return { gelişimS, satır, çubuk };
}
