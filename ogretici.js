/* Öğretici: "burası ne, ne işe yarar" rehberi ve ekranda tek tek gösteren tur.
   İlk ekran, kariyer ve Stadyumu gez aynı listeleri kullanır; 3D parça yüklemez.
   Bir maddede k: bölüm, i: ikon, h: başlık, y: açıklama, s: turda parlayacak yer (yoksa madde yalnız rehberde görünür) */
import { el } from './kariyer/el.js';
import { ik } from './kariyer/ikon.js';

const q = s => document.querySelector(s), yakın = (s, k) => q(s)?.closest(k), kutuda = r => [...document.querySelectorAll('main .k')].find(x => r.test(x.textContent));

/* ---------- Kariyer menüleri ---------- */
export const KAR = [
  { k: 'maç', i: 'mac', h: 'Maç', y: 'Sıradaki rakibin burada yazar. "Maça çık" dersen maçı kendin oynarsın. "Hızlı geç" dersen sonuç kendiliğinden çıkar.', s: () => kutuda(/Maça çık|Haftayı geç|sezonuna başla/) || q('main .k') },
  { k: 'maç', i: 'form', h: 'Takımın durumu', y: 'Sıran, puanın, attığın ve yediğin gol, takımın morali. Moral yükselince oyuncular daha iyi oynar.', s: () => q('main .künye.dört') },
  { k: 'maç', i: 'mikrofon', h: 'Haberler ve röportaj', y: 'Arada takımdan haber gelir, maç sonunda muhabir soru sorar. Verdiğin cevap morali ya da bütçeyi değiştirir.' },
  { k: 'maç', i: 'alev', h: 'Önemli maç', y: 'Liderlik maçı, play-off, kupa yarı finali ve finali gibi maçlarda seremoni olur, kendi evindeyse tribün koreografi yapar.' },
  { k: 'puan', i: 'puan', h: 'Puan durumu', y: '2. Lig\'de birinci direkt 1. Lig\'e çıkar, 2 ile 5 arası play-off oynar, kırmızı sıralar küme düşer.', s: () => q('main table') },
  { k: 'fikstür', i: 'fikstur', h: 'Fikstür', y: 'Hangi hafta kiminle oynayacağın ve oynadığın maçların skoru burada. Türkiye Kupası en üstte durur.', s: () => q('main .liste .seçili') || q('main .k') },
  { k: 'kadro', i: 'kadro', h: 'İlk on bir', y: 'Yer değiştirmek için önce bir oyuncuya, sonra yerine geçecek oyuncuya dokun. Beyaz kutudaki sayı oyuncunun gücü.', s: () => q('#saha2') },
  { k: 'kadro', i: 'degis', h: 'Diziliş ve oyun anlayışı', y: 'Dizilişi buradan seç. Sahanın altındaki Savunma, Dengeli ve Hücum takımın ne kadar önde oynayacağını belirler.', s: () => q('main [aria-label="Diziliş"]') },
  { k: 'kadro', i: 'calis', h: 'Antrenman puanı', y: 'Galibiyet 3, beraberlik 1 puan verir. Bir oyuncuya dokununca çıkan "Güç +1" düğmesiyle harcarsın.', s: () => q('main .künye.dört') },
  { k: 'transfer', i: 'suz', h: 'Transfer havuzu', y: 'Oyuncuları mevkiye, güce ve fiyata göre süz. Havuzdaki oyuncular hayali.', s: () => yakın('main .süz', '.k') },
  { k: 'transfer', i: 'para', h: 'Teklif vermek', y: 'Oyuncuya dokun, bonservis ya da kiralık teklif ver. Az verirsen reddederler, ortadaysa karşı teklif gelir. İstersen kabul et, istersen masadan kalk.', s: () => q('main .liste button') },
  { k: 'transfer', i: 'etiket', h: 'Oyuncu satmak', y: '"Satış" bölümünde kendi oyuncunu satışa koyarsın. Sana gelen teklifler de orada durur.', s: () => q('main [aria-label="Transfer bölümü"]') },
  { k: 'bütçe', i: 'cuzdan', h: 'Bütçe', y: 'Transfere ne kadar paran var, bu sezon ne girdi ne çıktı. Evindeki maç, galibiyet, sponsor ve kupa para getirir.', s: () => q('main .kasa') },
  { k: 'ayar', i: 'ayar', h: 'Ayarlar', y: 'Maç süresi, ekranın yan ya da dik durması ve tribün sesi. Zorluk kariyerin başında seçilir, sonra değişmez.', s: () => kutuda(/Maç süresi/) },
  { k: 'ayar', i: 'goz', h: 'Tribün şovu', y: 'Önemli maçlardaki seremoni ve koreografiyi beklemeden buradan izlersin.', s: () => kutuda(/Şimdi izle/) },
];

