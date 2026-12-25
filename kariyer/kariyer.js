/* Sakaryaspor Kariyer: menüler, kadro, puan durumu, play-off, kayıt. Maçın kendisi macekran.js içinde. */
import { BİZ, LİG, MEVKİ, DİZİLİŞ, düşenSayı, zar, zarla, uyum, hazır, onBir, kadroKur, kadroGüç, hızlıMaç, yeniKariyer, kayıtYenile, durum, güçOku, sıradaki, haftaBitir, maçSonrası, onarOnBir, golDağıt, turlar, poBitir, sezonSonuç, sezonKapat, KUPA, kupaBitir, büyükMaç, geliştir, moral, formda, SEZON_EN } from './lig.js';
import { para, haftaPara, havuzTaze, sezonPara, işlem, ÖLÇÜ } from './pazar.js';
import { olayÇek, röportaj, sözBak } from './olay.js';
import { ekranKur, yüz } from './ekranlar.js';
import { el, oyunAdı } from './el.js';
import { ik } from './ikon.js';
import { besteKutusu, katAç, DÜZEY } from './ses.js';

/* besteler: kullanıcının gönderdiği tribün kayıtları, [ses/ içindeki dosya numarası, adı]. 14 numara (küfürlü) kullanıcının isteğiyle kaldırıldı; deprem bestesinin ilk 23 saniyesi var */
const BESTE = [[1, 'Bizim için ölümüne saldır Sakarya'], [2, 'Her maçında bu taraftarınla'], [3, 'Tek sevdamız var onun adı Sakarya'], [4, 'Aklımızda bir tek sen'], [5, 'Deprem bestesi'], [6, 'Ne Cimbom Fener'], [7, 'Büyüksün kupalar yakışır sana'], [8, 'Dayanamaz bu yürek'], [9, 'Haram mı bize mutluluklar?'], [10, 'Şampiyon olsun Sakaryamız'], [11, 'Koskoca bir şehir seninle yaşıyor'], [12, 'Her zaman her yerde en büyük sen değil misin?'], [13, 'Uğruna çekildi bunca acı'], [15, 'Sevdik seni vazgeçmedik'], [16, 'Burası Adapazar!'],
  [18, 'Hayatımın en son noktası'], [19, 'Burası Sakarya'], [20, 'Tatangalar oley'], [21, 'Senin sevginle geldik'], [22, 'Bu kentte olsa da büyük depremler'], [23, 'Haydi bastır şanlı Sakarya'], [24, 'Haydi bastır şanlı Sakarya (kısa)'], [25, 'Hep pres tam pres 90 dakika']];
/* "Haram mı bize mutluluklar" yalnız maçta geriye düşünce çalar: geriye düşülünce hemen, sonra her üç bestede bir. Öteki zamanlarda listede yoktur */
const HARAM = 8; let sıra = [], sesEl = null, ara = 0;
const sonraki = (a, geride = false) => { if (geride && ara <= 0) { a.no = HARAM; ara = 2; } else { ara--; if (!sıra.length) sıra = BESTE.map((_, i) => i).filter(i => i != HARAM).sort(() => Math.random() - .5); a.no = sıra.pop(); } a.koy(BESTE[a.no][0], sıra.length ? BESTE[sıra.at(-1)][0] : 0); };
/* maçta beste, davul ve ıslık arkada kalır: kullanıcının isteğiyle %10 */
const düzey = () => d?.sesD || DÜZEY, SESL = [[0, 'Kapalı'], [.05, '%5'], [.1, '%10'], [.25, '%25'], [.5, '%50']];

/* 3D parça menü açıldıktan sonra arkadan yüklenir */
const çıkış = () => (window.KORU ? KORU.çık() : location.reload());
let ekranP = null; const ekranYükle = () => (ekranP ??= import('./macekran.js').catch(e => { ekranP = null; throw e; }));

const ANAHTAR = 'sakaryaspor-kariyer', oku = () => { try { const d = JSON.parse(localStorage.getItem(ANAHTAR)); return d && d.kadro?.length ? kayıtYenile(d) : null; } catch { return null; } };
let d = oku(), sekme = 'maç', kayıtYok = false; if (d) havuzTaze(d); /* deneme: kayıt yokken öğretici için kurulan geçici kariyer, hiç kaydedilmez */
let geçici = false; const kaydet = () => { if (geçici) return; try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch { kayıtYok = true; } };
const büyük = s => s.toLocaleUpperCase('tr'), T = ad => d.takım[ad], sezonAdı = y => `${y}-${String(y + 1).slice(2)}`;

