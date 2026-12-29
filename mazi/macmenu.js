/* Efsane maçı: rakip seçme, efsane kadroyu kurma, oyuncu listesi ve maça çıkış. Görünüş ve parçalar kariyerden; maç kariyer motoruyla eski statta oynanır (macsahne.js).
   Kaydı kariyerden ayrıdır */
import { el, oyunAdı } from '../kariyer/el.js';
import { ik } from '../kariyer/ikon.js';
import { DİZİLİŞ, MEVKİ, uyum, bölge, kadroKur, onBir, zar, bizimKadro } from '../kariyer/lig.js';
import { forma, BF, uzak, çizgiler, yeri, miniSaha } from '../kariyer/forma.js';
import { BESTE, HARAM, sonraki, üçlü, araSıfır } from '../kariyer/beste.js';
import { besteKutusu, katAç, DÜZEY } from '../kariyer/ses.js';
import { SEVİNÇ } from '../kariyer/sevinc.js';
import { EFSANE, BUL, DÖNEM } from './efsane.js';
import { HİKAYE } from './hikaye.js';
import { TARİHİ, YOL, YOLA, ONYIL, SEZONLAR, sezonAd, sıralama, rakipOku } from './rakip.js';
import { ligEkranı } from './ligekran.js';
import { şampiyonMu } from './lig.js';
import { kadroResmi, skorResmi, paylaşAç } from './paylas.js';
import { TERCİH, tercih, tercihYaz } from '../kariyer/tercih.js';
import { antrenmanS, maçSeg } from '../kariyer/antrenman.js';

/* ---------- Kayıt ---------- */
const KAYIT = 'futbolustasi-efsane', YARIM = 'futbolustasi-efsane-mac', oku = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, yaz = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch {} };
const İLK = { diz: '4-2-3-1', onbir: ['Engin İpekoğlu', 'Recep Çetin', 'Nezihi Tosuncuk', 'Turan Sofuoğlu', 'Turgay Poyraz', 'Erol Kolcu', 'Oğuz Çetin', 'Franco Cángele', 'Tuncay Şanlı', 'Aykut Yiğit', 'Aykut Kocaman'], yedek: ['Sinan Turhan', 'Dušan Pešić', 'Şenol Çorlu', 'Serdar Şenkaya', 'Fuat Koçer', 'İlker Yağcıoğlu', 'Neco Martínez'] }, AÇIKB = ['Blerim Mula', 'Richard Kingson']; /* ilk kadroda olmayıp kartı yine baştan açık olan */
const d = { vakit: 'gündüz', zorluk: 'pro', süre: 2, yan: true, ses: true, sezon: 1983, son: {}, ...İLK, ...oku(KAYIT) }, kaydet = () => yaz(KAYIT, d);
if (!DİZİLİŞ[d.diz] || new Set([...d.onbir, ...d.yedek]).size != 18 || [...d.onbir, ...d.yedek].some(k => !BUL.has(k))) Object.assign(d, İLK);
if (!SEZONLAR.includes(d.sezon)) d.sezon = 1983;
/* yedeklerine hiç dokunmamış olan eski kayda sonradan gelen Fuat Koçer ve Neco Martínez de bir kez girer */ if (d.fk != 2) { d.fk = 2; const y = İLK.yedek.join().replace('Neco Martínez', 'Richard Kingson'); if ([y, y.replace('Fuat Koçer', 'Blerim Mula')].includes(d.yedek.join()) && !İLK.yedek.some(k => d.onbir.includes(k))) d.yedek = [...İLK.yedek]; kaydet(); }
/* efsane kartları: ilk kadro açık gelir, ötekiler maç kazandıkça açılır. Yalnız kartı açık olan kadroya girer */
d.kart = [...new Set([...(Array.isArray(d.kart) ? d.kart.filter(k => BUL.has(k)) : []), ...İLK.onbir, ...İLK.yedek, ...AÇIKB, ...d.onbir, ...d.yedek])];
const açık = k => d.kart.includes(k), AÇIK = () => EFSANE.filter(o => açık(o.id));
/* kupa yolu: i kazanılan tur, son her turun sonucu, el elendiğimiz maç, ş kaç kupa kazanıldı */
if (!d.ky || !(d.ky.i >= 0 && d.ky.i <= YOL.length) || !Array.isArray(d.ky.son)) d.ky = { i: 0, son: [], el: null, ş: 0 };
/* Avrupa yolu, kupa yolu gibi */ if (!d.ak || !(d.ak.i >= 0 && d.ak.i <= YOLA.length) || !Array.isArray(d.ak.son)) d.ak = { i: 0, son: [], el: null, ş: 0 };
const RK = rakipOku, rkForma = r => forma(r.r1, r.r2, r.desen);

/* ---------- Kadro hesabı ---------- */
/* birden çok yerde oynamış olan, oralarda da tam güçle oynar */
const güç = (o, m) => o.g * (o.M.includes(m) ? 1 : uyum(o, m)), D_ = () => DİZİLİŞ[d.diz], takımGüç = () => Math.round(D_().reduce((a, [m], i) => a + güç(BUL.get(d.onbir[i]), m), 0) / 11);
/* o yıllarda sahaya 1'den 11'e çıkılırdı: numara oyuncunun değil, mevkinindir. Yedekler 12'den başlar */
const NO = { KL: [1], SĞB: [2], SLB: [3], STP: [5, 4, 6], SĞK: [7], SLK: [11], SF: [9, 10, 11], OOS: [10, 8], DOS: [6, 8], OS: [8, 6, 10, 4] }, nolar = diz => { const D = DİZİLİŞ[diz], s = [], boş = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), al = (i, n) => { s[i] = n; boş.delete(n); }; for (const m in NO) D.forEach(([q], i) => { if (q != m) return; const n = NO[m].find(n => boş.has(n)); if (n) al(i, n); }); D.forEach((_, i) => s[i] ?? al(i, Math.min(...boş))); return s; };
/* en iyi on bir: en güçlü oyuncu, en iyi oynadığı boş yere; yedeklere kalan en iyiler, biri kaleci */
function enİyi() {
  const D = D_(), dolu = new Set, on = [], Ç = AÇIK().flatMap(o => D.map(([m], i) => [güç(o, m) * (o.M.includes(m) ? 1 : .8), i, o.id])).sort((a, b) => b[0] - a[0]); for (const [, i, k] of Ç) if (!on[i] && !dolu.has(k)) { on[i] = k; dolu.add(k); }
  const Y = []; for (const [b, n] of [['H', 2], ['O', 2], ['D', 2], ['K', 1]]) Y.push(...AÇIK().filter(o => !dolu.has(o.id) && bölge(o.m) == b).sort((a, b) => b.g - a.g).slice(0, n).map(o => o.id)); /* o bölgede açık kart yetmezse kalan en iyiler */ Y.push(...AÇIK().filter(o => !dolu.has(o.id) && !Y.includes(o.id)).sort((a, b) => b.g - a.g).slice(0, 7 - Y.length).map(o => o.id)); d.onbir = on; d.yedek = Y;
}
/* yer: ['on', sıra] ya da ['yd', sıra]. Gelen oyuncu kadrodaysa yer değiştirirler, değilse eskisi kadrodan çıkar */
function koyY([t, i], k) { const A = { on: d.onbir, yd: d.yedek }, eski = A[t][i]; for (const L of [d.onbir, d.yedek]) { const j = L.indexOf(k); if (j >= 0) L[j] = eski; } A[t][i] = k; kaydet(); }