/* ---------- Maç tuşları ----------  t: tuşun üstündeki yazı; k: alıştırma maçındaki adım (kısa: alıştırmada yazan) */
export const MAÇ = [
  { k: 'koş', t: '', i: 'dokun', h: 'Koş', y: 'Parmağını ekranın sol tarafına koy ve sürükle. Oyuncun o yöne koşar.' },
  { k: 'depar', t: 'DEPAR', h: 'Depar', y: 'Büyük tuş. Basılı tutunca hızlanırsın. Uzun basarsan oyuncun yorulur.', kısa: 'Koşarken DEPAR\'a basılı tut, hızlanırsın.' },
  { k: 'pas', t: 'PAS', h: 'Pas', y: 'Bir kez dokun, yerden gider. Yerdeki beyaz yuvarlak topun gideceği yer.', kısa: 'Arkadaşına doğru dön ve PAS\'a dokun. Beyaz yuvarlak topun gideceği yer.' },
  { k: 'hava', t: 'PAS', yk: 1, h: 'Havadan pas', y: 'PAS ya da ARA PAS tuşunu yukarı kaydırırsan top havadan gider.', kısa: 'Şimdi PAS\'a bas ve parmağını yukarı kaydır. Top havadan gider.' },
  { k: 'ara', t: 'ARA PAS', h: 'Ara pas', y: 'Topu arkadaşının önüne, koşu yoluna atar. Sarı yuvarlak topun gideceği yer.' },
  { k: 'şut', t: 'ŞUT', h: 'Şut', y: 'Basılı tut, güç dolunca bırak. Çok doldurursan üstten gider. Soldaki çubukla köşe seçersin.', kısa: 'ŞUT\'a basılı tut, çubuk yarıyı geçince bırak. Soldaki çubukla köşe seçersin.' },
  { k: 'değiş', t: 'DEĞİŞ', h: 'Oyuncu değiş', y: 'Top rakipteyken topa en yakın oyuncuna geçersin.', kısa: 'Top rakipte. DEĞİŞ\'e dokun, topa yakın oyuncuna geç.' },
  { k: 'kap', t: '', i: 'kadro', h: 'Top kap', y: 'Tuşu yok. Topun üstüne koş, oyuncun kendisi kapmaya çalışır. Bazen rakip kazanır, yeniden dene.', kısa: 'Bunun tuşu yok. Topun üstüne koş, oyuncun kendisi kapar.' },
  { k: 'kay', t: 'KAYMA', h: 'Kayma', y: 'Yerden kayarak girersin. Geç kalırsan faul ve kart olur.', kısa: 'Rakibe yaklaş, KAYMA\'ya dokun. Maçta geç kalırsan faul olur.' },
  { k: 'harita', t: '', i: 'harita', h: 'Küçük harita', y: 'Yeşil noktalar biziz, büyük olan senin oyuncun. Beyaz nokta top.' },
  { k: 'mola', t: 'II', h: 'Mola', y: 'Sağ üstteki iki çizgi maçı durdurur. Oyuncu değiştirme, tribün sesi ve maçı hızlı geçme orada.' },
  { t: '', i: 'ses', h: 'Tribün', y: 'Top bizdeyken beste ve davul çalar. Top rakibe geçince susar, ıslık başlar.' },
  { t: '', i: 'uyari', h: 'Penaltı', y: 'Çubukla köşe seç, ŞUT\'a basılı tut ve bırak. Rakip atarken vuruş anında çubuğu atlayacağın yöne tut.' },
];

