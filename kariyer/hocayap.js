/* Hocanı yap: üstte hoca, altta menü. Sonuç d.hoca içinde durur: {ad, ...çizim seçenekleri} */
import { svg, SEÇ, KREN, TEN, SACR, GOZR, KIYAFET, VARSAYILAN, rasgele, yuvar } from './hoca.js';
import { AD, SOYAD } from './pazar.js';
import { el } from './el.js';
import { ik } from './ikon.js';

const SEK = [['yüz', 'Yüz'], ['göz', 'Göz'], ['kaş', 'Kaş'], ['saç', 'Saç'], ['sakal', 'Sakal'], ['kıyafet', 'Kıyafet']];
/* küçük resimde neresi görünsün, neyi saklasın ki seçenek belli olsun */
const PEN = { yüz: ['50 44 300 225', { saç: 'kel', sakal: 'yok' }], göz: ['141 125 118 88', { saç: 'kel', sakal: 'yok', gözlük: 0, baş: 1 }], kaş: ['141 112 118 88', { saç: 'kel', sakal: 'yok', gözlük: 0, baş: 1 }], saç: ['62 10 276 207', { baş: 1 }], sakal: ['96 134 208 156', {}], kıyafet: ['40 222 320 240', { atkı: 0 }] };
const YAZI = { yüz: { oval: 'Oval', köşeli: 'Köşeli', yuvarlak: 'Yuvarlak', uzun: 'Uzun', ince: 'İnce', geniş: 'Geniş', kare: 'Kare', dikdörtgen: 'Dikdörtgen', tombul: 'Tombul', armut: 'Armut', kalp: 'Kalp', üçgen: 'Üçgen', elmas: 'Elmas', sivri: 'Sivri çene', kısa: 'Kısa', küçük: 'Küçük', kemikli: 'Kemikli', güçlü: 'Güçlü çene', yarık: 'Yarık çene', çökük: 'Çökük yanak' }, göz: { normal: 'Normal', kısık: 'Kısık', iri: 'İri', düşük: 'Düşük', sert: 'Sert', yorgun: 'Yorgun' }, kaş: { düz: 'Düz', kalın: 'Kalın', kavisli: 'Kavisli', ince: 'İnce', çatık: 'Çatık', gür: 'Gür' }, saç: { kısa: 'Kısa', yana: 'Yana', geriye: 'Geriye', kıvırcık: 'Kıvırcık', uzun: 'Uzun', kazınmış: 'Kazınmış', dökülen: 'Dökülen', kel: 'Kel', fade: 'Yanlar kısa', amerikan: 'Kabarık', dik: 'Dik', perçem: 'Perçem', ayrık: 'Ayrık', dağınık: 'Dağınık', perde: 'Ortadan ayrık', dalgalı: 'Dalgalı', afro: 'Afro', omuz: 'Omuz boyu', küt: 'Küt', kâhkül: 'Kâhkül', topuz: 'Topuz', kuyruk: 'At kuyruğu', örgü: 'Örgü', rasta: 'Rasta', mohikan: 'Mohikan', alnı: 'Alnı açık', seyrek: 'Seyrek', bere: 'Bere', kep: 'Şapka' }, sakal: { yok: 'Yok', kirli: 'Kirli', kısa: 'Kısa', gür: 'Gür', bıyık: 'Bıyık', keçi: 'Keçi' } };
const s_ = L => L[Math.random() * L.length | 0], adBul = () => `${s_(AD)} ${s_(SOYAD)}`, ENÇOK = 20;
export const kısalt = ad => ad.trim().replace(/\s+/g, ' ').slice(0, ENÇOK);