/* ---------- Ekran ---------- */
const kr = el('div', { id: 'kr', c: 'mzm' }), üst = el('header'), ana = el('main'), alt = el('nav', { 'aria-label': 'Maç' }); kr.append(üst, ana, alt); document.body.append(kr);
const düğ = (c, ikon, yazı, iş) => { const b = el('button', { c, onclick: iş, h: ik(ikon) + '<span></span>' }); b.lastChild.textContent = yazı; return b; }, seg = (ad, L, şimdi, seç) => el('div', { c: 'seg', role: 'group', 'aria-label': ad }, L.map(([v, y]) => el('button', { 'aria-pressed': String(v === şimdi), onclick: () => seç(v) }, y))), bş = (ikon, h, sağ) => el('div', { c: 'bş' }, ikon ? el('i', { h: ik(ikon) }) : null, el('h2', {}, h), sağ ? el('small', {}, sağ) : null);
let tarihY = 0, ekran = 'ana', ligE = null, süz = '', seçili = null, dizAçık = false, yer = null, bölge_ = 'H', dönem = '', maçta = false, rk = RK(d.rk) || RK('T|sam-88'), /* baş: baştan, son: yalnız sonu, kupa ve avrupa: yollar, lig: Mazi ligi, bugün: bugünkü kadroya karşı, veda: son maç */ kip = 'baş', yeniK = [], yeniE = 'ana', kartK = null, kartE = 'kartlar', kartY = 0;
/* maçtan sonra ve geri tuşunda dönülen ekran */ const EV = { kupa: 'kupa', avrupa: 'avrupa', lig: 'lig', bugün: 'ana', veda: 'ana' }, /* her zaman gece oynananlar */ GECE = { avrupa: 1, veda: 1 }, vakitN = () => (GECE[kip] ? 'gece' : d.vakit);
function çiz(aynı) {
  const y = ana.scrollTop; ({ ana: anaS, dönem: dönemS, tarih: tarihS, maç: maçS, kadro: kadroS, liste: listeS, kupa: kupaS, kartlar: kartlarS, kart: kartS, yeni: yeniS, avrupa: avrupaS, ligler: () => ligE.ligler(), lig: () => ligE.lig(), sırala: () => ligE.sırala() })[ekran](); ana.scrollTop = aynı ? y : 0;
}
let sırG = 'ana'; const git = (e, eski) => { if (e == 'sırala' && ekran != e) sırG = ekran; if (ekran == 'tarih') tarihY = ana.scrollTop; if (ekran == 'kartlar') kartY = ana.scrollTop; ekran = e; seçili = null; dizAçık = false; çiz(); if (eski && e == 'tarih') ana.scrollTop = tarihY; if (eski && e == 'kartlar') ana.scrollTop = kartY; }, geri = () => { if (ekran == 'liste') return git('kadro'); if (ekran == 'kadro') { if (seçili != null || dizAçık) { seçili = null; dizAçık = false; return çiz(1); } return git(EV[kip] || (rk.tarihi ? 'maç' : 'dönem')); } if (ekran == 'kart') return git(kartE, 1); if (ekran == 'yeni') return yeniGeç(); if (ekran == 'sırala') return git(sırG); if (ekran == 'maç') return git('tarih', 1); if (ekran != 'ana') return git('ana'); try { sessionStorage.setItem('fu-mazi', '1'); } catch {} window.KORU ? window.KORU.çık() : location.reload(); };
const koy = (başlık, altı, L, düğme) => { üst.replaceChildren(el('button', { c: 'yv', 'aria-label': 'Geri', onclick: geri, h: ik('geri') }), el('div', { c: 'baş' }, el('div', {}, el('h1', {}, başlık), el('small', {}, altı)))); ana.replaceChildren(el('div', { c: 'or' }, L)); alt.replaceChildren(...[düğme].flat().filter(Boolean)); };
addEventListener('geri-tuşu', e => { if (maçta || ekran == 'ana') return; e.preventDefault(); geri(); });