/* ---------- Stadyumu gez ---------- */
const sekA = v => q(`#sek [data-v=${v}]`)?.click(), yer = v => () => q(`#places [data-v="${v}"]`);
export const STAD = [
  { i: 'dokun', h: 'Etrafına bak', y: 'Parmağını sürükle, stadyumun etrafında dön. İki parmakla yakınlaş. Bir koltuğa dokunursan oradan bakarsın.', s: () => null, tur: 1 },
  { i: 'koltuk', h: 'Koltuk seç', y: 'Bloğunu, sıranı ve koltuk numaranı seç, sahayı tam o koltuktan gör.', s: () => q('#open') },
  { k: 'yer', i: 'tarih', h: 'Tarihçe', y: 'Stadyumun yapımını baştan izlersin. Kaydırdıkça inşaat ilerler, her adımda tarihi, ne yapıldığı ve kaynağı yazar.', s: yer('tarih') },
  { k: 'yer', i: 'walk', h: 'Maç önü', y: 'Stadyumun dışında yürürsün. Köfte ekmek ya da tavuk pilav ye, atkı ve formalara bak, gişeden biletini al, turnikeden geç, tribüne gir.', s: yer('walk') },
  { k: 'yer', i: 'kamp', h: 'Toplanma yeri', y: 'Stadyumun karşısındaki ağaçlık alan. Maçtan önce arabasını çeken gelir, kamp sandalyesinde oturur. Beste söyleyenlere katıl, davulu sen çal.', s: yer('kamp') },
  { i: 'yer', h: 'Yürürken', y: 'Soldaki yuvarlak yürütür, yana itersen dönersin. Ekranı sürükleyince etrafına bakarsın. Bir yere yaklaşınca altta düğme çıkar, orada ne yapacağın onun üstünde yazar.' },
  { k: 'yer', i: 'drum', h: 'Davul kulesi', y: 'Tribünün önündeki kuleye çıkarsın. TEK ve DÜM tuşlarıyla davulu sen çalarsın.', s: yer('drum') },
  { k: 'yer', i: 'oyn', h: 'Futbolcu ol', y: 'Tünelden sahaya futbolcunun gözünden çıkarsın.', s: yer('oyn') },
  { k: 'yer', i: 'pen', h: 'Penaltı at', y: 'Sahaya in, topu parmağınla kaleye doğru kaydır.', s: yer('pen') },
  { k: 'yer', i: 'dogu', h: 'Tribünler', y: 'Dört tribünden birine dokun, sahaya oradan bak.', s: yer('Doğu') },
  { k: 'trib', i: 'nota', h: 'Beste seç', y: 'Tribünün söyleyeceği besteyi seç. İstersen hepsi sırayla çalar.', s: () => q('#bsec') },
  { k: 'trib', i: 'gala', h: 'Tribün şovu', y: 'Koreografi, atkı şovu, meşale, telefon ışıkları. Birine dokun, tribün başlasın. Pankartını da burada boyayıp tribüne asarsın.', s: () => q('#show') },
  { k: 'ort', i: 'ort', h: 'Hava ve ışık', y: 'Güneş, yağmur, kar, sis. Altındaki sıradan gündüz, akşam ya da geceyi seç.', s: () => q('#hava') },
  { k: 'ort', i: 'macgunu', h: 'Boş ya da dolu', y: '"Maç günü" tribünleri doldurur, "Boş stadyum" boşaltır.', s: () => q('#crowd') },
  { k: 'ort', i: 'grafik', h: 'Grafik', y: 'Telefonun ısınır ya da takılırsa "Düşük" seç. "Oto" telefonuna göre kendisi ayarlar.', s: () => q('#grafik') },
  { k: 'ort', i: 'dokun', h: 'Bakış hızı', y: 'Etrafına bakarken dönüş yavaş ya da hızlı gelirse buradan ayarla.', s: () => q('#bakis') },
  { k: 'yer', i: 'stadyum', h: 'Dijital tribün', y: 'Ayrı bir ekran açılır. Koltuğunu ya da bir davulu seç, takma adını yaz, otur. Sonra “Stadı gez” ile havadan dolaş, kendi besteni seçip tribünle söyle.', s: () => q('#mode [data-v=dig]') },
  { i: 'ses', h: 'Ses', y: 'Besteleri ve tribün sesini buradan açıp kapatırsın.', s: () => q('#ses') },
  { i: 'ev', h: 'İlk ekran', y: 'Kariyere geçmek için buradan başa dönersin. Öğretici de hemen yanında.', s: () => q('#sol') },
];