/* ---------- Formalar: logo yok, yalnız renk ve desen ---------- */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), uzak = (a, b) => { const A = rgb(a), B = rgb(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }, parlak = h => { const [r, g, b] = rgb(h); return .3 * r + .59 * g + .11 * b; };
let fNo = 0;
function forma(r1, r2, desen, no = '') {
  const i = 'f' + ++fNo, P = 'M22 8 34 3q6 7 12 0L58 8 75 21 66 34 58 29V74H22V29L14 34 5 21Z';
  const D = [`<rect y="0" width="80" height="0"/>`, [22, 40, 58].map(x => `<rect x="${x - 4.5}" width="9" height="80"/>`).join(''), '<rect x="40" width="40" height="80"/>', [22, 40, 58].map(y => `<rect y="${y - 4}" width="80" height="8"/>`).join(''), '<rect y="30" width="80" height="13"/>', '<path d="M12 18 24 6 72 64 60 76Z"/>'][desen];
  const zemin = desen == 0 || desen == 4 || desen == 3 ? r1 : r1, koyu = parlak(zemin) < 140;
  return `<svg viewBox="0 0 80 78" aria-hidden="true"><clipPath id="${i}"><path d="${P}"/></clipPath><g clip-path="url(#${i})"><rect width="80" height="80" fill="${r1}"/><g fill="${r2}">${D}</g>${desen == 0 ? `<g fill="${r2}"><path d="M5 21 14 34l3-2L8 18Z"/><path d="M75 21 66 34l-3-2L72 18Z"/></g>` : ''}</g><path d="${P}" fill="none" stroke="#ffffff70" stroke-width="1.6" stroke-linejoin="round"/>${no !== '' ? `<text x="40" y="54" text-anchor="middle" font-size="27" font-weight="800" fill="${koyu ? '#fff' : '#0b1f12'}" stroke="${koyu ? '#04150c' : '#fff'}" stroke-width="4.5" paint-order="stroke" stroke-linejoin="round">${no}</text>` : ''}</svg>`;
}
const takımForma = (ad, no) => { const t = T(ad); return forma(t.r1, t.r2, t.desen, no); }, maçForma = ad => { if (ad == BİZ) return takımForma(ad); const f = rakipForma(T(ad)); return forma(f.r1, f.r2, f.desen); };
/* yeşil siyaha benzeyen rakip deplasman formasını giyer */
function rakipForma(t) {
  const yeşil = h => { const [r, g, b] = rgb(h); return g > r * 1.25 && g > b * 1.1; }, kötü = h => yeşil(h) || parlak(h) < 62; let { r1, r2, desen } = t;
  if (kötü(r1)) { if (!kötü(r2)) { [r1, r2] = [r2, r1]; } else { r2 = r1; r1 = '#ffffff'; } desen = 0; } else if (desen && desen != 5 && kötü(r2) && parlak(r1) < 110) { r2 = '#ffffff'; }
  const sarı = uzak(r1, '#f2d020') < 110; return { r1, r2, desen, şort: desen ? (parlak(r2) < 60 ? r2 : r1) : r2, çorap: r1, kaleci: sarı ? '#38a7e8' : '#e8d21f', sarı };
}

/* ---------- Parçalar ---------- */
const kr = el('div', { id: 'kr' }), üst = el('header'), ana = el('main'), alt = el('nav', { 'aria-label': 'Kariyer bölümleri' }); kr.append(üst, ana, alt); document.body.append(kr);
const seg = (ad, L, şimdi, seç) => el('div', { c: 'seg', role: 'group', 'aria-label': ad }, L.map(([v, y]) => el('button', { 'aria-pressed': String(v == şimdi), onclick: () => seç(v) }, y)));
const kutu = (...ç) => el('section', { c: 'k' }, ç), kutuS = (...ç) => el('section', { c: 'k sade' }, ç), başlık = (h, s) => el('div', {}, el('h2', {}, h), s ? el('small', {}, s) : null);
const karşı = (ev, dep, orta, büyükMü) => el('div', { c: 'karşı' }, el('div', { h: maçForma(ev) + `<b>${ev}</b>` }), el('div', { c: büyükMü ? 'skor' : 'orta' }, orta), el('div', { h: maçForma(dep) + `<b>${dep}</b>` }));
const formÇ = f => el('span', { c: 'form', role: 'img', 'aria-label': 'Son maçlar: ' + f.map(x => ({ G: 'galibiyet', B: 'beraberlik', M: 'mağlubiyet' })[x]).join(', ') }, f.map(x => el('i', { c: x }, x)));
const enÇ = e => { const i = el('i'); i.style.width = e + '%'; if (e < 60) i.style.background = '#ffd84a'; return el('span', { c: 'en', role: 'img', 'aria-label': `Enerji yüzde ${e}` }, i); };
/* ikonlu düğme ve ikonlu bölüm başlığı */
const düğ = (c, ikon, yazı, iş, o = {}) => { const b = el('button', { c, ...(iş ? { onclick: iş } : {}), ...o, h: ik(ikon) + '<span></span>' }); b.lastChild.textContent = yazı; return b; }, bş = (ikon, h, sağ) => el('div', { c: 'bş' }, el('i', { h: ik(ikon) }), el('h2', {}, h), sağ || null);
const evet = (b, yazı, iş) => { let a = 0; b.onclick = () => { if (a) return iş(); a = 1; b.querySelector('span').textContent = yazı; setTimeout(() => { a = 0; çiz(); }, 4000); }; return b; };

/* ---------- Ekranlar ---------- */
const SEKME = [['maç', 'Maç', 'mac'], ['puan', 'Puan', 'puan'], ['fikstür', 'Fikstür', 'fikstur'], ['kadro', 'Kadro', 'kadro'], ['transfer', 'Transfer', 'transfer'], ['bütçe', 'Bütçe', 'cuzdan'], ['ayar', 'Ayarlar', 'ayar']];
function çiz(kaydır) {
  document.querySelector('.kon')?.remove(); if (!kaydır) E_.kapa(); const y = ana.scrollTop; kr.hidden = false; üst.replaceChildren(); alt.replaceChildren();
  if (!d) { başla(); return; }
  if (d.aşama == 'bitti' && sekme == 'maç') { sezonSonu(); } else ({ maç: maçS, puan: puanS, fikstür: fiksS, kadro: kadroS, transfer: E_.transferS, bütçe: E_.bütçeS, ayar: ayarS })[sekme]();
  üst.append(el('h1', {}, sekme == 'maç' ? BİZ : { puan: 'Puan durumu', fikstür: 'Fikstür', kadro: 'Kadro', transfer: 'Transfer', bütçe: 'Bütçe', ayar: 'Ayarlar' }[sekme]), el('div', { c: 'sğ' }, el('span', { c: 'etk', h: ik('kupa') + `<span>${LİG[d.lig].kısa}<em>, ${sezonAdı(d.yıl)}</em></span>` }), el('button', { id: 'ogrB', 'aria-label': 'Öğretici', onclick: () => rehberAç(), h: ik('okul') })));
  alt.append(...SEKME.map(([v, ad, i]) => el('button', { 'aria-current': String(v == sekme), onclick: () => { sekme = v; seçili = null; çiz(); } }, el('i', { h: ik(i), c: v == 'transfer' && d.gelen.length || v == 'maç' && d.olay?.seç ? 'yeni' : '' }), el('span', {}, ad)))); ana.scrollTop = kaydır ? y : 0;
}
const koy = (...ç) => ana.replaceChildren(el('div', { c: 'or' }, ç));
const E_ = ekranKur({ d: () => d, çiz, koy, kutu, kutuS, bş, düğ, seg, kaydet, kr, forma, git: s => { sekme = s; seçili = null; çiz(); }, başlık: h => { kr.hidden = false; üst.replaceChildren(el('h1', {}, h)); alt.replaceChildren(); } });

const ZOR = [['kolay', 'Kolay', 'Rakip yavaş, topa geç geliyor. Kalecisi daha çok açık veriyor.', 'seviye1'], ['normal', 'Normal', 'Rakip senin temponda. Dengeli maçlar.', 'seviye2'], ['zor', 'Zor', 'Rakip senden hızlı, topu çabuk kapıyor. Kalecisi de iyi.', 'seviye3']], SÜR = [[1, '2 dk'], [2, '4 dk'], [3, '6 dk']];
/* Zorluk yalnız burada, yeni kariyer kurulurken seçilir; kayda yazılır ve kariyer bitene kadar değişmez */
let yeni = { zorluk: 'normal', devre: 2 };
function başla() {
  üst.append(el('h1', {}, 'Yeni kariyer'), el('div', { c: 'sğ' }, geriB(), el('button', { id: 'ogrB', 'aria-label': 'Öğretici', onclick: () => rehberAç(), h: ik('okul') }))); const f = el('div', { h: forma('#0c8a45', '#121715', 1, '') });
  koy(el('section', { c: 'k karşıla' }, f, el('div', {}, el('h1', {}, 'Sakaryaspor\'u 1. Lig\'e çıkar'), el('p', {}, 'Futbol Ustası\'na hoş geldin. Maçları oyna, kadronu kur, transfer yap. Grubu birinci bitiren direkt çıkar, 2 ile 5 arası play-off oynar.'))),
    el('section', { c: 'k sade iç' }, bş('tus', 'Oyun zorluğunu seç'), el('div', { c: 'zorluk', role: 'radiogroup', 'aria-label': 'Oyun zorluğu' }, ZOR.map(([v, ad, söz, i]) => el('button', { role: 'radio', 'aria-checked': String(v == yeni.zorluk), onclick: () => { yeni.zorluk = v; çiz(1); } }, el('i', { h: ik(i) }), el('span', {}, el('b', {}, ad), el('small', {}, söz)), el('em')))), el('p', { c: 'kilitli', h: ik('kilit') + '<span>Kariyer başlayınca kilitlenir, sonradan değiştirilemez.</span>' })),
    el('section', { c: 'k sade iç' }, bş('sure', 'Maç süresi', el('small', {}, 'İki yarı toplam')), seg('Maç süresi', SÜR, yeni.devre, v => { yeni.devre = v; çiz(1); })),
    düğ('ana', 'oyna', `Kariyere başla: ${ZOR.find(z => z[0] == yeni.zorluk)[1]}`, () => { kur(); kaydet(); sekme = 'maç'; çiz(); }));
}
const kur = () => { yarımSil(); d = yeniKariyer(); Object.assign(d, yeni, { ses: true }); havuzTaze(d); };
const geriB = () => düğ('iki dar', 'ev', 'İlk ekran', çıkış);

/* ---------- Öğretici ----------  rehber ve tur ../ogretici.js içinde */
const öğretici = () => import('../ogretici.js'), geçiciKur = () => { if (!d) { geçici = true; kur(); } }, geçiciBitir = () => { if (geçici) { geçici = false; d = null; } sekme = 'maç'; seçili = null; çiz(); };
async function rehberAç(a = 0) { const O = await öğretici(); O.rehber([O.BÖL.kar(menüTuru), O.BÖL.maç(alıştırma)], a, d ? sekme : null); }
async function menüTuru() {
  const O = await öğretici(); geçiciKur(); O.işaretle('kar'); E_.bölüm('havuz'); const git = k => { if (sekme != k || E_.bölümü() != 'havuz') { sekme = k; seçili = null; E_.bölüm('havuz'); çiz(); } }; sekme = 'maç'; çiz();
  O.tur([...O.KAR.filter(m => m.s).map(m => ({ ...m, önce: () => git(m.k) })), { h: 'Sıra maçta', y: 'Menüler bu kadar. İstersen şimdi bir alıştırma maçında tuşları dene. Bu anlatılanlar yukarıdaki şapkalı düğmede hep duruyor.', s: () => document.getElementById('ogrB'), önce: () => git('maç') }],
    { son: 'Tamam', bitti: oldu => { geçiciBitir(); if (oldu && !O.gördü('maç')) O.sor({ i: 'mac', h: 'Tuşları deneyelim mi?', y: 'Alıştırma maçında skor ve süre yok, her tuşu bir kez deniyorsun.', evet: 'Alıştırma maçı yap', hayır: 'Sonra', iş: alıştırma }); } });
}
/* dokunuşun içinde çağrılmalı: maç sesi yalnız dokunuşla açılır */
function alıştırma() { öğretici().then(O => O.işaretle('maç')); const yok = !d; geçiciKur(); oyna({ ev: BİZ, dep: d.liste.find(t => t != BİZ), ad: 'Alıştırma', öğret: yok ? 'Kariyere başla' : 'Kariyere dön' }); }
const ilkMi = () => { try { return !d.geçmiş.length && !d.hafta && !(JSON.parse(localStorage.getItem('sakaryaspor-ogretici')) || {}).kart; } catch { return false; } };
const öğretK = () => { if (!ilkMi()) return null; const kapa = () => öğretici().then(O => { O.işaretle('kart'); çiz(1); }); return kutuS(bş('okul', 'İlk kez mi oynuyorsun?', el('button', { c: 'kck', 'aria-label': 'Kapat', onclick: kapa, h: ik('carpi') })), el('p', {}, 'Önce menüleri gezdirelim ya da tuşları bir alıştırma maçında dene.'), el('div', { c: 'iki2', style: 'margin-top:10px' }, düğ('iki', 'goz', 'Menüleri göster', menüTuru), düğ('iki', 'mac', 'Alıştırma maçı', alıştırma))); };
function maçS() {
  const s = sıradaki(d), L = durum(d), yer = L.findIndex(x => x.t == BİZ) + 1, B = L[yer - 1];
  const özet = el('div', { c: 'künye dört' }, [[B.o ? yer + '.' : '-', 'Sıra'], [B.p, 'Puan'], [`${B.a}-${B.y}`, 'Gol'], ['%' + moral(d), 'Moral']].map(([a, b]) => el('div', {}, el('b', {}, '' + a), el('small', {}, b))));
  let k;
  if (s.bay) k = kutu(başlık('Bu hafta maçın yok', `${d.hafta + 1}. hafta. Grupta 17 takım olduğu için her hafta biri dinlenir.`), düğ('ana', 'hizli', 'Haftayı geç', () => { for (const o of d.kadro) o.en = Math.min(100, o.en + 25); const h = d.hafta; haftaBitir(d, null); const hb = haftaPara(d, null); olayÇek(d); kaydet(); haftaS(h, null, hb); }));
  else {
    const Y = yarımOku(s), rk = s.ev == BİZ ? s.dep : s.ev, bm = büyükMaç(d, s), ry = L.findIndex(x => x.t == rk) + 1, yr = s.tarafsız ? 'Tarafsız saha' : s.ev == BİZ ? 'Evimizde' : 'Deplasmanda';
    k = kutu(bş(s.kupa ? 'kupa' : 'fikstur', s.ad, el('span', { c: 'yer', h: ik(s.ev == BİZ && !s.tarafsız ? 'stadyum' : 'yolda') + `<span>${yr}</span>` })), bm ? el('div', { c: 'büyük' }, el('i', { h: ik('alev') }), el('div', {}, el('b', {}, bm.ad), el('small', {}, bm.söz))) : null, karşı(s.ev, s.dep, 'VS'), s.ilk ? el('small', { style: 'text-align:center' }, `İlk maç: ${s.dep} ${s.ilk[1]} - ${s.ilk[0]} ${s.ev}`) : null,
      el('small', { style: 'text-align:center' }, `${ry && B.o ? `${rk} ligde ${ry}. sırada. ` : s.kupa ? `Tek maç, kazanan tur atlar. ${T(rk).güç > s.güçR + 1 ? `${rk} kupaya yedek ağırlıklı çıkıyor. ` : ''}` : ''}Rakibin gücü ${Math.round(s.güçR ?? güçOku(d, rk))}, seninki ${Math.round(güçOku(d, BİZ))}.`), ...(Y ? [el('div', { c: 'büyük' }, el('i', { h: ik('gecmis') }), el('div', {}, el('b', {}, Y.b ? `Maç bitti: ${yarımS(s, Y.b.skor)}` : `Yarıda kaldı: ${yarımS(s, Y.m.skor)}, ${yarımD(Y.m)}`), el('small', {}, 'Sayfa kapanmış, skor ve dakika duruyor.'))), ...(Y.b ? [düğ('ana', 'oyna', 'Sonuca geç', () => yarımBitir(s, Y))] : [düğ('ana', 'mac', 'Maça dön', () => oyna(s, Y)), düğ('iki', 'hizli', 'Kalanını hızlı geç', () => yarımBitir(s, Y))])] : [düğ('ana', 'mac', 'Maça çık', () => oyna(s)), düğ('iki', 'hizli', 'Hızlı geç', () => hızlıGeç(s))]));
  }
  k.style.cssText = 'display:grid;gap:14px'; const yorgun = d.onbir.filter(i => d.kadro[i].en < 60).length, ceza = d.kadro.filter(o => o.ceza).length;
  koy(d.haber?.length ? kutuS(bş('gazete', 'Yeni sezon'), d.haber.map(x => el('p', {}, x)), düğ('iki', 'oyna', 'Tamam', () => { d.haber = []; kaydet(); çiz(); }, { style: 'margin-top:10px' })) : null, öğretK(), E_.olayK(), k, özet, B.f.length ? kutuS(bş('form', 'Son maçlar', formÇ(B.f.slice(-5)))) : null, d.aşama == 'po' ? poK() : null,
    yorgun || ceza || d.puan >= 6 ? kutuS(bş('kalp', 'Kadro durumu'), yorgun ? el('p', {}, `İlk on birde ${yorgun} yorgun oyuncu var.`) : null, ceza ? el('p', {}, `Cezalı: ${d.kadro.filter(o => o.ceza).map(o => o.kısa).join(', ')}`) : null, d.puan >= 6 ? el('p', {}, `${d.puan} antrenman puanın birikti.`) : null, düğ('iki', 'kadro', 'Kadroya git', () => { sekme = 'kadro'; çiz(); }, { style: 'margin-top:12px' })) : null, kayıtYok ? el('small', {}, 'Bu tarayıcı kayıt tutmaya izin vermiyor. Sayfayı kapatırsan kariyerin silinir.') : null);
}
function puanTablo(L) {
  const k = LİG[d.lig], n = L.length, dş = düşenSayı(d.lig, n);
  return [el('table', {}, el('thead', {}, el('tr', {}, ['', 'Takım', 'O', 'G', 'B', 'M', 'Av', 'P'].map(x => el('th', { scope: 'col' }, x)))), el('tbody', {}, L.map((x, i) => { const y = i + 1, av = x.a - x.y; return el('tr', { c: (y <= k.direkt ? 'çık' : k.po && y >= k.po[0] && y <= k.po[1] ? 'po' : y > n - dş ? 'düş' : '') + (x.t == BİZ ? ' biz' : '') }, el('td', {}, el('i', {}, '' + y)), el('td', {}, x.t), [x.o, x.g, x.b, x.m, av > 0 ? '+' + av : av].map(v => el('td', {}, '' + v)), el('td', {}, el('b', {}, '' + x.p))); }))),
    el('div', { c: 'anah' }, [k.direkt && ['#2bd673', `${k.üstAd}'e çıkar`], k.po && ['#ffd84a', 'Play-off'], ['#ff6b5e', 'Düşer']].filter(Boolean).map(([r, y]) => el('span', {}, el('i', { style: 'background:' + r }), y)))];
}
function poK() {
  const p = d.po, t = turlar(d), sat = (a, b, s) => el('div', {}, el('span', { c: 'ad' }, a), el('span', { c: 'sağ' }, s), el('span', { c: 'ad', style: 'text-align:right' }, b));
  const g = p.geçmiş.map(m => ({ tur: m.tur, n: sat(m.üst, m.alt, `${m.a} - ${m.b}${m.pen ? ' (p)' : ''}`) })), ş = d.aşama == 'po' ? p.eş.filter(e => !p.geçmiş.some(m => m.tur == p.tur && e.includes(m.üst) && e.includes(m.alt))).map(([a, b]) => ({ tur: p.tur, n: sat(a, b, p.ilk && [a, b].includes(BİZ) ? `${p.ilk[1]} - ${p.ilk[0]}` : 'oynanacak') })) : [];
  return kutuS(bş('kupa', 'Play-off'), t.map((x, i) => { const L = [...g, ...ş].filter(m => m.tur == i); return L.length ? el('div', { style: 'margin-top:10px' }, el('small', {}, x.ad + (x.çift ? ', iki maç' : ', tek maç')), el('div', { c: 'liste' }, L.map(m => m.n))) : null; }), g.length ? el('small', {}, 'Skorlar iki maçın toplamı. (p) penaltılarla.') : null);
}
function puanS() { const L = d.aşama == 'lig' ? durum(d) : durum(d); const k = kutuS(puanTablo(L)); k.style.cssText = 'padding:10px 8px;display:grid;gap:12px'; koy(d.po ? poK() : null, k); }
function fiksS() {
  const L = d.haftalar.map((h, i) => { const j = h.findIndex(m => m.includes(BİZ)); if (j < 0) return el('div', {}, el('span', { c: 'no' }, '' + (i + 1)), el('span', { c: 'ad' }, el('small', {}, 'Dinlenme haftası'))); const [e, dp] = h[j], s = d.sonuç[i]?.[j], rk = e == BİZ ? dp : e, bz = s && (e == BİZ ? s : [s[1], s[0]]); const f = el('span', { h: takımForma(rk) }); f.style.cssText = 'width:30px;flex:none;line-height:0';
    const r = el('div', { c: i == d.hafta && d.aşama == 'lig' ? 'seçili' : '' }, el('span', { c: 'no' }, '' + (i + 1)), f, el('span', { c: 'ad' }, rk), el('small', {}, e == BİZ ? 'İç' : 'Dış'), el('span', { c: 'sağ', style: 'min-width:44px;text-align:right' }, bz ? `${bz[0]} - ${bz[1]}` : '')); if (bz) r.lastChild.style.color = bz[0] > bz[1] ? '#5df0a0' : bz[0] < bz[1] ? '#ff9a90' : '#fff'; return r; });
  koy(kupaK(), kutuS(el('small', {}, 'Skorlarda önce Sakaryaspor yazar. Takımlar gerçek, hafta sırası oyunun kendi çekimi.'), el('div', { c: 'liste' }, L))); requestAnimationFrame(() => { const e = ana.querySelector('.seçili'); if (e) ana.scrollTop = e.offsetTop - ana.clientHeight / 2; });
}

/* kupada geçilen turlar ve sıradaki eşleşme */
function kupaK() {
  const k = d.kupa; if (!k) return null; const L = k.geçmiş.map(g => el('div', {}, el('span', { c: 'ad' }, g.rakip, el('small', {}, KUPA[g.tur][0])), el('span', { c: 'sağ', style: `color:${g.geç ? '#5df0a0' : '#ff9a90'}` }, `${g.a} - ${g.b}${g.pen ? ' (p)' : ''}`)));
  if (!k.bitti) L.push(el('div', {}, el('span', { c: 'ad' }, k.rakip, el('small', {}, `${KUPA[k.tur][0]}, ${k.hafta + 1}. haftadan önce`)), el('small', {}, k.tur == KUPA.length - 1 ? 'Tarafsız' : k.ev ? 'İç' : 'Dış'))); return kutuS(bş('kupa', 'Türkiye Kupası', k.bitti ? el('small', {}, k.bitti == 'kazandı' ? 'Kupa bizim!' : 'Elendik') : null), el('div', { c: 'liste' }, L));
}

/* Kadro: önce bir oyuncuya, sonra yerine geçecek oyuncuya dokun */
let seçili = null; const bedel = o => (o.g < 60 ? 2 : o.g < 68 ? 3 : o.g < 75 ? 5 : 8);
function seç(i) { if (seçili == null) seçili = i; else if (seçili == i) seçili = null; else { const a = d.onbir.indexOf(seçili), b = d.onbir.indexOf(i); if (a < 0 && b < 0) seçili = i; else if (!hazır(d.kadro[a < 0 ? seçili : i]) && (a < 0 || b < 0)) seçili = i; else { if (a >= 0) d.onbir[a] = i; if (b >= 0) d.onbir[b] = seçili; seçili = null; kaydet(); } } çiz(1); }
function kadroS() {
  const D = DİZİLİŞ[d.diz], saha = el('div', { id: 'saha2' }, D.map(([m, x, z], n) => { const i = d.onbir[n], o = d.kadro[i], u = uyum(o, m), b = el('button', { c: seçili == i ? 'seçili' : '', 'aria-label': `${o.ad}, ${o.no} numara, ${MEVKİ[m]}, güç ${o.g}`, onclick: () => seç(i), h: `<em>${Math.round(o.g * u)}</em>` + forma('#0c8a45', '#121715', 1, o.no) + `<span>${u < 1 ? '▾ ' : ''}${o.kısa}</span>` }); b.style.left = 50 + z * 43 + '%'; b.style.top = 92 - x * 104 + '%'; if (o.en < 60) b.lastChild.style.color = '#ffd84a'; return b; }));
  const sat = i => { const o = d.kadro[i]; return el('button', { c: seçili == i ? 'seçili' : '', onclick: () => seç(i) }, el('span', { c: 'no' }, '' + o.no), el('span', { c: 'ad' }, o.ad, el('small', o.ceza ? { style: 'color:#ff9a90' } : {}, MEVKİ[o.m] + (o.ceza ? ', cezalı' : '') + (o.kira ? ', kiralık' : ''))), o.gol ? el('small', {}, `${o.gol} gol`) : null, yüz(o.mrl ?? 70), enÇ(o.en), el('span', { c: 'sağ', style: 'width:26px;text-align:right' }, '' + o.g)); };
  let kt = null; if (seçili != null) {
    const o = d.kadro[seçili], b = bedel(o), dolu = (o.sez || 0) > SEZON_EN - 1, yok = d.puan < b || o.g >= 97 || dolu;
    kt = kutu(el('div', {}, el('h2', {}, `${o.no} ${o.ad}`), el('small', {}, `${MEVKİ[o.m]}, ${o.yaş} yaşında, güç ${o.g}, enerji %${Math.round(o.en)}. ${o.gol} gol, ${o.asist} asist, ${o.sarı} sarı kart`)), E_.bizimBilgi(o), el('div', { c: 'iki2' }, düğ('iki', 'calis', dolu ? 'Bu sezonluk tamam' : d.puan < b ? `${b} puan gerek` : `Güç +1 (${b} puan)`, () => { d.puan -= b; o.gel = Math.max(0, o.gel || 0); geliştir(o, 1); kaydet(); çiz(1); }, { disabled: yok, style: yok ? 'opacity:.55' : '' }), E_.satışDüğ(o)), el('small', {}, 'Değiştirmek için yerine geçecek oyuncuya dokun.')); kt.classList.add('seçkart');
  }
  const yed = d.kadro.map((_, i) => i).filter(i => !d.onbir.includes(i));
  koy(el('div', { c: 'künye dört' }, [[Math.round(kadroGüç(d.kadro, d.onbir, d.diz)), 'Güç'], [d.puan, 'Antrenman'], ['%' + moral(d), 'Moral'], [Math.round(d.onbir.reduce((a, i) => a + d.kadro[i].en, 0) / 11) + '%', 'Enerji']].map(([a, b]) => el('div', {}, el('b', {}, '' + a), el('small', {}, b)))),
    seg('Diziliş', Object.keys(DİZİLİŞ).map(x => [x, x]), d.diz, v => { d.diz = v; d.onbir = onBir(d.kadro, v); seçili = null; kaydet(); çiz(1); }), saha,
    seg('Oyun anlayışı', [['savunma', 'Savunma'], ['dengeli', 'Dengeli'], ['hücum', 'Hücum']], d.oyun, v => { d.oyun = v; kaydet(); çiz(1); }), düğ('iki', 'yildiz', 'En iyi on biri kur', () => { d.onbir = onBir(d.kadro, d.diz); seçili = null; kaydet(); çiz(1); }), kutuS(bş('degis', 'Yedekler'), el('div', { c: 'liste' }, yed.map(sat))), el('small', {}, 'Antrenman puanı: galibiyet 3, beraberlik 1. Oyuncular maç oynadıkça da gelişir; maçı kendin oynarsan daha hızlı. Yüzler morali gösterir. Sarı yazı yorgun oyuncuyu, ▾ kendi yerinde oynamayanı gösterir.'), kt);
}
function ayarS() {
  /* başlık solda, seçim altında; zorluk yalnız bilgi olarak görünür */
  const sat = (i, h, alt, sağ, ...ç) => el('div', { c: 'ays' }, el('i', { h: ik(i) }), el('div', {}, el('b', {}, h), alt ? el('small', {}, alt) : null), sağ, ç.length ? el('div', { c: 'alt' }, ç) : null), z = ZOR.find(q => q[0] == d.zorluk) || ZOR[1], yaz = (k, v) => { d[k] = v; kaydet(); çiz(1); };
  koy(kutuS(bş('okul', 'Öğretici'), el('p', {}, 'Neresi ne işe yarar, hangi tuş ne yapar.'), el('div', { c: 'iki2', style: 'margin-top:10px' }, düğ('iki', 'goz', 'Menüleri göster', menüTuru), düğ('iki', 'mac', 'Alıştırma maçı', alıştırma)), düğ('iki', 'okul', 'Hepsini oku', () => rehberAç(), { style: 'margin-top:8px' })), kutuS(bş('mac', 'Maç'), sat(z[3], 'Zorluk', 'Kariyer boyunca sabit', el('span', { c: 'kil', h: ik('kilit') + `<span>${z[1]}</span>` })), sat('sure', 'Maç süresi', 'İki yarı toplam', null, seg('Maç süresi', SÜR, d.devre, v => yaz('devre', v))), sat('yan', 'Maç ekranı', 'Yan: televizyondaki gibi. Dik: kaleye doğru', null, seg('Maç ekranı', [[true, 'Yan'], [false, 'Dik']], d.yan !== false, v => yaz('yan', v))), sat(d.ses !== false ? 'ses' : 'sessiz', 'Tribün sesi', 'Beste, davul ve top rakipteyken ıslık', null, seg('Tribün sesi', SESL, d.ses !== false ? düzey() : 0, v => { if (v) d.sesD = v; yaz('ses', !!v); }))),
    kutuS(bş('alev', 'Tribün şovu'), el('p', {}, 'Önemli maçlarda seremoni ve koreografi olur. Beklemeden buradan da izleyebilirsin.'), düğ('iki', 'goz', 'Şimdi izle', () => oyna({ ev: BİZ, dep: d.liste.find(t => t != BİZ), ad: 'Prova', prova: 1 + (Math.random() * 1000 | 0) }), { style: 'margin-top:10px' })),
    kutuS(bş('tus', 'Klavye'), el('p', {}, 'Oklar koşturur, Shift depar, boşluk şut, J pas, K ara pas, U ve I havadan. Telefondaki tuşlar Öğretici içinde.')),
    d.geçmiş.length ? kutuS(bş('gecmis', 'Geçmiş sezonlar'), geçmişL()) : null, düğ('iki', 'ev', 'İlk ekrana dön', çıkış), evet(düğ('iki teh', 'sil', 'Kariyeri sil, baştan başla'), 'Emin misin? Silmek için bir daha dokun', () => { try { localStorage.removeItem(ANAHTAR); } catch {} if (!geçici) yarımSil(); d = null; çiz(); }), el('div', { c: 'altad' }, oyunAdı(), el('small', {}, 'Sakarya’dan gündem ve Creart Media’nın katkılarıyla')));
}
const geçmişL = () => el('div', { c: 'liste' }, d.geçmiş.map(g => el('div', {}, el('span', { c: 'ad' }, sezonAdı(g.yıl)), el('small', {}, `${g.lig}, ${g.yer}. sıra`), el('span', { c: 'sağ' }, { çıktı: 'Yükseldi', düştü: 'Düştü', şampiyon: 'Şampiyon', kaldı: 'Kaldı' }[g.son]))));

/* ---------- Maç ---------- */
const karma = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) | 0; return h; };
function maçAyarı(s) {
  const bizEv = s.ev == BİZ, rk = bizEv ? s.dep : s.ev, t = T(rk), h = karma(rk + d.yıl), diz = Object.keys(DİZİLİŞ)[Math.abs(h) % 4], RK = kadroKur((s.güçR ?? t.güç) - .6, zar(h)), RO = onBir(RK, diz), F = rakipForma(t);
  const biz = DİZİLİŞ[d.diz].map(([m], i) => { const o = d.kadro[d.onbir[i]]; return { no: o.no, m, g: formda(o) * uyum(o, m), k: d.onbir[i], en: o.en }; }), rak = DİZİLİŞ[diz].map(([m], i) => { const o = RK[RO[i]]; return { no: o.no, m, g: o.g * uyum(o, m), k: RO[i], en: 100 }; });
  const bm = s.öğret ? null : s.prova ? { ad: 'Seremoni ve koreografi', olay: 0 } : büyükMaç(d, s), koreo = bm && bizEv && !s.tarafsız, vakit = s.öğret ? 'gündüz' : d.aşama == 'po' || s.kupa || bm ? 'gece' : ['gündüz', 'akşam', 'gündüz', 'gece'][Math.abs(d.hafta + d.yıl) % 4], dolu = 1, evi = T(s.ev), form = [{ r1: '#0c8a45', r2: '#121715', desen: 1, şort: '#121715', çorap: '#0c8a45', kaleci: '#ff7a1a' }, F]; if (F.sarı) form.hakem = '#e85fa0';
  return { ayar: { takım: [{ ad: BİZ, oyuncu: biz, diz: d.diz, oyun: d.oyun }, { ad: rk, oyuncu: rak, diz, oyun: (s.güçR ?? t.güç) > güçOku(d, BİZ) + 4 ? 'hücum' : (s.güçR ?? t.güç) < güçOku(d, BİZ) - 5 ? 'savunma' : 'dengeli' }], ev: bizEv ? 0 : 1, devre: s.öğret ? 1e7 : d.devre * 60 * .85, /* oyun yavaş aksa da maç süresi aynı kalır */ zorluk: d.zorluk, eleme: !!s.eleme, ilk: s.ilk ? (bizEv ? s.ilk : [s.ilk[1], s.ilk[0]]) : null, tohum: (Math.random() * 1e9) | 0 },
    stat: { biz: bizEv && !s.tarafsız, vakit, dolu, renk: s.tarafsız ? ['#8a97a0', '#e9eef0'] : [evi.r1, evi.r2], yazılar: bizEv && !s.tarafsız ? ['SAKARYASPOR', 'FUTBOL USTASI', 'YEŞİL SİYAH', '1965', 'TATANGALAR', 'TRİBÜNDEN SAHAYA', 'SAKARYA 54', 'ADAPAZARI'] : s.tarafsız ? [s.kupa ? 'KUPA FİNALİ' : 'PLAY-OFF FİNALİ', büyük(s.ev), 'FUTBOL USTASI', büyük(s.dep)] : [büyük(rk), 'FUTBOL USTASI', T(rk).kısa, 'TRİBÜNDEN SAHAYA'], koreo: koreo ? { no: s.prova ? s.prova : Math.abs(karma(rk + d.yıl + d.hafta)) } : null },
    /* büyük maç: seremoni, koreografi; bazen sahaya yabancı madde atılır ve oyun durur */
    büyük: bm && { ad: bm.ad, koreo: !!koreo }, madde: bm && Math.random() < bm.olay ? 12 + Math.random() * 62 : 0,
    forma: form, kısa: [T(BİZ).kısa, t.kısa], renk: [['#0c8a45', '#121715'], [F.r1, F.r2]], haritaR: uzak(F.r1, '#0a3d1f') < 90 ? '#ffffff' : F.r1 };
}
/* yarım kalan maç: sayfa maçın ortasında kapanırsa aynı skor ve dakikadan sürer */
const YRM = 'sakaryaspor-mac', maçNo = s => [d.yıl, d.lig, d.aşama, d.hafta, s.kupa ? 'k' : '', s.ad, s.ev, s.dep].join('|');
const yarımOku = s => { try { const y = JSON.parse(localStorage.getItem(YRM)); return y && y.no == maçNo(s) && (y.m || y.b) ? y : null; } catch { return null; } };
function yarımSil() { try { localStorage.removeItem(YRM); } catch {} }
const yarımD = m => { const s = [0, 45, 90, 105][m.bölüm - 1] + m.dk, e = [45, 90, 105, 120][m.bölüm - 1]; return m.seri ? 'penaltılar' : m.dev ? 'devre arası' : `${Math.min(e, Math.floor(s) + 1)}. dakika`; }, yarımS = (s, k) => (s.ev == BİZ ? k : [k[1], k[0]]).join(' - ');
/* maçtaki kadro geri konur; o arada oyuncu satıldıysa yalnız skor ve dakika sürer */
const yarımKadro = y => { const v = y.onbir?.every((k, i) => d.kadro[k]?.id == y.id[i]); if (v) Object.assign(d, { onbir: [...y.onbir], diz: y.diz, oyun: y.oyun }); return v; };
/* 3D açmadan bitirir: maç zaten bittiyse sonucu, bitmediyse kalanı kendiliğinden oynanır */
function yarımBitir(s, y) {
  const v = yarımKadro(y), oynayan = new Set(d.onbir); if (y.b) { if (v) for (const k of y.oyn) oynayan.add(k); return bittiF(s, oynayan)(y.b); } const m = y.m, dk = [0, 45, 90, 105][m.bölüm - 1] + (m.dev ? 45 : Math.min(m.dk, 45)); if (v) for (const [, q] of y.d) oynayan.add(q.k);
  bittiF(s, oynayan)({ skor: m.skor, goller: m.goller, kart: m.kart, ist: m.ist, pen: null, yarım: Math.max(.001, (90 - dk) / 90), madde: y.madde });
}
const bittiF = (s, oynayan) => r => {
  if (!r) return s.öğret ? geçiciBitir() : çiz(); if (!s.öğret && !s.prova) yarımSil(); let [a, b] = r.skor; const gol = r.goller.filter(g => g.t == 0 && !g.kk).map(g => g.k), asist = r.goller.filter(g => g.t == 0 && g.asistK != null).map(g => g.asistK);
  if (r.yarım) { const q = hızlıMaç(gu(s, s.ev), gu(s, s.dep), zarla(d), s.tarafsız, r.yarım), ek = s.ev == BİZ ? q : [q[1], q[0]]; a += ek[0]; b += ek[1]; const G = golDağıt(d, ek[0]); gol.push(...G.gol); asist.push(...G.asist); }
  işle(s, [a, b], { oynayan: [...oynayan], gol, asist, sarı: r.kart.filter(k => k.t == 0 && k.tür == 'sarı').map(k => k.k), kırmızı: r.kart.filter(k => k.t == 0 && k.tür == 'kırmızı').map(k => k.k) }, r.pen == null ? null : r.pen == 0, { oynandı: true, madde: !!r.madde });
};
async function oyna(s, y = null) {
  /* iPhone sesi yalnız dokunuşun içinde açar: ses motoru "Maça çık" tıkında açılır, beste maç ekranı gelince yavaşça yükselir */
  sesEl ??= besteKutusu(); sesEl.onended = null; ara = 0; if (d.ses !== false) katAç(); sonraki(sesEl);
  const bk = el('div', { id: 'yk' }, oyunAdı(), el('b', {}, 'Maç yükleniyor'), el('i')); document.body.append(bk); let E; try { E = await ekranYükle(); } catch (e) { console.error(e); bk.replaceChildren(el('b', {}, 'Maç yüklenemedi'), el('small', {}, 'İnternetini kontrol edip bir daha dene.'), el('button', { c: 'ana', onclick: () => { bk.remove(); if (s.öğret) geçiciBitir(); } }, 'Tamam')); return; } bk.remove();
  const yk = y && yarımKadro(y), A = maçAyarı(s), oynayan = new Set(d.onbir), kim = { onbir: [...d.onbir], id: d.onbir.map(k => d.kadro[k].id), diz: d.diz, oyun: d.oyun }, no = maçNo(s); kr.hidden = true; if (y) { A.yarım = { ...y, oy: yk }; A.madde = 0; }
  A.sakla = s.öğret || s.prova || geçici ? null : v => localStorage.setItem(YRM, JSON.stringify({ no, ...kim, ...v, oyn: [...oynayan] }));
  A.ses = d.ses !== false; A.düzey = düzey(); A.sesEl = sesEl; A.sonraki = sonraki; A.beste = n => BESTE[n]?.[1]; A.haram = HARAM; A.prova = !!s.prova; A.öğret = s.öğret || null; A.geriDüştü = () => (ara = 0); A.yan = d.yan !== false; A.ders = !s.öğret && !d.geçmiş.length && d.hafta < 3; A.adı = k => d.kadro[k]; A.sesDeğişti = v => { d.ses = v; kaydet(); }; A.yedek = m => d.kadro.map((o, k) => ({ o, k })).filter(({ o, k }) => !oynayan.has(k) && hazır(o)).map(({ o, k }) => ({ no: o.no, asıl: o.m, m: m || o.m, g: formda(o) * (m ? uyum(o, m) : 1), k, en: o.en })).sort((a, b) => b.g - a.g); A.girdi = (çık, gir) => oynayan.add(gir);
  A.bitti = bittiF(s, oynayan);
  E.maçEkranı(A);
}
/* kupada rakip yedek ağırlıklı çıkar */
const gu = (s, t) => (t != BİZ && s.güçR ? s.güçR : güçOku(d, t));
function hızlıGeç(s) {
  const r = zarla(d), q = hızlıMaç(gu(s, s.ev), gu(s, s.dep), r, s.tarafsız), sk = s.ev == BİZ ? q : [q[1], q[0]], G = golDağıt(d, sk[0]), sarı = d.onbir.filter(() => r() < .13); işle(s, sk, { oynayan: [...d.onbir], ...G, sarı }, null);
}
/* sk: [biz, rakip]; pen: seriyi biz mi kazandık, oynanmadıysa null; ek: {oynandı, madde} */
function işle(s, sk, bilgi, pen, ek = {}) {
  const bizEv = s.ev == BİZ, ev = bizEv ? sk : [sk[1], sk[0]], h = d.hafta, bm = büyükMaç(d, s); let penS = null, son = null, tur = null;
  if (s.eleme && ev[0] + (s.ilk?.[0] || 0) == ev[1] + (s.ilk?.[1] || 0)) { penS = pen ?? zarla(d)() < .5; }
  const fark = sk[0] - sk[1], sonuç = fark || (penS == null ? 0 : penS ? 1 : -1), art = maçSonrası(d, { ...bilgi, fark, oynandı: ek.oynandı, büyük: bm ? 1 : 0 }), söz = sözBak(d, bilgi.oynayan);
  if (s.kupa) { const t = d.kupa.tur; tur = kupaBitir(d, ev, penS == null ? null : penS == bizEv); if (tur) işlem(d, `Türkiye Kupası, ${KUPA[t][0]}`, KUPA[t][2]); } else if (d.aşama == 'lig') haftaBitir(d, ev); else son = poBitir(d, ev, penS == null ? null : penS == bizEv);
  const hb = haftaPara(d, { ev: bizEv, fark: sonuç, tarafsız: s.tarafsız, büyük: !!bm }); if (ek.madde && bizEv && !s.tarafsız) { işlem(d, 'Saha olayı cezası', -.35e6 * ÖLÇÜ(d)); hb.ceza = 1; } const R = ek.oynandı ? röportaj(d, { fark: sonuç > 0 && !fark ? 1 : sonuç < 0 && !fark ? -1 : fark, büyük: bm, gol: bilgi.gol, madde: ek.madde }) : []; olayÇek(d, sonuç); kaydet();
  E_.röportajS(R, () => haftaS(s.kupa || d.po && h == d.hafta ? null : h, { s, ev, sk, bilgi, penS, son, tur, art, söz }, hb));
}
/* maç ya da hafta bitince görülen ekran */
function haftaS(h, m, hb) {
  sekme = 'maç'; kr.hidden = false; üst.replaceChildren(el('h1', {}, m ? (m.s.ad) : `${h + 1}. hafta`)); alt.replaceChildren(); const Ç = [];
  if (m) { const g = {}; for (const i of m.bilgi.gol) g[i] = (g[i] || 0) + 1; const G = Object.entries(g).map(([i, n]) => `${d.kadro[i].kısa}${n > 1 ? ` (${n})` : ''}`), k = kutu(karşı(m.s.ev, m.s.dep, `${m.ev[0]} - ${m.ev[1]}`, 1), G.length ? el('p', { style: 'text-align:center' }, 'Gollerimiz: ' + G.join(', ')) : null, m.s.ilk ? el('small', { style: 'text-align:center' }, `Toplam skor ${m.ev[0] + m.s.ilk[0]} - ${m.ev[1] + m.s.ilk[1]}`) : null, m.penS != null ? el('p', { style: 'text-align:center' }, m.penS ? 'Penaltılarla biz geçtik!' : 'Penaltılarda kaybettik.') : null, m.son != null ? el('h2', { style: 'text-align:center' }, m.son ? (d.aşama == 'bitti' ? 'Finali kazandın!' : 'Tur atladın!') : 'Play-off\'tan elendin') : null, m.tur != null ? el('h2', { style: 'text-align:center' }, m.tur ? (d.kupa.bitti == 'kazandı' ? 'Türkiye Kupası bizim!' : `Kupada tur atladın! Sıradaki rakip ${d.kupa.rakip}`) : 'Kupadan elendin') : null, el('div', { c: 'çipler' }, [[`Antrenman +${m.sk[0] > m.sk[1] ? 3 : m.sk[0] == m.sk[1] ? 1 : 0}`, 1], hb?.para ? [`Bütçe ${hb.para > 0 ? '+' : '−'}${para(Math.abs(hb.para))}`, hb.para > 0] : null, hb?.ceza ? [`Saha olayı cezası −${para(.35e6 * ÖLÇÜ(d))}`, 0] : null].filter(Boolean).map(([y, iyi]) => el('span', { c: 'çip ' + (iyi ? 'iyi' : 'kötü') }, y))), m.art?.length ? el('p', { c: 'artan', h: ik('artis') + '<span></span>' }) : null, m.söz ? el('p', { style: 'text-align:center' }, m.söz) : null); if (m.art?.length) k.querySelector('.artan span').textContent = 'Gelişenler: ' + m.art.map(x => `${x.kısa} (${x.g})`).join(', '); k.style.cssText = 'display:grid;gap:12px'; Ç.push(k); }
  Ç.push(düğ('ana', 'oyna', d.aşama == 'bitti' ? 'Sezon sonuna geç' : h != null && d.aşama == 'po' ? 'Play-off\'a geç' : 'Devam et', () => çiz())); Ç.push(E_.olayK()); if (hb?.teklif) { const o = d.kadro.find(q => q.id == hb.teklif.id); if (o) Ç.push(kutuS(bş('etiket', 'Transfer teklifi geldi'), el('p', {}, `${hb.teklif.t}, ${o.ad} için ${para(hb.teklif.x)} veriyor.`), düğ('iki', 'transfer', 'Teklife bak', () => { E_.bölüm('satış'); sekme = 'transfer'; çiz(); }, { style: 'margin-top:10px' }))); }
  if (h != null) { const L = durum(d), y = L.findIndex(x => x.t == BİZ), i0 = Math.max(0, Math.min(L.length - 5, y - 2)); Ç.push(kutuS(bş('fikstur', 'Haftanın öteki maçları'), el('div', { c: 'liste' }, d.haftalar[h].map((x, j) => x.includes(BİZ) ? null : el('div', {}, el('span', { c: 'ad', style: 'text-align:right' }, x[0]), el('span', { c: 'sağ' }, d.sonuç[h][j].join(' - ')), el('span', { c: 'ad' }, x[1]))))), kutuS(bş('puan', 'Çevremiz'), (() => { const t = puanTablo(L)[0]; [...t.tBodies[0].rows].forEach((r, i) => (i < i0 || i > i0 + 4) && r.remove()); return t; })())); } else if (d.po) Ç.push(poK()); else Ç.push(kupaK());
  koy(...Ç); ana.scrollTop = 0;
}

