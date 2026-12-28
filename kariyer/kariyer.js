/* Sakaryaspor Kariyer: menüler, kadro, puan durumu, play-off, kayıt. Maçın kendisi macekran.js içinde. */
import { AVR, FAZ, avrHak, avrBitir, sıraKupa } from './avrupa.js';
import { avrupaEkran } from './avrupaekran.js';
import { BİZ, takımOku, maçTarihi, LİG, MEVKİ, DİZİLİŞ, düşenSayı, zar, zarla, uyum, hazır, onBir, tarih, kışMı, karMı, VARmı, kadroKur, kadroGüç, hızlıMaç, tablo, yeniKariyer, kayıtYenile, durum, güçOku, sıradaki, haftaBitir, onarOnBir, turlar, poBitir, sezonSonuç, KUPA, kupaBitir, büyükMaç, geliştir, moral, formda, SEZON_EN } from './lig.js';
import { para, yuv, havuzTaze, işlem, ÖLÇÜ } from './pazar.js';
import { röportaj } from './olay.js';
import { maçGüç, maçSakatı, zorla, sakatYazı } from './takim.js';
import { haberVer, kutuİşle, yeniSayı } from './kutu.js';
import { maçAkış, haftaAkış, araAkış, sezonAkış } from './akis.js';
import { ekranKur, güçK } from './ekranlar.js';
import { kutuKur } from './kutuekran.js';
import { platformEkran } from './platformekran.js';
import { konuşmaAç } from './konusma.js';
import { kulüpKur, bitiyor, bitenler, uzat, istediği, toplantıVar, kovBak } from './kulup.js';
import { kulüpEkran } from './kulupekran.js';
import { toplantıKur } from './toplanti.js';
import { gelişimKur, gelişimÖnce, gelişimSonra, ortNot } from './gelisim.js';
import { el, oyunAdı } from './el.js';
import { ik } from './ikon.js';
import { hocaKur } from './hocayap.js';
import { SEVİNÇ } from './sevinc.js';
import { besteKutusu, katAç, arkaSes, DÜZEY } from './ses.js';

/* besteler: kullanıcının gönderdiği tribün kayıtları, [ses/ içindeki dosya numarası, adı]. 14 numara (küfürlü) kullanıcının isteğiyle kaldırıldı; deprem bestesinin ilk 23 saniyesi var */
const BESTE = [[1, 'Bizim için ölümüne saldır Sakarya'], [2, 'Her maçında bu taraftarınla'], [3, 'Tek sevdamız var onun adı Sakarya'], [4, 'Aklımızda bir tek sen'], [5, 'Deprem bestesi'], [6, 'Ne Cimbom Fener'], [7, 'Büyüksün kupalar yakışır sana'], [8, 'Dayanamaz bu yürek'], [9, 'Haram mı bize mutluluklar?'], [10, 'Şampiyon olsun Sakaryamız'], [11, 'Koskoca bir şehir seninle yaşıyor'], [12, 'Her zaman her yerde en büyük sen değil misin?'], [13, 'Uğruna çekildi bunca acı'], [15, 'Sevdik seni vazgeçmedik'], [16, 'Burası Adapazar!'],
  [18, 'Hayatımın en son noktası'], [19, 'Burası Sakarya'], [20, 'Tatangalar oley'], [21, 'Senin sevginle geldik'], [22, 'Bu kentte olsa da büyük depremler'], [23, 'Haydi bastır şanlı Sakarya'], [24, 'Haydi bastır şanlı Sakarya (kısa)'], [25, 'Hep pres tam pres 90 dakika'], [26, '54. dakika üçlüsü'],
  [27, 'Ben bilmezdim sevmeyi'], [28, 'Ne paraya ne de manitaya'], [29, 'Uğruna'], [30, 'İnanıyoruz Vazgeçmiyoruz'], [31, 'Tek Sevdamız Var']];
/* "Haram mı bize mutluluklar" yalnız maçta geriye düşünce çalar: geriye düşülünce hemen, sonra her üç bestede bir. Öteki zamanlarda listede yoktur */
/* üçlü sıraya girmez, her maçın 54. dakikasında söylenir */
const HARAM = 8, ÜÇLÜ = BESTE.findIndex(b => b[0] == 26); let sıra = [], sesEl = null, ara = 0;
const sonraki = (a, geride = false) => { if (geride && ara <= 0) { a.no = HARAM; ara = 2; } else { ara--; if (!sıra.length) sıra = BESTE.map((_, i) => i).filter(i => i != HARAM && i != ÜÇLÜ).sort(() => Math.random() - .5); a.no = sıra.pop(); } a.koy(BESTE[a.no][0], sıra.length ? BESTE[sıra.at(-1)][0] : 0); };
/* maçta beste, davul ve ıslık arkada kalır: kullanıcının isteğiyle %10 */
const düzey = () => d?.sesD || DÜZEY, SESL = [[0, 'Kapalı'], [.05, '%5'], [.1, '%10'], [.25, '%25'], [.5, '%50']];

/* 3D parça menü açıldıktan sonra arkadan yüklenir */
const çıkış = () => (window.KORU ? KORU.çık() : location.reload());
let ekranP = null; const ekranYükle = () => (ekranP ??= import('./macekran.js').catch(e => { ekranP = null; throw e; }));

/* mesaj metinleri büyük: ilk gerektiğinde yüklenir. Yüklenemezse haberler sırada bekler, sonra tamamlanır */
let mesajP = null; const mesajYükle = () => (mesajP ??= import('./mesaj.js').catch(e => { mesajP = null; throw e; }));
async function kutuDoldur() { const k = d; P_.doldur(); let M; try { M = await mesajYükle(); } catch (e) { return console.warn('mesajlar', e); } if (d != k || !kutuİşle(d, M)) return; kaydet(); rozet(); if (sekme == 'mesaj' && !kr.hidden) çiz(1); }

const ANAHTAR = 'sakaryaspor-kariyer', oku = () => { try { const d = JSON.parse(localStorage.getItem(ANAHTAR)); if (!d?.kadro?.length) return null; const y = kayıtYenile(d); if (kulüpKur(y)) y.klpY = 1; return y; } catch { return null; } };
let d = oku(), sekme = 'maç', kayıtYok = false; if (d) havuzTaze(d); /* deneme: kayıt yokken öğretici için kurulan geçici kariyer, hiç kaydedilmez */
let geçici = false; const kaydet = () => { if (geçici) return; try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch { kayıtYok = true; } };
const büyük = s => s.toLocaleUpperCase('tr'), T = ad => takımOku(d, ad), sezonAdı = y => `${y}-${String(y + 1).slice(2)}`;