/* ---------- Görülenler ---------- */
const AN = 'sakaryaspor-ogretici', oku = () => { try { return JSON.parse(localStorage.getItem(AN)) || {}; } catch { return {}; } };
export const gördü = k => !!oku()[k], işaretle = k => { try { localStorage.setItem(AN, JSON.stringify({ ...oku(), [k]: 1 })); } catch { /* kayıt kapalıysa bir daha sorar */ } };

/* ---------- Görünüş ---------- */
const CSS = `
.ogr{--st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px);--sr:env(safe-area-inset-right,0px);font:600 15px/1.4 "Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff}
.ogr h2,.ogr h3,.ogr p{margin:0}.ogr button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 16px;border:1px solid #ffffff38;border-radius:14px;background:linear-gradient(180deg,#ffffff26,#ffffff10);font-size:15px;font-weight:700;color:#fff}.ogr button.ak{background:linear-gradient(180deg,#fff,#c9f7dc);border-color:#fff;color:#04311b;font-weight:800;box-shadow:0 6px 18px #0004}.ogr button:active{transform:translateY(1px)}.ogr button svg{pointer-events:none}
.ogr .ik{width:22px;height:22px;flex:none;display:block;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
#ogrR{position:fixed;inset:0;z-index:150;display:grid;grid-template-rows:auto minmax(0,1fr);background:radial-gradient(120% 60% at 50% 0,#17a65a 0,#0b6136 38%,#04311b 78%)}
#ogrR>header{display:grid;gap:12px;width:min(640px,100%);margin:0 auto;padding:calc(14px + var(--st)) calc(16px + var(--sr)) 12px calc(16px + var(--sl))}#ogrR>header>div:first-child{display:flex;align-items:center;gap:12px}#ogrR h2{flex:1;font-size:25px;line-height:1.1;font-weight:800;letter-spacing:-.015em}#ogrR header>div:first-child>i{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:linear-gradient(180deg,#fff,#c9f7dc);color:#04311b}#ogrR header>div:first-child>i .ik{width:27px;height:27px}#ogrR .kpt{width:46px;padding:0;background:#0003}
.ogrS{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:3px;background:#0004;border-radius:14px;padding:4px}.ogr .ogrS button{min-height:42px;padding:0 4px;border:0;border-radius:11px;background:none;color:#cfeadb;box-shadow:none}.ogr .ogrS button[aria-selected=true]{background:linear-gradient(180deg,#fff,#c9f7dc);color:#04311b;font-weight:800}
#ogrR>div{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px calc(16px + var(--sr)) calc(26px + var(--sb)) calc(16px + var(--sl))}#ogrR>div>section{width:min(608px,100%);margin:0 auto;display:grid;gap:9px}
.ogrG{display:grid;gap:10px;background:linear-gradient(165deg,#15924f,#07472a);border:1px solid #ffffff40;border-radius:20px;padding:14px;box-shadow:0 10px 26px #0004;margin-bottom:5px}.ogrG p{font-weight:500;color:#e4f6ec;line-height:1.45}.ogr .ogrG .ak{min-height:52px;font-size:16.5px}
.ogrM{display:grid;grid-template-columns:52px minmax(0,1fr);gap:13px;align-items:center;background:#ffffff12;border:1px solid #ffffff24;border-radius:17px;padding:12px 14px 12px 12px}.ogrM h3{font-size:16.5px;line-height:1.25;font-weight:800}.ogrM p{margin-top:2px;font-size:14px;line-height:1.42;font-weight:500;color:#dcf3e6}
.ogrM>i{display:grid;place-items:center;width:46px;height:46px;margin:auto;border-radius:14px;background:#ffffff1c;color:#8df0b8;font-style:normal}.ogrM>i .ik{width:25px;height:25px}.ogrM>i.t{position:relative;width:52px;height:52px;border-radius:50%;background:#04311b;border:2px solid #ffffffb0;color:#fff;font-size:10.5px;line-height:1.05;font-weight:800;text-align:center}.ogrM>i.t.yk::before{content:"";position:absolute;top:7px;width:7px;height:7px;border:solid #ffd84a;border-width:2.5px 0 0 2.5px;transform:rotate(45deg)}
.ogrM.bu{background:linear-gradient(180deg,#ffd84a2e,#ffd84a14);border-color:#ffd84a99}.ogrA{font-size:14px;font-weight:800;color:#ffd84a;margin:6px 2px 0}.ogrA~.ogrA{color:#cfeadb}
@media(orientation:landscape) and (max-height:560px){#ogrR>header{width:min(940px,100%);display:flex;align-items:center;padding-bottom:8px;padding-top:calc(8px + var(--st))}#ogrR>div>section{width:min(908px,100%);grid-template-columns:1fr 1fr}.ogrG,.ogrA{grid-column:1/-1}#ogrR>header>div:first-child{display:contents}#ogrR .ogrS{order:1;width:min(380px,48vw)}#ogrR .kpt{order:2}}
#ogrT{position:fixed;inset:0;z-index:160;overflow:hidden;touch-action:none}#ogrT .dl{position:absolute;border-radius:18px;box-shadow:0 0 0 200vmax #010f08c7;outline:3px solid #ffd84a;outline-offset:0;transition:all .28s cubic-bezier(.3,.8,.3,1);animation:ogrP 1.5s ease-in-out infinite}#ogrT .dl.yok{outline-color:#0000;animation:none}
@keyframes ogrP{50%{outline-offset:5px;outline-color:#ffd84a88}}
#ogrT .kt{position:absolute;left:12px;width:min(430px,calc(100% - 24px));display:grid;gap:9px;background:linear-gradient(165deg,#15924f 0,#0b6136 45%,#053a20);border:1px solid #ffffff4d;border-radius:20px;padding:15px 16px 14px;box-shadow:0 18px 44px #000a;transition:top .28s}#ogrT .kt h2{font-size:19px;line-height:1.2;font-weight:800;padding-right:58px}#ogrT .kt p{font-size:15px;line-height:1.45;font-weight:500;color:#e9f8ef}#ogrT .sy{position:absolute;right:14px;top:15px;font-size:13px;font-weight:700;color:#cfeadb;background:#0004;border-radius:9px;padding:3px 9px;font-variant-numeric:tabular-nums}
#ogrT .dz{display:flex;gap:8px;margin-top:2px}#ogrT .dz button{flex:0 0 auto}#ogrT .dz .ak{flex:1}#ogrT .bç{background:none;border-color:#0000;padding:0 10px;color:#cfeadb}
#ogrQ{position:fixed;inset:0;z-index:140;display:grid;place-items:center;padding:20px;background:#010f0899}#ogrQ>div{width:min(400px,100%);display:grid;gap:11px;text-align:center;background:linear-gradient(165deg,#15924f 0,#0b6136 45%,#053a20);border:1px solid #ffffff4d;border-radius:24px;padding:22px 20px 18px;box-shadow:0 24px 60px #000b;animation:ogrC .25s ease-out}#ogrQ i{display:grid;place-items:center;width:60px;height:60px;margin:0 auto;border-radius:19px;background:linear-gradient(180deg,#fff,#c9f7dc);color:#04311b}#ogrQ i .ik{width:36px;height:36px}#ogrQ h2{font-size:22px;line-height:1.2;font-weight:800}#ogrQ p{font-weight:500;color:#e4f6ec;line-height:1.45}#ogrQ .ak{min-height:54px;font-size:17px}
@keyframes ogrC{from{opacity:0;transform:translateY(16px)}}@media(prefers-reduced-motion:reduce){#ogrT .dl,#ogrT .kt{transition:none;animation:none}#ogrQ>div{animation:none}}`;
const giydir = () => { if (!document.getElementById('ogrS')) { const s = el('style', { id: 'ogrS' }); s.textContent = CSS; document.head.append(s); } };
/* stadyum ikonları index.html içindeki listede, kariyer ikonları ikon.js içinde */
const ikon = i => (document.getElementById('i-' + i) ? `<svg class="ik" aria-hidden="true"><use href="#i-${i}"/></svg>` : ik(i));
const düğme = (c, i, yazı, iş) => { const b = el('button', { c, type: 'button', onclick: iş, h: (i ? ikon(i) : '') + '<span></span>' }); b.lastChild.textContent = yazı; return b; };

