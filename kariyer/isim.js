/* Futbol Ustası: maçta oyuncuların adı başlarının üstünde durur. Adlar küçük, su mavisi ve soluktur; yalnız topu taşıyanınki belirgin olur. Kullanılan oyuncununki enerjisiyle yazılır.
   Rakipte ad yok, forma numarası var. Yer her karede 3D sahneden okunur (sahne.js ekran). */
import { el } from './el.js';
import { tercih } from './tercih.js';

/* engel: skor, mola düğmesi, harita, beste adı. kök: maç ekranı; oy: kullanılan oyuncunun adı; adı: k => {kısa}; sahne: o anki sahne (koparsa yenisi kurulur); çubuk: enerji çubuğu */
export function isimKur({ kök, oy, m, adı, sahne, çubuk, tuş, engel = [] }) {
  const çl = el('i', { c: 'çl', hidden: true }); let çlT = 0; let kip = tercih('isim'), son = '', B = [], bT = 0; /* B: tuşların ve göstergelerin yeri [orta x, orta y, yarım en, yarım boy], adlar onlarla üst üste gelmesin */ const L = m.o[0].map(() => { const e = el('span'); e.hidden = true; return e; }), kutu = el('div', { id: 'adL', 'aria-hidden': 'true' }, L), yazı = L.map(() => null), r = [0, 0, 0]; oy.after(kutu);
  const git = (e, x, y) => (e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`);
  const çakış = (x, y, w, h) => B.find(b => Math.abs(b[0] - x) < b[2] + w && Math.abs(b[1] - y) < b[3] + h);
  return {
    ayar() { kip = tercih('isim'); },
    /* yapılan çalımın adı oyuncu adının üstünde kısa süre yazar. tür: 'geç' rakip aldandı, 'hata' top ayaktan açıldı */
    çalım(ad, tür = '') { clearTimeout(çlT); çl.hidden = true; çl.className = 'çl ' + tür; çl.textContent = ad; void oy.offsetWidth; çl.hidden = false; çlT = setTimeout(() => (çl.hidden = true), 1300); },
    /* göster: ekranda oyun görüntüsü var mı (tekrar, sevinç, penaltı ve yakın çekimde ad yazılmaz) */
    yaz(göster) {
      kutu.hidden = !göster || kip == 'tek'; if (!göster) return; const S = sahne(), W = kök.clientWidth, H = kök.clientHeight, a = m.aktif; S.ekranHazır();
      /* topu taşıyan: ayağında olan, çalımda önüne açmış olan ya da duran topun başındaki */ const T = m.top, uz = p => Math.hypot(p.x - T.x, p.z - T.z), sah = T.s || (T.sonP && uz(T.sonP) < 3.2 ? T.sonP : m.sp && uz(a) < 2.5 ? a : null);
      const k = a.k + '|' + (a.en >> 1); if (k != son) { son = k; oy.replaceChildren(çl, el('b', {}, adı(a.k).kısa), çubuk(a.en)); }
      if (!bT--) { bT = 40; B = [...tuş, ...engel].filter(b => b.offsetWidth && getComputedStyle(b).visibility != 'hidden').map(b => { const u = b.offsetWidth / 2, v = b.offsetHeight / 2; let x = u, y = v; for (let e = b; e && e != kök; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y, u, v]; }); }
      /* kullanılan oyuncunun adı bir tuşa denk gelirse yanına kayar, yer yoksa yazılmaz */
      let ax = -999, ay = 0, gör = a.t == 0 && S.ekran(a.i, 2.3, r); if (gör) { const w = oy.offsetWidth / 2; ax = Math.max(w + 6, Math.min(W - w - 6, r[0] * W)); ay = Math.max(30, r[1] * H - 9); let q = çakış(ax, ay - 10, w + 2, 11); if (q) { const x0 = ax; ax = q[0] - q[2] - w - 5; if (x0 - ax > 90 || ax < w + 4 || çakış(ax, ay - 10, w + 2, 11)) gör = false; } }
      oy.classList.toggle('topta', a == sah); if (gör) { git(oy, ax, ay); oy.style.opacity = 1; } else { ax = -999; oy.style.opacity = 0; } if (kutu.hidden) return;
      const D = []; /* yazılan adlar: yan yana iki oyuncunun adı üst üste gelmez */ m.o[0].forEach((p, i) => {
        const e = L[i], g = p != a && !p.dışarı && S.ekran(i, 1.95, r) && r[0] > -.02 && r[0] < 1.02 && r[1] > .04 && r[1] < .995, x = r[0] * W, y = r[1] * H - 2, w = 12 + 2.5 * (adı(p.k).kısa.length - 4); e.hidden = !g || Math.abs(x - ax) < 50 && Math.abs(y - ay) < 14 || çakış(x, y - 5, w, 7) || D.some(q => Math.abs(q[0] - x) < q[2] + w && Math.abs(q[1] - y) < 10); if (e.hidden) return; D.push([x, y, w]); e.classList.toggle('topta', p == sah);
        if (yazı[i] !== p.k) { yazı[i] = p.k; e.textContent = adı(p.k).kısa; } git(e, x, y);
      });
    },
  };
}
