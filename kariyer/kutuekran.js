/* Sakaryaspor Kariyer: mesajlar, konuşma, antrenman, sağlık ve scout ekranları. Kuralları kutu.js ve takim.js'de.
   K, kariyer.js'in verdiği ortak parçalar: ekranlar.js'dekiler ve { üst, ana, alt, başlık(h, alt, ...sağ), sayfa, kapa, kimlik, güçK, hoca(boy), git(sekme) } */
import { BİZ, MEVKİ, moral, sıradaki, boşNo } from './lig.js';
import { para, EN_ÇOK } from './pazar.js';
import { sözleşmeKur } from './kulup.js';
import { GÖN, kutusu, yeniSayı, konuşmalar, anahtar, cevapVer } from './kutu.js';
import { YOĞ, ODAK, planı, yardımcı, sakatYazı, riski, SCOUT, scoutÜcret, scoutTut, scoutBırak, gençAl, potGör } from './takim.js';
import { el } from './el.js';
import { ik } from './ikon.js';

/* mesajın götürdüğü menü: [düğme yazısı, ikon, sekme] */
const GİT = { kadro: ['Kadroya git', 'kadro', 'kadro'], transfer: ['Transfere git', 'transfer', 'transfer'], fikstur: ['Fikstüre bak', 'fikstur', 'fikstür'], kupa: ['Kupaya bak', 'kupa', 'fikstür'], puan: ['Puan durumuna bak', 'puan', 'puan'], butce: ['Bütçeye bak', 'cuzdan', 'bütçe'], antrenman: ['Antrenmana git', 'antrenman', 'antrenman'], saglik: ['Sağlık ekibine git', 'saglik', 'sağlık'], scout: ['Scout ekibine git', 'durbun', 'scout'], sozlesme: ['Sözleşmelere bak', 'imza', 'sözleşme'], tesis: ['Tesislere bak', 'bina', 'tesis'], stadyum: ['Stadyuma bak', 'stadyum', 'stadyum'], yonetim: ['Yönetim odasına git', 'sohbet', 'yönetim'] };
const TEKLİF = ['teklif', 'teklifSon', 'teklifYukseldi', 'teklifKira'], gün = t => new Date(t).toLocaleDateString('tr', { day: 'numeric', month: 'long' }), yıldız = n => `<span class="yld" role="img" aria-label="${n} yıldız">${ik('yildiz', 1).repeat(n)}</span>`;

