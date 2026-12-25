/* Sakaryaspor Kariyer: takımdan haberler (moral) ve maç sonu röportajı. Olayların hepsi oyunun uydurmasıdır. */
import { BİZ, zarla, moral, moralEkle, durum } from './lig.js';
import { işlem, ÖLÇÜ, para, yuv } from './pazar.js';

const seçR = (r, L) => L[(r() * L.length) | 0];
/* et: o = o oyuncunun morali, t = bütün takım, p = bütçe (2. Lig ölçüsüyle milyon ₺), en = o oyuncunun enerjisi.
   seç: cevap verilebilen olaylar. boş: cevap verilmezse olacak olan. kim: hangi oyuncular */
const OLAY = [
  { k: 'maaş', ağ: 1.6, ik: 'para', b: 'Maaşlar gecikti', m: 'Bu ayın maaşları hesaplara yatmadı. Soyunma odasında kimsenin yüzü gülmüyor.', seç: [['Hemen öde', { p: -2, t: 4 }, 'Paralar yattı, takım rahatladı.'], ['Yemek ısmarla, haftaya öde', { p: -.3, t: -3 }, 'Yemek güzeldi ama herkes hesabına bakıyor.'], ['Bekleyecekler', { t: -8 }, 'Takım bu cevaba bozuldu.']], boş: 2 },
  { k: 'eksik', ik: 'para', b: 'Eksik yatan maaş', m: o => `${o}, maaşının eksik yattığını söylüyor. Muhasebe "bir sıfır unutulmuş" dedi.`, seç: [['Farkı hemen yatır', { p: -.25, o: 8 }, 'Mesele kapandı.'], ['Ay sonunu beklesin', { o: -14, t: -1 }, 'Antrenmana suratı asık çıktı.']], boş: 1 },
  { k: 'lastik', ağ: 1.3, ik: 'lastik', b: 'Lastik patladı', m: o => `${o} antrenmana gelirken arabasının lastiği patladı. Stepneye baktı, o da patlakmış.`, et: { o: -11, t: -1 } },
  { k: 'saç', ik: 'yüz2', b: 'Yeni saç modeli', m: o => `${o} saçını kestirdi. Soyunma odası üç gündür başka bir şey konuşmuyor.`, seç: [['"Yakışmış" de', { o: 8 }, 'Aynaya bir daha baktı, keyfi yerine geldi.'], ['Sen de takıl', { o: -7, t: 3 }, 'Takım güldü, o gülmedi.']], boş: 0 },
  { k: 'kedi', ik: 'yüz3', b: 'Tesisin kedisi', m: o => `Tesislerin kedisi ${o} için ayrılan dolapta uyuyakaldı. Kimse uyandırmaya kıyamadı.`, et: { o: 6, t: 2 } },
  { k: 'masa', ik: 'yüz3', b: 'Masa tenisi turnuvası', m: o => `Sahayı su basınca takım içeride masa tenisi oynadı. Şampiyon ${o}. Üç gündür herkese anlatıyor.`, et: { o: 9, t: 2 } },
  { k: 'klima', ik: 'lastik', b: 'Otobüsün kliması', m: 'Takım otobüsünün kliması bozuldu, düğmesi yalnız en sıcakta çalışıyor. Herkes terli.', seç: [['Tamir ettir', { p: -.15, t: 2 }, 'Klima artık serin.'], ['Camı açsınlar', { t: -4 }, 'Rüzgârdan kimse uyuyamadı.']], boş: 1 },
  { k: 'müzik', ik: 'ses', b: 'Aynı şarkı', m: o => `${o} soyunma odasında aynı şarkıyı dokuzuncu kez açtı. Takım isyan etti.`, seç: [['Hoparlörü al', { o: -8, t: 3 }, 'Odada sessizlik, herkes mutlu. Biri hariç.'], ['Çalmaya devam etsin', { o: 6, t: -2 }, 'Onuncu kez çalıyor.']], boş: 1 },
  { k: 'alarm', ik: 'sure', b: 'Antrenmana geç kaldı', m: o => `${o} sabah antrenmanını kaçırdı. Alarmı sabah 8 yerine akşam 8'e kurmuş.`, seç: [['Para cezası kes', { p: .05, o: -10, t: 1 }, 'Ceza kesildi, alarm düzeltildi.'], ['Bu seferlik geç', { o: 4, t: -2 }, 'Ötekiler "bize niye yok" dedi.']], boş: 1 },
  { k: 'resim', ik: 'yüz3', b: 'Çocuklardan resim', m: o => `Bir ilkokul sınıfı ${o} için resim çizip göndermiş. Hepsini dolabına astı.`, et: { o: 11, t: 2 } },
  { k: 'kabak', ik: 'yüz3', b: 'Kabak tatlısı', m: 'Tesislerin aşçısı kabak tatlısı yaptı. İki tepsi on dakikada bitti.', et: { t: 5 } },
  { k: 'köfte', ik: 'yüz2', b: 'Islama köfte', m: o => `${o} ıslama köfteyi fazla kaçırdı. Antrenmanda koşmaktan çok yürüdü.`, et: { o: 3, en: -14, t: 0 } },
  { k: 'baskı', ik: 'kadro', b: 'Forma baskısı', m: o => `${o} formasındaki ismi ters basılmış. Malzemeci "modern oldu" dedi.`, et: { o: -7, t: 1 } },
  { k: 'çarşı', ik: 'yüz3', b: 'Çarşıda ilgi', m: o => `${o} Çark Caddesi'nde ekmek almaya çıktı, iki saat fotoğraf çektirdi. Ekmek kalmamış ama keyfi yerinde.`, et: { o: 9 } },
  { k: 'boşkale', ik: 'yüz2', b: 'Boş kale', m: o => `${o} antrenmanda boş kaleye atamadı. Videosu takım grubunda dönüyor.`, seç: [['Videoyu sildir', { o: 5, t: -1 }, 'Video silindi. Yedeği duruyor.'], ['Sen de gül geç', { o: -8, t: 3 }, 'Takım eğlendi, o bozuldu.']], boş: 1 },
  { k: 'esnaf', ik: 'para', b: 'Esnaftan destek', m: 'Çarşı esnafı aralarında para toplayıp kulübe destek oldu.', et: { p: .8, t: 3 } },
  { k: 'fatura', ik: 'para', b: 'Su faturası', m: 'Birisi tesislerde duşu açık unutmuş. Fatura geldi.', et: { p: -.3, t: -1 } },
  { k: 'pembe', ik: 'kadro', b: 'Pembe eşofmanlar', m: 'Çamaşırhanede bir kırmızı çorap her şeye yetmiş: bütün eşofmanlar pembe çıktı.', seç: [['Yenisini al', { p: -.25, t: 1 }, 'Yeni eşofmanlar geldi.'], ['Böyle çıkın', { t: 4 }, 'Takım gülmekten ısınamadı.']], boş: 1 },
  { k: 'navi', ik: 'yolda', b: 'Navigasyon', m: o => `${o} navigasyona güvenip tesis yerine Sapanca'ya gitmiş. Kahvaltı yapıp dönmüş.`, et: { o: 5, t: 1 } },
  { k: 'krampon', ik: 'mac', b: 'Uğurlu krampon', m: o => `${o} uğurlu kramponlarını evde unuttu. Yenileri her adımda gıcırdıyor.`, et: { o: -8 } },
  { k: 'tartışma', iki: 1, ik: 'yüz1', b: 'Antrenmanda tartışma', m: (o, p) => `${o} ile ${p} çift kalede "kornerdi, değildi" diye tartıştı. Hâlâ konuşmuyorlar.`, seç: [['İkisini barıştır', { o: 3, i: 3, t: 1 }, 'El sıkıştılar. Kornerdi.'], ['İkisine de tur attır', { o: -9, i: -9, t: 1 }, 'On tur attılar, yine konuşmuyorlar.']], boş: 1 },
  { k: 'yedek', ağ: 1.8, ik: 'yüz1', b: 'Forma istiyor', kim: (o, i, d) => !d.onbir.includes(i) && o.g >= 62 && !o.ceza, m: o => `${o} odana geldi: "Hocam, ben ne zaman oynayacağım?"`, seç: [['"Sıradaki maçta varsın"', { o: 12, söz: 1 }, 'Sevinerek çıktı. Oynatmazsan çok bozulur.'], ['"Çalış, sıra gelir"', { o: -3 }, 'Başını sallayıp çıktı.'], ['"Karar benim"', { o: -13, t: -1 }, 'Kapıyı biraz sert kapattı.']], boş: 1 },
  { k: 'baklava', kazandı: 1, ik: 'yüz3', b: 'Taraftardan baklava', m: 'Galibiyetten sonra taraftarlar tesislere baklava getirdi. Diyetisyen görmeden bitti.', et: { t: 5 } },
  { k: 'suskun', kayıp: 1, ağ: 1.6, ik: 'yüz1', b: 'Suskun soyunma odası', m: 'Son mağlubiyetten beri kimse konuşmuyor.', seç: [['Takımı topla, konuş', { t: 5 }, 'Konuşma işe yaradı.'], ['Bir gün izin ver', { t: 3, enT: 8 }, 'Dinlenip geldiler.'], ['Çift antrenman yaptır', { t: -5, puan: 2 }, 'Takım yoruldu ama iki antrenman puanı kazandın.']], boş: 2 },
];
/* yeni haftanın olayı; her hafta olmaz */
export function olayÇek(d, fark = null) {
  const r = zarla(d); if (d.olay) olayBitir(d, OLAY.find(e => e.k == d.olay.k)?.boş ?? 0); if (r() > .5) return null;
  const son = d.sonOlay || (d.sonOlay = []), L = OLAY.filter(e => !son.includes(e.k) && (!e.kazandı || fark > 0) && (!e.kayıp || fark < 0) && !(e.k == 'maaş' && (d.gün || 0) < 3)), top = L.reduce((a, e) => a + (e.ağ || 1), 0); let x = r() * top, e = L.find(q => (x -= q.ağ || 1) < 0) || L[0];
  const K = d.kadro.map((o, i) => [o, i]).filter(([o, i]) => (e.kim ? e.kim(o, i, d) : 1) && !/^Altyapıdan/.test(o.ad)), kişi = typeof e.m == 'function'; if (kişi && K.length < 2) return null;
  const a = kişi ? seçR(r, K)[0] : null, b = e.iki ? seçR(r, K.filter(([o]) => o != a))[0] : null; son.push(e.k); if (son.length > 11) son.shift();
  const q = { k: e.k, b: e.b, ik: e.ik, m: kişi ? e.m(a.ad, b?.ad) : e.m, o: a?.id, i: b?.id }; d.olay = q; if (!e.seç) { q.son = uygula(d, q, e.et); q.bitti = 1; } else q.seç = e.seç.map(([ad, et]) => ({ ad: ad + (et.p < 0 ? ` (${para(-et.p * 1e6 * ÖLÇÜ(d))})` : ''), yok: et.p < 0 && d.kasa < -et.p * 1e6 * ÖLÇÜ(d) })); return q;
}
export function olayBitir(d, n) { const q = d.olay, e = OLAY.find(x => x.k == q?.k); if (!q || q.bitti || !e?.seç) { d.olay = null; return; } const [, et, söz] = e.seç[n]; q.son = uygula(d, q, et); q.söz = söz; q.bitti = 1; delete q.seç; return q; }
const işaret = x => (x > 0 ? '+' : '−') + Math.abs(Math.round(x));
/* etkiyi uygular, ekranda gösterilecek kısa özetleri döndürür: [yazı, iyi mi] */
export function uygula(d, q, et) {
  const L = [], kişi = id => d.kadro.find(o => o.id == id), tek = (id, x) => { const o = kişi(id); if (o && x) { moralEkle(o, x); L.push([`${o.kısa} moral ${işaret(x)}`, x > 0]); } }; tek(q.o, et.o); tek(q.i, et.i);
  if (et.t) { for (const o of d.kadro) if (o.id != q.o || !et.o) moralEkle(o, et.t); L.push([`Takım moral ${işaret(et.t)}`, et.t > 0]); }
  if (et.p) { const x = yuv(et.p * 1e6 * ÖLÇÜ(d)); işlem(d, q.b || 'Kulüp gideri', x); L.push([`Bütçe ${x > 0 ? '+' : '−'}${para(Math.abs(x))}`, x > 0]); }
  if (et.en) { const o = kişi(q.o); if (o) { o.en = Math.max(30, o.en + et.en); L.push([`${o.kısa} enerji ${işaret(et.en)}`, et.en > 0]); } } if (et.enT) for (const o of d.kadro) o.en = Math.min(100, o.en + et.enT); if (et.puan) { d.puan += et.puan; L.push([`Antrenman +${et.puan}`, true]); } if (et.söz) d.söz = { id: q.o }; return L;
}
/* "sıradaki maçta varsın" sözü: tutulmazsa oyuncu bozulur */
export function sözBak(d, oynayan) { const s = d.söz; if (!s) return null; delete d.söz; const o = d.kadro.find(q => q.id == s.id); if (!o) return null; const oy = oynayan.some(i => d.kadro[i] == o); moralEkle(o, oy ? 6 : -18); return oy ? `${o.kısa} sözünü tuttuğun için mutlu.` : `${o.kısa} oynatmadığın için çok bozuldu.`; }

