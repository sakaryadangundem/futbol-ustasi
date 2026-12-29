/* Tribün besteleri ve sırası: kariyer de efsane maçı da aynı sırayı kullanır */
/* besteler: kullanıcının gönderdiği tribün kayıtları, [ses/ içindeki dosya numarası, adı]. 14 numara (küfürlü) kullanıcının isteğiyle kaldırıldı; deprem bestesinin ilk 23 saniyesi var */
export const BESTE = [[1, 'Bizim için ölümüne saldır Sakarya'], [2, 'Her maçında bu taraftarınla'], [3, 'Tek sevdamız var onun adı Sakarya'], [4, 'Aklımızda bir tek sen'], [5, 'Deprem bestesi'], [6, 'Ne Cimbom Fener'], [7, 'Büyüksün kupalar yakışır sana'], [8, 'Dayanamaz bu yürek'], [9, 'Haram mı bize mutluluklar?'], [10, 'Şampiyon olsun Sakaryamız'], [11, 'Koskoca bir şehir seninle yaşıyor'], [12, 'Her zaman her yerde en büyük sen değil misin?'], [13, 'Uğruna çekildi bunca acı'], [15, 'Sevdik seni vazgeçmedik'], [16, 'Burası Adapazar!'],
  [18, 'Hayatımın en son noktası'], [19, 'Burası Sakarya'], [20, 'Tatangalar oley'], [21, 'Senin sevginle geldik'], [22, 'Bu kentte olsa da büyük depremler'], [23, 'Haydi bastır şanlı Sakarya'], [24, 'Haydi bastır şanlı Sakarya (kısa)'], [25, 'Hep pres tam pres 90 dakika'], [26, '54. dakika üçlüsü'],
  [27, 'Ben bilmezdim sevmeyi'], [28, 'Ne paraya ne de manitaya'], [29, 'Uğruna'], [30, 'İnanıyoruz Vazgeçmiyoruz'], [31, 'Tek Sevdamız Var']];
/* "Haram mı bize mutluluklar" yalnız maçta geriye düşünce çalar: geriye düşülünce hemen, sonra her üç bestede bir. Öteki zamanlarda listede yoktur */
/* üçlü sıraya girmez, her maçın 54. dakikasında söylenir */
export const HARAM = 8; const ÜÇLÜ = BESTE.findIndex(b => b[0] == 26); let sıra = [], ara = 0;
/* a: beste kutusu (ses.js) */
export const sonraki = (a, geride = false) => { if (geride && ara <= 0) { a.no = HARAM; ara = 2; } else { ara--; if (!sıra.length) sıra = BESTE.map((_, i) => i).filter(i => i != HARAM && i != ÜÇLÜ).sort(() => Math.random() - .5); a.no = sıra.pop(); } a.koy(BESTE[a.no][0], sıra.length ? BESTE[sıra.at(-1)][0] : 0); };
export const üçlü = a => { a.no = ÜÇLÜ; a.koy(BESTE[ÜÇLÜ][0], sıra.length ? BESTE[sıra.at(-1)][0] : 0); }, araSıfır = () => (ara = 0);
