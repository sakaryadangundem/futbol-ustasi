/* Toplu eklemede kullanılan takma adlar: gerçek ziyaretçilerin yazdıklarına benzer, okununca bir anlamı olan adlar.
   Hepsi uydurmadır, kimseyi göstermez. En çok 14 harf (oyunun sınırı). */
const ERKEK = 'Ahmet Mehmet Mustafa Ali Hüseyin Hasan İbrahim İsmail Osman Yusuf Murat Ömer Ramazan Halil Süleyman Mahmut Recep Salih Fatih Kadir Emre Hakan Adem Kenan Selim Serkan Volkan Onur Burak Kemal Bülent Cengiz Orhan Erkan Gökhan Uğur Serdar Sinan Tolga Umut Mert Can Caner Eren Yasin Furkan Enes Berkay Kerem Kaan Oğuz Oğuzhan Batuhan Tuncay Taner Taylan Tarık Samet Sefa Emir Arda Yiğit Çağrı Barış Deniz Doğan Ekrem Engin Ercan Erdem Ferhat Harun İlker İlhan Koray Levent Metin Necati Nihat Okan Özgür Polat Rıdvan Sami Savaş Şükrü Turgay Ufuk Vedat Veysel Yavuz Yılmaz Zafer Bilal Bora Cihan Doruk Alperen Alper Anıl Berat Buğra Efe Ege Görkem Hamza İlyas Poyraz Talha Tuna Yağız Zeki'.split(' ');
const AD = [...ERKEK, ...'Ayşe Zeynep Elif Merve Büşra Esra Melis Ceren Gizem Ecrin Derya Sevgi Selin Hatice Emine Nazlı İrem Beyza Pınar Sıla'.split(' ')];
const İKİLİ = ['Mehmet Ali', 'Yusuf Emir', 'Ali Kemal', 'Hasan Can', 'Ömer Faruk', 'Ahmet Can', 'Mert Can', 'Emir Can', 'Ali Osman', 'Halil İbrahim', 'Yunus Emre', 'Muhammed Ali', 'Ali İhsan', 'Can Berk', 'Mustafa Can', 'Hüseyin Can', 'Ayşe Nur', 'Fatma Nur', 'Elif Su', 'Ela Naz'];
const YÖRE = 'Sakaryalı Adapazarlı Hendekli Akyazılı Geyveli Karasulu Sapancalı Serdivanlı Erenlerli Arifiyeli Ferizlili Kaynarcalı Pamukovalı Taraklılı Söğütlülü'.split(' ');
const LAKAP = 'Yeşil Siyah,Yeşil Siyahlı,Siyah Yeşil,Maraton 54,Maraton Alt,Maratoncu,Kale Arkası,Adapazarı 54,Sakarya 1965,Sakarya Aşkı,Sakarya Sevdası,Deplasmancı,Tribüncü,Tribün Amcası,Kombineli,Atkılı Dayı,Emekli Tribün,Eski Toprak,Koca Çınar,Hendek 54,Akyazı 54,Geyve 54,Karasu 54,Sapanca 54,Serdivan 54,Erenler 54,Arifiye 54,Ferizli 54,Kaynarca 54,Pamukova 54,Taraklı 54,Söğütlü 54,Çark Caddesi,Çark Deresi,Islama Köfte,Köfteci Amca,Kabak Tatlısı,Kestane Balı,Sapanca Gölü,Karasu Sahili,Yeşil Atkı,Siyah Atkı,54 Numara,Şehrin Takımı,Son Dakika 90,Doksan Artı,Üçlü Çeken,Bestekar 54,Davulcu,Gol Kralı,On Numara,Ofsayt Bayrağı,Kaleci,Sol Açık,Orta Saha,Pazar Maçı,Mahalle Maçı,Bitmez Sevda,Çocukluk Aşkı,Baba Oğul,Babamla 54,Dededen Toruna'.split(',');
const küçük = a => a.toLocaleLowerCase('tr');
const biri = d => d[Math.floor(Math.random() * d.length)];
/* [ağırlık, üretici] */
const KALIP = [
  [30, () => biri(AD)], [15, () => biri(AD) + '54'], [9, () => biri(AD) + ' 54'], [5, () => küçük(biri(AD)) + '54'], [4, () => biri(AD) + '1965'], [3, () => biri(AD) + ' 5454'],
  [12, () => biri(YÖRE) + ' ' + biri(AD)], [8, () => biri(AD) + ' ' + biri([...'ABCDEFGHKLMNÖSTUVYZ'])], [6, () => biri(İKİLİ)], [5, () => 'Tatanga ' + biri(AD)], [3, () => biri(ERKEK) + ' ' + biri(['Kaptan', 'Usta', 'Hoca', 'Dayı', 'Abi', 'Kral'])], [10, () => biri(LAKAP)],
];
const TOP = KALIP.reduce((t, k) => t + k[0], 0);
const bir = () => { let x = Math.random() * TOP; for (const [a, f] of KALIP) if ((x -= a) < 0) return f(); return biri(AD); };
/* n ad: kendi içinde ve tribündekilerle aynısı olmaz */
export function isimler(n, var_, uygun) {
  const görülen = new Set([...var_].map(küçük)), çık = [];
  for (let d = 0; çık.length < n && d < n * 200; d++) { const a = bir(); if (a.length > 14 || görülen.has(küçük(a)) || !uygun(a)) continue; görülen.add(küçük(a)); çık.push(a); }
  return çık;
}
