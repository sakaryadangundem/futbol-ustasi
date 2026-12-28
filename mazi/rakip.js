/* Efsane maçının rakipleri: 1970'lerden 1990'lara Süper Lig'in sezonları ve Sakaryaspor'un tarihi maçları. Ekrana hiçbir şey çizmez.
   Sezonların sıralaması rsssf.org'dan (turkhist, tur98, tur99, tur00), maçların tarih ve skorları sporzip.com, tff.org, rsssf.org ve haberlerden.
   Renkler rsssf.org/colours'tan; Vanspor, PTT ve Petrol Ofisi'ninki tahmin. Güçler oyunun kendi tahmini. Kulüp logosu yok */
import { rakipForma, rgb, uzak } from '../kariyer/forma.js';

/* Kocaelispor'un renkleri bizimle aynı: beyaz, yeşil kuşaklı deplasman formasıyla çıkar.
   kod: [ad, kısa ad, renk 1, renk 2, desen (forma.js), maçtaki şort-çorap-kaleci (yoksa renklerden çıkar)] */
const TAKIM = {
  GAL: ['Galatasaray', 'G.Saray', '#f7b718', '#b3202c', 2, ['#ffffff', '#b3202c', '#38a7e8']], FEN: ['Fenerbahçe', 'F.Bahçe', '#ffe14a', '#14306e', 1, ['#14306e', '#ffe14a', '#d8dfe3']], BEŞ: ['Beşiktaş', 'Beşiktaş', '#f4f4f2', '#15171a', 1, ['#15171a', '#f4f4f2', '#e8d21f']], TRA: ['Trabzonspor', 'Trabzon', '#7a1f3d', '#2f8bd0', 1, ['#7a1f3d', '#7a1f3d', '#e8d21f']],
  KOC: ['Kocaelispor', 'Kocaeli', '#ffffff', '#0f8f4d', 4, ['#111111', '#ffffff', '#e8d21f']], SAM: ['Samsunspor', 'Samsun', '#d3202a', '#ffffff', 0, ['#ffffff', '#d3202a', '#3f6fb5']], BUR: ['Bursaspor', 'Bursa', '#0f9a48', '#ffffff', 3], ESK: ['Eskişehirspor', 'Eskişehir', '#c8102e', '#111111', 1], ANG: ['Ankaragücü', 'Ankaragücü', '#f5c400', '#13235b', 1], GEN: ['Gençlerbirliği', 'Gençler', '#c8102e', '#111111', 1],
  GÖZ: ['Göztepe', 'Göztepe', '#f4c300', '#c8102e', 1], ALT: ['Altay', 'Altay', '#f4f4f2', '#111111', 1], KSK: ['Karşıyaka', 'Karşıyaka', '#c8102e', '#0f8f4d', 1], BOL: ['Boluspor', 'Bolu', '#c8102e', '#ffffff', 1], ADA: ['Adanaspor', 'Adana', '#ef7d00', '#ffffff', 0], ADD: ['Adana Demirspor', 'A.Demir', '#2f6fc4', '#14264f', 1], MER: ['Mersin İdmanyurdu', 'Mersin', '#c8102e', '#1b3c8c', 1], ANT: ['Antalyaspor', 'Antalya', '#c8102e', '#ffffff', 0],
  ZON: ['Zonguldakspor', 'Zonguldak', '#c8202a', '#18306b', 1, ['#18306b', '#c8202a', '#e8d21f']], KON: ['Konyaspor', 'Konya', '#f3f3ef', '#1d7a43', 0], KAY: ['Kayserispor', 'Kayseri', '#c8102e', '#f4c300', 1], GAZ: ['Gaziantepspor', 'Gaziantep', '#c8102e', '#111111', 1], RİZ: ['Rizespor', 'Rize', '#0f8f4d', '#3f8fd8', 1], DEN: ['Denizlispor', 'Denizli', '#0f8f4d', '#111111', 1], MAL: ['Malatyaspor', 'Malatya', '#c8102e', '#f4c300', 1], ORD: ['Orduspor', 'Ordu', '#5a2d91', '#ffffff', 1],
  GİR: ['Giresunspor', 'Giresun', '#0f8f4d', '#ffffff', 0], DİY: ['Diyarbakırspor', 'Diyarbakır', '#c8102e', '#0f8f4d', 1], SAR: ['Sarıyer', 'Sarıyer', '#1b3c8c', '#ffffff', 0], İST: ['İstanbulspor', 'İst.spor', '#f4c300', '#111111', 1], KRG: ['Karagümrük', 'K.gümrük', '#c8102e', '#111111', 1], KRB: ['Karabükspor', 'Karabük', '#c8102e', '#1b3c8c', 1], KMR: ['Kahramanmaraşspor', 'K.Maraş', '#c8102e', '#ffffff', 0], KIR: ['Kırıkkalespor', 'Kırıkkale', '#c8102e', '#ffffff', 1], BAL: ['Balıkesirspor', 'Balıkesir', '#c8102e', '#ffffff', 0],
  ZEY: ['Zeytinburnuspor', 'Zeytinb.', '#2a62b8', '#ffffff', 0], BAK: ['Bakırköyspor', 'Bakırköy', '#0f8f4d', '#111111', 1], AYD: ['Aydınspor', 'Aydın', '#f4f4f2', '#111111', 1], VAN: ['Vanspor', 'Van', '#c8102e', '#111111', 1], ERZ: ['Erzurumspor', 'Erzurum', '#2a62b8', '#ffffff', 0], DAR: ['Dardanelspor', 'Dardanel', '#ffffff', '#1c4fa1', 4], PET: ['Petrol Ofisi', 'P.Ofisi', '#c8102e', '#ffffff', 0],
  VEF: ['Vefa', 'Vefa', '#0f8f4d', '#ffffff', 0], PTT: ['PTT', 'PTT', '#f4c300', '#111111', 0], ŞEK: ['Şekerspor', 'Şeker', '#0f8f4d', '#ffffff', 0], AND: ['Ankara Demirspor', 'Ank.Demir', '#1c4fa1', '#0d1b3e', 1],
  /* yalnız tarihi maçlarda */ BÉK: ['Békéscsaba', 'Békés', '#6a2c91', '#ffffff', 0, ['#ffffff', '#6a2c91', '#e8d21f']], FRA: ['Eintracht Frankfurt', 'Frankfurt', '#c4161c', '#15171a', 1, ['#15171a', '#15171a', '#e8d21f']], ANK: ['Ankaraspor', 'Ankara', '#2a62b8', '#ffffff', 0], BAN: ['Bandırmaspor', 'Bandırma', '#86152b', '#ffffff', 0], '146': ['1461 Trabzon', '1461', '#7a1f3d', '#4aa3df', 1], DYB: ['Diyarbekirspor', 'Diyarbekir', '#c8102e', '#0f8f4d', 1], GÜM: ['Gümüşhanespor', 'Gümüşhane', '#c8102e', '#ffffff', 0],
};
/* sezonun başladığı yıl: ligin son sıralaması. SAK biziz */
const SEZON = {
  1970: 'GAL FEN GÖZ ESK BUR BEŞ İST ALT ANG SAM MER KSK BOL VEF AND PTT', 1971: 'GAL ESK FEN BEŞ ANG BUR MER ADA GÖZ VEF ALT GİR SAM BOL İST KSK', 1972: 'GAL FEN ESK ANG BOL BEŞ ALT GÖZ GİR BUR MER SAM ADA VEF ŞEK PTT', 1973: 'FEN BEŞ BOL ESK GAL ALT ADA SAM BUR ADD KAY GİR GÖZ ANG MER VEF', 1974: 'FEN GAL ESK ADA BEŞ ANG ALT ADD TRA BOL ZON GİR BUR GÖZ SAM KAY',
  1975: 'TRA FEN GAL ADA ALT GİR BOL ADD ESK BUR BEŞ ORD ZON GÖZ ANG BAL', 1976: 'TRA FEN ALT BEŞ GAL BUR MER BOL ESK SAM ORD ADD ZON ADA GÖZ GİR', 1977: 'FEN TRA GAL ADA BEŞ ALT BOL ZON DİY BUR ORD ESK ADD SAM ANG MER', 1978: 'TRA GAL FEN ORD DİY ALT ESK ZON BEŞ GÖZ ADA BUR ADD BOL SAM KIR', 1979: 'TRA FEN ZON BUR RİZ ESK ORD ADD GAL ADA BEŞ ALT GAZ GÖZ KAY DİY',
  1980: 'TRA ADA GAL GAZ BEŞ ESK ZON KOC BUR FEN ALT ADD BOL RİZ MER ORD', 1981: 'BEŞ TRA FEN ZON SAK ADD ANG ADA ALT KOC GAL BOL BUR GAZ ESK GÖZ DİY', 1982: 'FEN TRA GAL BOL BEŞ ANG ADD BUR KOC ADA SAK SAR ZON ANT MER SAM GAZ ALT', 1983: 'TRA FEN GAL BEŞ ANG SAK DEN KOC ZON BUR GEN SAR ORD BOL ANT ADD ADA KRG', 1984: 'FEN BEŞ TRA ANG GAL SAK KOC SAR ORD ESK GEN ZON BUR MAL ALT DEN ANT BOL',
  1985: 'BEŞ GAL SAM SAR FEN ANG TRA ALT GEN ESK ZON DEN MAL KOC RİZ BUR SAK ORD KAY', 1986: 'GAL BEŞ SAM TRA FEN MAL DEN ALT ESK ANG ZON GEN RİZ SAR BOL KOC BUR ANT DİY', 1987: 'GAL BEŞ MAL SAM BUR TRA KSK FEN SAR ADD SAK ALT ANG BOL ESK RİZ DEN KOC GEN ZON', 1988: 'FEN BEŞ GAL SAR TRA ANG BOL KON BUR SAK KSK MAL ADA ADD ALT ESK RİZ KMR SAM', 1989: 'BEŞ FEN TRA GAL SAR BUR KON KSK ANG ZEY GEN ADA BOL MAL ALT SAM ADD SAK',
  1990: 'BEŞ GAL TRA SAR FEN BAK ANG BUR BOL GEN AYD KON GAZ ZEY KSK ADA', 1991: 'BEŞ FEN GAL TRA AYD BUR SAR ANG ALT GEN BAK KON GAZ BOL ADD SAM', 1992: 'GAL BEŞ TRA KOC FEN BUR ALT ANG SAR GEN GAZ KAY KSK BAK AYD KON', 1993: 'GAL FEN TRA BEŞ SAM KOC GEN GAZ BUR ALT ANG KAY ZEY KRB KSK SAR', 1994: 'BEŞ TRA GAL FEN GEN BUR GAZ SAM KOC ALT KAY VAN ANT ANG DEN ZEY PET ADD',
  1995: 'FEN TRA BEŞ GAL KOC GAZ ANT SAM BUR GEN ANG ALT İST VAN DEN KAY ESK KSK', 1996: 'GAL BEŞ FEN TRA BUR İST KOC GAZ SAM ANT GEN ANG VAN ALT DAR SAR DEN ZEY', 1997: 'GAL FEN TRA İST SAM BEŞ ALT BUR KRB KOC DAR ANT ANG GEN GAZ KAY ŞEK VAN', 1998: 'GAL BEŞ FEN TRA KOC ANT GAZ GEN İST SAM ALT BUR ERZ ANG ADA SAK DAR KRB', 1999: 'GAL BEŞ GAZ FEN GEN TRA SAM DEN ADA BUR ANT KOC ANG ERZ İST ALT GÖZ VAN',
};
export const ONYIL = [[1970, '1970’ler'], [1980, '1980’ler'], [1990, '1990’lar']], sezonAd = y => `${y}-${String(y + 1).slice(2)}`, SEZONLAR = Object.keys(SEZON).map(Number);

