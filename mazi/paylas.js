/* Paylaşma resimleri: efsane on bir ve maç skoru. 1080x1920, hikâye ölçüsü; hiçbir yere gönderilmez, telefonda çizilir */
import { el } from '../kariyer/el.js';
import { ik } from '../kariyer/ikon.js';
import { DİZİLİŞ } from '../kariyer/lig.js';
import { yeri } from '../kariyer/forma.js';
const W = 1080, H = 1920, YAZI = () => getComputedStyle(document.getElementById('kr') || document.body).fontFamily || 'sans-serif', KOYU = '#041b11', AÇIK = '#8dffbd';
/* svg formayı resme çevirir */
const formaR = svg => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" ')); });
async function başla() {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), F = YAZI(); try { await Promise.all([400, 600, 700, 800].map(k => document.fonts.load(`${k} 40px ${F}`, 'Şğİ'))); } catch { /* sistem yazısı kalır */ }
  const z = g.createLinearGradient(0, 0, W * .4, H); z.addColorStop(0, '#0f5a39'); z.addColorStop(.45, '#0a3a25'); z.addColorStop(1, KOYU); g.fillStyle = z; g.fillRect(0, 0, W, H);
  for (const [x, y, r, k] of [[120, 160, 620, 'rgba(141,255,189,.16)'], [1000, 1100, 760, 'rgba(38,170,104,.2)']]) { const p = g.createRadialGradient(x, y, 0, x, y, r); p.addColorStop(0, k); p.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = p; g.fillRect(0, 0, W, H); }
  const yaz = (s, x, y, b, { k = 700, r = '#fff', h = 'center', a = 1, en = 0, ara = -.02 } = {}) => { g.textAlign = h; g.textBaseline = 'alphabetic'; g.fillStyle = r; g.globalAlpha = a; do { g.font = `${k} ${b}px ${F}`; try { g.letterSpacing = `${ara * b}px`; } catch { /* eski Safari */ } } while (en && g.measureText(s).width > en && --b > 14); g.fillText(s, x, y); g.globalAlpha = 1; return g.measureText(s).width; };
  const kutu = (x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  return { c, g, yaz, kutu };
}
/* alttaki imza her resimde aynı */
const imza = (yaz, alt = 'Futbol Ustası: Tribünden Sahaya') => { yaz(alt, W / 2, H - 112, 34, { k: 700 }); yaz('sakaryadangundem.github.io/futbol-ustasi', W / 2, H - 62, 28, { k: 500, r: '#cfe3d7' }); };

/* o: {diz, güç, on: [{ad, no, g, yıl}], yedek: [ad], forma: no => svg} */
export async function kadroResmi(o) {
  const { c, g, yaz, kutu } = await başla(), [f, fk] = await Promise.all([formaR(o.forma('')), formaR(o.kaleci)]), Ü = DİZİLİŞ[o.diz].map(y => yeri(y)[1]), ü0 = Math.min(...Ü), ü1 = Math.max(...Ü); yaz('Efsane 11’im', W / 2, 168, 104, { k: 800, ara: -.035 }); yaz(`${o.diz}, güç ${o.güç}`, W / 2, 226, 38, { k: 600, r: AÇIK });
  const X = 60, Y = 276, G = W - 120, B = 1330; g.save(); kutu(X, Y, G, B, 56); g.clip(); const z = g.createLinearGradient(0, Y, 0, Y + B); z.addColorStop(0, '#1c8a53'); z.addColorStop(1, '#0f6239'); g.fillStyle = z; g.fillRect(X, Y, G, B); g.fillStyle = 'rgba(255,255,255,.045)'; for (let i = 0; i < 8; i += 2) g.fillRect(X, Y + i * B / 8, G, B / 8);
  g.strokeStyle = 'rgba(255,255,255,.42)'; g.lineWidth = 4; const M = X + G / 2; g.strokeRect(X + 26, Y + 26, G - 52, B - 52); g.beginPath(); g.moveTo(X + 26, Y + B / 2); g.lineTo(X + G - 26, Y + B / 2); g.moveTo(M + 128, Y + B / 2); g.arc(M, Y + B / 2, 128, 0, 7); for (const [y, s] of [[Y + 26, 1], [Y + B - 26, -1]]) { g.rect(M - 250, s > 0 ? y : y - 190, 500, 190); g.rect(M - 118, s > 0 ? y : y - 70, 236, 70); } g.stroke(); g.restore();
  DİZİLİŞ[o.diz].forEach((y, i) => { const p = o.on[i], [sol, üs] = yeri(y), x = X + G * (.5 + (sol / 100 - .5) * .93), yy = Y + 128 + (B - 316) * (üs - ü0) / (ü1 - ü0), b = 158; g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 22; g.shadowOffsetY = 12; g.drawImage(y[0] == 'KL' ? fk : f, x - b / 2, yy - b / 2, b, b); g.restore();
    /* numara çubukların üstünde okunsun */ g.lineJoin = 'round'; g.strokeStyle = 'rgba(8,30,19,.85)'; g.lineWidth = 12; g.font = `800 58px ${YAZI()}`; g.textAlign = 'center'; g.strokeText('' + p.no, x, yy + 24); yaz('' + p.no, x, yy + 24, 58, { k: 800 });
    g.font = `700 31px ${YAZI()}`; try { g.letterSpacing = '-.6px'; } catch { /* */ } const w = Math.min(238, g.measureText(p.ad).width + 40); g.fillStyle = 'rgba(3,24,15,.82)'; kutu(x - w / 2, yy + b / 2 + 4, w, 50, 25); g.fill(); yaz(p.ad, x, yy + b / 2 + 40, 31, { en: w - 28 }); });
  yaz('Yedekler', W / 2, 1664, 28, { k: 600, r: AÇIK }); const L = [[]]; g.font = `600 30px ${YAZI()}`; for (const a of o.yedek) { const t = [...L.at(-1), a]; if (L.at(-1).length && g.measureText(t.join(', ')).width > W - 150) L.push([a]); else L[L.length - 1] = t; } L.slice(0, 2).forEach((s, i, T) => yaz(s.join(', ') + (i < T.length - 1 ? ',' : ''), W / 2, 1706 + i * 40, 30, { k: 600, r: '#e4f1ea', en: W - 120 }));
  imza(yaz); return c;
}