/* ---------- Sezon sonu ---------- */
let kutlandı = 0;
function sezonSonu() {
  const s = sezonSonuç(d), k = LİG[d.lig], şamp = d.yer == 1, iyi = s == 'çıktı' || s == 'şampiyon', gk = [...d.kadro].sort((a, b) => b.gol - a.gol)[0];
  const B = iyi ? (şamp ? 'Şampiyon Sakaryaspor!' : `${k.üstAd}'deyiz!`) : s == 'düştü' ? `${k.altAd}'e düştük` : 'Bu sezon olmadı';
  const Y = s == 'şampiyon' ? 'Süper Lig\'i birinci bitirdin. Bunun üstü yok.' : s == 'çıktı' ? (d.poSonuç == 'kazandı' ? `Ligi ${d.yer}. bitirdin, play-off'u kazandın. Gelecek sezon ${k.üstAd}'desin.` : `Ligi ${d.yer}. bitirdin ve direkt çıktın. Gelecek sezon ${k.üstAd}'desin.`) : s == 'düştü' ? `Ligi ${d.yer}. sırada bitirdin.${d.lig[0] == '2' ? ' Kariyer 2. Lig\'de yeniden başlayacak.' : ''}` : d.poSonuç == 'elendi' ? `Ligi ${d.yer}. bitirdin ama play-off'ta elendin.` : `Ligi ${d.yer}. bitirdin.${k.po ? ` Play-off ${k.po[0]} ile ${k.po[1]} arasındaki takımlara.` : ''}`;
  const p = el('section', { c: 'k kutla' }, el('h1', {}, B), el('p', {}, Y)), f = el('div', { h: forma('#0c8a45', '#121715', 1, şamp ? '1' : '') }); f.style.cssText = 'width:120px;margin:0 auto'; if (iyi) p.prepend(f);
  koy(p, düğ('ana', 'oyna', `${sezonAdı(d.yıl + 1)} sezonuna başla`, () => { const kr = d.kadro.filter(o => o.kira).map(o => o.ad), son = sezonKapat(d); d.haber = sezonPara(d, son, kr); d.olay = null; kaydet(); kutlandı = 0; çiz(); }), gk.gol ? kutuS(bş('mac', 'Sezonun golcüsü'), el('p', {}, `${gk.ad}: ${gk.gol} gol, ${gk.asist} asist`)) : null, d.po ? poK() : null, d.geçmiş.length ? kutuS(bş('gecmis', 'Geçmiş sezonlar'), geçmişL()) : null);
  if (iyi && !kutlandı && !matchMedia('(prefers-reduced-motion:reduce)').matches) { kutlandı = 1; konfeti(); }
}
function konfeti() {
  const c = el('canvas', { c: 'kon' }), g = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight; document.body.append(c); const L = Array.from({ length: 130 }, () => ({ x: Math.random() * W, y: -Math.random() * H, v: 90 + Math.random() * 120, f: Math.random() * 6, r: ['#2bd673', '#ffffff', '#0c8a45', '#121715'][Math.random() * 4 | 0] })); let t0 = 0, son = 0;
  const k = t => { t0 ||= t; const dt = Math.min(.05, (t - (son || t)) / 1000); son = t; g.clearRect(0, 0, W, H); for (const p of L) { p.y += p.v * dt; p.f += dt * 4; g.fillStyle = p.r; g.fillRect(p.x + Math.sin(p.f) * 14, p.y, 9, 3 + Math.abs(Math.cos(p.f)) * 9); } if (t - t0 < 6500) requestAnimationFrame(k); else c.remove(); }; requestAnimationFrame(k);
}

