/* Efsane maçı: rakip seçme, efsane kadroyu kurma, oyuncu listesi ve maça çıkış. Görünüş ve parçalar kariyerden; maç kariyer motoruyla eski statta oynanır (macsahne.js).
   Kaydı kariyerden ayrıdır */
import { el, oyunAdı } from '../kariyer/el.js';
import { ik } from '../kariyer/ikon.js';
import { DİZİLİŞ, MEVKİ, uyum, bölge, kadroKur, onBir, zar } from '../kariyer/lig.js';
import { forma, BF, uzak, çizgiler, yeri, miniSaha } from '../kariyer/forma.js';
import { BESTE, HARAM, sonraki, üçlü, araSıfır } from '../kariyer/beste.js';
import { besteKutusu, katAç, DÜZEY } from '../kariyer/ses.js';
import { SEVİNÇ } from '../kariyer/sevinc.js';
import { EFSANE, BUL, DÖNEM } from './efsane.js';
import { TARİHİ, ONYIL, SEZONLAR, sezonAd, sıralama, rakipOku } from './rakip.js';

/* ---------- Kayıt ---------- */
const KAYIT = 'futbolustasi-efsane', YARIM = 'futbolustasi-efsane-mac', oku = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, yaz = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch {} };
const İLK = { diz: '4-2-3-1', onbir: ['Engin İpekoğlu', 'Recep Çetin', 'Nezihi Tosuncuk', 'Turan Sofuoğlu', 'Turgay Poyraz', 'Erol Kolcu', 'Oğuz Çetin', 'Franco Cángele', 'Tuncay Şanlı', 'Aykut Yiğit', 'Aykut Kocaman'], yedek: ['Sinan Turhan', 'Dušan Pešić', 'Şenol Çorlu', 'Serdar Şenkaya', 'Blerim Mula', 'İlker Yağcıoğlu', 'Richard Kingson'] };
const d = { vakit: 'gündüz', zorluk: 'pro', süre: 2, yan: true, ses: true, sezon: 1983, son: {}, ...İLK, ...oku(KAYIT) }, kaydet = () => yaz(KAYIT, d);
if (!DİZİLİŞ[d.diz] || new Set([...d.onbir, ...d.yedek]).size != 18 || [...d.onbir, ...d.yedek].some(k => !BUL.has(k))) Object.assign(d, İLK);
if (!SEZONLAR.includes(d.sezon)) d.sezon = 1983;
const RK = rakipOku, rkForma = r => forma(r.r1, r.r2, r.desen);

/* ---------- Kadro hesabı ---------- */
/* birden çok yerde oynamış olan, oralarda da tam güçle oynar */
const güç = (o, m) => o.g * (o.M.includes(m) ? 1 : uyum(o, m)), D_ = () => DİZİLİŞ[d.diz], takımGüç = () => Math.round(D_().reduce((a, [m], i) => a + güç(BUL.get(d.onbir[i]), m), 0) / 11);
/* o yıllarda sahaya 1'den 11'e çıkılırdı: numara oyuncunun değil, mevkinindir. Yedekler 12'den başlar */
const NO = { KL: [1], SĞB: [2], SLB: [3], STP: [5, 4, 6], SĞK: [7], SLK: [11], SF: [9, 10, 11], OOS: [10, 8], DOS: [6, 8], OS: [8, 6, 10, 4] }, nolar = diz => { const D = DİZİLİŞ[diz], s = [], boş = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), al = (i, n) => { s[i] = n; boş.delete(n); }; for (const m in NO) D.forEach(([q], i) => { if (q != m) return; const n = NO[m].find(n => boş.has(n)); if (n) al(i, n); }); D.forEach((_, i) => s[i] ?? al(i, Math.min(...boş))); return s; };
/* en iyi on bir: en güçlü oyuncu, en iyi oynadığı boş yere; yedeklere kalan en iyiler, biri kaleci */
function enİyi() {
  const D = D_(), dolu = new Set, on = [], Ç = EFSANE.flatMap(o => D.map(([m], i) => [güç(o, m) * (o.M.includes(m) ? 1 : .8), i, o.id])).sort((a, b) => b[0] - a[0]); for (const [, i, k] of Ç) if (!on[i] && !dolu.has(k)) { on[i] = k; dolu.add(k); }
  const Y = []; for (const [b, n] of [['H', 2], ['O', 2], ['D', 2], ['K', 1]]) Y.push(...EFSANE.filter(o => !dolu.has(o.id) && bölge(o.m) == b).sort((a, b) => b.g - a.g).slice(0, n).map(o => o.id)); d.onbir = on; d.yedek = Y;
}
/* yer: ['on', sıra] ya da ['yd', sıra]. Gelen oyuncu kadrodaysa yer değiştirirler, değilse eskisi kadrodan çıkar */
function koyY([t, i], k) { const A = { on: d.onbir, yd: d.yedek }, eski = A[t][i]; for (const L of [d.onbir, d.yedek]) { const j = L.indexOf(k); if (j >= 0) L[j] = eski; } A[t][i] = k; kaydet(); }

