/* Futbol Ustası: maçta oyuncuların adı başlarının üstünde durur. Topu kullanan büyük ve enerjisiyle, takım arkadaşları küçük yazılır.
   Rakipte ad yok, forma numarası var. Yer her karede 3D sahneden okunur (sahne.js ekran). */
import { el } from './el.js';
import { tercih } from './tercih.js';

/* kök: maç ekranı; oy: kullanılan oyuncunun adı; adı: k => {kısa}; sahne: o anki sahne (koparsa yenisi kurulur); çubuk: enerji çubuğu */
export function isimKur({ kök, oy, m, adı, sahne, çubuk, tuş }) {
  const çl = el('i', { c: 'çl', hidden: true }); let çlT = 0; let kip = tercih('isim'), son = '', B = [], bT = 0; /* B: sağdaki tuşların yeri, adlar tuşların altında kalmasın */ const L = m.o[0].map(() => { const e = el('span'); e.hidden = true; return e; }), kutu = el('div', { id: 'adL', 'aria-hidden': 'true' }, L), yazı = L.map(() => null), r = [0, 0, 0]; oy.after(kutu);
  const git = (e, x, y) => (e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`);
  return {
    ayar() { kip = tercih('isim'); },
    /* yapılan çalımın adı oyuncu adının üstünde kısa süre yazar. tür: 'geç' rakip aldandı, 'hata' top ayaktan açıldı */
    çalım(ad, tür = '') { clearTimeout(çlT); çl.hidden = true; çl.className = 'çl ' + tür; çl.textContent = ad; void oy.offsetWidth; çl.hidden = false; çlT = setTimeout(() => (çl.hidden = true), 1300); },
    /* göster: ekranda oyun görüntüsü var mı (tekrar, sevinç, penaltı ve yakın çekimde ad yazılmaz) */
    yaz(göster) {
      kutu.hidden = !göster || kip == 'tek'; if (!göster) return; const S = sahne(), W = kök.clientWidth, H = kök.clientHeight, a = m.aktif; S.ekranHazır();
      const k = a.k + '|' + (a.en >> 1); if (k != son) { son = k; oy.replaceChildren(çl, el('b', {}, adı(a.k).kısa), çubuk(a.en)); }
      let ax = -999, ay = 0; if (a.t == 0 && S.ekran(a.i, 2.3, r)) { ax = Math.max(44, Math.min(W - 44, r[0] * W)); ay = Math.max(30, r[1] * H - 9); git(oy, ax, ay); oy.style.opacity = 1; } else oy.style.opacity = 0;
      if (kutu.hidden) return; if (!bT--) { bT = 40; B = tuş.filter(b => b.offsetWidth).map(b => { let x = b.offsetWidth / 2, y = b.offsetHeight / 2; const u = x; for (let e = b; e && e != kök; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y, u]; }); }
      m.o[0].forEach((p, i) => {
        const e = L[i], g = p != a && !p.dışarı && S.ekran(i, 1.95, r) && r[0] > -.02 && r[0] < 1.02 && r[1] > .04 && r[1] < 1.02, x = r[0] * W, y = r[1] * H - 2; e.hidden = !g || Math.abs(x - ax) < 62 && Math.abs(y - ay) < 17 || B.some(b => Math.abs(b[0] - x) < b[2] + 14 && Math.abs(b[1] - y) < b[2] + 2); if (e.hidden) return;
        if (yazı[i] !== p.k) { yazı[i] = p.k; e.textContent = adı(p.k).kısa; } git(e, x, y);
      });
    },
  };
}
