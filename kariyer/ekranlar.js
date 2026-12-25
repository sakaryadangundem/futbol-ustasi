/* Sakaryaspor Kariyer: transfer, bütçe, takımdan haberler ve röportaj ekranları.
   K, kariyer.js'in verdiği ortak parçalar: {d(), çiz, koy, kutu, kutuS, bş, düğ, seg, kaydet, kr, forma, git} */
import { BİZ, LİG, MEVKİ, moral, SEZON_EN } from './lig.js';
import { para, yuv, değer, kiraDeğer, kulüpHavası, teklifVer, kapat, kapalıMı, getir, satılır, fazlaİste, sat, yabancıSerbest, havuzTaze, ÖLÇÜ, EN_ÇOK, YENİLE } from './pazar.js';
import { olayBitir, cevapla } from './olay.js';
import { el } from './el.js';
import { ik } from './ikon.js';

const BÖLGE = { KL: ['KL'], SV: ['SĞB', 'STP', 'SLB'], OR: ['DOS', 'OS', 'OOS'], HÜ: ['SĞK', 'SLK', 'SF'] };
/* güç kutusu: güç arttıkça renk açılır */
export const güçK = g => el('b', { c: 'gü ' + (g >= 80 ? 'a' : g >= 74 ? 'b' : g >= 68 ? 'c' : g >= 60 ? 'd' : 'e'), 'aria-label': `Güç ${g}` }, '' + g);
export const yüz = m => el('i', { c: 'yüz ' + (m >= 66 ? 'iyi' : m >= 42 ? 'orta' : 'kötü'), role: 'img', 'aria-label': `Moral yüzde ${Math.round(m)}`, h: ik(m >= 66 ? 'yüz3' : m >= 42 ? 'yüz2' : 'yüz1') });
export const potYazı = (g, p) => (p - g >= 8 ? 'Potansiyeli çok yüksek' : p - g >= 4 ? 'Potansiyeli iyi' : p > g ? 'Biraz daha gelişir' : 'Tavanında');
const çip = L => el('div', { c: 'çipler' }, L.map(([y, iyi]) => el('span', { c: 'çip ' + (iyi ? 'iyi' : 'kötü') }, y)));