/* ---------- Ekran ---------- */
const kr = el('div', { id: 'kr', c: 'mzm' }), üst = el('header'), ana = el('main'), alt = el('nav', { 'aria-label': 'Maç' }); kr.append(üst, ana, alt); document.body.append(kr);
const düğ = (c, ikon, yazı, iş) => { const b = el('button', { c, onclick: iş, h: ik(ikon) + '<span></span>' }); b.lastChild.textContent = yazı; return b; }, seg = (ad, L, şimdi, seç) => el('div', { c: 'seg', role: 'group', 'aria-label': ad }, L.map(([v, y]) => el('button', { 'aria-pressed': String(v === şimdi), onclick: () => seç(v) }, y))), bş = (ikon, h, sağ) => el('div', { c: 'bş' }, ikon ? el('i', { h: ik(ikon) }) : null, el('h2', {}, h), sağ ? el('small', {}, sağ) : null);
let tarihY = 0, ekran = 'ana', süz = '', seçili = null, dizAçık = false, yer = null, bölge_ = 'H', dönem = '', maçta = false, rk = RK(d.rk) || RK('T|sam-88');
function çiz(aynı) {
  const y = ana.scrollTop; ({ ana: anaS, dönem: dönemS, tarih: tarihS, maç: maçS, kadro: kadroS, liste: listeS })[ekran](); ana.scrollTop = aynı ? y : 0;
}
const git = (e, eski) => { if (ekran == 'tarih') tarihY = ana.scrollTop; ekran = e; seçili = null; dizAçık = false; çiz(); if (eski && e == 'tarih') ana.scrollTop = tarihY; }, geri = () => { if (ekran == 'liste') return git('kadro'); if (ekran == 'kadro') { if (seçili != null || dizAçık) { seçili = null; dizAçık = false; return çiz(1); } return git(rk.tarihi ? 'maç' : 'dönem'); } if (ekran == 'maç') return git('tarih', 1); if (ekran != 'ana') return git('ana'); try { sessionStorage.setItem('fu-mazi', '1'); } catch {} window.KORU ? window.KORU.çık() : location.reload(); };
const koy = (başlık, altı, L, düğme) => { üst.replaceChildren(el('button', { c: 'yv', 'aria-label': 'Geri', onclick: geri, h: ik('geri') }), el('div', { c: 'baş' }, el('div', {}, el('h1', {}, başlık), el('small', {}, altı)))); ana.replaceChildren(el('div', { c: 'or' }, L)); alt.replaceChildren(...(düğme ? [düğme] : [])); };
addEventListener('geri-tuşu', e => { if (maçta || ekran == 'ana') return; e.preventDefault(); geri(); });