/* iki yol: o sezonların Süper Lig takımlarıyla serbest maç ya da gerçekten oynanmış bir tarihi maç */
const seçR = (r, e, k = 'baş') => { rk = r; d.rk = r.id; kip = k; kaydet(); git(e); }, sonuç = r => d.son[r.id], /* üçüncü sayı: penaltıları kim kazandı */ yendiS = s => !!s && (s[0] > s[1] || s[2] === 0), yendi = r => yendiS(sonuç(r)), skorY = s => `${s[0]}-${s[1]}` + (s[2] === 0 ? ', penaltılarla kazandın' : s[2] === 1 ? ', penaltılarla kaybettin' : '');
const küçükF = (...L) => el('div', { c: 'fsr' }, L.map(id => el('span', { h: rkForma(RK(id)) })));
let antrK = false; const segK = () => maçSeg(seg, antrK, v => { antrK = v; çiz(); });
function anaS() {
  if (antrK) return koy('Antrenman', 'Eski statta çalım çalış', [segK(), ...antrenmanS(id => maçaÇık(null, id))]);
  const y = yarımOku(), K = RK('T|koc-11'), n = TARİHİ.filter(yendi).length;
  koy('Efsane maçı', 'Nasıl oynamak istersin?', [segK(),
    y ? el('section', { c: 'k iç' }, bş('gecmis', 'Maçın yarıda kaldı', y.dk), el('p', { c: 'rkN' }, `Efsaneler ${y.m.skor.join('-')} ${RK(y.rk).ad}`), el('div', { c: 'yy' }, düğ('ana', 'oyna', 'Sürdür', () => maçaÇık(y)), düğ('iki', 'carpi', 'Bırak', () => { yaz(YARIM, null); çiz(1); }))) : null,
    el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Efsane kadroyla maç'), el('p', {}, 'Efsaneleri topla, 70’lerin, 80’lerin ya da 90’ların Süper Lig’inden istediğin takımla oyna.'), küçükF('S|1983|TRA', 'S|1981|BEŞ', 'S|1984|FEN', 'S|1987|GAL', 'S|1975|ESK', 'S|1992|KOC'), düğ('ana', 'fikstur', 'Sezon ve rakip seç', () => git('dönem'))),
    ligE.kutu(),
    el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Tarihi maçlar'), el('p', {}, `Gerçekten oynanmış ${TARİHİ.length} maç. Aynı rakibin karşısına efsanelerle çık.`), el('div', { c: 'karşı' }, el('div', { h: BF() + '<b>Sakaryaspor</b>' }), el('div', { c: 'skor' }, K.skor), el('div', { h: rkForma(K) + `<b>${K.ad}</b>` })), el('p', { c: 'rkN' }, K.tarih), düğ('ana', 'kupa', 'Maç seç', () => git('tarih')), n ? el('p', { c: 'rkN m' }, `${n} tarihi maç kazandın`) : null),
    el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Kupa yolu'), el('p', {}, d.ky.i >= YOL.length ? 'Kupayı kazandın. İstersen aynı yolu baştan yürü.' : '1988’de Türkiye Kupası’nı kazanırken elediğimiz beş rakibi sırayla geç, sonunda kupayı kaldır.'), küçükF(...YOL.map(y => y.id)), düğ('ana', 'kupa', d.ky.i >= YOL.length ? 'Kupa yoluna bak' : d.ky.i ? `Devam et, sırada ${YOL[d.ky.i].r.ad}` : 'Kupa yoluna çık', () => git('kupa'))),
    el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Avrupa gecesi'), el('p', {}, avrAçık() ? 'Kupayı alınca Kupa Galipleri’ne çıktık. Gerçekte Frankfurt’a elendik, sen turu geç.' : 'Kupa yolunu bitirince açılır: Kupa Galipleri’nde önce Békéscsaba, sonra Frankfurt.'), küçükF(...YOLA.map(y => y.id)), düğ('ana', avrAçık() ? 'kupa' : 'kilit', !avrAçık() ? 'Önce kupayı kazan' : d.ak.i && d.ak.i < YOLA.length ? `Devam et, sırada ${YOLA[d.ak.i].r.ad}` : 'Avrupa’ya çık', () => git(avrAçık() ? 'avrupa' : 'kupa'))),
    el('section', { c: 'k', style: 'padding:14px 18px 4px' }, bş('yildiz', 'Tek maçlık'), [['B|bugün', 'bugün', 'Bugünkü Sakaryaspor', 'Efsaneler şimdiki kadroya karşı'], ['T|bay-17', 'veda', 'Veda maçı', 'Eski stattaki son maç, sonunda ışıklar söner']].map(([id, k, ad, alt]) => el('button', { c: 'rk', onclick: () => seçR(RK(id), 'kadro', k) }, el('span', { style: 'line-height:0', h: rkForma(RK(id)) }), el('span', { c: 'ad' }, ad, el('small', {}, alt), d.son[id] ? el('small', { c: 'm' }, `Son maçın ${skorY(d.son[id])}`) : null), el('i', { h: ik('ileri') })))),
    el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Efsane kartların'), el('p', {}, 'Maç kazandıkça yeni efsaneler açılır. Açılan kart kadrona girebilir, arkasında kısa hikâyesi var.'), ilerleme(), düğ('ana', 'kisiler', 'Kartlara bak', () => git('kartlar')))]);
}
const ilerleme = () => el('div', { c: 'krİ' }, el('div', {}, el('i', { style: `width:${d.kart.length / EFSANE.length * 100}%` })), el('b', {}, `${d.kart.length} / ${EFSANE.length}`));

/* kupa yolu: her tur tek maç. Sağdaki sonuçlar gerçekte iki maçta ne olduğudur */
function kupaS() {
  const K = d.ky, n = YOL.length, bitti = K.i >= n, y = YOL[Math.min(K.i, n - 1)], sıfırla = () => { Object.assign(K, { i: 0, son: [], el: null }); kaydet(); çiz(); };
  koy('Kupa yolu', '1987-88 Türkiye Kupası', [
    bitti ? el('section', { c: 'k bz iç kpŞ' }, el('i', { h: ik('kupa') }), el('h2', {}, 'Kupa bizim!'), el('p', { c: 'öyk' }, `Final ${skorY(K.son[n - 1])}. 1988’de de Samsunspor’u geçip kupayı almıştık.`), K.ş > 1 ? el('p', { c: 'rkN m' }, `Bu kupayı ${K.ş} kez kazandın`) : null)
      : K.el ? el('section', { c: 'k bz iç' }, bş('uyari', 'Kupadan elendin'), el('p', { c: 'öyk' }, `${y.r.ad} maçı ${skorY(K.el)}. Bu turu bir daha oynayabilir ya da yola baştan başlayabilirsin.`))
      : el('section', { c: 'k iç' }, el('p', { c: 'öyk' }, 'Her tur tek maç, eski statta. Berabere biterse uzatma, sonra penaltılar. Gerçekte her turu iki maçta geçmiştik.')),
    el('section', { c: 'k kpY' }, bş('gecmis', 'Turlar', '1988’deki iki maç'), YOL.map((t, i) => { const g = i < K.i, ş = !bitti && i == K.i; return el('div', { c: 'rk' + (g ? ' geç' : ş ? ' şim' : '') }, el('span', { c: 'nk' }, g ? el('i', { h: ik('tik') }) : '' + (i + 1)), el('span', { style: 'line-height:0', h: rkForma(t.r) }), el('span', { c: 'ad' }, t.r.ad, el('small', {}, t.tur), g && K.son[i] ? el('small', { c: 'm' }, `Sen ${K.son[i][0]}-${K.son[i][1]}${K.son[i][2] === 0 ? ' (pen.)' : ''}`) : null), el('span', { c: 'grç' }, el('b', {}, t.ilk), el('b', {}, t.iki))); }))],
    bitti ? düğ('ana', 'kupa', 'Baştan başla', sıfırla) : [düğ('ana', 'oyna', K.el ? 'Turu tekrar oyna' : `${y.r.ad} maçına çık`, () => seçR(y.r, 'kadro', 'kupa')), K.el ? düğ('iki', 'yukari', 'Baştan', sıfırla) : null]);
}
/* taslakta denenebilsin diye kilit yok */ const avrAçık = () => d.ky.ş > 0 || d.ak.i > 0 || !!window.TASLAK;
/* 1988-89 Kupa Galipleri Kupası: ilk iki tur gerçek rakiplerimiz, sonrası Frankfurt'u geçince */
function avrupaS() {
  const K = d.ak, n = YOLA.length, bitti = K.i >= n, y = YOLA[Math.min(K.i, n - 1)], sıfırla = () => { Object.assign(K, { i: 0, son: [], el: null }); kaydet(); çiz(); };
  koy('Avrupa gecesi', '1988-89 Kupa Galipleri Kupası', [
    bitti ? el('section', { c: 'k bz iç kpŞ' }, el('i', { h: ik('kupa') }), el('h2', {}, 'Avrupa’nın kupası bizim!'), el('p', { c: 'öyk' }, `Finalde Barcelona, ${skorY(K.son[n - 1])}. Gerçekte o kupayı Sampdoria’yı 2-0 yenen Barcelona almıştı.`), K.ş > 1 ? el('p', { c: 'rkN m' }, `Bu kupayı ${K.ş} kez kazandın`) : null)
      : K.el ? el('section', { c: 'k bz iç' }, bş('uyari', 'Avrupa’dan elendin'), el('p', { c: 'öyk' }, `${y.r.ad} maçı ${skorY(K.el)}. Bu turu bir daha oynayabilir ya da yola baştan başlayabilirsin.`))
      : el('section', { c: 'k iç' }, el('p', { c: 'öyk' }, K.i < 2 ? 'Gerçekte Békéscsaba’yı eledik, Frankfurt’a elendik. Turu geçersen yol devam eder. Her tur tek maç, eski statta, gece.' : 'Buradan sonrası hiç oynanmadı. Frankfurt’u eleseydik karşımıza çıkacak takımlar bunlardı.')),
    el('section', { c: 'k kpY' }, bş('gecmis', 'Turlar', 'Gerçekte'), YOLA.map((t, i) => { const g = i < K.i, ş = !bitti && i == K.i; return el('div', { c: 'rk' + (g ? ' geç' : ş ? ' şim' : '') }, el('span', { c: 'nk' }, g ? el('i', { h: ik('tik') }) : '' + (i + 1)), el('span', { style: 'line-height:0', h: rkForma(t.r) }), el('span', { c: 'ad' }, t.r.ad, el('small', {}, t.tur), g && K.son[i] ? el('small', { c: 'm' }, `Sen ${K.son[i][0]}-${K.son[i][1]}${K.son[i][2] === 0 ? ' (pen.)' : ''}`) : null), t.ilk ? el('span', { c: 'grç' }, el('b', {}, t.ilk), el('b', {}, t.iki)) : el('small', { c: 'grN' }, t.not)); }))],
    bitti ? düğ('ana', 'kupa', 'Baştan başla', sıfırla) : [düğ('ana', 'oyna', K.el ? 'Turu tekrar oyna' : `${y.r.ad} maçına çık`, () => seçR(y.r, 'kadro', 'avrupa')), K.el ? düğ('iki', 'yukari', 'Baştan', sıfırla) : null]);
}
const yolİşle = (K, L, s) => { if (K.i >= L.length || rk.id != L[K.i].id) return; if (yendiS(s)) { K.son[K.i++] = s; K.el = null; if (K.i == L.length) K.ş++; } else K.el = s; };

/* ---------- Efsane kartları ---------- */
/* oyuncunun gol attığı tarihi maçlar */
const golcü = k => TARİHİ.filter(r => r.atan.includes(k)), kartY_ = (o, c, h) => el(h ? 'button' : 'div', { c: 'krt ' + (c || ''), onclick: h || null, 'aria-label': `${o.ad}${açık(o.id) ? ', güç ' + o.g : ', kilitli'}` }, el('span', { c: 'üs' }, el('b', {}, açık(o.id) ? '' + o.g : ''), el('small', {}, KISA[o.m])), el('span', { c: 'fr', h: açık(o.id) ? BF() : ik('kilit') }), el('span', { c: 'ad' }, o.kısa)), KISA = { KL: 'KL', STP: 'STP', SĞB: 'SĞB', SLB: 'SLB', DOS: 'DOS', OS: 'OS', OOS: 'OOS', SĞK: 'SĞK', SLK: 'SLK', SF: 'SF' };
let kartS_ = '';
function kartlarS() {
  const L = EFSANE.filter(o => !kartS_ || bölge(o.m) == kartS_).sort((a, b) => açık(b.id) - açık(a.id) || b.g - a.g), kal = EFSANE.length - d.kart.length;
  koy('Efsane kartların', kal ? `${kal} kart daha var` : 'Bütün kartlar açıldı', [el('section', { c: 'k iç' }, ilerleme(), el('p', { c: 'öyk' }, 'Galibiyet 2, beraberlik 1, kazanılan final 3 kart açar. Maçın yalnız sonunu oynayıp kazanırsan 1 kart.')),
    seg('Mevki', [['', 'Hepsi'], ['K', 'Kaleci'], ['D', 'Defans'], ['O', 'Orta'], ['H', 'Forvet']], kartS_, v => { kartS_ = v; çiz(1); }), el('div', { c: 'krtL' }, L.map(o => kartY_(o, açık(o.id) ? '' : 'kil', () => kartAç(o.id, 'kartlar'))))]);
}
const kartAç = (k, e) => { kartK = k; kartE = e; git('kart'); };
function kartS() {
  const o = BUL.get(kartK), a = açık(o.id), G = golcü(o.id), kd = [...d.onbir, ...d.yedek].includes(o.id);
  koy(o.ad, MEVKİ[o.m], [el('section', { c: 'k bz iç krtB' }, kartY_(o, a ? 'büy' : 'büy kil'), el('p', { c: 'rkN' }, o.bilgi), kd ? el('p', { c: 'rkN m' }, 'Kadronda') : null),
    a ? el('section', { c: 'k iç' }, bş('gazete', 'Hikâyesi'), el('p', { c: 'öyk' }, HİKAYE[o.id])) : el('section', { c: 'k iç' }, bş('kilit', 'Kart kilitli'), el('p', { c: 'öyk' }, G.length ? 'Aşağıdaki maçlardan birini kazanırsan önce bu kart açılır. Başka maçlardan da çıkabilir.' : 'Maç kazandıkça açılır. Kendi döneminin takımlarını yenersen çıkma ihtimali artar.')),
    G.length ? el('section', { c: 'k', style: 'padding:14px 18px 4px' }, bş('mac', 'Gol attığı maçlar'), G.map(r => el('button', { c: 'rk', onclick: () => seçR(r, 'maç') }, el('span', { style: 'line-height:0', h: rkForma(r) }), el('span', { c: 'ad' }, r.ad, el('small', {}, r.tarih)), el('b', { c: 'sk' }, r.skor), el('i', { h: ik('ileri') })))) : null]);
}
/* maçtan sonra açılan kartlar: önce o tarihi maçta gol atanlar, sonra o dönemin oyuncuları, sonra ötekiler */
function kartVer(r, s, k) {
  const n = yendiS(s) ? (k == 'son' ? 1 : r.final ? 3 : 2) : s[0] == s[1] && k != 'son' && s[2] == null ? 1 : 0, y = r.yıl || r.sezon, dn = y < 1980 ? '6' : y < 1990 ? '8' : y < 2000 ? '9' : '0', ç = [];
  for (let i = 0; i < n; i++) { const K = EFSANE.filter(o => !açık(o.id)); if (!K.length) break; const A = K.filter(o => r.atan?.includes(o.id)), B = K.filter(o => o.dönem.includes(dn)), H = A.length ? A : B.length && Math.random() < .8 ? B : K, o = H[Math.floor(Math.random() * H.length)]; d.kart.push(o.id); ç.push(o.id); }
  return ç;
}
const yeniGeç = () => { yeniK = []; git(yeniE); };
function yeniS() {
  koy('Yeni efsane kartı', yeniK.length > 1 ? `${yeniK.length} kart açıldı` : 'Kart açıldı', yeniK.map((k, i) => { const o = BUL.get(k); return el('section', { c: 'k bz krtY', style: `animation-delay:${.15 + i * .35}s` }, kartY_(o), el('div', {}, el('h2', {}, o.ad), el('small', {}, `${MEVKİ[o.m]}. ${o.bilgi}`), el('p', { c: 'öyk' }, HİKAYE[k]))); }), düğ('ana', 'oyna', 'Devam et', yeniGeç));
}
/* sezon seçme: liste o sezonun gerçek sıralaması, biz ligdeysek yerimiz de görünür */
function dönemS() {
  const on = Math.floor(d.sezon / 10) * 10, seç = y => { d.sezon = y; kaydet(); çiz(1); }, şerit = el('div', { c: 'szn', role: 'group', 'aria-label': 'Sezon' }, SEZONLAR.filter(y => Math.floor(y / 10) * 10 == on).map(y => el('button', { 'aria-pressed': String(y == d.sezon), onclick: () => seç(y) }, sezonAd(y)))), L = sıralama(d.sezon), sıra = i => (i ? `${i + 1}. sırada bitirdi` : 'Şampiyon');
  koy('Rakibini seç', `Süper Lig ${sezonAd(d.sezon)} sezonu`, [seg('Dönem', ONYIL, on, v => seç(v + d.sezon % 10)), şerit,
    el('section', { c: 'k', style: 'padding:4px 18px' }, L.map((k, i) => { if (k == 'SAK') return el('div', { c: 'rk biz' }, el('span', { style: 'line-height:0', h: BF() }), el('span', { c: 'ad' }, 'Sakaryaspor', el('small', {}, `Biz ${i + 1}. olduk`))); const r = RK(`S|${d.sezon}|${k}`), s = sonuç(r); return el('button', { c: 'rk', onclick: () => seçR(r, 'kadro') }, el('span', { style: 'line-height:0', h: rkForma(r) }), el('span', { c: 'ad' }, r.ad, el('small', {}, sıra(i)), s ? el('small', { c: 'm' }, `Son maçın ${skorY(s)}`) : null), el('span', { c: 'gk', 'aria-label': 'Güç ' + r.g }, '' + r.g), el('i', { h: ik('ileri') })); }))]);
  const b = şerit.querySelector('[aria-pressed=true]'); şerit.scrollLeft = b.offsetLeft - (şerit.clientWidth - b.offsetWidth) / 2;
}
/* tarihi maçlar: sağdaki skor gerçekte ne bittiği */
const SÜZ = [['', 'Hepsi', () => 1], ['koc', 'Kocaeli', r => r.takım == 'KOC'], ['kupa', 'Kupalar', r => 'KASP'.includes(r.kupa)], ['8', '80’ler', r => r.yıl > 1980 && r.yıl < 1990], ['9', '90’lar', r => r.yıl > 1990 && r.yıl < 2000], ['0', '2000+', r => r.yıl > 1999]], kupaY = r => (r.final && r.kupa != 'P' ? r.kupaAd + ' finali' : r.kupaAd);
function tarihS() {
  const L = TARİHİ.filter(SÜZ.find(s => s[0] == süz)[2]), n = TARİHİ.filter(yendi).length;
  koy('Tarihi maçlar', n ? `${TARİHİ.length} maçın ${n} tanesini kazandın` : `${TARİHİ.length} maç, gerçek skorlarıyla`, [el('div', { c: 'dnm altı', role: 'group', 'aria-label': 'Süz' }, SÜZ.map(([v, y]) => el('button', { 'aria-pressed': String(v == süz), onclick: () => { süz = v; çiz(); } }, y))),
    el('section', { c: 'k', style: 'padding:4px 18px' }, L.map(r => el('button', { c: 'rk', onclick: () => seçR(r, 'maç') }, el('span', { style: 'line-height:0', h: rkForma(r) }), el('span', { c: 'ad' }, r.ad, el('small', {}, r.tarih), el('small', {}, kupaY(r)), sonuç(r) ? el('small', { c: 'm' }, `Son maçın ${skorY(sonuç(r))}`) : null), el('b', { c: 'sk' }, r.skor), el('i', { h: ik('ileri') }))))]);
}
/* tek tarihi maç: o gün ne oldu */
function maçS() {
  const s = sonuç(rk), S = rk.son, A = rk.atan.filter(k => !açık(k)).map(k => BUL.get(k).kısa), dkY = `${S.dk}. dakikadan`, drm = S.skor[0] > S.skor[1] ? ` ${S.skor.join('-')} önde` : S.skor[0] < S.skor[1] ? ` ${S.skor.join('-')} geride` : ` ${S.skor.join('-')} berabere`;
  koy(rk.ad + ' maçı', rk.tarih, [
    el('section', { c: 'k bz iç' }, bş('kupa', kupaY(rk)), el('div', { c: 'karşı' }, el('div', { h: BF() + '<b>Sakaryaspor</b>' }), el('div', { c: 'skor' }, rk.skor), el('div', { h: rkForma(rk) + `<b>${rk.ad}</b>` })), el('p', { c: 'rkN' }, rk.tarih + (rk.yer && rk.yer != '-' ? `, ${rk.yer}` : rk.yer ? '' : ', Sakarya')), s ? el('p', { c: 'rkN m' }, `Senin son maçın ${skorY(s)}${skorY(s) == rk.skor ? ', gerçeğin aynısı' : ''}`) : null),
    el('section', { c: 'k iç' }, bş('gazete', 'O gün ne oldu'), el('p', { c: 'öyk' }, rk.ne), rk.gol ? el('p', { c: 'öyk' }, el('b', {}, 'Goller: '), rk.gol) : null),
    rk.özel == 'kk41' ? el('section', { c: 'k iç' }, bş('simsek', 'Bu maça özel'), el('p', { c: 'öyk' }, 'Son dakikalara 4-1 önde girersen bir Kocaelisporlu topu yine kendi kalesine atar.')) : null,
    el('section', { c: 'k iç' }, bş('sure', 'Sonunu oyna'), el('p', { c: 'öyk' }, S.gerçek ? `${dkY}${drm} başlarsın. O dakikada skor gerçekten buydu.` : `${dkY}${drm} başlarsın. Gol dakikalarını kaynaklarda bulamadık, başlangıç skorunu biz seçtik.`)),
    A.length ? el('section', { c: 'k iç' }, bş('yildiz', 'Bu maçın kartları'), el('p', { c: 'öyk' }, `Kazanırsan önce ${A.join(', ')} ${A.length > 1 ? 'arasından' : 'kartı'} açılır.`)) : null], [düğ('ana', 'oyna', 'Baştan oyna', () => { kip = 'baş'; git('kadro'); }), düğ('ana', 'sure', 'Sonunu oyna', () => { kip = 'son'; git('kadro'); })]);
}

/* kadro: sahadaki oyuncuya dokununca yerine en yatkın üç efsane çıkar; seçiliyken başka oyuncuya dokunulursa yer değiştirirler */
function kadroS() {
  const D = D_(), no = nolar(d.diz), alan = el('div', { style: 'position:relative' }), kapat = () => { seçili = null; dizAçık = false; çiz(1); }, saha = el('div', { id: 'saha2', c: seçili != null ? 'sç' : '', h: çizgiler, onclick: e => { if ((seçili != null || dizAçık) && !e.target.closest('button')) kapat(); } }); alan.append(saha);
  saha.append(...D.map((y, n) => { const o = BUL.get(d.onbir[n]), g = Math.round(güç(o, y[0])), [sol, üs] = yeri(y), b = el('button', { c: seçili == n ? 'seçili' : '', 'aria-label': `${o.ad}, ${no[n]} numara, ${MEVKİ[y[0]]}, güç ${g}`, onclick: () => { if (seçili == null) { seçili = n; dizAçık = false; } else { if (seçili != n) koyY(['on', seçili], o.id); seçili = null; } çiz(1); }, h: BF(no[n]) + `<span>${o.kısa}<b>${g}</b></span>${o.M.includes(y[0]) ? '' : '<i class="yv_"></i>'}` }); b.style.left = sol + '%'; b.style.top = üs + '%'; return b; }));
  if (seçili != null) {
    const o = BUL.get(d.onbir[seçili]), m = D[seçili][0], [, üs] = yeri(D[seçili]), Y = AÇIK().filter(q => !d.onbir.includes(q.id)).sort((a, b) => güç(b, m) - güç(a, m)).slice(0, 3), n = seçili;
    alan.append(el('div', { c: 'açılır', style: `left:8px;right:8px;${üs < 52 ? `top:${üs + 10}%` : `bottom:${100 - üs + 9}%`}` }, el('div', { c: 'kb', style: 'padding:0 8px 9px' }, el('b', {}, `${o.kısa} yerine`), el('small', {}, MEVKİ[m])),
      Y.map((q, i) => el('button', { c: 'yerine' + (i ? '' : ' ilk'), onclick: () => { koyY(['on', n], q.id); kapat(); } }, el('span', { c: 'gk' }, '' + Math.round(güç(q, m))), el('span', { c: 'ad' }, q.ad, el('small', {}, q.bilgi)), el('i', { h: ik('transfer') }))), el('div', { style: 'margin-top:8px' }, düğ('iki', 'kisiler', 'Bütün efsaneler', () => listeAç(['on', n])))));
  }
  if (dizAçık) alan.append(el('div', { c: 'açılır', style: 'left:0;right:0;top:0' }, el('div', { c: 'dizS', role: 'group', 'aria-label': 'Diziliş' }, Object.keys(DİZİLİŞ).map(x => el('button', { 'aria-pressed': String(x == d.diz), onclick: () => { dizDeğiş(x); kapat(); }, h: miniSaha(x, x == d.diz) + x })))));
  const satır = (ikon, ad, L, k) => el('div', { c: 'mzA' }, el('div', { c: 'bş' }, el('i', { h: ik(ikon) }), el('h2', {}, ad)), seg(ad, L, d[k], v => { d[k] = v; kaydet(); çiz(1); }));
  koy('Efsane kadron', kip == 'kupa' || kip == 'avrupa' ? `${kip == 'kupa' ? 'Kupa yolu' : 'Avrupa gecesi'}, ${(kip == 'kupa' ? YOL : YOLA).find(y => y.id == rk.id).tur.toLocaleLowerCase('tr')}: ${rk.ad}` : kip == 'lig' && d.lig ? `${sezonAd(d.lig.y)}, ${d.lig.h + 1}. hafta: ${rk.ad}` : kip == 'veda' ? 'Veda maçı: Bayrampaşa' : kip == 'bugün' ? 'Rakip: bugünkü Sakaryaspor' : kip == 'son' && rk.son ? `${rk.ad}, ${rk.son.dk}. dakika, ${rk.son.skor.join('-')}` : `${rk.ad}, ${rk.alt}`, [
    el('div', { c: 'kdü üç' }, el('button', { 'aria-expanded': String(dizAçık), onclick: () => { dizAçık = !dizAçık; seçili = null; çiz(1); }, h: `<span>${d.diz}</span>` + ik(dizAçık ? 'yukari' : 'asagi') }), el('button', { onclick: () => { enİyi(); kaydet(); kapat(); }, h: ik('yildiz') + '<span>En iyi 11</span>' }), el('div', { c: 'gç_' }, el('b', {}, '' + takımGüç()), el('small', {}, 'Güç'))), alan,
    el('section', { c: 'k' }, bş('degis', 'Yedekler', `${d.yedek.length} oyuncu`), el('div', { c: 'liste' }, d.yedek.map((k, i) => { const o = BUL.get(k); return el('button', { onclick: () => listeAç(['yd', i]) }, el('span', { style: 'line-height:0', h: BF(12 + i) }), el('span', { c: 'ad' }, o.ad, el('small', {}, MEVKİ[o.m])), el('span', { c: 'sağ' }, '' + o.g)); }))),
    kip == 'bugün' ? el('section', { c: 'k iç' }, bş('bilgi', 'Bugünkü kadro'), el('p', { c: 'öyk' }, 'Aralık 2026’da en çok ilk 11 çıkan oyuncular, kariyerdeki kadro. Maç denk geçsin diye güçleri efsanelere yaklaştırıldı.')) : kip == 'veda' ? el('section', { c: 'k iç' }, bş('stadyum', 'Son gece'), el('p', { c: 'öyk' }, '8 Mayıs 2017’de Bayrampaşa’yı 4-0 yendik, haberlerde eski stadın son maçı olarak geçiyor. Tatangalar 7 Eylül 2018 gecesi maratonda meşale yakıp vedalaştı. Burada ikisi aynı gecede.')) : null,
    düğ('iki', 'paylas', 'Kadronu paylaş', kadroPaylaş),
    el('section', { c: 'k iç' }, GECE[kip] ? null : satır('sure', 'Saat', [['gündüz', 'Gündüz'], ['akşam', 'Akşamüstü'], ['gece', 'Gece']], 'vakit'), satır('hedef', 'Zorluk', [['amatör', 'Kolay'], ['pro', 'Normal'], ['dünya', 'Zor'], ['efsane', 'Efsane']], 'zorluk'), satır('sure', 'Maç süresi', [[1, '2 dk'], [2, '4 dk'], [3, '6 dk']], 'süre'), satır('yan', 'Maç ekranı', [[true, 'Yan'], [false, 'Dik']], 'yan'), ...Object.entries(TERCİH).map(([a, q]) => el('div', { c: 'mzA' }, el('div', { c: 'bş' }, el('i', { h: ik(q.i) }), el('h2', {}, q.ad)), seg(q.ad, q.L, tercih(a), v => { tercihYaz(a, v); çiz(1); }))))], düğ('ana', 'oyna', 'Maça çık', () => maçaÇık()));
}
const kadroPaylaş = () => { const no = nolar(d.diz); paylaşAç(() => kadroResmi({ diz: d.diz, güç: takımGüç(), on: d.onbir.map((k, i) => ({ ad: BUL.get(k).kısa, no: no[i] })), yedek: d.yedek.map(k => BUL.get(k).kısa), forma: BF, kaleci: forma('#e8b21a', '#1a1d1b', 0) }), 'efsane-11.png', 'Efsane 11’im'); };
/* diziliş değişince oyuncular yeni yerlerine en uygun sırayla geçer, kadro aynı kalır */
function dizDeğiş(x) { d.diz = x; const D = D_(), on = [], dolu = new Set; for (const [, i, k] of d.onbir.flatMap(k => D.map(([m], i) => [güç(BUL.get(k), m), i, k])).sort((a, b) => b[0] - a[0])) if (!on[i] && !dolu.has(k)) { on[i] = k; dolu.add(k); } d.onbir = on; kaydet(); }

/* bütün efsaneler: mevkiye ve döneme göre. Güç, seçilen yerdeki güçtür */
const listeAç = y => { yer = y; dönem = ''; bölge_ = bölge(y[0] == 'on' ? D_()[y[1]][0] : BUL.get(d.yedek[y[1]]).m); git('liste'); };
function listeS() {
  const m = yer[0] == 'on' ? D_()[yer[1]][0] : null, g = o => Math.round(m ? güç(o, m) : o.g), çıkan = (yer[0] == 'on' ? d.onbir : d.yedek)[yer[1]], L = EFSANE.filter(o => bölge(o.m) == bölge_ && (!dönem || o.dönem.includes(dönem))).sort((a, b) => açık(b.id) - açık(a.id) || g(b) - g(a)), kadroda = new Set([...d.onbir, ...d.yedek]);
  koy('Efsaneler', `${BUL.get(çıkan).kısa} yerine${m ? ', ' + MEVKİ[m].toLocaleLowerCase('tr') : ', yedek'}`, [seg('Mevki', [['K', 'Kaleci'], ['D', 'Defans'], ['O', 'Orta saha'], ['H', 'Forvet']], bölge_, v => { bölge_ = v; çiz(); }), el('div', { c: 'dnm', role: 'group', 'aria-label': 'Dönem' }, DÖNEM.map(([v, y]) => el('button', { 'aria-pressed': String(v == dönem), onclick: () => { dönem = v; çiz(); } }, y))),
    L.length ? el('section', { c: 'k', style: 'padding:4px 18px' }, el('div', { c: 'liste efs' }, L.map(o => !açık(o.id) ? el('button', { c: 'kil', onclick: () => kartAç(o.id, 'liste') }, el('span', { c: 'gk', h: ik('kilit') }), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}. Kartı açılınca kadrona girer`)), el('i', { h: ik('ileri') })) : el('button', { c: kadroda.has(o.id) ? 'var' : '', disabled: o.id == çıkan, onclick: () => { koyY(yer, o.id); git('kadro'); } }, el('span', { c: 'gk' }, '' + g(o)), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}. ${o.bilgi}`)), kadroda.has(o.id) ? el('span', { c: 'ky', h: ik('tik') + 'Kadroda' }) : el('span', { c: 'ek', h: ik('ekle') }))))) : el('section', { c: 'k' }, el('p', {}, 'Bu mevkide o dönemden kimse yok.'))]);
}

