/* Öğretici: "burası ne, ne işe yarar" rehberi ve ekranda tek tek gösteren tur.
   İlk ekran, kariyer ve Stadyumu gez aynı listeleri kullanır; 3D parça yüklemez.
   Bir maddede k: bölüm, i: ikon, h: başlık, y: açıklama, s: turda parlayacak yer (yoksa madde yalnız rehberde görünür) */
import { el } from './kariyer/el.js';
import { ik } from './kariyer/ikon.js';
import { tuşKüçük } from './kariyer/tus.js';

const q = s => document.querySelector(s), bul = (s, r) => [...document.querySelectorAll(s)].find(x => r.test(x.textContent)), kutuda = r => bul('main .k', r), ayar = r => bul('main .ays', r) || kutuda(r);

/* ---------- Kariyer menüleri ---------- */
export const KAR = [
  { k: 'maç', i: 'mac', h: 'Maç', y: 'Sıradaki rakibin burada yazar. "Maça çık" dersen maçı kendin oynarsın. "Hızlı geç" dersen maç tahtada akar: hızlandırır, durdurur, oyuncu değiştirir, talimat verirsin.', s: () => kutuda(/Maça çık|Haftayı geç|sezonuna başla/) || q('main .k') },
  { k: 'maç', i: 'form', h: 'Takımın durumu', y: 'Sıran, puanın, attığın ve yediğin gol, takımın morali. Moral yükselince oyuncular daha iyi oynar.', s: () => q('main .künye.dört') },
  { k: 'maç', i: 'hedef', h: 'Yönetim', y: 'Sezonun ilk maçından önce yönetimle toplanırsın. Hedefi seçersin, büyük hedefe büyük bütçe verirler. Bu bar sana olan güvenleri. Sıfıra inerse kovulursun.', s: () => q('main .yön') },
  { k: 'maç', i: 'zarf', h: 'Mesajlar', y: 'Oyuncular, scout, yönetim, sağlık ekibi ve taraftar sana yazar. Teklif mesajına dokununca o teklife gidersin. Oyuncunun sorusuna verdiğin cevap moralini değiştirir.', s: () => q('#zarfB') },
  { k: 'maç', i: 'sohbet', h: 'Platform54', y: 'Taraftarlar burada yazar. Kazanınca överler, kaybedince sana yüklenirler. Her oyuncunun bir vekili var: oyuncusunu oynatmazsan hesabını senden sorar.', s: () => q('main .p54K:not([hidden])') },
  { k: 'maç', i: 'mikrofon', h: 'Röportaj', y: 'Maç sonunda muhabir soru sorar. Verdiğin cevap morali ya da bütçeyi değiştirir.' },
  { k: 'maç', i: 'megafon', h: 'Devre arası', y: 'İlk yarı bitince takıma ne diyeceğini seçersin. Skora ve oyuncuların moraline göre kimi açılır, kimi bozulur. En çok iki oyuncuyla ayrıca konuşabilirsin.' },
  { k: 'maç', i: 'bilgi', h: 'Hakem ve VAR', y: 'Hakem bazen yanılır. 2. Lig\'de VAR yok, karar kalır. 1. Lig\'de ve Süper Lig\'de hakem ekrana gidip kararı düzeltir.' },
  { k: 'maç', i: 'alev', h: 'Önemli maç', y: 'Liderlik maçı, play-off, kupa yarı finali ve finali gibi maçlarda seremoni olur, kendi evindeyse tribün koreografi yapar.' },
  { k: 'puan', i: 'puan', h: 'Puan durumu', y: 'Galibiyet, beraberlik, mağlubiyet, attığın ve yediğin gol, averaj ve puan burada. 2. Lig\'de birinci direkt 1. Lig\'e çıkar, 2 ile 5 arası play-off oynar, kırmızı sıralar küme düşer.', s: () => q('main table') },
  { k: 'puan', i: 'kupa', h: 'Avrupa kupaları', y: 'Süper Lig\'de birinci ve ikinci Şampiyonlar Ligi\'ne, üçüncü Avrupa Ligi\'ne, dördüncü Konferans Ligi\'ne gider. Türkiye Kupası\'nı kazanan da Avrupa\'ya çıkar. Avrupa maçların hafta arasında oynanır.' },
  { k: 'fikstür', i: 'fikstur', h: 'Fikstür', y: 'Hangi hafta kiminle oynayacağın ve oynadığın maçların skoru burada. Türkiye Kupası en üstte durur.', s: () => q('main .yakın') || q('main .k') },
  { k: 'kadro', i: 'kadro', h: 'İlk on bir', y: 'Bir oyuncuya dokun, o yere en uygun oyuncular açılır, birine dokununca değişir. Beyaz kutudaki sayı oyuncunun gücü.', s: () => q('#saha2') },
  { k: 'kadro', i: 'degis', h: 'Diziliş ve oyun anlayışı', y: 'Dizilişi buradan seç. Sahanın altındaki Savunma, Dengeli ve Hücum takımın ne kadar önde oynayacağını belirler.', s: () => q('#dizB') },
  { k: 'kadro', i: 'artis', h: 'Gelişim', y: 'Oyuncular oynadıkça gelişir. Süresi, maç notu ve potansiyeli yüksek olanın çubuğu hızlı dolar, dolunca gücü 1 artar. Her maçtan sonra kimin ne kadar geliştiğini görürsün.', s: () => q('main .künye.dört') },
  { k: 'kadro', i: 'antrenman', h: 'Antrenman', y: 'Haftanın temposunu ve çalışmasını seç. Sert antrenman geliştirir ama yorar, yorgun oyuncu daha kolay sakatlanır.', s: () => bul('main button', /Antrenman/) },
  { k: 'kadro', i: 'saglik', h: 'Sakatlık', y: 'Kim sakat, kaç hafta yok, kim riskli, burada yazar. Maçta biri sakatlanırsa yerine kimin gireceğini sen seçersin.', s: () => bul('main button', /Sağlık/) },
  { k: 'transfer', i: 'suz', h: 'Transfer havuzu', y: 'Oyuncuları mevkiye, güce ve fiyata göre süz. Havuzdaki oyuncular hayali.', s: () => q('main .süz') },
  { k: 'transfer', i: 'para', h: 'Teklif vermek', y: 'Oyuncuya dokun, bonservis ya da kiralık teklif ver. Az verirsen reddederler, ortadaysa karşı teklif gelir. İstersen kabul et, istersen masadan kalk.', s: () => q('main .liste button') },
  { k: 'transfer', i: 'etiket', h: 'Oyuncu satmak', y: '"Satış" bölümünde kendi oyuncunu satışa koyarsın. Sana gelen teklifler de orada durur.', s: () => q('main [aria-label="Transfer bölümü"]') },
  { k: 'transfer', i: 'durbun', h: 'Scout ekibi', y: '"Scout" bölümünde yıllık ücretle ekip tutarsın. Ucuza genç oyuncu bulurlar. Yıldız arttıkça daha sık haber verir, daha az yanılırlar.', s: () => bul('main [aria-label="Transfer bölümü"] button', /Scout/) },
  { k: 'transfer', i: 'yildiz', h: 'Gözlem ve kiralama', y: 'Beğendiğin oyuncuyu "Gözleme al" ile işaretle, havuz yenilense de listende kalır. Kendi gencini kiralık listesine koyarsan başka kulüpte oynayıp gelişir.', s: () => q('main .liste button') },
  { k: 'kulüp', i: 'bina', h: 'Kulüp', y: 'Kasa, yıllık maaşlar, sezon sonu tahmini ve yönetimin güveni üstte. Kulübün bütün bölümleri altta.', s: () => q('main .klH') },
  { k: 'sözleşme', i: 'imza', h: 'Sözleşmeler', y: 'Her oyuncunun maaşı ve süresi var. Süresi bitene yeni sözleşme öner, uzatmazsan sezon sonunda bedelsiz gider.', s: () => q('main .liste button') },
  { k: 'tesis', i: 'calis', h: 'Tesisler', y: 'Antrenman merkezi oyuncuları hızlı geliştirir, altyapı iyi gençler çıkarır, sağlık merkezi sakatları erken döndürür. İnşaat birkaç hafta sürer.', s: () => q('main .yp') },
  { k: 'stadyum', i: 'bilet', h: 'Stadyum', y: 'Bilet fiyatını sen koyarsın. Pahalı olursa tribün boşalır, ucuz olursa dolar ama az para girer. Tribünleri de buradan büyütürsün.', s: () => q('main .blt') },
  { k: 'ekip', i: 'kisiler', h: 'Teknik ekip', y: 'Yardımcı hoca, kondisyoner, kaleci hocası ve fizyoterapist tut. Yıldızı çok olan daha çok işe yarar, maaşı da yüksektir.', s: () => q('main .liste') },
  { k: 'yönetim', i: 'hedef', h: 'Yönetim odası', y: 'Yönetim barı kazandıkça dolar, kötü gidersen düşer. Sıfıra inerse görevine son verilir. Bar yüksekken ek para ya da tesis desteği isteyebilirsin.', s: () => q('main .gvn') },
  { k: 'kupalar', i: 'kupa', h: 'Kupa odası', y: 'Kazandığın kupalar ve kulübün rekorları burada durur.', s: () => q('main .raf') },
  { k: 'bütçe', i: 'cuzdan', h: 'Bütçe', y: 'Bu sezon ne girdi ne çıktı. Bilet, galibiyet, sponsor ve kupa para getirir. Maaşlar, bakım ve transferler götürür.', s: () => q('main .kasa') },
  { k: 'ayar', i: 'ayar', h: 'Ayarlar', y: 'Hocanın görünüşü, maç süresi, ekranın yan ya da dik durması ve tribün sesi. Zorluk kariyerin başında seçilir, sonra değişmez.', s: () => ayar(/Maç süresi/) },
  { k: 'ayar', i: 'goz', h: 'Tribün şovu', y: 'Önemli maçlardaki seremoni ve koreografiyi beklemeden buradan izlersin.', s: () => ayar(/Tribün şovu/) },
];