/* iki yol: o sezonların Süper Lig takımlarıyla serbest maç ya da gerçekten oynanmış bir tarihi maç */
const seçR = (r, e) => { rk = r; d.rk = r.id; kaydet(); git(e); }, sonuç = r => d.son[r.id], yendi = r => { const s = sonuç(r); return s && s[0] > s[1]; };
const küçükF = (...L) => el('div', { c: 'fsr' }, L.map(id => el('span', { h: rkForma(RK(id)) })));
function anaS() {
  const y = yarımOku(), K = RK('T|koc-11'), n = TARİHİ.filter(yendi).length;
  koy('Efsane maçı', 'Nasıl oynamak istersin?', [
    y ? el('section', { c: 'k iç' }, bş('gecmis', 'Maçın yarıda kaldı', y.dk), el('p', { c: 'rkN' }, `Efsaneler ${y.m.skor.join('-')} ${RK(y.rk).ad}`), el('div', { c: 'yy' }, düğ('ana', 'oyna', 'Sürdür', () => maçaÇık(y)), düğ('iki', 'carpi', 'Bırak', () => { yaz(YARIM, null); çiz(1); }))) : null,
    el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Efsane kadroyla maç'), el('p', {}, 'Efsaneleri topla, 70’lerin, 80’lerin ya da 90’ların Süper Lig’inden istediğin takımla oyna.'), küçükF('S|1983|TRA', 'S|1981|BEŞ', 'S|1984|FEN', 'S|1987|GAL', 'S|1975|ESK', 'S|1992|KOC'), düğ('ana', 'fikstur', 'Sezon ve rakip seç', () => git('dönem'))),
    el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Tarihi maçlar'), el('p', {}, `Gerçekten oynanmış ${TARİHİ.length} maç. Aynı rakibin karşısına efsanelerle çık.`), el('div', { c: 'karşı' }, el('div', { h: BF() + '<b>Sakaryaspor</b>' }), el('div', { c: 'skor' }, K.skor), el('div', { h: rkForma(K) + `<b>${K.ad}</b>` })), el('p', { c: 'rkN' }, K.tarih), düğ('ana', 'kupa', 'Maç seç', () => git('tarih')), n ? el('p', { c: 'rkN m' }, `${n} tarihi maç kazandın`) : null)]);
}
/* sezon seçme: liste o sezonun gerçek sıralaması, biz ligdeysek yerimiz de görünür */
function dönemS() {
  const on = Math.floor(d.sezon / 10) * 10, seç = y => { d.sezon = y; kaydet(); çiz(1); }, şerit = el('div', { c: 'szn', role: 'group', 'aria-label': 'Sezon' }, SEZONLAR.filter(y => Math.floor(y / 10) * 10 == on).map(y => el('button', { 'aria-pressed': String(y == d.sezon), onclick: () => seç(y) }, sezonAd(y)))), L = sıralama(d.sezon), sıra = i => (i ? `${i + 1}. sırada bitirdi` : 'Şampiyon');
  koy('Rakibini seç', `Süper Lig ${sezonAd(d.sezon)} sezonu`, [seg('Dönem', ONYIL, on, v => seç(v + d.sezon % 10)), şerit,
    el('section', { c: 'k', style: 'padding:4px 18px' }, L.map((k, i) => { if (k == 'SAK') return el('div', { c: 'rk biz' }, el('span', { style: 'line-height:0', h: BF() }), el('span', { c: 'ad' }, 'Sakaryaspor', el('small', {}, `Biz ${i + 1}. olduk`))); const r = RK(`S|${d.sezon}|${k}`), s = sonuç(r); return el('button', { c: 'rk', onclick: () => seçR(r, 'kadro') }, el('span', { style: 'line-height:0', h: rkForma(r) }), el('span', { c: 'ad' }, r.ad, el('small', {}, sıra(i)), s ? el('small', { c: 'm' }, `Son maçın ${s.join('-')}`) : null), el('span', { c: 'gk', 'aria-label': 'Güç ' + r.g }, '' + r.g), el('i', { h: ik('ileri') })); }))]);
  const b = şerit.querySelector('[aria-pressed=true]'); şerit.scrollLeft = b.offsetLeft - (şerit.clientWidth - b.offsetWidth) / 2;
}
/* tarihi maçlar: sağdaki skor gerçekte ne bittiği */
const SÜZ = [['', 'Hepsi', () => 1], ['koc', 'Kocaeli', r => r.takım == 'KOC'], ['kupa', 'Kupalar', r => 'KASP'.includes(r.kupa)], ['8', '80’ler', r => r.yıl > 1980 && r.yıl < 1990], ['9', '90’lar', r => r.yıl > 1990 && r.yıl < 2000], ['0', '2000+', r => r.yıl > 1999]], kupaY = r => (r.final && r.kupa != 'P' ? r.kupaAd + ' finali' : r.kupaAd);
function tarihS() {
  const L = TARİHİ.filter(SÜZ.find(s => s[0] == süz)[2]), n = TARİHİ.filter(yendi).length;
  koy('Tarihi maçlar', n ? `${TARİHİ.length} maçın ${n} tanesini kazandın` : `${TARİHİ.length} maç, gerçek skorlarıyla`, [el('div', { c: 'dnm altı', role: 'group', 'aria-label': 'Süz' }, SÜZ.map(([v, y]) => el('button', { 'aria-pressed': String(v == süz), onclick: () => { süz = v; çiz(); } }, y))),
    el('section', { c: 'k', style: 'padding:4px 18px' }, L.map(r => el('button', { c: 'rk', onclick: () => seçR(r, 'maç') }, el('span', { style: 'line-height:0', h: rkForma(r) }), el('span', { c: 'ad' }, r.ad, el('small', {}, r.tarih), el('small', {}, kupaY(r)), sonuç(r) ? el('small', { c: 'm' }, `Son maçın ${sonuç(r).join('-')}`) : null), el('b', { c: 'sk' }, r.skor), el('i', { h: ik('ileri') }))))]);
}
/* tek tarihi maç: o gün ne oldu */
function maçS() {
  const s = sonuç(rk);
  koy(rk.ad + ' maçı', rk.tarih, [
    el('section', { c: 'k bz iç' }, bş('kupa', kupaY(rk)), el('div', { c: 'karşı' }, el('div', { h: BF() + '<b>Sakaryaspor</b>' }), el('div', { c: 'skor' }, rk.skor), el('div', { h: rkForma(rk) + `<b>${rk.ad}</b>` })), el('p', { c: 'rkN' }, rk.tarih + (rk.yer && rk.yer != '-' ? `, ${rk.yer}` : rk.yer ? '' : ', Sakarya')), s ? el('p', { c: 'rkN m' }, `Senin son maçın ${s.join('-')}${s.join('-') == rk.skor ? ', gerçeğin aynısı' : ''}`) : null),
    el('section', { c: 'k iç' }, bş('gazete', 'O gün ne oldu'), el('p', { c: 'öyk' }, rk.ne), rk.gol ? el('p', { c: 'öyk' }, el('b', {}, 'Goller: '), rk.gol) : null),
    rk.özel == 'kk41' ? el('section', { c: 'k iç' }, bş('simsek', 'Bu maça özel'), el('p', { c: 'öyk' }, 'Son dakikalara 4-1 önde girersen bir Kocaelisporlu topu yine kendi kalesine atar.')) : null], düğ('ana', 'kadro', 'Kadroyu kur', () => git('kadro')));
}

/* kadro: sahadaki oyuncuya dokununca yerine en yatkın üç efsane çıkar; seçiliyken başka oyuncuya dokunulursa yer değiştirirler */
function kadroS() {
  const D = D_(), no = nolar(d.diz), alan = el('div', { style: 'position:relative' }), kapat = () => { seçili = null; dizAçık = false; çiz(1); }, saha = el('div', { id: 'saha2', c: seçili != null ? 'sç' : '', h: çizgiler, onclick: e => { if ((seçili != null || dizAçık) && !e.target.closest('button')) kapat(); } }); alan.append(saha);
  saha.append(...D.map((y, n) => { const o = BUL.get(d.onbir[n]), g = Math.round(güç(o, y[0])), [sol, üs] = yeri(y), b = el('button', { c: seçili == n ? 'seçili' : '', 'aria-label': `${o.ad}, ${no[n]} numara, ${MEVKİ[y[0]]}, güç ${g}`, onclick: () => { if (seçili == null) { seçili = n; dizAçık = false; } else { if (seçili != n) koyY(['on', seçili], o.id); seçili = null; } çiz(1); }, h: BF(no[n]) + `<span>${o.kısa}<b>${g}</b></span>${o.M.includes(y[0]) ? '' : '<i class="yv_"></i>'}` }); b.style.left = sol + '%'; b.style.top = üs + '%'; return b; }));
  if (seçili != null) {
    const o = BUL.get(d.onbir[seçili]), m = D[seçili][0], [, üs] = yeri(D[seçili]), Y = EFSANE.filter(q => !d.onbir.includes(q.id)).sort((a, b) => güç(b, m) - güç(a, m)).slice(0, 3), n = seçili;
    alan.append(el('div', { c: 'açılır', style: `left:8px;right:8px;${üs < 52 ? `top:${üs + 10}%` : `bottom:${100 - üs + 9}%`}` }, el('div', { c: 'kb', style: 'padding:0 8px 9px' }, el('b', {}, `${o.kısa} yerine`), el('small', {}, MEVKİ[m])),
      Y.map((q, i) => el('button', { c: 'yerine' + (i ? '' : ' ilk'), onclick: () => { koyY(['on', n], q.id); kapat(); } }, el('span', { c: 'gk' }, '' + Math.round(güç(q, m))), el('span', { c: 'ad' }, q.ad, el('small', {}, q.bilgi)), el('i', { h: ik('transfer') }))), el('div', { style: 'margin-top:8px' }, düğ('iki', 'kisiler', 'Bütün efsaneler', () => listeAç(['on', n])))));
  }
  if (dizAçık) alan.append(el('div', { c: 'açılır', style: 'left:0;right:0;top:0' }, el('div', { c: 'dizS', role: 'group', 'aria-label': 'Diziliş' }, Object.keys(DİZİLİŞ).map(x => el('button', { 'aria-pressed': String(x == d.diz), onclick: () => { dizDeğiş(x); kapat(); }, h: miniSaha(x, x == d.diz) + x })))));
  const satır = (ikon, ad, L, k) => el('div', { c: 'mzA' }, el('div', { c: 'bş' }, el('i', { h: ik(ikon) }), el('h2', {}, ad)), seg(ad, L, d[k], v => { d[k] = v; kaydet(); çiz(1); }));
  koy('Efsane kadron', `${rk.ad}, ${rk.alt}`, [
    el('div', { c: 'kdü üç' }, el('button', { 'aria-expanded': String(dizAçık), onclick: () => { dizAçık = !dizAçık; seçili = null; çiz(1); }, h: `<span>${d.diz}</span>` + ik(dizAçık ? 'yukari' : 'asagi') }), el('button', { onclick: () => { enİyi(); kaydet(); kapat(); }, h: ik('yildiz') + '<span>En iyi on biri kur</span>' }), el('div', { c: 'gç_' }, el('b', {}, '' + takımGüç()), el('small', {}, 'Güç'))), alan,
    el('section', { c: 'k' }, bş('degis', 'Yedekler', `${d.yedek.length} oyuncu`), el('div', { c: 'liste' }, d.yedek.map((k, i) => { const o = BUL.get(k); return el('button', { onclick: () => listeAç(['yd', i]) }, el('span', { style: 'line-height:0', h: BF(12 + i) }), el('span', { c: 'ad' }, o.ad, el('small', {}, MEVKİ[o.m])), el('span', { c: 'sağ' }, '' + o.g)); }))),
    el('section', { c: 'k iç' }, satır('sure', 'Saat', [['gündüz', 'Gündüz'], ['akşam', 'Akşamüstü'], ['gece', 'Gece']], 'vakit'), satır('hedef', 'Zorluk', [['amatör', 'Kolay'], ['pro', 'Normal'], ['dünya', 'Zor'], ['efsane', 'Efsane']], 'zorluk'), satır('sure', 'Maç süresi', [[1, '2 dk'], [2, '4 dk'], [3, '6 dk']], 'süre'), satır('yan', 'Maç ekranı', [[true, 'Yan'], [false, 'Dik']], 'yan'))], düğ('ana', 'oyna', 'Maça çık', () => maçaÇık()));
}
/* diziliş değişince oyuncular yeni yerlerine en uygun sırayla geçer, kadro aynı kalır */
function dizDeğiş(x) { d.diz = x; const D = D_(), on = [], dolu = new Set; for (const [, i, k] of d.onbir.flatMap(k => D.map(([m], i) => [güç(BUL.get(k), m), i, k])).sort((a, b) => b[0] - a[0])) if (!on[i] && !dolu.has(k)) { on[i] = k; dolu.add(k); } d.onbir = on; kaydet(); }

/* bütün efsaneler: mevkiye ve döneme göre. Güç, seçilen yerdeki güçtür */
const listeAç = y => { yer = y; dönem = ''; bölge_ = bölge(y[0] == 'on' ? D_()[y[1]][0] : BUL.get(d.yedek[y[1]]).m); git('liste'); };
function listeS() {
  const m = yer[0] == 'on' ? D_()[yer[1]][0] : null, g = o => Math.round(m ? güç(o, m) : o.g), çıkan = (yer[0] == 'on' ? d.onbir : d.yedek)[yer[1]], L = EFSANE.filter(o => bölge(o.m) == bölge_ && (!dönem || o.dönem.includes(dönem))).sort((a, b) => g(b) - g(a)), kadroda = new Set([...d.onbir, ...d.yedek]);
  koy('Efsaneler', `${BUL.get(çıkan).kısa} yerine${m ? ', ' + MEVKİ[m].toLocaleLowerCase('tr') : ', yedek'}`, [seg('Mevki', [['K', 'Kaleci'], ['D', 'Defans'], ['O', 'Orta saha'], ['H', 'Forvet']], bölge_, v => { bölge_ = v; çiz(); }), el('div', { c: 'dnm', role: 'group', 'aria-label': 'Dönem' }, DÖNEM.map(([v, y]) => el('button', { 'aria-pressed': String(v == dönem), onclick: () => { dönem = v; çiz(); } }, y))),
    L.length ? el('section', { c: 'k', style: 'padding:4px 18px' }, el('div', { c: 'liste efs' }, L.map(o => el('button', { c: kadroda.has(o.id) ? 'var' : '', disabled: o.id == çıkan, onclick: () => { koyY(yer, o.id); git('kadro'); } }, el('span', { c: 'gk' }, '' + g(o)), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}. ${o.bilgi}`)), kadroda.has(o.id) ? el('span', { c: 'ky', h: ik('tik') + 'Kadroda' }) : el('span', { c: 'ek', h: ik('ekle') }))))) : el('section', { c: 'k' }, el('p', {}, 'Bu mevkide o dönemden kimse yok.'))]);
}

/* ---------- Maç ---------- */
const karma = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) | 0; return h; };
function yarımOku() { const y = oku(YARIM); if (!y || !RK(y.rk) || !DİZİLİŞ[y.diz] || [...y.onbir, ...y.yedek].some(k => !BUL.has(k))) return null; if (y.b) { yaz(YARIM, null); işle(y.rk, y.b); return null; } if (!y.m) return null; const s = [0, 45, 90, 105][y.m.bölüm - 1] + y.m.dk; y.dk = y.m.seri ? 'penaltılar' : y.m.dev ? 'devre arası' : `${Math.floor(s) + 1}. dakika`; return y; }
function işle(ad, r) { d.son[ad] = [...r.skor]; kaydet(); }
let sevS = []; const sevinçAl = () => { if (!sevS.length) sevS = SEVİNÇ.map((_, i) => i).sort(() => Math.random() - .5); return sevS.pop(); };
let ekranP = null, sesEl = null; const ekranYükle = () => (ekranP ??= import('../kariyer/macekran.js').catch(e => { ekranP = null; throw e; }));
async function maçaÇık(y = null) {
  /* iPhone sesi yalnız dokunuşun içinde açar */ sesEl ??= besteKutusu(); sesEl.onended = null; araSıfır(); if (d.ses) katAç(); sonraki(sesEl);
  const bk = el('div', { id: 'yk' }, oyunAdı(), el('b', {}, 'Maç yükleniyor'), el('i')); document.body.append(bk); let E; try { E = await ekranYükle(); } catch (e) { console.error(e); return bk.replaceChildren(el('b', {}, 'Maç yüklenemedi'), el('small', {}, 'İnternetini kontrol edip bir daha dene.'), el('button', { c: 'ana', onclick: () => bk.remove() }, 'Tamam')); } bk.remove();
  if (y) { rk = RK(y.rk); Object.assign(d, { rk: y.rk, diz: y.diz, onbir: [...y.onbir], yedek: [...y.yedek], vakit: y.vakit }); kaydet(); }
  const no = nolar(d.diz), rNo = nolar(rk.diz), kad = { rk: rk.id, diz: d.diz, onbir: [...d.onbir], yedek: [...d.yedek], vakit: d.vakit }, yNo = k => 12 + kad.yedek.indexOf(k), girdi = new Set, K = kadroKur(rk.g - .6, zar(karma(rk.id))), RO = onBir(K, rk.diz), bizR = ['#0c8a45', '#121715'];
  const oyuncu = (k, m, no) => ({ no, m, g: güç(BUL.get(k), m), k, en: 100 }), [şort, çorap, kaleci] = rk.f;
  /* koreografi finalde her zaman, öteki maçların üçte birinde */ const koreo = y ? null : rk.final || Math.random() < .34 || window.KOREO_HEP ? (Math.random() * 1e6) | 0 : null;
  maçta = true; kr.hidden = true;
  E.maçEkranı({
    sahne: async c => { c.id = 'c'; const { MaziSahne } = await import('./macsahne.js'); return new MaziSahne(); },
    ayar: { takım: [{ ad: 'Sakaryaspor', oyuncu: D_().map(([m], i) => oyuncu(d.onbir[i], m, no[i])), diz: d.diz, oyun: 'dengeli' }, { ad: rk.ad, oyuncu: DİZİLİŞ[rk.diz].map(([m], i) => ({ no: rNo[i], m, g: K[RO[i]].g * uyum(K[RO[i]], m), k: RO[i], en: 100 })), diz: rk.diz, oyun: 'dengeli' }], ev: 0, devre: d.süre * 60 * .85, zorluk: d.zorluk, sevinç: sevinçAl, eleme: !!rk.final, tohum: (Math.random() * 1e9) | 0, vr: false, özel: rk.özel || null },
    stat: { biz: true, vakit: d.vakit, koreo }, girişS: koreo != null ? 9.5 : 0, etiket: rk.tarihi ? (rk.final ? kupaY(rk).replace('Türkiye Kupası finali', 'Kupa finali') : rk.kupaAd) + ', ' + rk.yıl : sezonAd(rk.sezon) + ' sezonu', forma: Object.assign([{ r1: bizR[0], r2: bizR[1], desen: 1, şort: bizR[1], çorap: bizR[0], kaleci: '#e8b21a' }, { r1: rk.r1, r2: rk.r2, desen: rk.desen, şort, çorap, kaleci }], { hakem: '#23272b' }),
    kısa: ['Sakarya', rk.kısa], kod: ['SAK', rk.kod], renk: [bizR, [rk.r1, rk.r2]], haritaR: uzak(rk.r1, '#0a3d1f') < 90 ? '#ffffff' : rk.r1, adı: k => BUL.get(k) || EFSANE[0], yan: d.yan, ders: !y && !Object.keys(d.son).length, vrYok: 'O yıllarda VAR yoktu',
    ses: d.ses, düzey: DÜZEY, sesEl, sonraki, beste: n => BESTE[n]?.[1], haram: HARAM, üçlü, geriDüştü: araSıfır, sesDeğişti: v => { d.ses = v; kaydet(); },
    yedek: m => kad.yedek.filter(k => !girdi.has(k)).map(k => { const o = BUL.get(k); return { ...oyuncu(k, m || o.m, yNo(k)), asıl: o.m }; }).sort((a, b) => b.g - a.g), girdi: (çık, gir) => girdi.add(gir),
    sakla: v => yaz(YARIM, { ...kad, ...v }), yarım: y ? { ...y, oy: true } : null,
    bırak: { soru: 'Maç yarıda kalır, sonucu yazılmaz.', evet: 'Evet, maçtan çık', düğme: 'Maçtan çık' },
    bitti: r => { maçta = false; yaz(YARIM, null); kr.hidden = false; if (r && !r.yarım) işle(rk.id, r); git(r && !r.yarım ? (rk.tarihi ? 'maç' : 'dönem') : 'kadro'); },
  });
}

window.KORU?.yer('efsane', () => ({ e: ekran })); if (window.KORU?.dön) { const y = KORU.dön.y == 'efsane' && KORU.dön.v?.e; KORU.dön = null; if (['kadro', 'dönem', 'tarih', 'maç'].includes(y) && !yarımOku()) ekran = y == 'maç' && !rk.tarihi ? 'ana' : y; } çiz();
/* maçın dosyaları menüdeyken iner. Stat dosyaları çalıştırılmaz: tuval maç ekranıyla gelir */
setTimeout(() => ekranYükle().then(() => { for (const f of ['temel', 'olcu', 'stat', 'pankart', 'cevre', 'agac', 'isik', 'son', 'gun', 'cephe', 'seyirci', 'koreo', 'macsahne']) document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: new URL(f + '.js', import.meta.url).href })); for (const f of ['insan.jpg', 'taraftar.webp']) new Image().src = new URL('../kariyer/' + f, import.meta.url).href; }).catch(() => {}), 900);
if (window.TASLAK || new URLSearchParams(location.search).has('test')) window.me = { d, git, çiz, maçaÇık, nolar, enİyi, listeAç, takımGüç, get rk() { return rk; }, set rk(v) { rk = RK(v); } };
