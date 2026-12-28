/* Mazi ligi sıralama ekranı ve sezon sonundaki gönderme kutusu. Kayıt puankayit.js'de; ekran parçaları macmenu.js'den gelir (A) */
import { el } from '../kariyer/el.js';
import { SEZONLAR, sezonAd } from './rakip.js';
import { liste, gönder, adım, adHata, puanı, AZ_MAÇ, AD_EN, ÇOK } from './puankayit.js';
import { YEREL } from './anikayit.js';

export const ZOR = ['amatör', 'pro', 'dünya', 'efsane'], ZOR_AD = ['Kolay', 'Normal', 'Zor', 'Efsane'], HATA = { ret: 'Gönderilemedi, birazdan yeniden dene.', sınır: 'Sıralama bugün çok kalabalık, yarın yeniden dene.', bağlantı: 'Bağlantı kurulamadı, internetine bakıp yeniden dene.' };
export function sıralamaEkranı(A) {
  const { d, koy, çiz, git, düğ, seg, bş, ik } = A; let sezon = 0, sıra = 0;
  const satır = (s, i) => el('div', { c: 'lgS sırS' + (s.benim ? ' biz' : '') }, el('b', { c: 'no' }, '' + (i + 1)), el('span', { c: 'ad' }, s.ad, el('small', {}, `${sezonAd(s.y)}, ${s.g} G ${s.b} B ${s.m} M`), el('small', {}, `${s.o == s.g + s.b + s.m ? 'Bütün maçları kendi oynadı' : `${s.g + s.b + s.m} maçın ${s.o} tanesini oynadı`}, ${ZOR_AD[s.z] || 'Normal'}`)), el('b', {}, '' + s.p));
  function sıralaS() {
    const kap = el('section', { c: 'k lg sır' }, el('p', { c: 'öyk' }, 'Liste geliyor')), n = sezon || 'hepsi', no = ++sıra, şerit = sezon ? el('div', { c: 'szn', role: 'group', 'aria-label': 'Sezon' }, SEZONLAR.map(y => el('button', { 'aria-pressed': String(y == sezon), onclick: () => { sezon = y; çiz(1); } }, sezonAd(y)))) : null;
    koy('Sıralama', 'Bir sezonda en çok puan toplayanlar', [seg('Liste', [[0, 'Bütün sezonlar'], [1, 'Tek sezon']], sezon ? 1 : 0, v => { sezon = v ? (SEZONLAR.includes(d.ls) ? d.ls : 1983) : 0; çiz(1); }), şerit, YEREL ? el('p', { c: 'rkN' }, 'Taslakta örnek isimler var. Oyun yayına girince liste herkeste aynı olacak.') : null, kap, el('p', { c: 'rkN' }, `Galibiyet her sezonda 3 puan sayılır. Listeye girmek için sezonun en az ${AZ_MAÇ} maçını kendin oyna. İlk ${ÇOK} kişi görünür.`)],
      düğ('ana', 'fikstur', ligVar() ? 'Sezonuna dön' : 'Sezon seç', () => git(ligVar() ? 'lig' : 'ligler')));
    if (şerit) { const b = şerit.querySelector('[aria-pressed=true]'); şerit.scrollLeft = b.offsetLeft - (şerit.clientWidth - b.offsetWidth) / 2; }
    liste(String(n)).then(L => { if (no != sıra || !kap.isConnected) return; kap.replaceChildren(...(L.length ? L.map(satır) : [el('p', { c: 'öyk' }, sezon ? `${sezonAd(sezon)} sezonunu daha kimse listeye yazdırmadı. İlk sen ol.` : 'Liste daha boş. İlk sen ol.')])); }).catch(e => { if (kap.isConnected && no == sıra) kap.replaceChildren(el('p', { c: 'öyk' }, HATA[e] && e != 'ret' ? HATA[e] : HATA.bağlantı), düğ('iki', 'tekrar', 'Yeniden dene', () => çiz(1))); });
  }
  const ligVar = () => A.ligVar();
  /* sezon bitince: listeye yazdırma. t: puan durumundaki satırımız, l: sezon */
  function gönderK(l, t) {
    const o = l.oy || 0, p = puanı(t); if (l.gön) return el('section', { c: 'k iç' }, bş('siralama', 'Sıralama'), el('p', { c: 'öyk' }, l.gön.yer ? `${p} puanla bütün sezonlarda ${l.gön.yer}. sıradasın${l.gön.yerS ? `, ${sezonAd(l.y)} sezonunda ${l.gön.yerS}.` : '.'}` : l.gön.yerS ? `${p} puanla ${sezonAd(l.y)} sezonunda ${l.gön.yerS}. sıradasın. Bütün sezonların ilk ${ÇOK} kişisi arasına bu puan yetmedi.` : `Bu puan ilk ${ÇOK} kişi arasına yetmedi.`), düğ('iki', 'siralama', 'Sıralamaya bak', () => git('sırala')));
    if (o < AZ_MAÇ) return el('section', { c: 'k iç' }, bş('siralama', 'Sıralama'), el('p', { c: 'öyk' }, `Listeye girmek için sezonun en az ${AZ_MAÇ} maçını kendin oynaman gerekiyordu, ${o ? `sen ${o} maç oynadın` : 'bu sezon hiç oynamadın'}.`), düğ('iki', 'siralama', 'Sıralamaya bak', () => git('sırala')));
    const g = el('input', { type: 'text', maxlength: String(AD_EN), value: adım(), placeholder: 'Takma adın', 'aria-label': 'Listede görünecek ad', autocomplete: 'nickname', enterkeyhint: 'done' }), h = el('p', { c: 'rkN', role: 'alert', hidden: true }), b = düğ('ana', 'siralama', 'Sıralamaya yazdır', () => yolla()), hata = s => { h.textContent = s; h.hidden = !s; };
    const yolla = async () => { const y = adHata(g.value); hata(y); if (y || b.disabled) return y && g.focus(); b.disabled = true; b.lastChild.textContent = 'Gönderiliyor'; const s = await gönder({ ad: g.value, y: l.y, g: t.g, b: t.b, m: t.m, a: t.a - t.y, o, z: l.z ?? 1 }); if (s.r == 'tamam') { l.gön = { yer: s.yer, yerS: s.yerS }; A.kaydet(); if (b.isConnected) çiz(1); return; } b.disabled = false; b.lastChild.textContent = 'Sıralamaya yazdır'; hata(HATA[s.r] || HATA.bağlantı); };
    g.addEventListener('keydown', e => { if (e.key == 'Enter') { e.preventDefault(); g.blur(); yolla(); } });
    return el('section', { c: 'k iç' }, bş('siralama', 'Sıralamaya gir', `${p} puan`), el('p', { c: 'öyk' }, `Herkesin gördüğü listede bu adla durursun. Galibiyet 3 puandan hesaplanır, ${o} maçı kendin oynadın.`), el('label', { c: 'yaz' }, el('i', { h: ik('kalem') }), g), h, b, düğ('iki', 'siralama', 'Sıralamaya bak', () => git('sırala')));
  }
  return { sıralaS, gönderK };
}