/* o: {ad, skor: [biz, onlar], alt: [satır], biz: ad, onlar: ad, formalar: [svg, svg], goller: [[yazı], [yazı]], başlık, pen} */
export async function skorResmi(o) {
  const { c, g, yaz, kutu } = await başla(), [a, b] = await Promise.all(o.formalar.map(formaR)); yaz(o.başlık, W / 2, 330, 92, { k: 800, en: W - 130, ara: -.035 }); o.alt.forEach((s, i) => yaz(s, W / 2, 400 + i * 54, 38, { k: 600, r: i ? '#e4f1ea' : AÇIK, en: W - 130 }));
  const Y = 540; g.fillStyle = 'rgba(255,255,255,.07)'; kutu(60, Y, W - 120, 640, 60); g.fill(); g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 2; g.stroke(); g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 34; g.shadowOffsetY = 18; g.drawImage(a, 110, Y + 60, 310, 310); g.drawImage(b, W - 420, Y + 60, 310, 310); g.restore();
  yaz(o.skor.join('-'), W / 2, Y + 270, 150, { k: 800, ara: -.05, en: 250 }); if (o.pen) yaz(o.pen, W / 2, Y + 330, 30, { k: 600, r: AÇIK, en: 250 }); yaz(o.biz, 265, Y + 450, 46, { k: 800, en: 380 }); yaz(o.onlar, W - 265, Y + 450, 46, { k: 800, en: 380 });
  o.goller.forEach((L, i) => { const T = L.length > 4 ? [...L.slice(0, 3), `ve ${L.length - 3} gol daha`] : L; T.forEach((s, j) => yaz(s, i ? W - 265 : 265, Y + 505 + j * 38, 29, { k: 500, r: '#dcf3e6', en: 390 })); }); imza(yaz); return c;
}

/* resmi gösterir; telefonun paylaşma ekranı varsa onu açar, yoksa kaydettirir */
export async function paylaşAç(çiz, dosya, başlık) {
  const k = el('div', { id: 'pyl', role: 'dialog', 'aria-label': başlık }), kapat = () => { k.remove(); removeEventListener('geri-tuşu', gT); if (u) URL.revokeObjectURL(u); }, gT = e => { e.preventDefault(); e.stopImmediatePropagation(); kapat(); }; let u = null; k.append(el('p', { c: 'öyk' }, 'Resim hazırlanıyor')); document.body.append(k); addEventListener('geri-tuşu', gT, true);
  let bl; try { const c = await çiz(); bl = await new Promise(ok => c.toBlob(ok, 'image/png')); c.width = c.height = 1; } catch (e) { console.error(e); } const düğ = (c, i, y, f) => { const b = el('button', { c, onclick: f, h: ik(i) + '<span></span>' }); b.lastChild.textContent = y; return b; };
  if (!k.isConnected) return; if (!bl) return k.replaceChildren(el('p', { c: 'öyk' }, 'Resim çizilemedi, bir daha dene.'), düğ('ana', 'tik', 'Tamam', kapat));
  u = URL.createObjectURL(bl); const f = new File([bl], dosya, { type: 'image/png' }), ol = !!navigator.canShare?.({ files: [f] }), not = el('p', { c: 'rkN' }, 'Resme basılı tutup da kaydedebilirsin'), indir = () => { const a = el('a', { href: u, download: dosya }); document.body.append(a); a.click(); a.remove(); };
  k.replaceChildren(el('img', { src: u, alt: başlık }), not, el('div', { c: 'yy' }, ol ? düğ('ana', 'paylas', 'Paylaş', () => navigator.share({ files: [f] }).catch(e => { if (e.name != 'AbortError') { not.textContent = 'Paylaşma ekranı açılmadı. Resme basılı tutup kaydet.'; } })) : düğ('ana', 'paylas', 'Resmi kaydet', indir), düğ('iki', 'carpi', 'Kapat', kapat)));
}
