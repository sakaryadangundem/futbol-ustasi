/* Futbol Ustası: sahadaki çalım dersi. macekran.js maçı kurar, buradan hangi çalımın çalışılacağını, kartı ve parmak çizimini alır */
import { el } from './el.js';
import { ik } from './ikon.js';
import { ÇBUL } from './calim.js';
import { SIRA, jest, jestAn, tarif, deparY, say, yaptı, yıldızÇ } from './antrenman.js';

/* kök: maç ekranı; m: motor; sahne: o anki sahne; perde: karartma; depar: Depar tuşu; hız: çubuk ortada mı; çık: dersten çıkış */
export function çalımDersi({ kök, m, sahne, karart, depar, ilk, çık }) {
  let i = Math.max(0, SIRA.findIndex(h => h.id == ilk)), h = SIRA[i], t = 0, dön = 0, bek = 0, kayıp = 0, geçti = 0, söz = null; const nok = [0, 0, 0];
  const jk = el('div', { c: 'jk' }), ad = el('b'), yl = el('span'), yz = el('p'), alt = el('small'), kart = el('div', { id: 'çld', role: 'status' }, el('button', { c: 'yn', 'aria-label': 'Önceki çalım', onclick: () => git(i - 1), h: ik('ileri') }), jk, el('div', { c: 'yz' }, el('div', {}, ad, yl), yz, alt), el('button', { c: 'yn', 'aria-label': 'Sonraki çalım', onclick: () => git(i + 1), h: ik('ileri') })); kök.append(kart);
  /* çizim ekrandaki gidiş yönüne döner: parmak ne yana gidecekse ok da o yanı gösterir */
  const yönBul = () => { const p = m.aktif, Y = sahne().yönler(m), v = Math.hypot(p.vx, p.vz), x = v > 1.5 ? p.vx / v : m.yön[0], z = v > 1.5 ? p.vz / v : 0; return Math.atan2(x * Y.sa[0] + z * Y.sa[1], x * Y.yu[0] + z * Y.yu[1]) * 180 / Math.PI; };
  const çiz = () => { jk.innerHTML = jest(h, dön) + (h.gir[0] ? `<em>Depar’a ${deparY(h)}</em>` : ''); }, yaz = () => { ad.textContent = h.ad; yl.replaceChildren(yıldızÇ(say(h.id).y)); yz.textContent = söz?.y || tarif(h); kart.className = söz ? 'sz ' + söz.c : ''; const q = say(h.id); alt.textContent = söz?.a ?? (q.y == 3 ? 'Üç yıldız tamam. Sıradakine geçebilirsin.' : !q.n ? h.söz : h.e ? `Şimdi savunmacıya yaklaşınca yap. Aldattığın: ${q.a} / 3` : h.söz); };
  const kur = (yumuşak = 1) => { if (yumuşak) karart(); m.antKur(h.gir[2] == 'dur' || h.gir[1] == 'boş' ? 'dur' : h.gir[1] == 'ilk' ? 'pas' : 'koş'); sahne().kam.yeni = 1; kayıp = geçti = 0; };
  const git = n => { i = (n + SIRA.length) % SIRA.length; h = SIRA[i]; söz = null; bek = t = 0; dön = yönBul(); çiz(); yaz(); kur(); };
  const söyle = (c, y, a, sn) => { söz = { c, y, a }; bek = sn; yaz(); };
  const al = {
    çalım: true, mola: 0, get n() { return i; }, get h() { return h; }, git, çık() { depar.classList.remove('ışık'); çık(); }, gör() {}, bitir() { kart.remove(); depar.classList.remove('ışık'); },
    /* sahada bir çalım yapıldı */
    oldu(e) {
      if (e.t) return; if (e.hata) return söyle('kz', 'Top ayağından açıldı.', 'Zor çalımlarda arada olur, bir daha dene.', 1.6); const q = ÇBUL[e.id], art = yaptı(e.id, e.n > 0);
      if (q != h) return söyle('br', `Bu “${q.ad}” oldu.`, h.gir[2] == 'koş' && q.gir[2] == 'dur' ? `${h.ad} için önce koşmaya başla.` : h.gir[2] == 'dur' && q.gir[2] == 'koş' ? `${h.ad} için dururken yap.` : `${h.ad}: ${tarif(h)}`, 2.6);
      const y = say(h.id).y; söyle('tm', y == 3 && art ? 'Üç yıldız! Bu çalım artık senin.' : e.n ? 'Güzel, savunmacı aldandı!' : h.e ? 'Oldu! Şimdi savunmacıya yaklaşınca yap.' : 'Aynen böyle!', y == 3 && art ? `Sırada ${SIRA[(i + 1) % SIRA.length].ad} var.` : h.e ? `Aldattığın: ${Math.min(3, say(h.id).a)} / 3` : '', y == 3 && art ? 2.4 : 1.7); if (y == 3 && art) al.ileri = 1; geçti = Math.max(geçti, .01);
    },
    kare(dt) {
      t += dt; const y = yönBul(); if (Math.abs(((y - dön + 540) % 360) - 180) > 20) { dön = y; çiz(); } const [px, py, bas] = jestAn(h, t, dön), n = jk.querySelector('.n'); if (n) n.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)})`); depar.classList.toggle('ışık', bas && !söz); jk.classList.toggle('bs', bas);
      if (bek > 0 && (bek -= dt) <= 0) { söz = null; if (al.ileri) { al.ileri = 0; return git(i + 1); } yaz(); }
      /* savunmacı geride kaldıysa ya da top gittiyse aynı yerden bir daha başlanır */
      const r = m.ant?.r, p = m.aktif, Y = m.yön[0], arka = r && (p.x - r.x) * Y > 5; if (geçti || arka) geçti += dt; const ters = m.faz != 'oyun' || m.top.s?.t === 1 || p.x * Y > 33 || Math.abs(p.z) > 27 || !m.top.s && Math.hypot(m.top.x - p.x, m.top.z - p.z) > 16; kayıp = ters ? kayıp + dt : 0; if (kayıp > .5 || geçti > 2.3 && p.dr != 'z') kur();
    },
  };
  h = SIRA[i]; dön = 0; al.başla = () => { kök.classList.add('ant'); m.olay.length = 0; kur(0); dön = yönBul(); çiz(); yaz(); }; return al;
}