/* ---------- Maç ---------- */
const karma = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) | 0; return h; };
function yarımOku() { const y = oku(YARIM); if (!y || !RK(y.rk) || !DİZİLİŞ[y.diz] || [...y.onbir, ...y.yedek].some(k => !BUL.has(k))) return null; if (y.b) { yaz(YARIM, null); rk = RK(y.rk); kip = y.kip || 'baş'; bitir(y.b); return null; } if (!y.m) return null; const s = [0, 45, 90, 105][y.m.bölüm - 1] + y.m.dk; y.dk = y.m.seri ? 'penaltılar' : y.m.dev ? 'devre arası' : `${Math.floor(s) + 1}. dakika`; return y; }
/* biten maç: sonucu yazar, kupa yolunu ilerletir, kart açar; sıradaki ekranı döndürür */
function bitir(r) { const s = [...r.skor]; if (r.pen != null) s.push(r.pen); d.son[rk.id] = s; if (kip == 'kupa') yolİşle(d.ky, YOL, s); if (kip == 'avrupa') yolİşle(d.ak, YOLA, s); if (kip == 'lig' && ligE.sürüyor) ligE.bitir(s); yeniK = kartVer(rk, s, kip); yeniE = EV[kip] || (rk.tarihi ? 'maç' : 'dönem'); kaydet(); return yeniK.length ? 'yeni' : yeniE; }
/* maçın sonunu oynarken motorun açılışı: o dakikaya kadarki goller atanın adıyla yazılır */
const sonY = () => { const S = rk.son, b = [0, 45, 90, 105][S.bölüm - 1], g = rk.goller.filter(q => q.dk < S.dk); return { m: { skor: [...S.skor], bölüm: S.bölüm, dk: S.dk - b, yön: S.bölüm % 2 ? [1, -1] : [-1, 1], başla: 0, goller: S.gerçek && [0, 1].every(t => g.filter(q => q.t == t).length == S.skor[t]) ? g.map(q => ({ t: q.t, no: 0, k: null, ad: q.ad.replace(' (p)', '') || rk.kısa, pen: q.ad.endsWith(' (p)'), dk: q.dk })) : [], kart: [], top: S.skor[0] > S.skor[1] ? 1 : 0 }, d: [], sr: {}, oy: false, yazı: `${S.dk}. dakika, ${S.skor.join('-')}` }; };
let sevS = []; const sevinçAl = () => { if (!sevS.length) sevS = SEVİNÇ.map((_, i) => i).sort(() => Math.random() - .5); return sevS.pop(); };
/* maçın sonundaki tören: kupa finalleri, ligi son maçta alınan şampiyonluk ve veda */
function törenOku() {
  if (kip == 'kupa' && rk.final) return { ad: 'Kupa bizim!', alt: 'Türkiye Kupası 1988', düğme: 'Kupayı kaldır' }; if (kip == 'avrupa' && rk.final) return { ad: 'Kupa bizim!', alt: 'Kupa Galipleri Kupası 1989', düğme: 'Kupayı kaldır' };
  if (kip == 'lig') return s => (d.lig && şampiyonMu(d.lig, takımGüç(), s) ? { ad: 'Şampiyon Sakaryaspor!', alt: `${sezonAd(d.lig.y)} Süper Lig`, düğme: 'Kupayı kaldır' } : null);
  if (kip == 'veda') return () => ({ ad: 'Son gece', alt: 'Sakarya Atatürk Stadyumu', düğme: 'Statla vedalaş', ikon: 'stadyum', süre: 11, üçlü: 3.4, yazı: [[9.5, 'Son üçlü', 'Maraton tribünü'], [36, 'Hoşça kal', 'Yıkımı 18 Ekim 2018’de başladı']] }); return null;
}
/* bugünkü kadro kariyerdekidir; ilk on birin ortalaması rakip gücüne çekilir, oyuncular arasındaki fark kalır */
function bugünKadro(g, diz) { const K = bizimKadro(), on = onBir(K, diz), f = g - on.reduce((a, i) => a + K[i].g, 0) / 11; for (const o of K) o.g = Math.round(o.g + f); return K; }
const skorPaylaş = r => { const T = rk.bugün ? ['Efsaneler', 'Bugünkü Sakaryaspor'] : ['Efsaneler', rk.ad], y = r.pen != null ? r.pen == 0 : r.skor[0] > r.skor[1], alt = kip == 'kupa' ? ['Kupa yolu 1988', YOL.find(q => q.id == rk.id).tur] : kip == 'avrupa' ? ['Kupa Galipleri 1989', YOLA.find(q => q.id == rk.id).tur] : kip == 'lig' && d.lig ? [`Mazi ligi, ${sezonAd(d.lig.y)}`] : kip == 'veda' ? ['Veda maçı', 'Sakarya Atatürk Stadyumu'] : rk.bugün ? ['Eski stat, yeni kadro'] : rk.tarihi ? [`${kupaY(rk)}, ${rk.tarih}`, `Gerçekte ${rk.skor} bitmişti`] : [`${sezonAd(rk.sezon)} sezonu`]; paylaşAç(() => skorResmi({ başlık: y ? 'Efsaneler kazandı' : r.skor[0] == r.skor[1] && r.pen == null ? 'Berabere kaldık' : 'Bu maç olmadı', alt, skor: r.skor, pen: r.pen == null ? null : r.pen ? 'penaltılarla gitti' : 'penaltılarla', biz: T[0], onlar: T[1], formalar: [BF(), rkForma(rk)], goller: r.goller }), 'efsane-mac.png', 'Maçın skoru'); };
let ekranP = null, sesEl = null; const ekranYükle = () => (ekranP ??= import('../kariyer/macekran.js').catch(e => { ekranP = null; throw e; }));
/* y: yarıda kalan maç; çalım: maç yerine o çalımın antrenmanı */
async function maçaÇık(y = null, çalım = null) {
  /* iPhone sesi yalnız dokunuşun içinde açar */ sesEl ??= besteKutusu(); sesEl.onended = null; araSıfır(); if (d.ses) katAç(); sonraki(sesEl);
  const bk = el('div', { id: 'yk' }, oyunAdı(), el('b', {}, 'Maç yükleniyor'), el('i')); document.body.append(bk); let E; try { E = await ekranYükle(); } catch (e) { console.error(e); return bk.replaceChildren(el('b', {}, 'Maç yüklenemedi'), el('small', {}, 'İnternetini kontrol edip bir daha dene.'), el('button', { c: 'ana', onclick: () => bk.remove() }, 'Tamam')); } bk.remove();
  if (y) { rk = RK(y.rk); kip = y.kip || 'baş'; Object.assign(d, { rk: y.rk, diz: y.diz, onbir: [...y.onbir], yedek: [...y.yedek] }); if (!GECE[kip]) d.vakit = y.vakit; kaydet(); }
  const no = nolar(d.diz), rNo = nolar(rk.diz), kad = { rk: rk.id, kip, diz: d.diz, onbir: [...d.onbir], yedek: [...d.yedek], vakit: vakitN() }, yNo = k => 12 + kad.yedek.indexOf(k), girdi = new Set, K = rk.bugün ? bugünKadro(rk.g, rk.diz) : kadroKur(rk.g - .6, zar(karma(rk.id))), RO = onBir(K, rk.diz), bizR = ['#0c8a45', '#121715'];
  const oyuncu = (k, m, no) => ({ no, m, g: güç(BUL.get(k), m), k, en: 100 }), [şort, çorap, kaleci] = rk.f;
  /* koreografi finalde her zaman, öteki maçların üçte birinde */ const koreo = y || çalım || kip == 'son' ? null : rk.final || Math.random() < .34 || window.KOREO_HEP ? (Math.random() * 1e6) | 0 : null;
  /* maçın sonu yavaş akar: kalan dakikalar seçilen süreye göre 75, 110 ya da 150 saniye sürer */ const sn = !çalım && kip == 'son' && rk.son, devre = çalım ? 1e7 : sn ? [75, 110, 150][d.süre - 1] * 45 / ((sn.bölüm > 2 ? 120 : 90) - sn.dk) : d.süre * 60;
  maçta = true; kr.hidden = true;
  E.maçEkranı({
    sahne: async c => { c.id = 'c'; const { MaziSahne } = await import('./macsahne.js'); return new MaziSahne(); },
    ayar: { takım: [{ ad: 'Sakaryaspor', oyuncu: D_().map(([m], i) => oyuncu(d.onbir[i], m, no[i])), diz: d.diz, oyun: 'dengeli' }, { ad: rk.ad, oyuncu: DİZİLİŞ[rk.diz].map(([m], i) => ({ no: rk.bugün ? K[RO[i]].no : rNo[i], m, g: K[RO[i]].g * uyum(K[RO[i]], m), k: RO[i], en: 100 })), diz: rk.diz, oyun: 'dengeli' }], ev: 0, devre, zorluk: d.zorluk, sevinç: sevinçAl, eleme: !!rk.final || kip == 'kupa' || kip == 'avrupa', tohum: (Math.random() * 1e9) | 0, vr: false, özel: !çalım && rk.özel || null }, çalım,
    stat: { biz: true, vakit: çalım ? 'gündüz' : vakitN(), koreo, veda: !çalım && kip == 'veda' }, girişS: koreo != null ? 9.5 : 0, etiket: çalım ? '' : rk.tarihi ? (rk.final ? kupaY(rk).replace('Türkiye Kupası finali', 'Kupa finali') : rk.kupaAd) + ', ' + rk.yıl : rk.etiket ? rk.etiket : sezonAd(rk.sezon) + ' sezonu', forma: Object.assign([{ r1: bizR[0], r2: bizR[1], desen: 1, şort: bizR[1], çorap: bizR[0], kaleci: '#e8b21a' }, { r1: rk.r1, r2: rk.r2, desen: rk.desen, şort, çorap, kaleci }], { hakem: '#23272b' }),
    kısa: ['Sakarya', rk.kısa], kod: ['SAK', rk.kod], renk: [bizR, [rk.r1, rk.r2]], haritaR: uzak(rk.r1, '#0a3d1f') < 90 ? '#ffffff' : rk.r1, adı: k => BUL.get(k) || EFSANE[0], adıR: rk.bugün ? k => K[k] : null, yan: d.yan, ders: !y && !çalım && !Object.keys(d.son).length, vrYok: 'O yıllarda VAR yoktu',
    ses: d.ses, düzey: DÜZEY, sesEl, sonraki, beste: n => BESTE[n]?.[1], haram: HARAM, üçlü, geriDüştü: araSıfır, sesDeğişti: v => { d.ses = v; kaydet(); },
    yedek: m => kad.yedek.filter(k => !girdi.has(k)).map(k => { const o = BUL.get(k); return { ...oyuncu(k, m || o.m, yNo(k)), asıl: o.m }; }).sort((a, b) => b.g - a.g), girdi: (çık, gir) => girdi.add(gir),
    sakla: çalım ? null : v => yaz(YARIM, { ...kad, ...v }), yarım: y ? { ...y, oy: true } : sn ? sonY() : null, tören: çalım ? null : törenOku(), paylaş: çalım ? null : skorPaylaş,
    bırak: { soru: 'Maç yarıda kalır, sonucu yazılmaz.', evet: 'Evet, maçtan çık', düğme: 'Maçtan çık' },
    bitti: r => { maçta = false; if (çalım) { kr.hidden = false; return git('ana'); } yaz(YARIM, null); kr.hidden = false; git(r && !r.yarım ? bitir(r) : 'kadro'); },
  });
}