if (d) onarOnBir(d);
/* sayfa kendiliğinden yenilendiyse aynı sekme açılır; yarım maç varsa maç sekmesi */
const DÖN = window.KORU?.dön; let dönY = null; if (DÖN) { KORU.dön = null; if (d && DÖN.y == 'kar') { const s = d.aşama == 'bitti' ? null : sıradaki(d); if (s && !s.bay && yarımOku(s)) dönY = 'Maçın yarıda kaldı, aynı dakikadan sürdürebilirsin.'; else if (SEKME.some(q => q[0] == DÖN.v?.s)) sekme = DÖN.v.s; dönY ??= 'Kaldığın yerden devam ediyorsun.'; } }
window.KORU?.yer('kar', () => ({ s: sekme })); çiz(); if (dönY) setTimeout(() => KORU.not(dönY), 300); setTimeout(() => ekranYükle().then(() => { /* maçın resimleri de menüdeyken iner, "Maça çık" deyince beklenmez */ for (const f of ['insan.jpg', 'taraftar.webp', 'pankart.webp']) new Image().src = new URL(f, import.meta.url).href; }).catch(() => {}), 900);
/* ilk ekrandaki öğreticiden "göster" ile gelindiyse */
{ const istek = window.OGR; window.OGR = null; if (istek == 'kar') setTimeout(menüTuru, 350); else if (istek) setTimeout(() => öğretici().then(O => O.sor({ i: 'mac', h: 'Alıştırma maçı', y: 'Skor ve süre yok. Ekranda hangi tuş parlarsa onu dene, sonra sıradakine geçeriz.', evet: 'Başla', hayır: 'Vazgeç', iş: alıştırma })), 350); }
if (new URLSearchParams(location.search).has('test')) window.kt = { sonraki, get d() { return d; }, set d(x) { d = x; }, çiz, oyna, hızlıGeç, sıradaki, maçAyarı, işle, E: E_, sekme: v => { sekme = v; çiz(); } };
