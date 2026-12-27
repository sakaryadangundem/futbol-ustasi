/* Devre arası konuşması: solda hoca ve söylediği söz, altta beş seçenek. İstenirse en çok iki oyuncuyla ayrıca konuşulur, sonra takımın tepkisi görünür.
   Hem canlı maç tahtası hem 3D maç bunu açar. Kuralları takim.js'de (konuşEt).
   o: { kök, d, fark: bizim farkımız, skor: başlığın altındaki yazı, L: sahadakiler [{k, en}], resim(): hoca, BF, bitti({S, yor}), geri() } */
import { KONUŞ, TEKİL, konuşSözü, konuşEt } from './takim.js';
import { MEVKİ } from './lig.js';
import { el } from './el.js';
import { ik } from './ikon.js';

export function konuşmaAç(o) {
  const { d, kök } = o, özel = {}, söz = el('p', { role: 'status' }), kart = el('section', { c: 'k' }), kisi = k => d.kadro[k]; let tür = o.fark < 0 ? 'cesaret' : o.fark == 0 ? 'fazla' : 'sakin';
  const D = el('div', { id: 'dv', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Devre arası konuşması' }, el('header', {}, el('div', {}, el('h1', {}, 'Devre arası'), el('small', {}, o.skor)), el('button', { c: 'yv', 'aria-label': 'Geri', onclick: () => { kapat(); o.geri(); }, h: ik('carpi') })), el('div', { c: 'dvH' }, o.resim(), söz), kart);
  const boy = () => { const gn = kök.clientWidth > kök.clientHeight; D.classList.toggle('gn', gn); /* yan ve alçak ekran: açıklamalar gizlenir, bütün seçenekler sığar */ D.classList.toggle('alçak', gn && kök.clientHeight < 372); D.style.setProperty('--boy', kök.clientHeight + 'px'); }, kapat = () => { removeEventListener('resize', boy); D.remove(); }, düğ = (c, i, y, iş) => el('button', { c, onclick: iş, h: (i ? ik(i) : '') + `<span>${y}</span>` });
  const adlar = L => { const A = L.slice(0, 3).map(x => kisi(x.k).kısa), n = L.length - A.length; return n ? `${A.join(', ')} ve ${n} kişi daha` : A.length > 1 ? `${A.slice(0, -1).join(', ')} ve ${A.at(-1)}` : A[0]; };
  function seçim() {
    söz.textContent = konuşSözü(tür, o.fark); const Ö = Object.entries(özel);
    kart.replaceChildren(el('h2', {}, 'Takıma ne diyeceksin?'), el('div', { c: 'dvS' }, el('div', { style: 'display:contents', role: 'radiogroup', 'aria-label': 'Takıma ne diyeceksin?' }, Object.entries(KONUŞ).map(([k, q]) => el('button', { role: 'radio', 'aria-checked': String(k == tür), onclick: () => { tür = k; seçim(); } }, el('i', { h: ik(q.ik) }), el('span', {}, el('b', {}, q.ad), el('small', {}, q.söz)), el('em', { h: ik('tik') })))),
        el('button', { c: 'dvÖ', onclick: () => tekil() }, el('i', { h: ik('kisi') }), el('span', {}, el('b', {}, Ö.length ? Ö.map(([k, t]) => `${kisi(k).kısa}: ${TEKİL.find(x => x[0] == t)[1]}`).join(', ') : 'Oyuncuyla ayrıca konuş'), el('small', {}, Ö.length ? 'Değiştirmek için dokun' : 'En çok iki kişi')), el('em', { h: ik('ileri') }))), düğ('ana', '', 'Söyle, ikinci yarıya çık', söyle));
  }
  function tekil() {
    kart.replaceChildren(el('div', { c: 'kb' }, el('h2', {}, 'Kiminle konuşacaksın?'), el('small', {}, `${Object.keys(özel).length} / 2`)), el('div', { c: 'dvK' }, o.L.map(({ k }) => { const q = kisi(k), dolu = Object.keys(özel).length > 1 && !özel[k]; return el('div', { c: dolu ? 'sl' : '' }, el('span', { style: 'line-height:0', h: o.BF(q.no) }), el('span', { c: 'ad' }, q.kısa, el('small', {}, `Moral %${Math.round(q.mrl ?? 70)}`)), el('span', { c: 'dvT', role: 'group', 'aria-label': `${q.kısa} için söz` }, TEKİL.map(([t, y]) => el('button', { 'aria-pressed': String(özel[k] == t), disabled: dolu, onclick: () => { const s = kart.children[1].scrollTop; if (özel[k] == t) delete özel[k]; else özel[k] = t; tekil(); kart.children[1].scrollTop = s; } }, y)))); })), düğ('ana', 'tik', 'Tamam', seçim));
  }
  function söyle() {
    const r = konuşEt(d, tür, o.fark, o.L, özel), iyi = r.S.filter(x => x.t >= .55).sort((a, b) => b.t - a.t), kötü = r.S.filter(x => x.t <= -.35).sort((a, b) => a.t - b.t), ort = r.S.reduce((a, x) => a + x.t, 0) / (r.S.length || 1);
    const sat = (i, c, h, y) => el('div', { c: 'dvR ' + c }, el('i', { h: ik(i) }), el('span', {}, el('b', {}, h), el('small', {}, y)));
    D.querySelector('header .yv').remove(); kart.replaceChildren(el('h2', {}, ort > .7 ? 'Takım ayağa kalktı' : ort > .25 ? 'Takım seni dinledi' : ort > -.2 ? 'Fazla bir şey değişmedi' : 'Takım bu sözü sevmedi'), el('div', { c: 'dvS' }, iyi.length ? sat('artis', '', `${iyi.length} oyuncu daha istekli`, adlar(iyi)) : null, kötü.length ? sat('azalis', 'kötü', kötü.length > 1 ? `${kötü.length} oyuncunun canı sıkıldı` : 'Bir oyuncunun canı sıkıldı', adlar(kötü)) : null, !iyi.length && !kötü.length ? sat('bilgi', '', 'Herkes aynı kaldı', 'Bir dahakine başka bir şey dene') : null, sat(KONUŞ[tür].ik, '', r.yor < 1 ? 'Tempo düşecek' : r.yor > 1.05 ? 'Tempo artacak' : 'Tempo aynı', r.yor < 1 ? 'Takım ikinci yarıda daha az yorulur' : r.yor > 1.05 ? 'Takım ikinci yarıda daha çok yorulur' : 'Yorgunluk değişmez')), düğ('ana', 'oyna', 'İkinci yarıya çık', () => { kapat(); o.bitti(r); }));
  }
  seçim(); kök.append(D); boy(); addEventListener('resize', boy); return { kapat, seç: t => { tür = t; seçim(); }, tekil, söyle };
}