export function kutuKur(K) {
  let a = null, yeniN = 0; /* a: açık konuşma, yeniN: bu numaradan sonraki baloncuklar yeni, yavaşça gelir */
  const yv = (i, ad, iş) => el('button', { c: 'yv', 'aria-label': ad, onclick: iş, h: ik(i) }), kapat = s => yv('carpi', 'Kapat', () => K.git(s));
  const oyuncu = m => (m.kim == 'oyuncu' ? K.d().kadro.find(o => o.id == m.o) : null), adı = m => (m.kim == 'oyuncu' ? oyuncu(m)?.ad ?? m.ad ?? GÖN.oyuncu[0] : GÖN[m.kim][0]);
  const resim = m => { const o = oyuncu(m); return el('i', { c: 'av', h: o ? K.BF(o.no) : ik(GÖN[m.kim][1]) }); };
  const aç = k => { a = k; K.git('konuş'); };

  /* ---------- Cevap düğmeleri ----------  ilki beyaz; ikisi de kısaysa yan yana */
  function cevaplar(m, sonra) {
    const kısa = m.seç.length == 2 && m.seç.every(([y]) => y.length < 21);
    return el('div', { c: 'cvb' + (kısa ? ' yan' : '') }, m.seç.map(([y, , , yok], i) => el('button', { c: i ? 'iki' : 'ana', disabled: !!yok, onclick: () => { cevapVer(K.d(), m, i); K.kaydet(); sonra(); } }, y + (yok ? ', bütçe yetmiyor' : ''))));
  }

  /* ---------- Mesajlar ---------- */
  function mesajS() {
    const d = K.d(), L = konuşmalar(d), n = yeniSayı(d), soru = [...kutusu(d).L].reverse().find(m => m.seç && m.c == null); K.başlık('Mesajlar', n ? `${n} yeni mesaj` : 'Hepsini okudun', kapat('maç'));
    const satır = q => { const m = q.son, cv = m.c >= 0 ? m.seç[m.c][2] : m.b; return el('button', { onclick: () => aç(q.a) }, resim(m), el('span', { c: 'ad' }, adı(m), el('small', {}, cv)), q.yeni || q.bek ? el('i', { c: 'nk', role: 'img', 'aria-label': q.bek ? 'Cevap bekliyor' : 'Yeni' }) : null, el('i', { c: 'ok_', h: ik('ileri') })); };
    let üstK = null; if (soru) { const o = oyuncu(soru); üstK = el('section', { c: 'k srk' }, el('button', { c: 'kmj', onclick: () => aç(anahtar(soru)) }, resim(soru), el('span', { c: 'ad' }, adı(soru), el('small', {}, o ? `${MEVKİ[o.m]}, konuşmak istiyor` : soru.b)), el('i', { c: 'nk' })), el('p', {}, soru.m), cevaplar(soru, () => { yeniN = soru.n; aç(anahtar(soru)); })); }
    const öteki = L.filter(q => !soru || q.a != anahtar(soru)); K.koy(üstK, öteki.length ? el('section', { c: 'k mjl' }, el('div', { c: 'liste' }, öteki.map(satır))) : soru ? null : K.kutu(el('p', {}, 'Kutun boş. Maçlar oynandıkça mesajlar gelir.')));
  }
  /* mesajın altındaki menü düğmesi: yalnız yeni mesajlarda ve hâlâ işe yarıyorsa */
  function gitB(m) {
    const d = K.d(); let [y, i, s] = GİT[m.git] || []; if (!y || (d.gün || 0) - m.h > 3) return null; let böl = 'havuz';
    if (TEKLİF.includes(m.a)) { if (!d.gelen.some(g => g.id == m.o)) return null; y = 'Teklife bak'; böl = 'satış'; } else if (m.a == 'scoutBuldu') { if (!d.sc?.L?.length) return null; y = 'Oyuncuya bak'; }
    return el('button', { c: 'gtB', onclick: () => { if (s == 'scout') { K.bölüm('scout'); s = 'transfer'; } else if (s == 'transfer') K.bölüm(böl); K.git(s); }, h: ik(i) + `<span>${y}</span>` });
  }
  /* ---------- Konuşma ----------  sırayla gelir: cevaplanmamış ilk sorudan sonrası, o cevaplanınca görünür */
  function konuşS() {
    const d = K.d(), q = konuşmalar(d).find(x => x.a == a); if (!q) return K.git('mesaj'); const bek = q.L.findIndex(m => m.seç && m.c == null), L = bek < 0 ? q.L : q.L.slice(0, bek + 1), son = L.at(-1), o = oyuncu(son); for (const m of L) m.ok = 1; K.kaydet();
    K.üst.replaceChildren(yv('geri', 'Mesajlara dön', () => K.git('mesaj')), el('div', { c: 'baş dr' }, el('div', {}, el('h1', {}, adı(son)), el('small', {}, o ? `${MEVKİ[o.m]}, ${o.yaş} yaş${o.sk ? ', ' + sakatYazı(o) : ''}` : son.kim == 'oyuncu' ? 'Artık kadroda değil' : `${q.L.length} mesaj`))), o ? el('span', { c: 'mrÇ' }, 'Moral ', el('b', {}, '%' + Math.round(o.mrl ?? 70))) : el('span'));
    let gn = ''; const B = L.flatMap(m => {
      const y = m.n >= yeniN && yeniN, t = gün(m.t), S = [t != gn ? el('small', { c: 'gnY' }, (gn = t)) : null, el('div', { c: 'bl' }, resim(m), el('div', {}, m.m))];
      if (m.c >= 0) S.push(el('div', { c: 'bl sn' + (y ? ' yni' : '') }, el('div', {}, m.seç[m.c][0].replace(/ \([^)]*₺\)$/, '')), K.hoca(38)), el('div', { c: 'bl' + (y ? ' yni n2' : '') }, resim(m), el('div', {}, m.seç[m.c][2]))); else if (m.c == -1) S.push(el('small', { c: 'gnY' }, 'Cevap vermedin'));
      if (m.son?.length) S.push(el('div', { c: 'etk' + (y ? ' yni n3' : '') }, m.son.map(([z, iyi]) => el('span', { c: iyi ? '' : 'kötü', h: ik(iyi ? 'artis' : 'azalis') + `<span>${z}</span>` })))); const g = m == son || TEKLİF.includes(m.a) || m.a == 'scoutBuldu' ? gitB(m) : null; if (g) S.push(g); return S;
    }); K.koy(el('div', { c: 'snb' }, B)); yeniN = 0;
    if (bek >= 0) { const p = el('section', { c: 'k cvp' }, cevaplar(son, () => { yeniN = son.n; K.çiz(); })); K.kr.append(p); K.ana.style.paddingBottom = p.offsetHeight + 34 + 'px'; } requestAnimationFrame(() => (K.ana.scrollTop = 1e6)); return bek >= 0;
  }

  /* ---------- Antrenman ---------- */
  const FARK = { hafif: [['Enerji +5', 1], ['Sakatlık riski az', 1], ['Gelişim yavaş', 0]], normal: [['Enerji korunur', 1], ['Risk normal', 1], ['Gelişim normal', 1]], sert: [['Gelişim hızlı', 1], ['Enerji −5', 0], ['Sakatlık riski çok', 0]] };
  function antrenmanS() {
    const d = K.d(), P = planı(d), s = d.aşama == 'bitti' ? null : sıradaki(d), rk = s && !s.bay ? (s.ev == BİZ ? s.dep : s.ev) : null, [oy, on] = yardımcı(d), yaz = (k, v) => { P[k] = v; K.kaydet(); K.çiz(1); }, X = d.onbir.map(i => d.kadro[i]);
    K.başlık('Antrenman', rk ? `Sıradaki rakip ${rk}` : 'Bu hafta maç yok', kapat('kadro')); P.b = P.b.filter(id => d.kadro.some(o => o.id == id));
    const kişi = P.b.map(id => d.kadro.find(o => o.id == id));
    K.koy(K.şerit([['%' + Math.round(X.reduce((t, o) => t + o.en, 0) / 11), 'Enerji'], ['%' + moral(d), 'Moral'], [d.kadro.filter(o => o.sk).length, 'Sakat']]),
      el('section', { c: 'k iç' }, K.bş('simsek', 'Yoğunluk'), K.seg('Yoğunluk', Object.entries(YOĞ).map(([k, y]) => [k, y.ad]), P.y, v => yaz('y', v)), el('div', { c: 'çipler', style: 'justify-content:flex-start' }, FARK[P.y].map(([y, iyi]) => el('span', { c: 'çip ' + (iyi ? 'iyi' : 'kötü') }, y)))),
      el('section', { c: 'k iç' }, K.bş('antrenman', 'Haftanın çalışması'), el('div', { c: 'odk', role: 'radiogroup', 'aria-label': 'Haftanın çalışması' }, Object.entries(ODAK).map(([k, q]) => el('button', { role: 'radio', 'aria-checked': String(k == P.o), onclick: () => yaz('o', k) }, el('i', { h: ik(q.ik) }), el('span', {}, el('b', {}, q.ad), el('small', {}, k == 'yar' ? `Bu hafta: ${ODAK[oy].ad}. ${on}` : q.söz)))))),
      el('section', { c: 'k iç' }, K.bş('kisi', 'Bireysel çalışma', el('small', {}, `${kişi.length} / 3`)), kişi.length ? el('div', { c: 'liste' }, kişi.map(o => el('div', {}, el('span', { style: 'line-height:0', h: K.BF(o.no) }), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}, ${o.yaş} yaş, güç ${o.g}`)), el('button', { c: 'kck', 'aria-label': `${o.kısa} bireysel çalışmayı bıraksın`, onclick: () => yaz('b', P.b.filter(x => x != o.id)), h: ik('carpi') })))) : el('p', {}, 'Seçtiğin oyuncular haftada fazladan çalışır, daha çabuk gelişir ama biraz daha yorulur.'), kişi.length < 3 ? K.düğ('iki', 'ekle', 'Oyuncu ekle', seçS) : null),
      el('p', { c: 'not', h: ik('bilgi') + '<span>Seçtiklerin sen değiştirene kadar her hafta geçerli.</span>' }));
    function seçS() {
      const L = d.kadro.filter(o => !o.sk && !P.b.includes(o.id)).sort((x, y) => (y.pot - y.g) * (y.yaş < 26 ? 1 : .4) - (x.pot - x.g) * (x.yaş < 26 ? 1 : .4)); K.sayfa(el('div', { style: 'padding-right:52px' }, el('h2', { style: 'font-size:20px' }, 'Kim fazladan çalışsın?'), el('small', {}, 'En çok gelişebilecek olanlar üstte')), el('div', {}, L.map(o => el('button', { c: 'yerine', onclick: () => { K.kapa(); yaz('b', [...P.b, o.id]); } }, el('span', { style: 'line-height:0', h: K.BF(o.no) }), el('span', { c: 'ad' }, o.ad, el('small', {}, `${MEVKİ[o.m]}, ${o.yaş} yaş, potansiyel ${potGör(o)}`)), el('b', {}, '' + o.g), el('i', { h: ik('ekle') })))));
    }
  }

  /* ---------- Sağlık ---------- */
  function sağlıkS() {
    const d = K.d(), S = d.kadro.filter(o => o.sk).sort((x, y) => x.sk.h - y.sk.h), R = d.kadro.filter(o => !o.sk).map(o => [riski(d, o), o]).filter(([r]) => r >= 1.75).sort((x, y) => y[0] - x[0]).slice(0, 6); K.başlık('Sağlık ekibi', S.length ? `${S.length} sakat oyuncu` : 'Herkes sağlam', kapat('kadro'));
    const biz = o => el('span', { style: 'line-height:0', h: K.BF(o.no) }), TÜR = { hafif: 'Hafif', ağır: 'Ağır', sezon: 'Sezonu kapattı' };
    K.koy(S.length ? S.map(o => { const u = o.sk.t == 'sezon' ? 4 : Math.max(4, Math.round(100 * (1 - o.sk.h / Math.max(o.sk.n, o.sk.h)))); return el('section', { c: 'k skt ' + o.sk.t }, el('div', { c: 'liste' }, el('div', {}, biz(o), el('span', { c: 'ad' }, o.ad, el('small', {}, o.sk.y)), el('span', { c: 'çip ' + (o.sk.t == 'hafif' ? '' : 'kötü') }, TÜR[o.sk.t]))), el('div', { c: 'iyl' }, el('s', {}, el('i', { style: `width:${u}%` })), el('small', {}, o.sk.t == 'sezon' ? 'Yeni sezonda döner' : `${o.sk.h} hafta kaldı`))); }) : K.kutu(K.bş('tik', 'Sakat oyuncun yok'), el('p', {}, 'Yorgun oyuncu daha çabuk sakatlanır. Enerjisi düşenleri dinlendir.')),
      R.length ? K.kutu(K.bş('uyari', 'Riskli görünenler'), el('div', { c: 'liste' }, R.map(([r, o]) => el('div', {}, biz(o), el('span', { c: 'ad' }, o.kısa, el('small', {}, `Enerji %${Math.round(o.en)}, ${o.yaş} yaş`)), el('span', { c: 'çip kötü' }, r > 2.6 ? 'Çok riskli' : 'Riskli'))))) : null, K.düğ('iki', 'antrenman', 'Antrenmanı ayarla', () => K.git('antrenman')));
  }

  /* ---------- Scout ----------  transfer ekranının üçüncü bölümü. Dönen parçalar üst satırların altına konur */
  const ARAR = [['', 'Hepsi'], ['KL', 'Kaleci'], ['SV', 'Savunma'], ['OR', 'Orta'], ['HÜ', 'Hücum']], SCS = [, 'Altı haftada bir haber verir, sık yanılır', 'Beş haftada bir haber verir', 'Dört haftada bir, daha az yanılır', 'Dört haftada bir, bazen iki genç birden', 'Üç haftada bir, en az yanılan ekip'];
  const kademe = (d, L, seç) => el('div', { c: 'zorluk sct' }, L.map(sv => { const x = d.sc?.sv ? scoutÜcret(d, sv) - scoutÜcret(d, d.sc.sv) : scoutÜcret(d, sv), yok = d.kasa < x; return el('button', { disabled: yok, onclick: () => seç(sv) }, el('i', { h: ik('durbun') }), el('span', {}, el('b', { h: yıldız(sv) }), el('small', {}, SCS[sv])), el('em', {}, para(x))); }));
  function scoutP() {
    const d = K.d(), s = d.sc, tut = sv => { if (scoutTut(d, sv)) { K.kaydet(); K.kapa(); K.çiz(1); } };
    if (!s?.sv) return [el('section', { c: 'k iç' }, K.bş('durbun', 'Scout ekibi tut'), el('p', {}, 'Ekip ülkeyi gezer, ucuza genç oyuncu bulur. Kimi tutar, kimi tutmaz. Ücret yıllık, peşin ödenir.'), kademe(d, [1, 2, 3, 4, 5], tut)), (s?.L || []).length ? bulunan(d, s) : null];
    return [el('section', { c: 'k iç' }, el('div', { c: 'kb' }, el('h2', { h: yıldız(s.sv) }), el('small', {}, `${Math.max(0, s.bit - (d.gün || 0))} hafta daha bizimle`)), el('small', {}, 'Hangi mevkiye baksınlar?'), K.seg('Aranan mevki', ARAR, s.b || '', v => { s.b = v; K.kaydet(); K.çiz(1); }), el('div', { c: 'iki2' }, s.sv < 5 ? K.düğ('iki', 'artis', 'Ekibi büyüt', () => K.sayfa(el('div', { style: 'padding-right:52px' }, el('h2', { style: 'font-size:20px' }, 'Ekibi büyüt'), el('small', {}, 'Aradaki farkı ödersin')), kademe(d, [2, 3, 4, 5].filter(v => v > s.sv), tut))) : el('small', {}, 'En iyi ekip sende'), K.düğ('iki teh', 'carpi', 'Ekibi bırak', () => K.sayfa(el('h2', { style: 'font-size:20px' }, 'Ekip bırakılsın mı?'), el('p', {}, 'Ödediğin ücret geri gelmez.'), el('div', { c: 'iki2' }, K.düğ('iki', 'geri', 'Vazgeç', K.kapa), K.düğ('iki teh', 'carpi', 'Bırak', () => { scoutBırak(d); K.kaydet(); K.kapa(); K.çiz(1); })))))), bulunan(d, s)];
  }
  const bulunan = (d, s) => K.kutu(K.bş('goz', 'Buldukları'), s.L.length ? el('div', { c: 'liste' }, s.L.map(p => el('button', { onclick: () => gençS(p) }, K.güçK(p.g), el('span', { c: 'ad' }, p.ad, el('small', { style: 'white-space:normal' }, `${MEVKİ[p.m]}, ${p.yaş} yaş, potansiyel ${potGör(p)}`)), el('span', { c: 'sağ' }, para(p.x))))) : el('p', {}, `Şimdilik kimse yok. Yaklaşık ${SCOUT[s.sv || 1].ara} haftada bir haber gelir.`));
  function gençS(p) {
    const d = K.d(), al = () => { const h = gençAl(d, p, boşNo); if (h) return K.sayfa(K.kimlik(p, `${MEVKİ[p.m]}, ${p.yaş} yaşında`), el('p', {}, h == 'para' ? 'Bütçen bu paraya yetmiyor.' : `Kadron dolu, en çok ${EN_ÇOK} oyuncu olabilir. Önce birini sat.`), K.düğ('iki', 'geri', 'Geri', () => gençS(p))); sözleşmeKur(d); K.haber('transferGeldi', { o: d.kadro.at(-1) }); K.kaydet(); K.çiz(1); const o = d.kadro.at(-1); K.sayfa(el('div', { c: 'yeni', h: K.BF(o.no) }), el('h1', { style: 'text-align:center' }, `${o.ad} Sakaryaspor'da!`), el('p', { style: 'text-align:center' }, 'Gerçek potansiyeli birkaç ay sonra belli olur.'), K.düğ('ana', 'kadro', 'Kadroya git', () => { K.kapa(); K.git('kadro'); })); };
    K.sayfa(K.kimlik(p, `${MEVKİ[p.m]}, ${p.yaş} yaşında, ${p.t}`), el('div', { c: 'bilgi' }, [[p.g, 'Güç'], [potGör(p), 'Potansiyel tahmini'], [para(p.x), 'İstenen para'], [para(d.kasa), 'Bütçen']].map(([x, y]) => el('div', {}, el('small', {}, y), el('b', {}, '' + x)))), el('p', { c: 'not', h: ik('bilgi') + '<span>Potansiyel, ekibin tahmini. Ekip iyileştikçe tahmin daralır. Tutmayabilir.</span>' }), K.düğ('ana', 'imza', d.kasa < p.x ? 'Bütçen yetmiyor' : `Al: ${para(p.x)}`, al, { disabled: d.kasa < p.x }), K.düğ('iki', 'carpi', 'İstemiyorum', () => { d.sc.L = d.sc.L.filter(q => q != p); K.kaydet(); K.kapa(); K.çiz(1); }));
  }
  return { mesajS, konuşS, antrenmanS, sağlıkS, scoutP, aç };
}