/* ---------- Maç tuşları ----------  t: tuşun çizimi (kariyer/tus.js), yön: parmağın kayacağı yönler; k: alıştırma maçındaki adım (kısa: alıştırmada yazan) */
export const MAÇ = [
  { k: 'koş', t: '', i: 'dokun', h: 'Koş', y: 'Parmağını ekranın sol tarafına koy ve sürükle. Oyuncun o yöne koşar.' },
  { k: 'depar', t: 'depar', h: 'Depar', y: 'Büyük tuş. Basılı tutunca hızlanırsın. Uzun basarsan oyuncun yorulur.', kısa: 'Koşarken Depar\'a basılı tut, hızlanırsın.' },
  { k: 'pas', t: 'pas', yön: 'üs', h: 'Pas', y: 'Dokunursan yakına, yumuşak gider. Basılı tutunca güç çubuğu dolar: ne kadar dolarsa o kadar sert ve uzağa gider. Yerdeki beyaz yuvarlak topun gideceği yer.', kısa: 'Arkadaşına doğru dön, Pas\'a bas ve bırak. Basılı tutarsan güç çubuğu dolar, top daha sert ve uzağa gider.' },
  { k: 'hava', t: 'pas', yön: 'ü', h: 'Havadan pas', y: 'Pas ya da Ara pası tuşunu yukarı kaydırıp bırakırsan top havadan gider. Bırakmadan bekletirsen daha uzağa gider.', kısa: 'Şimdi Pas\'a bas, parmağını yukarı kaydır ve bırak. Top havadan gider.' },
  { k: 'sert', t: 'pas', yön: 's', h: 'Sert pas', y: 'Pas ya da Ara pası tuşunu sağa kaydırırsan gücü beklemeden sert gider.', kısa: 'Pas\'a bas ve parmağını sağa kaydır. Top sert gider.' },
  { k: 'ara', t: 'ara', yön: 'üs', h: 'Ara pası', y: 'Topu arkadaşının önüne, koşu yoluna atar. Basılı tutup gücü doldurursan daha ileriye, daha sert gider. Sarı yuvarlak topun gideceği yer.' },
  { k: 'uzak', t: 'uzak', h: 'Uzaklaştır', y: 'Kendi yarı sahandayken Şut tuşunun yerinde çıkar. Topu ileri, uzağa vurursun. Çubukla yön verirsin. Rakip korner kullanırken de çıkar: top havadayken basarsan oyuncun kafayla uzaklaştırır.', kısa: 'Kendi yarı sahandasın. Uzaklaştır\'a dokun, topu ileri vur.' },
  { k: 'şut', t: 'şut', h: 'Şut', y: 'Rakip sahaya geçince çıkar. Basılı tut, güç dolunca bırak. Az doldurursan yumuşak, çok doldurursan sert gider. Soldaki çubukla köşe seçersin.', kısa: 'Şut\'a basılı tut, çubuk yarıyı geçince bırak. Soldaki çubukla köşe seçersin.' },
  { k: 'tür', t: 'şut', yön: 'üsa', h: 'Şut çeşitleri', y: 'Şut\'a basılıyken parmağını kaydır: sağa çok sert, aşağı plase (köşeye, yumuşak), yukarı aşırtma (kalecinin üstünden).', kısa: 'Şut\'a bas, parmağını sağa, aşağı ya da yukarı kaydır, sonra bırak. Sağ sert, aşağı plase, yukarı aşırtma.' },
  { t: 'şut', yön: 'üs', h: 'Röveşata, vole, topuk', y: 'Orta ya da havadan pas gelirken Şut\'a bas: oyuncun top yere inmeden vurur, kafa, vole, uçan kafa ya da röveşata olur. Ortada yukarı kaydırırsan röveşata, sağa kaydırırsan vole dener. Kaleye yakın ve arkan dönükken Şut\'a basarsan topukla vurur.' },
  { t: '', i: 'antrenman', h: 'Çalım', y: 'Koşarken çubuğu aynı yöne iki kez hızlıca kaydır: öne kaydırırsan topu ileri atıp hızlanır. Depar\'a dokunup kaydırınca başka çalımlar çıkar. Toplam 50 çalım var, hepsi Maç ekranındaki Antrenman\'da.' },
  { k: 'değiş', t: 'değiş', yön: 'üsal', h: 'Oyuncu değiştir', y: 'Top rakipteyken topa en yakın oyuncuna geçersin. Tuşu bir yöne kaydırırsan o taraftaki oyuncuna geçersin.', kısa: 'Top rakipte. Değiştir\'e dokun, topa yakın oyuncuna geç.' },
  { k: 'takip', t: 'takip', h: 'Yakından takip et', y: 'Basılı tut. Oyuncun rakiple kendi kalen arasında kalır, onunla beraber koşar.', kısa: 'Yakından takip et\'e basılı tut. Oyuncun rakibin önünü keser.' },
  { k: 'kap', t: '', i: 'kadro', h: 'Top kap', y: 'Tuşu yok. Topun üstüne koş, oyuncun kendisi kapmaya çalışır. Bazen rakip kazanır, yeniden dene.', kısa: 'Bunun tuşu yok. Topun üstüne koş, oyuncun kendisi kapar.' },
  { k: 'kay', t: 'kay', h: 'Topa kay', y: 'Yerden kayarak girersin. Geç kalırsan faul ve kart olur.', kısa: 'Rakibe yaklaş, Topa kay\'a dokun. Maçta geç kalırsan faul olur.' },
  { t: 'depar', h: 'Depar ve baskı', y: 'Top rakipteyken basılı tut. Hem hızlanırsın hem iki arkadaşın da topa basar. Arkada boşluk kalabilir.' },
  { k: 'harita', t: '', i: 'harita', h: 'Küçük harita', y: 'Yeşil noktalar biziz, büyük olan senin oyuncun. Beyaz nokta top. Moladan kapatabilirsin.' },
  { k: 'mola', t: '', i: 'dur', h: 'Mola', y: 'Sağ üstteki iki çizgi maçı durdurur. Oyuncu değiştirme, tribün sesi ve maçı hızlı geçme orada.' },
  { t: '', i: 'ses', h: 'Tribün', y: 'Top bizdeyken beste ve davul çalar. Kendi evinde top rakibe geçince bazen ıslık gelir.' },
  { t: '', i: 'uyari', h: 'Penaltı', y: 'Çubukla köşe seç, Şut\'a basılı tut ve bırak. Rakip atarken vuruş anında çubuğu atlayacağın yöne tut.' },
];

