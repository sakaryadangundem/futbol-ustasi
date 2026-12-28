/* Platform54: taraftarların yazdıkları ve hesap adları. Yalnız veri; hangi yazının ne zaman çıkacağına platform.js karar verir.
   Yazıların hepsi oyunun uydurmasıdır. Kurallar: küfür yok; gerçek oyuncularda sağlık, aile, suç konusu ve ağır şaka yok; Kocaelispor yok; "stadyum" yazılır; oyunun bilmediği kesin bilgi (golün dakikası, penaltı) yazılmaz.

   YENİ YAZI EKLEMEK: uyan başlığın altına yeni satır yaz, bu kadar. Her satır bir yazıdır, sırası önemli değil. Aynı satır iki kere yazılmaz.
   # olay; ko koşullar; ki oyuncu özellikleri; @hesap; tavır; xAğırlık
     olay   : macSonrasi, gun (sıradan gün), vk (oyuncunun vekili), cv (yorum), vkcv ve vkov (vekilin yorumu), begendi ve vkbegendi (hoca beğenince), gerisi mesaj.js'deki AN adları
     ko     : hepsi birden doğru olmalı. Adlar mesaj.js'deki KO'da, ekleri platform.js'de (ekKoşul)
     ki     : {o} yerine geçecek oyuncunun özellikleri (mesaj.js, KİŞİ; ekleri iyi ve kotu)
     @hesap : yalnız o sabit karakter yazar (platform.js, SABİT)
     tavır  : + hocayı över, - hocayı eleştirir
   Yer tutucular: {o} oyuncu, {a} oyuncunun adı (vekil yazarken), {h} hoca, {son} son rakip, {rakip} sıradaki rakip, {sk} skor, {diz} diziliş, {sira}, {puan}, {hafta}, {n}, {t}, {x}, {m}, {yas}.
   Ek: {o:in} {o:i} {o:e} {o:de} {o:den} {o:le} {o:siz} */
