/* Sakaryaspor Kariyer: kulüp menüsü ve içindeki ekranlar. Kuralları kulup.js'de.
   K, kariyer.js'in verdiği ortak parçalar: ekranlar.js'dekiler ve { başlık(h, alt, ...sağ), sayfa, kapa, kimlik, paraSeç, bölüm, güçK, kısaSezon(yıl), geçmiş() } */
import { BİZ, LİG, MEVKİ, KUPA, durum } from './lig.js';
import { para, yuv } from './pazar.js';
import { seviye } from './takim.js';
import * as C from './kulup.js';
import { el } from './el.js';
import { ik } from './ikon.js';

const sayı = n => Math.round(n).toLocaleString('tr'), yıldız = n => `<span class="yld" role="img" aria-label="${n} yıldız">${ik('yildiz', 1).repeat(n)}</span>`, tl = n => `${sayı(n)} ₺`;

/* ---------- Çizimler ---------- */
/* kupa: renk altın, gümüş ya da yeşil; boş: daha kazanılmamış */
const RENK = { altın: ['#fff0b0', '#f0b62e', '#8a5a08'], gümüş: ['#ffffff', '#b9cbc3', '#586b62'], yeşil: ['#d9ffe9', '#3fcf86', '#0b5a33'] }; let kNo = 0;
export function kupaÇiz(renk, boş) {
  if (boş) return '<svg viewBox="0 0 80 96" aria-hidden="true"><g fill="none" stroke="#ffffff33" stroke-width="2" stroke-dasharray="4 5" stroke-linejoin="round"><path d="M22 10h36v20c0 14-7 24-18 24S22 44 22 30zM22 16H10c0 14 5 20 14 21M58 16h12c0 14-5 20-14 21M40 54v14M28 76h24l3 10H25z"/></g></svg>';
  const [a, b, c] = RENK[renk], i = 'kp' + ++kNo; return `<svg viewBox="0 0 80 96" aria-hidden="true"><defs><linearGradient id="${i}" x1="0" x2="1"><stop offset="0" stop-color="${c}"/><stop offset=".28" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><g fill="none" stroke="url(#${i})" stroke-width="4.500" stroke-linecap="round"><path d="M22 15H9.500c0 14 5.500 21 15 22M58 15h12.500c0 14-5.500 21-15 22"/></g><path d="M20 8h40v22c0 15-8 26-20 26S20 45 20 30z" fill="url(#${i})"/><ellipse cx="40" cy="8" rx="20" ry="3.600" fill="${c}"/><path d="M36.500 54h7v12h-7z" fill="url(#${i})"/><path d="M29 66h22l3 6H26z" fill="url(#${i})"/><rect x="22" y="72" width="36" height="15" rx="2.500" fill="#0d1511"/><rect x="29" y="77" width="22" height="5" rx="1.200" fill="${b}" opacity=".85"/><path d="M27 13c0 16 1 26 6 34" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.500" stroke-linecap="round"/></svg>`;
}
/* tesislerin gece görünüşü: binalar seviyeyle yükselir, inşaatta vinç durur */
function tesisÇiz(d) {
  const P = (x, y, z = 0) => `${(190 + (x - y) * 15.5).toFixed(1)} ${(66 + (x + y) * 7.7 - z).toFixed(1)}`, yüzey = (L, r, ek = '') => `<path d="M${L.join('L')}Z" fill="${r}" ${ek}/>`, zemin = (x, y, w, h, r) => yüzey([P(x, y), P(x + w, y), P(x + w, y + h), P(x, y + h)], r);
  const bina = (x, y, w, h, z, ton) => { const ışık = []; for (let k = 0; k < Math.floor(z / 9); k++) { for (let i = 0; i < w * 2 - 1; i++) if ((i * 7 + k * 5 + w) % 4) ışık.push(yüzey([P(x + .35 + i * .5, y + h, z - 4 - k * 9), P(x + .62 + i * .5, y + h, z - 4 - k * 9), P(x + .62 + i * .5, y + h, z - 8 - k * 9), P(x + .35 + i * .5, y + h, z - 8 - k * 9)], '#ffe7a3', 'opacity=".8"')); }
    return yüzey([P(x, y + h, z), P(x + w, y + h, z), P(x + w, y + h), P(x, y + h)], ton[1]) + yüzey([P(x + w, y, z), P(x + w, y + h, z), P(x + w, y + h), P(x + w, y)], ton[2]) + yüzey([P(x, y, z), P(x + w, y, z), P(x + w, y + h, z), P(x, y + h, z)], ton[0]) + ışık.join(''); };
  const saha = (x, y, w, h) => zemin(x, y, w, h, '#1b7a45') + [0, 2].map(i => zemin(x + i * w / 4 + w / 8, y, w / 8, h, '#23905386')).join('') + `<path d="M${[P(x + .25, y + .25), P(x + w - .25, y + .25), P(x + w - .25, y + h - .25), P(x + .25, y + h - .25)].join('L')}ZM${P(x + w / 2, y + .25)}L${P(x + w / 2, y + h - .25)}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="1"/>`;
  const vinç = (x, y, z) => { const [a, b] = P(x, y).split(' ').map(Number); return `<g stroke="#ffd84d" stroke-width="1.800" fill="none" stroke-linecap="round"><path d="M${a} ${b}V${b - z}M${a - 11} ${b - z + 3}H${a + 30}M${a} ${b - z - 6}L${a + 26} ${b - z + 3}M${a} ${b - z - 6}V${b - z}M${a + 24} ${b - z + 3}v13"/></g><rect x="${a + 20.5}" y="${b - z + 16}" width="7" height="5" fill="#ffd84d"/>`; };
  const ağaç = (x, y) => { const [a, b] = P(x, y).split(' ').map(Number); return `<ellipse cx="${a}" cy="${b}" rx="5" ry="2" fill="#0003"/><circle cx="${a}" cy="${b - 6}" r="5.200" fill="#17603a"/><circle cx="${a - 1.500}" cy="${b - 7.500}" r="3" fill="#2a8552"/>`; }, s = k => seviye(d, k), T1 = ['#e6f2eb', '#a8c4b5', '#6f9080'], T2 = ['#bdebd1', '#58a37c', '#357457'], T3 = ['#f3f6f4', '#c3d1ca', '#8ca397'], Y = k => C.yapıda(d, k);
  return `<svg class="tsH" viewBox="38 44 304 160" role="img" aria-label="Kulüp tesisleri"><defs><radialGradient id="tsG" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#1b6a42"/><stop offset="1" stop-color="#06251a"/></radialGradient></defs><rect width="380" height="212" fill="url(#tsG)"/>${zemin(-.6, -.6, 11.2, 9.200, '#0f4a2c')}${zemin(0, 3.700, 10, .7, '#1d2b26')}${zemin(4.700, 0, .6, 8, '#1d2b26')}
  ${saha(.3, .4, 4, 2.900)}${saha(5.800, .4, 1.900, 2.900)}${ağaç(5.600, 3.500)}${ağaç(4.500, .1)}${ağaç(8, .2)}${bina(8.300, .6, 1.500, 2.500, 12 + s('altyapı') * 6, T2)}${Y('altyapı') ? vinç(8.200, 2.900, 62) : ''}
  ${bina(.5, 4.900, 3.300, 1.900, 9 + s('antrenman') * 6, T1)}${Y('antrenman') ? vinç(3.900, 5.200, 66) : ''}${ağaç(.3, 7.400)}${ağaç(2, 7.500)}${ağaç(4.300, 7.500)}${bina(6, 5, 2.200, 1.900, 9 + s('sağlık') * 6, T3)}${(() => { const [a, b] = P(7.100, 6.900, 5 + s('sağlık') * 6).split(' ').map(Number); return `<path d="M${a - 1.500} ${b - 4}h3v3h3v3h-3v3h-3v-3h-3v-3h3z" fill="#ff7d72"/>`; })()}${Y('sağlık') ? vinç(8.300, 5.300, 64) : ''}${ağaç(9.300, 5.200)}${ağaç(9.500, 6.800)}</svg>`;
}
/* yönetimin güveni: yarım ay gösterge */
const güvenÇiz = g => { const r = 74, L = Math.PI * r, renk = g >= 60 ? '#8dffbd' : g >= 42 ? '#ffd84d' : '#ff9a90'; return `<svg class="gvÇ" viewBox="0 0 180 104" role="img" aria-label="Yönetimin güveni 100 üzerinden ${Math.round(g)}"><path d="M16 94a74 74 0 0 1 148 0" fill="none" stroke="#ffffff1f" stroke-width="13" stroke-linecap="round"/><path d="M16 94a74 74 0 0 1 148 0" fill="none" stroke="${renk}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(L * g / 100).toFixed(1)} ${L.toFixed(1)}"/><text x="90" y="86" text-anchor="middle" font-size="46" font-weight="800" letter-spacing="-2" fill="#fff" font-family="inherit">${Math.round(g)}</text></svg>`; };