/* ---------- Stadyumu gez ----------  k: alttaki menüde açılacak sayfa (yoksa sayfa kapanır) */
const alt = v => q(`#sek [data-v=${v}]`), yer = v => () => q(`#places [data-v="${v}"]`);
export const STAD = [
  { i: 'dokun', h: 'Etrafına bak', y: 'Parmağını sürükle, stadyumun etrafında dön. İki parmakla yakınlaş. Bir koltuğa dokunursan oradan bakarsın.', s: () => null, tur: 1 },
  { i: 'ort', h: 'Alttaki menü', y: 'Her şey burada. Birine dokun, sayfası açılır. Kapatmak için çarpıya ya da ekranın boş yerine dokun.', s: () => q('#sek') },
  { k: 'yer', i: 'stadyum', h: 'Dijital tribün', y: 'Ayrı bir ekran açılır. Koltuğunu ya da bir davulu seç, takma adını yaz, otur. Sonra “Stadı gez” ile havadan dolaş, kendi besteni seçip tribünle söyle.', s: yer('dig') },
  { k: 'yer', i: 'walk', h: 'Maç önü', y: 'Stadyumun dışında yürürsün. Köfte ekmek ya da tavuk pilav ye, atkı ve formalara bak, gişeden biletini al, turnikeden geç, tribüne gir.', s: yer('walk') },
  { k: 'yer', i: 'kamp', h: 'Toplanma yeri', y: 'Stadyumun karşısındaki ağaçlık alan. Maçtan önce arabasını çeken gelir, kamp sandalyesinde oturur. Beste söyleyenlere katıl, davulu sen çal.', s: yer('kamp') },
  { i: 'yer', h: 'Yürürken', y: 'Soldaki yuvarlak yürütür, yana itersen dönersin. Ekranı sürükleyince etrafına bakarsın. Bir yere yaklaşınca altta düğme çıkar, orada ne yapacağın onun üstünde yazar.' },
  { k: 'yer', i: 'drum', h: 'Davul kulesi', y: 'Tribünün önündeki kuleye çıkarsın. Tek ve Düm tuşlarıyla davulu sen çalarsın, üstteki kutularla meşaleyi, atkıyı ve ışıkları başlatırsın.', s: yer('drum') },
  { k: 'yer', i: 'oyn', h: 'Futbolcu ol', y: 'Tünelden sahaya futbolcunun gözünden çıkarsın.', s: yer('oyn') },
  { k: 'yer', i: 'pen', h: 'Penaltı at', y: 'Sahaya in, topu parmağınla kaleye doğru kaydır.', s: yer('pen') },
  { k: 'yer', i: 'dogu', h: 'Tribünler', y: 'Dört tribünden birine dokun, sahaya oradan bak.', s: () => q('#places .dört') },
  { k: 'yer', i: 'tarih', h: 'Tarihçe', y: 'Stadyumun yapımını baştan izlersin. Kaydırdıkça inşaat ilerler, her adımda tarihi, ne yapıldığı ve kaynağı yazar.', s: yer('tarih') },
  { k: 'trib', i: 'gala', h: 'Tribün şovu', y: 'Meşale yak, koreografi, atkı şovu, telefon ışıkları. Birine dokun, tribün başlasın. Pankartını da burada boyayıp tribüne asarsın.', s: () => q('#show') },
  { k: 'kol', i: 'koltuk', h: 'Koltuk seç', y: 'Haritadan bloğunu seç, sıranı ve koltuğunu ayarla, sahayı tam o koltuktan gör. En üstteki yazı nerede oturduğunu gösterir.', s: () => q('#pkol') },
  { i: 'nota', h: 'Beste seç', y: 'Tribünün söyleyeceği besteyi seç. İstersen hepsi sırayla çalar.', s: () => alt('bes') },
  { k: 'ort', i: 'ort', h: 'Hava ve ışık', y: 'Güneş, yağmur, sis. Altındaki sıradan gündüz, akşam ya da geceyi seç.', s: () => q('#hava') },
  { k: 'ort', i: 'macgunu', h: 'Boş ya da dolu', y: '"Maç günü" tribünleri doldurur, "Boş stadyum" boşaltır.', s: () => q('#crowd') },
  { k: 'ort', i: 'grafik', h: 'Grafik', y: 'Telefonun ısınır ya da takılırsa "Düşük" seç. "Oto" telefonuna göre kendisi ayarlar.', s: () => q('#grafik') },
  { k: 'ort', i: 'dokun', h: 'Bakış hızı', y: 'Etrafına bakarken dönüş yavaş ya da hızlı gelirse buradan ayarla.', s: () => q('#bakis') },
  { i: 'ses', h: 'Ses', y: 'Besteleri ve tribün sesini buradan açıp kapatırsın.', s: () => q('#ses') },
  { i: 'ev', h: 'İlk ekran', y: 'Kariyere geçmek için buradan başa dönersin. Bu anlatım da sağ üstteki şapkada durur.', s: () => q('#geri') },
];