ligE = ligEkranı({ d, koy, çiz, git, kaydet, düğ, seg, bş, ik, rkForma, BF, takımGüç, seçR, kupaKart: L => küçükF(...L) });
window.KORU?.yer('efsane', () => ({ e: ekran, k: kip })); if (window.KORU?.dön) { const y = KORU.dön.y == 'efsane' && KORU.dön.v?.e; const k_ = KORU.dön.v?.k; KORU.dön = null; if (['kadro', 'dönem', 'tarih', 'maç', 'kupa', 'kartlar', 'avrupa', 'lig', 'ligler', 'sırala'].includes(y) && !yarımOku()) { ekran = y == 'maç' && !rk.tarihi ? 'ana' : y; if (k_ == 'son' && rk.son || k_ == 'kupa' && YOL[d.ky.i]?.id == rk.id || k_ == 'avrupa' && YOLA[d.ak.i]?.id == rk.id || k_ == 'lig' && ligE.sürüyor || k_ == 'veda' && rk.id == 'T|bay-17' || k_ == 'bugün' && rk.bugün) kip = k_; if (ekran == 'kadro' && kip == 'baş' && !rk.tarihi && !rk.sezon) ekran = 'ana'; } } yarımOku(); if (yeniK.length) ekran = 'yeni'; çiz();
/* maçın dosyaları menüdeyken iner. Stat dosyaları çalıştırılmaz: tuval maç ekranıyla gelir */
setTimeout(() => ekranYükle().then(() => { for (const f of ['temel', 'olcu', 'stat', 'pankart', 'cevre', 'agac', 'isik', 'son', 'gun', 'cephe', 'seyirci', 'koreo', 'macsahne']) document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: new URL(f + '.js', import.meta.url).href })); for (const f of ['insan.jpg', 'taraftar.webp']) new Image().src = new URL('../kariyer/' + f, import.meta.url).href; }).catch(() => {}), 900);
if (window.TASLAK || new URLSearchParams(location.search).has('test')) window.me = { d, git, çiz, maçaÇık, nolar, enİyi, listeAç, takımGüç, bitir, get rk() { return rk; }, set rk(v) { rk = RK(v); }, get kip() { return kip; }, set kip(v) { kip = v; } };