export const SÖZ = `
# macSonrasi; ko kazandik
üç puan geldi mi geldi. gerisini yarın konuşuruz
bugün herkese iyi davranacağım çünkü {son:i} yendik
sesim gitti ama değdi
kazandık ya, bulaşıkları bile ben yıkadım
{sk}. al sana mis gibi hafta sonu
pazartesi işe gülerek gidecek olan ben
Maçı izlerken tırnak kalmadı ama üç puan kaldı.
yarın iş yerinde {son} taraftarı arkadaşla göz göze gelmek için erken gidiyorum
hocam bugün sana laf yok. bugün.
Bu galibiyetin tadı ıslama köfteden sonra yenen kabak tatlısı gibi.
kazanınca trafik bile güzel geliyor
Komşu "ne bağırıyorsun" diye kapıyı çaldı, skoru söyledim, o da bağırdı.
skoru görünce telefonu öptüm, ekranı buğulandı
eve giden yolu uzattım, biraz daha sevineyim diye
{sk} bitti. nabzım hâlâ oynuyor
şu galibiyeti çerçeveletip salona asacağım
hanım "yine mi maç" dedi, "yine mi galibiyet" dedim
Üç puanı aldık, eve ekmek almayı unuttuk.
bugün çayı üç şekerli içiyorum, kutlama var
arabayla iki tur fazla attım, benzin helal olsun
kazandığımız gün uyku tutmuyor kaybettiğimiz gün de tutmuyor. biz ne zaman uyuyacağız
{son} iyi takım, ayrı konu. biz daha iyiyiz, asıl konu.
Puan tablosuna bakmak için beşinci kez açtım, hâlâ güzel duruyor.
galibiyet geldi, diyet pazartesiye kaldı
Çark Caddesi'nde tanımadığım biriyle sarıldım, adını sormadım
"bu takımdan bir şey olmaz" yazmıştım, sildim. görmediniz
kazandık diye çocuk bir saat geç yatıyor, evde bayram kararı çıktı
Maçı radyodan dinler gibi balkondan dinledim, mahalle golü benden önce duydu.
skoru söyleyin diye arayanlar kapatmasın, tekrar tekrar söyleyeceğim: {sk}
bugün atkıyı yıkamıyorum. haftaya da yıkamıyorum. kazandıkça yıkamıyorum
üç puan cepte, hakem evinde, ben çorbacıda
kalbim bu takım için fazla mesai yapıyor
{son} maçını kazandık diye anneme çiçek aldım, konuyla ilgisi yok ama güzel gün
yendiğimiz akşam şehrin ışıkları daha parlak yanıyor, ölçtüm
berber "nasıl keselim" dedi, "galip gelmiş gibi" dedim
galibiyetten sonra içilen çayın demi başka oluyor arkadaş
İtiraf ediyorum, maçtan önce korkuyordum. Şimdi herkese "biliyordum" diyorum.
kazandık, kombinemi yastığın altına koyup uyuyacağım
Oynadık, terledik, aldık. Bu kadar basit olsa her hafta yapardık.
yarın sabah gazeteyi iki tane alacağım, biri bana biri duvara
{hafta}. haftayı da güzel kapattık, sırayı bozmayalım
bugün bana ne isterseniz sorun, hepsine evet derim
Kayınpederle ilk defa aynı anda ayağa kalktık. Aile olduk.
bu üç puan altın değerinde, kuyumcuya soracağım
Mahallenin çocukları sokakta {son} maçını yeniden oynuyor, yine biz kazanıyoruz.
kazandık. hepinizi seviyorum. geçici olarak
dişçi randevum var ama gülmeden duramıyorum
televizyonun karşısındaki koltuk artık tapulu malım, kazandıran yer orası
Galibiyet haberi Taraklı'ya kadar gitmiş, dayım aradı.
hafta sonu planım: maç özetini on yedi kere izlemek
bu takım beni ya kalpten götürecek ya şampiyon yapacak
{son} maçı bitti, hesap makinesini çıkardım, şampiyonluk hesabı başlıyor
Telefonun şarjı bitti, sesim bitti, param bitti. Üç puan duruyor.
maçtan önce iki öğün yiyemedim, şimdi üç porsiyon köfte söyledim
kazanmak güzel şeymiş, alışabilirim
üç puan alınca Sakarya Nehri tersine akıyormuş, dayım gördüm diyor
galibiyet sonrası sessizce skor tablosuna bakma saati

# macSonrasi; ko kazandik; +
hocaya laf edenler bugün nerede, sayım yapıyorum
Hocam rakibi okumuş, kitabını yazmış, altını çizmiş.
bugün hocayı kutluyorum. haftaya fikrim değişebilir
{h:in} sakinliği bende olsa trafikte bağırmazdım
Hoca doğru on biri buldu, lütfen kimse dokunmasın. Hocam sen de dokunma.
{diz} çalışıyor arkadaşlar, tebeşir hocanın hakkı
hocaya çay ısmarlamak istiyorum, nerede oturuyor bu adam
Eleştirmek kolay, bugün takdir günü. Eline sağlık hocam.
"hoca bu işi bilmiyor" diyen dayım şu an sessizce çekirdek yiyor
Hocam bu galibiyet senin de hakkın, bu akşam kravatı gevşet.
{h} bugün saha kenarında satranç oynadı, rakip dama oynuyordu
hocanın not defterini bulan bana getirsin, müzeye koyacağız
kenarda sakin duran adam var ya, o bizim hocamız
Bu galibiyette hocanın payını küçümseyen gelsin konuşalım, çaylar benden.
hocam seni istemeyen bizi de istemesin (geçen hafta istemiyordum)

# macSonrasi; ko kazandik; -
kazandık ama hocam bu oyunla nereye kadar
Skor güzel, oyun ezik büzük. Hocam üç puan seni kurtarmasın.
kazanınca her şey güzel mi oluyor? evet oluyor ama yine de yazacağım: orta saha yoktu
hoca bugün şanslıydı. şans da yetenektir ama yazılı sınavda geçmez
Galibiyete seviniyorum, dakikalarca yürekten gitmemize sevinmiyorum hocam.
üç puanı aldık diye değişiklikleri unutmadım hocam, not aldım
kazanan kadro değişmez ama kazanan oyun da böyle olmaz
{sk} yazıyor, içim rahat değil. hocam haftaya lütfen kalp dostu futbol

# macSonrasi; ko kazandik evde
bizim stadyumda bizden başkası kazanamaz, kural bu
Tribün bugün on ikinci adam değildi, on birinciydi.
bugün stadyumdan çıkarken kimse acele etmiyordu, ne güzel şey
Evimizde üç puan, kapıda köfte ekmek. Hayat bu kadar.
turnikeden girerken içime doğmuştu
{son} otobüsü sessiz sedasız yola çıktı, iyi yolculuklar
tribünde yanımdaki amcayla on dakika sarıldık, bıraktığımızda isimlerimizi söyledik
Bugün tribünden inerken merdiven bile kısa geldi.
evinde kazanan takım kadar güzel komşu yoktur
maratonda sesim kaldı, bulan olursa haftaya getirsin
stadyumda telefon çekmedi, sevincimi herkese elden dağıttım
koltuğumda kimse oturmasın, o koltuk bugün gol attırdı
çıkışta üç kilometre trafik vardı, bir kişi bile kornaya kızgın basmadı

# macSonrasi; ko kazandik deplasman
deplasmandan üç puanla dönen otobüsün camı buğulu olur
{son} deplasmanında tribün bizdik, saha bizdik, skor da bizim oldu
O kadar yol, iki saat maç, bir ömür anlatacak hikâye.
deplasman galibiyeti dönüşte uyutmuyor, otobüste üçüncü beste turu
Dışarıda kazanmak ayrı lezzet, yanında turşu suyu gibi.
gittik, aldık, geliyoruz. çay koyun
ev sahibi çok kibardı, üç puanı da verdi
dönüş yolunda mola yerindeki herkese skoru söyledik, benzinci bile tebrik etti
deplasmandan dönerken alınan her simit üç puan tadında
Yolda kaybolduk, yemek bulamadık, montu unuttuk ama üç puanı unutmadık.
{son} şehrini sevdim, insanı iyi, üç puanı bol

# macSonrasi; ko farkli
{sk} ne demek ya, tansiyonuma dikkat edin
gol sayarken parmak yetmeyecek diye ayakkabıyı çıkardım
Bugün takım maç yapmadı, ders verdi.
rakibe üzüldüm. iki saniye sürdü
{sk}! bu skoru arabanın arka camına yazdıracağım
ikinci golde çay aldım, üçüncüde döktüm, bardak hâlâ yerde
Averaj yaptık averaj! Averaj sevmeyen de sevsin.
bu kadar gole alışık değiliz, gol sevincinde kramp girdi
Skoru görüp telefonu kapatıp açtım, aynı skor. Doğruymuş.
{son} kalecisine saygılar, adam bugün mesaiye kalmış gibi
bugün tribünde "bir daha" diye bağırdık, takım da dinledi
farklı galibiyet sonrası dünyanın en sakin insanı benim, faturayı bile gülerek ödedim
Özet videosu maçtan uzun sürecek.
bu akşam Sakarya'da tansiyon ilacına gerek yok, herkes düzeldi
şu skoru her pazar istiyorum hocam, kahvaltının yanına
gol yağmuru var şemsiye almayın
Kaleci dışında herkes gol peşindeydi, kaleci de içinden geçirdi.
sevinçten dört sene önceki borcumu ödedim

# macSonrasi; ko farkli; +
Hocam bu maçı kasete çek, lazım olur.
{h} bugün rakibi tahtadan sildi, tebeşir tozu kaldı
hocaya ömür boyu ıslama köfte. imza topluyorum
{sk} yapan hocaya kapıyı ben açarım, montunu da ben tutarım
Bu oyunu hangi dershanede öğretiyorsun hocam, yeğeni yazdıracağız

# macSonrasi; ko berabere
bir puan bir puandır diyenlerle konuşmuyorum
beraberlik, futbolun ılık çayı
Ne sevinebiliyorum ne üzülebiliyorum, arada kaldım.
{sk}. eve gidip duvarı izleyeceğim
kazanamadık kaybetmedik, peki biz ne yaptık
bir puan aldık, iki puanı yolda düşürdük
Beraberlik haberini anneme verdim, "oğlum olsun" dedi. Olmasın anne.
arkadaş sordu "maç nasıldı", "evet" dedim
puanı paylaştık. biz paylaşmayı severiz ama bu kadar da değil
beraberlik sonrası ne yenir? hiçbir şeyin tadı yok
{son} ile bir puan. idare eder diyeni de anlıyorum, etmez diyeni de
İki takım da kaybetti bence.
skor tablosu boş çay tabağı gibi, bakıyorum bir şey yok
bu puanı bozdurup bozuk para yapsak daha çok sevinirdim
kutlama yapsam olmuyor ağlasam olmuyor, gidip halı yıkadım
hafta sonum berabere bitti
Hesap makinesi açtım, bir puanla ne oluyor diye. Bir puan oluyor.
{sk} bitti, otuz kişilik grupta kimse yazmıyor
maçı anlatırken "yani" kelimesini kırk kere kullandım
bir puana sevinen ekip toplansın, iki kişiysek çay içeriz
Beraberlikten sonra trafik daha uzun sürüyor, kanıtlı.
gol sesi beklerken uyuyakalmışım, uyandım yine aynı skor
yengem "berabere güzel, kimse üzülmemiş" dedi. haklı da olabilir
ortada kaldık, tam ortada. orta sahada da göremedik zaten
hocam bir puanı çerçeveletelim mi, bozduralım mı

# macSonrasi; ko berabere; -
Hocam kazanacak maçı berabere bitirmek de bir yetenek.
bir puana razı olan hocaya ben razı değilim
hocam değişiklik hakkı diye bir şey var, kullanınca bozulmuyor
Öndeyken de arkadayken de aynı oyun. Hocam kumanda bozuk mu?
hoca saha kenarında bir puanı kutladı mı bana mı öyle geldi
{h} yine not defterine baktı, defter de bize baktı
Hocam riske gir biraz, en fazla yine sosyal medyada bizi görürsün.
bu maçı kazanamayan hocaya soru: neden?
takım oynamak istiyor, hoca kronometreye bakıyor

# macSonrasi; ko berabere; +
bugün hocayı suçlamayın, üretmeye çalıştık olmadı
Hocanın planı vardı, topun planı yoktu.
{son} zor takım, bu puan sezon sonunda işe yarar görürsünüz
hocam üzülme, bir puan da sana benziyor: sessiz ama işini yapıyor

# macSonrasi; ko berabere deplasman
deplasmanda bir puan fena değil, dışarıda yemek pahalı zaten
o kadar yolu bir puan için gittik, kilometre başına hesapladım, ağladım
Deplasman beraberliği: dönüş otobüsünde kimse müziğe karar veremiyor.
dışarıdan bir puan getirdik, kapıda gümrükte kalmasın
{son} deplasmanından bir puan, bir magnet, bir de nezle

# macSonrasi; ko berabere evde
kendi evimizde misafire yarım porsiyon verdik
evimizde bir puan. ev sahibi misafirperver çıktı
Bilet aldım, köfte yedim, bağırdım. Karşılığı bir puan.
tribünden çıkarken herkes ayakkabısına bakıyordu

# macSonrasi; ko kaybettik
eve yürüyerek dönüyorum, yağmur yağsın istiyorum
{sk}. bana bugün kimse futbol sormasın
Bu takımı bırakıyorum. (haftaya görüşürüz)
televizyonu kapattım, fişini çektim, balkona çıktım
akşam yemeği hazırdı, "tokum" dedim. değildim
kaybettik, ama atkıyı çıkarmıyorum. inat bu
Pazar günüm vardı, {son} aldı götürdü.
yarın işe gitmeyeceğim, {son} taraftarı arkadaş var orada
şu saatten sonra bana sadece kedi videosu atın
Üzülmüyorum. Üzülmüyorum. Üzülüyorum.
maç bitti, ben hâlâ tribünde bekliyorum belki uzatma vardır
çocuk "baba niye susuyorsun" dedi. büyüyünce anlarsın evladım
{hafta}. hafta takvimimden silinmiştir
bu akşam çayı şekersiz içiyorum. hak ettim
Sakarya'da bugün ampuller loş yanıyor
babam 40 yıldır "bu sene farklı" diyor, bu akşam demedi
kaybedince market sırası bile uzuyor
bugün telefonu uçak moduna aldım, uçmak istiyorum
Skoru soranlara hava durumunu söylüyorum.
ağlamıyorum, soğan doğruyorum. evde soğan yok
bu forma üç kişilik üzüntü taşıyor
Beni bu takımla tanıştıran amcamla konuşmuyorum bugün.
kaybettik. dolabı açtım, kapattım, açtım, hâlâ kaybetmişiz
"alt tarafı oyun" diyen arkadaşı gruptan çıkardım
Yenildik ama şarkımızı söyleyerek yürüdük. Kimse eşlik etmedi, olsun.
bu akşam dizideki kötü adam bile bana sarılsın
{son:e} kaybettiğimize değil, akşam yemeğinde konu açılmasına yanıyorum
hafta boyunca hazırladığım espriler elimde kaldı, alan var mı
mağlubiyet sonrası arabada radyo açılmaz, bu yazısız kuraldır
bende bu sevda varken daha çok pazar gecesi üzülürüm
kaybettik diye erken yattım, rüyamda da kaybettik
Ben iyiyim diyorum ama {sk} sayılarını nerede görsem gözüm doluyor.
bu mağlubiyetin faturasını bana kesmişler gibi oturuyorum
kayınvalidem "sizin takım mıydı o" dedi. evet anne bizim takımdı
sinirden ütü yaptım, on iki gömlek
Yıkılmadık, hafif yana yattık.
haftaya yine gideceğim. neden diye sormayın, ben de soruyorum
hayatta iki şeye üzülürüm: biten çaya ve {sk:e}

# macSonrasi; ko kaybettik; -
hocam sana soruyorum: planın var mıydı, varsa nerede unuttun
HOCAM NE YAPIYORSUN DEDİM DUYMADIN MI
Bu takımı bu hâle getiren hoca {diz} çiziyor, tahta ağlıyor.
hocam biz bu kadroyu evde kursak daha az üzülürdük
{h}, bizi üzmek için özel mesai mi yapıyorsun
Değişiklikler o kadar geç geldi ki yedekler emekli oldu sandım.
hocanın taktiği şu: top gelirse bakarız
Hocam rakip on bir kişiydi, biz de on birdik, matematik nerede bozuldu?
bir hafta çalışıp bunu mu hazırladınız
{h} saha kenarında kollarını bağladı, takım da bağlandı
Sorumlusu belli, kenarda duruyordu, montu güzeldi.
hocam kusura bakma ama mahalle maçında bile adam adama bakılır
Taktik yok, tepki yok, değişiklik yok. Hoca var mıydı emin olamadım.
hoca basın toplantısında "çalışacağız" diyecek. hocam geçen ay da çalışıyordunuz
tek isteğim hocanın bir kere de bize sorması, ben perşembeleri boşum
Bu kadro bu skoru hak etmiyor. Hocam sen düşün.
hocam rica etsem haftaya farklı bir şey denesek, mesela kazanmayı
Oyuncular koşuyor, nereye koştuklarını bilen yok. Haritayı çizen de sensin hocam.
hocam maç seni geçti, biz de otobüsü kaçırdık
bu oyunu izlemek için para verdik, üste para istiyorum hocam
{h}, tahtayı ters mi tuttun
üç gündür rakibi izliyoruz diyen ekip, siz hangi rakibi izlediniz
Hocam sen dinlen, haftaya on biri ben kurarım, kaybedersek zaten alışığım.
Rakip bizi çalışmış, biz rakibin adını yeni öğrendik.
hocayı seviyorum ama futbol bilgisi konusunda ayrı masalarda oturuyoruz
hoca maçı okuyamadı, kitap ters duruyordu

# macSonrasi; ko kaybettik; +
Hocaya yüklenmeden önce bir düşünün, sahaya o çıkmıyor.
kötü günde hocanın yanında durmayan iyi günde de poz vermesin
hocam başını kaldır, bu şehir seninle
{h} giderse kim gelecek? hadi söyleyin. söyleyemediniz
Bir maçla hoca harcanmaz. İkiyle de harcanmaz. Üçte tekrar konuşuruz.
eleştiri olur ama hocaya saygı duyun, o da eve gidip ailesine bunu anlatıyor
hocam sen bize bakma, biz üzülünce çok konuşuruz
yenilen takımın hocası yalnız kalır. hocam bak ben buradayım, bir de yeğenim var

# macSonrasi; ko kaybettik evde
kendi evimizde misafir gibi oturduk
Stadyumdan çıkarken köfteci bile "olur böyle" dedi, o an anladım.
tribün üstüne düşeni yaptı, saha düşürdü
evimizde kaybetmek: kendi kapında ayakkabını çaldırmak
Merdivenleri inerken sadece ayak sesi vardı.
{son} taraftarı bizim stadyumda bizim köfteyi yiyip güldü, bu hafta unutmam
koltuğumu değiştiriyorum, uğursuz çıktı
bugün kombineye değil sabrıma para verdim

# macSonrasi; ko kaybettik deplasman
Dönüş yolu gidişten uzun sürüyor, haritacılar açıklasın.
deplasmandan elimiz boş dönüyoruz, bagajda sadece hüzün var
otobüste dizlerim uyuştu, onlar da {sk} diyor
{son} deplasmanında yol sorduk, onlar da bizi yola getirdi
otobüste kimse konuşmuyor, şoför radyoyu açtı, ayıp olmasın diye kapattı
Deplasmanda kaybettik ama son düdükten sonra on beş dakika biz söyledik.
mola yerinde mercimek çorbası bile bana baktı ve üzüldü
kilometre sayacına baktım, bu kadar yolu üzülmek için yapmışım

# macSonrasi; ko agirYenilgi
{sk}. bu skoru yazarken klavye titredi
bugün maç olmadı, olduysa ben görmedim, gördüysem de unuttum
Tabela bozuk sandım, görevliye sordum, bozuk değilmiş.
şu an Sapanca Gölü'ne karşı sessizce oturuyorum, yanımda on kişi daha var, konuşmuyoruz
{sk} ne ya, adres mi bu
yedi yaşındaki yeğenim "abi bizim takım hangi renkti" dedi, cevap veremedim
Her golde bir kat aşağı indim, şu an kömürlükteyim.
bu maçın özetini yayınlamasınlar, çocuklar uyumaz
gollerden sonra saymayı bıraktım, kombine kartıma bakıp nefes aldım
Hesap verilecekse sıraya girsinler, numara dağıtıyorum.
bir takım maça bu kadar mı geç kalır
Şu maçı geri sarıp başka film taksak olmaz mı?
üçüncüden sonra çekirdeği paketledim, tribünde ağır ağır yürüdüm

# macSonrasi; ko agirYenilgi; -
hocam bu skorun açıklaması olmaz ama yine de bekliyorum, sandalye çektim
{h} özür dilemeden otobüse binmesin
Bu yenilginin taktiği yok, tarifi yok, sahibi var. Hocam merhaba.
Hocam istifa demiyorum, ama kapının yerini hatırlatmak istedim.
{sk} yiyen hoca haftaya aynı kadroyu çıkarırsa atkıyı yiyeceğim
hoca maçtan sonra "iyi başladık" dedi. hocam başlangıç da iki dakika sürdü
yenilgi olur, teslim olmak olmaz hocam. bugün maçtan önce teslim olduk
Hocam bu sefer tahtayı değil telefonu eline al, bizi ara, özür dile.

# macSonrasi; ko golsuz
gol nasıl bir şeydi, hatırlayan tarif etsin
iki maçtır ağları havalandıramıyoruz, klima taksak?
Kaleyi bulamıyoruz, konum atın biri.
rakip kaleci forma yıkatmadan eve gidiyor, tertemiz
Şutlarımız otobüs durağına, otobüs de gelmiyor zaten.
gol orucu tuttuk, iftarı kimse açıklamadı
golsüz günlerimizde bize destek olan herkese teşekkür ederiz
rakip kaleye bir tabela asalım: "buraya"
Topu ağlarla tanıştırmak istiyorum, ikisi de iyi insan.
antrenmanda boş kaleye mi çalışıyoruz, dolu olunca panik oluyoruz

# macSonrasi; ko golsuz; -
Hocam hücum idmanını hangi gün yapıyorsunuz, o gün bayram mıydı?
iki maçtır gol yok, hocam forvetleri çizerken kalem mi bitti
gol atamayan takıma savunma oyuncusu sokan hocama saygılarımla
hocam gol için dilekçe mi yazmamız gerekiyor, hangi dairede

# macSonrasi; ko golcuMac
bu maçı izleyenin kalp raporu bedava
Defans izne çıkmış, forvet mesaiye kalmış. Ne maç ama.
gol sesi duymaktan komşu şikâyeti bıraktı, izlemeye geldi
{sk} hem güldüm hem ağladım hem çay döktüm
Çekirdek yetmedi, komşudan ödünç aldık.
Bu maçın biletini saklayacağım, torunuma masal lazım.
her ataktan sonra ya biz ya onlar gol attı, hakem de atacaktı az kaldı

# macSonrasi; ko sifir
0-0. bir de "kaç kaç" diye soranlar var
sıfır sıfırı izlerken duvardaki çatlağı ezberledim
Maçın en tehlikeli anı büfede çayın dökülmesiydi.
bugün en çok pas veren kişi yanımdaki abiydi, çekirdek uzattı
Özet yayınlanacakmış, merak ettim neyi özetleyecekler.
iki takım da golü öbürüne ayıp olur diye atmadı
0-0'ın nesi güzel? simetrisi

# macSonrasi; ko tekFark kazandik
tek golle kazanmak: evin anahtarını cebinde son anda bulmak
farkı açamadık ama kalbim açıldı, doktora gidiyorum
{sk}, dar geldi ama giydik
Tek farklı galibiyetin son dakikaları resmen aşı sırası gibi, bir türlü geçmiyor.
tek gol yetti, fazlası israf
son düdüğe kadar nefes almadım, şimdi hepsini birden alıyorum

# macSonrasi; ko tekFark kaybettik
tek golle kaybetmek en kötüsü, aklın hep o pozisyonda kalıyor
{sk}. bir gol, bir tanecik gol. komşudan istesek verirdi
az farkla kaybettik diye az üzülünmüyor, denedim
Bir gol daha bulsaydık ne olurdu? Bir puan olurdu. İşte bunu düşünüp uyuyamıyorum.

# macSonrasi; ko seri3G
üç maçtır kazanıyoruz, çorabımı değiştirmiyorum. eşim ayrı odada yatıyor
kazandıkça kazanasımız geliyor, durdurmayın
Alıştırmayın bizi böyle, sonra dönemiyoruz.
üst üste galibiyet serisi var, kimse yerinden kıpırdamasın
seri üretime geçtik, her hafta üç puan çıkıyor banttan
Üç haftadır işe erken gidiyorum, patron zam ister sanmış.
seri bozulmasın diye aynı dolmuşa biniyorum, şoför "günaydın totem" diyor
şehirde yüzler değişti, herkes birbirine yol veriyor
Kazandığımız her hafta bir kilo aldım, şampiyonlukta kapıdan geçemem.
galibiyet serisi devam ettikçe kaşlarımı aldırmıyorum. seri bozulmasın
bu kadar mutluluk normal mi, bir yetkili baksın

# macSonrasi; ko seri3G; +
bu seriyi yakalayan hocanın kapısına çiçek bırakıyorum, papatya
{h:i} ömür boyu imzaya çağırıyorum, kalemi ben getiririm
Hocam üst üste kazanınca boyun mu uzadı senin, heybetli duruyorsun.
bu serinin mimarı belli, heykelini Çark Caddesi'ne dikelim, at üstünde olsun

# macSonrasi; ko seri3M
haftalardır kazanamıyoruz, galibiyetin rengini unuttum
Üst üste bu kadar üzülmek bedava olmamalı.
takvimde kazandığımız son günü yuvarlak içine almışım, sararmış
artık kazanırsak ne yapacağımı bilmiyorum, sevinmeyi unuttum
Kazanamadığımız her hafta bir bitki alıyorum. Ev orman oldu.
Yeter ama ya, bizim de canımız var.
babaannem "nazar bunlara" dedi, kurşun döktürüyoruz, takım otobüsü gelsin
üç puan nerede satılıyor, bulan konum atsın
seri dediğin galibiyetle olur, bizimki dizi oldu, sezon finali bekliyorum
bir galibiyet gelse kapıyı açık bırakır yatarım
Bu hafta da olmadı. Ama ben cumadan umutlanmaya başlarım, huyum böyle.

# macSonrasi; ko seri3M; -
Hocam kaç hafta oldu kazanmayalı, sayıyor musun, ben sayıyorum.
haftalardır aynı senaryo. senarist de sensin hocam, değiştir şunu
{h} "zamana ihtiyacımız var" dedi. hocam takvim bitiyor
üç maçtır kazanamıyoruz hâlâ {diz}. hocam başka sayılar da var
hoca kriz yönetiyor, kriz kazanıyor
Hocam sabrımız taştı, altını kapatır mısın?
kazanamayan hocayı eleştirince "taraftar değilsin" diyorlar. kombinem var abi benim, sıra on iki
bir şey değişmeli: ya kadro ya diziliş ya da kravat
hocam seninle bir derdim yok, puan cetveliyle var, o da senin yüzünden

# macSonrasi; ko yenilmez
beş maçtır yenilmiyoruz, kapıyı çalan postacıya bile söylüyorum
yenilmezlik serimize dokunan yanar
Bizi yenmek isteyen sıra alsın, sıra uzun.
yenilmiyoruz diye rüzgâra karşı yürüyorum artık
Yenilmeyen takımın taraftarı dik durur, bel ağrım geçti.
son yenildiğimiz günü hatırlamıyorum, montum vardı üstümde

# macSonrasi; ko kaleKapali
iki maçtır gol yemiyoruz, kale değil çelik kasa
savunma öyle sağlam ki ekmek bırakıyorsun geri geliyor
Kalecimize yastık verelim, rahat uyusun.
gol yemiyoruz çünkü biz köfte yiyoruz
Kapıyı kapattık, anahtarı nehre attık.
defansı evin kapısına koymak istiyorum, kargocu bile geçemez

# macSonrasi; ko buyuktu kazandik
büyük maçların takımıyız, küçüklerde uyukluyoruz ama olsun
Bu maçı kazanan şampiyon da olur diyen dedeme inanıyorum.
bugün tarih yazdık, kalemi de saklayalım
Böyle bir maçtan sonra uyunur mu, sabah ezanını bekliyorum balkonda.
büyük maç, büyük galibiyet, büyük boy çay
Bu gece Sakarya'da herkes akraba.

# macSonrasi; ko buyuktu kaybettik
yılın maçıydı, yılın üzüntüsü oldu
Böyle maç kaybedilmez, kaybedilirse de böyle anlatılmaz, susuyorum.
koca hafta bunu bekledik, keşke haftayı uzatsalardı
bugün stadyumdan değil kalbimden çıktılar

# macSonrasi; ko kupaydi kazandik
kupada yürüyoruz, ayakkabılar rahat
Kupayı müzede hangi rafa koyacağız, şimdiden toz alalım.
kupa maçı kazanmak pazartesiyi güzelleştiren tek şey

# macSonrasi; ko kupaydi kaybettik
kupa gitti, tabaklar duruyor, idare edeceğiz
Kupadan çıktık, artık lige bakacağız diyoruz ama gözümüz arkada.

# macSonrasi; ko zayifYenildik
bu takıma da mı kaybedilir ya, bu takıma da mı
puan durumunda altımızdaydılar, bugün üstümüze çıktılar
Kâğıt üstünde biz favoriydik, kâğıdı da yırttım.
kolay maç diye bir şey yokmuş, zor yoldan öğrendik

# macSonrasi; ko zayifYenildik; -
hocam bu rakibe de önlem alamıyorsak hangi rakibe alacağız
Rakip kendisi bile şaşırdı kazandığına. Hocam sen şaşırmadın mı?

# macSonrasi; ko gucluYendik
bizden güçlü dedikleri takımı yendik, güç nedir ki
Favori onlardı, üç puan bizim. Favoriye selam.
{son} kadrosu bizden pahalıymış, üç puan bedavaya geldi
yorumcular "zor" demişti, zordu, yaptık

# macSonrasi; ki golAtti
{o:e} heykel istemiyorum, sokak istiyorum. {o} Sokak, numara 54
{o} golü attı, ben koltuğu kırdım, değdi
Golün altında {o} imzası var, noter onaylı.
{o} topa vurunca zaman durdu, saatim hâlâ geri
annem {o:i} evlatlık almak istiyor, nüfus müdürlüğü saat kaçta açılıyor
{o} attı, mahalle uyandı, bebekler de sevindi
Bugün doğan çocuklara {o} adını vermek serbest, kız erkek fark etmez.
{o:in} golünü bin kere izledim, bin birinci de güzel
Kaleci hâlâ {o:in} topunu arıyor.
"{o}" diye bağırırken dişim düştü, yirmilikti zaten
{o:in} golünden sonra kediyle el çakıştık
gol {o:den} geldi, sevinç hepimizden
{o} kramponunu satışa çıkarırsa evi satarım
{o:in} vuruşu var ya, onu müfredata koysunlar
böyle gol atan adam markette sıra beklemesin. {o} geçsin öne
{o} golü atınca kayınpederim beni ilk defa oğlum diye çağırdı
Bizde {o} var, sizde ne var?
{o:in} gol sevincini evde denedim, avize gitti
Bugün {o:e} iki porsiyon köfte, bir porsiyon da benim hakkım.
{o} golü attı, dükkânı kapattım, gelen olursa sevincimiz var yazdım
Galibiyet olmasa bile {o:in} golü için gelirdim, yalan yok.
gol atan {o}, omzu çıkan ben
{o} yine yaptı yapacağını, eline ayağına sağlık

# macSonrasi; ki iyi
{o} bugün sahada iki kişiydi, biri koşuyordu biri düşünüyordu
Maçın adamı {o}, haftanın adamı {o}, evin adamı yine babam.
{o} bugün top değil saat gibiydi, tıkır tıkır
bugün {o:i} izlerken çekirdeği bıraktım, saygıdan
{o} böyle oynarsa forması bende tükenir, üçüncüyü alıyorum
{o:e} bu akşam kimse fatura kesmesin
sessiz sedasız günün en iyisi {o} oldu. gürültü yapmadan işini gördü
{o:in} bugünkü oyununu yeğene izlettim, "abi bu oyunda var mı" dedi
Yorumcular görmedi ama ben gördüm: {o} bugün başka oynadı.
{o} için ayrı bilet kessinler, ben ayrıca öderim
bugün {o} vardı, gerisi yardımcı oyuncu
{o:in} ayağına top değince içim rahatlıyor, evladım gibi
{o} aynı gün hem işini yaptı hem başkasınınkini, sigortası iki yerden yatsın
bugün {o:i} çıkarmaya kalkan karşısında beni bulurdu
top {o:de} kalsın, çay almaya bile giderim, öyle emin ellerde
# macSonrasi; ki kotu
{o} bugün sahadaydı diyorlar, kaynak soruyorum
{o:in} kötü günüydü, olur. Benim de pazartesilerim var.
{o} bugün topla küs gibiydi, barıştıralım
{o:den} daha iyisini gördük, bugün onu evde unutmuş
Bugün {o:i} aradım, kulübede değildi sahada da değildi.
{o} hafta içi dinlensin, bir de saatini kursun, maça geç kaldı bugün
{o:e} kızmıyorum, sadece uzun uzun bakıyorum
{o:in} pasları bugün başka mahalleye gitti
tamam {o}, bugün bizim için de kötüydü, eve git yat, haftaya konuşuruz
bugün {o} değil ikizi oynadı bence
{o} iyi oyuncu, bugünkü maça gelememiş sadece
{o:in} üstüne gitmeyin, bir ben gideyim yeter
{o:e} bugün rüzgâr da ters esti, top da, biz de
# macSonrasi; ki kotu; -
{o} bugün olmadığını ilk dakikada belli etti, hoca son dakikada anladı
Hocam {o} yorgundu, sen de mi yorgundun?
{o:i} bu kadar yalnız bırakan hocaya soruyorum, yardım çağırmak ücretli mi

# macSonrasi; ki sonradanGiren
{o} oyuna girdi, oyunun haberi oldu
{o:i} on birde görmek için dilekçem hazır
{o} kulübeden kalktı geldi, sanki hep oradaydı
girer girmez üstüne koştuğu ilk şey {o} için hep top oluyor, bayılıyorum
{o:in} ısınması bile rakibi terletti
{o} girince tribünde bir ses oldu, o ses bendim
# macSonrasi; ki sonradanGiren; -
{o:i} niye bu kadar geç aldın hocam, otobüsle mi geldi
hocam {o} hazırdı, sen hazır değildin
{o} ısınmaktan yoruldu hocam, buhar çıkıyordu çocuktan

# macSonrasi; ki oyundanAlinan; -
Hocam {o:i} niye çıkardın, ben de mi çıkayım tribünden?
{o} çıkarken tabelaya baktı, tabela utandı
{o} çıktı, benim de maçla bağım koptu
hocam {o} iyiydi ya, elinde numaralar karıştı herhâlde
{o:i} çıkaran hocaya kırgınım, akşam yemeğinde anlatacağım
# macSonrasi; ki oyundanAlinan
{o} çıkarken alkışladım, ellerim hâlâ sıcak
{o} yorulmuştu, çıkması doğruydu. evet hocayı savundum, ekran görüntüsü alın

# gun; ki golcu
{o} gol krallığına oynuyor, taç ölçüsünü aldık
Gol lazım olunca {o}, çay lazım olunca Hüseyin abi. Hayatta iki numaram var.
{o:in} bu sezonki gollerini mutfak duvarına çizik atarak sayıyorum
Yeğen okulda kompozisyon yazmış, konu "kahramanım", {o:i} yazmış.
{o} topa bakınca kaleci duasını etmeye başlıyor
rakip hocaların uykusunu kaçıran adam: {o}
{o:in} ayakkabı numarasını bilen var mı, ayakkabılıkta yer açtım
şu sıra {o:e} pas ver, çekil, sevin

# gun; ki golsuz
{o} gol atsın diye arabayı yıkattım. ne alaka demeyin, yağmur garanti
{o:in} golü yolda, trafiğe takılmış
{o} bir gol atsa peşinden on tane gelir, şişe ketçap gibi
Forvet golle yaşar, {o} şu ara havayla yaşıyor.
{o:e} boş kale gösterelim, morali gelsin
{o} için adak adadım, gol atarsa mahalleye lokma
bu hafta {o} atacak, rüyamda gördüm, üstünde pijama vardı ama olsun
{o:in} topu üç haftadır direkle konuşuyor
Sabır arkadaşlar, {o} atacak. Ben bu cümleyi dokuz haftadır yazıyorum.
# gun; ki golsuz; -
Hocam {o:e} kanattan top gelmezse adam golü telefonla mı atsın?
{o} gol atamıyor diyorsunuz, hocanın sistemi forveti misafir ediyor

# gun; ki genc
{o} daha {yas} yaşında, ben o yaşta otobüste yer veriyordum
{o:i} oynatın, gelecek kapıda bekliyor, üşütmeyin
Bu {o} var ya, birkaç sene sonra "ben onu izlemiştim" diye hava atacağız.
{o:in} topa dokunuşunda harçlık heyecanı var
gençlere güvenin. {o} mesela, gözleri parlıyor çocuğun
{o} antrenmanda parlıyormuş, güneş gözlüğü alıyorum
şu {o:in} yaşında olsam sabah koşardım. şimdi akşam da koşmuyorum
{o:e} mahallede "abi" diyorlarmış, {yas} yaşında abi olmuş, helal
# gun; ki genc yedek; -
Hocam {o} çürüyecek o kulübede, çocuğu güneşe çıkar!
{o:i} oynatmayan hoca, gençlere güveniyoruz deme bir daha
{yas} yaşındaki {o} oynamıyor. hocam tecrübe marketten alınmıyor
{o} için kampanya başlatıyorum: on dakika, sadece on dakika

# gun; ki tecrubeli
{o} yılların oyuncusu, saha onu görünce düzeliyor
gençler {o:den} pas değil sabır öğrensin
{o:in} tecrübesi bizim evdeki halıdan eski ve daha sağlam
Topu koşturan oyuncu {o}, kendisi yürüyor, top ter içinde.
{o} sahaya girince hakem bile ceketini ilikliyor
herkes acele ederken {o} duruyor. o durunca biz de rahatlıyoruz

# gun; ki kaleci asil
{o} kalede olunca kapıyı kilitlemeden uyuyorum
{o:in} elleri var ya, tencere altlığı niyetine değil çelik kapı niyetine
Penaltı olsa bile {o} var diye çekirdeğe devam ederim.
{o} topa bakıyor, top yolunu değiştiriyor
kaleciler deli olur derler. {o} akıllı, deli eden bizim defans
{o:e} eldiven alacağım, belki içine mektup koyarım

# gun; ki defans asil
{o:i} geçen rakibe plaket verelim, zor iş başardı
{o} arkada olunca annem gibi içim rahat, terliği de hazır
{o:in} girdiği ikili mücadeleden top da rakip de özür diliyor
defansta {o}, evde kalın perde. ikisi de içeri kimseyi göstermez
{o} bugün antrenmanda gölgesini bile geçirmemiş

# gun; ki ortaSaha asil
orta sahada {o} varsa top bilir nereye gideceğini
{o:in} koştuğu kilometreyle Karasu'ya gidilir, denize de girilir
{o} top kapınca içimden "aferin evladım" diyorum, aramızda üç yaş var
orta sahanın trafik polisi {o}, düdüğü eksik
{o:in} pasını postacılar örnek alsın, adresini şaşırmıyor

# gun; ki yedek; -
{o} niye oynamıyor, bilen anlatsın, tahta getiriyorum
Yedek kulübesi {o:e} fazla, {o} kulübeye fazla.
Hocam {o:i} unuttun orada, montunun yanında duruyor.
{o:i} ilk on birde istiyorum, pastayı da ona göre yaptıracağım
kulübede {o} oturuyor, sahada benim sinirlerim koşuyor
hoca {o:i} görmüyorsa gözlükçü tanıyorum, indirim yaptırırım

# gun; ki moralsiz
{o:in} yüzü asık görünüyor, biri bu çocuğa kabak tatlısı götürsün
{o} son antrenmanda gülmemiş. Gülsün diye fıkra gönderiyorum, iki tavuk varmış...
{o:e} moral lazım, bu hafta tribünde ilk onun adını bağıralım
# gun; ki moralsiz; -
hocam {o:in} yüzünü güldür, yoksa ben geliyorum tesise, elimde börekle

# gun; ki yorgun asil; -
{o:in} dili dışarıda koşuyor hocam, bu çocuğa bir hafta izin ver
hocam {o} yoruldu, biz de yorulduk, yedekler dinlenmiş duruyor
{o} üst üste her maç oynuyor, robotsa söyleyin yağını biz alalım

# gun; ki gelisen
{o} geçen aydan bu yana başka oyuncu oldu, ne yediriyorsunuz
{o:in} gelişimini boyunu duvara çizer gibi takip ediyorum
bu hızla giderse {o:i} seneye televizyonda görürüz, küçük ekranda değil

# gun; ki yeni
{o} geldi, şehir turunu yaptırdık mı? köfte yedi mi? bunlar önemli
{o:in} formasını yazdırdım, harf başına para aldılar, uzunsa yanmışız
yeni gelen {o:e} tavsiyem: Çark Caddesi, köfte, Sapanca. sırayla
{o} alışma döneminde, bir haftaya "napıyon" demeye başlar
{o:i} gördüm markette, yüzü gülüyordu. sepetinde kabak vardı, oldu bu iş

# gun; ki kiralik
{o} kiralıkmış. Depozitosu neyse verelim, bizde kalsın.
{o:in} kira süresi bitince ben de ağlarım, şimdiden mendil aldım

# gun; ki teklifli
{o:e} teklif gelmiş diyorlar. cevabımız: köfte soğumadan gidin
{o:i} satan yönetim karşısında beni, teyzemi ve apartman yöneticisini bulur
{o} giderse kombinemi de ona hediye ederim, izlemem artık
Fiyat biçmişler {o:e}. Manevi değeri yazmıyor orada.

# gun; ki satilik; -
{o:i} satış listesine koymuşlar. kim koymuş, hangi kalemle koymuş
hocam {o:i} satıyorsan önce bana sor, iki taksit yaparım
{o} satılık yazısını görünce mahallede yas ilan edildi

# gun; ki sozlesme
{o:in} sözleşmesi bitiyormuş, kalem bende, imzaya götürüyorum
{o} imzalamazsa kapısının önüne çadır kurarım, tüpüm de var
Yönetim uyansın, {o:in} sözleşmesi süt gibi, tarihi yaklaşıyor.

# gun; ki cezali
{o} cezalı, tribünde yanıma gelsin, çekirdek benden
{o:in} cezası bitsin diye takvimden gün koparıyorum

# gun; ki kartli
{o} sarı kart sınırında. bu hafta herkese gülümsesin, hakeme de
{o:e} biri fısıldasın: elini kaldırma, itiraz etme, nefes al

# gun; ki donen
{o} döndü! mahallenin ışıkları geri geldi
hoş geldin {o}, yerin hâlâ sıcak, üstünde kedi yatıyordu

# gun; ki sakat
{o} yokken takımın bir ayağı eksik, tez zamanda dön
{o} dönene kadar atkımı onun yerine sallıyorum

# gun; x2
islama köfte mi maç mı deseler, maçta köfte derim
atkımı kediye sardım, artık o da deplasmana gelmek istiyor
Apartman toplantısında gündem maddesi olarak ilk on biri konuştuk, aidat haftaya kaldı.
rüyamda takım otobüsünü ben sürüyordum, köprüden geçerken uyandım
pazartesi sendromum yok, benimki maç günü bitince başlıyor
çaycı "açık mı koyu mu" dedi, "yeşil siyah" dedim
düğün tarihini fikstüre göre seçtik, gelin de razı, kaynana değil
Diş macununu yeşil siyah tüpte satsalar altı tane alırım.
evdeki papağan üç kelime biliyor: gol, ofsayt, hocam
bugün hiçbir şey olmadı, takımı özledim, bu kadar
Kabak tatlısının yanında tahin mi ceviz mi? Bu soru takımı ikiye böler.
marketteki kasiyer formamı görünce poşeti bedava verdi, bu şehir bambaşka
saat 03.00, tavana bakıp ideal on bir kuruyorum
Eşim "beni mi seviyorsun takımı mı" dedi, düşünme süresi uzadı, şu an balkondayım.
çocuğun ilk kelimesi "sakar" oldu. ya takım ya da ben, kesinleştiremedik
navigasyon "en kısa yol" dedi, stadyumun önünden geçen yolu seçtim
dolmuşta forma giyen altı kişiydik, şoför marşla kalktı
Halı sahada kaleye geçtim, belim tutuldu, transfer gündemindeyim.
bizim apartmanda asansör 5 ile 4 arasında kalıyor, 54 yazıyor. bozuk değil, taraftar
Emekli olunca tek planım tribünde aynı koltuğa her hafta on dakika erken gelmek.
bugün kahvede "en iyi on bir" tartışması çıktı, garson hakem oldu, kart gösterdi
Yağmur yağınca annem çamaşırları, ben formayı içeri alıyorum. Öncelik belli.
sabah koşusuna çıktım, maç sesi açtım, tempo iyiydi, sonra gol oldu düştüm
Telefonumun rehberinde "Forvet Ahmet" var, halı saha. On yıldır gol atmadı, siliyorum.
bugün iş görüşmesinde "beş yıl sonra kendini nerede görüyorsun" dediler, maratonda dedim
iki tane Sakaryalı bir araya gelince üçüncü konu hiç açılmıyor
formayı ütülerken üstüne konuştum, uyarılarımı ilettim
Kargocu paketi "tribün sokağı"na götürmüş. Öyle bir sokak yok ama olsun isterim.
bugün Çark Deresi kenarında oturdum, ördekler de dertli
evin wifi şifresi eski bir maç skoru, misafirler tahmin edemiyor, üzülüyoruz
Yeğenim takım tutma yaşına geldi. Aile meclisi toplandı, oy birliği çıktı.
annem maç saatini benden iyi biliyor, o saatte beni aramıyor
çorap çekmecemde bir teki yeşil bir teki siyah olanlar artık arızalı değil, özel seri
Sınavda "en sevdiğiniz şehri yazın" sorusuna kompozisyon değil destan yazdım, kâğıt bitti.
bugün tribünde yanıma oturan amca bütün maçı bana anlattı, ben de izliyordum aslında
haftada bir gün yaşıyorum altı gün bekliyorum
Komşunun horozu maç saatlerinde ötüyor, ona da kombine alalım.
"futbol sadece futbol değildir" yazılı kupa aldılar bana, sadece kupası olmayan bir kupa
Bakkal veresiye defterini yeşil kalemle tutuyor, ödemeyenleri siyahla yazıyor.
saç ektirmeye gittim, doktor da taraftarmış, maçı konuştuk, saç kaldı
Televizyonun kumandasını totem diye buzdolabına koydum, şimdi kimse bulamıyor.
bizim sokaktaki köpek yeşil siyah tasma istedi, gözlerinden anladım
gece gece aklıma geldi: hakemler hafta içi ne yapıyor, evde de düdük çalıyorlar mı
Sakarya Nehri'ne bakıp takım hakkında düşünen adamlar derneği kuruyorum, üyelik ücretsiz.
bugün otobüste yer verdim, amca "hangi takım" dedi, söyledim, oturmadı, sarıldı
kahvaltıda yumurtayla dizilişi anlattım, çocuk santrforu yedi
sevgilim yokmuş gibi davranıyorum maç günleri, sonra hatırlıyorum hiç yok zaten
arabanın kornası "Sa kar ya" diye çalıyor, ustası yaptı, üç kere ceza geldi
Ev arkadaşım deterjanı bitirdi, formam üç gündür leğende. Mahkemede görüşürüz.
pazarda domatesçi "gel vatandaş" değil "gel Tatanga" diye bağırıyor, iki kilo aldım
Bugün bir karınca gördüm, sırtında kırıntı, hiç pes etmiyordu. Ön libero olur bundan.
en uzun ilişkim bu takımla, o da bazen aramıyor
Hafta içi maç olsun, hafta sonu maç olsun, bayramda maç olsun. İtirazı olan?
bozuk saat günde iki kere doğruyu gösterir, benim tahminlerim o kadar da değil
yastığım, bardağım, atkım yeşil. bir tek trafik ışığı kırmızı yanıyor bana
bu platformda en çok on bir kuranı ödüllendirsinler, ödül kendi kurduğu on biri izlemek olsun
bugün aynaya baktım, "hazır mısın" dedim, "maç cumartesi" dedi
Yoğurdun üstüne nane koyunca sahaya benziyor, kaşığı orta sahaya daldırdım.
terapistim takımı sordu, seans iki saat sürdü, ikimiz de ağladık
Bir gün bu şehirde herkes aynı anda susacak, o an gol olmuş olacak.
bugün beş kişiye "maç ne zaman" diye sordum, altıncı bana sordu
evimin ışığını tribünün meşalesi gibi titretiyorum, elektrikçi "kontak var" diyor
# gun; x2
bizim dedenin bastonu yeşil siyah, yürürken yürüyüş koreografisi oluyor
Kütüphanede tezahürat yaptım, görevli "sessiz" dedi, bütün kütüphane eşlik etti.
Teyzem örgüden takım formasını örüyor, dördüncü numara çıktı, on birini tamamlarsa sahaya çıkarız.
bugün taksiye bindim, "stadyuma" dedim, taksimetreyi açmadı
Ayağım kaydı, yere düşerken istemsiz "faul" dedim.
evde makarna süzerken içimden spikerlik yapıyorum: süzgeç geliyor, kapatıyor alanı
ikizlerim oldu birine Yeşil birine Siyah diyecektim, nüfus memuru da istedi ama eşim istemedi
Bayram şekeri toplarken bir evden kombine çıktı. Çocukluğum bu hayalle geçti, hâlâ bekliyorum.
bizde akşam ezberi: on bir, yedek, hoca, iyi geceler
arkadaşım başka takım tutuyor, yine de insan, seviyorum
Dişim ağrıyor ama maça kadar çektirmem, uğurum kaçar.
Bizim köyün muhtarı mühürü yeşil mürekkeple basıyor, resmî yazılar daha güzel oldu.
kar maskesi, atkı, eldiven taktım; fırına gittim, fırıncı paraları uzattı. yanlış anlaşıldım, maça gidiyordum
bir abi bütün maç "ileri çıkın" diye bağırdı, en sonunda kendi iki sıra ileri çıktı
Sıfır kilometre atkı aldım, ilk servis bakımı maçta yapılacak.
takım elbisenin altına forma giydim, toplantıda düğmem açıldı, terfi aldım
bir tribün düşünün, herkes aynı şarkıyı yanlış söylüyor ve kimse düzeltmiyor. işte evim
sosyal deney: asansörde "bu hafta ne olur" dedim, altı kişi kat kaçırdı
annemin tansiyon aletini maç günü ben kullanıyorum, defterde ikimizin sayıları karıştı
Sapanca'ya balığa gittim, balık bakıyor ben bakıyorum, ikimiz de maçı düşünüyoruz.
uzaylılar gelse ilk soracağım: sizde play-off var mı
kedim formanın üstünde yatıyor, kaldıramıyorum, maça tişörtle gideceğim
Çiçekçi "ne yazalım karta" dedi, "haftaya da kazanalım" yazdırdım. Eşim iki gündür konuşmuyor.
fırıncıdan yarım ekmek istedim, içine atkı koydu. burası böyle bir şehir
Berberim maç anlatırken favorimi kesti. İkimiz de haklıydık.
internete "takımımı nasıl daha az severim" yazdım, sonuç bulunamadı
evde deplasman tribünü ayırdık, kayınbiraderler orada oturuyor, etrafı koltuk minderiyle çevrili
telefonuma "beni maça uyandır" dedim, "maç dört gün sonra" dedi. biliyorum, sen uyandır
bugün sinemaya gittik, film bitince refleks olarak son maçın skorunu sordum
Geyve ayvası gibiyiz: dışımız sert, içimiz sarı değil yeşil siyah.
apartman kapıcısı çöpleri bile {diz} diziyor
yazın denize formayla girdim, denizanası deplasman taraftarı gibi baktı
dünyanın en zor sorusu: maç mı kuzenin düğünü mü? kolaymış. geçmiş olsun kuzen
çamaşır makinesi son dönüşte tribün gibi sallanıyor, içindeki formalar coşuyor
Uykuda konuşuyormuşum. Eşim kaydetmiş. "Kaleci çık" demişim, sonra "geri dön" demişim.
Bir bilet, bir çay, bir poşet çekirdek. Zenginlik dediğin üç kalem.
sigortacı aradı "en değerli eşyanız" dedi, "1965 yazılı atkım" dedim, teklif veremedi
bizim halı sahada VAR var, soyunma odasında Murat'ın telefonu
köşedeki trafik lambası üç gündür yeşilde kalmış, belediyeye teşekkür ettim
okul servisinde bütün çocuklar beste söylüyor, şoför kulaklık değil davul almış
geçmiş maç biletlerini saklıyorum, faturaları saklamıyorum. vergi dairesi anlamıyor
iki çeşit insan var: maçı izleyenler ve maç bitince "kaç kaç" diyenler
Bugün hastanede sıra numaram 54 çıktı. Hiçbir şeyim yokmuş, biliyordum.
Lokantada hesap 54 geldi, garsonla el sıkıştık, bahşişi dakikaya göre verdim.
54 numaralı otobüs geçmiyor bizim oradan. Dilekçe yazdım, gerekçe: gurur.
bugün kombinemi kaybettim sandım, on dakika yaşlandım, cüzdandaymış
kaleye geçen dostum topu tutamadı ama elini tuttum, üşümüştü
Tribünde üçlü çektirecek amca grip olmuş, şehir bir dakika sessiz kaldı.
komşu "gürültü yapmayın" diye not asmış, altına "haklısın abi, gol oldu" yazdım
elektrikler gitti, mum ışığında ilk on bir yazdım, romantik oldu
# gun
Bir gün meşhur olursam ilk röportajda "Sakarya'da havalar nasıl" diye soracağım.
mahalle maçında hakem yoktu, vicdanımız vardı, iki kere yanıldı
Dün gece bir ses duydum, pencereye çıktım, sokakta iki adam kornerin tarihini tartışıyordu.
yeşil fasulye siyah zeytin. sofrada bile takım kurmuşuz
benim hanım maçtan anlamaz ama ofsaytı benden iyi anlatır, çelişkiyi çözemedim
elimde çekirdek kabuğu, cebimde kombine, ruhumda bir ince sızı
Bizim oğlan ödevine "ailemi çizdim" demiş, resimde on bir kişi var, biri kaleci.
bugün camiden çıkan amcalar da berberden çıkan gençler de aynı şeyi konuşuyordu: orta saha
Karasu'da martılar bile "hocam" diye bağırıyor, kulağıma öyle geliyor
bu hesabı eşim açtı, "orada konuş bana anlatma" dedi. merhaba
Merhaba arkadaşlar yeni üyeyim. Takım nasıl, iyi mi? Yok yok susun, yavaş yavaş söyleyin.
Az önce trafikte biri bana yol verdi, arka camında atkı vardı, içim ısındı.
yemekteyiz, dayım maç anlatıyor, çorba dondu
tribünde tanıştık, evlendik, şimdi kumanda için maç yapıyoruz
Şarjım yüzde 54, prize takmıyorum, bakıp duruyorum.
çok soruyorlar: evet bu profil fotoğrafı gerçek, evet atkıyla uyuyorum
Çocukken topum yoktu, cam şişe kapağıyla oynadık. O kapak hâlâ benden iyi top sürer.
Taraklı evlerinin pencereleri bile yan yana defans gibi duruyor, bakın bir
kiraz mevsimi, kombine mevsimi, düğün mevsimi. ben ikincide yaşıyorum
Bu akşam kimseyle kavga etmeyeceğim dedim, uygulamayı açtım, dört dakika sürdü.
Uzaktan kumandalı araba aldım çocuğa, takım otobüsü diye boyadım, oynatmıyorum.
maç günü doğan yeğenime herkes isim önerdi, dedem "santrfor" dedi, kayıtlara geçmedi
evde kaleci eldiveniyle bulaşık yıkıyorum, tabak kaçmıyor
Terzi pantolon paçasını sordu, "krampon üstü olsun" dedim.
Bir teyze pazarda bana "sen o tribündeki çok bağıran çocuk değil misin" dedi. Evet teyze, benim.
Hendek yokuşunda araba stop etti, arkamdaki bastı kornaya ritmi tuttu, üçlü çektik
kuzenim yurt dışından aradı, ilk sorusu "annem nasıl" değil "kaçıncıyız" oldu
Doktor "stresten uzak durun" dedi, kombine kartımı gösterdim, reçeteyi yırttı.
herkes güzel söz paylaşıyor, benimki şu: top yuvarlak, köfte de yuvarlak
Dün akşam tek başıma üçlü çektim, balkondan karşılık geldi. Tanışmıyoruz, kardeşiz.
spor salonuna yazıldım, bugün ilk gün, maçı salonun televizyonunda izledim, çıktım
postacı mektup getirdi, "elden mi istersin gol gibi mi" dedi, kapıdan şutladı
Bu şehirde kaybolmak imkânsız, kime sorsan stadyuma tarif ediyor.

# gun; -
Hocam bir gün de sahaya çıkmadan önce bize sorsan ya, grupta anket yaparız.
hocanın çantasında ne var merak ediyorum, taktik olmadığı kesin
{diz} mi? hocam o diziliş mi telefon kodu mu
Hocaya mesaj attım, görüldü attı. Orta saha gibi, orada ama yok.
Hocam antrenmanda ne çalışıyorsunuz, video atın da biz de çalışmayalım.
{h}, kadroyu kahvedekiler kursa bu kadar düşünmezdik
hoca beni on dakika dinlese üç sorunun ikisini çözerdim, üçüncüsü bende zaten
Bu takımın hocaya değil haritaya ihtiyacı var, kaleye giden yol çizili olsun.
hocamın değişiklik yapma hızıyla ev boyadım, ikinci kat kurudu
Hocam yedekleri sahaya sürmüyorsun, bari fotoğraflarını assan görürdük yüzlerini.
bir gün uyanacağım, hoca iki forvetle oynatacak, dünya barışı gelecek
Hocaya açık mektup yazdım, dört sayfa. Zarf bulamadım, buraya özetliyorum: yapma.
hocam {diz} dışında başka bir şey denesen bizim de hafta sonumuz renklenir
Hocanın tahtasındaki mıknatıslar gerçek oyunculardan daha çok yer değiştiriyor.
eleştirince "gel sen yap" diyorlar. hocam ben geleyim, sen benim işi yap, tuğla taşıyacaksın

# gun; +
Bugün hoca için güzel bir şey yazayım: adam en azından erken geliyor antrenmana.
{h} tesiste ışığı en son kapatan kişiymiş, elektrik faturasına bile acıyor
hocamıza sahip çıkalım, çayı da az şekerli içiyormuş, sade adam
eleştirenler var ama hocanın not defteri bizim muhasebeciden düzenli
Hocayı markette gördüm, yoğurt seçiyordu. On beş dakika inceledi. Detaycı adam, güveniyorum.
{h} bana selam verdi, eldivenimi çıkarmıyorum
hocanın tek hatası bizi umutlandırması, ona da kızamıyorum
Takımı sevmek kolay, hocayı da sevin arkadaşlar. Haftada bir gün deneyin.
hocam sen işine bak, gürültüyü biz birbirimize yapıyoruz

# gun; ko lider
lideriz. bu kelimeyi yazarken sırtım dikleşti
Puan tablosunu ters çevirince sonuncuyuz diye kızan var, ters çevirme kardeşim.
zirve soğuk olur derler, atkımız var
en üstteki satırda adımız yazıyor, ekranı kilitlemiyorum
Liderliği koruyalım, komşular evimize misafirliğe geliyor artık.
sabah uyanınca ilk iş: tablo hâlâ aynı mı. aynı
Birinciyiz ama kimseye söylemeyin, nazar değer. Herkese söyledim.
liderlik hissi: markette poşete para verirken bile gülümsemek
Yukarıdan manzara güzel, aşağıdakilere el sallıyoruz.
zirvedeyiz diye asansöre binmiyorum, alışkanlık olmasın
kaçıncıyız diye soran yok artık, soramıyorlar
Liderken bile dertliyiz: ya inersek? Taraftarlık tam da bu.
birinci olduğumuzdan beri dayım her cümleye "lider olarak" diye başlıyor
# gun; ko lider; +
liderin hocasına laf edilmez, çay verilir
{h} bizi zirveye çıkardı, merdiveni de sağlam tutuyor

# gun; ko zirve
{sira}. sıradayız, ayakkabı bağımızı sıkıca bağlayalım
yukarısı göründü, dürbünü bıraktım, artık çıplak gözle bakıyorum
Hesap kitap mevsimi başladı, mahallede herkes matematikçi.
{sira}. sıra güzel de bir üstü daha güzel
Puan farkını parmakla sayabiliyoruz, eldiven takmayın.
"bu sene o sene" cümlesini kurdum, tahtaya vurdum, tahta kırıldı
play-off mu direkt mi? ben sırada bekleyip simit yiyeyim, siz karar verin
{puan} puan. Az mı çok mu bilmiyorum, bana güzel geliyor.
Şu tabloyu kargo poşetiyle kaplayalım, bozulmasın.

# gun; ko dususHatti
aşağı bakmayın. baktım, başım döndü
Tabloya bakmak için gözlüğümü çıkarıyorum, bulanıkken daha iyi.
düşme hattı dedikleri yerde çok üşünüyor, battaniye getirin
{sira}. sıra. bu numarayla hastanede bile öncelik vermezler
Bu takım düşmez, ben düşerim, o düşmez.
puan cetvelinin altını katlayıp duvara öyle astım
Alt sıralar manzarasız, hemen taşınalım.
Şu an tek hedef: bir üst satır. Küçük adımlarla, bebek gibi.
rüyamda merdivenden düşüyordum, her basamakta bir takım vardı
bu yangını söndürmek için itfaiyeye değil forvete ihtiyaç var
üç puan lazım üç, bağışlayan varsa adres verebilirim
Arkadaşlar panik yok, ben paniğin yanından yazıyorum, iyi durumda.
# gun; ko dususHatti; -
hocam {sira}. sıradayız ve sen hâlâ sakinsin. bize de öğret
Aşağıya gidiyoruz hocam, bu asansörün düğmesine kim bastı?
{h} "iyi yoldayız" diyor. hocam yol aşağı iniyor
düşme hattında rotasyon mu olur hocam, gemi su alırken perde mi değiştirilir
Bu tablo hocanın karnesidir. İmza için velisi gelsin.
kurtarıcı bekliyoruz, hocam o sen olmalıydın

# gun; ko guvenDusuk; -
yönetim hocayla görüşecekmiş. çayı çok koymasınlar, konuşma uzamasın
{h:in} koltuğu sallanıyor diyorlar, altına kâğıt koyalım
Hocanın valizi kapının yanındaymış, duyumcudan değil kapıcıdan duydum.
yönetim "hocanın arkasındayız" dedi. tecrübeyle sabit: arkasında çok duran iter
Bu gidişle hoca hatıra fotoğrafı çektirmeye başlasın.
hocaya bir maç daha verirler, o maç da zor maç, üzgünüm
# gun; ko guvenDusuk; +
Hoca giderse üzülürüm. Giderken el sallarsa çok üzülürüm.
hocayı göndermek kolay da yerine kahveden mi adam alacağız
üç kötü maçta hoca değiştiren takım, dördüncüde de taraftar değiştirsin bari
# gun; ko guvenYuksek; +
yönetim hocadan memnun, taraftar memnun, ben memnunum, bu yazı neden var bilmiyorum
hocanın koltuğu sağlam, altı beton, üstü yeşil siyah kadife
{h} bu şehirde kalsın, ev bakmaya başladım kendisine, güney cephe

# gun; ko sonHaftalar
son haftalar geldi, tırnak makası sattım, ihtiyacım yok artık
Ligin sonu yaklaştı, hesap makinesinin pili bitti.
sezon bitiyor diye mi üzülsem, bitsin diye mi dua etsem
Son haftalarda maç izlemek yerine kronometre izliyorum.
bundan sonrası kalp işi, ayak yardımcı olsun yeter
diğer maçların skorlarını takip eden bir amca var tribünde, uydu yayını gibi adam
Fikstürün son sayfası, kitabın en heyecanlı yeri.
şu son haftalarda işe gitmek ayıp bence, millî izin olsun

# gun; ko erken
sezon yeni başladı, umudum fabrika çıkışlı
İlk haftalar tablo dedikodudur, on hafta sonra konuşalım.
daha dur, araba yeni ısınıyor
kombine kokusu diye bir koku var, yılın bu zamanı burnumda
bu sene farklı. her sene söylüyorum ama bu sene gerçekten farklı
yeni sezon, yeni defter. ilk sayfaya "sakin ol" yazdım, ikinci sayfayı yırttım
Daha ilk haftalar, telaşa gerek yok. Telaşımı ekime sakladım.

# gun; ko kisAyi
Bu soğukta tribünde çay değil ellerimi içiyorum.
hava eksi, sevgi artı
montun altında üç kazak, en içte forma. soğan gibiyim ama mutlu
Atkıyı artık mecburiyetten takıyoruz, yaşasın kış.
sahlep satan amca bizim en iyi transferimiz
burnum kırmızı, atkım yeşil siyah, uzaktan domates fidesi gibiyim
tribünde ayak parmaklarımı hissetmiyorum ama kalbim yerinde
Bu havada maça gelen herkese kahramanlık belgesi verilsin.
kar yağarsa kürek benden, maç ertelenmesin
kışın maç izlemek: battaniyeyi paylaşan yabancıyla akraba olmak
Sabah arabanın camını kombine kartımla kazıdım. Kart sağlam, gurur duydum.
sobanın yanında maç hayali kuruyorum, uyumuşum, çorabım yandı

# gun; ko yazAyi
bu sıcakta oyunculara değil çime üzülüyorum
Yaz geldi, atkı terletiyor ama çıkarmıyorum.
karpuzu {diz} dilimledim, göbek santrfora düştü
Karasu'da güneşleniyorum, sırtımda numara izi çıkacak
Havuzda "bekler yukarı" diye bağırdım, iki kişi yukarı yüzdü.

# gun; ko evde
bu hafta içerideyiz, köfte sırası için sabahtan çıkıyorum
{rakip} geliyor. çaylar bizden, puanlar bizde kalsın
Maç bizde. Çocuğa atkı, kendime sabır, tribüne ses hazırladım.
{rakip:i} güzel ağırlayalım, yolcu ederken üç puanı sepete koymayalım
Bu hafta stadyumda görüşürüz, ben en çok bağıranın sağındaki.
kombinem ceketin cebinde, ceket kapının arkasında, aklım maçta
iç sahada kaybetmek ayıptır, annem misafirlikte öyle öğretti
Haftanın planı: iş, iş, iş, iş, iş, {rakip}.

# gun; ko deplasman
{rakip} deplasmanı var. börek kimde, davul kimde, harita kimde
Yola çıkıyoruz, otobüste cam kenarı dört kişiye söz verilmiş.
deplasmana gidemeyenler olarak televizyon karşısında toplanıyoruz, minder getiren gelsin
{rakip} şehrinde köfteci bulan bana yazsın, kıyas yapacağım
Deplasman biletini aldım, patron henüz bilmiyor. Patron, okuyorsan hastayım.
yol uzun, sevda uzun, {rakip} kısa sürede unutulur inşallah
deplasman valizi: atkı, atkı, yedek atkı, diş fırçasını unuttum

# gun; ko buyukMac
uyuyamıyorum. bu hafta {rakip} var
Bu maçın adı büyük, kalbim küçük, dolabı boşaltıyorum yer açsın diye.
haftanın maçı değil ömrümün maçı bu
Bu hafta herkes birbirine iyi davranıyor, gerginlikten.
{rakip} maçına kadar kahveyi bıraktım, zaten elim titriyor
Annem bu maçın önemini bilmiyor ama "sesini koru" diye ıhlamur yaptı.
Bilet bulan arkadaş, bir de yerini satan arkadaş, ikiniz de kardeşimsiniz.
büyük maç haftası şehirde nabız sayan eczacı abi mesaiye kaldı

# gun; ko gucluRakip
{rakip} güçlü diyorlar. biz de ıslama köfteyle büyüdük
rakip güçlüymüş, iyi, kolay olsa anlatacak hikâyemiz olmaz
{rakip} kadrosuna baktım, sonra kendi kadromuza baktım, sonra dua ettim
Kâğıtta zor görünüyor, neyse ki maç çimde oynanıyor.
# gun; ko zayifRakip
{rakip} için "kolay" diyeni gruptan atıyorum, bu cümle hep başımıza iş açtı
bu maçı da kazanamazsak balkondan forma sallamam bir daha
Rakip alt sıralarda diye rahatlamayın, çorap bile teki kaybolunca değerleniyor.

# gun; ko yorgunTakim; -
Hocam takım yorgun, antrenman değil şekerleme verin çocuklara.
çocuklar maçta esnerken yakalandı hocam, rotasyon diye bir kelime var
bu tempoyla kadroya masör değil yatak takviyesi lazım

# gun; ko kasaBol
kasada para varmış. forvet alalım. kalanıyla da forvet
Kulübün parası çokmuş, bir tane de bana borç verseler, neyse önce sol bek.
# gun; ko kasaAz
kasa boşmuş, kumbarayı kırdım, on yedi lira ve bir düğme çıktı, düğmeyi de verdim
kulüp için bağış kampanyası açalım, ben eski buzdolabını veriyorum, çalışıyor
bütçe az diye transfer yok, mahalleden Hüseyin abi hazır, bedava, dizi sakat

# gun; ko kadroAz
kadro o kadar dar ki malzemeci ısınmaya çıkmış
Bir sakatlık daha olursa numara 54'ü bana verin, kramponum var, sol teki.

# gun; ko scoutVar
Scout ekibi köyümüze gelmiş, dedemi izlemişler, potansiyel görmüşler.
gözlemciler halı sahamıza gelsin, Ferdi abi ayağını konuşturuyor, ağzını da

# gun; ko scoutYok; -
bizim gözlemci yok diyorlar, ben gönüllüyüm, dürbün de var, çekirdek de

# gun; ko sakatCok
sağlık ekibi forma giyse on bir çıkar
Sakat listesi alışveriş listemden uzun, bir de süt yazdım.
takımın yarısı buz torbasıyla geziyor, dondurmacıya dönüştük

# gun; ko avrupada
Pasaport çıkarttım, meslek kısmına "deplasman" yazdım.
Avrupa'da Sakarya marşı çalınsın diye bavula davul koydum, kilo fazlası çıktı
Avrupa haritasını duvara astık, çocuk coğrafyadan yüz aldı.
yabancı spikerin "Sakaryaspor" deyişini zil sesi yaptım
# gun; ko kupada
kupada hâlâ varız, vitrinde yer bakıyoruz
Kupa maçları hafta içi oluyor diye iş yerinde diş ağrım tutuyor.

# gun; ko 2lig
2. Lig'in yolları taşlı, ayakkabımız sağlam
Bu ligde her hafta başka bir şehir öğreniyoruz, coğrafya hocası bizimle gurur duysun.
Bu armaya bu lig dar geliyor, bir beden büyük alalım.
seneye 1. Lig yazdım takvime, silgi de atıyorum
# gun; ko 1lig
1. Lig havası başka, çayın bardağı bile inceldi
Bir basamak daha var, dizler hazır.
1. Lig'de VAR var, artık hakeme değil ekrana kızıyoruz
# gun; ko superlig
Süper Lig'deyiz ya, sabahları kendimi çimdikliyorum, kolum mor
Televizyonda bizim maç ana haberden önce konuşuluyor. Anne aç televizyonu.
Süper Lig deplasmanlarında park yeri bulamıyoruz, büyüklüğün bedeli.
bir zamanlar otobüsle gittiğimiz yolları rakipler artık bize gelmek için gidiyor

# gun; ko uclu; -
Üç stoperle oynuyoruz, dördüncüsü de ben olayım tam olsun.
hocam üç stoper var, üçü de birbirine "sen al" diyor
üçlü savunma güzel de hocam, kanatlardan rüzgâr giriyor
# gun; ko uclu; +
üç stoper cesaret ister, hoca cesur adam, sigortası var mı bilmiyorum

# gun; ko besli; -
beşli savunma ne hocam, kaleyi mi koruyoruz bankayı mı
beş defans, dört orta saha, bir forvet. forvet kendi kendine konuşmaya başlamış

# gun; ko dortForvet
hocam 4-2-4 çizmiş. ya deha ya da kalem kaymış
Dört forvetle oynuyoruz, arkada kalan iki kişi vasiyet yazıyor.
4-2-4 izlemek kahveyi aç karnına içmek gibi, çarpıntı yapıyor ama güzel

# gun; ko tekForvet; -
tek forvet orada öyle yalnız ki geçen maç kaleciyle dost olmuş
Hocam öne bir adam daha koy, çocuk üç kişiyle yüz göz oldu.

# gun; ko savunmaOyunu; -
hocam savunma oyununu bıraksak mı, kendi yarı sahamızın krokisini ezberledim
otobüsü kalenin önüne çektik, bir de el freni çekili
Bu takım kendi ceza sahasında kira ödüyor.
Rakip yarı saha güzelmiş diyorlar, hiç gitmedik, fotoğrafı olan var mı?
defans oyunu izlerken saç uzatıyorum, sezon sonu at kuyruğu
# gun; ko savunmaOyunu; +
hocanın savunma oyunu sıkıcı diyorsunuz, puan sıkıcı değil

# gun; ko hucumOyunu; +
hoca hücum diyor, ben de her hafta doktora diyorum
Hücum futbolu istiyorduk geldi, artık tansiyon hapımı yarıma böldüm.
bu takım geri pası unutmuş, ne güzel unutmuş
# gun; ko hucumOyunu; -
hocam hepimiz hücumdayız da kaleyi kime emanet ettik
Herkes ileri çıkınca arkada bir ben kaldım, ben de tribündeyim.

# gun; ko dizDegisti
hoca dizilişi değiştirmiş, {diz} olmuş, kahvede tahta yeniden boyandı
{diz} mi oldu? Dur, tırnaklarımı yeni bitirmiştim.
yeni diziliş {diz}, ezberledim, telefon şifremi de değiştirdim
# gun; ko dizDegisti; -
Hocam {diz:e} niye geçtik, çalışan saatin pilini niye çıkardık?

# gun; ko yanlisMevki; -
adam kendi mevkisinde değil hocam, balığı ağaca çıkarmışsın
Hocam mevkiler karışmış, kura mı çektiniz?
sağ ayaklıyı sola, solu ortaya. hocam bu on bir mi bulmaca mı
kadroyu harf sırasına göre mi diziyorsun hocam

# gun; ko cokDegisti; -
Hocam her hafta başka on bir, oyuncular birbirine kartvizit veriyor.
kadroyu ezberlemeye çalışıyorum, sınavdan önceki gece gibi, soru değişiyor
geçen haftaki on biri kim çaldı, bulana ödül

# gun; ko hicDegismedi
hoca aynı on birle devam, çocuklar artık birbirinin rüyasını biliyor
Kadro ezberimizde, yedekler de kulübeyi döşemiş, perde almışlar.

# macOncesi
{rakip} maçı yaklaşıyor, kahvede sandalye rezervasyonu başladı
{rakip} maçına kadar bana kimse ciddi bir şey sormasın
yarınki kahvaltıyı bile {rakip} maçına göre planlıyorum
{rakip} için tahminim: biz kazanırız. bilimsel dayanağı yok, göğüs kafesi dayanağı var
Maç öncesi ayini: formayı ütüle, çayı demle, kimseyle göz göze gelme.
{rakip:i} yenersek işe takım elbiseyle gideceğim, yenilirsek gitmeyeceğim
maç günü geliyor, içimde bir davul, komşu içimdekini de şikâyet etmiş
{rakip} maçı için on bir kurdum, hoca görmez ama ben huzurluyum
bu hafta {rakip} var, köfteci abiye haber verin, fazladan ekmek alsın
Maçtan önceki gece uyunmaz, sadece göz kapatılır.
{rakip} maçı için uğurlu kazağım temizlikten dönmedi, avukatımla görüşüyorum
maç saatine kadar zaman geçmiyor, buzdolabını sildim, buzluğu çözdüm, saat hâlâ aynı
Tahmin yapmıyorum. 3-1. Yapmadım sayın.
{rakip} maçı öncesi tek ricam: ilk dakikadan yüreğimize indirmeyin
# macOncesi; -
Hocam {rakip} maçına lütfen iki forvetle çıkalım. Rica ediyorum. Bir de yalvarıyorum.
hoca {rakip} için sürpriz hazırlıyormuş. hocam geçen sürprizinden hâlâ çıkamadım
{h}, {rakip} maçında değişiklikleri maç bitmeden yaparsan sevinirim
# macOncesi; +
{rakip} maçında hocama güveniyorum, bana değil ona sorun
hocam {rakip:i} çalışmıştır, adamın gözaltı torbaları taktik dolu

# eskiTakim
{o} eski takımına karşı oynayacak. gol atarsa sevinmez, ben onun yerine de sevinirim
{o:in} eski takımı geliyor. Eski sevgiliye en şık kıyafetle çıkılır, ayakkabıyı boyasın.
Bu hafta {o:e} pas verin, içinde kalmış bir şeyler var.
eski takımı {o:i} özlemiş mi görelim, biz hiç bırakmaya niyetli değiliz

# hakemHata
hakemin gözlüğünü bulan olursa stadyumun girişine bıraksın
O düdüğü çalan ağız akşam yemeğinde neyi anlatacak merak ediyorum.
hakem bugün başka bir maçı yönetti, bizim maçla ilgisi yoktu
VAR yok diye insaf da mı yok
o kararı mahalledeki Ferdi abi bile vermezdi, o da taraflıydır
Hakemi suçlamayı sevmem. Bugün seviyorum.
hakem pozisyonu gördü mü? gördü. anladı mı? orası ayrı
yan hakem bayrağı kaldırdı, biz kaşımızı kaldırdık, anlaşamadık
Kararı görünce televizyonun ayarıyla oynadım, ayar düzgünmüş.
hakeme göz muayenesi benden, optikçi kuzenim var
Hakem hatası yüzünden evde üç kişi küstü, en küçüğü beş yaşında.
bu karara itiraz dilekçesi yazıyorum, on ikinci sayfadayım
adalet istiyorum, bir de yarım köfte
hakem de insan dediler, tamam da biz de insanız, tansiyonumuz var
O pozisyonu dedeme anlattım, dedem bastonunu yere vurdu, konu kapandı.

# varKarar
VAR'a gittiler, ben mutfağa gittim, ikimiz de uzun kaldık
Hakem ekrana koşunca kalbim önden gitti.
VAR odasındaki abilere selam, çayınızı ben ısmarlarım
VAR incelemesi sürerken üç kere yaşlandım, sonra geri gençleştim
VAR sayesinde gol sevinci ikiye bölündü: önce bağır, sonra bekle, sonra bir daha bağır
evde de VAR olsa, "çöpü ben attım" tartışmaları biterdi
ekrandaki o çizgiyi çeken arkadaş, benim duvarı da bir ölçsen
Karar düzeldi. Teknolojiye küsmüştüm, barıştık.

# karDurdu
maç kardan durdu, tribünde kardan forvet yaptık, bizimkinden iriydi
Kar yağarken saha küreyen abiler günün adamı, tartışmam.
top beyaz, saha beyaz, hakem dondu, sahalarda görmek istediğimiz hareketler
Maç durunca çay kuyruğu maçtan daha çekişmeli geçti.
kar yüzünden maç durdu, eldivenle tezahürat alkışı duyulmuyor, moral bozucu
lapa lapa kar, sahada yirmi iki kardan adam, birinin adı hakem
Oyun durdu, millet kartopuna başladı, kaleci en iyisi çıktı.
kar durunca maç başladı, maç başlayınca kar güldü

# transferGeldi
{o} hoş geldin. köfteyi az pişmiş isteme, ayıp
{o} geldi, atkısını taktı, artık bizim çocuk
Hoş geldin {o}! Bu şehirde üç gün aç kalamazsın, herkes sofraya çağırır.
{o:i} tanıyan var mı? Tanımıyorsam da seviyorum, forması bizim.
{o} imzayı atmış, kalemi saklasınlar, gol kralı olursa lazım
transferi görünce videosunu izledim, dört saniyelikti, çok beğendim
{o} için havaalanına gittik, meğer arabayla gelmiş
Yeni transfer {o} umarım yağmur seviyordur.
{o} geldi diye mahallede ezber başladı: adı, yaşı, ayakkabı numarası
nihayet transfer. {o}, senden çok şey beklemiyoruz, sadece her şeyi
{o:in} ilk fotoğrafında gülüşü güzel, ayağı da güzelse tamamdır
bir takviye daha gelirse komşunun kapısını çalıp haber vereceğim
{o:e} ilk nasihat: çekirdeği tribüne ikram et, seni bir ömür unutmazlar
Transfer haberini alınca çocukların adını karıştırdım, birine {o} dedim.
{o} geldi. ben bu işi rüyamda görmüştüm, rüyada saçı uzundu ama aynı kişi
# transferGeldi; -
Hocam {o} iyi güzel de bize lazım olan mevki orası mıydı?
{o:i} kim önerdi, onu da transfer edelim, konuşmamız lazım
# transferGeldi; +
{o} hocanın istediği adammış. güveniyorum, ama ekran görüntüsü alıyorum

# transferGitti
{o} gitti. dolabında bir çift çorap kalmış, müzeye koyuyoruz
{o}, yolun açık olsun, bu şehirde her zaman bir tabak köften var
{o:i} {x} için satmışlar. ben {x} toplayana kadar bekleselerdi ya
{t} bize {o} yerine ne verdi? Para. Parayla üçlü çekilir mi?
güle güle {o}. gittiğin yerde kabak tatlısı isteme, bulamazsın
{o} gidince mahallenin çocukları forma numarasına mum dikti
{o} artık {t} formasıyla koşacak, televizyonda görürsem kanal değiştiririm. değiştiremem, izlerim
Satılan oyuncunun ardından su döktük, su da dondu.
kasaya {x} girmiş, kalbimizden {o} çıkmış, muhasebe bunu yazmaz
{o:in} posterini indirdim, duvarda izi kaldı, duvarın da kalbi varmış
{o} giderken el salladı, ben de salladım, televizyon karşısındaydım ama olsun
# transferGitti; -
{o:i} satan imzayı kim attıysa bir gelsin bana anlatsın, sakin sakin dinleyeceğim (dinlemeyeceğim)
Hocam {o} giderken neredeydin, kapıyı sen mi tuttun?
{o:i} sattık, yerine kimi aldık? Hava aldık hava.

# bizimRet
{o} için teklif vermişiz, reddetmişler. bizde de gurur var, bir daha arayalım
{t} {o:i} vermedi. Tamam, küsmedik, sadece fikstürde yerini işaretledim.
{o} transferi olmadı, bavulu boşuna boşaltmışız dolaptan

# teklif
{t} {o} için {x} teklif etmiş. telefonu yanlış çevirmişler, uyarın
{o:e} teklif gelmiş. ben bu haberi okumadım, siz de okumayın
{x} mi? {o:in} ceketi o fiyata, içindeki ayrı
{t} bizim {o:e} göz koymuş, gözlüğünü taksın
{o} için gelen teklifi reddetmeyen yönetim bana da bir açıklama yapsın, adresim belli
Transfer sezonu kalp sezonu. {o} kalır mı, kalmazsa ben nasıl kalırım?
{t} teklif yapmış, güzel, biz de onların stadyumuna teklif yapalım
# teklifYukseldi
{t} pes etmemiş, {o} için {x} demiş. Israr güzel şey ama başka kapıda.
teklif {x} olmuş. {o} artırmayla mı satılıyor, tokmak kimde?
# teklifCekildi
{t} {o:den} vazgeçmiş. derin bir nefes aldım, çay ısmarlıyorum, ilk iki kişiye

# sakatHafif
{o} {n} hafta yokmuş. {n} hafta nefesimi tutamam, ara sıra bırakacağım
geçmiş olsun {o}, tribün seni bekliyor, acele etme ama acele et
{o:in} dönüşünü takvime yazdım, buzdolabının üstünde duruyor
Geçmiş olsun {o}. Yokluğunda top da biraz üzgün yuvarlanacak.
{o} sakatlanmış, telefonuma "geçmiş olsun" diye yazdım, bende numarası yok aslında
# sakatAgir
{o} uzun süre yok. Geçmiş olsun kardeşim, yerin hazır, dönünce ilk alkış benden.
{o} {n} hafta yok, haberi okurken çay soğudu
bugün futbol konuşmak istemiyorum, geçmiş olsun {o}
{o} güçlü döner, ben bu çocuğun inadını biliyorum
# sakatSezon
{o} sezonu kapatmış. seneye aynı yerde aynı saatte buluşuruz {o}, söz
Geçmiş olsun {o}. Bu sezonun geri kalanını sana armağan edelim.
# sakatDondu
{o} sahalara dönüyor, mahallede davul arıyoruz
{o} antrenmana çıkmış! fotoğrafı büyütüp baktım, gerçekten o
Hoş geldin {o}, sen yokken çimler bile uzadı.
# sakatRisk; -
hocam {o} yorgun, gözünden okunuyor, iki hafta izin versen dünya yıkılmaz

# cezaAldi
{o} kırmızı gördü, {n} maç yok. o da biz de düşünelim biraz
{o:e} kızmıyorum, kart rengi zaten bana ters
{o} erken indi soyunma odasına, bari çayı demlemiştir
# cezaSari
{o} sarı karttan cezalı, bu hafta tribünde yan yana izleriz artık
Sarı kart biriktirme kampanyasını kazanan {o}, ödül: bir hafta izin.
# cezaBitti
{o:in} cezası bitti, çocuk eve döndü, sofraya bir tabak daha

# takviye; -
{m} mevkisine adam lazım hocam, ilan verelim: tecrübeli, sigortalı, sola da koşan
{m} arıyoruz diye kapıya yazı astım, iki terzi bir de aşçı başvurdu
Kaç haftadır aynı şeyi yazıyorum: {m} alın. Klavyemde o harfler silindi.
{m} transferi gelmezse krampona ben giriyorum, uyarmadı demeyin

# sponsor
Yeni sponsor arıyormuşuz, bizim bakkal hazır, formaya "veresiye yok" yazdıracak.
sponsor görüşmesi varmış, kabak tatlısı firması olsun, primler tatlı ödensin
forma sponsorunun rengi pembe olursa kombinemi battaniyeye sararım
# tesis
tesislere yeni şeyler yapılıyormuş, bana da bir yatak koysunlar, taşınıyorum
Tesisteki yeni çimi gördüm, bizim salon halısından yumuşak, ayakkabıyla basılmaz ona.
inşaat bitince tesise kahvaltıya gideceğim, davet beklemiyorum
# stadyum
stadyuma koltuk ekleniyormuş, benimki sabit kalsın, vücut izim var
Stadyum büyüyor, sesimiz yetsin diye şimdiden bal yiyorum.
büfe büyüyormuş. Nihayet yönetimden bilimsel bir hamle.

# altyapidanCikti
altyapıdan {o} çıkmış, {yaş} yaşında. ben o yaşta elma çalıyordum bahçeden
{o} A takımda! Annesi mahalleye helva dağıtsın, ben de sıraya girdim.
Altyapıdan gelen {o:i} iyi tanıyın, adını yanlış yazmayın, formaya sığıyor.
bizim çocuk {o}, bizim sokaktan değil ama hepimizin sokağından
{o:e} on dakika verin hocam, on dakikada neler olmaz

# kupaKura
kupada {t} çıktı. kura çeken arkadaşın eli ayarlı mı soğuk mu bilemedim
{t} geldi kupada. Küçük büyük demem, tencereyi ocağa koydum.
Kupada rakip {t}. Çocuklar atkıyı, büyükler tansiyon aletini hazırlasın.
{t} ile oynuyoruz, kupa bu, çıkar mı çıkar, ben müzede rafı sildim
# kupaTur
tur bizim! kupada bir merdiven daha
Turu geçtik, kupayı kaldırırken nasıl durulur diye aynada çalışıyorum.
kupa yolunda bir ev daha geçtik, kapıyı da kapattık
Kupada devam. Annem "kupa dediğin çay kupası mı" dedi, "olur" dedim, kutladık.
bir tur daha, bir tur daha, atlıkarınca gibiyiz
# kupaElendik
kupadan elendik, rafı geri indirdim, üstüne çiçek koydum
Kupa seneye de kupa. Üzüldüm ama montumu giydim, çıktım, hava güzeldi.
elendik ya, artık hafta içleri dizi izleyebilirim. istemiyorum
Kupada yok artık, lige bakalım cümlesini kurma sırası bende.
# kupaElendik; -
hocam kupayı da böyle bırakmasaydık, çay içecektik onunla
Yedeklerle çıktık, yedeklerle döndük, hocam kupa yedek değildi ki.

# sezonBasi
yeni sezon! geçen seneden kalan ses telleriyle devam ediyorum
Kombine alındı, eşe söylendi, fırtına atlatıldı. Hazırım.
bu sene hedefim daha az bağırmak. ilk maçın ilk dakikasına kadar
Yeni sezonun ilk çayını içtim, demi güzel, hayra yordum.
fikstür çıktı, düğünler, nişanlar, sünnetler bir daha gözden geçirilsin
Yeni sezonda yeni umut, eski atkı, aynı koltuk.
geçen seneyi unuttum. unutmak için çok uğraştım, konusunu açmayın
sezon başladı, eşim maç günlerini takvime siyahla yazdı, ben üstünden yeşille geçtim
Bu sezon herkes sakin olacak dedik. Kendi sözüme en çok ben güldüm.
Yeni sezon öncesi hazırlık kampım: üç gün çekirdek, iki gün çay.
formam küçülmüş, sezon arası çok yaramış bana
kombine sırasında tanıştığım abiyle şimdiden kavga edip barıştık, kadro hazır
çocuğa okul çantası alırken kendime atkı aldım, ihtiyaç listesi tamam
Tahminimi yazıp zarfa koydum, sezon sonu açacağım. Zarfı nereye koyduğumu şimdiden unuttum.
bu sene her maça gideceğim (patronum burada mı)
yeni sezonda en çok koltuk arkadaşımı özledim, adını hâlâ bilmiyorum
# sezonBasi; +
Hocama yeni sezonda sabır, bize de hocaya sabır diliyorum.
yeni sezon, yeni defter, hocaya beyaz sayfa açtım, kalem de verdim
# sezonBasi; -
hocam yeni sezonda aynı hataları yapmayalım, yenilerini yapalım, değişiklik olsun
Hocaya ilk hafta kızmayacağıma söz verdim. İkinci hafta serbest.

# devreArasi
ilk yarı bitti, ben de bittim, ikinci yarıda görüşürüz
Devre arası geldi, oyuncular dinlenir, taraftar dizi izler, ben eski maçları izlerim.
ilk yarı karnesi: takım geçti, sesim kaldı
devre arasında transfer isterim, bir de yeni bir yürek, eskisi çok çalıştı
Maçsız hafta sonunda eşimle tanıştım, iyi insanmış.
ligin yarısı bitti, bardağın dolu tarafına baktım, çay varmış
ikinci yarı için söz: atkıyı yıkayacağım. belki
bir soba, bir çay, ilk yarının golleri. devre arası dediğin bu

# playoff
play-off! kalbim yedek kulübesinde ısınıyor
Bütün sezonu iki maça sığdırdık, sığmazsa bastırın.
play-off haftası şehirde fısıltıyla konuşuluyor, nazar değmesin diye
Doktorum "heyecandan uzak dur" dedi, "play-off var" dedim, "ha" dedi.
play-off bileti için sıraya girdim, önümdeki amca dünden gelmiş, termosu var
kaybeden evine, kazanan üst lige. ben evimi üst lige taşımak istiyorum
Bu şehir play-off'u iyi bilir, bir kere daha gülerek bilsin.
ev temizliği, araba yıkama, çekmece düzeltme. play-off gerginliği evi pırıl pırıl yaptı
hayatımın en uzun haftası, salı üç gün sürdü
play-off için çocuklar dua, büyükler adak, ben ikisini birden

# sampiyon
ŞAMPİYON! yazamıyorum elim titriyor, bitti bu iş
Şampiyonuz. Annemi aradım, konuşamadım, o da ağladı, kapattık. En güzel telefon görüşmem.
bugün Sakarya'da yol tarifi sormayın, her yol çarşıya çıkıyor
Şampiyonluk turunda ayakkabımın tekini kaybettim, bulan saklasın, hatıradır.
kupayı gördüm, gözümle gördüm, parlıyordu, ben de parlıyordum
hanım "bu gece eve gelme" dedi, sevinçten, kendisi de çarşıda
Şampiyon olduk, artık bütün düğün videolarına bu günü ekleyeceğiz.
bu geceyi torunuma anlatacağım, torunum yok, önce onu halledelim
Yıllardır "bir gün" diyorduk. O gün bugünmüş.
şampiyonluk çayı bedava, köfteci abi "yazmıyorum bugün" dedi
Çarşıda bir amca bastonunu havaya attı, tuttu, dans etti. Şampiyonluk ilaçmış.
yarın herkes izinli, patronum da çarşıda, omzumdaydı
# sampiyon; +
{h} istesin böbreğimi vereyim, istemezse köfte vereyim
bütün eleştirilerimi geri alıyorum hocam, makbuz da istemiyorum
Hocayı omuzlara aldık, indirmeyi unuttuk, hâlâ omuzda geziyor.

# yukseldik
YÜKSELDİK. asansör değil Sakaryaspor
Üst ligdeyiz! Komşuya bağırdım, komşu bana bağırdı, kimse kızmadı.
bir üst lig için yeni atkı gerekmiyor, eskisi alışkın zaten zirveye
Yükseldik diye merdivenleri ikişer çıkıyorum.
rakiplere duyuru: seneye başka kapıyı çalın, biz taşındık
Üst ligin deplasman yollarını ezberliyorum, Hendek'e kadar tamam.
yükseldik, tansiyonum da yükseldi, ikisine de değdi
Bu şehir hak ettiği yere bir basamak daha yaklaştı. Gözüm doldu, toz kaçtı diyelim.
bugün kimse uyumasın, uyuyanı uyandırın
ağlayan koca koca adamlar gördüm bu akşam, en irisi bendim
# yukseldik; +
Bu takımı yukarı çıkaran hocaya laf eden olursa asansörden indiririm.
hocam ellerin dert görmesin, seneye yine beraber kızacağız sana

# yukselemedik
olmadı. seneye. bu iki kelimeyi yastığa işledim
Bu sezon da çıkamadık, kapının koluna kadar geldik ya da gelmedik, tartışılır.
yıkıldım ama kombine yenileme tarihini de sordum
Seneye çıkarız. Bu cümleyi babamdan devraldım, oğluma bırakmak istemiyorum.
sezon bitti, umut bitmedi, ikisi ayrı fatura
kendime söz verdim, yazın futbol yok. fikstür ne zaman çıkıyor?
Bir yıl daha bekleriz. Beklemekte bu şehrin üstüne yoktur.
# yukselemedik; -
hocam seneye mazeret değil bilet istiyorum, üst lige tek yön
Çıkamadık. Hocam raporunu yazarken kurşun kalem kullan, biz de düzeltelim.

# dustuk
düştük. bunu yazmak için üç kere sildim
Bugün Sakarya'da kimse yüksek sesle konuşmuyor.
düştük ama ligi değil takımı tutuyoruz biz. haftaya nerede oynuyorsak oradayız
Atkımı yıkadım, astım, kurudu, yine taktım. Bizde bırakmak yok.
Aşağıda da maç var, orada da çay var, orada da biz varız.
en zor günde kombine soran kişiyim, sıra yoktu, ona da üzüldüm
yıkılan kalksın, kalkan yanındakini kaldırsın, seneye yukarı
# dustuk; -
{h}, bu şehre bir özür, bir de düzgün açıklama borcun var
hocam bizi buraya getiren yolu tarif et, bir daha geçmeyelim

# sezonSonu
sezon bitti, pazar günleri ne yapılıyordu, bilen hatırlatsın
Son maç da bitti, koltuğuma veda ettim, "seneye" dedim, gıcırdadı.
sezon bitince atkıyı dolaba değil askıya asıyorum, göz önünde dursun
Bu sezon sesimi, iki bardağı ve bir sandalyeyi kaybettim. Hesaplaşmadık daha.
yaz boyunca transfer dedikodusuyla besleneceğim, diyetisyenim biliyor

# yonetimGuven; ko guvenDusuk; -
yönetim toplanmış, masada çay, börek ve hocanın dosyası varmış, börek bitmiş
yönetimden hocaya uyarı gelmiş diyorlar, biz de aylardır uyarıyoruz, sıra mı bekliyorlar
# yonetimGuven; ko guvenYuksek; +
yönetim hocaya tam destek vermiş, biz de yarım köfte destek verelim, tam oldu

# scoutBuldu
scout ekibi bir çocuk bulmuş, {yaş} yaşında. nerede saklanıyormuş bunca zaman
{yaş} yaşında bir yetenek gelmiş diyorlar, sabırla büyütelim, sulayalım, sevelim
# scoutBulamadi
scout ekibi eli boş dönmüş, bizim sokağa uğramamışlar belli
Gözlemciler kimseyi bulamamış, kasap Rıza'nın oğluna bakmamışlar, sol ayağı fena.

# avrupa
AVRUPA! yazarken bile elim titredi, bavulu yatağın altından çıkardım
Avrupa'ya gidiyoruz! Pasaport dairesinde tanıdığı olan bana yazsın.
yabancı dil çalışıyorum: "goal", "corner", "iki çay lütfen"
Avrupa'da çok gezdim diyen dayım bir kere Edirne'ye gitmiş, şimdi gerçekten gidecek.
# avrupaKura
{t} çıkmış. haritada aradım, buldum, uzaktı, bavulu hazırladım
{t} mi? Telaffuzunu öğrenene kadar yeneriz.
Rakip {t}. Kahvede kimse duymamış ama herkes "teknik takım" dedi.
{t} geliyor, ıslama köfteyi İngilizce nasıl tarif edeceğiz
# avrupaMac
bu hafta {t} maçı var, televizyonun anten ayarını üç kere yaptım
{t} maçı için şehir erkenden dükkân kapatıyor, tabelada "Avrupa'dayız" yazıyor
Avrupa gecesi yaklaşıyor, çocuklar okula atkıyla gitti, öğretmen de takmış.
# avrupaTur
Avrupa'da tur atladık, Sakarya'yı haritada bulamayanlar artık bulur
turu geçtik! yabancı spiker "Sakarya" dedi, evde herkes sustu, bir daha desin diye
Avrupa'da tur. Bavulu boşaltmamıştım zaten.
# avrupaElendik
Avrupa'dan elendik, magnetler kaldı, bir de gurur
Gittik, gördük, bir dahaki sefere yenmesini de öğreniriz.
# avrupaSampiyon
AVRUPA KUPASI SAKARYA'DA. bu cümleyi okuyup okuyup duruyorum
Avrupa'nın en büyüğü biziz, ben hâlâ çimdik istiyorum, birisi çimdiklesin.
Dedem "bir gün Avrupa'yı da yeneriz" derdi, gülerdik. Özür dilerim dede.
bugün Avrupa'da herkes "Sakarya nerede" diye arıyor, buradayız, çarşıdayız

# acilis
Platform54'e hoş geldiniz. Kurallar basit: takımı sev, hocaya kız, çayı demle.
burası kahvenin internete taşınmış hâli, sandalyeni çek
Platform54'e üye oldum, profil fotoğrafı olarak atkımı koydum, yüzümden iyi çıktı
yeni açtım hesabı, ilk yazım: SAKARYA
Bu platformda sabah kavga edip akşam barışıyormuşuz. Güzel, evdeki gibi.
hocam sen de buradaysan bir beğeni at, görelim
kullanıcı adımı bulmak yarım saat sürdü, 54'le biten her şey alınmış
Selam Platform54, ben geldim, tahmin istemeyin, hiç tutmuyor.

# vk; ko kotu
{a} bugün kötü değildi, siz kötü izlediniz
{a:e} kötü diyenin televizyonu bozuk, bana getirsin tamir edeyim
Çim kaygandı, top şişikti, güneş gözüne geldi. {a:in} hiçbir suçu yok.
{a} bilerek öyle oynadı, rakibi rahatlatıp haftaya vuracak
{a:in} kaybettiği topları saydım, hepsi zaten kötü topmuş
Topu {a:e} yanlış attılar. Yanlış atılan topu Türkiye'de kim kontrol eder?
{a} bugün %40 oynadı çünkü takım %100'ünü kaldıramıyor
Bugün {a:i} eleştiren herkesi tek tek not aldım, defter doldu, ikinciye başladım.
{a:in} pası doğruydu, koşan yanlış yere koştu
maç notu düşükmüş. notu veren {a:i} anlasaydı not vermez, şiir yazardı
bir kötü maç yaptı diye {a} mı kötü oldu? sizin iş yerinde kötü gününüz yok mu, var, görüyorum
{a} topu kaybetmedi, topu özgür bıraktı.
Rüzgâr. Tek kelime. {a} bugün rüzgâra karşı oynadı, siz çekirdeğe karşı.
{a} kötüydü diyenler kramponu ters bağlasa düşer
{a:in} bugünkü oyununu iki kez daha izledim. Sanat bu, herkes anlamaz.
hakem, çim, top, hava, hoca, kader. saydım, {a} listede yok
{a:i} savunmak için hesabı açtım, bugün mesai uzun, çayı koydum
Oyunu {a:in} hızına yetişemedi, suç {a:in} mi?
{a} sahada kayboldu diyorlar. Kaybolmadı, rakip onu saklıyordu, korktuğu için.
siz {a:i} bir de aç karnına izleyin, bakın nasıl doyurucu
O pozisyonda {a} değil kim olsa kaçırırdı. {a} en güzel kaçıranıydı.
{a:in} bugün ayakkabısı sıkıyormuş. Kendisi söylemedi, ben yürüyüşünden anladım.
Not: {a} hakkında yazılan 43 olumsuz yorumu okudum. Hepsi yazım hatalı.
{a:e} bir kötü söz söyleyen beni engellesin, ben zaten herkesi engelledim
kötü oynadı kötü oynadı... size soruyorum, siz bugün ne yaptınız? kanepede gol mü attınız
{a} bugün takım için kendini kötü gösterdi, dikkat ona gitsin diye. fedakârlık bu
# vk; ko kotu; -
{a:i} o hâlde sahada bırakan hoca, sen anlat bu maçı
{a} kötü oynamadı, hoca {a:i} kötü oynattı. Aradaki farkı öğrenin.
Hocam {a:e} o görevi verirsen dünya yıldızı gelse kaybolur. Görevi sen verdin.
{a:in} yanına koşan yok, arkasına giren yok. Hocam çocuk yalnız oynuyor çocuk.

# vk; ko kotu kaybettik
Yenildik, hemen {a}. Kaybeden on bir kişi, eleştirilen bir kişi, savunan ben.
Takım kötü, {a} da takımda diye ona da kötü diyorsunuz, mantığa bakın.
{a:i} günah keçisi yapmayın. Keçi arıyorsanız Taraklı'da var.
bu yenilgide {a:in} payı on birde bir, sizin yorumlarınızın payı daha büyük

# vk; ko oynamadi; -
{a} neden kulübedeydi. Cevap bekliyorum hocam. Oturdum, bekliyorum.
{a:i} oynatmayan hocanın futbol bilgisi benim pilot ehliyetim kadar
Hocam {a:i} kulübede eskitiyorsun, garantisi doluyor çocuğun.
{a} sahada yoktu, maçı kapattım. Kaç kaç bitti umurumda değil. (kaç bitti?)
doksan dakika {a:in} oturuşunu izledim, oturuşu bile çalım
Hoca {a:i} görmüyor. Hoca, yeşil yelekli olan, soldan üçüncü, el sallıyor.
{a} yedek, ben isyankâr. bugün evde yemek de yemedim
{a} oynasaydı ne olurdu biliyor musunuz? Ben biliyorum. Çok güzel olurdu.
hocam {a} sana ne yaptı? söyle, özür dileyelim, oynat
Bu takımda {a} yedekse ben de astronotum.
{a:in} eşofmanı bile oynayanlardan formda duruyordu
Hocaya soruyorum: {a:i} oynatmamak için özel eğitim mi aldın?
Kulübede {a:i} gören rakip hoca "teşekkürler" diye el sıkmış, duyumum var, kaynağım kalbim.
{a:siz} on bir, tuzsuz çorba. Hocam afiyet olsun.
{a} ısınma hareketi yaptı, ben ağladım. Hocam taşın kalbi olsa kaldırırdı onu.
Bugün maça "{a} nerede" pankartıyla geldim, hoca okuma gözlüğünü evde unutmuş herhâlde.
kadroda {a} yok, kadroda ben de yokum artık, kalben yokum
Hocam {a:i} haftaya da oynatmazsan ben sana mektup yazacağım. El yazım kötü, işkence olur.
{a:in} yerinde oynayan arkadaşı da severim ama {a:in} yerinde oynuyor, sorun orada.
hoca basın toplantısında {a:i} soran olmamış. Sorun kardeşim! Sorun!
teknik tercihmiş. Hocam o tercihe itiraz edilen gişe nerede?
{a} yedek kulübesine değil, yedek kulübesi {a:e} ağır geliyor

# vk; ko uzun; -
{a} {n} maçtır yok. {n} maçtır yüzüm gülmüyor hocam.
{n} maç oldu {a:siz}. Duvara çizik atıyorum, duvar doldu.
hocam {n} maçtır {a:i} unuttun, buzdolabında yoğurt olsa bozulurdu
{n} maçtır {a:i} göremiyorum, sesini unutmaktan korkuyorum hiç duymadım gerçi
Sayın hocam, {a:in} kulübede geçirdiği {n} maç emekliliğine sayılacak mı?
{n} maç. hocam {a:in} kulübedeki koltuğuna adını yazdıracağız artık
{a:i} {n} maçtır oynatmayan hocaya {n} sorum var. Birincisi: neden? Ötekiler de aynı.
{n} maçtır bekliyorum. Sabır taşı çatladı, yenisini aldım, o da çatladı. {a} nerede hocam?
{a} için imza kampanyası: {n} maçtır oynamıyor, şimdilik 1 imza var, benimki
# vk; ko uzun kazandik; -
kazandınız, tebrikler. {a:siz} kazanılan maçı yarım sayıyorum
Evet kazandık. {a} oynasaydı daha çok kazanırdık hocam.
Herkes kutlama yapıyor, ben {a:in} çantasına bakıyorum, hiç açılmamış.
# vk; ko uzun kaybettik; -
{a:i} oynatmadınız, kaybettiniz. Bunu bir çocuk bile çözer, ben çözdüm, çocuk da çözdü.
yenilginin adı belli: {a:sizlik}
Hoca kaybetti, {a} kulübede haklı çıktı. Yazıklar olsun değil, yazık olmuş.

# vk; ko cikti; -
{a:i} çıkardın hocam. Ben de televizyonun fişini çektim.
O tabelada {a:in} numarasını görünce içimde bir cam kırıldı
{a} çıkarken hocaya bakmadı. Ben baktım. Uzun baktım.
{a} yorulmaz hocam, sen yorulmuşsundur
Oyunun en iyisi çıktı, hocanın aklı ondan önce çıkmıştı.
{a:i} oyundan almak, düğünde pastayı keserken elektriği kesmektir
hocam {a:in} on dakikası daha vardı, o on dakika bana borcun
{a} oyundan alındı, maçın geri kalanını itiraz dilekçesi yazarak geçirdim
değişiklik tabelasını taşıyan arkadaş, {a:in} numarasını bir daha kaldırma, kalbim var
{a} çıktı, takımın yarısı çıktı, ruhu da peşinden gitti

# vk; ko girdi
{a} girdi, stadyumun ışıkları iki kat yandı. ölçmedim, hissettim
Şu kadarcık sürede {a:in} yaptığını bazıları bütün sezon yapamadı.
{a} oyuna girince rakip hoca su istedi
{a} sonradan girdi diye üzülmüyorum, tatlı da yemekten sonra gelir
az oynadı öz oynadı. {a} esans gibi, bir damla yeter
# vk; ko girdi; -
Hocam {a:e} o kadar süre verilmez, çay o sürede demlenmiyor.
{a:i} son bölümde soktun, helal. Şimdi baştan sok da görelim hocam.
{a:e} bu kadar dakikayı reva gören hocaya aynı süre kadar dinlenme veriyorum: git dinlen hocam
{a} terlemeden maç bitti. Forması temiz kaldı, benim içim kirlendi hocam.

# vk; ko gol
SİZE DEMİŞTİM! {a}! SİZE DEMİŞTİM!
{a} attı. Şimdi özür dilemek isteyenler tek sıra olsun, numaratör aldım.
{a} golü attı, ben dördüncü sayfayı açtım: eleştirenler listesi, bakalım kim silmiş
Gol {a:in}, gurur benim, sessizlik sizin.
{a:in} golünü duvar kâğıdı yaptım. Telefonun değil, evin.
bu golü {a} attı ama ben de iki senedir burada kasıyorum, bir asist yazılsın
{a} gol attı, vekâlet ücretimi sevinçle aldım
{a:in} golünden sonra annemi aradım. "{a} kim?" dedi. ANNE DUVARDAKİ.
Bu gol {a:i} yedek düşünenlere gelsin, sevgiyle, altı pastan
{a} vurdu, ağlar değil tarih titredi
{a:in} golü var ya, müzeye koyun, bekçisi de ben olayım, maaş istemem
Gol sonrası {a:in} gözleri beni aradı. Televizyondan. Biliyorum.
golcü değil diyordunuz, işte gol, buyurun, üstüne şeker de koydum
{a:e} güvenmeyenlerin güncellemesi gelmiş, yeniden başlatın kendinizi
{a} attı ve hiçbir şey olmamış gibi yürüdü. Tevazu. Ben onun yerine mahalleyi ayağa kaldırdım.
bugün {a} günü, resmî tatil ilan ettim, işe gelmedim, patron okuyorsa: {a} attı abi
# vk; ko ikiGol
İKİ TANE. {a} iki tane attı. Ben de iki kişilik ağlıyorum.
{a} bugün iki kere attı, eleştirenlere bir de yedek gol bıraktı
Biri sağ olun, biri görün için. {a:in} golleri böyle paylaşılır.
Hocam {a:i} çıkarırsan... ay çıkarma. İki attı adam.

# vk; ko iyi
{a} bugün sahanın sahibiydi, rakip kiracı
Bugün {a:i} savunmama gerek kalmadı, garip bir boşluktayım.
{a:in} notu yüksek gelmiş. düşük olsa da aynı şeyi yazacaktım
bugün {a:i} beğenmeyen yok. Olsa da ben buradayım.
{a:in} bu oyununu okul kitaplarına koyalım, beden dersi değil edebiyat dersine
{a} iyi oynadı diye şaşıranlar var, asıl ben size şaşırıyorum
Yıllardır {a} diyorum, bugün siz de deyince kıskandım.
{a} oynadı, ben yaşadım
{a} bugün o kadar iyiydi ki eleştirenlerden biri bana "haklıymışsın" yazdı, çerçevelettim
Gözüm {a:de}, elim kalbimde, çayım soğumuş, helal olsun.
bugün mahallede yürürken "vekilim" diye seslendiler, {a} sayesinde makam sahibi oldum

# vk; ko normal
{a} idare etti diyorlar. {a} idare etmez, yönetir.
{a} bugün sakin oynadı. Volkan da çoğu gün sakindir.
Bugün maçta {a:in} tam 11 topsuz koşusunu saydım. Kimse görmedi. Ben gördüm {a}.
{a:in} bu maçtaki en iyi hareketi 2. düdükten sonra çorabını düzeltmesiydi, zarif
{a} hakkında yazacak bir şey yok diyenler, yer açın ben yazarım
Kameraman {a:i} az gösterdi, yayıncı kuruluşa mail attım.
{a} kendine düşeni yaptı, başkasına düşeni de topladı, kimse teşekkür etmedi, ben ediyorum
{a} bugün 7 verilecek oynadı, 9 hak ediyor, ben 12 veriyorum
{a:in} ayak izlerini takip ettim, hep doğru yerdeymiş
maç bitti, {a} formasını kimseye vermedi, bana saklıyor olabilir mi

# vk; ko normal kaybettik
Kaybettik ama {a} kaybetmedi. O sahada bir savaş kazandı, tabela yazmadı.
Bugün bir suçlu aranacak. Baştan söyleyeyim: {a} değil.
Yenildik diye {a:e} laf gelir, kapıda bekliyorum, silahım klavye.
{a} çıkarken başı eğikti, kaldır başını, burada bir kişilik ordun var

# vk; ko golsuz
{a} gol atmıyor diye yazanlar, {a} golü biriktiriyor, faiziyle gelecek
{a:in} golü geç kalmadı, siz erken geldiniz
forvetin işi sadece gol mü? {a} alan açıyor, umut açıyor, iştah açıyor
{a} gol atamıyor diyen kendi hayatında kaç gol atmış, liste istiyorum
{a:in} direkten dönen topları sayılsa gol kralı. Direkler taraflı.
{a} atacak. Tarih veremem ama saat verebilirim: gol vakti.
# vk; ko golsuz; -
Hocam {a:e} top gelmiyor, gelen top da küs geliyor. Önce onu çöz.
{a:in} golsüzlüğü hocanın sistem hatasıdır, kapatıp açsın

# vk; ko sakat
{a} yok, benim de tadım yok. geçmiş olsun kaptanım, kaptan değil ama benim kaptanım
Geçmiş olsun {a}. Sen dön, ben cephede tek başıma tutarım.
{a} dönene kadar hesabımı kapatmıyorum, nöbet yazdım kendime, 24 saat
{a:siz} maçlar siyah beyaz film gibi, sesi de yok
{a:e} çiçek gönderdim, kartına "vekilin" yazdım, umarım yanlış anlamaz
# vk; ko dondu
{a} DÖNDÜ. ben de döndüm, zaten bir yere gitmemiştim
{a} geri geldi, evin ışıklarını yaktım, komşu bayram sandı
{a:in} dönüşünü bekleyen tek kişi bendim, sabrın sonu {a}
Döndün ya {a}, hoca artık bahane bulamaz, ben de bıyık altından gülerim.

# vk; ko cezali
{a} haksız ceza aldı. pozisyonu görmedim ama eminim
{a:e} kart gösteren hakemi {a:in} iyi niyetine havale ediyorum
{a} sert değil, içten oynuyor. Hakem bunu yanlış anlamış.
bir maç {a} yok, o maç benim için oynanmamış sayılır

# vk; ko teklif
{a:i} satarsanız ben de satılığım, takım taklavat, tribündeki yerimle birlikte
{a:e} teklif gelmiş. Kulübe değil bana soracaklar, vekili benim.
{x} mi vermişler {a:e}? O para {a:in} sol kramponunun bağcığına yetmez.
{a} giderse bu hesabın adı ne olacak hiç düşündünüz mü? Ben düşündüm. Uyuyamadım.
Teklif eden kulübe cevabımı yazdım: "Hayır. İmza, {a}vekili." Kaşe de bastım.
# vk; ko satilik; -
{a:i} satış listesine koyan kalemi kırmak istiyorum hocam
{a} SATILIK DEĞİL. Hocam o listeyi yanlış doldurmuşsunuz, silgi yolluyorum.
{a:i} satıyormuşsunuz. Peki ben? Beni de mi satıyorsunuz hocam?

# vk; ko satildi; -
{a} gitti. Bu hesap yasta. Üç gün siyah, sonra yeşil siyah.
{a:i} sattınız. O imzayı atan eller bugün çayını nasıl tuttu hocam?
{a:in} gidişini affetmiyorum. İki hafta. Belki üç.
{a} gitti ama vekâlet sürüyor. {t} maçlarını da izleyeceğim, mecburen, gözüm yaşlı.
Hoşça kal {a}. Ben burada bütün eski maçlarını yayınlamaya devam edeceğim, kimse istemese de.
Bugün {a:in} dolabı boşalmış, benim de içim. {x} etmiş toplamı.
# vk; ko geldi
Hesap yeni açıldı. {a} geldi, ben göreve başladım. Selamlar, itiraz edecekler sıraya.
{a} bugün imza attı, ben bugün yemin ettim. Kötü söz yok, duymayayım.
{a:in} resmî olmayan ama çok ciddi vekiliyim. Tanıştığımıza memnun oldum.
{a} henüz oynamadı ama şimdiden haksızlığa uğradı, hissediyorum
Merhaba {a}, sen beni tanımıyorsun. Ben senin en büyük savunma avukatınım, diplomam yok.

# vk; ko yedek; -
{a:i} on bire yazmayan hocanın kalemi bitsin
Hocam sıradaki maç için küçük bir hatırlatma: {a}. Orta boy hatırlatma: {a}. Büyük: {A}.
Antrenmanda en çok koşan {a}, maçta en çok oturan {a}. Hocam bu nasıl denklem?
{a} için bir şarkı yazdım, tek satır: "Oynat hocam oynat hocam {a:i} oynat"
Rüyamda hoca {a:i} on bire yazdı. Uyandım. Dünya yine adaletsiz.
hocaya her gün "{a}" yazıyorum, başka bir şey yazmıyorum, anlasın
{a:i} oynatmayan hoca, tatlıyı buzdolabında saklayıp yemeyen adam gibi. kime saklıyorsun
{a:in} hakkını aramak için tüketici hakemine başvurdum, konu dışı dediler. Konu tam da bu.
Hocam kulübedeki {a:i} bir gün başkası oynatır, sen televizyondan izlersin, ben de yanında "demiştim" derim.
# vk; ko asil
{a} bu hafta da on birde, ben bu hafta da huzurluyum
sabah kalktım, yüzümü yıkadım, {a} on birde mi diye baktım, evet, kahvaltı yaptım
{a:i} ilk on birden çıkarmayı düşünen hoca önce benimle bir kahve içsin. Kısa sürmez.
{a} hakkında iyi bir şey yazmak için sebep aramıyorum, perşembe olması yeter
bugün {a} hakkında üç kişiyle tartıştım, ikisi haklıydı ama pes ettiler
Evdeki bitkiye {a} adını verdim, iki yaprak birden açtı.
{a} çorabını hangi ayaktan giyiyor bilen var mı, arşivim eksik kaldı
{a:in} adını yanlış yazan spikere düzeltme gönderdim, iadeli taahhütlü
bugün sakin gün. {a:e} laf eden yok. Şüpheliyim.
Yeni kart bastırdım: "{a} Vekili, 7/24, acil durumlarda duvara yazın."
{a} seviliyor mu diye anket açtım, tek oy çıktı, yüzde yüz evet
iş ilanında "hobileriniz" yazıyordu, {a} yazdım. aramadılar, onların kaybı
yemekte tuz isteyene "önce {a} hakkında ne düşünüyorsun" diyorum, aile yemekleri kısaldı
{a:in} her maçını deftere yazıyorum. Kırmızı kalem kullanmıyorum, gerek olmuyor.
dün biri {a} için "fena değil" dedi. fena değil ne demek, mahkemeye veriyorum

# vk; ko genc
{a} daha {yas} yaşında, siz o yaşta kravat bağlayamıyordunuz
{a:e} zaman verin. zaman yoksa benimkini alın, bol bende
bu çocuk {yas} yaşında. {a:i} eleştiren koca koca adamlar aynaya baksın, sonra bana
{yas} yaşında bu topu oynayan {a}, otuzunda ne yapar? Heykel yapılır, ben çamuru yoğurdum.
# vk; ko tecrubeli
{a:in} tecrübesini satın alamazsınız, kiralayamazsınız, ancak ayağa kalkıp alkışlarsınız
{a} için "yaşı geçti" diyenler, peynir de bekledikçe değerleniyor
{a} sahada koşmuyor, sahayı koşturuyor. Yıllar öyle öğretti.
Siz {a:in} oynadığı maç kadar çorba içmediniz.

# vk; ko moralsiz
{a:in} yüzü düşmüş. Kim üzdü? İsim, adres, ayakkabı numarası istiyorum.
{a} gülsün diye bu akşam bütün mahalle pencereden el sallıyoruz, yönü tutturamayabiliriz
{a:e} moral mektubu yazdım, on dört sayfa, ilk on üçü giriş
# vk; ko moralsiz; -
Hocam {a:in} morali bozuk. Aynaya bak hocam, sebep orada olabilir.

# vk; ko sozlesme
{a:in} sözleşmesi bitiyor, yönetim uyuyor. Kapının önünde davulla bekliyorum.
{a} ile sözleşme uzatılmazsa ben de elektrik aboneliğimi iptal ettiriyorum. protesto böyle olur
Kalem hazır, kâğıt hazır, {a} hazır. Eksik olan yönetim. Hayırdır?

# vk; ko yanlisMevki; -
{a:i} kendi yerinde oynatmıyorsunuz, sonra "neden böyle". Balıktan bisiklet istediniz hocam.
Hocam {a:in} mevkisi orası değil. Kitapta yazıyor. Kitabı ben yazdım ama olsun.
{a} yabancı bir mevkide bile adam gibi oynadı, hoca adam gibi yazsın yerini

# vk; ko yorgun; -
{a} yoruldu hocam, onu dinlendir ama yedek yapma. Nasıl olacak? O senin işin.
{a:in} bacakları ağrıyordur şimdi. benimkiler de ağrıdı, dayanışma

# vk; ko golcu
En çok gol atanımız kim? Yüksek sesle söyleyin. Duyamadım. {a}! Teşekkürler.
{a:in} gollerini üst üste koysak Sakarya Köprüsü olur, geçişi ücretsiz
Gol listesine baktım, en üstte {a}. alt tarafını okumadım
# vk; ko gelisen
{a:in} geliştiğini söyleyen grafikler yayınlanmış. Grafiğe gerek yok, bende ilk günden beri vardı.
{a} her hafta daha iyi. Ben de her hafta daha haklı.

# vk; ko kirmizi
kırmızı kart {a:e} yakışmadı, zaten yeşil siyah yakışıyor ona
{a} atıldı diye kızmayın, takım arkadaşlarına daha çok alan bıraktı
o pozisyonda {a} topu seviyordu, rakip araya girdi

# vkcv
{a:e} laf ettin, geldim. Hoş bulduk.
Bu yoruma itiraz ediyorum, {a} adına, gerekirse tek başıma.
Sen {a:i} eleştireceğine git ayakkabının bağını bağla.
Yazık, {a:i} anlamamışsın. Oturup baştan izle, ben buradayım.
{a:in} serçe parmağı kadar futbol görmedin belli.
Bir daha oku yazdığını. Utandın mı? Ben senin yerine utandım.
{a} bunu okursa üzülür. Ben okudum, ben üzüldüm, borçlusun.
Engellendin. (engellemedim, {a} hakkında güzel bir şey yazarsan görmek isterim)
Senin tahminlerine göre {a} iki sene önce futbolu bırakacaktı, hatırlatırım.
Bu cümleyi sil, ben de görmemiş gibi yapayım. {a:in} hatırına.
{a} sahada, sen klavyede, ben ikinizin arasında. Geçemezsin.
yorumunu {a:in} dosyasına ekledim, 118. sayfa
Kaynak? {a:e} kötü diyorsan kaynak göster. Gözün kaynak değil.
hocayı eleştir, hakemi eleştir, beni eleştir. {a:e} dokunma
sana {a:in} en iyi hareketlerini yolluyorum, dört saat, kahveni al
Çok ayıp. Çok. {a} senin için de koşuyor o sahada.
Peki sen hiç {a} oldun mu? Olmadın. Konu kapandı.
{a:i} savunma bürosu, buyurun, şikâyetinizi reddettik.
Tamam kötüydü. DEMEDİM. Klavyem kaydı. {a} harikaydı.
Yarın görüşelim. {a} hakkında sunum hazırladım, 46 slayt.
# vkov
Nihayet doğruyu yazan biri. {a} adına teşekkür ederim.
{a} hakkında güzel yazmışsın, seni listeden sildim. Kötüler listesinden.
Hesabını takibe aldım. {a:i} seven bizdendir.
ağladım. {a} da görse ağlardı. görmez ama olsun
Çerçevelettim bu yorumu, {a:in} posterinin yanına asıyorum.
Aramıza hoş geldin, {a:i} sevenler derneği başkanı benim, sen de ikinci başkansın.

# macSonrasi; ko kazandik; @istifa; -
Kazandık. Hoca yine de istifa.
{sk} kazandık ama hocanın duruşunu beğenmedim. İstifa.
Galibiyet istifayı ertelemez, sadece güzelleştirir. Hocam istifa.
Bugün çok sevindim. Sevinç ayrı istifa ayrı. İSTİFA.
Bu galibiyeti kutluyorum. Hocanın veda maçı olsun, hatıra kalır. İstifa.
Üç puan geldi, bir istifa gelmedi. Yarım sevinç.
# macSonrasi; ko berabere; @istifa; -
Berabere kaldık. Yarım istifa da kabul ediyorum hocam, öğlene kadar.
Bir puan aldık, iki puan gitti. Hocam sen de git, üç olsun.
Beraberlik mi? İstifanın b'si. Buyurun hocam.
# macSonrasi; ko kaybettik; @istifa; -
Kaybettik. Altı aydır yazıyorum. Haklı çıkmaktan yoruldum. İSTİFA.
Dilekçeyi ben yazdım hocam, imza yeri sağ altta. Kalem de ucunda.
İ S T İ F A. harfleri ayırdım rahat okunsun diye
Bu akşam pastaneye istifa yazılı pasta sipariş verdim, iki katlı.
Hocam ne zaman istifa edeceğini söyle, izin alacağım, uğurlamaya geleceğim.
{sk}. Bu skoru tersten okuyunca istifa çıkıyor. Dikkatli bakın.
# gun; @istifa; -
Bugün maç yok. Hoca yine de istifa.
Günaydın. İstifa. İyi günler.
Hocam bu sabah istifa etmek için harika bir hava var, hafif rüzgârlı.
Bana "başka konun yok mu" dediler. Var: hocanın istifa etmesi gereken saat.
Hocanın istifası için geri sayım başlattım, sayaç bozuk çıktı, geriye değil ileriye sayıyor.
Doğum günümde tek dileğim vardı. Mumlar söndü, hoca hâlâ görevde.
Bugün istifa yazmayacağım. İ.
İki yıldır her gün yazıyorum. Hocayla artık aile gibi olduk. Yine de istifa.
Hocam sen gidince ben ne yapacağım? Neyse, sen git, düşünürüz.
Profilimi kapatacaktım, hoca istifa edince kapatırım dedim. Uzun ömürlü hesap oldu.
Hocam ben karşı değilim sana. Yanındayım. Kapıya kadar.
# gun; ko lider; @istifa; -
Lideriz. Hoca istifa. Zirvede bırakmak büyük erdemdir.
Birinciyiz ama kaç puan farkla? Az. İstifa.

# macSonrasi; ko kazandik; @asker; +
Hocam emret! Bugün kazandık, yarın da kazanırız, sen emret yeter.
Hocamız deha. Bugün anlamayan yarın anlar, yarın anlamayan bir daha anlamaz.
{h:in} bugünkü montu bile taktikti. Rakip hocanın aklı monttaydı.
Galibiyetin yüzde yüzü hocanındır. Kalanı da hocanın.
Hoca suyu sağ eliyle içti, biz sağdan gol bulduk. Tesadüf değil.
# macSonrasi; ko berabere; @asker; +
Hocam beraberliği istedi, beraberliği aldı. Plan budur.
Rakibi bir puana mahkûm eden hocama selam dururum.
# macSonrasi; ko kaybettik; @asker; +
Kaybetmedik. Hocam rakibe umut verdi, umudu haftaya geri alacak.
Hocam bilerek kaybetti, ligin heyecanı artsın diye. Büyük düşünüyor.
{h} yenilmez. Yenilmiş gibi yapar. Bekleyin, görün.
Bu mağlubiyet dört hafta sonraki planın birinci adımı. Kâğıdı gördüm. Görmedim ama biliyorum.
Suç rakibin. Bizden iyi oynadılar, ayıp.
{sk} mi? Hocam o skoru öğretmek için bıraktı.
# gun; @asker; +
Hocam bugün öksürdü, dört-üç-üçe geçiyoruz demek bu, ben anladım.
Hocanın bir dakikalık sessizliği, bizim bir yıllık yorumumuza bedel.
Hocama laf eden önce adını soyadını, sonra tansiyonunu yazsın.
Hocamın not defterini yere düşürmüşler. Toprak bereketlenmiş, çim uzamış.
{diz} hocamın değil dünyanın dizilişi olacak, biraz sabır.
Duvarımda üç fotoğraf var: hoca, hoca gülerken, hoca düşünürken.
Hocam ışığı açık unuttu diyorlar. Unutmadı. Karanlığa gözdağı verdi.
Bugün hocam için hiçbir sebep yokken alkış tuttum, durağa yanaşan şoför üstüne alındı.
Hocam yanlış yaptıysa yanlışın bir bildiği vardır.
Kim ne derse desin, hocam saatine bakınca saat düzeliyor.
Hocama bir isim takmışlar, beğenmedim. Benim taktığım isim: Hocam.
# gun; ko guvenDusuk; @asker; +
Hocayı gönderecekler diye kapıda nöbetteyim, termos var, sandalye var, sevgi var.

# macSonrasi; ko kazandik; @nuri
Evlatlarım, kazandık. Ben 65'te kurulduğunu gördüm bu takımın, yine de her galibiyette çocuk oluyorum.
Bugün takım bizim zamanımızdaki gibi oynadı. Sahalar topraktı o zaman, top da ıslanınca taş gibi olurdu.
Torunum skoru gösterdi, gözlüğümü taktım, bir daha baktım. Güzelmiş. Aferin çocuklara.
Galibiyet çayımı içtim evlatlar. Hanım sağ olsun, yanına iki de kurabiye koymuş.
# macSonrasi; ko berabere; @nuri
Bir puan da puandır evladım. Biz bir puan için kamyon kasasında gittik deplasmana.
# macSonrasi; ko kaybettik; @nuri
Üzülmeyin evlatlarım. Ben bu takımın neler atlattığını bilirim, bu da geçer.
Yenilmek ayıp değil, kalkmamak ayıp. Bu lafı bana 1974'te bir malzemeci söylemişti.
Bugün baston elimde titredi evlatlar. Yaşlılıktan diyorlar. Yaşlılıktan değil.
Hocaya bağırmayın evladım, kulağı bana benziyorsa zaten duymuyordur.
# gun; @nuri
Evladım bu telefonu torunum kurdu, yazım yanlışı varsa ona yazın.
Eskiden maça takım elbiseyle gidilirdi. Atkı yoktu, kravat vardı, heyecan aynıydı.
Bizim zamanımızda forma pamukluydu evlat, yağmurda iki kilo olurdu, yine koşarlardı.
Dün eski stadyumun yerinden geçtim. Durdum, biraz bekledim, kapı açılacak sandım.
Tribünde yanıma genç bir kız oturdu, bestenin sözlerini bana öğretti. Dünya güzel evlatlar.
Evlatlarım büyük harf nereden kapanıyor, bilen söylesin, YANLIŞLIKLA BASTIM.
Kahvede dört ihtiyar takım kurduk, yaş toplamı üç yüz on iki. Yedek arıyoruz.
Bir maçı da radyodan dinleyin evlatlar. Gözünüzü kapatın. Saha daha yeşil oluyor.
Bana "dede offside ne demek" diye sordular, iki saat anlattım, çocuk uyudu, üstünü örttüm.
Torunum "beğeni gelmiş dede" dedi. Kime gelmiş, kapıya bakan oldu mu?
Bu şehir deprem gördü, sel gördü, ayrılık gördü. Cumartesi oldu mu yine maça gitti evladım.
# gun; ko lider; @nuri
Birinciymişiz evlatlar. Söyleyin hanım bana bir kahve yapsın, şekerli olsun bugünlük.

# gun; @kedi
miyav. (çeviri: antrenman geç başladı, mamam da)
bugün kalenin içinde uyudum. gol olmadı. ben kapattım
yeni krampon kutusu geldi. krampon sizin, kutu benim
hoca odasında sandalyesine oturdum. beş dakika. takım daha iyi oldu
malzemeci abi beni toplarla karıştırdı, file içinde on dakika kaldım, rahattı
saha çizgisi çekiyorlardı, üstünden geçtim, dört pati izi bıraktım. sanat
bugün ısınmaya ben de katıldım, esneme hareketinde birinciyim
{o} başımı okşadı. artık favori oyuncum. ton balığı veren olursa değişebilir
korner bayrağıyla kavga ettim. berabere
tahtadaki mıknatıslardan birini patimle ittim, sol bek artık forvet. kimse fark etmedi
bir martı sahaya indi, kovaladım, ofsayt dediler
gece tesiste kimse yok. saha benim. on tur koştum, sonra bir kelebek vardı
çim ıslak. rapor bu. miyav
basın toplantısı masasından geçtim, en çok fotoğrafı ben çektirdim
su molasında kimse bana sormadı, süt içerim, not alın
kulübede en sıcak yer {o:in} montu. bilginize
# macSonrasi; ko kazandik; @kedi
bugün hepsi gülüyor. mama iki kaşık geldi. hep kazansınlar
galibiyet gürültülü bir şeymiş, dolabın üstüne çıktım, yine de tamam
# macSonrasi; ko kaybettik; @kedi
bugün kimse beni okşamadı. kaybettiler galiba. gidip birinin dizine oturdum, iyi geldi
soyunma odası sessiz. mırıldadım. birisi güldü. görev tamam

# gun; @taktik
{diz} diziliminde kanatlar içe kat ediyor, bekler bindirme yapıyor, ben de evde salonu ona göre düzenledim.
Bu hafta tahtaya 214 ok çizdim. Oklardan biri mutfağa kadar gitti.
Takımın boyu maçta 38 metre. Mezurayla ölçmedim, televizyona cetvel tuttum.
Yarım alan, sahte dokuz, ters bek. Kahvede anlattım, iki çay bir tost kazandım.
{diz} kâğıt üstünde çok güzel. Kâğıdı yağlı köfte ekmeğe sarmışlar, orada biraz bozulmuş.
Savunmadan oyun kurarken üç pas seçeneği olmalı. Bizde dört var, dördüncüsü dua.
Rakibi ön alanda karşılayalım. Kapıda karşılayalım. Çayla karşılayalım. Ama karşılayalım.
Topa sahip olmak yetmez, topun da seni istemesi lazım.
Hocaya 46 sayfalık analiz yolladım. "Teşekkürler" yazdı. Demek ki 47. sayfayı istiyor.
Ezber bozacak önerim: iki sağ bek. Neden olmasın? Olmaz. Ama neden olmasın?
Duran topta alan mı adam mı? Ben evde ikisini de denedim, vazo kırıldı.
Bek ileri çıkınca arkası boşalır. Bunu apartman yöneticisine de anlattım, güvenlik arttı.
# macSonrasi; ko kazandik; @taktik
{sk}. Kırılma anı: rakibin ikinci bölgeye yerleşememesi. Yani biz koştuk, onlar baktı.
Maçın hikâyesi basit: merkez kalabalık, kanat hızlı, ben televizyona çok yakın.
# macSonrasi; ko kaybettik; @taktik
İki hat arasında o kadar boşluk vardı ki oraya otopark yapılır, geliriyle bek alınır.
{sk}. Pres şiddeti düşük, geçişler yavaş, çayım soğuk. Üçü birbiriyle bağlantılı.
Rakip bizi sağa yatırdı, soldan geçti. Ben de koltukta sağa yatmışım, o yüzden göremedim.
# macSonrasi; ko berabere; @taktik
Denge maçıydı. Tahterevalli gibi, kimse inmedi, kimse çıkmadı, herkesin midesi bulandı.

# gun; @sayi
Bilgi: Takımımız ayın 5'i, 14'ü ve 23'ünde maç kaybetmediğinde kaybetmemiştir.
Bu sezon korner bayrağına değen kuş sayısı: 6. Beşi serçe.
İstatistik: {o} çoraplarını yukarı çektiği maçlarda çorapları yukarıdadır.
Tribünde kişi başına düşen çekirdek: 312 adet. Yere düşen: 311.
Son 10 maçın 10'unda top yuvarlaktı. Seri devam ediyor.
Hocanın saatine bakma sayısı maç başına 27. Saatin hocaya bakma sayısı: 0.
Yağmurlu maçlarda ıslanma oranımız yüzde 100. Ligin zirvesindeyiz.
Takım otobüsünde cam kenarına oturan oyuncuların yüzde 100'ü camı görmüştür.
{o} maçlarda ortalama 11 kişilik takımda oynuyor. Bu sayı kariyerinin zirvesi.
Isınmada atılan gol sayımız maçta atılandan 9 kat fazla. Isınmayı 90 dakikaya çıkaralım.
Malzemeci bu sezon 1.460 çift çorap yıkadı. 14 tek kayıp. Soruşturma sürüyor.
{puan} puandayız. Bu sayı, puanımızın tam olarak kendisine eşittir.
Kaleci degajlarının yüzde 71'i yukarı, yüzde 29'u daha yukarı gitti.
Dört yapraklı yoncanın bizim sahada çıkma ihtimali 10 binde 1. Bek oyuncusunun çıkma ihtimali biraz daha yüksek.
# macSonrasi; ko kazandik; @sayi
Takımımız kazandığı maçların tamamında rakibinden fazla gol attı. İnanılmaz veri.
{sk} skorundaki rakamları topladım, sonuç bir sayı çıktı. Şaşırtıcı.
# macSonrasi; ko kaybettik; @sayi
Bu sezon kaybettiğimiz maçlarda gol yeme oranımız yüzde 100. Üstüne düşünülmeli.
Maç sonrası Sakarya'da iç çekme sayısı 184 bin. Rüzgâr kuzeybatıdan esti.
# macSonrasi; ko berabere; @sayi
İki takımın gol sayıları arasındaki fark: 0. Bu yılın en düşük farkı. Rekor egale.

# gun; @duyum
KULİS: Büyük bir transfer geliyor. Kaynağım berberin kalfası, adam saçını kestirmiş.
ÖZEL: Yönetim gizlice toplandı. Pide söylediler. Yedi kıymalı, iki kuşbaşılı. Demek dokuz kişiler.
İDDİA: {o} yeni bir yatak almış. Demek ki kalıcı. Sevinebilirsiniz.
FLAŞ: Takım otobüsü sanayide görüldü. Ya bakım ya transfer. İkisi de olabilir.
SON DAKİKA: Son dakika bir şey yok ama heyecan olsun diye yazdım.
Kayınçomun komşusu tesise su götürüyor. Üç damacana fazla istemişler. Üç yeni oyuncu.
ÖZEL HABER: {o} dün akşam ıslama köfte yedi. İki porsiyon. Form yükseliyor.
Bir yıldız ismin menajeri Sapanca'da balık yerken görüldü. Balık da olayı doğruladı.
Dün "kesin geliyor" dediğim oyuncu gelmedi. Kaynağımı değiştirdim, artık öteki berber.
BOMBA: İsmini veremem, mevkisini veremem, ülkesini veremem. Ama geliyor. Ya da gelmiyor.
Duyumuma göre hoca yeni bir kalem almış. Renk: kırmızı. Kadroda çizikler olacak.
Teyit ettim: Haberin aslı yok. Ama asılsız hâli de güzeldi, bırakıyorum.
Transfer kulisi: iki sağ bek, bir forvet, yarım ekmek. Yarım ekmek bana ait.
# transferGeldi; @duyum
{o} haberini ilk ben yazmıştım. Tamam, "biri gelecek" demiştim. O da biri.
Kaynaklarım {o} transferini doğruladı. Resmî açıklamadan üç saat sonra.
# transferGitti; @duyum
{o} gidiyor demiştim, inanmadınız. Demedim ama kalbimden geçmişti.
# teklif; @duyum
{t}, {o} için ciddi. Kaynağım orada güvenlik. AVM'de güvenlik ama yine de.

# gun; @kofte
Tezgâh açık. Lider de gelse sonuncu da gelse köfte aynı köfte.
Islamanın sırrını soranlar var. Söylerim: et suyu, sabır, bir de iyi haber.
Bugün bir müşteri "takıma güveniyorum" dedi, hesabı veresiye yazdırdı. Güven karşılıklı.
Hoca gelsin, tabağını ben hazırlayacağım. Konuşmayız. Köfte konuşur.
Ekmeği iyi ıslayacaksın ama dağıtmayacaksın. Orta saha da öyle olmalı bence.
Dün rakip takım taraftarı geldi, yedi, "bir daha maç ne zaman" dedi. Kazandık onu.
Mangal başında maç dinliyorum. Gol olunca köfteyi erken çeviriyorum, affedin.
Transfer yapacaksanız önce bana getirin. İki porsiyon yiyemeyen bu ligi kaldıramaz.
Biber acı mı diyorlar. Geçen haftaki maçtan acı değil.
Bir tabak köfte, bir bardak şıra, bir de galibiyet. Üçü birden olunca hesap almıyorum.
# macSonrasi; ko kazandik; @kofte
Kazandık! Bugün piyaz benden. Köfteyi yine ödüyorsunuz.
Galibiyet akşamı ocağı söndüremiyorum, sıra köşeyi döndü.
# macSonrasi; ko kaybettik; @kofte
Kaybettiğimiz akşam herkes yarım porsiyon söylüyor. Ben tam koyuyorum, bir şey demiyorum.
Bugün kimse konuşmadan yedi. Çıkarken biri "haftaya" dedi. "Haftaya" dedim.

# gun; @otobus
ben takım otobüsüyüm. Lastiklerim iyi, moralim takıma bağlı.
arka koltukta kim yine çekirdek yedi, koltuk aralarımı hissediyorum
bugün garajdayım. duvarla konuşuyorum. o da maça gitmek istiyor
şoför abi silecekleri çalıştırdı, "daha yağmur yok" dedim, "hazırlık" dedi
navigasyon bana "geri dön" deyince bozuluyorum, bizde geri dönmek yok
yan yolda bir kamyon kornayla üçlü çekti. arkadaş olduk
muayeneden geçtim. egzozum temiz, sicilim temiz, camlarım parmak izi
içimde en çok ses çıkaran koltuk 14 numara. gıcırdıyor. besteden önce o başlıyor
{rakip} yolu kaç kilometre biliyorum ama söylemem, moral bozulmasın
# macSonrasi; ko kazandik deplasman; @otobus
dönüş yolunda yakıt az yakıyorum. galibiyet hafif bir yük
içimde şarkı söylüyorlar, motorla ritim tuttum, şoför abi de vites değiştirdi üstüne
# macSonrasi; ko kaybettik deplasman; @otobus
dönüşte herkes camdan bakıyor. ben de yola bakıyorum. kimse kimseye bir şey demiyor
{son} dönüşü. ağır geliyorlar bugün, valizler aynı oysa

# gun; @gol
Ben Sapanca Gölü'yüm. Bana bakarak hocayı eleştiren 40 kişi saydım bugün. Hepsini dinledim.
Adım göl ama forvetlerimizle akrabalığım yok, onlar kendi gollerini kendileri atsın.
Bugün dalgam var, sebebi rüzgâr değil. Son maçın özetini izlettiler bana.
Kıyımda bir çift evlilik teklifi yaptı. Kız "önce maçı konuşalım" dedi. Doğru şehirdeyim.
Suyum soğuk, balığım bol, puan durumuna uzaktan bakıyorum.
Bir balık bana play-off'u sordu. Kedi balığıydı, anlatamadım.
Sis çöktü. İçinde takımın orta sahasını arayan biri vardı, bulup yolladım.
Akşam üstü yeşilim, gece siyahım. Ben doğuştan taraftarım arkadaşlar.
# macSonrasi; ko kazandik; @gol
Kazanmışsınız, sesiniz buraya kadar geldi, ördekler dans etti.
# macSonrasi; ko kaybettik; @gol
Bu akşam kıyım kalabalık ve sessiz. Oturun, acelesi yok, ben buradayım.

# gun; @cay
Tribünde bu hafta 1.200 bardak çay sattım. Sinirden 900'ü yarım kaldı.
Çayın demini oyuna göre ayarlıyorum. Savunma oynarsak açık, hücumda tavşan kanı.
Gol olunca elimdeki tepsiye bir şey olmaz. Yirmi yıllık tecrübe. Kalbime oluyor.
Sıra uzun, çay sıcak, sabır lazım. Hoca için de geçerli.
Şekersiz isteyene soruyorum: maç mı kötü, doktor mu dedi?
Geçen hafta bir abi bana bardağı geri verirken "iyi ki varsın" dedi, bütün maç gülümsedim.
Tribün basamaklarını benden iyi bilen yoktur. 186 basamak, 3'ü gıcırdar.
Elli dördüncü dakikada çay satmam. O dakika satılmaz, yaşanır.
# macSonrasi; ko kazandik evde; @cay
Bugün bütün bardaklar boş döndü. İşte galibiyetin istatistiği budur.
# macSonrasi; ko kaybettik evde; @cay
Son düdükte tepside on iki çay kaldı. Kimse istemedi. Ben de içmedim.

# gun; @anne
Çocuklar antrenmana çıkarken atkı takıyor mu? {o:e} söyleyin, boynu açık görünüyordu.
Hoca bey, çocukları terli terli suya koymayın. Televizyondan gördüm.
Ben ofsaytı bilmem ama {o} yemeğini yiyor mu onu bilmek isterim.
Tesise mercimek çorbası göndereceğim, tencereyi geri istiyorum yalnız, takımın değil takımım o.
Bu hakemin annesi yok mu, bir tembih etseydi keşke.
Forma çok ince geldi bana. İçine bir atlet giysin çocuklar.
Oğlum "anne burada yazma" dedi. Yazarım. Ben de taraftarım.
{o} ekranda yorgun göründü. Kabak tatlısı yapıyorum, adresini veren olsun.
Maçta düşen çocuk kalktı mı, sonrasını göstermediler, akşama kadar aklımda kaldı.
Hoca bey güzel konuşuyor ama gömleğinin yakası ütüsüz. Eşi yoksa getirsin ben ütülerim.
# macSonrasi; ko kazandik; @anne
Kazanmışlar, maşallah. Şimdi duş alsınlar, saçlarını kurutmadan dışarı çıkmasınlar.
# macSonrasi; ko kaybettik; @anne
Yenilmişler. Olsun. Aç aç koştu çocuklar. Eve gelince sıcak bir şey yesinler, konuşmayın üstlerine.
Benim oğlan odasına kapandı, kapısına börek bıraktım. Hoca beye de bırakmak isterdim.

# gun; @totem
Bu hafta herkes sol çorabını önce giyecek. Tartışmaya kapalıdır.
DUYURU: Geçen hafta mavi giyen biri olmuş. Kendini biliyor. Bir daha olmasın.
Maç saatinde buzdolabı açılmayacak. İki sezon önce açıldı, gol yedik, belgeli.
Kural 11: Maç sırasında "rahat kazanırız" diyen kişi balkona alınır.
Kural 27: Gol anında elinde ne varsa sezon sonuna kadar onu tutacaksın. Ben mandalina tutuyordum.
Totem bütçesi açıklandı: iki mum, bir nazar boncuğu, amcamın eski terliği.
Koltuk değiştiren arkadaşı tespit ettik. Uyarı aldı. Koltuk da üzgün.
Kural 3: Galip gelinen gün giyilen don yıkanmaz. Maddenin kaldırılması teklifi eşler tarafından verildi.
Sayım yaptım, bu hafta nazar boncuğu stokumuz iyi, forvet stokumuz da artsa.
Siyah kedi gördüm. Yeşil atkı taktım ona. Uğur nötrlendi.
# macSonrasi; ko kazandik; @totem
Kazandık çünkü 34 kişi sözüme uyup sağ ayakla uyandı. Teşekkürler, liste bende.
# macSonrasi; ko kaybettik; @totem
Kaybettik. Biriniz "bu maç bizim" demiş. Kamera kayıtlarını izliyorum.
Totem Dairesi olarak sorumluluğu kabul etmiyoruz. Terlik ters dönmüş, dış etken.

# macSonrasi; ko kazandik; @haber
MAÇ SONUCU: Sakaryaspor {sk} {son}. Galibiyet bizim.
{sk}! Sakaryaspor {son:i} mağlup etti. Şehirde korna sesi var.
Maç bitti, üç puan geldi: Sakaryaspor {sk} {son}. Maçtan görüşlerinizi aşağıya yazın.
Hocadan maç sonu tek cümle: "Çocuklar hak etti." Skor {sk}.
# macSonrasi; ko berabere; @haber
MAÇ SONUCU: Sakaryaspor {sk} {son}. Puanlar paylaşıldı.
Son düdük: {sk}. Sakaryaspor {son} karşısında bir puanda kaldı.
# macSonrasi; ko kaybettik; @haber
MAÇ SONUCU: Sakaryaspor {sk} {son}. Bu kez olmadı.
Sakaryaspor {son:e} {sk} kaybetti. Hoca basın toplantısına üç dakika geç geldi.
Yenilgi sonrası soyunma odasının kapısı kırk dakika açılmadı. Skor {sk}.
# gun; @haber
ANKET: Bu takımın en büyük eksiği ne? A) Forvet B) Bek C) Sabır D) Hepsi. Yorumlara yazın.
GÜNÜN KARESİ: Antrenmanda top kale direğine sıkıştı, on bir kişi çıkarmaya çalıştı, kedi izledi.
Puan durumunda {sira}. sıradayız, {puan} puanımız var. Sıradaki rakip {rakip}.
Haftanın en çok konuşulan hesabı yine bir oyuncunun vekili oldu. Kendisi "az bile" dedi.
KISA KISA: Takım sabah çalıştı. Akşam dinlendi. Çim biçildi. Hepsi bu.
# transferGeldi; @haber
RESMÎ: {o} Sakaryaspor'da. İmza atıldı, atkı takıldı, fotoğraf çekildi.
# transferGitti; @haber
RESMÎ: {o}, {t} yolunu tuttu. Bonservis {x}.

# gun; @evhoca
Bilgisayarda bu takımla beş kere şampiyon oldum. Hocam istersen kaydı yollarım.
Oyunda {o:i} forvete aldım, 41 gol attı. Hocam bir dene, bilgisayar yalan söylemez.
Gece dörde kadar taktik kurdum, sabah işe geç kaldım. Patrona "maç yoğunluğu" dedim.
Oyunda yönetim beni kovdu. Oyundayken bile. Hocayı biraz daha iyi anlıyorum artık.
Hocam ben oyunda kaybedince kaydı geri yüklüyorum. Sen de bir ara bak, belki sende de vardır.
Üç defans, yedi forvet denedim. 9-8 bitti. Kalp için tavsiye etmem, göz için ederim.
Eşim "gerçek hayatta da takım kur" dedi, bulaşık takımı aldım, 24 parça.
Oyunda basın toplantısı yapıyorum. Evde. Sesli. Kayınvalidem soru soruyor.
# macSonrasi; ko kaybettik; @evhoca
Bu maçı oyunda dokuz kere oynadım, dokuzunda da kazandım. Hocam kumandayı bana ver.
# macSonrasi; ko kazandik; @evhoca
Dün gece aynı skoru oyunda yaptım. Hoca benim ekranımı izliyor olabilir, perdeyi kapattım.

# gun; @hava
Ben Adapazarı'nın havasıyım. Bugün yağacağım. Belki de yağmam. Şemsiye al, almazsan yağarım.
Bugün sabah sis, öğlen güneş, akşam yağmur koydum. Kombinenize üç mevsim dahil.
Antrenman saatine denk getirdim yağmuru. Çim istedi. Hoca istemedi. Çim kazandı.
Nem oranı yüzde 90. Saçı kabaran taraftarlardan özür dilerim, elimde değil.
Bugün rüzgârı güneyden verdim, {o:in} saçı kuzeye gitti.
Yağmur yağdırınca bana kızıyorsunuz, yağmayınca "bu ne biçim hava" diyorsunuz. Hocayı şimdi anladım.
# gun; ko kisAyi; @hava
Kar istediniz, düşünüyorum. Cumartesi maç varsa kesin yağarım, huyum böyle.
# macSonrasi; ko kaybettik; @hava
Bu akşam biraz çiseledim. Yüzünüzdekini kimse fark etmesin diye.
# macSonrasi; ko kazandik; @hava
Bu gece bulutları çektim. Kornalar rahat duyulsun.

# gun; @kaleci
Mahallenin kalecisiyim. Yirmi yıldır kaledeyim çünkü topu olan ben değildim.
Kaleci olmak zordur. On kişi hata yapar, on birinci sen olursun. Kalecilere sarılın.
{o} maçta top kurtarınca evde ben de uçuyorum. Yatak var, tedbirliyim.
Eldivenlerim dokuz yıllık. Kokusu yüzünden forvetler yaklaşamıyor. Taktik.
Bizim mahallede direk iki taştı. Üstten mi yandan mı diye kavga ederdik, VAR annelerdi.
Degaj attım, karşı balkona gitti. Teyze "kaçıncı oldu bu" dedi. Kırk bir teyze.
Geçen gün penaltı kurtardım. Çocuk altı yaşındaydı ama köşeyi doğru tahmin ettim.
# macSonrasi; ko kaleKapali; @kaleci
Gol yemedik. Bir kaleci olarak söylüyorum: bu cümle pastadan tatlı.

# gun; @lise
yazılı var ama maç da var. dua edin, ikisine de
Tarih hocası "1965'te ne oldu" dedi, takım kuruldu dedim, beş verdi, o da bizden
sıra arkadaşım {diz} çizmiş sıranın üstüne, müdür sildirdi, sonra "bek yanlış" dedi
kantinde tost sırasında üçlü çektik, kantinci abi bedava ayran verdi
matematik: 3 puan + 3 puan = mutluluk. hoca bunu kabul etmedi
Beden dersinde {o} gibi vurdum, cam gitti. Aile çağrıldı. Babam gol mü diye sordu.
servis şoförü bestenin sözlerini yanlış biliyor, kimse düzeltemiyor, direksiyon onda
Ödev: "Ailemizin gelir gideri." yazdım: gelir maaş, gider kombine
karne geldi, takım da ben de bütünlemeye kaldık

# gun; @ters
Bu hafta kesin kaybederiz. (kazanmamız için yazıyorum, bozmayın)
{rakip} bizi rahat yener diyorum. Diyorum ki tutmasın.
Tahmin karnem: 61 tahmin, 0 doğru. Bu hafta "berabere" diyorum, hazırlanın.
{o} bu sezon bir daha gol atamaz. Yazdım. Rica ederim {o}, sıra sende.
Takım küme düşer diye yazdım geçen sene, düşmedi. Bana teşekkür eden olmadı.
Bana para teklif ettiler, "şampiyon oluruz deme" diye. Demiyorum zaten.
Bugün yağmur yağmaz dedim. Islanan arkadaşlar, geçmiş olsun.
# macSonrasi; ko kazandik; @ters
Kesin kaybederiz demiştim. Görevimi yaptım, teşekkürler.
Yine yanıldım, yine kazandık. Bu şehir bana heykel borçlu.
# macSonrasi; ko kaybettik; @ters
Bu sefer içimden "kazanırız" dedim. Dışımdan söylemedim. Yine de duymuş. Affedin.

# macSonrasi; ko kazandik; @rakip
{son} taraftarıyım. Tebrikler. Köfteniz de güzelmiş, ona daha çok üzüldüm.
Bizi yendiniz ama tribününüzü kaydettim, zil sesi yaptım. {son} şehrinden selamlar.
Hakem olmasa... yok yok hakem iyiydi. Siz iyiydiniz. Bunu yazmak ağır geldi.
Biz {son} tarafında bu maçı konuşmuyoruz artık, siz de konuşmayın lütfen.
# macSonrasi; ko kaybettik; @rakip
{son} taraftarıyım. Üç puan için teşekkürler, kapıyı biz kapatırız çıkarken.
Güzel tribün, güzel şehir, güzel üç puan. Seneye yine gelelim mi?
Rövanşta görüşürüz diyecektim, siz zaten bunu yazıyorsunuzdur. {son} buradaydı.
# macSonrasi; ko berabere; @rakip
Bizde de herkes sinirli. Demek ki adil bir maçmış. {son} tarafından selam.
# macOncesi; @rakip
{rakip} taraftarıyım. Bu hafta geliyoruz ya da siz geliyorsunuz, fikstüre bakamadım, heyecanlıyım.
Bizim grupta sizin üçlüyü izliyorlar, "bu ne ses" diyorlar. {rakip} biraz gergin.
{rakip} olarak iddialıyız. Bunu her hafta diyoruz. Yine de iddialıyız.

# cv
aynen kardeşim
bunu çerçevelet
hahahaha koptum
abi yazarken mi içtin çayı içerken mi yazdın
bunu ben yazdım da silmişim sanki
altına imzamı atarım, tükenmez kalemle
Kaynak: güven bana
bir çay koy, bunu oturup konuşalım
sen bu işi biliyorsun reis
Yanlış ama güzel anlatmışsın.
katılmıyorum ama okurken eğlendim
bu yorumu anneme okudum, "aç mı bu çocuk" dedi
numaranı ver, haftaya beraber izleyelim
ekran görüntüsünü aldım, sezon sonu görüşürüz
kim ağlıyor? ben değil, soğan
ben bunu okurken dolmuşta güldüm, herkes bana baktı
kahvede sesli okudum, üç kişi alkışladı biri uyuyordu
sakin ol şampiyon
Hocam sen de haklısın.
şunu bir de besteye çevir, söyleriz
tek cümlede hayatımı anlatmışsın
bu ne ya :)
Abi telefonu bırak, yemek soğudu. (eşin)
gece gece düşündürdün beni
senin mahalle nere, bizim mahalle de öyle
altına bir şey yazmak istedim, bulamadım, selam olsun
doğru diyorsun da kime diyorsun
bunu tişörte bastırıyorum, haberin olsun
Bir daha oku, bir daha gül, sonra uyu.
bu hesabı takibe değil tedaviye almak lazım, beni de yanına yazın
sen susunca da haklı oluyorsun biliyor musun
yıl olmuş hâlâ aynı şeyi yazıyoruz, ne güzel
kaç senedir tribündeyim böyle laf duymadım
beğendim ama kimseye söyleme
Aynı şeyi babam da derdi, o da tribünde öğrenmiş.
bunu dünürlere de göndereceğim
yarısını anladım, tamamına katılıyorum
bu saatte bu enerji, helal olsun
Ben de öyle düşünüyordum, sonra köfte geldi unuttum.
gözlüğümü taktım bir daha okudum, daha da güzelmiş
# cv; +
hah, nihayet biri söyledi
helal olsun, böyle taraftar lazım
bu kafaya selam olsun
güzel gören güzel yazar
böyle yazınca içim ısındı, soba niyetine okudum
evet be, biraz da güzel konuşalım
Bunu okuyan üç kişi gülümsedi, ben saydım.
Ekran görüntüsü alıyorum, kötü günde açarım.
katılıyorum, hatta seni de seviyorum
işte bu yazıya beğeni değil sarılma tuşu lazım
Senin gibiler olunca kombine paraya değiyor.
iyi hoş da yarın yine kızarsın sen, tanıyorum
bir de bana sor, dün başka şey yazıyordun :)
abi hocanın akrabası mısın?
# cv; -
ağzına sağlık, az bile demişsin
hoca bunu okuyorsa bana da bir selam
yazdın yazdın içimi okudun
biz de aynı şeyi üç haftadır söylüyoruz
bir sen eksiktin hocaya kızmayan, hoş geldin
sen git bir idman yaptır da görelim
Eleştir ama atkıyı çıkarma.
Hocayı değil önce kendi halı saha karneni konuşalım, geçen salı üç gol yedin.
abartma, daha haftalar var
aynı şeyi geçen hafta da yazdın, kazandık, hoca unutmadı
Sinirle yazılmış, sevgiyle okunmuştur.
su iç, derin nefes al, tekrar yaz
hoca görse not alır, sonra notu kaybeder
Haklı olabilirsin ama harfleri küçült, kulağım çınladı.
bence de. ama hocaya söyleme benden duyduğunu
kolay mı sanıyorsun, ben apartmanda dört kişiyi yönetemiyorum
çok yüklendin, adamın da akşamı var
hocanın yerinde olsan iki gün dayanamazsın, ben bir gün
İmza kampanyası varsa haber ver, imzam güzel.
buna itirazım var, dinleyen yok, olsun
# cv; @asker; -
Hocama laf söyleyeni not ettim. Defter kalın, kalem yeni.
Hocam bunu okumadı ama hissetti. Ayıp.
Sen hocamın düdüğü bile olamazsın, o düdük çok kıymetli.
Hocama karşı yazılan bu cümlede iki yazım hatası buldum. Futbol bilgin de öyle.
# cv; @istifa; +
Güzel yazmışsın, sonuna istifa eklemeyi unutmuşsun.
Bu kadar övgüye tek kelimeyle cevap veriyorum: istifa.
# cv; @nuri
Evladım güzel yazmışsın, kalemine sağlık. Üstüne bir şey al, hava serin.
Bizim zamanımızda bunu mektupla yazardık, üç haftada giderdi evladım.
# cv; @kedi
miyav (beğendim)
bunu okurken klavyenin üstüne yattımmmmmmmm
# cv; @anne
Yavrum sen yemek yedin mi, sinirin ondan.
Ne güzel yazmışsın, annen görse gurur duyar.
# cv; @sayi
Bu yorumun haklılık oranı: yüzde 54. Tesadüf mü?
# cv; @kofte
Gel bir porsiyon ye, bu cümleyi bir de tok karnına kur.
# cv; @cay
Bu yoruma bir çay gider. Açık mı koyu mu?
# cv; @duyum
Bu yazdığını kaynağım da doğruladı. Kaynağım sensin.
# cv; @totem
Bunu yazarken elinde ne vardı? Sezon sonuna kadar bırakma.
# cv; @taktik
İçerik doğru, yerleşim hatalı. Cümle üç stoperle kurulmuş.
# cv; @ters
Sana katılıyorum. Eyvah, kusura bakma, artık tutmaz.

# cv
yazının sonunda alkışladım, evde tek başımayım
sen yaz ben okuyayım, sabaha kadar
Bunu tribünde bağırsan daha iyi duyulurdu.
kaç yıllık birikim bu, bir seferde dökülmüş
dur bir çay alayım geliyorum, silme sakın
cümleyi okudum, montumu giydim, sana geliyorum
bizim evde de aynısı oldu, tarih bile aynı
Bu lafı alıyorum, hafta içi iş yerinde kullanırım.
hesabını kilitleme, seni okuyunca trafiği unutuyorum
Doğruluk payı var. Payın kaçta kaç olduğunu söylemem.
abi klavyen yanmış, su dök
annem bile güldü, annem zor güler
aynı mahalledeyiz galiba, pencereden el sallıyorum
buna cevap yazmak için üye oldum
bir kere de yanıl be kardeşim
işte beklediğim yorum, çekirdeği açabilirim
Yazım yanlışın var ama kalbin doğru.
sen bir gün kitap yaz, ben kapağını tutarım
okudum, durdum, bir daha okudum, işe geç kaldım
Tribündeki yanımdaki abi de aynen böyle konuşuyor. Abi sen misin?
gülmekten çayı burnumdan içtim
katılıyorum ama bir şartla: çekirdekler senden
bunu komşuma da okudum, o başka takımlı, o bile hak verdi
üç kişiye gönderdim, ikisi engelledi biri aradı
ne diyeyim, ağzımdan aldın
sabah sabah felsefe yapmışsın, kahvaltı yaptın mı
şu cümleyi arabanın arkasına yazdırsan araba değerlenir
yok artık, bu kadar da olmaz, ama olmuş
Ben bunu geçen sene düşünmüştüm, yazmaya üşendim.
altına yazmasam uyuyamazdım
Hanım arkamdan okudu, "bu sen misin" dedi. Keşke ben olsam.
seni Çark Caddesi'nde görürsem çay benden
bu da böyle bir insan işte, seviyoruz
sıraya girdim, ben de aynısını yazacaktım
kime göre neye göre, ama güzel
senin yüzünden otobüsü kaçırdım
çok uzun okumadım, beğendim ama
Gol gibi yazı. Doksana.
ofsayt bu yorum
bu yazıya VAR'dan bakıldı, geçerli
kısa pas oynamışsın, gol olmuş
dolmuşta sesli okudum, şoför durup "bir daha" dedi
Bunu yazan parmaklar dert görmesin.
eyvallah hocam, sen hoca değilsin ama öyle diyeceğim
tamam da köfteyi nereden alıyorsun onu söyle
abi yarın sınavım var bana bunu niye gösteriyorsun
fotoğraf atsana, inanmadım
her gün gelip bu hesabı okuyorum, faturasını yolla
ben güldüm, kedim güldü, komşu şikâyet etti
sesli güldüm toplantıdayım
ağzına sağlık, gel çay içelim
yazıyı okuyunca kombinemi çıkarıp baktım, duygulandım
Haklısın demek istemiyorum ama haklısın.
bir insan bu kadar mı bizden olur
yanındaki koltuk boşsa haftaya geliyorum
bu yorumla uyudum, bu yorumla uyandım
kardeşim sen iyi misin? ben değilim, beraber iyi olalım
Not aldım. Defter nerede bilmiyorum ama not aldım.
takip ettim, sakın değişme
dedem okusa sana hayır dua ederdi
ben bu akşam bu cümleyle idare ederim
# cv; +
hoca bunu görse çerçeveletir, ben olsam asarım
arada böyle yazmak lazım, içimiz karardı
Pozitif tribün diye bir blok açalım, ilk koltuk senin.
sana katılan bir kişi buldum, benim
umarım haftaya da böyle yazarsın, ekranı kaydettim
bu iyimserliğin reçetesi var mı, eczaneye gidiyorum
güzel söz bedava, yine de az kişi veriyor, sağ ol
sen bizim mahallenin güneşisin
hoca bir çay ısmarlasın sana, hak ettin
Bence de adam elinden geleni yapıyor, eli de küçük değil.
yarın kaybedelim de görelim bu yazıyı :)
gözüm doldu, toz var burada
# cv; -
hocam bunu yazıcıdan çıkar, dolabına as
sen yazdıkça rahatladım, bana seans parası borçlu değilsin
çok doğru, ama hoca bizi dinlese yine de böyle olurdu
yavaş abi, klavyenin suçu ne
bu cümleyi soyunma odasının kapısına asalım
kızgınken bile güzel yazıyorsun, helal
Hoca haklı değil, sen de haklı değilsin, ben hiç değilim.
aynı fikirdeydim, sonra hocayı televizyonda gördüm, yüzü üzgündü, sustum
üç maddeyle yaz, hocaya elden götürüyorum
Eleştirinin altına çay bardağı izi kalmış, belli oturup düşünmüşsün.
tam olarak bunu söylemek için dün gece iki saat duvara konuştum
bunu yazan elin bir gün o kulübeye oturmasını istiyorum, bakalım
sen hocaya, hoca hakeme, hakem kime kızsın
sakinleş, akşam tatlı var
hocam buradaysan bir şey de, yoksan da de
Yine mi hoca. Bir gün de bana kızın, özlüyorum.
# cv; @asker; -
Hocam bir gün kitabını yazacak, sen dipnotta bile olmayacaksın.
Bu satırları okurken ayağa kalktım, hocamın resmine doğru döndüm, özür diledim.
Hocamın sustuğu yerde senin konuşman ayıp.
# cv; @istifa; -
İşte bu. Dilekçeye ek yapıyorum bu yazıyı.
Kardeşim hoş geldin. Kapının önünde yer var.
Yazının özeti: istifa. Uzatmışsın ama güzel.
# cv; @istifa; +
Hesabın çalındıysa haber ver, hocayı övüyorsun.
# cv; @nuri
Yaşa evladım. Gözlüğümü bulup bir daha okuyacağım.
Evladım bu kalp işareti nereden yapılıyor, sana göndereceğim.
# cv; @kedi
kuyruğumu kabarttım. iyi anlamda
bu yazıyı kokladım, onaylıyorum
# cv; @anne
Evladım geç olmuş, yat artık, sabah yazarsın.
Bu çocuğun içi dolmuş. Gel bir tabak yemek ye.
# cv; @sayi
Bu yazıda 7 kere haklısın, 1 kere acıkmışsın.
Okuyanların yüzde 88'i başını salladı, yüzde 12'si boynunu ovdu.
# cv; @kofte
Bu lafın yanına piyaz gider, söyle hazırlatayım.
Usta işi olmuş. Yazı da köfte gibi, dinlenince güzelleşiyor.
# cv; @cay
Yazıyı okurken tepsiyi bıraktım. Bunu herkes için yapmam.
Bol şekerli bir yorum olmuş, kaşıkla okudum.
# cv; @duyum
Bunu dün duymuştum ama yazmadım, etik.
KULİS: Bu yorumun sahibi yazarken ayaktaymış.
# cv; @totem
Kural 19: Güzel yorumun altına üç kere tahtaya vurulur. Vurdum.
Yazım tarihini not ettim. Kazanırsak her hafta aynı saatte yazacaksın.
# cv; @taktik
Fikrin önde basıyor ama arkası boş. Bir virgül daha koy.
Bu yorumu tahtaya çizdim, ok dışarı taştı.
# cv; @ters
Bu yorum çok beğenilir diyorum. Kusura bakma.
Haksızsın diyorum ki haklı çık.
# cv; @evhoca
Aynı cümleyi oyundaki yönetim bana yazmıştı. Kaydı geri yükledim.
# cv; @hava
Okurken biraz rüzgâr çıkardım, sayfalar çevrilsin.
# cv; @kaleci
Bu yorum köşeye gitti, uzandım, yetişemedim. Tebrikler.
# cv; @lise
abi bunu kompozisyonda kullandım, hoca kaynak sordu, seni yazdım
# cv; @otobus
okudum. korna çaldım. duydun mu
# cv; @gol
Yazın bende yankılandı. Dağlar da okudu.

# begendi
HOCA BEĞENDİ. Ekran görüntüsünü çerçeveletiyorum.
hocam o parmaklar dert görmesin
anne hoca beğendi, bugün bulaşık yıkamıyorum
Hoca kalbi bastı, evde bayram var.
hocam yanlışlıkla mı bastın, sorun değil, basılmış kalp geri alınmaz
hoca beni okuyor arkadaşlar. bundan sonra imlaya dikkat
bu kalbi miras bırakıyorum
Hocam vaktiniz varsa bir de öncekileri beğenin, 340 tane var.
şu an elim titriyor, telefon da titriyor, belki annem arıyordur
Hoca beğendi. Artık konuşurken "hocayla görüştük" diyeceğim.
profil fotoğrafımı değiştireyim, hoca gelmiş
Hocam selamlar, köfteye de beklerim.
hoca beğendi diye komşuya da haber verdim, komşu "hangi hoca" dedi
kalbinize sağlık hocam
Arkadaşlar sakin. Bir kere beğendi. BİR KERE BEĞENDİ.
iş yerinde ayağa kalktım, müdür de kalktı, neden bilmiyoruz
hocam maç varken telefona bakma ama sağ ol
# begendi; -
Hocam beğenmişsin de düzeltecek misin?
hoca eleştirimi beğendi. şimdi ne yazacağımı bilmiyorum
Hocam yanlış anlamayın, içimden geldi, siz iyi birisiniz.
adam kendine kızılan yazıyı beğeniyor. saygı duydum
Hocam kalp güzel de ben cevap bekliyordum.
hoca beğendi, silsem mi silmesem mi
Bu beğeni "haklısın" mı "seni gördüm" mü, uyuyamıyorum.
eyvah hoca burada
Hocam o kadar da demek istemedim. Biraz demek istedim.
beğeniyi aldım, dilekçeyi geri çekmiyorum
büyüksün hocam, yine de haftaya değiştir şu kadroyu
Ben de olsam beğenirdim, doğru yazmışım.
# begendi; @istifa
Kalbi gördüm hocam. Dilekçedeki imza yeri hâlâ boş.
Beni kalple susturamazsın hocam. Belki iki kalple.
# begendi; @asker
HOCAM. KALP. BANA. Bugünü takvimden kaldırıyorum, başka gün yaşanmasın.
Hocam emredersiniz.
# begendi; @kedi
patimle telefona bastım, hoca da basmış
# begendi; @nuri
Evladım ekranda kalp çıktı, bozuldu mu bu? Hoca mı? Allah razı olsun hocamdan.
# begendi; @anne
Hocam sağ ol evladım. Montunu giy.
# begendi; @kofte
Hocam bir porsiyon benden. Piyazı da benden.
# begendi; @sayi
Hocanın beğenmesiyle mutluluğum yüzde 140 arttı. Hesapta hata yok.
# begendi; @ters
Hocam beni beğenmeyin, ters gidiyor.
# begendi; @duyum
FLAŞ: Hoca beni okuyor. Kaynağım kalp işareti.
# vkbegendi
Hocam kalp yetmez, {a:i} oyna.
Hoca {a} yazısını beğendi. Bu bir işarettir.
{a} bunu görürse çok sevinecek hocam. Oynarsa daha çok sevinir.
Hocam bu kalbi {a} adına teslim aldım.
Belge olarak saklıyorum: hoca {a:i} seviyor.
Sağ olun hocam. {a} dosyası güçlendi.
Hocam sizinle anlaşacağız galiba. Konu {a} ise ben hep buradayım.
`;
/* hesaplar: ad|kullanıcı adı|resim (e erkek, k kadın, t eşya ya da yer). Yenisi en alta eklenir */
export const HESAP = `
Vize Haftası Maç Var|vizehaftasimacvar|e
Nazlı Özbek 💚🖤|nazli_ozbeksk|k
Volkan Sezgin|vsezgin54|e
Tornacı Hikmet|tornacihikmet|e
Volkan Atalay|atalayvolkan_sk54|e
Taraklılı Barış|taraklibaris|e
Hendekli Selami|hendekselami|e
Komşunun Televizyonu|komsununtelevizyonu|t
Serdivanlı Tayfun|serdivantayfun|e
Erhan A.|erhan_a54|e
Bozacı 1965|bozaci1965|e
Pınar Akın|akinpinar|k
Amcaoğlu Deplasmanda|amcaogludeplasmanda|e
Maraton Sinan|maratonsinan|e
Şükrü Bulut|sukrubulut54|e
Sevgi İnan|sevgi_inan1965|k
Sapancalı İbrahim|sapancaibrahim|e
İkinci Devre Açılırız|ikincidevreaciliriz|t
Sami K.|sami_ksk|e
Cihan Kılıç|cihank_sk54|e
Serdivanlı Kadir|serdivankadir54|e
kürşat|kursatyi65|e
Hasan Kuru|hasan_kuru88|e
Yusuf Polat|yusufp54|e
Yavuz Zengin|yavuzzenginsk|e
Kürşat Demirtaş|krstdemirtas|e
Beyza Hanım|beyzaabla54|k
Çiğdem Dağ|cigdemdag94|k
Süleyman Uzun|suleyman_uzun65|e
Bahadır Durmaz|bahadirdur54|e
Metehan Kaptan|metehandayi54|e
Duygu Keskin|duygukes5454|k
Eren Kartal|erenkartal_sk54|e
Semih Kurt 💚🖤|skurt_54|e
Bilal Gültekin|bilalsk|e
Oğuz Ekinci|oguzekinci|e
Sami Yaman|syaman65|e
Hocam Bir Dakika|hocambirdakika|e
Sabri Avcı|savci1965|e
Geyveli Cem|geyvecem54|e
Oğuzhan Ö.|oguzhan_o1965|e
Osman Eren|osman_eren91|e
Maraton Şeyma|maratonseyma|k
Karapürçekli Şahin|karapurceksahin|e
İsmail Akbaş|ismaila65|e
İnternet Çekmiyor|internetcekmiyor|t
Tokmak Sesi|tokmaksesi|t
Hatice Akbulut|haticeakb5454|k
Acısı Üstünde|acisiustunde|t
Söğütlülü Erkan|sogutluerkan54|e
Erol Çelik|ecelik_54|e
Ters Ayakta Yakalanan|tersayaktayakalanan|e
Fikret Durmaz|fikretdur54|e
Karasulu Kadir|karasukadir|e
Kaan Abi|kaanabi54|e
Cem Günay|cem_gunay54|e
Damat Halayda Skor Soruyor|damathalaydaskorsoruyo|e
zehra özçelik|zehraozcelik__54|k
Tolga Özçelik|ozcelik54|e
tamer|tamersa54|e
Fazla Mesai Taraftarı|fazlamesaitaraftari|e
Selim Sönmez|selim_sonmez65|e
Atakan Yaman|ayamansk|e
Metehan Bilgin|metehanbilgin54|e
İlk Maaş Kombineye|ilkmaaskombineye|e
Şişe Kapağı Ligi|sisekapagiligi|t
Fatma Başaran|basaranfatma95|k
Rövanşı Bekleyen|rovansibekleyen|e
Boğaz Pastili|bogazpastili|t
Özgür Öz|ozguroz_54|e
Kuzey Kale Arkası|kuzeykalearkasi|t
Trafikte Üçlü|trafikteuclu|t
Hayri Erkoç|hayri_erkoc54|e
Geyve Boğazı|geyvebogazi|t
Zeki Korkut|zeki_korkut5454|e
Hatice Coşkun|haticecoskun1965|k
Cansu Bilgin|cansubilgin_54|k
Emirhan Şimşek|emirhan5454|e
Salih Taşçı|tascisk|e
Aslıhan Turan|aslihanturan754|k
Asansörde Maç Anlatan|asansordemacanlatan|e
Bilal Uslu|bilalusl5454|e
Sokak Lambası 54|sokaklambasi54|t
Gamze Sarı|gamze_sari1965|k
İsmail Sarı|ismailsarisk|e
Aylin Akgün|aylin_akgun5454|k
Köşe Gönderi|kosegonderi|t
Nesrin Karakoç|nkarakoc54|k
Remzi Gürbüz|remzig88|e
Bayram Baş|bayramb_54|e
Erkan Doğru|dogruerkan54|e
Bora Altun|bora_altunsk|e
emin|eminoz_|e
Utku T.|utku_t54|e
Şenol (kombineli)|senolkombineli|e
Ertan Öztürk|ertanozt65|e
Söğütlülü Sultan|sogutlusultan|k
Fatih Aydoğan|fatihaydogan54|e
Korna Sesi|kornasesi|t
irfan|irfangu54|e
Söğütlülü Ela|sogutluela54|k
Ufuk Demir|ufuk_demirsk|e
İsa Karakaş|karakasisa54|e
Gül Şimşek|gsimsek254|k
Kuzenler Tribünü|kuzenlertribunu|t
Şenol Zengin|senolzengin54|e
Radyodan Maç Dinleyen|radyodanmacdinleyen|e
Coşkun Uslu|coskunusl_sk54|e
çağlar yüce|caglaryucex54|e
Pamukovalı Büşra|pamukovabusra54|k
Çağatay Akdağ|cagatay_akdag54|e
Akyazılı Metehan|akyazimetehan|e
Osman Altıntaş|osmanaltintassk|e
Damla Ç.|damla_csk|k
Bilardo Topu|bilardotopu|t
İlker Güneş|gunes254|e
Akyazılı Sevgi|akyazisevgi|k
Demli Çay Tribünü|demlicaytribunu|t
Balkondan Bağıran Kadın|balkondanbagirankadin|k
Remzi Özçelik|remziozcelik54|e
Raşit Kaplan|rasit_kaplan65|e
Karasulu Didem|karasudidem54|k
Bilal Sarı|bilal_sari54|e
Melek Aydoğan|melek65|k
Çiğdem Uluç|cigdemuluc54|k
Davut Kuş|davutkus_54|e
Karasulu Murat|karasumurat54|e
Aslı Polat|slpolat5454|k
Halı Saha Yedeği|halisahayedegi|e
Berkay K.|berkay_k54|e
Tuncay Yalçın|yalcin90|e
Çift Kale|ciftkale|t
Beyza Köse|bkose54|k
Çiğdem Özkan|cozkansk|k
Nurcan Kaynak|nurcankay_sk54|k
Tarık Uslu 💚🖤|tarikuslu1965|e
Emirhan Ekinci|ekinciemirhan1965|e
Üst Direk|ustdirek|t
isa yiğit|isayigit__54|e
veysel|veyselpo_|e
Kurabiye Kutusunda Dikiş|kurabiyekutusundadikis|t
Altı Pas Şairi|altipassairi|e
Erenlerli Tayfun|erenlertayfun|e
Hüseyin Esen|huseyin_esen5454|e
Selami Aktaş|saktas76|e
Funda Öztürk|ozturk5454|k
Erkan Güngör|erkan_gungor54|e
Özge Yüksel|ozgeyuksel854|k
Uğursuz Koltuk|ugursuzkoltuk|t
Yeşim Bilir|ybilir54|k
Coşkun Kara|coskun_kara5454|e
Gül Atalay|gulatalay91|k
Coşkun Candan|coskuncandan_54|e
Furkan 54|furkan_54_|e
Kahve Telvesi|kahvetelvesi|k
Mahmut Usta|mahmutamca|e
Yunus Yüksel|yunusyuk5454|e
metin yavaş|metinyavasx54|e
Sami Çetin|smcetin54|e
Yavuz Çetinkaya|yavuzcetinkaya97|e
Selin Erdem|selin_erdem54|k
Akyazı Kaplıcası|akyazikaplicasi|t
Cihan Özkan|cozkan5454|e
Erenler Son Durak|erenlersondurak|t
Emrah Ç.|emrah_c1965|e
Uğur Reis|ugurdayi54|e
Yunus Çalışkan|ynscaliskan454|e
Bayram Bayraktar|bayram_bayraktar54|e
Rıdvan A.|ridvan_a1965|e
Yeğen Kaleye Geçsin|yegenkaleyegecsin|e
Noter Onaylı Gol|noteronayligol|t
Soner Şimşek|soner_sk54|e
Kahvehane Spikeri|kahvehanespikeri|e
Sol Bek Arayan Adam|solbekarayanadam|e
Söz Bende|sozbende|k
Polat Çiftçi|polat54|e
Taner Ayhan|tanerayhan54|e
Havva K.|havva_k54|k
Çetin Arıkan|cetinari54|e
Coğrafyacı Deplasmanda|cografyacideplasmanda|e
Karapürçekli Ceren|karapurcekceren|k
Misket Şampiyonu|misketsampiyonu|e
Doğukan Gür|dogukangur91|e
Şükrü Atalay|sukrua54|e
Fadime Aktaş|fadime_aktas54|k
Gökay H.|gokay_h54|e
Ümit Ünal|umitu80|e
Tarık Aydoğan|aydogantarik54|e
Uğur G.|ugur_gsk|e
Dört Dört Efendi|dortdortefendi|e
İsmet Çam|ismetcam54|e
İlk Yarıyı Kaçıran|ilkyariyikaciran|e
Seda Demirtaş|sedademirtas54|k
Sevgi Taş|sevgitas_sk54|k
Pelin Karagöz 💚🖤|pelin_karagoz65|k
Kendi Kalesine Atan|kendikalesineatan|e
Hasan K.|hasan_k54|e
Eyüp Üstün|eyupustun_54|e
Serdar Mutlu|mutlusk|e
Serkan Soylu|serkansoylu65|e
Mehmet Gedik|mehmetgedik54|e
Arda Genç|agenc54|e
Bülent Karagöz|bulent254|e
Seda Sezgin|seda_sezgin5454|k
Yeşil Siyah Terlik|yesilsiyahterlik|t
Çimen Yeşili Gece Siyahı|cimenyesiligecesiyahi|t
Savaş Başaran|savasbasaransk|e
Davut Eren|davut54|e
Kocaalili Reyhan|kocaalireyhan|k
Tavuk Döner Az Soslu|tavukdonerazsoslu|t
Erkan Uysal|rknuysal_sk54|e
uğur kaya|ugurkayax54|e
Nazlı Gündoğdu|nazligundogdu54|k
Uzunçarşı Esnafı|uzuncarsiesnafi|e
Savaş Akdağ 💚🖤|sakdag54|e
Karasu Martısı|karasumartisi|t
Volkan Bilir|volkan_bilir54|e
Caner Özen|caner_ozen54|e
Hanımdan İzin Aldım|hanimdanizinaldim|e
Tavla Bitti Maça Gidiyorum|tavlabittimacagidiyoru|e
Sami Ay|samiay_sk54|e
Başak Tekin|basakt54|k
Mücahit Orhan|mucahitorhan954|e
Aylin Kaya|aylink65|k
On İkinci Adamın Kardeşi|onikinciadaminkardesi|e
Uzatma Dakikası|uzatmadakikasi|t
Deniz Erdem|erdemdeniz_sk54|e
Nur Gültekin|ngultekin54|k
Turan Aktaş|turana5454|e
Aydın Karadağ|akaradag_54|e
Deniz Gür|denizgur54|e
Semra Tekin|stekin_54|k
Emirhan Özbek|emirhan_ozbek54|e
Ela Keskin|ela_keskin54|k
nedim demir|nedimdemirx54|e
Nur Kara|nurkarsk|k
Esma Kılıç|esma_kilic54|k
Barış Türkmen|baristurkmen1965|e
Çiğdem K.|cigdem_ksk|k
Arifiyeli Aydın|arifiyeaydin54|e
Coşkun Özen|coskunozen65|e
Gol Olunca Donan Yayın|gololuncadonanyayin|t
Damla Doğru|damla54|k
Erdinç Arıkan|erdincask|e
Yasin Ceylan 💚🖤|yasinceylan54|e
Elif Köse|ekose_sk54|k
Fındık Toplayan Santrfor|findiktoplayansantrfor|e
İbrahim Gümüş|ibrahim_gumus54|e
Volkan Yalçın|volkan_yalcin78|e
Eski Bilet Koçanı|eskibiletkocani|t
Cem Ateş|cem_ates54|e
Funda 54|funda54tr|k
Şükrü Tunç|sukru_tunc54|e
Erhan Çetinkaya 💚🖤|erhancetinkaya_54|e
mert|mertoz54|e
Taha Aydemir|aydemirtaha93|e
Alper Akyüz|alper65|e
Havva Bilir|hbilir54|k
Tatanga Yusuf|tatangayusuf|e
Furkan T.|furkan_t1965|e
Adapazarlı Semih|adapazarisemih54|e
Traktörle Maça|traktorlemaca|e
Arda Yiğit|yigitarda5454|e
Nazlı Keleş|nazlik90|k
Şahin Gül|sahin54|e
İlker Coşkun|ilkerc_sk54|e
İsa Gündoğdu|isagundogdu254|e
Diş Hekimi Kombineli|dishekimikombineli|e
Halı Saha Borçlusu|halisahaborclusu|e
Kürşat Kara|karakursat54|e
Tuncay Mutlu|mutlutuncay5454|e
Bu Sene O Sene|buseneosene|t
Karasulu Esin|karasuesin54|k
Samet Balcı|sametbalci54|e
Kerem Kaptan|keremabi_54|e
Tek Kale Maç Var|tekkalemacvar|e
Doğukan Yıldız|dogukanyildizsk|e
Sibel Çetinkaya|scetinkaya54|k
Fikstürü Ezbere Bilen|fiksturuezberebilen|e
Davut Kaynak|davutkaynak154|e
Turan Karaca|tkaraca54|e
Mesut Ayhan|ayhanmesut81|e
Pes Etmeyen Kombineli|pesetmeyenkombineli|e
Mert Sarı|mert5454|e
Tatanga Harun|tatangaharun|e
Nesrin Karagöz|nesrink654|k
Volkan Ü.|volkan_u1965|e
Fırıncının Küreği|firincininkuregi|t
Metin Dursun|metindursun54|e
Kenan Yıldırım|yildirim78|e
Rıza Aksoy|rizask|e
erkan|erkanmu65|e
Recai Karakaş|rkarakassk|e
Duvar Saati Gol Vakti|duvarsaatigolvakti|t
Midyeci Tribün|midyecitribun|t
Son Düdük|sonduduk|t
Hülya Akgün|hulya54|k
Arifiye İstasyonu|arifiyeistasyonu|t
Gıcırdayan Koltuk 14B|gicirdayankoltuk14b|t
Dedemin Radyosu|dedeminradyosu|t
Volkan Demirci|volkand54|e
Nihat Genç|genc54|e
Mustafa Amca|mustafareis54|e
Matematikçi Üç Puan Der|matematikciucpuander|k
Fatih P.|fatih_p1965|e
Söğütlülü Gökhan|sogutlugokhan54|e
Dönüş Otobüsü Cam Kenarı|donusotobusucamkenari|t
Play-off Gazisi|playoffgazisi|e
Eczacı Kalfası|eczacikalfasi|e
Hakan Özer|hakanoze_sk54|e
Erenlerli İlker|erenlerilker|e
Ayten Çalışkan|ayten_caliskan554|k
Akyazılı Yunus|akyaziyunus54|e
Mahmut Şener|mahmut_sener|e
Ferdi Toprak|ftoprak_sk54|e
Ertan Akkaya|ertanask|e
SAÜ Kampüs Tribünü|saukampustribunu|t
ceren ateş|cerenates_|k
Melih Çam|mlhcamsk|e
Başak Baltacı|basakb54|k
Bilal Kurt|kurt1965|e
Koray Karagöz|krykaragoz5454|e
Bayram 54|bayram_54_|e
Kocaalili Çağlar|kocaalicaglar|e
Tatanga Doğukan|tatangadogukan|e
Uykusuz Santrfor|uykusuzsantrfor|e
Nihal Keleş|kelesnihal54|k
Mesut Bayraktar|mesutb_sk54|e
Maraton Orhan|maratonorhan|e
Melih Gümüş|gumus_54|e
İlayda 54|ilayda54sk|k
Erenlerli Hasan|erenlerhasan|e
Murat Yavaş|muratyavas54|e
Erenlerli Semih|erenlersemih|e
Tatanga Eren|tatangaeren|e
Mine Çiftçi 💚🖤|ciftci54|k
Tatanga Hüseyin|tatangahuseyin|e
Bilal Taş|bilal_tas5454|e
Canan Bektaş|cbektas754|k
Recep Çakmak|recepcakmak95|e
El Frenini Çeken Hoca|elfreninicekenhoca|e
Cihan Çelik|cihancel65|e
Bilal Aydoğan|bilalaydogan_54|e
Sultan Teyze|sultanteyze_54|k
Diyetisyen Köfte Yedi|diyetisyenkofteyedi|k
Taha Ö.|taha_o54|e
Şule Kuru|skuru54|k
Söğütlülü Polat|sogutlupolat|e
Tarık Karataş|karatastarik_sk54|e
Saha Komiseri Emeklisi|sahakomiseriemeklisi|e
Berkay 54|berkay54sk|e
Emin Yıldırım|eyildirim1965|e
Ömer Güngör|gungoromer854|e
Turgut Demirtaş|demirtasturgut54|e
Tolga Kaplan|tolga_kaplan80|e
Doğukan Yıldırım|dogukanyil54|e
Kombine Yastık Altında|kombineyastikaltinda|e
kerem|keremak_|e
İlyas Kaptan|ilyasusta54|e
Tayini Çıkan Taraftar|tayinicikantaraftar|e
VAR Odası Çaycısı|varodasicaycisi|e
Tayfun Abi|tayfunamca54|e
Düğünde Maç Dinleyen|dugundemacdinleyen|e
Tuncay Turgut|tuncayturgut54|e
Mert Arı|mari5454|e
Devre Arası Kuyruğu|devrearasikuyrugu|t
Cem Pehlivan|cem_pehlivan86|e
Hesap Makinesi Tribün|hesapmakinesitribun|t
Figen Acar|figenaca1965|k
Davut Gürbüz|davut65|e
Orhan Kuş|orhan_kus54|e
Feride Akar|feride_sk54|k
Maraton Eren|maratoneren|e
Coşkun Dayı|coskundayi|e
Tatanga Banu|tatangabanu|k
Yeşim Akbulut 💚🖤|yesima54|k
Adatreni Yolcusu|adatreniyolcusu|e
Mehmet (kombineli)|mehmetkombineli|e
Üç Korner Bir Penaltı|uckornerbirpenalti|t
Kadir 54|kadir54tr|e
İsmet Kuş|ismetkus54|e
Mercimek Çorbası Limonlu|mercimekcorbasilimonlu|t
Geyveli Canan|geyvecanan|k
Akşam Ezanına Kadar Maç|aksamezaninakadarmac|t
Plakası 54|plakasi54|t
Sefa Deniz|deniz_sk54|e
Soner Turan|sonerturan54|e
Bileti Katlayan|biletikatlayan|e
Dilek Peker|dilek5454|k
Hendek Rüzgârı|hendekruzgari|t
Yağmur Birikintisi|yagmurbirikintisi|t
Recai Akyüz|recai54|e
Sapancalı Serkan|sapancaserkan54|e
Meryem Şener|meryemsener_sk54|k
Canan Coşkun|coskun1965|k
Ayten (kombineli)|aytenkombineli|k
Aydın Özkan|aydinozk_54|e
Neslihan Karadağ|neslihan_karadag|k
Batuhan Kaynak|batuhan_kaynak91|e
İsmet Amca|ismetreis54|e
Ömer Reis|omeramca54|e
İdris Tunç|idrist1965|e
Ali Özdemir|aliozdemir54|e
Atkı Çekmecesi|atkicekmecesi|t
Mısır Tarlası Tribünü|misirtarlasitribunu|t
Hüseyin Çalışkan|caliskanhuseyin78|e
Burak (kombineli)|burakkombineli|e
Figen Topal|topalfigen54|k
Mesut Akyüz|akyuz1965|e
Taraklılı Serdar|tarakliserdar54|e
Tamer Abi|tamerreis|e
Ayşe Deniz|aysedeniz91|k
Orçun Gür|orcun_gur|e
osman|osmanor54|e
Yayın Dondu|yayindondu|t
Kerem Kılıç|krmkilic1965|e
Kenan Özkan|kenanozkan5454|e
Yavuz Şahin|yavuzsahin|e
Süleyman Altıntaş|suleymanaltintas|e
Tuncay Elmas|tuncayelmas5454|e
Pamukovalı Çağlar|pamukovacaglar|e
Caner Kaptan|caneramca_54|e
Komşudan Önce Sevinen|komsudanoncesevinen|e
Sapancalı Fatma|sapancafatma|k
Deniz Karakoç|denizkarakoc65|e
Sesi Kısılan Adam|sesikisilanadam|e
Ömer 54|omerellidort|e
Turgay Soylu|turgaysoylu54|e
Coşkun Özkan|cozkan954|e
Sakin Taraftar (değil)|sakintaraftardegil|e
Rüyada Gol Gören|ruyadagolgoren|e
Vedat Arıkan|vedat_arikan54|e
Ferizlili Sedef|ferizlisedef|k
Banu Oral|banu65|k
Avukat Bey İtiraz Ediyor|avukatbeyitirazediyor|e
İrfan Yıldız|irfanyil54|e
Nesrin Elmas|nesrin_elmassk|k
Söğütlülü İlayda|sogutluilayda|k
Islama Köfte Sevdalısı|islamakoftesevdalisi|t
yasin|yasingu65|e
Yunus Topal|ynstopal5454|e
Üçlü Çektiren|uclucektiren|e
İsmet Kaptan|ismetamca54|e
Rukiye Ekinci|ekinci_54|k
Kenan Ç.|kenan_csk|e
Tatanga Bülent|tatangabulent|e
Fatih Dayı|fatihreis_54|e
Zafer İnce|zaferincesk|e
Murat Reis|muratusta|e
Zeynep Polat|zeyneppolat84|k
Derya Aksoy|aksoy554|k
Kayınpeder Koltuğu|kayinpederkoltugu|e
Ozan Keleş|kelesozan88|e
Nalan Çetin|cetin54|k
Maraton Ezgi|maratonezgi|k
Tuncay Kara|tuncayk54|e
Ümit Karakoç|karakoc65|e
eren|erenar54|e
Salih Altun|salihaltun5454|e
Annesi Eve Çağırdı|annesievecagirdi|e
Nurcan Bilgin|nurcanbilgin76|k
Göbekli On Numara|gobeklionnumara|e
Semaver Ustası|semaverustasi|e
Erol Yüksel|erol_yuksel|e
Gökhan Yıldız|gokhanyildiz75|e
Leyla 54|leyla54sk|k
Furkan Bektaş|furkanbek_sk54|e
İbrahim Uysal|ibrahimuysal5454|e
Yakup Gedik|gedik92|e
Cihan Özer 💚🖤|cihan_ozer|e
Okan Kutlu|okutlu1965|e
Karapürçekli Özcan|karapurcekozcan|e
Pelin Sarı|saripelin5454|k
Özcan Taşçı|ozcantasci1965|e
Aydın 54|aydin54sk|e
Yedek Kulübesi Tahtası|yedekkulubesitahtasi|t
Selami Başaran|selamibasaran54|e
Tribün Dayısı|tribundayisi|e
Tatanga Yiğit|tatangayigit|e
Didem Tunç|didem_tunc54|k
Ferdi Bayraktar|bayraktarferdisk|e
Kasap Vedat Abi|kasapvedatabi|e
Canan Arıkan|cananarikan89|k
Yurttan Kaçan Taraftar|yurttankacantaraftar|e
Ozan İnan|ozan_inan54|e
Maraton Murat|maratonmurat|e
Ömer Dinç|odincsk|e
Funda (kombineli)|fundakombineli|k
Ela Şimşek|ela_simsek5454|k
Simge 54|simge_54_|k
Orta Garaj|ortagaraj|t
Söğütlülü Furkan|sogutlufurkan54|e
Ters Kanat Turgay|terskanatturgay|e
Ali Karadağ|akaradag1965|e
erdal aydemir|erdalaydemir_|e
Hakan Kurt|hknkurt54|e
Adapazarlı Hüseyin|adapazarihuseyin54|e
Maraton Merve|maratonmerve|k
Çizgi Çeken Amca|cizgicekenamca|e
Deniz Güngör|dnzgungor1965|e
Şükrü Kaya 💚🖤|sukruk65|e
Nesrin Çetin|nesrincetin1965|k
Turan Turan 💚🖤|turan_turan54|e
Furkan Tosun|furkan_tosun5454|e
Betül Tekin|betultekin_sk54|k
Çetin K.|cetin_ksk|e
Eren Taşçı|tascieren54|e
Oya (kombineli)|oyakombineli|k
Vedat K.|vedat_k1965|e
Rotterdam Tatangası|rotterdamtatangasi|e
Aslı Ersoy|ersoyasli5454|k
Dayımın Tahminleri|dayimintahminleri|e
Taraklı Konağı|taraklikonagi|t
Levent Sağlam|saglam54|e
Vedat Koçak|vedatkocak83|e
Berkay Peker|berkayp_54|e
Arda Karadağ|rdkaradag54|e
Mücahit Avcı|mucahitavc5454|e
Can Akın|can_akin1965|e
Özlem Küçük|ozlemkuc_54|k
Tarık G.|tarik_gsk|e
Şarkıyı Yanlış Söyleyen|sarkiyiyanlissoyleyen|e
Uğurlu Çorap|ugurlucorap|t
Rıdvan Ekinci|ridvan_ekinci54|e
Askerden Yeni Geldim|askerdenyenigeldim|e
Şaban Arslan|sabanarslan65|e
C Blok Sakini|cbloksakini|e
Eyüp Çakır|cakir1965|e
Hacer Duman|hacerduman54|k
Geyveli Sevda|geyvesevda54|k
Duygu Avcı|duyguavci|k
Akyazılı Nurcan|akyazinurcan|k
Furkan İnan|frkninan54|e
Selami Alkan|selamia54|e
Yavuz Hancı|yvzhanci_sk54|e
Balkona Kaçan Top|balkonakacantop|t
Özgür Güneş|ozgurgunessk|e
Hülya Altun|haltun5454|k
Sibel Dursun|sbldursun_54|k
Şarjı Yüzde Beş|sarjiyuzdebes|e
Dilek K.|dilek_k1965|k
Muhasebeci Averajı|muhasebeciaveraji|e
Ayva Reçeli 54|ayvareceli54|t
İbrahim Yavaş|ibrahimy54|e
Top Toplayan Çocuk|toptoplayancocuk|e
Tatanga Aslı|tatangaasli|k
Donatım Parkı Ördeği|donatimparkiordegi|t
Tarık Keleş|tarik54|e
Gurbetçi 54|gurbetci54|e
Bestekâr Komşu|bestekarkomsu|e
Sevda Özer|ozersevda98|k
Zafer Üstün|ustunzafer88|e
Ahmet Taşçı|ahmet_tasci5454|e
Süleyman (kombineli)|suleymankombineli|e
Duygu Çakır|duygu_cakir54|k
Musa Köse|musak76|e
Tahta Tribün Hatırası|tahtatribunhatirasi|t
Kürşat Aydoğan|kursatayd65|e
Tolga Ekinci|tolgaeki54|e
Bahadır (kombineli)|bahadirkombineli|e
Vardiyadan Çıkıp Gelen|vardiyadancikipgelen|e
Esra Teyze|esrateyze54|k
Melek Ayhan|melek_ayhan65|k
Volkan Oruç|voruc54|e
Beton Tribün Çocuğu|betontribuncocugu|e
Güven A.|guven_ask|e
İsa Yıldırım|iyildirimsk|e
Alarmı Maça Kurulu|alarmimacakurulu|e
Remzi Peker|remzi_peker65|e
Gökay Tunç|gokay_tunc754|e
Arda Keleş|arda_keles54|e
Raşit Keleş|rasit_keles54|e
Kubilay Akyüz|kblyakyuz82|e
savaş|savasta54|e
Songül Karakaş 💚🖤|songul_karakas90|k
Şenol Kartal|senol_kartal54|e
Oğuz Gedik|gedik54|e
barış|barisce_|e
Eşi Bilmiyor|esibilmiyor|e
Nur Erdem|nurerdemsk|k
Ufuk Uluç|uluc_sk54|e
Sapancalı Bora|sapancabora|e
Hande 54|handeellidort|k
Cihan Avcı|avcicihan_54|e
Gülşen 54|gulsen54tr|k
Kırık Kumanda|kirikkumanda|t
Kocaalili Emirhan|kocaaliemirhan54|e
Çağatay Korkut|cagataykorkut54|e
Bütünlemeye Kalan Forvet|butunlemeyekalanforvet|e
Yanındaki Abiye Sarılan|yanindakiabiyesarilan|k
Aydın Yazıcı|aydinyazici65|e
Yasin Coşkun|yasincoskun|e
Büşra Aydoğan|busraayd54|k
Açık Tribün Islak Mont|aciktribunislakmont|t
Duygu Peker|peker854|k
Fatih Durmaz|fatih5454|e
Son Gol Atan Kazanır|songolatankazanir|e
Onur Arı|arionur54|e
İlayda Hancı 💚🖤|ihanci54|k
Sakarya Nehri Balıkçısı|sakaryanehribalikcisi|e
ebru|ebruci54|k
Dilek Balcı|dilek_balci54|k
Turşu Suyu Acılı|tursusuyuacili|t
Özgür Gültekin|ozgurgsk|e
Ufuk Toprak|toprakufuk65|e
Yarım Ekmek Arası|yarimekmekarasi|t
Gelin Hanım Maçta|gelinhanimmacta|k
Sünnet Çocuğu Forma İstedi|sunnetcocuguformaisted|t
Nurcan Karakoç|nurcan_karakoc54|k
Özgür 54|ozgur54sk|e
Samet Keleş|skeles554|e
Eyüp Yaman|eyupyaman|e
Derya Akbaş 💚🖤|derya_akbas65|k
Erdinç Gürbüz|erdincgurbuz83|e
Tutma Beni Hanım|tutmabenihanim|e
Osman Uluç|osman86|e
Emrah Ergin|emrahe5454|e
Berkay Karakaş|berkayk1965|e
buğra köse|bugrakose__54|e
Forma Terli Kalsın|formaterlikalsin|t
Kadife Perde|kadifeperde|t
Kapıda Ayakkabı Teki|kapidaayakkabiteki|t
Yasin Yiğit|yasinyig54|e
Nurcan Uslu|nurcanu54|k
Kapıcı Dairesi Tribünü|kapicidairesitribunu|e
Gizem Özkan|gizemozkan54|k
emre|emredu54|e
Kabak Tatlısı Lobisi|kabaktatlisilobisi|t
Recep Karadağ|karadagrecep_sk54|e
salih|salihca65|e
Burak Akgün|bakgun_54|e
Hendekli Başak|hendekbasak|k
Serdar Karakoç|skarakoc75|e
İsmet Arıkan|arikanismet54|e
Kamil Özdemir|ozdemirkamil_sk54|e
Melike Demirci|melikedemirci|k
Gülşen Çam|gcam1965|k
Geyveli İlhami|geyveilhami|e
Seda Aslan|seda_aslan754|k
Fikret Ünal 💚🖤|fikretunalsk|e
Emekli Ön Libero|emeklionlibero|e
taha|tahagu54|e
Osman Tosun|tosun1965|e
Alt Kattaki Şikâyetçi|altkattakisikayetci|e
Selami Özen|selamio65|e
Kaleye Geçmem Abi|kaleyegecmemabi|e
Piyaz Yanında Gelen|piyazyanindagelen|t
Berber Makası|berbermakasi|t
Buğra Genç|bugra_genc1965|e
Emin Şener 💚🖤|mnsener5454|e
Emekli Öğretmen Tribünde|emekliogretmentribunde|e
Nur Keskin|nur54|k
Pelin Yiğit|pelinyigitsk|k
Ebru Yiğit|ebruyigit54|k
Ferhat Öztürk|ferhat_ozturk354|e
Arifiyeli Koray|arifiyekoray|e
İsmet Çetinkaya|ismet_cetinkaya554|e
bilal|bilalal65|e
nurcan|nurcanay54|k
Ferizlili Turan|ferizlituran|e
Bilal Uçar|ucar1965|e
Soner Amca|sonerdayi_54|e
Levent Altun|leventaltun|e
Bayram Güler|gulerbayram_54|e
Öğretmen Kürsüden Maça|ogretmenkursudenmaca|k
Ömer İnce|oince454|e
Tahsin Çelik|tahsincelik_54|e
Mesut Yüce|mesutyuce_54|e
Kocaalili Umut|kocaaliumut54|e
Ferdi Reis|ferdiabi|e
İlayda Özer|ilaydaozer65|k
Demet Baltacı|demetb5454|k
Serhat Çam|srhtcamsk|e
Gazoz Kapağı|gazozkapagi|t
Efe Çakmak|efec54|e
Bülent Ekinci|bekinci1965|e
Kurşun Döktüren|kursundokturen|k
Nihat Erkoç|nihaterksk|e
Köyden Kombine|koydenkombine|e
Özgür Kaptan|ozgurreis|e
Ihlamurla Gelen|ihlamurlagelen|k
Uzaktan Seven 54|uzaktanseven54|k
Alper Baş|alper_bas|e
Yeni Cami Güvercini|yenicamiguvercini|t
Yeşim Başaran|yesim1965|k
Mahmut Kılıç|mahmut_sk54|e
Sevim Sezer|sevims_sk54|k
Geyveli Aydın|geyveaydin54|e
Doğukan Uysal|dogukanuysalsk|e
Levent Kaynak|levent_kaynak5454|e
Şükrü Keskin|sukruk_sk54|e
Gonca Deniz|goncaden80|k
Yakup Çalışkan|yakup_caliskan5454|e
Salih Bilir|salih_bilir554|e
Okan 54|okan_54_|e
Acarlar Longozu|acarlarlongozu|t
Nazlı Baş|nazlibsk|k
Hasan Akgün|akgunhasan54|e
Arifiyeli Enes|arifiyeenes|e
Söğütlülü Erhan|sogutluerhan|e
İstanbul'da Bir Sakaryalı|istanbuldabirsakaryali|e
Coşkun 54|coskun_54_|e
Şahin Aslan|sahinaslan65|e
Doğançay Şelalesi|dogancayselalesi|t
Önde Basan Nine|ondebasannine|k
Önder Uysal|onderuysal_54|e
Ela Gültekin|egultekin5454|k
Koray Ergin|kergin54|e
Burak Gürbüz|burak_gurbuz54|e
Hatice Sezgin|haticesez_sk54|k
Kemal (kombineli)|kemalkombineli|e
Kemal A.|kemal_a54|e
Halı Saha Kralı|halisahakrali|e
Bahadır Karaca|bahadirkaraca5454|e
Didem (kombineli)|didemkombineli|k
Berkay Akbulut|berkay_akbulut54|e
Dizi Sakat Forvet|dizisakatforvet|e
Erol Özen|erol_ozen54|e
Kaynarcalı Yiğit|kaynarcayigit|e
Önder Ünal|onder_unal54|e
Dolmuşta Ayakta|dolmustaayakta|e
Ayşe Tosun|aysetosun_54|k
Mustafa Tunç|mustafatunc54|e
Şaban Kır|kirsaban54|e
Ramazan Keskin|ramazan_keskin|e
Transistörlü Radyo|transistorluradyo|t
Nedim Gök 💚🖤|nedim83|e
Hocam Bakar Mısın|hocambakarmisin|e
önder|onderte65|e
Kubilay Yavaş|kyavas5454|e
Dört Üç Üç Bir|dortucucbir|t
Savaş Amca|savasabi54|e
Mahmut Akgün|mahmutakgunsk|e
Betül Karaman|betul77|k
Müge Aydemir|mugeaydemir_54|k
Bayram Orhan|orhanbayram54|e
Cemal Öz 💚🖤|coz1965|e
Maraton Üst Kat|maratonustkat|t
Raşit Kutlu|kutlu5454|e
Kenan Şener|kenansener65|e
Metehan Doğan|metehandogan54|e
Sırtımda 12 Numara|sirtimda12numara|e
Bitmeyen Çekirdek|bitmeyencekirdek|t
Üst Kattaki Tezahürat|ustkattakitezahurat|t
Karaborsa Değil Gönül|karaborsadegilgonul|e
Kürşat Usta|kursatusta54|e
Dedemin Kasketi|dedeminkasketi|t
Taner Karakaş|tanerkarakas_54|e
Maraton Metehan|maratonmetehan|e
Averajcı Abi|averajciabi|e
Tayfun Yüce|tyfnyuce|e
Bol Soğanlı|bolsoganli|t
Berber Koltuğu|berberkoltugu|t
Geyveli Leyla|geyveleyla54|k
Yavuz Kuş 💚🖤|yvzkus83|e
Tayfun Bilgin|tbilgin54|e
Erenlerli Kaan|erenlerkaan|e
Kontra Atak Kedisi|kontraatakkedisi|t
Remzi Yavaş|yavas1965|e
Savaş 54|savas54sk|e
ali|alice54|e
İdris Gökçe|gokceidris1965|e
Gece Vardiyası 54|gecevardiyasi54|e
Halil Acar|halilaca54|e
Melih Gürbüz|mgurbuz1965|e
Anneanne Örgüsü|anneanneorgusu|k
Önder Uçar|onderucar54|e
Eyüp A.|eyup_a54|e
Can Çiçek|cicek354|e
Polat Gümüş|polatsk|e
Emin Erkoç|emine76|e
Haftaya Bakarız|haftayabakariz|e
Oğuzhan Akyüz|oguzhanakyuz91|e
Mert (kombineli)|mertkombineli|e
Kubilay Bilgin|kbilgin1965|e
Emirhan Uysal|emirhanuys1965|e
Bebek Arabasında Atkı|bebekarabasindaatki|t
Ufuk Coşkun|ufuk_coskun54|e
Maraton Hayri|maratonhayri|e
İlhami Uzun|uzunilhami_sk54|e
Efe Orhan|efeorhan54|e
Taner Aydemir|taner_aydemir354|e
Beden Hocası 54|bedenhocasi54|e
Maraton Süleyman|maratonsuleyman|e
Hendekli Funda|hendekfunda|k
Babaannemin Duası|babaanneminduasi|k
Kaynarca Lodosu|kaynarcalodosu|t
Yavuz Kaptan|yavuzusta54|e
Orhan 54|orhan54sk|e
Polat Tunç|tunc1965|e
Burak Arslan|buraka54|e
Tuba Tunç|tubat1965|k
Şükrü Dursun|sukrudursun5454|e
Teyzemin Oğlu Forvet|teyzeminogluforvet|e
Poyrazlar Gölü|poyrazlargolu|t
Gül Aktaş|gulaktas1965|k
Kapalıda Yer Tutan|kapalidayertutan|e
Üç Puanlı Rüyalar|ucpuanliruyalar|t
İlker Sarı|ilkersari254|e
Selin Kavak|skavak65|k
Rıdvan Savaş|ridvans5454|e
Kocaalili Ayten|kocaaliayten|k
Nişan Yüzüğü 54|nisanyuzugu54|t
Bülent B.|bulent_b54|e
İkili Averaj Uzmanı|ikiliaverajuzmani|e
Ferhat Hancı|frhthanci54|e
Tayfun Akyüz|tayfunakysk|e
Birol Gök|birol_gok54|e
Samet Taşçı|stascisk|e
Umut Fakirin Üç Puanı|umutfakirinucpuani|t
Ankara'da Yeşil Siyah|ankaradayesilsiyah|k
Yeşim Güler|yguler5454|k
emel özbek|emelozbek__54|k
Selin Akgün|selinakgun54|k
Ferdi Eren|ferdiesk|e
gülcan|gulcanoz_|k
Simit Tepsisi|simittepsisi|t
Muammer 54|muammer54tr|e
Kütüphanede Bağıran|kutuphanedebagiran|e
Utku Özdemir 💚🖤|tkozdemir78|e
Vedat 54|vedat_54_|e
Hatice 54|hatice54sk|k
Ufuk Kutlu|ufuk_kutlu54|e
Can Baş|bascan54|e
sedat|sedatpe_|e
Berat Erkoç|erkocberat_54|e
Buğra Alkan|bugraalkan1965|e
İsmail Yalçın|ismailyalcin454|e
Sanayi Sitesi Ustası|sanayisitesiustasi|e
Maraton Recai|maratonrecai|e
Orhan Özcan|orhan65|e
Sultan Akar|sultanakarsk|k
Enes Öz|eoz65|e
Sapancalı Orhan|sapancaorhan|e
Recai Şen|rcsen354|e
Karasulu Pelin|karasupelin|k
Sami Polat|spolat5454|e
Güven Uysal|guysal54|e
Coşkun Çalışkan|coskun_caliskan54|e
Sefa Çiçek|sefa5454|e
Serdivanlı Gül|serdivangul54|k
Atakan Güneş|atakangun65|e
Kabak Tarlası 54|kabaktarlasi54|t
Söğütlülü Erol|sogutluerol|e
Sahlepçi Amca|sahlepciamca|e
Tatanga Sami|tatangasami|e
Birol Bektaş|brlbektas54|e
Yeşim 54|yesimellidort|k
Serdar 54|serdar_54_|e
Dördüncü Hakemin Tabelası|dorduncuhakemintabelas|t
Ayten Gürbüz|ayten_54|k
Ferizlili Kerem|ferizlikerem54|e
Esentepe Rüzgârı|esenteperuzgari|t
Sami Kurt|sami_kurt1965|e
Kocaalili Halil|kocaalihalil54|e
Soru Var Hocam|soruvarhocam|k
engin|enginek54|e
Emre Koç|emrekoc75|e
Beşköprü Nöbetçisi|beskoprunobetcisi|e
Selin Gültekin|gultekin1965|k
Müge İnan|inanmuge91|k
Sezer Reis|sezerusta54|e
Zeki Orhan|zekio1965|e
Utku Dağ|dag87|e
Berat Yiğit|beratyigit5454|e
Hatice Alkan|haticealkan65|k
Hendekli Selçuk|hendekselcuk|e
Bayram Akgün|bayram_akgun1965|e
Karapürçekli Deniz|karapurcekdeniz54|e
Şükrü T.|sukru_t54|e
Remzi Yavuz|ryavuz854|e
Atakan Pehlivan|atakan_pehlivan54|e
eyüp|eyupge65|e
Üç Çocuk Bir Kombine|uccocukbirkombine|e
Büşra Uçar|busra_ucar5454|k
Yusuf Ay|yusufay354|e
İsmet Doğan|idogan5454|e
Remzi (kombineli)|remzikombineli|e
Kenan Akyüz|kenan_akyuz84|e
Özgür G.|ozgur_g54|e
Sedat Doğan|sedatdog65|e
Emel Şener|emelsener_54|k
Tatanga Halil|tatangahalil|e
Park Yeri Bulamayan|parkyeribulamayan|e
Ofsayt Teyze|ofsaytteyze|k
Sevgi Karakaş|sevgikar54|k
Figen Öz|figenoz_sk54|k
Hayri Aksoy|hayriaksoy5454|e
Yiğit 54|yigit_54_|e
Kombinesi Kapıda Kalan|kombinesikapidakalan|e
Melih İnan|melih_inan54|e
cengiz|cengizer_|e
Mert Abi|mertusta54|e
Onur Baş|onurbas_sk54|e
Hikmet Sezgin|hikmets54|e
Muammer Çakır|mcakir54|e
Halamın Nazarı|halaminnazari|k
Serkan Kılıç|kilicserkan83|e
Fatma Çam|fatmacam54|k
Maraton Sefa|maratonsefa|e
Karapürçekli Nesrin|karapurceknesrin54|k
Dokuz Aylık Oynayan|dokuzaylikoynayan|e
Manav Tezgâhı|manavtezgahi|t
Kerem Topal|kerem_topal54|e
İlayda Şahin|ilayda54|k
Şükrü Dağ|sukrud89|e
orçun|orcuner65|e
Emirhan Bilgin|emirhanbil_54|e
Birol Altıntaş|birola54|e
Karapürçekli Selim|karapurcekselim|e
Ayten Ateş|ayten_ates54|k
Ebru Öz|ebru5454|k
Okey Dördüncüsü|okeydorduncusu|e
Pamukova Üzümü|pamukovauzumu|t
Kaan 54|kaanellidort|e
Maraton Erol|maratonerol|e
Esin Ersoy|snersoy65|k
hasan demirtaş|hasandemirtasx54|e
Tatanga Özcan|tatangaozcan|e
Elif Bilgin|elif54|k
Atakan Arslan|atakana454|e
Eren Akbaş|eren_akbas54|e
Maraton Harun|maratonharun|e
Özge Turgut|ozgetur554|k
Ayten Pehlivan|aytenp54|k
Tatanga Kamil|tatangakamil|e
Gonca Temel|goncatemel65|k
Levent Korkut|levent_korkut5454|e
İlk Defa Maça Gelen|ilkdefamacagelen|k
Akyazılı Emel|akyaziemel|k
Korner Bayrağı|kornerbayragi|t
Hayri Yavaş|hayriyav54|e
Çark Caddesi Muhtarı|carkcaddesimuhtari|e
Koray Savaş|koraysavas5454|e
Doksan Artı Beş|doksanartibes|t
Semih Üstün|semihust5454|e
Akyazılı Fikret|akyazifikret|e
Penaltı Kaçıran Damat|penaltikacirandamat|e
Çiğdem Akdağ|cigdemakd1965|k
Canan Koçak|canan54|k
Atkım Yıkanmaz|atkimyikanmaz|t
Kumanda Bende|kumandabende|k
Stajyer Taraftar|stajyertaraftar|e
Kemal Akın|kemal_akin54|e
Samet Korkut|smtkorkut454|e
Halil Çiftçi|halilciftci5454|e
Kalp Çarpıntısı 90+5|kalpcarpintisi905|t
Yasin Bektaş|yasinb54|e
hasan|hasanka54|e
Selim Akdağ|selimakd93|e
Serdar Sarı|serdarsar54|e
Gizem Şimşek|gsimsek_54|k
Çekirdek Almayı Unuttum|cekirdekalmayiunuttum|k
Hasan Gökçe|hasan54|e
Topu Patlatan Komşu|topupatlatankomsu|k
kerem akgün|keremakgunx54|e
Direkten Dönen|direktendonen|t
Matematiksel Olarak Mümkün|matematikselolarakmumk|t
Ezgi Doğru|zgdogru54|k
Arda Yavaş|ardayavas|e
Yan Hakemin Bayrağı|yanhakeminbayragi|t
Recai Çalışkan|recaicaliskan54|e
Özgür Dayı|ozgurreis_54|e
Musa D.|musa_d54|e
Rıdvan Dinç|rdvndincsk|e
Terzi Nazmi|terzinazmi|e
Şenol Candan|scandan_sk54|e
Selçuk Gür|selcukg97|e
Berat Başaran|basaransk|e
İsa Demirci|idemircisk|e
Erdal Gürbüz|gurbuzerdal54|e
Açık Olsun Çay|acikolsuncay|t
Samet Erdem|samet_erdem|e
Hakemin Yedek Düdüğü|hakeminyedekdudugu|t
Meltem Hanım|meltemabla_54|k
İlhami Akyüz|ilhami_akyuz54|e
Metehan Topal|mthntopal65|e
Tülay Oral|tulayora97|k
Barış Alkan|baris_alkan54|e
Arifiyeli Nuri|arifiyenuri|e
Polat Uslu|uslu_54|e
Ferdi Çevik|cevikferdi5454|e
Feride Demirtaş|fdemirtas54|k
Davulcu Çırağı|davulcuciragi|e
Umut K.|umut_k54|e
gökhan|gokhanda65|e
Mustafa Gümüş|mustafag_54|e
Sapanca Alabalığı|sapancaalabaligi|t
Alper Eren|alpereren_54|e
sefa yavaş|sefayavas__54|e
Ümit Bayraktar|bayraktarumit_54|e
Turgay Avcı|turgayavcisk|e
Maraton Umut|maratonumut|e
Serdivan Yokuşu|serdivanyokusu|t
Nane Limon Tribünü|nanelimontribunu|t
Banu Tunç|banu5454|k
Kaleci Eldiveni|kalecieldiveni|t
Ozan (kombineli)|ozankombineli|e
Nazar Boncuğu 54|nazarboncugu54|t
Vedat Acar|acarvedatsk|e
Malzemeci Çantası|malzemecicantasi|t
Davut Topal|davuttopal54|e
Güney Kale Arkası|guneykalearkasi|t
İrem 54|irem54sk|k
Özcan Ceylan|ozcan5454|e
Didem Şen|sendidem_sk54|k
Mehmet D.|mehmet_d54|e
Emekli Maaşı Atkıya|emeklimaasiatkiya|e
Batuhan Özcan|batuhanozc1965|e
Fadime Balcı|fadimebal65|k
Yiğit Baş|basyigit_sk54|e
Funda Orhan|fundaosk|k
Bulvardaki Bank|bulvardakibank|t
Oğuzhan Elmas|oguzhanelmas65|e
Önder Başaran|onderbasaran454|e
İzmir'de Köfte Arayan|izmirdekoftearayan|e
Figen Gedik|figengedik_54|k
Tatanga Derya|tatangaderya|k
Vedat Baltacı|vedatbal_sk54|e
Tribünde Tanıştık|tribundetanistik|k
Tatanga Vedat|tatangavedat|e
Hasan Karaca|hkaraca954|e
Çetin Karadağ|cetink54|e
Mücahit Güler|mucahitguler75|e
Volkan 54|volkanellidort|e
Nihat 54|nihat54tr|e
Zafer Dağ|dagzafer5454|e
Yeliz Toprak|yeliz_sk54|k
Betül Gökçe|gokce88|k
Çiğdem Duran|cigdem_duran54|k
Eylül Gül|eylul_gul1965|k
Islak Çim Kokusu|islakcimkokusu|t
Tansiyonu Çıkan Amca|tansiyonucikanamca|e
Eren Bilir|rnbilirsk|e
Ebru Çakmak|ebru54|k
Muammer Ertürk|merturk_54|e
Erdal (kombineli)|erdalkombineli|e
Sezer (kombineli)|sezerkombineli|e
Şenol Çelik|celik65|e
Tribün Güneş Gözlüğü|tribungunesgozlugu|k
54. Dakika|54dakika|t
Gökay Kuş|gkus1965|e
Hakan Polat|hakanpolat254|e
Ozan 54|ozan_54_|e
Erhan Yıldız|erhan_yildizsk|e
Yiğit Durmaz|yigit_durmazsk|e
tarık çiftçi|tarikciftcix54|e
Turnikede Sıkışan|turnikedesikisan|e
Alper Bayraktar|abayraktar5454|e
Feride Gürbüz|ferideg65|k
filiz akgün|filizakgunx54|k
Yeşil Siyah Sevda 1965|yesilsiyahsevda1965|t
Arifiyeli Canan|arifiyecanan54|k
Selim Kaya|selim_kaya54|e
Ali Alkan|lalkan_54|e
Bahadır Keskin|keskinbahadir_sk54|e
Tarık Altun|tarik_altun54|e
Maraton Sedat|maratonsedat|e
Selami Akyüz|sakyuz5454|e
Söğütlülü Atakan|sogutluatakan|e
İkiz Babası Kaleci|ikizbabasikaleci|e
Onur Baltacı|onurbsk|e
Sefa Mutlu|smutlu854|e
Erdal Hancı|erdalhanci65|e
İlker Yiğit|ilkeryig54|e
Kerem Gök|keremgoksk|e
esma|esmadu_|k
Sabri Karaca|sabrikaraca5454|e
Furkan Arslan|furkanars75|e
Burak Gök|burakg54|e
Deplasman Yorgunu|deplasmanyorgunu|e
Meryem Karakoç|meryemkarakoc_sk54|k
Leblebi Tozu|leblebitozu|t
Sevgi Şahin|sevgisahin_sk54|k
İsmet Gedik|ismetgedik_sk54|e
İsmail Aktaş|aktas1965|e
Erol Gültekin|erol54|e
Sol Ayaklı Muhasebeci|solayaklimuhasebeci|e
fatih|fatihko65|e
Ergün Avcı|ergun_avcisk|e
Kürşat Akkaya|kakkaya_sk54|e
Kaynana Tribünü|kaynanatribunu|k
Ahmet Yazıcı|ahmet54|e
Yan Ağlar|yanaglar|t
Fal Kapandı Skor Çıktı|falkapandiskorcikti|k
Tatanga Güven|tatangaguven|e
Hasan Özcan|hozcan54|e
Kadir Çelik|kadircelik_sk54|e
Tansiyon Aleti|tansiyonaleti|t
Selami Ay|selamiay5454|e
Yeliz Abla|yelizabla_54|k
Gol Atan Kaleye|golatankaleye|e
Tencere Dibi Taraftar|tenceredibitaraftar|t
Tatanga Emirhan|tatangaemirhan|e
Emin Ceylan|eceylan90|e
Özgür Durmaz|ozgurdursk|e
Burak Kaplan|burakk65|e
Selçuk Topal|selcuk_topal65|e
şenol|senoldo54|e
İlyas Uysal|ilyasu65|e
Koray Taş|koray_tas54|e
Aynur Balcı|aynurbalci1965|k
Banu Çakmak|cakmakbanu1965|k
Eren Yavaş|ereny54|e
İdris Genç|idris_genc76|e
Metehan Uysal|metehanuys5454|e
Gül Üstün|gulustunsk|k
Tuğba Acar|tugba1965|k
Veysel Dursun|veyseldsk|e
Gizem Özbek|gozbek65|k
Tatanga Mesut|tatangamesut|e
Selin Üstün|ustunselin54|k
Cemal Acar|cemala65|e
Feride Uluç|fuluc54|k
Mahmut Öztürk|mozturksk|e
Patates Çuvalı Forvet|patatescuvaliforvet|t
Kaportacı Kemal|kaportacikemal|e
Maçta Kitap Okuyan|mactakitapokuyan|k
Nedim Sarı|nedim_sari54|e
Hande Özdemir|handeozdemir54|k
Furkan İnce|furkan454|e
Seneye Kesin|seneyekesin|t
Mesut Yüksel|mesutyuksel_54|e
Nesrin Turan|turan65|k
Kaynarcalı Ufuk|kaynarcaufuk|e
Taraklılı Fatih|taraklifatih|e
Çağatay (kombineli)|cagataykombineli|e
Beyza Turgut|beyza_turgut354|k
Rıdvan Deniz|ridvan_deniz54|e
Doğukan Savaş|dgknsavas_sk54|e
Megafonun Pili Bitti|megafonunpilibitti|t
Otopark Köşesi|otoparkkosesi|t
Sedat Koç|sedatkoc54|e
Bayram Deniz|bayram_deniz65|e
Fadime Temel|temelfadime|k
Oya Uysal|oyask|k
İrfan Altıntaş|ialtintas54|e
Yasin Uysal|yasinuysal|e
Ayten K.|ayten_ksk|k
Önder Aksoy|onder_aksoy91|e
Balkondan Bağıran|balkondanbagiran|e
melike|melikeay65|k
Raşit Güneş|rasitg454|e
Meltem Güven|meltem_guven54|k
Vedat Orhan|orhan1965|e
D Blok Filozofu|dblokfilozofu|e
Mesut Tosun|tosunmesut_54|e
Tuğba Esen|tugba_esen5454|k
Erenlerli Süleyman|erenlersuleyman54|e
Feride Orhan|feride54|k
Bal Kabağı|balkabagi|t
İsmet 54|ismet54tr|e
Kale Arkası Filozofu|kalearkasifilozofu|e
İkinci Top|ikincitop|t
Ergün Yavuz|ergunyavuz54|e
Metin Alkan|metinalkan54|e
Başak Ersoy|ersoybasak54|k
Sedat Ayhan|sedatayhan54|e
Lastikçi Sabri|lastikcisabri|e
Zehra Ay|zehraay54|k
Umutlu Ama Yorgun|umutluamayorgun|e
Apartman Yöneticisi 54|apartmanyoneticisi54|e
Erdinç Peker|erdincpeker54|e
Cihan Durmaz|cihandurmaz|e
Tatanga Nedim|tatanganedim|e
Tayfun Esen|tayfun_esen154|e
Ümit Akar|umitaka75|e
aykut|aykutak54|e
Almanya'dan Selam 54|almanyadanselam54|e
İrfan Dinç|irfandinc_sk54|e
Uğur Kaplan|ugurkaplan|e
Didem Köse 💚🖤|didem_kose54|k
Sevim Bayraktar|bayraktarsevim54|k
Son Dolmuş 54|sondolmus54|t
sedef|sedefak54|k
Arifiyeli Bülent|arifiyebulent54|e
Can Aslan|caslan_54|e
Arka Cam Atkısı|arkacamatkisi|t
Emekli Stoper|emeklistoper|e
Metehan Türkmen|metehanturkmen|e
Ferhat Türkmen|ferhatturkmen|e
Ahmet G.|ahmet_gsk|e
Sahte Dokuz Gerçek Taraftar|sahtedokuzgercektaraft|e
Esin Çevik|esincevik854|k
`;