/* ---------- Röportaj ----------
   Cevapları kullanıcı teknik direktör olarak verir. et: t = takım, o = sorulan oyuncu; g = gazete başlığı */
const S = [
  { ko: c => c.büyük && c.fark > 0, m: 'Hocam, sezonun en önemli maçlarından birini kazandınız. Ne söylersiniz?', c: [['Bu galibiyet taraftarın.', { t: 6 }, 'Büyük galibiyet tribüne armağan'], ['Rakibi hiç zorlanmadan yendik.', { t: 3 }, 'Maç sonrası iddialı sözler'], ['İşimizi yaptık, sıradaki maça bakalım.', { t: 2 }, 'Kazandı, sevinmeyi erteledi']] },
  { ko: c => c.büyük && c.fark < 0, m: 'Hocam, çok önemli bir maçı kaybettiniz. Taraftar üzgün, ne diyeceksiniz?', c: [['Hesabı bana sorsunlar, oyuncularıma değil.', { t: 5 }, 'Sorumluluğu üstlendi'], ['Bu oyunla kazanamazdık.', { t: -6 }, 'Takımına yüklendi'], ['Daha hiçbir şey bitmedi, önümüzde maçlar var.', { t: 2 }, 'Pes etmek yok']] },
  { ko: c => c.fark >= 3, m: 'Farklı kazandınız. Bu takım şampiyon olur mu?', c: [['Olacağız, kimse bizi durduramaz.', { t: 4 }, 'Şampiyonluğu ilan etti'], ['Maç maç gidiyoruz.', { t: 2 }, 'Ayakları yerden kesilmedi'], ['Daha iyi oynayabilirdik.', { t: -3 }, 'Farkı bile beğenmedi']] },
  { ko: c => c.fark > 0, m: 'Galibiyetin sırrı neydi hocam?', c: [['Çocuklar hafta boyunca çok çalıştı.', { t: 4 }, 'Övgü oyunculara'], ['Taktiğim tuttu.', { t: -2 }, 'Kendini övdü'], ['Sırrı ıslama köfte.', { t: 3 }, 'Galibiyetin sırrı ıslama köfte']] },
  { ko: c => c.fark > 0 && c.golcü, m: c => `${c.golcü.ad} bugün gol attı. Onun için ne söylersiniz?`, c: [['Takımın en önemli oyuncularından.', { o: 9 }, 'Golcüsüne sahip çıktı'], ['Gol attı ama bir de kaçırdıkları var.', { o: -6, t: 1 }, 'Golcüsüne ince ayar'], ['Golü takım attı, o dokundu.', { o: -1, t: 3 }, 'Takım oyununu övdü']] },
  { ko: c => c.fark == 0, m: 'Beraberlik sizi mutlu etti mi?', c: [['Bir puan bir puandır.', { t: 2 }, 'Bir puana razı'], ['İki puan bıraktık, kızgınım.', { t: -3 }, 'Kaçan iki puana kızdı'], ['Oyundan memnunum, goller gelir.', { t: 3 }, 'Oyunu beğendi']] },
  { ko: c => c.fark <= -3, m: 'Ağır bir yenilgi. Ne oldu bu takıma?', c: [['Suç bende. Haftaya başka bir takım izlersiniz.', { t: 5 }, 'Suçu üstlendi'], ['Oyuncularım sahaya çıkmamış gibiydi.', { t: -8 }, 'Takımına çok kızdı'], ['Böyle günler olur, unutup devam edeceğiz.', { t: 1 }, 'Sayfayı kapattı']] },
  { ko: c => c.fark < 0, m: 'Bu yenilgiden sonra takıma ne söylediniz?', c: [['Başınızı kaldırın, dedim.', { t: 4 }, 'Takımını ayağa kaldırdı'], ['Hiçbir şey. Yüzümden anladılar.', { t: -4 }, 'Soyunma odasında buz gibi hava'], ['Hakemi sormayın yeter.', { t: 1 }, 'Hakem sorusuna imalı cevap']] },
  { ko: c => c.lider, m: 'Ligin zirvesindesiniz. Baskı hissediyor musunuz?', c: [['Zirve bize yakışıyor.', { t: 4 }, 'Zirvede kendinden emin'], ['Baskıyı ben alırım, onlar oynasın.', { t: 5 }, 'Baskıyı üstüne aldı'], ['Daha hiçbir şey kazanmadık.', { t: 0 }, 'Erken sevinmek yok']] },
  { ko: c => c.madde, m: 'Sahaya yabancı madde atıldı, maç durdu. Ne düşünüyorsunuz?', c: [['Taraftarımızdan rica ediyorum: atmayın.', { t: 2 }, 'Tribüne sağduyu çağrısı'], ['Oyunu soğuttu, işimizi zorlaştırdı.', { t: 0 }, 'Duran oyuna tepki'], ['Ben yalnız futbolu konuşurum.', { t: 1 }, 'Soruyu geri çevirdi']] },
  { ko: c => c.moral < 50, m: 'Takımın morali düşük görünüyor. Bir sorun mu var?', c: [['Aile gibiyiz, aşarız.', { t: 5 }, '"Biz bir aileyiz"'], ['Evet, işini yapmayan var.', { t: -7 }, 'Soyunma odasında çatlak iddiası'], ['Siz öyle görüyorsunuz.', { t: 0 }, 'İddiaları reddetti']] },
  { ko: c => c.gencler, m: c => `${c.gencler.ad} gün geçtikçe gelişiyor. Geleceğini nasıl görüyorsunuz?`, c: [['Çok büyük oyuncu olacak.', { o: 9 }, 'Genç yıldıza övgü'], ['Daha çok ekmek yemesi lazım.', { o: -3, t: 1 }, 'Gence sabır mesajı'], ['Onu satın almak isteyen arasın.', { o: -8 }, 'Gence transfer kapısı']] },
  { ko: () => 1, m: 'Transfer yapacak mısınız hocam?', c: [['Bu kadroya güveniyorum.', { t: 4 }, 'Kadrosuna güveniyor'], ['Eksik yerler var, bakıyoruz.', { t: -2 }, 'Transfer geliyor'], ['Bütçeyi yönetime sorun.', { t: 0 }, 'Topu yönetime attı']] },
];
export function röportaj(d, { fark, büyük, gol = [], madde = false, zorunlu = false }) {
  const r = zarla(d); if (!zorunlu && !büyük && r() > .6) return []; const g = {}; for (const i of gol) g[i] = (g[i] || 0) + 1; const gi = Object.keys(g).sort((a, b) => g[b] - g[a])[0], golcü = gi != null ? d.kadro[gi] : null, L = d.aşama == 'lig' && d.hafta >= 4 ? durum(d) : null, gn = d.kadro.filter((o, i) => d.onbir.includes(i) && o.yaş <= 22 && o.pot - o.g > 4 && o != golcü);
  const c = { fark, büyük: !!büyük, golcü, madde, lider: L && L[0].t == BİZ, moral: moral(d), gencler: gn.length && r() < .5 ? seçR(r, gn) : null }, son = d.sonSoru || (d.sonSoru = []);
  const U = S.map((s, i) => ({ s, i })).filter(({ s, i }) => s.ko(c) && !son.includes(i)); if (!U.length) return []; const L2 = [U[0]], baş = U.slice(1).filter(u => u.i > 7 || u.i == 4); if (baş.length && (büyük || r() < .45)) L2.push(seçR(r, baş));
  return L2.map(({ s, i }) => { son.push(i); if (son.length > 5) son.shift(); const o = s.m === S[4].m ? golcü : s.m === S[11].m ? c.gencler : null; return { b: 'Röportaj', m: typeof s.m == 'function' ? s.m(c) : s.m, o: o?.id, c: s.c }; });
}
export const cevapla = (d, q, n) => { const [, et, g] = q.c[n]; return { son: uygula(d, q, et), g }; };