/* ---------- Görülenler ---------- */
const AN = 'sakaryaspor-ogretici', oku = () => { try { return JSON.parse(localStorage.getItem(AN)) || {}; } catch { return {}; } };
export const gördü = k => !!oku()[k], işaretle = k => { try { localStorage.setItem(AN, JSON.stringify({ ...oku(), [k]: 1 })); } catch { /* kayıt kapalıysa bir daha sorar */ } };

/* ---------- Görünüş ---------- */
const CSS = `
.ogr{--st:env(safe-area-inset-top,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px);--sr:env(safe-area-inset-right,0px);font:600 15px/1.4 "Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif;color:#fff}
.ogr h2,.ogr h3,.ogr p{margin:0}.ogr button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 16px;border:0;border-radius:18px;box-shadow:inset 0 0 0 1px #ffffff1f;background:#ffffff14;font-size:15px;font-weight:700;color:#fff}.ogr button.ak{background:linear-gradient(180deg,#fff,#d3f8e2);color:#04331d;font-weight:800;box-shadow:0 8px 22px #0003}.ogr button:active{transform:translateY(1px)}.ogr button svg{pointer-events:none}
.ogr .ik{width:22px;height:22px;flex:none;display:block;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
#ogrR{position:fixed;inset:0;z-index:150;display:grid;grid-template-rows:auto minmax(0,1fr);background:radial-gradient(120% 55% at 50% 0,#0f3f29 0,#08271a 45%,#04170e 85%)}
#ogrR>header{display:grid;gap:12px;width:min(640px,100%);margin:0 auto;padding:calc(14px + var(--st)) calc(16px + var(--sr)) 12px calc(16px + var(--sl))}#ogrR>header>div:first-child{display:flex;align-items:center;gap:12px}#ogrR h2{flex:1;font-size:26px;line-height:1.1;font-weight:800;letter-spacing:-.035em}#ogrR header>div:first-child>i{display:grid;place-items:center;width:46px;height:46px;border-radius:16px;background:#ffffff14;box-shadow:inset 0 0 0 1px #ffffff1f;color:#8dffbd}#ogrR header>div:first-child>i .ik{width:27px;height:27px}#ogrR .kpt{width:46px;padding:0;border-radius:50%}
.ogrS{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:3px;background:#00000047;box-shadow:inset 0 0 0 1px #ffffff17;border-radius:20px;padding:4px}.ogr .ogrS button{min-height:42px;padding:0 4px;border-radius:16px;background:none;color:#cfe3d7;box-shadow:none}.ogr .ogrS button[aria-selected=true]{background:linear-gradient(180deg,#fff,#d3f8e2);color:#04331d;font-weight:700}
#ogrR>div{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px calc(16px + var(--sr)) calc(26px + var(--sb)) calc(16px + var(--sl))}#ogrR>div>section{width:min(608px,100%);margin:0 auto;display:grid;gap:9px}
.ogrG{display:grid;gap:10px;background:#ffffff12;box-shadow:inset 0 0 0 1px #ffffff1f;border-radius:26px;padding:18px;margin-bottom:5px}.ogrG p{font-weight:500;color:#dcebe2;line-height:1.45}.ogr .ogrG .ak{min-height:52px;font-size:16.5px}
.ogrM{display:grid;grid-template-columns:52px minmax(0,1fr);gap:13px;align-items:center;background:#ffffff0b;box-shadow:inset 0 0 0 1px #ffffff14;border-radius:22px;padding:13px 16px 14px 13px}.ogrM h3{font-size:16.5px;line-height:1.25;font-weight:700;letter-spacing:-.02em}.ogrM p{margin-top:2px;font-size:14px;line-height:1.42;font-weight:500;color:#bfd5c8}
.ogrM>i{display:grid;place-items:center;width:46px;height:46px;margin:auto;border-radius:16px;background:#ffffff12;color:#8dffbd;font-style:normal}.ogrM>i .ik{width:25px;height:25px}.ogrM>i.t{position:relative;width:52px;height:52px;border-radius:50%;background:#03130b94;box-shadow:inset 0 0 0 2px #8dffbdd9}.ogrM>i.t svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ogrM u{position:absolute;border:3.6px solid #0000}.ogrM .oü{top:1px;left:50%;margin-left:-3.6px;border-bottom-color:#fff}.ogrM .oa{bottom:1px;left:50%;margin-left:-3.6px;border-top-color:#fff}.ogrM .os{right:1px;top:50%;margin-top:-3.6px;border-left-color:#fff}.ogrM .ol{left:1px;top:50%;margin-top:-3.6px;border-right-color:#fff}
.ogrM.bu{background:#8dffbd1a;box-shadow:inset 0 0 0 1.5px #8dffbd8c}.ogrA{font-size:14.5px;font-weight:700;color:#8dffbd;margin:6px 2px 0}.ogrA~.ogrA{color:#cfe3d7}
@media(orientation:landscape) and (max-height:560px){#ogrR>header{width:min(940px,100%);display:flex;align-items:center;padding-bottom:8px;padding-top:calc(8px + var(--st))}#ogrR>div>section{width:min(908px,100%);grid-template-columns:1fr 1fr}.ogrG,.ogrA{grid-column:1/-1}#ogrR>header>div:first-child{display:contents}#ogrR .ogrS{order:1;width:min(380px,48vw)}#ogrR .kpt{order:2}}
#ogrT{position:fixed;inset:0;z-index:160;overflow:hidden;touch-action:none}#ogrT .dl{position:absolute;border-radius:24px;box-shadow:0 0 0 200vmax #010f08c7;outline:3px solid #8dffbd;outline-offset:0;transition:all .28s cubic-bezier(.3,.8,.3,1);animation:ogrP 1.5s ease-in-out infinite}#ogrT .dl.yok{outline-color:#0000;animation:none}
@keyframes ogrP{50%{outline-offset:5px;outline-color:#8dffbd77}}
#ogrT .kt{position:absolute;left:12px;width:min(430px,calc(100% - 24px));display:grid;gap:9px;background:linear-gradient(175deg,#0f3a25f2,#07231af2 60%,#04170ef7);border-radius:26px;padding:18px 18px 16px;box-shadow:inset 0 0 0 1px #ffffff26,0 18px 44px #000a;transition:top .28s}#ogrT .kt h2{font-size:20px;line-height:1.2;font-weight:800;letter-spacing:-.03em;padding-right:58px}#ogrT .kt p{font-size:15px;line-height:1.45;font-weight:500;color:#dcebe2}#ogrT .sy{position:absolute;right:16px;top:17px;font-size:13px;font-weight:700;color:#cfe3d7;background:#0004;border-radius:9px;padding:3px 9px;font-variant-numeric:tabular-nums}
#ogrT .dz{display:flex;gap:8px;margin-top:2px}#ogrT .dz button{flex:0 0 auto}#ogrT .dz .ak{flex:1}#ogrT .bç{background:none;box-shadow:none;padding:0 10px;color:#cfe3d7}
#ogrQ{position:fixed;inset:0;z-index:140;display:grid;place-items:center;padding:20px;background:#010f0899}#ogrQ>div{width:min(400px,100%);display:grid;gap:11px;text-align:center;background:linear-gradient(175deg,#0f3a25f2,#07231af2 60%,#04170ef7);border-radius:32px;padding:26px 20px 20px;box-shadow:inset 0 0 0 1px #ffffff26,0 24px 60px #000b;animation:ogrC .25s ease-out}#ogrQ i{display:grid;place-items:center;width:60px;height:60px;margin:0 auto;border-radius:22px;background:#ffffff14;box-shadow:inset 0 0 0 1px #ffffff1f;color:#8dffbd}#ogrQ i .ik{width:34px;height:34px}#ogrQ h2{font-size:24px;line-height:1.15;font-weight:800;letter-spacing:-.035em}#ogrQ p{font-weight:500;color:#cfe3d7;line-height:1.45}#ogrQ .ak{min-height:54px;font-size:17px}
@keyframes ogrC{from{opacity:0;transform:translateY(16px)}}@media(prefers-reduced-motion:reduce){#ogrT .dl,#ogrT .kt{transition:none;animation:none}#ogrQ>div{animation:none}}`;
const giydir = () => { if (!document.getElementById('ogrS')) { const s = el('style', { id: 'ogrS' }); s.textContent = CSS; document.head.append(s); } };
/* stadyum ikonları index.html içindeki listede, kariyer ikonları ikon.js içinde */
const ikon = i => (document.getElementById('i-' + i) ? `<svg class="ik" aria-hidden="true"><use href="#i-${i}"/></svg>` : ik(i));
const düğme = (c, i, yazı, iş) => { const b = el('button', { c, type: 'button', onclick: iş, h: (i ? ikon(i) : '') + '<span></span>' }); b.lastChild.textContent = yazı; return b; };