/* ---------- Rehber ----------  B: [{ad, söz, düğme, iş, L}], a: açık bölüm, bu: şu an bulunulan yerin k'si */
export function rehber(B, a = 0, bu = null) {
  giydir(); q('#ogrR')?.remove(); const önce = document.activeElement, gövde = el('div'), sek = el('div', { c: 'ogrS', role: 'tablist' }), kapat = () => { R.remove(); removeEventListener('keydown', tuş, true); önce?.focus?.({ preventScroll: true }); }, tuş = e => { e.stopPropagation(); if (e.key == 'Escape') kapat(); };
  const R = el('div', { id: 'ogrR', c: 'ogr', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Öğretici' }, el('header', {}, el('div', {}, el('i', { h: ikon('okul') }), el('h2', {}, 'Öğretici'), el('button', { c: 'kpt', 'aria-label': 'Kapat', onclick: kapat, h: ik('carpi') })), B.length > 1 ? sek : null), gövde);
  const madde = m => el('div', { c: 'ogrM' + (bu && m.k == bu ? ' bu' : '') }, m.t ? el('i', { c: 't' + (m.yk ? ' yk' : '') }, m.t) : el('i', { h: ikon(m.i) }), el('div', {}, el('h3', {}, m.h), el('p', {}, m.y)));
  const çiz = () => { const b = B[a]; sek.replaceChildren(...B.map((x, i) => el('button', { role: 'tab', type: 'button', 'aria-selected': String(i == a), onclick: () => { a = i; çiz(); } }, x.ad))); const bur = bu ? b.L.filter(m => m.k == bu) : [], öte = b.L.filter(m => !bur.includes(m));
    gövde.replaceChildren(el('section', {}, el('div', { c: 'ogrG' }, el('p', {}, b.söz), düğme('ak', b.ik || 'oyna', b.düğme, () => { kapat(); b.iş(); })), bur.length ? [el('p', { c: 'ogrA' }, 'Şu an buradasın'), bur.map(madde), el('p', { c: 'ogrA' }, 'Öteki yerler')] : null, öte.map(madde))); gövde.scrollTop = 0; };
  çiz(); document.body.append(R); addEventListener('keydown', tuş, true); R.querySelector('.kpt').focus({ preventScroll: true }); return kapat;
}

/* ---------- Tur ----------  yeri parlatır, yanında anlatır. L: {h, y, s: () => eleman, önce} ; bitti(sonuna geldi mi) */
export function tur(L, { bitti, son = 'Bitti' } = {}) {
  giydir(); q('#ogrT')?.remove(); let i = 0, iş = 0; const dl = el('div', { c: 'dl yok' }), kt = el('div', { c: 'kt', role: 'dialog', 'aria-live': 'polite' }), T = el('div', { id: 'ogrT', c: 'ogr' }, dl, kt);
  const kapat = oldu => { iş++; T.remove(); removeEventListener('keydown', tuş, true); removeEventListener('resize', ölç); bitti?.(!!oldu); }, git = n => { if (n < 0) return; if (n >= L.length) return kapat(true); i = n; göster(); };
  const tuş = e => { e.stopPropagation(); if (e.key == 'Escape') kapat(); else if (e.key == 'ArrowRight') git(i + 1); else if (e.key == 'ArrowLeft') git(i - 1); };
  /* parlayan yeri ve kartı yerleştirir; büyük yerlerin görünen kısmı parlar */
  const ölç = () => { const W = innerWidth, H = innerHeight, yan = W > 640 && H < 480, gn = yan ? 330 : Math.min(430, W - 24), e = L[i].s?.(); kt.style.width = gn + 'px'; const ka = kt.offsetHeight, yer = (x, y) => { kt.style.left = Math.max(12, Math.min(W - gn - 12, x)) + 'px'; kt.style.top = Math.max(8, y) + 'px'; };
    let r = e?.isConnected ? e.getBoundingClientRect() : null, x0, x1, y0, y1; if (r) { const c = e.closest('main,#dock')?.getBoundingClientRect() || { top: 0, bottom: H }; x0 = Math.max(6, r.left - 6); x1 = Math.min(W - 6, r.right + 6); y0 = Math.max(6, c.top, r.top - 6); y1 = Math.min(H - 6, c.bottom, r.bottom + 6); if (x1 - x0 < 16 || y1 - y0 < 16) r = null; } dl.classList.toggle('yok', !r);
    if (!r) { dl.style.cssText = `left:${W / 2}px;top:${H * .32}px;width:0;height:0`; return yer((W - gn) / 2, (H - ka) * (yan ? .5 : .42)); }
    if (yan) { const sol = (x0 + x1) / 2 > W * .62; if (sol) x0 = Math.max(x0, gn + 26); else x1 = Math.max(x0 + 60, Math.min(x1, W - gn - 26)); yer(sol ? 12 : W - gn - 12, Math.min(H - ka - 8, Math.max(8, (y0 + y1 - ka) / 2))); }
    else { let y; if (H - y1 >= ka + 24) y = y1 + 14; else if (y0 >= ka + 24) y = y0 - ka - 14; else if (y0 < H * .4) { /* sığmıyor: yerin üst ucu görünür, kart alta oturur */ y = H - ka - 10; y1 = Math.max(y0 + 40, y - 12); } else { y = 10; y0 = Math.min(y1 - 40, y + ka + 12); } yer((x0 + x1 - gn) / 2, y); }
    dl.style.cssText = `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px`; };
  async function göster() {
    const b = ++iş, m = L[i]; m.önce?.(); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30))); if (b != iş) return; const e = m.s?.(); e?.scrollIntoView({ block: e.offsetHeight > innerHeight * .5 ? 'start' : 'center', inline: 'center' });
    const ileri = düğme('ak', null, i == L.length - 1 ? son : 'İleri', () => git(i + 1)); kt.replaceChildren(el('h2', {}, m.h), el('span', { c: 'sy' }, `${i + 1} / ${L.length}`), el('p', {}, m.y), el('div', { c: 'dz' }, i ? düğme('', null, 'Geri', () => git(i - 1)) : düğme('bç', null, 'Geç', () => kapat()), ileri, i && i < L.length - 1 ? düğme('bç', null, 'Geç', () => kapat()) : null)); ileri.focus({ preventScroll: true }); ölç(); setTimeout(() => b == iş && ölç(), 260);
  }
  dl.onclick = () => git(i + 1); document.body.append(T); addEventListener('keydown', tuş, true); addEventListener('resize', ölç); göster(); return kapat;
}