/* ---------- Formalar: logo yok, yalnız renk ve desen ---------- */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), uzak = (a, b) => { const A = rgb(a), B = rgb(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }, parlak = h => { const [r, g, b] = rgb(h); return .3 * r + .59 * g + .11 * b; };
let fNo = 0; const FP = 'M21 5.5C24.5 9.8 39.5 9.8 43 5.5L49.5 8C52 9 53.6 10.6 54.6 12.8L61 27 51.6 31.6 48.6 26.6V58.5C48.6 60 47.6 61 46 61H18C16.4 61 15.4 60 15.4 58.5V26.600L12.400 31.600 3 27 9.400 12.800C10.400 10.600 12 9 14.500 8Z';
/* desen: 0 düz, 1 dikey çizgili, 2 yarı yarıya, 3 yatay çizgili, 4 göğsünde kuşak, 5 çapraz kuşak */
function forma(r1, r2, desen, no = '') {
  const i = 'f' + ++fNo, D = ['', [15.4, 28.6, 41.8].map(x => `<rect x="${x}" width="6.8" height="64"/>`).join(''), '<rect x="32" width="40" height="64"/>', [16, 30, 44].map(y => `<rect y="${y}" width="64" height="7"/>`).join(''), '<rect y="24" width="64" height="11"/>', '<path d="M8 12 18 3 58 51 48 60Z"/>'][desen];
  return `<svg class="f" viewBox="0 0 64 64" aria-hidden="true"><clipPath id="${i}"><path d="${FP}"/></clipPath><g clip-path="url(#${i})"><rect width="64" height="64" fill="${r1}"/><g fill="${r2}">${D}</g><path d="M15.4 26.6L11 10L3 27l9.4 4.600zM48.600 26.600L53 10l8 17-9.400 4.600z" fill="#000" opacity=".16"/><path d="M15 61C24 50 22 34 17 24L15 26zM49 61C42 52 43 36 48 24z" fill="#000" opacity=".12"/><path d="M21 5.500C24.500 9.800 39.500 9.800 43 5.500" stroke="${desen ? '#000' : r2}" stroke-opacity="${desen ? .28 : .85}" stroke-width="3.400" fill="none"/></g>${no !== '' ? `<text x="32" y="41" text-anchor="middle" font-family="'Barlow Semi Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="24" fill="${parlak(r1) < 150 ? '#fff' : '#0b1f12'}" stroke="${parlak(r1) < 150 ? '#0009' : '#fff9'}" stroke-width="1.600" paint-order="stroke" stroke-linejoin="round">${no}</text>` : ''}</svg>`;
}
const BF = no => forma('#0c9a4c', '#0c1310', 1, no), takımForma = (ad, no) => { const t = T(ad); return forma(t.r1, t.r2, t.desen, no); }, maçForma = ad => { if (ad == BİZ) return takımForma(ad); const f = rakipForma(T(ad)); return forma(f.r1, f.r2, f.desen); };
/* yeşil siyaha benzeyen rakip deplasman formasını giyer */
function rakipForma(t) {
  const yeşil = h => { const [r, g, b] = rgb(h); return g > r * 1.25 && g > b * 1.1; }, kötü = h => yeşil(h) || parlak(h) < 62; let { r1, r2, desen } = t;
  if (kötü(r1)) { if (!kötü(r2)) { [r1, r2] = [r2, r1]; } else { r2 = r1; r1 = '#ffffff'; } desen = 0; } else if (desen && desen != 5 && kötü(r2) && parlak(r1) < 110) { r2 = '#ffffff'; }
  const sarı = uzak(r1, '#f2d020') < 110; return { r1, r2, desen, şort: desen ? (parlak(r2) < 60 ? r2 : r1) : r2, çorap: r1, kaleci: sarı ? '#38a7e8' : '#e8d21f', sarı };
}

/* ---------- Parçalar ---------- */
const kr = el('div', { id: 'kr' }), üst = el('header'), ana = el('main'), alt = el('nav', { 'aria-label': 'Kariyer bölümleri' }); kr.append(üst, ana, alt); document.body.append(kr);
const seg = (ad, L, şimdi, seç) => el('div', { c: 'seg', role: 'group', 'aria-label': ad }, L.map(([v, y]) => el('button', { 'aria-pressed': String(v == şimdi), onclick: () => seç(v) }, y)));
const kutu = (...ç) => el('section', { c: 'k' }, ç), liste = L => el('section', { c: 'k', style: 'padding:4px 18px' }, el('div', { c: 'liste' }, L));
const karşı = (ev, dep, orta, büyükMü) => el('div', { c: 'karşı' }, el('div', { h: maçForma(ev) + `<b>${ev}</b>` }), el('div', { c: büyükMü ? 'skor' : 'orta' }, orta), el('div', { h: maçForma(dep) + `<b>${dep}</b>` }));
const formÇ = f => el('span', { c: 'form', role: 'img', 'aria-label': 'Son maçlar: ' + f.map(x => ({ G: 'galibiyet', B: 'beraberlik', M: 'mağlubiyet' })[x]).join(', ') }, f.map(x => el('i', { c: x }, x)));
const enÇ = e => { const i = el('i'); i.style.width = e + '%'; if (e < 60) i.style.background = '#ffd84a'; return el('span', { c: 'en', role: 'img', 'aria-label': `Enerji yüzde ${e}` }, i); };
/* ikonlu düğme ve ikonlu bölüm başlığı */
const düğ = (c, ikon, yazı, iş, o = {}) => { const b = el('button', { c, ...(iş ? { onclick: iş } : {}), ...o, h: ik(ikon) + '<span></span>' }); b.lastChild.textContent = yazı; return b; }, bş = (ikon, h, sağ) => el('div', { c: 'bş' }, el('i', { h: ik(ikon) }), el('h2', {}, h), sağ || null);
const evet = (b, yazı, iş) => { let a = 0; b.onclick = () => { if (a) return iş(); a = 1; b.querySelector('span').textContent = yazı; setTimeout(() => { a = 0; çiz(); }, 4000); }; return b; };

/* ---------- Ekranlar ---------- */
const SEKME = [['maç', 'Maç', 'mac'], ['puan', 'Puan', 'puan'], ['fikstür', 'Fikstür', 'fikstur'], ['kadro', 'Kadro', 'kadro'], ['transfer', 'Transfer', 'transfer'], ['kulüp', 'Kulüp', 'bina'], ['ayar', 'Ayarlar', 'ayar']];
/* başlık: solda bölümün adı, ana ekranda hocanın resmi; sağda yuvarlak düğmeler */
const ligYazı = () => `${LİG[d.lig].kısa}, ${sezonAdı(d.yıl)}`, yuvarlak = (ikon, ad, iş, n) => el('button', { c: 'yv', 'aria-label': ad, onclick: iş }, el('i', { h: ik(ikon) }), n ? el('b', {}, '' + n) : null);
const H = hocaKur({ kr, d: () => d, kaydet }), başlıkKoy = (h, alt, ...sağ) => üst.replaceChildren(el('div', { c: 'baş' }, el('div', {}, el('h1', {}, h), alt ? el('small', {}, alt) : null)), el('div', { c: 'sğ' }, sağ));
const hocaAç = () => H.aç({ alt: ligYazı(), bitti: () => çiz(1), vazgeç: () => {} });
/* röportajda hocanın önündeki iki mikrofon */
const mikrofonlar = () => { const m = (x, r, y, a) => `<g transform="translate(${x} 34) rotate(${a} 23 110)"><rect x="16" y="60" width="14" height="90" fill="#101513"/><rect x="7" width="32" height="44" rx="15" fill="#2b312e"/><path d="M13 8q4-6 12-6" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/><rect y="38" width="46" height="34" rx="9" fill="${r}" stroke="#fff" stroke-opacity=".2"/><text x="23" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="inherit">${y}</text></g>`; const s = el('div', { h: `<svg viewBox="0 0 300 130" aria-hidden="true">${m(66, '#0c9a4c', 'TV', -8)}${m(188, '#1d2a4a', 'FM', 9)}</svg>` }); return s.firstChild; };
const okulB = () => { const b = yuvarlak('okul', 'Öğretici', () => rehberAç()); b.id = 'ogrB'; return b; };
/* zarf: okunmamış mesaj sayısı üstünde durur */
const zarfB = () => { const b = yuvarlak('zarf', 'Mesajlar', () => { sekme = 'mesaj'; çiz(); }, yeniSayı(d)); b.id = 'zarfB'; return b; }, rozet = () => { document.getElementById('zarfB')?.replaceWith(zarfB()); const s = kr.querySelector('.msjS'); if (s) s.replaceWith(mesajSat() || ''); }, mesajSat = () => { const n = yeniSayı(d); if (!n) return null; const b = satır('zarf', n > 1 ? `${n} yeni mesajın var` : 'Yeni mesajın var', '', () => { sekme = 'mesaj'; çiz(); }); b.classList.add('msjS'); return b; };
function çiz(kaydır) {
  document.querySelector('.kon')?.remove(); if (!kaydır) E_.kapa(); const y = ana.scrollTop; kr.hidden = false; kr.classList.remove('evde'); alt.replaceChildren(); kr.querySelector('.cvp')?.remove(); ana.style.paddingBottom = '';
  if (!d) { başla(); return; }
  if (d.kovuldu) return Y_.kovulduS(); if (toplantıVar(d)) { Y_.toplantıS(); ana.scrollTop = kaydır ? y : 0; return; }
  /* menünün dışındaki ekranlar başlığını kendi koyar */
  const iç = { mesaj: Q_.mesajS, konuş: Q_.konuşS, antrenman: Q_.antrenmanS, sağlık: Q_.sağlıkS, sözleşme: C_.sözleşmeS, tesis: C_.tesisS, stadyum: C_.stadyumS, ekip: C_.ekipS, yönetim: C_.yönetimS, kupalar: C_.kupaS, bütçe: E_.bütçeS, p54: P_.akışS, p54h: P_.hesapS }[sekme], altKoy = v => alt.append(...SEKME.map(([k, ad, i]) => el('button', { 'aria-current': String(k == v), onclick: () => { sekme = k; seçili = null; dizAçık = false; çiz(); } }, el('i', { h: ik(i, k == v), c: k == 'transfer' && d.gelen.length ? 'yeni' : '' }), el('span', {}, ad))));
  if (iç) { if (!iç()) altKoy(sekme == 'antrenman' || sekme == 'sağlık' ? 'kadro' : /^(mesaj|konuş|p54h?)$/.test(sekme) ? '' : 'kulüp'); if (sekme != 'konuş') ana.scrollTop = kaydır ? y : 0; return; }
  if (d.aşama == 'bitti' && sekme == 'maç') { sezonSonu(); } else ({ maç: maçS, puan: puanS, fikstür: fiksS, kadro: kadroS, transfer: E_.transferS, kulüp: C_.kulüpS, ayar: ayarS })[sekme]();
  başlıkKoy(sekme == 'maç' ? BİZ : { puan: 'Puan durumu', fikstür: 'Fikstür', kadro: 'Kadro', transfer: 'Transfer', kulüp: 'Kulüp', ayar: 'Ayarlar' }[sekme], sekme == 'puan' ? `${LİG[d.lig].kısa}, ${d.hafta ? d.hafta + ' hafta oynandı' : 'sezon başlıyor'}` : ligYazı(), okulB(), zarfB());
  if (sekme == 'maç' && d.hoca) üst.firstChild.replaceWith(el('button', { c: 'bşH', 'aria-label': `Hocan ${d.hoca.ad}, değiştir`, onclick: hocaAç }, H.küçük(50), el('div', {}, el('h1', {}, BİZ), el('small', {}, 'Hoca: ' + d.hoca.ad))));
  altKoy(sekme); ana.scrollTop = kaydır ? y : 0;
}
const koy = (...ç) => ana.replaceChildren(el('div', { c: 'or' }, ç));
const gitS = s => { sekme = s; seçili = null; çiz(); }, haber = (a, v) => haberVer(d, a, v), ORTAK = { d: () => d, çiz, koy, kutu, liste, şerit: L => şerit(L), bş, düğ, seg, kaydet, kr, BF, git: gitS, haber };
const E_ = ekranKur({ ...ORTAK, scout: () => Q_.scoutP(), sahne: () => el('div', { c: 'hcS' }, H.resim(), mikrofonlar()), başlık: (h, a) => { E_.kapa(); kr.hidden = false; kr.classList.remove('evde'); başlıkKoy(h, a); alt.replaceChildren(); }, baş: (h, a) => başlıkKoy(h, a, yuvarlak('carpi', 'Kapat', () => gitS('kulüp'))) });
const Q_ = kutuKur({ ...ORTAK, üst, ana, alt, başlık: başlıkKoy, sayfa: (...ç) => E_.sayfa(...ç), kapa: () => E_.kapa(), kimlik: E_.kimlik, bölüm: v => E_.bölüm(v), güçK, hoca: b => H.küçük(b).cloneNode(true) });
/* taraftarların sosyal medyası */
const P_ = platformEkran({ ...ORTAK, üst, ana, başlık: başlıkKoy, forma: ad => takımForma(ad), sekme: () => sekme, mesajlar: mesajYükle });
const A_ = avrupaEkran({ d: () => d, kutu, bş, forma: ad => takımForma(ad), gün: t => gün(t), tablo: (...a) => tabloÇ(...a) });
const C_ = kulüpEkran({ ...ORTAK, başlık: başlıkKoy, sayfa: (...ç) => E_.sayfa(...ç), kapa: () => E_.kapa(), kimlik: E_.kimlik, paraSeç: E_.paraSeç, bölüm: v => E_.bölüm(v), kısaSezon: y => sezonAdı(y), geçmiş: () => geçmişL() });

const silBaştan = () => { try { localStorage.removeItem(ANAHTAR); } catch {} if (!geçici) yarımSil(); d = null; sekme = 'maç'; çiz(); };
const Y_ = toplantıKur({ ...ORTAK, başlık: başlıkKoy, resim: () => H.resim(), sezon: y => sezonAdı(y), geçmiş: () => geçmişL(), bitti: () => { kaydet(); sekme = 'maç'; çiz(); }, yeni: silBaştan, çıkış, evet }), G_ = gelişimKur({ ...ORTAK, başlık: başlıkKoy });

const ZOR = [['çaylak', 'Çaylak', 'Rakip çok yavaş, kalecisi sık açık verir. Tuşları öğrenmek için.'], ['amatör', 'Amatör', 'Rakip yavaş, topa geç geliyor.'], ['pro', 'Profesyonel', 'Rakip senin temponda. Dengeli maçlar.'], ['yıldız', 'Yıldız', 'Rakip hızlanır, pas yollarını kapatmaya başlar.'], ['dünya', 'Dünya Klası', 'Rakip senden hızlı, topu çabuk kapıyor. Kalecisi de iyi.'], ['efsane', 'Efsane', 'Boşluk bulmak zor. Kaybettiğin her top tehlike.'], ['usta', 'Usta', 'En zoru. Rakip neredeyse hiç hata yapmaz.']], SÜR = [[1, '2 dk'], [2, '4 dk'], [3, '6 dk']];
/* zorluğun işareti: yedi çubuktan kaçı dolu */
const zorİk = n => `<svg class="ik zrİ" viewBox="0 0 28 20" aria-hidden="true">${ZOR.map((_, i) => `<rect x="${i * 4}" y="${14 - i * 2.1}" width="2.800" height="${5 + i * 2.1}" rx="1.200" fill="currentColor"${i > n ? ' opacity=".28"' : ''}/>`).join('')}</svg>`;
/* Zorluk yalnız burada, yeni kariyer kurulurken seçilir; kayda yazılır ve kariyer bitene kadar değişmez */
let yeni = { zorluk: 'pro', devre: 2 };
function başla() {
  başlıkKoy('Yeni kariyer', null, yuvarlak('ev', 'İlk ekran', çıkış), okulB());
  koy(el('section', { c: 'karşıla' }, el('h1', {}, 'Sakaryaspor\'u 1. Lig\'e çıkar'), el('p', {}, 'Maçları oyna, kadronu kur, transfer yap. Grubu birinci bitiren direkt çıkar, 2 ile 5 arası play-off oynar.')),
    el('section', { c: 'k iç' }, bş('tus', 'Oyun zorluğu'), el('div', { c: 'zorluk yedi', role: 'radiogroup', 'aria-label': 'Oyun zorluğu' }, ZOR.map(([v, ad, söz], i) => el('button', { role: 'radio', 'aria-checked': String(v == yeni.zorluk), onclick: () => { yeni.zorluk = v; çiz(1); } }, el('i', { h: zorİk(i) }), el('span', {}, el('b', {}, ad), v == yeni.zorluk ? el('small', {}, söz) : null), el('em')))), el('p', { c: 'kilitli', h: ik('kilit') + '<span>Kariyer başlayınca değişmez.</span>' })),
    el('section', { c: 'k iç' }, bş('sure', 'Maç süresi', el('small', {}, 'İki yarı toplam')), seg('Maç süresi', SÜR, yeni.devre, v => { yeni.devre = v; çiz(1); })),
    düğ('ana', 'ileri', 'Devam et', () => H.aç({ alt: 'Yeni kariyer', adSor: true, düğme: 'Kaydet, kariyere başla', vazgeç: () => {}, bitti: h => { kur(); d.hoca = h; kaydet(); sekme = 'maç'; çiz(); } })));
}
const kur = () => { yarımSil(); d = yeniKariyer(); /* tanıtımda ilk hafta boş geçmesin, rakip görünsün */ for (let i = 1; geçici && i < 40 && !d.haftalar[0].some(m => m.includes(BİZ)); i++) d = yeniKariyer(i); Object.assign(d, yeni, { ses: true }); havuzTaze(d); kulüpKur(d); if (!geçici) { d.kasa = 0; d.toplandı = 0; } /* parayı yönetim toplantıda verir */ haber('sezonBasi'); haber('hafta'); kutuDoldur(); };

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
const öğretK = () => { if (!ilkMi()) return null; const kapa = () => öğretici().then(O => { O.işaretle('kart'); çiz(1); }); return kutu(bş('okul', 'İlk kez mi oynuyorsun?', el('button', { c: 'kck', 'aria-label': 'Kapat', onclick: kapa, h: ik('carpi') })), el('div', { c: 'iki2' }, düğ('iki', 'goz', 'Menüleri göster', menüTuru), düğ('iki', 'mac', 'Alıştırma maçı', alıştırma))); };
const şerit = L => el('div', { c: 'künye' + (L.length == 4 ? ' dört' : '') }, L.map(([a, b]) => el('div', {}, el('b', {}, '' + a), el('small', {}, b)))), satır = (ikon, yazı, sağ, iş) => el('button', { c: 'sat', onclick: iş }, el('i', { h: ik(ikon) }), el('span', {}, yazı), sağ ? el('small', {}, sağ) : null, el('i', { c: 'ok_', h: ik('ileri') }));
const gün = t => t.toLocaleDateString('tr', { day: 'numeric', month: 'long' });
function maçS() {
  const s = sıradaki(d), L = durum(d), yer = L.findIndex(x => x.t == BİZ) + 1, B = L[yer - 1]; let k; kr.classList.add('evde');
  if (s.bay) k = kutu(el('div', { c: 'kb' }, el('b', {}, 'Bu hafta maçın yok'), el('small', {}, `${d.hafta + 1}. hafta`)), el('p', {}, 'Grupta 17 takım olduğu için her hafta biri dinlenir.'), düğ('ana', 'hizli', 'Haftayı geç', () => { for (const o of d.kadro) o.en = Math.min(100, o.en + 25); const h = d.hafta, gv = d.güven; haftaBitir(d, null); const hb = haftaAkış(d, null, { aşama: 'lig', hafta: h }); d.güvenF = d.güven - gv; kovBak(d); kaydet(); haftaS(h, null, hb); kutuDoldur(); }));
  else {
    const Y = yarımOku(s), rk = s.ev == BİZ ? s.dep : s.ev, bm = büyükMaç(d, s), ry = L.findIndex(x => x.t == rk) + 1, yr = s.tarafsız ? 'Tarafsız sahada' : s.ev == BİZ ? 'Evimizde' : 'Deplasmanda', oOyna = (ad, iş) => düğ('ana', 'mac', ad, iş), hızlı = (ad, iş) => düğ('iki', 'hizli', ad, iş);
    k = kutu(el('div', { c: 'kb' }, el('b', {}, s.avr ? s.ad.split(', ')[0] : s.ad, s.ad.includes(', ') && s.avr ? el('small', {}, ilkBüyük(s.ad.split(', ').slice(1).join(', '))) : null), el('small', {}, `${yr}, ${gün(maçTarihi(d, s))}`)), bm ? el('div', { c: 'büyük' }, el('i', { h: ik('alev') }), el('div', {}, el('b', {}, bm.ad), el('small', {}, bm.söz))) : null, karşı(s.ev, s.dep, 'vs'), s.ilk ? el('small', { c: 'orta_' }, `İlk maç: ${s.dep} ${s.ilk[1]} - ${s.ilk[0]} ${s.ev}`) : null,
      el('small', { c: 'orta_' }, `${s.avr ? A_.söz(s) : ry && B.o ? `Rakip ligde ${ry}. sırada. ` : s.kupa ? `Kazanan tur atlar. ${T(rk).güç > s.güçR + 1 ? 'Yedek ağırlıklı çıkıyorlar. ' : ''}` : ''}Rakibin gücü ${Math.round(s.güçR ?? güçOku(d, rk))}, seninki ${Math.round(güçOku(d, BİZ))}.`),
      ...(Y ? [el('div', { c: 'büyük' }, el('i', { h: ik('gecmis') }), el('div', {}, el('b', {}, Y.b || Y.t?.faz == 'bitti' ? `Maç bitti: ${yarımS(s, (Y.b || Y.t).skor)}` : `Yarıda kaldı: ${yarımS(s, (Y.t || Y.m).skor)}, ${Y.t ? tahtaD(Y.t) : yarımD(Y.m)}`), el('small', {}, Y.t ? 'Maç seni bekliyor, skor ve dakika duruyor.' : 'Sayfa kapanmış, skor ve dakika duruyor.'))), Y.b ? düğ('ana', 'oyna', 'Sonuca geç', () => yarımBitir(s, Y)) : Y.t ? düğ('ana', 'oyna', Y.t.faz == 'bitti' ? 'Sonuca geç' : 'Maça dön', () => hızlıGeç(s, Y)) : el('div', { c: 'yy' }, oOyna('Maça dön', () => oyna(s, Y)), hızlı('Hızlı geç', () => hızlıGeç(s, Y)))] : [el('div', { c: 'yy' }, oOyna('Maça çık', () => oyna(s)), hızlı('Hızlı geç', () => hızlıGeç(s)))]));
  }
  k.className = 'k bz iç'; const yorgun = d.onbir.filter(i => d.kadro[i].en < 60).length, ceza = d.kadro.filter(o => o.ceza).length, skt = d.kadro.filter(o => o.sk).length, not = [yorgun && `${yorgun} yorgun`, skt && `${skt} sakat`, ceza && `${ceza} cezalı`].filter(Boolean).join(', ');
  koy(k, şerit([[B.o ? yer + '.' : '-', 'Sıra'], [B.p, 'Puan'], [`${B.a}-${B.y}`, 'Gol'], ['%' + moral(d), 'Moral']]), P_.kart(), Y_.bar(), B.f.length ? el('div', { c: 'sat' }, el('span', {}, 'Son maçlar'), formÇ(B.f.slice(-5))) : null, d.haber?.length ? kutu(bş('megafon', 'Yeni sezon'), d.haber.map(x => el('p', {}, x)), düğ('iki', 'tik', 'Tamam', () => { d.haber = []; kaydet(); çiz(); }, { style: 'margin-top:12px' })) : null, öğretK(), d.klpY ? kutu(bş('bina', 'Kulüp menüsü açıldı'), el('p', {}, 'Sözleşmeler, tesisler, stadyum, yönetim ve kupa odası orada. Bundan sonra maaşlar dört haftada bir kasadan düşer.'), düğ('iki', 'ileri', 'Kulübe bak', () => { delete d.klpY; kaydet(); gitS('kulüp'); }, { style: 'margin-top:12px' })) : null, d.aşama == 'po' ? poK() : null, d.aşama == 'lig' && d.hafta * 2 > d.haftalar.length && bitenler(d).length ? satır('imza', `${bitenler(d).length} oyuncunun sözleşmesi bitiyor`, '', () => gitS('sözleşme')) : null,
    not ? satır('kadro', `Kadroda ${not} oyuncu`, '', () => { sekme = 'kadro'; çiz(); }) : null, kayıtYok ? el('p', { c: 'not', h: ik('uyari') + '<span>Bu tarayıcı kayıt tutmaya izin vermiyor. Sayfayı kapatırsan kariyerin silinir.</span>' }) : null);
}
const ilkBüyük = y => y[0].toLocaleUpperCase('tr') + y.slice(1), eksi = v => (v > 0 ? '+' + v : ('' + v).replace('-', '−'));
/* bir puan tablosu. sınıf(sıra): satırın rengi; anahtar: [[renk, yazı]…] */
const tabloÇ = (L, sınıf, anahtar) => [el('table', {}, el('thead', {}, el('tr', {}, [['', 'Sıra'], ['', 'Forma'], ['Takım', 'Takım'], ['O', 'Oynadığı maç'], ['G', 'Galibiyet'], ['B', 'Beraberlik'], ['M', 'Mağlubiyet'], ['A', 'Attığı gol'], ['Y', 'Yediği gol'], ['Av', 'Averaj'], ['P', 'Puan']].map(([x, ad]) => el('th', { scope: 'col', 'aria-label': ad }, x)))), el('tbody', {}, L.map((x, i) => el('tr', { c: sınıf(i + 1) + (x.t == BİZ ? ' biz' : '') }, el('td', {}, el('i', {}, '' + (i + 1))), el('td', { h: x.t == BİZ ? BF() : takımForma(x.t) }), el('td', {}, el('span', { c: 'uzA' }, x.t), el('span', { c: 'ksA', 'aria-hidden': 'true' }, T(x.t).kısa)), [x.o, x.g, x.b, x.m, x.a, x.y].map(v => el('td', {}, '' + v)), el('td', {}, eksi(x.a - x.y)), el('td', {}, el('b', {}, '' + x.p)))))),
  el('small', { c: 'tbl' }, 'O: maç, G: galibiyet, B: beraberlik, M: mağlubiyet, A: attığı gol, Y: yediği gol, Av: averaj, P: puan'), el('div', { c: 'anah' }, anahtar.map(([r, y]) => el('span', {}, el('i', { style: 'background:' + r }), y)))];
function puanTablo(L) {
  const k = LİG[d.lig], n = L.length, dş = düşenSayı(d.lig, n); if (d.lig == 's') return tabloÇ(L, y => ({ şl: 'çık', al: 'po', kl: 'kl' })[sıraKupa(y)] || (y > n - dş ? 'düş' : ''), [['var(--m)', 'Şampiyonlar Ligi'], ['var(--sari)', 'Avrupa Ligi'], ['var(--mavi)', 'Konferans Ligi'], ['var(--kir)', 'Düşer']]);
  return tabloÇ(L, y => (y <= k.direkt ? 'çık' : k.po && y >= k.po[0] && y <= k.po[1] ? 'po' : y > n - dş ? 'düş' : ''), [k.direkt && ['var(--m)', `${k.üstAd}'e çıkar`], k.po && ['var(--sari)', 'Play-off'], ['var(--kir)', 'Düşer']].filter(Boolean));
}
function poK() {
  const p = d.po, t = turlar(d), sat = (a, b, s) => el('div', {}, el('span', { c: 'ad' }, a), el('span', { c: 'sağ' }, s), el('span', { c: 'ad', style: 'text-align:right' }, b));
  const g = p.geçmiş.map(m => ({ tur: m.tur, n: sat(m.üst, m.alt, `${m.a} - ${m.b}${m.pen ? ' (p)' : ''}`) })), ş = d.aşama == 'po' ? p.eş.filter(e => !p.geçmiş.some(m => m.tur == p.tur && e.includes(m.üst) && e.includes(m.alt))).map(([a, b]) => ({ tur: p.tur, n: sat(a, b, p.ilk && [a, b].includes(BİZ) ? `${p.ilk[1]} - ${p.ilk[0]}` : 'oynanacak') })) : [];
  return kutu(bş('kupa', 'Play-off'), t.map((x, i) => { const L = [...g, ...ş].filter(m => m.tur == i); return L.length ? el('div', { style: 'margin-top:10px' }, el('small', {}, x.ad + (x.çift ? ', iki maç' : ', tek maç')), el('div', { c: 'liste' }, L.map(m => m.n))) : null; }), g.length ? el('small', {}, 'Skorlar iki maçın toplamı. (p) penaltılarla.') : null);
}
let puanB = 'lig';
function puanS() {
  const sg = d.avr ? seg('Tablo', [['lig', LİG[d.lig].kısa], ['avr', A_.ad()]], puanB, v => { puanB = v; çiz(); }) : null; if (sg && puanB == 'avr') return koy(sg, ...A_.ekran());
  const k = kutu(puanTablo(durum(d))); k.style.padding = '12px 9px 14px'; koy(sg, d.po ? poK() : null, k);
}
/* Fikstür: oynananlar, sıradaki maç, kalanlar */
function fiksS() {
  const roz = r => el('i', { c: 'rz ' + r }, r), bizde = (i, [e, dp]) => { const j = d.haftalar[i].findIndex(m => m[0] == e), s = d.sonuç[i]?.[j]; return s && (e == BİZ ? s : [s[1], s[0]]); };
  const sat = (h, i) => { const m = h.find(m => m.includes(BİZ)), no = el('span', { c: 'no' }, '' + (i + 1)); if (!m) return el('div', {}, no, el('span', { c: 'ad' }, el('small', {}, 'Dinlenme haftası'))); const rk = m[0] == BİZ ? m[1] : m[0], b = bizde(i, m), f = el('span', { style: 'line-height:0', h: takımForma(rk) }); return el('div', {}, no, f, el('span', { c: 'ad' }, rk, el('small', {}, `${m[0] == BİZ ? 'Evimizde' : 'Deplasman'}, ${gün(tarih(d, i))}`)), b ? [el('span', { c: 'sağ' }, `${b[0]}-${b[1]}`), roz(b[0] > b[1] ? 'G' : b[0] < b[1] ? 'M' : 'B')] : null); };
  const H = d.haftalar, n = d.aşama == 'lig' ? d.hafta : H.length, L = H.map(sat), önce = L.slice(0, n), sonra = L.slice(n + 1), m = d.aşama == 'lig' && H[n]?.find(q => q.includes(BİZ)), rk = m && (m[0] == BİZ ? m[1] : m[0]);
  const yk = m ? el('button', { c: 'yakın', onclick: () => { sekme = 'maç'; çiz(); } }, el('span', { c: 'no' }, '' + (n + 1)), el('span', { style: 'line-height:0', h: takımForma(rk) }), el('div', {}, el('small', { c: 'm' }, d.avr && !d.avr.bitti && d.avr.hafta === n ? 'Avrupa maçından sonra' : d.kupa?.hafta === n ? 'Kupadan sonra' : 'Sıradaki maç'), el('b', {}, rk), el('small', {}, `${m[0] == BİZ ? 'Evimizde' : 'Deplasmanda'}, ${gün(tarih(d, n))}`)), el('i', { c: 'ok', h: ik('ileri') })) : L[n] && d.aşama == 'lig' ? kutu(el('div', { c: 'liste' }, L[n])) : null; yk?.classList.add('şimdi');
  const sr = X => { const k = kutu(el('div', { c: 'liste' }, X)); k.style.padding = '4px 18px'; return k; };
  koy(önce.length ? sr(önce) : null, yk, sonra.length ? sr(sonra) : null, A_.maçK(), kupaK(), el('small', { style: 'padding:0 8px' }, 'Skorda önce Sakaryaspor yazar. Takımlar gerçek, hafta sırası oyunun kendi çekimi.')); requestAnimationFrame(() => { const e = ana.querySelector('.şimdi'); if (e && önce.length > 2) ana.scrollTop = e.offsetTop - Math.max(150, ana.clientHeight * .3); });
}

/* kupada geçilen turlar ve sıradaki eşleşme */
function kupaK() {
  const k = d.kupa; if (!k) return null; const L = k.geçmiş.map(g => el('div', {}, el('span', { c: 'ad' }, g.rakip, el('small', {}, KUPA[g.tur][0])), el('span', { c: 'sağ' }, `${g.a}-${g.b}${g.pen ? ' (p)' : ''}`), el('i', { c: 'rz ' + (g.geç ? 'G' : 'M') }, g.geç ? 'T' : 'E')));
  if (!k.bitti) L.push(el('div', {}, el('span', { c: 'ad' }, k.rakip, el('small', {}, `${KUPA[k.tur][0]}, ${k.hafta + 1}. haftadan önce`)), el('small', {}, k.tur == KUPA.length - 1 ? 'Tarafsız' : k.ev ? 'Evimizde' : 'Deplasman'))); return kutu(bş('kupa', 'Türkiye Kupası', k.bitti ? el('small', {}, k.bitti == 'kazandı' ? 'Kupa bizim!' : 'Elendik') : null), el('div', { c: 'liste' }, L));
}

/* ---------- Kadro ----------
   Sahadaki oyuncuya dokununca küçük menüde yerine en yatkın yedekler çıkar, tek dokunuşla girerler. Oyuncu seçiliyken sahadaki başka birine dokunulursa yer değiştirirler. */
let seçili = null, dizAçık = false; const kadroDeğişti = () => { seçili = null; dizAçık = false; kaydet(); çiz(1); };
function takas(a, b) { /* a, b: kadro sıraları; en az biri ilk on birde */
  const x = d.onbir.indexOf(a), y = d.onbir.indexOf(b); if (x < 0 && y < 0 || (x < 0 && !hazır(d.kadro[a])) || (y < 0 && !hazır(d.kadro[b]))) { seçili = b; return çiz(1); } if (x >= 0) d.onbir[x] = b; if (y >= 0) d.onbir[y] = a; kadroDeğişti();
}
/* o mevkiye yatkınlık sırası: güç, mevki uyumu ve enerji */
const yatkın = (m, i) => { const o = d.kadro[i]; return formda(o) * uyum(o, m) * (.86 + .14 * o.en / 100); };
const çizgiler = '<svg viewBox="0 0 358 468" preserveAspectRatio="none" aria-hidden="true"><g fill="#fff" opacity=".035">' + [0, 2, 4, 6].map(i => `<rect y="${i * 58.5}" width="358" height="58.5"/>`).join('') + '</g><g fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6"><path d="M0 234h358"/><circle cx="179" cy="234" r="50"/><path d="M89 0v64h180V0M133 0v24h92V0M89 468v-64h180v64M133 468v-24h92v24M145 64a40 40 0 0 0 68 0M145 404a40 40 0 0 1 68 0"/></g></svg>';
/* sahadaki yer, yüzde olarak: [soldan, üstten] */
const yeri = ([, x, z]) => [50 + Math.sign(z) * Math.abs(z) ** .76 * 42, 90.5 - x * 104]; /* ortadaki ikililer adları sığsın diye biraz açılır */
const miniSaha = (diz, on) => `<svg viewBox="0 0 72 85" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="1.2"><rect x="1" y="1" width="70" height="83" rx="8"/><path d="M1 42.5h70M22 84v-11h28v11M22 1v11h28V1"/></g><g fill="${on ? '#0c9a4c' : '#8dffbd'}">${DİZİLİŞ[diz].map(([, x, z]) => `<circle cx="${(36 + z * 28).toFixed(1)}" cy="${(79 - x * 86).toFixed(1)}" r="3.5"/>`).join('')}</g></svg>`;
const notOrt = () => { const L = d.onbir.map(i => ortNot(d.kadro[i])).filter(Boolean); return L.length ? (L.reduce((a, b) => a + b) / L.length).toFixed(1).replace('.', ',') : '-'; };
function kadroS() {
  const sakN = d.kadro.filter(o => o.sk).length, D = DİZİLİŞ[d.diz], sıra = d.onbir.indexOf(seçili), alan = el('div', { style: 'position:relative' }), saha = el('div', { id: 'saha2', c: sıra >= 0 ? 'sç' : '', h: çizgiler, onclick: e => { if (seçili != null && !e.target.closest('button')) { seçili = null; çiz(1); } } }); alan.append(saha);
  saha.append(...D.map((y, n) => { const i = d.onbir[n], o = d.kadro[i], u = uyum(o, y[0]), [sol, üs] = yeri(y), b = el('button', { c: (seçili == i ? 'seçili' : '') + (o.en < 60 ? ' yrg' : ''), 'aria-label': `${o.ad}, ${o.no} numara, ${MEVKİ[y[0]]}, güç ${Math.round(o.g * u)}`, onclick: () => (seçili == null ? (seçili = i, dizAçık = false, çiz(1)) : seçili == i ? (seçili = null, çiz(1)) : takas(seçili, i)), h: BF(o.no) + `<span>${o.kısa}<b>${Math.round(o.g * u)}</b></span>${u < 1 ? '<i class="yv_"></i>' : ''}` }); b.style.left = sol + '%'; b.style.top = üs + '%'; return b; }));
  if (sıra >= 0) {
    const o = d.kadro[seçili], m = D[sıra][0], [, üs] = yeri(D[sıra]), Y = d.kadro.map((_, i) => i).filter(i => !d.onbir.includes(i) && hazır(d.kadro[i])).sort((a, b) => yatkın(m, b) - yatkın(m, a)).slice(0, 3), P = el('div', { c: 'açılır', style: `left:8px;right:8px;${üs < 52 ? `top:${üs + 11}%` : `bottom:${100 - üs + 10}%`}` },
      el('div', { c: 'kb', style: 'padding:0 8px 9px' }, el('b', {}, `${o.kısa} yerine`), el('small', {}, MEVKİ[m])), Y.length ? Y.map((i, n) => { const q = d.kadro[i]; return el('button', { c: 'yerine' + (n ? '' : ' ilk'), onclick: () => takas(seçili, i) }, el('span', { style: 'line-height:0', h: BF(q.no) }), el('span', { c: 'ad' }, q.kısa, el('small', {}, `${MEVKİ[q.m]}, enerji %${Math.round(q.en)}`)), el('b', {}, '' + Math.round(q.g * uyum(q, m))), el('i', { h: ik('transfer') })); }) : el('p', { c: 'not' }, 'Hazır yedeğin yok.'), el('div', { c: 'iki2', style: 'margin-top:8px' }, düğ('iki', 'kisi', 'Oyuncu bilgisi', () => oyuncuS(o)), düğ('iki', 'kisiler', 'Bütün yedekler', () => yedekS(m)))); alan.append(P);
  }
  if (dizAçık) alan.append(el('div', { c: 'açılır', style: 'left:0;right:0;top:0' }, el('div', { c: 'dizS', role: 'group', 'aria-label': 'Diziliş' }, Object.keys(DİZİLİŞ).map(x => el('button', { 'aria-pressed': String(x == d.diz), onclick: () => { d.diz = x; d.onbir = onBir(d.kadro, x); kadroDeğişti(); }, h: miniSaha(x, x == d.diz) + x }))), seg('Oyun anlayışı', OYUNL, d.oyun, v => { d.oyun = v; kaydet(); çiz(1); })));
  const sat = i => { const o = d.kadro[i]; return el('button', { c: seçili == i ? 'seçili' : '', onclick: () => oyuncuS(o) }, el('span', { style: 'line-height:0', h: BF(o.no) }), el('span', { c: 'ad' }, o.ad, el('small', o.ceza || o.sk ? { style: 'color:#ffb3ac' } : {}, MEVKİ[o.m] + (o.ceza ? ', cezalı' : '') + (o.sk ? ', ' + sakatYazı(o) : '') + (o.kira ? ', kiralık' : ''))), enÇ(o.en), el('span', { c: 'sağ', style: 'width:26px;text-align:right' }, '' + o.g)); };
  const yed = d.kadro.map((_, i) => i).filter(i => !d.onbir.includes(i)).sort((a, b) => d.kadro[b].g - d.kadro[a].g), yk = kutu(bş('degis', 'Yedekler', el('small', {}, `${yed.length} oyuncu`)), el('div', { c: 'liste' }, yed.map(sat))), bekle = seçili != null && sıra < 0;
  koy(şerit([[Math.round(kadroGüç(d.kadro, d.onbir, d.diz)), 'Güç'], ['%' + moral(d), 'Moral'], [notOrt(), 'Maç notu'], ['%' + Math.round(d.onbir.reduce((a, i) => a + d.kadro[i].en, 0) / 11), 'Enerji']]),
    bekle ? el('div', { c: 'sat' }, el('i', { h: ik('degis') }), el('span', {}, `${d.kadro[seçili].kısa} kimin yerine girsin?`), el('button', { c: 'kck', 'aria-label': 'Vazgeç', onclick: () => { seçili = null; çiz(1); }, h: ik('carpi') })) : el('div', { c: 'kdü' }, el('button', { id: 'dizB', 'aria-expanded': String(dizAçık), onclick: () => { dizAçık = !dizAçık; seçili = null; çiz(1); }, h: `<span>${d.diz}</span>` + ik(dizAçık ? 'yukari' : 'asagi') }), el('button', { onclick: () => { d.onbir = onBir(d.kadro, d.diz); kadroDeğişti(); }, h: ik('yildiz') + '<span>En iyi on biri kur</span>' })), alan, el('div', { c: 'iki2' }, düğ('iki', 'antrenman', 'Antrenman', () => gitS('antrenman')), düğ('iki', 'saglik', `Sağlık${sakN ? ` (${sakN})` : ''}`, () => gitS('sağlık'))), yk,
    el('p', { c: 'not', h: ik('bilgi') + '<span>Sarı sayı yorgun oyuncu, sarı nokta kendi mevkisinde oynamayan. Oyuncular oynadıkça gelişir, çubuğu oyuncunun sayfasında.</span>' }));
}
const OYUNL = [['savunma', 'Savunma'], ['dengeli', 'Dengeli'], ['hücum', 'Hücum']];
/* bir oyuncunun sayfası: bilgileri, gelişimi, satış, ilk on bire alma */
function oyuncuS(o) {
  const i = d.kadro.indexOf(o), ilkte = d.onbir.includes(i);
  E_.sayfa(E_.kimlik(o, `${MEVKİ[o.m]}, ${o.yaş} yaşında, ${o.no} numara`), G_.satır(o), E_.bizimBilgi(o), el('small', {}, `Bu sezon ${o.gol} gol, ${o.asist} asist, ${o.sarı} sarı kart. Enerji %${Math.round(o.en)}. ${E_.potY(o)}.`), ilkte ? null : o.sk ? el('p', { c: 'not kötü', h: ik('saglik') + `<span>${o.sk.y}. ${o.sk.t == 'sezon' ? 'Bu sezon oynayamaz.' : `${o.sk.h} hafta oynayamaz.`}</span>` }) : o.ceza ? el('p', { c: 'not kötü', h: ik('uyari') + '<span>Cezalı, sıradaki maçta oynayamaz.</span>' }) : düğ('ana', 'degis', 'İlk on bire al', () => { E_.kapa(); seçili = i; dizAçık = false; çiz(1); ana.scrollTo({ top: 0, behavior: 'smooth' }); }),
    bitiyor(d, o) ? düğ('iki', 'imza', 'Sözleşmesi bitiyor, uzat', () => C_.uzatS(o)) : null, E_.satışDüğ(o, () => oyuncuS(o)));
}
function yedekS(m) {
  const L = d.kadro.map((_, i) => i).filter(i => !d.onbir.includes(i)).sort((a, b) => hazır(d.kadro[b]) - hazır(d.kadro[a]) || yatkın(m, b) - yatkın(m, a)); E_.sayfa(el('div', { style: 'padding-right:52px' }, el('h2', { style: 'font-size:20px' }, `${d.kadro[seçili].kısa} yerine`), el('small', {}, `${MEVKİ[m]} için en yatkından başlayarak`)), el('div', {}, L.map(i => { const q = d.kadro[i]; return el('button', { c: 'yerine', disabled: !hazır(q), onclick: () => { E_.kapa(); takas(seçili, i); } }, el('span', { style: 'line-height:0', h: BF(q.no) }), el('span', { c: 'ad' }, q.ad, el('small', {}, `${MEVKİ[q.m]}, ${q.ceza ? 'cezalı' : q.sk ? sakatYazı(q) : `enerji %${Math.round(q.en)}`}`)), el('b', {}, '' + Math.round(q.g * uyum(q, m))), el('i', { h: ik('transfer') })); })));
}
function ayarS() {
  const sat = (i, h, sağ, ...ç) => el('div', { c: 'ays' }, el('i', { h: ik(i) }), el('b', {}, h), typeof sağ == 'string' ? el('small', {}, sağ) : sağ || el('span'), ç.length ? el('div', { c: 'alt' }, ç) : null), git = (i, h, alt, iş) => el('button', { c: 'ays', onclick: iş }, el('i', { h: ik(i) }), el('div', {}, el('b', {}, h), alt ? el('small', {}, alt) : null), el('i', { c: 'ok_', h: ik('ileri') })), zn = Math.max(0, ZOR.findIndex(q => q[0] == d.zorluk)), yaz = (k, v) => { d[k] = v; kaydet(); çiz(1); };
  koy(el('button', { c: 'ays hc', onclick: hocaAç }, H.küçük(44), el('div', {}, el('b', {}, d.hoca?.ad || 'Hocanı yap'), el('small', {}, 'Yüzünü, kıyafetini, adını değiştir')), el('i', { c: 'ok_', h: ik('ileri') })), sat('hedef', 'Zorluk', el('span', { c: 'kil', h: `<span>${ZOR[zn][1]}</span>` + ik('kilit') })), sat('sure', 'Maç süresi', 'iki yarı toplam', seg('Maç süresi', SÜR, d.devre, v => yaz('devre', v))), sat('yan', 'Maç ekranı', d.yan !== false ? 'yan: televizyondaki gibi' : 'dik: kaleye doğru', seg('Maç ekranı', [[true, 'Yan'], [false, 'Dik']], d.yan !== false, v => yaz('yan', v))), sat(d.ses !== false ? 'ses' : 'sessiz', 'Tribün sesi', 'beste, davul, ıslık', seg('Tribün sesi', SESL, d.ses !== false ? düzey() : 0, v => { if (v) d.sesD = v; yaz('ses', !!v); })),
    git('okul', 'Öğretici', 'Neresi ne işe yarar, hangi tuş ne yapar', () => rehberAç()), git('alev', 'Tribün şovunu izle', 'Önemli maçlardaki seremoni ve koreografi', () => oyna({ ev: BİZ, dep: d.liste.find(t => t != BİZ), ad: 'Prova', prova: 1 + (Math.random() * 1000 | 0) })),
    d.geçmiş.length ? kutu(bş('gecmis', 'Geçmiş sezonlar'), geçmişL()) : null, matchMedia('(hover:hover)').matches ? kutu(bş('tus', 'Klavye'), el('p', {}, 'Oklar koşturur, Shift depar, boşluk şut, J pas, K ara pas, U ve I havadan.')) : null,
    düğ('iki', 'ev', 'İlk ekrana dön', çıkış), evet(düğ('iki teh', 'sil', 'Kariyeri sil, baştan başla'), 'Emin misin? Silmek için bir daha dokun', silBaştan), el('div', { c: 'altad' }, oyunAdı(), el('small', {}, 'Sakarya’dan gündem ve Creart Media’nın katkılarıyla')));
}
const geçmişL = () => el('div', { c: 'liste ekL' }, d.geçmiş.map(g => el('div', {}, el('span', { c: 'ad' }, sezonAdı(g.yıl), el('small', {}, `${g.lig}, ${g.yer}. sıra${g.avr ? `. ${AVR[g.avr[0]].ad}: ${g.av ? 'şampiyon' : FAZ[g.avr[1]]}` : ''}`)), el('span', { c: 'sağ' }, { çıktı: 'Yükseldi', düştü: 'Düştü', şampiyon: 'Şampiyon', kaldı: 'Kaldı' }[g.son]))));

/* ---------- Maç ---------- */
const karma = s => { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) | 0; return h; };
function maçAyarı(s) {
  const bizEv = s.ev == BİZ, rk = bizEv ? s.dep : s.ev, t = T(rk), h = karma(rk + d.yıl), diz = Object.keys(DİZİLİŞ)[Math.abs(h) % 12], RK = kadroKur((s.güçR ?? t.güç) - .6, zar(h)), RO = onBir(RK, diz), F = rakipForma(t);
  const biz = DİZİLİŞ[d.diz].map(([m], i) => { const o = d.kadro[d.onbir[i]]; return { no: o.no, m, g: maçGüç(d, o, m), k: d.onbir[i], en: o.en }; }), rak = DİZİLİŞ[diz].map(([m], i) => { const o = RK[RO[i]]; return { no: o.no, m, g: o.g * uyum(o, m), k: RO[i], en: 100 }; });
  const bm = s.öğret ? null : s.prova ? { ad: 'Seremoni ve koreografi', olay: 0 } : büyükMaç(d, s), koreo = bm && bizEv && !s.tarafsız, vakit = s.öğret ? 'gündüz' : d.aşama == 'po' || s.kupa || s.avr || bm ? 'gece' : ['gündüz', 'akşam', 'gündüz', 'gece'][Math.abs(d.hafta + d.yıl) % 4], dolu = 1, evi = T(s.ev), form = [{ r1: '#0c8a45', r2: '#121715', desen: 1, şort: '#121715', çorap: '#0c8a45', kaleci: '#ff7a1a' }, F]; if (F.sarı) form.hakem = '#e85fa0';
  return { ayar: { takım: [{ ad: BİZ, oyuncu: biz, diz: d.diz, oyun: d.oyun }, { ad: rk, oyuncu: rak, diz, oyun: (s.güçR ?? t.güç) > güçOku(d, BİZ) + 4 ? 'hücum' : (s.güçR ?? t.güç) < güçOku(d, BİZ) - 5 ? 'savunma' : 'dengeli' }], ev: bizEv ? 0 : 1, devre: s.öğret ? 1e7 : d.devre * 60 * .85, /* oyun yavaş aksa da maç süresi aynı kalır */ zorluk: d.zorluk, sevinç: sevinçAl, eleme: !!s.eleme, ilk: s.ilk ? (bizEv ? s.ilk : [s.ilk[1], s.ilk[0]]) : null, tohum: (Math.random() * 1e9) | 0, vr: VARmı(d, s), yanılma: window.HAKEM || 1 },
    stat: { biz: bizEv && !s.tarafsız, vakit, kar: s.öğret ? null : karMı(d, s), dolu, renk: s.tarafsız ? ['#8a97a0', '#e9eef0'] : [evi.r1, evi.r2], yazılar: bizEv && !s.tarafsız ? ['SAKARYASPOR', 'FUTBOL USTASI', 'YEŞİL SİYAH', '1965', 'TATANGALAR', 'TRİBÜNDEN SAHAYA', 'SAKARYA 54', 'ADAPAZARI'] : s.tarafsız ? [s.avr ? 'AVRUPA FİNALİ' : s.kupa ? 'KUPA FİNALİ' : 'PLAY-OFF FİNALİ', büyük(s.ev), 'FUTBOL USTASI', büyük(s.dep)] : [büyük(rk), 'FUTBOL USTASI', T(rk).kısa, 'TRİBÜNDEN SAHAYA'], koreo: koreo ? { no: s.prova ? s.prova : Math.abs(karma(rk + d.yıl + d.hafta)) } : null },
    /* büyük maç: seremoni, koreografi; bazen sahaya yabancı madde atılır ve oyun durur */
    büyük: bm && { ad: bm.ad, koreo: !!koreo }, madde: bm && Math.random() < bm.olay ? 12 + Math.random() * 62 : 0,
    forma: form, RK, RO, kısa: [T(BİZ).kısa, t.kısa], renk: [['#0c8a45', '#121715'], [F.r1, F.r2]], haritaR: uzak(F.r1, '#0a3d1f') < 90 ? '#ffffff' : F.r1 };
}
/* yarım kalan maç: sayfa maçın ortasında kapanırsa aynı skor ve dakikadan sürer */
const YRM = 'sakaryaspor-mac', maçNo = s => [d.yıl, d.lig, d.aşama, d.hafta, s.kupa ? 'k' : '', s.ad, s.ev, s.dep].join('|');
const yarımOku = s => { try { const y = JSON.parse(localStorage.getItem(YRM)); return y && y.no == maçNo(s) && (y.m || y.b || y.t) ? y : null; } catch { return null; } };
function yarımSil() { try { localStorage.removeItem(YRM); } catch {} }
const yarımD = m => { const s = [0, 45, 90, 105][m.bölüm - 1] + m.dk, e = [45, 90, 105, 120][m.bölüm - 1]; return m.seri ? 'penaltılar' : m.dev ? 'devre arası' : `${Math.min(e, Math.floor(s) + 1)}. dakika`; }, tahtaD = t => (t.faz == 'pen' ? 'penaltılar' : t.faz == 'devre' ? 'devre arası' : `${Math.floor(t.dk) + 1}. dakika`), yarımS = (s, k) => (s.ev == BİZ ? k : [k[1], k[0]]).join(' - ');
/* maçtaki kadro geri konur; o arada oyuncu satıldıysa yalnız skor ve dakika sürer */
const yarımKadro = y => { const v = y.onbir?.every((k, i) => d.kadro[k]?.id == y.id[i]); if (v) Object.assign(d, { onbir: [...y.onbir], diz: y.diz, oyun: y.oyun }); return v; };
/* 3D'de bitmiş ama sonucu işlenmemiş maç */
function yarımBitir(s, y) { const v = yarımKadro(y), oynayan = new Set(d.onbir); if (v) for (const k of y.oyn) oynayan.add(k); bittiF(s, oynayan)(y.b); }
/* sakat hâliyle oynamaya devam ettiyse sakatlığı büyür */
const sakatS = q => (q ? { k: q.k, sk: q.zor ? zorla(q.sk) : q.sk } : null);
const bittiF = (s, oynayan) => r => {
  if (!r) return s.öğret ? geçiciBitir() : çiz(); /* maçın kalanı canlı tahtada sürer */ if (r.yarım) return hızlıGeç(s, yarımOku(s)); if (!s.öğret && !s.prova) yarımSil(); const [a, b] = r.skor, gol = r.goller.filter(g => g.t == 0 && !g.kk).map(g => g.k), asist = r.goller.filter(g => g.t == 0 && g.asistK != null).map(g => g.asistK);
  işle(s, [a, b], { oynayan: [...oynayan], gol, asist, sarı: r.kart.filter(k => k.t == 0 && k.tür == 'sarı').map(k => k.k), kırmızı: r.kart.filter(k => k.t == 0 && k.tür == 'kırmızı').map(k => k.k), pay: r.pay, sakat: sakatS(r.sakat) }, r.pen == null ? null : r.pen == 0, { oynandı: true, madde: !!r.madde, hakem: r.hakem, kar: !!r.kar });
};
async function oyna(s, y = null) {
  /* iPhone sesi yalnız dokunuşun içinde açar: ses motoru "Maça çık" tıkında açılır, beste maç ekranı gelince yavaşça yükselir */
  sesEl ??= besteKutusu(); sesEl.onended = null; ara = 0; if (d.ses !== false) katAç(); sonraki(sesEl);
  const bk = el('div', { id: 'yk' }, oyunAdı(), el('b', {}, 'Maç yükleniyor'), el('i')); document.body.append(bk); let E; try { E = await ekranYükle(); } catch (e) { console.error(e); bk.replaceChildren(el('b', {}, 'Maç yüklenemedi'), el('small', {}, 'İnternetini kontrol edip bir daha dene.'), el('button', { c: 'ana', onclick: () => { bk.remove(); if (s.öğret) geçiciBitir(); } }, 'Tamam')); return; } bk.remove();
  const yk = y && yarımKadro(y), A = maçAyarı(s), oynayan = new Set(d.onbir), kim = { onbir: [...d.onbir], id: d.onbir.map(k => d.kadro[k].id), diz: d.diz, oyun: d.oyun }, no = maçNo(s); kr.hidden = true; if (y) { A.yarım = { ...y, oy: yk }; A.madde = 0; }
  A.sakla = s.öğret || s.prova || geçici ? null : v => localStorage.setItem(YRM, JSON.stringify({ no, ...kim, ...v, oyn: [...oynayan] }));
  A.ses = d.ses !== false; A.düzey = düzey(); A.sesEl = sesEl; A.sonraki = sonraki; A.beste = n => BESTE[n]?.[1]; A.haram = HARAM; A.üçlü = a => { a.no = ÜÇLÜ; a.koy(BESTE[ÜÇLÜ][0], sıra.length ? BESTE[sıra.at(-1)][0] : 0); }; A.prova = !!s.prova; A.öğret = s.öğret || null; A.geriDüştü = () => (ara = 0); A.yan = d.yan !== false; A.ders = !s.öğret && !d.geçmiş.length && d.hafta < 3; A.adı = k => d.kadro[k]; A.sesDeğişti = v => { d.ses = v; kaydet(); }; A.yedek = m => d.kadro.map((o, k) => ({ o, k })).filter(({ o, k }) => !oynayan.has(k) && hazır(o)).map(({ o, k }) => ({ no: o.no, asıl: o.m, m: m || o.m, g: maçGüç(d, o, m), k, en: o.en })).sort((a, b) => b.g - a.g); A.girdi = (çık, gir) => oynayan.add(gir);
  if (!s.öğret && !s.prova) { A.sakat = y ? null : maçSakatı(d); A.konuş = devreKonuş; }
  A.bitti = bittiF(s, oynayan);
  E.maçEkranı(A);
}
/* devre arası: tahta da 3D maç da bunu açar */
const devreKonuş = q => konuşmaAç({ ...q, d, BF, resim: () => H.resim(), bitti: r => { kaydet(); q.bitti(r); } });
/* kupada rakip yedek ağırlıklı çıkar */
const gu = (s, t) => (t != BİZ && s.güçR ? s.güçR : güçOku(d, t));
/* "Hızlı geç": maç canlı tahtada akar (tahtaekran.js). Y: yarıda kalan maç, tahtadan (Y.t) ya da 3D'den (Y.m) */
/* gol sevinçleri karışık sırayla gelir, hepsi bitmeden aynısı tekrarlanmaz. Sıra kayıtta durur */
const sevinçAl = () => { if (!d.sevS?.length) d.sevS = SEVİNÇ.map((_, i) => i).sort(() => Math.random() - .5); return d.sevS.pop(); };
const TAHTAZ = { çaylak: -3, amatör: -1.4, pro: .4, yıldız: 1.4, dünya: 2.4, efsane: 3.4, usta: 4.4 }; /* tahtada zorluk, rakibin gücüne eklenir */
let tahtaP = null; const tahtaYükle = () => (tahtaP ??= import('./tahtaekran.js').catch(e => { tahtaP = null; throw e; }));
async function hızlıGeç(s, Y = null) {
  /* ses motoru dokunuşun içinde açılır (iPhone kuralı) */ const sesli = d.ses !== false && !geçici; if (sesli) katAç();
  let E; try { E = await tahtaYükle(); } catch (e) { console.error(e); const ö = el('div', { c: 'örtü' }, el('section', { c: 'k' }, el('h2', {}, 'Maç açılamadı'), el('p', {}, 'İnternetini kontrol edip bir daha dene.'), el('button', { c: 'ana', onclick: () => { ö.remove(); çiz(); } }, 'Tamam'))); kr.hidden = false; kr.append(ö); return; }
  const yk = Y && yarımKadro(Y), A = maçAyarı(s), bizEv = s.ev == BİZ, rk = bizEv ? s.dep : s.ev, h = d.hafta, lig = d.aşama == 'lig' && !s.kupa && !s.avr, no = maçNo(s), kim = { onbir: [...d.onbir], id: d.onbir.map(k => d.kadro[k].id), diz: d.diz, oyun: d.oyun }, r = zarla(d), k_ = (k, m) => { const o = d.kadro[k]; return { k, no: o.no, kısa: o.kısa, yaş: o.yaş, g: maçGüç(d, o, m), en: o.en }; };
  /* öteki maçlar baştan oynanır, golleri dakikasında düşer */
  const ö = !lig ? null : Y?.ö || d.haftalar[h].map(([e, k]) => { if (e == BİZ || k == BİZ) return null; const sk = hızlıMaç(güçOku(d, e), güçOku(d, k), r); return { s: sk, G: sk.flatMap((n, i) => Array.from({ length: n }, () => [1 + (r() * 90 | 0), i])).sort((a, b) => a[0] - b[0]) }; }), sıraM = lig ? d.haftalar[h].map((_, j) => j).filter(j => ö[j]) : [];
  const canlı = (sk, L) => { const S = [...d.sonuç]; S[h] = d.haftalar[h].map((_, j) => (ö[j] ? L[sıraM.indexOf(j)] : bizEv ? sk : [sk[1], sk[0]])); return tablo(d.liste, d.haftalar, S); };
  const m = Y?.m || (Y?.t && !yk ? { ...Y.t, düz: 1, goller: [], kart: [], ist: null } : null), G_ = [0, 45, 90, 105], sakat = Y ? (yk ? Y.sakat || Y.t?.sakat || null : null) : maçSakatı(d), oy = A.ayar.takım[0].oyuncu.map(p => ({ ...k_(p.k), g: p.g })); let baş = null, hak = 5;
  if (m) {
    if (yk && Y.d) for (const [i, q] of Y.d) { oy[i] = { ...k_(q.k), g: q.g }; hak--; } if (yk && Y.kon) for (const q of Y.kon.S) { const p = oy.find(p => p.k == q.k); if (p) p.g += q.dg; } const top = m.ist?.top?.[0] + m.ist?.top?.[1] > 1 ? m.ist.top.map(x => x * 45 / (m.ist.top[0] + m.ist.top[1]) + .5) : [1, 1], i = m.ist;
    baş = { skor: m.skor, bölüm: m.seri ? 4 : m.dev ? m.bölüm + 1 : m.bölüm, dk: m.seri ? 121.5 : m.düz ? m.dk : m.dev ? G_[m.bölüm] : G_[m.bölüm - 1] + Math.min(m.dk, 45), goller: m.goller, kart: m.kart, oy: yk ? m.oy : null, hak, topS: top, oyn: yk ? Y.oyn : [], ist: i ? { şut: [...i.şut], isabet: [...i.isabet], xg: i.şut.map((n, t) => i.isabet[t] * .2 + (n - i.isabet[t]) * .05), top: top.map(x => Math.round(100 * x / (top[0] + top[1]))), korner: [...i.korner], faul: [...i.faul] } : null };
  }
  const içeride = new Set(oy.map(p => p.k)), oynadı = new Set(baş ? [...d.onbir, ...(baş.oyn || [])] : []), F = A.forma[1], sakla = v => { try { localStorage.setItem(YRM, JSON.stringify({ no, ...kim, ö, madde: Y?.madde, t: v })); } catch {} };
  const evi = T(s.ev), ton = s.tarafsız || bizEv ? null : parlak(evi.r1) > 60 ? evi.r1 : parlak(evi.r2) > 60 ? evi.r2 : '#5d6a63'; sekme = 'maç'; çiz(); if (sesli) { sesEl ??= besteKutusu(); ara = 0; }
  const M = E.tahtaAç({ kr, arka: sesli ? arkaSes({ a: sesEl, sonraki, düzey: düzey(), dep: !bizEv && !s.tarafsız }) : null, sol: bizEv ? 0 : 1, ad: [BİZ, rk], kısa: A.kısa, forma: [BF(), maçForma(rk)], renk: [['#0c9a4c', '#ffffff', '#f2a51f'], [F.r1, uzak(F.r1, F.r2) < 70 ? '#ffffff' : F.r2, F.kaleci]], resim: bizEv && !s.tarafsız ? 'ev' : 'dep', ton, konuş: devreKonuş, alt: lig ? `${LİG[d.lig].kısa}, ${s.ad}` : s.ad, BF,
    kayıt: yk && Y.t || null, ayar: d.tahta || {}, ayarYaz: (k, v) => { d.tahta = { ...d.tahta, [k]: v }; kaydet(); }, sakla, çık: () => çiz(),
    öteki: lig ? sıraM.map(j => ({ e: d.haftalar[h][j][0], d: d.haftalar[h][j][1], G: ö[j].G })) : null, durum: lig ? (sk, L) => ({ yer: canlı(sk, L).findIndex(x => x.t == BİZ) + 1 }) : null, tablo: lig ? (sk, L) => puanTablo(canlı(sk, L)) : null,
    kur: { biz: { oy, yedek: d.kadro.map((o, k) => k).filter(k => !içeride.has(k) && !oynadı.has(k) && hazır(d.kadro[k])).map(k => ({ ...k_(k), m: d.kadro[k].m })), diz: d.diz, oyun: d.oyun }, rak: { oy: A.ayar.takım[1].oyuncu, yedek: A.RK.map((o, k) => ({ ...o, k })).filter(o => !A.RO.includes(o.k)), diz: A.ayar.takım[1].diz, güç: gu(s, rk) + (TAHTAZ[d.zorluk] || 0) }, ev: s.tarafsız ? null : bizEv ? 0 : 1, eleme: !!s.eleme, ilk: A.ayar.ilk, vr: A.ayar.vr, sakat, tohum: r() * 1e9 | 0, baş, adı: k => d.kadro[k]?.kısa || '' },
    bitti: t => { const q = t.sonuç(); yarımSil(); işle(s, q.skor, { oynayan: q.oynayan, gol: q.gol, asist: q.asist, sarı: q.sarı, kırmızı: q.kırmızı, pay: q.pay, sakat: sakatS(q.sakat) }, q.pen, { madde: !!Y?.madde, hakem: q.hakem, kar: !!Y?.kar, öteki: ö?.map(x => x && x.s) }); } });
  if (window.kt) kt.th = M;
}
/* sk: [biz, rakip]; pen: seriyi biz mi kazandık, oynanmadıysa null; ek: {oynandı, madde} */
function işle(s, sk, bilgi, pen, ek = {}) {
  const bizEv = s.ev == BİZ, ev = bizEv ? sk : [sk[1], sk[0]], h = d.hafta, bm = büyükMaç(d, s), rkG = gu(s, bizEv ? s.dep : s.ev), öncekiG = gelişimÖnce(d), gv = d.güven; let penS = null, son = null, tur = null, av = null;
  if (s.eleme && ev[0] + (s.ilk?.[0] || 0) == ev[1] + (s.ilk?.[1] || 0)) { penS = pen ?? zarla(d)() < .5; }
  const fark = sk[0] - sk[1], sonuç = fark || (penS == null ? 0 : penS ? 1 : -1), aşama = d.aşama, w = maçAkış(d, s, sk, bilgi, { fark, oynandı: ek.oynandı, büyük: bm ? 1 : 0 });
  if (s.kupa) { const t = d.kupa.tur; tur = kupaBitir(d, ev, penS == null ? null : penS == bizEv); if (tur) işlem(d, `Türkiye Kupası, ${KUPA[t][0]}`, KUPA[t][2]); } else if (s.avr) av = avrBitir(d, ev, penS == null ? null : penS == bizEv); else if (d.aşama == 'lig') haftaBitir(d, ev, ek.öteki); else son = poBitir(d, ev, penS == null ? null : penS == bizEv);
  const hb = (av ? araAkış : haftaAkış)(d, { ev: bizEv, fark: sonuç, tarafsız: s.tarafsız, büyük: !!bm, kupa: !!s.kupa, avrupa: !!av, güçF: rkG - güçOku(d, BİZ) }, { aşama, hafta: h, tur, av, hakem: ek.hakem, kar: ek.kar }); if (ek.madde && bizEv && !s.tarafsız) { işlem(d, 'Saha olayı cezası', -.35e6 * ÖLÇÜ(d)); hb.ceza = 1; } d.güvenF = d.güven - gv; kovBak(d); const gl = gelişimSonra(d, öncekiG), R = ek.oynandı ? röportaj(d, { fark: sonuç > 0 && !fark ? 1 : sonuç < 0 && !fark ? -1 : fark, büyük: bm, gol: bilgi.gol, madde: ek.madde }) : []; kaydet(); kutuDoldur();
  E_.röportajS(R, () => haftaS(s.kupa || av || d.po && h == d.hafta ? null : h, { s, ev, sk, bilgi, penS, son, tur, av, ...w, gl }, hb), `${s.ev} ${ev[0]}-${ev[1]} ${s.dep}`);
}
const sakatSöz = o => (o.sk ? (o.sk.t == 'sezon' ? `${o.sk.y}, sezonu kapattı` : `${o.sk.y}, ${o.sk.h} hafta yok`) : 'sakatlandı');
/* maç ya da hafta bitince görülen ekran */
function haftaS(h, m, hb) {
  sekme = 'maç'; kr.hidden = false; kr.classList.remove('evde'); başlıkKoy(m ? 'Maç sonu' : `${h + 1}. hafta`, m ? m.s.ad : 'Hafta bitti'); alt.replaceChildren(); const Ç = [];
  if (m) { const g = {}; for (const i of m.bilgi.gol) g[i] = (g[i] || 0) + 1; const G = Object.entries(g).map(([i, n]) => `${d.kadro[i].kısa}${n > 1 ? ` (${n})` : ''}`), k = kutu(karşı(m.s.ev, m.s.dep, `${m.ev[0]} - ${m.ev[1]}`, 1), G.length ? el('p', { style: 'text-align:center' }, 'Gollerimiz: ' + G.join(', ')) : null, m.s.ilk ? el('small', { style: 'text-align:center' }, `Toplam skor ${m.ev[0] + m.s.ilk[0]} - ${m.ev[1] + m.s.ilk[1]}`) : null, m.penS != null ? el('p', { style: 'text-align:center' }, m.penS ? 'Penaltılarla biz geçtik!' : 'Penaltılarda kaybettik.') : null, m.son != null ? el('h2', { style: 'text-align:center' }, m.son ? (d.aşama == 'bitti' ? 'Finali kazandın!' : 'Tur atladın!') : 'Play-off\'tan elendin') : null, m.tur != null ? el('h2', { style: 'text-align:center' }, m.tur ? (d.kupa.bitti == 'kazandı' ? 'Türkiye Kupası bizim!' : `Kupada tur atladın! Sıradaki rakip ${d.kupa.rakip}`) : 'Kupadan elendin') : null, m.av?.söz ? el('h2', { style: 'text-align:center' }, m.av.söz) : null, el('div', { c: 'çipler' }, [Math.round(d.güvenF || 0) ? [`Yönetim ${d.güvenF > 0 ? '+' : '−'}${Math.abs(Math.round(d.güvenF))}`, d.güvenF > 0] : null, hb?.para ? [`Bütçe ${hb.para > 0 ? '+' : '−'}${para(Math.abs(hb.para))}`, hb.para > 0] : null, hb?.ceza ? [`Saha olayı cezası −${para(.35e6 * ÖLÇÜ(d))}`, 0] : null].filter(Boolean).map(([y, iyi]) => el('span', { c: 'çip ' + (iyi ? 'iyi' : 'kötü') }, y))), m.sakat ? el('p', { c: 'artan skY', h: ik('saglik') + '<span></span>' }) : null, m.söz ? el('p', { style: 'text-align:center' }, m.söz) : null); if (m.sakat) k.querySelector('.skY span').textContent = `${m.sakat.kısa}: ${sakatSöz(m.sakat)}`; k.style.cssText = 'display:grid;gap:12px'; Ç.push(k); }
  if (m && d.güven < 25 && !d.kovuldu) Ç.push(el('div', { c: 'büyük tehlike' }, el('i', { h: ik('uyari') }), el('div', {}, el('b', {}, 'Koltuğun sallanıyor'), el('small', {}, 'Yönetim barı sıfıra inerse görevine son verilir.'))));
  Ç.push(düğ('ana', 'oyna', m?.gl?.length ? 'Gelişime geç' : d.aşama == 'bitti' ? 'Sezon sonuna geç' : h != null && d.aşama == 'po' ? 'Play-off\'a geç' : 'Devam et', () => (m?.gl?.length ? (G_.gelişimS(m.gl, () => çiz()), ana.scrollTop = 0) : çiz()))); Ç.push(P_.kart('1'), mesajSat() || el('i', { c: 'msjS', hidden: true })); if (hb?.teklif) { const o = d.kadro.find(q => q.id == hb.teklif.id); if (o) Ç.push(kutu(bş('etiket', hb.teklif.k ? 'Kiralık teklifi geldi' : 'Transfer teklifi geldi'), el('p', {}, hb.teklif.k ? `${hb.teklif.t}, ${o.ad} oyuncusunu ${para(hb.teklif.x)} karşılığında kiralamak istiyor.` : `${hb.teklif.t}, ${o.ad} için ${para(hb.teklif.x)} veriyor.`), düğ('iki', 'transfer', 'Teklife bak', () => { E_.bölüm('satış'); sekme = 'transfer'; çiz(); }, { style: 'margin-top:10px' }))); }
  if (h != null) { const L = durum(d), y = L.findIndex(x => x.t == BİZ), i0 = Math.max(0, Math.min(L.length - 5, y - 2)); Ç.push(kutu(bş('fikstur', 'Öteki maçlar'), el('div', { c: 'liste' }, d.haftalar[h].map((x, j) => x.includes(BİZ) ? null : el('div', {}, el('span', { c: 'ad', style: 'text-align:right' }, x[0]), el('span', { c: 'sağ' }, d.sonuç[h][j].join(' - ')), el('span', { c: 'ad' }, x[1]))))), kutu(bş('puan', 'Çevremiz'), (() => { const t = puanTablo(L)[0]; [...t.tBodies[0].rows].forEach((r, i) => (i < i0 || i > i0 + 4) && r.remove()); return t; })())); } else if (m?.av) Ç.push(A_.maçK()); else if (d.po) Ç.push(poK()); else Ç.push(kupaK());
  koy(...Ç); ana.scrollTop = 0;
}