export function ekranKur(K) {
  /* ---------- Alttan açılan sayfa ---------- */
  let örtü = null; const kapa = () => { örtü?.remove(); örtü = null; }, sayfa = (...ç) => {
    kapa(); const x = el('button', { c: 'kapa', 'aria-label': 'Kapat', onclick: kapa, h: ik('carpi') }); örtü = el('div', { c: 'örtü', role: 'dialog', 'aria-modal': 'true', onclick: e => e.target == örtü && kapa() }, el('section', { c: 'k' }, x, ç)); K.kr.append(örtü);
  };
  const bilgi = L => el('div', { c: 'bilgi' }, L.map(([a, b]) => el('div', {}, el('small', {}, b), el('b', {}, '' + a))));
  const kimlik = (o, alt) => el('div', { c: 'kim' }, güçK(o.g), el('div', {}, el('h2', {}, o.ad), el('small', {}, alt)));
  /* para seçici: sürgü ve iki yanında ince ayar */
  const paraSeç = (min, max, ilk, değişti) => { let x = ilk; const adım = v => (v < 1e6 ? 25e3 : v < 1e7 ? 1e5 : v < 1e8 ? 5e5 : 1e6), y = el('b', { role: 'status' }), s = el('input', { type: 'range', min: '0', max: '1000', 'aria-label': 'Teklif miktarı' }), P = v => Math.round((v - min) / (max - min) * 1000);
    const yaz = (v, sür) => { x = yuv(Math.max(min, Math.min(max, v))); y.textContent = para(x); s.setAttribute('aria-valuetext', para(x)); if (!sür) s.value = P(x); s.style.setProperty('--d', P(x) / 10 + '%'); değişti(x); }; s.addEventListener('input', () => yaz(min + s.value / 1000 * (max - min), 1));
    const n = el('div', { c: 'para' }, el('button', { 'aria-label': 'Azalt', onclick: () => yaz(x - adım(x - 1)) }, '−'), y, el('button', { 'aria-label': 'Artır', onclick: () => yaz(x + adım(x)) }, '+'), s); yaz(ilk); return n; };

  /* ---------- Transfer ---------- */
  let bölüm = 'havuz'; const f = { m: '', g: '', p: '', ü: '', s: 'güç', n: 25 };
  const süz = (ad, k, L) => el('label', {}, el('small', {}, ad), el('select', { onchange: e => { f[k] = e.target.value; f.n = 25; K.çiz(1); } }, L.map(([v, y]) => el('option', { value: v, ...(f[k] == v ? { selected: true } : {}) }, y))));
  function transferS() {
    const d = K.d(); if (havuzTaze(d)) K.kaydet(); const gel = d.gelen.length, üst = [el('div', { c: 'künye' }, [[para(d.kasa), 'Transfer bütçesi'], [`${d.kadro.length} / ${EN_ÇOK}`, 'Kadro']].map(([a, b]) => el('div', {}, el('b', {}, a), el('small', {}, b)))), K.seg('Transfer bölümü', [['havuz', 'Transfer havuzu'], ['satış', `Satış${gel ? ` (${gel} teklif)` : ''}`]], bölüm, v => { bölüm = v; K.çiz(); })]; üst[0].style.gridTemplateColumns = '1.5fr 1fr';
    if (bölüm == 'satış') { const L = d.kadro.map(o => o).sort((a, b) => değer(b) - değer(a)); K.koy(üst, gelenK(d), K.kutuS(K.bş('etiket', 'Oyuncuların'), el('small', {}, 'Birine dokun, satışa koy. Satıştakilere daha sık teklif gelir.'), el('div', { c: 'liste' }, L.map(o => el('button', { onclick: () => bizimSayfa(o) }, güçK(o.g), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}, ${o.yaş} yaş${o.kira ? ', kiralık' : ''}`)), o.satış ? el('span', { c: 'çip iyi' }, 'Satışta') : null, el('span', { c: 'sağ' }, o.kira ? '-' : para(değer(o)))))))); return; }
    const ser = yabancıSerbest(d), t = d.lig == 's' ? [70, 75, 80, 85] : d.lig == '1' ? [63, 68, 73, 78] : [56, 61, 66, 71], F = d.lig == 's' ? [20, 50, 120] : d.lig == '1' ? [5, 15, 40] : [2, 5, 10];
    const G = [['', 'Hepsi'], [`0-${t[0] - 1}`, `${t[0] - 1} ve altı`], ...[0, 1, 2].map(i => [`${t[i]}-${t[i + 1] - 1}`, `${t[i]} - ${t[i + 1] - 1}`]), [`${t[3]}-99`, `${t[3]} ve üstü`]], Pa = [['', 'Hepsi'], [`0-${F[0]}`, `${F[0]}M ₺ altı`], [`${F[0]}-${F[1]}`, `${F[0]} - ${F[1]}M ₺`], [`${F[1]}-${F[2]}`, `${F[1]} - ${F[2]}M ₺`], [`${F[2]}-9999`, `${F[2]}M ₺ üstü`], ['bütçe', 'Bütçeme uyan']];
    if (f.g && !G.some(x => x[0] == f.g)) f.g = ''; if (f.p && !Pa.some(x => x[0] == f.p)) f.p = ''; const ara = (s, x) => { const [a, b] = s.split('-').map(Number); return x >= a && x <= b; };
    const L = d.havuz.filter(p => (!f.m || (BÖLGE[f.m] || [f.m]).includes(p.m)) && (!f.g || ara(f.g, p.g)) && (!f.p || (f.p == 'bütçe' ? değer(p) <= d.kasa : ara(f.p, değer(p) / 1e6))) && (!f.ü || !ser || (f.ü == 'y') == !!p.ü)).sort({ güç: (a, b) => b.g - a.g || değer(a) - değer(b), ucuz: (a, b) => değer(a) - değer(b), pahalı: (a, b) => değer(b) - değer(a), pot: (a, b) => b.pot - a.pot || a.yaş - b.yaş, genç: (a, b) => a.yaş - b.yaş || b.g - a.g }[f.s]);
    K.koy(üst, K.kutuS(K.bş('suz', 'Filtrele', el('small', {}, `${L.length} oyuncu`)), el('div', { c: 'süz' }, süz('Mevki', 'm', [['', 'Hepsi'], ['KL', 'Kaleci'], ['SV', 'Savunma'], ['OR', 'Orta saha'], ['HÜ', 'Hücum'], ...Object.entries(MEVKİ).filter(([k]) => k != 'KL').map(([k, v]) => [k, '· ' + v])]), süz('Güç', 'g', G), süz('Fiyat', 'p', Pa), süz('Sırala', 's', [['güç', 'En güçlü'], ['pot', 'Potansiyel'], ['genç', 'En genç'], ['ucuz', 'En ucuz'], ['pahalı', 'En pahalı']]), ser ? süz('Uyruk', 'ü', [['', 'Hepsi'], ['t', 'Yerli'], ['y', 'Yabancı']]) : null)),
      ser ? null : el('p', { c: 'not', h: ik('kilit') + '<span>2. Lig\'de yabancı oynatmak yasak, havuzda yalnız yerliler var. 1. Lig\'e çıkınca yabancılar açılır.</span>' }),
      K.kutuS(L.length ? el('div', { c: 'liste' }, L.slice(0, f.n).map(p => el('button', { onclick: () => havuzSayfa(p) }, güçK(p.g), el('span', { c: 'ad' }, p.ad, el('small', {}, `${MEVKİ[p.m]}, ${p.yaş} yaş, ${p.ü ? p.ü + ', ' : ''}${p.t}`)), el('span', { c: 'sağ' }, kapalıMı(d, p) ? el('small', {}, 'Masa kapalı') : p.karşı ? el('small', { style: 'color:#ffd84a' }, 'Karşı teklif') : para(değer(p)))))) : el('p', {}, 'Bu filtreye uyan oyuncu yok. Filtreyi genişlet.'), L.length > f.n ? K.düğ('iki', 'ekle', `${Math.min(25, L.length - f.n)} oyuncu daha`, () => { f.n += 25; K.çiz(1); }, { style: 'margin-top:10px' }) : null),
      el('small', {}, `Havuzdaki oyuncuların hepsi hayali. Liste ${YENİLE} haftada bir yenilenir.`));
  }
  /* havuzdaki oyuncu: teklif masası */
  function havuzSayfa(p, tür = p.tür || 'bon') {
    const d = K.d(), v = tür == 'kira' ? kiraDeğer(p) : değer(p), [hava, hs] = kulüpHavası(p), alt = `${MEVKİ[p.m]}, ${p.yaş} yaşında, ${p.ü ? p.ü + ', ' : ''}${p.t}`, baş = [kimlik(p, alt), bilgi([[p.pot, 'Potansiyel'], [para(değer(p)), 'Değeri'], [para(kiraDeğer(p)), 'Kiralama'], [para(d.kasa), 'Bütçen']])];
    const bitir = x => { const h = getir(d, p, tür, x); if (h) return sayfa(baş, el('p', {}, h == 'para' ? 'Bütçen bu paraya yetmiyor.' : `Kadron dolu, en çok ${EN_ÇOK} oyuncu olabilir. Önce birini sat.`), K.düğ('iki', 'geri', 'Geri', () => havuzSayfa(p, tür))); K.kaydet(); const o = d.kadro.at(-1); K.çiz(1); const F = el('div', { c: 'yeni', h: K.forma('#0c8a45', '#121715', 1, o.no) });
      sayfa(F, el('h1', {}, `${o.ad} Sakaryaspor'da!`), el('p', {}, tür == 'kira' ? `Sezon sonuna kadar kiralık. Kira bedeli ${para(x)}, bütçenden düştü.` : `Bonservis ${para(x)}, bütçenden düştü.`), el('small', {}, `${o.no} numarayı giyecek. Kalan bütçen ${para(d.kasa)}.`), K.düğ('ana', 'kadro', 'Kadroya git', () => { kapa(); K.git('kadro'); }), K.düğ('iki', 'transfer', 'Transfere devam', kapa)); örtü.firstChild.classList.add('orta'); };
    if (kapalıMı(d, p)) return sayfa(baş, el('p', { c: 'not kötü', h: ik('uyari') + `<span>${p.t} seninle bu hafta görüşmek istemiyor. Bir maç sonra yeniden dene.</span>` }));
    if (p.karşı && (p.tür || 'bon') == tür) return masa(p.sonSöz ? 'Son sözümüz bu.' : 'Teklifimiz hâlâ geçerli.');
    function masa(söz) { const yok = d.kasa < p.karşı; sayfa(baş, el('div', { c: 'cevap' }, el('small', {}, `${p.t} karşı teklif yaptı`), el('b', {}, para(p.karşı)), el('p', {}, söz)), K.düğ('ana', 'oyna', yok ? 'Bütçen yetmiyor' : `Kabul et: ${para(p.karşı)}`, () => bitir(p.karşı), { disabled: yok, style: yok ? 'opacity:.55' : '' }), p.sonSöz ? null : K.düğ('iki', 'para', 'Yeni teklif ver', () => teklifS(p.sonTek || v * .85)), K.düğ('iki teh', 'carpi', 'Masadan kalk', () => { kapat(d, p); K.kaydet(); kapa(); K.çiz(1); })); }
    function teklifS(ilk) {
      let x = 0; const ver = K.düğ('ana', 'para', 'Teklif ver', () => { p.tür = tür; p.sonTek = x; const s = teklifVer(d, p, tür, x); if (s.son == 'kabul') return bitir(s.x); K.kaydet(); K.çiz(1); if (s.son == 'ret') sayfa(baş, el('div', { c: 'cevap ret' }, el('small', {}, `Teklifin: ${para(x)}`), el('b', {}, 'Reddedildi'), el('p', {}, s.söz)), el('small', {}, 'Bir maç sonra yeniden deneyebilirsin.'), K.düğ('iki', 'geri', 'Havuza dön', kapa)); else masa(s.söz); }), kal = el('small', { c: 'kal' });
      sayfa(baş, p.karşı ? null : K.seg('Transfer türü', [['bon', 'Bonservis'], ['kira', 'Kiralık']], tür, t => havuzSayfa(p, t)), tür == 'kira' && !p.kir ? el('p', { c: 'not kötü', h: ik('uyari') + `<span>${p.t} bu oyuncuyu kiralık vermiyor.</span>` }) : [el('div', { c: 'hava ' + hs }, hava), paraSeç(yuv(v * .35), yuv(v * 1.4), ilk, y => { x = y; const yok = y > d.kasa; kal.textContent = yok ? 'Bütçen bu teklife yetmiyor.' : `Anlaşırsan bütçende ${para(d.kasa - y)} kalır.`; kal.classList.toggle('kötü', yok); ver.disabled = yok; ver.style.opacity = yok ? .55 : ''; }), kal, ver, el('small', {}, tür == 'kira' ? 'Kiralık oyuncu sezon sonunda kulübüne döner.' : 'Çok düşük teklif direkt reddedilir. Ortada kalan teklife karşı teklif gelir.')]);
    }
    teklifS(v * .9);
  }
  /* bize gelen teklifler */
  const gelenK = d => { const L = d.gelen.filter(g => d.kadro.some(o => o.id == g.id)); return L.length ? K.kutuS(K.bş('etiket', 'Gelen teklifler'), L.map(g => { const o = d.kadro.find(q => q.id == g.id), yok = satılır(d, o); return el('div', { c: 'teklif' }, el('p', {}, el('b', {}, g.t), ` ${o.ad} için `, el('b', {}, para(g.x)), ' veriyor.'), el('small', {}, `Güç ${o.g}, değeri ${para(değer(o))}. ${g.tur ? 'Son sözleri bu.' : `${Math.max(1, g.h - (d.gün || 0))} hafta geçerli.`}`), yok ? el('small', {}, yok + '.') : null, el('div', { c: 'sıra' }, K.düğ('iki', 'para', 'Sat', () => { if (yok) return; sat(d, g); K.kaydet(); K.çiz(1); }, { disabled: !!yok, style: yok ? 'opacity:.5' : '' }), g.tur ? null : K.düğ('iki', 'artis', 'Pazarlık', () => isteSayfa(g, o)), K.düğ('iki teh', 'carpi', 'Reddet', () => { d.gelen = d.gelen.filter(q => q != g); K.kaydet(); K.çiz(1); }))); })) : null; };
  function isteSayfa(g, o) { const d = K.d(); let x = 0; const kn = kimlik(o, `${MEVKİ[o.m]}, değeri ${para(değer(o))}`); sayfa(kn, el('p', {}, `${g.t} ${para(g.x)} veriyor. Sen ne istersin?`), paraSeç(g.x, yuv(g.x * 1.7), g.x * 1.12, y => (x = y)), K.düğ('ana', 'para', 'Bu parayı iste', () => { const s = fazlaİste(d, g, x); K.kaydet(); K.çiz(1); if (s == 'ret') sayfa(kn, el('div', { c: 'cevap ret' }, el('b', {}, 'Vazgeçtiler'), el('p', {}, `${g.t} bu parayı duyunca masadan kalktı.`)), K.düğ('iki', 'geri', 'Tamam', kapa)); else { g.tur = 1; K.kaydet(); K.çiz(1); sayfa(kn, el('div', { c: 'cevap' }, el('small', {}, s == 'kabul' ? 'İstediğin parayı kabul ettiler' : 'Biraz yükselttiler'), el('b', {}, para(g.x))), K.düğ('ana', 'para', `Sat: ${para(g.x)}`, () => { sat(d, g); K.kaydet(); kapa(); K.çiz(1); }), K.düğ('iki', 'geri', 'Biraz düşüneyim', kapa)); } })); }
  /* kendi oyuncumuz: değer ve satış listesi */
  const satışDüğ = (o, sonra) => { const d = K.d(), yok = satılır(d, o); return yok && !o.satış ? el('small', {}, yok + '.') : K.düğ('iki', 'etiket', o.satış ? 'Satıştan çıkar' : 'Satışa koy', () => { if (o.satış) delete o.satış; else o.satış = 1; K.kaydet(); K.çiz(1); sonra?.(); }); };
  const bizimBilgi = o => bilgi([[o.pot, 'Potansiyel'], [o.kira ? 'Kiralık' : para(değer(o)), o.kira ? o.kira : 'Değeri'], ['%' + Math.round(o.mrl ?? 70), 'Moral'], [`${(o.sez || 0) > .05 ? '+' + o.sez.toFixed(1).replace('.', ',') : '0'} / ${SEZON_EN}`, 'Gelişim']]);
  function bizimSayfa(o) { sayfa(kimlik(o, `${MEVKİ[o.m]}, ${o.yaş} yaşında, ${o.no} numara`), bizimBilgi(o), el('small', {}, `${potYazı(o.g, o.pot)}. Oynadıkça gelişir, gençler daha hızlı.`), satışDüğ(o, () => bizimSayfa(o))); }

  /* ---------- Bütçe ---------- */
  function bütçeS() {
    const d = K.d(), ö = ÖLÇÜ(d), kd = d.kadro.reduce((a, o) => a + (o.kira ? 0 : değer(o)), 0);
    K.koy(el('section', { c: 'k kasa' }, el('small', {}, 'Transfer bütçesi'), el('b', {}, para(d.kasa)), K.düğ('ana', 'transfer', 'Oyuncuya teklif götür', () => { bölüm = 'havuz'; K.git('transfer'); })), el('div', { c: 'künye' }, [[para(d.gelir || 0), 'Bu sezon gelir'], [para(d.gider || 0), 'Bu sezon gider'], [para(kd), 'Kadro değeri']].map(([a, b]) => el('div', {}, el('b', {}, a), el('small', {}, b)))), gelenK(d),
      K.kutuS(K.bş('gecmis', 'Son hareketler'), d.işlem.length ? el('div', { c: 'liste' }, d.işlem.slice(0, 14).map(i => el('div', {}, el('span', { c: 'ad' }, i.ad, i.h ? el('small', {}, `${i.h}. hafta`) : null), el('span', { c: 'sağ ' + (i.m > 0 ? 'artı' : 'eksi') }, (i.m > 0 ? '+' : '−') + para(Math.abs(i.m)))))) : el('p', {}, 'Henüz para girip çıkmadı. İlk maçtan sonra burada görünür.')),
      K.kutuS(K.bş('para', 'Para nereden gelir'), el('div', { c: 'liste' }, [['Kendi sahanda maç', `yaklaşık ${para(yuv(.87e6 * ö))}`], ['Galibiyet', para(yuv(.4e6 * ö))], ['Sponsor, dört haftada bir', para(yuv(1.2e6 * ö))], ['Kupada tur atlamak', '1M ₺ ve üstü'], ...(d.lig[0] == '2' ? [['1. Lig\'e çıkmak', '48M ₺']] : d.lig == '1' ? [['Süper Lig\'e çıkmak', '170M ₺']] : []), ['Oyuncu satmak', 'pazarlığına bağlı']].map(([a, b]) => el('div', {}, el('span', { c: 'ad' }, a), el('small', {}, b))))));
  }

  /* ---------- Takımdan haberler ---------- */
  const olayK = () => { const d = K.d(), q = d.olay; if (!q) return null; const k = K.kutuS(K.bş(q.ik || 'kalp', q.b), el('p', {}, q.m), q.seç ? el('div', { c: 'şık' }, q.seç.map((s, n) => el('button', { disabled: s.yok, onclick: () => { olayBitir(d, n); K.kaydet(); K.kr.querySelector('nav i.yeni')?.classList.remove('yeni'); k.replaceWith(olayK()); } }, s.ad + (s.yok ? ', bütçen yetmiyor' : '')))) : [q.söz ? el('p', { c: 'söz' }, q.söz) : null, q.son?.length ? çip(q.son) : null]); k.classList.add('haber'); return k; };

  /* ---------- Röportaj ----------  L: sorular, sonra: bitince ne açılsın */
  function röportajS(L, sonra) {
    if (!L.length) return sonra(); let i = 0; const soru = () => { const d = K.d(), q = L[i], geç = i == 0 ? K.düğ('iki', 'carpi', 'Röportaj verme', sonra) : null, alt = el('div', { c: 'şık' }, q.c.map(([y], n) => el('button', { onclick: () => { const s = cevapla(d, q, n); K.kaydet(); geç?.remove(); alt.replaceWith(el('div', { c: 'manşet' }, el('small', {}, 'Ertesi günkü manşet'), el('b', {}, s.g), s.son.length ? çip(s.son) : null), K.düğ('ana', 'ileri', i + 1 < L.length ? 'Sıradaki soru' : 'Maç sonucuna geç', () => { i++; i < L.length ? soru() : sonra(); })); } }, y)));
      const k = K.kutu(K.bş('mikrofon', 'Maç sonu röportajı', L.length > 1 ? el('small', {}, `${i + 1} / ${L.length}`) : null), el('div', { c: 'muhabir' }, el('i', { h: ik('mikrofon') }), el('p', {}, el('small', {}, 'Muhabir'), q.m)), alt); k.classList.add('röp'); K.koy(k, geç); };
    K.başlık('Röportaj'); soru();
  }
  return { transferS, bütçeS, olayK, röportajS, satışDüğ, bizimBilgi, kapa, bölüm: v => (bölüm = v), bölümü: () => bölüm };
}