/* ---------- Rehber ----------  B: [{ad, söz, düğme, iş, L}], a: açık bölüm, bu: şu an bulunulan yerin k'si */
export function rehber(B, a = 0, bu = null) {
  giydir(); q('#ogrR')?.remove(); const önce = document.activeElement, gövde = el('div'), sek = el('div', { c: 'ogrS', role: 'tablist' }), kapat = () => { R.remove(); removeEventListener('keydown', tuş, true); önce?.focus?.({ preventScroll: true }); }, tuş = e => { e.stopPropagation(); if (e.key == 'Escape') kapat(); };
  const R = el('div', { id: 'ogrR', c: 'ogr', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Öğretici' }, el('header', {}, el('div', {}, el('i', { h: ikon('okul') }), el('h2', {}, 'Öğretici'), el('button', { c: 'kpt', 'aria-label': 'Kapat', onclick: kapat, h: ik('carpi') })), B.length > 1 ? sek : null), gövde);
  const madde = m => el('div', { c: 'ogrM' + (bu && m.k == bu ? ' bu' : '') }, m.t ? el('i', { c: 't', h: tuşKüçük(m) }) : el('i', { h: ikon(m.i) }), el('div', {}, el('h3', {}, m.h), el('p', {}, m.y)));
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
    let r = e?.isConnected ? e.getBoundingClientRect() : null, x0, x1, y0, y1; if (r) { const c = e.closest('main,.kay')?.getBoundingClientRect() || { top: 0, bottom: H }; x0 = Math.max(6, r.left - 6); x1 = Math.min(W - 6, r.right + 6); y0 = Math.max(6, c.top, r.top - 6); y1 = Math.min(H - 6, c.bottom, r.bottom + 6); if (x1 - x0 < 16 || y1 - y0 < 16) r = null; } dl.classList.toggle('yok', !r);
    if (!r) { dl.style.cssText = `left:${W / 2}px;top:${H * .32}px;width:0;height:0`; return yer((W - gn) / 2, (H - ka) * (yan ? .5 : .42)); }
    if (yan) { const sol = (x0 + x1) / 2 > W * .55; if (sol) x0 = Math.max(x0, gn + 26); else x1 = Math.max(x0 + 60, Math.min(x1, W - gn - 26)); yer(sol ? 12 : W - gn - 12, Math.min(H - ka - 8, Math.max(8, (y0 + y1 - ka) / 2))); }
    else { let y; if (H - y1 >= ka + 24) y = y1 + 14; else if (y0 >= ka + 24) y = y0 - ka - 14; else if (y0 < H * .4) { /* sığmıyor: yerin üst ucu görünür, kart alta oturur */ y = H - ka - 10; y1 = Math.max(y0 + 40, y - 12); } else { y = 10; y0 = Math.min(y1 - 40, y + ka + 12); } yer((x0 + x1 - gn) / 2, y); }
    dl.style.cssText = `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px`; };
  async function göster() {
    const b = ++iş, m = L[i]; m.önce?.(); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30))); if (b != iş) return; const e = m.s?.(); e?.scrollIntoView({ block: e.offsetHeight > innerHeight * .5 ? 'start' : 'center', inline: 'center' });
    const ileri = düğme('ak', null, i == L.length - 1 ? son : 'İleri', () => git(i + 1)); kt.replaceChildren(el('h2', {}, m.h), el('span', { c: 'sy' }, `${i + 1} / ${L.length}`), el('p', {}, m.y), el('div', { c: 'dz' }, i ? düğme('', null, 'Geri', () => git(i - 1)) : düğme('bç', null, 'Geç', () => kapat()), ileri, i && i < L.length - 1 ? düğme('bç', null, 'Geç', () => kapat()) : null)); ileri.focus({ preventScroll: true }); ölç(); /* alttan açılan sayfa yerine oturunca yeniden ölçülür */ for (const t of [260, 560]) setTimeout(() => b == iş && ölç(), t);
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