/* ---------- Sezon sonu ---------- */
let kutlandı = 0;
/* sözleşmesi biten oyuncular için son şans */
const bitenK = () => { const B = bitenler(d).filter(o => o.ad != 'Altyapıdan genç'); if (!B.length) return null; const x = B.reduce((a, o) => a + istediği(d, o), 0); return kutu(bş('imza', 'Sözleşmesi bitenler', el('small', {}, `${B.length} oyuncu`)), el('p', {}, `${B.map(o => o.kısa).join(', ')}. Uzatmazsan yeni sezonda takımda olmazlar.`), el('div', { c: 'iki2', style: 'margin-top:12px' }, düğ('iki', 'imza', 'Tek tek bak', () => gitS('sözleşme')), düğ('iki', 'tik', 'Hepsini uzat', () => { for (const o of B) { delete o.sz.k; uzat(d, o, yuv(istediği(d, o) * 1.06), 2); } kaydet(); çiz(1); })), el('small', {}, `Hepsi istediği maaşı alır, iki yıl kalır. Yılda ${para(x * 1.06)}.`)); };
function sezonSonu() {
  const s = sezonSonuç(d), k = LİG[d.lig], şamp = d.yer == 1, iyi = s == 'çıktı' || s == 'şampiyon', gk = [...d.kadro].sort((a, b) => b.gol - a.gol)[0];
  const av = avrHak(d).biz, avY = av ? ` Gelecek sezon ${AVR[av.k].ad}${av.ön ? ' ön elemesindesin' : '\'ndesin'}.` : '', B = s == 'kaldı' && av ? 'Avrupa\'dayız!' : iyi ? (şamp ? 'Şampiyon Sakaryaspor!' : `${k.üstAd}'deyiz!`) : s == 'düştü' ? `${k.altAd}'e düştük` : 'Bu sezon olmadı';
  const Y = s == 'şampiyon' ? 'Süper Lig\'i birinci bitirdin.' : s == 'çıktı' ? (d.poSonuç == 'kazandı' ? `Ligi ${d.yer}. bitirdin, play-off'u kazandın. Gelecek sezon ${k.üstAd}'desin.` : `Ligi ${d.yer}. bitirdin ve direkt çıktın. Gelecek sezon ${k.üstAd}'desin.`) : s == 'düştü' ? `Ligi ${d.yer}. sırada bitirdin.${d.lig[0] == '2' ? ' Kariyer 2. Lig\'de yeniden başlayacak.' : ''}` : d.poSonuç == 'elendi' ? `Ligi ${d.yer}. bitirdin ama play-off'ta elendin.` : `Ligi ${d.yer}. bitirdin.${k.po ? ` Play-off ${k.po[0]} ile ${k.po[1]} arasındaki takımlara.` : ''}`;
  const p = el('section', { c: 'k kutla' }, el('h1', {}, B), el('p', {}, Y + avY)), f = el('div', { h: forma('#0c8a45', '#121715', 1, şamp ? '1' : '') }); f.style.cssText = 'width:120px;margin:0 auto'; if (iyi || av) p.prepend(f);
  koy(p, düğ('ana', 'oyna', `${sezonAdı(d.yıl + 1)} sezonuna başla`, () => { d.haber = sezonAkış(d) || []; kaydet(); kutlandı = 0; çiz(); kutuDoldur(); }), bitenK(), gk.gol ? kutu(bş('mac', 'Sezonun golcüsü'), el('p', {}, `${gk.ad}: ${gk.gol} gol, ${gk.asist} asist`)) : null, d.po ? poK() : null, d.geçmiş.length ? kutu(bş('gecmis', 'Geçmiş sezonlar'), geçmişL()) : null);
  if ((iyi || av) && !kutlandı && !matchMedia('(prefers-reduced-motion:reduce)').matches) { kutlandı = 1; konfeti(); }
}
function konfeti() {
  const c = el('canvas', { c: 'kon' }), g = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight; document.body.append(c); const L = Array.from({ length: 130 }, () => ({ x: Math.random() * W, y: -Math.random() * H, v: 90 + Math.random() * 120, f: Math.random() * 6, r: ['#2bd673', '#ffffff', '#0c8a45', '#121715'][Math.random() * 4 | 0] })); let t0 = 0, son = 0;
  const k = t => { t0 ||= t; const dt = Math.min(.05, (t - (son || t)) / 1000); son = t; g.clearRect(0, 0, W, H); for (const p of L) { p.y += p.v * dt; p.f += dt * 4; g.fillStyle = p.r; g.fillRect(p.x + Math.sin(p.f) * 14, p.y, 9, 3 + Math.abs(Math.cos(p.f)) * 9); } if (t - t0 < 6500) requestAnimationFrame(k); else c.remove(); }; requestAnimationFrame(k);
}