/* ---------- Küçük soru kutusu ---------- */
export function sor({ i = 'okul', h, y, evet, hayır = 'Gerek yok', iş, geç }) {
  giydir(); q('#ogrQ')?.remove(); const kapat = () => { Q.remove(); removeEventListener('keydown', tuş, true); }, tuş = e => { e.stopPropagation(); if (e.key == 'Escape') { kapat(); geç?.(); } };
  const Q = el('div', { id: 'ogrQ', c: 'ogr', role: 'dialog', 'aria-modal': 'true', 'aria-label': h }, el('div', {}, el('i', { h: ikon(i) }), el('h2', {}, h), el('p', {}, y), düğme('ak', 'oyna', evet, () => { kapat(); iş(); }), düğme('', null, hayır, () => { kapat(); geç?.(); }))); document.body.append(Q); addEventListener('keydown', tuş, true); Q.querySelector('.ak').focus({ preventScroll: true }); return kapat;
}

/* ---------- Bölümler ---------- */
export const BÖL = {
  kar: iş => ({ ad: 'Kariyer', söz: 'Menüleri tek tek gezip ne işe yaradıklarını yerinde gösterelim.', düğme: 'Kariyerde göster', L: KAR, iş }),
  maç: iş => ({ ad: 'Maç', söz: 'Alıştırma maçında skor ve süre yok. Her tuşu bir kez deneyerek öğrenirsin.', düğme: 'Alıştırma maçı yap', ik: 'mac', L: MAÇ, iş }),
  stad: iş => ({ ad: 'Stadyum', söz: 'Stadyumun içindeki düğmeleri tek tek, yerinde gösterelim.', düğme: 'Stadyumda göster', L: STAD, iş }),
};
/* ilk ekrandan: seçilen bölüme girip oradan başlatır (window.OGR'yi kariyer.js ve aşağıdaki stadGiriş okur) */
export const ilkRehber = ilk => rehber([BÖL.kar(() => { window.OGR = 'kar'; ilk.querySelector('#ilkK').click(); }), BÖL.maç(() => { window.OGR = 'maç'; ilk.querySelector('#ilkK').click(); }), BÖL.stad(() => { window.OGR = 'stad'; ilk.querySelector('#ilkS2').click(); })]);

