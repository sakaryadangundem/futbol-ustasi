/* Ziyaret sayacı (yalnız yayındaki sitede). Çerez yok, isim yok; sayılar futbol-ustasi.goatcounter.com adresindeki kendi paneline gider (Sıfırdan Sakarya'nınki ayrı: sakaryadangundem.goatcounter.com).
   git: o ziyarette girilen bölüm (GoatCounter aynı kişiyi birkaç saat içinde bir kez sayar). bir: başarım, bir tarayıcıda ömür boyu bir kez sayılır.
   Sıfırdan Sakarya aynı adreste (github.io) durduğu için cihazdaki kayıtlar "fu2-" ile başlar; "fu-" iki oyunun aynı panelde olduğu ilk saatlerden kalma, kullanılmaz */
(() => {
  const A = 'fu2-sayac-', oku = k => { try { return localStorage.getItem(k); } catch { return null; } }, koy = (k, v) => { try { localStorage.setItem(k, v); } catch { /* gizli sekme: yalnız bu ziyaret */ } }, nesne = s => { try { return JSON.parse(s); } catch { return null; } };
  const kuyruk = [], sayıldı = new Set();
  /* GoatCounter saniyede birkaç istekten fazlasını geri çevirir: sıradakiler 600 ms arayla gider */
  setInterval(() => { if (!kuyruk.length || !window.goatcounter?.count) return; const [p, t, tek] = kuyruk.shift(); try { goatcounter.count({ path: p, title: t, event: true }); if (tek) koy(A + p, '1'); } catch { /* sayaç oyunu durdurmaz */ } }, 600);
  const ekle = (p, t, tek) => { if (sayıldı.has(p) || tek && oku(A + p)) return; sayıldı.add(p); kuyruk.push([p, t, tek]); }, git = (p, t) => ekle(p, t, false);
  const bir = (p, t) => { ekle(p, t, true); };

  /* ---------- Dokunuşlar ---------- */
  let bölümde = false;
  const DÜĞME = {
    ilkK: () => { bölümde = true; git('kariyer', 'Kariyer’e giren'); }, ilkS2: () => { bölümde = true; git('stadyum', 'Stadyumu gez’e giren'); },
    ilkO: () => git('ogretici', 'Öğreticiyi açan'), ogr: () => git('ogretici', 'Öğreticiyi açan'), ogrB: () => git('ogretici', 'Öğreticiyi açan'),
    bas: () => bir('pankart', 'Stadyum: pankart boyayıp asan'), bal: () => bir('bilet', 'Stadyum: gişeden bilet alan'), hepsi: () => bir('beste', 'Stadyum: beste çalan'),
    /* maç önünün tek düğmesi, yazısı işe göre değişir */
    yap: b => { if (b.textContent == 'Isır') bir('kofte', 'Stadyum: köfte ekmek yiyen'); if (b.textContent == 'Kaşıkla') bir('pilav', 'Stadyum: Tatanka pilav yiyen'); if (b.textContent == 'Biletini okut, gir') bir('turnike', 'Stadyum: turnikeden geçen'); },
  };
  const YER = { tarih: ['tarihce', 'Tarihçeyi açan'], walk: ['mac-onu', 'maç önünde yürüyen'], kamp: ['toplanma', 'toplanma yerine giden'], drum: ['davul-kulesi', 'davul kulesine çıkan'], oyn: ['futbolcu', 'futbolcu olup sahaya çıkan'], pen: ['penalti', 'penaltı atmaya inen'] };
  const ŞOV = { gala: ['koreografi', 'koreografi açan'], kart: ['koreografi', 'koreografi açan'], atki: ['atki', 'atkı şovu yapan'], elmesale: ['mesale', 'meşale yakan'], mesale: ['mesale', 'meşale yakan'], telefon: ['telefon-isigi', 'telefon ışıklarını açan'], uclu: ['uclu', '54. dakika üçlüsünü çektiren'], bayrak: ['bayrak', 'bayrak sallayan'] };
  document.addEventListener('click', e => {
    const b = e.target.closest?.('button'); if (!b || b.disabled) return; DÜĞME[b.id]?.(b); const v = b.dataset.v || (b.closest('#git') && b.textContent == 'Toplanma yeri' ? 'kamp' : undefined), y = b.closest('#places, #git') ? YER[v] : b.closest('#show') ? ŞOV[v] : null;
    if (y) bir(y[0], 'Stadyum: ' + y[1]); if (b.closest('#beste')) bir('beste', 'Stadyum: beste çalan'); if (v == 'dig' && b.closest('#mode')) git('dijital-tribun', 'Dijital tribüne giren');
  }, true);

  /* ---------- Kariyer: kayıttan okunur, kayıt değişmedikçe bakılmaz ---------- */
  const BİZ = 'Sakaryaspor'; let ham = null;
  function kariyer() {
    const y = nesne(oku('futbolustasi-mac')); if (y && !y.t) /* t: maç tahtasından izlenen */ bir('mac-oynayan', 'Kariyer: maçı kendi oynayan');
    const s = oku('futbolustasi-kariyer'); if (!s || s === ham) return; ham = s; const d = nesne(s); if (!d?.kadro?.length) return;
    bir('kariyer-kuran', 'Kariyer: kariyer kuran'); const G = d.geçmiş || [], K = d.kupa?.geçmiş || [];
    const lig = (d.haftalar || []).flatMap((h, i) => { const j = h.findIndex(m => m.includes(BİZ)), r = d.sonuç?.[i]?.[j]; return r ? [h[j][0] == BİZ ? r[0] - r[1] : r[1] - r[0]] : []; });
    if (lig.some(f => f > 0) || K.some(k => k.geç) || G.some(g => g.son == 'çıktı')) bir('ilk-galibiyet', 'Kariyer: ilk galibiyetini alan');
    if (lig.length + K.length >= 10 || G.length) bir('10-mac', 'Kariyer: 10 maçı geçen');
    if (d.işlem?.some(x => /\((bonservis|kiralık)\)$/.test(x.ad))) bir('transfer', 'Kariyer: transfer yapan');
    if (d.kupa?.bitti == 'kazandı') bir('kupa', 'Kariyer: Türkiye Kupası’nı kazanan');
    if (G.length || d.aşama == 'bitti') bir('sezon', 'Kariyer: sezonu bitiren');
    if (G.some(g => g.son == 'çıktı')) bir('yukselen', 'Kariyer: bir üst lige çıkan'); if (d.lig == 's') bir('super-lig', 'Kariyer: Süper Lig’e çıkan'); if (G.some(g => g.son == 'şampiyon')) bir('sampiyon', 'Kariyer: Süper Lig şampiyonu olan');
  }

  /* ---------- Beş saniyede bir ---------- */
  const SÜRE = [[300, '5-dakika', '5 dakika kalan'], [1200, '20-dakika', '20 dakika kalan'], [3600, '60-dakika', '1 saat kalan']]; let sn = 0; try { sn = +sessionStorage.getItem(A + 'sn') || 0; } catch { /* kayıt kapalı */ } /* "İlk ekran" sayfayı yeniler, süre sekme boyunca birikir */
  function bak() {
    if (document.hidden || !bölümde) return; sn += 5; try { sessionStorage.setItem(A + 'sn', sn); } catch { /* kayıt kapalı */ } for (const [s, p, t] of SÜRE) if (sn >= s) bir(p, t);
    const y = nesne(oku('stad54-dijital')); if (y) y.yer < 0 ? bir('davulcu', 'Dijital tribün: davulcu yeri alan') : bir('koltuk', 'Dijital tribün: koltuk alan');
    if (document.querySelector('#trn button:last-child[aria-current]')) bir('tarihce-sonu', 'Stadyum: Tarihçeyi sonuna kadar izleyen');
    kariyer(); const n = BAŞARIM.filter(p => sayıldı.has(p) || oku(A + p)).length; if (n >= 10) bir('10-basarim', '10 başarım açan'); if (n >= 20) bir('20-basarim', '20 başarım açan');
  }
  const BAŞARIM = ['pankart', 'bilet', 'beste', 'kofte', 'pilav', 'turnike', ...Object.values(YER).map(y => y[0]), ...new Set(Object.values(ŞOV).map(y => y[0])), 'tarihce-sonu', 'koltuk', 'davulcu', 'mac-oynayan', 'ilk-galibiyet', '10-mac', 'transfer', 'kupa', 'sezon', 'yukselen', 'super-lig', 'sampiyon'];
  setInterval(() => { try { bak(); } catch { /* sayaç oyunu durdurmaz */ } }, 5000);

  /* ---------- Açılışta ---------- */
  if (['standalone', 'fullscreen'].some(m => matchMedia(`(display-mode: ${m})`).matches) || navigator.standalone) git('ana-ekrandan', 'Ana ekrandaki simgeden açan');
  const gün = new Date().toLocaleDateString('sv'), ilk = oku(A + 'gun'); if (!ilk) koy(A + 'gun', gün); else if (ilk != gün) bir('tekrar-gelen', 'Başka bir gün tekrar gelen');
})();