/* Tarihi maçlar, eskiden yeniye: [kimlik, takım, kupa, tarih, skor (biz-onlar), nerede (boşsa Sakarya), güç, ne oldu, gollerimiz]
   kupa: L Süper Lig, K Türkiye Kupası, A Avrupa, 2 ve 3 alt ligler, P play-off, S Süper Kupa */
const T = [
  ['koc-74', 'KOC', '2', '6 Ocak 1974', '1-0', '', 73, 'Kocaelispor ile ilk resmî maçımız.'],
  ['ang-81', 'ANG', '2', '17 Mayıs 1981', '1-1', '', 77, 'Süper Lig’e çıktığımız sezonun Sakarya’daki son maçı.'],
  ['fen-81', 'FEN', 'L', '13 Eylül 1981', '1-2', '', 82, 'Süper Lig’de Sakarya’da oynadığımız ilk maç.'],
  ['gal-81', 'GAL', 'L', '1 Kasım 1981', '1-0', '', 79, 'Galatasaray’la Süper Lig’deki ilk maçımızı kazandık.'],
  ['göz-81', 'GÖZ', 'L', '22 Kasım 1981', '4-0', '', 74, 'Süper Lig’deki ilk sezonumuzun en farklı galibiyeti.'],
  ['koc-82', 'KOC', 'L', '21 Şubat 1982', '2-1', '', 78, 'Kocaelispor’u Süper Lig’de ilk yenişimiz.'],
  ['fen-82', 'FEN', 'L', '28 Şubat 1982', '1-0', 'İstanbul', 82, 'Fenerbahçe’yi Süper Lig’de ilk kez, hem de deplasmanda yendik.'],
  ['gal-82', 'GAL', 'L', '12 Eylül 1982', '1-0', '', 82, 'Galatasaray’ı Sakarya’da üst üste ikinci sezon 1-0 yendik.'],
  ['beş-83', 'BEŞ', 'L', '10 Nisan 1983', '3-0', '', 82, 'Beşiktaş bir önceki sezonun şampiyonuydu.'],
  ['koc-83', 'KOC', 'L', '11 Eylül 1983', '3-1', '', 79, 'Sezonun Sakarya’daki ilk galibiyeti Kocaelispor’a karşı geldi.'],
  ['zon-83', 'ZON', 'L', '20 Kasım 1983', '5-1', '', 78, 'Ligi altıncı bitirdiğimiz sezonun en farklı galibiyeti.'],
  ['fen-84', 'FEN', 'L', '25 Kasım 1984', '2-0', '', 84, 'Fenerbahçe o sezon şampiyon oldu ve ligde yalnız iki maç kaybetti. Biri buydu.'],
  ['tra-84', 'TRA', 'L', '30 Aralık 1984', '2-0', 'Trabzon', 83, 'Trabzonspor bir önceki sezonun şampiyonuydu.'],
  ['koc-85', 'KOC', 'L', '14 Nisan 1985', '1-0', '', 79, 'Ligi biz altıncı, Kocaelispor yedinci bitirdi.'],
  ['gen-86', 'GEN', 'L', '30 Mart 1986', '5-1', '', 78, 'Küme düştüğümüz sezonda beş gol birden.'],
  ['esk-86', 'ESK', 'L', '27 Nisan 1986', '6-2', '', 77, 'Süper Lig’de Sakarya’da en çok gol attığımız maçlardan biri.'],
  ['tra-86', 'TRA', 'L', '11 Mayıs 1986', '4-3', 'Trabzon', 80, 'Yedi gollü deplasman galibiyeti.'],
  ['kon-86', 'KON', '2', '28 Eylül 1986', '1-0', '', 76, 'İki takım da sezonu 56 puanla bitirdi, averajla birinci olduk.'],
  ['fen-87', 'FEN', 'L', '27 Eylül 1987', '2-0', '', 82, 'Süper Lig’e döndüğümüz sezonda Fenerbahçe’yi iki golle yendik.'],
  ['kon-88', 'KON', 'K', '1987-88', '4-0', '', 74, 'Kupayı kazandığımız sezonda Konyaspor’u eledik.'],
  ['tra-88', 'TRA', 'L', '14 Şubat 1988', '4-2', '', 81, 'Trabzonspor’a Sakarya’da dört gol attık.'],
  ['fen-88', 'FEN', 'K', '9 Mart 1988', '5-1', 'Kadıköy', 82, 'Son 16 turunun ilk maçında Fenerbahçe’yi kendi evinde yendik.'],
  ['beş-88', 'BEŞ', 'K', '30 Mart 1988', '4-0', '', 83, 'Çeyrek finalin ilk maçı. İkincisini de 1-0 kazandık.'],
  ['zon-88', 'ZON', 'K', '27 Nisan 1988', '5-0', 'Zonguldak', 76, 'Yarı finalin ilk maçı. Finalin kapısını açtı.'],
  ['sam-88', 'SAM', 'K', '11 Mayıs 1988', '2-0', '', 79, 'Türkiye Kupası finalinin ilk maçı.', 'Oğuz Çetin, Sinan Turhan', 1],
  ['bur-88', 'BUR', 'L', '15 Mayıs 1988', '5-3', '', 80, 'Kupa finalinin iki maçı arasında oynandı.'],
  ['sam-88b', 'SAM', 'K', '18 Mayıs 1988', '1-1', 'Samsun', 80, 'Türkiye Kupası’nı bu maçın sonunda kazandık.', 'Sinan Turhan', 1],
  ['gal-88', 'GAL', 'S', '5 Haziran 1988', '0-2', '-', 84, 'Kupa şampiyonu olarak lig şampiyonuyla oynadık.', '', 1],
  ['bék-88', 'BÉK', 'A', 'Eylül 1988', '2-0', '', 77, 'Kupa Galipleri Kupası’nda ilk maçımız. Turu geçtik.'],
  ['fra-88', 'FRA', 'A', '26 Ekim 1988', '1-3', 'Frankfurt', 85, 'Kupa Galipleri Kupası’nın ikinci turu, 28 bin kişinin önünde.', 'Kemal Yıldırım 85 (p)'],
  ['fra-88b', 'FRA', 'A', '9 Kasım 1988', '0-3', '', 85, 'Frankfurt’u Sakarya’da 12 bin kişiyle karşıladık, elendik.'],
  ['tra-89', 'TRA', 'L', '5 Şubat 1989', '1-0', '', 81, 'Trabzonspor’u Sakarya’da üst üste ikinci sezon yendik.'],
  ['gaz-99', 'GAZ', 'L', '7 Şubat 1999', '6-2', '', 80, 'Gaziantepspor ligi yedinci bitirdi, Sakarya’dan altı golle döndü.'],
  ['gal-99', 'GAL', 'K', '17 Şubat 1999', '2-1', '', 85, 'Yarı finalin ilk maçı. Galatasaray o sezon ligi de kupayı da kazandı.'],
  ['koc-99', 'KOC', 'L', '26 Şubat 1999', '1-0', 'İzmit', 81, 'Galatasaray’ı yendikten dokuz gün sonra İzmit’te kazandık.'],
  ['fen-99', 'FEN', 'L', '20 Mart 1999', '2-1', '', 83, 'Fenerbahçe ligi üçüncü bitirdi, Sakarya’dan puansız döndü.'],
  ['ank-04', 'ANK', '1', '16 Mayıs 2004', '4-2', '', 77, 'Şampiyon olup Süper Lig’e döndüğümüz sezonun son maçı.'],
  ['ang-05', 'ANG', 'L', '2 Nisan 2005', '7-2', 'Ankara', 78, 'Süper Lig’de en çok gol attığımız maç.', 'Makasi 3, 88. Aydın Çetin 16. Emre Toraman 24, 78. Ragıp Başdağ 56. Burak Akdiş 70'],
  ['koc-05', 'KOC', '1', '4 Eylül 2005', '3-0', 'İzmit', 77, 'Süper Lig’e çıktığımız sezonun ilk deplasmanı.'],
  ['alt-06', 'ALT', 'P', '24 Mayıs 2006', '4-1', 'Ankara', 78, 'Play-off finali. Bu maçla Süper Lig’e çıktık.', '', 1],
  ['fen-06', 'FEN', 'L', '27 Ağustos 2006', '2-1', '', 85, 'Fenerbahçe o sezon şampiyon oldu.', 'Okan Yılmaz 56, Musa Aydın 90+1'],
  ['tra-06', 'TRA', 'L', '4 Kasım 2006', '1-0', '', 82, 'Süper Lig’de Trabzonspor’u son yenişimiz.'],
  ['koc-07', 'KOC', '1', '25 Ağustos 2007', '4-1', '', 77, 'Sezonun ilk maçı.'],
  ['koc-11', 'KOC', '2', '8 Mayıs 2011', '5-1', '', 75, 'Durum 4-1’di. 87. dakikada bir Kocaelisporlu, skor 41 plakayı andırmasın diye topu kendi kalesine attı.', 'Mesut 26, İlkay 47, Levent 69, Yasin Görkem 73, kendi kalesine 87', 0, 'kk41'],
  ['ban-11', 'BAN', 'P', '22 Mayıs 2011', '5-1', 'Antalya', 74, 'Play-off finali. Bu maçla 1. Lig’e çıktık.', '', 1],
  ['146-16', '146', '3', '17 Eylül 2016', '1-0', '', 72, 'Eski statta oynadığımız son sezonlardan bir gece maçı.'],
  ['dyb-17', 'DYB', 'P', '14 Mayıs 2017', '2-1', 'İstanbul', 73, 'Play-off finali. Uzatmada geri düştük, iki golle 2. Lig’e çıktık.', 'Coşkun Yılmaz 105, 111', 1],
  ['güm-17', 'GÜM', '2', '27 Eylül 2017', '1-1', '', 73, 'Yeni stat 8 Ekim 2017’de açıldı. Ondan önce Sakarya’da oynadığımız son maç.'],
];
const KUPA = { L: 'Süper Lig', K: 'Türkiye Kupası', A: 'Kupa Galipleri Kupası', S: 'Süper Kupa', P: 'Play-off finali', 1: '1. Lig', 2: '2. Lig', 3: '3. Lig' };