/* Stadyumu gez: menü kapalıysa açılır, tur bitince ilk sekmeye dönülür */
export function stadTur() {
  işaretle('stad'); if (q('#mode [data-v=dig]')?.getAttribute('aria-pressed') == 'true') q('#mode [data-v=see]').click(); if (q('#dock')?.hidden) q('#unfold')?.click(); const L = STAD.filter(m => m.s).map(m => ({ ...m, önce: () => m.k && q('#sek [aria-pressed=true]')?.dataset.v != m.k && sekA(m.k) }));
  tur(L, { bitti: () => { if (q('#sek [aria-pressed=true]')?.dataset.v != 'yer') sekA('yer'); const d = q('#dock'); if (d) d.scrollTop = 0; } });
}
export const stadRehber = () => rehber([BÖL.stad(stadTur)]);
export function stadGiriş() {
  const istek = window.OGR == 'stad'; window.OGR = null; if (!istek && gördü('stad')) return; let n = 0; /* yükleme yazısı kalkınca başlar */
  const bak = () => { if (document.getElementById('load') && !document.getElementById('load').hidden && n++ < 240) return setTimeout(bak, 250); if (document.getElementById('ekr')?.hidden === false) return; if (istek) return stadTur(); işaretle('stad'); sor({ h: 'İlk kez mi geldin?', y: 'Nerede ne var, bir dakikada gösterelim. Sonra da üstteki "Öğretici" düğmesinden açabilirsin.', evet: 'Göster', iş: stadTur }); }; setTimeout(bak, 400);
}