/* Stadyumu gez: her adımda gereken sayfa açılır, bitince kapanır */
export function stadTur() {
  işaretle('stad'); const kapa = () => { if (!q('#dock').hidden) q('#skx').click(); if (!q('#liste').hidden) q('#lkapat').click(); };
  tur(STAD.filter(m => m.s).map(m => ({ ...m, önce: () => { if (!m.k) kapa(); else if (alt(m.k).getAttribute('aria-pressed') != 'true') alt(m.k).click(); } })), { bitti: kapa });
}
export const stadRehber = () => rehber([BÖL.stad(stadTur)]);
export function stadGiriş() {
  const istek = window.OGR == 'stad'; window.OGR = null; if (!istek && gördü('stad')) return; let n = 0; /* yükleme yazısı kalkınca başlar */
  const bak = () => { if (document.getElementById('load') && !document.getElementById('load').hidden && n++ < 240) return setTimeout(bak, 250); if (document.getElementById('ekr')?.hidden === false) return; if (istek) return stadTur(); işaretle('stad'); sor({ h: 'İlk kez mi geldin?', y: 'Nerede ne var, bir dakikada gösterelim. Sonra da sağ üstteki şapkadan açabilirsin.', evet: 'Göster', iş: stadTur }); }; setTimeout(bak, 400);
}