export function kulüpEkran(K) {
  const kapat = s => el('button', { c: 'yv', 'aria-label': 'Kapat', onclick: () => K.git(s), h: ik('carpi') }), baş = (h, alt) => K.başlık(h, alt, kapat('kulüp')), biz = o => el('span', { style: 'line-height:0', h: K.BF(o.no) }), bilgi = L => el('div', { c: 'bilgi' }, L.map(([a, b]) => el('div', {}, el('small', {}, b), el('b', {}, '' + a))));
  const M_ = L => { const e = K.liste(L); e.classList.add('ekL'); return e; };
  const not = (i, y, c = '') => el('p', { c: 'not ' + c, h: ik(i) + `<span>${y}</span>` });

  /* ---------- Menü ---------- */
  function kulüpS() {
    const d = K.d(), B = C.bitenler(d).length, y = d.yapı, g = d.güven, kp = C.kupalar(d).length, dolu = Object.keys(d.ekip).length, st = y.find(q => C.TESİS[q.k].std), ts = y.find(q => !C.TESİS[q.k].std), kal = q => `${C.TESİS[q.k].ad} yapılıyor, ${Math.max(1, q.bit - (d.gün || 0))} hafta`;
    const satır = (i, h, alt, s, n) => el('button', { onclick: () => K.git(s) }, el('span', { c: 'ikn', h: ik(i) }), el('span', { c: 'ad' }, h, el('small', {}, alt)), n ? el('b', { c: 'say' }, '' + n) : null, el('i', { c: 'ok_', h: ik('ileri') }));
    K.koy(el('section', { c: 'k klH' }, el('div', {}, el('small', {}, 'Kasa'), el('b', { c: d.kasa < 0 ? 'eksi' : '' }, para(d.kasa))), el('span', { c: 'çip iyi' }, C.itibarAd(C.itibar(d))), K.şerit([[para(C.yıllıkMaaş(d)), 'Yıllık maaş'], [para(yuv(C.sezonTahmin(d))), 'Sezon sonu kasa'], ['%' + Math.round(g), 'Yönetim']])),
      M_([satır('imza', 'Sözleşmeler', B ? `${B} sözleşme bu sezon bitiyor` : 'Maaşlar ve süreler', 'sözleşme', B), satır('bina', 'Tesisler', ts ? kal(ts) : `15 seviyenin ${C.tesisSayı(d)} tanesi kurulu`, 'tesis'), satır('stadyum', 'Stadyum', st ? kal(st) : `${sayı(C.KAP[seviye(d, 'koltuk') - 1])} koltuk, bilet ${tl(d.bilet)}`, 'stadyum'), satır('kisiler', 'Teknik ekip', dolu < 4 ? `4 görevin ${dolu ? `${dolu} tanesi dolu` : 'hepsi boş'}` : 'Ekip tamam', 'ekip'), satır('sohbet', 'Yönetim odası', C.güvenSöz(g)[0], 'yönetim', g < 42 ? '!' : 0), satır('kupa', 'Kupa odası', kp ? `${kp} kupa` : 'Rafta yer çok', 'kupalar'), satır('cuzdan', 'Bütçe', 'Gelir, gider, son hareketler', 'bütçe')]));
  }

  /* ---------- Sözleşmeler ---------- */
  function sözleşmeS() {
    const d = K.d(), S = [...d.kadro].sort((a, b) => (a.kira ? 1 : 0) - (b.kira ? 1 : 0) || a.sz.b - b.sz.b || b.sz.m - a.sz.m), B = S.filter(o => C.bitiyor(d, o)), Ö = S.filter(o => !C.bitiyor(d, o)); baş('Sözleşmeler', `Yılda ${para(C.oyuncuMaaş(d))}`);
    const satır = o => el('button', { onclick: () => uzatS(o) }, biz(o), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}, ${o.yaş} yaş, güç ${o.g}`)), el('span', { c: 'sağ' }, para(o.sz.m), el('small', { c: C.bitiyor(d, o) ? 'srı' : '' }, o.kira ? 'kiralık' : C.masaKapalı(d, o) ? 'masa kapalı' : `${o.sz.b + 1} yazı`)));
    K.koy(B.length ? K.kutu(K.bş('uyari', 'Bu sezon bitiyor', el('small', {}, `${B.length} oyuncu`)), el('p', {}, 'Uzatmazsan sezon sonunda bedelsiz giderler.'), el('div', { c: 'liste' }, B.map(satır))) : null, K.kutu(K.bş('imza', B.length ? 'Ötekiler' : 'Kadro', el('small', {}, 'Bitiş tarihi')), el('div', { c: 'liste' }, Ö.map(satır))), not('bilgi', 'Maaşlar dört haftada bir kasadan düşer. Bir üst lige çıkınca bütün maaşlar biraz artar.'));
  }
  function uzatS(o, söz = '') {
    const d = K.d(), alt = `${MEVKİ[o.m]}, ${o.yaş} yaşında, güç ${o.g}`; if (o.kira) return K.sayfa(K.kimlik(o, alt), el('p', {}, `Kiralık, sezon sonunda ${o.kira} kulübüne dönecek.`), K.düğ('iki', 'geri', 'Tamam', K.kapa));
    if (C.masaKapalı(d, o)) return K.sayfa(K.kimlik(o, alt), not('uyari', `${o.kısa} şimdilik görüşmek istemiyor. ${o.sz.k - (d.gün || 0)} hafta sonra yeniden dene.`, 'kötü'), K.düğ('iki', 'geri', 'Tamam', K.kapa));
    const i = C.istediği(d, o), en = Math.max(1, o.sz.b - d.yıl + 1); let m = i, y = Math.min(4, Math.max(en, 2)); const yaz = () => { sg.replaceChildren(K.seg('Süre', [1, 2, 3, 4].map(n => [n, `${n} yıl`]), y, v => { y = v; yaz(); })); [...sg.querySelectorAll('button')].forEach((b, n) => (b.disabled = n + 1 < en)); }, sg = el('div'); yaz();
    K.sayfa(K.kimlik(o, alt), bilgi([[para(o.sz.m), 'Şimdiki maaşı'], [`${o.sz.b + 1} yazı`, 'Bitiyor'], [para(i), 'İstediği maaş'], ['%' + Math.round(o.mrl ?? 70), 'Morali']]), söz ? el('div', { c: 'cevap' }, el('small', {}, o.kısa), el('p', {}, söz)) : null, sg, K.paraSeç(yuv(i * .6), yuv(i * 1.5), i, x => (m = x)), el('small', { style: 'text-align:center' }, 'Yıllık maaş. Uzun süre isteyen oyuncu daha azına razı olur.'),
      K.düğ('ana', 'imza', 'Teklif et', () => { const s = C.uzat(d, o, m, y); K.kaydet(); K.çiz(1); if (s.son == 'karşı') return uzatS(o, s.söz); if (s.son == 'ret') return K.sayfa(K.kimlik(o, alt), el('div', { c: 'cevap ret' }, el('b', {}, 'Masadan kalktı'), el('p', {}, s.söz)), K.düğ('iki', 'geri', 'Tamam', K.kapa));
        K.sayfa(el('div', { c: 'yeni', h: K.BF(o.no) }), el('h1', { style: 'text-align:center' }, 'İmzalar atıldı'), el('p', { style: 'text-align:center' }, `${o.ad}, ${o.sz.b + 1} yazına kadar bizimle. Yıllık maaşı ${para(o.sz.m)}.`), K.düğ('ana', 'tik', 'Tamam', K.kapa)); }));
  }

  /* ---------- Tesisler ve stadyum ---------- */
  function yapıK(k) {
    const d = K.d(), T = C.TESİS[k], s = seviye(d, k), y = C.yapıda(d, k), n = C.yapıEngel(d, k), kal = y ? Math.max(1, y.bit - (d.gün || 0)) : 0;
    return el('section', { c: 'k yp' }, el('div', { c: 'ypB' }, el('span', { c: 'ikn', h: ik(T.ik) }), el('div', {}, el('h2', {}, T.ad), el('small', {}, T.et(s))), el('b', {}, `${s} / 5`)), el('div', { c: 'svy', role: 'img', 'aria-label': `Seviye ${s}, en çok 5` }, [1, 2, 3, 4, 5].map(i => el('i', { c: i <= s ? 'var' : y && i == s + 1 ? 'yap' : '' }))),
      s > 4 ? null : el('p', { c: 'snr', h: ik('artis') + '<span></span>' }), s > 4 ? el('small', {}, 'En üst seviye') : y ? el('div', { c: 'iyl' }, el('s', {}, el('i', { style: `width:${Math.max(5, 100 * (1 - kal / Math.max(1, y.bit - y.baş)))}%` })), el('small', {}, `${kal} hafta kaldı`)) : [K.düğ('iki', 'bina', `Geliştir: ${para(C.geliştirÜ(d, k))}, ${T.h[s - 1]} hafta`, () => onayS(k), { disabled: !!n }), n ? el('small', { c: 'orta_' }, n == 'para' ? 'Bütçen yetmiyor.' : 'Süren inşaat bitince başlayabilir.') : null]);
  }
  const yapıL = L => L.map(k => { const e = yapıK(k), p = e.querySelector('.snr span'); if (p) p.textContent = 'Sonraki: ' + C.TESİS[k].et(seviye(K.d(), k) + 1); return e; });
  function onayS(k) { const d = K.d(), T = C.TESİS[k], s = seviye(d, k), x = C.geliştirÜ(d, k); K.sayfa(el('div', { style: 'padding-right:52px' }, el('h2', { style: 'font-size:20px' }, `${T.ad}, ${s + 1}. seviye`), el('small', {}, T.et(s + 1))), bilgi([[para(x), 'Ücret'], [`${T.h[s - 1]} hafta`, 'Süre'], [para(T.b[s] * 1e6), 'Yıllık bakım'], [para(d.kasa - x), 'Kasada kalır']]), K.düğ('ana', 'bina', 'İnşaatı başlat', () => { C.yapıBaşlat(d, k); K.kaydet(); K.kapa(); K.çiz(1); })); }
  function tesisS() {
    const d = K.d(), b = C.bakım(d), g = d.gençS?.yıl == d.yıl ? d.kadro.filter(o => d.gençS.L.includes(o.id)) : []; baş('Tesisler', `Kasada ${para(d.kasa)}${b ? `, yıllık bakım ${para(b)}` : ''}`);
    K.koy(el('section', { c: 'k resK', h: tesisÇiz(d) }), d.destek ? not('elsikis', 'Yönetim sıradaki inşaatın %30\'unu ödeyecek.') : null, yapıL(['antrenman', 'altyapı', 'sağlık']), g.length ? K.kutu(K.bş('okul', 'Bu yıl altyapıdan çıkanlar'), el('div', { c: 'liste' }, g.map(o => el('div', {}, biz(o), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}, ${o.yaş} yaş, potansiyel ${o.pot}`)), el('span', { c: 'sağ' }, '' + o.g))))) : not('bilgi', 'Altyapıdan gençler ligin ilk yarısı bitince A takıma katılır.'));
  }
  function stadyumS() {
    const d = K.d(), [az, çok, ad] = C.FİYAT(d), kap = C.KAP[seviye(d, 'koltuk') - 1]; baş('Stadyum', `Kasada ${para(d.kasa)}`);
    const f = el('b', { role: 'status' }), a = el('b'), b = el('b'), c = el('b'), h = el('small', { c: 'orta_' }), yaz = x => { d.bilet = Math.max(az, Math.min(çok, x)); const s = C.seyirci(d); f.textContent = tl(d.bilet); a.textContent = sayı(Math.round(s.n / 100) * 100); b.textContent = '%' + Math.round(s.or * 100); c.textContent = para(yuv(s.gelir)); const o = d.bilet / C.uygunFiyat(d); h.textContent = o > 1.6 ? 'Taraftar bu fiyatı pahalı buluyor.' : o > 1.15 ? 'Biraz pahalı, tribün seyrelir.' : o < .7 ? 'Çok ucuz: tribün dolar, para az gelir.' : s.or >= .85 ? 'Tribün dolu, takımın morali artar.' : 'Bu lig için uygun fiyat.'; };
    const değ = n => { yaz(d.bilet + n * ad); K.kaydet(); }; yaz(d.bilet);
    K.koy(el('section', { c: 'k resK std' }, el('div', {}, el('b', {}, 'Sakarya Atatürk Stadyumu'), el('small', {}, `${sayı(kap)} koltuk${d.sonSey ? `, son maçta ${sayı(d.sonSey)} kişi` : ''}`))),
      K.kutu(K.bş('bilet', 'Bilet fiyatı', el('small', {}, `Uygunu ${tl(C.uygunFiyat(d))}`)), el('div', { c: 'para blt' }, el('button', { 'aria-label': 'Azalt', onclick: () => değ(-1) }, '−'), f, el('button', { 'aria-label': 'Artır', onclick: () => değ(1) }, '+')), el('div', { c: 'künye' }, el('div', {}, a, el('small', {}, 'Beklenen seyirci')), el('div', {}, b, el('small', {}, 'Doluluk')), el('div', {}, c, el('small', {}, 'Maç başı gelir'))), h), d.destek ? not('elsikis', 'Yönetim sıradaki inşaatın %30\'unu ödeyecek.') : null, yapıL(['koltuk', 'büfe']));
  }

  /* ---------- Teknik ekip ---------- */
  function ekipS() {
    const d = K.d(), E = C.EKİP, m = C.ekipMaaş(d); baş('Teknik ekip', m ? `Yılda ${para(m)}` : 'Görevler boş');
    const L = M_(Object.entries(E).map(([k, q]) => { const e = d.ekip[k]; return el('button', { onclick: () => seçS(k) }, el('span', { c: 'ikn', h: ik(q.ik) }), el('span', { c: 'ad' }, e ? e.ad : q.ad, el('small', {}, e ? `${q.ad}. ${q.et(e.sv)}` : 'Boş, dokun ve birini seç')), e ? el('span', { h: yıldız(e.sv) }) : el('i', { c: 'ok_', h: ik('ekle') })); }).concat(el('button', { onclick: () => { K.bölüm('scout'); K.git('transfer'); } }, el('span', { c: 'ikn', h: ik('durbun') }), el('span', { c: 'ad' }, 'Scout ekibi', el('small', {}, d.sc?.sv ? 'Genç oyuncu arıyor' : 'Boş, Transfer menüsünden tutulur')), d.sc?.sv ? el('span', { h: yıldız(d.sc.sv) }) : el('i', { c: 'ok_', h: ik('ileri') })))); K.koy(L, not('bilgi', 'Ücretler maaşlarla birlikte dört haftada bir ödenir. Ne zaman istersen değiştirirsin.'));
  }
  function seçS(k) {
    const d = K.d(), q = C.EKİP[k], e = d.ekip[k]; K.sayfa(el('div', { style: 'padding-right:52px' }, el('h2', { style: 'font-size:20px' }, q.ad), el('small', {}, e ? `Şimdi: ${e.ad}` : 'Kimi seçersin?')), el('div', { c: 'zorluk sct' }, C.adaylar(d, k).map(a => el('button', { disabled: e?.sv == a.sv || d.kasa < C.ekipÜcret(d, a.sv) / C.TAKSİT, onclick: () => { C.ekipAl(d, k, a); K.kaydet(); K.kapa(); K.çiz(1); } }, el('i', { h: ik(q.ik) }), el('span', {}, el('b', {}, a.ad), el('small', { h: `${yıldız(a.sv)} ${q.et(a.sv)}` })), el('em', {}, para(C.ekipÜcret(d, a.sv)))))), el('small', {}, 'Ücretler yıllık.'), e ? K.düğ('iki teh', 'carpi', `${e.ad} ayrılsın`, () => { C.ekipBırak(d, k); K.kaydet(); K.kapa(); K.çiz(1); }) : null);
  }

  /* ---------- Yönetim odası ---------- */
  function yönetimS() {
    const d = K.d(), g = d.güven, T = d.hafta && d.aşama != 'bitti' ? durum(d) : null, y = T ? T.findIndex(x => x.t == BİZ) + 1 : d.aşama == 'bitti' ? d.yer : 0, tut = y && y <= d.hedef.y + (d.hedef.çık ? LİG[d.lig].po[1] - 1 : 0); baş('Yönetim odası', C.güvenSöz(g)[0]);
    const iste = (k, q) => { const oldu = C.istendi(d, k), kapalı = oldu || k == 'tesis' && d.destek || q.en && g > q.en; return el('button', { disabled: kapalı, onclick: () => { const [ok, söz] = C.iste(d, k); K.kaydet(); K.çiz(1); K.sayfa(el('div', { c: 'cevap' + (ok ? '' : ' ret') }, el('small', {}, 'Yönetim kurulu'), el('b', {}, ok ? 'Kabul ettiler' : 'Olmaz dediler'), el('p', {}, söz)), K.düğ('iki', 'geri', 'Tamam', K.kapa)); } }, el('span', { c: 'ikn', h: ik(q.ik) }), el('span', { c: 'ad' }, q.ad, el('small', {}, oldu ? 'Bu sezon istedin' : q.et(d))), kapalı ? null : el('i', { c: 'ok_', h: ik('ileri') })); };
    K.koy(el('section', { c: 'k gvn', h: güvenÇiz(g) }, el('small', {}, 'Yönetimin sana güveni')), K.kutu(K.bş('hedef', 'Bu sezonun hedefi'), el('p', { c: 'hdf' }, d.hedef.söz), el('small', {}, y ? `Şu an ${y}. sıradasın${tut ? ', hedefe yakınsın' : ', hedefin gerisindesin'}.` : 'Sezon daha yeni başlıyor.'), d.hedef.kSöz ? [el('p', { c: 'hdf' }, d.hedef.kSöz), el('small', {}, d.kupa?.bitti == 'kazandı' ? 'Memleket Kupası bizim!' : `Memleket Kupası'nda ${d.kupa?.bitti ? 'elendin' : `sıradaki tur ${KUPA[d.kupa.tur][0]}`}.`)] : null), K.kutu(K.bş('sohbet', 'Yönetimden iste'), el('div', { c: 'liste' }, Object.entries(C.İSTEK).map(([k, q]) => iste(k, q)))), not('bilgi', 'Kazandıkça ve hedefi tutturdukça artar. Sıfıra inerse görevine son verilir. Yeni sezonun hedefi ve bütçesi ilk maçtan önceki toplantıda konuşulur.'));
  }

  /* ---------- Kupa odası ---------- */
  function kupaS() {
    const d = K.d(), L = C.kupalar(d), R = d.rek || {}, G = C.golcüler(d); baş('Kupa odası', L.length ? `${L.length} kupa` : 'İlk kupanı bekliyor');
    const raf = [...L, ...Array(Math.max(0, 3 - L.length)).fill(null)]; while (raf.length % 3) raf.push(null);
    K.koy(el('section', { c: 'k raf' }, raf.map(q => el('div', { h: q ? kupaÇiz(C.KUPALAR[q.k][1]) : kupaÇiz('', 1) }, q ? el('b', {}, C.KUPALAR[q.k][0]) : null, el('small', {}, q ? K.kısaSezon(q.yıl) : 'Boş')))),
      R.o ? K.şerit([[R.o, 'Maç'], [R.g || 0, 'Galibiyet'], [R.seri || 0, 'En uzun seri'], [`${R.a}-${R.y}`, 'Gol']]) : null, R.fark || R.sey ? K.kutu(K.bş('alkis', 'Rekorlar'), el('div', { c: 'liste' }, R.fark ? el('div', {}, el('span', { c: 'ad' }, 'En farklı galibiyet', el('small', {}, `${R.fark.t}, ${K.kısaSezon(R.fark.yıl)}`)), el('span', { c: 'sağ' }, R.fark.sk.join('-'))) : null, R.sey ? el('div', {}, el('span', { c: 'ad' }, 'En kalabalık maç', el('small', {}, 'Kendi evimizde')), el('span', { c: 'sağ' }, sayı(R.sey))) : null)) : null,
      G.length ? K.kutu(K.bş('mac', 'Kariyerinin golcüleri'), el('div', { c: 'liste' }, G.map((q, i) => el('div', {}, el('span', { c: 'no' }, '' + (i + 1)), el('span', { c: 'ad' }, q.ad), el('span', { c: 'sağ' }, `${q.n} gol`))))) : null, d.geçmiş.length ? K.kutu(K.bş('gecmis', 'Geçmiş sezonlar'), K.geçmiş()) : null);
  }
  return { kulüpS, sözleşmeS, tesisS, stadyumS, ekipS, yönetimS, kupaS, uzatS };
}