/* rakip: menünün ve maçın kullandığı biçim. id kayda yazılır: "S|1984|TRA" serbest maç, "T|koc-11" tarihi maç */
const DİZ = ['4-4-2', '4-3-3', '4-4-2', '3-5-2'];
function takım(kod) { /* yeşil forma giyen rakip bize karışmasın diye deplasmanını giyer, gerisi kendi rengiyle çıkar */
  const [ad, kısa, a, b, ds, f] = TAKIM[kod], [R, G, B] = rgb(a), F = G > R * 1.25 && G > B * 1.1 ? rakipForma({ r1: a, r2: b, desen: ds }) : { r1: a, r2: b, desen: ds, şort: b, çorap: a, kaleci: uzak(a, '#f2d020') < 110 ? '#38a7e8' : '#e8d21f' };
  return { takım: kod, kod: kod == '146' ? 'TRB' : kod, ad, kısa, r1: F.r1, r2: F.r2, desen: F.desen, f: f || [F.şort, F.çorap, F.kaleci] };
}
export const sıralama = y => SEZON[y].split(' ');
const önbellek = new Map;
export function rakipOku(id) {
  if (typeof id != 'string') return; if (önbellek.has(id)) return önbellek.get(id); const [tür, a, b] = id.split('|'); let r;
  if (tür == 'S' && SEZON[a]) { const L = sıralama(a), i = L.indexOf(b); if (i >= 0 && b != 'SAK') r = { ...takım(b), sıra: i + 1, sezon: +a, g: Math.round(85 - i / (L.length - 1) * 11), diz: DİZ[(+a + i) % 4], alt: sezonAd(+a) + ' sezonu' }; }
  else if (tür == 'T') { const m = T.find(m => m[0] == a); if (m) { const [, kod, k, tarih, skor, yer, g, ne, gol, final, özel] = m; r = { ...takım(kod), g, diz: DİZ[T.indexOf(m) % 4], tarihi: true, kupa: k, kupaAd: KUPA[k], tarih, yıl: +(k == 'K' && tarih == '1987-88' ? 1988 : tarih.slice(-4)), skor, yer, ne, gol: gol || '', final: !!final, özel, alt: tarih }; } }
  if (r) { r.id = id; önbellek.set(id, r); } return r;
}
export const TARİHİ = T.map(m => rakipOku('T|' + m[0]));