export function hocaKur({ kr, d, kaydet }) {
  let kutu = null; const kapat = () => { kutu?.remove(); kutu = null; };
  const hoca = () => d()?.hoca || { ...VARSAYILAN, ad: 'Hoca' };
  /* bitti(hoca): kaydedince; vazgeç: kapatılınca, yoksa kapatma düğmesi çıkmaz. yeni: yeni kariyer adımı */
  function aç({ baş = 'Hocanı yap', alt = '', bitti, vazgeç, düğme = 'Kaydet', adSor = false }) {
    kapat(); const o = { ...(d()?.hoca || { ...VARSAYILAN, ...rasgele(), ad: adBul() }) }; let sek = 'yüz';
    const boy = el('div', { c: 'hyB' }), adY = el('span'), adB = el('button', { c: 'hyA', 'aria-label': 'Hocanın adını değiştir', onclick: () => adS() }, adY, el('i', { h: ik('kalem') })), sekler = el('div', { c: 'seg', role: 'tablist' }), ızgara = el('div', { c: 'hyI', role: 'group' }), renkler = el('div', { c: 'hyR' });
    const boyÇiz = () => { boy.innerHTML = svg(o); adY.textContent = o.ad; };
    const seçilen = () => { for (const b of ızgara.children) b.setAttribute('aria-pressed', String(b.dataset.v == o[sek])); };
    /* çok seçenekte (saç) yalnız görünen kutular çizilir: 29 küçük resim telefonu yormasın */
    let göz_ = null; const kutuÇiz = b => { const [vb, ek] = PEN[sek]; b.innerHTML = svg({ ...o, kenarG: .25, ...ek, [sek]: b.dataset.v }, vb, 'width:100%;height:100%') + `<i>${ik('tik')}</i>`; };
    const ızgaraÇiz = () => {
      göz_?.disconnect(); göz_ = null; const L = SEÇ[sek], çok = L.length > 6; ızgara.classList.toggle('sk', çok);
      const B = L.map(v => el('button', { 'data-v': v, 'aria-label': sek == 'kıyafet' ? KIYAFET[v].ad : YAZI[sek][v], onclick: () => { o[sek] = v; boyÇiz(); seçilen(); } }));
      ızgara.replaceChildren(...B); seçilen();
      if (çok && window.IntersectionObserver) { göz_ = new IntersectionObserver(G => { for (const g of G) if (g.isIntersecting) { göz_?.unobserve(g.target); kutuÇiz(g.target); } }, { root: ızgara, rootMargin: '0px 160px' }); B.forEach(b => göz_.observe(b)); } else B.forEach(kutuÇiz);
    };
    const renkÇiz = () => {
      const [ad, L, k] = { yüz: ['Ten rengi', TEN.map(t => t[0]), 'ten'], göz: ['Göz rengi', GOZR, 'gözR'], kaş: ['Saç, kaş rengi', SACR, 'saçR'], saç: ['Saç rengi', SACR, 'saçR'], sakal: ['Saç, sakal rengi', SACR, 'saçR'], kıyafet: ['Renk', KREN, 'renk'] }[sek], tuş = (i, a, y) => el('button', { c: 'hyT', 'aria-label': y, 'aria-pressed': String(!!o[a]), onclick: () => { o[a] = o[a] ? 0 : 1; boyÇiz(); renkÇiz(); }, h: ik(i) });
      renkler.replaceChildren(el('span', {}, L.length > 6 ? 'Renk' : ad), ...L.map((c, i) => { const v = k == 'renk' ? c : i; return el('button', { c: 'hyN', 'aria-label': `${ad} ${i + 1}`, 'aria-pressed': String(o[k] == v), onclick: () => { o[k] = v; boyÇiz(); ızgaraÇiz(); renkÇiz(); } }, el('i', { style: 'background:' + c })); }), sek == 'göz' ? tuş('gozluk', 'gözlük', 'Gözlük') : sek == 'kıyafet' ? tuş('atki', 'atkı', 'Atkı') : sek == 'yüz' ? tuş('yüz2', 'çizgi', 'Yaş çizgileri') : '');
    };
    const sekÇiz = () => { sekler.replaceChildren(...SEK.map(([v, y]) => el('button', { role: 'tab', 'aria-pressed': String(v == sek), onclick: () => { sek = v; sekÇiz(); ızgaraÇiz(); renkÇiz(); göster(); } }, y))); };
    /* seçili kutu görünsün */
    const göster = () => { const b = ızgara.querySelector('[aria-pressed=true]'); ızgara.scrollLeft = b ? b.offsetLeft - (ızgara.clientWidth - b.offsetWidth) / 2 : 0; };
    const bitir = () => { const h = { ...o, ad: kısalt(o.ad) || adBul() }; if (d()) { d().hoca = h; kaydet(); } kapat(); bitti?.(h); };
    /* ad sayfası */
    function adS(son) {
      const say = el('small'), g = el('input', { type: 'text', maxlength: ENÇOK, autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Hocanın adı', placeholder: 'Ad soyad' }), tamam = () => { o.ad = kısalt(g.value) || o.ad; boyÇiz(); S.remove(); if (son) bitir(); }, yaz = () => (say.textContent = `${g.value.length} / ${ENÇOK}`); g.value = o.ad; yaz(); g.addEventListener('input', yaz); g.addEventListener('keydown', e => { e.stopPropagation(); if (e.key == 'Enter') tamam(); });
      const S = el('div', { c: 'örtü', onclick: e => e.target == S && !son && S.remove() }, el('section', { c: 'k' }, el('h2', { style: 'font-size:20px' }, 'Hocanın adı'), el('label', { c: 'yaz' }, g, say), el('small', {}, 'Hocan ana ekranda, mesajlarda, devre arasında ve maç sonunda bu adla görünür. İstediğin zaman Ayarlar\'dan değiştirirsin.'), el('button', { c: 'ana', onclick: tamam }, son || 'Tamam'))); kutu.append(S); setTimeout(() => { g.focus({ preventScroll: true }); g.select(); }, 60);
    }
    const yv = (i, ad, iş) => el('button', { c: 'yv', 'aria-label': ad, onclick: iş, h: ik(i) });
    kutu = el('div', { id: 'hy', role: 'dialog', 'aria-modal': 'true', 'aria-label': baş }, el('header', {}, el('div', {}, el('h1', {}, baş), alt ? el('small', {}, alt) : null), yv('karis', 'Rastgele', () => { Object.assign(o, rasgele()); boyÇiz(); ızgaraÇiz(); renkÇiz(); göster(); }), vazgeç ? yv('carpi', 'Kapat', () => { kapat(); vazgeç(); }) : null), boy, el('section', {}, adB, sekler, ızgara, renkler, el('button', { c: 'ana', onclick: () => (adSor ? adS(düğme) : bitir()) }, adSor ? 'Devam et' : düğme)));
    boyÇiz(); sekÇiz(); ızgaraÇiz(); renkÇiz(); kr.append(kutu);
  }
  /* çizim ağır olduğu için aynı hoca bir kez çizilir, sonra aynı parça yeniden kullanılır */
  const saklı = new Map(), sakla = (k, yap) => { const h = JSON.stringify(hoca()), e = saklı.get(k); if (e?.h == h && !e.n.isConnected) return e.n; const n = yap(hoca()); saklı.set(k, { h, n }); return n; };
  return { aç, kapat, hoca, resim: (c = 'hyP') => sakla(c, o => el('div', { c, h: svg(o) })), küçük: b => sakla('k' + b, o => el('span', { c: 'hcK', h: yuvar(o, b) })) };
}
