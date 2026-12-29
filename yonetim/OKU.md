# Dijital tribün yönetim paneli

Adres: https://sakaryadangundem.github.io/futbol-ustasi/yonetim/ (oyundan bağlantı verilmez, arama motorlarına kapalı)

- Yetki sayfada değil Firestore kurallarındadır (`../firebase/firestore.rules`, `yonetici()`). Depodaki dosyada `@@OZET@@` yer tutucudur ve öyle kalmalı: panelin kurulum ekranı şifreden türetilen anahtarın özetini yazıp kuralları kopyalatır, proje sahibi Firebase'e yapıştırır. `kur.sh` depodaki hâli yayınlar, yani panel girişini kapatır; sonra kurulum yeniden yapılır.
- `panel.js` ekran ve işler, `isim.js` rastgele adlar, `koltuk.js` koltuk düzeninin özeti (stad.js'deki düzen değişirse yenilenir), `../adsuz.js` ad süzgeci (stad.js ve kurallarla aynı kalmalı).
- `ekli/{id}`: panelden eklenenler, `{t, b, k:{yer:ad}}`. Oyun okumaz; gerçek ziyaretçiden ayırmak ve topluca kaldırmak için. `kisi/{uid}.e`: engellenen kişinin adı.
- `fb.js`, `fb.src.js`'den derlenir: `npx esbuild fb.src.js --bundle --format=esm --minify --target=safari15 --legal-comments=eof --outfile=fb.js` (npm: firebase 13).
- Anılar: `../mazi/anipanel.js` kartları çizer, taslaktaki deneme de aynı dosyayı kullanır. `ani/{uid}` onay bekleyen anı (yalnız yazanı ve yönetici okur), `duvar/son` ve `duvar/{1..n}` kabul edilenler (herkes okur). `son` 40'ı geçince eski 20 anı yeni sayfaya ayrılır. Yazanı engellemek belgeyi `{e: ad, t}` yapar.
- Sıralama: `lig/hepsi` ve `lig/{sezon}` Mazi liginde bir sezonda en çok puan toplayanlar (`../mazi/puankayit.js`), her liste tek belge ve en çok 100 satır. Kişi yalnız kendi satırını yazar, kurallar puanın galibiyet ve beraberlikle tutmasına bakar. Hesap oyuncunun telefonunda yapıldığı için uydurma satır tamamen önlenemez: buradan kaldırılır, `ligengel/{uid}` ile engellenir.
