/* Futbol Ustası: çalım antrenmanının listesi. Kariyerin ve Mazi'nin "Antrenman" sekmesi, maçtaki Mola ekranı aynı listeyi kullanır.
   Sahadaki ders antders.js'de. İlerleme telefonda durur: {hareket: [kaç kez yaptın, kaç kez rakibi aldattın]} */
import { el } from './el.js';
import { ik } from './ikon.js';
import { tuşÇiz } from './tus.js';
import { ÇALIM, ÇBUL } from './calim.js';

const ANAHTAR = 'futbolustasi-calim'; let K = {}; try { K = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch {}
/* bir yıldız: yaptın, iki: rakibi aldattın, üç: üç kez aldattın. Topu saklamada rakip aldanmaz, orada yapmak sayılır */
export const say = id => { const [n, a] = K[id] || [0, 0], x = ÇBUL[id].e ? a : n - 1; return { n, a: Math.max(0, x), y: !n ? 0 : x > 2 ? 3 : x > 0 ? 2 : 1 }; };
export const yaptı = (id, aldandı) => { const q = K[id] ||= [0, 0], ö = say(id).y; q[0]++; if (aldandı) q[1]++; try { localStorage.setItem(ANAHTAR, JSON.stringify(K)); } catch {} return say(id).y - ö; };
export const yıldızT = () => ÇALIM.reduce((t, h) => t + say(h.id).y, 0), yapılan = () => ÇALIM.filter(h => say(h.id).n).length;
export const yıldızÇ = n => el('span', { c: 'yld', 'aria-label': `${n} yıldız`, h: [0, 1, 2].map(i => `<i${i < n ? ' class="v"' : ''}>${ik('yildiz', 1)}</i>`).join('') });

const ÖBEK = [['', 'Yalnız çubuk', 'Çubuğu ortadan kenara iki kez hızlıca kaydır. Aynı yöne ya da iki ayrı yöne olabilir.'], ['D', 'Depar basılıyken', 'Depar’a basılı tutup koşarken çubuğu bir kez kaydır.'], ['d', 'Depar’a dokunup', 'Depar’a bir kez dokun, hemen ardından çubuğu kaydır.'], ['dd', 'Depar’a iki kez dokunup', 'Çubukla uğraşmadan, art arda iki dokunuş.'], ['ilk', 'Pas gelirken', 'Top daha sana gelmeden çubuğu kaydır.']], öbek = h => (h.gir[1] == 'ilk' ? 'ilk' : h.gir[0]);
/* antrenmanın sırası: her öbekte kolaydan zora */
export const SIRA = ÖBEK.flatMap(([k]) => ÇALIM.filter(h => öbek(h) == k).sort((a, b) => a.zor - b.zor));
export const sıradakiÇ = () => SIRA.find(h => !say(h.id).n) || SIRA.find(h => say(h.id).y < 3) || SIRA[0];

/* ---------- Parmak hareketinin çizimi ----------  yukarı: oyuncunun gittiği yön. dön: çizimi ekrandaki gidiş yönüne çevirir (derece, saat yönünde) */
const AÇ = { F: 0, C: 50, Y: 90, A: 130, B: 180, Z: -90 }, DOK = { D: 'basılı tut', d: 'dokun', dd: '2 kez dokun' };
const nk = (d, r, dön) => { const f = (dön - d) * Math.PI / 180; return [+(r * Math.sin(f)).toFixed(1), +(-r * Math.cos(f)).toFixed(1)]; };
export const deparY = h => DOK[h.gir[0]] || '';
/* hareketin yönleri; sombreroda iki kez öne */
const yönL = h => (h.gir[1] == 'ilk' ? 'FF' : /^[FCYABZ]+$/.test(h.gir[1]) ? h.gir[1] : '');
export function jest(h, dön = 0) {
  const L = [...yönL(h)], ok = (a, r, s, c) => { const [x, y] = nk(a, r, dön), [x1, y1] = nk(a - s, r - 8, dön), [x2, y2] = nk(a + s, r - 8, dön); return `<path class="${c}" d="M${x1} ${y1}L${x} ${y}L${x2} ${y2}"/>`; }; let g = '';
  if (h.gir[1] == 'O') { const [x, y] = nk(0, 20, dön), [a, b] = nk(300, 20, dön), [x1, y1] = nk(284, 14, dön), [x2, y2] = nk(284, 28, dön); g = `<path class="p2" d="M${x} ${y}A20 20 0 1 0 ${a} ${b}"/><path class="p2" d="M${x1} ${y1}L${a} ${b}L${x2} ${y2}"/>`; }
  else if (L.length && L.every(c => c == L[0])) { const a = AÇ[L[0]], [x, y] = nk(a, 27, dön); g = `<path class="p2" d="M0 0L${x} ${y}"/>` + ok(a, 28, 17, 'p2') + (L.length > 1 ? ok(a, 20, 26, 'p2') : '') + (L.length > 2 ? ok(a, 12, 52, 'p2') : ''); }
  else L.forEach((c, i) => { const a = AÇ[c], [x, y] = nk(a, 27, dön); g += `<path class="p${i + 1}" d="M0 0L${x} ${y}"/>` + ok(a, 28, 17, 'p' + (i + 1)); });
  return `<svg class="jst" viewBox="-36 -36 72 72" aria-hidden="true"><circle class="h" r="33"/>${g}<circle class="n" r="${L.length || h.gir[1] == 'O' ? 4.5 : 9}"/></svg>`;
}
const TARİF = { F: 'öne', C: 'öne çapraz', Y: 'yana', A: 'geri çapraz', B: 'geriye', Z: 'öbür yana' }, KAÇ = ['', 'bir', 'iki', 'üç'];
/* aynı hareketin yazıyla tarifi */
export function tarif(h) {
  const [g, , du] = h.gir, L = [...yönL(h)], aynı = L.every(c => c == L[0]), ç = h.gir[1] == 'O' ? 'çubukla bir tam tur çiz' : !L.length ? '' : aynı ? `çubuğu ${TARİF[L[0]]} ${KAÇ[L.length]} kez kaydır` : `çubuğu önce ${TARİF[L[0]]}, sonra ${TARİF[L[1]]} kaydır`;
  const s = h.gir[1] == 'ilk' ? 'Pas sana gelirken ' + ç : g == 'dd' ? (h.gir[1] == 'boş' ? 'Çubuğu bırak, Depar’a iki kez dokun' : 'Koşarken Depar’a iki kez dokun') : (g == 'D' ? 'Depar’a basılı tutup koşarken ' : g == 'd' ? 'Depar’a dokun, hemen ' : du == 'koş' ? 'Koşarken ' : du == 'dur' ? 'Dururken ' : '') + ç; return s[0].toLocaleUpperCase('tr') + s.slice(1) + '.';
}
/* çizimdeki parmağın t anındaki yeri ve Depar'a basılı olup olmadığı; döngü sürekli başa sarar. Döner: [x, y, basılı] */
export function jestAn(h, t, dön = 0) {
  const g = h.gir[0], ön = g == 'D' ? .7 : g == 'd' ? .42 : g == 'dd' ? .9 : .3, L = [...yönL(h)], n = h.gir[1] == 'O' ? .62 : L.length * .3, T = ön + n + 1.1, z = t % T, bas = g == 'D' ? z < ön + n + .25 : g == 'd' ? z > .12 && z < .26 : g == 'dd' ? z > .12 && z < .24 || z > .4 && z < .52 : false, u = z - ön;
  if (u < 0 || u > n + .28 || !n) return [0, 0, bas]; if (h.gir[1] == 'O') return [...nk(Math.min(1, u / .62) * 330, 26, dön), bas]; const i = Math.min(L.length - 1, u / .3 | 0), f = u - i * .3, r = i == L.length - 1 && f > .12 ? 26 : 26 * Math.max(0, Math.min(1, f / .12) - Math.max(0, (f - .19) / .11)); return [...nk(AÇ[L[i]], r, dön), bas];
}

/* listenin satırı. seç: basınca o hareketin dersi açılır; maçtaki Mola ekranında yalnız okunur */
const satır = (h, seç) => el(seç ? 'button' : 'div', { c: 'çls', ...(seç ? { onclick: () => seç(h.id) } : {}) }, el('span', { c: 'jk', h: jest(h) + (h.gir[0] ? `<em>${tuşÇiz('depar')}${{ D: 'basılı', d: '1', dd: '2' }[h.gir[0]]}</em>` : '') }), el('span', { c: 'ad' }, h.ad, el('small', {}, tarif(h)), el('small', { c: 'z' }, h.söz)), yıldızÇ(say(h.id).y));
export const çalımListe = seç => ÖBEK.map(([k, ad, söz]) => el('section', { c: 'k iç çlB' }, el('h2', {}, ad), el('p', {}, söz), el('div', {}, SIRA.filter(h => öbek(h) == k).map(h => satır(h, seç)))));

/* maç ekranının üstündeki Maç / Antrenman seçimi; seg menünün kendi düğme takımı */
export const maçSeg = (seg, açık, seç) => { const b = seg('Maç ya da antrenman', [[false, 'Maç'], [true, 'Antrenman']], açık, seç); b.classList.add('mçS'); return b; };
/* "Antrenman" sekmesinin içi. başla(id): sahadaki dersi açar */
export function antrenmanS(başla) {
  const y = yapılan(), s = sıradakiÇ();
  return [el('section', { c: 'k bz iç antr' }, el('h2', {}, 'Çalım antrenmanı'), el('p', {}, 'Boş sahada 50 çalımı tek tek öğren. Karşında bir savunmacı durur, topu senden almaz.'), el('button', { c: 'ana', onclick: () => başla(s.id), h: ik('oyna') + `<span>${y ? 'Devam et: ' + s.ad : 'Antrenmana çık'}</span>` }), el('div', { c: 'antÇ' }, el('div', {}, el('i', { style: `width:${y / ÇALIM.length * 100}%` })), el('b', {}, `${y} / ${ÇALIM.length}`)),
    el('div', { c: 'antY' }, yıldızÇ(3), el('span', {}, `${yıldızT()} yıldız topladın, hepsi ${ÇALIM.length * 3}`))),
    el('section', { c: 'k iç antN' }, el('p', { h: ik('bilgi') + '<span>Çizimlerde yukarısı oyuncunun gittiği yön. Hareketin öbür yanına yaparsan çalım da öbür yana çıkar. Bir yıldız yaptığında, ikinci yıldız rakibi aldattığında, üçüncüsü üç kez aldattığında gelir. Maçta yaptıkların da sayılır.</span>' })),
    ...çalımListe(başla)];
}
