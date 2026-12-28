/* Sakaryaspor Kariyer: gol sevinçlerinin listesi ve zaman çizelgesi. Hareketlerin kendisi sevincpoz.js'de; burada three yok, maç motoru da okur.
   Her satır: ad | koşu (kol, saniye) | parçalar (gövde:kol, saniye, varsa hız m/sn) | toplu ise "t": yanındaki üç arkadaşı da aynısını yapar */
const LİSTE = `
Uçak|kanat 2.4|uçuş:kanat 2.6 3.4,dur:kanat 1.1,zıp:yum2 1.5
Diz üstü kayış|sevK 1.9|kay:açık 2.4 5.6,diz:yum2 1.6,diz:gök 1.7
Karın üstü kayış|sevK 1.9|balık:ileri 2.6 5.2,dizçök:yum2 1.4,zıp:yum2 1.7
Kulağını tut|yumT 2|rahat:kulak 3.2,rahat:kulakS 2.4
İki kulak birden|sevK 1.8|salın:kulak2 3.4,dur:açık 2.4
Sessizlik|yür 1.9|dur:sus 3.4,rahat:bağlı 2.3
Göğe bak|sevK 1.9|dur:gök 3,dur:şükür 2.7
Büyük kalp|sevK 1.8|salın:kalpB 3.2,dur:öpücük 2.6
Küçük kalp|sevK 1.8|dur:kalp 3.2,zıp:yum2 2.5
Öpücük dağıt|sevK 1.7|dur:öpücük 2.8,dön:öpücük 3.1
Armayı göster|yumT 1.8|dur:arma 3.2,dur:işaret 2.6
Armayı öp|sevK 1.8|rahat:armaÖp 3,dur:arma 2.8
Beşik salla|sevK 1.8|salın:bebek 5.8|t
Telefon konuşması|yür 1.6|rahat:telefon 6.1
Fotoğraf çek|sevK 1.8|çömel:foto 2.6,dur:foto 1.6,zıp:yum2 1.5
Özçekim|yumT 1.8|rahat:özçekim 3.4,salın:özçekim 2.4|t
Okçu|sevK 1.8|okçu:ok 3,okçu:ok 2.8
Pazular|sevK 1.8|dur:kas 3,yanDur:kas 2.8
Kollar bağlı|yür 1.7|dur:bağlı 3.2,dur:gök 2.8
Buz gibi|yür 1.9|dur:bağlı 5.7
Şükür|sevK 1.8|diz:şükür 3.4,dur:gök 2.5
Tribünü alkışla|yür 1.6|dur:alkış 2.6,dur:alkışÜ 3.4
Üstte alkış|sevK 1.8|zıp:alkışÜ 5.8|t
Saate bak|yür 1.7|rahat:saat 3.4,rahat:bağlı 2.5
Dürbün|sevK 1.8|çömel:dürbün 2.2,rahat:dürbün 3.6
Teleskop|sevK 1.8|tekdiz:teleskop 3.2,dur:işaret 2.6
Zeybek|yür 1.3|zeybek:zeybek 6.4
Zeybek, diz vur|yür 1.3|zeybek:zeybek 3.4,tekdiz:zeybek 2.9
Horon|yumT 1.4|horon:horon 6.2|t
Halay|yumT 1.4|halay:mendil 6.2|t
Kolbastı|sevK 1.4|kolbastı:kolbastı 6.2
Kolbastı, toplu|sevK 1.4|kolbastı:kolbastı 6.2|t
Çiftetelli|sevK 1.5|kıvır:zeybek 6.1
Kafkas adımı|sevK 1.5|kazaska:bağlı 3.6,dön:zeybek 2.6
Davulcu|sevK 1.6|adımla:davul 6.1
Davul zurna|sevK 1.6|adımla:davul 3,adımla:zurna 3.1|t
Zurna|sevK 1.6|salın:zurna 6
Gitar solosu|sevK 1.7|tekdiz:gitar 3,salın:gitar 3
Kemençe|yumT 1.6|horon:kemençe 6.1|t
Bağlama|yür 1.5|tekdiz:bağlama 6.2
Orkestra şefi|yür 1.5|dur:şef 4,eğil:selam 2.2
DJ|sevK 1.7|salın:dj 6
Direksiyon|sevK 1.4|adımla:direksiyon 6.2 1.2
Motor|motor 2.4|çömel:motor 2.7,zıp:yum2 2.5
Kürek çek|sevK 1.7|otur:kürek 6|t
Sapanca'da olta|sevK 1.7|rahat:olta 3.2,rahat:makara 2.8
Basket at|sevK 1.8|zıpBir:basket 2,dur:basket 2,dur:yum2 1.9
Smaç|sevK 1.8|zıpBir:smaç 1.9,zıpBir:smaç 1.9,zıp:yum2 2.1
Boks|sevK 1.7|sek:boks 3.6,dur:yum2 2.4
Nakavt|sevK 1.7|sek:boks 2.6,sırt:serbest 1.8,diz:yum2 1.6
Karate|sevK 1.8|karate:karate 3.8,eğil:selam 2.1
Halter|yür 1.6|halter:halter 4.4,dur:yum2 1.8
İp atla|sevK 1.7|zıp:ip 6
Halat çek|sevK 1.7|geri:halat 6 -.5|t
Kement|sevK 1.7|salın:kement 4,geri:halat 2 -.4
Uyku|yür 1.7|salın:uyku 3,sırt:uykuY 3
Kahvaltı|yür 1.6|otur:ye 6.1
Islama köfte|sevK 1.7|rahat:ye 6
Çay molası|yür 1.6|otur:çay 6.1
Çay karıştır|yür 1.6|rahat:çayK 3,rahat:çay 3
İmza dağıt|sevK 1.7|rahat:imza 6
Para say|yür 1.6|rahat:para 6.1
Tavuk dansı|sevK 1.6|tavuk:tavuk 6.1|t
Robot|yür 1.6|robot:robot 6.1
Robot takımı|yür 1.6|robot:robot 6.1|t
Dalga|sevK 1.7|dur:dalga 6
Yüzücü|sevK 1.7|eğik:yüzme 6
Taç giy|yür 1.7|tekdiz:şükür 2,dur:taç 4
Maske|sevK 1.7|dur:maske 4.2,zıp:yum2 1.8
Sırtındaki numara|sevK 1.8|sırtDön:numara 3.2,dur:arma 2.7
Forma numarası|yür 1.8|sırtDön:numara 5.8
Kalabalığa selam|sevK 1.8|eğil:selam 2.8,dur:elsalla 3
El salla|yür 1.6|rahat:elsalla 6.1
Omuz silk|yür 1.8|dur:omuz 2.8,rahat:bağlı 2.9
Merdiven|sevK 1.7|yerKoş:tırman 3.4,dur:yum2 2.6
Rüzgâr gülü|değirmen 2.3|dur:değirmen 3,zıp:yum2 2.3
Uçurtma|sevK 1.7|geri:uçurtma 4 -.7,dur:gök 1.9
Takla|sevK 1.8|takla:tuk 1,dur:yum2 1.6,zıp:yum2 3.1
Çifte takla|sevK 1.8|takla:tuk 1,takla:tuk 1,zıp:yum2 3.7
Geri takla|sevK 1.8|geriTakla:tuk 1.1,dur:açık 2.2,zıp:yum2 2.4
Çember|sevK 1.8|çember:üst 1 2.4,çember:üst 1 2.4,dur:yum2 3.7
Çember ve geri takla|sevK 1.8|çember:üst 1 2.6,geriTakla:tuk 1.1,dur:açık 3.6
Yüksekte dönüş|sevK 1.9|zıpDön:indir 1.5,dur:indir 3,dur:yum2 1.2
Yumruk zıplayışı|sevK 1.7|zıpBir:yumT 1.3,zıpBir:yumT 1.3,zıpBir:yumT 1.3,dur:yum2 2
Köşe direği dansı|sevK 2.1|kıvır:taç 5.5
Kalça dansı|sevK 1.6|kıvır:bel 6.1|t
Twist|sevK 1.6|twist:twist 6.1
Ay yürüyüşü|sevK 1.6|ay:serbest 4 -1.1,dön:taç 2.1
Dön dön|sevK 1.7|dön:açık 3.4,dur:taç 2.6
Solucan|sevK 1.8|solucan:ileri 3.6 .8,dizçök:yum2 2.2
Şınav|sevK 1.8|şınav:şınav 4.2,dizçök:yum2 1.8|t
Çimlere yat|sevK 1.8|sırt:serbest 6
Bağdaş kur|yür 1.7|bağdaş:meditasyon 6
Çömel, sessiz ol|yür 1.8|çömel:sus 3,çömel:kulak 2.9
Hayalet sandalye|yür 1.7|sandalye:bağlı 6
Çapraz bacak|yür 1.7|sandalye:telefon 6
Trabzan|sevK 1.7|ay:serbest 3 1,dur:açık 3
Kartal|kanat 2|dur:kanatÇ 4,zıp:yum2 1.8
Tek yumruk|yumT 2.6|dur:yumT 5
Koşarak selam|elsalla 3|dur:elsalla 2.4,eğil:selam 2.3
Tribüne koş|sevK 3.6|zıp:yum2 4|t
Kaptan işareti|yür 1.8|dur:işaret 3,rahat:arma 2.9
Kollarını aç|yür 1.7|geri:açık 3 -.3,dön:açık 3
Alkış turu|alkış 3.4|dur:alkışÜ 4.2
Tatanga boynuzu|sevK 1.8|boğa:boynuz 5.8|t
Boğa koşusu|boynuz 2.6|boğa:boynuz 2.6,zıp:yum2 2.4
`;
const satırOku = s => { const [ad, k, p, t] = s.split('|'), [kol, sn] = k.split(' '); let b = +sn; return { ad, toplu: t == 't', koş: { kol, sn: b }, P: p.split(',').map(x => { const [gk, sn, v] = x.split(' '), [g, kl] = gk.split(':'), q = { g, k: kl, b, sn: +sn, v: +v || 0 }; b += q.sn; return q; }), son: b }; };
export const SEVİNÇ = LİSTE.trim().split('\n').map(satırOku);
/* kupa töreni: ilki kaptan, sonra takım. Gol sevincine karışmasın diye ayrı liste */
export const TÖREN = ['Kupa|kupa 0|dur:kupa 99', 'Takım 1|alkış 0|dur:alkış 2.3,zıp:yum2 99', 'Takım 2|alkış 0|rahat:alkış 2.4,zıp:sevK 99', 'Takım 3|alkış 0|dur:alkış 2.2,dur:alkışÜ 99', 'Takım 4|alkış 0|rahat:alkış 2.3,zıp:yumT 99', /* veda: son üçlüde takım tribünle birlikte zıplar */ 'Veda 1|alkış 0|rahat:alkış 15.6,zıp:yum2 19,dur:alkışÜ 99', 'Veda 2|alkış 0|dur:alkış 15.6,zıp:sevK 19,dur:alkış 99', 'Veda 3|alkış 0|rahat:alkışÜ 15.6,zıp:yumT 19,dur:alkışÜ 99'].map(satırOku);
/* t anında ne yapılıyor: -1 koşu, sonra parça numarası */
export const sevinçAn = (S, t) => { if (t < S.koş.sn) return -1; for (let i = 0; i < S.P.length; i++) if (t < S.P[i].b + S.P[i].sn) return i; return S.P.length - 1; };