if (d) { onarOnBir(d); delete d.olay; if (!d.kt) haber('hafta'); /* 1.1'den önceki kayıt: kutu ilk mesajlarını alır */ kutuDoldur(); }
/* sayfa kendiliğinden yenilendiyse aynı sekme açılır; yarım maç varsa maç sekmesi */
const DÖN = window.KORU?.dön; let dönY = null; if (DÖN) { KORU.dön = null; if (d && DÖN.y == 'kar') { const s = d.aşama == 'bitti' ? null : sıradaki(d); if (s && !s.bay && yarımOku(s)) dönY = 'Maçın yarıda kaldı, aynı dakikadan sürdürebilirsin.'; else if (SEKME.some(q => q[0] == DÖN.v?.s)) sekme = DÖN.v.s; dönY ??= 'Kaldığın yerden devam ediyorsun.'; } }
window.KORU?.yer('kar', () => ({ s: sekme })); çiz();
/* 1.1'den önce başlayan kariyerin hocası yoktur: ilk girişte yapılır */
if (d && !d.hoca && !/yarıda/.test(dönY || '')) H.aç({ alt: 'Takımının başına geç', adSor: true, düğme: 'Kaydet', bitti: () => çiz(), vazgeç: () => {} }); if (dönY) setTimeout(() => KORU.not(dönY), 300); setTimeout(() => ekranYükle().then(() => { /* maçın resimleri de menüdeyken iner, "Maça çık" deyince beklenmez */ for (const f of ['insan.jpg', 'taraftar.webp', 'pankart.webp']) new Image().src = new URL(f, import.meta.url).href; }).catch(() => {}), 900);
/* ilk ekrandaki öğreticiden "göster" ile gelindiyse */
{ const istek = window.OGR; window.OGR = null; if (istek == 'kar') setTimeout(menüTuru, 350); else if (istek) setTimeout(() => öğretici().then(O => O.sor({ i: 'mac', h: 'Alıştırma maçı', y: 'Skor ve süre yok. Ekranda hangi tuş parlarsa onu dene, sonra sıradakine geçeriz.', evet: 'Başla', hayır: 'Vazgeç', iş: alıştırma })), 350); }
if (window.TASLAK || new URLSearchParams(location.search).has('test')) window.kt = { sonraki, H, get d() { return d; }, set d(x) { d = x; }, çiz, oyna, hızlıGeç, sıradaki, maçAyarı, işle, E: E_, Q: Q_, P: P_, haber, kutuDoldur, sekme: v => { sekme = v; çiz(); } };
