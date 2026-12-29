/* Futbol Ustası: maç ekranının telefonda saklanan ayarları. Kariyer ve Mazi aynı ayarı kullanır; Ayarlar'dan da maçın mola ekranından da değişir. */
/* L: seçenekler, v: hiç seçilmediyse geçerli olan (yoksa ilki) */
const T = { isim: { k: 'futbolustasi-isim', ad: 'Oyuncu isimleri', i: 'kisiler', L: [['hepsi', 'Hepsi'], ['tek', 'Yalnız sende']] }, harita: { k: 'futbolustasi-harita', ad: 'Küçük harita', i: 'harita', L: [['açık', 'Açık'], ['kapalı', 'Kapalı']] },
  hız: { k: 'futbolustasi-oyunhizi', ad: 'Oyun hızı', i: 'hizli', L: [['yavaş', 'Yavaş'], ['normal', 'Normal'], ['hızlı', 'Hızlı'], ['çok', 'Çok hızlı']], v: 'normal', alt: 'maçın akışı' },
  /* savunmada seçili oyuncu: oto topa en yakın olana hep geçer · yarı çubuk basılıyken geçmez · elle yalnız Oyuncu değiş tuşuyla geçer */
  seçim: { k: 'futbolustasi-secim', ad: 'Oyuncu seçimi', i: 'degis', L: [['oto', 'Otomatik'], ['yarı', 'Yarı oto'], ['elle', 'Elle']], v: 'yarı', alt: 'savunmada' } };
export const TERCİH = T;
export const tercih = a => { try { const v = localStorage.getItem(T[a].k); if (T[a].L.some(q => q[0] == v)) return v; } catch {} return T[a].v || T[a].L[0][0]; };
export const tercihYaz = (a, v) => { try { localStorage.setItem(T[a].k, v); } catch {} return v; };
/* sıradaki seçenek ve ekranda yazan hâli */
export const tercihDön = a => { const L = T[a].L, i = L.findIndex(q => q[0] == tercih(a)); return tercihYaz(a, L[(i + 1) % L.length][0]); };
export const tercihYazı = a => `${T[a].ad}: ${T[a].L.find(q => q[0] == tercih(a))[1].toLocaleLowerCase('tr')}`;