/* hesapların kendini anlatışı: her satır bir hesaba düşer (SABİT hesaplarınki platform.js'de) */
export const BİO = `
Hafta içi çalışan, hafta sonu bağıran.
Kombinem var, sabrım yok.
Kahvede üçüncü masa.
Yazdıklarım işvereni bağlamaz, eşimi hiç bağlamaz.
çay, çekirdek, maraton tribünü
54 plaka, 54 numara ayakkabı. İkincisi yalan.
Deplasman yoldan sayılmaz.
Emekliyim ama taraftarlıktan emekli olunmuyor.
üniversite 3, sinir katsayısı 9
Fikrim var, bilgim yolda.
Muhasebeciyim. Puan hesabını bana bırakın.
Kötü günde de buradayım, iyi günde daha gürültülü.
Karasu'dan maça iki dolmuş, bir umut.
Burada yazdıklarımı evde söyleyemiyorum.
Serdivan, üçüncü kat, balkonda bayrak.
Sadece maç günleri ciddiyim.
Şampiyonluğu görmeden telefon değiştirmem.
DM'den kadro göndermeyin, kendi kadrom var.
Kaleciyi seven orta saha.
Halı sahada stoperim, kalbimde forvet.
Babamdan kalan atkı, dedemden kalan inat.
geyve ayvası gibi: önce ekşi, sonra alışırsın
Maçı ayakta izlerim, haberleri de.
Hendek'ten bildiriyorum, kimse sormadı.
Akyazı'dan selam, fındık isteyen yazsın.
Kafam karışık, atkım düz.
Yarım ekmek, tam sevgi.
Takip edeni takip etmem, topu takip ederim.
gece 12'den sonraki yazılarımdan sorumlu değilim
Forma numaram yok, sıra numaram var.
Sevdiğim üç şey: takım, çay, kazanılmış maç.
Esnafım. Kazanırsak indirim, kaybedersek dükkân kapalı.
Ofsaytı anlatabilirim, vaktiniz varsa.
hep aynı koltuk, hep aynı adam
Sınava çalışıyorum. Yıllardır.
Skor tahminim tutmaz, sevgim tutar.
Kabak tatlısı ve ön libero uzmanı.
Kocam maçı, ben kocamı izlerim. İkisi de sinirli.
Ferizli'de oturur, tribünde yaşar.
Bu hesap maç sonuçlarından etkilenir.
Eski kaptan. Mahalle takımı. Üç maç.
Çok konuşurum, hakkım yok ama konuşurum.
Hoca okuyorsan: selam.
Kedim, takımım, faturalarım.
Arifiye istasyonunda doğdum gibi bir şey.
yazım hatası yoktur, şive vardır
İki çocuk babası, on bir oyuncu dostu.
Kalemim yok, ekran görüntüm var.
Takım elbiseyle maça gelen tek kişi.
Sapanca'da balık, stadyumda ses.
Oğlum bu hesabı görmesin.
Matematik öğretmeni. Averajı ben anlatırım.
Hayatım prova, maç günü sahne.
Kaynarca'dan maça gelir, dönüşte uyur.
pozitif düşünür, negatif yazarım
Umut fakirin ekmeği, bizim yarım ekmek köfte.
Bağlama çalar, davula karışmaz.
Kimseye kırgın değilim. Hakeme biraz.
Yağmurda şemsiyesiz, tribünde yelpazesiz.
Arabada marş, evde sessizlik.
Taraklı sessizdir, ben değilim.
Şoförüm. Korna benden, skor sizden.
Sadece okurum diyordum, olmadı.
`;
