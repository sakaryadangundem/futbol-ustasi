/* Mazi ligi ekranları: sezon seçme ve oynanan sezon. Hesap lig.js'de; ekran parçaları ve gezinme macmenu.js'den gelir (A) */
import { el } from '../kariyer/el.js';
import { ONYIL, SEZONLAR, sezonAd, sıralama, rakipOku } from './rakip.js';
import { yeniLig, geçerli, haftalar, maçımız, maçlarımız, haftaBitir, tablo, sıramız, bitti, vardık, yerimiz, galPuan, takımlar } from './lig.js';
import { sıralamaEkranı, ZOR } from './siralama.js';
import { AZ_MAÇ } from './puankayit.js';

export function ligEkranı(A) {
  const { d, koy, çiz, git, kaydet, düğ, seg, bş, rkForma, BF, takımGüç, seçR, kupaKart } = A, SR = sıralamaEkranı({ ...A, ligVar: () => d.lig && !bitti(d.lig) }); let sekme = 'puan', tümü = false, sor = false, seç = null;
  if (!geçerli(d.lig)) d.lig = null; if (!d.lş || typeof d.lş != 'object') d.lş = {}; /* sezon -> en iyi derecemiz */
  const RK = (y, k) => rakipOku(`S|${y}|${k}`), ad = (y, k) => (k == 'SAK' ? 'Sakaryaspor' : RK(y, k).ad), fr = (y, k) => (k == 'SAK' ? BF() : rkForma(RK(y, k))), başlat = y => { d.lig = yeniLig(y); d.ls = y; sekme = 'puan'; tümü = sor = false; kaydet(); git('lig'); };
  const neydi = y => (vardık(y) ? `Gerçekte o sezonu ${yerimiz(y)}. bitirdik.` : `O sezon Süper Lig’de yoktuk. ${ad(y, sıralama(y).at(-1))} yerine sen giriyorsun.`);
  /* haftayı bitirir; sezon da bittiyse dereceyi yazar. Kendi oynadığımız maç sayısı (oy) ve oynadığımız en düşük zorluk (z) sıralamaya gider */
  const bitir = biz => { const l = d.lig; if (biz) { l.oy = (l.oy || 0) + 1; l.z = Math.min(l.z ?? 9, Math.max(0, ZOR.indexOf(d.zorluk))); } haftaBitir(l, takımGüç(), biz); if (bitti(l)) { sekme = 'puan'; const s = sıramız(l); d.lş[l.y] = Math.min(d.lş[l.y] || 99, s); } kaydet(); };
  const geç = n => { while (n-- > 0 && !bitti(d.lig)) bitir(null); sor = false; çiz(!bitti(d.lig)); };

  /* sezon seçme: o sezonun takımları ve bizim gerçek yerimiz */
  function seçS() {
    const y = SEZONLAR.includes(d.ls) ? d.ls : 1983, on = Math.floor(y / 10) * 10, s = v => { d.ls = v; sor = false; kaydet(); çiz(1); }, şerit = el('div', { c: 'szn', role: 'group', 'aria-label': 'Sezon' }, SEZONLAR.filter(v => Math.floor(v / 10) * 10 == on).map(v => el('button', { 'aria-pressed': String(v == y), onclick: () => s(v) }, sezonAd(v)))), T = takımlar(y), n = T.length, sürüyor = d.lig && !bitti(d.lig);
    koy('Mazi ligi', 'Bir sezonu baştan sona oyna', [seg('Dönem', ONYIL, on, v => s(v + y % 10)), şerit,
      el('section', { c: 'k bz iç yol' }, el('h2', {}, sezonAd(y) + ' sezonu'), el('p', {}, `${n} takım, ${(n - 1) * 2} maç. ${neydi(y)}`), el('div', { c: 'lgF' }, T.map(k => el('span', { h: fr(y, k), title: ad(y, k) }))), el('p', { c: 'rkN' }, `Galibiyet ${galPuan(y)} puan, o yılların kuralı`), d.lş[y] ? el('p', { c: 'rkN m' }, d.lş[y] == 1 ? 'Bu sezonu şampiyon bitirdin' : `En iyi bitirişin ${d.lş[y]}.`) : null),
      sor ? el('section', { c: 'k iç' }, bş('uyari', 'Sezonun yarıda'), el('p', { c: 'öyk' }, `${sezonAd(d.lig.y)} sezonunda ${d.lig.h}. haftadasın. Yenisini başlatırsan o silinir.`), düğ('ana', 'oyna', 'Yenisini başlat', () => başlat(y))) : null],
      [düğ('ana', 'fikstur', 'Sezonu başlat', () => { if (sürüyor && d.lig.h && !sor) { sor = true; çiz(1); return document.querySelector('#kr main').scrollTo(0, 9e3); } başlat(y); }), sürüyor ? düğ('iki', 'geri', 'Sezonuna dön', () => git('lig')) : null]);
    const b = şerit.querySelector('[aria-pressed=true]'); şerit.scrollLeft = b.offsetLeft - (şerit.clientWidth - b.offsetWidth) / 2;
  }

  function ligS() {
    const l = d.lig; if (!l) return git('ligler'); const y = l.y, H = haftalar(l), m = maçımız(l), son = bitti(l), T = tablo(l), sıra = T.findIndex(x => x.t == 'SAK') + 1, M = maçlarımız(l), öncekiler = M.filter(x => x.s), r = m && RK(y, m.kod);
    const satır = (x, i) => el('div', { c: 'lgS' + (x.t == 'SAK' ? ' biz' : '') }, el('b', { c: 'no' }, '' + (i + 1)), el('span', { h: fr(y, x.t) }), el('span', { c: 'ad' }, x.t == 'SAK' ? 'Sakaryaspor' : RK(y, x.t).ad), el('span', {}, '' + x.o), el('span', {}, (x.a > x.y ? '+' : '') + (x.a - x.y)), el('b', {}, '' + x.p));
    const puan = el('section', { c: 'k lg' }, el('div', { c: 'lgS baş_' }, el('span', { c: 'no' }), el('span'), el('span', { c: 'ad' }, 'Takım'), el('span', {}, 'O'), el('span', {}, 'Av'), el('span', {}, 'P')), T.map(satır));
    const fikstür = el('section', { c: 'k', style: 'padding:4px 18px' }, M.map(x => el('div', { c: 'rk lgM' + (x.h == l.h ? ' şim' : '') }, el('small', { c: 'hf' }, '' + (x.h + 1)), el('span', { style: 'line-height:0', h: fr(y, x.kod) }), el('span', { c: 'ad' }, RK(y, x.kod).ad, el('small', {}, x.ev ? 'Sakarya’da' : 'Deplasman')), x.s ? el('b', { c: 'sk ' + (x.s[0] > x.s[1] ? 'gl' : x.s[0] < x.s[1] ? 'mğ' : '') }, x.s.join('-')) : null)));
    koy(sezonAd(y) + ' sezonu', son ? 'Sezon bitti' : `${H.length} haftanın ${l.h + 1}. haftası`, [
      son ? el('section', { c: 'k bz iç kpŞ' }, el('i', { h: A.ik(sıra == 1 ? 'kupa' : 'puan') }), el('h2', {}, sıra == 1 ? 'Şampiyon Sakaryaspor!' : `Sezonu ${sıra}. bitirdin`), el('p', { c: 'öyk' }, `${T[sıra - 1].p} puan, ${T[sıra - 1].g} galibiyet, ${T[sıra - 1].b} beraberlik, ${T[sıra - 1].m} yenilgi. ${sıra == 1 ? '' : `Şampiyon ${ad(y, T[0].t)}. `}${vardık(y) ? `Gerçekte o sezonu ${yerimiz(y)}. bitirmiştik.` : ''}`))
        : m ? el('section', { c: 'k bz iç' }, bş('mac', `${l.h + 1}. hafta`, m.ev ? 'Sakarya’da' : 'Deplasman'), el('div', { c: 'karşı' }, el('div', { h: BF() + `<b>Sakaryaspor</b>` }), el('div', { c: 'skor kü' }, el('small', {}, l.h ? `${sıra}. sıradasın` : 'İlk maçın')), el('div', { h: rkForma(r) + `<b>${r.ad}</b>` })), l.h && öncekiler.length ? el('div', { c: 'lgG', 'aria-label': 'Son maçların' }, öncekiler.slice(-5).map(x => el('span', { c: x.s[0] > x.s[1] ? 'gl' : x.s[0] < x.s[1] ? 'mğ' : '', title: RK(y, x.kod).ad }, x.s.join('-')))) : el('p', { c: 'rkN' }, neydi(y)))
        : el('section', { c: 'k bz iç' }, bş('mac', `${l.h + 1}. hafta`), el('p', { c: 'öyk' }, 'Bu sezon takım sayısı tek olduğu için bu hafta maçın yok.')),
      son ? SR.gönderK(l, T[sıra - 1]) : null, seg('Görünüm', [['puan', 'Puan durumu'], ['maç', 'Maçların']], sekme, v => { sekme = v; çiz(1); }), sekme == 'puan' ? puan : fikstür,
      son ? null : tümü ? el('section', { c: 'k iç' }, bş('uyari', 'Sezon sonuna geç'), el('p', { c: 'öyk' }, 'Kalan maçların hepsi hesapla oynanır, geri dönülmez.'), el('div', { c: 'yy' }, düğ('ana', 'hizli', 'Hepsini geç', () => { tümü = false; geç(99); }), düğ('iki', 'carpi', 'Vazgeç', () => { tümü = false; çiz(1); })))
        : el('section', { c: 'k iç' }, el('p', { c: 'öyk' }, 'Bütün maçlar eski statta oynanır. Oynamak istemediğin haftayı geçebilirsin, sonucu kadronun gücüne göre çıkar.'), el('p', { c: 'rkN' }, (l.oy || 0) < AZ_MAÇ ? `Sıralamaya girmek için ${AZ_MAÇ} maçı kendin oyna, şimdiye kadar ${l.oy || 0} oldu.` : 'Sıralamaya girmek için yeteri kadar maç oynadın.'), düğ('iki', 'hizli', 'Sezon sonuna geç', () => { tümü = true; çiz(1); document.querySelector('#kr main').scrollTo(0, 9e3); }))],
      son ? [düğ('ana', 'fikstur', 'Yeni sezon', () => git('ligler'))] : m ? [düğ('ana', 'oyna', 'Maça çık', () => seçR(r, 'kadro', 'lig')), düğ('iki', 'hizli', 'Geç', () => geç(1))] : düğ('ana', 'hizli', 'Haftayı geç', () => geç(1)));
    if (sekme == 'maç') { const ş = document.querySelector('#kr .lgM.şim'); if (ş && !son) ş.scrollIntoView({ block: 'center' }); }
  }
  /* ana ekrandaki kutu */
  function kutu() { const l = d.lig, sür = l && !bitti(l), ş = Object.values(d.lş).filter(s => s == 1).length; return el('section', { c: 'k bz iç yol' }, el('h2', {}, 'Mazi ligi'), el('p', {}, sür ? `${sezonAd(l.y)} sezonunun ${l.h + 1}. haftasındasın, ${sıramız(l)}. sıradasın.` : 'Bir sezon seç, efsane kadronla o yılların Süper Lig’ini baştan sona oyna, şampiyonluğa git.'), sür ? null : kupaKart(['S|1983|GAL', 'S|1983|FEN', 'S|1983|TRA', 'S|1983|BEŞ', 'S|1983|ANG', 'S|1983|BUR']), düğ('ana', 'puan', sür ? 'Sezonuna devam et' : 'Sezon seç', () => git(sür ? 'lig' : 'ligler')), düğ('iki', 'siralama', 'Sıralama', () => git('sırala')), ş ? el('p', { c: 'rkN m' }, `${ş} sezonda şampiyon oldun`) : null); }
  return { ligler: seçS, lig: ligS, sırala: SR.sıralaS, bitir, kutu, get sürüyor() { return d.lig && !bitti(d.lig); } };
}
